// AI běží jen u hostitele. Stavy: 0 bloumá, 1 zpozorněl, 2 loví, 3 utíká, 4 zmrazený.
import { C, SOLID, ROOM, CORR, ELEV, los, route, cellOf, dollSeen, glimpse, beamOn, collide } from './level.js'; import { LAY, LAY0, EAT } from './ko.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), rnd = a => a[Math.random() * a.length | 0];
export const INFO = {
  listener: { n: 'Listener', s: 'Blind. Hears footsteps, doors and glass.', d: 'It can’t see you even in the light, but it hears every step and your voice. Sneak (C) and lure it away with a thrown bottle (Q).' },
  doll: { n: 'Nurse Porcelain', s: 'Frozen in the light. Creeps in the dark.', d: 'As long as you shine and look at her, she doesn’t move at all. When no light falls on her, she slowly slides towards you, and you can hear it. Behind your back she runs. Closed doors hold her for a moment; doors barricaded with a chair she can’t open at all.' },
  crawler: { n: 'Crawler', s: 'Hunts in the dark from the ceiling. Light burns it.', d: 'It clings to the ceiling and waits for you to turn off your flashlight or point it away. A focused beam (right button) drives it off. Once it’s chasing you, it will follow you even under a bed.' },
  moth: { n: 'Moth', s: 'Drawn to light. Passes through walls.', d: 'It flies towards a lit flashlight and puts out lamps. Turn yours off (F) and wait, or lure it away with a flare (G). If you wash your face, it loses interest in you.' },
  orderly: { n: 'Orderly', s: 'Patrols with a lantern. Can see you.', d: 'He walks the department with a lantern. With your flashlight on, he sees you from afar. Hide, but not in front of his eyes. He sometimes looks into bathtubs and under tables.' },
  guest: { n: 'Visitor', s: 'Appears behind you. Just stands and stares.', d: 'It won’t do anything if you leave it alone: look away and it vanishes. If you start walking towards it, it rasps. One step closer and it runs after you. Cold water from a sink drives it off.' },
  shy: { n: 'Baby', s: 'Looks like a teammate. Gets scared and runs.', d: 'From afar you can’t tell it from a teammate, except that its flashlight doesn’t shine and it isn’t on the map. When scared, it runs to hide behind another monster. Don’t touch it there: it will grab you, open its mouth and eat you. Then it cries and attracts the others.' },
  mirror: { n: 'Mirror', s: 'Looks exactly like one of you.', d: 'It takes the shape of one of the players and only moves when they move. When the original stops, it stops too, and that’s how you can tell. Its name is mirrored and its flashlight casts no light on the floor. Only the player it copies can break it, by shining at it for a while.' },
  hush: { n: 'Whisperer', s: 'Blind. Follows your voice.', d: 'It only hears speech in the microphone. When you talk, it comes closer; when you go silent, it loses you after a while. Anyone without a microphone is found by their footsteps, so they have to sneak.' },
  thief: { n: 'Collector', s: 'Doesn’t kill. Steals.', d: 'It runs up, takes a few of your things and carries them to its nest. You can go and get them back, but not while it’s home: it attacks anyone who touches its collection in front of it.' },
  shade: { n: 'Shade', s: 'You only see its shadow on the wall.', d: 'You can’t see the thing itself, only the shadow it casts when someone shines at it. In the light it stands still and after a while vanishes elsewhere. In the dark it slowly closes in on whoever stays in one place for long.' },
  child: { n: 'Child on the Phone', s: 'Wants to play. Don’t make it angry.', d: 'A phone rings somewhere and a child’s voice gives you a task, such as not moving for ten seconds. Do it and it leaves you something. Fail and it comes for you. Hide or run from it for a while, it soon gets bored.' },
  tall: { n: 'Tall One', s: 'Only moves when the lights flicker.', d: 'It stands in the dark and watches. Every time all the lights flicker, it’s a little closer. It can’t reach you while you stand under a lit lamp, by a flare or by candles.' },
  leech: { n: 'Parasite', s: 'Latches onto your back, and you don’t know it.', d: 'It sneaks up from behind and clings to your back. Whoever carries it can’t see it; they only tire faster and make more noise. The others can see it and have to pull it off, or it bites. Water from a sink washes it off too. From the front it’s afraid of light.' },
  corpse: { n: 'Dead Man', s: 'Gets up from the gurney and goes for a walk.', d: 'He won’t hurt you. He lies under a sheet, and when someone stays near for long or uncovers him, he slowly gets up. If you walk up to him, he stops and looks at you.' } };
// po kolika schováních a lahvích se příšery něco naučí
export const SMART = { hide: 6, glass: 4 };
// kam utéct: co nejdál od hráčů a cestou, která nevede kolem nich
export function fleeTo(L, open, m, ps, any) { const c = []; for (let i = 0; i < 40; i++) { const o = rnd(open), a = D(o, m); if (a > 6 && a < 24) c.push([Math.min(30, ...ps.map(p => D(o, p))) - a * .25, o]); } c.sort((a, b) => b[0] - a[0]);
  for (const [, o] of c.slice(0, 9)) { const path = route(L, m.x, m.z, o.x, o.z); if (path && path.length > 2 && (any || path.slice(1, 5).every((k, i) => { const q = { x: (k % L.N + .5) * C, z: ((k / L.N | 0) + .5) * C }; return ps.every(p => D(q, p) > Math.min(D(m, p) - (i ? .2 : .9), 6)); }))) return { x: o.x, z: o.z, path }; } return null; }
