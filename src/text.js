// Čištění textu od cizích lidí a omezení rychlosti psaní.
export const LEN = 200;
export const tidy = (s, n) => String(s ?? '').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, ' ').replace(/\p{M}{3,}/gu, '').replace(/\s+/g, ' ').trim().slice(0, n);
// nejvýš pět zpráv za osm vteřin od jednoho člověka
export const limiter = () => { let t = []; return n => { t = t.filter(x => n - x < 8000); if (t.length > 4) return false; t.push(n); return true; }; };
