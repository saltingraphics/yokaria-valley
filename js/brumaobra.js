// Desenha o chão da Ilha da Bruma numa linha separada, sem travar o jogo: altura, trilhas, grama, as duas cores (apagada e viva) e os blocos do terreno.
import { BX, BZ, BCX, BSPAN, BHG, trilhaB, PRACA, SITIOS, SITK, AX, AZ } from './bruma.js';
import { noise, fbm, ss } from './ruido.js';
const F = new Float32Array(1), I = new Uint32Array(F.buffer), half = v => { F[0] = v; const x = I[0], s = x >>> 16 & 0x8000, e = (x >>> 23 & 255) - 112, m = x >>> 13 & 0x3ff; return e <= 0 ? s : e > 30 ? s | 0x7bff : s | e << 10 | m; }, hyp = Math.hypot, WA = -1.05;
const lin = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const MORTA = [lin('#7d8560'), lin('#66724f'), lin('#8a7f5c')], VIVA = [lin('#7fb24a'), lin('#5c9a45'), lin('#a4bf55')], SOMBRIA = [lin('#41604a'), lin('#2f4d44'), lin('#57683f')], HORTA = [lin('#7fa348'), lin('#658f42'), lin('#93a84c')];
export function obra({ N, C, n, M }, aviso) {
  const SZ = BSPAN, HT = new Float32Array(N * N), d = new Uint16Array(N * N * 4), at = (i, q) => (i + .5) / N * SZ - SZ / 2 + q;
  for (let j = 0; j < N; j++) { if (aviso && j % 64 === 0) aviso(j / N * .8); for (let i = 0; i < N; i++) {
    const x = at(i, BCX), z = at(j, BZ), k = j * N + i, K = k * 4, y = BHG(x, z); HT[k] = y; d[K] = half(y); if (y < WA - .5) continue; const u = x - BX, v = z - BZ, pd = trilhaB(u, v), n5 = noise(x * .5, z * .5) - .5, as = u < -166, hr = hyp(u - AX, v - AZ);
    let p = 1 - ss(1.7, 3, pd), rock = 1 - ss(PRACA[2] - .8, PRACA[2] + .5, hyp(u - PRACA[0], v - PRACA[1]) + n5); if (!as) for (const s of SITK) { const o = SITIOS[s], e = hyp(u - o.u, v - o.v); if (e < o.r + 5) p = Math.max(p, (1 - ss(o.r - 1, o.r + 4, e + n5 * 5)) * (s === 'mansao' ? .3 : .62)); if (s === 'mansao') rock = Math.max(rock, (1 - ss(3.4, 4.2, Math.abs(u) + n5)) * ss(-90, -88, v) * (1 - ss(-60, -58, v))); }
    p *= 1 - rock; let g = (1 - p) * (1 - rock) * ss(WA + .5, WA + 1.5, y) * (.4 + .6 * ss(.32, .5, fbm(x * .09 + 3, z * .09))); if (as) g = hr < 34 ? g * .45 : g * 1.25;
    d[K + 1] = half(p); d[K + 2] = half(Math.min(1.1, g)); d[K + 3] = half(rock > .5 ? 1 : 0);
  } }
  const b = new Uint8Array(M * M * 4), b2 = new Uint8Array(M * M * 4); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const x = (i + .5) / M * SZ - SZ / 2 + BCX, z = (j + .5) / M * SZ - SZ / 2 + BZ, u = x - BX, v = z - BZ, o = (j * M + i) * 4, q = ss(.35, .65, fbm(x * .018 + 4, z * .018 + 2)), w = ss(.55, .75, noise(x * .05 + 9, z * .05)), as = 1 - ss(-172, -160, u + (noise(x * .08, z * .08) - .5) * 10), hr = 1 - ss(30, 42, hyp(u - AX, v - AZ)), sh = .88 + .24 * noise(x * .03, z * .03 + 6);
    const tom = L => mix(mix(L[0], L[1], q), L[2], w * .7), so = mix(tom(SOMBRIA), tom(HORTA), hr), A = mix(tom(MORTA), so, as), B = mix(tom(VIVA), so, as); for (let c = 0; c < 3; c++) { b[o + c] = Math.min(255, Math.sqrt(A[c] * sh) * 255); b2[o + c] = Math.min(255, Math.sqrt(B[c] * sh) * 255); } b[o + 3] = b2[o + 3] = 255;
  }
  const hAt = (x, z) => { let u = ((x - BCX) / SZ + .5) * N - .5, v = ((z - BZ) / SZ + .5) * N - .5; u = Math.max(0, Math.min(N - 1.001, u)); v = Math.max(0, Math.min(N - 1.001, v)); const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i; return (HT[k] * (1 - f) + HT[k + 1] * f) * (1 - g) + (HT[k + N] * (1 - f) + HT[k + N + 1] * f) * g; };
  const L = SZ / C, st = L / n, B = []; for (let u = 0; u < C; u++) { if (aviso && u % 4 === 0) aviso(.8 + u / C * .2); for (let v = 0; v < C; v++) { const P = new Float32Array((n + 1) ** 2 * 3), Q = new Float32Array(P.length); let k = 0, top = -9; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++, k += 3) { const x = BCX + u * L + i * st - SZ / 2, z = BZ + v * L + j * st - SZ / 2, dx = hAt(x - st, z) - hAt(x + st, z), dz = hAt(x, z - st) - hAt(x, z + st), l = hyp(dx, dz, 2 * st), y = hAt(x, z); P[k] = x; P[k + 1] = y; P[k + 2] = z; Q[k] = dx / l; Q[k + 1] = 2 * st / l; Q[k + 2] = dz / l; if (y > top) top = y; } if (top > -6.5) B.push([P, Q]); } }
  return { d, b, b2, B, N, M, n };
}
if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof Deno === 'undefined') onmessage = e => { const o = obra(e.data, v => postMessage({ v })); postMessage({ o }, [o.d.buffer, o.b.buffer, o.b2.buffer, ...o.B.flatMap(q => [q[0].buffer, q[1].buffer])]); };
