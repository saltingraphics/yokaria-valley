// O lado novo da Vila de Lumiar: rua, pracinha, três casas e a Taverna do Quitute. Só números: a simulação também usa. (Claude 1, 02/01/2027)
const hyp = Math.hypot, S = Math.sin, K = Math.cos;
export const VN = { x: -29, z: 54, r: 17, y: .2 }, TAV = { k: 'taverna', x: -37.4, z: 49, a: Math.PI / 2 }, PRACA = [-26.5, 50.5, 5.6];
// Do canto da taverna para o mundo: x para o lado, z para a frente
export const naTav = (x, z) => [TAV.x + x * K(TAV.a) + z * S(TAV.a), TAV.z - x * S(TAV.a) + z * K(TAV.a)];
const [cx, cz] = naTav(1.5, 4.7); export const QUITUTE = { n: 'Quitute', r: 'Cozinheiro da taverna', x: cx, z: cz, a: Math.PI / 2 };
const RUAS = [[0, 46, -14, 47], [-14, 47, -27, 49.4], [-27, 52, -30.5, 59], [-25, 52, -21.4, 56], [-29, 53, -37, 57]];
export const perto = (x, z) => x < -8 && hyp(x - VN.x, z - VN.z) < VN.r + 9;
export const naVN = (x, z) => hyp(x - VN.x, z - VN.z) < VN.r;
// Distância até a rua nova, no mesmo jeito dos caminhos antigos
export function rua(x, z, m) { if (x > 1 || x < -48 || z < 34 || z > 74) return m; for (const [a, b, c, d] of RUAS) { const u = c - a, v = d - b; let t = ((x - a) * u + (z - b) * v) / (u * u + v * v); t = t < 0 ? 0 : t > 1 ? 1 : t; m = Math.min(m, hyp(x - a - u * t, z - b - v * t)); } m = Math.min(m, Math.max(0, hyp(x - PRACA[0], z - PRACA[1]) - PRACA[2] + 1.6)); const X = Math.max(0, Math.abs(z - TAV.z) - 5), Z = Math.max(0, Math.abs(x - TAV.x - 4.2) - 2.6); return Math.min(m, hyp(X, Z) + .6); }
export const plano = (x, z, h) => { const d = hyp(x - VN.x, z - VN.z); if (d >= VN.r + 5) return h; let t = Math.max(0, Math.min(1, (d - VN.r + 4) / 9)); t = t * t * (3 - 2 * t); return h * t + VN.y * (1 - t); };
const o = (k, x, z, cr, a = 0, q = {}) => ({ k, x, z, a, s: 1, cr, vn: 1, ...q }), T = (x, z, cr, h = 1.2) => { const [X, Z] = naTav(x, z); return o('c', X, Z, cr, 0, { h }); };
export const MESAS = [[-3.6, 6.3], [-6.9, 3.4]], CALDT = [4.1, 5], VOBJ = [
  { ...TAV, s: 1, cr: 0, vn: 1 }, ...[-3, -1, 1, 3].flatMap(x => [T(x, -1.5, 1.7, 9.5), T(x, 1.4, 1.7, 9.5)]), T(CALDT[0], CALDT[1], .8), T(-4.9, 3.6, .45), ...MESAS.map(([x, z]) => T(x, z, 1)),
  o('casa', -30.6, 64.6, 4.1, 3.02, { v: 1, ea: 1 }), o('casa', -19.4, 61, 4.1, -2.45, { v: 2, ea: 1 }), o('casa', -42.2, 60.2, 4.1, 2.1, { v: 0, ea: 1 }),
  o('lampiao', -11.5, 48.9, .3), o('lampiao', -18.6, 45.6, .3), o('lampiao', -31.3, 44.2, .3), o('lampiao', -31.2, 55.6, .3), o('lampiao', -22, 54.4, .3),
  o('cereja', -26.3, 52.6, .75, 1), o('cereja', -35.6, 65.9, .55, 2), o('carvalho', -24.4, 66.6, .55, 3), o('cereja', -40.6, 41.2, .55, 4), o('carvalho', -44.4, 52.6, .55, 5),
  o('banca', -23.4, 45.2, 1.5, .1), o('c', -21, 51.6, .9, 0, { h: 1.6 }), // poço
];
const LIMPA = /^(carvalho|pinho|cereja|pedra|seca)$/;
// Tira as árvores e pedras que ficariam dentro da vila e põe as peças novas. Devolve o que saiu
export function abre(OBJ) {
  const fora = []; for (let i = OBJ.length - 1; i >= 0; i--) { const q = OBJ[i]; if (q.x > 0 || q.x < -60 || !LIMPA.test(q.k) || q.novo) continue; if (hyp(q.x - VN.x, q.z - VN.z) < 15 || rua(q.x, q.z, 99) < 2.2 + q.cr || VOBJ.some(w => hyp(w.x - q.x, w.z - q.z) < (w.k === 'casa' ? 5.5 : 2.4) + q.cr)) { fora.push(q); OBJ.splice(i, 1); } } OBJ.push(...VOBJ); return fora;
}
