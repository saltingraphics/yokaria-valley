// Esqueleto do cabelo: lê a malha pronta do corte, acha o que está solto da cabeça e prende em cinco fios de três gomos. Serve para corte novo sem ajuste.
import * as THREE from 'three';
import { ANIMA } from './anima.js'; import { Correntes, esqueletoFios } from './anima-fisica.js'; import { U, toon } from './mats.js';
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, GOMOS = 3, LADOS = [-2, -1, 0, 1, 2], TOPO = .34, FEITO = new WeakMap();
// Cortes com mecha comprida que nasce no alto da cabeça: gênero_corte: lado da mecha e por onde ela passa. O resto é automático
export const CAUDAS = { '1_4': s => ({ dentro: (x, y) => s * x > .44 && y < .78, pts: [[s * .36, .66, -.12], [s * .6, .5, -.14], [s * .68, .14, -.13], [s * .6, -.24, -.08]] }) };
export const AJUSTE = { nuca: { firme: 16, freio: .45, max: .42, junto: .72 }, cauda: { firme: 11, freio: .38, ar: .36, max: .62, peso: 12, junto: .6 } }; // mexa aqui para o cabelo ficar mais duro ou mais solto
// Peso de cada ponto: [[osso, peso], ...], quatro no máximo
function pesos(n, f) { const I = new Uint16Array(n * 4), W = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const L = f(i).filter(q => q[1] > .002).sort((a, b) => b[1] - a[1]).slice(0, 4), s = L.reduce((a, q) => a + q[1], 0) || 1; if (!L.length) L.push([0, 1]); L.forEach(([o, w], j) => { I[i * 4 + j] = o; W[i * 4 + j] = w / s; }); } return [I, W]; }
// t: de 0 na raiz a 1 na ponta. Cada ponto divide o peso com o gomo vizinho
const gomo = (fio, t, w) => { const u = Math.max(0, Math.min(.9999, t)) * GOMOS, j = u | 0, r = u - j, o = 1 + fio * GOMOS, L = []; if (r < .5) { L.push([o + j, w * (.5 + r)], [j ? o + j - 1 : 0, w * (.5 - r)]); } else if (j < GOMOS - 1) L.push([o + j, w * (1.5 - r)], [o + j + 1, w * (r - .5)]); else L.push([o + j, w]); return L; };
const veste = (g, I, W) => { const o = new THREE.BufferGeometry(); for (const k in g.attributes) o.setAttribute(k, g.attributes[k]); if (g.index) o.setIndex(g.index); for (const q of g.groups) o.addGroup(q.start, q.count, q.materialIndex); o.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(I, 4)); o.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W, 4)); return o; };
// Malha do corte inteiro
function analisa(g, chave) {
  let R = FEITO.get(g); if (R) return R; const P = g.attributes.position, n = P.count, solto = new Float32Array(n), setor = new Float32Array(n), cauda = new Int8Array(n), C = CAUDAS[chave] ? [-1, 1].map(CAUDAS[chave]) : [], baixo = LADOS.map(() => TOPO - .1), soma = LADOS.map(() => Array.from({ length: GOMOS + 1 }, () => [0, 0, 0]));
  for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x / .415, (y - .41) / .385, (z + .05) / .38); cauda[i] = C.findIndex(c => c.dentro(x, y, z)); setor[i] = Math.max(-2, Math.min(2, Math.atan2(x, -z))); solto[i] = Math.max(ss(.3, -.08, y) * ss(.36, .2, z), ss(1.18, 1.75, r) * (y > TOPO ? .4 : .85)); if (solto[i] > .25 && cauda[i] < 0) { const k = Math.round(setor[i]) + 2; baixo[k] = Math.min(baixo[k], y); } }
  for (let k = 0; k < 5; k++) baixo[k] = Math.max(-.95, baixo[k]); const alturas = k => Array.from({ length: GOMOS + 1 }, (_, j) => TOPO + (baixo[k] - TOPO) * j / GOMOS);
  for (let i = 0; i < n; i++) { if (cauda[i] >= 0 || P.getZ(i) > .3) continue; const k = Math.round(setor[i]) + 2, y = P.getY(i), A = alturas(k), j = Math.max(0, Math.min(GOMOS, Math.round((TOPO - y) / (TOPO - baixo[k]) * GOMOS))); if (Math.abs(y - A[j]) < .09) { const s = soma[k][j]; s[0] += P.getX(i); s[1] += P.getZ(i); s[2]++; } }
  const fios = LADOS.map((a, k) => { let x = Math.sin(a) * .4, z = -Math.cos(a) * .38 - .05; const pts = alturas(k).map((y, j) => { const s = soma[k][j]; if (s[2] > 3) { x = s[0] / s[2]; z = s[1] / s[2]; } return [x, y, z]; }); return { pts, ...AJUSTE.nuca, fase: k * 1.3, comp: TOPO - baixo[k] }; });
  for (const c of C) fios.push({ pts: c.pts, ...AJUSTE.cauda, fase: c.pts[0][0] * 9 });
  const [I, W] = pesos(n, i => { const y = P.getY(i); if (cauda[i] >= 0) { const c = C[cauda[i]], x = P.getX(i), z = P.getZ(i); let m = 1e9, t = 0; for (let j = 0; j < GOMOS; j++) { const a = c.pts[j], b = c.pts[j + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))), e = Math.hypot(x - a[0] - d[0] * q, y - a[1] - d[1] * q, z - a[2] - d[2] * q); if (e < m) { m = e; t = (j + q) / GOMOS; } } return gomo(5 + cauda[i], t, 1); }
    const f = solto[i]; if (f < .01) return [[0, 1]]; const u = setor[i] + 2, k = Math.min(3, u | 0), q = ss(.2, .8, u - k), t = k => (TOPO - y) / (TOPO - baixo[k]); return [[0, 1 - f], ...gomo(k, t(k), f * (1 - q)), ...gomo(k + 1, t(k + 1), f * q)]; });
  R = { g: veste(g, I, W), fios, origem: [0, 0, 0] }; FEITO.set(g, R); return R;
}
// Rabo de cavalo solto, desenhado à parte: um fio só, da presilha até a ponta
function analisaCauda(g, origem) {
  let R = FEITO.get(g); if (R) return R; const P = g.attributes.position, n = P.count; let y0 = 0; for (let i = 0; i < n; i++) y0 = Math.min(y0, P.getY(i)); const A = Array.from({ length: GOMOS + 1 }, () => [0, 0, 0]), faixa = i => Math.max(0, Math.min(1, P.getY(i) > -.06 ? -P.getZ(i) / .33 * .22 : .22 + .78 * (P.getY(i) + .06) / (y0 + .06)));
  for (let i = 0; i < n; i++) { const j = Math.round(faixa(i) * GOMOS), s = A[j]; s[0] += P.getY(i); s[1] += P.getZ(i); s[2]++; } const pts = A.map((s, j) => j && s[2] ? [origem[0], origem[1] + s[0] / s[2], origem[2] + s[1] / s[2]] : [...origem]);
  const [I, W] = pesos(n, i => gomo(0, faixa(i), 1)); R = { g: veste(g, I, W), fios: [{ pts, ...AJUSTE.cauda }], origem }; FEITO.set(g, R); return R;
}
// Troca a malha parada pela malha com ossos, no mesmo lugar da árvore
function troca(o, R, C) {
  const sk = esqueletoFios(C, R.origem), I4 = new THREE.Matrix4(), mk = (v) => { const x = new THREE.SkinnedMesh(R.g, v.material); x.name = v.name; x.visible = v.visible; x.castShadow = v.castShadow; x.receiveShadow = v.receiveShadow; x.renderOrder = v.renderOrder; x.raycast = v.raycast; x.position.copy(v.position); x.quaternion.copy(v.quaternion); x.scale.copy(v.scale); x.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .2, 0), 2); x.boundingBox = new THREE.Box3(); x.bind(sk, I4); return x; };
  const x = mk(o); for (const c of [...o.children]) x.add(c.isMesh && c.geometry === o.geometry ? mk(c) : c); const pai = o.parent, i = pai.children.indexOf(o); pai.remove(o); pai.add(x); pai.children.splice(pai.children.indexOf(x), 1); pai.children.splice(i, 0, x); return { x, sk };
}
export function armaCabelo(h) {
  const J = h.J, base = J.head.children.find(o => o.isMesh && !o.isSkinnedMesh && (o.material === h.hm2 || o.material === h.hm)); if (!base || !base.visible) return null;
  J.head.updateWorldMatrix(true, false); const R = analisa(base.geometry, (h.look.g ? 1 : 0) + '_' + h.look.h), bolas = [{ j: J.head, c: [0, .41, -.05], r: .4 }, { j: J.chest, c: [0, .3, -.02], r: .24 }, { j: J.chest, c: [0, .1, -.02], r: .23 }, { j: J.aR, c: [0, 0, 0], r: .12 }, { j: J.aL, c: [0, 0, 0], r: .12 }], C = [], S = [];
  const c0 = new Correntes(J.head, R.fios, bolas), a = troca(base, R, c0); C.push(c0); S.push(a.sk);
  const rabo = J.head.children.find(o => o.name === 'Rabo de cavalo'), fio = rabo && rabo.visible && rabo.children[0] && rabo.children[0].children[0]; if (fio && fio.isMesh) { const Q = analisaCauda(fio.geometry, rabo.position.toArray()), c = new Correntes(J.head, Q.fios, bolas), b = troca(fio, Q, c); C.push(c); S.push(b.sk); c.grupo = rabo; }
  // o balanço antigo, feito só na placa de vídeo, fica mais fraco: agora ele só dá vida às pontinhas
  const meu = { value: new THREE.Vector4() }, geral = h.hm.uSw, nova = a.x.material === h.hm ? toon({ hair: 1, sway: 'cabelo' }) : null; if (nova) { nova.uPn = h.hm.uPn; a.x.material = nova; h.hm2 = nova; } a.x.material.uSw = meu; for (const c of a.x.children) if (c.material && c.material.uniforms && c.material.uniforms.uSw) c.material.uniforms.uSw = meu;
  // muda: quando um rig troca as juntas do herói, o cabelo precisa seguir as novas. mapa: junta antiga -> junta nova
  return { malha: a.x, correntes: C, muda(mapa) { const n = j => mapa.get(j) || j; for (const c of C) { c.pai = n(c.pai); c.novo = 1; for (const b of c.bolas) b.j = n(b.j); } }, tick(dt) { const on = ANIMA.cabelo && a.x.visible, v = geral.value; meu.value.copy(v); if (on) { meu.value.x *= .22; meu.value.y *= .22; meu.value.z *= .3; } for (const c of C) if (on) c.tick(dt, U.time.value); else { c.novo = 1; if (c.grupo) c.duro(c.grupo.quaternion); else c.parado(); } }, solta() { for (const s of S) s.dispose(); } };
}
