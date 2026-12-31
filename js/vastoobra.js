// Desenha o chão das Terras Vastas fora da linha do jogo: altura, caminhos, grama e cores. Cada ajudante faz uma faixa.
import './terrain.js';
import { VX, VSPAN, VW, VHG, WB, WBK, WP, LUGARES, ARENA, VULC, GOLFO, praca, lugarEm, vcam, vpesos, vlava, vrio } from './vasto.js';
import { noise, fbm, ss } from './ruido.js';
const F = new Float32Array(1), I = new Uint32Array(F.buffer), half = v => { F[0] = v; const x = I[0], s = x >>> 16 & 0x8000, e = (x >>> 23 & 255) - 112, m = x >>> 13 & 0x3ff; return e <= 0 ? s : e > 30 ? s | 0x7bff : s | e << 10 | m; };
const lin = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), hyp = Math.hypot;
// chão dentro das muralhas, por povo
const CH = { hum: ['#b9ad8c', .25], ped: ['#a59c86', .3], des: ['#e0bd80', 0], vap: ['#8f7f72', 0], sel: ['#6f6a3a', .55], vul: ['#4a383a', 0], fad: ['#7fb884', .75] };
export function faixa({ N, M, a, b }, av) { // linhas de a até b, de 0 a 1
  const SZ = VSPAN, j0 = Math.round(N * a), j1 = Math.round(N * b), H = new Float32Array((j1 - j0) * N), d = new Uint16Array(H.length * 4), GR = WBK.map(k => WB[k].g), CR = WBK.map(k => lin(WB[k].c)), CL = {}; for (const k in CH) CL[k] = lin(CH[k][0]);
  for (let j = j0; j < j1; j++) { if (av && j % 48 === 0) av((j - j0) / (j1 - j0)); for (let i = 0; i < N; i++) {
    const u = (i + .5) / N * SZ - SZ / 2, z = (j + .5) / N * SZ - SZ / 2, x = VX + u, k = (j - j0) * N + i, K = k * 4, R = hyp(u, z); if (R > 1995) { H[k] = -6; d[K] = half(-6); continue; } const y = VHG(x, z); H[k] = y; d[K] = half(y); if (y < VW - .4 || R < 300) continue;
    const n5 = noise(x * .5, z * .5) - .5, pd = vcam(u, z) + (noise(x * .35, z * .35) - .5) * 1.4, w = vpesos(u, z), p0 = lugarEm(u, z, 8); let gb = 0; for (let q = 0; q < w.length; q++) gb += w[q] * GR[q]; let p = 1 - ss(2.1, 3.6, pd), rock = 0, a2 = 0;
    if (p0) { const e = hyp(u - p0.x, z - p0.z), m = 1 - ss(p0.r - 4, p0.r + 6, e + n5 * 5); if (!p0.al) { rock = Math.max((1 - ss(3.4, 4.6, pd + n5)) * m, 1 - ss(praca(p0) - .5, praca(p0) + 1, e + n5)); if (p0.e === 'sel' || p0.e === 'fad' || p0.e === 'des') rock *= p0.rei ? .8 : .3; } p = Math.max(p * (1 - rock), m * (1 - rock) * .34); gb = gb * (1 - m) + CH[p0.e][1] * m; if (p0.k === 'xhum') { const q = hyp(x - ARENA.x, z - ARENA.z); if (q < 27.5) { rock = 0; p = 1; gb = 0; } else if (q < 41) rock = 1; } }
    if (hyp(u - VULC.x, z - VULC.z) < VULC.r) gb = 0; const g = (1 - p) * (1 - rock) * ss(VW + .4, VW + 1.4, y) * gb * (.35 + .65 * ss(.34, .5, fbm(x * .09 + 3, z * .09)));
    if (rock > .5) a2 = 1; else if (p < .1 && (w[2] > .55 || w[9] > .6) && noise(x * .045, z * .045) > .62) a2 = 1.5;
    d[K + 1] = half(p * (w[8] > .6 && !p0 ? .5 : 1)); d[K + 2] = half(g); d[K + 3] = half(a2);
  } }
  const m0 = Math.round(M * a), m1 = Math.round(M * b), B = new Uint8Array((m1 - m0) * M * 4), LB = lin('#1c1416'), LQ = lin('#7a2a18'), AG = lin('#8fae5a');
  for (let j = m0; j < m1; j++) for (let i = 0; i < M; i++) { const u = (i + .5) / M * SZ - SZ / 2, z = (j + .5) / M * SZ - SZ / 2, w = vpesos(u, z), o = ((j - m0) * M + i) * 4, p0 = lugarEm(u, z, 6), v = .84 + .3 * noise(u * .021 + 4, z * .021) + .1 * (noise(u * .11, z * .11) - .5), la = w[5] > .2 ? 1 - ss(2, 13, vlava(u, z)) : 0, V = 1 - ss(20, VULC.r * .8, hyp(u - VULC.x, z - VULC.z)), rd = (w[0] + w[7] + w[1]) * (1 - ss(3, 17, vrio(u, z))); for (let c = 0; c < 3; c++) { let s = 0; for (let q = 0; q < w.length; q++) s += w[q] * CR[q][c]; if (rd > 0) s += (AG[c] - s) * rd * .7; if (V > 0) s += (LB[c] - s) * V * .8; if (la > 0) s += (LQ[c] - s) * la * .75; if (p0) s += (CL[p0.e][c] - s) * (1 - ss(p0.r - 6, p0.r + 5, hyp(u - p0.x, z - p0.z))); B[o + c] = Math.min(255, Math.sqrt(s * v) * 255); } B[o + 3] = 255; }
  return { H, d, B, j0, m0 };
}
if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof Deno === 'undefined' && typeof process === 'undefined') onmessage = e => { const o = faixa(e.data, v => postMessage({ v })); postMessage({ o }, [o.H.buffer, o.d.buffer, o.B.buffer]); };
