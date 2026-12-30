# Segurança

Achou uma vulnerabilidade ou um pacote malicioso que deveria entrar na lista?
Abra uma issue com o advisory público (nome, versões, data, fonte) — item sem
fonte verificável não entra na lista de confirmados. Para falha neste código,
use o relato privado de vulnerabilidade do GitHub (Private Vulnerability
Reporting) deste repositório. Não envie lockfile com segredo: o laudo e o hash
bastam.

## Canais com link direto

- Relato privado de vulnerabilidade: https://github.com/ManoelVictorD/pacote-envenenado/security/advisories/new
- security.txt ao vivo: https://manoelvictord.github.io/pacote-envenenado/.well-known/security.txt

## Análise de causa raiz de vulnerabilidade (A196, ESP-12)

Registro vivo no padrão SSDF RV.3 (NIST SP 800-218): vulnerabilidade
confirmada ganha causa registrada além do sintoma, causas são
relidas ao longo do tempo em busca de padrão, o restante do
software é revisado em busca de semelhante da mesma classe com
correção proativa e o processo muda quando a causa puder voltar.

Caso já confirmado neste repositório: alerta CodeQL aberto corrigido em `scripts/format-check.mjs` (commit 19efe9e). Causa raiz registrada:
o verificador de formato montava caminho a partir de entrada sem confinar à raiz do repositório, classe de travessia de caminho em ferramenta local. Varredura de semelhantes feita a partir dele: os demais scripts que leem caminho de argumento ou de listagem foram relidos em busca do mesmo padrão de caminho sem confinamento.
Mudança de processo para a causa não voltar: script novo que recebe caminho nasce com confinamento à raiz e teste de caminho fora da raiz recusado; alerta CodeQL novo entra neste registro com a classe antes de fechar. Toda
correção nova de vulnerabilidade entra neste registro no mesmo
commit da correção, com classe, causa, alcance da varredura e
teste de regressão nomeado; correção sem causa registrada não
fecha o caso.
