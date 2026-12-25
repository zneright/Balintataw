import { useEffect, useMemo, useRef, useState } from 'react';
import type { CharacterId, InsertSpec } from '../types/episode';
import { useEngine, useFrame } from '../engine/context';
import { clamp, ramp, rng } from '../engine/math';
import { sliver } from '../rigs/marks';
import { BagaTalim, Chakram } from '../rigs/props';
import { Draw, Frame16x9, G, flicker } from './insertKit';
import { combatInsert } from './CombatInserts';
import { storyInsert } from './StoryInserts';
import { northInsert } from './NorthInserts';
import { arc2Insert } from './Arc2Inserts';

/**
 * Inserts are full-frame close-ups drawn for one story purpose. Each is a pure
 * function of beat time, so it pauses, scrubs and hit-stops with everything else.
 */
/** Hammer travel around a list of impact times: 0 on the steel, 1 fully raised. */
function lift(t: number, strikes: number[]) {
  let v = 1;
  for (const s of strikes) {
    if (t < s && t > s - 170) v = Math.min(v, 1 - Math.pow((t - (s - 170)) / 170, 2.4));
    if (t >= s && t < s + 420) v = Math.min(v, 1 - Math.pow(1 - (t - s) / 420, 2.2));
  }
  return v;
}
const sinceStrike = (t: number, strikes: number[]) => strikes.reduce((m, s) => (t >= s ? Math.min(m, t - s) : m), 9999);

const AnvilTop = () => (
  <>
    <path d="M-20,640 L180,560 L1620,560 L1620,900 L300,900 L240,740Z" fill="url(#i-steel)" />
    <path d="M-20,640 L180,560 L1620,560 L1620,590 L200,592Z" fill="#a39aa0" opacity={0.7} />
    <path d="M420,650 l120,8 M700,700 l190,-6 M1080,640 l150,10 M980,800 l210,-8" stroke="#0a0809" strokeWidth={5} opacity={0.5} />
  </>
);
const HammerHead = () => (
  <>
    <path d="M150,-150 L980,-520 L1010,-460 L190,-90Z" fill="#5a3a26" stroke="#0a0708" strokeWidth={7} />
    <path d="M190,-116 L990,-476" stroke="#8d6242" strokeWidth={8} />
    <path d="M-150,-250 L170,-270 L210,-230 L214,-30 L176,0 L-150,0 L-184,-32 L-188,-220Z" fill="#4e4b55" stroke="#0a0708" strokeWidth={8} />
    <path d="M-150,-250 L170,-270 L210,-230 L-188,-220Z" fill="#85808c" />
    <path d="M60,-226 L210,-230 L214,-30 L176,0 L60,0Z" fill="#2a2830" />
    <path d="M-184,-32 L214,-30" stroke="#ff9a4a" strokeWidth={6} />
  </>
);

/** Rhythmic forging. The viewer can add their own blows. */
function Forging({ spec }: { spec: InsertSpec }) {
  const engine = useEngine();
  const [extra, setExtra] = useState<number[]>([]);
  const now = useRef(0);
  const last = useRef(-999);
  useFrame((f) => { now.current = f.elapsed; });
  const strikes = useMemo(() => [...(spec.strikes ?? []), ...extra], [spec.strikes, extra]);
  const strike = () => {
    const at = now.current + 90;
    if (at - last.current < 260) return;
    last.current = at;
    setExtra((x) => [...x.slice(-6), at]);
    window.setTimeout(() => engine.fire({ at: 0, sfx: 'anvil', shake: 0.45, hitStop: 60, vfx: [{ type: 'sparks', at: [800, 520], amount: 1.1 }] }), 90);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key.toLowerCase() === 'f' && !e.repeat) strike(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  return (
    <>
      <Frame16x9 bg="#0a0506">
        <G o={(_, time) => 0.5 * flicker(time)}><ellipse cx={1300} cy={420} rx={1100} ry={620} fill="url(#i-heat)" /></G>
        <G tf={(t) => `translate(0 ${lift(t, strikes) < 0.04 ? 7 : 0})`}>
          <AnvilTop />
          {/* Baga-Talim, half awake: glowing steel with dark runes. */}
          <path d="M60,520 L1240,504 L1500,532 L1240,566 L60,572Z" fill="url(#i-blade)" stroke="#2a0c08" strokeWidth={5} />
          <path d="M160,540 L1160,530 L1230,536 L1160,544 L160,552Z" fill="#1a0a0a" />
          <path d="M70,524 L1238,508" stroke="#fff0c0" strokeWidth={5} opacity={0.8} />
          <G o={(t) => 0.35 + Math.exp(-sinceStrike(t, strikes) / 420)} blend><ellipse cx={800} cy={530} rx={620} ry={210} fill="url(#i-ember)" /></G>
        </G>
        <G tf={(t) => { const v = lift(t, strikes); return `translate(${800 + v * 90} ${512 - v * 430}) rotate(${v * 24})`; }}><HammerHead /></G>
        <G o={(t) => Math.exp(-sinceStrike(t, strikes) / 90)} blend><circle cx={800} cy={520} r={620} fill="url(#i-ember)" /></G>
      </Frame16x9>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); strike(); }}
        className="pointer-events-auto absolute right-[4%] top-[12%] z-10 rounded-sm border border-amber-300/50 bg-black/60 px-[1.6cqw] py-[0.8cqw] text-left text-amber-100 transition hover:border-amber-200 hover:bg-amber-900/60 active:scale-95"
      >
        <span className="block font-display text-[clamp(14px,1.8cqw,28px)] leading-tight">Pumukpok</span>
        <span className="block text-[clamp(11px,1.05cqw,16px)] text-amber-100/80">Strike the steel (F)</span>
      </button>
    </>
  );
}

