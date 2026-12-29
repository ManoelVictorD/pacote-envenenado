# Produto — Pacote Envenenado — laudo de quarentena do seu `package-lock`

Laudo de quarentena local: varre package.json/package-lock.json contra maliciosos confirmados com advisory (forks trojanizados de Baileys/WhatsApp e MCP MAL-2026-21794), separa heurística de confirmação e entrega roteiro de contenção em pt-BR, sem executar o pacote.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 26/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros afirmada.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| saída em JSON e trilha de auditoria em JSONL na CLI | ops | mantenedor | sem remoção, é a automação em CI revisada a cada formato | códigos de saída iguais com e sem JSON |
| exemplos prontos de lockfile limpo, envenenado e suspeito | liberação | mantenedor | remover exemplo se ele deixar de representar a classe | exemplo limpo sai 0, suspeito sai 1 e confirmado sai 2 |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): laudos de quarentena emitidos antes da instalação, separando malicioso confirmado com advisory de suspeito por heurística, sem executar o pacote. Definição registrada sem telemetria coletada hoje; medição local, sem inventar dado.

Oportunidades a partir da dor real:
- fork trojanizado age com a sessão de quem instalou, sem erro visível
- heurística tratada como acusação gera pânico e descrédito
- lista de maliciosos velha deixa passar a campanha nova
- laudo sem roteiro deixa a vítima sem saber conter

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| varredura local contra lista versionada com advisory e laudo em pt-BR | adotada | confirmado e suspeito separados, com contenção |
| bloquear qualquer pacote desconhecido | descartada | travaria trabalho legítimo sem prova |
| executar o pacote em ambiente de teste para observar | descartada | o produto promete não executar o arquivo |

Hipótese e teste de suposição com limiar antes de construir: separar confirmado de suspeito com roteiro de contenção faz pausar a instalação certa sem acusar inocente. Teste: exemplos limpo, suspeito e envenenado; limiar hipotético de acertar a decisão de cada código de saída. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 2 itens por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| confirmado só com advisory público citado | obrigatória | acusar sem prova quebra a confiança |
| nunca executar o pacote nem enviar o arquivo | obrigatória | executar o suspeito anula a quarentena |
| códigos de saída distintos para confirmado, suspeito, limpo e ilegível | desempenho | quanto mais claro o código, melhor a automação |
| heurística nomeada como suspeita, nunca como acusação | desempenho | pausar e conferir sem difamar |
| roteiro de contenção quando confirma | atrativa | laudo sem próximo passo abandona a vítima |
| trilha de auditoria com hash, sem conteúdo | atrativa | prova da varredura sem vazar o lockfile |
| tema visual da página de demonstração | indiferente | não decide a quarentena; justificativa registrada |
| estatística decorativa da lista | indiferente | ajuda pouco; mantida só com custo baixo |
| declarar limpo como garantia absoluta | reversa | promessa que lista nenhuma cumpre; recusada |
| baixar e rodar o pacote para confirmar | reversa | executaria o malicioso; recusado |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa de 1 a 10, sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| revisão da lista antes da validade de 30 dias declarada | 10 | 1 | 10,00 |
| guia de leitura do suspeito forte sem pânico | 8 | 1 | 8,00 |
| novas heurísticas com caso de exemplo por classe | 6 | 2 | 3,00 |
| laudo resumido para anexar em chamado de segurança | 5 | 2 | 2,50 |
| comparação de dois lockfiles do mesmo projeto | 4 | 2 | 2,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: campanha nova não está na lista e passa como limpo. Resposta: mitigação: limpo dito como nada conhecido, com lista datada e validade; dono: mantenedor.
- Causa: heurística marca pacote legítimo e gera acusação pública. Resposta: mitigação: suspeito manda pausar e conferir, nunca acusa; dono: mantenedor.
- Causa: lockfile hostil quebra o parser ou polui protótipo. Resposta: sinal precoce: limites, fuzz e guarda de __proto__ em teste; decisão: falhar com código de ilegível; dono: mantenedor.
- Causa: vítima confirma e não sabe conter a sessão. Resposta: mitigação: roteiro de contenção no laudo completo; dono: mantenedor.
- Causa: lista vence e o workflow de frescor é ignorado. Resposta: sinal precoce: frescor falha quando a lista vence; decisão: revisar antes da validade; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| quem instala quer laudo antes do npm install, não depois | desejabilidade | alta | baixa | varrer os exemplos e decidir instalar ou não | perseverar se a decisão seguir o código de saída |
| separar confirmado de suspeito evita pânico e descrédito | desejabilidade | alta | baixa | ler laudo suspeito e dizer o próximo passo | perseverar se pausar sem acusar |
| lista versionada com advisory acompanha a campanha | viabilidade | alta | média | revisar a lista contra advisory citado | perseverar; encurtar validade se atrasar |
| parser adversário aguenta lockfile hostil sem executar nada | viabilidade | alta | média | fuzz e limites no CI | perseverar; apertar limite se escapar |
| roteiro de contenção é executável por quem não é especialista | desejabilidade | média | baixa | seguir o roteiro em cenário de exemplo | perseverar; simplificar passo se travar |
| manutenção da lista cabe em passada curta | factibilidade | média | média | adicionar pacote com advisory e medir o esforço | perseverar se o ciclo for curto |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: laudos de quarentena emitidos antes da instalação, separando malicioso confirmado com advisory de suspeito por heurística, sem executar o pacote.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| desenvolvedor que instala | pausa a instalação confirmada e confere a suspeita | laudo com código de saída claro | o código decide o próximo passo |
| vítima de fork trojanizado | contém sessão e rotaciona segredos pelo roteiro | roteiro de contenção no laudo | o roteiro é executável sem especialista |
| time em CI | bloqueia confirmado e pausa suspeito na automação | CLI com JSON e trilha por hash | o código de saída entra no pipeline |
| mantenedor | revisa a lista antes da validade declarada | frescor que falha no vencimento | a validade dispara a revisão |

