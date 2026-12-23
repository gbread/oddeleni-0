// Ověřuje pravidla chování příšer bez grafiky: node tests/ai.mjs
import { genLevel, los, C, ROOM } from '../src/level.js'; import { Director } from '../src/monsters.js';
function run(type, setup, secs = 60, each) { let hits = 0, n = 24, flee = 0, moved = 0; for (let s = 0; s < n; s++) { const L = genLevel(900 + s, 2, 1); L.doors.forEach(d => d.open = true); const r = L.rooms.filter(r => r.i && r.w > 3 && r.h > 3)[0] || L.rooms[1], cs = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (!L.blocked[y * L.N + x]) cs.push([(x + .5) * C, (y + .5) * C]);
    let a = cs[0], b = cs[0], bd = 0; for (const p of cs) for (const q of cs) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d > bd) { bd = d; a = p; b = q; } }
    L.spawns = [{ type, x: b[0], z: b[1] }]; const p = { id: 1, x: a[0], z: a[1], yaw: 0, pitch: 0, fl: false, foc: false, cr: false, n: 0, st: 'ok', hid: -1, bp: 1 }; let h = 0; const D = new Director(L, { door: (i, o) => L.doors[i].open = !!o, hit: (_, m) => h++, lit: () => false, ev: k => k === 'flee' && flee++ }, 1); D.time = 99; const m = D.ms[0]; m.wait = 0; m.yaw = Math.atan2(p.x - m.x, p.z - m.z); setup(p, m, D); const x0 = m.x, z0 = m.z;
    for (let t = 0; t < secs && !h; t += .05) { each?.(p, m, D, t); D.update(.05, [p], []); } if (h) hits++; if (Math.hypot(m.x - x0, m.z - z0) > .05) moved++; } return { zasah: hits + '/' + n, utek: flee, pohyb: moved }; }
const face = (p, m) => { p.yaw = Math.atan2(-(m.x - p.x), -(m.z - p.z)); }, away = (p, m) => { p.yaw = Math.atan2(m.x - p.x, m.z - p.z); };
const out = {
  'naslouchač – hráč chodí': run('listener', p => p.n = 4.4, 40), 'naslouchač – hráč běhá': run('listener', p => p.n = 11.5, 40), 'naslouchač – hráč stojí, svítí': run('listener', p => p.fl = true, 40),
  'porcelán – pozorovaná': run('doll', (p, m) => { p.fl = true; face(p, m); }, 40, face), 'porcelán – otočen zády': run('doll', (p, m) => { p.fl = true; m.wake = 1; }, 30, away),
  'plazivec – tma': run('crawler', () => { }, 40), 'plazivec – svítíš na něj': run('crawler', p => p.fl = true, 40, face), 'plazivec – zaostřeně': run('crawler', p => { p.fl = p.foc = true; }, 40, face),
  'můra – svítíš': run('moth', p => p.fl = true, 30), 'můra – zhasnuto': run('moth', () => { }, 30),
  'sanitář – svítíš': run('orderly', p => p.fl = true, 40), 'sanitář – plížíš se ve tmě': run('orderly', p => p.cr = true, 30), 'sanitář – ve skříni': run('orderly', (p, m, D) => { p.hid = 0; const k = D.L.lockers[0]; p.x = k.x; p.z = k.z; }, 40) };
console.table(out);
