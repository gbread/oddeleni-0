// Čistá logika mapy (bez grafiky) – ze stejného seedu vznikne u všech hráčů stejné patro.
export const C = 2.2, H = 2.9, SOLID = 0, ROOM = 1, CORR = 2, DOOR = 3, ELEV = 4;
export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const hash = (a, b) => { let h = Math.imul(a ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(b + 1, 0xC2B2AE35); h = Math.imul(h ^ h >>> 15, 0x27D4EB2F); return (h ^ h >>> 13) >>> 0; };

class Heap { constructor() { this.a = []; } push(k, v) { const a = this.a; let i = a.length; a.push([k, v]); while (i) { const p = i - 1 >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() { const a = this.a, r = a[0], l = a.pop(); if (a.length) { a[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= a.length) break; if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++; if (a[i][0] <= a[c][0]) break; [a[c], a[i]] = [a[i], a[c]]; i = c; } } return r; } get n() { return this.a.length; } }

export function astar(N, s, g, cost, turn = 0) {
  const G = new Float32Array(N * N).fill(1e9), from = new Int32Array(N * N).fill(-1), h = new Heap(), gx = g % N, gy = g / N | 0;
  G[s] = 0; h.push(0, s);
  while (h.n) {
    const [, c] = h.pop(); if (c === g) { const p = [c]; let k = c; while (k !== s) p.push(k = from[k]); return p.reverse(); }
    const x = c % N, y = c / N | 0, pd = from[c] < 0 ? 0 : c - from[c];
    for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; const n = ny * N + nx, w = cost(n, n === g); if (w < 0) continue;
      const v = G[c] + w + (pd && n - c !== pd ? turn : 0); if (v < G[n] - 1e-6) { G[n] = v; from[n] = c; h.push(v + .5 * (Math.abs(nx - gx) + Math.abs(ny - gy)), n); } }
  }
  return null;
}

export const PROP = { // w = podél zdi, d = od zdi, h = výška odkládací plochy
  bed: { w: .95, d: 2.0 }, desk: { w: 1.5, d: .75, h: .78 }, cabinet: { w: .95, d: .45 }, shelf: { w: 1.8, d: .5 }, optable: { w: .8, d: 2, h: .95 }, gurney: { w: .7, d: 1.9, h: .8, side: 1 },
  sink: { w: .6, d: .5 }, tub: { w: 1.7, d: .8 }, drawers: { w: 2.15, d: .8 }, boxes: { w: 1.1, d: .9 }, iv: { w: .4, d: .4, thin: 1 }, wheelchair: { w: .7, d: .9, thin: 1 }, generator: { w: 2.0, d: 1.1 }, barrel: { w: .65, d: .65 },
  locker: { w: .8, d: .6 }, chair: { w: .5, d: .5, thin: 1 }, panel: { w: 1.1, d: .25, thin: 1 },
  machine: { w: 1.9, d: 1 }, tank: { w: 1.3, d: 1.3 }, workbench: { w: 1.6, d: .75, h: .92 }, coal: { w: 1.5, d: 1.1 }, boiler: { w: 1.3, d: 1.2 }, rack: { w: 1.8, d: .5 }, pumpu: { w: 1.6, d: .8 }, sarc: { w: .95, d: 2.1 }, pew: { w: 1.6, d: .55 }, altar: { w: 1.7, d: .8, h: 1.02 }, ossuary: { w: 1.8, d: .5 }, statue: { w: .75, d: .75 } };
// Prostředí: každé patro jedné jízdy má jiné a s ním i jiný úkol.
export const THEMES = {
  hospic: { n: 'Hospice', obj: 'candle', metal: .4, lamp: [[.72, .9, 1], [1, .72, .42]], fog: .026, bones: 2, mid: 'optable', lobby: ['chair', 'chair', 'wheelchair', 'cabinet', 'locker'], corr: ['locker', 'locker', 'gurney', 'chair', 'wheelchair', 'barrel', 'iv'],
    kit: { ward: ['bed', 'bed', 'bed', 'iv', 'cabinet', 'locker', 'wheelchair', 'chair'], office: ['desk', 'desk', 'cabinet', 'cabinet', 'chair', 'shelf', 'locker'], storage: ['shelf', 'shelf', 'boxes', 'boxes', 'barrel', 'locker'], surgery: ['cabinet', 'sink', 'iv', 'gurney', 'desk', 'locker'], bath: ['sink', 'sink', 'tub', 'tub', 'locker'], morgue: ['drawers', 'drawers', 'gurney', 'sink', 'cabinet', 'locker'], tech: ['barrel', 'boxes', 'generator', 'locker', 'shelf'] } },
  sklep: { n: 'Basement', obj: 'fuse', metal: .15, lamp: [[1, .66, .3], [1, .74, .42]], fog: .03, bones: 5, mid: 'boiler', lobby: ['boxes', 'barrel', 'chair', 'rack', 'locker'], corr: ['barrel', 'locker', 'locker', 'rack', 'chair', 'gurney', 'wheelchair'],
    kit: { ward: ['rack', 'barrel', 'boxes', 'coal', 'chair', 'locker', 'rack'], office: ['workbench', 'desk', 'cabinet', 'rack', 'boxes', 'chair'], storage: ['coal', 'rack', 'boxes', 'barrel', 'shelf', 'locker'], surgery: ['bed', 'chair', 'workbench', 'gurney', 'iv', 'cabinet', 'locker'], bath: ['tub', 'sink', 'barrel', 'sink', 'locker'], morgue: ['gurney', 'boiler', 'drawers', 'cabinet', 'coal', 'locker'], tech: ['boiler', 'generator', 'boxes', 'coal', 'locker'] } },
  tovarna: { n: 'Factory', obj: 'valve', metal: .95, lamp: [[1, .58, .2], [1, .85, .6]], fog: .032, bones: 2, mid: 'machine', lobby: ['locker', 'locker', 'boxes', 'chair', 'barrel'], corr: ['locker', 'locker', 'barrel', 'barrel', 'tank', 'gurney', 'chair', 'wheelchair'],
    kit: { ward: ['machine', 'machine', 'workbench', 'tank', 'locker', 'barrel', 'chair'], office: ['desk', 'desk', 'cabinet', 'cabinet', 'chair', 'shelf', 'locker'], storage: ['shelf', 'boxes', 'barrel', 'tank', 'boxes', 'locker'], surgery: ['machine', 'workbench', 'workbench', 'tank', 'sink', 'cabinet', 'locker'], bath: ['sink', 'sink', 'locker', 'tub', 'locker'], morgue: ['gurney', 'workbench', 'shelf', 'cabinet', 'machine', 'locker'], tech: ['generator', 'machine', 'barrel', 'tank', 'locker'] } },
  stoka: { n: 'Sewer', obj: 'pump', metal: .9, lamp: [[.62, 1, .6], [.8, 1, .75]], fog: .034, bones: 6, mid: 'tank', lobby: ['boxes', 'barrel', 'locker', 'chair', 'pumpu'], corr: ['barrel', 'barrel', 'locker', 'locker', 'pumpu', 'gurney', 'wheelchair'],
    kit: { ward: ['bed', 'barrel', 'boxes', 'tank', 'bed', 'chair', 'locker'], office: ['desk', 'shelf', 'cabinet', 'chair', 'workbench', 'locker'], storage: ['boxes', 'barrel', 'shelf', 'boxes', 'coal', 'locker'], surgery: ['pumpu', 'tank', 'workbench', 'sink', 'cabinet', 'locker'], bath: ['tub', 'sink', 'sink', 'tub', 'locker'], morgue: ['gurney', 'boxes', 'bed', 'barrel', 'drawers', 'locker'], tech: ['generator', 'pumpu', 'tank', 'barrel', 'locker'] } },
  krypta: { n: 'Crypt', obj: 'coffin', metal: 0, lamp: [[1, .5, .18], [.6, .72, 1]], fog: .036, bones: 16, mid: 'sarc', lobby: ['pew', 'pew', 'statue', 'ossuary', 'chair'], corr: ['ossuary', 'ossuary', 'statue', 'pew', 'gurney', 'locker'],
    kit: { ward: ['sarc', 'sarc', 'ossuary', 'statue', 'pew', 'chair'], office: ['altar', 'pew', 'pew', 'cabinet', 'ossuary', 'desk', 'locker'], storage: ['ossuary', 'ossuary', 'boxes', 'barrel', 'rack', 'locker'], surgery: ['sarc', 'altar', 'statue', 'gurney', 'cabinet', 'pew'], bath: ['sink', 'statue', 'sink', 'ossuary', 'pew', 'locker'], morgue: ['sarc', 'gurney', 'ossuary', 'drawers', 'cabinet', 'statue'], tech: ['generator', 'boxes', 'barrel', 'ossuary', 'locker'] } } };
export const KINDS = ['listener', 'doll', 'crawler', 'moth', 'orderly', 'hush'];

export const themeOf = (run, floor) => { const R = rng(hash(run | 0, 4242)), a = Object.keys(THEMES); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a[(floor - 1) % a.length]; };
// dvě patra jedné jízdy mají místo obvyklého úkolu takový, na který je potřeba domluva
export const variantOf = (run, floor) => { const R = rng(hash(run | 0, 991)), a = 2 + Math.floor(R() * 4), b = 2 + (a - 1 + Math.floor(R() * 3)) % 4; return floor === a ? 'code' : floor === b ? 'cell' : ''; };
// první patro má vždy jedinou příšeru (a neškodného nebožtíka), ať hraje kdokoli
// solo = hraje jen jeden: v prvním patře jediná příšera, v každém dalším o jednu víc (i s Miminem a Návštěvou)
export function genLevel(seed, floor, night, run = seed, solo = false, rule = '', extra = 0) {
  for (let k = 0; k < 40; k++) { const L = attempt(hash(seed, k), floor, night, themeOf(run, floor), solo, variantOf(run, floor), rule, extra); if (L) return L; }
  throw new Error('generator');
}
function attempt(seed, floor, night, tk, solo, variant, rule, extra) {
  const TH = THEMES[tk], KIT = TH.kit;
  const R = rng(seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = a => a[Math.floor(R() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const N = 27 + Math.min(floor, 6) * 3, g = new Uint8Array(N * N), per = new Uint8Array(N * N), roomAt = new Int16Array(N * N).fill(-1), id = (x, y) => y * N + x;
  const rooms = [], want = 7 + floor * 2;
  const put = (w, h) => { for (let t = 0; t < 90; t++) { const x = ri(3, N - 4 - w), y = ri(3, N - 4 - h); if (rooms.every(r => x + w + 3 <= r.x || r.x + r.w + 3 <= x || y + h + 3 <= r.y || r.y + r.h + 3 <= y)) { rooms.push({ x, y, w, h, i: rooms.length, doors: [] }); return 1; } } };
  put(5, 5); for (let i = 0; i < want * 3 && rooms.length < want; i++) put(ri(3, 6), ri(3, 6));
  if (rooms.length < 6) return null;
  const e = rooms[0];
  for (const r of rooms) for (let y = r.y - 1; y <= r.y + r.h; y++) for (let x = r.x - 1; x <= r.x + r.w; x++) { const c = id(x, y); if (x < r.x || y < r.y || x >= r.x + r.w || y >= r.y + r.h) per[c] = 1; else { g[c] = ROOM; roomAt[c] = r.i; } }
  for (let x = 0; x < 5; x++) if (x !== 2) { const c = id(e.x + x, e.y); g[c] = SOLID; per[c] = 1; roomAt[c] = -1; } else g[id(e.x + x, e.y)] = ELEV;
  const elev = { cx: e.x + 2, cy: e.y, x: (e.x + 2.5) * C, z: (e.y + .5) * C };
  const mid = r => [r.x + r.w / 2, r.y + r.h / 2], dist = (a, b) => { const [ax, ay] = mid(a), [bx, by] = mid(b); return Math.abs(ax - bx) + Math.abs(ay - by); };
  // propojení místností: kostra + smyčky (aby bylo kudy utíkat)
  const edges = [], inT = [rooms[0]], out = rooms.slice(1);
  while (out.length) { let b = null; for (const a of inT) for (const o of out) { const d = dist(a, o); if (!b || d < b[2]) b = [a, o, d]; } edges.push(b); inT.push(b[1]); out.splice(out.indexOf(b[1]), 1); }
  for (const a of rooms) for (const b of rooms) if (a.i < b.i && dist(a, b) < 18 && R() < .5 && !edges.some(q => q[0] === a && q[1] === b || q[0] === b && q[1] === a)) edges.push([a, b]);
  const doors = [], doorAt = new Int16Array(N * N).fill(-1);
  const mkDoor = (r, o) => {
    const [ax, ay] = mid(r), [bx, by] = mid(o); let d = Math.abs(bx - ax) > Math.abs(by - ay) ? (bx > ax ? 0 : 2) : (by > ay ? 1 : 3);
    if (R() < .25) d = ri(0, 3); if (r.i === 0 && d === 3) d = pick([0, 1, 2]);
    const ex = r.doors.find(q => q.d === d); if (ex && (R() < .6 || (r.w < 5 && r.h < 5))) return ex;
    const lo = r.i === 0 && d !== 1 ? 2 : 1; let x, y;
    if (d === 0 || d === 2) { x = d === 0 ? r.x + r.w : r.x - 1; y = r.y + ri(lo, r.h - 2); } else { y = d === 1 ? r.y + r.h : r.y - 1; x = r.x + ri(1, r.w - 2); }
    const near = r.doors.find(q => Math.abs(q.x - x) + Math.abs(q.y - y) < 2); if (near) return near;
    const D = { i: doors.length, x, y, d, axis: d % 2, open: R() < .3, ox: x + DIRS[d][0], oy: y + DIRS[d][1], wx: (x + .5) * C, wz: (y + .5) * C, metal: R() < TH.metal };
    g[id(x, y)] = DOOR; doorAt[id(x, y)] = D.i; doors.push(D); r.doors.push(D); return D;
  };
  for (const [a, b] of edges) {
    const p = mkDoor(a, b), q = mkDoor(b, a);
    const path = astar(N, id(p.ox, p.oy), id(q.ox, q.oy), c => { const x = c % N, y = c / N | 0; return x < 1 || y < 1 || x > N - 2 || y > N - 2 || per[c] || g[c] === ROOM || g[c] === ELEV ? -1 : g[c] === CORR ? .55 : 1; }, .8);
    if (!path) return null; for (const c of path) g[c] = CORR;
  }
  // tajná místnost za prasklou zdí chodby: mapa ji neukáže a dokud je zeď celá, nikdo jí neprojde
  let sec = null; if (floor > 1 && R() < .45) { const cs = []; for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if (g[id(x, y)] === CORR) cs.push([x, y]); sec: for (const [x, y] of shuffle(cs)) for (let d = 0; d < 4; d++) { const [dx, dy] = DIRS[d], at = (u, v) => [x + dx * u + dy * v, y + dy * u + dx * v]; let ok = true; for (let u = 1; u < 5 && ok; u++) for (let v = -2; v < 3 && ok; v++) { const [a, b] = at(u, v); ok = a > 0 && b > 0 && a < N - 1 && b < N - 1 && g[id(a, b)] === SOLID; } if (!ok) continue;
    const cells = []; for (const u of [2, 3]) for (const v of [-1, 0, 1]) { const c = id(...at(u, v)); g[c] = ROOM; cells.push(c); } const [a, b] = at(1, 0), D = { i: doors.length, x: a, y: b, d: (d + 2) % 4, axis: d % 2, open: false, ox: x, oy: y, wx: (a + .5) * C - dx * (C / 2 - .13), wz: (b + .5) * C - dy * (C / 2 - .13), metal: false, sec: true }; g[id(a, b)] = DOOR; doorAt[id(a, b)] = D.i; doors.push(D); const p = (u, v) => { const [q, w] = at(u, v); return { x: (q + .5) * C, z: (w + .5) * C }; }; sec = { cells, door: D.i, item: p(3, 1), guard: p(3, -1) }; break sec; } }
  const L = { sec, N, g, rooms, doors, doorAt, roomAt, elev, seed, floor, night, props: [], cols: [], colAt: new Map(), blocked: new Uint8Array(N * N), items: [], nodes: [], lamps: [], lockers: [], mov: [], decals: [], bones: [], theme: tk };
  const open = (x, y) => x >= 0 && y >= 0 && x < N && y < N && g[id(x, y)] !== SOLID;
  // typy místností + cíl patra
  L.obj = variant || TH.obj; const hunt = ['fuse', 'code', 'cell'].includes(L.obj);
  L.mod = tk === 'stoka' ? 'flood' : floor === 1 ? 'none' : pick(['none', 'blackout', 'fog', 'red', 'none']);
  const far = rooms.slice(1).sort((a, b) => dist(b, e) - dist(a, e)); e.kind = 'lobby';
  const kinds = shuffle(['ward', 'office', 'storage', 'surgery', 'bath', 'morgue']); rooms.slice(1).forEach((r, i) => r.kind = i < 6 ? kinds[i] : pick(kinds)); far[0].kind = 'tech';
  const addCol = (x0, z0, x1, z1) => { const c = { x0, z0, x1, z1 }; L.cols.push(c); for (let y = Math.floor(z0 / C); y <= Math.floor(z1 / C); y++) for (let x = Math.floor(x0 / C); x <= Math.floor(x1 / C); x++) { const k = id(x, y); L.colAt.has(k) ? L.colAt.get(k).push(c) : L.colAt.set(k, [c]); } };
  for (const D of doors) { const a = .55, t = .14, w = C / 2; if (D.axis === 0) { addCol(D.wx - t, D.wz - w, D.wx + t, D.wz - a); addCol(D.wx - t, D.wz + a, D.wx + t, D.wz + w); } else { addCol(D.wx - w, D.wz - t, D.wx - a, D.wz + t); addCol(D.wx + a, D.wz - t, D.wx + w, D.wz + t); } }
  const doorFront = new Set(doors.map(D => id(D.x - DIRS[D.d][0], D.y - DIRS[D.d][1]))), used = new Set(doorFront); used.add(id(elev.cx, elev.cy + 1));
  const connected = r => { const cs = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { const c = id(x, y); if (g[c] !== SOLID && !L.blocked[c]) cs.push(c); } const S = new Set([cs[0]]), q = [cs[0]]; while (q.length) { const c = q.pop(); for (const d of [1, -1, N, -N]) if (roomAt[c + d] === r.i && !L.blocked[c + d] && g[c + d] !== SOLID && !S.has(c + d)) { S.add(c + d); q.push(c + d); } } return S.size === cs.length; };
  const place = (type, x, y, d, r, centered) => {
    const P = PROP[type], c = id(x, y); if (used.has(c)) return null;
    if (!P.thin && r) { L.blocked[c] = 1; if (!connected(r)) { L.blocked[c] = 0; return null; } }
    let w = P.w, dp = P.d, ry; const [dx, dy] = DIRS[d]; ry = Math.atan2(-dx, -dy);
    let off = centered ? 0 : C / 2 - dp / 2 - .04; if (P.side && !centered) { off = C / 2 - w / 2 - .05; ry += Math.PI / 2;[w, dp] = [dp, w]; }
    const px = (x + .5) * C + dx * off, pz = (y + .5) * C + dy * off, hx = (dx ? dp : w) / 2, hz = (dx ? w : dp) / 2;
    const p = { type, x: px, z: pz, ry, fx: -dx, fz: -dy, h: P.h, s: ri(0, 1e6), r }; used.add(c); L.props.push(p); p.i = L.props.length - 1; if (MOV[type]) { p.mv = true; p.thin = P.thin; if (type === 'gurney') p.body = rng(p.s)() < .45; if (type === 'chair') p.tilt = rng(p.s)() < .3; L.mov.push(p); moveBox(p); } else addCol(px - hx, pz - hz, px + hx, pz + hz);
    if (type === 'locker') addHide(L, p); return p;
  };
  const wallCells = r => { const o = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (g[id(x, y)] === ROOM) DIRS.forEach(([dx, dy], d) => { if (g[id(x + dx, y + dy)] === SOLID) o.push([x, y, d]); }); return shuffle(o); };
  // cíle
  const nObj = Math.min(2 + Math.ceil(floor / 2) + (night > 2 ? 1 : 0), rooms.length - 2);
  const objRooms = shuffle(rooms.slice(2).filter(r => r !== far[0])).slice(0, nObj - (hunt ? 0 : 1)); if (!hunt) objRooms.push(far[0]);
  const nodeRooms = L.obj === 'cell' ? [e] : hunt ? [far[0]] : objRooms;
  for (const r of nodeRooms) { let ok = 0; for (const [x, y, d] of wallCells(r)) { if (used.has(id(x, y))) continue; const [dx, dy] = DIRS[d], w = { candle: .35, coffin: .72, pump: .78 }[L.obj] || .97; used.add(id(x, y)); L.nodes.push({ i: L.nodes.length, type: { fuse: 'panel', cell: 'dock' }[L.obj] || L.obj, x: (x + .5) * C + dx * w, z: (y + .5) * C + dy * w, y: { candle: .3, coffin: .5, pump: .95 }[L.obj] || 1.25, ry: Math.atan2(-dx, -dy), done: false }); if (L.obj === 'coffin' || L.obj === 'pump') { const n = L.nodes.at(-1), a = L.obj === 'coffin' ? 1 : .55, b = L.obj === 'coffin' ? .36 : .3, hx = dx ? b : a, hz = dx ? a : b; addCol(n.x - hx, n.z - hz, n.x + hx, n.z + hz); } ok = 1; break; } if (!ok) return null; }
  L.need = L.obj === 'fuse' ? objRooms.length : L.obj === 'cell' ? Math.min(objRooms.length, floor > 3 ? 3 : 2) : L.nodes.length;
  // kód: čtyři vzkazy na zdech různých místností
  if (L.obj === 'code') { L.code = []; L.papers = []; for (let i = 0; i < 4; i++) { L.code.push(ri(0, 9)); const w = wallCells(objRooms[i % objRooms.length]).find(([x, y]) => !used.has(id(x, y))); if (!w) return null; const [x, y, d] = w, [dx, dy] = DIRS[d]; used.add(id(x, y)); L.papers.push({ i, x: (x + .5) * C + dx * (C / 2 - .02), z: (y + .5) * C + dy * (C / 2 - .02), ry: Math.atan2(-dx, -dy) }); } }
  // těžké akumulátory
  if (L.obj === 'cell') { L.heavy = []; for (let i = 0; i < L.need; i++) { const r = objRooms[i], cs = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (g[id(x, y)] === ROOM && !used.has(id(x, y))) cs.push([x, y]); if (!cs.length) return null; const [x, y] = pick(cs); used.add(id(x, y)); L.heavy.push({ i, x: (x + .5) * C, z: (y + .5) * C, x0: (x + .5) * C, z0: (y + .5) * C, ry: R() * 6.28 }); } }
  // vybavení
  for (const r of rooms) {
    if (r.kind === 'lobby') { for (const [x, y, d] of wallCells(r).slice(0, 5)) place(pick(TH.lobby), x, y, d, r); continue; }
    if ((r.kind === 'surgery' || r.kind === 'morgue') && r.w > 3 && r.h > 3) place(TH.mid, r.x + (r.w >> 1), r.y + (r.h >> 1), 1, r, true);
    const wc = wallCells(r), n = Math.min(3 + (r.w * r.h >> 2), 11); let k = 0, hasL = 0;
    for (const [x, y, d] of wc) { if (k >= n) break; let t = pick(KIT[r.kind]); if (t === 'locker' && hasL++) t = KIT[r.kind][0]; if (place(t, x, y, d, r)) k++; }
  }
  const corr = []; for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if (g[id(x, y)] === CORR) corr.push([x, y]);
  const nearDoor = (x, y) => DIRS.some(([a, b]) => g[id(x + a, y + b)] === DOOR);
  for (const [x, y] of corr) if (R() < .13 && !nearDoor(x, y)) { const ds = [0, 1, 2, 3].filter(d => !open(x + DIRS[d][0], y + DIRS[d][1])); if (ds.length) place(pick(TH.corr), x, y, pick(ds), null); }
  // mrtvola pod plachtou: na každém patře aspoň jedna
  if (!L.mov.some(p => p.type === 'gurney')) for (const [x, y] of shuffle(corr.slice())) { if (nearDoor(x, y)) continue; const ds = [0, 1, 2, 3].filter(d => !open(x + DIRS[d][0], y + DIRS[d][1])); if (ds.length && place('gurney', x, y, pick(ds), null)) break; }
  { const gs = L.mov.filter(p => p.type === 'gurney'); if (gs.length && !gs.some(p => p.body)) pick(gs).body = true; }
  // světla
  if (rule === 'fog' && L.mod !== 'flood') L.mod = 'fog'; const litP = L.mod === 'blackout' || rule === 'dark' ? 0 : Math.max(.2, .55 - floor * .05);
  const lamp = (x, z, room) => { const red = L.mod === 'red' || R() < .1; L.lamps.push({ x, z, y: H - .1, on: R() < litP, flick: R() < .5 ? R() * .9 + .1 : 0, ph: R() * 100, col: red ? [1, .12, .06] : TH.lamp[room && R() < .5 ? 1 : 0], ax: R() < .5 }); };
  for (const r of rooms) if (r.i) { lamp((r.x + r.w / 2) * C, (r.y + r.h / 2) * C, 1); } L.lamps.push({ x: elev.x, z: elev.z, y: H - .1, on: true, flick: .3, ph: 3, col: [.75, 1, .85], elev: true });
  lamp((e.x + 2.5) * C, (e.y + 3) * C, 1); L.lamps.at(-1).on = true;
  const lc = []; for (const [x, y] of shuffle(corr.slice())) if (lc.every(q => Math.abs(q[0] - x) + Math.abs(q[1] - y) > 4)) { lc.push([x, y]); lamp((x + .5) * C, (y + .5) * C, 0); }
  // předměty
  const spots = r => { const o = L.props.filter(p => p.r === r && p.h && !p.mv && !p.item && !L.blocked[cellOf(L, p.x + p.fx * 1.6, p.z + p.fz * 1.6)] && !solidAt(L, p.x + p.fx * 1.6, p.z + p.fz * 1.6)).map(p => ({ x: p.x, z: p.z, y: p.h, p })); for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { const c = id(x, y); if (g[c] === ROOM && !L.blocked[c] && !used.has(c)) o.push({ x: (x + .25 + R() * .5) * C, z: (y + .25 + R() * .5) * C, y: 0, c }); } return shuffle(o); };
  const item = (type, r) => { const s = spots(r); if (!s.length) return false; const q = R() < .6 && s.find(a => a.p) || s[0]; if (q.p) q.p.item = 1; else used.add(q.c); L.items.push({ i: L.items.length, type, x: q.x, y: q.y, z: q.z, ry: R() * 6, taken: false }); return true; };
  if (L.obj === 'fuse') for (const r of objRooms) if (!item('fuse', r)) return null;
  const rr = () => pick(rooms.slice(1)); for (const [t, n] of [['battery', 4 + floor], ['medkit', 1 + (R() < .5)], ['flare', 2 + (floor > 2)], ['bottle', 3], ['file', 2]]) for (let i = 0; i < n; i++) item(t, rr());
  if (!solo && floor > 1) { let k = 0; for (const r of [...shuffle(rooms.slice(1)), ...rooms.slice(1)]) if (k < 2 && item('radio', r)) k++; }
  if (sec) L.items.push({ i: L.items.length, type: 'charm', x: sec.item.x, y: 0, z: sec.item.z, ry: R() * 6, taken: false, sec: true });
  // záznam o pacientovi (příběh) a v partě občas trezor s kartotékou, který unesou jen dva
  for (const r of [...shuffle(rooms.slice(1)), ...rooms.slice(1)]) if (item('clue', r)) break;
  if (!solo && floor > 1 && !L.heavy && R() < .5) for (const r of shuffle(rooms.slice(1))) { const o = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { const c = id(x, y); if (g[c] === ROOM && !L.blocked[c] && !used.has(c)) o.push([x, y]); } if (!o.length) continue; const [x, y] = pick(o), X = (x + .5) * C, Z = (y + .5) * C; used.add(id(x, y)); L.heavy = [{ i: 0, x: X, z: Z, x0: X, z0: Z, ry: R() * 6.28, bonus: true }]; break; }
  // dekory
  for (let i = 0; i < 14 + floor * 7; i++) { const [x, y] = R() < .5 ? pick(corr) : (r => [ri(r.x, r.x + r.w - 1), ri(r.y + (r.i ? 0 : 1), r.y + r.h - 1)])(pick(rooms)); const wd = [0, 1, 2, 3].filter(d => !open(x + DIRS[d][0], y + DIRS[d][1])), w = wd.length && R() < .45 ? pick(wd) : -1; L.decals.push({ x: (x + .5) * C, z: (y + .5) * C, w, a: R() * 6.28, s: .6 + R() * 1.3, k: ri(0, 3), oy: .8 + R() * .9 }); }
  for (const p of L.props) if (['bed', 'desk', 'optable', 'tub', 'drawers', 'workbench', 'sarc'].includes(p.type)) addHide(L, p);
  // kosti u zdí
  for (let i = 0; i < TH.bones + ri(0, 2); i++) { const [x, y] = R() < .4 ? pick(corr) : (r => [ri(r.x, r.x + r.w - 1), ri(r.y, r.y + r.h - 1)])(pick(rooms.slice(1))), c = id(x, y), ds = [0, 1, 2, 3].filter(d => !open(x + DIRS[d][0], y + DIRS[d][1])); if (used.has(c) || L.blocked[c] || !ds.length) continue; used.add(c); const d = pick(ds); L.bones.push({ x: (x + .5) * C + DIRS[d][0] * .72, z: (y + .5) * C + DIRS[d][1] * .72, a: R() * 6.28, s: ri(0, 1e6) }); }
  // příšery
  // 1, 2, 3, 4, 5 nebezpečných; těžší noc přidá jednu. Mimino až od třetího patra.
  const cnt = floor === 1 ? 1 : Math.min(floor + (night > 1 ? 1 : 0) + (extra ? 1 : 0), 7), bag = shuffle(KINDS.slice()); if (solo) bag.splice(1, 9, ...shuffle([...bag.slice(1), ...(floor > 2 ? ['shy'] : []), 'guest'])); L.spawns = []; for (let i = 0; i < cnt; i++) { const r = far[i % Math.max(3, far.length >> 1)] || far[0]; L.spawns.push({ type: bag[i] && (solo || i < 5) ? bag[i] : pick(KINDS), x: (r.x + (r.w >> 1) + .5) * C, z: (r.y + (r.h >> 1) + .5) * C }); }
  // neškodní: Plašan utíká, Návštěva jen stojí a kouká
  if (!solo && floor > 1) { for (let i = 0; i < (floor > 2) + (floor > 4); i++) { const r = pick(rooms.slice(1)); L.spawns.push({ type: 'shy', x: (r.x + (r.w >> 1) + .5) * C, z: (r.y + (r.h >> 1) + .5) * C }); } L.spawns.push({ type: 'guest', x: (far[0].x + (far[0].w >> 1) + .5) * C, z: (far[0].y + (far[0].h >> 1) + .5) * C }); }
  if (rule === 'twins') for (const s of L.spawns) if (!['shy', 'guest'].includes(s.type)) s.type = L.spawns[0].type;
  // zvláštní příšery navíc: sám potkáš nejvýš jednu
  { const more = solo ? floor > 2 && R() < .6 ? [pick(['mirror', 'shade', 'thief', 'tall', 'child'])] : [] : shuffle([floor > 2 && R() < .5 && 'mirror', floor > 2 && R() < .4 && 'shade', floor > 1 && R() < .45 && 'thief', floor > 2 && R() < .4 && 'tall', floor > 1 && R() < .4 && 'child', floor > 1 && R() < .4 && 'leech'].filter(Boolean)).slice(0, 3); for (const type of more) { const r = pick(rooms.slice(1)); let x = r.x + (r.w >> 1), y = r.y + (r.h >> 1); if (type === 'thief') { const o = []; for (let b = r.y; b < r.y + r.h; b++) for (let a = r.x; a < r.x + r.w; a++) if (g[id(a, b)] === ROOM && !L.blocked[id(a, b)] && !used.has(id(a, b))) o.push([a, b]); if (!o.length) continue; [x, y] = pick(o); used.add(id(x, y)); } L.spawns.push({ type, x: (x + .5) * C, z: (y + .5) * C }); } }
  if (sec) L.spawns.push({ type: 'doll', ...sec.guard, sec: true });
  { const gs = L.mov.filter(p => p.type === 'gurney' && route(L, elev.x, elev.z, p.x, p.z)), b = gs.find(p => p.body) || gs[0]; if (b) { b.body = true; b.dead = L.spawns.length; L.spawns.push({ type: 'corpse', x: b.x, z: b.z, pi: b.i }); } else return null; }
  return L;
}

export const cellOf = (L, x, z) => Math.floor(z / C) * L.N + Math.floor(x / C);
export const solidAt = (L, x, z) => { const i = Math.floor(x / C), j = Math.floor(z / C); return i < 0 || j < 0 || i >= L.N || j >= L.N || L.g[j * L.N + i] === SOLID; };
// Vzdálenost k první překážce (zeď nebo zavřené dveře) po mřížce.
// see: pohled očima – i dovírající se dveře ještě propouští pohled
export function rayDist(L, x, z, dx, dz, max, see) {
  let i = Math.floor(x / C), j = Math.floor(z / C); const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, tx = Math.abs(C / (dx || 1e-9)), tz = Math.abs(C / (dz || 1e-9));
  let mx = ((dx > 0 ? (i + 1) * C - x : x - i * C)) / Math.abs(dx || 1e-9), mz = ((dz > 0 ? (j + 1) * C - z : z - j * C)) / Math.abs(dz || 1e-9), t = 0;
  for (let k = 0; k < 90; k++) {
    if (i < 0 || j < 0 || i >= L.N || j >= L.N || L.g[j * L.N + i] === SOLID) return Math.min(t, max);
    const d = L.doorAt[j * L.N + i]; if (d >= 0) { const D = L.doors[d]; const q = D.axis === 0 ? (D.wx - x) / (dx || 1e-9) : (D.wz - z) / (dz || 1e-9), exit = Math.min(mx, mz); if (q >= t && q <= exit) { const off = D.axis === 0 ? z + dz * q - D.wz : x + dx * q - D.wx; if (!(D.open || (see && D.ajar)) || Math.abs(off) > (see ? .62 : .55)) return Math.min(q, max); } }
    if (mx < mz) { t = mx; mx += tx; i += sx; } else { t = mz; mz += tz; j += sz; } if (t > max) return max;
  } return max;
}
export function los(L, x0, z0, x1, z1, see) { const dx = x1 - x0, dz = z1 - z0, d = Math.hypot(dx, dz); return d < .01 || rayDist(L, x0, z0, dx / d, dz / d, d, see) >= d - .02; }
// pohyblivé vybavení: žádná pevná kolize, jen obdélník, který jede s ním
const MOV = { chair: [.25, .25], wheelchair: [.34, .42], gurney: [.33, .94] };
export function moveBox(p) { const [a, b] = MOV[p.type], c = Math.abs(Math.cos(p.ry)), s = Math.abs(Math.sin(p.ry)); p.hx = a * c + b * s; p.hz = a * s + b * c; }
// úkryt: odkud se kouká (ex, ey, ez), kterým směrem a kudy se leze ven (xx, xz)
function addHide(L, p) {
  const ty = p.type === 'workbench' ? 'desk' : p.type, across = ['optable', 'bed', 'sarc'].includes(ty);
  const w = (lx, lz) => [p.x + lx * Math.cos(p.ry) + lz * Math.sin(p.ry), p.z - lx * Math.sin(p.ry) + lz * Math.cos(p.ry)], P = PROP[p.type], out = (ty === 'optable' ? .42 : across ? .5 : P.d / 2) + .4;
  const E = { locker: [0, .31, 1.55, .6, .4], bed: [0, 0, .24, 1.2, .25], desk: [.18, -.12, .5, .9, .4], optable: [0, 0, .5, 1.4, .3], tub: [.5, 0, .68, 1.3, 1.2], drawers: [0, .42, 1.02, .5, .3], sarc: [0, 0, .74, .7, .3] }[ty]; let xs = [[p.x + p.fx * out, p.z + p.fz * out]]; if (across) xs = [w(out, 0), w(-out, 0), w(0, 1.4), w(0, -1.4)].sort((a, b) => ((b[0] - p.x) * p.fx + (b[1] - p.z) * p.fz) - ((a[0] - p.x) * p.fx + (a[1] - p.z) * p.fz));
  const x = xs.find(([x, z]) => { const q = { x, z }; collide(L, q, .29); return Math.hypot(q.x - x, q.z - z) < .3 && los(L, p.x, p.z, q.x, q.z); }); if (!x) return; const [ex, ez] = w(E[0], E[1]), yaw = ty === 'tub' ? p.ry + Math.PI / 2 : across ? Math.atan2(p.x - x[0], p.z - x[1]) : Math.atan2(-p.fx, -p.fz);
  const sk = ty === 'bed' ? .3 : ty === 'sarc' ? .56 : -.12, side = across ? [(x[0] - p.x) * sk, (x[1] - p.z) * sk] : [0, 0]; p.hi = L.lockers.length; L.lockers.push({ k: ty, pi: p.i, x: p.x, z: p.z, fx: p.fx, fz: p.fz, ex: ex + side[0], ey: E[2], ez: ez + side[1], yaw, lim: E[3], pl: E[4], xx: x[0], xz: x[1] });
}
export function collide(L, p, r, skip) {
  for (let it = 0; it < 2; it++) {
    const i = Math.floor(p.x / C), j = Math.floor(p.z / C);
    const push = (x0, z0, x1, z1) => { const qx = Math.max(x0, Math.min(x1, p.x)), qz = Math.max(z0, Math.min(z1, p.z)), dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz); if (d >= r) return; if (d > 1e-5) { p.x = qx + dx / d * r; p.z = qz + dz / d * r; } else { const a = [p.x - x0, x1 - p.x, p.z - z0, z1 - p.z], m = a.indexOf(Math.min(...a)); if (m === 0) p.x = x0 - r; else if (m === 1) p.x = x1 + r; else if (m === 2) p.z = z0 - r; else p.z = z1 + r; } };
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, y = j + b, c = y * L.N + x; if (x < 0 || y < 0 || x >= L.N || y >= L.N || L.g[c] === SOLID) { push(x * C, y * C, x * C + C, y * C + C); continue; }
      if (!a && !b) for (const q of L.mov) if (q !== skip && !q.off && Math.abs(q.x - p.x) < 1.6 && Math.abs(q.z - p.z) < 1.6) push(q.x - q.hx, q.z - q.hz, q.x + q.hx, q.z + q.hz);
      for (const q of L.colAt.get(c) || []) push(q.x0, q.z0, q.x1, q.z1);
      const d = L.doorAt[c]; if (d >= 0 && (!L.doors[d].open || L.doors[d].gr)) { const D = L.doors[d]; D.axis === 0 ? push(D.wx - .06, D.wz - .55, D.wx + .06, D.wz + .55) : push(D.wx - .55, D.wz - .06, D.wx + .55, D.wz + .06); } }
  }
}
// spuštěná mříž, celá prasklá zeď a oheň: tudy cesta nevede
const barred = (L, c) => { const D = L.doors[L.doorAt[c]]; return !!D && (D.gr || D.sec && !D.open) || !!L.fire?.has(c); };
export function route(L, x0, z0, x1, z1) { const s = cellOf(L, x0, z0), g = cellOf(L, x1, z1); if (L.g[g] === SOLID || L.g[s] === SOLID) return null; return astar(L.N, s, g, (c, goal) => L.g[c] === SOLID || (L.blocked[c] && !goal) || barred(L, c) ? -1 : L.g[c] === DOOR ? 1.6 : 1); }

// Poloviční vodorovný úhel, který obrazovka opravdu zabírá (při pohledu nahoru/dolů se do stran rozšíří).
export const halfView = (aspect, fov, pitch) => { const v = Math.tan(fov * Math.PI / 360); return Math.atan2(v * aspect, Math.cos(pitch) - v * Math.abs(Math.sin(pitch))); };
// Je z očí e vidět aspoň kousek postavy o poloměru r? Zkouší se celá šířka těla, ne jen střed.
export function glimpse(L, e, x, z, r) {
  const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz); if (d > 30) return false; if (d < .25) return true; const nx = -dz / d, nz = dx / d, va = (e.va || 1.1) + .06 + .05 / Math.max(d, .1);
  for (let i = -14; i <= 14; i++) { const o = i / 14 * r, px = dx + nx * o, pz = dz + nz * o; let a = Math.atan2(-px, -pz) - e.yaw; a = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); if (a < va && los(L, e.x, e.z, e.x + px, e.z + pz, true)) return true; } return false; }
