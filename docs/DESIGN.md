# Design — laudo de quarentena

Identidade própria, nunca a paleta Armadaine: verde-veneno ácido (`#a6ff00`)
sobre preto-esverdeado (`#04120a`), etiqueta de quarentena tipográfica,
carimbo rotacionado por estado (QUARENTENA/SEM ACHADO/SUSPEITO/NÃO DEU PARA LER),
veredito por pacote com borda de estado, fonte monoespaçada de laudo técnico.
Tokens em `:root` de `src/styles.css`. Estados cobertos: limpo, suspeito,
confirmado e erro de leitura; dados extremos (gigante/malformado) viram erro
explicado. Acessibilidade: foco visível, `aria-live` no laudo, contraste do
verde-veneno sobre o fundo escuro, `prefers-reduced-motion`.
