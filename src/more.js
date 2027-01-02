// Dítě u telefonu, Parazit na zádech, velké náhody (voda, oheň, měnící se chodby), příběh pacienta, trezor, momenty a zkušební patro.
import * as THREE from 'three'; import { C, H, ROOM, CORR, DOOR, ELEV, SOLID, cellOf, glimpse, route } from './level.js'; import { FATES, caseOf, left } from './story.js'; import { INFO } from './monsters.js';
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), one = a => a[Math.random() * a.length | 0], clamp = (x, a, b) => Math.max(a, Math.min(b, x)), angd = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const WATER = { up: 25, hold: 35, down: 15, top: .95 }, FIRE = { gap: 2.2, burn: 22, n: 16 }, SHIFT = 45, PREP = 3;
export const depth = t => t < 0 ? 0 : t < WATER.up ? t / WATER.up : t < WATER.up + WATER.hold ? 1 : Math.max(0, 1 - (t - WATER.up - WATER.hold) / WATER.down);
// úkoly od dítěte: text, délka a co se smí
export const PLAY = [
  { s: 'Let’s play statues. Don’t move at all.', n: 10, ok: (m, q) => Math.hypot(m.x - q.x, m.z - q.z) < .15 },
  { s: 'Turn off the light, please. I like it better in the dark.', n: 12, ok: m => !m.fl },
  { s: 'Don’t turn around. I’m standing behind you.', n: 10, ok: (m, q) => Math.abs(angd(q.yaw, m.yaw)) < 1.1 },
  { s: 'Look at the floor until I say so.', n: 8, ok: m => m.pitch < -.7 },
  { s: 'Shh. Mommy is asleep. Not a sound, not a step.', n: 12, ok: m => m.n < 1.5 }];
const cellXZ = (L, c) => ({ x: (c % L.N + .5) * C, z: ((c / L.N | 0) + .5) * C }), near4 = (L, c) => [c + 1, c - 1, c + L.N, c - L.N];
// kam se od výtahu dá dojít (zavřené dveře nevadí)
export const reach = L => { const s = new Set([cellOf(L, L.elev.x, L.elev.z)]), q = [...s]; while (q.length) for (const c of near4(L, q.pop())) if (L.g[c] !== SOLID && !s.has(c) && !(L.doors[L.doorAt[c]]?.sec && !L.doors[L.doorAt[c]].open)) { s.add(c); q.push(c); } return s; };
// buňky chodby, které jdou zazdít, aniž by se cokoli odřízlo
export function shiftPlan(L, free, want = 4) { const o = []; for (let i = 0; i < L.g.length; i++) if (L.g[i] === CORR && !L.blocked[i] && free(cellXZ(L, i), i) && near4(L, i).every(c => L.g[c] !== DOOR && L.g[c] !== ELEV) && near4(L, i).filter(c => L.g[c] !== SOLID).length > 1) o.push(i); o.sort(() => Math.random() - .5); const r = [], was = reach(L).size; for (const c of o) { if (r.length >= want) break; if (r.some(k => near4(L, k).includes(c))) continue; L.g[c] = SOLID; if (reach(L).size === was - r.length - 1) r.push(c); else L.g[c] = CORR; } for (const c of r) L.g[c] = CORR; return r; }
// kudy se oheň rozšíří: od místa nejdál po sousedech směrem k hráčům
export function firePlan(L, ps) { const ok = c => [ROOM, CORR].includes(L.g[c]) && !L.sec?.cells.includes(c) && (q => D(q, L.elev) > 7 && L.nodes.every(n => n.done || D(n, q) > 2.4) && (L.papers || []).every(n => D(n, q) > 2.4) && (L.heavy || []).every(h => h.done || D(h, q) > 2))(cellXZ(L, c)), d = c => Math.min(...ps.map(p => D(p, cellXZ(L, c)))), s = []; for (let c = 0; c < L.g.length; c++) if (ok(c) && !L.blocked[c]) { const e = d(c); if (e > 8 && e < 19) s.push(c); } if (!s.length) return null; const r = [one(s)], edge = new Set(near4(L, r[0])); while (r.length < FIRE.n) { const c = [...edge].filter(c => !r.includes(c) && ok(c)).sort((a, b) => d(a) + Math.random() * 3 - d(b) - Math.random() * 3)[0]; if (c === undefined) break; r.push(c); near4(L, c).forEach(x => edge.add(x)); } return r.length > 4 ? r : null; }

