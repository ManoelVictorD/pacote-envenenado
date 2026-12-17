# Changelog

## Fechamento da quíntupla — 2026-12-17

- Lockfile resolvido sem `integrity` válido vira suspeito; service worker com shell exato network-first (v2), CSP `connect-src/base-uri/form-action 'none'` e serve local com trava Host/Origin + confinamento por realpath.
- Typecheck real (tsc checkJs) no CI e `docs/ESPECIALISTAS.md` ESP-01–21 (A110/F93).

## 1.0.1 — 2026-12-17
- Correções da auditoria quíntupla (passadas 3/4): alias npm
  (`"x": "npm:@ferzey/baileys@0.0.1"`), `info.name` do lockfile e
  overrides/resolutions/pnpm.overrides são lidos e classificados pelo
  pacote real; lista vencida e truncamento avisam na UI, no laudo e na
  CLI (exit 1, nunca "limpo" silencioso); arquivo gigante é recusado
  pelo tamanho antes da leitura; renderização com teto; laudo
  markdown neutraliza nome hostil. Regressões nomeadas.

## 1.0.0 — 2026-12-17
- Lançamento: laudo de quarentena local (página + CLI) para `package.json` e
  `package-lock.json`, lista de maliciosos confirmados `2026.12.17` (6 pacotes
  com advisory de dezembro de 2026), heurísticas separadas, roteiro de
  contenção em pt-BR e trilha de auditoria por hash.
