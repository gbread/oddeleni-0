// Lekačky, které nic neudělají: vybírá je hostitel, všichni provedou stejnou událost.
import { C, H, ROOM, CORR, glimpse, los, cellOf } from './level.js'; import { audio } from './audio.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), R = (a, b) => a + Math.random() * (b - a), one = a => a[Math.random() * a.length | 0], FL = ['cabinet', 'locker', 'desk', 'drawers'];
export function makeSpook({ G, net, things }) {
  const S = { t: 14, bones: [] }, busy = p => things.who(p.i, 'sit', 'push', 'carry') || p.off || p.v > 0, hidden = p => [...G.players.values()].some(q => q.hid >= 0 && q.hid === p.hi);
  // místo, kam se zrovna nikdo nedívá
  const unseen = (x, z, r) => [...G.players.values()].every(q => q.st === 'dead' || [{ x: q.x, z: q.z, yaw: q.yaw }, { x: q.tx || q.x, z: q.tz || q.z, yaw: q.me ? q.yaw : q.tyaw ?? q.yaw }].every(e => !glimpse(G.L, { ...e, va: (q.va || 1.1) + .15 }, x, z, r)));
  const KIND = {
    door(p) { const a = G.L.doors.filter(d => { const e = Math.hypot(d.wx - p.x, d.wz - p.z); return e > 1.6 && e < 9 && !d.bar && !d.sec && !d.gr && !G.mon.some(m => m.type === 'doll' && Math.hypot(m.x - d.wx, m.z - d.wz) < 4); }), v = a.filter(d => glimpse(G.L, { ...p, va: .9 }, d.wx - d.wx % .01, d.wz, .5)); return a.length ? { i: one(v.length ? v : a).i } : null; },
    flap(p) { const a = G.L.props.filter(q => FL.includes(q.type) && D(p, q) > 1.2 && D(p, q) < 8 && !hidden(q) && los(G.L, p.x, p.z, q.x + q.fx * .6, q.z + q.fz * .6)); return a.length ? { i: one(a).i, n: Math.random() * 3 | 0, m: Math.random() < .45 ? 1 : 0 } : null; },
    roll(p) { const a = G.L.mov.filter(q => q.type === 'wheelchair' && !busy(q) && !G.L.doors.some(d => d.bar === q) && D(p, q) > 1.8 && D(p, q) < 10); if (!a.length) return null; const q = one(a); return { use: { k: 'shove', i: q.i, x: +q.x.toFixed(2), z: +q.z.toFixed(2), ry: +q.ry.toFixed(3), v: R(1.2, 1.9), g: 1 } }; },
    tap(p) { const a = G.L.props.filter(q => ['sink', 'tub'].includes(q.type) && D(p, q) > 1.5 && D(p, q) < 12 && !things.src.some(s => s.i === q.i)); return a.length ? { use: { k: 'tap', i: one(a).i, g: 1 } } : null; },
    lamp(p) { const a = G.L.lamps.map((l, i) => [l, i]).filter(([l]) => l.on && !l.elev && !(l.dead > G.t) && D(l, p) < 9); return a.length ? { i: one(a)[1] } : null; },
    knock(p) { const a = G.L.doors.filter(d => { const e = Math.hypot(d.wx - p.x, d.wz - p.z); return !d.open && !d.sec && e > 1.5 && e < 8; }); return a.length ? { i: one(a).i } : null; },
    bones(p) { if (S.bones.length > 9) return null; for (let k = 0; k < 40; k++) { const a = R(0, 6.28), r = R(2.4, 9), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, c = cellOf(G.L, x, z), L = G.L, fx = x / C % 1, fz = z / C % 1; if (![ROOM, CORR].includes(L.g[c]) || L.blocked[c] || fx < .3 || fx > .7 || fz < .3 || fz > .7 || L.nodes.some(n => D(n, { x, z }) < 1.6) || L.bones.some(b => D(b, { x, z }) < 1.5) || !unseen(x, z, .6)) continue; return { x: +x.toFixed(2), z: +z.toFixed(2), a: +R(0, 6.28).toFixed(2), sd: Math.random() * 1e6 | 0 }; } return null; } };
  const BAG = ['door', 'door', 'door', 'flap', 'flap', 'flap', 'roll', 'roll', 'tap', 'lamp', 'lamp', 'knock', 'bones', 'bones', 'bones'];
  S.reset = () => { S.t = R(12, 20); S.bones = []; S.last = ''; };
  S.fire = k => { const ps = [...G.players.values()].filter(p => p.st === 'ok'), p = ps.length && one(ps), e = p && KIND[k](p); if (!e) return false; if (e.use) net.all({ t: 'use', by: 0, ...e.use }); else net.all({ t: 'spook', k, ...e }); return true; };
  S.host = dt => { if ((S.t -= dt) > 0) return; S.t = 1.5; if (G.alarm || G.mon.some(m => m.st === 2 && m.type !== 'doll')) { S.t = 6; return; } const k = one(BAG); if (k !== S.last && S.fire(k)) { S.last = k; S.t = R(11, 28); } };
  S.apply = e => {
    const L = G.L, W = G.W, near = o => { const d = D(o, G.me); if (d < 9) G.fear = Math.max(G.fear, .55 - d * .04); };
    if (e.k === 'door') { const d = L.doors[e.i], v = W.doors[e.i]; if (!d) return; v.sw = 0; audio.play('creakS', { x: d.wx, y: 1.2, z: d.wz }, 1); near({ x: d.wx, z: d.wz }); }
    if (e.k === 'flap') { const p = L.props[e.i]; if (!p) return; const o = { x: p.x, y: 1, z: p.z }, wood = p.type === 'desk'; if (e.m) { const q = []; for (let i = 0; i < 5; i++) q.push([R(.05, .16), 2.5], [0, 4]); W.flap(p, q, e.n); audio.play(wood ? 'drawer' : 'locker', o, .7); } else { W.flap(p, [[wood ? .8 : R(.35, .75), wood ? .6 : .3], [0, -R(1.5, 5)], [R(0, .12), wood ? 1.8 : 2.2]], e.n); audio.play(wood ? 'drawer' : 'creakS', o, 1); } near(p); }
    if (e.k === 'lamp') { const l = L.lamps[e.i]; if (l) { l.dead = G.t + R(1.2, 3.5); audio.play('zap', l, .9); } }
    if (e.k === 'knock') { const d = L.doors[e.i]; if (d) { audio.play('rap', { x: d.wx, y: 1.3, z: d.wz }); near({ x: d.wx, z: d.wz }); } }
    if (e.k === 'bones') { S.bones.push(e); W.bones(e.x, e.z, e.a, e.sd); audio.play('rattle', { x: e.x, y: .2, z: e.z }); near(e); }
  };
  S.snap = () => S.bones; S.load = a => { for (const b of a || []) { S.bones.push(b); G.W.bones(+b.x, +b.z, +b.a, b.sd | 0); } };
  // vrznutí: dveře se pootevřou o pár stupňů a zase dolehnou
  S.door = (d, dt) => { if (d.sw === undefined) return 0; d.sw += dt; const t = d.sw; if (t > 3.4) { d.sw = undefined; return 0; } return (d.D.open ? -.38 : .13) * Math.min(1, t / 1.3) ** 2 * (t < 1.9 ? 1 : Math.max(0, 1 - (t - 1.9) / 1.5)) * (1 + .12 * Math.sin(t * 9)); };
  return S;
}
