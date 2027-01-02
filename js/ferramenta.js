// Ferramentas das profissões na mão do herói. Os modelos são os do coleta.js (feitos no Estúdio), usados como estão: aqui só ganham o traço do jogo.
import * as THREE from 'three'; import { coleta, criarFerramenta } from './coleta.js'; import { Kit, mesh, TM } from './mats.js';
const S = Math.sin, K = Math.cos, FI = { mad: 0, min: 1, pes: 2 }, M = {}, B = new THREE.Box3(), V = new THREE.Vector3(), cor = m => '#' + m.color.getHexString();
// Junta as peças do modelo em duas malhas (corpo e brilho); na vara, a linha solta fica à parte para sumir quando a isca está na água
function geos(k, n) {
  const id = k + n; if (M[id]) return M[id]; const it = coleta.find(q => q.f === FI[k] && q.nivel === n + 1), o = criarFerramenta(it), P = [new Kit(), new Kit(), new Kit()]; o.g.updateMatrixWorld(true);
  o.g.traverse(q => { if (!q.isMesh) return; const g = q.geometry.clone().applyMatrix4(q.matrixWorld), fio = k === 'pes' && B.setFromBufferAttribute(g.attributes.position).getCenter(V).x > .38; P[fio ? 2 : q.material.emissive.getHex() ? 1 : 0].add(g, cor(q.material)); });
  o.solta(); return M[id] = P.map(q => q.g.length ? q.geo() : null);
}
export function ferramenta(k, n) { const [a, b, c] = geos(k, n), g = new THREE.Group(); g.add(mesh(a, TM.metal)); if (b) g.add(new THREE.Mesh(b, TM.glow)); if (c) { g.fio = mesh(c, TM.base); g.add(g.fio); } g.tipo = k; g.nivel = n; return g; }
// Quadros de cada gesto: [tempo, ombro D x, z, cotovelo D, ombro E x, z, cotovelo E, peito x, peito y, punho]
const G = {
  min: [[0, -1.05, .3, -.75, -1.05, -.42, -.8, .16, .1, 2.1], [.36, -2.55, .2, -1, -2.5, -.35, -1.05, -.2, -.28, 1.2], [.55, -.92, .32, -.28, -.95, -.45, -.35, .52, .16, 2.75], [.7, -.88, .32, -.34, -.9, -.45, -.4, .48, .14, 2.65], [1, -1.05, .3, -.75, -1.05, -.42, -.8, .16, .1, 2.1]],
  mad: [[0, -1.1, -.1, -.9, -1.15, -.5, -.9, .12, -.3, 2.2], [.36, -1.5, -.85, -1.05, -1.5, -1, -.7, .02, -1.05, 1.7], [.55, -1.22, .5, -.16, -1.2, .02, -.5, .3, .5, 2.95], [.7, -1.18, .55, -.2, -1.16, .05, -.52, .28, .54, 2.9], [1, -1.1, -.1, -.9, -1.15, -.5, -.9, .12, -.3, 2.2]],
  lanca: [[0, -.8, 0, -.7, -.7, -.35, -.9, .05, -.1, 2.1], [.35, -2.3, -.2, -1.2, -1.2, -.2, -.9, -.2, -.45, 1.1], [.58, -1.25, .05, -.15, -.9, -.3, -.8, .3, .15, 2.55], [1, -.85, .05, -.62, -.8, -.4, -1, .1, 0, 2.25]],
  puxa: [[0, -.85, .05, -.62, -.8, -.4, -1, .1, 0, 2.25], [.3, -1.85, .1, -1.1, -1.5, -.4, -1.2, -.28, .1, 1.6], [.6, -1.6, .1, -1.05, -1.35, -.4, -1.2, -.2, .06, 1.75], [1, -.85, .05, -.62, -.8, -.4, -1, .1, 0, 2.25]],
};
const quadro = (L, u, o) => { let i = 1; while (i < L.length - 1 && L[i][0] < u) i++; const a = L[i - 1], b = L[i], q = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))), e = b[0] === .55 || b[0] === .58 ? q * q * q : q * q * (3 - 2 * q); for (let j = 1; j < a.length; j++) o[j] = a[j] + (b[j] - a[j]) * e; return o; };
const E = new THREE.Euler(), Q = new THREE.Quaternion(), P = [], gira = (j, x, y, z, m) => j.quaternion.slerp(Q.setFromEuler(E.set(x, y, z, 'XYZ')), m);
export function pega(h, k, n) { const F = h.ferr; if (F && F.k === k && F.n === n) { F.sai = 0; return F; } if (F) larga(h, 1); const o = ferramenta(k, n); o.scale.setScalar(.01); h.J.hR.add(o); return h.ferr = { k, n, o, m: 0, g: '', u: 0, d: 1, sai: 0, tr: 0 }; }
export function larga(h, ja) { const F = h.ferr; if (!F) return; if (!ja) { F.sai = 1; return; } F.o.parent?.remove(F.o); h.ferr = null; for (const w of [h.wp, h.w2]) if (w) w.visible = true; }
export const gesto = (h, g, d) => { const F = h.ferr; if (F) { F.g = g; F.u = 0; F.d = d; } };
// Chamado no fim do quadro do herói, por cima da pose da classe: assim as dez classes trabalham igual
export function posa(h, dt, o) {
  const F = h.ferr; if (o.down || o.ride) return larga(h, 1); F.m += ((F.sai ? 0 : 1) - F.m) * (1 - Math.exp(-dt * 13)); if (F.sai && F.m < .06) return larga(h, 1);
  for (const w of [h.wp, h.w2]) if (w) w.visible = !!F.sai && F.m < .4; F.o.visible = !(F.sai && F.m < .4); h.idl = 0; F.u += dt; if (h.es) { F.o.scale.setScalar(Math.max(.01, Math.min(1, F.m * 1.15) * .98)); return; } /* com os estilos ligados, a pose vem de anima-estilos.js */ const J = h.J, m = F.m, u = F.g ? Math.min(1, F.u / F.d) : 1, L = G[F.g] || G[F.k === 'pes' ? 'lanca' : F.k], q = quadro(L, F.g || F.k === 'pes' ? u : 0, P), t = h.t, br = S(t * 2) * .02, pux = F.tr ? S(t * 34) * .06 * F.tr : 0;
  gira(J.aR, q[1] + br + pux, 0, q[2], m); gira(J.fR, q[3], 0, 0, m); gira(J.aL, q[4] + br + pux, 0, q[5], m); gira(J.fL, q[6], 0, 0, m); gira(J.chest, q[7], q[8], 0, m); J.head.rotation.y -= q[8] * .6 * m; J.hip.position.y -= .025 * m;
  F.o.scale.setScalar(Math.max(.01, Math.min(1, m * 1.15) * .98)); F.o.rotation.set(q[9] + pux * 1.5, F.k === 'mad' ? .15 : -1.5708, 0);
}
export const ponta = (h, v) => { const F = h.ferr; if (!F) return null; F.o.updateWorldMatrix(true, false); return F.o.localToWorld(v.set(.34, 1.48 + F.n * .19, 0)); };