function Quench() {
  const crystals = useMemo(() => {
    const r = rng(23);
    return Array.from({ length: 34 }, (_, i) => {
      const a = (i / 34) * Math.PI * 2;
      return { x: 800 + Math.cos(a) * 508, y: 540 + Math.sin(a) * 128, a: (Math.atan2(Math.sin(a) * 128, Math.cos(a) * 508) * 180) / Math.PI, s: 0.55 + r() * 0.95, at: 2500 + Math.abs(Math.PI - a) * 620 + r() * 260 };
    });
  }, []);
  return (
    <Frame16x9 bg="#080507">
      <G o={(t, time) => 0.42 * flicker(time) * (1 - ramp(t, 1500, 2400))}><ellipse cx={300} cy={300} rx={1000} ry={700} fill="url(#i-heat)" /></G>
      <G o={(t) => 0.62 * ramp(t, 1700, 2600)}><ellipse cx={800} cy={540} rx={1100} ry={620} fill="url(#i-cold)" /></G>
      {/* Barrel. */}
      <path d="M270,540 L330,960 L1270,960 L1330,540Z" fill="#2b1a13" stroke="#0a0607" strokeWidth={8} />
      {[420, 560, 700, 850, 1000, 1150].map((x) => <path key={x} d={`M${x},640 L${x + (x - 800) * -0.06},960`} stroke="#0d0807" strokeWidth={7} />)}
      <path d="M292,700 Q800,870 1308,700 L1300,752 Q800,924 300,752Z" fill="#54474a" stroke="#0a0607" strokeWidth={6} />
      <ellipse cx={800} cy={540} rx={532} ry={142} fill="#3d261a" stroke="#0a0607" strokeWidth={8} />
      <ellipse cx={800} cy={546} rx={470} ry={112} fill="#0c0a10" />
      <G o={(t) => 1 - ramp(t, 1500, 900)}><ellipse cx={800} cy={552} rx={300} ry={62} fill="url(#i-ember)" /></G>
      {/* The blade goes in hot and comes to rest cold. */}
      <clipPath id="quench-clip"><path d="M0,-400 L1600,-400 L1600,560 L1010,560 Q800,610 590,560 L0,560Z" /></clipPath>
      <g clipPath="url(#quench-clip)">
        <G tf={(t) => `translate(800 ${-330 + 520 * ramp(t, 500, 620, 'inOut')}) scale(2.3)`}>
          <BagaTalim />
          <G o={(t) => 0.85 * (1 - ramp(t, 1100, 1100))}><path d="M-24,26 L-27,250 L-20,300 L4,336 L27,290 L25,26Z" fill="#ff7a24" /></G>
        </G>
      </g>
      {[0, 1, 2].map((i) => (
        <G key={i} o={(t) => Math.sin(clamp((t - 1100 - i * 260) / 1500) * Math.PI) * 0.9}><G tf={(t) => { const k = clamp((t - 1100 - i * 260) / 1500); return `translate(800 556) scale(${0.3 + k * 1.2} ${0.3 + k * 1.2}) translate(-800 -556)`; }}><ellipse cx={800} cy={556} rx={390} ry={92} fill="none" stroke="#9fd8ff" strokeWidth={5} /></G></G>
      ))}
      {/* Frost instead of steam. */}
      <Draw at={2400} dur={2300} stroke="#dff3ff" strokeWidth={17} d="M800,682 C500,682 268,620 268,540 C268,460 500,398 800,398 C1100,398 1332,460 1332,540 C1332,620 1100,682 800,682" />
      <G o={(t) => 0.8 * ramp(t, 3000, 1600)}><ellipse cx={800} cy={546} rx={470} ry={112} fill="#bfe6ff" opacity={0.32} /><path d="M420,540 L620,520 L700,570 L900,540 L1010,590 L1180,556 M620,520 L660,470 M900,540 L960,480 L1100,490 M700,570 L640,620" stroke="#f0faff" strokeWidth={3.4} fill="none" opacity={0.75} /></G>
      {crystals.map((c, i) => (
        <G key={i} tf={(t) => `translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.s * ramp(t, c.at, 700)})`}>
          <path d="M0,0 L74,-9 L112,0 L74,9Z M20,0 L58,-34 L64,-26 L34,2Z M30,0 L66,30 L58,36 L24,4Z" fill="#e8f7ff" stroke="#7fbdea" strokeWidth={2} />
        </G>
      ))}
    </Frame16x9>
  );
}