export function makeMore({ G, net, msg, audio, SAVE, save, item, inLift, events, things, plus, stats, take, look, esc, rerender, leave }) {
  const M = { got: [], run: null, guess: -1, mom: new Map(), play: null, tut: null }, ok = () => [...G.players.values()].filter(p => p.st === 'ok'), send = m => net.all({ t: 'more', ...m }), n = v => Number.isInteger(v) ? v : -1;
  const fresh = () => ({ c: { loud: 0, sc: 0, hit: 0, rev: 0, dist: 0, dark: 0 }, m: [] }); M.my = fresh(); M.mem = { hide: 0, glass: 0 };
  M.case = () => caseOf(G.startEv.run);
  M.reset = ev => {
    M.play = null; M.water = null; M.fire = null; M.walls = []; M.wm = new Map(); M.scr = 0; M.lc = 0; M.warned = 0; G.blk = 0; G.L.fire = new Map(); M.ca = G.L.spawns.some(s => s.type === 'child') ? 35 + Math.random() * 45 : Infinity; M.big = ev.floor > 1 && !ev.tut && Math.random() < .55 ? 60 + Math.random() * 100 : Infinity; M.sh = null;
    if (ev.reset) { M.got = []; M.guess = -1; M.mom = new Map(); M.my = fresh(); M.sd = 0; M.mem = { hide: 0, glass: 0 }; M.shared = false; }
    const g = G.W.group, L = G.L, w = M.wmesh = G.W.pool(0x262b22, .93, .14); w.position.y = -.1; w.visible = false;
    const f = M.flames = new THREE.InstancedMesh(new THREE.ConeGeometry(.24, 1, 7, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.5, .25), transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending, side: 2 }), FIRE.n * 7); f.frustumCulled = false; f.visible = false; g.add(f); M.tut = ev.tut ? tutor() : null;
  };
  // ───── momenty
  M.note = (w, x) => { const l = M.my.m; if (l.some(e => e.x === x && e.f === G.floor)) return; l.push({ f: G.floor, t: Math.floor(G.time), w, x }); l.sort((a, b) => b.w - a.w); l.length = Math.min(l.length, 6); };
  M.scared = k => { M.my.c.sc++; if (INFO[k]) M.note(3 + Math.random(), `jump scare: ${INFO[k].n}`); };
  M.caught = (k, dead) => { M.my.c.hit++; stats.add('caught'); stats.add('c_' + k); M.note(dead ? 8 : 5, (dead ? 'the end: ' : 'caught: ') + (INFO[k]?.n || '?')); };
  M.rescued = name => { M.my.c.rev++; stats.add('rescued'); M.note(6, 'rescue: ' + name); };
  M.gone = by => { const b = G.players.get(by), o = [...G.players.values()].filter(p => p.st !== 'dead' && !inLift(p)); if (b && o.length && b.me) M.note(7, 'departure, left behind: ' + o.map(p => p.name).join(', ')); };
  M.tally = () => { if (G.startEv?.tut) return; const d = M.my.c.dist, t = G.time / 60; stats.add('metres', d - (M.sd || 0)); stats.add('minutes', t); M.sd = d; };
  M.share = () => { if (M.shared) return; M.shared = true; const c = { ...M.my.c }; for (const k in c) c[k] = Math.round(c[k]); if (G.solo) M.mom.set(net.id, { c, m: M.my.m }); else net.act({ a: 'more', k: 'mom', c, m: M.my.m }); };
  // ───── hostitel
  const clear = (o, r) => [...G.players.values(), ...G.mon].every(p => D(p, o) > r) && [...G.players.values()].every(q => q.st === 'dead' || !glimpse(G.L, { x: q.x, z: q.z, yaw: q.yaw, va: (q.va || 1.1) + .3 }, o.x, o.z, 1.2));
  const free = (o, c) => clear(o, 3.6) && G.L.lamps.every(l => cellOf(G.L, l.x, l.z) !== c) && [...G.L.items.filter(i => !i.taken), ...G.L.nodes, ...(G.L.papers || []), ...(G.L.heavy || []), ...G.L.mov, ...G.L.spawns].every(q => D(q, o) > 1.7);
  const BIG = { water: () => G.L.mod === 'flood' ? null : {}, fire: () => { const c = firePlan(G.L, ok()); return c && { c }; }, shift: () => { if (G.L.theme !== 'krypta') return null; const c = shiftPlan(G.L, free); return c.length > 1 ? { c, on: 1 } : null; } };
  M.fireBig = k => { const e = BIG[k]?.(); if (!e) return false; send({ k, ...e }); if (k === 'shift') M.sh = { at: G.t + SHIFT, n: 2 }; return true; };
  M.host = dt => {
    if (!G.alarm && G.time > M.big && ok().length) { M.big = Infinity; if (!['water', 'fire', 'shift'].sort(() => Math.random() - .5).some(M.fireBig)) M.big = G.time + 15; }
    if (!G.alarm && G.time > M.ca && !(events.ph && !events.ph.off)) M.ca = events.fire('phone', { c: 1 }) ? G.time + 110 + Math.random() * 60 : G.time + 8;
    // zdi se vrátí, až se nikdo nedívá, a jednou dvakrát se přestaví jinam
    if (M.sh && (G.t > M.sh.at || G.alarm) && (M.sp = (M.sp || 0) - dt) < 0) { M.sp = 1; const c = M.walls.filter(c => clear(cellXZ(G.L, c), 3.4)); if (c.length) send({ k: 'shift', c, on: 0 }); if (!M.walls.length) { if (M.sh.n-- > 0 && !G.alarm) { const e = BIG.shift(); if (e) send({ k: 'shift', ...e }); M.sh.at = G.t + SHIFT; } else M.sh = null; } }
    for (const h of G.L.heavy || []) if (h.bonus && !h.done && inLift(h)) send({ k: 'safe', i: h.i });
  };
  M.act = (a, id) => {
    const p = G.players.get(id); if (!p) return; if (a.k === 'mom') { send({ k: 'mom', id, c: a.c, m: a.m }); return; } if (G.mode !== 'play' || !G.dir) return;
    if (a.k === 'fail') G.dir.summon(id); if (a.k === 'good' && p.st === 'ok') send({ k: 'gift', id, v: Math.random() < .35 ? 'medkit' : 'battery' });
    if (a.k === 'peel') { const m = G.dir.ms[n(a.i)], q = m && [...G.players.values()].find(q => q.id === m.tg); if (m?.type === 'leech' && m.st === 6 && q && q !== p && D(p, q) < 3.5) { send({ k: 'peel', by: id, who: q.id }); G.dir.hide(m, 80 + Math.random() * 40); } }
  };
  M.learn = k => send({ k: 'learn', w: k });
  // ───── všichni
  M.apply = e => {
    const L = G.L, me = G.me;
    if (e.k === 'mom') { const c = {}; for (const k in fresh().c) c[k] = clamp(+e.c?.[k] || 0, 0, 1e6); M.mom.set(e.id, { c, m: (Array.isArray(e.m) ? e.m : []).slice(0, 6).map(q => ({ f: clamp(q.f | 0, 1, 5), t: clamp(q.t | 0, 0, 36000), w: +q.w || 0, x: String(q.x).slice(0, 90) })) }); if (G.mode === 'over') rerender(); return; }
    if (!L || !me) return;
    if (e.k === 'learn') msg(e.w === 'hide' ? 'You hide a lot. The Orderly has started searching the hiding places.' : 'They know the sound of breaking glass by now. Bottles work less and less.', 5);
    if (e.k === 'gift' && e.id === net.id) { take(e.v); audio.play('pick'); msg('“Good.” In your pocket you find ' + (e.v === 'medkit' ? 'a medkit.' : 'a battery.'), 4); }
    if (e.k === 'peel') { const q = G.players.get(e.who); audio.play('leech', q?.me ? null : q, 1.6, 2); if (e.who === net.id) msg('Someone pulled the Parasite off your back.', 4); else if (e.by === net.id) { msg('The Parasite is off. It will be back.', 3); M.rescued(q?.name || '?'); } }
    if (e.k === 'safe') { const h = L.heavy?.[n(e.i)]; if (!h || h.done) return; h.done = true; if (me.hv === h.i) me.hv = -1; audio.play('stone', h, 1.2); G.score += 150; if (me.st === 'ok') { take('battery'); take('medkit'); } msg('The safe is in the elevator: 150 points, and a battery and a medkit for everyone.', 5); }
    if (e.k === 'water') { M.water = { t: +e.tm || 0 }; audio.play('groan', null, .8); msg('The dam above the sewer has burst. The water is rising, you can’t hide under beds or tables.', 5.5); G.fear = Math.max(G.fear, .6); }
    if (e.k === 'fire') { M.fire = { t: +e.tm || 0, c: (e.c || []).filter(c => L.g[c]).slice(0, FIRE.n) }; const q = cellXZ(L, M.fire.c[0] ?? 0); audio.play('flare', { ...q, y: 1 }, 1.6); msg('Fire! It’s spreading through the corridors. Monsters can’t pass through it, and it will burn you.', 5.5); G.fear = Math.max(G.fear, .6); }
    if (e.k === 'shift') { for (const c of e.c || []) { if (e.on ? L.g[c] !== CORR : !M.walls.includes(c)) continue; if (e.on) { L.g[c] = SOLID; M.walls.push(c); M.wm.set(c, G.W.block(c)); } else { L.g[c] = CORR; M.walls = M.walls.filter(x => x !== c); M.wm.get(c)?.removeFromParent(); M.wm.delete(c); } } const q = e.c?.length && cellXZ(L, e.c[0]); if (q) audio.play('stone', { ...q, y: 1 }, 1.8); if (e.on && !e.q) { audio.play('groan', null, .6); msg('The walls have shifted. The corridors no longer lead where they used to.', 4.5); } }
  };
  M.clue = () => { if (!M.got.includes(G.floor)) M.got.push(G.floor); const c = M.case(); msg(`Case ${c.no}, ${c.name}. ${c.clue(G.floor)}`, 9); };
  // zpráva o příšeře, kterou má na starosti tenhle modul (true = hotovo)
  M.mev = (k, m) => {
    const v = look(), d = D(m, v); if (k === 'search') { audio.play('locker', { x: m.x, y: 1, z: m.z }, 1); audio.play('rummage', m, 1.3); return true; }
    if (m.type === 'tall' && k === 'blink') { if (d < 24) { G.blk = G.t + .32; audio.play('zap', null, .45); setTimeout(() => G.mode === 'play' && audio.play('tall', m, 1, 1), 160); if (d < 7) G.fear = Math.max(G.fear, .8); } return true; }
    if (m.type === 'leech') { if (k === 'latch') { audio.play('leech', m, .5); M.lc = 0; } else if (k === 'flee') audio.play('leech', m, 1.2, 2); else if (k === 'peel') { audio.play('leech', m, 1.4, 2); if (m.vi === G.me.idx) msg('The water washed the Parasite off your back. You didn’t even know it was there.', 5); } return true; }
    if (m.type === 'child') { audio.play('child', d < 20 ? m : null, 1.6, 2); msg('“That wasn’t nice.”', 3); G.fear = 1; return true; } return false;
  };
  const host = q => [...G.players.values()].find(p => p.idx === q.vi && p.st !== 'dead');
  // kreslení: true = o tuhle příšeru už se dál nestarej
  M.draw = q => {
    const m = q.m; if (q.type === 'tall') { if (D(q, { x: q.tx, z: q.tz }) > .3) { q.x = q.tx; q.z = q.tz; q.yaw = q.ty; } return false; }
    if (q.type !== 'child' && q.type !== 'leech') return false; if (q.st === 5) { m.visible = false; q.x = q.tx; q.z = q.tz; return true; } if (q.type === 'child' || q.st !== 6) return false;
    const p = host(q); q.x = q.tx; q.z = q.tz; if (!p || p === look() || p.hid >= 0) { m.visible = false; return true; } const s = Math.sin(p.yaw), c = Math.cos(p.yaw); m.visible = true; m.position.set(p.x + (p.ox || 0) + s * .2, p.st === 'down' ? .4 : p.cr ? .95 : 1.42, p.z + (p.oz || 0) + c * .2); m.rotation.set(-Math.PI / 2, p.yaw + Math.PI, Math.sin(G.t * 2.1) * .12); return 'leech'; };
  M.leechOn = id => { const p = G.players.get(id); return G.mon.find(q => q.type === 'leech' && q.st === 6 && q.vi === p?.idx); };
  M.options = c => { for (const p of G.players.values()) { if (p.me || p.st !== 'ok') continue; const q = M.leechOn(p.id); if (q) c(p.x + Math.sin(p.yaw) * .2, 1.25, p.z + Math.cos(p.yaw) * .2, 2.3, `Pull off the Parasite: ${p.name}`, 1.3, () => net.act({ a: 'more', k: 'peel', i: q.id }), 'leech' + p.id, null, 'cloth'); } };
  M.call = i => { const q = PLAY[i % PLAY.length]; M.play = { q, t: -PREP }; audio.play('child', null, 1.3); G.fear = Math.max(G.fear, .6); };
  M.speed = () => M.water ? 1 - .4 * depth(M.water.t) : 1;
  M.lights = () => M.fire ? M.fire.c.filter((c, i) => i % 2 === 0 && burning(i)).map(c => ({ ...cellXZ(G.L, c), y: .55 })) : [];
  const burning = i => { const t = M.fire.t - i * FIRE.gap; return t > 0 && t < FIRE.burn; }, T0 = new THREE.Object3D();
  M.step = dt => {
    const L = G.L, me = G.me, live = me.st === 'ok' && !(G.intro > 0) && !(G.calm > 0);
    if (live) { M.my.c.dist += (me.spd || 0) * dt; if (!me.fl) M.my.c.dark += dt; }
    { const b = me.hv >= 0 && L.heavy?.[me.hv]?.bonus; if (b && me.fl) { me.fl = false; M.hf = true; } else if (!b && M.hf) { M.hf = false; if (me.bat > 0 && me.st === 'ok') me.fl = true; } }
    if (M.water) { const w = M.water, k = depth(w.t += dt), m = M.wmesh; m.visible = k > 0; m.position.y = Math.max(-.05, k * WATER.top) + Math.sin(G.t * .9) * .012; audio.wet = k > .05 || L.mod === 'flood'; if (w.t > 75) M.water = null; if (k > .15 && me.mv) me.n = Math.max(me.n, 4.4 * (1 + k * .5)); if (k > .45) { me.ct = false; if (me.hid >= 0 && ['bed', 'desk', 'optable', 'workbench'].includes(L.lockers[me.hid].k)) { things.unhide(); msg('The water forced you out.', 2.5); } } }
    if (M.fire) { const f = M.fire; f.t += dt; L.fire.clear(); let i = 0, nr = null, nd = 99; f.c.forEach((c, k) => { if (!burning(k)) return; L.fire.set(c, 1); const q = cellXZ(L, c), t = f.t - k * FIRE.gap, a = Math.min(1, t / 1.5, (FIRE.burn - t) / 3), d = D(q, me); if (d < nd) { nd = d; nr = q; } for (let j = 0; j < 7; j++) { const u = j * 2.4 + c, r = j ? .3 + (j % 3) * .26 : 0, h = a * (1.1 + .5 * Math.sin(G.t * (7 + j) + u) + (j ? 0 : .6)); T0.position.set(q.x + Math.cos(u) * r, h / 2, q.z + Math.sin(u) * r); T0.scale.set(1 + .3 * Math.sin(G.t * 5 + u), h, 1); T0.rotation.set(.12 * Math.sin(G.t * 6 + u), u, .12 * Math.cos(G.t * 5 + u)); T0.updateMatrix(); M.flames.setMatrixAt(i++, T0.matrix); } }); M.flames.count = i; M.flames.visible = i > 0; M.flames.instanceMatrix.needsUpdate = true;
      if (nr && (M.fs = (M.fs || 0) - dt) < 0) { M.fs = .5; if (nd < 16) audio.play('burn', { ...nr, y: .6 }, 1.1); } if (live && L.fire.has(cellOf(L, me.x, me.z)) && !me.ko) { if ((M.bt = (M.bt || 0) + dt) > .7) { M.bt = -2; G.hurt = 1; me.sta = 0; if (me.hp > 1) { me.hp--; msg('You got burned and lost a life.', 3); } else msg('You’re on fire! Get out of here!', 2.5); audio.play('burn', null, 1.6); } } else M.bt = Math.min(0, (M.bt || 0) + dt); if (f.t > f.c.length * FIRE.gap + FIRE.burn) { M.fire = null; M.flames.visible = false; } }
    // dítě: nejdřív chvilka na přípravu, pak se hlídá, jestli úkol plníš
    if (M.play) { const p = M.play, was = p.t; p.t += dt; if (me.st !== 'ok' || me.ko) M.play = null; else { if (was < 0 && p.t >= 0) { p.at = { x: me.x, z: me.z, yaw: me.yaw }; audio.play('ding', null, .5); } if (p.t >= 0) { if (!p.q.ok(me, p.at)) { M.play = null; net.act({ a: 'more', k: 'fail' }); } else if (p.t > p.q.n) { M.play = null; net.act({ a: 'more', k: 'good' }); } } } }
    const l = M.leechOn(net.id); if (l && live) { M.lc += dt; me.sta = Math.max(0, me.sta - dt * 6); plus.san = Math.max(0, plus.san - dt * .8); if ((M.ls = (M.ls ?? 9) - dt) < 0) { M.ls = 9 + Math.random() * 9; audio.play('leech', null, .35); } }
    // ostatní ho na něčích zádech uvidí
    for (const p of G.players.values()) if (!p.me && p.st === 'ok' && live && !l && M.leechOn(p.id) && D(p, me) < 7 && M.warned < G.t && glimpse(L, { x: me.x, z: me.z, yaw: me.yaw, va: .7 }, p.x, p.z, .3) && ((me.x - p.x) * Math.sin(p.yaw) + (me.z - p.z) * Math.cos(p.yaw)) > 0) { M.warned = G.t + 25; msg(`${p.name} has something on their back! Get closer and pull it off.`, 4); }
    if (M.tut) M.tut.step(dt);
  };
  // křik: hlasitý mikrofon ve chvíli, kdy se něco děje
  M.voice = lv => { const dt = Math.min(.2, Math.max(0, G.t - (M.vt ?? G.t))); M.vt = G.t; if (lv > .1) { M.my.c.loud += dt; if (lv > .16 && (M.scr += dt) > .25) { M.scr = -20; const q = G.mon.filter(m => m.m.visible).sort((a, b) => D(a, G.me) - D(b, G.me))[0]; if (q && D(q, G.me) < 12 && G.fear > .3) M.note(7.5, `scream, ${INFO[q.type].n} ${Math.max(1, Math.round(D(q, G.me)))} m away`); } } else if (M.scr > 0) M.scr = 0; else M.scr = Math.min(0, M.scr + dt); };
  M.snap = () => ({ g: M.got, w: M.water?.t, f: M.fire && { c: M.fire.c, tm: M.fire.t }, s: M.walls, h: (G.L.heavy || []).filter(h => h.bonus && h.done).length });
  M.load = s => { if (!s) return; M.got = (s.g || []).filter(f => f > 0 && f < 6); if (s.w !== undefined) M.apply({ k: 'water', tm: s.w }); if (s.f) M.apply({ k: 'fire', ...s.f }); if (s.s?.length) M.apply({ k: 'shift', c: s.s, on: 1, q: 1 }); };
  M.quest = () => M.tut ? M.tut.html() : M.play ? `<b>${M.play.q.s}</b><div class="small">${M.play.t < 0 ? 'Get ready…' : `${Math.ceil(M.play.q.n - M.play.t)} s left`}</div>` : '';
  // ───── závěrečná obrazovka
  M.file = () => { const c = M.case(); return M.got.length ? `<div class="case"><b>Case ${c.no}: ${c.name}</b>${M.got.slice().sort().map(f => `<p class="small">Floor −${f}. ${c.clue(f)}</p>`).join('')}</div>` : ''; };
  const AW = [['sc', 'Most jump scares', v => v + '×', 1], ['loud', 'Loudest', v => v + ' s of screaming', 2], ['hit', 'Monster magnet', v => 'caught ' + v + '×', 1], ['rev', 'Rescuer', v => 'helped ' + v + '×', 1], ['dist', 'Walked the farthest', v => v + ' m', 50], ['dark', 'Longest in the dark', v => v + ' s', 30]];
  const nameOf = id => G.players.get(id)?.name || 'Player';
  M.over = won => {
    const c = M.case(), g = M.guess, A = [...M.mom]; let h = '';
    if (M.got.length) h += `<h2 class="sub">What happened to the patient?</h2>${M.file()}${g < 0 ? `<div class="grid cs">${FATES.map((t, i) => `<button class="card" id="ca${i}">${t}</button>`).join('')}</div><p class="small">You only get one try. The right answer is worth 300 points.</p>` : `<p>${g === c.fate ? 'Correct. The case is closed: 300 points.' : `No. Your guess: ${FATES[g]}.`}</p>${g === c.fate ? '' : `<p>The truth: ${FATES[c.fate]}.</p>`}`}`;
    if (A.length) { const aw = AW.map(([k, n, f, min]) => { const b = A.map(([id, d]) => [d.c[k], id]).sort((x, y) => y[0] - x[0])[0]; return b[0] >= min ? `<tr><td>${n}</td><td>${A.length > 1 ? esc(nameOf(b[1])) + ', ' : ''}${f(b[0])}</td></tr>` : ''; }).join(''), ms = A.flatMap(([id, d]) => d.m.map(e => [e, id])).sort((a, b) => b[0].w - a[0].w).slice(0, 6).sort((a, b) => a[0].f - b[0].f || a[0].t - b[0].t); if (aw || ms.length) h += `<h2 class="sub">Best moments</h2><table>${aw}</table>${ms.map(([e, id]) => `<p class="small">Floor −${e.f}, ${e.t / 60 | 0}:${String(e.t % 60).padStart(2, '0')}: ${A.length > 1 ? `<b>${esc(nameOf(id))}</b>, ` : ''}${esc(e.x)}</p>`).join('')}`; }
    return h; };
  M.bind = on => { if (M.guess < 0) FATES.forEach((_, i) => on('ca' + i, () => { M.guess = i; if (i === M.case().fate) { G.score += 300; SAVE.best = Math.max(SAVE.best, G.score); SAVE.cases = (SAVE.cases || 0) + 1; save(); plus.ach('case'); stats.add('cases'); stats.flush(); audio.play('win'); } else audio.play('buzz'); rerender(); })); };
  M.left = () => left(M.case(), M.got);
  // ───── zkušební patro
  function tutor() {
    const me = G.me, L = G.L, S = { i: 0, d: 0, q: 0, fl: me.fl }, D0 = L.doors.map(d => d.open), run = (k, v) => { S.d += (me.mv === k ? me.spd : 0) * v; return S; };
    const A = [['Walk around: WASD, and look with the mouse.', dt => run(1, dt).d > 5], ['Go to a door and open it with E.', () => L.doors.some((d, i) => d.open !== D0[i])], ['Turn off your flashlight with F and turn it on again. Some monsters follow light.', () => { if (S.fl !== me.fl) { S.fl = me.fl; S.q++; } return S.q > 1 && me.fl; }], ['Run: hold Shift. Running can be heard from far away.', dt => run(2, dt).d > 6], ['Sneak: C or Space. You’ll hardly be heard.', dt => { if (me.cr) S.d += me.spd * dt; return S.d > 2.5; }], ['Find a locker, a bed or a table and hide with E.', () => me.hid >= 0], ['Get out with E. The Listener has woken up on this floor: it’s blind and hears footsteps. Throw a bottle (Q) and it will run after it.', () => { if (!S.w) { S.w = 1; S.b = me.bottle = Math.max(me.bottle, 3); for (const m of G.dir?.ms || []) m.stun = 0; } return me.bottle < S.b; }], ['Now complete the floor’s main objective. Hold Tab to see the map. The Listener can’t hurt you here.', () => G.alarm], ['The elevator has power. Go back to it and press the button inside.', () => false]];
    S.step = dt => { if (!S.h && G.dir) { S.h = 1; G.dir.k *= .6; for (const m of G.dir.ms) m.stun = 1e9; } if (G.intro > 0) return; if (G.alarm && S.i < 8) { S.i = 8; return; } if (A[S.i][1](dt)) S.next(); }; S.next = () => { if (S.i >= A.length - 1) return; S.i++; S.d = S.q = 0; S.fl = me.fl; audio.play('ding', null, .7); }; S.html = () => `<b>${A[S.i][0]}</b><div class="small">Step ${S.i + 1} of ${A.length}${S.i < 7 ? ' · N to skip' : ''}</div>`; S.n = A.length; return S;
  }
  return M;
}
