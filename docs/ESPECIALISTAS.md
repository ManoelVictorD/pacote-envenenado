# Especialistas por disciplina — pacote-envenenado (A110/F93)

Camada adicional aos 9 auditores AUD-01–09 e à auditoria mecânica/quíntupla:
nenhum substitui o outro, ambos crescem, nada diminui (Manoel, 17/12/2026 09:22).
Achado de especialista que vira critério geral entra também no auditor/detector
correspondente na mesma passada.

**Amarração:** vereditos conferidos sobre o HEAD base `01c31a38216e0aff11080b4e92d8385afc24458e` mais as correções
do commit de fechamento da quíntupla de 17/12/2026 que introduz este arquivo.
**Evidência local desta passada:** 30 testes verdes, lint, typecheck checkJs, build e perf-budget limpos; screenshots 3 viewports sem overflow/console
Referência (arsenal/skill da disciplina + baseline A1–A110) → decisão → evidência
em cada linha; departamento sem superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência → decisão → evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | baseline/arsenal da disciplina → quarentena local de package.json/lock contra pacotes maliciosos confirmados; laudo nunca promete garantia absoluta |
| ESP-02 | Arquitetura de software | PASSA | baseline/arsenal da disciplina → scanner puro `src/lib/scanner.js` + PWA + CLI com descritor único anti-TOCTOU e códigos de saída |
| ESP-03 | UX/UI/design system | PASSA | baseline/arsenal da disciplina → laudo próprio com avisos de lista vencida/análise incompleta visíveis |
| ESP-04 | Front-end | PASSA | baseline/arsenal da disciplina → JS com typecheck checkJs, textContent-only, render com teto de itens, console zero |
| ESP-05 | Back-end/API | N/A | sem servidor/API/banco: superfície inexistente; o aplicável (validação local, contratos internos) está em ESP-02/11/14 |
| ESP-06 | Dados/BI | PASSA | baseline/arsenal da disciplina → lista versionada com advisory e validade de 30 dias; vencimento chega à UI e à CLI |
| ESP-07 | Mobile | PASSA | baseline/arsenal da disciplina → PWA responsiva conferida nos 3 viewports |
| ESP-08 | Desktop | N/A | sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | sem firmware/hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | baseline/arsenal da disciplina → Pages + CI completo; custo zero |
| ESP-11 | Segurança ofensiva | PASSA | baseline/arsenal da disciplina → alias npm, overrides/resolutions/pnpm, lockfile hostil e laudo spoofável atacados em regressão nomeada |
| ESP-12 | Segurança defensiva/AppSec | PASSA | baseline/arsenal da disciplina → CSP restritiva, SW versionado, serve local com trava Host/Origin, canário A49 |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | baseline/arsenal da disciplina → arquivo analisado só no aparelho/CLI local; sem envio |
| ESP-14 | QA/testes todas camadas | PASSA | baseline/arsenal da disciplina → regressões 4.1/4.2/4.3, CLI exit 0/1/2 via spawn, fuzz, mutação dirigida |
| ESP-15 | Performance | PASSA | baseline/arsenal da disciplina → teto de tamanho antes de ler, render limitado, budget no CI |
| ESP-16 | Acessibilidade | PASSA | baseline/arsenal da disciplina → axe e gate visual 3 viewports |
| ESP-17 | Código limpo/higiene | PASSA | baseline/arsenal da disciplina → lint + typecheck checkJs reais no CI; sem monolito |
| ESP-18 | Documentação/DX | PASSA | baseline/arsenal da disciplina → README, threat model, matriz, teste adversário, auditoria especializada |
| ESP-19 | Release/supply chain | PASSA | baseline/arsenal da disciplina → lock com integrity, SBOM, actions pinadas |
| ESP-20 | Observabilidade/incidente | PASSA | baseline/arsenal da disciplina → trilha de auditoria local com hash e campos de incompletude; CLI avisa no stderr |
| ESP-21 | Dados/ML/IA | N/A | sem modelo/ML/IA própria: superfície inexistente; governança de IA não se aplica a este produto |