/** Hot ginger tea, poured. Bread and sweet potato beside it. */
function Salabat() {
  const bun = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={150} ry={104} fill="#c06f2c" stroke="#0a0607" strokeWidth={9} /><ellipse cx={-14} cy={-26} rx={112} ry={62} fill="#efae58" /><path d="M-84,-22 Q-6,-84 86,-26" fill="none" stroke="#8a4a1c" strokeWidth={9} strokeLinecap="round" /><path d="M-92,-46 Q-60,-76 -20,-80" fill="none" stroke="#fff0c4" strokeWidth={8} strokeLinecap="round" /></g>
  );
  return (
    <Frame16x9 bg="#1c0e08">
      <G tf={(t) => `translate(800 450) scale(${1.02 + t * 0.00002}) translate(-800 -450)`}>
        <path d="M-60,470 L1660,470 L1660,960 L-60,960Z" fill="#8a5430" /><path d="M-60,590 H1660 M-60,740 H1660" stroke="#4a2917" strokeWidth={8} /><path d="M-60,470 H1660" stroke="#0a0607" strokeWidth={10} />
        <G o={(_, time) => 0.7 * flicker(time)}><ellipse cx={1500} cy={180} rx={900} ry={560} fill="url(#i-heat)" /></G>
        <path d="M120,760 Q520,560 1500,640 Q1560,760 1180,850 Q500,930 120,760Z" fill="#3f7a3a" stroke="#0a0607" strokeWidth={9} /><path d="M130,762 Q700,690 1500,660" stroke="#8cc063" strokeWidth={9} fill="none" />
        {bun(1130, 560, 0.86)}{bun(1390, 590, 0.9)}{bun(1250, 690, 1)}
        <g transform="translate(330 690) rotate(-8)"><path d="M-190,10 C-130,-96 90,-104 190,-10 C100,74 -120,80 -190,10Z" fill="#8c3f52" stroke="#0a0607" strokeWidth={9} /><path d="M-120,-34 Q0,-76 110,-40" stroke="#d98a98" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={168} cy={-6} rx={34} ry={48} fill="#ffb347" stroke="#0a0607" strokeWidth={8} /></g>
        {/* The stream, then the cup in front of it. */}
        <G o={(t) => ramp(t, 260, 160) * (1 - ramp(t, 2500, 200))} tf={(_, time) => `translate(${Math.sin(time * 0.02) * 2} 0)`}><path d="M716,276 C756,320 762,400 760,600 L786,600 C790,380 786,320 744,256Z" fill="#e8962e" stroke="#7a3d10" strokeWidth={5} /><path d="M740,296 C770,360 772,420 771,590" stroke="#ffe2a0" strokeWidth={6} fill="none" /></G>
        <path d="M600,520 L950,520 C950,700 890,800 850,808 L700,808 C660,800 600,700 600,520Z" fill="#c9b08a" stroke="#0a0607" strokeWidth={10} /><path d="M820,522 L948,522 C948,700 888,796 850,804 L790,804Z" fill="#8f764c" />
        <ellipse cx={775} cy={520} rx={175} ry={46} fill="#4a2a14" stroke="#0a0607" strokeWidth={10} />
        <G tf={(t) => { const k = ramp(t, 380, 2100); return `translate(775 ${540 - k * 18}) scale(${0.55 + k * 0.4} ${0.55 + k * 0.4})`; }}><ellipse rx={168} ry={42} fill="#e08f2c" /><ellipse cx={-40} cy={-8} rx={80} ry={14} fill="#ffce73" /></G>
        <G o={(t) => ramp(t, 260, 160) * (1 - ramp(t, 2500, 200))} tf={(_, time) => `translate(772 528) scale(${1 + 0.16 * Math.sin(time * 0.03)})`}><ellipse rx={52} ry={14} fill="none" stroke="#fff0c4" strokeWidth={6} /></G>
        {/* The kettle, tipping in and away again. */}
        <G tf={(t) => { const k = ramp(t, 0, 320, 'inOut') * (1 - ramp(t, 2480, 420, 'inOut')); return `translate(${430 - (1 - k) * 120} ${176 - (1 - k) * 260}) rotate(${6 + k * 20})`; }}>
          <path d="M-190,-120 C-300,-20 -230,170 -110,176 L130,176 C240,150 250,0 170,-120Z" fill="#4a2a22" stroke="#0a0607" strokeWidth={11} /><path d="M176,-30 L330,-60 L322,-16 L204,70Z" fill="#4a2a22" stroke="#0a0607" strokeWidth={10} /><path d="M-190,-126 H176" stroke="#2b1712" strokeWidth={30} /><path d="M-170,-60 C-220,20 -190,110 -130,140" stroke="#b8683a" strokeWidth={10} fill="none" strokeLinecap="round" />
        </G>
        {[0, 1, 2, 3].map((i) => <G key={i} o={(t, time) => ramp(t, 700, 900) * 0.5 * Math.sin((((time * 0.0003 + i / 4) % 1)) * Math.PI)} tf={(_, time) => `translate(${690 + i * 58 + Math.sin(time * 0.0016 + i) * 18} ${500 - ((time * 0.0003 + i / 4) % 1) * 330})`}><path d="M0,0 Q-34,-54 4,-104 Q38,-150 6,-200" stroke="#fff4e2" strokeWidth={20} fill="none" strokeLinecap="round" /></G>)}
      </G>
    </Frame16x9>
  );
}

function AshBlood() {
  return (
    <Frame16x9 bg="#040304">
      <G o={(_, time) => 0.24 * flicker(time)}><ellipse cx={1450} cy={200} rx={900} ry={600} fill="url(#i-heat)" /></G>
      <G tf={(t, time) => `translate(${Math.sin(time * 0.045) * 2.4} ${Math.sin(time * 0.05) * 2}) translate(800 470) scale(${1.02 + t * 0.00002}) translate(-800 -470)`}>
        {/* A broad, scarred palm around a linen rag. */}
        <path d="M240,960 C260,760 300,640 440,560 C560,470 1040,470 1160,560 C1300,650 1340,780 1360,960Z" fill="#7a4e34" stroke="#0a0607" strokeWidth={9} />
        <path d="M900,500 C1040,490 1120,530 1160,560 C1300,650 1340,780 1360,960 L960,960Z" fill="#4b2d1e" />
        <path d="M310,440 Q420,440 500,350 Q600,300 740,350 Q840,340 930,270 Q990,370 1090,400 Q1200,420 1190,540 Q1200,650 1290,720 Q1130,700 1040,770 Q900,820 770,770 Q640,730 560,800 Q500,850 400,840 Q470,740 420,620 Q400,510 310,440Z" fill="#cdbfa6" stroke="#0a0607" strokeWidth={8} />
        <path d="M930,270 Q990,370 1090,400 Q1200,420 1190,540 Q1200,650 1290,720 Q1130,700 1040,770 Q960,797 880,795 C1010,650 1010,440 930,270Z" fill="#8d8069" />
        <path d="M330,455 Q560,470 690,530 M430,820 Q600,700 720,630 M740,360 Q740,430 770,480 M1180,530 Q1020,530 910,560 M1250,705 Q1040,680 890,620" stroke="#6f634f" strokeWidth={7} fill="none" />
        {/* Black, calcified, still faintly glowing at the edges. */}
        <G tf={(t) => { const k = ramp(t, 500, 900); return `translate(790 ${548 - (1 - k) * 330}) scale(${0.25 + k * 0.75})`; }}>
          <path d="M-90,-10 C-80,-70 -20,-60 10,-76 C60,-90 100,-40 92,0 C110,40 50,70 10,62 C-30,86 -100,50 -90,-10Z" fill="#0c0709" />
          <path d="M-40,-30 L-8,-44 L16,-20 L-6,8 L-34,2Z M20,6 L52,-14 L66,14 L38,34Z M-30,22 L-2,18 L4,40 L-22,46Z" fill="#3a3336" stroke="#0a0607" strokeWidth={3} />
          <path d="M-36,-28 L-8,-40 M24,6 L52,-10" stroke="#a49a9c" strokeWidth={4} />
          <circle cx={-128} cy={40} r={13} fill="#0c0709" /><circle cx={124} cy={-46} r={9} fill="#0c0709" /><circle cx={96} cy={84} r={11} fill="#0c0709" />
          <G o={(_, time) => 0.4 + 0.4 * Math.sin(time * 0.006)}><path d="M-60,-8 C-50,-50 -10,-40 16,-52 M30,48 C50,44 74,30 76,6" stroke="#ff6a2a" strokeWidth={3.4} fill="none" /></G>
        </G>
        {/* Then the fist closes over it. */}
        {[0, 1, 2, 3].map((i) => (
          <G key={i} tf={(t) => { const k = ramp(t, 2300 + i * 80, 460, 'inOut'); return `translate(${470 + i * 178} ${-340 + k * 660}) rotate(${(1 - k) * -10})`; }}>
            <path d="M-78,-220 C-90,80 -84,210 -50,270 Q0,310 50,270 C84,210 90,80 78,-220Z" fill={i > 1 ? '#5f3c28' : '#8a5a3c'} stroke="#0a0607" strokeWidth={8} />
            <path d="M-54,40 Q0,60 54,40 M-50,70 Q0,88 50,70" stroke="#3e2417" strokeWidth={6} fill="none" />
            <path d="M-34,214 Q0,196 34,214 L30,262 Q0,280 -30,262Z" fill="#b08a70" stroke="#0a0607" strokeWidth={4} />
          </G>
        ))}
      </G>
    </Frame16x9>
  );
}

