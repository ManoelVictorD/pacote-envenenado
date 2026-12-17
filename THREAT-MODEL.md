# Threat model — Pacote Envenenado

Superfície: site estático/PWA local + CLI Node local. Sem servidor, sem conta,
sem coleta. O dado sensível é o lockfile do usuário (nomes/versões das
dependências dele) — ele nunca sai do aparelho/máquina.

## Ativos e ameaças

| Ameaça | Vetor | Controle | Teste/evidência |
|---|---|---|---|
| Lockfile hostil executa código na análise | nome/script com payload HTML/JS | só `JSON.parse`; UI só `textContent`; zero `innerHTML` dinâmico (guarda) | teste payload + fuzz 2000 |
| Poluição de protótipo | chave `__proto__`/`constructor` | nomes bloqueados, `Set`/`Map` implícito, sem merge | teste dedicado |
| DoS por arquivo gigante/profundo | MBs de JSON, aninhamento extremo | limites 5 MB / 20 mil pacotes / profundidade 40 | testes de erro e profundidade |
| Falso confirmado difama pacote | heurística tratada como fato | confirmado só com advisory+versão exata; versão fora da lista = suspeito | testes de classificação |
| Falso limpo dá segurança indevida | lista desatualizada | lista versionada com data/validade 30d; workflow de frescor falha vencida; lista vencida/truncamento avisam UI+laudo+CLI com exit 1 (nunca limpo silencioso); alias npm/overrides classificados pelo pacote real; texto "não é garantia" | `check:frescor` + teste `listaVencida` |
| Vazamento do lockfile | envio/telemetria | nenhum fetch de dado; CSP `connect-src 'self'`; auditoria só com hash | console-check + revisão |
| Supply chain do próprio repo | dependência/Actions comprometida | lockfile, Actions por SHA + `actions.lock`, Dependabot cooldown 7d, Socket Firewall, Gitleaks/TruffleHog/Trivy/Semgrep/CodeQL | CI bloqueante |
| Segredo no histórico | commit acidental | Gitleaks com `[extend] useDefault=true`, TruffleHog, secret scanning + push protection | CI + settings |
| Clickjacking | iframe de terceiro | `frame-buster.js` + CSP `object-src 'none'` | leitura do build |
| Canário A49 plantado | detecção de acesso indevido ao repositório | tripwire plantado em 17/12/2026 (seção abaixo); nunca acessado por nós | workflow canary-trava confere presença sem acessar |

## Decisões

- Nunca executar código do pacote analisado, nem `npm install` do projeto
  analisado, nem seguir URL do lockfile.
- Lista de maliciosos só com item verificável em fonte citada, com data e
  validade; heurística sempre rotulada como heurística.
- CLI sai com código distinto por estado para bloquear pipeline sem parsing de texto.

## Canário (A49)

- **Canary token (A49) plantado em 17/12/2026:** https://4kkghgsgjz84ekf6vqcuyph8l.canarytokens.com/ —
  tripwire de detecção (web bug, memo conforme o repositório); se
  alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca
  acessada por nós; a trava `canary-trava` confere a presença aqui e
  no README sem acessar a URL.

## Cobertura por catálogo (A57–A64)

- A57 (catálogo de ameaças): superfícies enumeradas na tabela acima —
  lockfile hostil, poluição de protótipo, DoS por arquivo gigante,
  falso confirmado/limpo, vazamento do lockfile, supply chain do
  próprio repo, segredo no histórico e clickjacking; cada uma com
  controle e teste/evidência nomeados.
- A58 (IA/agente): sem IA em runtime e nenhum texto do lockfile vira
  prompt — N/A justificado por superfície inexistente; o risco do
  pacote MCP malicioso analisado é dado, nunca instrução executada.
- A59 (abuso de regra de negócio): confirmado só com advisory e versão
  exata; heurística nunca vira acusação; CLI sai com código distinto
  por estado para bloquear pipeline sem parsing de texto.
- A60 (privacidade): análise 100% local, sem envio nem telemetria; a
  trilha de auditoria guarda hash SHA-256, estado e versão da lista,
  nunca o conteúdo do lockfile.
- A61 (supply chain): lockfile, Actions por SHA + `actions.lock`,
  Dependabot com cooldown de 7 dias, Socket Firewall, Gitleaks,
  TruffleHog, Trivy, Semgrep, CodeQL, SBOM e dependency review.
- A62 (resiliência): PWA offline só com o shell; arquivo gigante,
  profundo ou malformado vira erro explicado com limites (5 MB, 20 mil
  pacotes, profundidade 40), nunca trava a página nem a CLI.
- A63 (observabilidade): uptime do Pages, Scorecard, console
  silencioso no CI e canário A49 plantado (seção acima, URL nunca
  acessada).
- A64 (resposta): `docs/INCIDENT-RESPONSE.md` com contenção, rotação de
  segredos a partir de outro computador e post-mortem; o roteiro de
  contenção do laudo é a primeira resposta para quem instalou.

## Matriz de testes (A65)

Camadas com teste/evidência, N/A por superfície inexistente ou GAP
nomeado — detalhe em `docs/MATRIZ-TESTES.md`: unidade e adversário
(`tests/scanner.test.js`), cobertura com limiar, fuzz de 2000 entradas,
mutação dirigida com break, guarda anti-`innerHTML`, estados da UI
(carregando/vazio/erro em `tests/estados-ui.test.js`), gate visual com
baselines versionadas nos 3 viewports + axe-core sem violação
critical/serious (`scripts/visual-check.mjs` no CI), console
silencioso, orçamento de performance, frescor da lista com validade de
30 dias e segurança de CI completa. N/A justificado: backend, API,
banco, autenticação e HIL/firmware — superfície inexistente (site
estático/PWA + CLI local, sem servidor).
