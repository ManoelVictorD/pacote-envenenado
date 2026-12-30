# Privacidade — Pacote Envenenado — laudo de quarentena do seu `package-lock`

- **Telemetria de terceiros: nenhuma.** Sem analytics, pixel ou fonte
  externa rastreável na demonstração.
- **Dado local fica local.** O que a interface guarda no navegador
  (localStorage/IndexedDB, quando usa) serve só ao funcionamento no
  próprio dispositivo, com expiração e caminho de apagar/exportar na
  própria interface quando há dado do usuário.
- **Minimização:** só o campo necessário à tarefa; nada de CPF, senha
  ou dado sensível em log, URL ou armazenamento em claro.
- **Base legal e finalidade:** execução da tarefa pedida pelo usuário;
  nenhum compartilhamento com terceiros além do serviço que o próprio
  usuário configurar explicitamente.
- **Direitos:** apagar os dados locais do navegador encerra o
  tratamento local; dúvidas pelo canal do SECURITY.md.

## Registro de tratamento (LGPD, ESP-13)
- Finalidade: executar a tarefa pedida pelo usuário neste produto.
- Base legal: execução de contrato/legítimo interesse conforme o uso;
  dado sensível só com base legal específica declarada na interface.
- Retenção: dado local expira/apaga pelo próprio usuário; sem cópia
  em servidor além do que o serviço configurado por ele exigir.
- Direitos: acesso, correção, exportação e eliminação pelo canal do
  SECURITY.md; encarregado/DPO responde por esse canal.
- IA Aplicada: quando houver modelo/IA, a interface declara uso,
  limites e revisão humana para decisão sobre pessoa.

## Sigilo depois do término do tratamento (A196, ESP-13)

Dado pessoal em jogo neste produto: o conteúdo do package-lock colado para análise, que pode revelar nomes internos de pacotes, URLs de registro privado e estrutura do projeto de quem analisa. Quem pode tocar nesse
dado: quem analisa no próprio navegador e quem mantém a lista de maliciosos, que não recebe o lockfile. A obrigação de sigilo do artigo 47 da LGPD vale
durante o tratamento e continua depois dele, para controlador,
operador e qualquer pessoa interveniente, inclusive quem só ajudou
numa manutenção pontual.

Quando o tratamento termina (o laudo é fechado e o conteúdo colado sai da memória da página), o acesso de quem saiu da
função ou do contrato é encerrado no mesmo ato, sem período de
graça. Laudo exportado e compartilhado com a equipe é cópia com dado do projeto: quem exporta registra destinatários e, encerrada a contenção, recolhe ou apaga as cópias com confirmação. Cópia que precise continuar guardada por obrigação
legal ou exercício de direito fica só para essa finalidade, sob as
mesmas medidas de segurança, com prazo e responsável nomeados, e
nunca volta a alimentar uso novo. Quem descobre cópia esquecida
trata como incidente pelo canal do SECURITY.md, apaga ou recolhe
com registro e confirma o recolhimento antes de encerrar o caso.