function SignetRing() {
  return (
    <Frame16x9 bg="#080405">
      <G tf={(t) => `translate(800 450) scale(${1.0 + t * 0.00006}) translate(-800 -450)`}>
        <path d="M0,0 L1600,0 L1600,900 L0,900Z" fill="url(#i-dark)" />
        {/* Leather folds of the bellows, breathing. */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <G key={i} tf={(_, time) => `translate(${Math.sin(time * 0.0016 + i * 0.4) * (i - 2.5) * 7} 0)`}>
            <path d={`M${-60 + i * 300},-20 Q${70 + i * 300},450 ${-60 + i * 300},920 L${110 + i * 300},920 Q${230 + i * 300},450 ${110 + i * 300},-20Z`} fill={i % 2 ? '#3f2116' : '#2b150f'} stroke="#080404" strokeWidth={10} />
            <path d={`M${-40 + i * 300},20 Q${84 + i * 300},450 ${-40 + i * 300},880`} stroke="#7d4a2c" strokeWidth={4} strokeDasharray="16 13" fill="none" opacity={0.65} />
          </G>
        ))}
        <path d="M480,470 Q800,300 1130,470 Q800,690 480,470Z" fill="#040203" stroke="#120807" strokeWidth={12} />
        <G o={(_, time) => 0.42 * flicker(time)}><ellipse cx={800} cy={480} rx={360} ry={170} fill="url(#i-ember)" /></G>
        <G tf={(_, time) => `translate(805 480) rotate(${Math.sin(time * 0.0009) * 3})`}>
          <ellipse rx={128} ry={104} cy={26} fill="none" stroke="#3b2208" strokeWidth={44} />
          <ellipse rx={128} ry={104} cy={26} fill="none" stroke="#c18d34" strokeWidth={32} />
          <path d="M-126,30 A128,104 0 0 1 -40,-68" stroke="#ffe9ac" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M-96,-92 L-64,-152 L64,-152 L96,-92 L60,-34 L-60,-34Z" fill="#a8741f" stroke="#2a1606" strokeWidth={7} />
          <path d="M-74,-94 L-50,-138 L50,-138 L74,-94 L46,-48 L-46,-48Z" fill="#6d1018" stroke="#ffd680" strokeWidth={4} />
          {/* The lion crest, crossed by a deep scar. */}
          <path d="M-32,-74 L-38,-108 L-20,-122 L0,-128 L20,-122 L38,-108 L32,-74 L16,-58 L0,-52 L-16,-58Z M-16,-100 L-6,-94 M16,-100 L6,-94 M-9,-78 L0,-72 L9,-78 M0,-88 L0,-72" fill="#e8b34a" stroke="#2a1606" strokeWidth={4} />
          <path d="M-70,-54 L-14,-88 L14,-96 L66,-140" stroke="#1a0a06" strokeWidth={9} fill="none" /><path d="M-68,-50 L-12,-84 L16,-92 L66,-134" stroke="#f0cf8a" strokeWidth={2.4} fill="none" />
        </G>
        <G tf={(t) => `translate(752 372) rotate(${t * 0.03}) scale(${Math.sin(clamp((t - 900) / 1300) * Math.PI) * 1.5})`} blend>
          <circle r={120} fill="url(#i-gold)" /><path d="M0,-170 L9,-9 L170,0 L9,9 L0,170 L-9,9 L-170,0 L-9,-9Z" fill="#fffbe8" />
        </G>
      </G>
    </Frame16x9>
  );
}

