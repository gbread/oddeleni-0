// Spojení hráčů napřímo (WebRTC). Veřejný broker PeerJS slouží jen k seznámení podle kódu; hra i hlas pak jdou mezi hráči.
// Hostitel drží pořadí hráčů. Když odejde, převezme hru další v pořadí a znovu obsadí kód místnosti.
import { Peer, util } from 'peerjs';
const PRE = 'oddeleni0-', ABC = 'ABCDEFGHJKLMNPRSTUVXYZ', clean = n => String(n ?? '').slice(0, 14) || 'Player';
const mkCode = () => Array.from(crypto.getRandomValues(new Uint32Array(5)), v => ABC[v % ABC.length]).join('');
export const rtc = { peer: null, door: null, id: null, host: null, code: '', name: '', order: [], names: {}, conns: new Map(), last: new Map(), calls: new Map(), wait: new Map(), keys: new Map(), key: '', on: {}, stream: () => null };
const ERR = { 'peer-unavailable': 'There is no room with this code.', network: 'Can’t reach the matchmaking server. Check your internet connection.', 'browser-incompatible': 'Your browser doesn’t support WebRTC.', 'server-error': 'The matchmaking server isn’t responding, try again in a moment.' };
const newPeer = id => new Promise((ok, no) => { const p = id ? new Peer(id) : new Peer(), t = setTimeout(() => { p.destroy(); no({ type: 'network' }); }, 12000); p.once('open', () => { clearTimeout(t); ok(p); }); p.once('error', e => { clearTimeout(t); p.destroy(); no(e); }); });
const raw = (id, m) => { const c = rtc.conns.get(id); if (c?.open) { try { c.send(m); return true; } catch { } } return false; };
// přímo; když dva hráči na sebe nevidí (přísný NAT), pošle to hostitel dál
rtc.send = m => { for (const id of m.to ? [m.to] : rtc.order) if (id !== rtc.id && !raw(id, m) && id !== rtc.host && rtc.id !== rtc.host) raw(rtc.host, { s: 'via', to: id, m }); };
const isHost = () => rtc.host === rtc.id;

function wire(c, id) {
  rtc.conns.set(id, c); rtc.last.set(id, performance.now());
  c.on('data', m => { if (!m || typeof m !== 'object') return; rtc.last.set(id, performance.now()); sys(id, m); }); c.on('close', () => lost(id, c)); c.on('error', () => { });
}
function sys(id, m) {
  if (m.s === 'ping') return; if (m.s === 'bye') { const c = rtc.conns.get(id); lost(id, c); c?.close(); return; }
  if (m.s === 'via') { if (isHost() && rtc.order.includes(id) && rtc.order.includes(m.to) && m.m && typeof m.m === 'object') raw(m.to, { s: 'rel', f: id, m: m.m }); return; }
  if (m.s === 'rel') { if (id === rtc.host && rtc.order.includes(m.f) && m.m) { if (m.m.s === 'rtc') onRtc(m.f, m.m.d); else if (!m.m.s) rtc.on.msg({ ...m.m, f: m.f }); } return; }
  if (m.s === 'rtc') { onRtc(id, m.d); return; }
  if (m.s === 'peer') { if (id === rtc.host && !rtc.order.includes(m.id)) { rtc.order.push(m.id); rtc.names[m.id] = clean(m.name); rtc.on.peer(m.id, rtc.names[m.id]); const w = rtc.wait.get(m.id); rtc.wait.delete(m.id); w?.forEach(d => onRtc(m.id, d)); } return; }
  if (m.s === 'left') { if (id === rtc.host) gone(m.id); return; }
  if (!m.s && rtc.order.includes(id)) rtc.on.msg({ ...m, f: id });
}
function lost(id, c) { if (c && rtc.conns.get(id) !== c) return; rtc.conns.delete(id); if (!rtc.order.includes(id)) return; if (isHost()) { gone(id); rtc.send({ s: 'left', id }); } else if (id === rtc.host) gone(id); }
function gone(id) {
  if (!rtc.order.includes(id) || id === rtc.id) return; rtc.order = rtc.order.filter(x => x !== id); const c = rtc.conns.get(id); rtc.conns.delete(id); c?.close(); hang(id); const was = id === rtc.host; if (was) { rtc.host = rtc.order[0]; if (isHost()) reclaim(rtc.code); } rtc.on.left(id, rtc.host); }
