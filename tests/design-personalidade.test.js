import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const css = readFileSync('src/styles.css', 'utf8');
const main = readFileSync('src/main.js', 'utf8');
describe('personalidade laudo de quarentena', () => {
  it('verde-veneno sobre preto-esverdeado, carimbo e etiqueta', () => {
    expect(css).toContain('--veneno:#a6ff00');
    expect(css).toContain('QUARENTENA');
    expect(main).toContain('ETIQUETA DE QUARENTENA');
    expect(css).not.toContain('#0A1628');
    expect(css.toLowerCase()).not.toContain('#00d4b8');
    expect(css.toLowerCase()).not.toContain('#ffb020');
  });
});
