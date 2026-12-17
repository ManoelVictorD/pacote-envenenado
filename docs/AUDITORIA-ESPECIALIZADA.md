# Auditoria especializada — Pacote Envenenado (17/12/2026)

Gate dos 9 auditores especializados (AUD-01–AUD-09, baseline v2.30
A98–A106) re-auditado na auditoria recorrente de 17/12/2026 sobre o
HEAD então vigente, com as correções desta passada aplicadas e
re-verificadas antes do push. Reprova corrige na mesma passada: os
defeitos encontrados (toast vazio visível sobrepondo os cartões,
ausência de gate visual/axe versionado, estado de carregamento sem
desenho, leitura da CLI com janela TOCTOU e canário não plantado)
foram corrigidos e re-verificados. Push novo no conteúdo auditado
invalida o veredito afetado e exige re-QA.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade própria executada: etiqueta de quarentena verde-veneno sobre preto-esverdeado, carimbo rotacionado por estado, fonte monoespaçada de laudo — diferente dos vizinhos do lote (holerite bege da folha, jornal creme da dívida, celular roxo do jogo) em paleta, layout e motivo; tokens em `src/styles.css`, regressão em `tests/design-personalidade.test.js`, guarda anti-Armadaine na suíte |
| AUD-02 Layout visual | PASSA | Screenshots desktop 1440×900, tablet 768×1024 e mobile 390×844 olhados um a um (baselines versionadas em `tests/visual/baselines/`): zero sobreposição, corte ou overflow; defeito do toast vazio visível sobre os cartões corrigido (`opacity`/`visibility`) e re-screenshotado nos 3 viewports; rubrica: etiqueta, título, entrada, laudo, lista e rodapé íntegros |
| AUD-03 UX/navegação | PASSA | Percurso principal exercido: colar/arrastar/abrir arquivo → laudo com roteiro de contenção → baixar laudo; exemplos limpo/suspeito/envenenado sem beco sem saída; estados carregando (skeleton com `aria-busy`), vazio e erro desenhados e testados em `tests/estados-ui.test.js` |
| AUD-04 Acessibilidade/performance | PASSA | Axe-core 0 violações critical/serious e 0 outras nos 3 viewports (`scripts/visual-check.mjs`, gate no CI); foco visível, `aria-live` no laudo, `prefers-reduced-motion`; orçamento de performance com ratchet em `scripts/perf-budget.json` (teto 35.382 bytes) conferido no CI |
| AUD-05 Front-end | PASSA | Console silencioso provado no fluxo completo (console-check + gate visual, 0 mensagens); zero `innerHTML` dinâmico com guarda em teste; `src/main.js` com 154 linhas, sem monolito; nome hostil é só `textContent` |
| AUD-06 Back-end/segurança | PASSA | CLI local sem TOCTOU: abre uma vez e mede/lê pelo mesmo descritor (`openSync`/`fstatSync`/`readFileSync(fd)`), limites de 5 MB/20 mil pacotes/profundidade 40, `__proto__` não polui, fuzz de 2000 entradas hostis; códigos de saída medidos nesta passada: limpo 0, confirmado 2, erro de leitura 3 |
| AUD-07 Full-stack | N/A | Sem integração cliente-servidor (superfície inexistente): UI e CLI compartilham o mesmo núcleo `src/lib/scanner.js`, testado dos dois lados; nenhum servidor, API ou banco |
| AUD-08 Arsenal/referências | PASSA | Referência→decisão→evidência: advisories MAL-2026-21794 e dos forks Baileys (O3 Security/OSV, dez/2026) → lista de maliciosos confirmados com data/validade e critério sem advisory sem entrada; etiqueta/carimbo de quarentena → identidade visual e veredito por pacote; heurística separada de confirmação em toda a UI |
| AUD-09 Cético independente | PASSA | Tentativas de refutação registradas: confirmado sem advisory+versão exata (teste de classificação), payload HTML e `__proto__` no lockfile (teste + fuzz), arquivo gigante/profundo (limites), heurística apresentada como fato (rótulos conferidos), CLI com arquivo trocado entre medir e ler (descritor único), canário plantado em 17/12/2026 sem acessar a URL, suíte completa + gate visual executados com saída registrada |

GAPs nomeados estão na matriz de testes (`docs/MATRIZ-TESTES.md`) —
GAP não é conformidade e nenhum PASSA acima os esconde.

## Revisão visual 17/12/2026 (correções passadas 3/4)
Baselines regeneradas após o texto da CLI passar a explicar exit 1 em
análise incompleta (altura tablet 4371→4396, mobile 7427→7477; desktop
0,078% de pixels). Screenshot mobile conferido visualmente: sem
sobreposição, sem corte, texto dentro dos cards. Gate visual local
verde nos 3 viewports (axe 0 critical/serious, overflow 0).
