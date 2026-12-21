// Regressao CLS 2026-12-21 (AUD-04): #app vazio empurrava o rodape.
// Erro real: main#app nascia vazio e a renderizacao do laudo
// deslocava o rodape: CLS local 0,138 (1440), 0,146 (768), 0,264
// (390). Correcao: reserva da altura final do #app apenas antes da
// primeira renderizacao (:not(:has(.hero))), sem esconder conteudo.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles.css', 'utf8');

describe('regressao CLS app vazio', () => {
  it('reserva altura final antes da primeira renderizacao', () => {
    expect(css).toContain('#app:not(:has(.hero)){min-height:3245px}');
    expect(css).toContain('@media(max-width:860px){#app:not(:has(.hero)){min-height:4326px}}');
    expect(css).toContain('@media(max-width:450px){#app:not(:has(.hero)){min-height:7113px}}');
  });
});
