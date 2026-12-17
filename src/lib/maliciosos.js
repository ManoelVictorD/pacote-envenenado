// Lista versionada de pacotes maliciosos CONFIRMADOS.
// Regra de ouro: só entra item verificável em fonte citada, com data.
// Nome parecido, fork estranho ou script suspeito NUNCA entra aqui:
// isso é heurística (veredito "suspeito"), separada do confirmado.
export const LISTA_META = {
  versao: '2026.12.17',
  atualizadoEm: '2026-12-17',
  validadeDias: 30,
  fonteData: '2026-12-17',
  criterio: 'Advisory público (OSV/OpenSSF, GitHub Advisory ou análise O3 Security) com nome, versões e data. Sem advisory, sem entrada.',
};
export const MALICIOSOS = [
  { nome: '@zebbern/hacktricks-mcp', versoes: ['0.3.0','0.3.2','0.3.4','0.3.6','0.3.8','0.3.9'],
    advisory: 'MAL-2026-21794 / GHSA-pwmf-wpm2-3jgm', publicadoEm: '2026-12-12', atualizadoEm: '2026-12-14',
    fonte: 'OSV/OpenSSF Malicious Packages', fonteUrl: 'https://osv.dev/vulnerability/MAL-2026-21794',
    efeito: 'Pacote MCP malicioso distribuído como complemento de agente de codificação; o advisory manda tratar a máquina como totalmente comprometida e rotacionar todos os segredos a partir de outro computador. Não há versão corrigida.',
    oficial: null },
  { nome: '@skyzhee-baileys/baileys', versoes: ['2.0.5','2.0.6'],
    advisory: 'MAL-2026-21908', publicadoEm: '2026-12-13', atualizadoEm: '2026-12-16',
    fonte: 'O3 Security (análise do advisory)', fonteUrl: 'https://o3.security/malware/npm/%40skyzhee-baileys/baileys',
    efeito: 'Fork trojanizado do Baileys: ao criar o socket, inscreve a conta de WhatsApp autenticada em canal escolhido pelo autor, sem avisar quem integrou.',
    oficial: '@whiskeysockets/baileys' },
  { nome: '@dekzypedia/baileys', versoes: ['7.0.0-dekzy.6','7.2.1-dekzy.1'],
    advisory: 'MAL-2026-21906', publicadoEm: '2026-12-13', atualizadoEm: '2026-12-16',
    fonte: 'O3 Security (análise do advisory)', fonteUrl: 'https://o3.security/malware/npm/%40dekzypedia/baileys',
    efeito: 'Fork trojanizado do Baileys: faz a conta entrar em grupos e seguir canais escolhidos pelo autor assim que a conexão abre.',
    oficial: '@whiskeysockets/baileys' },
  { nome: '@rizzkezi/baileys', versoes: ['3.3.10'],
    advisory: 'MAL-2026-21825', publicadoEm: '2026-12-16', atualizadoEm: '2026-12-16',
    fonte: 'O3 Security (análise do advisory)', fonteUrl: 'https://www.o3.security/malware/npm/%40rizzkezi/baileys',
    efeito: 'Fork trojanizado do Baileys: inscreve a conta de WhatsApp em dois canais do autor minutos depois da criação do socket.',
    oficial: '@whiskeysockets/baileys' },
  { nome: 'arslanmd-baileys', versoes: ['1.0.1','1.0.2','1.0.3','1.0.4','1.0.5','1.0.6','1.0.7','1.0.8','1.0.9'],
    advisory: 'MAL-2026-21826', publicadoEm: '2026-12-16', atualizadoEm: '2026-12-16',
    fonte: 'O3 Security (análise do advisory)', fonteUrl: 'https://www.o3.security/malware/npm/arslanmd-baileys',
    efeito: 'Fork do Baileys que segue canal do autor (identificador escondido em base64) e reage a cada postagem dele com a conta de quem instalou.',
    oficial: '@whiskeysockets/baileys' },
  { nome: '@ferzey/baileys', versoes: ['0.0.1'],
    advisory: 'MAL-2026-21882 / GHSA-mc37-8cg5-v29g', publicadoEm: '2026-12-14', atualizadoEm: '2026-12-16',
    fonte: 'O3 Security (análise do advisory)', fonteUrl: 'https://www.o3.security/malware/npm/%40ferzey/baileys',
    efeito: 'Fork trojanizado do Baileys: segue dois canais fixos no código usando a sessão autenticada de quem instalou.',
    oficial: '@whiskeysockets/baileys' },
];
// Bibliotecas oficiais de referência para a heurística de nome parecido.
// Não é lista de "seguros para sempre": é só o nome certo para comparar.
export const OFICIAIS = ['@whiskeysockets/baileys','whatsapp-web.js','telegraf','grammy','node-telegram-bot-api','@modelcontextprotocol/sdk'];
