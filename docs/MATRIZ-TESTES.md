# Matriz de testes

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
| Canário A49 | trava estrita; **vermelha honesta até plantio real** (sem URL inventada) | `canary-trava.yml` |
| Visual/axe | 3 viewports olhados + axe no build local antes da publicação | registro no log de construção |
| N/A justificado | HIL/firmware/backend: superfície inexistente (site estático + CLI local, sem servidor) | — |
