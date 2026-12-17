# Arquitetura

`src/lib/maliciosos.js` (lista versionada com fonte/data/validade) →
`src/lib/scanner.js` (parser adversário + classificação + roteiro + laudo,
funções puras) → `src/main.js` (UI laudo de quarentena, só `textContent`) e
`bin/pacote-envenenado.mjs` (CLI com códigos de saída e auditoria por hash).
Sem servidor, sem rede para dado do usuário, sem execução do analisado.