class Monster {
  constructor(id, s) { Object.assign(this, { id, type: s.type, x: s.x, z: s.z, yaw: 0, pi: s.pi, st: ['guest', 'corpse', 'mirror', 'child', 'leech'].includes(s.type) ? 5 : 0, srch: -1, up: 0, t: 0, tm: 25 + Math.random() * 25, by: {}, cool: 0, burn: 0, path: null, pk: -1, rp: 0, wait: Math.random() * 3, goal: null, seen: 0, last: null, agg: 0, home: { x: s.x, z: s.z } }); }
}
export class Director {
  constructor(L, api, k) { this.L = L; this.api = api; this.k = k; this.noises = []; this.time = 0; this.mem = { hide: 0, glass: 0 }; this.hid = new Map(); this.ms = L.spawns.map((s, i) => new Monster(i, s)); this.open = []; for (let i = 0; i < L.g.length; i++) if ((L.g[i] === ROOM || L.g[i] === CORR) && !L.blocked[i] && !L.sec?.cells.includes(i)) this.open.push({ x: (i % L.N + .5) * C, z: ((i / L.N | 0) + .5) * C }); this.alarm = false; }
  noise(x, z, r) { this.noises.push({ x, z, r: r * (this.L.mod === 'flood' ? 1.35 : 1) }); }
  roam(m, near) { const c = near ? this.open.filter(o => D(o, near) < 14 && D(o, near) > 5) : this.open; let g = rnd(c.length ? c : this.open); return g; }
  farFrom(p, min) { const c = this.open.filter(o => D(o, p) > min); return rnd(c.length ? c : this.open); }
  face(m, x, z, dt, s = 7) { let a = Math.atan2(x - m.x, z - m.z) - m.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); m.yaw += a * Math.min(1, dt * s); }
  // chůze po cestě; vrací true v cíli
  walk(m, g, sp, dt) {
    const L = this.L; if (!g) return true; m.rp -= dt; const k = cellOf(L, g.x, g.z); if (!m.path || (k !== m.pk && m.rp < 0) || m.rp < -3) { const p = route(L, m.x, m.z, g.x, g.z); m.path = p; m.pi = 1; m.pk = k; m.rp = .35; if (!p) return true; }
    if (m.type !== 'doll' && k !== m.pk && m.path && m.pi >= m.path.length) { const p = route(L, m.x, m.z, g.x, g.z); m.path = p; m.pi = 1; m.pk = k; m.rp = .35; if (!p) return true; }
    let left = sp * this.k * dt; while (left > 0) {
      let tx, tz; if (m.pi >= m.path.length) { if (L.blocked[k] || k !== m.pk) return true; tx = g.x; tz = g.z; } else { const c = m.path[m.pi]; tx = (c % L.N + .5) * C; tz = ((c / L.N | 0) + .5) * C; const d = L.doorAt[c]; if (d >= 0 && L.doors[d].gr) { m.path = null; return true; } if (d >= 0 && !L.doors[d].open) { if (m.type === 'crawler' && m.st < 2) { m.path = null; return true; } if (m.type === 'doll') { const near = Math.hypot(tx - m.x, tz - m.z) < 1.5; this.dollDoor(m, d, near, dt); if (near) return false; } else m.dw = (m.dw || 0) + dt; if (m.type !== 'doll' && Math.hypot(tx - m.x, tz - m.z) < 1.5) { if (L.doors[d].bar || L.doors[d].lk) { if (m.type === 'shy' || m.st < 2 && !this.alarm) { m.path = null; return true; } if (m.dw < 1.15) return false; m.dw = 0; const D = L.doors[d]; D.bh = (D.bh || 0) + 1; this.noise(D.wx, D.wz, 8); if (D.bh < (m.type === 'orderly' ? 4 : 6)) { this.api.bang(d); return false; } D.bh = 0; D.bar ? this.api.smash(d) : this.api.door(d, 1, true); return false; } if (m.dw < (m.st === 2 ? .25 : m.type === 'shy' ? .12 : .7)) return false; this.api.door(d, 1, m.st === 2); m.dw = 0; } } }
      const dx = tx - m.x, dz = tz - m.z, d = Math.hypot(dx, dz); if (d < .05) { if (m.pi >= m.path.length) return true; m.pi++; continue; } const s = Math.min(left, d); m.x += dx / d * s; m.z += dz / d * s; left -= s; this.face(m, tx + dx, tz + dz, dt, 9);
    } return false;
  }
  // rozbitá lahev: čím častěji ji házíte, tím míň na ni dají
  glass(x, z) { const n = ++this.mem.glass; if (n === SMART.glass) this.api.learn?.('glass'); this.noise(x, z, 17 * Math.max(.35, 1 - .16 * Math.max(0, n - SMART.glass + 1))); }
  // studená voda smyje pach: Můra i Návštěva odejdou a chvíli si tě nevšimnou
  wash(p) { p.wash = this.time + 40; for (const m of this.ms) { if (D(m, p) > 16) continue; if (m.type === 'moth') { m.st = 3; m.cool = 10; m.tg = null; m.memo = 0; m.goal = this.farFrom(p, 16); m.path = null; } if (m.type === 'guest' && m.st !== 5) { m.st = 3; m.goal = this.farFrom(p, 12); m.path = null; } if (m.type === 'leech' && m.st === 6 && m.tg === p.id) { this.api.ev('peel', m); this.hide(m, 80); } } }
  // skrčil se jí před očima do úkrytu bez dveří: dojde si pro něj
  grab(m, act, dt, sp) { const c = act.find(p => p.id === m.catch); if (!c || c.hid < 0) { m.catch = 0; return false; } const k = this.L.lockers[c.hid], f = { x: k.xx, z: k.xz }; if (this.go(m, f, sp, dt) || D(m, f) < .9) { m.catch = 0; if (D(m, f) < 2.4) this.hit(m, c); } return true; }
  hit(m, p) { const k = this.api.hit(p, m); m.cool = 7; m.st = 3; m.agg = 0; m.last = null; m.path = null; m.goal = this.farFrom(p, 16); if (k?.mx !== undefined && m.type !== 'leech') { m.lay = LAY[m.type] || LAY0; m.cool += m.lay; m.st = 7; m.up = 0; m.plan = k; } }
  // sklání se nad chyceným, pak uteče
  lay(m, dt) { m.lay -= dt; const k = m.plan; if (m.type !== 'doll') { const dx = k.mx - m.x, dz = k.mz - m.z, d = Math.hypot(dx, dz), s = Math.min(d, 2.4 * dt); if (d > .01) { m.x += dx / d * s; m.z += dz / d * s; } this.face(m, k.cx, k.cz, dt, 9); } m.st = m.lay > 0 ? 7 : 3; m.path = null; m.rp = 0; }
  retreat(m, sp, dt) { if (this.go(m, m.goal, sp, dt) || m.cool <= 0) { m.st = 0; m.goal = null; m.wait = 2; } }
