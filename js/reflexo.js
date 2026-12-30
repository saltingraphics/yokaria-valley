// Espelho d'água: o mundo é desenhado de novo, de cabeça para baixo, por uma câmera embaixo do nível do mar.
// A água (world.js) lê esta imagem e a entorta com as ondas. Onde não há nada para refletir, vale o céu que ela já calculava.
import * as THREE from 'three';
import { WATER, H } from './terrain.js'; import { OL, U } from './mats.js';
export const REF = { t: { value: null }, m: { value: new THREE.Matrix4() }, k: { value: 0 } };
const cam2 = new THREE.PerspectiveCamera(), pos = new THREE.Vector3(), alvo = new THREE.Vector3(), d = new THREE.Vector3(), r0 = new THREE.Vector3(), pl = new THREE.Plane(), nm = new THREE.Vector3(0, 1, 0), pt = new THREE.Vector3(), cp = new THREE.Vector4(), q = new THREE.Vector4(), cor = new THREE.Color(), hv = new THREE.Vector3(), vec = new THREE.Vector3();
const nada = new THREE.DataTexture(new Uint8Array(4), 1, 1); nada.needsUpdate = true; // no lugar do espelho enquanto ele é desenhado: ler e escrever nele junto dá erro
let rt = null, vez = 0, viu = 0;
// Há água à vista? Alguns raios da câmera até o nível do mar bastam para saber
export function temAgua(cam, seco) {
  if (seco) return false; for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) { vec.set(-1 + i / 3, -1 + j * .4, .5).unproject(cam).sub(cam.position).normalize(); if (vec.y > -.01) continue; const t = (WATER - cam.position.y) / vec.y; if (t > 0 && t < 130 && H(cam.position.x + vec.x * t, cam.position.z + vec.z * t) < WATER + .1) return true; } return false;
}
// some: objetos que não entram no espelho (céu, a própria água, capim)
// piso: altura do chão que reflete, quando se está dentro de um lugar fechado; sem ele, vale o mar
export function reflete(R, sc, cam, W, forca, w, h, campos, piso = null) {
  const N = piso ?? WATER; if (piso !== null) viu = forca > .01 ? 1 : 0; else if (vez++ % 6 === 0 || REF.d) viu = temAgua(cam, !W.mar.visible) ? 1 : 0; REF.d = piso !== null; if (!viu || forca <= .01) { REF.k.value = 0; return false; }
  const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); if (!rt) { rt = new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType }); REF.t.value = rt.texture; } else if (rt.width !== a || rt.height !== b) rt.setSize(a, b);
  pos.setFromMatrixPosition(cam.matrixWorld); if (pos.y < N + .1) { REF.k.value = 0; return false; } cam2.position.set(pos.x, 2 * N - pos.y, pos.z); d.set(0, 0, -1).transformDirection(cam.matrixWorld); alvo.set(pos.x + d.x, 2 * N - (pos.y + d.y), pos.z + d.z); r0.set(0, 1, 0).transformDirection(cam.matrixWorld); cam2.up.set(-r0.x, r0.y, -r0.z); cam2.lookAt(alvo); cam2.near = cam.near; cam2.far = Math.min(cam.far, 170, piso === null || !sc.fog ? 170 : sc.fog.far + 8); cam2.updateMatrixWorld(); cam2.projectionMatrix.copy(cam.projectionMatrix);
  REF.m.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam2.projectionMatrix).multiply(cam2.matrixWorldInverse);
  // corta tudo que está abaixo da água (plano oblíquo de Lengyel)
  pt.set(0, N - (piso === null ? .06 : .12), 0); pl.setFromNormalAndCoplanarPoint(nm, pt).applyMatrix4(cam2.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = cam2.projectionMatrix, E = P.elements; q.set((Math.sign(cp.x) + E[8]) / E[0], (Math.sign(cp.y) + E[9]) / E[5], -1, (1 + E[10]) / E[14]); cp.multiplyScalar(2 / cp.dot(q)); E[2] = cp.x; E[6] = cp.y; E[10] = cp.z + 1; E[14] = cp.w; cam2.projectionMatrixInverse.copy(P).invert();
  const some = [W.mar, W.sky, ...campos].filter(o => o && o.visible), mats = [OL.a, OL.b, OL.see], sh = R.shadowMap.autoUpdate, al = R.getClearAlpha(); R.getClearColor(cor); hv.copy(U.heroV.value); U.heroV.value.set(0, 0, -.1); for (const o of some) o.visible = false; for (const m of mats) m.visible = false; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0);
  REF.t.value = nada; REF.k.value = 0;
  try { R.setRenderTarget(rt); R.clear(); R.render(sc, cam2); } finally { REF.t.value = rt.texture; for (const o of some) o.visible = true; for (const m of mats) m.visible = true; R.shadowMap.autoUpdate = sh; R.setClearColor(cor, al); U.heroV.value.copy(hv); R.setRenderTarget(null); }
  REF.k.value = Math.min(1, forca); return true;
}
