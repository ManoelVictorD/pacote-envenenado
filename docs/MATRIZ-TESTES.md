# Matriz de testes (A65) — Pacote Envenenado

| Camada | Como | Onde |
|---|---|---|
| Unidade | classificação confirmado/suspeito/limpo, heurísticas, roteiro | `tests/scanner.test.js` |
| Cobertura | Vitest v8 com limiar (linhas/funções 95, branches 75) | `vitest.config.js` |
| Adversário | payload HTML, `__proto__`, gigante, malformado, profundidade | `tests/scanner.test.js` |
| Fuzz | 2000 entradas hostis, seed fixo | `scripts/fuzz.mjs` (CI) |
| Mutação | 3 mutantes dirigidos, break 100%, agendada semanal | `scripts/mutation-check.mjs`, `mutacao.yml` |
| Guarda UI | zero `innerHTML` dinâmico, arquivo ≤800 linhas | `tests/elevacao-guard.test.js` |
| Personalidade | tokens verde-veneno, etiqueta, sem paleta Armadaine | `tests/design-personalidade.test.ts` |
| Console silencioso | Chromium, fluxo completo nos 4 estados | `scripts/console-check.mjs` (CI) |
| Performance | orçamento de bytes medido + ratchet | `scripts/perf-budget.*` (CI) |
| Frescor | lista com validade de 30 dias; vencida falha | `scripts/check-frescor.mjs`, `frescor-dados.yml` |
| Segurança CI | Gitleaks, TruffleHog, Trivy, Semgrep, CodeQL, zizmor, Socket, SBOM, dependency review, actions.lock | `.github/workflows/ci.yml` |
| DAST/uptime/scorecard | ZAP semanal, uptime do Pages, Scorecard | workflows próprios |
| Canário A49 | plantado em 17/12/2026 no README e no THREAT-MODEL; trava confere presença sem acessar a URL | `canary-trava.yml` |
| Visual/axe | regressão visual com baselines versionadas (desktop 1440×900, tablet 768×1024, mobile 390×844, pixelmatch, falha acima de 1%) + axe-core sem violação critical/serious + overflow zero + console silencioso | `scripts/visual-check.mjs`, `tests/visual/baselines/` (CI) |
| Estados UI | carregando (leitura assíncrona de arquivo com skeleton/aria-busy), vazio (nenhuma dependência) e erro de leitura | `tests/estados-ui.test.js` + fluxo do console-check |
| N/A justificado | HIL/firmware/backend: superfície inexistente (site estático + CLI local, sem servidor) | — |
