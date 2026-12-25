import type { ReactNode } from 'react';
import type { CharacterId } from '../types/episode';
import { INK } from './parts';

/** Colours of the Cave-Drakes. Their bodies are skinned over a live skeleton in BeastRig.tsx. */
export interface Hide { base: string; shade: string; glow: string; /** `hound`: eyes, plates and cracks of magma. `wraith`: bone wings, and no blindness. */ kind?: 'hound' | 'wraith' }
export const HIDES: Partial<Record<CharacterId, Hide>> = {
  drake: { base: '#7b6f69', shade: '#463d3b', glow: '#8fe6ff' },
  drakeB: { base: '#6d6470', shade: '#3f3946', glow: '#ff8a4a' },
  siegeHound: { base: '#4a3634', shade: '#231719', glow: '#ff8a34', kind: 'hound' },
  panther: { base: '#4a5a34', shade: '#20301c', glow: '#8aff9a', kind: 'hound' },
  wraith: { base: '#35283a', shade: '#180f1c', glow: '#ff6a2a', kind: 'wraith' },
};

/** One petrified root: ink, wood, shadow down one side, a worn ridge down the other. */
const Rootlet = ({ d, w, c, o = 3 }: { d: string; w: number; c: Bark; o?: number }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={w + 9} /><path d={d} stroke={c.base} strokeWidth={w} />
    <path d={d} stroke={c.shade} strokeWidth={w * 0.42} transform={`translate(${w * 0.22} ${o})`} /><path d={d} stroke={c.edge} strokeWidth={Math.max(2.5, w * 0.1)} transform={`translate(${-w * 0.24} ${-o})`} opacity={0.8} strokeDasharray={`${w * 2.2} ${w * 0.5} ${w * 0.7} ${w * 0.6}`} />
  </g>
);
interface Bark { base: string; shade: string; edge: string }
/** Obsidian grown over the wood like a scab: one hard light, one crack. */
const Plate = ({ pts, lit: hi, crack, gold }: { pts: string; lit: string; crack?: string; gold?: boolean }) => (
  <g strokeLinejoin="round"><path d={pts} fill="#1b1826" stroke={INK} strokeWidth={6} /><path d={hi} fill="#6a6590" opacity={0.85} />{crack && <><path d={crack} stroke="#050308" strokeWidth={6} fill="none" /><path d={crack} data-rune="3" stroke={gold ? '#ffd676' : '#8a7fb0'} strokeWidth={gold ? 3.5 : 2} fill="none" /></>}</g>
);
/** A conduit in its flesh. The light in it is always going the same way: up. */
const Vein = ({ d, w = 11, out }: { d: string; w?: number; out?: boolean }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 8} /><path d={d} stroke="#8a5f22" strokeWidth={w + 2} />{!out && <><path d={d} stroke="#ffbe4a" strokeWidth={w * 0.62} /><path data-rune="1" d={d} stroke="#fff3c4" strokeWidth={w * 0.36} strokeDasharray="34 22" /></>}</g>
);

/**
 * Root-Golem Sentinel: Alapaap's oldest guard, grown rather than built. Twelve
 * heads tall: braided petrified hardwood, obsidian armour, and golden conduits
 * running to a stolen heart of Prana. `cracked` breaks the chest-plate off the
 * heart, `hollow` is what is left when the heart is gone.
 */
