import type { Arc } from '../types/episode';
import { episode1 } from './arc1/episode1';
import { episode2 } from './arc1/episode2';
import { episode3 } from './arc1/episode3';
import { episode4 } from './arc1/episode4';
import { episode5 } from './arc1/episode5';
import { episode6 } from './arc1/episode6';
import { episode7 } from './arc2/episode7';
import { episode8 } from './arc2/episode8';
import { episode9 } from './arc2/episode9';
import { episode10 } from './arc2/episode10';
import { episode11 } from './arc2/episode11';
import { episode12 } from './arc2/episode12';
import { episode13 } from './arc3/episode13';
import { episode14 } from './arc3/episode14';
import { episode15 } from './arc3/episode15';
import { episode16 } from './arc3/episode16';
import { episode17 } from './arc3/episode17';
import { episode18 } from './arc3/episode18';
import { episode19 } from './arc4/episode19';
import { episode20 } from './arc4/episode20';
import { episode21 } from './arc4/episode21';
import { episode22 } from './arc4/episode22';
import { episode23 } from './arc4/episode23';
import { episode24 } from './arc4/episode24';
import { episode25 } from './arc4/episode25';
import { episode26 } from './arc4/episode26';

/** To release an episode: import its data file and set `episode` on its slot. */
export const ARCS: Arc[] = [
  {
    id: 'arc1', number: 1, backdrop: { id: 'bantay-bato' }, ambient: ['ash', 'embers'],
    episodes: [
      { number: 1, episode: episode1 },
      { number: 2, episode: episode2 },
      { number: 3, episode: episode3 },
      { number: 4, episode: episode4 },
      { number: 5, episode: episode5 },
      { number: 6, episode: episode6 },
    ],
  },
  {
    id: 'arc2', number: 2, title: { tl: 'Ang Kuta ng mga Unos', en: 'The Citadel of Storms' }, backdrop: { id: 'alapaap_sky_docks', rain: true }, ambient: ['rain'],
    episodes: [
      { number: 7, episode: episode7 },
      { number: 8, episode: episode8 },
      { number: 9, episode: episode9 },
      { number: 10, episode: episode10 },
      { number: 11, episode: episode11 },
      { number: 12, episode: episode12 },
    ],
  },
  {
    id: 'arc3', number: 3, title: { tl: 'Ang Kuta ng Puting Kaliskis', en: 'The Fortress of the Pale Scale' }, backdrop: { id: 'spire_glacier_causeway' }, ambient: ['motes'],
    episodes: [{ number: 13, episode: episode13 }, { number: 14, episode: episode14 }, { number: 15, episode: episode15 }, { number: 16, episode: episode16 }, { number: 17, episode: episode17 }, { number: 18, episode: episode18 }],
  },
  {
    id: 'arc4', number: 4, title: { tl: 'Mga Ugat ng Bakunawa', en: 'Roots of the Bakunawa' }, backdrop: { id: 'blood_eclipse_armada_sky', aloft: true }, ambient: ['embers'],
    episodes: [{ number: 19, episode: episode19 }, { number: 20, episode: episode20 }, { number: 21, episode: episode21 }, { number: 22, episode: episode22 }, { number: 23, episode: episode23 }, { number: 24, episode: episode24 }, { number: 25, episode: episode25 }, { number: 26, episode: episode26 }, { number: 27 }, { number: 28 }],
  },
];
