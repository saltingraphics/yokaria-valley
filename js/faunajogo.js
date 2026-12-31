// Os 60 bichos das Terras Vastas na tela: mesma tinta, contorno, luz e sombra dos outros monstros. Quem desenhou foi o ChatGPT no Yoka Studio.
import * as THREE from 'three';
import { MOBS } from './data.js'; import { toon, OL } from './mats.js'; import { Rig, memo, S, K, cl, ss } from './rig.js'; import { MV } from './golpes.js';
import { bestiario } from './fauna.js'; import { criatura } from './fauna-modelo.js';
const FI = Object.fromEntries(bestiario.map(d => [d.k, d])), ALT = 1.9; // altura comum, para a foto do bestiário caber
export const DAFAUNA = k => !!FI[k];
const molde = k => memo('fauna' + k, () => { const M = {}, o = criatura(FI[k], M); o.F.solta(); M.pronto = 1; return M; });
export class Fauna {
  constructor(k, scale = 1) {
    const D = this.D = FI[k], M = molde(k), o = criatura(D, M); this.kk = k; this.d = MOBS[k]; this.k0 = D.h / ALT * scale; this.esc = scale; this.R = this.d.r * scale; this.top = D.h * scale; this.A = o.A; this.an = o.anim; this.g = new THREE.Group(); this.s = new THREE.Group(); o.g.scale.setScalar(ALT / D.h); this.s.add(o.g); this.g.add(this.s); const gr = D.h > 2.6; this.m = toon({ rim: .35, see: gr ? 1 : 0 }); /* o grandão entre a câmera e o herói abre um buraco, como as casas */
    this.sk = new THREE.Skeleton(o.F.ossos, M.inv); const mk = (g, m, sh) => { const x = new THREE.SkinnedMesh(g, m); x.boundingSphere = g.boundingSphere; x.boundingBox = new THREE.Box3(); x.bind(this.sk, new THREE.Matrix4()); x.castShadow = x.receiveShadow = !!sh; x.frustumCulled = false; x.raycast = () => { }; this.s.add(x); return x; };
    mk(M.geo, this.m, 1); mk(M.geo, gr ? OL.see : OL.b); if (M.glow) { this.gm = new THREE.MeshBasicMaterial({ vertexColors: true }); mk(M.glow, this.gm); }
    this.q = {}; this.born = this.y = this.tt = this.pa = this.fl = this.rec = this.trs = 0; this.t = Math.random() * 20; this.st = 0; this.dv = 9; this.cl = 2; this.mv = ''; this.vg = 1 + Math.random() * 9; }
  desvia() { this.dv = 0; } // a simulação avisou que ele esquivou
  tick(dt, st, fl, v, o = {}) {
    this.t += dt; this.born = Math.min(1, this.born + dt * 2.2); if (st !== this.st) { this.st = st; this.tt = 0; } this.tt += dt; if (fl & 4) st = v = 0;
    const e = this.born, n = e < 1 ? 1 - Math.pow(1 - e, 3) + S(e * Math.PI) * .12 : 1; this.s.scale.setScalar(this.k0 * Math.max(.05, n)); const g = this.g.rotation.y, tr = Math.atan2(S(g - this.pa), K(g - this.pa)) / Math.max(dt, .004); this.pa = g; this.trs += (cl(tr, -8, 8) - this.trs) * Math.min(1, dt * 9);
    // o golpe segue o relógio da luta: prepara, bate e recupera junto com o aviso no chão. O primeiro golpe usa a animação principal; os outros, os dois especiais da espécie
    const M = MV[o.mv] || {}, C = this.an.clipes; this.dv += dt; if (st > 1 && this.mv !== o.mv) { this.mv = o.mv; const n = this.d.mv.indexOf(o.mv); this.cl = n === 0 ? 2 : n === 1 ? 5 : 6; } const c = this.cl, a = c === 2 ? .256 : .2, b = c === 2 ? .52 : .44;
    if (st > 1) this.vg = 6; if (st === 2) this.an.poe(c, a * ss(0, 1, this.tt / (M.w || .5)), dt); else if (st === 3) this.an.poe(c, a + (b - a) * Math.min(1, this.tt / (M.s || .3)), dt); else if (st === 4) this.an.poe(c, Math.min(1.01, b + (1 - b) * this.tt / (M.r || .5)), dt); else if (this.dv < .62) this.an.poe(3, this.dv / .62, dt);
    else if (v > .25 || fl & 4) { this.an.poe(1 * (v > .25), 0, dt); this.vg = Math.max(this.vg, 2.5); } else if ((this.vg -= dt) < 0) { this.an.poe(4, -this.vg / 3.2, dt); if (this.vg < -3.2) this.vg = 7 + Math.random() * 10; } else this.an.poe(0, 0, dt); // parado, de vez em quando faz o gesto dele: fareja, afia a arma, arruma as penas
    this.an.tick(dt, { v: st > 1 ? 0 : Math.min(v / this.esc, C[1].v * 2.4), tr: cl(this.trs * .25, -1, 1) });
    if (this.rec > 0) { this.rec = Math.max(0, this.rec - dt * 5); this.A.ch.rotation.x -= this.rec * .28; this.A.head.rotation.x -= this.rec * .3; } if (fl & 4) { this.A.head.rotation.z += S(this.t * 5) * .35; this.A.ch.rotation.z += S(this.t * 5 + 1) * .12; }
    this.luz(dt, st, fl); }
}
for (const k of ['hit', 'luz', 'sp', 'dispose']) Fauna.prototype[k] = Rig.prototype[k];