Canário A49: presente em README.md e THREAT-MODEL.md, conferido por leitura
de arquivo; URL nunca acessada.


- Operação e incidente (ESP-20): procedimento em `docs/RUNBOOK.md`, com sintomas, diagnóstico, mitigação, rollback e taxa de queima do orçamento de erro.

## ESP-01 Produto: passada de 26/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `2f2fa65d2997a6da84c617692c1991aeabadd1c5` e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 26/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão, pré-mortem com 5 causas com mitigação, sinal ou decisão e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com importância, evidência, teste do quadrante importante sem evidência e decisão registrada, e mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição testável. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto, passada de 29/12/2026

Base relida no remoto antes da edição: `6d9d69a201b6` (`6d9d69a201b65e83a17df830420d1ce53b664ce8`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: teste de porta falsa com funcionalidade candidata específica deste produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada da porta ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, perfil e amostra alvo como estimativa, as quatro perguntas abertas, critério para resposta inválida fora das curvas, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo somente como referência de percepção e decisão cruzada com custo, margem e teste real de compra. Nenhum número, demanda, amostra ou preço inventado como fato; estimativa declarada como estimativa e coleta não executada registrada como tal. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada ESP-08 a ESP-14 de 2026-12-30 (13:30, frente A, práticas A196)

Base relida no remoto antes da edição: `6d49cbd2d812d79e65b744619a0292fa800453d2`. ESP-10 PASSA em `docs/SLO.md`, queima em janelas longa e curta da
página do laudo. ESP-12 PASSA em `SECURITY.md` com causa raiz do
alerta CodeQL corrigido em `scripts/format-check.mjs`, varredura de
semelhantes e mudança de processo. ESP-13 PASSA em `PRIVACY.md`
sobre o lockfile colado e o laudo exportado após a contenção.
ESP-14 PASSA em `tests/pares-a196.test.js`, pares de nome, versão e
sinais extras. ESP-08 N/A: sem aplicativo desktop para macOS.
ESP-09 N/A: sem dispositivo próprio, o produto lê lockfile.
ESP-11 N/A: página estática sem rota que mude estado, buscado no
código.
Sem declaração de conformidade integral da frota.

## ESP-15 a ESP-21 (2026-12-31)

O estrago aqui e silencioso: o pacote trojanizado sobe, o bot
funciona e a sessao ja pertence a outro. O laudo de quarentena do
package-lock existe para enxergar isso antes da instalacao. Matriz:

| Pratica | Veredito | Evidencia |
| --- | --- | --- |
| ESP-15 imagem responsiva | N/A | busca por img, picture, fundo raster e new Image sem imagem de conteudo; raster e icone e captura de manifesto |
| ESP-16 titulo por vista | PASSA | index.html intitula o laudo de quarentena do lockfile; tela unica de analise |
| ESP-17 excecao nao ignorada | PASSA | caminho ilegivel do servidor de conferencia justificado; service worker idem; check-links idem |
| ESP-18 ambiente documentado | PASSA | .env.example novo e protecao de .env acrescentada ao .gitignore |
| ESP-19 revisao de dependencia | PASSA | dependency review so em pull_request, fail-on-severity high, action fixada por SHA |
| ESP-20 alerta acionavel | PASSA | criterio de chamado proprio em docs/SLO.md para a demonstracao publicada |
| ESP-21 esquema de dados de modelo | N/A | sem treino, inferencia ou biblioteca de modelo; veredito sai de regra sobre o lockfile |

Ferramenta que denuncia pacote envenenado nao pode ela mesma vazar
configuracao: o exemplo de ambiente nao traz valor algum e o
.gitignore passou a barrar .env em qualquer variante. A analise e
regra deterministica sobre nomes, versoes e origens declaradas no
arquivo, sem modelo treinado por tras do laudo.
