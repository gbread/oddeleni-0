// Případ pacienta: každá jízda má jeden osud. Pět záznamů dohromady ukáže právě na něj.
import { hash } from './level.js';
export const FATES = ['Utekl výtahovou šachtou nahoru', 'Zazdili ho ve zdi chodby', 'Proměnil se v jednu z nich', 'Vzal si primářovo jméno a plášť', 'Nikdy neexistoval, vymysleli si ho', 'Utopil se ve stoce'];
// otázka → [osudy, pro které platí první znění], první znění, druhé znění
export const AXES = [
  [[0, 2, 3], 'Kuchyň: „Jeho porce se vracela prázdná ještě celý měsíc po zmizení.“', 'Kuchyň: „Od té noci se jeho porce vracela netknutá.“'],
  [[2, 5], 'Uklízečka: „Od jeho postele vedly mokré stopy. Smrděly po kanále.“', 'Uklízečka: „Podlaha u jeho postele byla suchá a čistá.“'],
  [[0, 3], 'Vrátný: „Tu noc šel někdo nahoru. Kroky se nevrátily.“', 'Vrátný: „Tu noc nahoru nikdo nešel, na to přísahám.“'],
  [[3, 4], 'Archiv: „Složka je psaná dvojím rukopisem. Jméno někdo dopsal až potom.“', 'Archiv: „Celou složku psala jedna ruka, den po dni.“'],
  [[1, 2], 'Noční sestra: „Ve zdi vedle jeho pokoje něco škrábe.“', 'Noční sestra: „U jeho pokoje je od té doby úplné ticho.“']];
const NAMES = ['Emil Hora', 'Josef Kalina', 'Rudolf Bím', 'Antonín Vrba', 'Karel Souček', 'Viktor Lán', 'Otakar Pešl', 'Bedřich Zach'];
export const caseOf = run => { const h = hash(run | 0, 555) >>> 0, fate = h % FATES.length, o = AXES.map((_, i) => i); for (let i = 4, k = h >>> 3; i > 0; i--, k = Math.imul(k, 1103515245) + 12345 >>> 0) { const j = (k >>> 7) % (i + 1);[o[i], o[j]] = [o[j], o[i]]; } return { fate, no: 100 + h % 900, name: NAMES[(h >>> 8) % NAMES.length], clue: f => { const a = AXES[o[(f - 1) % 5]]; return a[a[0].includes(fate) ? 1 : 2]; }, order: o }; };
// které osudy ještě sedí k nalezeným záznamům
export const left = (c, got) => FATES.map((_, i) => i).filter(i => got.every(f => { const s = AXES[c.order[(f - 1) % 5]][0]; return s.includes(i) === s.includes(c.fate); }));
