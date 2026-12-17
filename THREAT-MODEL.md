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
| Falso limpo dá segurança indevida | lista desatualizada | lista versionada com data/validade 30d; workflow de frescor falha vencida; texto "não é garantia" | `check:frescor` + teste `listaVencida` |
| Vazamento do lockfile | envio/telemetria | nenhum fetch de dado; CSP `connect-src 'self'`; auditoria só com hash | console-check + revisão |
| Supply chain do próprio repo | dependência/Actions comprometida | lockfile, Actions por SHA + `actions.lock`, Dependabot cooldown 7d, Socket Firewall, Gitleaks/TruffleHog/Trivy/Semgrep/CodeQL | CI bloqueante |
| Segredo no histórico | commit acidental | Gitleaks com `[extend] useDefault=true`, TruffleHog, secret scanning + push protection | CI + settings |
| Clickjacking | iframe de terceiro | `frame-buster.js` + CSP `object-src 'none'` | leitura do build |
| Canário A49 ausente | detecção de acesso indevido | **ressalva honesta: não plantado ainda; nenhuma URL inventada/acessada; trava `canary-trava` vermelha até plantio real** | workflow canary-trava |

## Decisões

- Nunca executar código do pacote analisado, nem `npm install` do projeto
  analisado, nem seguir URL do lockfile.
- Lista de maliciosos só com item verificável em fonte citada, com data e
  validade; heurística sempre rotulada como heurística.
- CLI sai com código distinto por estado para bloquear pipeline sem parsing de texto.
