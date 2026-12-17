# Teste adversário

Entradas hostis cobertas: nome de pacote com `<script>`, chave `__proto__`,
JSON quebrado/não-objeto/vazio, arquivo acima de 5 MB, aninhamento de 200
níveis, script de instalação com `curl`/base64/`eval`/leitura de `.env`,
dependência por git/URL, `resolved` fora do registro, typosquat de biblioteca
oficial e fork desconhecido da família Baileys. Esperado: erro explicado ou
suspeito rotulado — nunca execução, nunca confirmado sem advisory, nunca crash.
