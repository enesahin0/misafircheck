/** Every stop of the world tour has its own look. They are built only when the player gets there. */
import { cityAt } from '../game/city';
import { bauhausLook } from './bauhaus';
import { boothLook } from './booth';
import { clayTown } from './clay';
import { comicLook } from './comic';
import { kiosk } from './kiosk';
import { paper } from './paper';
import { quay } from './quay';
import { velvetBox } from './velvet';
import type { Look } from './look';

const LOOKS: Record<string, () => Look> = { bauhaus: bauhausLook, booth: boothLook, clay: clayTown, comic: comicLook, kiosk, paper, quay, velvet: velvetBox };
export const lookIdOf = (city: number): string => { const id = cityAt(city).look; return LOOKS[id] ? id : 'quay'; };
export const buildLook = (id: string): Look => LOOKS[id]();
