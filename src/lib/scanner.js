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

/** @type {[RegExp, string][]} */
const PADROES_SCRIPT = [
  [/\b(curl|wget)\b/i, 'baixa algo da rede no script de instalação'],
  [/\beval\s*\(|new\s+Function/i, 'executa código montado na hora (eval/Function)'],
  [/base64|atob\s*\(|Buffer\.from\([^)]*['"]base64/i, 'decodifica carga escondida em base64'],
  [/child_process|execSync|spawnSync|\bexec\s*\(/i, 'dispara comando do sistema no script de instalação'],
  [/https?:\/\//i, 'fala com endereço externo no script de instalação'],
  [/\.env|process\.env/i, 'lê variáveis de ambiente/segredos no script de instalação'],
  [/\bnode\s+(-e|--eval)\b/i, 'executa código inline com node -e no script de instalação'],
  [/\b(sh|bash|zsh)\s+\S+\.sh\b/i, 'executa script shell no script de instalação'],
  [/\bpython3?\s+-c\b/i, 'executa código inline com python -c no script de instalação'],
  [/powershell|pwsh|Invoke-Expression|\biex\b/i, 'executa PowerShell no script de instalação'],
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
  if (/^(file:|link:|workspace:|portal:|catalog:)/i.test(v)) motivos.push('Dependência declarada fora do registro npm (file/link/workspace/portal/catalog): confira a origem local antes de instalar.');
  if (extras.alias) motivos.push(`Alias npm "${truncar(extras.alias)}" esconde o pacote real "${truncar(nome)}": o laudo classifica o pacote real, confira se o alias é intencional.`);
  if (extras.via === 'overrides') motivos.push('Versão forçada por overrides/resolutions: confira quem impôs essa versão e por quê.');
  if (v === '*' || v === 'latest' || v === '') motivos.push('Versão aberta (*, latest ou vazia): a próxima instalação pode trazer qualquer código.');
  if (extras.resolved) {
    try {
      const url = new URL(String(extras.resolved));
      if (url.protocol !== 'https:') motivos.push('Lockfile resolve por HTTP sem TLS: o tarball pode ser trocado no caminho.');
      if (url.hostname !== REGISTRO) motivos.push(`Lockfile resolve de fora do registro npm (${truncar(url.hostname)}).`);
    } catch { motivos.push('Campo "resolved" do lockfile não é uma URL válida.'); }
    if (!/^sha(512|384|256)-[A-Za-z0-9+/=]{40,}$/.test(String(extras.integrity ?? ''))) {
      motivos.push('Lockfile sem integrity válido para o tarball resolvido: não dá para conferir se o pacote baixado é o auditado.');
    }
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

// Versão declarada que só pode resolver para uma versão exata:
// "0.0.1", "=0.0.1", "v0.0.1" e, pela regra semver de 0.0.x,
// "^0.0.1"/"~0.0.1" (faixa que contém só a própria versão).
function versaoExata(versao) {
  const v = String(versao ?? '').trim();
  const m = v.match(/^[=v]?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/) || v.match(/^[~^](0\.0\.\d+)$/);
  return m ? m[1] : null;
}

function classificar(nome, versao, extras) {
  const entrada = MALICIOSOS.find((m) => m.nome === nome);
  const motivos = motivosHeuristicos(nome, versao, extras);
  const exata = versaoExata(versao);
  const identidade = { ...(extras.alias ? { alias: extras.alias } : {}), ...(extras.via ? { via: extras.via } : {}) };
  if (entrada && exata && entrada.versoes.includes(exata)) {
    return { nome, versao: truncar(versao), ...identidade, veredito: 'confirmado', motivos: [entrada.efeito, ...motivos.filter((m) => m.startsWith('Alias npm') || m.startsWith('Versão forçada'))], advisory: entrada.advisory, fonte: entrada.fonte, fonteUrl: entrada.fonteUrl, publicadoEm: entrada.publicadoEm, oficial: entrada.oficial };
  }
  if (entrada) motivos.unshift(`O nome consta na lista de maliciosos (${entrada.advisory}), mas a versão ${truncar(versao)} não é uma das versões sinalizadas (${entrada.versoes.join(', ')}). Trate como suspeito forte e não instale sem conferir o advisory.`);
  return { nome, versao: truncar(versao), ...identidade, veredito: motivos.length ? 'suspeito' : 'limpo', motivos };
}

function nomeDoCaminho(chave) {
  const partes = chave.split('node_modules/');
  return partes[partes.length - 1] || chave;
}

// Alias npm: "x": "npm:@ferzey/baileys@0.0.1" instala o pacote real
// @ferzey/baileys@0.0.1 com o nome local x. Classificar pelo alias é
// falso-negativo (auditoria 17/12, achado 4.1): resolve-se o pacote
// real (inclusive alias aninhado) e o alias fica registrado no laudo.
export function resolverAliasNpm(spec) {
  const m = String(spec ?? '').trim().match(/^npm:((?:@[^/@\s]+\/)?[^/@\s]+)(?:@(.+))?$/i);
  if (!m) return null;
  const versao = m[2] ?? '';
  if (/^npm:/i.test(versao)) {
    const interno = resolverAliasNpm(versao);
    if (interno) return interno;
  }
  return { nome: m[1], versao };
}

// Chave de overrides/resolutions: "pkg", "pkg@^1.0.0", "@escopo/pkg@^1",
// "**/pkg" (yarn) — o nome é o que vem antes do seletor de versão.
function nomeChaveOverride(chave) {
  const limpa = String(chave).replace(/^\*\*\//, '').replace(/^\.\//, '');
  const m = limpa.match(/^(@[^/]+\/[^@]+|[^@]+)(?:@.*)?$/);
  return m ? m[1] : limpa;
}

export function extrairPacotesComMeta(doc) {
  const achados = [];
  const vistos = new Set();
  const meta = { truncado: false, ignorados: 0, profundidadeExcedida: false };
  const empurrar = (nome, versao, extras = {}) => {
    if (!nome || typeof nome !== 'string') return;
    // Alias npm no valor: o pacote real é o alvo, nunca o nome local.
    const alias = resolverAliasNpm(versao);
    if (alias) {
      empurrar(alias.nome, alias.versao, { ...extras, ...(nome !== alias.nome ? { alias: nome } : {}), via: extras.via ?? 'alias-npm' });
      return;
    }
    if (nome.length > 214 || nome === '__proto__' || nome === 'constructor' || nome === 'prototype') { meta.ignorados += 1; return; }
    const chave = `${nome}@${versao}`;
    if (vistos.has(chave)) return;
    if (achados.length >= LIMITES.pacotes) { meta.truncado = true; meta.ignorados += 1; return; }
    vistos.add(chave);
    achados.push({ nome, versao: String(versao ?? ''), extras });
  };
  if (!ehObjeto(doc)) return { pacotes: achados, ...meta };
  // Mapa de dependências declaradas (valores são specs, incl. alias npm).
  const andarSpecs = (deps) => {
    if (!ehObjeto(deps)) return;
    for (const [nome, spec] of Object.entries(deps)) {
      if (typeof spec === 'string') empurrar(nome, spec);
    }
  };
  // package-lock v2/v3: "packages" com chaves node_modules/...
  // O nome real é info.name quando presente: entrada aliased mora em
  // node_modules/<alias> com name do pacote real (achado 4.1).
  if (ehObjeto(doc.packages)) {
    for (const [chave, info] of Object.entries(doc.packages)) {
      if (!ehObjeto(info)) continue;
      if (chave) {
        const doCaminho = nomeDoCaminho(chave);
        const real = typeof info.name === 'string' && info.name ? info.name : doCaminho;
        empurrar(real, info.version, {
          resolved: info.resolved, integrity: info.integrity, hasInstallScript: info.hasInstallScript,
          ...(real !== doCaminho ? { alias: doCaminho, via: 'alias-npm' } : {}),
        });
      }
      // Specs declaradas (raiz e transitivas) pegam alias cujo alvo
      // nem entrou como entrada própria do lockfile.
      andarSpecs(info.dependencies);
      andarSpecs(info.optionalDependencies);
    }
  }
  // package-lock v1: "dependencies" aninhado (profundidade limitada).
  // package.json: dependencies/devDependencies/peer/optional são specs.
  const andar = (deps, prof) => {
    if (!ehObjeto(deps)) return;
    if (prof > LIMITES.profundidade) { meta.profundidadeExcedida = true; return; }
    for (const [nome, info] of Object.entries(deps)) {
      if (!ehObjeto(info)) { empurrar(nome, info); continue; }
      const real = typeof info.name === 'string' && info.name ? info.name : nome;
      empurrar(real, info.version, {
        resolved: info.resolved, integrity: info.integrity, hasInstallScript: info.hasInstallScript,
        ...(real !== nome ? { alias: nome, via: 'alias-npm' } : {}),
      });
      andar(info.dependencies, prof + 1);
    }
  };
  andar(doc.dependencies, 0);
  for (const campo of ['devDependencies', 'peerDependencies', 'optionalDependencies']) andar(doc[campo], 0);
  // overrides (npm), resolutions (yarn) e pnpm.overrides forçam versão
  // de pacote que nem aparece como dependência direta: também entram
  // no laudo, com a origem marcada (achado 4.1).
  const andarOverrides = (obj, pai, prof) => {
    if (!ehObjeto(obj)) return;
    if (prof > LIMITES.profundidade) { meta.profundidadeExcedida = true; return; }
    for (const [chave, valor] of Object.entries(obj)) {
      const nome = chave === '.' ? pai : nomeChaveOverride(chave);
      if (typeof valor === 'string') {
        if (valor.startsWith('$')) continue; // referência à dependência direta, já varrida
        if (nome) empurrar(nome, valor, { via: 'overrides' });
      } else if (ehObjeto(valor)) {
        andarOverrides(valor, nome, prof + 1);
      }
    }
  };
  andarOverrides(doc.overrides, null, 0);
  andarOverrides(doc.resolutions, null, 0);
  if (ehObjeto(doc.pnpm)) andarOverrides(doc.pnpm.overrides, null, 0);
  return { pacotes: achados, ...meta };
}

export function extrairPacotes(doc) {
  return extrairPacotesComMeta(doc).pacotes;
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
  const vencida = listaVencida(agora);
  const avisosBase = vencida
    ? [`AVISO: a lista de maliciosos (versão ${LISTA_META.versao}, atualizada em ${LISTA_META.atualizadoEm}) passou da validade de ${LISTA_META.validadeDias} dias. Malicioso publicado depois dela não aparece neste laudo: atualize a ferramenta antes de confiar num resultado sem achado.`]
    : [];
  const base = { listaVersao: LISTA_META.versao, listaAtualizadoEm: LISTA_META.atualizadoEm, analisadoEm: agora.toISOString(), listaVencida: vencida, truncado: false, avisos: avisosBase, incompleto: vencida };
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
  const extracao = extrairPacotesComMeta(doc);
  const brutos = extracao.pacotes;
  const avisos = [...avisosBase];
  if (extracao.truncado) avisos.push(`AVISO: análise truncada no limite de ${LIMITES.pacotes} pacotes (${extracao.ignorados} item(ns) fora do laudo). Pacote malicioso além do limite não foi examinado: este resultado NÃO é "limpo".`);
  if (extracao.profundidadeExcedida) avisos.push(`AVISO: dependências aninhadas além da profundidade segura (${LIMITES.profundidade}) não foram examinadas por inteiro: este resultado NÃO é "limpo".`);
  if (!extracao.truncado && extracao.ignorados > 0) avisos.push(`AVISO: ${extracao.ignorados} item(ns) com nome inválido/longo demais foram ignorados e não examinados.`);
  const incompleto = avisos.length > 0;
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
  const roteiro = incompleto && estado === 'limpo'
    ? ['Análise incompleta (ver avisos): não trate este resultado como liberação.', ...roteiroContencao(estado)]
    : roteiroContencao(estado);
  return { ...base, estado, erro: null, pacotes, resumo, roteiro, truncado: extracao.truncado, avisos, incompleto };
}

// Nome/motivo vêm do arquivo hostil: newline, controle, bidi e marcação
// markdown são neutralizados para o laudo não ser forjável (achado 4.3).
export function textoSeguroLaudo(v) {
  return String(v ?? '')
    .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/([\\`*_\[\]()#>|])/g, '\\$1');
}

export function laudoMarkdown(r) {
  const linhas = [
    '# Laudo de quarentena — Pacote Envenenado', '',
    `- Estado: **${r.estado.toUpperCase()}${r.incompleto ? ' (ANÁLISE INCOMPLETA — ver avisos)' : ''}**`,
    `- Analisado em: ${r.analisadoEm}`,
    `- Lista de maliciosos: versão ${r.listaVersao} (atualizada em ${r.listaAtualizadoEm})`,
    `- Pacotes: ${r.resumo.total} no total, ${r.resumo.confirmado} confirmado(s), ${r.resumo.suspeito} suspeito(s), ${r.resumo.limpo} limpo(s)`, '',
  ];
  for (const aviso of r.avisos ?? []) linhas.push(`> ${textoSeguroLaudo(aviso)}`, '');
  if (r.erro) linhas.push(`Erro de leitura: ${textoSeguroLaudo(r.erro)}`, '');
  for (const p of r.pacotes.filter((x) => x.veredito !== 'limpo')) {
    linhas.push(`## ${p.veredito.toUpperCase()} — ${textoSeguroLaudo(p.nome)}@${textoSeguroLaudo(p.versao)}`, '');
    if (p.alias) linhas.push(`- Declarado com o alias npm "${textoSeguroLaudo(p.alias)}"; o pacote real classificado é o do título.`);
    for (const m of p.motivos) linhas.push(`- ${textoSeguroLaudo(m)}`);
    if (p.advisory) linhas.push(`- Advisory: ${textoSeguroLaudo(p.advisory)} (${textoSeguroLaudo(p.fonte)}, ${textoSeguroLaudo(p.publicadoEm)}) — ${textoSeguroLaudo(p.fonteUrl)}`);
    if (p.oficial) linhas.push(`- Biblioteca oficial de referência: ${textoSeguroLaudo(p.oficial)}`);
    linhas.push('');
  }
  linhas.push('## Roteiro', '', ...r.roteiro.map((passo, i) => `${i + 1}. ${passo}`), '',
    'Análise 100% local: nenhum código do arquivo analisado foi executado e nada saiu desta máquina.', '');
  return linhas.join('\n');
}

export function listaVencida(agora = new Date()) {
  const dias = (agora.getTime() - new Date(`${LISTA_META.atualizadoEm}T00:00:00Z`).getTime()) / 86_400_000;
  return dias > LISTA_META.validadeDias;
}
export { LISTA_META, MALICIOSOS, OFICIAIS };
