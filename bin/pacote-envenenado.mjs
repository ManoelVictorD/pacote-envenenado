#!/usr/bin/env node
// CLI local: varre package.json/package-lock.json sem executar nada deles.
// Saída: 0 sem achado e completo, 1 suspeito ou análise incompleta
// (lista vencida/truncada nunca sai 0 silencioso), 2 confirmado, 3 erro.
import { appendFileSync, closeSync, fstatSync, openSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { analisar, laudoMarkdown, LIMITES } from '../src/lib/scanner.js';

const args = process.argv.slice(2);
const json = args.includes('--json');
const idxAud = args.indexOf('--auditoria');
const auditoria = idxAud >= 0 ? args[idxAud + 1] : null;
const arquivos = args.filter((a, i) => !a.startsWith('--') && (idxAud < 0 || i !== idxAud + 1));
if (!arquivos.length || args.includes('--help') || args.includes('-h')) {
  console.log('Uso: pacote-envenenado [--json] [--auditoria trilha.jsonl] <package.json|package-lock.json> [...]');
  console.log('Bloqueia pacote malicioso conhecido com explicação em pt-BR. Nada é executado, nada sai da máquina.');
  process.exit(arquivos.length ? 0 : 3);
}
let pior = 0;
for (const arquivo of arquivos) {
  let texto;
  let fd;
  try {
    // Sem TOCTOU: abre uma vez e mede/lê pelo mesmo descritor — o arquivo
    // conferido é exatamente o arquivo lido (js/file-system-race).
    fd = openSync(arquivo, 'r');
    if (!fstatSync(fd).isFile()) throw new Error('não é um arquivo comum');
    if (fstatSync(fd).size > LIMITES.bytes) throw new Error('arquivo acima do limite seguro');
    texto = readFileSync(fd, 'utf8');
  } catch (e) { console.error(`ERRO ao ler ${arquivo}: ${e.message}`); pior = Math.max(pior, 3); continue; }
  finally { if (fd !== undefined) closeSync(fd); }
  const r = analisar(texto);
  for (const aviso of r.avisos ?? []) console.error(`AVISO (${arquivo}): ${aviso}`);
  const codigo = r.estado === 'confirmado' ? 2 : r.estado === 'suspeito' ? 1 : r.estado === 'erro' ? 3 : r.incompleto ? 1 : 0;
  pior = Math.max(pior, codigo);
  if (json) console.log(JSON.stringify({ arquivo, ...r }, null, 2));
  else console.log(`\n=== ${arquivo} ===\n${laudoMarkdown(r)}`);
  if (auditoria) {
    appendFileSync(auditoria, `${JSON.stringify({ quando: r.analisadoEm, arquivo, sha256: createHash('sha256').update(texto).digest('hex'), estado: r.estado, incompleto: r.incompleto, truncado: r.truncado, listaVencida: r.listaVencida, avisos: r.avisos, resumo: r.resumo, listaVersao: r.listaVersao })}\n`);
  }
}
process.exit(pior);
