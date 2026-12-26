// Chycení: příšera tě položí na zem a uteče, ty se probereš a zvedneš. Stejný průběh u všech hráčů.
import { collide, los, cellOf, SOLID } from './level.js';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
// jak dlouho se nad tebou příšera sklání, jak vysoko tě při tom drží, kdy vstáváš
export const LAY = { doll: .95 }, LAY0 = 2.5, LIFT = { listener: .7, orderly: .78, guest: .68, moth: .7 }, WAKE = 4, END = 6.1, DOWN = 3.3;
const BACK = .85;
// Kam tě položí: vleže napříč před příšerou, celým tělem mimo zdi a nábytek
export function layPlan(L, p, m) {
  let ux = p.x - m.x, uz = p.z - m.z; const d = Math.hypot(ux, uz); if (d < .05) { ux = Math.sin(m.yaw || 0); uz = Math.cos(m.yaw || 0); } else { ux /= d; uz /= d; }
  const free = (x, z, r) => { if (L.g[cellOf(L, x, z)] === SOLID) return false; const q = { x, z }; collide(L, q, r); return Math.hypot(q.x - x, q.z - z) < .03; }, base = Math.atan2(-ux, -uz), P = { x: p.x, z: p.z }; let best = null;
  for (const c of [{ x: m.x + ux * .65, z: m.z + uz * .65 }, P, { x: p.x + ux * .4, z: p.z + uz * .4 }]) for (const a of [90, -90, 65, -65, 115, -115, 40, -40, 140, -140, 0, 180, 20, -20, 160, -160]) {
    const ry = base + a * Math.PI / 180, fx = -Math.sin(ry), fz = -Math.cos(ry), x = c.x + fx * BACK, z = c.z + fz * BACK, hx = c.x - fx * BACK, hz = c.z - fz * BACK;
    if (!free(x, z, .3) || !free(hx, hz, .16) || !free(c.x, c.z, .16) || !los(L, p.x, p.z, c.x, c.z) || !los(L, x, z, hx, hz)) continue; best = { x, z, ry, cx: c.x, cz: c.z }; break; }
  if (!best) for (const c of [P]) { best = { x: c.x, z: c.z, ry: base, cx: c.x + ux * BACK, cz: c.z + uz * BACK, tight: 1 }; }
  const s = { x: best.cx - ux * .65, z: best.cz - uz * .65 }, ok = m.type !== 'doll' && !best.tight && free(s.x, s.z, .3) && Math.hypot(s.x - m.x, s.z - m.z) < 1.6 && los(L, m.x, m.z, s.x, s.z), r = v => +v.toFixed(2);
  return { x: r(best.x), z: r(best.z), ry: r(ang(best.ry)), cx: r(best.cx), cz: r(best.cz), mx: r(ok ? s.x : m.x), mz: r(ok ? s.z : m.z), tight: best.tight ? 1 : 0 };
}
export const start = (q, e, dn) => ({ t: 0, x: e.x, z: e.z, ry: e.ry, x0: q.x, z0: q.z, y0: q.yaw, h0: q.h || 1.62, mx: e.mx, mz: e.mz, i: e.i, dn, lift: LIFT[e.k] || 0, tight: e.tight });
// l = leží, u = sedí, s = už stojí, c = dřep, y = výška nad zemí; back/eye = kde má oči
export function pose(k) {
  const t = k.t, l0 = ss(0, .5, t), u = ss(WAKE, WAKE + .9, t), s = ss(WAKE + 1, END, t), up = k.lift * ss(.08, .5, t) * (1 - ss(.6, 1.45, t)); const lie = l0 * (1 - s), c = Math.sin(Math.PI * clamp(s, 0, 1));
  return { l: lie, u: u * (1 - s), s, c, y: up, back: lerp(lerp(0, k.tight ? .5 : 1.5, l0), .75, u) * (1 - s), eye: lerp(lerp(lerp(k.h0, .2, l0) + up, .82, u), 1.62, s) - c * .12 };
}
// oční víčka: 1 = zavřeno
export function lids(t) { const p = [[.7, 0], [.95, 1], [2.15, 1], [2.55, .3], [2.75, .35], [2.9, 1], [3.3, .1], [3.6, .05], [3.72, .85], [3.95, 0]]; for (let i = 1; i < p.length; i++) if (t < p[i][0]) return lerp(p[i - 1][1], p[i][1], clamp((t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]), 0, 1)); return 0; }
// sežrání: přitáhne tě, otevře pusu, nacpe tě dovnitř; DEAD = okamžik konce
export const EAT = { DEAD: 2.8, END: 3.4 };
export const eatPose = t => ({ l: 0, u: 0, s: 1, c: 0, y: 0, back: 0, eye: 1.6, pull: ss(0, .5, t), up: ss(.25, .8, t), maw: ss(.5, 1.6, t), in: ss(1.7, 2.45, t) });
export const blind = t => t > .9 && t < 2.3;
