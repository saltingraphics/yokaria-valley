// Desenha o chão de Kazemori numa linha separada, sem travar o jogo: altura, caminhos, grama, cores e os blocos do terreno.
import { KX, KSPAN, KHG, KW, KP, KB, KBK, kpath, kpesos, karroz, montaKaze } from './kaze.js';
import { noise, fbm, ss } from './ruido.js';
const F = new Float32Array(1), I = new Uint32Array(F.buffer), half = v => { F[0] = v; const x = I[0], s = x >>> 16 & 0x8000, e = (x >>> 23 & 255) - 112, m = x >>> 13 & 0x3ff; return e <= 0 ? s : e > 30 ? s | 0x7bff : s | e << 10 | m; };
const lin = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
export function obra({ N, C, n, M }, aviso) {
  montaKaze(); const SZ = KSPAN, HT = new Float32Array(N * N), d = new Uint16Array(N * N * 4), V = KP.kvila, GR = KBK.map(k => KB[k].g), CR = KBK.map(k => lin(KB[k].c));
  for (let j = 0; j < N; j++) { if (aviso && j % 96 === 0) aviso(j / N * .8); for (let i = 0; i < N; i++) {
    const x = KX + (i + .5) / N * SZ - SZ / 2, z = (j + .5) / N * SZ - SZ / 2, k = j * N + i, K = k * 4, y = KHG(x, z); HT[k] = y; d[K] = half(y); if (y < KW - .4) continue; const u = x - KX, pd = kpath(x, z), n5 = noise(x * .5, z * .5) - .5, dv = Math.hypot(u - V.x, z - V.z);
    let p = 1 - ss(1.9, 3.1, pd), rock = 0, g = 0, a = 0; if (dv < 90) { rock = Math.max((1 - ss(4.2, 5, pd + n5)) * (1 - ss(76, 84, dv)), 1 - ss(12, 13.4, Math.hypot(u, z - 838) + n5)); p = Math.max(p * (1 - rock), (1 - ss(60, 76, dv + n5 * 8)) * .4); }
    for (const [q, r] of [['kcast', 34], ['kteng', 15], ['konsen', 13], ['kilha', 13], ['kbuda', 16]]) { const e = Math.hypot(u - KP[q].x, z - KP[q].z); if (e < r + 4) { rock = Math.max(rock, 1 - ss(r - 1, r + 1, e + n5 * 2)); p *= 1 - rock; } }
    for (const [q, r] of [['kbat', 26], ['kdrag', 28], ['kclar', 15], ['kalde', 14]]) { const e = Math.hypot(u - KP[q].x, z - KP[q].z); if (e < r + 9) p = Math.max(p, (1 - ss(r - 6, r + 5, e + n5 * 7)) * .6); }
    const w = kpesos(x, z); let gb = 0; for (let q = 0; q < w.length; q++) gb += w[q] * GR[q]; g = (1 - p) * (1 - rock) * ss(KW + .3, KW + 1.3, y) * gb * (.35 + .65 * ss(.34, .5, fbm(x * .09 + 3, z * .09)));
    if (karroz(x, z, y)) { a = 2; g = .8; } else if (rock > .5) a = 1; else if (w[6] > .55 && noise(x * .05, z * .05) > .5 && p < .1) g = 1.5; // lírios-aranha onde houve batalha
    d[K + 1] = half(p); d[K + 2] = half(g); d[K + 3] = half(a);
  } }
  const b = new Uint8Array(M * M * 4); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = KX + (i + .5) / M * SZ - SZ / 2, z = (j + .5) / M * SZ - SZ / 2, w = kpesos(x, z), o = (j * M + i) * 4; const v = .86 + .28 * noise(x * .021 + 4, z * .021); for (let c = 0; c < 3; c++) { let s = 0; for (let q = 0; q < w.length; q++) s += w[q] * CR[q][c]; b[o + c] = Math.min(255, Math.sqrt(s * (w[7] > .5 ? 1 : v)) * 255); } b[o + 3] = 255; }
  const hAt = (x, z) => { let u = ((x - KX) / SZ + .5) * N - .5, v = (z / SZ + .5) * N - .5; u = Math.max(0, Math.min(N - 1.001, u)); v = Math.max(0, Math.min(N - 1.001, v)); const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i; return (HT[k] * (1 - f) + HT[k + 1] * f) * (1 - g) + (HT[k + N] * (1 - f) + HT[k + N + 1] * f) * g; };
  const L = SZ / C, st = L / n, B = []; for (let u = 0; u < C; u++) { if (aviso && u % 6 === 0) aviso(.8 + u / C * .2); for (let v = 0; v < C; v++) { const P = new Float32Array((n + 1) ** 2 * 3), Q = new Float32Array(P.length); let k = 0, top = -9; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++, k += 3) { const x = KX + u * L + i * st - SZ / 2, z = v * L + j * st - SZ / 2, dx = hAt(x - st, z) - hAt(x + st, z), dz = hAt(x, z - st) - hAt(x, z + st), l = Math.hypot(dx, dz, 2 * st), y = hAt(x, z); P[k] = x; P[k + 1] = y; P[k + 2] = z; Q[k] = dx / l; Q[k + 1] = 2 * st / l; Q[k + 2] = dz / l; if (y > top) top = y; } if (top > -4.4) B.push([P, Q]); } }
  return { d, b, B, N, M, n };
}
if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof Deno === 'undefined') onmessage = e => { const o = obra(e.data, v => postMessage({ v })); postMessage({ o }, [o.d.buffer, o.b.buffer, ...o.B.flatMap(q => [q[0].buffer, q[1].buffer])]); };
