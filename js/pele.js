// Pele e física do corpo: membros que dobram sem emenda, pés que ficam presos ao chão e capa de tecido de verdade.
import * as THREE from 'three';
import { mergeGeometries } from './vendor-bgu.js';
import { toon, OUT, U } from './mats.js'; import { ANIMA } from './anima.js'; import { tres, esqueletoDobra } from './anima-ossos.js';
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const cl = (x, a, b) => x < a ? a : x > b ? b : x;
// ---------- pele ----------
// Ordem dos ossos no esqueleto do herói. Cada malha usa só os ossos do próprio membro
export const OSSO = { hip: 0, chest: 1, resp: 2, aR: 3, fR: 4, aL: 5, fL: 6, lR: 7, sR: 8, tR: 9, lL: 10, sL: 11, tL: 12 };
export const SK = { base: toon({ rim: .3 }), metal: toon({ metal: 1 }), glow: new THREE.MeshBasicMaterial({ vertexColors: true }) }, OLS = OUT(.0125);
function pesa(g, f) { // f(x, y, z) devolve [[osso, peso], ...]
  const p = g.attributes.position, n = p.count, I = new Uint16Array(n * 4), W = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) f(p.getX(i), p.getY(i), p.getZ(i)).forEach(([o, w], j) => { I[i * 4 + j] = o; W[i * 4 + j] = w; });
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W, 4)); return g;
}
export const junta = L => { L = L.filter(Boolean); return L.length > 1 ? mergeGeometries(L) : L[0]; };
// O índice do osso é relativo (0, 1, 2): a mesma malha serve ao lado direito e ao esquerdo
export const membroG = (g, cortes) => pesa(g, (x, y) => { const a = ss(cortes[0][0] + cortes[0][1], cortes[0][0] - cortes[0][1], y); const [u, m, d] = tres(a); if (!cortes[1]) return [[0, u], [1, d], [2, m]]; const b = ss(cortes[1][0] + cortes[1][1], cortes[1][0] - cortes[1][1], y); return b > .001 ? [[0, u], [1, Math.max(0, d - b)], [2, Math.min(b, d)], [3, m]] : [[0, u], [1, d], [3, m]]; });
// Tronco: a barra segue o quadril, o peito segue o peito, e a cintura torce entre os dois
export const troncoG = g => pesa(g, (x, y, z) => { const c = ss(-.05, .21, y), r = c * .8 * Math.exp(-(((y - .28) / .1) ** 2)) * (z > -.02 ? 1 : .45); const [u, m, d] = tres(c), R = Math.min(r, d); return [[0, u], [1, d - R], [2, R], [3, m]]; });
export function esqueleto(J, l1, l2, a1) {
  const T = y => new THREE.Matrix4().makeTranslation(0, y, 0), n = Object.keys(OSSO);
  const inv = { hip: 0, chest: 0, resp: -J.resp.position.y, aR: 0, fR: a1, aL: 0, fL: a1, lR: 0, sR: l1, tR: l1 + l2, lL: 0, sL: l1, tL: l1 + l2 };
  return { todo: new THREE.Skeleton(n.map(k => J[k]), n.map(k => T(inv[k]))), parte: (...q) => esqueletoDobra(J, q, q.map(k => T(inv[k]))) };
}
const I4 = new THREE.Matrix4();
export function malhaS(g, sk, m = SK.base, ol = OLS) {
  const mk = (mt, sh) => { const x = new THREE.SkinnedMesh(g, mt); x.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.3); x.boundingBox = new THREE.Box3(); x.bind(sk, I4); x.castShadow = x.receiveShadow = sh; return x; };
  const o = mk(m, true); if (ol) { const l = mk(ol, false); l.raycast = () => { }; o.add(l); } return o;
}
// ---------- pernas ----------
const H = new THREE.Vector3(), Q = new THREE.Quaternion();
// Leva o tornozelo até o alvo (no espaço da raiz) dobrando coxa e joelho. Devolve [coxa x, coxa z, joelho]
export function pernaIK(hip, lp, alvo, L1, L2, out) {
  H.copy(alvo).sub(hip.position).applyQuaternion(Q.copy(hip.quaternion).invert()).sub(lp); const D = cl(H.length(), Math.abs(L1 - L2) + .06, L1 + L2 - .0015); H.setLength(D);
  const b = Math.acos(cl((D * D - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1)), p = L1 + L2 * Math.cos(b), q = L2 * Math.sin(b), fz = Math.asin(cl(H.x / p, -.7, .7)); let fx = Math.atan2(H.z, H.y) - Math.atan2(-q, -p * Math.cos(fz)); if (fx > Math.PI) fx -= 6.2832; if (fx < -Math.PI) fx += 6.2832; out[0] = fx; out[1] = fz; out[2] = b; return out;
}
// Passo do pé: apoio (fica parado no chão enquanto o corpo passa) e balanço (calcanhar sobe, joelho vai à frente). u de 0 a 1
export function passo(u, run, A, sobe, apoio, out) {
  u -= Math.floor(u); if (u < apoio) { const q = u / apoio, r = q > .55 ? ((q - .55) / .45) ** 2 : 0; out[0] = A * (1 - 2 * q); out[1] = r * .055 * (.4 + .6 * run); out[2] = q < .22 ? -(1 - q / .22) * .34 * run : r * (.55 + .5 * run); }
  else { const q = (u - apoio) / (1 - apoio); out[0] = -A + 2 * A * (q * q * (3 - 2 * q) * 1.12 - .06 * Math.sin(Math.PI * 2 * q) - .12 * q); out[1] = .055 * (.4 + .6 * run) * (1 - q) + sobe * Math.sin(Math.PI * Math.pow(q, .78)); out[2] = (.55 + .5 * run) * (1 - ss(.15, .75, q)) - .34 * run * ss(.55, 1, q); } return out;
}
// ---------- capa ----------
// Tecido simulado: cada ponto tem peso e lembra de onde veio. Anda, vira e pula com o herói, com atraso, vento e sem atravessar as costas
const NX = 7, NY = 9, V = new THREE.Vector3(), M = new THREE.Matrix4();
export class Capa {
  constructor(pai, w, h, a, b, pontas) {
    this.pai = pai; this.w = w; this.h = h; const n = NX * NY; this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.L = []; this.novo = 1; this.ac = 0;
    const g = this.g = new THREE.BufferGeometry(), c = new Float32Array(n * 3), A = new THREE.Color(a), B = new THREE.Color(b), ix = []; this.rep = new Float32Array(n * 3);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const u = i / (NX - 1) - .5, v = j / (NY - 1), k = (j * NX + i) * 3, W = w * (.58 + .62 * v), y = -v * h * (pontas ? 1 - Math.abs(u) * .55 * v : 1 - Math.abs(u) * .06 * v); this.rep[k] = u * W; this.rep[k + 1] = .425 + y; this.rep[k + 2] = -.165 - Math.cos(u * 2.7) * .05 - v * .1; const q = j === NY - 1 || i === 0 || i === NX - 1 ? B : A, f = q === A ? .8 + .28 * v : 1; c.set([q.r * f, q.g * f, q.b * f], k); if (j < NY - 1 && i < NX - 1) { const q0 = j * NX + i; ix.push(q0, q0 + NX, q0 + 1, q0 + 1, q0 + NX, q0 + NX + 1); } }
    const d = (a, b, f) => { const x = this.rep; this.L.push([a * 3, b * 3, Math.hypot(x[a * 3] - x[b * 3], x[a * 3 + 1] - x[b * 3 + 1], x[a * 3 + 2] - x[b * 3 + 2]), f]); };
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const q = j * NX + i; if (j) d(q, q - NX, 1); if (i && j) d(q, q - 1, .9); if (i && j) { d(q, q - NX - 1, .35); d(q - 1, q - NX, .35); } if (j > 1) d(q, q - NX * 2, .22); }
    g.setAttribute('position', new THREE.BufferAttribute(this.rep.slice(), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('sf', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setIndex(ix); g.computeVertexNormals();
    this.m = toon({ side: 2 }); const o = this.mesh = new THREE.Mesh(g, this.m); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.capa = 1; pai.add(o);
  }
  tick(dt, chao = 0) {
    this.pai.updateWorldMatrix(true, false); const W = this.pai.matrixWorld, e = W.elements, S = Math.hypot(e[4], e[5], e[6]) || 1, { p, o, rep, L } = this, n = NX * NY;
    if (!this.novo) { V.set(rep[9], rep[10], rep[11]).applyMatrix4(W); if (Math.hypot(V.x - p[9], V.y - p[10], V.z - p[11]) > 1.1 * S || dt > .2) this.novo = 1; }
    if (this.novo || Math.abs(S - this.S) > .25) { for (let i = 0; i < n; i++) { V.set(rep[i * 3], rep[i * 3 + 1], rep[i * 3 + 2]).applyMatrix4(W); p[i * 3] = o[i * 3] = V.x; p[i * 3 + 1] = o[i * 3 + 1] = V.y; p[i * 3 + 2] = o[i * 3 + 2] = V.z; } this.novo = 0; } this.S = S;
    M.copy(W).invert(); const liso = ANIMA.tecido, t = U.time.value; let vez, h = 1 / 60; if (liso) { vez = Math.min(6, Math.ceil(dt * 60 - .01)) || 1; h = Math.max(1e-4, dt / vez); this.ac = 0; } else { this.ac = Math.min(this.ac + dt, .05); vez = Math.floor(this.ac / h + .001); this.ac -= vez * h; } const rk = h * 60, ritmo = liso ? Math.min(3, h / (this.hA || h)) : 1, fr1 = ritmo * Math.pow(.977, rk), fr2 = ritmo * Math.pow(.97, rk), vt = rk * rk; this.hA = h; const x0 = p[9], y0 = p[10], z0 = p[11];
    for (let s = 0; s < Math.max(1, vez); s++) {
      const q = (s + 1) / Math.max(1, vez); for (let i = 0; i < NX; i++) { V.set(rep[i * 3], rep[i * 3 + 1], rep[i * 3 + 2]).applyMatrix4(W); const k = i * 3; p[k] += (V.x - p[k]) * q; p[k + 1] += (V.y - p[k + 1]) * q; p[k + 2] += (V.z - p[k + 2]) * q; }
      if (vez) for (let i = NX; i < n; i++) { const k = i * 3, j = i / NX | 0, wv = Math.sin(t * 2.3 + j * .55 + p[k] * .8) * .9 + Math.sin(t * 3.7 + p[k + 2]) * .5, s1 = s ? 1 / ritmo : 1, vx = (p[k] - o[k]) * fr1 * s1, vy = (p[k + 1] - o[k + 1]) * fr2 * s1, vz = (p[k + 2] - o[k + 2]) * fr1 * s1; o[k] = p[k]; o[k + 1] = p[k + 1]; o[k + 2] = p[k + 2]; p[k] += vx + wv * .00023 * j * vt; p[k + 1] += vy - 9.2 * h * h; p[k + 2] += vz + wv * .00016 * j * vt; }
      for (let r = 0; r < 4; r++) {
        for (const [a, b, l, f] of L) { const dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], d = Math.hypot(dx, dy, dz) || 1e-5; let k = (d - l * S) / d * .5 * f; if (a < NX * 3 && b < NX * 3) continue; const fa = a < NX * 3 ? 0 : b < NX * 3 ? 2 : 1, fb = b < NX * 3 ? 0 : a < NX * 3 ? 2 : 1; p[a] += dx * k * fa; p[a + 1] += dy * k * fa; p[a + 2] += dz * k * fa; p[b] -= dx * k * fb; p[b + 1] -= dy * k * fb; p[b + 2] -= dz * k * fb; }
      }
      // costas e saia empurram o pano para fora
      for (let i = NX; i < n; i++) { const k = i * 3; V.set(p[k], p[k + 1], p[k + 2]).applyMatrix4(M); const R = V.y > .1 ? .205 : .205 + Math.min(.15, (.1 - V.y) * .4), rx = R * 1.22, d = Math.hypot(V.x / rx, V.z / R); let mudou = 0; if (d < 1) { const f = 1 / Math.max(d, .15); V.x *= f; V.z = V.z > .02 ? -R * .6 : V.z * f; mudou = 1; } if (V.z > .05 && Math.abs(V.x) < .5) { V.z += (.05 - V.z) * .5; mudou = 1; } if (mudou) { V.applyMatrix4(W); p[k] = V.x; p[k + 1] = V.y; p[k + 2] = V.z; } if (p[k + 1] < chao + .02) p[k + 1] = chao + .02; }
    }
    const P = this.g.attributes.position, N = this.g.attributes.normal, A = P.array, B = N.array; for (let i = 0; i < n; i++) { V.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(M); A[i * 3] = V.x; A[i * 3 + 1] = V.y; A[i * 3 + 2] = V.z; }
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = (j * NX + Math.max(0, i - 1)) * 3, b = (j * NX + Math.min(NX - 1, i + 1)) * 3, c = (Math.max(0, j - 1) * NX + i) * 3, d = (Math.min(NY - 1, j + 1) * NX + i) * 3, ux = A[b] - A[a], uy = A[b + 1] - A[a + 1], uz = A[b + 2] - A[a + 2], vx = A[d] - A[c], vy = A[d + 1] - A[c + 1], vz = A[d + 2] - A[c + 2], x = vy * uz - vz * uy, y = vz * ux - vx * uz, z = vx * uy - vy * ux, l = Math.hypot(x, y, z) || 1, k = (j * NX + i) * 3; B[k] = x / l; B[k + 1] = y / l; B[k + 2] = z / l; }
    P.needsUpdate = N.needsUpdate = true;
  }
  dispose() { this.g.dispose(); this.m.dispose(); }
}
