// A Ilha do Santuário: relevo, ponte de pedra, escadaria, colisões e bandos. Sem nada de tela. Entra no mapa só depois do sorteio, para o resto do mundo não mudar de lugar.
// Tudo é medido a partir do centro: o primeiro número é o lado, o segundo é a frente (o caminho que vai para a costa).
import { noise, ss } from './ruido.js';
export const SI = { x: 236, z: 186, a: Math.atan2(-.74, -.673), r: 52, on: 0, n: 'Ilha do Santuário' };
const s = Math.sin(SI.a), c = Math.cos(SI.a), hyp = Math.hypot;
export const siW = (u, v) => [SI.x + u * c + v * s, SI.z - u * s + v * c], siL = (x, z) => { x -= SI.x; z -= SI.z; return [x * c - z * s, x * s + z * c]; };
export const MORRO = { v: -21, r: 18, y: 15 }, PRACA = { v: 34, r: 15.5 }, BASE = 1.2, ESC = { w: 4.6, z0: 21, z1: -5 }, POR = [0, -14], PTE = { w: 3, a: 45, b: 105 };
// Altura da escadaria: dois lances com um patamar no meio
export const degrau = v => v > 21 ? BASE : v > 10 ? BASE + (21 - v) / 11 * 6.6 : v > 6 ? 7.8 : v > -5 ? 7.8 + (6 - v) / 11 * 7.2 : MORRO.y;
const longe = (x, z) => { const d2 = (x - SI.x) ** 2 + (z - SI.z) ** 2; return d2 > 112 * 112; };
export const naSant = (x, z, f = 4) => SI.on && (x - SI.x) ** 2 + (z - SI.z) ** 2 < (SI.r + f) ** 2;
export const naPedra = (x, z) => { if (!SI.on || longe(x, z)) return false; const [u, v] = siL(x, z); return Math.abs(u) < PTE.w + 2 && v > PTE.a - 4 && v < PTE.b; };
export function siH(x, z, h) {
  if (longe(x, z)) return h; const [u, v] = siL(x, z), d = hyp(u, v), a = Math.abs(u);
  if (d < SI.r + 14) {
    const n = (noise(x * .07 + 9, z * .07 + 4) - .5) * 9, k = 1 - ss(SI.r - 8, SI.r + 5, d + n * ss(28, 44, d)); if (k > 0) {
      const pr = 1 - ss(PRACA.r, PRACA.r + 7, hyp(u, v - PRACA.v)); let y = BASE + (noise(x * .09 + 2, z * .09 + 7) - .4) * 2.4 * (1 - pr) * ss(4, 9, a + Math.max(0, 20 - v) * .3);
      const dh = hyp(u, v - MORRO.v) + (noise(x * .3, z * .3) - .5) * 1.4, t = 1 - ss(MORRO.r + .6, MORRO.r + 5, dh); if (t > 0) y += (MORRO.y - y) * t;
      if (v < 22 && v > -8 && a < 9) { const e = degrau(v) - (v < 21.3 && v > -6.6 ? v < -1 ? .85 : .6 : 0), q = 1 - ss(ESC.w + .5, ESC.w + 2.4, a); y += (Math.max(e, v < -6.6 ? y : e) - y) * q; }
      h = h * (1 - k) + y * k;
    }
  }
  if (a < PTE.w + 2 && v > PTE.a - 5 && v < PTE.b + 6) { const q = (1 - ss(PTE.w, PTE.w + 1.3, a)) * ss(PTE.a - 5, PTE.a, v) * (1 - ss(PTE.b - 8, PTE.b + 6, v)), y = BASE + .25 * Math.sin(Math.max(0, Math.min(1, (v - PTE.a) / (PTE.b - PTE.a))) * Math.PI) * 4 - .3; h += (Math.max(y, h) - h) * q; }
  return h;
}
// Onde se pisa: o topo dos degraus e das lajes, um pouco acima do chão desenhado
export function siPiso(x, z) { if (longe(x, z)) return null; const [u, v] = siL(x, z), a = Math.abs(u); if (a < ESC.w + .3 && v < 21.2 && v > -9) return degrau(v) + .06; return null; }
// Chão de pedra: praça, avenida, escada, alto do morro e a ponte. 1 é pedra lisa
export function siPedra(x, z) {
  if (!SI.on || longe(x, z)) return 0; const [u, v] = siL(x, z), a = Math.abs(u), n = (noise(x * .6, z * .6) - .5) * 1.6;
  if (hyp(u, v - PRACA.v) + n < PRACA.r - .5 || a < 5.4 && v < 22 && v > -6 || hyp(u, v - MORRO.v) + n < MORRO.r - 2.4 || a < PTE.w + .6 && v > PTE.a - 6 && v < PTE.b - 1) return 1; return 0;
}
// Trilhas de terra: da costa até a ponte e em volta da praça
const TR = [[[122, 121], [140, 122.500], siW(0, 104)], [siW(-14, 32), siW(-27, 22), siW(-34, 4), siW(-32, -14)], [siW(14, 32), siW(27, 22), siW(34, 4), siW(32, -14)]];
export function siPath(x, z, m) { if (longe(x, z) && hyp(x - 140, z - 122) > 30) return m; let d = 99; for (const L of TR) for (let i = 0; i < L.length - 1; i++) { const [ax, az] = L[i], dx = L[i + 1][0] - ax, dz = L[i + 1][1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); d = Math.min(d, hyp(x - ax - dx * t, z - az - dz * t)); } return Math.min(m, d + (noise(x * .35, z * .35) - .5) * 1.6); }
// As quatro estátuas da praça, uma por provação
export const ESTAT = [[-10.5, 42, .55], [10.5, 42, -.55], [-11.5, 27.500, .8], [11.5, 27.500, -.8]].map(([u, v, g], i) => { const [x, z] = siW(u, v); return { x, z, u, v, a: SI.a + g, g, i }; });
export const POSTES = [[-4.4, 48], [4.4, 48], [-4.4, 62], [4.4, 62], [-4.4, 76], [4.4, 76], [-4.4, 90], [4.4, 90], [-6.6, 21.5], [6.6, 21.5], [-6.4, -6.5], [6.4, -6.5]];
// O que barra o passo: beira do morro, guarda-corpo da escada, corpo do templo e pés das estátuas
export const SICOL = (() => {
  const L = [], p = (u, v, cr, h = 1) => { const [x, z] = siW(u, v); L.push({ k: 'c', x, z, cr, h, sn: 1 }); };
  for (let i = 0; i < 52; i++) { const a = i / 52 * 6.2832, u = Math.sin(a) * 20.5, v = MORRO.v + Math.cos(a) * 20.5; if (Math.abs(u) < 6.6 && v > MORRO.v) continue; p(u, v, 2.1); }
  for (const e of [-1, 1]) for (let v = 20.6; v > -3.6; v -= 1.3) p(e * 5.75, v, .95);
  for (const e of [-1, 1]) for (let v = 48; v < 98; v += 1.1) p(e * 3.75, v, .62);
  const [gu, gv] = POR; for (const [u, v, cr] of [[-2.5, -.5, 1], [2.5, -.5, 1], [0, -1.9, 1.5], [-3.5, .2, .6], [3.500, .2, .6], [-3.3, 1.7, .5], [3.3, 1.7, .5]]) p(gu + u, gv + v, cr, 7);
  for (const u of [-5.2, -2.6, 0, 2.6, 5.2]) for (let v = -3.6; v > -18.5; v -= 2.5) if (Math.abs(u) > 4 || v < -15 || v > -5) p(gu + u, gv + v, 1.75, 9);
  for (const e of ESTAT) L.push({ k: 'c', x: e.x, z: e.z, cr: 2.35, h: 10, sn: 1 });
  for (const [u, v] of POSTES) if (Math.abs(u) > 6 || v < 21) p(u, v, .45, 4);
  return L;
})();
// [monstro, lado, frente, raio, quantos, nível]
const CAMPO = [['sentin', -28, 24, 6, 4, 39], ['sentin', 28, 24, 6, 4, 40], ['arauto', -36, 6, 5, 3, 42], ['sentin', 36, 6, 6, 4, 43], ['sentin', -34, -16, 5, 4, 45], ['arauto', 34, -16, 5, 3, 46]];
// Árvores e pedras da ilha: sempre nos mesmos lugares
export const SIOBJ = (() => { const L = [], f = i => { const q = Math.sin(i * 91.7) * 4375.5; return q - Math.floor(q); }; for (let i = 0; i < 150; i++) { const a = f(i) * 6.283, d = 24 + Math.sqrt(f(i + 300)) * 22, u = Math.sin(a) * d, v = Math.cos(a) * d; if (Math.abs(u) < 17 && v > -4 || hyp(u, v - MORRO.v) < 26 || hyp(u, v) > 45 || L.some(o => hyp(o.u - u, o.v - v) < 5.500) || CAMPO.some(([, b, w]) => hyp(b - u, w - v) < 6)) continue; const [x, z] = siW(u, v), k = f(i + 50); L.push({ k: k < .42 ? 'pinho' : k < .7 ? 'cereja' : 'pedra', x, z, u, v, a: k * 40, s: k < .7 ? .95 + f(i + 9) * .4 : .8 + f(i + 9) * .8, cr: k < .7 ? .55 : .8 + f(i + 9) * .6 }); } return L; })();
export const SICAMP = CAMPO.map(([k, u, v, r, n, lv]) => { const [x, z] = siW(u, v); return { k, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, r, n, lv }; });
export const SIWAY = (() => { const [x, z] = siW(7, 47.2); return { x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, n: SI.n }; })();
export const SIPORTA = (() => { const [x, z] = siW(...POR); return { x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, a: SI.a }; })();
