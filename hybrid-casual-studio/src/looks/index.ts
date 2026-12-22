/** Every stop of the world tour has its own look. They are built only when the player gets there. */
import { cityAt } from '../game/city';
import { arcadeLook } from './arcade';
import { bauhausLook } from './bauhaus';
import { boothLook } from './booth';
import { ciniLook } from './cini';
import { clayTown } from './clay';
import { comicLook } from './comic';
import { groovyLook } from './groovy';
import { kiosk } from './kiosk';
import { knitLook } from './knit';
import { latticeLook } from './lattice';
import { paper } from './paper';
import { papyrusLook } from './papyrus';
import { quay } from './quay';
import { velvetBox } from './velvet';
import type { Look } from './look';

const LOOKS: Record<string, () => Look> = { arcade: arcadeLook, bauhaus: bauhausLook, booth: boothLook, cini: ciniLook, clay: clayTown, comic: comicLook, groovy: groovyLook, kiosk, knit: knitLook, lattice: latticeLook, paper, papyrus: papyrusLook, quay, velvet: velvetBox };
export const lookIdOf = (city: number): string => { const id = cityAt(city).look; return LOOKS[id] ? id : 'quay'; };
export const buildLook = (id: string): Look => LOOKS[id]();