interface EyeLook { skin: string; shade: string; dark: string; light: string; brow: string; lid: number; tilt: number; hair: string; /** The left eye, when it is a different colour. */ left?: [dark: string, light: string] }
const EYES: Partial<Record<CharacterId, EyeLook>> = {
  kaelen: { skin: '#b07850', shade: '#5f3a28', dark: '#7a3c04', light: '#ffc83e', brow: '#121015', lid: 1, tilt: 9, hair: '#17141b' },
  soren: { skin: '#ecccb9', shade: '#a87f80', dark: '#1f3a6c', light: '#8cc2f4', brow: '#434b5e', lid: 0.6, tilt: 7, hair: '#dfe5ef' },
  tala: { skin: '#c08a62', shade: '#6d4232', dark: '#5e0510', light: '#ff4a55', brow: '#2a0c12', lid: 0.92, tilt: 8, hair: '#3c0c16' },
  alab: { skin: '#c78d5f', shade: '#7a4226', dark: '#5a1606', light: '#ff7a2c', brow: '#1c0d0a', lid: 0.74, tilt: 15, hair: '#2a1210' },
  vane: { skin: '#cdbfae', shade: '#82766e', dark: '#4d3f05', light: '#f0cf2e', brow: '#8f8478', lid: 0.6, tilt: 12, hair: '#bfb09e' },
  zephyr: { skin: '#d3a27c', shade: '#83593f', dark: '#0b4a2c', light: '#3fe08a', brow: '#a88c4a', lid: 0.9, tilt: 5, hair: '#f0dfa4', left: ['#174f86', '#8fdcff'] },
  mayari: { skin: '#d9ac8a', shade: '#8f6552', dark: '#34336e', light: '#c3c8f2', brow: '#1b2048', lid: 0.96, tilt: 3, hair: '#1f2862' },
  champion: { skin: '#a8714a', shade: '#5c3622', dark: '#5a2a06', light: '#f0963a', brow: '#1c100c', lid: 0.6, tilt: 16, hair: '#2c1a14' },
  dayaw: { skin: '#c98f64', shade: '#7a4a30', dark: '#7d1406', light: '#ffab2e', brow: '#2a0c10', lid: 0.68, tilt: 12, hair: '#4a0f18' },
  lira: { skin: '#c48c61', shade: '#8a583d', dark: '#5d3f12', light: '#d8a848', brow: '#3d2115', lid: 1.12, tilt: -2, hair: '#5b3220' },
  lakan: { skin: '#b4734a', shade: '#6a3d28', dark: '#6a2f06', light: '#f29a2a', brow: '#1f1412', lid: 0.82, tilt: 10, hair: '#1a1215' },
  hiraya: { skin: '#c98e62', shade: '#835239', dark: '#3f5a08', light: '#d6d83a', brow: '#1d4a34', lid: 1.02, tilt: 9, hair: '#185539' },
  arkitekto: { skin: '#efe6d4', shade: '#a0927c', dark: '#5a3aa8', light: '#9ff0e0', brow: '#d8b050', lid: 0.6, tilt: 10, hair: '#3a3036' },
  daki: { skin: '#a26d4a', shade: '#55331f', dark: '#2b1a10', light: '#c08a4a', brow: '#8f8a88', lid: 0.7, tilt: 14, hair: '#a26d4a' },
};
function EyesCloseUp({ spec }: { spec: InsertSpec }) {
  const who = spec.who ?? 'kaelen';
  const e = EYES[who] ?? EYES.kaelen!;
  const [from, to] = spec.look ?? [0, 0];
  const snap = spec.snapAt ?? 900;
  const lookAt = (t: number) => from + (to - from) * ramp(t, snap, 90, 'out');
  const eye = (s: -1 | 1) => {
    const h = 108 * e.lid;
    const [dark, light] = s > 0 && e.left ? e.left : [e.dark, e.light];
    const almond = `M-205,26 C-130,${-h} 10,${-h * 1.32} 120,${-h * 0.8} C170,${-h * 0.5} 205,-20 216,-6 C150,${h * 0.8} 20,${h * 0.98} -80,${h * 0.72} C-140,${h * 0.55} -180,48 -205,26Z`;
    return (
      <g transform={`translate(${800 + s * 372} 470) scale(${s} 1)`}>
      <G tf={(t) => { const k = spec.twitch && s < 0 && t > snap + 120 ? Math.max(0, Math.sin((t - snap - 120) * 0.034)) * Math.exp(-(((t - snap - 120) % 900) / 210)) : 0; return `translate(0 ${k * 12}) scale(1 ${1 - k * 0.3})`; }}>
        <clipPath id={`eye-${who}-${s}`}><path d={almond} /></clipPath>
        <path d={almond} fill="#f4eee9" />
        <g clipPath={`url(#eye-${who}-${s})`}>
          <G tf={(t) => `translate(${lookAt(t) * 62 * s} 0)`}>
            <circle r={100} fill={dark} stroke="#0a0607" strokeWidth={9} />
            <circle r={78} cy={12} fill={light} opacity={0.85} />
            {Array.from({ length: 26 }, (_, i) => <path key={i} transform={`rotate(${i * 13.8})`} d="M0,-90 L4,-44 L-4,-44Z" fill={dark} opacity={0.75} />)}
            {/* Pupils tighten at the moment of recognition. */}
            <G tf={(t) => `scale(${1 - 0.38 * ramp(t, snap, 160)})`}><ellipse rx={36} ry={44} fill="#060304" /></G>
            <ellipse cx={-s * 34} cy={-42} rx={25} ry={30} fill="#fff" /><circle cx={s * 34} cy={38} r={11} fill="#fff" opacity={0.85} />
            <G o={(t, time) => ramp(t, snap, 220) * (0.5 + 0.22 * Math.sin(time * 0.01))} blend><circle r={170} fill={who === 'soren' ? 'url(#i-cold)' : 'url(#i-ember)'} /></G>
          </G>
          <path d={`M-205,26 C-130,${-h} 10,${-h * 1.32} 120,${-h * 0.8} C170,${-h * 0.5} 205,-20 216,-6 C120,${-h * 0.42} -60,${-h * 0.62} -205,26Z`} fill="#1b0f14" opacity={0.5} />
        </g>
        <path d={`M-212,34 C-130,${-h} 10,${-h * 1.32} 120,${-h * 0.8} C176,${-h * 0.5} 220,-30 262,-44 C214,-4 190,${-h * 0.3} 118,${-h * 0.56} C10,${-h * 1.05} -120,${-h * 0.72} -212,34Z`} fill="#0a0607" />
        <path d={`M-80,${h * 0.74} C20,${h * 1.02} 140,${h * 0.8} 206,8`} fill="none" stroke="#1a0d10" strokeWidth={6} />
        <path d={`M-150,${-h * 0.98} C-40,${-h * 1.75} 110,${-h * 1.5} 210,${-h * 0.86}`} fill="none" stroke={e.shade} strokeWidth={8} />
        <G tf={(t) => `translate(0 ${-h * 1.62 + ramp(t, snap, 160) * 12}) rotate(${-e.tilt - ramp(t, snap, 160) * 3})`}>
          <path d="M-230,20 C-130,-46 60,-56 262,6 C80,-14 -110,2 -222,52Z" fill={e.brow} />
        </G>
      </G>
      </g>
    );
  };
  return (
    <Frame16x9 bg={e.skin}>
      <G tf={(t) => `translate(800 450) scale(${1.06 + 0.06 * ramp(t, snap, 180) + t * 0.000012}) translate(-800 -450)`}>
        <rect x={-100} y={-100} width={1800} height={1100} fill={e.skin} />
        <path d="M1120,-100 C1500,200 1490,600 1180,1000 L1700,1000 L1700,-100Z" fill={e.shade} opacity={0.65} />
        <path d="M-100,-100 L1700,-100 L1700,120 C1500,170 1360,110 1240,240 C1130,110 930,250 820,150 C700,290 560,110 430,220 C300,120 90,220 -100,160Z" fill={e.hair} />
        {who === 'kaelen' && <path d="M-100,-100 L300,-100 C240,60 300,250 180,420 C200,260 60,180 -100,240Z" fill="#f2f3f7" stroke="#0a0607" strokeWidth={5} />}
        <path d="M770,560 Q850,720 800,850 L740,880" fill="none" stroke={e.shade} strokeWidth={13} strokeLinecap="round" />
        {who === 'soren' && <><path d={sliver(823, 262, 787, 770, 7, 6)} fill="#6f5e6b" opacity={0.7} filter="url(#scarSoften)" /><path d={sliver(816, 258, 780, 764, 12, 6)} fill="#fbf4f0" /><path d="M812,380 l-15,-4 M808,452 l-14,-5 M803,540 l-15,-3 M798,622 l-13,-5" stroke="#a8949d" strokeWidth={2.6} strokeLinecap="round" /></>}
        {who === 'tala' && <circle cx={1250} cy={650} r={13} fill="#2a0f0e" />}
        {eye(-1)}
        {eye(1)}
      </G>
      <rect width={1600} height={168} fill="#040304" /><rect y={732} width={1600} height={168} fill="#040304" />
    </Frame16x9>
  );
}

