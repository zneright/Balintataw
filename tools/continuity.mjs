/**
 * Reads the staging of every shot and lists what an audience would trip over:
 * feet off the floor, people who swap sides, jump, or lose what they were holding.
 *   node tools/continuity.mjs [episode id prefix]
 *   node tools/continuity.mjs a1e1 --links    also prints how every shot is joined, anchored and moved
 */
import { createServer } from 'vite';
globalThis.Path2D ??= class { addPath() {} moveTo() {} lineTo() {} closePath() {} arc() {} ellipse() {} rect() {} quadraticCurveTo() {} bezierCurveTo() {} };
const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error', appType: 'custom', optimizeDeps: { noDiscovery: true } });
const load = (p) => server.ssrLoadModule(p);
const [{ ARCS }, { flatten }, { circled, lensFor, feetAt, framing }, { cameraAt }, body, { joinOf }, { linkOf }] = await Promise.all(['/src/data/index.ts', '/src/engine/PlaybackEngine.ts', '/src/engine/CameraStage.ts', '/src/engine/math.ts', '/src/physics/ArticulatedBodyPhysicsEngine.ts', '/src/engine/continuity.ts', '/src/engine/CinematographyEngine.ts'].map(load));
const only = process.argv[2];
let n = 0;
for (const [ai, arc] of ARCS.entries()) for (const [ei, { episode }] of arc.episodes.entries()) {
  if (!episode) continue;
  const id = `a${ai + 1}e${ei + 1}`;
  if (only && id !== only) continue;
  const beats = flatten(episode); const notes = [];
  const tally = {}; const links = beats.map((b) => { const l = linkOf(beats, b.index, joinOf(beats, b.index)); if (!b.card) tally[l.transitionIn] = (tally[l.transitionIn] ?? 0) + 1; return l; });
  const where = (b) => b.locationId ?? b.backdrop?.id ?? b.scene.backdrop.id;
  const cam = (b, t) => cameraAt(b.camera ?? framing(b.cameraAngle), t, b.duration);
  const seen = (b, m, t) => {
    const { s } = body.poseAt(m, t);
    const q = s ?? m; const c = cam(b, t); const l = lensFor(b.cameraAngle);
    const [x] = circled(c, l, q.x, 850, q.z ?? 0);
    return (x - c.x) * c.zoom + 800;
  };
  const say = (b, what) => notes.push(`  ${String(b.index).padStart(3)} scene ${b.sceneIndex + 1} ${b.cameraAngle ?? ''}: ${what}`);
  // Who is in the room, and where, in the room's own directions.
  let room = new Map(); let key = '';
  const turn = ([x, z], deg) => { const q = (deg * Math.PI) / 180; return [800 + (x - 800) * Math.cos(q) - z * Math.sin(q), (x - 800) * Math.sin(q) + z * Math.cos(q)]; };
  for (const b of beats) {
    const k = `${b.sceneIndex} ${where(b)}`; if (b.card || k !== key) { room = new Map(); key = k; }
    if (b.card || b.insert) continue;
    const c = cam(b, b.duration * 0.5); const l = lensFor(b.cameraAngle); const view = b.view ?? 0;
    /** Is this spot of the room in the picture? In screen px from its middle, or null. */
    const at = (spot) => { const [x, z] = turn(spot, view); if (z < -l.D * 0.12) return null; /* the lens is looking past them */ const s = l.D / (l.D + z); const px = (x - c.x) * s * c.zoom; return Math.abs(px) < 700 && s * c.zoom > 0.25 ? px : null; };
    const cast = b.cast ?? []; const before = room.size; const solo = cast.length === 1 && c.zoom > 1.5;
    for (const [who, spot] of room) if (!solo && cast.length && !cast.some((m) => m.who === who) && at(spot) !== null) say(b, `${who} is missing, though the lens can see where they stand`);
    for (const m of cast) {
      if (!room.has(m.who) && before && !(m.keys ?? []).some((q) => q.x !== undefined || q.y !== undefined) && m.opacity !== 0 && at(turn([m.x, m.z ?? 0], -view)) !== null) say(b, `${m.who} is suddenly there without having come in`);
      const { s } = body.poseAt(m, b.duration); const q = s ?? m;
      const spot = turn([q.x, q.z ?? 0], -view); const last = (m.keys ?? []).findLast((q) => q.opacity !== undefined)?.opacity ?? m.opacity ?? 1; const up = (m.keys ?? []).findLast((q) => q.y !== undefined)?.y ?? m.y ?? 850;
      // Gone: faded into a hole or the dark, up in the rafters, or out through a door.
      if (last === 0 || up < 100 || (where(b) === 'black_cinder_forge' && spot[1] > 960)) room.delete(m.who); else room.set(m.who, spot);
    }
  }
  for (const b of beats) {
    if (b.card) continue;
    for (const m of b.cast ?? []) {
      if (m.stands === false || m.blur || m.tilt || !b.cameraAngle || b.cameraAngle === 'split_level_vertical' || (m.z ?? 0) !== 0) continue;
      const off = (m.y ?? 850) - feetAt(b.cameraAngle, m.scale ?? 1);
      if (Math.abs(off) >= 60) say(b, `${m.key ?? m.who} is ${Math.round(Math.abs(off))} px ${off > 0 ? 'below' : 'above'} the floor (pose ${m.pose ?? 'stand'})`);
    }
    const a = beats[b.index - 1];
    if (!a || a.card || a.sceneIndex !== b.sceneIndex || where(a) !== where(b) || b.combat || a.combat || a.insert || b.insert) continue;
    if (!['cut', 'match'].includes(joinOf(beats, b.index))) continue;
    const both = (b.cast ?? []).flatMap((m) => { const w = (a.cast ?? []).find((q) => (q.key ?? q.who) === (m.key ?? m.who)); return w ? [[m, seen(b, m, 0), seen(a, w, a.duration), w]] : []; });
    for (let i = 0; i < both.length; i++) for (let k = i + 1; k < both.length; k++) {
      const now = both[i][1] - both[k][1]; const was = both[i][2] - both[k][2];
      if (now * was < 0 && Math.min(Math.abs(now), Math.abs(was)) > 70) say(b, `${both[i][0].who} and ${both[k][0].who} swap sides`);
    }
    for (const [m, x, was, w] of both) {
      if (a.cameraAngle === b.cameraAngle && (a.view ?? 0) === (b.view ?? 0) && Math.abs(x - was) > 160) say(b, `${m.who} jumps ${Math.round(x - was)} px in the same shot`);
      const lost = (w.props ?? []).filter((p) => !(m.props ?? []).includes(p)); const got = (m.props ?? []).filter((p) => !(w.props ?? []).includes(p));
      if (lost.length || got.length) say(b, `${m.who}${lost.length ? ` no longer has ${lost}` : ''}${got.length ? ` suddenly has ${got}` : ''}`);
    }
  }
  n += notes.length;
  const last = beats[beats.length - 1];
  console.log(`${id} ${beats.length} shots, ${beats.filter((b) => b.line).length} lines, at least ${((last.start + last.duration) / 60000).toFixed(1)} min: ${notes.length || 'no'} notes`);
  if (only) console.log(`  ${beats.filter((b) => b.move).length} fight moves; ` + Object.entries(tally).map(([k, v]) => `${k} ${v}`).join(', '));
  if (process.argv.includes('--links')) beats.forEach((b) => { if (!b.card) console.log(`  ${String(b.index).padStart(3)} ${(b.start / 1000).toFixed(1).padStart(6)}s ${(b.cameraAngle ?? '').padEnd(20)} ${links[b.index].transitionIn.padEnd(17)} ${links[b.index].cameraMove.padEnd(17)} ${links[b.index].spatialAnchor}`); });
  if (only || process.argv.includes('--all')) console.log(notes.join('\n'));
}
console.log(`${n} in all`);
process.exit(0);
