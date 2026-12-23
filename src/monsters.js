// AI běží jen u hostitele. Stavy: 0 bloumá, 1 zpozorněl, 2 loví, 3 utíká, 4 zmrazený.
import { C, SOLID, ROOM, CORR, ELEV, los, route, cellOf, dollSeen, glimpse } from './level.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), rnd = a => a[Math.random() * a.length | 0];
export const INFO = {
  listener: { n: 'Naslouchač', s: 'Slepý. Slyší kroky, dveře i sklo.', d: 'Nevidí tě ani ve světle, ale slyší každý krok i tvůj hlas. Plíž se (C) a odlákej ho hozenou lahví (Q).' },
  doll: { n: 'Sestra Porcelán', s: 'Hýbe se, jen když se nikdo nedívá.', d: 'Dokud vidíš aspoň kousek z ní, ani se nehne. Přibližuje se za zády, za rohem a v úplné tmě. Zavřené dveře ji na chvíli zdrží.' },
  crawler: { n: 'Plazivec', s: 'Loví ve tmě ze stropu. Světlo ho pálí.', d: 'Drží se na stropě a čeká, až zhasneš nebo odvrátíš baterku. Zaostřený kužel (pravé tlačítko) ho zažene.' },
  moth: { n: 'Můra', s: 'Přitahuje ji světlo. Projde zdí.', d: 'Letí za rozsvícenou baterkou a zhasíná lampy. Zhasni (F) a počkej, nebo ji odlákej světlicí (G).' },
  orderly: { n: 'Sanitář', s: 'Hlídkuje s lucernou. Vidí tě.', d: 'Obchází oddělení s lucernou. Se zapnutou baterkou tě vidí zdaleka. Schovej se do skříně, ale ne před jeho očima.' } };
class Monster {
  constructor(id, s) { Object.assign(this, { id, type: s.type, x: s.x, z: s.z, yaw: 0, st: 0, up: 0, t: 0, cool: 0, burn: 0, path: null, pk: -1, rp: 0, wait: Math.random() * 3, goal: null, seen: 0, last: null, agg: 0, home: { x: s.x, z: s.z } }); }
}
export class Director {
  constructor(L, api, k) { this.L = L; this.api = api; this.k = k; this.noises = []; this.time = 0; this.ms = L.spawns.map((s, i) => new Monster(i, s)); this.open = []; for (let i = 0; i < L.g.length; i++) if ((L.g[i] === ROOM || L.g[i] === CORR) && !L.blocked[i]) this.open.push({ x: (i % L.N + .5) * C, z: ((i / L.N | 0) + .5) * C }); this.alarm = false; }
  noise(x, z, r) { this.noises.push({ x, z, r: r * (this.L.mod === 'flood' ? 1.35 : 1) }); }
  roam(m, near) { const c = near ? this.open.filter(o => D(o, near) < 14 && D(o, near) > 5) : this.open; let g = rnd(c.length ? c : this.open); return g; }
  farFrom(p, min) { const c = this.open.filter(o => D(o, p) > min); return rnd(c.length ? c : this.open); }
  face(m, x, z, dt, s = 7) { let a = Math.atan2(x - m.x, z - m.z) - m.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); m.yaw += a * Math.min(1, dt * s); }
  // chůze po cestě; vrací true v cíli
  walk(m, g, sp, dt) {
    const L = this.L; if (!g) return true; m.rp -= dt; const k = cellOf(L, g.x, g.z); if (!m.path || (k !== m.pk && m.rp < 0) || m.rp < -3) { const p = route(L, m.x, m.z, g.x, g.z); m.path = p; m.pi = 1; m.pk = k; m.rp = .35; if (!p) return true; }
    let left = sp * this.k * dt; while (left > 0) {
      let tx, tz; if (m.pi >= m.path.length) { if (L.blocked[k] || k !== m.pk) return true; tx = g.x; tz = g.z; } else { const c = m.path[m.pi]; tx = (c % L.N + .5) * C; tz = ((c / L.N | 0) + .5) * C; const d = L.doorAt[c]; if (d >= 0 && !L.doors[d].open) { if (m.type === 'crawler' && m.st < 2) { m.path = null; return true; } if (m.type === 'doll') { const near = Math.hypot(tx - m.x, tz - m.z) < 1.5; this.dollDoor(m, d, near, dt); if (near) return false; } else m.dw = (m.dw || 0) + dt; if (m.type !== 'doll' && Math.hypot(tx - m.x, tz - m.z) < 1.5) { if (m.dw < (m.st === 2 ? .25 : .7)) return false; this.api.door(d, 1, m.st === 2); m.dw = 0; } } }
      const dx = tx - m.x, dz = tz - m.z, d = Math.hypot(dx, dz); if (d < .05) { if (m.pi >= m.path.length) return true; m.pi++; continue; } const s = Math.min(left, d); m.x += dx / d * s; m.z += dz / d * s; left -= s; this.face(m, tx + dx, tz + dz, dt, 9);
    } return false;
  }
  hit(m, p) { this.api.hit(p, m); m.cool = 7; m.st = 3; m.agg = 0; m.last = null; m.path = null; m.goal = this.farFrom(p, 16); }
  retreat(m, sp, dt) { if (this.go(m, m.goal, sp, dt) || m.cool <= 0) { m.st = 0; m.goal = null; m.wait = 2; } }