// Porcelán vidí hráč, když je kus těla v obraze a není úplná tma. Zblízka jde obrys tušit vždycky.
export function dollSeen(L, p, all, glow, x, z, r, yaw) {
  if (p.st === 'dead' || p.blind) return false; const k = p.hid >= 0 && L.lockers[p.hid], es = [k ? { x: k.ex, z: k.ez, yaw: p.yaw, va: p.va } : p.ox || p.oz ? { x: p.x + p.ox, z: p.z + p.oz, yaw: p.yaw, va: p.va } : p]; if (!p.me && !k && p.tx !== undefined) es.push({ x: p.tx, z: p.tz, yaw: p.tyaw ?? p.yaw, va: p.va });
  const hx = x + Math.sin(yaw) * .7, hz = z + Math.cos(yaw) * .7; for (const e of es) { if (!glimpse(L, e, x, z, r) && !glimpse(L, e, hx, hz, .2)) continue; const d = Math.hypot(e.x - x, e.z - z); if (d < 8.5 || p.fl || glow?.(x, z) || glow?.(e.x, e.z) || all.some(q => q.fl && q.st === 'ok' && Math.hypot(q.x - x, q.z - z) < 22)) return true; } return false; }
// Dopadá na postavu kužel něčí baterky? (s malou rezervou kvůli zpoždění ruky i sítě)
export function beamOn(L, ps, x, z, r = .3) {
  for (const p of ps) { if (!p.fl || p.st !== 'ok' || p.hid >= 0) continue; const h = (p.foc ? .24 : .62) + .1, es = [{ x: p.x + (p.ox || 0), z: p.z + (p.oz || 0), yaw: p.yaw, p: p.pitch || 0 }]; if (!p.me && p.tx !== undefined) es.push({ x: p.tx, z: p.tz, yaw: p.tyaw ?? p.yaw, p: p.tp || 0 });
    for (const e of es) { const d = Math.hypot(e.x - x, e.z - z); if (d > 22 || e.p > h + .12 || e.p < -Math.atan2(1.6, Math.max(d, .1)) - h) continue; if (glimpse(L, { ...e, va: h - .06 }, x, z, r)) return true; } } return false; }
