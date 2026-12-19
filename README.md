# Pacote Envenenado — laudo de quarentena do seu `package-lock`

**Demonstração:** https://manoelvictord.github.io/pacote-envenenado/

Em dezembro de 2026, forks trojanizados de bibliotecas de WhatsApp/Telegram
(família Baileys) passaram a agir com a sessão autenticada de quem instalou —
seguir canais, entrar em grupos e, no padrão da campanha, exfiltrar sessão,
`.env`, tokens de LLM e segredos de nuvem. No mesmo mês, o pacote MCP
malicioso `MAL-2026-21794` foi distribuído como complemento de agente de
codificação. O erro não aparece: o bot sobe, e a conta já é de outro.

O Pacote Envenenado é a automação local que faltava entre o `npm install` e o
arrependimento: varre `package.json` e `package-lock.json` contra uma lista
versionada de maliciosos **confirmados com advisory**, separa heurística de
confirmação e entrega o laudo de quarentena em pt-BR, com roteiro de contenção.

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baselines/desktop-1440x900.png)

## Como usar

**Na página (testável):** cole ou arraste o `package.json`/`package-lock.json`.
Tudo roda no seu aparelho: nenhum código do arquivo é executado e nada é enviado.

**Na linha de comando (automação/CI):**

```bash
node bin/pacote-envenenado.mjs package-lock.json
node bin/pacote-envenenado.mjs --json --auditoria trilha.jsonl package.json package-lock.json
```

Códigos de saída: `2` confirmado (bloqueie a instalação), `1` suspeito
(pause e confira), `0` limpo, `3` não deu para ler. A trilha de auditoria
grava hash SHA-256 do arquivo, estado, resumo e versão da lista — nunca o conteúdo.

Exemplos prontos em `examples/`: lockfile limpo, lockfile envenenado e
`package.json` suspeito.

## Confirmado não é suspeito

- **Confirmado** só entra com advisory público citado (nome, versões, data,
  fonte). A lista `2026.12.17` traz 6 pacotes de dezembro de 2026, incluindo
  `@zebbern/hacktricks-mcp` (`MAL-2026-21794`, OSV/OpenSSF, 12/12/2026) e cinco
  forks trojanizados do Baileys. Nome da lista em versão não sinalizada vira
  **suspeito forte**, nunca confirmado.
- **Suspeito** é heurística: fork da família Baileys fora do escopo oficial
  `@whiskeysockets`, nome parecido com biblioteca oficial (typosquat), script
  de instalação que baixa da rede ou lê segredos, dependência por URL/git,
  versão aberta (`latest`/`*`), lockfile resolvendo fora do registro npm.
  Heurística manda pausar e conferir — não acusa ninguém.
- **Limpo** significa "nada conhecido nem suspeito neste arquivo", não garantia
  absoluta. A lista tem data e validade de revisão de 30 dias; o workflow de
  frescor falha quando ela vence.

## Roteiro de contenção (quando confirma)

Não instale nem rode; desconecte a sessão do WhatsApp/Telegram; de outro
computador limpo, rotacione todos os segredos do `.env` e da máquina; remova o
pacote, apague `node_modules` e reinstale só a biblioteca oficial com versão
fixada; confira grupos/canais/mensagens da conta; guarde laudo e lockfile como
evidência. O laudo completo sai na página e na CLI.

## Segurança do próprio projeto

Parser adversário: limites de tamanho (5 MB), pacotes e profundidade;
`__proto__` não polui protótipo; nome hostil é texto (`textContent`, zero
`innerHTML` dinâmico — guarda em teste); CSP restritiva; CI com lint, testes
com cobertura e limiar, fuzzing, auditoria de dependências, Gitleaks,
TruffleHog, Trivy, Semgrep, CodeQL, dependency review, SBOM, `actions.lock`,
zizmor, Socket Firewall, console silencioso, ZAP, Scorecard e uptime.
Actions fixadas por SHA; Dependabot com cooldown de 7 dias.

- **Canary token (A49) plantado em 17/12/2026:** https://4kkghgsgjz84ekf6vqcuyph8l.canarytokens.com/ —
  tripwire de detecção (web bug, memo conforme o repositório); se
  alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca
  acessada por nós; a trava `canary-trava` confere a presença aqui e
  no THREAT-MODEL sem acessar a URL.

## Desenvolvimento

```bash
npm ci
npm test          # Vitest + cobertura com limiar
npm run build     # Vite (Pages)
npm run fuzz      # 2000 lockfiles hostis
npm run mutation  # mutantes dirigidos, break 100%
```

Licença MIT. Feito em pt-BR, gratuito, sem servidor e sem coleta.
