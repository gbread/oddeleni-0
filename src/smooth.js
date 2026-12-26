// Pohyb příšery na obrazovce mezi zprávami od hostitele (chodí 20× za sekundu).
const angd = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), SPAN = .13 /* přes dvě zprávy, ať nevadí, když se jedna opozdí */;
export const packet = q => { q.rem = SPAN; };
// hostitel: přesná poloha s lehkým změkčením; host: rovnoměrně dojíždí k poslední známé poloze, takže rychlost nepulzuje
export function follow(q, dt, host) {
  const dx = q.tx - q.x, dz = q.tz - q.z; if (Math.hypot(dx, dz) > 5) { q.x = q.tx; q.z = q.tz; q.yaw = q.ty; return; }
  const k = host ? 1 - Math.exp(-dt * 22) : Math.min(1, dt / Math.max(q.rem || 0, dt)); q.rem = (q.rem || 0) - dt; q.x += dx * k; q.z += dz * k; q.yaw += angd(q.yaw, q.ty) * (1 - Math.exp(-dt * 11));
}