/** Kaelen's sight: everything cools except the flaw. */
function ThermalFlaw({ spec }: { spec: InsertSpec }) {
  const s = spec.skip ?? 0;
  return (
    <Frame16x9 bg="#0c0720">
      <G tf={(t) => { const k = ramp(t + s, 700, 900, 'inOut'); return `translate(800 450) scale(${1 + k * 0.85 + (s ? t * 0.0006 : 0)}) translate(${-800 + k * 150} ${-450 - k * 70})`; }}>
        <rect x={-300} y={-300} width={2200} height={1500} fill="#130a30" />
        {[[380, 690, 330, '#3a1160'], [420, 690, 220, '#7a1a6a']].map(([x, y, r, c]) => <circle key={String(r)} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.7} />)}
        {/* The saber as heat. */}
        <path d="M470,610 C720,560 1100,420 1520,70 C1340,460 960,680 520,700Z" fill="#c4231f" stroke="#5a0c50" strokeWidth={26} strokeLinejoin="round" />
        <path d="M500,630 C760,580 1120,430 1470,130 C1290,450 940,640 530,676Z" fill="#ff8a1e" />
        <path d="M540,640 C800,590 1130,450 1400,210 C1230,440 920,610 560,660Z" fill="#fff0a0" />
        <path d="M430,560 Q560,610 500,760" fill="none" stroke="#e05a1c" strokeWidth={40} strokeLinecap="round" />
        <path d="M250,800 L480,665" stroke="#8a2468" strokeWidth={56} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <G key={i} tf={(_, time) => `translate(0 ${-((time * 0.08 + i * 40) % 190)})`} o={(_, time) => 1 - ((time * 0.08 + i * 40) % 190) / 190}><path d={`M${690 + i * 150},${560 - i * 70} q40,-50 10,-100 q60,30 50,90Z`} fill="#ff6a1e" /></G>
        ))}
        {/* The hairline crack beside the hilt. */}
        <Draw at={900 - s} dur={420} stroke="#04102a" strokeWidth={13} d="M606,580 L624,612 L612,634 L634,662 L626,694" />
        <Draw at={1000 - s} dur={420} stroke="#7ff4ff" strokeWidth={5} d="M606,580 L624,612 L612,634 L634,662 L626,694" />
        <G o={(t, time) => ramp(t + s, 1200, 300) * (0.6 + 0.4 * Math.sin(time * 0.02))} blend><circle cx={620} cy={636} r={90} fill="url(#i-cold)" /></G>
        <G tf={(t) => { const k = ramp(t + s, 900, 700, 'snap'); return `translate(620 636) rotate(${(1 - k) * 120}) scale(${3.4 - k * 2.4})`; }} o={(t) => ramp(t + s, 900, 200)}>
          <circle r={74} fill="none" stroke="#ffc83e" strokeWidth={3.5} strokeDasharray="70 46" /><circle r={92} fill="none" stroke="#ffc83e" strokeWidth={1.6} opacity={0.6} />
          <path d="M0,-112 L0,-84 M0,112 L0,84 M-112,0 L-84,0 M112,0 L84,0" stroke="#ffc83e" strokeWidth={4.5} />
        </G>
      </G>
      {/* Amber iris ring: we are looking through his eye. */}
      <path fillRule="evenodd" d="M-10,-10 H1610 V910 H-10Z M800,-90 C1310,-90 1590,200 1590,450 C1590,700 1310,990 800,990 C290,990 10,700 10,450 C10,200 290,-90 800,-90Z" fill="#1a0c02" />
      <path d="M800,-90 C1310,-90 1590,200 1590,450 C1590,700 1310,990 800,990 C290,990 10,700 10,450 C10,200 290,-90 800,-90Z" fill="none" stroke="#e08a1c" strokeWidth={16} opacity={0.65} />
    </Frame16x9>
  );
}

