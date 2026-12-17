// @vitest-environment jsdom
// Estados da UI: carregando (leitura assíncrona de arquivo), vazio e erro.
import { describe, expect, it, vi } from 'vitest';

describe('estado de carregamento da UI', () => {
  it('carregando aparece ao abrir arquivo e resolve para o laudo', async () => {
    document.body.innerHTML = '<main id="app"></main><div id="toast"></div>';
    await import('../src/main.js');
    const input = document.querySelector('input[type="file"]');
    expect(input).not.toBeNull();
    let resolver;
    const arquivo = {
      name: 'package.json',
      text: () => new Promise((resolve) => { resolver = resolve; }),
    };
    Object.defineProperty(input, 'files', { value: [arquivo], configurable: true });
    input.dispatchEvent(new Event('change'));
    // Leitura pendente: skeleton de carregamento visível, com aria-busy.
    expect(document.body.textContent).toContain('CARREGANDO ARQUIVO EM QUARENTENA');
    expect(document.querySelector('[aria-busy="true"]')).not.toBeNull();
    resolver(JSON.stringify({ name: 'x', version: '1.0.0', dependencies: {} }));
    await vi.waitFor(() => {
      expect(document.body.textContent).not.toContain('CARREGANDO ARQUIVO EM QUARENTENA');
    });
    // Estado vazio: nenhuma dependência encontrada.
    expect(document.body.textContent).toContain('Nenhuma dependência encontrada');
  });
});