## Teste de porta falsa e sensibilidade de preço, 29/12/2026

### Teste de porta falsa

Candidata registrada para teste, sem demanda provada: vigia agendado do package-lock.json, avisando quando um advisory novo confirmar pacote malicioso numa dependência já instalada. Ponto de entrada escolhido: laudo de quarentena da demonstração pública, junto ao veredito confirmado, suspeito ou limpo, pois ali a pessoa sente a falta no fluxo atual; a porta sugere disponibilidade e não afirma existencia. Hipótese registrada antes da exposição: quem conferiu o lockfile uma vez quer saber da confirmação nova sem rodar a varredura a mao toda semana. Limiar definido antes da exposição: construir somente se, numa janela de 14 dias, os pedidos de aviso forem pelo menos 20 e superarem metade dos cliques registrados, com as três contagens da janela, expostos, cliques e pedidos de aviso, anotadas nesta seção antes da decisão. O clique abre aviso honesto de que ainda não existe e oferece pedido de aviso opcional, sem cobrança por algo inexistente e sem coleta além do pedido. Resultado até 29/12/2026: não executado, e nenhum número de exposição, clique ou pedido aparece como fato. Encerrada a janela, retira-se a porta, construída ou não a funcionalidade, para não virar promessa permanente.

### Sensibilidade de preço de Van Westendorp

Conceito que seria precificado, declarado antes da coleta: monitoramento contínuo dos repositórios da equipe, com laudo novo a cada advisory confirmado e roteiro de contenção em pt-BR. Cobrança pensada em reais por mês, por repositório monitorado com lockfile de npm. Perfil alvo de quem responde: desenvolvedor e responsável por segurança que mantém projeto Node com dependências de terceiros. Amostra planejada, declarada como estimativa: estimativa de planejamento: 30 respostas válidas antes de ler qualquer faixa. Perguntas abertas da coleta: a que preço ele seria barato demais, a ponto de duvidar da qualidade; a que preço seria barato; a que preço seria caro; a que preço seria caro demais para considerar. Resposta fora da ordem crescente conta como inválida pelo critério aqui declarado, fica registrada com o motivo e não entra nas curvas. Com as válidas, as curvas acumuladas das quatro respostas delimitam a faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; ponto de indiferença e ponto ótimo são somente referência de percepção, nunca prova de demanda. A decisão cruza faixa, custo, margem e teste real de compra antes de publicar preço. Coleta não executada até 29/12/2026; quando rodar, inválidas, curvas, os quatro pontos e a decisão tomada são registrados nesta seção, sem preço ou demanda afirmados antes da prova.
