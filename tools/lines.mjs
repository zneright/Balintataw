/** Prints every voiced line of every released episode, in Tagalog and in English, as JSON for voices.py. */
import { createServer } from 'vite';

// The episodes import the camera, which prepares a few shapes for the browser's canvas.
globalThis.Path2D ??= class { addPath() {} moveTo() {} lineTo() {} closePath() {} arc() {} ellipse() {} rect() {} quadraticCurveTo() {} bezierCurveTo() {} };

const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error', appType: 'custom', optimizeDeps: { noDiscovery: true } });
const { ARCS } = await server.ssrLoadModule('/src/data/index.ts');
const out = new Map();
for (const arc of ARCS) for (const { episode } of arc.episodes) for (const scene of episode?.scenes ?? []) for (const { line } of scene.beats) {
  if (!line || line.style === 'sound') continue;
  const common = { who: line.speaker ?? 'narrator', style: line.style ?? 'dialogue', direction: line.vaDirection };
  out.set(line.lineId, { id: line.lineId, ...common, text: line.say ?? line.tl });
  out.set(`en/${line.lineId}`, { id: `en/${line.lineId}`, ...common, text: line.en });
}
process.stdout.write(JSON.stringify([...out.values()]), () => process.exit(0));
