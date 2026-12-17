// Fuzzing (A46): lockfile hostil nunca quebra, nunca executa, nunca confirma sem advisory.
import { analisar } from '../src/lib/scanner.js';
let seed = 20261217; const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const ALF = 'abc019 .-/()@<>"\'\u0000áéç=+-{}[]:,';
const lixo = (m = 120) => Array.from({ length: Math.floor(rand() * m) }, () => ALF[Math.floor(rand() * ALF.length)]).join('');
let falhas = 0;
for (let i = 0; i < 2000; i++) {
  try {
    const entrada = rand() < 0.5 ? lixo(400) : JSON.stringify({ dependencies: { [lixo(30)]: lixo(20), '@ferzey/baileys': lixo(8) }, scripts: { postinstall: lixo(60) } });
    const r = analisar(entrada);
    if (!['limpo', 'suspeito', 'confirmado', 'erro'].includes(r.estado)) throw new Error('estado inválido');
    if (r.estado === 'confirmado' && !r.pacotes.some((p) => p.advisory)) throw new Error('confirmado sem advisory');
    if (globalThis.__pwned) throw new Error('executou payload');
  } catch (e) { falhas++; console.error('FUZZ FALHOU:', e.message); }
}
if (falhas) { console.error(`FUZZ: ${falhas} falha(s)`); process.exit(1); }
console.log('FUZZ OK: 2000 iterações sem crash, sem execução e sem confirmado sem advisory.');
