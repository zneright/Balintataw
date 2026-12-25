import type { Bilingual, SpeakerId } from '../types/episode';

export interface CharacterInfo {
  name: Bilingual;
  /** Subtitle name colour. */
  color: string;
  /**
   * Drop final artwork here to replace the built-in rig everywhere, e.g.
   * '/art/kaelen.png' (put the file in public/art). Use a full-body cut-out on
   * a transparent background, feet at the bottom edge.
   */
  imageUrl?: string;
}
const same = (n: string): Bilingual => ({ tl: n, en: n });

export const CHARACTERS: Record<SpeakerId, CharacterInfo> = {
  kaelen: { name: same('Kaelen'), color: '#f5b94a' },
  daki: { name: same('Daki'), color: '#c9a58a' },
  lira: { name: same('Lira'), color: '#a8c98c' },
  tala: { name: same('Tala'), color: '#ff7680' },
  alab: { name: { tl: 'Opisyal Alab', en: 'Officer Alab' }, color: '#ff8a4a' },
  soren: { name: { tl: 'Tenyente Soren', en: 'Lieutenant Soren' }, color: '#cfdbee' },
  vane: { name: { tl: 'Kapitan Vane', en: 'Captain Vane' }, color: '#e2cf6a' },
  miner: { name: { tl: 'Minero', en: 'Miner' }, color: '#b9a99c' },
  minerB: { name: { tl: 'Minero', en: 'Miner' }, color: '#b9a99c' },
  hound: { name: { tl: 'Puting Aso', en: 'White Hound' }, color: '#cfdbee' },
  kaelenKid: { name: { tl: 'Batang Kaelen', en: 'Young Kaelen' }, color: '#f5b94a' },
  zephyr: { name: same('Zephyr Vayu'), color: '#8ff0dc' },
  arkitekto: { name: { tl: 'Ang Walang-Kamatayang Arkitekto', en: 'The Undying Architect' }, color: '#d9b85a' },
  drake: { name: { tl: 'Butiking-Lungga', en: 'Cave-Drake' }, color: '#8fe6ff' },
  drakeB: { name: { tl: 'Butiking-Lungga', en: 'Cave-Drake' }, color: '#ff8a4a' },
  mayari: { name: { tl: 'Prinsesa Mayari', en: 'Princess Mayari' }, color: '#aebcff' },
  dayaw: { name: { tl: 'Prinsipe Dayaw', en: 'Prince Dayaw' }, color: '#ff9a3e' },
  champion: { name: same('Raha Silab'), color: '#e0a05a' },
  assassin: { name: { tl: 'Mamamana', en: 'Marksman' }, color: '#a9a6b8' },
  golem: { name: { tl: 'Bantay-Ugat', en: 'Root-Golem Sentinel' }, color: '#d9b85a' },
  envoyEarth: { name: { tl: 'Sugo ng Lupa', en: 'Envoy of Earth' }, color: '#e0a86a' },
  envoyNature: { name: { tl: 'Sugo ng Kalikasan', en: 'Envoy of Nature' }, color: '#a8d67a' },
  attendant: { name: { tl: 'Tagapaglingkod ng Tubig', en: 'Water Attendant' }, color: '#bcd8ff' },
  guard: { name: { tl: 'Bantay ng Imperyo', en: 'Imperial Guard' }, color: '#ff9a7a' },
  bato: { name: { tl: 'Binibining Hiraya Bato', en: 'Lady Hiraya Bato' }, color: '#e8a35a' },
  alonzo: { name: { tl: 'Kanselor Alonzo', en: 'Chancellor Alonzo' }, color: '#dfe6f4' },
  lawin: { name: { tl: 'Matandang Lawin', en: 'Chieftain Lawin' }, color: '#9fe0d4' },
  malakor: { name: { tl: 'Panginoong Malakor', en: 'Lord Malakor' }, color: '#9ab4ff' },
  bagwis: { name: { tl: 'Rehente Bagwis', en: 'Regent Bagwis' }, color: '#c4d0f0' },
  dalaya: { name: { tl: 'Prinsesa Dalaya ng Karimlan', en: 'Princess Dalaya of Karimlan' }, color: '#ffcf8a' },
  reyna: { name: { tl: 'Reyna Amihan', en: 'Queen Amihan' }, color: '#8fc4ff' },
  gubat: { name: same('Lakan-Gubat'), color: '#a8d05a' },
  kapitan: { name: { tl: 'Kapitan Dagtang-Bakal', en: 'Captain Dagtang-Bakal' }, color: '#d8b48a' },
  harpy: { name: { tl: 'Harpiya ng Langit', en: 'Sky-Harpy' }, color: '#c8d4ea' },
  warden: { name: { tl: 'Bantay ng Korong Bakal', en: 'Iron Choir Warden' }, color: '#dfe6f2' },
  executioner: { name: { tl: 'Berdugong Bakal', en: 'Null-Iron Executioner' }, color: '#aab4c8' },
  lakan: { name: same('Datu Lakan'), color: '#f0a04a' },
  hiraya: { name: same('Diwata Hiraya'), color: '#9be36a' },
  amihan: { name: { tl: 'Punong Babaylan Amihan', en: 'High Babaylan Amihan' }, color: '#c8f0c0' },
  reaper: { name: { tl: 'Mang-aaning Prisma', en: 'Prism-Reaper' }, color: '#d4ecff' },
  siegeHound: { name: { tl: 'Asong Pangubkob', en: 'Siege-Hound' }, color: '#ff8a4a' },
  panther: { name: { tl: 'Bantay-Gubat', en: 'Moss-Stalker' }, color: '#8ae07a' },
  wraith: { name: { tl: 'Multong Kaliskis', en: 'Scale-Wraith' }, color: '#ff7a3a' },
  fireKing: { name: { tl: 'Hari ng Apoy', en: 'The Fire King' }, color: '#ffb04a' },
  waterQueen: { name: { tl: 'Reyna ng Tubig', en: 'The Water Queen' }, color: '#a8d4ff' },
  magiting: { name: { tl: 'Emperador Magiting', en: 'Emperor Magiting' }, color: '#ff9a5a' },
  karimlan: { name: { tl: 'Ang Ikaanim na Hari', en: 'The Sixth King' }, color: '#e6b44e' },
  bathala: { name: same('Bathala-Ulan'), color: '#fff0b8' },
  // Voices that are heard but never stand on stage.
  ina: { name: { tl: 'Ina ni Kaelen', en: 'Kaelen\'s Mother' }, color: '#ffe0b0' },
  haligi: { name: { tl: 'Ang Ikaanim na Haligi', en: 'The Sixth Pillar' }, color: '#ffcf5a' },
  sorenKid: { name: { tl: 'Batang Soren', en: 'Young Soren' }, color: '#cfdbee' },
};
