import { clayTown } from './clay';
import { glass } from './glass';
import { kiosk } from './kiosk';
import { paper } from './paper';
import { quay } from './quay';
import { velvetBox } from './velvet';
import type { Look } from './look';

export const LOOKS: Look[] = [glass, quay, clayTown, paper, velvetBox, kiosk];
export const LOOK_KEY = 'sortacular-look';
export const lookById = (id: string | null): Look => LOOKS.find((l) => l.id === id) ?? LOOKS[0];
export const storedLook = (): string | null => { try { return localStorage.getItem(LOOK_KEY); } catch { return null; } };
