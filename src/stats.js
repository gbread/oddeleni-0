// Společné statistiky všech hráčů (Firebase Realtime Database přes REST). Posílají se jen počty, žádná jména ani hlasy.
// Databáze dovolí jen zvyšovat počítadla o malé kousky (firebase/database.rules.json), takže je nejde smazat ani snížit.
export const DB = 'https://department0-88b10-default-rtdb.europe-west1.firebasedatabase.app';
export const KEYS = { missing: 1, floors: 1, escaped: 1, caught: 20, rescued: 20, files: 20, metres: 20000, minutes: 180, cases: 1 }, KIND = ['listener', 'doll', 'crawler', 'moth', 'orderly', 'guest', 'shy', 'mirror', 'hush', 'thief', 'shade', 'tall', 'child', 'leech'];
export const max = k => KEYS[k] || (k.startsWith('c_') && KIND.includes(k.slice(2)) ? 20 : 0);
const PEND = 'oddeleni0-stat';
export function makeStats({ on, store = globalThis.localStorage, get = (...a) => fetch(...a), db = DB, later = setTimeout }) {
  const S = { all: null }; let pend = {}, busy = false, at = 0; const sync = () => { try { if (store) pend = JSON.parse(store[PEND] || '{}') || {}; } catch { } }; sync(); const keep = () => { try { store[PEND] = JSON.stringify(pend); } catch { } };
  S.add = (k, n = 1) => { if (!db || !on() || !max(k) || !(n > 0)) return; sync(); pend[k] = (pend[k] || 0) + n; keep(); };
  // odešle celé kousky najednou; co se nepovede, zůstane na příště
  S.flush = async () => { if (!db || busy || !on()) return false; sync(); const b = {}, body = {}; for (const k in pend) { const n = Math.min(Math.floor(pend[k]), max(k)); if (n > 0) { b[k] = n; body[k] = { '.sv': { increment: n } }; } } if (!Object.keys(b).length) return false; busy = true; try { const r = await get(db + '/stats.json?print=silent', { method: 'PATCH', body: JSON.stringify(body), keepalive: true, referrerPolicy: 'no-referrer', credentials: 'omit' }); if (!r.ok) return false; sync(); for (const k in b) { pend[k] -= b[k]; if (S.all) S.all[k] = (S.all[k] || 0) + b[k]; } keep(); return true; } catch { return false; } finally { busy = false; } };
  S.load = async () => { if (!db) return null; if (S.all && Date.now() - at < 60000) return S.all; try { const r = await get(db + '/stats.json', { referrerPolicy: 'no-referrer', credentials: 'omit', signal: AbortSignal.timeout?.(6000) }); if (!r.ok) return S.all; const j = await r.json() || {}, o = {}; for (const k in j) if (max(k) && Number.isFinite(j[k])) o[k] = j[k]; at = Date.now(); return S.all = o; } catch { return S.all; } };
  S.pending = () => pend; return S;
}
const num = n => Math.floor(n).toLocaleString('en-US');
// řádky do menu; names: druh → jméno příšery
export function lines(s, names) {
  const g = k => s[k] || 0, top = KIND.map(k => [g('c_' + k), names[k]]).filter(a => a[0] && a[1]).sort((a, b) => b[0] - a[0])[0], h = g('minutes') / 60, km = g('metres') / 1000;
  return [['Made it out', num(g('escaped')) + (g('missing') > 9 ? ` (${(g('escaped') / g('missing') * 100).toLocaleString('en-US', { maximumFractionDigits: 1 })}%)` : '')], ['Floors survived', num(g('floors'))], ['Caught by monsters', num(g('caught'))], top && ['The worst one is', `${top[1]} (${num(top[0])}×)`], ['Teammates revived', num(g('rescued'))], ['Files found', num(g('files'))], ['Cases solved', num(g('cases'))], ['Walked in the dark', km < 10 ? km.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' km' : num(km) + ' km'], ['Time underground', h < 10 ? h.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' h' : num(h) + ' h']].filter(Boolean);
}
export const missing = s => num(s.missing || 0);
