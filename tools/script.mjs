/** Prints the script of the episodes, shot by shot: node tools/script.mjs a1e3 a1e4 ... */
import { createServer } from 'vite';
globalThis.Path2D ??= class { addPath() {} moveTo() {} lineTo() {} closePath() {} arc() {} ellipse() {} rect() {} quadraticCurveTo() {} bezierCurveTo() {} };
const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error', appType: 'custom', optimizeDeps: { noDiscovery: true } });
const [{ ARCS }, { flatten }] = await Promise.all(['/src/data/index.ts', '/src/engine/PlaybackEngine.ts'].map((p) => server.ssrLoadModule(p)));
const want = process.argv.slice(2);
for (const [a, arc] of ARCS.entries()) for (const [e, { episode }] of arc.episodes.entries()) {
  const id = `a${a + 1}e${e + 1}`; if (!episode || (want.length && !want.includes(id))) continue;
  console.log(`\n=== ${id} ${episode.number} ${episode.title.en}`);
  let scene = -1; let fight = 0;
  const out = () => { if (fight) console.log(`   [fight ${fight} shots]`); fight = 0; };
  for (const b of flatten(episode)) {
    if (b.sceneIndex !== scene) { out(); scene = b.sceneIndex; console.log(` -- ${b.scene.id} @${b.scene.backdrop.id}`); }
    if (b.card) continue;
    if (b.combat && !b.line) { fight++; continue; }
    out();
    const who = (b.cast ?? []).map((m) => m.who).join(' ');
    console.log(`${b.combat ? '*' : ' '}${b.index} ${(b.duration / 1000).toFixed(1)}s ${b.insert ? `<${b.insert.id}>` : `[${who}]`}${b.locationId && b.locationId !== b.scene.backdrop.id ? ` @${b.locationId}` : ''}${b.line ? ` {${b.line.lineId}} ${b.line.tl} / ${b.line.en}` : ''}`);
  }
  out();
}
process.exit(0);
