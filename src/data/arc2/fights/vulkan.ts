import { bout } from '../../bout';
import { power } from '../../tell';
import type { Line } from '../../../types/episode';
import { NOON } from '../kit';

/**
 * THE DUEL OF THE SMITH'S HONOR. Kaelen v. Master-Armorer Vulkan.
 * A man who hits as hard as a falling house, against a boy who reads steel. The
 * fire goes into the blade and does not come out: what comes out is one step.
 */
const f = bout('Kaelen vs. Vulkan', { who: 'kaelen', props: ['wristRibbon', 'baga', 'hiltRing'], rim: '#9fc4ff', trail: 'eclipse', reach: 330 }, { who: 'champion', props: ['warHammer'], rim: '#ff8a3a', trail: 'fire', reach: 340 }, { x: [330, 1270], stage: { ambience: 'arena', light: { rim: NOON, side: 1, brightness: 1.03 } } });

export const vulkanDuel = (say: Record<'crowd1' | 'zephyr' | 'vulkan1' | 'kaelen1' | 'vulkan2' | 'mayari' | 'tala' | 'vulkan3' | 'kaelen2' | 'crowd2' | 'vulkan4' | 'kaelen3' | 'kaelen4', Line>, box: (l: Line, who: 'mayari' | 'tala' | 'zephyr') => ReturnType<typeof f.face>) => f.wrap([
  ...f.face({ ms: 4600, cues: [{ at: 300, sfx: ['gong', 'crowd'] }] }),
  // The first blow. The whole arena thinks it is also the last.
  ...f.surge('R', 'fire', { stands: true, line: say.crowd1, cues: [{ at: 3400, sfx: 'crowd' }] }),
  ...box(say.zephyr, 'zephyr'),
  ...f.face({ on: 'L', ms: 5200, L: { pose: 'weapon_lock_brace', expression: 'cold' }, line: say.vulkan1, cues: [{ at: 200, sfx: 'hum', vfx: [{ type: 'drain', at: 'kaelen.tip', dur: 4600, amount: 1.4 }, { type: 'heatdraw', at: 'kaelen.tip', to: 'champion.hand', dur: 4200, amount: 1 }] }] }),
  ...f.round([['R', 'over', 'slip'], ['L', 'rise', 'block'], ['R', 'across', 'duck']], { line: say.kaelen1 }),
  // The pommel, once, exactly where the plates meet.
  ...f.round([['R', 'over', 'slip', 'heavy'], ['L', 'shoulder', 'hit'], ['L', 'across', 'block']], { line: say.vulkan2 }),
  ...box(say.mayari, 'mayari'), ...box(say.tala, 'tala'),
  ...f.surge('R', 'fire', { line: say.vulkan3, cues: [{ at: 2400, sfx: 'ignite', vfx: { type: 'firestorm', at: [500, 838], dur: 3800, amount: 1 } }] }),
  ...f.face({ on: 'L', L: { pose: 'coil_anticipation', expression: 'cold' }, line: say.kaelen2, stage: { ambience: 'silence', score: null, drain: 0.6 }, cues: power('kaelen', 'eclipse', 300, 3400) }),
  ...f.round([['R', 'over', 'slip'], ['R', 'across', 'slip'], ['R', 'low', 'hop'], ['L', 'across', 'block']], { line: say.crowd2, cues: [{ at: 900, sfx: 'whoosh', vfx: { type: 'gravity', at: 'kaelen.feet', dur: 1800, amount: 0.6 } }] }),
  ...f.round([['R', 'over', 'slip', 'heavy'], ['L', 'low', 'back'], ['R', 'across', 'duck']], { line: say.vulkan4 }),
  ...f.finish('L', { line: say.kaelen3, cut: 'rise', cues: [{ at: 700, sfx: 'anvil' }] }),
  ...f.face({ ms: 7600, line: say.kaelen4, L: { pose: 'idle_breathe', expression: 'cold' }, R: { pose: 'kneel_exhausted', expression: 'shock', props: [] }, cues: [{ at: 5200, sfx: 'crowd', gain: 1 }] }),
]);
