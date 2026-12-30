// Desenha o que foi criado no Estúdio: construções de blocos e modelos trazidos de fora.
import * as THREE from 'three';
import { EXTRAS, ESTUDIO, MAPA, liga } from './mapaedit.js';
import { Kit, TM, OL, mesh, toon } from './mats.js';
import { H } from './terrain.js';
const C = new THREE.Color(), esc = (c, k) => '#' + C.set(c).multiplyScalar(k).getHexString(), PI = Math.PI;
export const FORMAS = { caixa: 'Caixa', parede: 'Parede', chao: 'Piso', coluna: 'Coluna', arco: 'Porta em arco', escada: 'Escada', rampa: 'Rampa', telhado: 'Telhado', cone: 'Cone', esfera: 'Esfera', cristal: 'Cristal que brilha', tocha: 'Tocha acesa' };
export const TEXTURAS = { pedra: 'Pedra', madeira: 'Madeira', lisa: 'Lisa' };
// Uma peça no centro da própria base, com largura w, altura h e fundo d. k recebe o que é sólido, g o que brilha
export function forma(o, k, g) {
  const w = Math.max(.05, o.w), h = Math.max(.05, o.h), d = Math.max(.05, o.d), c0 = o.c || '#b9b3a6', c = [esc(c0, .72), c0], q = o.br ? g : k; q.sf = o.t === 'lisa' ? undefined : o.t === 'madeira' ? 2 : 1;
  if (o.f === 'coluna') { q.cyl(w * .4, w * .44, h, c, [0, h / 2, 0], undefined, 14); q.box(w, Math.min(.3, h * .12), w, c, [0, Math.min(.15, h * .06), 0]); q.box(w, Math.min(.3, h * .12), w, c, [0, h - Math.min(.15, h * .06), 0]); }
  else if (o.f === 'arco') { const l = w * .22, r = (w - l * 2) / 2, y = Math.max(.1, h - r - l), sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(-w / 2, h); sh.lineTo(w / 2, h); sh.lineTo(w / 2, 0); sh.lineTo(r, 0); sh.lineTo(r, y); sh.absarc(0, y, r, 0, PI, false); sh.lineTo(-r, 0); const e = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 12 }); e.translate(0, 0, -d / 2); q.add(e, c); }
  else if (o.f === 'escada') { const n = Math.max(2, Math.round(h / .22)); for (let i = 0; i < n; i++) q.box(w, h * (i + 1) / n, d / n, c, [0, h * (i + 1) / n / 2, d / 2 - (i + .5) * d / n], undefined, .02); }
  else if (o.f === 'rampa' || o.f === 'telhado') { const e = new THREE.ExtrudeGeometry(new THREE.Shape((o.f === 'rampa' ? [[-d / 2, 0], [d / 2, 0], [d / 2, h]] : [[-d / 2, 0], [d / 2, 0], [0, h]]).map(a => new THREE.Vector2(...a))), { depth: w, bevelEnabled: false }); e.translate(0, 0, -w / 2); e.rotateY(PI / 2); if (o.f === 'telhado' && !o.t) q.sf = 3; q.add(e, c); }
  else if (o.f === 'cone') q.cyl(.01, w / 2, h, c, [0, h / 2, 0], undefined, 16);
  else if (o.f === 'esfera') q.ball(.5, c, [0, h / 2, 0], [w, h, d], undefined, 18);
  else if (o.f === 'cristal') { q.sf = undefined; g.gem(.5, [c0, '#ffffff'], [0, h / 2, 0], [w, h, d]); }
  else if (o.f === 'tocha') { k.sf = 2; k.cyl(w * .16, w * .1, h * .8, ['#4a2f22', '#7a5236'], [0, h * .4, 0], undefined, 8); k.sf = undefined; k.cyl(w * .3, w * .16, h * .1, '#3a4058', [0, h * .8, 0], undefined, 10); g.gem(w * .3, [c0, '#fff6c8'], [0, h * .92, 0], [1, 1.7, 1]); }
  else q.box(w, h, d, c, [0, h / 2, 0], undefined, Math.min(.05, h / 4));
  k.sf = g.sf = undefined;
}
const solido = toon({ see: 1, rim: .15 }), luz = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.6, 1.6, 1.6) });
export function pecaBloco(o) { const k = new Kit(), g = new Kit(), G = new THREE.Group(); forma(o, k, g); if (k.g.length) G.add(mesh(k.geo(), solido, OL.see)); if (g.g.length) G.add(new THREE.Mesh(g.geo(), luz)); return G; }
// ---------- modelos de fora ----------
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, cache = new Map();
// Cada modelo é um arquivo js/modelo-<nome>.js com { partes: [{ p, n, u, c, i, cor, tex, luz, transp }] }
export function abreModelo(D) {
  const G = new THREE.Group(); for (const q of D.partes) {
    const g = new THREE.BufferGeometry(), at = (k, v, n) => v && g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(b64(v)), n)); at('position', q.p, 3); at('normal', q.n, 3); at('uv', q.u, 2); g.setIndex(new THREE.BufferAttribute(new Uint32Array(b64(q.i)), 1)); if (!q.n) g.computeVertexNormals();
    const nv = g.attributes.position.count, cor = new Float32Array(nv * 3), v = q.c ? new Uint8Array(b64(q.c)) : null; C.set(q.cor || '#ffffff'); if (q.tex) C.set('#ffffff'); for (let i = 0; i < nv; i++) { cor[i * 3] = C.r * (v ? v[i * 3] / 255 : 1); cor[i * 3 + 1] = C.g * (v ? v[i * 3 + 1] / 255 : 1); cor[i * 3 + 2] = C.b * (v ? v[i * 3 + 2] / 255 : 1); } g.setAttribute('color', new THREE.BufferAttribute(cor, 3));
    let map = null; if (q.tex) { map = new THREE.TextureLoader().load(q.tex); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; }
    const m = q.luz ? new THREE.MeshBasicMaterial({ vertexColors: true, map, color: new THREE.Color(1.5, 1.5, 1.5) }) : toon({ rim: .12, side: 2, ...(map ? { map } : {}), ...(q.transp ? { alphaTest: .4 } : {}) }), x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = !q.luz; G.add(x);
  } return G;
}
export const modelo = id => { if (!/^[\w-]+$/.test(id)) return Promise.reject(Error('nome')); if (!cache.has(id)) cache.set(id, import(`./modelo-${id}.js`).then(m => abreModelo(m.default))); return cache.get(id).then(g => g.clone()); };
export const esquece = id => cache.delete(id); export const lembra = (id, g) => cache.set(id, Promise.resolve(g));
// Coloca no lugar: y é a altura exata da base; sem y, a peça assenta no chão
export function assenta(g, o) { g.position.set(o.x, o.y ?? H(o.x, o.z), o.z); g.rotation.y = o.a || 0; g.scale.setScalar(o.s || 1); return g; }
export function extras(sc, W) {
  if (!EXTRAS.length) return; const G = [], dentro = (g, x, z, r) => { g.visible = false; G.push([g, x, z, r]); sc.add(g); };
  if (ESTUDIO) for (const o of EXTRAS) { if (o.k !== 'bloco') continue; const g = assenta(pecaBloco(o), o); liga(o, { g }); sc.add(g); }
  else { // blocos vizinhos viram uma malha só
    const Q = new Map(); for (const o of EXTRAS) if (o.k === 'bloco') { const k = Math.floor(o.x / 60) + '|' + Math.floor(o.z / 60); if (!Q.has(k)) Q.set(k, []); Q.get(k).push(o); }
    const M = new THREE.Matrix4(), D = new THREE.Object3D(); for (const L of Q.values()) { const cx = L[0].x, cz = L[0].z, S = [new Kit(), new Kit()]; for (const o of L) { const k = new Kit(), g = new Kit(); forma(o, k, g); assenta(D, o); D.updateMatrix(); M.copy(D.matrix); M.elements[12] -= cx; M.elements[14] -= cz; for (const e of k.g) S[0].g.push(e.applyMatrix4(M)); for (const e of g.g) S[1].g.push(e.applyMatrix4(M)); } const g = new THREE.Group(); if (S[0].g.length) g.add(mesh(S[0].geo(), solido, OL.see)); if (S[1].g.length) g.add(new THREE.Mesh(S[1].geo(), luz)); g.position.set(cx, 0, cz); dentro(g, cx, cz, 230); }
  }
  for (const o of EXTRAS) if (o.k === 'modelo' && MAPA.modelos[o.m]) modelo(o.m).then(g => { assenta(g, o); if (ESTUDIO) { liga(o, { g }); sc.add(g); } else dentro(g, o.x, o.z, 260); }).catch(e => console.warn('modelo', o.m, e.message));
  for (const o of EXTRAS) if (o.f === 'tocha') W.lamps.push([o.x, (o.y ?? H(o.x, o.z)) + o.h * (o.s || 1) * .9, o.z]);
  if (ESTUDIO) return; let ac = 1; const olha = p => { for (const [g, x, z, r] of G) g.visible = Math.hypot(x - p.x, z - p.z) < r; };
  const up = W.update; W.update = (dt, day, p, fr) => { up(dt, day, p, fr); if ((ac += dt) < .3) return; ac = 0; olha(p); };
}
