// Případ pacienta: každá jízda má jeden osud. Pět záznamů dohromady ukáže právě na něj.
import { hash } from './level.js';
export const FATES = ['He escaped up the elevator shaft', 'They bricked him up in a corridor wall', 'He turned into one of them', 'He took the chief physician’s name and coat', 'He never existed, they made him up', 'He drowned in the sewer'];
// otázka → [osudy, pro které platí první znění], první znění, druhé znění
export const AXES = [
  [[0, 2, 3], 'Kitchen: “His tray came back empty for a whole month after he disappeared.”', 'Kitchen: “Since that night his meals came back untouched.”'],
  [[2, 5], 'Cleaner: “There were wet footprints leading from his bed. They stank of the sewer.”', 'Cleaner: “The floor by his bed was dry and clean.”'],
  [[0, 3], 'Porter: “Someone went up that night. The footsteps never came back.”', 'Porter: “Nobody went up that night, I swear.”'],
  [[3, 4], 'Archive: “The file is in two different hands. Someone added the name later.”', 'Archive: “The whole file was written by one hand, day after day.”'],
  [[1, 2], 'Night nurse: “Something is scratching inside the wall next to his room.”', 'Night nurse: “It has been completely silent around his room ever since.”']];
const NAMES = ['Emil Hale', 'Joseph Carver', 'Rudolf Beam', 'Anthony Willow', 'Charles Sutton', 'Victor Lane', 'Oscar Penn', 'Frederick Sachs'];
export const caseOf = run => { const h = hash(run | 0, 555) >>> 0, fate = h % FATES.length, o = AXES.map((_, i) => i); for (let i = 4, k = h >>> 3; i > 0; i--, k = Math.imul(k, 1103515245) + 12345 >>> 0) { const j = (k >>> 7) % (i + 1);[o[i], o[j]] = [o[j], o[i]]; } return { fate, no: 100 + h % 900, name: NAMES[(h >>> 8) % NAMES.length], clue: f => { const a = AXES[o[(f - 1) % 5]]; return a[a[0].includes(fate) ? 1 : 2]; }, order: o }; };
// které osudy ještě sedí k nalezeným záznamům
export const left = (c, got) => FATES.map((_, i) => i).filter(i => got.every(f => { const s = AXES[c.order[(f - 1) % 5]][0]; return s.includes(i) === s.includes(c.fate); }));
