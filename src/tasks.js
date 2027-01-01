// Úkoly, na které je potřeba domluva: kód rozdělený mezi hráče a těžké akumulátory, které nesou dva.
import { C, collide, los } from './level.js'; import { audio } from './audio.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const ORD = ['first', 'second', 'third', 'fourth'];
// každou cedulku přečte jen jeden z hráčů, kteří ještě žijí; když někdo zemře, přejde na jiného
export const reader = (i, ids) => ids.length ? ids.slice().sort()[i % ids.length] : null;
export function makeTasks({ G, net, toast, msg, solve }) {
  const T = { known: [] }, live = () => [...G.players.values()].filter(p => p.st !== 'dead').map(p => String(p.id)), holders = h => [...G.players.values()].filter(p => p.hv === h.i && p.st === 'ok' && !p.ko);
  // kolik lidí je potřeba: sám hráč nebo Nosič zvedne věc sám
  T.need = h => [...G.players.values()].filter(p => p.st === 'ok').length < 2 || holders(h).some(p => p.role === 'carry') ? 1 : 2;
  T.moving = h => { const H = holders(h); return H.length && H.length >= T.need(h); };
  T.reset = () => { T.known = []; pt = 0; T.close(); for (const p of G.players.values()) p.hv = -1; };
  T.options = c => {
    const L = G.L, me = G.me;
    for (const q of L.papers || []) if (T.known[q.i] === undefined) c(q.x, 1.5, q.z, 2, 'Write down the digit', .5, () => { if (reader(q.i, live()) === String(me.id)) { T.known[q.i] = L.code[q.i]; audio.play('pick'); msg(`The ${ORD[q.i]} digit is ${L.code[q.i]}.${G.solo ? '' : ' Tell the others, only you can see it.'}`, 5); } else { const p = [...G.players.values()].find(p => String(p.id) === reader(q.i, live())); audio.play('whisper', q, .8); msg(`The writing blurs before your eyes. Only ${p?.name || 'a teammate'} can read it.`, 4.5); } }, 'z' + q.i);
    for (const n of L.nodes) if (n.type === 'code' && !n.done) c(n.x, 1.35, n.z, 2, 'Enter the code', 0, () => T.open(), 'k' + n.i);
    for (const h of L.heavy || []) if (!h.done) { const k = holders(h).length; if (k < 2) c(h.x, .35, h.z, 2.1, k ? 'Grab the other side' : (h.bonus ? 'Lift the safe' : 'Lift the power cell') + (T.need(h) > 1 && me.role !== 'carry' ? ' (needs two)' : ''), 0, () => { me.hv = h.i; me.ct = false; audio.play('cloth', null, .8); }, 'h' + h.i); }
  };
  T.busy = door => { const put = { txt: G.L.heavy?.[G.me.hv]?.bonus ? 'Put down the safe' : 'Put down the power cell', hold: 0, fn: T.drop }; return door ? { txt: door.txt, hold: door.hold, fn: door.fn, snd: door.snd, key: door.key, alt: put } : { ...put, key: 'hd' }; };
  T.drop = () => { const m = G.me; if (!(m?.hv >= 0)) return; const h = G.L.heavy?.[m.hv]; m.hv = -1; if (h) audio.play('knock', { x: h.x, y: .2, z: h.z }, .5); };
  T.speed = () => { const h = G.me.hv >= 0 && G.L.heavy?.[G.me.hv]; return !h ? 1 : T.moving(h) ? (holders(h).length > 1 ? .72 : .5) : .45; };
  // nesoucí nemůže odejít dál než na délku paží
  T.after = dt => { const m = G.me, h = m.hv >= 0 && G.L.heavy?.[m.hv]; if (!h) return; if (h.done || m.st !== 'ok' || m.ko || m.hid >= 0) { m.hv = -1; return; } const d = D(m, h), r = T.moving(h) && holders(h).length < 2 ? 1.05 : 1.2; if (d > 2.6) T.drop(); else if (d > r) { const q = Math.max(r, d - dt * 3.5) / d; m.x = h.x + (m.x - h.x) * q; m.z = h.z + (m.z - h.z) * q; collide(G.L, m, .29); } };
  let pt = 0; const wall = dt => { if (!G.L.papers || (pt -= dt) > 0) return; pt = .5; const ids = live(), me = String(G.me.id); for (const q of G.L.papers) { const o = G.W.papers[q.i], v = T.known[q.i] ?? (reader(q.i, ids) === me ? G.L.code[q.i] : null); if (o && o.v !== v) { o.v = v; o.show(q.i, v, G.L.seed); } } };
  T.step = dt => {
    wall(dt);
    const L = G.L, me = G.me; if (me.hv >= 0 && (me.st !== 'ok' || me.ko || me.hid >= 0)) me.hv = -1;
    for (const h of L.heavy || []) {
      const o = G.W.heavy?.[h.i]; if (h.done) { if (o) o.visible = false; continue; } const H = holders(h), mv = H.length && H.length >= T.need(h);
      if (mv) { let x = 0, z = 0; if (H.length > 1) for (const p of H) { x += p.x / H.length; z += p.z / H.length; } else { const p = H[0]; x = p.x - Math.sin(p.yaw) * .8; z = p.z - Math.cos(p.yaw) * .8; } const k = Math.min(1, dt * 7), ox = h.x, oz = h.z; h.x += (x - h.x) * k; h.z += (z - h.z) * k; collide(L, h, .3); if (H.length > 1) h.ry = Math.atan2(H[0].x - H[1].x, H[0].z - H[1].z) + Math.PI / 2; else h.ry = H[0].yaw; h.sd = (h.sd || 0) + Math.hypot(h.x - ox, h.z - oz); if (h.sd > 1.6) { h.sd = 0; audio.play('wood', { x: h.x, y: .5, z: h.z }, .45); if (G.host) G.dir.noise(h.x, h.z, 6); } } else if (h.t) { const k = Math.min(1, dt * 10); h.x += (h.t[0] - h.x) * k; h.z += (h.t[1] - h.z) * k; }
      h.up = (h.up || 0) + ((mv ? .42 : 0) - (h.up || 0)) * Math.min(1, dt * 7); if (o) { o.position.set(h.x, h.up, h.z); o.rotation.y = h.ry || 0; }
      if (G.host && !G.over) { if ((h.nt = (h.nt || 0) - dt) < 0 && (Math.abs(h.x - (h.sx ?? h.x0)) + Math.abs(h.z - (h.sz ?? h.z0)) > .03)) { h.nt = .5; h.sx = h.x; h.sz = h.z; net.send({ t: 'task', k: 'at', i: h.i, x: +h.x.toFixed(2), z: +h.z.toFixed(2), r: +(h.ry || 0).toFixed(2) }); } const n = L.nodes.find(n => n.type === 'dock'); if (n && !G.alarm && H.length && D(h, n) < 1.75) { net.all({ t: 'task', k: 'dock', i: h.i }); solve(n, H[0].id, 1); } }
    }
  };
  // zámek na kód
  T.open = () => { G.pad = { v: '' }; T.draw(); audio.play('click'); }; T.close = () => { if (!G.pad) return; G.pad = null; T.draw(); };
  T.draw = () => { const e = document.querySelector('#pad'); if (!e) return; e.classList.toggle('hide', !G.pad); if (!G.pad) return; const k = [0, 1, 2, 3].map(i => T.known[i] ?? '?').join(' '); e.innerHTML = `<div class="small">Code lock</div><div class="dg${G.pad.bad ? ' bad' : ''}">${[0, 1, 2, 3].map(i => `<i>${G.pad.v[i] ?? '·'}</i>`).join('')}</div><div class="small">You know: ${k}</div><div class="small">0–9 enter · Backspace delete · E leave</div>`; };
  T.key = c => { const m = /^(?:Digit|Numpad)(\d)$/.exec(c), p = G.pad; if (!p) return false; if (['KeyE', 'KeyQ', 'Escape'].includes(c)) { T.close(); G.swal = c === 'KeyE'; return true; } if (c === 'Backspace') { p.v = p.v.slice(0, -1); p.bad = 0; } else if (m && p.v.length < 4 && !p.bad) { p.v += m[1]; audio.play('click', null, 1.4); if (p.v.length === 4) { p.bad = 1; net.act({ a: 'code', v: p.v }); } } T.draw(); return true; };
  T.host = (a, id) => { const L = G.L, p = G.players.get(id), n = L.nodes.find(n => n.type === 'code'); if (!n || n.done || G.alarm || p?.st !== 'ok' || D(p, n) > 3.5 || T.cd > G.t) return; if (String(a.v) === L.code.join('')) solve(n, id, 1); else { T.cd = G.t + 1; G.dir.noise(n.x, n.z, 16); net.all({ t: 'task', k: 'bad', by: id }); } };
  T.apply = e => {
    const L = G.L; if (!L) return; const h = L.heavy?.[e.i]; if (e.k === 'at' && h) { if (![e.x, e.z].every(Number.isFinite)) return; if (Math.hypot(h.x - e.x, h.z - e.z) > 2) { h.x = e.x; h.z = e.z; } h.t = [e.x, e.z]; if (!holders(h).length) h.ry = +e.r || 0; }
    if (e.k === 'dock' && h) { h.done = true; if (G.me.hv === h.i) G.me.hv = -1; audio.play('lever', h, 1); }
    if (e.k === 'bad') { const n = L.nodes.find(n => n.type === 'code'); audio.play('buzz', n, 1.2); if (e.by === net.id && G.pad) { T.draw(); setTimeout(() => { if (G.pad?.bad) { G.pad = { v: '' }; T.draw(); } }, 700); } else toast('Someone entered a wrong code'); }
  };
  T.solved = n => { if (n.type === 'code') T.close(); };
  T.hud = () => G.L.obj === 'code' && !G.alarm ? 'your digits: ' + [0, 1, 2, 3].map(i => T.known[i] ?? '_').join(' ') : '';
  T.note = () => { const h = G.me.hv >= 0 && G.L.heavy?.[G.me.hv]; return h && !T.moving(h) ? 'You can’t carry it alone. Wait for someone.' : ''; };
  T.snap = () => (G.L.heavy || []).map(h => [+h.x.toFixed(2), +h.z.toFixed(2), +!!h.done]);
  T.load = s => (s || []).forEach(([x, z, d], i) => { const h = G.L.heavy?.[i]; if (h) { h.x = +x; h.z = +z; h.t = [h.x, h.z]; h.done = !!d; } });
  T.see = (x, z) => los(G.L, G.me.x, G.me.z, x, z);
  return T;
}
