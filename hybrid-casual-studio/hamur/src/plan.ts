// The order of the levels: the one-dough levels with the two-dough ones woven in from the eighth.
import type { Level } from './rules.ts';
import PLAIN from './levels.json' with { type: 'json' };
import COCOA from './cocoa.json' with { type: 'json' };
export const COCOA_AT = [8, 9, 11, 14, 17, 20, 23, 26, 29, 32, 36, 40, 43, 47, 51, 55];
export const LEVELS: Level[] = (() => { const a = (PLAIN as Level[]).slice(), b = (COCOA as Level[]).slice(), o: Level[] = []; while (a.length || b.length) o.push(b.length && (COCOA_AT.includes(o.length + 1) || !a.length) ? b.shift()! : a.shift()!); return o; })();
