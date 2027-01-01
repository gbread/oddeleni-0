// Společný chat v hlavním menu bez vlastního serveru: kdo přijde první, drží ho pro ostatní pod pevným jménem u brokeru PeerJS.
// Když odejde, zkusí to převzít někdo další. Píše se přes toho, kdo chat zrovna drží.
import { Peer } from 'peerjs'; import { LEN, tidy, limiter } from './text.js';
const ID = 'oddeleni0-chat', MAX = 60, KEEP = 40, now = () => performance.now();
const okMsg = m => { const x = tidy(m?.x, LEN); const n = tidy(m?.n, 14); return x && n ? { n, x, i: tidy(m.i, 12) } : null; };
export const hub = { on: false, state: 'off', count: 0, log: [], me: '', change() { } };
let run = 0, peer = null, up = null, cons = new Map(), mine = limiter(), last = 0, timer = 0, tries = 0;
const set = (s, c = hub.count) => { hub.state = s; hub.count = c; hub.change(); };
const push = m => { hub.log.push(m); if (hub.log.length > KEEP) hub.log.shift(); hub.change(m); };
const put = (c, m) => { try { if (c.open) c.send(m); } catch { } };
const all = m => { for (const c of cons.keys()) put(c, m); };
const count = () => { set('on', cons.size + 1); all({ c: cons.size + 1 }); };
const make = id => new Promise((ok, no) => { const p = id ? new Peer(id) : new Peer(), t = setTimeout(() => { p.destroy(); no({ type: 'network' }); }, 12000); p.once('open', () => { clearTimeout(t); ok(p); }); p.once('error', e => { clearTimeout(t); p.destroy(); no(e); }); });
function drop() { clearTimeout(timer); const p = peer; peer = up = null; cons = new Map(); p?.destroy(); }
function again(r) { if (r !== run) return; drop(); tries++; set('wait', 0); timer = setTimeout(() => start(r), Math.min(20000, 300 + Math.random() * 1500 + tries * tries * 500)); }
async function start(r) {
  set('wait', 0); let p; try { p = await make(ID); } catch (e) { if (r !== run) return; if (e.type !== 'unavailable-id') return again(r); try { p = await make(); } catch { return again(r); } if (r !== run) return p.destroy(); return join(p, r); }
  if (r !== run) return p.destroy(); peer = p; hub.me = short(p.id); tries = 0; count();
  p.on('error', e => { if (e.type === 'unavailable-id') again(r); }); p.on('disconnected', () => setTimeout(() => { if (peer === p && !p.destroyed) p.reconnect(); }, 2000));
  p.on('connection', c => c.on('open', () => {
    if (peer !== p) return c.close(); if (cons.size >= MAX) { put(c, { full: 1 }); setTimeout(() => c.close(), 500); return; }
    const q = { t: now(), lim: limiter(), i: short(c.peer) }; cons.set(c, q); put(c, { h: hub.log, me: q.i }); count();
    c.on('data', m => { if (!cons.has(c)) return; q.t = now(); if (!m || typeof m !== 'object' || m.x === undefined || !q.lim(now())) return; const o = okMsg({ ...m, i: q.i }); if (o) { push(o); all({ m: o }); } });
    const end = () => { if (cons.delete(c) && peer === p) count(); }; c.on('close', end); c.on('error', end);
  }));
}
const short = id => { let h = 5381; for (const c of String(id)) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
function join(p, r) {
  peer = p; const c = p.connect(ID, { reliable: true, serialization: 'json' }), t = setTimeout(() => { if (!up) again(r); }, 12000), end = () => { clearTimeout(t); if (peer === p) again(r); };
  p.on('error', end); c.on('close', end); c.on('error', end); c.on('open', () => { if (peer === p) last = now(); });
  c.on('data', m => { if (peer !== p || !m || typeof m !== 'object') return; last = now(); if (m.full) { drop(); run++; hub.on = false; set('full', 0); return; } if (Array.isArray(m.h)) { clearTimeout(t); up = c; tries = 0; hub.me = tidy(m.me, 12); hub.log = m.h.slice(-KEEP).map(okMsg).filter(Boolean); set('on'); } if (Number.isInteger(m.c)) set('on', Math.min(999, Math.max(1, m.c))); if (m.m) { const o = okMsg(m.m); if (o) push(o); } });
}
hub.open = () => { if (hub.on) return; hub.on = true; tries = 0; start(++run); };
hub.close = () => { if (!hub.on) return; hub.on = false; run++; drop(); set('off', 0); };
// vrátí důvod, proč zprávu nešlo poslat
hub.say = (n, x) => { if (hub.state !== 'on') return 'The chat is still connecting.'; const o = okMsg({ n, x, i: hub.me }); if (!o) return ''; if (!mine(now())) return 'You’re typing too fast, wait a moment.'; if (up) put(up, { n: o.n, x: o.x }); else { push(o); all({ m: o }); } return ''; };
hub.tick = () => { const t = now(), froze = t - (hub.tk || t) > 6000; hub.tk = t; if (up) { put(up, { p: 1 }); if (froze) last = t; if (t - last > 25000) again(run); } else for (const [c, q] of cons) { put(c, { p: 1 }); if (froze) q.t = t; if (t - q.t > 25000) c.close(); } };