function Duet({ spec }: { spec: InsertSpec }) {
  const strikes = spec.strikes ?? [];
  return (
    <Frame16x9 bg="#070409">
      <G o={(t) => 0.3 + 0.35 * Math.exp(-sinceStrike(t, strikes) / 500)}><ellipse cx={400} cy={300} rx={900} ry={620} fill="url(#i-red)" /></G>
      <G o={(t) => 0.24 + 0.3 * Math.exp(-sinceStrike(t, strikes) / 500)}><ellipse cx={1300} cy={420} rx={800} ry={600} fill="url(#i-amber)" /></G>
      <G tf={(t) => `translate(0 ${lift(t, strikes) < 0.04 ? 8 : 0})`}>
        <AnvilTop />
        <g transform="translate(800 520) scale(4.5 2.1)">
          <G tf={(t) => `rotate(${strikes.filter((s) => s <= t).length * 30 - 32 * (1 - ramp(t, strikes.filter((s) => s <= t).pop() ?? 0, 260))})`}><Chakram notched={false} /></G>
        </g>
        {/* The notch closes as the rhythm holds. */}
        <G o={(t) => 1 - ramp(t, (strikes[strikes.length - 1] ?? 5000) - 1800, 1800)}><path d="M842,384 L884,452 L930,404Z" fill="#070409" stroke="#ff7a2e" strokeWidth={6} /></G>
      </G>
      {/* Tala's beam: razor thin, crimson. */}
      <G o={(t, time) => ramp(t, 300, 260) * (0.75 + 0.25 * Math.sin(time * 0.05))} blend>
        <path d="M-40,60 L884,424" stroke="#c0101c" strokeWidth={30} opacity={0.35} /><path d="M-40,60 L884,424" stroke="#ff4a3c" strokeWidth={11} /><path d="M-40,60 L884,424" stroke="#fff" strokeWidth={3.4} />
        <circle cx={884} cy={424} r={190} fill="url(#i-crimson)" />
      </G>
      <G tf={(t) => { const v = lift(t, strikes); return `translate(${910 + v * 150} ${418 - v * 390}) rotate(${v * 26}) scale(.86)`; }}><HammerHead /></G>
      {/* Gold and shadow turning around each other. */}
      {[0, 1].map((s) => (
        <G key={s} tf={(_, time) => `translate(884 424) rotate(${time * 0.09 + s * 180})`} o={(t) => 0.28 + 0.7 * Math.exp(-sinceStrike(t, strikes) / 700)} blend>
          <path d="M0,0 C90,-160 310,-170 400,0 C300,-90 140,-90 0,0Z" fill={s ? '#7a4ac8' : '#ffc24a'} />
          <path d="M60,60 C180,-60 420,-20 470,170" fill="none" stroke={s ? '#a982ee' : '#ffe6a0'} strokeWidth={5} strokeDasharray="26 34" strokeLinecap="round" />
        </G>
      ))}
      <G o={(t) => Math.exp(-sinceStrike(t, strikes) / 100)} blend><circle cx={884} cy={424} r={640} fill="url(#i-gold)" /></G>
    </Frame16x9>
  );
}

function BladeHum() {
  return (
    <Frame16x9 bg="#04050b">
      <G o={(_, time) => 0.45 + 0.2 * Math.sin(time * 0.009)}><ellipse cx={800} cy={450} rx={1100} ry={620} fill="url(#i-cold)" /></G>
      {[0, 1, 2, 3].map((i) => (
        <G key={i} tf={(_, time) => { const k = ((time * 0.0009 + i / 4) % 1); return `translate(800 450) scale(${0.3 + k * 1.9} ${0.2 + k * 1.3})`; }} o={(_, time) => 1 - ((time * 0.0009 + i / 4) % 1)}><circle r={420} fill="none" stroke="#9fd8ff" strokeWidth={5} /></G>
      ))}
      <G tf={(t, time) => `translate(${290 + Math.sin(time * 0.11) * 6} ${250 + Math.cos(time * 0.13) * 6}) rotate(-68) scale(${3.6 + t * 0.00012})`}><BagaTalim /></G>
      <G o={(_, time) => 0.35 + 0.35 * Math.sin(time * 0.017)} blend><ellipse cx={860} cy={480} rx={760} ry={200} fill="url(#i-cold)" /></G>
    </Frame16x9>
  );
}

function ChainsTwitch() {
  const links = Array.from({ length: 13 }, (_, i) => i);
  return (
    <Frame16x9 bg="#0a0c13">
      <G o={() => 0.35}><ellipse cx={1200} cy={120} rx={1000} ry={560} fill="url(#i-cold)" /></G>
      <path d="M960,-40 L1290,-40 L1250,330 L980,330Z" fill="#dfe4ee" stroke="#0a0607" strokeWidth={9} /><path d="M1150,-40 L1290,-40 L1250,330 L1140,330Z" fill="#8b94a8" />
      <path d="M930,300 L1300,300 L1270,560 L970,560Z" fill="#363a45" stroke="#0a0607" strokeWidth={9} /><path d="M1150,300 L1300,300 L1270,560 L1140,560Z" fill="#1d2028" />
      <path d="M936,350 L1294,350 M944,430 L1284,430 M956,510 L1276,510" stroke="#8b95a8" strokeWidth={13} />
      <path d="M970,550 C930,640 950,760 1040,800 C1130,830 1240,790 1270,700 C1290,640 1280,590 1270,550Z" fill="#424753" stroke="#0a0607" strokeWidth={9} />
      <path d="M990,660 L1262,650 M1040,650 L1050,796 M1112,650 L1120,808 M1188,650 L1192,796" stroke="#171920" strokeWidth={8} />
      {/* The chain lifts against gravity, pointing at the forge. */}
      {links.map((i) => (
        <G key={i} tf={(t, time) => {
          const k = ramp(t, 900, 700, 'snap');
          const j = t > 900 ? Math.sin(time * 0.07 + i) * 5 * k : 0;
          const x = 950 - (i * 14 * (1 - k) + i * 78 * k);
          const y = 520 + i * 46 * (1 - k) + (i * -9 - Math.sin(i * 0.5) * 34) * k + j;
          return `translate(${x} ${y}) rotate(${18 + 66 * k + (i % 2) * 6})`;
        }}>
          <ellipse rx={i % 2 ? 12 : 28} ry={42} fill="none" stroke="#0a0607" strokeWidth={22} /><ellipse rx={i % 2 ? 12 : 28} ry={42} fill="none" stroke={i % 2 ? '#6d7688' : '#aeb8ca'} strokeWidth={13} />
        </G>
      ))}
    </Frame16x9>
  );
}

