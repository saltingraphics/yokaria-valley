// Palco de pedra da tela inicial e da criação: três degraus, anel de runas aceso, pedras no ar e um facho de luz na cor da classe.
import * as THREE from 'three'; import { Kit, mesh, TM } from './mats.js'; import { H } from './terrain.js'; import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, TAU = 6.2832; export const ALTO = .36;
const luz = (op, extra) => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...extra });
export class Palco {
  constructor(sc, x, z) {
    const g = this.g = new THREE.Group(), y = H(x, z), k = new Kit(); g.position.set(x, y, z); this.t = 0; this.fl = 0; this.cA = new THREE.Color('#ffcf6b'); this.cB = this.cA.clone();
    const deg = (r, a, b, c) => { k.cyl(r, r + .05, b - a, c, [0, (a + b) / 2, 0], undefined, 40); k.tor(r - .005, .022, '#b98a4c', [0, b - .012, 0], [1.5708, 0, 0], 56); };
    deg(1.75, -.3, .1, ['#7d7899', '#a9a4c6']); deg(1.42, .1, .24, ['#8f8aae', '#c0bada']); deg(1.1, .24, ALTO, ['#a49ec2', '#d8d2ee']);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .55, q = i % 3 || i === 0 || i === 3 || i === 9; k.box(.2, .09, .05, '#b98a4c', [S(a) * 1.77, .0, K(a) * 1.77], [0, a, 0], .012); if (!q) { k.box(.34, .5, .26, ['#8a84a8', '#c0bada'], [S(a) * 1.98, .1, K(a) * 1.98], [0, a, 0], .05); k.gem(.085, ['#e3bd7a', '#fff0c8'], [S(a) * 1.98, .46, K(a) * 1.98], [1, 1.5, 1]); } }
    const m = mesh(k.geo(), TM.base); m.castShadow = !LITE; g.add(m);
    // o que brilha: dois anéis, doze runas, o facho e o halo
    this.br = luz(.95, { blending: THREE.NormalBlending }); const br = new Kit(); br.tor(.98, .013, '#ffffff', [0, ALTO + .006, 0], [1.5708, 0, 0], 72); br.tor(.8, .007, '#ffffff', [0, ALTO + .006, 0], [1.5708, 0, 0], 72); br.tor(1.57, .012, '#ffffff', [0, .108, 0], [1.5708, 0, 0], 72); this.an = new THREE.Mesh(br.geo(), this.br); g.add(this.an);
    const ru = new Kit(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, X = S(a) * .89, Z = K(a) * .89, r = [-1.5708, 0, a]; const L = [[[-.03, -.04, 0, .05], [.03, -.04, 0, .05]], [[0, -.05, 0, .05], [-.03, 0, .03, .03]], [[-.03, .04, .03, .04], [0, .04, 0, -.05]]][i % 3]; for (const [x1, y1, x2, y2] of L) { const c = new THREE.BoxGeometry(.011, Math.hypot(x2 - x1, y2 - y1), .004); c.rotateZ(-Math.atan2(x2 - x1, y2 - y1)); c.translate((x1 + x2) / 2, (y1 + y2) / 2, 0); ru.add(c, '#ffffff', [X, ALTO + .006, Z], r); } }
    this.ru = new THREE.Mesh(ru.geo(), this.br); g.add(this.ru);
    const fc = document.createElement('canvas'); fc.width = 128; fc.height = 64; { const q = fc.getContext('2d'), I = q.createImageData(128, 64); for (let j = 0; j < 64; j++) for (let i = 0; i < 128; i++) { const u = Math.abs(i / 63.5 - 1), w = Math.max(0, 1 - u * u), v = w * w * (3 - 2 * w) * Math.pow(j / 63, 1.4) * 255, n = (j * 128 + i) * 4; I.data[n] = I.data[n + 1] = I.data[n + 2] = v; I.data[n + 3] = 255; } q.putImageData(I, 0, 0); } this.tf = new THREE.CanvasTexture(fc); this.fa = luz(.1, { map: this.tf, side: THREE.DoubleSide }); const co = this.co = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.2), this.fa); co.position.set(S(.55) * -.5, ALTO + 1.6, K(.55) * -.5); co.rotation.y = .55; g.add(co);
    // pedras e cristais flutuando em volta
    this.pd = []; for (let i = 0; i < (LITE ? 5 : 9); i++) { const q = new Kit(), a = .55 + 1.75 + i * .347; if (i % 3 === 2) q.gem(.09, ['#b98a4c', '#fff0c8'], [0, 0, 0], [1, 1.9, 1]); else q.add(new THREE.DodecahedronGeometry(.1 + (i % 4) * .035, 0), ['#8a84ac', '#d3cdec'], [0, 0, 0], [i, i * 2, 0], [1.3, .8, 1]); const o = mesh(q.geo(), TM.base); o.u = { a, r: 2.1 + (i * 2 % 3) * .4, y: .5 + (i * 37 % 10) * .16, v: .6 + (i % 4) * .2 }; this.pd.push(o); g.add(o); }
    // poeira de luz que sobe
    const n = LITE ? 24 : 60, P = this.P = new Float32Array(n * 3); this.po = Array.from({ length: n }, () => ({ a: Math.random() * TAU, r: .3 + Math.random() * 1.2, y: Math.random() * 2.6, v: .12 + Math.random() * .3 })); const pg = this.pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); this.pm = new THREE.PointsMaterial({ size: .032, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const pt = new THREE.Points(pg, this.pm); pt.frustumCulled = false; g.add(pt); sc.add(g);
  }
  cor(c) { this.cB.set(c); this.fl = 1; }
  tick(dt) {
    const t = this.t += dt; this.fl = Math.max(0, this.fl - dt * 1.7); this.cA.lerp(this.cB, 1 - Math.exp(-dt * 5)); const f = this.fl * this.fl, b = 1.5 + S(t * 1.6) * .18 + f * 1.6; this.br.color.copy(this.cA).multiplyScalar(b); this.fa.color.copy(this.cA); this.fa.opacity = .3 + S(t * .9) * .04 + f * .5; this.pm.color.copy(this.cA).multiplyScalar(1.4); this.ru.rotation.y = t * .09;
    for (const o of this.pd) { const u = o.u, a = u.a + S(t * .13 + u.a) * .07; o.position.set(S(a) * u.r, u.y + S(t * u.v + u.a * 3) * .07, K(a) * u.r); o.rotation.y = t * .25 * u.v; o.rotation.x = S(t * .4 + u.a) * .25; }
    this.po.forEach((p, i) => { p.y += p.v * dt * (1 + f * 6); if (p.y > 2.8) p.y = 0; this.P[i * 3] = S(p.a + t * .12) * p.r; this.P[i * 3 + 1] = ALTO + p.y; this.P[i * 3 + 2] = K(p.a + t * .12) * p.r; }); this.pg.attributes.position.needsUpdate = true;
  }
  mostra(v) { this.g.visible = v; }
}