// zahlédl by někdo Porcelán na tomhle místě?
  watched(x, z, r, yaw) { const ps = this.ps || []; return ps.some(p => dollSeen(this.L, p, ps, this.api.glow, x, z, r, yaw)); }
  // svítí na to místo něco? baterka, lampa, světlice, svíce nebo Sanitářova lucerna
  lit(x, z, r) { return beamOn(this.L, this.ps || [], x, z, r) || this.api.lit(x, z) || this.ms.some(m => m.type === 'orderly' && Math.hypot(m.x - x, m.z - z) < 4.5 && los(this.L, m.x, m.z, x, z)); }
  // krátké trhavé posuny po tmě: chvíli se sune, chvíli stojí
  creep(m, g, dt) { if ((m.cp = (m.cp ?? .3) - dt) < 0) { m.cg = !m.cg; m.cp = m.cg ? .7 + Math.random() * .9 : .35 + Math.random() * .9; } if (!m.cg) return; const { x, z, yaw } = m; this.walk(m, g, .5 / this.k, dt); if (this.lit(m.x, m.z, .42)) { m.x = x; m.z = z; m.yaw = yaw; return; } m.yaw = yaw; const y = Math.atan2(g.x - m.x, g.z - m.z) - yaw; m.yaw += Math.max(-dt * .7, Math.min(dt * .7, Math.atan2(Math.sin(y), Math.cos(y)))); }
  // Porcelán nikdy nevkročí tam, kam někdo vidí – počká za rohem
  go(m, g, sp, dt) { if (m.type !== 'doll') return this.walk(m, g, sp, dt); const { x, z, yaw, path, pi } = m, e = this.walk(m, g, sp, dt); if ((m.x !== x || m.z !== z) && this.watched(m.x, m.z, .75, m.yaw)) { const dx = m.x - x, dz = m.z - z, l = Math.hypot(dx, dz) || 1; m.x = x; m.z = z; m.yaw = yaw; if (m.path === path) m.pi = pi; const s = Math.min(l, .5 * dt), nx = x + dx / l * s, nz = z + dz / l * s; if (!this.lit(nx, nz, .75) && !this.lit(x + dx / l * .4, z + dz / l * .4, .5)) { m.x = nx; m.z = nz; } return false; } return e; }
  // dveře otevírá pomalu a jen když se na ně nikdo nedívá
  dollDoor(m, d, near, dt) { const D = this.L.doors[d]; if (m.dd !== d || !near || (this.ps || []).some(p => p.st !== 'dead' && glimpse(this.L, p, D.wx, D.wz, .5))) { m.dd = d; m.dw = 0; return; } if (D.bar || D.lk) return; if (!m.dw) this.api.ev('door', m); m.dw += dt; if (m.dw > 4) { this.api.door(d, 1, false); m.dw = 0; } }
  update(dt, players, flares) {
    this.time += dt; this.ps = players; const L = this.L, act = players.filter(p => p.st === 'ok' && !p.ko), vis = act.filter(p => p.hid < 0); for (const p of vis) if (p.n > .5) this.noise(p.x, p.z, p.n * (this.nz || 1)); for (const p of act) if (p.hid >= 0 && p.n > .5) this.noise(p.x, p.z, p.n);
    for (const p of act) { if (p.hid >= 0 && this.hid.get(p.id) !== p.hid) { this.mem.hide++; if (this.mem.hide === SMART.hide) this.api.learn?.('hide'); } this.hid.set(p.id, p.hid); }
    const grace = this.time < 14 && !this.alarm;
    if (L.shut) for (const m of this.ms) m.was = [m.x, m.z];
    for (const m of this.ms) { m.cool -= dt; m.t += dt; if (m.lay > 0) { this.lay(m, dt); continue; } if (m.stun > 0) { m.stun -= dt; continue; } if (grace) continue; if (this.dance && this.party(m, dt, vis)) continue; if (this.rush && this.storm(m, dt, vis)) continue; if (m.type === 'shy' || m.type === 'guest' || m.type === 'corpse' || m.type === 'mirror' || m.type === 'thief' || m.type === 'shade' || m.type === 'tall' || m.type === 'child' || m.type === 'leech') { this[m.type](m, dt, vis); continue; } if (m.type === 'doll' && (m.sn = this.watched(m.x, m.z, .42, m.yaw)) && m.st === 3) { if (m.cool <= 0) { m.st = 0; m.goal = null; } continue; } if (m.st === 3) { this.retreat(m, m.type === 'moth' ? 3 : 4.6, dt); continue; } if (this.alarm && !m.al) { m.al = 1; m.goal = { x: L.elev.x + (Math.random() - .5) * 2, z: L.elev.z + C * 2 }; m.path = null; } this[m.type](m, dt, vis, flares, act); }
    // zavřenými dveřmi výtahu nikdo neprojde
    if (L.shut) for (const m of this.ms) if (m.was && (L.g[cellOf(L, ...m.was)] === ELEV) !== (L.g[cellOf(L, m.x, m.z)] === ELEV)) { [m.x, m.z] = m.was; m.path = null; }
    this.noises.length = 0;
  }
  // dveře výtahu se zavírají: všichni se k nim rozběhnou. Kdo už někoho honí, honí dál; do kabiny sami nevběhnou.
  // Diskotéka: příšera, na kterou se někdo podívá nebo k ní přijde moc blízko, nejdřív šest vteřin tancuje
  party(m, dt, vis) {
    if (m.da > 0) { if ((m.da -= dt) <= 0) { m.dc = 25; m.path = null; m.t = 0; } const [p, d] = this.near(m, vis); if (p && d < 14) this.face(m, p.x, p.z, dt, 3); return true; }
    m.dc = (m.dc || 0) - dt; if (m.dc > 0 || m.st === 5 || m.st > 5) return false;
    const see = vis.some(p => { const d = D(p, m); return d < 14 && (d < 6 || ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / d > .75) && los(this.L, p.x, p.z, m.x, m.z); });
    if (!see) return false; m.da = 6; m.up = 0; m.hot = false; m.burn = 0; if (m.type === 'doll') { m.wake = 1; m.agg = 0; } return true;
  }
  storm(m, dt, vis) {
    if (m.type === 'guest') { if (m.st < 2) { const [p] = this.near(m, vis); if (p) { m.st = 2; m.t = 0; m.lost = 0; m.tg = p.id; } } return false; }
    const v = { hush: 4.4, listener: 4.8, crawler: 5, orderly: 4.3, moth: 3.6, doll: 3.8, shy: 4.9 }[m.type]; if (!v || m.st === 8 || m.st === 9 || m.st === 2 && !m.ru) return false;
    const L = this.L; if (!m.ru) { m.ru = 1; m.t = 0; m.path = null; m.rp = 0; m.catch = 0; m.up = 0; m.hot = false; m.tag = { x: L.elev.x + (m.id % 3 - 1) * .55, z: L.elev.z + C / 2 + 1.05 + (m.id / 3 | 0) * .55 }; if (m.type !== 'doll') this.api.ev('rush', m); }
    if (m.type === 'doll' && this.watched(m.x, m.z, .42, m.yaw)) { m.st = 4; return true; } m.st = m.type === 'shy' ? 3 : 2; if (m.t < .2 + m.id * .07) return true;
    if (D(m, m.tag) < .1 || this.go(m, m.tag, v, dt)) { if (m.type !== 'doll') this.face(m, L.elev.x, L.elev.z, dt, 9); }
    if (m.type !== 'shy') { const [p, d] = this.near(m, vis.filter(p => L.g[cellOf(L, p.x, p.z)] !== ELEV)); if (p && m.cool < 0 && d < 1.2 && los(L, m.x, m.z, p.x, p.z)) { this.hit(m, p); m.ru = 0; } } return true;
  }
  wander(m, sp, dt, near, pause = 3) { if (m.wait > 0) { m.wait -= dt; return; } if (!m.goal) m.goal = this.roam(m, near); if (this.go(m, m.goal, sp, dt)) { m.goal = null; m.path = null; m.wait = Math.random() * pause; } }
  // komu a čím hlasem příšera zavolá: posluchač musí být blízko, napodobený hráč daleko od něj
  mimic(ps) { const ok = ps.filter(p => p.st === 'ok'), o = []; for (const m of this.ms) { if (m.st === 2 || m.st === 3 || m.st > 7 || ['guest', 'corpse', 'mirror', 'thief', 'shade', 'tall', 'child', 'leech'].includes(m.type)) continue; for (const p of ok) { const d = D(m, p); if (d < 4.5 || d > 15) continue; for (const q of ps) if (q !== p && D(p, q) > 7) o.push([m.id, q.id]); } } return o.length ? rnd(o) : null; }
  near(m, ps) { let b = null, d = 1e9; for (const p of ps) { const q = D(p, m); if (q < d) { d = q; b = p; } } return [b, d]; }

  // Mimino: 0 chodí jako hráč, 1 leklo se, 3 utíká k příšeře, 4 schovává se u ní, 8 žere, 9 brečí
  lair(m, vis) { // místo hned vedle některé příšery, dál od hráčů než ona, a cesta, která nevede přes hráče
    const L = this.L, c = []; for (const b of this.ms) { if (!['listener', 'doll', 'crawler', 'moth', 'orderly', 'hush'].includes(b.type) || b.st === 3 || b.st === 7) continue; const pd = Math.min(30, ...vis.map(p => D(b, p))); if (pd < 3.5) continue; const o = this.open.filter(o => D(o, b) > .9 && D(o, b) < 3.6 && los(L, o.x, o.z, b.x, b.z)).sort((x, y) => Math.max(0, ...vis.map(p => 9 - D(x, p))) - Math.max(0, ...vis.map(p => 9 - D(y, p))))[0]; if (o) c.push([D(m, b) - Math.min(pd, 12) * .8, o, b]); } c.sort((a, b) => a[0] - b[0]);
    for (const any of [0, 1]) for (const [, o, b] of c) { const path = route(L, m.x, m.z, o.x, o.z); if (path && (any || path.slice(1, 5).every(k => { const q = { x: (k % L.N + .5) * C, z: ((k / L.N | 0) + .5) * C }; return vis.every(p => D(q, p) > Math.min(D(m, p) - .4, 4)); }))) return { x: o.x, z: o.z, b: b.id }; } return null; }
  shy(m, dt, vis) {
    const L = this.L, [p, d] = this.near(m, vis), go = g => { m.goal = { x: g.x, z: g.z }; m.path = null; m.rp = 0; m.st = 3; m.t = 0; }, run = () => { const g = this.lair(m, vis) || fleeTo(L, this.open, m, vis, true); if (!g) return false; m.bud = g.b; go(g); return true; };
    const clear = p && d < 12 && los(L, p.x, p.z, m.x, m.z), c = p ? ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / (d || 1) : 0, afraid = clear && (d < (p.cr ? 3 : 6.5) || (p.fl && c > .93 && d < 11)) || this.noises.some(n => D(n, m) < Math.min(6, n.r * .6));
    if (m.st === 8) { if (p) this.face(m, m.ex, m.ez, dt, 14); if (m.t > EAT.END) { m.st = 9; m.t = 0; m.nz = .4; } return; }
    if (m.st === 9) { if ((m.nz -= dt) < 0) { m.nz = 1.4; this.noise(m.x, m.z, 13); } if (m.t > 15) { m.st = 0; m.wait = 1; m.cool = 3; } return; }
    if (m.st === 0) { if (afraid) { m.st = 1; m.t = 0; if (m.cool < 0) { m.cool = 4; this.api.ev('yelp', m); } } else this.wander(m, 1.9, dt, null, 6); return; }
    if (m.st === 1) { if (p) this.face(m, p.x, p.z, dt, 12); if (m.t > .32 && !run()) { m.st = 4; m.t = 0; } return; }
    if (m.st === 3) { const x = m.x, z = m.z, at = this.go(m, m.goal, 4.9, dt); m.jam = Math.hypot(m.x - x, m.z - z) < .001 ? (m.jam || 0) + dt : 0; if (at || m.jam > 2) { m.goal = null; m.path = null; m.st = 4; m.t = 0; m.jam = 0; m.calm = 0; m.hs = 0; } return; }
    // schované: drží se u příšery, varovně zafňuká, a kdo se ho dotkne, toho sežere
    if (clear && d < 1.2) { this.eat(m, p); return; } if (clear && d < 3.2) { this.face(m, p.x, p.z, dt, 6); if (!m.hs) { m.hs = 1; this.api.ev('stare', m); } } else if (d > 4) m.hs = 0;
    const b = this.ms[m.bud]; if (b && D(b, m) > 4.6 && d > 4 && (m.rt = (m.rt || 0) - dt) < 0) { m.rt = 1.5; const g = this.lair(m, vis); if (g) { m.bud = g.b; go(g); return; } }
    m.calm = d > 9 || !clear ? (m.calm || 0) + dt : 0; if (m.calm > 25) { m.st = 0; m.wait = 1; m.calm = 0; }
  }
  eat(m, p) { const k = this.api.eat?.(p, m); if (!k) return; m.st = 8; m.t = 0; m.ex = p.x; m.ez = p.z; m.goal = null; m.path = null; m.cool = 6; }
  // Nebožtík: 5 leží, 6 vstává, 0 chodí, 1 zastavil se a kouká. Nikomu neublíží.
  corpse(m, dt, vis) {
    const L = this.L, g = L.props[m.pi], [p, d] = this.near(m, vis);
    if (m.st === 5) { if (g) { m.x = g.x; m.z = g.z; m.yaw = g.ry; if (!g.body) m.tm = Math.min(m.tm, 1.8); } if (g && !g.body || p && d < 6.5 && los(L, p.x, p.z, m.x, m.z)) m.tm -= dt * (d < 3 ? 1.6 : 1); if (m.tm > 0) return; m.st = 6; m.t = 0; if (g) { const w = (x, z) => ({ x: g.x + x * Math.cos(g.ry) + z * Math.sin(g.ry), z: g.z - x * Math.sin(g.ry) + z * Math.cos(g.ry) }), c = [[0, 1.4], [.8, .4], [-.8, .4], [0, -1.4]].map(a => w(...a)).find(o => { const q = { ...o }; collide(L, q, .28); return D(q, o) < .12 && los(L, g.x, g.z, o.x, o.z); }) || rnd(this.open.filter(o => D(o, g) < 3.2).concat({ x: g.x, z: g.z })); m.x = c.x; m.z = c.z; } this.api.ev('rise', m); return; }
    if (m.st === 6) { if (m.t > 5.2) { m.st = 0; m.wait = 1.2; } return; }
    if (m.st === 1) { if (p && d < 5) this.face(m, p.x, p.z, dt, 1.6); if (m.t > m.stare || !p || d > 5) { m.st = 0; m.wait = 0; m.cool = 9; } return; }
    if (p && d < 3 && m.cool < 0 && los(L, p.x, p.z, m.x, m.z)) { m.st = 1; m.t = 0; m.stare = 3 + Math.random() * 4; this.api.ev('stare', m); return; } this.wander(m, .62 / this.k, dt, Math.random() < .4 ? p : null, 5);
  }
  // Zrcadlo: podoba jednoho hráče. Jde po jiném (sám hráč po sobě), ale jen když se hýbe originál, a stejně rychle.
  mirror(m, dt, vis) {
    const L = this.L; if (m.st === 3) { this.hide(m, 30 + Math.random() * 25); return; } if (m.st > 5) return;
    if (m.st === 5) { if ((m.tm -= dt) > 0) return; m.tm = .8; if (!vis.length || this.alarm) return; const v = rnd(vis), o = vis.filter(p => p !== v), t = o.length ? rnd(o) : v, c = this.open.filter(a => { const d = D(a, t); return d > 7 && d < 16 && vis.every(p => D(a, p) > 5 && (!los(L, p.x, p.z, a.x, a.z) || (a.x - p.x) * -Math.sin(p.yaw) + (a.z - p.z) * -Math.cos(p.yaw) < 0)); }), a = c.length && rnd(c); if (!a || !route(L, a.x, a.z, t.x, t.z)) return; Object.assign(m, { x: a.x, z: a.z, st: 1, vi: v.idx || 0, v: v.id, tg: t.id, lx: v.x, lz: v.z, sv: 0, crk: 0, life: 0, path: null }); return; }
    const v = vis.find(p => p.id === m.v), t = vis.find(p => p.id === m.tg), seen = vis.some(p => D(p, m) < 18 && los(L, p.x, p.z, m.x, m.z) && (m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw) > 0); m.life += dt; if ((!v || !t || m.life > 75) && !seen) { this.hide(m, 25 + Math.random() * 25); return; } if (!v || !t) return;
    const s = Math.min(4.2, Math.hypot(v.x - m.lx, v.z - m.lz) / dt); m.lx = v.x; m.lz = v.z; m.sv += (s - m.sv) * Math.min(1, dt * 12); if (m.sv > .25) this.go(m, t, m.sv * .92, dt);
    const d = D(v, m), c = ((m.x - v.x) * -Math.sin(v.yaw) + (m.z - v.z) * -Math.cos(v.yaw)) / (d || 1); m.crk = v.fl && d < 10 && c > .93 && los(L, v.x, v.z, m.x, m.z) ? m.crk + dt : Math.max(0, m.crk - dt); if (m.crk > 1.6) { this.api.ev('crack', m); this.hide(m, 45 + Math.random() * 30); return; }
    if (m.cool < 0 && D(t, m) < 1.05 && los(L, t.x, t.z, m.x, m.z)) this.hit(m, t);
  }
  // Šeptalka: slepá, jde jen po hlasu. Kdo nemá mikrofon, toho slyší podle kroků (plížení ne).
  hush(m, dt, vis, _, act) {
    const L = this.L; let best = null, bs = 0; for (const p of act) { const s = p.mic ? p.vo || 0 : (p.n || 0) * .9; if (s < 1.5) continue; const q = s * (los(L, m.x, m.z, p.x, p.z) ? 1.6 : 1.2) - D(p, m); if (q > bs) { bs = q; best = p; } }
    if (best) { const d = D(best, m); m.last = { x: best.x, z: best.z }; m.goal = null; m.wait = 0; m.heard = 2.2; if (d < 9 || m.st === 2) { if (m.st !== 2) { m.t = 0; this.api.ev('spot', m); } m.st = 2; } else m.st = 1; }
    if (m.st === 2) { if ((m.heard -= dt) < 0) { m.st = 1; m.last = null; m.wait = 4; } else if (m.t > .5) this.go(m, m.last, m.heard > 1.8 ? 3.5 : 1.1, dt); } else if (m.st === 1) { if (m.last) { if (this.go(m, m.last, 1.9, dt)) { m.last = null; m.wait = 4; } } else if ((m.wait -= dt) < 0) m.st = 0; } else this.wander(m, 1, dt, null, 5);
    const [p, d] = this.near(m, vis); if (p && m.cool < 0 && d < (m.st === 2 ? 1.2 : .75) && los(L, m.x, m.z, p.x, p.z)) this.hit(m, p);
  }
  // Sběratel: 0 slídí nebo je doma (rest), 2 běží krást nebo bránit hnízdo (mad), 3 nese kořist domů
  thief(m, dt, vis) {
    const L = this.L; if (m.st === 3) { if (this.go(m, m.home, 4.4, dt)) { m.st = 0; m.rest = 12; m.path = null; m.goal = null; } return; }
    if (m.mad > 0) { m.mad -= dt; const [p, d] = this.near(m, vis); if (!p || m.mad <= 0 || D(p, m.home) > 14) { m.mad = 0; m.st = 3; m.path = null; return; } m.st = 2; if (d < 1.15 && m.cool2 !== this.time && los(L, m.x, m.z, p.x, p.z)) { m.mad = 0; this.hit(m, p); return; } this.go(m, p, 4.2, dt); return; }
    if (m.st === 2) { const p = vis.find(p => p.id === m.tg); if (!p || m.t > 9) { m.st = 0; m.cool = 8; m.path = null; return; } if (D(p, m) < 1.1 && los(L, m.x, m.z, p.x, p.z)) { this.api.steal(p, m); m.st = 3; m.cool = 45; m.path = null; return; } this.go(m, p, 3.7, dt); return; }
    if (m.rest > 0) { m.rest -= dt; if (D(m, m.home) > .6) this.go(m, m.home, 2, dt); return; }
    const p = m.cool < 0 && vis.filter(p => p.lt && D(p, m) < 9 && los(L, p.x, p.z, m.x, m.z)).sort((a, b) => D(a, m) - D(b, m))[0]; if (p) { m.st = 2; m.t = 0; m.tg = p.id; m.path = null; m.goal = null; this.api.ev('spot', m); return; } this.wander(m, 1.7, dt, null, 4);
  }
  // někdo bere věci z hnízda: když je Sběratel poblíž, brání je
  raid() { for (const m of this.ms) if (m.type === 'thief' && m.st < 3 && !(m.lay > 0) && D(m, m.home) < 9) { m.mad = 9; m.path = null; return true; } return false; }
  // Stín: ve světle baterky stojí (1) a po chvíli se přesune jinam, potmě se plíží k nejbližšímu
  shade(m, dt, vis) {
    const L = this.L; if (m.st === 3) { this.retreat(m, 3.2, dt); return; } const b = beamOn(L, vis, m.x, m.z, .35); m.burn = Math.max(0, m.burn + (b ? dt : -dt * .5)); if (m.burn > 1.8) { this.api.ev('flee', m); const [p] = this.near(m, vis), g = this.farFrom(p || m, 14); m.x = g.x; m.z = g.z; m.path = m.goal = null; m.burn = 0; m.st = 0; m.wait = 6; m.cool = 10; return; } if (b) { m.st = 1; const [p] = this.near(m, vis); if (p) this.face(m, p.x, p.z, dt, 2); return; } m.st = 0; if (m.cool > 0) { this.wander(m, .9, dt, null, 3); return; }
    const [p, d] = this.near(m, vis); if (!p || d > 16) { this.wander(m, .9, dt, p, 3); return; } if (d < 1 && los(L, m.x, m.z, p.x, p.z)) { this.hit(m, p); return; } this.go(m, p, 1.35 / this.k, dt);
  }
  // Dlouhán: stojí, a když mrkne světlo, je blíž. Rozsvícená lampa nad ním nebo nad hráčem ho drží.
  tall(m, dt, vis) {
    const L = this.L, [p, d] = this.near(m, vis); if (m.st === 3) { const g = this.farFrom(p || m, 13); Object.assign(m, { x: g.x, z: g.z, st: 0, tm: 10 + Math.random() * 8, jmp: 0 }); return; }
    if (p && d < 20) this.face(m, p.x, p.z, dt, 1.2); if (m.jmp > 0) { if ((m.jmp -= dt) <= 0 && p) this.leap(m, p, d); return; } if ((m.tm -= dt) > 0) return; m.tm = 5 + Math.random() * 3.5;
    if (!p || d > 18 || !route(L, m.x, m.z, p.x, p.z)) { m.st = 0; if (p && (m.far = (m.far || 0) + 1) > 2 && !this.watched(m.x, m.z, .5, m.yaw)) { m.far = 0; const o = this.open.filter(o => D(o, p) > 9 && D(o, p) < 16 && !this.watched(o.x, o.z, .5, 0)); if (o.length) { const g = rnd(o); m.x = g.x; m.z = g.z; } } return; }
    m.far = 0; m.st = 1; if (this.api.lit(m.x, m.z) || this.api.lit(p.x, p.z)) return; this.api.ev('blink', m); m.jmp = .14;
  }
  leap(m, p, d) {
    const L = this.L; if (d < 2.6 && los(L, m.x, m.z, p.x, p.z)) { this.hit(m, p); return; } const path = route(L, m.x, m.z, p.x, p.z); if (!path) return; let left = Math.max(3.5, d * .45);
    for (let i = 1; i < path.length && left > 0; i++, left -= C) { const c = path[i], q = { x: (c % L.N + .5) * C, z: ((c / L.N | 0) + .5) * C }, e = L.doorAt[c], w = L.doors[e]; if (w && (w.gr || !w.open)) { if (!w.gr && !w.bar && !w.lk) this.api.door(e, 1, true); break; } if (D(q, p) < 1.7) break; if (!w) { m.x = q.x; m.z = q.z; } }
  }
  // Dítě u telefonu: 5 není tu, 2 jde si pro toho, kdo nesplnil úkol
  summon(id) { const m = this.ms.find(m => m.type === 'child' && m.st === 5), p = (this.ps || []).find(p => p.id === id); if (!m || !p) return false; const c = this.open.filter(o => D(o, p) > 6 && D(o, p) < 13 && !this.watched(o.x, o.z, .5, 0)), g = c.sort(() => Math.random() - .5).slice(0, 12).find(o => route(this.L, o.x, o.z, p.x, p.z)) || this.farFrom(p, 7); Object.assign(m, { x: g.x, z: g.z, st: 2, t: 0, lost: 0, tg: id, path: null, rp: 0 }); this.api.ev('spot', m); return true; }
  child(m, dt, vis) {
    if (m.st === 5) return; if (m.st === 3) { this.hide(m, 1e9); return; } const p = vis.find(p => p.id === m.tg); m.lost = p ? 0 : m.lost + dt; if (m.t > 16 || m.lost > 3) { this.hide(m, 1e9); return; } if (!p || m.t < 1.2) return;
    this.go(m, p, 3.9, dt); if (D(p, m) < 1.1 && los(this.L, m.x, m.z, p.x, p.z)) this.hit(m, p);
  }
  // Parazit: 5 není tu, 0 plíží se zezadu, 6 drží se na zádech hráče vi
  leech(m, dt, vis) {
    const L = this.L, all = this.ps.filter(p => p.st === 'ok'); if (m.st === 3) { this.hide(m, 50 + Math.random() * 40); return; }
    if (m.st === 5) { if ((m.tm -= dt) > 0) return; m.tm = 1.5; if (all.length < 2 || this.alarm || !vis.length) return; const p = rnd(vis), o = this.open.filter(o => { const d = D(o, p); return d > 4 && d < 9 && (o.x - p.x) * -Math.sin(p.yaw) + (o.z - p.z) * -Math.cos(p.yaw) < 0 && los(L, p.x, p.z, o.x, o.z) && !this.watched(o.x, o.z, .4, 0); }); if (!o.length) return; const g = rnd(o); Object.assign(m, { x: g.x, z: g.z, st: 0, tg: p.id, life: 0, path: null, rp: 0 }); return; }
    const p = all.find(p => p.id === m.tg), d = p ? D(p, m) : 99; m.life += dt;
    if (m.st === 6) { if (!p || all.length < 2) { this.hide(m, 60); return; } m.x = p.x; m.z = p.z; m.yaw = p.yaw; m.vi = p.idx || 0; if ((m.nz -= dt) < 0) { m.nz = 4; this.noise(p.x, p.z, 7); } if (m.life > 75 && !p.ko && p.hid < 0) this.hit(m, p); return; }
    if (!p || p.hid >= 0 || m.life > 25 || d > 14) { this.hide(m, 20); return; }
    if (p.fl && d < 9 && ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / (d || 1) > .6 && los(L, p.x, p.z, m.x, m.z)) { this.api.ev('flee', m); this.hide(m, 25 + Math.random() * 20); return; }
    if (d < .9 && !p.ko) { Object.assign(m, { st: 6, life: 0, nz: 2, vi: p.idx || 0 }); this.api.ev('latch', m); return; } this.go(m, p, 3.2, dt);
  }
  // Návštěva: 5 není tu, 0 stojí, 1 varuje, 2 honí, 3 odchází
  hide(m, tm) { m.st = 5; m.by = {}; m.path = m.goal = null; m.tm = tm ?? (Math.random() < .2 ? 7 : 35 + Math.random() * 40); }
  notice(i, id) { const m = this.ms[i], p = (this.ps || []).find(p => p.id === id); if (m?.type === 'guest' && p && m.st < 2) m.by[id] ??= D(p, m); }
  appear(m, vis) {
    vis = vis.filter(p => !(p.wash > this.time)); const L = this.L, p = rnd(vis), c = p && cellOf(L, p.x, p.z), r = p && L.g[c] === ROOM && L.rooms.find(r => { const x = c % L.N, y = c / L.N | 0; return x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h; }); if (!r) return false;
    const eyes = this.ps.filter(q => q.st !== 'dead').flatMap(q => [{ x: q.x, z: q.z, yaw: q.yaw }, { x: q.tx || q.x, z: q.tz || q.z, yaw: q.me ? q.yaw : q.tyaw ?? q.yaw }].map(e => ({ ...e, va: (q.va || 1.1) + .3 })));
    const o = this.open.filter(o => o.x > r.x * C && o.z > r.y * C && o.x < (r.x + r.w) * C && o.z < (r.y + r.h) * C && D(o, p) > 2.9 && D(o, p) < 9.5 && this.ps.every(q => D(o, q) > 2.6) && los(L, p.x, p.z, o.x, o.z) && L.doors.every(d => Math.hypot(d.wx - o.x, d.wz - o.z) > 2.3) && !eyes.some(e => glimpse(L, e, o.x, o.z, .5))); if (!o.length) return false;
    const g = rnd(o); Object.assign(m, { x: g.x, z: g.z, yaw: Math.atan2(p.x - g.x, p.z - g.z), st: 0, by: {}, un: 0, life: 0, path: null, goal: null, lost: 0 }); return true; }
  guest(m, dt, vis) {
    const L = this.L; if (m.st === 5) { if ((m.tm -= dt) > 0) return; m.tm = .7; if (!this.alarm && !this.ms.some(q => q.st === 2 && q.type !== 'doll')) this.appear(m, vis); return; }
    const seen = this.watched(m.x, m.z, .45, m.yaw);
    if (m.st === 3) { if (!seen) this.hide(m); else if (this.go(m, m.goal, 4.4, dt)) { m.goal = this.farFrom(m, 10); m.path = null; } return; }
    if (m.st === 2) { const p = vis.find(p => p.id === m.tg), d = p ? D(p, m) : 99; if (p) { m.lost = los(L, m.x, m.z, p.x, p.z) ? 0 : m.lost + dt; if (m.t > .35) this.go(m, p, 3.9, dt); if (d < 1.15 && !m.lost) { this.hit(m, p); return; } } if (!p || m.t > 12 || m.lost > 4) { m.st = 3; m.goal = this.farFrom(m, 14); m.path = null; } return; }
    m.life += dt; m.un = seen ? 0 : m.un + dt; let w = 0, n = 0; for (const p of vis) { const b = m.by[p.id]; if (b === undefined) continue; n++; const d = D(p, m); if (d < Math.max(b - 1.8, 1.6)) { m.st = 2; m.t = 0; m.lost = 0; m.tg = p.id; this.api.ev('spot', m); return; } if (d < b - .7) w = 1; } m.st = w;
    if (!seen) { const [p, d] = this.near(m, vis); if (n ? m.un > 1.1 : d < 1.7 || m.life > 45 || (m.un > 3 && (!p || d > 12 || !los(L, p.x, p.z, m.x, m.z)))) this.hide(m, n ? undefined : 9); }
  }

  listener(m, dt, vis) {
    let best = null, bs = 0; for (const n of this.noises) { const d = D(n, m), wall = los(L_(this), m.x, m.z, n.x, n.z) ? 1 : .72, s = n.r * wall - d; if (s > bs) { bs = s; best = n; } }
    if (best) { m.last = { x: best.x, z: best.z }; const d = D(best, m); if (d < 6.5 || m.st === 2) { if (m.st !== 2) m.t = 0; m.st = 2; m.heard = 2.6; } else if (m.st < 1) m.st = 1; m.goal = null; m.wait = 0; }
    if (m.st === 2) { m.heard -= dt; if (m.t > .45) { const at = this.go(m, m.last, 4.3, dt); if (at && m.heard < 0) { m.st = 1; m.wait = 3; m.last = null; } } } else if (m.st === 1) { if (m.last) { if (this.go(m, m.last, 2.2, dt)) { m.last = null; m.wait = 3.5; } } else if ((m.wait -= dt) < 0) m.st = 0; } else this.wander(m, 1.15, dt, null, 5);
    const [p, d] = this.near(m, vis); if (p && m.cool < 0 && d < (m.st === 2 ? 1.25 : .85) && los(L_(this), m.x, m.z, p.x, p.z)) this.hit(m, p);
  }
  doll(m, dt, vis, _, act) {
    const seen = m.sn, [p, d] = this.near(m, vis); if (!m.wake) { if (seen && d < 15) { m.wake = 1; m.agg = 0; this.api.ev('doll', m); } else if (!seen) this.wander(m, .9, dt, p && Math.random() < .5 ? p : null, 8); return; }
    if (seen) { m.st = 4; m.held = (m.held || 0) + dt; if (p && d > 1.6 && !this.lit(m.x, m.z, .42)) this.creep(m, p, dt); return; } if (!p) { m.st = 0; return; } m.st = 2; m.agg += dt; if (m.agg > 38) { m.wake = 0; m.st = 3; m.cool = 14; m.goal = this.farFrom(p, 18); m.path = null; return; }
    if (d < 1.15 && m.cool < 0 && los(L_(this), m.x, m.z, p.x, p.z)) { this.hit(m, p); m.wake = 0; return; } if (d > .95) this.go(m, p, d > 9 ? 3.1 : 3.7, dt); const y = m.yaw; this.face(m, p.x, p.z, dt, 20); if (this.watched(m.x, m.z, .42, m.yaw)) m.yaw = y;
  }
  crawler(m, dt, vis, flares, act) {
    const L = L_(this), [p, d] = this.near(m, vis); let b = 0; for (const q of vis) { if (!q.fl) continue; const e = D(q, m); if (e > (q.foc ? 15 : 10)) continue; const c = ((m.x - q.x) * -Math.sin(q.yaw) + (m.z - q.z) * -Math.cos(q.yaw)) / (e || 1); if (c > (q.foc ? .95 : .9) && los(L, q.x, q.z, m.x, m.z)) b += (q.foc ? 2.8 : .8) * (q.bp || 1); } for (const f of flares) if (D(f, m) < 4.5 && los(L, f.x, f.z, m.x, m.z)) b += 2;
    m.burn = Math.max(0, m.burn + (b ? b * dt : -dt * .4)); m.hot = b > 0; if (m.burn > 1.15) { m.burn = 0; m.st = 3; m.cool = 13; m.up = 1; m.goal = this.farFrom(p || m, 14); m.path = null; this.api.ev('flee', m); return; }
    if (m.st === 2) { if (p && m.t > .5) m.tgId = p.id; const q = act.find(q => q.hid >= 0 && q.id === m.tgId && !m.catch && ['bed', 'desk', 'optable'].includes(L.lockers[q.hid].k) && D(q, m) < 6); if (q) m.catch = q.id; if (m.catch) { m.up = 0; if (this.grab(m, act, dt, 4.2)) return; } } else { m.catch = 0; m.tgId = p && D(p, m) < 9 ? p.id : 0; }
    if (!p) { m.up = 1; m.st = 0; this.wander(m, 1.6, dt); return; }
    const dark = !p.fl && !this.api.lit(p.x, p.z), look = p.fl && ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / (d || 1) > .75, vsb = los(L, m.x, m.z, p.x, p.z);
    if (m.st === 2) { m.up = 0; if (m.t > .5) this.go(m, p, 4.75, dt); this.face(m, p.x, p.z, dt); if (d < 1.2 && m.cool < 0 && vsb) this.hit(m, p); else if (m.t > 9) { m.st = 3; m.cool = 8; m.goal = this.farFrom(p, 12); m.path = null; } return; }
    m.up = 1; m.st = d < 13 ? 1 : 0; if (d < 12) m.agg += dt * (dark ? 1.6 : look ? -.7 : .32) * (this.api.lit(p.x, p.z) ? .3 : 1); m.agg = Math.max(0, m.agg);
    if (m.agg > 6 && d < 9 && vsb && m.cool < 0 && !look) { m.st = 2; m.t = 0; m.agg = 0; m.path = null; this.api.ev('lunge', m); return; }
    if (d > 7) { if (this.go(m, p, 2.5, dt)) { m.path = null; this.wander(m, 1.8, dt, p, 1); } } else if (d < 4 || look) { if (!m.goal || D(m.goal, p) < 5) { m.goal = this.roam(m, p); m.path = null; } if (this.go(m, m.goal, 2.7, dt)) m.goal = null; } else this.face(m, p.x, p.z, dt);
  }
  moth(m, dt, vis, flares) {
    let t = null, s = 0; for (const f of flares) { const w = 34 - D(f, m); if (w > s) { s = w; t = f; } } for (const p of vis) if (p.fl && !(p.wash > this.time)) { const w = 19 + (p.foc ? 6 : 0) - D(p, m); if (w > s) { s = w; t = p; } }
    if (t) { m.memo = 1.6; m.tg = { x: t.x, z: t.z, id: t.id, p: t.st ? t : null }; m.st = 2; } else if (m.memo > 0) m.memo -= dt; else { m.st = 0; m.tg = null; }
    if (m.tg) { const d = D(m.tg, m); this.face(m, m.tg.x, m.tg.z, dt, 3); const v = (d > 8 ? 2.3 : 1.75) * this.k * dt; if (d > .9) { m.x += (m.tg.x - m.x) / d * v; m.z += (m.tg.z - m.z) / d * v; } if (t && m.tg.p && d < 1.35 && m.cool < 0) this.hit(m, m.tg.p); return; }
    if (!m.goal || D(m, m.goal) < .6) m.goal = this.roam(m); this.face(m, m.goal.x, m.goal.z, dt, 1.5); const d = D(m, m.goal) || 1; m.x += (m.goal.x - m.x) / d * .85 * dt; m.z += (m.goal.z - m.z) / d * .85 * dt;
  }
  orderly(m, dt, vis, _, act) {
    const L = L_(this); let tg = null, td = 1e9; for (const p of act) { const d = D(p, m), hk = p.hid >= 0 && L.lockers[p.hid].k; if ((hk === 'tub' || hk === 'desk') && m.cool < 0 && d < 1.9 && los(L, m.x, m.z, p.x, p.z) && ((p.x - m.x) * Math.sin(m.yaw) + (p.z - m.z) * Math.cos(m.yaw)) / d > .3) { m.peek = (m.peek || 0) + dt; if (m.peek > 1.6) { m.peek = 0; m.catch = 0; this.api.ev('spot', m); this.hit(m, p); return; } } const c = ((p.x - m.x) * Math.sin(m.yaw) + (p.z - m.z) * Math.cos(m.yaw)) / (d || 1); if (p.hid >= 0) continue; const lit = p.fl || this.api.lit(p.x, p.z), r = (lit ? 17 : p.cr ? 3 : 6) * (m.st === 2 ? 1.35 : 1); if (d > r || (c < .45 && d > 1.6)) continue; if (d < td && los(L, m.x, m.z, p.x, p.z)) { tg = p; td = d; } }
    if (tg) { m.seen = Math.min(1, m.seen + dt * (m.st === 2 ? 9 : td < 5 ? 3 : 1.3)); m.last = { x: tg.x, z: tg.z, id: tg.id }; m.tgId = tg.id; if (m.seen >= 1) { if (m.st !== 2) { m.t = 0; this.api.ev('spot', m); } m.st = 2; m.lost = 0; } else { if (m.st < 1) m.st = 1; this.face(m, tg.x, tg.z, dt, 4); return; } } else m.seen = Math.max(0, m.seen - dt * .4);
    if (m.st === 2) { m.lost += dt; const q = act.find(p => p.id === m.tgId); if (q && q.hid >= 0 && m.lost < 1.3 && !m.catch) m.catch = q.id; // viděl, kam ses schoval
      if (m.catch) { const c = act.find(p => p.id === m.catch); if (!c || c.hid < 0) m.catch = 0; else { this.grab(m, act, dt, 3.6); return; } }
      if (m.t > .5) { const at = this.go(m, m.last, 3.95, dt); if (at || m.lost > 6) { if (m.lost > 1.2) { m.st = 1; m.wait = 5; m.goal = null; } } } if (tg && td < 1.4 && m.cool < 0) this.hit(m, tg); return; }
    if (m.st === 1) { m.wait -= dt; m.yaw += Math.sin(m.t * 1.4) * dt * 1.5; if (m.wait < 0) { m.st = 0; m.goal = m.last ? this.roam(m, m.last) : null; m.last = null; m.path = null; } return; }
    // když se často schováváte, začne úkryty prohledávat
    if (this.mem.hide >= SMART.hide && m.srch < 0 && !m.goal && m.wait <= 0 && Math.random() < .5) { const c = L.lockers.map((k, i) => [D({ x: k.xx, z: k.xz }, m), i]).filter(a => a[0] > 1 && a[0] < 18); if (c.length) { m.srch = rnd(c)[1]; m.sT = 0; } }
    if (m.srch >= 0) { const k = L.lockers[m.srch], f = { x: k.xx, z: k.xz }; if (!m.sT) { if (this.go(m, f, 1.7, dt)) { if (D(m, f) > 1.5) m.srch = -1; else { m.sT = .01; this.api.ev('search', m); } } return; } this.face(m, k.x, k.z, dt, 6); m.sT += dt; if (m.sT > 2.6) { const q = act.find(p => p.hid === m.srch); m.srch = -1; m.sT = 0; m.goal = null; m.path = null; if (q && m.cool < 0) { this.api.ev('spot', m); this.hit(m, q); } } return; }
    this.wander(m, 1.55, dt, null, 2);
  }
  pack() { return this.ms.map(m => [m.id, +m.x.toFixed(2), +m.z.toFixed(2), +m.yaw.toFixed(2), m.st, m.up, (m.hot ? 1 : 0) + (m.da > 0 ? 2 : 0) + (m.vi + 1 || 0) * 4]); }
  unpack(a) { for (const [i, x, z, y, s, u] of a) { const m = this.ms[i]; if (m) Object.assign(m, { x, z, yaw: y, st: ['guest', 'mirror', 'child', 'leech'].includes(m.type) ? 5 : m.type === 'shy' || m.type === 'corpse' && s === 6 ? 0 : s === 4 ? 2 : s === 7 ? 3 : s, up: u, path: null, wake: s === 4 || s === 2 ? 1 : 0, goal: null }); if (m && m.st === 3) { m.goal = this.farFrom(m, 10); m.cool = 6; } if (m && m.st === 2) m.last = { x, z }; } }
}
const L_ = d => d.L;