// zahlédl by někdo Porcelán na tomhle místě?
  watched(x, z, r, yaw) { const ps = this.ps || []; return ps.some(p => dollSeen(this.L, p, ps, this.api.glow, x, z, r, yaw)); }
  // Porcelán nikdy nevkročí tam, kam někdo vidí – počká za rohem
  go(m, g, sp, dt) { if (m.type !== 'doll') return this.walk(m, g, sp, dt); const { x, z, yaw, path, pi } = m, e = this.walk(m, g, sp, dt); if ((m.x !== x || m.z !== z) && this.watched(m.x, m.z, .75, m.yaw)) { m.x = x; m.z = z; m.yaw = yaw; if (m.path === path) m.pi = pi; return false; } return e; }
  // dveře otevírá pomalu a jen když se na ně nikdo nedívá
  dollDoor(m, d, near, dt) { const D = this.L.doors[d]; if (m.dd !== d || !near || (this.ps || []).some(p => p.st !== 'dead' && glimpse(this.L, p, D.wx, D.wz, .5))) { m.dd = d; m.dw = 0; return; } if (!m.dw) this.api.ev('door', m); m.dw += dt; if (m.dw > 4) { this.api.door(d, 1, false); m.dw = 0; } }
  update(dt, players, flares) {
    this.time += dt; this.ps = players; const L = this.L, act = players.filter(p => p.st === 'ok'), vis = act.filter(p => p.hid < 0); for (const p of vis) if (p.n > .5) this.noise(p.x, p.z, p.n); for (const p of act) if (p.hid >= 0 && p.n > .5) this.noise(p.x, p.z, p.n);
    const grace = this.time < 14 && !this.alarm;
    for (const m of this.ms) { m.cool -= dt; m.t += dt; if (m.stun > 0) { m.stun -= dt; continue; } if (grace) continue; if (m.type === 'doll' && (m.sn = this.watched(m.x, m.z, .42, m.yaw)) && m.st === 3) { if (m.cool <= 0) { m.st = 0; m.goal = null; } continue; } if (m.st === 3) { this.retreat(m, m.type === 'moth' ? 3 : 4.6, dt); continue; } if (this.alarm && !m.al) { m.al = 1; m.goal = { x: L.elev.x + (Math.random() - .5) * 2, z: L.elev.z + C * 2 }; m.path = null; } this[m.type](m, dt, vis, flares, act); }
    // ať se nekryjí na jednom místě
    this.noises.length = 0;
  }
  wander(m, sp, dt, near, pause = 3) { if (m.wait > 0) { m.wait -= dt; return; } if (!m.goal) m.goal = this.roam(m, near); if (this.go(m, m.goal, sp, dt)) { m.goal = null; m.path = null; m.wait = Math.random() * pause; } }
  // komu a čím hlasem příšera zavolá: posluchač musí být blízko, napodobený hráč daleko od něj
  mimic(ps) { const ok = ps.filter(p => p.st === 'ok'), o = []; for (const m of this.ms) { if (m.st === 2 || m.st === 3) continue; for (const p of ok) { const d = D(m, p); if (d < 4.5 || d > 15) continue; for (const q of ps) if (q !== p && D(p, q) > 7) o.push([m.id, q.id]); } } return o.length ? rnd(o) : null; }
  near(m, ps) { let b = null, d = 1e9; for (const p of ps) { const q = D(p, m); if (q < d) { d = q; b = p; } } return [b, d]; }

  listener(m, dt, vis) {
    let best = null, bs = 0; for (const n of this.noises) { const d = D(n, m), wall = los(L_(this), m.x, m.z, n.x, n.z) ? 1 : .72, s = n.r * wall - d; if (s > bs) { bs = s; best = n; } }
    if (best) { m.last = { x: best.x, z: best.z }; const d = D(best, m); if (d < 6.5 || m.st === 2) { if (m.st !== 2) m.t = 0; m.st = 2; m.heard = 2.6; } else if (m.st < 1) m.st = 1; m.goal = null; m.wait = 0; }
    if (m.st === 2) { m.heard -= dt; if (m.t > .45) { const at = this.go(m, m.last, 4.3, dt); if (at && m.heard < 0) { m.st = 1; m.wait = 3; m.last = null; } } } else if (m.st === 1) { if (m.last) { if (this.go(m, m.last, 2.2, dt)) { m.last = null; m.wait = 3.5; } } else if ((m.wait -= dt) < 0) m.st = 0; } else this.wander(m, 1.15, dt, null, 5);
    const [p, d] = this.near(m, vis); if (p && m.cool < 0 && d < (m.st === 2 ? 1.25 : .85) && los(L_(this), m.x, m.z, p.x, p.z)) this.hit(m, p);
  }
  doll(m, dt, vis, _, act) {
    const seen = m.sn, [p, d] = this.near(m, vis); if (!m.wake) { if (seen && d < 15) { m.wake = 1; m.agg = 0; this.api.ev('doll', m); } else if (!seen) this.wander(m, .9, dt, p && Math.random() < .5 ? p : null, 8); return; }
    if (seen) { m.st = 4; m.held = (m.held || 0) + dt; return; } if (!p) { m.st = 0; return; } m.st = 2; m.agg += dt; if (m.agg > 38) { m.wake = 0; m.st = 3; m.cool = 14; m.goal = this.farFrom(p, 18); m.path = null; return; }
    if (d < 1.15 && m.cool < 0 && los(L_(this), m.x, m.z, p.x, p.z)) { this.hit(m, p); m.wake = 0; return; } if (d > .95) this.go(m, p, d > 9 ? 3.1 : 3.7, dt); const y = m.yaw; this.face(m, p.x, p.z, dt, 20); if (this.watched(m.x, m.z, .42, m.yaw)) m.yaw = y;
  }
  crawler(m, dt, vis, flares) {
    const L = L_(this), [p, d] = this.near(m, vis); let b = 0; for (const q of vis) { if (!q.fl) continue; const e = D(q, m); if (e > (q.foc ? 15 : 10)) continue; const c = ((m.x - q.x) * -Math.sin(q.yaw) + (m.z - q.z) * -Math.cos(q.yaw)) / (e || 1); if (c > (q.foc ? .95 : .9) && los(L, q.x, q.z, m.x, m.z)) b += (q.foc ? 2.8 : .8) * (q.bp || 1); } for (const f of flares) if (D(f, m) < 4.5 && los(L, f.x, f.z, m.x, m.z)) b += 2;
    m.burn = Math.max(0, m.burn + (b ? b * dt : -dt * .4)); m.hot = b > 0; if (m.burn > 1.15) { m.burn = 0; m.st = 3; m.cool = 13; m.up = 1; m.goal = this.farFrom(p || m, 14); m.path = null; this.api.ev('flee', m); return; }
    if (!p) { m.up = 1; m.st = 0; this.wander(m, 1.6, dt); return; }
    const dark = !p.fl && !this.api.lit(p.x, p.z), look = p.fl && ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / (d || 1) > .75, vsb = los(L, m.x, m.z, p.x, p.z);
    if (m.st === 2) { m.up = 0; if (m.t > .5) this.go(m, p, 4.75, dt); this.face(m, p.x, p.z, dt); if (d < 1.2 && m.cool < 0 && vsb) this.hit(m, p); else if (m.t > 9) { m.st = 3; m.cool = 8; m.goal = this.farFrom(p, 12); m.path = null; } return; }
    m.up = 1; m.st = d < 13 ? 1 : 0; if (d < 12) m.agg += dt * (dark ? 1.6 : look ? -.7 : .32) * (this.api.lit(p.x, p.z) ? .3 : 1); m.agg = Math.max(0, m.agg);
    if (m.agg > 6 && d < 9 && vsb && m.cool < 0 && !look) { m.st = 2; m.t = 0; m.agg = 0; m.path = null; this.api.ev('lunge', m); return; }
    if (d > 7) { if (this.go(m, p, 2.5, dt)) { m.path = null; this.wander(m, 1.8, dt, p, 1); } } else if (d < 4 || look) { if (!m.goal || D(m.goal, p) < 5) { m.goal = this.roam(m, p); m.path = null; } if (this.go(m, m.goal, 2.7, dt)) m.goal = null; } else this.face(m, p.x, p.z, dt);
  }
  moth(m, dt, vis, flares) {
    let t = null, s = 0; for (const f of flares) { const w = 34 - D(f, m); if (w > s) { s = w; t = f; } } for (const p of vis) if (p.fl) { const w = 19 + (p.foc ? 6 : 0) - D(p, m); if (w > s) { s = w; t = p; } }
    if (t) { m.memo = 1.6; m.tg = { x: t.x, z: t.z, id: t.id, p: t.st ? t : null }; m.st = 2; } else if (m.memo > 0) m.memo -= dt; else { m.st = 0; m.tg = null; }
    if (m.tg) { const d = D(m.tg, m); this.face(m, m.tg.x, m.tg.z, dt, 3); const v = (d > 8 ? 2.3 : 1.75) * this.k * dt; if (d > .9) { m.x += (m.tg.x - m.x) / d * v; m.z += (m.tg.z - m.z) / d * v; } if (t && m.tg.p && d < 1.35 && m.cool < 0) this.hit(m, m.tg.p); return; }
    if (!m.goal || D(m, m.goal) < .6) m.goal = this.roam(m); this.face(m, m.goal.x, m.goal.z, dt, 1.5); const d = D(m, m.goal) || 1; m.x += (m.goal.x - m.x) / d * .85 * dt; m.z += (m.goal.z - m.z) / d * .85 * dt;
  }
  orderly(m, dt, vis, _, act) {
    const L = L_(this); let tg = null, td = 1e9; for (const p of act) { const d = D(p, m), c = ((p.x - m.x) * Math.sin(m.yaw) + (p.z - m.z) * Math.cos(m.yaw)) / (d || 1); if (p.hid >= 0) continue; const lit = p.fl || this.api.lit(p.x, p.z), r = (lit ? 17 : p.cr ? 3 : 6) * (m.st === 2 ? 1.35 : 1); if (d > r || (c < .45 && d > 1.6)) continue; if (d < td && los(L, m.x, m.z, p.x, p.z)) { tg = p; td = d; } }
    if (tg) { m.seen = Math.min(1, m.seen + dt * (m.st === 2 ? 9 : td < 5 ? 3 : 1.3)); m.last = { x: tg.x, z: tg.z, id: tg.id }; m.tgId = tg.id; if (m.seen >= 1) { if (m.st !== 2) { m.t = 0; this.api.ev('spot', m); } m.st = 2; m.lost = 0; } else { if (m.st < 1) m.st = 1; this.face(m, tg.x, tg.z, dt, 4); return; } } else m.seen = Math.max(0, m.seen - dt * .4);
    if (m.st === 2) { m.lost += dt; const q = act.find(p => p.id === m.tgId); if (q && q.hid >= 0 && m.lost < 1.3 && !m.catch) m.catch = q.id; // viděl, kam ses schoval
      if (m.catch) { const c = act.find(p => p.id === m.catch); if (!c || c.hid < 0) m.catch = 0; else { const k = L.lockers[c.hid], f = { x: k.x + k.fx * .9, z: k.z + k.fz * .9 }; if (this.go(m, f, 3.6, dt) || D(m, f) < .9) { m.catch = 0; this.hit(m, c); } return; } }
      if (m.t > .5) { const at = this.go(m, m.last, 3.95, dt); if (at || m.lost > 6) { if (m.lost > 1.2) { m.st = 1; m.wait = 5; m.goal = null; } } } if (tg && td < 1.4 && m.cool < 0) this.hit(m, tg); return; }
    if (m.st === 1) { m.wait -= dt; m.yaw += Math.sin(m.t * 1.4) * dt * 1.5; if (m.wait < 0) { m.st = 0; m.goal = m.last ? this.roam(m, m.last) : null; m.last = null; m.path = null; } return; }
    this.wander(m, 1.55, dt, null, 2);
  }
  pack() { return this.ms.map(m => [m.id, +m.x.toFixed(2), +m.z.toFixed(2), +m.yaw.toFixed(2), m.st, m.up, m.hot ? 1 : 0]); }
  unpack(a) { for (const [i, x, z, y, s, u] of a) { const m = this.ms[i]; if (m) Object.assign(m, { x, z, yaw: y, st: s === 4 ? 2 : s, up: u, path: null, wake: s === 4 || s === 2 ? 1 : 0, goal: null }); if (m && m.st === 3) { m.goal = this.farFrom(m, 10); m.cool = 6; } if (m && m.st === 2) m.last = { x, z }; } }
}
const L_ = d => d.L;
