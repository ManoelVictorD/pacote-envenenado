// Scanner local de package.json / package-lock.json.
// NUNCA executa código do arquivo analisado: só JSON.parse com limites,
// leitura de campos como texto e comparação com a lista versionada.
// Arquivo hostil é dado, não programa (parser adversário testado).
import { MALICIOSOS, LISTA_META, OFICIAIS } from './maliciosos.js';

export const LIMITES = { bytes: 5_000_000, pacotes: 20_000, profundidade: 40, texto: 300 };
const REGISTRO = 'registry.npmjs.org';

function truncar(s) { const t = String(s ?? ''); return t.length > LIMITES.texto ? `${t.slice(0, LIMITES.texto)}…` : t; }
function ehObjeto(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }

// Distância de edição (typosquat) com teto: nomes longos não explodem custo.
export function distancia(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 99;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  return dp[a.length][b.length];
}

const PADROES_SCRIPT = [
  [/\b(curl|wget)\b/i, 'baixa algo da rede no script de instalação'],
  [/\beval\s*\(|new\s+Function/i, 'executa código montado na hora (eval/Function)'],
  [/base64|atob\s*\(|Buffer\.from\([^)]*['"]base64/i, 'decodifica carga escondida em base64'],
  [/child_process|execSync|spawnSync|\bexec\s*\(/i, 'dispara comando do sistema no script de instalação'],
  [/https?:\/\//i, 'fala com endereço externo no script de instalação'],
  [/\.env|process\.env/i, 'lê variáveis de ambiente/segredos no script de instalação'],
];

export function motivosHeuristicos(nome, versao, extras = {}) {
  const motivos = [];
  const n = String(nome).toLowerCase();
  if (n.includes('baileys') && n !== '@whiskeysockets/baileys') {
    motivos.push('Fork com nome da família Baileys fora do escopo oficial @whiskeysockets: confira a procedência antes de instalar (heurística, não é confirmação).');
  }
  for (const oficial of OFICIAIS) {
    if (n !== oficial && distancia(n, oficial) <= 2) {
      motivos.push(`Nome muito parecido com a biblioteca oficial "${oficial}" (possível typosquat).`);
      break;
    }
  }
  const v = String(versao ?? '');
  if (/^(git\+|github:|https?:)/i.test(v)) motivos.push('Dependência declarada por URL/git, fora do registro npm: sem integrity do registro para conferir.');
  if (v === '*' || v === 'latest' || v === '') motivos.push('Versão aberta (*, latest ou vazia): a próxima instalação pode trazer qualquer código.');
  if (extras.resolved) {
    try {
      const host = new URL(String(extras.resolved)).hostname;
      if (host !== REGISTRO) motivos.push(`Lockfile resolve de fora do registro npm (${truncar(host)}).`);
    } catch { motivos.push('Campo "resolved" do lockfile não é uma URL válida.'); }
  }
  if (extras.hasInstallScript === true) motivos.push('Pacote declara script de instalação (hasInstallScript no lockfile): ele roda na sua máquina durante o npm install.');
  for (const [rotulo, comando] of Object.entries(extras.scripts ?? {})) {
    if (!/^(preinstall|install|postinstall|prepare)$/.test(rotulo)) continue;
    for (const [padrao, descricao] of PADROES_SCRIPT) {
      if (padrao.test(String(comando))) motivos.push(`Script "${rotulo}" ${descricao}: ${truncar(comando)}`);
    }
  }
  return motivos;
}

function classificar(nome, versao, extras) {
  const entrada = MALICIOSOS.find((m) => m.nome === nome);
  const motivos = motivosHeuristicos(nome, versao, extras);
  if (entrada && entrada.versoes.includes(String(versao))) {
    return { nome, versao: truncar(versao), veredito: 'confirmado', motivos: [entrada.efeito], advisory: entrada.advisory, fonte: entrada.fonte, fonteUrl: entrada.fonteUrl, publicadoEm: entrada.publicadoEm, oficial: entrada.oficial };
  }
  if (entrada) motivos.unshift(`O nome consta na lista de maliciosos (${entrada.advisory}), mas a versão ${truncar(versao)} não é uma das versões sinalizadas (${entrada.versoes.join(', ')}). Trate como suspeito forte e não instale sem conferir o advisory.`);
  return { nome, versao: truncar(versao), veredito: motivos.length ? 'suspeito' : 'limpo', motivos };
}

function nomeDoCaminho(chave) {
  const partes = chave.split('node_modules/');
  return partes[partes.length - 1] || chave;
}

export function extrairPacotes(doc) {
  const achados = [];
  const vistos = new Set();
  const empurrar = (nome, versao, extras = {}) => {
    if (!nome || typeof nome !== 'string' || nome.length > 214) return;
    if (nome === '__proto__' || nome === 'constructor' || nome === 'prototype') return;
    const chave = `${nome}@${versao}`;
    if (vistos.has(chave) || achados.length >= LIMITES.pacotes) return;
    vistos.add(chave);
    achados.push({ nome, versao: String(versao ?? ''), extras });
  };
  if (!ehObjeto(doc)) return achados;
  // package-lock v2/v3: "packages" com chaves node_modules/...
  if (ehObjeto(doc.packages)) {
    for (const [chave, info] of Object.entries(doc.packages)) {
      if (!chave || !ehObjeto(info)) continue;
      empurrar(info.name && chave.includes('node_modules/') ? nomeDoCaminho(chave) : nomeDoCaminho(chave), info.version, { resolved: info.resolved, hasInstallScript: info.hasInstallScript });
    }
  }
  // package-lock v1: "dependencies" aninhado (profundidade limitada).
  const andar = (deps, prof) => {
    if (!ehObjeto(deps) || prof > LIMITES.profundidade) return;
    for (const [nome, info] of Object.entries(deps)) {
      if (!ehObjeto(info)) { empurrar(nome, info); continue; }
      empurrar(nome, info.version, { resolved: info.resolved, hasInstallScript: info.hasInstallScript });
      andar(info.dependencies, prof + 1);
    }
  };
  andar(doc.dependencies, 0);
  // package.json: dependencies/devDependencies/peer/optional + scripts.
  for (const campo of ['devDependencies', 'peerDependencies', 'optionalDependencies']) andar(doc[campo], 0);
  return achados;
}

export function roteiroContencao(estado) {
  if (estado === 'confirmado') return [
    'Não instale e não rode o bot com esse pacote. Se já instalou ou rodou, trate a máquina e a sessão como comprometidas.',
    'Desconecte a sessão do WhatsApp/Telegram agora (aparelhos conectados) e encerre as sessões abertas.',
    'De outro computador limpo, rotacione todos os segredos que estavam no .env e na máquina: tokens de LLM, chaves de nuvem, senhas e tokens de API.',
    'Remova o pacote do package.json e do package-lock.json, apague node_modules e reinstale só com a biblioteca oficial, com versão fixada.',
    'Confira grupos, canais seguidos e mensagens enviadas pela conta: forks dessa família agem em nome da sua conta sem avisar.',
    'Guarde este laudo e o lockfile original como evidência antes de apagar qualquer coisa.',
  ];
  if (estado === 'suspeito') return [
    'Pause a instalação: suspeito não é confirmado, mas também não é liberado.',
    'Confira o nome caractere por caractere contra a biblioteca oficial e leia o repositório do pacote (dono, histórico, issues).',
    'Se houver script de instalação, leia o script antes de rodar qualquer npm install; prefira npm ci --ignore-scripts até decidir.',
    'Fixe a versão exata no lockfile e só avance com procedência confirmada.',
  ];
  return [
    'Nenhum pacote da lista conhecida e nenhuma heurística disparou neste arquivo.',
    'Isso não é garantia absoluta: a lista cobre os maliciosos conhecidos até a data dela. Mantenha npm audit e Dependabot ligados.',
    'Fixe versões, use npm ci e confira nome de fork novo antes de trocar a biblioteca do bot.',
  ];
}

export function analisar(texto, { agora = new Date() } = {}) {
  const bruto = String(texto ?? '');
  const base = { listaVersao: LISTA_META.versao, listaAtualizadoEm: LISTA_META.atualizadoEm, analisadoEm: agora.toISOString() };
  if (new Blob([bruto]).size > LIMITES.bytes) {
    return { ...base, estado: 'erro', erro: `Arquivo grande demais para análise local segura (limite de ${LIMITES.bytes / 1_000_000} MB). Divida ou confira se é mesmo um package.json/package-lock.json.`, pacotes: [], resumo: { total: 0, confirmado: 0, suspeito: 0, limpo: 0 }, roteiro: [] };
  }
  let doc;
  try { doc = JSON.parse(bruto); } catch {
    return { ...base, estado: 'erro', erro: 'Não consegui ler como JSON. Cole o conteúdo completo do package.json ou do package-lock.json, sem comentários e sem cortar o final.', pacotes: [], resumo: { total: 0, confirmado: 0, suspeito: 0, limpo: 0 }, roteiro: [] };
  }
  if (!ehObjeto(doc)) {
    return { ...base, estado: 'erro', erro: 'O JSON lido não é um objeto de package.json/package-lock.json.', pacotes: [], resumo: { total: 0, confirmado: 0, suspeito: 0, limpo: 0 }, roteiro: [] };
  }
  const brutos = extrairPacotes(doc);
  const scripts = ehObjeto(doc.scripts) ? doc.scripts : {};
  const pacotes = brutos.map((p) => classificar(p.nome, p.versao, p.extras));
  // Scripts do próprio projeto entram como item de laudo (não são pacote).
  const motivosScripts = motivosHeuristicos('(scripts do projeto)', '1.0.0', { scripts }).filter((m) => m.startsWith('Script'));
  if (motivosScripts.length) pacotes.unshift({ nome: '(scripts do projeto)', versao: '', veredito: 'suspeito', motivos: motivosScripts });
  const ordem = { confirmado: 0, suspeito: 1, limpo: 2 };
  pacotes.sort((a, b) => ordem[a.veredito] - ordem[b.veredito] || a.nome.localeCompare(b.nome));
  const resumo = { total: pacotes.length, confirmado: 0, suspeito: 0, limpo: 0 };
  for (const p of pacotes) resumo[p.veredito] += 1;
  const estado = resumo.confirmado ? 'confirmado' : resumo.suspeito ? 'suspeito' : 'limpo';
  return { ...base, estado, erro: null, pacotes, resumo, roteiro: roteiroContencao(estado), truncado: brutos.length >= LIMITES.pacotes };
}

export function laudoMarkdown(r) {
  const linhas = [
    '# Laudo de quarentena — Pacote Envenenado', '',
    `- Estado: **${r.estado.toUpperCase()}**`,
    `- Analisado em: ${r.analisadoEm}`,
    `- Lista de maliciosos: versão ${r.listaVersao} (atualizada em ${r.listaAtualizadoEm})`,
    `- Pacotes: ${r.resumo.total} no total, ${r.resumo.confirmado} confirmado(s), ${r.resumo.suspeito} suspeito(s), ${r.resumo.limpo} limpo(s)`, '',
  ];
  if (r.erro) linhas.push(`Erro de leitura: ${r.erro}`, '');
  for (const p of r.pacotes.filter((x) => x.veredito !== 'limpo')) {
    linhas.push(`## ${p.veredito.toUpperCase()} — ${p.nome}@${p.versao}`, '');
    for (const m of p.motivos) linhas.push(`- ${m}`);
    if (p.advisory) linhas.push(`- Advisory: ${p.advisory} (${p.fonte}, ${p.publicadoEm}) — ${p.fonteUrl}`);
    if (p.oficial) linhas.push(`- Biblioteca oficial de referência: ${p.oficial}`);
    linhas.push('');
  }
  linhas.push('## Roteiro', '', ...r.roteiro.map((passo, i) => `${i + 1}. ${passo}`), '',
    'Análise 100% local: nenhum código do arquivo analisado foi executado e nada saiu desta máquina.', '');
  return linhas.join('\n');
}

export function listaVencida(agora = new Date()) {
  const dias = (agora - new Date(`${LISTA_META.atualizadoEm}T00:00:00Z`)) / 86_400_000;
  return dias > LISTA_META.validadeDias;
}
export { LISTA_META, MALICIOSOS, OFICIAIS };
