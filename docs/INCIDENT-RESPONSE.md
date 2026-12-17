# Resposta a incidente

Se um pacote confirmado foi instalado ou rodado: (1) desconecte a sessão do
WhatsApp/Telegram e encerre sessões; (2) de outro computador limpo, rotacione
todos os segredos do `.env` e da máquina (LLM, nuvem, senhas, tokens);
(3) remova o pacote do manifesto e do lockfile, apague `node_modules` e
reinstale só a biblioteca oficial fixada; (4) confira grupos, canais e
mensagens da conta; (5) preserve laudo, lockfile original e trilha de
auditoria como evidência. Para incidente neste repositório: revogue o token
afetado, rode Gitleaks/TruffleHog no histórico e abra relato privado.
