// Vzácné události: nejvýš jedna za patro a ne na každém. Vybírá hostitel, provedou ji všichni.
import { los } from './level.js'; import { audio } from './audio.js'; import { PLAY } from './more.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), one = a => a[Math.random() * a.length | 0];
export const DARK = 30, RING = 28, LOCK = 35;
const SAY = ['“I can see you on the camera. You’re not alone in there.”', '“Don’t turn around.”', 'You hear your own breathing. One second late.', '“The chief physician is expecting you.”'];
export function makeEvents({ G, net, msg, addPhone, place, reveal, blind = () => false }) {
  const E = { at: Infinity };
  E.reset = () => { E.ph?.o?.removeFromParent(); E.ph = null; E.dark = 0; E.at = G.floor > 1 && Math.random() < .6 ? 45 + Math.random() * 95 : Infinity; };
  const PLAN = {
    dark: () => ({}),
    phone: () => { if (E.ph && !E.ph.off) return null; const ps = [...G.players.values()].filter(p => p.st === 'ok'), a = G.L.props.filter(p => p.h && p.h < 1.3 && !p.mv && !p.item && ps.some(q => D(p, q) < 26) && ps.every(q => D(p, q) > 6)); return a.length ? { i: one(a).i } : null; },
    lock: () => { const ps = [...G.players.values()].filter(p => p.st === 'ok'), a = G.L.doors.filter(d => !d.bar && !d.gr && !d.sec && ps.some(q => Math.hypot(d.wx - q.x, d.wz - q.z) < 20) && ps.every(q => Math.hypot(d.wx - q.x, d.wz - q.z) > 1.5) && G.mon.every(m => Math.hypot(d.wx - m.x, d.wz - m.z) > 1.3)); return a.length > 1 ? { d: a.sort(() => Math.random() - .5).slice(0, 3).map(d => d.i) } : null; } };
  E.fire = (k, x) => { const p = PLAN[k]?.(); if (p) net.all({ t: 'ev', k, ...p, ...x }); return !!p; };
  E.host = dt => { if (G.time > E.at && !G.alarm) { E.at = Infinity; const o = ['dark', 'phone', 'lock'].sort(() => Math.random() - .5); o.some(E.fire); } const p = E.ph; if (p && !p.off && (E.nt = (E.nt || 0) - dt) < 0) { E.nt = 1; G.dir.noise(p.x, p.z, 21); } };
  E.act = (a, id) => { const p = G.players.get(id); if (a.k === 'answer' && E.ph && !E.ph.off && D(p, E.ph) < 3.5) net.all({ t: 'ev', k: 'answer', by: id, v: E.ph.c ? Math.random() * PLAY.length | 0 : Math.random() < .6 && !blind() ? -1 : Math.random() * SAY.length | 0 }); if (a.k === 'force') { const d = G.L.doors[a.d]; if (d?.lock > G.t) { G.dir.noise(d.wx, d.wz, 15); net.all({ t: 'ev', k: 'open', d: a.d }); } } };
  E.apply = e => {
    const L = G.L; if (!L) return;
    if (e.k === 'dark') { E.dark = G.t + DARK; for (const l of L.lamps) if (!l.elev) l.dead = E.dark; audio.play('lever'); audio.play('groan', null, .8); msg('The power is out on the whole floor.', 4); G.fear = Math.max(G.fear, .6); }
    if (e.k === 'phone') { const p = L.props[e.i]; if (!p) return; const [x, y, z] = place(p); E.ph?.o?.removeFromParent(); E.ph = { c: !!e.c, x, y, z, until: G.t + RING, st: 0, o: addPhone(x, y, z, p.ry) }; msg(e.c ? 'A phone is ringing somewhere. Between the rings, a child laughs.' : 'A phone is ringing somewhere. They can hear it too.', 4); }
    if (e.k === 'answer' && E.ph) { E.ph.off = 1; audio.play('click', E.ph, 2); if (E.ph.c) { if (e.by === net.id) E.call?.(e.v); } else if (e.v < 0) { reveal(); msg('The voice on the phone described the way. The objectives are on your map.', 5); } else if (e.by === net.id) { audio.play('whisper', null, 1.4); G.fear = 1; msg(SAY[e.v] || SAY[0], 5); } }
    if (e.k === 'lock') { let n = 0; for (const i of e.d || []) { const d = L.doors[i]; if (!d) continue; n++; d.open = false; d.lock = G.t + LOCK; d.lk = true; audio.play('doorCM', { x: d.wx, y: 1.2, z: d.wz }, 1.6); } if (n) msg('Some of the doors locked themselves.', 4); }
    if (e.k === 'open') { const d = L.doors[e.d]; if (d) { d.lock = 0; d.lk = false; audio.play('slam', { x: d.wx, y: 1, z: d.wz }, .9); } }
  };
  E.options = c => { const p = E.ph; if (p && !p.off) c(p.x, p.y + .1, p.z, 2.2, 'Pick up the phone', 0, () => net.act({ a: 'ev', k: 'answer' }), 'tel'); };
  E.step = dt => { for (const d of G.L.doors) if (d.lk && !(d.lock > G.t)) { d.lk = false; d.bh = 0; } const p = E.ph; if (p && !p.off) { if (p.until < G.t) p.off = 1; else if ((p.st -= dt) < 0) { p.st = 3; audio.play('phone', { x: p.x, y: p.y, z: p.z }, 1.3); } } if (E.dark && E.dark < G.t) { E.dark = 0; if (!G.alarm) audio.play('zap', null, .5); } };
  return E;
}