async function reclaim(code) { for (let i = 0; i < 8 && rtc.peer && rtc.code === code && isHost(); i++) { await new Promise(r => setTimeout(r, 2500 + i * 1500)); try { const p = await newPeer(PRE + code); if (rtc.code !== code || !rtc.peer) { p.destroy(); return; } rtc.door = p; listen(p); return; } catch { } } }
function listen(p) {
  p.on('connection', c => c.on('open', () => {
    const md = c.metadata || {}; if (md.join) { // nový hráč klepe u hostitele
      if (!isHost()) { c.send({ s: 'err', msg: 'The room no longer exists.' }); setTimeout(() => c.close(), 600); return; }
      const id = c.peer; if (rtc.order.includes(id)) return c.close(); { const k = typeof md.key === 'string' && md.key.length > 8 && md.key, old = k && rtc.order.find(i => i !== rtc.id && rtc.keys.get(i) === k); if (old) { const q = rtc.conns.get(old); gone(old); rtc.send({ s: 'left', id: old }); q?.close(); } if (k) rtc.keys.set(id, k); } const nm = clean(md.name); wire(c, id); c.send({ s: 'joined', host: rtc.id, peers: rtc.order.map(i => ({ id: i, name: rtc.names[i] })) }); rtc.send({ s: 'peer', id, name: nm }); rtc.order.push(id); rtc.names[id] = nm; rtc.on.peer(id, nm);
    } else if (!rtc.conns.has(c.peer)) wire(c, c.peer); }));
}
// Hlas: domlouvá se po herním spojení (v nouzi přes hostitele), ne přes veřejný broker. Volá vždy ten, kdo přišel později,
// a když spojení nenaběhne nebo spadne, zkusí to znovu.
const sig = (id, d) => { const m = { s: 'rtc', d }; raw(id, m) || (id !== rtc.host && !isHost() && raw(rtc.host, { s: 'via', to: id, m })); };
function hang(id) { const c = rtc.calls.get(id); rtc.calls.delete(id); if (c) { c.pc.onconnectionstatechange = c.pc.ontrack = c.pc.onicecandidate = null; c.pc.close(); } }
function line(id, sid, n) {
  hang(id); const pc = new RTCPeerConnection(util.defaultConfig), c = { pc, sid, n, t: performance.now(), bad: 0, ice: [], q: Promise.resolve() }; rtc.calls.set(id, c); const s = rtc.stream(); for (const t of s.getAudioTracks()) pc.addTrack(t, s);
  pc.onicecandidate = e => { if (e.candidate) sig(id, { sid, ice: e.candidate.toJSON() }); }; pc.ontrack = e => rtc.on.voice(id, e.streams[0] || new MediaStream([e.track])); pc.onconnectionstatechange = () => { c.bad = pc.connectionState === 'connected' ? 0 : performance.now(); }; return c;
}
async function dial(id) { const c = line(id, Math.random().toString(36).slice(2), (rtc.calls.get(id)?.n || 0) + 1); try { await c.pc.setLocalDescription(await c.pc.createOffer()); sig(id, { sid: c.sid, sdp: c.pc.localDescription.toJSON() }); } catch (e) { console.warn('voice', e.message); } }
function onRtc(id, d) {
  if (!d || typeof d !== 'object') return; if (!rtc.order.includes(id)) { const w = rtc.wait.get(id) || []; if (w.length < 60) w.push(d); rtc.wait.set(id, w); return; }
  let c = rtc.calls.get(id); if (d.sdp?.type === 'offer') c = line(id, d.sid, 0); if (!c || c.sid !== d.sid) return;
  c.q = c.q.then(async () => { const pc = c.pc; if (d.sdp) { await pc.setRemoteDescription(d.sdp); for (const i of c.ice.splice(0)) await pc.addIceCandidate(i); if (d.sdp.type === 'offer') { await pc.setLocalDescription(await pc.createAnswer()); sig(id, { sid: c.sid, sdp: pc.localDescription.toJSON() }); } } else if (d.ice) { if (pc.remoteDescription) await pc.addIceCandidate(d.ice); else c.ice.push(d.ice); } }).catch(e => console.warn('voice', e.message));
}
rtc.voiceOk = id => rtc.calls.get(id)?.pc.connectionState === 'connected';
function begin(p) { rtc.peer = p; rtc.id = p.id; listen(p); p.on('disconnected', () => setTimeout(() => { if (rtc.peer === p && !p.destroyed) p.reconnect(); }, 3000)); p.on('error', e => console.warn('peer', e.type)); }
rtc.create = async name => { rtc.close(); for (let i = 0; ; i++) { const code = mkCode(); try { const p = await newPeer(PRE + code); begin(p); Object.assign(rtc, { code, host: p.id, order: [p.id], names: { [p.id]: clean(name) } }); return; } catch (e) { if (e.type !== 'unavailable-id' || i > 4) throw ERR[e.type] || 'The room could not be created.'; } } };
rtc.join = async (code, name) => {
  rtc.close(); let p; try { p = await newPeer(); } catch (e) { throw ERR[e.type] || 'Connection failed.'; } begin(p);
  try { await new Promise((ok, no) => { const c = p.connect(PRE + code, { reliable: true, serialization: 'json', metadata: { join: 1, name: clean(name), key: rtc.key } }), t = setTimeout(() => no('A direct connection failed. One of your routers is probably blocking it, try another network.'), 15000); p.on('error', e => { if (e.type === 'peer-unavailable') no(ERR[e.type]); });
    c.once('data', m => { clearTimeout(t); if (m.s !== 'joined') return no(m.msg ? String(m.msg) : 'Connection failed.'); Object.assign(rtc, { code, host: m.host, order: [...m.peers.map(q => q.id), p.id], names: { [p.id]: clean(name) } }); m.peers.forEach(q => rtc.names[q.id] = clean(q.name)); wire(c, m.host); for (const q of m.peers) if (q.id !== m.host) { const d = p.connect(q.id, { reliable: true, serialization: 'json', metadata: {} }); d.on('open', () => wire(d, q.id)); } ok(); }); }); } catch (e) { rtc.close(); throw e; }
};
// novější hráč volá všem, kdo už v místnosti jsou
rtc.callAll = () => { const me = rtc.order.indexOf(rtc.id), n = performance.now(); for (const id of rtc.order.slice(0, Math.max(0, me))) { const c = rtc.calls.get(id), st = c?.pc.connectionState; if (!c || ['failed', 'closed'].includes(st) || (st === 'disconnected' && n - c.bad > 5000) || (['new', 'connecting'].includes(st) && n - c.t > Math.min(40000, 8000 + 4000 * c.n))) dial(id); } };
rtc.bye = () => { for (const id of rtc.conns.keys()) raw(id, { s: 'bye' }); };
rtc.close = () => { rtc.bye(); const p = rtc.peer, d = rtc.door; for (const id of [...rtc.calls.keys()]) hang(id); Object.assign(rtc, { peer: null, door: null, id: null, host: null, code: '', order: [], names: {}, conns: new Map(), last: new Map(), calls: new Map(), wait: new Map(), keys: new Map(), live: false }); p?.destroy(); d?.destroy(); };
rtc.tick = () => { if (!rtc.peer) return; if (rtc.live) rtc.callAll(); const n = performance.now(), froze = n - (rtc.tk || n) > 4000; rtc.tk = n; // když jsem zamrzl já, zprávy ostatních teprve čekají ve frontě
  for (const [id] of rtc.conns) { raw(id, { s: 'ping' }); if (froze) rtc.last.set(id, n); if (n - (rtc.last.get(id) || n) > 20000) { const c = rtc.conns.get(id); lost(id, c); c?.close(); } } };
