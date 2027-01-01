// Interakce s vybavením: úkryty, sezení, vozíky a lehátka na tlačení, prohledávání, voda, generátor, zapírání dveří.
// O výsledku rozhoduje hostitel (host), všichni pak provedou stejnou událost (apply).
import { C, H, collide, los, solidAt, cellOf, moveBox } from './level.js'; import { audio } from './audio.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), W2 = (p, lx, lz) => ({ x: p.x + lx * Math.cos(p.ry) + lz * Math.sin(p.ry), z: p.z - lx * Math.sin(p.ry) + lz * Math.cos(p.ry) });
export const ACT = ['', 'sit', 'push', 'carry', 'rest'];
const HIDE = { locker: 'Hide in the locker', bed: 'Hide under the bed', desk: 'Hide under the table', optable: 'Hide under the operating table', workbench: 'Hide under the workbench', sarc: 'Climb into the sarcophagus', tub: 'Lie down in the bathtub', drawers: 'Climb into the cold chamber' }, SIT = { chair: 'Sit down', wheelchair: 'Sit in the wheelchair', gurney: 'Lie down on the gurney' }, EYE = { chair: 1.14, wheelchair: 1.18, gurney: 1.08 }, OFF = { wheelchair: .74, gurney: 1.32 };
const HEAR = { listener: 'Something is clicking behind the door.', doll: 'Porcelain is cracking behind the door.', crawler: 'Something is scratching across the ceiling behind the door.', moth: 'Something is fluttering behind the door.', orderly: 'Someone is breathing heavily behind the door.', hush: 'Someone is whispering behind the door.', thief: 'Someone is rummaging through things behind the door.', shy: 'Someone is shifting from foot to foot behind the door. Maybe a teammate.', corpse: 'Someone is shuffling behind the door.' };
export function makeThings({ G, net, keys, toast, msg, take, heal, PERK }) {
  const T = { src: [] }, mine = (k, i) => { const a = G.me?.a; return a && a.k === k && (i === undefined || a.i === i); }, who = (i, ...k) => [...G.players.values()].find(p => p.a && p.a.i === i && k.includes(p.a.k) && p.st !== 'dead'), prop = i => G.L.props[i], use = (i, k, x) => net.act({ a: 'use', i, k, ...x }), snd = (n, o, v = 1, a) => audio.play(n, { x: o.x, y: o.y ?? .7, z: o.z }, v, a);
  const circles = p => p.type === 'gurney' ? [-.62, 0, .62].map(z => ({ ...W2(p, 0, z), r: .3 })) : [{ x: p.x, z: p.z, r: p.type === 'chair' ? .24 : .34 }];
  // vytlačí předmět ze zdí a nábytku; vrací posun
  const settle = p => { let sx = 0, sz = 0; for (let k = 0; k < 2; k++) for (const c of circles(p)) { const x = c.x, z = c.z; collide(G.L, c, c.r, p); p.x += c.x - x; p.z += c.z - z; sx += c.x - x; sz += c.z - z; } return Math.hypot(sx, sz); };
  const free = p => { if (p.moved) return; p.moved = true; const c = cellOf(G.L, p.x, p.z); if (!p.thin) G.L.blocked[c] = 0; if (p.tilt) { p.tilt = false; p.o.children[0].matrix.identity(); p.o.children[0].matrixWorldNeedsUpdate = true; } };
  const bare = p => { p.body = false; if (p.bo) p.bo.visible = false; };
  const place = p => { if (!p.o) return; p.o.position.set(p.x, p.lift || 0, p.z); p.o.rotation.y = p.ry; moveBox(p); };
  // dvířka skříně, zásuvky nebo box: otevřít a zavřít
  T.flap = (p, seq, one) => p && G.W?.flap?.(p, seq, one); T.flapHide = i => { const k = G.L.lockers[i]; if (k && (k.k === 'locker' || k.k === 'drawers')) T.flap(prop(k.pi), k.k === 'locker' ? [[.9, 4.5], [0, 3.2]] : [[1, 3], [0, 2.4]]); };
  T.reset = () => { T.src = []; const m = G.me; if (m) { m.a = null; m.ox = m.oz = 0; } for (const p of G.players.values()) p.a = null; };
  T.leave = (quiet) => { const m = G.me, a = m?.a; if (!a) return; const p = prop(a.i); m.a = null; m.ox = m.oz = 0; if (!p) return; if (a.k === 'sit') { const f = p.type === 'gurney' ? [[.72, 0], [-.72, 0], [0, 1.3], [0, -1.3]] : [[0, .62], [.62, 0], [-.62, 0], [0, -.75]]; for (const [x, z] of f) { const o = W2(p, x, z), q = { ...o }; collide(G.L, q, .29); if (D(q, o) < .25 && los(G.L, p.x, p.z, q.x, q.z)) { m.x = q.x; m.z = q.z; break; } } } if (a.k !== 'rest') { if (a.k === 'carry') { p.off = false; p.lift = 0; settle(p); } use(p.i, 'put', { x: +p.x.toFixed(2), z: +p.z.toFixed(2), ry: +p.ry.toFixed(2) }); } if (!quiet) audio.play('cloth', null, .6); };
  const sit = (p) => { const m = G.me; m.a = { k: 'sit', i: p.i }; m.vx = m.vz = 0; m.yaw = p.ry + Math.PI; m.pitch = p.type === 'gurney' ? .35 : 0; T.lastRy = p.ry; m.ct = false; };
  T.hide = i => { const m = G.me, k = G.L.lockers[i]; m.hid = i; m.fl = false; m.x = k.x; m.z = k.z; m.yaw = k.yaw; m.pitch = k.k === 'tub' ? .3 : 0; m.h = k.ey; m.ct = false; if (k.k === 'tub') net.act({ a: 'noise', x: k.x, z: k.z, r: 6 }); m.vx = m.vz = 0; G.swal = true; T.air = 0; T.flapHide(i); audio.play({ locker: 'locker', drawers: 'locker', tub: 'splash', sarc: 'stone' }[k.k] || 'cloth', k); };
  T.unhide = () => { const m = G.me, k = G.L.lockers[m.hid]; T.flapHide(m.hid); m.hid = -1; m.x = k.xx; m.z = k.xz; audio.play({ locker: 'locker', drawers: 'locker', tub: 'splash', sarc: 'stone' }[k.k] || 'cloth', m); G.swal = true; };

  // co nabídnout: c(x, y, z, dosah, text, držení, akce, klíč, druhá možnost na X)
  T.options = c => {
    const L = G.L, m = G.me, near = [...G.players.values()].filter(p => !p.me);
    for (const p of L.props) {
      if (Math.abs(p.x - m.x) > 3.2 || Math.abs(p.z - m.z) > 3.2 || p.off) continue; const f = { x: p.fx, z: p.fz }, k = 'u' + p.i, once = !p.u, S = (txt, hold, kk, sn) => ({ txt, hold, fn: () => use(p.i, kk), snd: sn }), loot = once ? S('Search', 1.6, 'search', 'rummage') : null, hid = p.hi !== undefined && ![...G.players.values()].some(q => q.hid === p.hi) ? { txt: HIDE[p.type], hold: 0, fn: () => T.hide(p.hi) } : null;
      const put = (x, y, z, r, a, b) => { if (!a) { a = b; b = null; } if (a) c(x, y, z, r, a.txt, a.hold, a.fn, k, b, a.snd); };
      switch (p.type) {
        case 'locker': put(p.x + f.x * .25, 1.2, p.z + f.z * .25, 1.9, hid); break;
        case 'bed': put(p.x + f.x * .3, .5, p.z + f.z * .3, 2.4, hid, { txt: once && m.hp < m.maxHp ? 'Lie down and recover' : 'Lie down', hold: 0, fn: () => { m.a = { k: 'rest', i: p.i }; m.fl = false; m.yaw = p.ry + Math.PI; m.pitch = .5; T.rest = 0; const h = L.lockers[p.hi]; if (h) { m.x = h.xx; m.z = h.xz; } audio.play('cloth'); } }); break;
        case 'sarc': put(p.x, .7, p.z, 2.4, hid, null); break;
        case 'machine': case 'pumpu': put(p.x + f.x * .3, .8, p.z + f.z * .3, 2.3, S(T.src.some(s => s.i === p.i) ? 'Stop the machine' : 'Start the machine (noise)', .8, 'tap', 'crank')); break;
        case 'tank': put(p.x + f.x * .4, 1.2, p.z + f.z * .4, 2, S('Bang on the boiler (loud noise)', 0, 'knock')); break;
        case 'coal': case 'boiler': put(p.x + f.x * .3, .5, p.z + f.z * .3, 2.2, loot, null); break;
        case 'altar': case 'ossuary': put(p.x + f.x * .2, 1, p.z + f.z * .2, 2.1, loot, null); break;
        case 'workbench': case 'desk': put(p.x + f.x * .3, .6, p.z + f.z * .3, 2.1, hid, loot); break;
        case 'optable': put(p.x, .75, p.z, 2.4, hid, S('Switch the lamp', 0, 'lamp')); break;
        case 'tub': put(p.x, .5, p.z, 2.3, hid, S('Turn on the water (noise)', 0, 'tap')); break;
        case 'drawers': put(p.x + f.x * .35, 1.05, p.z + f.z * .35, 2.2, hid, loot); break;
        case 'cabinet': put(p.x + f.x * .2, 1.2, p.z + f.z * .2, 2, loot, null); break;
        case 'boxes': put(p.x, .4, p.z, 2.1, loot, null); break;
        case 'rack': case 'shelf': put(p.x + f.x * .2, 1.1, p.z + f.z * .2, 2.1, loot, p.u2 ? null : S('Knock things over (noise)', 0, 'spill')); break;
        case 'sink': put(p.x, .95, p.z, 1.9, p.cd > G.t ? null : S('Wash your face', 2.4, 'wash', 'water'), S('Turn on the water (noise)', 0, 'tap')); break;
        case 'iv': if (once) put(p.x, 1.4, p.z, 1.9, S('Use the IV drip', 2.5, 'iv', 'cloth')); break;
        case 'barrel': put(p.x, .8, p.z, 1.9, S('Bang on the barrel (loud noise)', 0, 'knock')); break;
        case 'generator': put(p.x + f.x * .3, .8, p.z + f.z * .3, 2.4, p.cd > G.t ? null : S('Start the generator (loud noise)', 3, 'gen', 'crank')); break;
        default: { if (!p.mv) break; // židle, vozík, lehátko
          const rider = who(p.i, 'sit'), pusher = who(p.i, 'push', 'carry'); if (pusher) break; const push = p.type === 'chair' ? { txt: 'Take the chair', hold: 0, fn: () => use(p.i, 'carry') } : { txt: rider ? 'Push: ' + rider.name : 'Push', hold: 0, fn: () => use(p.i, 'push') };
          if (p.body) put(p.x, .85, p.z, 2.3, once ? S('Pull back the sheet', 1.4, 'uncover', 'cloth') : null, push); else if (rider) { if (p.type !== 'chair') put(p.x, .9, p.z, 2.3, push); } else put(p.x, p.type === 'gurney' ? .8 : .6, p.z, 2.2, { txt: p.tilt ? 'Put down the chair and sit' : SIT[p.type], hold: 0, fn: () => use(p.i, 'sit') }, push); } }
    }
    for (const q of near) if (q.st === 'ok' && q.hid < 0 && (m.spare > 0 || m.med > 0)) { const g = (k, txt) => ({ txt, hold: 0, fn: () => { m[k === 'battery' ? 'spare' : 'med']--; net.act({ a: 'give', id: q.id, k }); } }), a = m.spare > 0 ? g('battery', 'Give a battery: ' + q.name) : null, b = m.med > 0 ? g('medkit', 'Give a medkit: ' + q.name) : null, o = a || b; c(q.x, 1.25, q.z, 1.9, o.txt, 0, o.fn, 'g' + q.id, a ? b : null); }
  };
  // druhá možnost u dveří
  T.doorAlt = d => d.open || d.sec ? null : { txt: 'Listen at the door', hold: 1.3, fn: () => { const m = G.me, s = d.axis === 0 ? Math.sign(d.wx - m.x) : Math.sign(d.wz - m.z); let b = null, bd = 11; for (const q of G.mon) { if (!HEAR[q.type]) continue; const v = d.axis === 0 ? (q.x - d.wx) * s : (q.z - d.wz) * s, e = Math.hypot(q.x - d.wx, q.z - d.wz); if (v > 0 && e < bd) { bd = e; b = q; } } if (b) { audio.play(b.type === 'doll' ? 'doll' : b.type, { x: d.wx, y: 1.2, z: d.wz }, .5, 0); msg(HEAR[b.type] + (bd < 4.5 ? ' It’s right behind it.' : ''), 3.5); } else msg('It’s quiet behind the door.', 2.5); } };
  T.loadAlt = q => { if (q.a) return null; const w = G.L.props.find(p => p.mv && p.type !== 'chair' && !p.body && D(p, q) < 3 && !who(p.i, 'sit')); return w ? { txt: w.type === 'gurney' ? 'Put on the gurney' : 'Put in the wheelchair', hold: 1.6, fn: () => use(w.i, 'load', { id: q.id }), snd: 'cloth' } : null; };
  // když už něco držím nebo sedím; door = nabídka dveří před sebou
  T.busy = (door) => { const m = G.me, a = m.a, p = prop(a.i), k = 'a' + a.i; let main, alt = null; if (a.k === 'sit') main = { txt: p.type === 'wheelchair' && !who(p.i, 'push') ? 'Get up (WASD: ride)' : 'Get up', fn: () => T.leave() }; if (a.k === 'rest') main = { txt: 'Get up', fn: () => T.leave() }; if (a.k === 'push') { main = { txt: 'Let go', fn: () => T.leave() }; alt = { txt: 'Shove', hold: 0, fn: () => { m.a = null; use(p.i, 'shove', { x: +p.x.toFixed(2), z: +p.z.toFixed(2), ry: +p.ry.toFixed(3) }); } }; }
    if (a.k === 'carry') { main = { txt: 'Put down the chair', fn: () => T.leave() }; if (door && !door.D.open && !door.D.bar && !door.D.sec) return { txt: 'Barricade the door with the chair', hold: .8, fn: () => { m.a = null; use(p.i, 'bar', { d: door.D.i, side: door.D.axis === 0 ? Math.sign(m.x - door.D.wx) : Math.sign(m.z - door.D.wz) }); }, key: k, alt: { ...main, hold: 0 } }; }
    main.hold = 0; if (door && a.k !== 'rest') return { txt: door.txt, hold: 0, fn: door.fn, key: door.key, alt: main }; return { ...main, key: k, alt }; };

  // ───── hostitel
  const LOOT = [['', .24], ['battery', .3], ['bottle', .13], ['flare', .11], ['medkit', .08], ['rat', .14]], roll = () => { let r = Math.random(); for (const [k, w] of LOOT) if ((r -= w) < 0) return k; return ''; };
  T.host = (a, id) => {
    const p = G.players.get(id), L = G.L, o = Number.isInteger(a.i) ? L.props[a.i] : null, all = x => net.all({ t: 'use', i: a.i, k: a.k, by: id, ...x }), n = (r, q = o) => G.dir.noise(q.x, q.z, r), num = v => Number.isFinite(v); if (!p) return;
    if (a.k === 'unbar') { const d = L.doors[a.d]; if (d?.bar) net.all({ t: 'use', k: 'unbar', d: a.d, by: id }); return; }
    if (a.k === 'ram') { const d = L.doors[a.d]; if (d?.bar) { G.dir.noise(d.wx, d.wz, 15); net.all({ t: 'use', k: 'smash', d: a.d }); } return; }
    if (!o) return; if (p.a?.i !== o.i && D(p, o) > 5) { if (o.mv && ['put', 'shove', 'bar'].includes(a.k)) net.all({ t: 'use', k: 'put', i: o.i, x: o.x, z: o.z, ry: o.ry }); return; } const busy = o.lock > G.t && o.lockBy !== id, lock = () => { o.lock = G.t + .8; o.lockBy = id; };
    switch (a.k) {
      case 'sit': if (o.mv && !o.body && !(G.dir.ms[o.dead]?.st >= 5) && !who(a.i, 'sit', 'carry') && !busy) { lock(); all(); } break;
      case 'push': if (o.mv && o.type !== 'chair' && !who(a.i, 'push') && !busy) { lock(); all(); } break;
      case 'carry': if (o.type === 'chair' && !who(a.i, 'sit', 'carry') && !busy) { lock(); all(); } break;
      case 'load': { const q = G.players.get(a.id); if (o.mv && !o.body && !(G.dir.ms[o.dead]?.st >= 5) && q?.st === 'down' && !who(a.i, 'sit') && D(q, o) < 3.5) all({ id: a.id }); break; }
      case 'put': if (o.mv && num(a.x) && num(a.z) && num(a.ry)) all({ x: a.x, z: a.z, ry: a.ry }); break;
      case 'shove': if (o.mv && num(a.x) && num(a.z) && num(a.ry)) { n(9); all({ x: a.x, z: a.z, ry: a.ry }); } break;
      case 'bar': { const d = L.doors[a.d]; if (o.type === 'chair' && d && !d.open && !d.bar && !d.sec) { G.dir.noise(d.wx, d.wz, 5); all({ d: a.d, side: a.side < 0 ? -1 : 1 }); } else all({ k: 'put', x: p.x, z: p.z, ry: o.ry }); break; }
      case 'search': if (o.u) return; n(3.5); all({ v: roll() }); break;
      case 'uncover': { if (o.u) return; if (o.dead !== undefined) { all({ v: 'corpse' }); break; } const v = Math.random() < .55 ? ['battery', 'medkit', 'flare'][Math.random() * 3 | 0] : 'gone'; all({ v }); if (v === 'gone') for (const m of G.dir.ms) if (m.type === 'guest' && m.st === 5) m.tm = Math.min(m.tm, 5); break; }
      case 'rested': case 'iv': if (!o.u) all(); break;
      case 'spill': if (!o.u2) { n(15); all(); } break;
      case 'knock': n(16); all(); break;
      case 'wash': if (o.cd > G.t) return; n(5); G.dir.wash(p); all(); break;
      case 'tap': case 'lamp': all(); break;
      case 'gen': if (o.cd > G.t) return; n(14); all(); break;
    }
  };
  T.give = (a, id) => { const q = G.players.get(a.id); if (q && ['battery', 'medkit'].includes(a.k)) net.all({ t: 'give', id: a.id, k: a.k, by: id }); };
  T.api = { bang: d => net.all({ t: 'use', k: 'thud', d }), smash: d => net.all({ t: 'use', k: 'smash', d }) };

  // ───── událost u všech
  const NAME = { battery: 'a battery', bottle: 'a bottle', flare: 'a flare', medkit: 'a medkit' };
  T.apply = e => {
    const L = G.L, p = L.props[e.i], me = G.me, my = e.by === net.id, d = L.doors[e.d], q = G.players.get(e.by), set = () => { p.x = e.x; p.z = e.z; p.ry = e.ry; p.off = false; p.lift = 0; p.t = null; }, unb = () => { for (const d of L.doors) if (d.bar === p) d.bar = null; };
    switch (e.k) {
      case 'sit': unb(); free(p); p.v = 0; snd('cloth', p, .7); if (my && me.st === 'ok') sit(p); else if (q) q.a = { k: 'sit', i: e.i }; break;
      case 'load': free(p); snd('cloth', p); { const t = G.players.get(e.id); if (e.id === net.id) { if (me.st === 'down') { sit(p); msg('You’re being wheeled. You bleed more slowly.', 3); } } else if (t) t.a = { k: 'sit', i: e.i }; } break;
      case 'push': case 'carry': unb(); free(p); p.v = 0; snd(e.k === 'carry' ? 'wood' : 'wheel', p, .8); if (e.k === 'carry') p.off = true; if (my && me.st === 'ok') { me.a = { k: e.k, i: e.i, b: 0 }; me.ct = false; } else if (q) q.a = { k: e.k, i: e.i }; break;
      case 'put': free(p); p.v = 0; if (!(my && me.a?.i === e.i)) set(); if (!my && q?.a?.i === e.i) q.a = null; settle(p); place(p); if (p.type === 'chair') snd('wood', p, .7); break;
      case 'shove': free(p); set(); p.v = e.v || 5.2; p.dir = e.d ?? p.ry; p.hits = {}; p.gh = !!e.g; if (!my && q) q.a = null; snd('wheel', p, 1.2); if (e.g && D(p, me) < 8) G.fear = Math.max(G.fear, .5); break;
      case 'bar': free(p); p.off = false; p.lift = 0; p.v = 0; if (q && !my) q.a = null; { const ax = d.axis === 0; p.x = d.wx + (ax ? e.side * .36 : 0); p.z = d.wz + (ax ? 0 : e.side * .36); p.ry = Math.atan2(ax ? e.side : 0, ax ? 0 : e.side); d.bar = p; place(p); snd('wood', p, 1.3); if (my) toast('The door is barricaded'); } break;
      case 'unbar': if (d?.bar) { snd('wood', d.bar); T.clear(d, .75); } break;
      case 'thud': if (d) audio.play('slam', { x: d.wx, y: 1, z: d.wz }, .55); break;
      case 'smash': if (d?.bar) { snd('crash', d.bar, 1.1); T.clear(d, 1.3); } break;
      case 'bonk': snd('crash', p, 1.2); break;
      case 'search': case 'uncover': p.u = 1; if (e.k === 'uncover') bare(p); else { const c = p.type; if (c === 'cabinet') T.flap(p, [[.8, 2.6]]); if (c === 'desk') T.flap(p, [[.7, 3], [0, -.5], [.15, 2]]); if (c === 'drawers') T.flap(p, [[1, 1.6], [0, -1.2], [0, 1.6]]); } if (e.v === 'corpse') { if (my) { audio.play('sting', null, .8); G.fear = 1; msg('A dead man lies here. He just opened his eyes.', 4); } } else if (e.v === 'gone') { snd('groan', p, .5); if (my) { audio.play('whisper', null, 1); G.fear = 1; msg('There’s only the imprint of a body under the sheet. Still warm.', 4); } } else if (e.v === 'rat') { snd('locker', p, .5); snd('ratSqueak', p, 1.6); G.pets?.burst(p); if (my) G.fear = .9; } else if (e.v) { snd('pick', p, .8); if (my) { toast('You found ' + NAME[e.v]); take(e.v); } } else if (my) toast('Nothing here'); break;
      case 'rested': p.u = 1; if (my) { heal(); toast('You feel stronger'); } break;
      case 'iv': p.u = 1; snd('pick', p, .6); if (my) { me.boost = 14; me.sta = 100; audio.play('heal'); msg('Your heart is pounding. For a while you can run almost without tiring.', 3.5); } break;
      case 'spill': p.u2 = 1; snd('crash', p, 1.2); snd('glass', p, 1); snd('knock', p, .8); break;
      case 'knock': snd('knock', p, 1.3); break;
      case 'wash': p.cd = G.t + 45; if (my) { me.sta = 100; me.ex = 0; G.fear = 0; me.washT = G.t + 40; msg('The cold water woke you up. The Moth and the Visitor will leave you alone for a while.', 4.5); } break;
      case 'tap': { const s = T.src.findIndex(s => s.i === e.i); if (s >= 0) { T.src.splice(s, 1); snd('click', p, .8); } else { const mc = p.type === 'machine' || p.type === 'pumpu'; T.src.push({ i: e.i, x: p.x, y: .9, z: p.z, r: e.g ? 0 : mc ? 15 : 11, until: G.t + (e.g ? 9 : 30), k: mc ? 'engine' : 'water', every: mc ? 2.6 : 2.4, nt: 0, st: 0 }); if (mc) snd('lever', p); } break; }
      case 'gen': p.cd = G.t + 120; snd('bang', p, .8); T.src.push({ i: e.i, x: p.x, y: .8, z: p.z, r: 15, until: G.t + 50, k: 'engine', every: 2.6, nt: 0, st: 0 }); for (const l of L.lamps) if (Math.hypot(l.x - p.x, l.z - p.z) < 22) l.gen = G.t + 50; if (my) msg('The lights came on. It won’t last long, and it’s loud.', 4); break;
      case 'lamp': { let b = null, bd = 5; for (const l of L.lamps) { const x = Math.hypot(l.x - p.x, l.z - p.z); if (x < bd) { bd = x; b = l; } } snd('click', p, 1.4); if (!b) break; if (L.mod === 'blackout' && !(b.gen > G.t)) { if (my) toast('No power'); break; } b.on = !b.on; if (b.on && b.flick > .4) b.flick = .25; break; }
    }
  };
  T.clear = (d, off) => { const p = d.bar; d.bar = null; const s = d.axis === 0 ? Math.sign(p.x - d.wx) || 1 : Math.sign(p.z - d.wz) || 1; if (d.axis === 0) { p.x = d.wx + s * off; p.z = d.wz + .75; } else { p.z = d.wz + s * off; p.x = d.wx + .75; } settle(p); place(p); };
  T.gave = e => { const q = G.players.get(e.by); if (e.id === net.id) { take(e.k); toast(`${q?.name || 'A teammate'} gave you ${NAME[e.k]}`); audio.play('pick'); } };
  T.snap = () => ({ p: G.L.props.filter(p => p.u || p.u2 || p.moved).map(p => [p.i, p.u | 0, p.u2 | 0, p.moved ? 1 : 0, +p.x.toFixed(2), +p.z.toFixed(2), +p.ry.toFixed(2)]), d: G.L.doors.filter(d => d.bar).map(d => [d.i, d.bar.i]) });
  T.load = s => { for (const [i, u, u2, mv, x, z, ry] of s?.p || []) { const p = prop(i); if (!p) continue; p.u = u; p.u2 = u2; if (u && p.type === 'gurney') bare(p); if (mv && p.mv) { free(p); p.x = x; p.z = z; p.ry = ry; place(p); } } for (const [d, i] of s?.d || []) if (G.L.doors[d] && prop(i)) G.L.doors[d].bar = prop(i); };

  // ───── vlastní pohyb, když sedím / tlačím (vrací true = nechodí se)
  T.me = dt => {
    const m = G.me, a = m.a; if (!a) return false; const p = prop(a.i); if (!p) { m.a = null; return false; }
    if (a.k === 'push' || a.k === 'carry') return false;
    m.n = 0; m.mv = 0; m.spd = 0; m.vx = m.vz = 0; m.foc = !!G.rmb && m.fl; m.sta = Math.min(100, m.sta + dt * 26); m.cr = false;
    if (a.k === 'rest') { m.h += (.86 - m.h) * Math.min(1, dt * 6); const o = W2(p, 0, -.72); m.ox = o.x - m.x; m.oz = o.z - m.z; m.sta = 100; m.pitch = clamp(m.pitch, -.3, 1.3); const b = p.ry + Math.PI; m.yaw = b + clamp(ang(m.yaw - b), -1.3, 1.3); if (!p.u && m.hp < m.maxHp && (T.rest = (T.rest || 0) + dt) > 9) { T.rest = -99; use(p.i, 'rested'); } return true; }
    if (p.type === 'wheelchair' && !who(p.i, 'push') && !(p.v > .2)) { const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? .7 : 0), t = (keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0); p.sv = (p.sv || 0) + (f * 1.7 - (p.sv || 0)) * Math.min(1, dt * 3); p.ry += t * dt * 1.7; if (Math.abs(p.sv) > .05) { p.x += Math.sin(p.ry) * p.sv * dt; p.z += Math.cos(p.ry) * p.sv * dt; settle(p); m.n = 3; } p.own = Math.abs(p.sv) > .05 || t !== 0; } else p.own = false;
    return true;
  };
  T.speed = () => { const a = G.me.a; return a?.k === 'push' ? (prop(a.i).type === 'gurney' ? .9 : .97) : a?.k === 'carry' ? .85 : 1; };
  // po kroku: předmět jede přede mnou a zastaví mě o zeď
  T.after = dt => { const m = G.me, a = m.a; if (!a) return; const p = prop(a.i); if (a.k === 'carry') { p.x = m.x - Math.sin(m.yaw) * .5; p.z = m.z - Math.cos(m.yaw) * .5; p.ry = m.yaw; p.lift = .42; return; } if (a.k !== 'push') return;
    const w = m.yaw + Math.PI, o = OFF[p.type]; if (a.b < 1) { a.b += dt / .4; const k = Math.min(1, dt * 11); p.ry += ang(w - p.ry) * k; p.x += (m.x + Math.sin(w) * o - p.x) * k; p.z += (m.z + Math.cos(w) * o - p.z) * k; settle(p); return; } p.ry += ang(w - p.ry) * Math.min(1, dt * (p.type === 'gurney' ? 4 : 7)); p.x = m.x + Math.sin(p.ry) * o; p.z = m.z + Math.cos(p.ry) * o; const x = p.x, z = p.z; settle(p); m.x += p.x - x; m.z += p.z - z; const q = { x: m.x, z: m.z }; collide(G.L, m, .29, p); if (D(q, m) > .001) { p.x = m.x + Math.sin(p.ry) * o; p.z = m.z + Math.cos(p.ry) * o; } if (m.mv) m.n = Math.max(m.n, m.mv === 2 ? 12 : 6); };
  T.skip = () => G.me.a?.k === 'push' ? prop(G.me.a.i) : undefined;
  T.packet = () => { const a = G.me.a, p = a && prop(a.i); return a ? { ac: [ACT.indexOf(a.k), a.i], ...(a.k === 'push' || (a.k === 'sit' && p.own) ? { o: [+p.x.toFixed(2), +p.z.toFixed(2), +p.ry.toFixed(2)] } : {}) } : { ac: 0 }; };
  T.remote = (p, e) => { const k = Array.isArray(e.ac) && ACT[e.ac[0]], q = k && G.L?.props[e.ac[1]]; p.a = q ? { k, i: q.i } : null; if (q?.mv && Array.isArray(e.o) && e.o.every(Number.isFinite)) q.t = e.o; };

  // ───── krok světa
  T.step = dt => {
    const L = G.L, me = G.me;
    for (const p of L.mov) {
      const x0 = p.x, z0 = p.z, c = p.type === 'chair' ? who(p.i, 'carry') : null; if (c && !c.me) { p.off = true; p.lift = .42; p.x = c.x - Math.sin(c.yaw) * .5; p.z = c.z - Math.cos(c.yaw) * .5; p.ry = c.yaw; } else if (p.off && !c && !(p.lock > G.t) && !mine('carry', p.i)) { if ((p.lost = (p.lost || 0) + dt) > 1) { p.off = false; p.lift = 0; p.lost = 0; } } else p.lost = 0;
      if (p.t && !mine('push', p.i) && !(mine('sit', p.i) && p.own)) { const k = Math.min(1, dt * 12); if (Math.hypot(p.t[0] - p.x, p.t[1] - p.z) > 3) { p.x = p.t[0]; p.z = p.t[1]; } p.x += (p.t[0] - p.x) * k; p.z += (p.t[1] - p.z) * k; p.ry += ang(p.t[2] - p.ry) * k; if (Math.hypot(p.t[0] - p.x, p.t[1] - p.z) < .01) p.t = null; }
      if (p.v > 0) { const s = p.v * dt; p.x += Math.sin(p.dir) * s; p.z += Math.cos(p.dir) * s; const b = settle(p); p.v -= dt * (1.1 + p.v * .28); if (b > s * .55) { if (p.v > 1.2) { snd('crash', p, clamp(p.v / 4, .3, 1.2)); if (G.host && !p.gh) G.dir.noise(p.x, p.z, 15); } p.v = 0; }
        if (G.host) { if (!p.gh && (p.nt = (p.nt || 0) - dt) < 0) { p.nt = .4; G.dir.noise(p.x, p.z, 10); } if (p.v > 1.5 && !p.gh) for (const m of G.dir.ms) if (!p.hits[m.id] && m.st < 5 && !['moth', 'doll', 'guest'].includes(m.type) && !m.up && circles(p).some(c => Math.hypot(c.x - m.x, c.z - m.z) < c.r + .45)) { p.hits[m.id] = 1; m.stun = 3; m.x += Math.sin(p.dir) * .3; m.z += Math.cos(p.dir) * .3; collide(L, m, .3); p.v *= .4; net.all({ t: 'use', k: 'bonk', i: p.i }); } }
        if (p.v <= .15) { p.v = 0; if (G.host) net.all({ t: 'use', k: 'put', i: p.i, x: +p.x.toFixed(2), z: +p.z.toFixed(2), ry: +p.ry.toFixed(3) }); } }
      if (G.host && p.moved && !p.v && !p.off && !(p.lock > G.t) && !who(p.i, 'sit', 'push', 'carry') && !L.doors.some(d => d.bar === p)) { const m = G.dir.ms.find(m => ['listener', 'orderly', 'crawler'].includes(m.type) && !m.up && circles(p).some(c => Math.hypot(c.x - m.x, c.z - m.z) < c.r + .3)); if (m) { p.lock = G.t + 1.2; net.all({ t: 'use', k: 'shove', i: p.i, x: +p.x.toFixed(2), z: +p.z.toFixed(2), ry: +p.ry.toFixed(3), v: 2.4, d: Math.atan2(p.x - m.x, p.z - m.z) }); } }
      const mv = Math.hypot(p.x - x0, p.z - z0); if (p.moved) { place(p); if (p.type !== 'chair' && mv > 0 && mv < 1 && (p.sd = (p.sd || 0) + mv) > .75) { p.sd = 0; snd('wheel', { x: p.x, y: .2, z: p.z }, clamp(mv / dt / 3.2, .35, 1)); } }
    }
    for (const q of G.players.values()) if (!q.me) { const p = q.a && prop(q.a.i), o = p && (q.a.k === 'rest' ? W2(p, 0, -.72) : q.a.k === 'sit' ? W2(p, 0, p.type === 'gurney' ? -.55 : -.02) : null); q.ox = o ? o.x - q.x : 0; q.oz = o ? o.z - q.z : 0; }
    if (mine('sit')) { const p = prop(me.a.i); me.x = p.x; me.z = p.z; me.yaw += ang(p.ry - (T.lastRy ?? p.ry)); T.lastRy = p.ry; const b = p.ry + Math.PI; me.yaw = b + clamp(ang(me.yaw - b), -2.1, 2.1); if (me.st === 'ok') me.pitch = clamp(me.pitch, -1.1, 1.4); const o = W2(p, 0, p.type === 'gurney' ? -.55 : -.02); me.ox = o.x - p.x; me.oz = o.z - p.z; me.h += ((me.st === 'down' ? EYE[p.type] - .12 : EYE[p.type]) - me.h) * Math.min(1, dt * 7); }
    T.src = T.src.filter(s => { if (s.until < G.t) return false; if ((s.nt -= dt) < 0) { s.nt = .35; if (G.host && s.r) G.dir.noise(s.x, s.z, s.r); } if ((s.st -= dt) < 0) { s.st = s.every; if (D(s, me) < 26) audio.play(s.k, s, 1); } return true; });
    // v chladicím boxu dochází vzduch
    if (me.hid >= 0 && L.lockers[me.hid].k === 'drawers') { T.air = (T.air || 0) + dt; if (T.air > 14 && !T.warn) { T.warn = 1; toast('You’re running out of air'); } if (T.air > 24) { T.unhide(); G.swal = false; me.sta = 0; me.ex = 1; if (G.host) G.dir.noise(me.x, me.z, 9); else net.act({ a: 'noise', x: me.x, z: me.z, r: 9 }); toast('You had to take a breath'); } } else { T.air = 0; T.warn = 0; }
  };
  // poloha a držení těla spoluhráče
  T.pose = (q, m) => { m.sit = 0; const h = q.hid >= 0 ? G.L.lockers[q.hid] : null; if (h?.k === 'tub') { const p = prop(h.pi), o = W2(p, -1.05, 0); m.position.set(o.x, .66, o.z); m.rotation.y = p.ry - Math.PI / 2; m.dn = m.cr = true; return; } const p = q.a && prop(q.a.i); if (!p) return; if (q.a.k === 'rest' || (q.a.k === 'sit' && p.type === 'gurney')) { const o = W2(p, 0, .84); m.position.set(o.x, p.type === 'bed' ? .62 : .8, o.z); m.rotation.y = p.ry; m.dn = true; } else if (q.a.k === 'sit') { const o = W2(p, 0, .1); m.position.set(o.x, -.36, o.z); m.rotation.y = p.ry; m.dn = false; m.sit = 1; m.cr = false; } else if (q.a.k === 'push') m.sit = 2; };
  T.bare = bare; T.who = who; T.prop = prop; return T;
}
