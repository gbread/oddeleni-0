// Všechny PBR textury se počítají při startu (barva + normála + drsnost/kov).
import * as THREE from 'three';
const S = 1024, M = S - 1;
const hs = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function layer(freq, oct, seed, ridge) {
  const o = new Float32Array(S * S); let a = 1, tot = 0;
  for (let k = 0; k < oct; k++, a *= .5) { const f = freq << k; tot += a; const lat = new Float32Array(f * f); for (let i = 0; i < f * f; i++) lat[i] = hs(i % f, i / f | 0, seed + k);
    const X0 = new Int32Array(S), X1 = new Int32Array(S), W = new Float32Array(S); for (let x = 0; x < S; x++) { const u = x / S * f, i = u | 0, t = u - i; X0[x] = i; X1[x] = (i + 1) % f; W[x] = t * t * (3 - 2 * t); }
    for (let y = 0; y < S; y++) { const r0 = X0[y] * f, r1 = X1[y] * f, w = W[y]; for (let x = 0; x < S; x++) { const p = lat[r0 + X0[x]], q = lat[r0 + X1[x]], r = lat[r1 + X0[x]], s = lat[r1 + X1[x]], t = W[x], u = p + (q - p) * t, v = r + (s - r) * t; let n = u + (v - u) * w; if (ridge) n = 1 - Math.abs(n * 2 - 1); o[y * S + x] += n * a; } } }
  for (let i = 0; i < o.length; i++) o[i] /= tot; return o;
}
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
export async function makeTextures(progress, aniso) {
  const tick = async p => { progress(p); await new Promise(r => setTimeout(r)); };
  await tick(.02); const A = layer(4, 7, 1), B = layer(8, 6, 40), F = layer(64, 3, 80); await tick(.15); const K = layer(3, 6, 120, true);
  const at = (L, x, y) => L[(y & M) * S + (x & M)];
  const T = {};
  const make = (name, size, mw, mh, bump, fn) => {
    const n = size * size, col = new Uint8Array(n * 4), nor = new Uint8Array(n * 4), orm = new Uint8Array(n * 4), h = new Float32Array(n), o = { r: 0, g: 0, b: 0, h: 0, rough: .8, metal: 0 }, st = S / size;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x; o.metal = 0; fn(x / size, y / size, x * st, y * st, o); h[i] = o.h; col[i * 4] = Math.max(0, Math.min(255, o.r)); col[i * 4 + 1] = Math.max(0, Math.min(255, o.g)); col[i * 4 + 2] = Math.max(0, Math.min(255, o.b)); col[i * 4 + 3] = 255; orm[i * 4 + 1] = Math.max(0, Math.min(1, o.rough)) * 255; orm[i * 4 + 2] = o.metal * 255; orm[i * 4 + 3] = 255; }
    const q = size - 1; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, dx = (h[y * size + (x + 1 & q)] - h[y * size + (x - 1 & q)]) * bump * size / 512, dy = (h[(y + 1 & q) * size + x] - h[(y - 1 & q) * size + x]) * bump * size / 512, l = 1 / Math.hypot(dx, dy, 1); nor[i * 4] = (-dx * l * .5 + .5) * 255; nor[i * 4 + 1] = (-dy * l * .5 + .5) * 255; nor[i * 4 + 2] = (l * .5 + .5) * 255; nor[i * 4 + 3] = 255; }
    const t = (d, srgb) => { const x = new THREE.DataTexture(d, size, size); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.magFilter = THREE.LinearFilter; x.minFilter = THREE.LinearMipmapLinearFilter; x.generateMipmaps = true; x.anisotropy = aniso; if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.repeat.set(1 / mw, 1 / mh); x.needsUpdate = true; return x; };
    const rm = t(orm); T[name] = { map: t(col, true), normalMap: t(nor), roughnessMap: rm, metalnessMap: rm };
  };
  const set = (o, r, g, b, k) => { o.r = r * k; o.g = g * k; o.b = b * k; };
  const dirt = (o, a, r = 38, g = 30, b = 20) => { o.r = mix(o.r, r, a); o.g = mix(o.g, g, a); o.b = mix(o.b, b, a); };
  await tick(.25);
  make('paint', 1024, 4.4, 2.9, 3, (u, v, x, y, o) => { // odlupující se nemocniční nátěr
    const a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), dado = v < .43, line = Math.abs(v - .435) < .007;
    const p = a * .62 + b * .38 + (v < .12 ? .06 : 0) + (v > .9 ? .05 : 0), peel = ss(.565, .58, p), rim = ss(.54, .565, p) * (1 - peel), brick = ss(.68, .7, p);
    if (line) set(o, 40, 44, 38, .9 + f * .3); else if (dado) set(o, 74, 96, 82, .8 + b * .4); else set(o, 164, 158, 136, .75 + b * .4);
    if (peel) { const c = 118 + 50 * f; o.r = mix(o.r, c, peel); o.g = mix(o.g, c * .94, peel); o.b = mix(o.b, c * .84, peel); } if (brick) { const c = .7 + f * .6; o.r = mix(o.r, 98 * c, brick); o.g = mix(o.g, 58 * c, brick); o.b = mix(o.b, 44 * c, brick); }
    o.h = f * .12 + b * .1 + (1 - peel) * .35 + rim * .3 - brick * .2; o.rough = mix(dado ? .42 : .66, .95, peel) + (f - .5) * .2;
    const drip = ss(.52, .75, at(B, x * 3, y >> 4)) * ss(.2, 1, v + (a - .5)), crack = at(K, x, y) > .925 ? 1 : 0;
    dirt(o, drip * .55, 58, 40, 22); dirt(o, ss(.14, 0, v + (b - .5) * .12) * .8 + ss(.9, 1.02, v) * .5); if (crack) { dirt(o, .75, 20, 17, 14); o.h -= .5; } o.rough -= drip * .15; });
  await tick(.38);
  make('tile', 1024, 2.2, 2.9, 7, (u, v, x, y, o) => { // obkladačky
    const nx = 14, ny = 19, tx = u * nx, ty = v * ny, i = tx | 0, j = ty | 0, fx = tx - i, fy = ty - j, e = Math.min(fx, 1 - fx, fy, 1 - fy), r = hs(i, j, 7), miss = r > .955, b = at(B, x, y), f = at(F, x, y), a = at(A, x, y), g = ss(.03, .055, e);
    if (miss || g < .5) { set(o, 92, 88, 78, .55 + f * .6); o.h = f * .15 - (miss ? .3 : 0); o.rough = .95; } else { set(o, 176, 182, 170, .82 + r * .16 + (b - .5) * .25); o.h = .6 * ss(.03, .1, e) + (r - .5) * .12 * fx; o.rough = .14 + b * .25; if (r > .8 && Math.abs(fx - fy + (f - .5) * .5) < .018) { dirt(o, .8); o.h -= .3; } }
    const s = ss(.5, .75, at(B, x * 2, y >> 3)) * ss(.45, .65, a); dirt(o, s * .75, 66, 44, 20); dirt(o, ss(.2, 0, v + (b - .5) * .2) * .65); o.rough += s * .4; });
  await tick(.5);
  make('concrete', 1024, 3, 3, 5, (u, v, x, y, o) => { const a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), wet = ss(.52, .66, a), crk = at(K, x, y) > .93; set(o, 112, 108, 100, .55 + b * .5 + f * .25); o.h = f * .3 + b * .5; o.rough = .92 - wet * .55; dirt(o, wet * .55, 24, 24, 22); if (crk) { dirt(o, .8, 14, 13, 12); o.h -= .6; } if (f > .74) o.h -= .3; });
  await tick(.55);
  make('brick', 1024, 2.4, 2.4, 7, (u, v, x, y, o) => { // režné cihly s vypadanou spárou
    const ny = 28, ty = v * ny, j = ty | 0, tx = u * 10 + (j & 1) * .5, i = Math.floor(tx) % 10, fx = tx - Math.floor(tx), fy = ty - j, a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), e = Math.min(Math.min(fx, 1 - fx) * 2.8, Math.min(fy, 1 - fy)), g = ss(.07, .17, e + (f - .5) * .12), r = hs(i, j, 21), wet = ss(.52, .68, a);
    if (g < .5) { set(o, 96, 90, 78, .5 + f * .6); o.h = f * .2; o.rough = .97; } else { const c = .55 + r * .4 + f * .35; set(o, 124, 66 + r * 14, 48, c); o.h = .55 + f * .22 - (r > .93 ? .4 : 0); o.rough = .9; }
    dirt(o, wet * .6, 26, 24, 20); o.rough -= wet * .45; const sal = ss(.6, .72, b) * .5; o.r = mix(o.r, 150, sal * .5); o.g = mix(o.g, 146, sal * .5); o.b = mix(o.b, 134, sal * .5); });
  make('stone', 1024, 3.2, 3.2, 8, (u, v, x, y, o) => { // hrubě tesané kvádry
    const ny = 7, ty = v * ny, j = ty | 0, tx = u * 5 + (j * .37 % 1), i = Math.floor(tx) % 5, fx = tx - Math.floor(tx), fy = ty - j, a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), e = Math.min(Math.min(fx, 1 - fx) * 1.4, Math.min(fy, 1 - fy)) + (b - .5) * .05, g = ss(.015, .06, e), r = hs(i, j, 33), moss = ss(.55, .7, a) * ss(.4, .6, b), crk = at(K, x, y) > .94;
    set(o, 118, 114, 106, (.42 + r * .28 + b * .4) * (.45 + g * .55)); o.h = g * .7 + b * .35 + f * .14; o.rough = .93 - ss(.6, .75, b) * .35; dirt(o, moss * .7, 40, 48, 26); if (crk) { dirt(o, .7, 16, 15, 13); o.h -= .4; } });
  make('tread', 512, 1, 1, 4, (u, v, x, y, o) => { // rýhovaný plech
    const n = 8, tx = u * n, ty = v * n, i = tx | 0, j = ty | 0, fx = tx - i - .5, fy = ty - j - .5, q = (i + j) & 1, p = q ? fx + fy : fx - fy, w = q ? fx - fy : fx + fy, d = ss(.16, .1, Math.abs(p)) * ss(.62, .5, Math.abs(w)), a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), ru = ss(.5, .6, a * .5 + b * .5); set(o, 108, 110, 110, .55 + b * .35 + d * .2); o.metal = .6; o.rough = .42 + f * .2 - d * .12; o.h = d; const k = .5 + f * .7; o.r = mix(o.r, 92 * k, ru * .8); o.g = mix(o.g, 52 * k, ru * .8); o.b = mix(o.b, 28 * k, ru * .8); o.metal *= 1 - ru * .8; o.rough = mix(o.rough, .92, ru * .8); dirt(o, ss(.6, .75, a) * .7, 14, 12, 9); });
  await tick(.6);
  make('floor', 1024, 2.2, 2.2, 5, (u, v, x, y, o) => { // PVC dlaždice s loužemi
    const n = 6, tx = u * n, ty = v * n, i = tx | 0, j = ty | 0, fx = tx - i, fy = ty - j, e = Math.min(fx, 1 - fx, fy, 1 - fy), r = hs(i, j, 3), a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), dk = (i + j) & 1, wet = ss(.5, .6, a), miss = r > .94;
    if (miss) { set(o, 70, 62, 52, .6 + f * .7); o.rough = .95; o.h = f * .3 - .4; } else { dk ? set(o, 70, 78, 74, .7 + b * .5) : set(o, 142, 136, 118, .7 + b * .45); o.rough = .38 + b * .35; o.h = .3 * ss(.0, .025, e) + f * .06; if (e < .012) dirt(o, .8, 16, 14, 12); }
    dirt(o, ss(.48, .75, b) * .7, 30, 25, 18); dirt(o, wet * .35, 12, 12, 11); o.rough = mix(o.rough, .13 + f * .08, wet); o.h *= 1 - wet * .85; });
  await tick(.7);
  make('ceil', 512, 2.2, 2.2, 5, (u, v, x, y, o) => { const tx = u * 4 % 1, ty = v * 4 % 1, e = Math.min(tx, 1 - tx, ty, 1 - ty), a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), st = ss(.5, .6, a) * (1 - ss(.62, .75, a) * .5); set(o, 128, 124, 110, .7 + f * .4); o.h = (f > .62 ? -.4 : 0) + ss(.02, .05, e) * .5; o.rough = .95; dirt(o, st * .7, 62, 42, 20); if (e < .03) { set(o, 70, 70, 66, .8); o.rough = .5; } if (b > .68) { dirt(o, .85, 10, 9, 8); o.h -= .4; } });
  make('metal', 512, 1.2, 1.2, 5, (u, v, x, y, o) => { const a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), r = ss(.53, .57, a * .55 + b * .45); set(o, 122, 134, 128, .75 + b * .3); o.rough = .36 + f * .2; o.metal = .25; o.h = .4 + f * .05; if (r) { const k = .55 + f * .9; o.r = mix(o.r, 104 * k, r); o.g = mix(o.g, 54 * k, r); o.b = mix(o.b, 26 * k, r); o.h = mix(o.h, f * .5, r); o.rough = mix(o.rough, .95, r); o.metal *= 1 - r; } });
  await tick(.8);
  make('steel', 512, .9, .9, 1, (u, v, x, y, o) => { const l = at(F, x >> 4, y * 3), b = at(B, x, y); set(o, 150, 154, 156, .7 + l * .3); o.metal = .85; o.rough = .24 + l * .2 + ss(.5, .7, b) * .35; o.h = l * .25; dirt(o, ss(.55, .75, b) * .6, 60, 40, 26); });
  make('wood', 512, 1.1, 2.1, 5, (u, v, x, y, o) => { const w = at(F, x * 2, y >> 3), a = at(A, x, y), b = at(B, x, y), r = Math.sin((u * 9 + a * 5) * 6.28) * .5 + .5; set(o, 96, 70, 46, .5 + w * .5 + r * .18); o.rough = .55 + w * .3; o.h = w * .5; const p = ss(.55, .58, b); if (p < 1) { const c = .8 + a * .3; o.r = mix(118 * c, o.r, p); o.g = mix(126 * c, o.g, p); o.b = mix(112 * c, o.b, p); o.h = mix(.7, o.h, p); o.rough = mix(.5, .85, p); } dirt(o, ss(.25, 0, v) * .5); });
  make('cloth', 512, .9, .9, 4, (u, v, x, y, o) => { const a = at(A, x, y), b = at(B, x, y), f = at(F, x, y), wv = (Math.sin(u * 900) + Math.sin(v * 900)) * .06; set(o, 156, 148, 126, .7 + b * .35 + wv); o.h = b * 1.2 + wv; o.rough = .97; dirt(o, ss(.5, .66, a) * .75, 74, 48, 26); dirt(o, ss(.62, .7, b) * .7, 52, 14, 9); });
  await tick(.9);
  // krvavé dekály
  T.blood = [0, 1, 2, 3].map(k => { const n = 256, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * 2 - 1, v = y / n * 2 - 1, i = (y * n + x) * 4, nn = at(A, x * 2 + k * 260, y * 2 + k * 97), f = at(B, x * 3 + k * 200, y * 3), rad = Math.hypot(u, v); let m = ss(.48, .56, nn * .7 + f * .45 - rad * .55 + (k === 3 ? .0 : .1)); if (k > 1) m = Math.max(m, ss(.56, .62, at(B, x * 3 + k * 70, y >> 2)) * ss(.95, .3, Math.abs(u) + (v > 0 ? v : -v * .6)) * (v < .1 ? 1 : 0)); m *= ss(1, .8, rad); const c = .6 + f * .6; d[i] = 72 * c; d[i + 1] = 7 * c; d[i + 2] = 5 * c; d[i + 3] = m * 235; } const t = new THREE.DataTexture(d, n, n); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; });
  // maska svítilny – nerovnoměrné prstence a prach na čočce
  { const n = 256, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.hypot(x / n * 2 - 1, y / n * 2 - 1), f = at(B, x * 2, y * 2), v = (Math.exp(-r * r * 9) * .75 + .3 * ss(1, .55, r) + .13 * Math.exp(-((r - .62) ** 2) * 220) + .07 * Math.exp(-((r - .4) ** 2) * 300)) * (.82 + f * .3) * ss(1, .86, r), i = (y * n + x) * 4; d[i] = Math.min(255, v * 255); d[i + 1] = Math.min(255, v * 247); d[i + 2] = Math.min(255, v * 228); d[i + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; T.cookie = t; }
  await tick(1); return T;
}