/** Two pairs of eyes, one frame, cut on a diagonal. */
function Standoff({ spec }: { spec: InsertSpec }) {
  const [from, to] = spec.look ?? [0, 0];
  return (
    <>
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0,100% 0,100% 42%,0 56%)' }}><div className="absolute inset-0" style={{ transform: 'translateY(-23%)' }}><EyesCloseUp spec={spec} /></div></div>
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 55.4%,100% 41.4%,100% 44.1%,0 58.1%)', background: '#fff6e2' }} />
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 57.5%,100% 43.5%,100% 100%,0 100%)' }}><div className="absolute inset-0" style={{ transform: 'translateY(23%)' }}><EyesCloseUp spec={{ ...spec, who: spec.rival, look: [-from, -to] }} /></div></div>
    </>
  );
}

/** Tall slanted strips, one pair of eyes in each, falling into place one after another. */
function Strips({ spec }: { spec: InsertSpec }) {
  const faces = spec.faces ?? [];
  const w = 100 / faces.length;
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useFrame((f) => faces.forEach((_, i) => { const el = refs.current[i]; if (el) el.style.transform = `translateY(${((i % 2 ? 1 : -1) * 112 * (1 - ramp(f.elapsed, i * 110, 190, 'over')) + (i % 2 ? -1 : 1) * f.elapsed * 0.0011).toFixed(2)}%)`; }));
  return (
    <div className="absolute inset-0 bg-black">
      {faces.map((who, i) => {
        const [l, r] = [i * w, (i + 1) * w]; const lean = 3.2; const L = i ? l : l - 8; const R = i === faces.length - 1 ? r + 8 : r;
        return (
          <div key={who} ref={(el) => { refs.current[i] = el; }} className="absolute inset-0">
            <div className="absolute inset-0" style={{ clipPath: `polygon(${L + lean}% -20%,${R + lean}% -20%,${R - lean}% 120%,${L - lean}% 120%)`, background: '#fff4dc' }} />
            <div className="absolute inset-0" style={{ clipPath: `polygon(${L + lean + 0.45}% -20%,${R + lean - 0.45}% -20%,${R - lean - 0.45}% 120%,${L - lean + 0.45}% 120%)` }}><div className="absolute inset-0" style={{ transform: `translateX(${l + w / 2 - 50}%) scale(1.5) translateX(${i % 2 ? -23.25 : 23.25}%)` }}><EyesCloseUp spec={{ ...spec, who }} /></div></div>
          </div>
        );
      })}
    </div>
  );
}

/** Two diagonal strips of eyes slam in from both sides over the frozen fight, overshoot, and grind against each other. */
export const OVERLAYS = new Set<InsertSpec['id']>(['eye-cutin']);
function EyeCutIn({ spec }: { spec: InsertSpec }) {
  const [from, to] = spec.look ?? [0.1, 0.4];
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);
  useFrame((f) => {
    const slide = (at: number) => 1 - ramp(f.elapsed, at, 210, 'over');
    const out = ramp(f.elapsed, f.beat.duration - 130, 130, 'inOut');
    const creep = f.elapsed * 0.0016;
    if (a.current) a.current.style.transform = `translateX(${(-112 * slide(0) - 112 * out + creep).toFixed(2)}%)`;
    if (b.current) b.current.style.transform = `translateX(${(112 * slide(110) + 112 * out - creep).toFixed(2)}%)`;
    if (dark.current) dark.current.style.opacity = (0.72 * ramp(f.elapsed, 0, 90) * (1 - out)).toFixed(2);
  });
  const strip = (clip: string, edge: string, shift: string, s: InsertSpec) => (
    <>
      <div className="absolute inset-0" style={{ clipPath: edge, background: '#fff4dc' }} />
      <div className="absolute inset-0" style={{ clipPath: clip }}><div className="absolute inset-0" style={{ transform: shift }}><EyesCloseUp spec={s} /></div></div>
    </>
  );
  return (
    <>
      <div ref={dark} className="absolute inset-0 bg-black" />
      <div ref={a} className="absolute inset-0">{strip('polygon(0 15%,100% 6%,100% 37%,0 46%)', 'polygon(0 13.6%,100% 4.6%,100% 38.4%,0 47.4%)', 'translateY(-24%)', spec)}</div>
      <div ref={b} className="absolute inset-0">{strip('polygon(0 60%,100% 51%,100% 84%,0 93%)', 'polygon(0 58.6%,100% 49.6%,100% 85.4%,0 94.4%)', 'translateY(22%)', { ...spec, who: spec.rival, look: [-from, -to] })}</div>
    </>
  );
}

export function Insert({ spec }: { spec: InsertSpec }) {
  const body = {
    salabat: <Salabat />, forging: <Forging spec={spec} />, quench: <Quench />, 'ash-blood': <AshBlood />, 'signet-ring': <SignetRing />, eyes: <EyesCloseUp spec={spec} />,
    'thermal-flaw': <ThermalFlaw spec={spec} />, duet: <Duet spec={spec} />, 'blade-hum': <BladeHum />, chains: <ChainsTwitch />, ...storyInsert(spec), ...combatInsert(spec), ...arc2Insert(spec), ...northInsert(),
    strips: <Strips spec={spec} />, standoff: <Standoff spec={spec} />, 'eye-cutin': <EyeCutIn spec={spec} />,
  }[spec.id];
  // The panel slashes open along a diagonal, on story time.
  const ref = useRef<HTMLDivElement>(null);
  useFrame((f) => {
    const k = ramp(f.elapsed, 0, 160);
    if (ref.current) ref.current.style.clipPath = k >= 1 || OVERLAYS.has(spec.id) ? 'none' : `polygon(0 ${46 * (1 - k)}%,100% ${54 * (1 - k)}%,100% ${54 + 46 * k}%,0 ${46 + 54 * k}%)`;
  });
  return <div ref={ref} className="absolute inset-0">{body}</div>;
}
