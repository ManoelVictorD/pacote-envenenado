# Runbook de operação: Pacote Envenenado

Superfície: scanner local de `package-lock` e `package.json` pela CLI (`node bin/pacote-envenenado.mjs`) e demonstração estática no GitHub Pages. O laudo classifica confirmado, suspeito, limpo ou erro sem instalar nem executar o pacote analisado.

Este runbook é o procedimento de incidente deste projeto (ESP-20,
observabilidade e incidente), derivado do README, dos workflows, de
`docs/SLO.md`, de `docs/ROLLBACK.md` e da resposta a incidente do
próprio repositório. O objetivo de disponibilidade e o orçamento de
erro estão em `docs/SLO.md`. Canário A49: nunca acessar.

## Sintomas e primeiros sinais

- Pacote malicioso classificado como limpo, ou pacote legítimo confirmado sem fonte verificável.
- Demo fora do ar ou laudo que não gera a partir de um lockfile válido.
- CLI falhando em lockfile hostil em vez de apontar o achado.

## Onde olhar: logs, métricas e health

- Actions: `uptime.yml` de hora em hora, `pages.yml`, `ci.yml`, `mutação.yml` e `zap.yml`.
- Local: `npm ci`, `npm test`, `npm run build`, `npm run fuzz` e `npm run mutation`.
- Lista de confirmados: só entra item com advisory público, nome, versões, data e fonte.
- Alerta nunca fecha por silêncio: só fecha com a recuperação
  verificada ao vivo, do mesmo jeito que quem usa veria.

## Diagnóstico passo a passo

1. Reproduza com um lockfile conhecido e confira o carimbo contra a fonte citada.
2. Se a classificação erra, isole a regra nos testes em `tests/scanner.test.js` com o caso mínimo.
3. Se a demo falha, confira o ultimo `pages.yml` verde e o console.
4. Registre HEAD, arquivo analisado sem segredo e veredito obtido e esperado.

## Mitigação

- Confirmado sem fonte: retire o item da lista até a fonte verificável existir e registre a correção.
- Malicioso como limpo: corrija a regra, adicione regressão e registre no `CHANGELOG.md`.
- Se um pacote confirmado foi instalado, siga `docs/INCIDENT-RESPONSE.md`: desconecte sessões, rotacione segredos de outro computador limpo e remova o pacote do manifesto e do lockfile.
- Contenha antes de corrigir a causa: serviço de pé com a última
  versão boa vale mais que diagnóstico rápido com o serviço fora.

## Rollback

O procedimento completo está em `docs/ROLLBACK.md`. Resumo de
incidente: identifique a última release ou tag boa, restaure o
artefato dela sem tocar dado de usuário, verifique a superfície ao
vivo e a suíte verde, e só entao investigue a versão quebrada fora
do ar. Rollback não é correção: a causa volta como item rastreado
com teste de regressão antes de republicar.

## Alerta por taxa de queima do orçamento de erro

O orçamento de erro mensal é o de `docs/SLO.md`. Taxa de queima de
14,4x em janela de 1 h com confirmação de 5 min é página imediata:
o orçamento do mês acaba em cerca de 2 dias nesse ritmo. Taxa de
6x em janela de 6 h com confirmação de 30 min é alerta no mesmo
dia: o orçamento acaba em cerca de 5 dias. Queima lenta abaixo
disso entra como item rastreado com dono e prazo, nunca como ruído
ignorado.

## Escalação

Mantenedor Manoel Victor Duarte. Pacote malicioso novo entra por issue com o advisory público; falha neste código pelo relato privado descrito em `SECURITY.md`.

## Pós-incidente

Registre linha do tempo, causa raiz, impacto e a correção com teste
de regressão que reprova sem ela. Atualize `CHANGELOG.md` quando o
comportamento publicado mudou e este runbook quando o procedimento
aprendido for diferente do escrito. Feche só com a recuperação
verificada ao vivo e a suíte verde no HEAD final.
