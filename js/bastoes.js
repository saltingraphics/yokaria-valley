// Cajado de guerra do Mago: bastão de duas pontas, feito para bater. A mão fica no meio (y = 0) e as pontas em ±.92.
import * as T from 'three'; import { Kit, mesh, TM } from './mats.js';
const S = Math.sin, K = Math.cos, PI = Math.PI, hex = (c, k, b = '#ffffff') => '#' + new T.Color(c).lerp(new T.Color(b), k).getHexString();
// madeira, metal, faixa, energia de cima, energia de baixo
const TIPOS = [['#6d4a2f', '#8d97a3', '#a8402f', '#ffb45a', '#ffb45a'], ['#4d3a5c', '#c69a4c', '#2f6f8f', '#8fdcff', '#8fdcff'], ['#27453f', '#d8b066', '#c2503a', '#ff9a4c', '#8fdcff'], ['#2a2850', '#e2c27a', '#7a3fb0', '#8fdcff', '#d49bff'], ['#241a38', '#ffd98a', '#d8463f', '#ff8a4c', '#a9b8ff']];
const feitos = new Map();
function molde(r) {
  if (feitos.has(r)) return feitos.get(r); const [W, M, X, A, B] = TIPOS[r], k = new Kit(1), g = new Kit(1), m = [hex(M, .55, '#000000'), hex(M, .2)];
  k.cyl(.027, .027, 1.46, [hex(W, .35, '#000000'), hex(W, .12)], [0, 0, 0], undefined, 12);
  for (let i = 0; i < 9; i++) k.tor(.029, .0065, i % 2 ? X : hex(X, .3), [0, -.2 + i * .05, 0], [PI / 2, 0, .3], 12); for (const y of [-.25, .25]) k.cyl(.038, .038, .035, m, [0, y, 0], undefined, 12);
  for (const s of [1, -1]) {
    const c = s > 0 ? A : B, y = q => s * q, rx = s > 0 ? 0 : PI; k.cyl(.043, .034, .3, m, [0, y(.68), 0], [rx, 0, 0], 12); for (const q of [.55, .68, .81]) k.tor(.043, .011, hex(M, .25), [0, y(q), 0], [PI / 2, 0, 0], 14);
    if (r === 0) { k.cyl(.03, .05, .1, m, [0, y(.87), 0], [rx, 0, 0], 8); g.tor(.046, .007, [c, '#ffffff'], [0, y(.745), 0], [PI / 2, 0, 0], 14); continue; }
    g.gem(.06 + r * .006, [c, '#ffffff'], [0, y(.95), 0], [.8, 1.55, .8]); g.tor(.047, .007, c, [0, y(.745), 0], [PI / 2, 0, 0], 16);
    const n = r > 2 ? 4 : 3; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + (s > 0 ? 0 : .5); k.ext([[0, 0], [.045, .06], [.05, .15], [.012, .23], [.024, .13], [0, .06]], .016, m, [S(a) * .03, y(.8), K(a) * .03], [rx, a - PI / 2, 0, 'YXZ'], [1, 1 + r * .08, 1], .003); }
    if (r > 1) for (const d of [0, PI]) k.gem(.035, hex(M, .3), [S(d + PI / 2) * .05, y(.61), 0], [.5, 1.5, .5], [0, 0, s * (d ? -.7 : .7)]);
    if (r > 2) g.tor(.115, .0085, [c, '#ffffff'], [0, y(.95), 0], [1.25, 0, 0], 26); if (r > 3) { g.tor(.15, .006, c, [0, y(.95), 0], [1.9, .5, 0], 28); for (let i = 0; i < 5; i++) g.gem(.017, '#fff3cc', [S(i * 1.257) * .15, y(.95) + K(i * 2.5) * .04, K(i * 1.257) * .15], [.7, 1.6, .7]); }
  }
  const o = [k.geo(), g.geo()]; feitos.set(r, o); return o;
}
export const coresBastao = r => { const t = TIPOS[Math.min(4, Math.max(0, r | 0))]; return [t[3], t[4]]; };
export function bastao(r) { const [a, b] = molde(Math.min(4, Math.max(0, r | 0))), g = new T.Group(), e = new T.Mesh(b, new T.MeshBasicMaterial({ vertexColors: true })); g.add(mesh(a, TM.metal), e); g.glow = e; return g; }
