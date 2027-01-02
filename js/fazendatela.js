// A cara da fazenda a vapor: canteiros médio e grande, o moinho gigante com a esteira dos javalis, o posto de recarga e o robô que aduba sozinho.
import * as THREE from 'three';
import { Kit, TM, OL, mesh, U } from './mats.js'; import { LITE } from './device.js'; import { AR, HF } from './areas.js'; import { ADUBO } from './abismo.js'; import { CARGA, LCS, PASSO, cargaDe, posto } from './horta.js'; import { Beast } from './beasts.js';
const S = Math.sin, K = Math.cos, PI = Math.PI, HP = PI / 2, M = new Map(), lum = (k, f) => { if (!M.has(k)) { const q = new Kit(); f(q); M.set(k, q.geo()); } return M.get(k); }, rnd = (a, b) => a + Math.random() * (b - a), cl = (x, a, b) => Math.max(a, Math.min(b, x));
const LAT = ['#9a5f14', '#ffc040'], COB = ['#8a4a34', '#e8a070'], FER = ['#3c3a4a', '#7d7a90'], MAD = ['#6a4330', '#c98f55'], PED = ['#7a7286', '#cfc6cc'], PANO = ['#c9783a', '#ffe2a0'], VERM = ['#8a2f2a', '#e8604a'];
// Engrenagem deitada no plano xy, com dentes
const engre = (k, r, n, c, p, rz = 0, e = .14) => { k.tor(r * .8, r * .13, c, p, [0, 0, rz], 26); k.cyl(r * .22, r * .22, e * 1.7, COB, p, [HP, 0, 0], 12); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + rz; k.box(r * .2, r * .24, e, c, [p[0] + S(a) * r, p[1] + K(a) * r, p[2]], [0, 0, -a], .02); } for (let i = 0; i < 4; i++) { const a = i * HP + rz; k.box(r * .13, r * .75, e * .7, c, [p[0] + S(a) * r * .42, p[1] + K(a) * r * .42, p[2]], [0, 0, -a], .02); } };
const rebites = (k, r, y, n, c = LAT) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; k.ball(.055, c, [S(a) * r, y, K(a) * r], undefined, undefined, 6); } };
// Terra do canteiro. s: 1 médio, 2 grande. Caixa de madeira com cantoneira de latão e leiras
export function canteiroG(s) {
  return lum('fzcant' + s, k => { const L = LCS[s] - .1, n = s === 1 ? 6 : 8, p = L * 2 / n; k.box(L * 2 - .2, .3, L * 2 - .2, ['#4a2c2c', '#7a4c3a'], [0, .02, 0], undefined, .06); for (const q of [-1, 1]) { k.box(L * 2, .42, .2, ['#6a4030', '#b87a4a'], [0, .08, q * (L - .1)], undefined, .05); k.box(.2, .42, L * 2, ['#6a4030', '#b87a4a'], [q * (L - .1), .08, 0], undefined, .05); for (const w of [-1, 1]) { k.box(.42, .5, .42, LAT, [q * (L - .1), .1, w * (L - .1)], undefined, .06); k.ball(.1, COB, [q * (L - .1), .38, w * (L - .1)], undefined, undefined, 8); } }
    for (let j = 0; j < n; j++) k.ball(.5, ['#4a2c2c', '#85553f'], [-L + p * (j + .5), .15, 0], [p * .86, .38, L * 1.78], undefined, 10); });
}
// Onde fica cada planta dentro do canteiro
export const LUGP = [[[0, 0]], [[-1.35, 0], [1.35, 0]], [[0, 0], [-2.3, -2.2], [2.3, -2.2], [-2.3, 2.2], [2.3, 2.2]]];
// ---------- moinho gigante ----------
const ALT = 8.9, EST = [-1.55, 2.35], DOC = [2.5, 2.6];
function moinho() {
  const G = new THREE.Group(); G.add(mesh(lum('fzmoi', k => {
    k.sf = 1; k.cyl(2.35, 2.6, .5, PED, [0, .1, -1.5], undefined, 18); k.sf = undefined; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; k.box(.72, .42, .4, PED, [S(a) * 2.22, .5, -1.5 + K(a) * 2.22], [0, a, 0], .1); }
    k.lathe([[2.1, 0], [1.86, 1.5], [1.62, 3.4], [1.4, 5.6], [1.28, 7.6], [.02, 7.6]], ['#d8cbb2', '#fff3dc'], [0, .5, -1.5], undefined, 20); for (const [y, r] of [[.75, 2.12], [3.1, 1.73], [5.5, 1.48], [7.9, 1.34]]) { k.tor(r, .1, LAT, [0, y, -1.5], [HP, 0, 0], 30); } for (const y of [3.1, 5.5]) for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; k.ball(.06, COB, [S(a) * (y > 4 ? 1.58 : 1.84), y, -1.5 + K(a) * (y > 4 ? 1.58 : 1.84)], undefined, undefined, 6); }
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; k.cyl(.07, .1, 7.3, MAD, [S(a) * 1.72, 4.1, -1.5 + K(a) * 1.72], [-K(a) * .105, 0, S(a) * .105], 6); }
    // varanda
    k.cyl(2.25, 2.1, .14, MAD, [0, 2.75, -1.5], undefined, 22); k.tor(2.2, .05, LAT, [0, 3.35, -1.5], [HP, 0, 0], 34); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; k.cyl(.035, .035, .6, LAT, [S(a) * 2.2, 3.06, -1.5 + K(a) * 2.2], undefined, 6); }
    // porta e janelas
    k.box(1.02, 1.7, .2, MAD, [0, 1.3, .48], [-.1, 0, 0], .06); k.tor(.55, .1, LAT, [0, 2.06, .44], [-.1, 0, 0], 20, PI); k.ball(.08, LAT, [.32, 1.3, .62], undefined, undefined, 8);
    // chapéu de cobre com chaminé
    k.lathe([[1.62, 0], [1.7, .18], [1.42, .9], [.9, 1.55], [.3, 1.9], [.02, 1.95]], COB, [0, 8.05, -1.5], undefined, 20); k.tor(1.64, .1, LAT, [0, 8.12, -1.5], [HP, 0, 0], 30); k.cyl(.05, .09, .9, LAT, [0, 10.3, -1.5], undefined, 8); k.ball(.16, LAT, [0, 10.8, -1.5], undefined, undefined, 10); k.cyl(.26, .3, 1.7, FER, [-.85, 9.5, -2.1], undefined, 10); k.cyl(.38, .3, .24, LAT, [-.85, 10.4, -2.1], undefined, 10);
    k.cyl(.3, .38, 1.5, FER, [0, ALT, -.4], [HP, 0, 0], 12); k.cyl(.48, .48, .2, LAT, [0, ALT, -.1], [HP, 0, 0], 14);
    // canos que descem da torre até a esteira e o posto
    for (const [x, c] of [[-1.25, COB], [1.3, LAT]]) { k.cyl(.11, .11, 2.6, c, [x, 1.9, .3], [-.06, 0, 0], 8); k.ball(.17, c, [x, .62, .42], undefined, undefined, 8); k.cyl(.11, .11, 1.5, c, [x, .55, 1.1], [HP, 0, 0], 8); for (const y of [1.3, 2.4]) k.tor(.15, .04, LAT, [x, y, .33 - y * .03], [HP, 0, 0], 12); }
    // esteira: caixa, trilhos, arcos e relógio de pressão
    const [ex, ez] = EST; k.box(3.9, .34, 2.1, FER, [ex, .16, ez], undefined, .08); for (const z of [-1, 0, 1]) { k.box(3.9, .16, .12, LAT, [ex, .52, ez + z * .98], undefined, .03); } for (const x of [-1.8, 1.8]) for (const z of [-1, 1]) { k.cyl(.06, .08, 1.05, LAT, [ex + x, .95, ez + z * .98], undefined, 8); k.ball(.11, COB, [ex + x, 1.5, ez + z * .98], undefined, undefined, 8); } for (const z of [-1]) k.cyl(.045, .045, 3.6, LAT, [ex, 1.36, ez + z * .98], [0, 0, HP], 6); for (let i = 0; i < 9; i++) k.ball(.05, LAT, [ex - 1.7 + i * .425, .2, ez + 1.06], undefined, undefined, 6);
    k.cyl(.36, .36, .12, LAT, [ex + 1.55, 1.78, ez - 1], [HP, 0, 0], 18); k.cyl(.3, .3, .14, ['#fff3dc', '#ffffff'], [ex + 1.55, 1.78, ez - .99], [HP, 0, 0], 18);
    // posto: piso, arco, bateria de vidro e bobina
    const [dx, dz] = DOC; k.cyl(1.05, 1.2, .2, FER, [dx, .08, dz], undefined, 18); k.tor(1, .07, LAT, [dx, .19, dz], [HP, 0, 0], 26); for (const s of [-1, 1]) { k.box(.24, 1.9, .34, MAD, [dx + s * 1, 1, dz - .75], undefined, .05); k.box(.34, .2, .44, LAT, [dx + s * 1, .2, dz - .75], undefined, .05); } k.tor(1, .14, COB, [dx, 1.9, dz - .75], undefined, 22, PI); k.box(1.9, 1.9, .1, ['#4a3340', '#8a5f58'], [dx, 1, dz - .9], undefined, .03);
    for (const y of [.35, 1.95]) k.cyl(.3, .3, .16, LAT, [dx + 1.5, y, dz - .1], undefined, 14); k.cyl(.1, .1, .3, COB, [dx + 1.5, 2.15, dz - .1], undefined, 8); for (let i = 0; i < 4; i++) k.tor(.2 - i * .03, .045, COB, [dx, 2.95 + i * .13, dz - .75], [HP, 0, 0], 16); k.ball(.19, LAT, [dx, 3.52, dz - .75], undefined, undefined, 10);
  }), TM.see, OL.see));
  const lz = new THREE.Mesh(lum('fzmoil', k => { for (const [y, a, r] of [[4.3, .9, 1.58], [4.3, -.9, 1.58], [6.5, 0, 1.36], [4.3, PI, 1.58]]) { k.cyl(.3, .3, .1, ['#ffb04a', '#fff0b0'], [S(a) * r, y, -1.5 + K(a) * r], [HP, 0, -a], 14); } k.ball(.1, ['#ffb04a', '#fff6d0'], [0, 2.28, .58]); }), TM.glow); G.add(lz);
  { const k2 = lum('fzmoia', k => { for (const [y, a, r] of [[4.3, .9, 1.58], [4.3, -.9, 1.58], [6.5, 0, 1.36]]) k.tor(.34, .07, LAT, [S(a) * r, y, -1.5 + K(a) * r], [0, a, 0], 18); }); G.add(mesh(k2, TM.see, OL.see)); }
  // pás: quatro braços de treliça com pano
  const P = G.pas = new THREE.Group(); P.position.set(0, ALT, .5); P.add(mesh(lum('fzpas', k => { k.cyl(.42, .5, .5, LAT, [0, 0, 0], [HP, 0, 0], 14); k.ball(.34, COB, [0, 0, .28], [1, 1, .7]); for (let i = 0; i < 4; i++) { const a = i * HP, R = (x, y, z = 0) => [x * K(a) + y * S(a), -x * S(a) + y * K(a), z]; k.box(.2, 5.5, .16, MAD, R(0, 2.75), [0, 0, -a], .04); k.box(.09, 4.1, .09, MAD, R(1.25, 3.3), [0, 0, -a], .02); for (let j = 0; j < 6; j++) k.box(1.35, .09, .09, MAD, R(.64, 1.35 + j * .78), [0, 0, -a], .02); k.box(1.08, 3.9, .05, i % 2 ? PANO : VERM, R(.66, 3.3, -.06), [0, 0, -a], .01); k.ball(.13, LAT, R(0, 5.5), undefined, undefined, 8); } }), TM.see, OL.see)); G.add(P);
  // engrenagens à mostra
  G.eg = [[1.95, 1.5, .55, .72, 12, LAT], [2.62, 2.35, .5, .46, 9, COB], [-2.05, 1.35, .5, .6, 11, COB]].map(([x, y, z, r, n, c]) => { const o = mesh(lum('fzeg' + r, k => engre(k, r, n, c, [0, 0, 0])), TM.see, OL.see); o.position.set(x, y, z); o.r = r; G.add(o); return o; });
  // esteira que anda: ripas, rolos e ponteiro
  const E = G.rip = new THREE.Group(); E.position.set(EST[0], .42, EST[1]); for (const z of [-1, 1]) E.add(mesh(lum('fzrip', k => { for (let i = 0; i < 12; i++) k.box(.24, .07, .8, i % 2 ? ['#5a3a2c', '#a4693f'] : ['#4a2f2a', '#8a5a3a'], [-1.65 + i * .3, 0, 0], undefined, .02); }), TM.see, null, [0, 0, z * .49])); G.add(E); G.rol = [-1, 1].map(s => { const o = mesh(lum('fzrol', k => { k.cyl(.2, .2, 1.9, COB, [0, 0, 0], [HP, 0, 0], 12); k.box(.3, .08, 1.92, LAT, [0, 0, 0]); k.box(.08, .3, 1.92, LAT, [0, 0, 0]); }), TM.see, OL.see); o.position.set(EST[0] + s * 1.84, .4, EST[1]); G.add(o); return o; });
  const pt = G.pt = new THREE.Mesh(lum('fzpt', k => k.box(.05, .24, .03, '#c23b32', [0, .1, 0])), TM.base); pt.position.set(EST[0] + 1.55, 1.78, EST[1] - .9); G.add(pt);
  // bateria de vidro: o líquido sobe com a carga
  const q = G.liq = new THREE.Mesh(lum('fzliq', k => k.cyl(.21, .21, 1.4, ['#3ac0e8', '#c8fbff'], [0, .7, 0], undefined, 14)), TM.glow); q.position.set(DOC[0] + 1.5, .44, DOC[1] - .1); const v = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, 1.44, 16), new THREE.MeshBasicMaterial({ color: '#bfefff', transparent: true, opacity: .22, depthWrite: false })); v.position.set(DOC[0] + 1.5, 1.15, DOC[1] - .1); G.add(q, v);
  G.jv = []; G.vel = 0; G.ang = 0; return G;
}
// ---------- robô ----------
function robo() {
  const G = new THREE.Group(), C = G.c = new THREE.Group(); G.add(C); C.add(mesh(lum('fzrob', k => {
    k.lathe([[.02, 0], [.36, 0], [.46, .1], [.5, .3], [.46, .56], [.36, .66], [.02, .66]], LAT, [0, .3, 0], undefined, 18); for (const y of [.42, .84]) k.tor(y < .5 ? .475 : .44, .045, COB, [0, y, 0], [HP, 0, 0], 24); rebites(k, .5, .6, 12, COB);
    k.box(.42, .26, .1, MAD, [0, .6, .46], undefined, .04); k.tor(.1, .025, LAT, [0, .6, .52], undefined, 14); // portinhola
    k.cyl(.2, .26, .1, FER, [0, 1, 0], undefined, 12); k.ball(.36, COB, [0, 1.2, 0], [1, .86, 1], undefined, 16); k.tor(.345, .04, LAT, [0, 1.14, 0], [HP, 0, 0], 24); k.cyl(.23, .26, .2, LAT, [0, 1.24, .28], [HP, 0, 0], 16); k.cyl(.19, .19, .05, '#1c2a44', [0, 1.24, .375], [HP, 0, 0], 16);
    for (const s of [-1, 1]) { k.cyl(.09, .09, .1, LAT, [s * .36, 1.2, 0], [0, 0, HP], 10); k.ball(.06, VERM, [s * .43, 1.2, 0], undefined, undefined, 8); } k.cyl(.02, .02, .3, LAT, [.2, 1.6, -.05], [0, 0, -.25], 6); k.ball(.055, VERM, [.24, 1.76, -.05], undefined, undefined, 8);
    // mochila: caldeira, chaminé e balde de adubo
    k.cyl(.24, .24, .62, COB, [0, .72, -.5], undefined, 14); k.tor(.24, .035, LAT, [0, .55, -.5], [HP, 0, 0], 16); k.tor(.24, .035, LAT, [0, .9, -.5], [HP, 0, 0], 16); k.cyl(.07, .08, .66, FER, [-.17, 1.32, -.5], undefined, 8); k.cyl(.12, .08, .12, LAT, [-.17, 1.66, -.5], undefined, 10); k.cyl(.17, .12, .2, MAD, [.12, 1.12, -.5], undefined, 10);
    for (const s of [-1, 1]) { k.box(.12, .16, .7, FER, [s * .38, .24, 0], undefined, .04); }
    k.ball(.11, LAT, [-.5, .78, 0], undefined, undefined, 10); k.cyl(.06, .07, .36, FER, [-.58, .6, .08], [-.3, 0, -.2], 8); k.ball(.1, COB, [-.63, .42, .14], undefined, undefined, 8);
  }), TM.see, OL.see));
  const ol = G.ol = new THREE.Mesh(lum('fzolho', k => { k.cyl(.15, .15, .03, ['#3ac0e8', '#e8ffff'], [0, 0, 0], [HP, 0, 0], 16); }), new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true })); ol.position.set(0, 1.24, .405); C.add(ol); const pu = G.pu = new THREE.Mesh(new THREE.CircleGeometry(.055, 12), new THREE.MeshBasicMaterial({ color: '#10203a' })); pu.position.set(0, 1.24, .425); C.add(pu);
  const ad = G.ad = new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 6), new THREE.MeshLambertMaterial({ color: '#8fe05a' })); ad.scale.y = .5; ad.position.set(.12, 1.22, -.5); C.add(ad);
  // braço com a colher de espalhar
  const b = G.br = new THREE.Group(); b.position.set(.5, .78, 0); b.add(mesh(lum('fzbra', k => { k.ball(.11, LAT, [0, 0, 0], undefined, undefined, 10); k.cyl(.055, .065, .4, FER, [.05, -.02, .2], [HP, 0, 0], 8); k.ball(.085, COB, [.05, -.02, .42], undefined, undefined, 8); k.cyl(.035, .035, .3, LAT, [.05, 0, .58], [HP - .2, 0, 0], 8); k.lathe([[.02, 0], [.12, .02], [.17, .1], [.15, .1], [.02, .04]], LAT, [.05, .02, .8], undefined, 14); }), TM.see, OL.see)); C.add(b);
  G.ro = []; for (const s of [-1, 1]) for (const z of [-.27, .27]) { const o = mesh(lum('fzrod', k => { k.cyl(.21, .21, .13, FER, [0, 0, 0], [0, 0, HP], 16); k.cyl(.12, .12, .15, LAT, [0, 0, 0], [0, 0, HP], 12); for (let i = 0; i < 8; i++) { const a = i * PI / 4; k.box(.14, .06, .08, FER, [0, S(a) * .21, K(a) * .21], [-a, 0, 0], .01); } }), TM.see, OL.see); o.position.set(s * .44, .21, z); G.add(o); G.ro.push(o); }
  G.a = 0; G.v = 0; G.jg = 0; G.tr = -1; return G;
}
// Empurra o herói para fora do que é sólido
const fora = (me, x, z, r) => { const dx = me.x - x, dz = me.z - z, d = Math.hypot(dx, dz) || 1; if (d < r) { me.x += dx / d * (r - d); me.z += dz / d * (r - d); } };
const fora2 = (r, x, z, m) => { const dx = r.px - x, dz = r.pz - z, d = Math.hypot(dx, dz) || .01; if (d < m) { r.px = x + dx / d * m; r.pz = z + dz / d * m; } };
export class Fazenda {
  constructor(G) { this.G = G; this.m = this.r = null; }
  tick(dt, me, v, fx, real) { // real: falso enquanto a pessoa arruma a horta
    const ho = real ? v.ho : v.ho && { ...v.ho, ...this.pv }, H = AR.horta, T = U.time.value, G = this.G; if (!ho) return; const carga = cargaDe(ho, Date.now() / 1000) / CARGA;
    if (ho.w && !this.m) G.add(this.m = moinho()); const m = this.m; if (m) m.visible = !!ho.w;
    if (m && ho.w) {
      const x = H.x + ho.w[0], z = H.z + ho.w[1], y = HF(x, z) - .05, lg = Math.hypot(me.x - x, me.z - z); m.position.set(x, y, z); const n = ho.j, alvo = n ? 1 : 0; m.vel += (alvo - m.vel) * Math.min(1, dt * 1.5); m.ang += dt * (.28 + m.vel * (.25 + n * .12)); m.pas.rotation.z = -m.ang; m.eg.forEach((e, i) => { e.rotation.z = (i % 2 ? -1 : 1) * m.ang * 1.9 / e.r; });
      m.es = ((m.es || 0) + dt * m.vel * 2.5) % .6; m.rip.position.x = EST[0] - m.es + .3; m.rol.forEach(o => { o.rotation.z += dt * m.vel * 9; }); m.pt.rotation.z = 1.9 - n * .9 + S(T * 9) * .06 * n; m.liq.scale.y = Math.max(.02, carga); m.liq.visible = carga > .01;
      while (m.jv.length < n) { const b = new Beast('filhote', .92), i = m.jv.length; b.g.position.set(EST[0] + (i % 2 ? .78 : -.82) + (i > 1 ? .12 : 0), .44, EST[1] + (i > 1 ? .49 : -.49)); b.g.rotation.y = HP; b.px = b.g.position.x; m.add(b.g); m.jv.push(b); b.g.scale.setScalar(.01); b.cr = 0; } while (m.jv.length > n) m.remove(m.jv.pop().g);
      if (lg < 60) m.jv.forEach((b, i) => { b.cr = Math.min(1, b.cr + dt * 2); b.g.scale.setScalar(.01 + .99 * b.cr); b.tick(dt, 3, 0, 4.6 + i * .25, { up: 1 }); b.g.position.x = b.px + S(T * 1.1 + i * 2) * .1; if (Math.random() < dt * 2.4) fx.part(x + b.px - .45, y + .6, z + b.g.position.z, -rnd(.6, 1.6), rnd(.3, .9), rnd(-.3, .3), '#e8d8b8', .16, .5, 0, 2, .6); });
      if (lg < 45) { if (Math.random() < dt * (1.5 + n * 2)) fx.part(x - .85, y + 10.6, z - 2.1, rnd(-.2, .2), rnd(.8, 1.5), rnd(-.2, .2), '#eef2f8', rnd(.5, .9), rnd(1.4, 2.2), 2, -.3, .4); if (n && carga < 1 && Math.random() < dt * 6) { const a = rnd(0, 6.28); fx.part(x + DOC[0] + S(a) * .3, y + 3.5 + K(a) * .2, z + DOC[1] - .75, S(a) * 1.2, rnd(-.3, 1.4), rnd(-.5, .5), '#8fe8ff', .16, .35, 0, 1, 1); } }
      if (real && !me.voo) { fora(me, x, z - 1.5, 2.8); fora(me, x + EST[0] - .9, z + EST[1], 1.5); fora(me, x + EST[0] + .9, z + EST[1], 1.5); fora(me, x + DOC[0], z + DOC[1] - .9, 1); }
    }
    if (ho.o && !this.r) { G.add(this.r = robo()); const h = posto(ho); this.r.px = H.x + h[0]; this.r.pz = H.z + h[1]; } const r = this.r; if (!r) return; r.visible = !!ho.o; if (!ho.o) return;
    const o = ho.o, h = posto(ho), cx = H.x + h[0], cz = H.z + h[1], tf = real && o.a, agr = Date.now() / 1000; let tx = cx, tz = cz, v0 = 4.5, falta = 9;
    if (tf && ho.c[tf[0]]) { const c = ho.c[tf[0]], q = LCS[c[2] | 0] + .75, X = H.x + c[0], Z = H.z + c[1], dx = r.px - X, dz = r.pz - Z, a = Math.max(Math.abs(dx), Math.abs(dz)) || 1; r.ult = [X, Z, tf[1], tf[2]]; if (a <= q + .15) { tx = r.px; tz = r.pz; } else { tx = X + cl(dx, -q, q); tz = Z + cl(dz, -q, q); } falta = tf[2] - agr; v0 = cl(Math.hypot(tx - r.px, tz - r.pz) / Math.max(.15, falta - .9), 3.5, 15); }
    const u = r.ult, joga = u && agr > u[3] - .95 && agr < u[3] + .35; if (u && agr > u[3] + .6) r.ult = null; const esp = u && !tf && r.ult; // termina o gesto antes de ir embora
    const dx = tx - r.px, dz = tz - r.pz, d = Math.hypot(dx, dz), anda = !joga && !esp && d > .06; r.v += ((anda ? Math.min(v0, d * 5 + .4) : 0) - r.v) * Math.min(1, dt * 9); if (d > .01 && anda) { const q = Math.min(d, r.v * dt); let ex = dx / d, ez = dz / d; if (ho.w) { const mx = H.x + ho.w[0] - r.px, mz = H.z + ho.w[1] - 1.5 - r.pz, l = Math.hypot(mx, mz) || 1, fr = mx * ex + mz * ez, la = mx * ez - mz * ex; if (fr > 0 && fr < d && Math.abs(la) < 3.05) { const g = (la < 0 ? -1 : 1) * Math.asin(Math.min(1, 3.1 / l)), c = K(g), e = S(g), ux = mx / l, uz = mz / l; ex = ux * c - uz * e; ez = ux * e + uz * c; } } r.px += ex * q; r.pz += ez * q; if (ho.w) fora2(r, H.x + ho.w[0], H.z + ho.w[1] - 1.5, 3); } // dá a volta na torre do moinho
    const na = joga || esp ? Math.atan2(u[0] - r.px, u[1] - r.pz) : anda ? Math.atan2(dx, dz) : 0; r.a += Math.atan2(S(na - r.a), K(na - r.a)) * Math.min(1, dt * 9); const em = !tf && !anda && !esp, lc = ho.c.some(c => Math.max(Math.abs(r.px - H.x - c[0]), Math.abs(r.pz - H.z - c[1])) < LCS[c[2] | 0]); r.h = (r.h || 0) + ((lc ? .4 : em && ho.w ? .2 : 0) - (r.h || 0)) * Math.min(1, dt * 10);
    const sem = !o.l || carga * CARGA < 160 && !ho.j, y = HF(r.px, r.pz) - .03 + r.h; r.position.set(r.px, y, r.pz); r.rotation.y = r.a; for (const w of r.ro) w.rotation.x += dt * r.v * 4.6; r.c.position.y = S(T * 11) * .012 * (sem ? 0 : 1) + Math.abs(S(T * r.v * 2.4)) * .03 * Math.min(1, r.v); r.c.rotation.set(sem ? .22 : r.v * .018 + (joga ? .12 : 0), em && !sem ? S(T * .7) * .25 : 0, S(T * 9) * .02 * Math.min(1, r.v));
    r.jg += ((joga ? 1 : 0) - r.jg) * Math.min(1, dt * 10); r.br.rotation.set(-.15 - r.jg * (.9 + S(T * 16) * .45), 0, 0); const pis = (T * .37) % 1 > .965; r.ol.scale.set(1, sem ? .18 : pis ? .1 : 1, 1); r.ol.material.color.set(sem ? '#6a6478' : '#ffffff'); r.pu.scale.setScalar(sem ? .01 : pis ? .01 : 1); r.pu.position.x = em ? S(T * 1.1) * .05 : 0;
    const s = tf ? tf[1] : (o.s.find(q => q && q[1] > 0) || [])[0]; r.ad.visible = !!s; if (s) r.ad.material.color.set(ADUBO[s].c); const lg = Math.hypot(me.x - r.px, me.z - r.pz); if (lg > 45) return;
    if (!sem && Math.random() < dt * (1.5 + r.v * 1.6)) { const c = K(r.a), e = S(r.a); fx.part(r.px - .17 * c - .5 * e, y + 1.75, r.pz + .17 * e - .5 * c, rnd(-.15, .15), rnd(.7, 1.3), rnd(-.15, .15), '#eef2f8', rnd(.16, .3), rnd(.6, 1), 2, -.2, .5); }
    if (joga && real) { const c = K(r.a), e = S(r.a), bx = r.px + .5 * c + .8 * e, bz = r.pz - .5 * e + .8 * c, by = y + 1.1; for (let n = dt * (LITE ? 30 : 90); n > 0; n--) { if (n < 1 && Math.random() > n) break; const a = rnd(0, 6.28), q = Math.sqrt(Math.random()) * 1.7, X = u[0] + S(a) * q, Z = u[1] + K(a) * q, V = rnd(.45, .7); fx.part(bx, by, bz, (X - bx) / V, (y + .3 - by) / V + 5.5 * V, (Z - bz) / V, ADUBO[u[2]].c, rnd(.1, .2), V, 0, 11, 0); } }
    if (em && ho.w && ho.j && carga < .999 && Math.random() < dt * 9) fx.part(r.px + rnd(-.5, .5), y + rnd(.2, 1.3), r.pz + rnd(-.5, .5), 0, rnd(.4, 1.1), 0, '#8fe8ff', .15, .5, 0, 0, .5);
  }
  onde(v) { const h = posto(v.ho); return this.r ? { x: this.r.px, z: this.r.pz } : { x: AR.horta.x + h[0], z: AR.horta.z + h[1] }; }
}