export function RootGolem({ cracked, frozen, hollow }: { cracked?: boolean; frozen?: boolean; hollow?: boolean }): ReactNode {
  const wood: Bark = frozen ? { base: '#86a0b4', shade: '#4a6580', edge: '#e6f7ff' } : { base: '#7d5b45', shade: '#432d29', edge: '#c39c74' };
  const deep: Bark = frozen ? { base: '#5f7b94', shade: '#334b66', edge: '#b9dcf0' } : { base: '#573c33', shade: '#2b1c1e', edge: '#8f6b52' };
  const arm = (s: 1 | -1) => {
    const c = s < 0 ? wood : deep; const m = (d: string) => (s < 0 ? d.replace(/(-?[\d.]+),/g, (_, n) => `${-Number(n)},`) : d);
    return (
      <g data-beast={s < 0 ? 'armA' : 'armB'}>
        <Rootlet c={deep} w={44} d={m('M150,-610 C214,-640 262,-560 240,-400')} /><Rootlet c={c} w={50} d={m('M168,-650 C276,-672 306,-540 262,-392')} /><Rootlet c={c} w={34} d={m('M156,-570 C190,-540 262,-500 218,-396')} />
        <Vein out={hollow} d={m('M150,-560 C214,-590 250,-520 238,-410')} />
        <g data-beast={s < 0 ? 'foreA' : 'foreB'}>
          <Rootlet c={deep} w={50} d={m('M214,-404 C160,-320 176,-230 196,-150')} /><Rootlet c={c} w={56} d={m('M262,-404 C318,-330 322,-220 292,-146')} /><Rootlet c={c} w={46} d={m('M236,-410 C262,-330 214,-240 246,-140')} />
          {/* Fingers that are still roots: they go on looking for something to hold. */}
          {([['M196,-160 C168,-120 176,-84 158,-44', 24], ['M228,-150 C216,-104 226,-66 212,-18', 26], ['M262,-150 C270,-104 262,-60 270,-14', 26], ['M294,-158 C318,-120 306,-82 324,-44', 24]] as const).map(([d, w], i) => <Rootlet key={i} c={i % 2 ? c : deep} w={w} d={m(d)} />)}
          <Vein out={hollow} d={m('M246,-392 C286,-320 236,-240 250,-168')} w={13} />
          <Plate pts={m('M172,-340 L236,-372 L322,-338 L330,-252 L286,-208 L196,-216 L164,-262Z')} lit={m('M184,-332 L234,-358 L262,-346 L196,-300Z')} crack={m('M300,-330 L270,-290 L284,-262 L246,-226')} gold={!hollow} />
        </g>
        <Plate pts={m('M112,-640 L168,-716 L262,-718 L330,-640 L318,-560 L250,-528 L196,-560 L132,-570Z')} lit={m('M136,-642 L178,-698 L246,-700 L200,-650Z')} crack={m('M296,-650 L262,-622 L276,-592 L238,-560')} gold={!hollow} />
        <Rootlet c={c} w={17} d={m('M196,-716 C206,-752 186,-776 204,-812')} /><Rootlet c={c} w={15} d={m('M250,-712 C276,-744 268,-766 300,-790')} />
      </g>
    );
  };
  const leg = (s: 1 | -1) => {
    const c = s < 0 ? wood : deep; const m = (d: string) => (s < 0 ? d.replace(/(-?[\d.]+),/g, (_, n) => `${-Number(n)},`) : d);
    return (
      <g data-beast={s < 0 ? 'gLegA' : 'gLegB'}>
        <Rootlet c={deep} w={54} d={m('M66,-310 C48,-210 96,-130 66,-24')} /><Rootlet c={c} w={60} d={m('M122,-318 C160,-220 96,-140 128,-24')} /><Rootlet c={c} w={36} d={m('M92,-312 C116,-220 60,-130 100,-20')} />
        {(['M66,-34 C50,-10 26,-6 6,0', 'M92,-26 C92,-10 86,-4 74,2', 'M128,-28 C150,-8 176,-8 200,0'] as const).map((d, i) => <Rootlet key={i} c={i === 1 ? deep : c} w={28} d={m(d)} />)}
        <Vein out={hollow} d={m('M96,-300 C130,-210 84,-130 104,-50')} w={9} />
        <Plate pts={m('M44,-216 L98,-244 L152,-214 L150,-150 L104,-118 L56,-146Z')} lit={m('M58,-208 L98,-230 L116,-220 L70,-178Z')} crack={m('M136,-204 L112,-180 L122,-150')} gold={!hollow} />
      </g>
    );
  };
  return (
    <g>
      {leg(1)}{leg(-1)}{arm(1)}
      {/* The trunk: braided from the hips up, and darker where the light does not reach. */}
      <path d="M-170,-590 C-150,-700 150,-700 170,-590 C160,-450 124,-360 112,-282 L-112,-282 C-124,-360 -160,-450 -170,-590Z" fill={deep.shade} stroke={INK} strokeWidth={6} />
      {([['M96,-284 C166,-380 96,-500 166,-630', 48, 1], ['M-96,-284 C-166,-380 -96,-500 -166,-630', 50, 0], ['M60,-280 C-40,-350 70,-420 120,-520', 38, 1], ['M-60,-280 C50,-340 -70,-420 -124,-520', 42, 0], ['M0,-280 C-20,-320 24,-350 0,-392', 36, 0], ['M-130,-660 C-60,-700 -60,-600 -20,-690', 38, 0], ['M130,-660 C60,-700 60,-600 20,-690', 36, 1]] as const).map(([d, w, far], i) => <Rootlet key={i} c={far ? deep : wood} w={w} d={d} />)}
      {(['M-86,-300 C-150,-390 -110,-430 -66,-450', 'M86,-300 C150,-390 110,-430 66,-450', 'M-150,-600 C-120,-560 -100,-540 -62,-520', 'M150,-600 C120,-560 100,-540 62,-520', 'M0,-660 L0,-570'] as const).map((d) => <Vein key={d} d={d} out={hollow} />)}
      {/* The heart: a glass sphere of light that belongs to somebody else. */}
      <circle cy={-482} r={92} fill="#0b0608" stroke={INK} strokeWidth={8} /><circle cy={-482} r={86} fill="none" stroke="#8a5f22" strokeWidth={15} /><circle cy={-482} r={93} fill="none" stroke="#e8b04c" strokeWidth={4} />
      {hollow ? (
        <><path d="M-60,-520 L-26,-500 L-44,-470 L-70,-476Z M58,-530 L30,-500 L60,-484Z M-30,-424 L0,-446 L34,-426 L6,-410Z" fill="#e8b04c" stroke={INK} strokeWidth={4} /><path d="M-70,-440 L-100,-400 M66,-436 L104,-392 M-20,-560 L-34,-612 M40,-556 L62,-606" stroke="#050308" strokeWidth={9} /></>
      ) : (
        <><circle cy={-482} r={70} fill={cracked ? '#ffd676' : '#b06f1e'} /><circle data-rune="0" cy={-482} r={cracked ? 52 : 40} fill={cracked ? '#fffbe2' : '#ffcf5e'} />
          {cracked ? <path d="M-62,-522 L-20,-492 L-34,-454 L8,-430 M58,-530 L22,-504 L38,-470 M-12,-548 L4,-510 M38,-470 L62,-440" stroke="#5a2a08" strokeWidth={6} fill="none" strokeLinejoin="round" />
            : <><Plate pts="M-104,-556 L-34,-578 L-14,-520 L-46,-482 L-22,-430 L-60,-392 L-110,-420 L-124,-490Z" lit="M-92,-546 L-42,-562 L-32,-540 L-88,-506Z" crack="M-60,-560 L-74,-516 L-52,-490" gold /><Plate pts="M104,-556 L38,-580 L16,-526 L44,-480 L18,-428 L58,-390 L110,-420 L124,-490Z" lit="M44,-566 L62,-560 L48,-520 L30,-526Z" crack="M92,-520 L66,-500 L78,-450 L58,-420" gold /></>}</>
      )}
      <g data-beast="gHead">
        {/* A crown nobody carved. */}
        {([['M-40,-742 C-84,-760 -92,-806 -136,-822', 18], ['M-26,-758 C-54,-800 -34,-836 -58,-872', 17], ['M4,-762 C-2,-810 18,-840 4,-892', 18], ['M30,-756 C62,-796 46,-832 76,-862', 17], ['M42,-740 C86,-756 98,-800 142,-812', 17], ['M-92,-790 C-104,-812 -98,-830 -108,-848', 11], ['M98,-784 C104,-812 118,-822 116,-846', 11]] as const).map(([d, w], i) => <Rootlet key={i} c={i % 2 ? deep : wood} w={w} d={d} o={1} />)}
        <path d="M-54,-684 C-66,-740 -40,-776 0,-778 C40,-776 66,-740 54,-684 L30,-658 L-30,-658Z" fill={wood.base} stroke={INK} strokeWidth={6} /><path d="M14,-777 C46,-770 66,-736 54,-684 L30,-658 L8,-658Z" fill={wood.shade} />
        <Plate pts="M-52,-736 L-30,-772 L0,-782 L30,-772 L52,-736 L16,-726 L0,-704 L-16,-726Z" lit="M-42,-738 L-24,-766 L-4,-772 L-14,-738Z" />
        <path d="M-46,-722 L-14,-712 L-18,-696 L-42,-702Z M46,-722 L14,-712 L18,-696 L42,-702Z" fill="#050305" />{!hollow && <path data-rune="2" d="M-40,-712 L-20,-704 M40,-712 L20,-704" stroke="#ffd676" strokeWidth={8} strokeLinecap="round" />}
        <path d="M-26,-684 L-15,-692 L-6,-682 L4,-692 L14,-682 L26,-690 L22,-668 L-22,-668Z" fill="#050305" />
      </g>
      {arm(-1)}
      {frozen && [[-150, -590, 1.1], [130, -400, 0.9], [-80, -330, 1], [70, -640, 0.8], [-240, -470, 0.9], [230, -560, 0.8]].map(([x, y, k]) => <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M-26,20 L-14,-30 L-4,6 L8,-48 L16,2 L30,-22 L30,24Z" fill="#d9f4ff" stroke="#6fa9cc" strokeWidth={3} strokeLinejoin="round" />)}
    </g>
  );
}
