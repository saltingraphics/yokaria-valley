// Ossos do herói: nome de cada junta, até onde ela vai e os ossos de dobra, que guardam a grossura do cotovelo, do joelho e da cintura.
import * as THREE from 'three';
import { ANIMA } from './anima.js';
// junta: [nome, quem segura, canais de pose e o limite de cada um em graus]. Os canais são os mesmos de poses.js
export const JUNTAS = {
  root: ['Corpo inteiro', '', { ry: ['girar', -720, 720] }], hip: ['Quadril', 'root', { hx: ['inclinar', -95, 95], hy: ['torcer', -95, 95], hz: ['tombar', -40, 40] }], chest: ['Peito', 'hip', { cx: ['inclinar', -50, 75], cy: ['torcer', -100, 100], cz: ['tombar', -35, 35] }], head: ['Cabeça', 'chest', { headX: ['inclinar', -50, 45], headY: ['virar', -75, 75], headZ: ['tombar', -30, 30] }],
  aR: ['Braço direito', 'chest', { aRx: ['frente', -185, 80], aRz: ['abrir', -125, 60] }], aL: ['Braço esquerdo', 'chest', { aLx: ['frente', -185, 80], aLz: ['abrir', -60, 125] }], fR: ['Cotovelo direito', 'aR', { fRx: ['dobrar', -145, 3] }], fL: ['Cotovelo esquerdo', 'aL', { fLx: ['dobrar', -145, 3] }], hR: ['Mão direita', 'fR', {}], hL: ['Mão esquerda', 'fL', {}],
  lR: ['Coxa direita', 'hip', { lRx: ['frente', -115, 75], lRz: ['abrir', -50, 20] }], lL: ['Coxa esquerda', 'hip', { lLx: ['frente', -115, 75], lLz: ['abrir', -20, 50] }], sR: ['Joelho direito', 'lR', { sRx: ['dobrar', -2, 140] }], sL: ['Joelho esquerdo', 'lL', { sLx: ['dobrar', -2, 140] }], tR: ['Pé direito', 'sR', { tRx: ['dobrar', -65, 65] }], tL: ['Pé esquerdo', 'sL', { tLx: ['dobrar', -65, 65] }]
};
// Osso de dobra: fica no meio da junta e gira metade. A pele do meio segue ele, então a dobra não fecha como canudo
export const DOBRAS = { cotoveloR: ['aR', 'fR'], cotoveloL: ['aL', 'fL'], joelhoR: ['lR', 'sR'], joelhoL: ['lL', 'sL'], cintura: ['hip', 'chest'] };
// Reparte o peso entre a parte de cima, a dobra e a parte de baixo. a: quanto o ponto já é da parte de baixo (0 a 1)
export const tres = a => { const m = 2 * Math.min(a, 1 - a); return [1 - a - m / 2, m, a - m / 2]; };
const Q = new THREE.Quaternion(), E = new THREE.Vector3(), M = new THREE.Matrix4(), UM = new THREE.Vector3(1, 1, 1), I4 = new THREE.Matrix4();
// Esqueleto de uma parte do corpo. Os ossos de dobra entram no fim da lista e não aparecem na árvore de juntas: nada que lê as juntas muda
export function esqueletoDobra(J, nomes, inversas) {
  const D = Object.values(DOBRAS).filter(([a, b]) => nomes.includes(a) && nomes.includes(b)), B = nomes.map(k => J[k]), I = [...inversas], n = B.length;
  for (const [, b] of D) { const o = new THREE.Bone(); o.name = 'Dobra'; B.push(o); I.push(inversas[nomes.indexOf(b)].clone()); }
  const sk = new THREE.Skeleton(B, I), base = sk.update;
  sk.update = function () {
    D.forEach(([a, b], i) => { const f = J[b]; B[n + i].matrixWorld.multiplyMatrices(J[a].matrixWorld, M.compose(f.position, Q.identity().slerp(f.quaternion, .5), E.copy(f.scale).add(UM).multiplyScalar(.5))); });
    base.call(this);
    if (!ANIMA.dobra) { const m = this.boneMatrices; D.forEach(([a, b], i) => { const p = nomes.indexOf(a) * 16, q = nomes.indexOf(b) * 16, r = (n + i) * 16; for (let j = 0; j < 16; j++) m[r + j] = (m[p + j] + m[q + j]) / 2; }); } // desligado: a média dos dois ossos, igual ao jeito antigo
  };
  return sk;
}
