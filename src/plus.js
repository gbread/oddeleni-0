// Strašení mrtvých, vysílačky, mříž, tajná místnost, hnízdo Sběratele, prokletí, úspěchy a příčetnost.
import { los, cellOf, ROOM, CORR } from './level.js'; import { ACH, CURSES } from './extra.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), one = a => a[Math.random() * a.length | 0], clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const SYM = ['circle', 'triangle', 'cross'], GHOST = 12, HOLD = 100, LOOT = { flare: ['flares', 3], bottle: ['bottles', 3], spare: ['batteries', 3], med: ['medkits', 2], radio: ['radio', 1] };
// jsou ti dva na opačných stranách spuštěné mříže?
export const split = (L, p, m) => L.doors.some(d => { if (!d.gr) return false; const ax = d.axis === 0, a = ax ? p.x - d.wx : p.z - d.wz, b = ax ? m.x - d.wx : m.z - d.wz, u = ax ? p.z - d.wz : p.x - d.wx, v = ax ? m.z - d.wz : m.x - d.wx; return a * b < 0 && Math.abs(a) < 2.5 && Math.abs(b) < 2.5 && Math.abs(u) < 1.3 && Math.abs(v) < 1.3; });
// změna příčetnosti za sekundu
export const calm = (mate, lamp, torch, solo) => mate ? 5 : lamp ? solo ? 2 : .8 : torch ? solo ? .3 : -.3 : solo ? -1.6 : -2.2;
export function makePlus({ G, net, msg, audio, voice, SAVE, save, make, item, remove, inLift, litAt, glow, cam, real }) {
  const P = { san: 100, stash: {}, gate: null, cursed: new Map(), next: '', sel: 0 }, ok = () => [...G.players.values()].filter(p => p.st === 'ok'), roomOf = p => { const c = cellOf(G.L, p.x, p.z); return G.L.g[c] === ROOM ? G.L.roomAt[c] : -1; }, send = m => net.all({ t: 'plus', ...m }), n = v => Number.isInteger(v) ? v : -1;
  const thief = () => G.L.spawns.find(s => s.type === 'thief'), total = () => Object.values(P.stash).reduce((a, b) => a + b, 0), list = () => Object.entries(P.stash).filter(a => a[1]).map(([k, c]) => LOOT[k][0] + (c > 1 ? ` ${c}×` : '')).join(', ');
  P.reset = ev => {
    const me = G.me; P.gate = null; P.bars = []; P.stash = {}; P.san = 100; P.lit = 0; P.ran = false; P.sel = 0; P.gw = 0; P.ht = 12; P.gat = ev.floor > 1 && ev.floor < 5 && Math.random() < .6 ? 40 + Math.random() * 80 : Infinity; P.rt = 45 + Math.random() * 40; P.last = new Map(); if (P.fig) P.fig.visible = false; P.figT = 0;
    P.active = ev.reset ? new Map() : P.cursed; P.cursed = new Map(); me.curse = ev.reset ? '' : P.next; P.next = ''; me.radio = false; if (ev.reset) { me.charm = 0; P.hits = 0; P.rev = 0; P.from = ev.floor; } if (me.curse === 'frail') me.hp = Math.max(1, me.hp - 1);
    const t = thief(); if (t) { P.nest = { x: t.x, z: t.z }; const o = item('nest'); o.position.set(t.x, 0, t.z); G.W.group.add(o); } else P.nest = null;
  };
  // ───── úspěchy
  P.ach = k => { const a = ACH.find(a => a.k === k); if (!a || SAVE.ach.includes(k)) return; SAVE.ach = [...SAVE.ach, k]; SAVE.achs = SAVE.ach.length; save(); audio.play('ding'); msg(`Achievement: ${a.n}`, 5); };
  P.floorEnd = last => { const me = G.me; if (me.fell || me.out) return; if (G.floor > 1) { if (P.lit < 12) P.ach('dark'); if (!P.ran) P.ach('walk'); if (G.time < 240) P.ach('fast'); } if (me.curse) P.ach('curse'); if (last) { if (!P.hits && P.from === 1) P.ach('clean'); if (real()) P.ach('real'); } };
  P.judged = (hit, mine) => { SAVE.moleS = hit && mine ? (SAVE.moleS || 0) + 1 : 0; save(); if (SAVE.moleS > 1) P.ach('mole'); };
  P.bonus = () => 150 * [...P.active.keys()].filter(i => { const p = G.players.get(i); return p?.st === 'ok' && inLift(p); }).length;
  P.beast = () => +[...P.cursed.values()].includes('beast');
  P.curses = () => CURSES.filter(c => c.k !== 'frail' || G.me.hp > 1);
  // ───── hostitel
  P.act = (a, id) => {
    const p = G.players.get(id), L = G.L;
    if (a.k === 'ghost') { if (p.st !== 'dead' || (P.last.get(id) ?? -99) + GHOST - .5 > G.t) return; const w = G.players.get(a.w); if (w?.st !== 'ok') return; let e = null;
      if (a.g === 'lamp') { const l = L.lamps.map((l, i) => [D(l, w), i, l]).filter(q => !q[2].elev && q[0] < 11).sort((x, y) => x[0] - y[0])[0]; if (l) e = { i: l[1] }; }
      if (a.g === 'door') { const d = L.doors.filter(d => !d.bar && !d.gr && !d.sec && !(d.lock > G.t) && Math.hypot(d.wx - w.x, d.wz - w.z) < 11 && ok().every(q => Math.hypot(d.wx - q.x, d.wz - q.z) > .9)).sort((x, y) => Math.hypot(x.wx - w.x, x.wz - w.z) - Math.hypot(y.wx - w.x, y.wz - w.z))[0]; if (d) { P.last.set(id, G.t); net.all({ t: 'door', i: d.i, o: d.open ? 0 : 1, bang: true }); G.dir.noise(d.wx, d.wz, 9); return; } }
      if (a.g === 'knock') { const d = L.doors.filter(d => Math.hypot(d.wx - w.x, d.wz - w.z) < 13).sort((x, y) => Math.hypot(x.wx - w.x, x.wz - w.z) - Math.hypot(y.wx - w.x, y.wz - w.z))[0]; if (d) { e = { i: d.i }; G.dir.noise(d.wx, d.wz, 5); } }
      if (e) { P.last.set(id, G.t); net.all({ t: 'spook', k: a.g, ...e }); } return; }
    if (p.st !== 'ok') return;
    if (a.k === 'wall') { const d = L.doors[a.d]; if (d?.sec && !d.open && Math.hypot(d.wx - p.x, d.wz - p.z) < 3) { send({ k: 'wall', d: a.d, by: id }); G.dir.noise(d.wx, d.wz, 17); } }
    if (a.k === 'stash' && LOOT[a.it] && P.nest) send({ k: 'stash', it: a.it, n: clamp(a.n | 0, 1, 2) });
    if (a.k === 'loot' && total() && P.nest && D(p, P.nest) < 3.5) { send({ k: 'loot', by: id }); G.dir.raid(); }
    if (a.k === 'set' && P.gate) { const g = P.gate, s = roomOf(p) === g.r ? 0 : 1; if (g.ok[s]) return; if (a.v === g.sym[s]) { send({ k: 'gok', s }); if (g.ok[0] && g.ok[1]) send({ k: 'gopen' }); } else { const d = L.doors[g.m]; G.dir.noise(d.wx, d.wz, 14); const x = [Math.random() * 3 | 0, Math.random() * 3 | 0]; send({ k: 'gbad', x }); } }
  };
  // mříž spadne na všechny dveře místnosti, ve které je jen část hráčů
  P.trap = () => { const L = G.L, A = ok(); if (A.length < 2) return false; const c = [...new Set(A.map(roomOf))].filter(r => r > 0 && A.some(p => roomOf(p) !== r) && A.every(p => roomOf(p) !== r || !p.ko)); for (const r of c) { const ds = L.doors.filter(d => !d.sec && L.rooms[r].doors.some(q => q.i === d.i)); if (!ds.length || ds.length > 4 || ds.some(d => d.bar || d.lk) || A.some(p => ds.some(d => Math.hypot(d.wx - p.x, d.wz - p.z) < 1.2)) || G.mon.some(m => !['corpse', 'mirror', 'guest'].includes(m.type) && roomOf(m) === r)) continue; const out = A.filter(p => roomOf(p) !== r), m = ds.sort((a, b) => Math.min(...out.map(p => Math.hypot(a.wx - p.x, a.wz - p.z))) - Math.min(...out.map(p => Math.hypot(b.wx - p.x, b.wz - p.z))))[0]; send({ k: 'gate', r, d: ds.map(d => d.i), m: m.i, x: [Math.random() * 3 | 0, Math.random() * 3 | 0], tm: HOLD }); return true; } return false; };
  P.host = dt => {
    const A = ok(), g = P.gate; if (g) { if (G.alarm || G.t > g.until || !A.some(p => roomOf(p) === g.r) || !A.some(p => roomOf(p) !== g.r)) send({ k: 'gopen' }); } else if (!G.solo && G.time > P.gat && !G.alarm) { P.gat = P.trap() ? Infinity : G.time + 2; }
    // z vysílačky se občas ozve někdo, kdo ji vůbec nemá
    if (!G.solo && (P.rt -= dt) < 0) { P.rt = 45 + Math.random() * 55; const h = A.filter(p => p.radio), to = h.length && one(h), w = to && [...G.players.values()].filter(p => p !== to && !p.radio); if (w?.length) send({ k: 'rad', to: to.id, who: one(w).id }); }
  };
  P.steal = (p, m) => send({ k: 'steal', id: p.id, i: m.id });
  // ───── všichni
  const bars = g => { for (const i of g.d) { const d = G.L.doors[i]; if (!d) continue; d.open = true; d.gr = true; d.lk = false; d.lock = 0; const o = item('grate'); o.position.set(d.wx, 0, d.wz); o.rotation.y = d.axis === 0 ? Math.PI / 2 : 0; G.W.group.add(o); P.bars.push(o); audio.play('slam', { x: d.wx, y: 1.5, z: d.wz }, 1.1); } };
  P.apply = e => {
    const L = G.L, me = G.me; if (!L) return;
    if (e.k === 'wall') { const d = L.doors[n(e.d)]; if (!d?.sec) return; d.open = true; audio.play('crash', { x: d.wx, y: 1, z: d.wz }, 1.6); audio.play('stone', { x: d.wx, y: .4, z: d.wz }, 1.2); if (me.st === 'ok' && Math.hypot(d.wx - me.x, d.wz - me.z) < 9) { P.ach('secret'); } }
    if (e.k === 'steal') { const m = G.mon[n(e.i)], p = G.players.get(e.id); if (!p) return; audio.play('rummage', p.me ? null : p, 1.6); if (m) audio.play('thief', m, 1, 2); if (p.me) { const c = Object.keys(LOOT).filter(k => +me[k] > 0); if (!c.length) return; const it = one(c), k = it === 'radio' ? 1 : Math.min(2, me[it]); it === 'radio' ? me.radio = false : me[it] -= k; msg(`The Collector took: ${LOOT[it][0]}${k > 1 ? ' 2×' : ''}. It’s in the nest now.`, 5); G.fear = Math.max(G.fear, .7); net.act({ a: 'plus', k: 'stash', it, n: k }); } }
    if (e.k === 'stash' && LOOT[e.it]) P.stash[e.it] = (P.stash[e.it] || 0) + (e.n | 0);
    if (e.k === 'loot') { if (e.by === net.id) { const s = list(); for (const k in P.stash) if (k === 'radio') { if (P.stash[k]) me.radio = true; } else me[k] += P.stash[k]; msg('You got back: ' + s + '.', 4); audio.play('pick'); P.ach('loot'); } P.stash = {}; }
    if (e.k === 'gate') { const g = P.gate = { r: n(e.r), d: (e.d || []).filter(i => L.doors[i]), m: n(e.m), sym: [e.x[0] | 0, e.x[1] | 0], ok: [...(e.ok || [0, 0])], until: G.t + (+e.tm || HOLD) }; if (!L.doors[g.m]) { P.gate = null; return; } bars(g); G.fear = Math.max(G.fear, .7); msg(roomOf(me) === g.r ? 'A grate fell and locked you in. Work it out through the bars with someone outside.' : 'A grate fell and trapped someone. Find them and work it out through the bars.', 6); }
    const g = P.gate; if (!g) return;
    if (e.k === 'gok') { g.ok[e.s ? 1 : 0] = 1; audio.play('lever', { x: L.doors[g.m].wx, y: 1.2, z: L.doors[g.m].wz }, 1); }
    if (e.k === 'gbad') { g.sym = [e.x[0] | 0, e.x[1] | 0]; g.ok = [0, 0]; audio.play('buzz', { x: L.doors[g.m].wx, y: 1.2, z: L.doors[g.m].wz }, 1.8); if (Math.hypot(L.doors[g.m].wx - me.x, L.doors[g.m].wz - me.z) < 5) msg('Wrong symbol. Both have changed.', 3); }
    if (e.k === 'gopen') { for (const i of g.d) { L.doors[i].gr = false; audio.play('rattle', { x: L.doors[i].wx, y: 1.5, z: L.doors[i].wz }, 1.3); } P.bars.forEach(o => o.removeFromParent()); P.bars = []; P.gate = null; msg('The grate is up.', 3); }
  };
  P.apply2 = e => { if (e.k === 'rad' && e.to === net.id && G.me.radio) { audio.play('static', null, 1.4); setTimeout(() => { if (G.mode === 'play' && !voice.mimic(e.who, null, true)) audio.play('mimclick', null, .7); }, 350); setTimeout(() => audio.play('static', null, 1), 1500); } };
  P.snap = () => ({ s: P.stash, g: P.gate && { k: 'gate', r: P.gate.r, d: P.gate.d, m: P.gate.m, x: P.gate.sym, ok: P.gate.ok, tm: P.gate.until - G.t } }); P.load = s => { for (const k in s?.s || {}) if (LOOT[k]) P.stash[k] = s.s[k] | 0; if (s?.g) P.apply(s.g); };
  P.ghost = k => { const w = G.players.get(P.watch?.()?.id); if (!w || w.me) return; if (P.gw > G.t) { msg(`Next sign in ${Math.ceil(P.gw - G.t)} s.`, 1.5); return; } P.gw = G.t + GHOST; net.act({ a: 'plus', k: 'ghost', g: ['lamp', 'door', 'knock'][k], w: w.id }); };
  P.options = c => {
    const L = G.L, me = G.me; if (P.nest && total()) c(P.nest.x, .25, P.nest.z, 2.3, `Take from the nest: ${list()}`, .9, () => net.act({ a: 'plus', k: 'loot' }), 'loot', null, 'rummage');
    const g = P.gate; if (g) { const d = L.doors[g.m], s = roomOf(me) === g.r ? 0 : 1; c(d.wx, 1.2, d.wz, 2.5, g.ok[s] ? `Done. The other side has to set: ${SYM[g.sym[1 - s]]}` : `Tell the other side: ${SYM[g.sym[1 - s]]}. Your lever: ${SYM[P.sel]} (switch)`, g.ok[s] ? -1 : 0, () => { P.sel = (P.sel + 1) % 3; audio.play('click', null, 1.5); }, 'gate', g.ok[s] ? null : { txt: `Confirm ${SYM[P.sel]}`, hold: .7, fn: () => net.act({ a: 'plus', k: 'set', v: P.sel }) }); }
  };
  P.loot = m => ['flare', 'bottle', 'spare', 'med'].some(k => m[k] > 0) || !!m.radio;
  // ───── příčetnost: všechno jen u tebe
  const HEARD = [(q) => audio.play('mimstep', q, .8), q => audio.play('whisper', { ...q, y: 1.6 }, 2.2), q => audio.play('rap', q, .9), q => audio.play('door', q, .9, 1), q => audio.play('lisClick', q, .9), q => audio.play('baby', q, .5)];
  const behind = r => { const m = G.me, a = m.yaw + (Math.random() - .5) * 1.8; return { x: m.x + Math.sin(a) * r, y: .3, z: m.z + Math.cos(a) * r }; };
  P.hear = () => { const q = behind(2.5 + Math.random() * 4), o = [...G.players.values()].filter(p => !p.me); if (o.length && Math.random() < .4 && voice.mimic(one(o).id, { ...q, y: 1.5 })) return; one(HEARD)(q); };
  P.see = () => { const L = G.L, m = G.me, c = []; for (let k = 0; k < 60; k++) { const a = m.yaw + (Math.random() - .5) * 2.2, r = 5 + Math.random() * 7, x = m.x - Math.sin(a) * r, z = m.z - Math.cos(a) * r, i = cellOf(L, x, z); if ([ROOM, CORR].includes(L.g[i]) && !L.blocked[i] && los(L, m.x, m.z, x, z)) c.push([Math.abs(a - m.yaw), x, z]); } if (!c.length) return false; const q = c.sort((a, b) => b[0] - a[0])[0]; P.fig ||= make(); P.fig.position.set(q[1], 0, q[2]); P.fig.rotation.set(0, Math.atan2(m.x - q[1], m.z - q[2]), 0); P.fig.visible = true; P.figT = 6; P.figL = 0; return true; };
  P.step = dt => {
    const L = G.L, me = G.me; for (const v of G.W.doors) if (v.rub) { v.piv.visible = !v.D.open; v.rub.visible = v.D.open; } if (P.figT > 0) { const f = P.fig.position, d = D(f, me), c = ((f.x - me.x) * -Math.sin(me.yaw) + (f.z - me.z) * -Math.cos(me.yaw)) / (d || 1); if (c > .95) P.figL += dt; if ((P.figT -= dt) <= 0 || P.figL > .55 || d < 3.2 || me.st !== 'ok') { P.fig.visible = false; P.figT = 0; if (P.figL > .3) audio.play('whisper', { x: f.x, y: 1.6, z: f.z }, 1.6); } }
    if (me.st !== 'ok' || G.intro > 0 || G.calm > 0) return; if (me.fl) P.lit += dt; if (me.mv === 2) P.ran = true;
    const mate = ok().some(p => p !== me && D(p, me) < 9), lamp = inLift(me) || litAt(me.x, me.z); P.san = clamp(P.san + calm(mate, lamp, me.fl, G.solo) * dt, 0, 100); if (P.san < 45) { G.fear = Math.max(G.fear, (45 - P.san) / 110); if ((P.ht -= dt) < 0) { P.ht = 6 + P.san * .25 + Math.random() * 9; if (P.san < 25 && !P.figT && Math.random() < .4 && P.see()) return; P.hear(); } }
  };
  return P;
}
