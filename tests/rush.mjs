// Když se zavírají dveře výtahu, příšery se k němu rozběhnou, ale do kabiny samy nevběhnou.
import { genLevel, cellOf, ELEV, C, route } from '../src/level.js'; import { Director } from '../src/monsters.js';
let bad = 0; for (const type of ['listener', 'crawler', 'moth', 'orderly', 'doll', 'shy']) {
  let n = 0, near = 0, inside = 0, hits = 0, moved = 0, seenMove = 0; for (let s = 0; s < 40; s++) for (const look of type === 'doll' ? [0, 1] : [0]) {
    const L = genLevel(s * 53 + 11, 1 + s % 5, 1), e = L.elev, D0 = new Director(L, {}, 1), o = D0.open.filter(o => { const r = route(L, o.x, o.z, e.x, e.z + C); return r && r.length > 4 && r.length < 7 && o.z > e.z + 3 * C; })[s % 3]; if (!o) continue;
    L.spawns = [{ type, x: o.x, z: o.z }]; const p = { id: 1, x: e.x, z: e.z - .5, yaw: look ? Math.PI : 0, pitch: 0, fl: !!look, n: 0, st: 'ok', hid: -1, bp: 1, va: 1.1 }, D = new Director(L, { door: (i, v) => L.doors[i].open = !!v, bang() { }, smash() { }, hit: () => { hits++; }, eat: () => { hits++; }, lit: () => false, glow: () => false, ev() { } }, 1);
    D.time = 99; D.alarm = D.rush = true; const m = D.ms[0]; n++; const x0 = m.x, z0 = m.z; let sn = 0; for (let t = 0; t < 3.8; t += 1 / 60) { L.shut = t > 1.8; const a = [m.x, m.z], w = type === 'doll' && look && D.watched?.call(Object.assign(D, { ps: [p] }), m.x, m.z, .42, m.yaw); D.update(1 / 60, [p], []); if (w && Math.hypot(m.x - a[0], m.z - a[1]) > 1e-6) sn++; if (L.g[cellOf(L, m.x, m.z)] === ELEV) inside++; }
    seenMove += sn; if (!look) { if (Math.hypot(m.x - e.x, m.z - e.z) < 3.4) near++; } moved += Math.hypot(m.x - x0, m.z - z0) > 1; }
  const N = type === 'doll' ? n / 2 : n; console.log(type.padEnd(9), 'doběhlo', near + '/' + N, 'pohnulo se', moved + '/' + n, 'v kabině', inside, 'zásahy', hits, 'pohyb v záběru', seenMove); if (near < N * .9 || inside || hits || seenMove) bad++; }
process.exit(bad ? 1 : 0);
