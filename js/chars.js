import { chapeu } from './chapeuchef.js';
import { WNPCO } from "./vastogente.js"; // Heróis chibi: cabeça esculpida com rosto anime, cabelo em mechas, roupas por classe, armas e animação por juntas.
import { vesteDread, rostoDread } from './dread.js'; import { Traje, leTraje, ehTraje } from './trajes10.js'; import { forjar } from './katanas10.js'; import { forjarM } from './katanasmundo.js'; import { forjarT } from './katanastema.js';
import { posa as posaFerr } from './ferramenta.js'; import { swayOL } from './mats.js';
import * as THREE from 'three';
import { U, toon, TM, OL, mesh, Kit, tex } from './mats.js';
import { sculpt } from './sculpt.js';
import { formaDe, EXPR, headG, faceG, faceM, hairG, lacoG, corta, babado, mao, coxa, pe, HSTG } from './corpo.js';
import { RAR } from './data.js';
import { KF, pose } from './poses.js'; import { passagem } from './anima-passagem.js'; import { armaCabelo } from './anima-cabelo.js'; import { estilo, estiloArma, passoDe } from './anima-estilos.js'; import { JEITO, DH, corrida } from './jeito.js';
import { Vivo, GESTO, env } from './vivo.js'; import { SK, junta, membroG, troncoG, esqueleto, malhaS, pernaIK, passo, Capa } from './pele.js';
import { broca } from './brocas.js'; import { armaN, vesteN } from './pecas125.js'; import { ehNova } from './novos.js'; import { traje } from './bastiao.js'; import { ehAurora, elmoAberto, pecaA, botaA } from './aurora.js'; import { TEMAS } from './temas.js'; import { elmo } from './elmos50.js'; import { ehVivo, elmoVivo } from './elmosvivos.js'; import { couraca } from './couracas50.js'; import { Micotraje } from './micotraje.js';
import { rostoM, RostoVivo } from './olhos.js'; import { atelier } from './atelier.js'; import { tracos } from './tracos.js'; import { chifresM, lavaM } from './pesadas.js'; import { adaga } from './adagas.js'; import { bastao } from './bastoes.js'; import { posturaEst, DHG, IDG } from './duasarmas.js'; import { LUGARES } from './instrumentos.js'; import { elmoG, peitoG, ombroG, luvaG, botaG, peG, amulG, armaG, roupaN, cabecaN } from './vestes.js';
export const SKIN = ['#ffe3d0', '#f8cba6', '#e0a477', '#b0744b', '#7a4a32', '#4f2f22', '#ffd2c4'], PELE = ['#ffe3d0', '#f8cba6', '#e0a477', '#b0744b', '#7a4a32', '#4f2f22', '#ffd2c4', '#c23c28', '#cfe6d6'], HAIR = ['#3a2a2a', '#8a5230', '#f2c14e', '#e9e4f2', '#d8483e', '#4f7fe0', '#e88bb5', '#3fae8a', '#1d2a4a', '#b9a2ff', '#ff9a4a', '#ffffff', '#9a3f2a'], EYES = ['#3f8fe0', '#3fa866', '#b0702c', '#8a56d8', '#d8434f', '#e0a020', '#2f2a3a', '#ff7fb8'], HST = g => HSTG[g ? 1 : 0], DYE = [null, '#c8364a', '#2f5fc4', '#2f8f5b', '#6a3fb0', '#e0803a', '#2b2f45', '#e88bb5', '#2a9d9a'], MARK = ['Nenhuma', 'Sardas', 'Cicatriz', 'Pintura', 'Estrela', 'Gota rúnica'], ACC = ['Nenhum', 'Óculos', 'Laço', 'Flor', 'Cachecol', 'Pena'], ALT = ['Baixa', 'Média', 'Alta'], GEN = ['Masculino', 'Feminino'];
const NPCO = { ...WNPCO, base: {}, brisa: { c: ['#f7fbff', '#4fb6d8', '#ffd76a'] }, cereja: { c: ['#ffe9ef', '#e8748f', '#8c4a5c'], f: 'orelhas' }, brasa: { c: ['#3a2226', '#e4532f', '#ffbf5e'], f: 'chifres' }, celeste: { c: ['#ffffff', '#8fb8ff', '#ffd45e'], f: 'asas' }, rainha: { c: ['#efe0ff', '#4b2a8f', '#8ff0e8'], f: 'asas' }, nbalt: { c: ['#f2e4c6', '#27406e', '#dca04e'] }, ncica: { c: ['#fff0dc', '#8a3f5c', '#ffc95a'] }, nnilo: { c: ['#f4f1e4', '#2f6b86', '#d9a93c'] }, nolga: { c: ['#fff4e0', '#c8643a', '#8fb84a'] }, nrei: { c: ['#fff6e2', '#b8303f', '#ffd45e'], f: 'coroa' }, nisolde: { c: ['#eef3fa', '#8f2f42', '#e8b64c'] }, nodete: { c: ['#f4eaff', '#4a3a8f', '#8ff0e0'] }, ndario: { c: ['#e8d6b8', '#5a4038', '#ff9a4a'] }, ncelia: { c: ['#fff4f7', '#e06a94', '#ffe27a'] }, nquitute: { c: ['#fffaf0', '#c8402f', '#ffd45e'] }, nbento: { c: ['#f0eed6', '#3a8a8f', '#ffc95a'] }, nroca: { c: ['#fff3dc', '#7a8f3a', '#d9a93c'] }, nroca2: { c: ['#fff3dc', '#b5603a', '#e8c25a'] },
  vhiba: { c: ['#f4dcc0', '#8a3428', '#ffb04a'], qm: 1, hk: '#3a2a30', ht: 'ferreira' }, vtanu: { c: ['#fff0d0', '#3f7a5a', '#e8a03a'], qm: 1, pd: 'folha', ht: 'tanuki' }, vkoto: { c: ['#e4e4f2', '#5a5f8a', '#a8c8e8'], qm: 1, pd: 'onda' }, vakar: { c: ['#fff6e4', '#e0583a', '#ffd45e'], qm: 1, pd: 'flor', f: 'halo' }, vnuri: { c: ['#efe6f6', '#4a3a6a', '#c9a24a'], qm: 1, hk: '#2f2648', ht: 'nuri' }, vmits: { c: ['#fff4ea', '#a82a4a', '#ffd45e'], qm: 1, pd: 'flor', ht: 'gata' },
  kharu: { c: ['#eef2fa', '#2a4370', '#e8b84a'], qm: 1, ht: 'kasa', hk: '#1c2a4a' }, ksayo: { c: ['#ffffff', '#fbf7f2', '#d8a83a'], qm: 1, hk: '#c8242e', ht: 'miko' }, ktets: { c: ['#d8c8a8', '#4a3f3a', '#c8502a'], qm: 1, hk: '#2a2422', ht: 'faixa' }, kkiku: { c: ['#f4ecff', '#5a3a7a', '#e8c25a'], qm: 1, pd: 'flor' }, kmomo: { c: ['#fff4f8', '#e88aa8', '#7fae5a'], qm: 1, pd: 'flor' }, kume: { c: ['#efe6d4', '#7a6a8a', '#c89a5a'], qm: 1, pd: 'onda' }, kgoro: { c: ['#f0e4c4', '#5a7a4a', '#a8743a'], qm: 1, ht: 'kasa', hk: '#4a5a3a' }, kren: { c: ['#eef4dc', '#3f7a4a', '#c8a85a'], qm: 1, ht: 'faixa', hk: '#2f4a34', pd: 'folha' }, knagi: { c: ['#eefaff', '#3a86a8', '#ffb45a'], qm: 1, ht: 'kasa', pd: 'onda' }, kunka: { c: ['#f8e4b8', '#d8842a', '#7a3a1c'], qm: 1 }, khana: { c: ['#fff2ea', '#a83248', '#ffd45e'], qm: 1, pd: 'flor' }, kjin: { c: ['#cfd2da', '#33384a', '#8a2a2a'], qm: 1, hk: '#22252f' }, kyuki: { c: ['#ffffff', '#a8d0ee', '#e8f6ff'], qm: 1, pd: 'folha' }, kryo: { c: ['#e8e4d4', '#4a6a72', '#c8a04a'], qm: 1, ht: 'kasa' }, kinari: { c: ['#fffaf0', '#e8e0f0', '#e8622c'], qm: 1, ht: 'raposa', hk: '#c8301f', f: 'halo' }, knoivo: { c: ['#e8e8ee', '#22242e', '#e8c25a'], qm: 1, ht: 'raposa' }, knoiva: { c: ['#ffffff', '#fffafa', '#e84a3a'], qm: 1, ht: 'noiva' } };
// Quimono: gola cruzada, faixa larga, barra estampada e, para alguns, hakama. Serve para os moradores de Kazemori e para o seu herói
function quimono(T, H, a, b, m, o) {
  const S = Math.sin, K = Math.cos, h = o.hk; T.lathe([[.19, .02], [.215, .16], [.222, .28], [.17, .38], [.09, .42]], [b, lt(b, .12)], undefined, undefined, 22);
  if (h) { T.lathe([[.31, -.4], [.315, -.37], [.25, -.12], [.195, .08]], [h, lt(h, .16)], undefined, undefined, 18); for (let i = 0; i < 14; i++) { const t = i / 14 * 6.283; T.box(.018, .42, .014, dk(h, .72), [S(t) * .265, -.16, K(t) * .265], [-K(t) * .28, 0, S(t) * .28], .004); } for (const s of [-1, 1]) T.ext([[-.03, 0], [.03, 0], [.04, -.2], [-.02, -.23]], .012, m, [s * .035, .05, .215], [-.24, 0, s * .16]); }
  else { T.lathe([[.295, -.41], [.3, -.385], [.225, -.1], [.19, .08]], [b, lt(b, .16)], undefined, undefined, 26); T.lathe([[.302, -.42], [.303, -.385]], m, undefined, undefined, 26); T.ext([[-.02, .1], [.05, .1], [.12, -.4], [.06, -.41]], .02, lt(b, .3), [0, 0, .222], [-.22, 0, 0]); }
  T.lathe([[.206, .055], [.214, .08], [.214, .18], [.206, .205]], [m, lt(m, .25)], undefined, undefined, 24); T.lathe([[.219, .115], [.219, .14]], a, undefined, undefined, 24); T.ball(.026, a, [0, .128, .22], [1.2, 1, .6]);
  for (const s of [1, -1]) { T.ext([[-.028, .2], [.028, .2], [.028, -.13], [-.028, -.13]], .02, [a, '#ffffff'], [s * .062, .265, .196 + (s > 0 ? .006 : 0)], [-.2, 0, -s * .5]); T.ext([[-.02, .16], [.02, .16], [.02, -.08], [-.02, -.08]], .016, m, [s * .092, .275, .186], [-.2, s * .1, -s * .5]); } T.lathe([[.1, .4], [.115, .445]], [a, '#ffffff'], undefined, undefined, 16);
  if (o.pd && !h) for (let i = 0; i < 9; i++) { const t = i / 9 * 6.283 + .3, y = -.31 + (i % 2) * .1, r = .285 - (y + .31) * .24, P = [S(t) * r, y, K(t) * r]; if (o.pd === 'flor') { for (let j = 0; j < 5; j++) { const q = j * 1.2566, X = K(q) * .021, Y = S(q) * .021; T.ball(.0145, ['#ffffff', a], [P[0] + X * K(t), P[1] + Y, P[2] - X * S(t)], [1, 1, .5], [0, t, 0], 6); } T.ball(.01, m, [P[0] * 1.02, P[1], P[2] * 1.02], undefined, undefined, 5); } else if (o.pd === 'onda') { for (const q of [.034, .021]) T.tor(q, .005, '#ffffff', P, [0, t, 0], 12, Math.PI); } else T.ext([[0, .035], [.014, .008], [0, -.03], [-.014, .008]], .008, lt(b, .55), P, [-.2, t, i]); }
  if (o.ht === 'kasa') { H.lathe([[.6, .545], [.61, .56], [.36, .72], [.12, .845], [.02, .87]], ['#c89a52', '#f4dc9a'], [0, 0, -.02], [-.05, 0, 0], 26); for (let i = 1; i < 5; i++) H.tor(.13 + i * .105, .006, '#a87a3a', [0, .83 - i * .062, -.02], [1.52, 0, 0], 26); for (const s of [-1, 1]) H.box(.014, .34, .01, m, [s * .3, .42, .1], [.12, 0, s * .14], .004); }
  if (o.ht === 'raposa' || o.ht === 'noiva') { for (const s of [-1, 1]) { H.add(new THREE.ConeGeometry(.11, .27, 4), o.ht === 'noiva' ? '#ffffff' : ['#fffaf2', '#ffffff'], [s * .23, .84, -.02], [0, .78, -s * .28], [1, 1, .55]); H.add(new THREE.ConeGeometry(.062, .18, 4), '#e8622c', [s * .23, .825, .03], [0, .78, -s * .28], [1, 1, .55]); } }
  if (o.ht === 'raposa') { H.ball(.13, '#fffaf2', [.3, .58, .14], [.55, 1, .9], [0, .5, -.3], 12); H.add(new THREE.ConeGeometry(.045, .1, 8), '#fffaf2', [.385, .55, .19], [1.57, .9, 0]); for (const s of [-1, 1]) { H.box(.012, .014, .05, '#c8301f', [.36, .61, .15 + s * .055], [0, .4, s * .3], .003); H.add(new THREE.ConeGeometry(.034, .09, 4), '#fffaf2', [.3, .7, .14 + s * .06], [s * .2, 0, -.3]); } }
  if (o.ht === 'noiva') { H.lathe([[.45, .33], [.46, .4], [.42, .62], [.25, .8], [.05, .85]], ['#ffffff', '#fff4f4'], [0, .01, -.07], [-.16, 0, 0], 24); }
  if (o.ht === 'ferreira') { H.ball(.115, ['#2a2430', '#5a5060'], [.158, .2, .335], [1, 1.02, .3], [0, .36, 0], 16); H.tor(.112, .014, m, [.158, .2, .345], [0, .36, 0], 20); for (const [x, y, z, r, a, w] of [[.29, .27, .28, .5, .75, .16], [.05, .31, .375, -.85, .1, .14]]) H.box(w, .026, .02, '#2a2430', [x, y, z], [0, a, r], .006); H.tor(.432, .024, ['#7a2a22', '#c8503a'], [0, .5, -.045], [1.4, .06, 0], 32); for (const s of [0, 1]) H.box(.075, .3, .016, '#c8503a', [.03 + s * .08, .38, -.5], [.3, 0, .2 + s * .3], .006); T.box(.34, .4, .03, ['#5a3a2c', '#8a5a3f'], [0, -.06, .25], [-.2, 0, 0], .05); T.box(.05, .16, .04, m, [.1, .02, .275], [-.2, 0, .3], .01); }
  if (o.ht === 'tanuki') { for (const s of [-1, 1]) { H.ball(.135, ['#6a4a34', '#a87a54'], [s * .33, .86, 0], [1, 1.05, .5], [0, 0, -s * .35], 14); H.ball(.08, '#2a1c18', [s * .335, .865, .055], [1, 1, .4], [0, 0, -s * .35], 12); H.ball(.05, ['#5a3a2a', '#7a5238'], [s * .235, .085, .285], [1.25, .6, .3], [0, s * .6, s * .15], 12); } H.ext([[0, 0], [.12, .06], [.16, .2], [.05, .34], [-.06, .2], [-.04, .06]], .02, ['#3f8a3f', '#a8d85a'], [0, .93, .1], [-.5, .2, .15]); for (let i = 0; i < 5; i++) T.ball(.14 - Math.abs(i - 2.4) * .014, i % 2 ? ['#3a2820', '#5a3f30'] : ['#8a6244', '#c09468'], [0, -.2 + i * .075 + (i > 2 ? .02 : 0), -.3 - i * .085], undefined, undefined, 12); T.box(.24, .3, .16, ['#8a5a3a', '#c98f55'], [-.27, .02, .06], [0, 0, .1], .06); T.ball(.03, m, [-.27, .06, .15]); }
  if (o.ht === 'gata') { for (const s of [-1, 1]) { H.add(new THREE.ConeGeometry(.13, .28, 5), ['#e8dcf0', '#ffffff'], [s * .27, .92, -.02], [0, .3, -s * .3], [1, 1, .55]); H.add(new THREE.ConeGeometry(.075, .19, 5), '#f0a0a8', [s * .27, .9, .04], [0, .3, -s * .3], [1, 1, .5]); for (let i = 0; i < 2; i++) H.box(.17, .008, .008, '#fffdf8', [s * .3, .085 - i * .045, .27], [0, s * .8, s * (i ? .12 : -.08)], .002); } H.cyl(.013, .013, .42, m, [.2, .8, -.3], [0, 0, -.9], 6); H.ball(.05, '#e8404a', [.38, .93, -.3]); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) T.ball(.08 - i * .006, i > 3 ? '#e8a05a' : ['#fff0e0', '#ffffff'], [s * (.1 + i * .07 + S(i * .8) * .04), -.26 + i * .12, -.3 - S(i * .55) * .16], undefined, undefined, 10); T.ball(.045, m, [0, .43, .15]); }
  if (o.ht === 'nuri') { const pe = ['#e8b48e', '#fbd6b4']; H.ball(.42, pe, [0, .7, -.13], [.92, 1.36, 1], [-.32, 0, 0], 32); for (let i = 0; i < 3; i++) H.tor(.3 - i * .035, .008, '#c99070', [0, .55 + i * .085, -.03 - i * .035], [1.45 - i * .1, 0, 0], 22, 2.2); H.lathe([[.015, 0], [.06, .02], [.09, .15], [.045, .34], [.005, .46]], ['#ffffff', '#e8e4f0'], [0, .055, .33], [Math.PI - .12, 0, 0], 12); for (const s of [-1, 1]) { H.box(.17, .04, .035, '#f4f2fa', [s * .16, .355, .345], [0, s * .42, -s * .22], .014); H.cyl(.008, .022, .26, '#ffffff', [s * .1, .02, .36], [.1, 0, s * .6], 6); } T.tor(.17, .012, '#c9a24a', [0, .36, .06], [1.2, 0, 0], 20); for (let i = 0; i < 6; i++) T.ball(.022, ['#7a5aa8', '#c8a8f0'], [S(i - 2.5) * .15, .27 - K(i - 2.5) * .05, .19], undefined, undefined, 8); }
  if (o.ht === 'faixa') { H.tor(.345, .026, m, [0, .5, 0], [1.57, 0, 0], 26); for (const s of [0, 1]) H.box(.05, .2, .012, m, [.03 + s * .05, .42, -.37], [.3, 0, .2 + s * .3], .006); }
  if (o.ht === 'miko') { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) H.box(.03, .16, .008, ['#ffffff', '#fff4e4'], [s * (.3 + i * .022), .46 - i * .012, -.04], [0, 0, s * (.2 + i * .2)], .003); H.tor(.33, .012, '#e8b84a', [0, .58, 0], [1.4, 0, 0], 26); for (let i = -1; i < 2; i++) H.ball(.024, '#e8b84a', [i * .07, .64, .32 - Math.abs(i) * .02]); }
}
const PAL = { espada: ['#f6f1e6', '#2f5fc4', '#e8b64c'], arco: ['#f0eed6', '#2f8f5b', '#c98b4a'], mago: ['#efe8ff', '#5a3fae', '#f0c35a'], necro: ['#d8d2bc', '#4b3a72', '#a9cf5a'], pist: ['#f6ead2', '#9a5236', '#dca04e'], eng: ['#f2e4c6', '#7a673c', '#c9923c'], bardo: ['#fff1e0', '#a83a72', '#f0c35a'], malog: ['#c23c28', '#4b3733', '#d98a3c'], reaper: ['#d9efe0', '#342c46', '#a9c4b4'], dread: ['#1a1016', '#8c0a1c', '#ff3048'] };
const CB = { malog: 'espada', reaper: 'necro' }; // corpo de onde a especialização vem
const geoC = new Map(), memo = (k, f) => { if (!geoC.has(k)) geoC.set(k, f()); return geoC.get(k); };
const dk = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString(), lt = (c, k) => '#' + new THREE.Color(c).lerp(new THREE.Color('#fff'), k).getHexString();
// ---------- armas ----------
export function weapon(cls, r = 0) { return memo('w' + cls + r, () => {
  const k = new Kit(1), g = new Kit(1), c = r ? RAR[r].c : '#dfe8f2', gold = '#e8b64c'; if (cls === 'espada') { const L = .92 + r * .05, w = .062 + r * .006; k.ext([[-w, .12], [-w * .9, L * .55], [-w * 1.15, L * .8], [0, L + .1], [w * 1.15, L * .8], [w * .9, L * .55], [w, .12]], .025, ['#c4d2e4', '#ffffff'], undefined, undefined, 1, .02); g.box(.026, L * .72, .07, c, [0, .12 + L * .38, 0], undefined, .01); k.ext([[-.2, .06], [-.24, .15], [-.1, .13], [0, .17], [.1, .13], [.24, .15], [.2, .06], [0, .03]], .06, gold); k.cyl(.027, .027, .22, '#4a3550', [0, -.05, 0], undefined, 8); k.ball(.045, gold, [0, -.18, 0]); g.gem(.05, c, [0, .1, .05]); if (r > 2) for (const s of [-1, 1]) k.ext([[0, 0], [.14, .16], [.03, .1]], .03, gold, [s * .06, .16, 0], undefined, [s, 1, 1]); }
  if (cls === 'arco') { const pts = [], R = r * .02; for (let i = 0; i <= 16; i++) { const t = i / 16 * 2 - 1; pts.push(new THREE.Vector3(0, t * (.62 + R), .2 * (1 - t * t) - (Math.abs(t) > .8 ? (Math.abs(t) - .8) * -.55 : 0))); } k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, .03, 7), ['#7a4a2c', '#c98b4a']); k.box(.07, .2, .08, '#3f2f3f', [0, 0, .2]); for (const s of [-1, 1]) { g.gem(.05, c, [0, s * .17, .19], [1, 1.6, 1]); k.ext([[0, 0], [.13, .1], [.03, .24], [-.02, .1]], .025, gold, [0, s * .42, .13], [0, -1.57, s < 0 ? Math.PI : 0], 1); } g.box(.008, 1.2 + R * 2, .008, '#eafff4', [0, 0, .05], undefined, .003); }
  if (cls === 'mago') { k.cyl(.024, .032, 1.25, ['#5a3a2c', '#8a5a3f'], [0, .12, 0], undefined, 8); k.tor(.16, .026, gold, [0, .92, 0], undefined, 20, 4.9); k.cyl(.05, .03, .1, gold, [0, .74, 0], undefined, 8); k.ball(.04, gold, [0, -.52, 0]); g.gem(.1 + r * .012, [c, '#ffffff'], [0, .92, 0], [.8, 1.25, .8]); for (let i = 0; i < r; i++) { const a = i / r * 6.28; g.gem(.03, c, [Math.sin(a) * .24, .92 + Math.cos(a) * .24, 0]); } }
  return [k.geo(), g.geo()]; }); }
// Peças da coleção: guarda as mais recentes. Medidas acertadas no corpo do herói
const COL = new Map(), colP = (k, f) => { if (!COL.has(k)) COL.set(k, f()); return COL.get(k); }, elmoP = sk => ehAurora(sk) ? pecaA(sk) : colP(sk, () => elmo({ i: +sk.slice(1) - 1 })), couracaP = sk => ehAurora(sk) ? pecaA(sk) : colP(sk, () => couraca({ i: +sk.slice(1) - 1 }));
// Os elmos da coleção são fechados: cobrem rosto e cabelo
const ALUV = .56, ABOT = .64, ELP = [0, .235, 0], ELS = 1.13, COP = [0, -.01, .004], COM = [1.1, 1, 1.24], COF = [.95, 1, 1.18];
// Debaixo de um elmo aberto o cabelo e o topo da cabeça se ajeitam por dentro da calota. O rabo de cavalo, que fica longe, continua solto
const ELA = 1.2, CALOTA = [[.02, .356, .323], [.19, .304, .272], [.283, .207, .191], [.331, .06, .05]], ajeita = (k, g) => memo('aj' + k, () => { g = g.clone(); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i) / ELA, y = (p.getY(i) - ELP[1]) / ELA, z = p.getZ(i) / ELA; if (y < .06) continue; const u = Math.min(1, (y - .06) / .08), y1 = Math.min(y, .06 + (y - .06) * .52), j = y1 < .19 ? 0 : y1 < .283 ? 1 : 2, A = CALOTA[j], B = CALOTA[j + 1], q = Math.min(1, (y1 - A[0]) / (B[0] - A[0])), r = Math.hypot(x / (A[1] + (B[1] - A[1]) * q), z / (A[2] + (B[2] - A[2]) * q)); if (r > 1.9) continue; const f = r > .9 ? 1 + (.9 / r - 1) * u : 1; p.setXYZ(i, x * f * ELA, Math.min(y1, .3) * ELA + ELP[1], z * f * ELA); } g.computeVertexNormals(); return g; });
// Debaixo da couraça a roupa do peito encolhe, para o metal aparecer inteiro. A saia e a aljava ficam como estão
const aperta = (g, cls) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < -.02 || cls === 'arco' && z < -.2) continue; const u = Math.min(1, (y + .02) / .07), g0 = y > .36 ? Math.max(.62, 1 - (y - .36) * 4) : 1, r = Math.hypot(x / (.15 * g0), z / (.112 * g0)); if (r <= 1) continue; const k = 1 + (1 / r - 1) * u; p.setX(i, x * k); p.setZ(i, z * k); if (y > .47) p.setY(i, .47 + (y - .47) * .2); } g.computeVertexNormals(); return g; };
export const weaponObj = (cls, r, tm, w) => { if (cls === 'dread') cls = 'espada'; const [a, b] = tm || cls === 'necro' || cls === 'pist' || cls === 'eng' || cls === 'bardo' || CB[cls] ? armaG(cls, tm || ['simples', 'polido', 'ruinas', 'aurora', 'veu'][r | 0], r, w) : weapon(cls, r), g = new THREE.Group(); g.add(mesh(a, TM.metal)); const e = new THREE.Mesh(b, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color().setScalar(1 + r * .35) })); g.add(e); g.glow = e; return g; };
// ---------- roupa ----------
const palOf = (cls, key, dy, fem) => { if (key[0] === '@') { const t = TEMAS[key.slice(1)]; return [cls === 'malog' ? PAL.malog[0] : t.b, DYE[dy] || (cls === 'espada' ? lt(t.d, .1) : CB[cls] ? t.d : t.a), t.o]; } const o = NPCO[key] || NPCO.base, [a, b, m] = o.c || (cls === 'eng' && fem ? ['#f2e4c6', '#33507e', '#c9923c'] : PAL[cls]); return [a, DYE[dy] || b, m]; };
function outfit(cls, key, fem = 0, dy = 0) { return memo(['o', cls, key, fem, dy].join(), () => {
  const o = NPCO[key] || NPCO.base, [a, b, m] = palOf(cls, key, dy, fem), T = new Kit(1), H = new Kit(1), out = { c: [a, b, m], f: o.f, qm: o.qm, ht: o.ht };
  T.lathe([[.17, 0], [.175, .12], [.19, .26], [.165, .36], [.1, .41], [.02, .42]], [a, lt(a, .3)], undefined, undefined, 20); if (o.qm) { quimono(T, H, a, b, m, o); cls = ''; }
  if (cls === 'espada') { T.lathe([[.27, -.2], [.285, -.17], [.2, .06], [.17, .1]], [b, lt(b, .12)], undefined, undefined, 24); T.lathe([[.29, -.215], [.29, -.17]], m, undefined, undefined, 24); T.lathe([[.185, .13], [.215, .22], [.2, .34], [.12, .4]], [dk(a, .92), '#ffffff'], [0, 0, .008], undefined, 20); T.ext([[-.06, 0], [0, -.09], [.06, 0], [0, .09]], .03, m, [0, .26, .205], [-.12, 0, 0]); T.tor(.185, .03, '#6a4330', [0, .08, 0], [1.57, 0, 0]); T.box(.09, .08, .04, m, [0, .08, .19]); for (let i = 0; i < 10; i++) T.ball(.075, b, [Math.sin(i * .628) * .115, .41, Math.cos(i * .628) * .105], [1, .75, 1], undefined, 8); }
  if (cls === 'arco') { T.lathe([[.29, -.17], [.3, -.14], [.2, .06], [.175, .12]], [b, lt(b, .15)], undefined, undefined, 9); T.lathe([[.2, .12], [.2, .3], [.13, .39]], b, undefined, undefined, 20); T.box(.055, .5, .03, '#6a4330', [.0, .24, .19], [-.06, 0, .75]); T.box(.055, .4, .03, '#6a4330', [0, .26, -.19], [.06, 0, -.75]); T.tor(.185, .03, '#6a4330', [0, .08, 0], [1.57, 0, 0]); T.box(.1, .09, .07, '#8a5a3a', [.17, .04, .1]); for (let i = 0; i < 12; i++) T.ball(.08, i % 2 ? b : dk(b, .85), [Math.sin(i * .5236) * .14, .4 - Math.cos(i * .5236) * .0, Math.cos(i * .5236) * .13], [1, .7, 1], undefined, 8); if (key === 'nquitute') { T.ext([[-.1, .3], [.1, .3], [.17, -.17], [-.17, -.17]], .03, ['#ece4d6', '#ffffff'], [0, .03, .215], [-.24, 0, 0]); T.box(.17, .09, .03, ['#c8402f', '#f0705a'], [0, .0, .262], [-.24, 0, 0], .02); T.cyl(.018, .018, .44, ['#a4693f', '#dca066'], [-.04, .28, -.235], [.15, 0, .5], 8); T.ball(.065, ['#a4693f', '#dca066'], [-.16, .5, -.265], [.8, 1.25, .45], [.15, 0, .5], 10); } else { T.cyl(.085, .07, .42, ['#6a4330', '#8a5a3a'], [-.1, .3, -.25], [.15, 0, .35], 10); for (let i = 0; i < 5; i++) { T.cyl(.01, .01, .2, '#d9b98a', [-.2 + i * .022, .57, -.28 + (i % 2) * .04], [.15, 0, .35], 5); T.box(.05, .09, .012, i % 2 ? '#fff' : m, [-.235 + i * .022, .66, -.295 + (i % 2) * .04], [.15, 0, .35], .005); } } }
  if (cls === 'mago') { T.lathe([[.3, -.37], [.315, -.33], [.24, -.08], [.18, .1]], [b, lt(b, .15)], undefined, undefined, 24); T.lathe([[.32, -.385], [.32, -.33]], m, undefined, undefined, 24); T.ext([[-.075, .1], [.075, .1], [.13, -.33], [-.13, -.33]], .03, a, [0, 0, .235], [-.22, 0, 0]); T.gem(.045, m, [0, -.05, .26]); T.tor(.183, .026, m, [0, .1, 0], [1.57, 0, 0]); T.lathe([[.3, .23], [.28, .32], [.13, .41]], [b, lt(b, .1)], undefined, undefined, 22); T.lathe([[.31, .22], [.31, .25]], m, undefined, undefined, 22); T.gem(.05, '#8fe8ff', [0, .32, .22], [1, 1.2, .6]);
    H.lathe([[.66, .5], [.67, .53], [.42, .585], [.4, .62], [.38, .76], [.28, .95], [.17, 1.12]], [b, lt(b, .18)], [0, 0, -.03], [-.06, 0, 0], 28); H.lathe([[.4, .585], [.415, .6], [.4, .69], [.385, .69]], m, [0, 0, -.03], [-.06, 0, 0], 28); H.add(new THREE.ConeGeometry(.175, .3, 14), lt(b, .18), [.05, 1.2, -.13], [-.45, 0, -.35]); H.ball(.055, m, [.13, 1.31, -.21]); H.gem(.07, '#8fe8ff', [.26, .7, .25], [1, 1.3, .6], [0, .7, 0]); }
  if (cls === 'necro' || cls === 'pist' || cls === 'eng' || cls === 'bardo' || CB[cls]) { roupaN(cls, T, a, b, m, fem); if (o.f !== 'coroa') cabecaN(cls, H, a, b, m); }
  const EC = { espada: '#ffd97a', arco: '#7df0b4', mago: '#c59bff', necro: '#b6f26a', pist: '#ffa05c', eng: '#5fd3c4', bardo: '#ff9ed8' }[cls]; if (cls && cls !== 'eng' && cls !== 'bardo' && !CB[cls]) { T.tor(.062, .013, m, [cls === 'arco' ? -.19 : .2, -.03, .14], [0, cls === 'arco' ? -.9 : .9, 0], 16); T.ball(.05, [EC, '#ffffff'], [cls === 'arco' ? -.19 : .2, -.03, .14], [1, 1, .6], [0, cls === 'arco' ? -.9 : .9, 0], 12); }
  if (cls === 'espada') { for (const s of [-1, 1]) { T.ext([[-.05, .1], [.05, .1], [.075, -.24], [0, -.31], [-.075, -.24]], .018, [m, a], [s * .1, -.02, -.25], [.32, s * .2, 0]); T.ball(.026, m, [s * .13, .3, .185]); } T.ext([[-.075, .1], [.075, .1], [.095, -.2], [0, -.28], [-.095, -.2]], .022, [b, lt(b, .2)], [0, -.02, .225], [-.3, 0, 0]); T.gem(.035, EC, [0, -.1, .275], [1, 1.3, .5]); }
  if (cls === 'arco') { for (const s of [-1, 1]) T.ext([[-.05, .1], [.05, .1], [.02, -.26], [-.07, -.2]], .016, [b, lt(b, .25)], [s * .16, 0, -.2], [.35, s * .5, s * .1]); T.ext([[0, .1], [.05, .02], [.028, -.12], [-.028, -.12], [-.05, .02]], .02, '#eafff4', [.12, .38, .17], [-.2, .3, -.9]); T.gem(.035, EC, [0, .38, .19], [1, 1.3, .6]); }
  if (cls === 'mago') { for (let i = 0; i < 8; i++) { const t = i / 8 * 6.283; T.gem(.026, i % 2 ? m : EC, [Math.sin(t) * .312, -.27, Math.cos(t) * .312], [1, 1.5, .5], [0, t, 0]); } for (const s of [-1, 1]) { T.ext([[-.03, 0], [.03, 0], [.045, -.34], [-.045, -.34]], .015, [m, lt(m, .4)], [s * .12, .2, .25], [-.2, 0, s * .08]); } for (let i = 0; i < 5; i++) { const t = -1.1 + i * .55; H.gem(.028, i % 2 ? m : '#fff6d8', [Math.sin(t) * .56, .57 + Math.cos(t) * .02, Math.cos(t) * .56 - .03], [1, 1.6, 1]); } }
  if (o.f === 'coroa' && cls !== 'mago') { H.lathe([[.27, .7], [.29, .8]], m, undefined, undefined, 20); for (let i = 0; i < 7; i++) { const t = i / 7 * 6.283; H.add(new THREE.ConeGeometry(.07, .17, 5), m, [Math.sin(t) * .28, .87, Math.cos(t) * .28]); H.ball(.03, '#7fe8d0', [Math.sin(t) * .295, .76, Math.cos(t) * .295], undefined, undefined, 7); } }
  if (o.f === 'orelhas') for (const s of [-1, 1]) { H.add(new THREE.ConeGeometry(.12, .25, 4), '#fff4f7', [s * .24, .85, -.02], [0, .78, -s * .3], [1, 1, .6]); H.add(new THREE.ConeGeometry(.07, .17, 4), '#ff9ebc', [s * .24, .83, .035], [0, .78, -s * .3], [1, 1, .6]); }
  if (o.f === 'chifres') for (const s of [-1, 1]) { const p = [[.2, .72, .06], [.34, .82, .06], [.42, .97, .02], [.38, 1.12, 0]].map(q => new THREE.Vector3(q[0] * s, q[1], q[2])), c = new THREE.CatmullRomCurve3(p); for (let i = 0; i < 9; i++) { const q = c.getPoint(i / 8); H.ball(.065 - i * .0062, i % 2 ? '#3a2226' : '#5c2f2f', [q.x, q.y, q.z], undefined, undefined, 9); } }
  if (o.f === 'halo') H.tor(.24, .022, '#ffe9a0', [0, .98 + (cls === 'mago' ? .42 : 0), -.05], [1.4, 0, 0], 28); if (cls === 'eng' || CB[cls]) { } else if (fem) { for (const s of [-1, 1]) { T.ball(1, [b, lt(b, .35)], [s * .105, .1, -.215], [.1, .065, .035], [0, 0, s * .35], 10); T.ext([[-.03, 0], [.03, 0], [.06, -.24], [-.02, -.21]], .015, lt(b, .2), [s * .05, .07, -.23], [.3, 0, s * .22]); } T.ball(.04, m, [0, .1, -.235], undefined, undefined, 8); } else if (cls) { T.box(.36, .05, .1, dk(b, .7), [0, .345, -.02], undefined, .02); } if (fem && cls && cls !== 'mago' && cls !== 'necro' && cls !== 'eng' && !CB[cls]) babado(T, '#ffffff', { espada: -.225, arco: -.18, pist: -.25, bardo: -.215 }[cls], { espada: .262, arco: .28, pist: .262, bardo: .27 }[cls]); out.t = corta(T.geo(), fem, cls); out.t.scale(1, 1.08, 1); out.h = H.g.length ? H.geo() : null; return out;
}); }
const wingG = c => memo('wg' + c, () => { const k = new Kit(1); for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) { const a = -.25 + i * .23 + r * .06, L = (.62 - r * .15) * (1 - i * .045); k.ball(1, [c, '#ffffff'], [Math.cos(a) * L * .55 + .05, Math.sin(a) * L * .6 - i * .015, -r * .018], [L * .5, .055, .016], [0, 0, a], 8); } k.ball(.06, '#fff', [.03, 0, 0]); return k.geo(); });
// ---------- herói ----------
const LG = 1.12, AR = 1.07, HB = .0176, CAB = .885; // ainda chibi: perna e braço um pouco maiores e cabeça na medida do corpo
const L1 = .21 * LG, L2 = .19 * LG, A1 = .19 * AR, PASSO = [0, 0, 0], PERNA = [0, 0, 0], ZERO = [0, 0, 0], ALVO = new THREE.Vector3();
const clampv = (x, a, b) => x < a ? a : x > b ? b : x;
// Perfis visuais. Massa, base das pernas, rotação de guarda, folga do braço, ritmo respiratório.
const posturaLumiar={
 espada:[1,.066,.13,.07,1.95], arco:[.87,.032,-.2,.08,1.82],
 mago:[.82,.016,.095,.11,1.58], necro:[.95,.037,.155,.125,1.43],
 pistola:[.76,.075,-.095,.075,2.14], rifle:[1.04,.08,-.14,.04,1.89],
 escopeta:[1.23,.105,-.18,.06,1.74], sniper:[1.34,.065,-.21,.05,1.47],
 eng:[1.12,.075,.13,.085,1.93], weld:[1.16,.08,.1,.085,1.85], bardo:[.78,.03,.17,.04,2.05],
 marreta:[1.55,.134,.23,.06,1.5], machado:[1.31,.112,.2,.065,1.7],
 adaga:[.92,.07,.1,.04,2.1], guerra:[1.02,.07,.1,.04,1.8], bastao:[1.1,.088,.16,.075,1.87], reaper:[1.07,.052,.22,.13,1.48]
};
const largurasTraje=new WeakMap();
function prepararPostura(h,roupa,peito){
 const J=h.J, tipo=h.tipo||h.cls, perfil=posturaLumiar[tipo];
 if(!perfil||!h.wp)return;
 let largura=largurasTraje.get(roupa);
 if(largura===undefined){
   const p=roupa.attributes.position;largura=.15;
   for(let i=0;i<p.count;i++)if(p.getY(i)>.065&&p.getY(i)<.335&&Math.abs(p.getZ(i))<.19)
     largura=Math.max(largura,Math.abs(p.getX(i)));
   largurasTraje.set(roupa,largura);
 }
 const forte=h.cls==='malog',agil=h.cls==='arco'||h.cls==='pist';
 const folga=clampv(largura-J.aL.position.x+.032,0,.052)+(peito?.017:0);
 // Roupa e acessórios herdam o mesmo tronco e a mesma cabeça.
 J.chest.scale.set(forte?1.075:agil?.977:1,forte?1.035:1,forte?1.055:1);
 J.head.scale.divide(J.chest.scale);
 for(const s of [-1,1]){
   const a=s<0?J.aR:J.aL;
   a.position.x+=s*(folga+(forte?.016:0));
   (s<0?J.lR:J.lL).position.x+=s*(forte?.019:agil?.004:.008);
 }
 h.mov={tipo,perfil,folga,duas:h.cls==='malog'||h.cls==='pist'&&tipo!=='pistola',largura:clampv(largura,.15,.23)+(peito?.017:0)};
}
function guardaLumiar(h,P,run,t,sn,dt){
 const {perfil:[peso,base,giro,espaco,ritmo],tipo,folga}=h.mov;
 const q=1-run,b=Math.sin(t*ritmo),u=Math.sin(.81*t+.6),v=Math.sin(t*.81-.42);
 const apoio=q*u,balanco=run*sn;
 P.hipX+=apoio*.019;P.hipY-=base*.086+q*.008*u*u;
 P.lRz-=base*(1-.66*run);P.lLz+=base*(1-.66*run);
 P.hz+=apoio*.035;P.cz-=q*v*.045;P.cy+=q*(giro+.048*v);
 P.headY-=.065*apoio;P.headX+=.029*q*Math.sin(t*ritmo-.55);
 P.cx+=q*(.022*b+(peso-1)*.095);P.hy-=giro*.36*q;
 P.aRz-=espaco+folga*.95;P.aLz+=espaco*.65+folga*.95;
 P.aRx+=q*.048*Math.sin(t*ritmo-.28);P.fRx-=q*.05*Math.sin(t*ritmo-.7);
 P.aLx-=q*.04*b;P.fLx+=q*.057*v;
 P.wr+=.048*Math.sin(t*ritmo-.87)*q-.075*h.ac*peso-.036*balanco*peso;
 P.rz-=h.tr*.052*run*peso;
 if(tipo==='espada'){P.aRx+=.19*q;P.fRx-=.16*q;P.wr+=.38*q}
 if(tipo==='arco'){P.aLz+=.18*run;P.aLx=P.aLx*(1-.78*run)-.28*run;P.fLx+=.17*run}
 if(tipo==='pistola'){P.aRx+=.125*q;P.aLx-=.12*q;P.fLx-=.21*q;P.aLz+=.07*run}
 if(tipo==='reaper'){P.aRz-=.17;P.wr-=.22;P.cy+=.065*Math.sin(t*.96)}
 if(tipo==='necro'){P.fLx-=.36*q;P.aLz+=.11*q;P.aLx-=.24*q}
 if(tipo==='bardo'){P.fLx-=.43*q;P.aLx-=.36*q;P.cz+=.047*q*Math.sin(t*2.05)}
 if(tipo==='eng'){P.aLx-=.21*q;P.fLx-=.34*q;P.aRz-=.08}
 if(h.cls==='malog'){
   P.aRz-=.39;P.aRx-=.09*peso;P.wr+=tipo==='marreta'?-.35:tipo==='machado'?.14:.38;
   P.cx+=.09*peso*run;P.aLz+=.13;P.hipY-=.018*peso;
 }
}
function dinamicaAcao(h,P,A){
 const u=Math.min(A.t/A.d,1),peso=h.mov.perfil[0],s=Math.sin(Math.PI*u);
 if(h.cls==='pist'&&h.mov.duas&&/^(tr|te|tn)$/.test(A.k)){
   const aim=Math.min(1,u*10,(1-u)*5);P.cy+=(-.94-P.cy)*aim;P.headY+=.36*aim;
 }
 if(A.k.startsWith('dash')){
   const freio=Math.exp(-(((u-.83)/.109)**2))*s;
   const impulso=s*Math.sin(2*Math.PI*u);
   P.hipY-=.083*freio*peso;P.sRx+=.47*freio;P.sLx+=.42*freio;
   P.cx+=.13*impulso-.21*freio;P.headX-=.14*impulso;
   P.cz+=.072*s*Math.sin(2*Math.PI*u-.63);P.hz-=.062*s;
   P.aRz-=.28*s;P.aLz+=.16*s;
   if(h.cls==='malog'){
     P.cx-=.33*s;P.hipY-=.032*s;P.cy+=.51*s;P.headY-=.23*s;
     P.aRx-=1.46*s;P.fRx-=.84*s;P.wr-=1.71*s;P.aLx-=1.68*s;
   }else if(h.cls==='reaper'){
     P.py+=.26*s;P.cy-=.74*s;P.aRz-=.61*s;P.aRx+=.46*s;P.wr+=.62*s;P.wr-=.42*s;
     P.lRx+=.62*s;P.lLx-=.51*s;P.rz+=.32*s;
   }else if(h.cls==='arco'){
     // Rotação contínua e trajetória balística até o contato das botas.
     const q=clampv((u-.095)/.76,0,1);
     P.hx=2*Math.PI*q*q*(3-2*q);P.py=3.38*q*(1-q);P.aLz+=.38*s;P.wz+=.38*s;
   }
   else if(h.cls==='pist'){P.cy-=.29*s;P.aLz+=.22*s;P.hipX+=.064*s}
   else if(h.cls==='eng'){P.cy+=.19*s;P.aRx+=.25*s;P.aRz-=.42*s}
   else if(h.cls==='bardo'){P.rz-=.21*s;P.py+=.09*s}
   else if(h.cls==='mago'){P.py+=.14*s;P.aRz-=.28*s}
   else if(h.cls==='necro'){P.headX+=.26*s;P.aRz-=.52*s}
   else P.cy+=.23*s;
 }else if(/^ml[012]$/.test(A.k)){
   const esforco=(peso-1)*s;P.cy+=esforco*Math.sin(u*6.28)*.47;P.hipY-=.058*esforco;
   P.aRz-=.21*s;P.cx+=.25*esforco;P.aLz+=.13*s;
 }else if(/^tp[012]$/.test(A.k)){
   const kick=Math.exp(-(((u-.34)/.135)**2))*s;
   P.cy+=(A.k==='tp0'?1:A.k==='tp1'?-1:0)*.114*kick;
   P.headX+=.059*kick;P.aRz-=.12*s;P.aLz+=.12*s;
 }
}
// Cinemática no espaço do peito. A arma é filha do punho em todas as poses.
const vet=()=>new THREE.Vector3(),eixoBaixo=vet().set(0,-1,0),dirBraco=vet(),cotovelo=vet(),alvoMao=vet(),normalCotovelo=vet();
const rotBraco=new THREE.Quaternion(),invBraco=new THREE.Quaternion(),rotPulso=new THREE.Quaternion();
function posicionaBraco(j,lado,alvo,forca){
 const a=j['a'+lado],f=j['f'+lado],m=j['h'+lado],s=lado==='R'?-1:1;
 const l1=-f.position.y*a.scale.y,l2=-m.position.y*a.scale.y;
 dirBraco.subVectors(alvo,a.position);const d=clampv(dirBraco.length(),.065,l1+l2-.001);
 dirBraco.normalize();
 normalCotovelo.set(s*.73,-1,-.42).addScaledVector(dirBraco,-normalCotovelo.dot(dirBraco)).normalize();
 const x=(l1*l1-l2*l2+d*d)/(2*d);
 cotovelo.copy(dirBraco).multiplyScalar(x).addScaledVector(normalCotovelo,Math.sqrt(Math.max(0,l1*l1-x*x)));
 rotBraco.setFromUnitVectors(eixoBaixo,alvoMao.copy(cotovelo).normalize());
 a.quaternion.slerp(rotBraco,forca);
 invBraco.copy(a.quaternion).invert();
 dirBraco.multiplyScalar(d).sub(cotovelo).normalize().applyQuaternion(invBraco);
 rotBraco.setFromUnitVectors(eixoBaixo,dirBraco);f.quaternion.slerp(rotBraco,forca);
}
const limGrip=vet(),offsetGrip=vet(),gripR=vet(),gripL=vet(),angGun=new THREE.Euler(0,0,0,'YXZ');
function empunharDuasMaos(h,A,dt,livre){
 const J=h.J,t=h.t,run=Math.min(h.sp,1),tipo=h.tipo;
 const aim=A&&/^(tr|te|tn)$/.test(A.k),u=aim?Math.min(1,A.t/A.d):0;
 const mira=h.sp2('mira',aim?1:0,aim?48:17,1,dt);
 const recuo=aim?Math.sin(Math.PI*u)*Math.exp(-(((u-(tipo==='rifle'?.38:.19))/.13)**2)):0;
 const apoio=h.sp2('apoio',livre||A&&!aim&&!/^(ml|id)/.test(A.k)&&!A.k.startsWith('dash')?0:1,28,1,dt);
 const dash=A?.k?.startsWith('dash')?Math.sin(Math.PI*Math.min(1,A.t/A.d)):0;
 const examina=A&&/^id/.test(A.k)?Math.sin(Math.PI*Math.min(1,A.t/A.d))**2:0;
 const mostrar=h.sp2('mostrar',examina,13,.91,dt);
 const pesado=h.cls==='malog',curto=h.look.g;
 let distancia;
 if(pesado){
   const wt=h.mov.perfil[0],golpe=A&&/^ml/.test(A.k)?Math.sin(Math.PI*Math.min(1,A.t/A.d)):0;
   const esforco=h.sp2('esforco',golpe,38,.82,dt);
   const golpeX=J.aR.rotation.x+J.fR.rotation.x+h.wr;
   const pitch=.24+.24*mostrar+.21*(1.5-wt)+.07*run*Math.sin(h.ph)+.065*Math.sin(t*1.55);
   rotPulso.setFromEuler(angGun.set(pitch+esforco*(golpeX-pitch),-.22*esforco,1.13-.09*esforco+.12*dash+(h.mov.repouso||0)*(.13+.14*mostrar*(h.mov.alterna?1:-1))));
   rotPulso.multiply(rotBraco.setFromAxisAngle(eixoBaixo,-1.57));
   gripR.set(-.113,.212+.032*Math.sin(h.ph)*run+.14*esforco,.265+.025*esforco);
   distancia=-.17;
 }else{
   const pitch=1.57-.56*mostrar+.32*(1-mira)+.055*run*Math.sin(h.ph)-.02*Math.sin(t*2)-recuo*.18+.28*dash;
   const yaw=.24*mostrar+1.11*(1-mira)+.96*mira+.04*run*Math.cos(h.ph)+.14*dash;
   rotPulso.setFromEuler(angGun.set(pitch,yaw,-.1*(1-mira)));
   gripR.set(-.135-.028*mira,.248+.054*mira+.012*Math.sin(t*2)+run*.021*Math.sin(h.ph)-.06*dash,
     (curto?.231:.259)+.015*mira-.023*recuo);
   distancia=(curto?.113:.156)+(tipo==='sniper'?.012:0);
 }
 // Projeção da empunhadura na interseção das esferas de alcance dos dois braços.
 offsetGrip.set(0,distancia*J.aR.scale.y,0).applyQuaternion(rotPulso);
 limGrip.copy(J.aL.position).sub(offsetGrip);

 const alcance=(-J.fR.position.y-J.hR.position.y)*J.aR.scale.y-.003;
 for(let n=0;n<5;n++){
   gripR.sub(limGrip).clampLength(0,alcance).add(limGrip);
   gripR.sub(J.aR.position).clampLength(0,alcance).add(J.aR.position);
 }
 gripL.copy(gripR).add(offsetGrip);
 posicionaBraco(J,'R',gripR,apoio);
 invBraco.copy(J.aR.quaternion).multiply(J.fR.quaternion).invert();
 h.wp.quaternion.slerp(invBraco.multiply(rotPulso),apoio);
 posicionaBraco(J,'L',gripL,apoio);
}
// Amostras no eixo do equipamento contra o volume elíptico do tronco e da cabeça.
const matrizArma=new THREE.Matrix4(),amostra=vet(),giroProtecao=new THREE.Quaternion();
const margensArma={eng:.73,mago:.41,necro:.47,bardo:.53,reaper:.54};
function afastarArma(h,w,lado,dt){
 const j=h.J,a=j['a'+lado],f=j['f'+lado],mao=j['h'+lado],s=lado==='L'?1:-1;

 const limite=h.mov.largura+.048;
 // Inclina a extremidade larga da arma para fora sem soltar a empunhadura.
 const margem=margensArma[h.cls];
 if(margem){
   w.rotation.set(h.wr,h.cls==='eng'?1.2:0,0);
   invBraco.copy(a.quaternion).multiply(f.quaternion);
   dirBraco.set(0,1,0).applyQuaternion(w.quaternion).applyQuaternion(invBraco);
   const corrige=clampv((margem+dirBraco.x)*clampv((dirBraco.y-.06)*2,0,1),0,.92);
   const z=h.sp2('inclinaArma',corrige,55,.94,dt);
   rotBraco.setFromAxisAngle(amostra.set(0,0,1),z);
   w.quaternion.premultiply(rotPulso.copy(invBraco).invert().multiply(rotBraco).multiply(invBraco));
 }
 a.updateMatrix();f.updateMatrix();mao.updateMatrix();w.updateMatrix();
 matrizArma.copy(a.matrix).multiply(f.matrix).multiply(mao.matrix).multiply(w.matrix);
 let max=0,gy=0,gz=0;
 const arco=h.cls==='arco',pist=h.tipo==='pistola'||h.tipo==='adaga';
 for(let k=arco?-5:pist?0:h.cls==="espada"?-1:h.cls==="eng"?-4:-7;k<=(pist?4:arco?5:10);k++){
   amostra.set(0,k*.092,0).applyMatrix4(matrizArma);
   const y=amostra.y,z=amostra.z;
   if(y<-.24||y>1.22)continue;
   const cab=y>.47, r=cab?.4:limite;
   const d=1-(z/(cab?.38:.215))**2-((y-(cab?.81:.136))/(cab?.37:.39))**2;
   if(d<=0)continue;
   const x=r*Math.sqrt(d);
   if(Math.abs(amostra.x)>x)continue;
   const dist=Math.hypot(z,y-a.position.y);
   if(dist<.08)continue;
   const erro=clampv((x-s*amostra.x)/dist,0,.68);
   if(erro>max){max=erro;gy=s*z/dist;gz=s*(a.position.y-y)/dist}
 }
 const dy=h.sp2('sepY'+lado,gy*max,44,1,dt),dz=h.sp2('sepZ'+lado,gz*max,44,1,dt);
 const r=Math.hypot(dy,dz);
 if(r>.0001)a.quaternion.premultiply(giroProtecao.setFromAxisAngle(amostra.set(0,dy/r,dz/r),r));
 if(!arco&&!pist)guardaFinal(h,w,a,f,mao,dt);
}

const pontosGuardados=new WeakMap(),eixoAjuste=vet(),vAjuste=vet(),raioAjuste=vet(),centroMao=vet();
function cascoArma(mesh){
 const geo=mesh.geometry;
 let pts=pontosGuardados.get(geo);
 if(pts)return pts;
 // Pontos extremos por fatia, independentes de tema e raridade.
 const faixas=new Map(),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.floor(y*14);
   if(!faixas.has(k))faixas.set(k,[]);
   const f=faixas.get(k);
   for(let d=0;d<4;d++){
     const val=[x,-x,z,-z][d];
     if(!f[d]||f[d].val<val)f[d]={val,i};
   }
 }
 pts=[];const vistos=new Set();
 for(const f of faixas.values())for(const {i} of f)if(!vistos.has(i)){vistos.add(i);pts.push(vet().fromBufferAttribute(p,i))}
 pontosGuardados.set(geo,pts);return pts;
}
function guardaFinal(h,w,a,f,mao,dt){
 const mesh=w.children[0];mesh.updateMatrix();a.updateMatrix();
 matrizArma.copy(a.matrix).multiply(f.matrix).multiply(mao.matrix);
 centroMao.setFromMatrixPosition(matrizArma);
 matrizArma.multiply(w.matrix).multiply(mesh.matrix);
 let maior=0;
 eixoAjuste.set(0,0,0);
 for(const p of cascoArma(mesh)){
   amostra.copy(p).applyMatrix4(matrizArma);
   if(amostra.y<-.09||amostra.y>1.18)continue;
   const cab=amostra.y>.46;
   vAjuste.copy(amostra);vAjuste.y-=cab?.79:.19;
   const raio=cab?.337:.203;
   const dist=vAjuste.length();
   if(dist>=raio)continue;
   raioAjuste.subVectors(amostra,centroMao);
   const comp=raioAjuste.length();
   if(comp<.105)continue;
   const ang=Math.min(.48,(raio-dist)*1.36/comp);
   if(ang>maior){
     maior=ang;
     eixoAjuste.crossVectors(raioAjuste,vAjuste).normalize().multiplyScalar(ang);
   }
 }
 const fator=1-Math.exp(-dt*(maior?94:18));
 const giro=h.mov.ajuste||(h.mov.ajuste=vet());giro.lerp(eixoAjuste,fator);
 const ang=giro.length();if(ang<.0001)return;
 rotBraco.setFromAxisAngle(amostra.copy(giro).normalize(),ang);
 invBraco.copy(a.quaternion).multiply(f.quaternion);
 w.quaternion.premultiply(rotPulso.copy(invBraco).invert().multiply(rotBraco).multiply(invBraco));
}


// Repouso: orientar o cabo em relação ao corpo inteiro, sem acompanhar a rotação do peito.
const repousoArma={reaper:[.47,.15,2.48],necro:[.32,.15,0],mago:[.34,.13,0],eng:[.39,.29,1.2],bardo:[.64,.31,0]};
const rotDescanso=new THREE.Quaternion(),rotLocal=new THREE.Quaternion(),eulerDescanso=new THREE.Euler();
function repousoLateral(h,P,A,dt,o){
 const m=h.mov,d=h.est?0:repousoArma[h.cls];
 const livre=!o.ride&&!o.down&&!h.em&&(!A||/^id/.test(A.k));
 const peso=clampv(h.sp2('repouso',livre?1-clampv(h.sp*2,0,1):0,livre?14:34,1,dt),0,1);
 m.repouso=peso;
 if(!peso)return;
 const t=h.t,b=Math.sin(t*1.47),fase=A&&/^id/.test(A.k)?Math.min(A.t/A.d,1):0;
 const troca=Math.sin(Math.PI*fase)**2, lado=m.alterna?1:-1;
 const gesto=troca*lado;
 m.gesto=gesto;
 if(!d&&!m.duas){
   P.hipX+=.035*gesto;P.cy+=.19*gesto;P.headY-=.32*gesto;P.headX+=.12*troca;
   if(h.cls==='arco'){
     P.aLz+=troca*.08;P.aLx+=troca*.17;P.fLx+=.14*troca;
     P.aRx-=.44*troca;P.fRx-=1.48*troca;P.wz-=.08*gesto;
   }else if(h.cls==='pist'){
     const hand=lado>0?'R':'L';
     P.aRz-=.19*troca;P.aLz+=.19*troca;
     P['f'+hand+'x']-=.22*troca;P['a'+hand+'x']+=.14*troca;
     P.wr+=.18*gesto+.09*troca*Math.sin(fase*12.56);
   }else if(h.cls==='espada'){
     P.aRz-=.09*troca;P.aRx+=.21*troca;P.fRx-=.19*troca;P.wr+=.13*gesto;
     P.fLx-=.85*troca;
   }
 }
 if(d){
   const trocaPeso=Math.sin(t*.83)*.028+.13*gesto;
   P.aRz+=(-(h.cls==="bardo"?.89:.68)-.1*b-.16*troca-P.aRz)*peso;
   P.aRx+=(-.19+.09*b-.21*gesto-P.aRx)*peso;
   P.fRx+=(-1.13+.13*Math.sin(t*1.47-.48)-.35*gesto-P.fRx)*peso;
   P.aLx+=peso*(.12*gesto-.23*troca);
   P.fLx-=peso*(lado>0?.9:.28)*troca;
   P.headY+=peso*(.35*gesto-.14*troca);
   P.headX+=peso*.11*troca;
   P.hipX+=peso*.028*gesto;P.cz-=peso*trocaPeso;P.cy+=peso*.15*gesto;
 }
}
function repousoPunho(h){
 const d=h.est?0:repousoArma[h.cls],m=h.mov;if(!d||!m.repouso)return;
 const j=h.J,onda=Math.sin(h.t*1.47-.64);
 rotLocal.copy(j.hip.quaternion).multiply(j.chest.quaternion).multiply(j.aR.quaternion).multiply(j.fR.quaternion).invert();
 rotDescanso.setFromEuler(eulerDescanso.set(d[1]+.08*onda+.29*m.gesto,0,d[0]+.055*onda+.21*m.gesto,'ZXY'));
 rotDescanso.multiply(rotBraco.setFromAxisAngle(eixoBaixo,-d[2]));
 h.wp.quaternion.slerp(rotLocal.multiply(rotDescanso),m.repouso);
}

// Warrior • camada aditiva antes das molas do esqueleto e do apoio dos pés.
// preparação, contato, direção, carga, atraso do punho
const PESO_ESPADA = {
  s0:[.2,.44,1,.8,.12], s1:[.16,.4,-1,.9,.13], s2:[.2,.48,0,1.25,0],
  lunge:[.1,.38,.35,.92,.05], spin:[.08,.84,1,.75,.08],
  guard:[.12,.32,0,.64,0], leap:[.35,.72,0,1.32,0],
  ultS:[.13,.58,.6,1.18,.07], dashE:[.09,.68,0,.58,0]
};
function pesoEspada(h,P,A,w,r,p,F,ly) {
  const s=Math.sin, t=h.t, perfil=A && PESO_ESPADA[A.k];
  if(perfil){
    const [prep,hit,side,mass,drag]=perfil, u=Math.min(1,A.t/A.d);
    const pulse=(a,b,c)=>{
      const x=Math.max(0,Math.min(1,u<b?(u-a)/(b-a):(c-u)/(c-b)));
      return x*x*(3-2*x);
    };
    const load=pulse(0,prep,hit), plant=pulse(prep,hit-.065,hit+.14),
      hitForce=pulse(hit-.105,hit,hit+(1-hit)*.68),
      settle=pulse(hit,hit+(1-hit)*.6,1), k=w*mass;
    P.hipY-=k*(.019*load+.032*hitForce-.007*settle);
    P.hipX+=side*k*(.022*load-.03*plant);
    P.hy+=side*k*(.17*plant-.08*load);
    P.cy+=side*k*(.14*hitForce-.13*load-.055*settle);
    const lean=k*(.16*hitForce-.064*load-.048*settle);
    P.cx+=lean; P.headX-=lean*.55;
    P.cz+=side*k*(.06*load-.095*hitForce);
    P.wr+=drag*w*(plant-.7*hitForce-.45*settle);
    return;
  }
  if(A && !h.soft)return;
  const idle=w*(1-r), move=w*r, breath=s(h.fr||0), shift=s(t*.93+.42*s(t*.46));
  P.hipX+=idle*(.026*shift-.56*P.hipX);
  P.hz+=idle*(.027*shift-.62*P.hz);
  P.cz+=idle*(-.036*shift-.58*P.cz);
  P.cx-=idle*.024*breath;
  P.aLx+=idle*(.048*breath+.065*shift);
  P.fRx-=idle*(.055*breath+.04*s(t*1.32));
  P.wr+=idle*.052*s(t*1.32-.5);
  const stride=s(p-.24), roll=s(p+1.15), spring=s(2*p-.8);
  P.hipX+=move*(.015*roll-P.hipX);
  P.hz+=move*(.03*roll-P.hz);
  P.cz+=move*(-.038*roll-.1*s(ly)-.09*h.tr-P.cz);
  P.hy+=move*(ly-.155*s(p+.09)-P.hy);
  P.cy+=move*(.245*stride-.88*ly-P.cy);
  P.cx+=move*(.258*F+.13*h.ac+.035*spring-P.cx);
  P.headX+=move*(-.195*F-.09*h.ac-.021*spring-P.headX);
  P.headY-=move*.06*stride;
  P.aRx+=move*.14*stride; P.aLx-=move*.19*stride;
  P.fLx+=move*.12*s(p-.78); P.wr+=move*.078*s(p-.92);
}

// Cadência do repouso, transferência lateral, recuo do tronco, torção, fase do passo.
const GESTUAL = {
  arco:   [1.08,.019,.078,.075,.18],
  mago:   [.81,.025,.11,.105,.32],
  necro:  [.65,.018,.135,.15,.43],
  pist:   [1.21,.022,.112,.086,.16],
  eng:    [.89,.021,.145,.146,.28],
  bardo:  [1.48,.034,.062,.083,.35],
  malog:  [.72,.028,.188,.175,.46],
  reaper: [.62,.024,.088,.196,.56]
};
// Instante de descarga na linha de tempo de cada pose, antes da recuperação.
const DESCARGA = {
  bow:.31,fan:.36,pierce:.45,toss:.4,rain:.48,ultA:.56,
  cast:.39,cast1:.42,cast2:.48,fire:.36,ice:.44,bolt:.34,hole:.52,ultM:.62,
  nc0:.38,nc1:.41,nc2:.48,alma:.4,ergue:.52,jaula:.46,ceifa:.44,ultN:.64,
  tp0:.36,tp1:.36,tp2:.34,tr:.4,te:.2,tn:.16,valsa:.72,moeda:.44,dina:.42,trem:.55,ultP:.58,
  mg0:.4,mg1:.4,mg2:.48,planta:.48,drone:.4,valvula:.54,chama:.4,ultE:.58,
  bA0:.4,bA1:.42,bA2:.48,bAharpa:.45,bAalaude:.45,bAflauta:.5,bAocarina:.5,ultB:.55,
  ml0:.46,ml1:.46,ml2:.51,mlJ:.46,mlE:.55,mlC:.45,mlA:.71,mlU:.69,
  rp0:.44,rp1:.44,rp2:.6,rpD:.5,rpE:.46,rpS:.53,rpC:.58,rpG:.49
};
function movimentoClasse(h,P,A,w,r,p,F,ly){
  const c=h.cls, estilo=GESTUAL[c];
  if(!estilo)return;
  const [tempo,shift,force,twist,delay]=estilo, s=Math.sin;
  if(A && !h.soft){
    const key=A.k, dash=key.startsWith('dash'), hit=dash ? .81:DESCARGA[key];
    if(!hit)return;
    const u=Math.min(1,A.t/A.d), fire=/^(tp[012]|tr|te|tn|ultP)$/.test(key);
    const side=/^(tp1|mg1|cast1|nc1|ml1|rp1|bA1)$/.test(key)?-1:/^(tp2|mg2|ml2|cast2|nc2|te|tn|tr)$/.test(key)?0:1;
    const pulse=(a,b,d)=>{
      const x=clampv(u<b?(u-a)/(b-a):(d-u)/(d-b),0,1);
      return x*x*(3-2*x);
    };
    const prep=pulse(0,hit*.55,hit), lead=pulse(hit*.46,hit*.87,hit+(1-hit)*.29);
    const impact=pulse(hit*(fire ? .65:.48),hit,hit+(1-hit)*(fire ? .43:.74));
    const recover=pulse(hit,hit+(1-hit)*.56,1);
    const k=w*(dash ? .56:key==='te'?1.48:key==='tn'?1.2:key==='tr' ? .65:/2$|^ult/.test(key)?1.16:1);
    const bow=c==='arco' && key!=='toss', music=c==='bardo' && !dash;
    const lean=k*force*(fire||bow ? .42*prep-impact+.32*recover:impact-.62*prep-.29*recover);
    const turn=k*twist*side*(dash ? .22:fire||bow ? .36:1);
    P.hipY-=k*(force*.16*(prep+impact)-.006*recover);
    P.hipX+=turn*.14*(prep-lead);
    P.hy+=turn*(lead-.49*prep);
    P.cy+=turn*(impact-.73*prep-.32*recover);
    P.cx+=lean; P.headX-=lean*(fire||bow ? .85:.56);
    P.headY-=turn*.52*(impact+lead-prep);
    P.cz+=turn*.4*(prep-impact);
    if(music){
      const beat=k*s(Math.PI*u)*s(u*Math.PI*4);
      P.hz+=.035*beat; P.headZ-=.05*beat; P.hipX+=.012*beat;
    }
    if(!dash && (c==='mago'||c==='necro')){
      P.fLx-=k*.15*prep; P.aLz+=k*.12*(impact-recover);
    }
    return;
  }
  const t=h.t*tempo, sway=s(t+.36*s(.57*t)), breath=s(h.fr||0);
  const idle=w*(1-r), move=w*r, stride=s(p-delay), bob=s(2*p-delay);
  const float=c==='reaper', heavy=c==='malog'||c==='eng';
  P.hipX+=idle*(shift*sway-.54*P.hipX);
  P.hz+=idle*(shift*sway-.58*P.hz);
  P.cz-=idle*(shift*1.28*sway+.52*P.cz);
  P.cx-=idle*(.019*breath+.012*s(t-.4));
  P.headZ+=idle*shift*s(t-.53);
  P.cy+=idle*.036*s(t-.23);
  if(!h.mov.duas && c!=='bardo') P.fLx-=idle*.045*s(t-.56);
  P.hipX+=move*(shift*.56*s(p+1.12)-.8*P.hipX);
  P.hz+=move*(.026*s(p+1.1)-.78*P.hz);
  P.cz+=move*(-.033*s(p+.92)-.72*P.cz-.08*h.tr-.07*s(ly));
  P.hy+=move*.52*(ly-(float ? .065:.16)*s(p+.12)-P.hy);
  P.cy+=move*.52*(JEITO[c].gira*stride-.88*ly-P.cy);
  const pitch=move*((heavy ? .04:float ? .009:.025)*bob+.054*F+.05*h.ac);
  P.cx+=pitch; P.headX-=pitch*.83; P.headY-=move*.046*stride;
  if(float) P.py+=move*.016*(1+s(h.t*3.1));
}


export class Hero {
  constructor(cls, look, out = 'base', rar = 0, npc, eq = '', op) {
    const icone = op && op.icone && cls === 'dread', dread = cls === 'dread' && !npc && !icone; this.usaKat = icone ? 2 : +dread; /* 2 = foto da mochila */ if (icone) { cls = 'espada'; look = { ...look, h: 1 }; } if (dread) { const L = eq.split(',').map(q => q.split('.')); this.quemTraje = out === 'base' ? leTraje(L) : null; this.roupa = { out: out !== 'base' }; cls = 'espada'; eq = L.map((q, i) => i && ehTraje(q[3]) ? '' : q.join('.')).join(); look = rostoDread(look || {}); }
    const Q = this.eq = eq.split(',').map(q => { if (!q) return q; const [tm, r, w, sk] = q.split('.'); return [tm, +r, w || undefined, sk]; }); if (this.eq[0] && this.eq[0][3]) this.eq[0][0] += '!' + this.eq[0][3]; const doMico = i => !npc && !!this.eq[i] && this.eq[i][3] === 'mico', doTrj = i => !npc && out === 'base' && !!this.eq[i] && ehTraje(this.eq[i][3]), mE = doMico(1) || doTrj(1), mP = doMico(2) || doTrj(2), mB = doMico(3) || doTrj(3); const vs = out === 'base' && !npc, qE = vs && Q[1], qP = vs && Q[2], qB = vs && Q[3], qA = vs && Q[4], pc = (j, G, p) => { const o = new THREE.Group(); if (G[0]) o.add(mesh(G[0], TM.metal)); if (G[1]) o.add(new THREE.Mesh(G[1], TM.glow)); if (p) o.position.set(...p); j.add(o); return o; }; if (qP) out = '@' + qP[0];
    const nome = cls; if (cls === 'weld') cls = 'eng'; const l = this.look = { g: 0, h: 0, hc: 0, sk: 0, ey: 0, mk: 0, ac: 0, dy: 0, al: 1, ol: 0, fe: 0, cx: 0, ...look }, fem = l.g, GK = [l.dy, fem].join('_'), O = outfit(cls, out, fem, l.dy), [a, b, m] = O.c; this.cls = nome; const rc = cls, mal = rc === 'malog', rea = rc === 'reaper'; cls = CB[cls] || cls; if (mal) l.sk = 7; if (rea) l.sk = 8; const sk = PELE[l.sk]; const qm = O.qm, kasa = qm && O.h && (O.ht === 'kasa' || O.ht === 'noiva'); if (qm) cls = 'mago'; this.g = new THREE.Group(); const J = this.J = {}; const G = (n, p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return J[n] = g; };
    const bs = new THREE.Group(); bs.scale.setScalar([.93, 1, 1.07][l.al] || 1); this.g.add(bs); G('root', bs, 0, 0, 0); G('hip', J.root, 0, .56, 0); G('chest', J.hip, 0, .0, 0); G('head', J.chest, 0, .447, 0); J.head.scale.setScalar(CAB * (fem ? 1 : .985)); G('resp', J.chest, 0, .28, 0); this.bm = toon({ sway: 'saia' }); this.hm = toon({ hair: 1, sway: 'cabelo' }); const cPt = qP && qP[3] && !mP, tG = memo(['tpele', rc, out, GK, cPt ? 'c' : ''].join(), () => troncoG(cPt ? aperta(O.t.clone(), rc) : O.t.clone())); const aberto = qE && qE[3] && elmoAberto(qE[3]), hd = mesh(aberto ? ajeita(['h', l.sk, fem, l.mk].join(), headG(l.sk, fem, formaDe(l.mk))) : headG(l.sk, fem, formaDe(l.mk)), TM.skin); hd.receiveShadow = false; J.head.add(hd); this.face = new THREE.Mesh(faceG(l.sk, fem, formaDe(l.mk)), rostoM(l, 'open', this.tp = (npc ? 1 : 0) | (l.sk > 3 && l.sk < 6 ? 2 : 0))); this.face.renderOrder = 1; J.head.add(this.face); J.head.add(mesh((g => aberto ? ajeita(['c', l.h, l.hc, fem, cls].join(), g) : g)(hairG(l.h, l.hc, doTrj(1) ? qE[3] !== 't7' : qE && ehVivo(qE[0]) ? true : mal || rea ? false : cls === 'necro' && (qE || O.h) ? 2 : cls === 'eng' ? false : npc === 'quitute' || !!qE || (cls === 'mago' || cls === 'necro' || cls === 'pist' || cls === 'bardo') && (qm ? kasa : O.h && (!npc || npc === 'maelis')), fem)), this.hm, swayOL(this.hm, 'cabelo'))); { const c = lacoG(l.h, fem, DYE[l.dy] || b, m); if (c && !mal && !rea && (cls === 'eng' || !(qE || kasa || (O.h && !qm)))) J.head.add(mesh(c, TM.base)); } if (dread) this.roupa.cabelo = J.head.children.slice(2); if (mE) { } else if (qE) { if (ehVivo(qE[0])) this.ev = elmoVivo(qE[0], J.head); else if (qE[3]) { const o = pc(J.head, elmoP(qE[3]), ELP); o.scale.setScalar(aberto ? ELA : ELS); if (!aberto) this.fechado = o; } else this.elmoV = pc(J.head, elmoG(rc, qE[0], qE[1])); } else if (npc === 'quitute') J.head.add(this.chap = mesh(chapeu(), TM.metal)); else if (O.h && (qm || !(npc && cls === 'mago' && npc !== 'maelis'))) J.head.add(this.chap = mesh(O.h, TM.metal));
    if (dread) Object.assign(this.roupa, { elmo: !!qE, peito: !!qP, botas: !!qB, luvas: !!(vs && Q[5]), mico: { elmo: doMico(1), peito: doMico(2), botas: doMico(3) } });
    const sl = cls === 'mago' || cls === 'necro', up = memo(['up', rc, out, GK, cls === 'eng' ? l.sk : ''].join(), () => { const k = new Kit(1); if (mal) { k.lathe([[.052, -.21], [.066, -.17], [fem ? .078 : .092, -.09], [fem ? .08 : .098, -.02], [.075, .05], [.02, .085]], [dk(sk, .86), lt(sk, .1)], undefined, undefined, 14); k.tor(fem ? .078 : .092, .016, '#4a3024', [0, -.075, 0], [1.57, 0, 0], 16); if (!qP) for (let i = 0; i < 9; i++) { const q = i / 9 * 6.283; k.add(new THREE.ConeGeometry(.048, .15, 5), i % 2 ? ['#2a1f1e', '#5c4238'] : ['#43302a', '#7a5a48'], [Math.sin(q) * .07, .035, Math.cos(q) * .07], [Math.cos(q) * 2.3, 0, -Math.sin(q) * 2.3]); } } else if (cls === 'espada') { k.cyl(.068, .06, .2, [a, lt(a, .3)], [0, -.09, 0], undefined, 10); k.ball(.125, [dk('#ffffff', .85), '#ffffff'], [0, .015, 0], [1, .8, 1], undefined, 14); k.tor(.115, .018, m, [0, -.02, 0], [1.57, 0, 0], 18); } else if (cls === 'eng') { k.cyl(.052, .05, .17, sk, [0, -.115, 0], undefined, 12); k.lathe([[.098, -.125], [.1, -.11], [.094, -.02], [.09, .03], [.02, .085]], [a, lt(a, .2)], undefined, undefined, 16); for (const y of [-.118, -.07, -.022]) k.lathe([[.1, y], [.1015, y + .012], [.0965, y + .024]], '#94724c', undefined, undefined, 16); } else if (cls === 'bardo') { k.lathe([[.062, -.2], [.066, -.16], [.115, -.1], [.125, -.02], [.09, .06], [.02, .09]], [b, lt(b, .2)], undefined, undefined, 14); for (let i = 0; i < 6; i++) { const q = i / 6 * 6.283; k.ext([[-.012, .07], [.012, .07], [.017, -.06], [-.017, -.06]], .01, i % 2 ? m : a, [Math.sin(q) * .112, -.04, Math.cos(q) * .112], [0, q, 0]); } k.tor(.068, .013, m, [0, -.165, 0], [1.57, 0, 0], 14); } else k.lathe([[.07, -.2], [.068, -.05], [.085, .02], [.02, .08]], [sl ? b : a, lt(sl ? b : a, .2)], undefined, undefined, 12); return k.geo().scale(1, AR, 1); }), fo = memo(['fo', rc, out, l.sk, GK].join(), () => { const k = new Kit(1); if (rea) { k.lathe([[.05, -.17], [.058, -.12], [.068, -.03], [.06, .03], [.02, .055]], [dk(b, .7), lt(b, .12)], undefined, undefined, 12); for (let i = 0; i < 7; i++) { const q = i / 7 * 6.283; k.ext([[-.035, .05], [.035, .05], [.0, -.13 - (i % 3) * .03]], .008, [dk(b, .4), b], [Math.sin(q) * .072, -.07, Math.cos(q) * .072], [-.18, q, 0]); } k.tor(.06, .012, m, [0, -.15, 0], [1.57, 0, 0], 14); } else if (sl) { k.lathe([[.155, -.17], [.16, -.15], [.08, .02], [.02, .05]], [b, lt(b, .2)], undefined, undefined, 14); k.lathe([[.163, -.18], [.163, -.145]], m, undefined, undefined, 14); } else if (cls === 'eng') { k.lathe([[.048, -.09], [.05, .0], [.045, .05], [.01, .06]], sk, undefined, undefined, 12); k.lathe([[.052, -.17], [.066, -.155], [.078, -.07], [.09, -.035], [.082, -.03], [.06, -.06]], ['#5a4a2c', '#8f7a4c'], undefined, undefined, 16); k.tor(.086, .012, '#a8926070'.slice(0, 7), [0, -.036, 0], [1.57, 0, 0], 16); k.tor(.066, .01, '#4a3b22', [0, -.135, 0], [1.57, 0, 0], 14); } else { k.lathe([[.045, -.165], [.06, -.155], [.078, -.06], [.07, .02], [.02, .05]], mal ? ['#33292a', '#6a5650'] : cls === 'espada' ? ['#c4ccd8', '#f2f5fa'] : ['#6d452c', '#9a6844'], undefined, undefined, 14); k.tor(.066, .014, m, [0, -.0, 0], [1.57, 0, 0], 14); k.tor(.064, .014, m, [0, -.14, 0], [1.57, 0, 0], 14); } k.add(mao(mal || rea ? sk : cls === 'espada' ? '#6a4330' : cls === 'eng' ? '#84703f' : sk)); return k.geo().scale(1, AR, 1); }), th = memo(['th', rc, out, GK].join(), () => { if (cls === 'eng') { const k = new Kit(1); k.lathe([[.05, -.3], [.112, -.29], [.13, -.25], [.134, -.16], [.128, -.05], [.12, .03], [.09, .08], [.01, .09]], [dk(b, .8), lt(b, .06)], undefined, undefined, 16); k.lathe([[.115, -.305], [.137, -.29], [.138, -.255], [.125, -.245]], [dk(b, .9), lt(b, .25)], undefined, undefined, 16); k.box(.09, .1, .016, lt(b, fem ? .22 : .16), [0, -.16, .13], [.0, 0, fem ? .08 : -.12], .012); for (const [x, y] of [[-.036, -.12], [.036, -.12], [-.036, -.2], [.036, -.2]]) k.box(.014, .006, .02, fem ? '#c9d4ea' : '#d8c08a', [x, y, .132], [0, 0, .7], .002); if (!fem) k.ball(1, dk(b, .62), [.07, -.07, .1], [.035, .028, .02], undefined, 7); return k.geo(); } const k = coxa(mal ? '#3a2a28' : rea ? '#2a2438' : fem ? { espada: '#f1ecf6', arco: '#efe6d2', mago: '#5a4a86', necro: '#4a4260', pist: '#4b3a3f' }[cls] : { espada: '#3b4668', arco: '#6d5a44', mago: '#3c2f55', necro: '#2f2a3e', pist: '#5b4a40' }[cls], fem); return k.geo().scale(1, LG, 1); }), BC = mal ? '#4a3632' : cls === 'espada' ? '#dfe5ee' : cls === 'arco' ? '#7a4a2c' : cls === 'eng' ? fem ? '#7d6a62' : '#6e6248' : dk(b, .8), sh = memo(['sh', rc, out, GK].join(), () => { const k = new Kit(1); k.add(sculpt([{ t: 'c', a: [0, 0, 0], b: [0, -.17 * LG, 0], ra: .094, rb: .078, c: BC }, { t: 'c', a: [0, -.045, -.022], b: [0, -.12, -.016], ra: .084, rb: .07, c: BC, k: .05 }], .024)); k.tor(cls === 'eng' ? .096 : .098, .023, cls === 'eng' ? lt(BC, .18) : m, [0, cls === 'eng' ? -.03 : .015, 0], [1.57, 0, 0], 16); k.tor(.083, .013, cls === 'espada' ? m : '#4a3530', [0, -.13, 0], [1.57, 0, 0], 16); if (cls === 'espada') k.ball(.055, [m, '#fff3c0'], [0, .005, .075], [1, 1.2, .55], undefined, 10); return k.geo(); }), ft = memo(['ft', rc, out, GK].join(), () => { const k = pe(BC, '#4a3530', fem); if (cls === 'eng') { k.ball(1, lt(BC, .12), [0, .012, .135], [.07, .046, .05], undefined, 10); } else if (fem) k.ball(.024, m, [0, .05, .115], [1.3, .8, .8], undefined, 8); else k.box(.17, .028, .05, cls === 'espada' ? m : '#4a3530', [0, .038, .06], [.5, 0, 0], .01); return k.geo(); });
    for (const [s, n] of [[-1, 'R'], [1, 'L']]) { G('a' + n, J.chest, s * (fem ? .178 : .228), fem ? .345 : .358, 0); J['a' + n].scale.setScalar(fem ? .9 : 1.12); G('f' + n, J['a' + n], 0, -.19 * AR, 0); G('h' + n, J['f' + n], 0, -.2 * AR, 0); G('l' + n, J.hip, s * (fem ? .088 : .108), .02, 0); J['l' + n].scale.set(fem ? .93 : 1.06, 1, fem ? .93 : 1.06); G('s' + n, J['l' + n], 0, -.21 * LG, 0); G('t' + n, J['s' + n], 0, -.19 * LG, 0); }
    // uma pele só por membro: cotovelo, joelho, tornozelo e cintura dobram sem emenda
    { const E = esqueleto(J, L1, L2, A1), por = (n, g, sk, m, ol) => { const o = malhaS(g, sk, m, ol); o.peca = n; J.hip.add(o); return o; }, bG = memo(['bpele', rc, out, l.sk, GK].join(), () => membroG(junta([up.clone(), fo.clone().translate(0, -A1, 0)]), [[-A1 + .005, .07]])), pG = memo(['ppele', rc, out, GK].join(), () => membroG(junta([th.clone(), sh.clone().translate(0, -L1, 0), ft.clone().translate(0, -L1 - L2, 0)]), [[-L1, .062], [-L1 - L2 + .035, .03]])); this.esq = E; this.pele = [por('tronco', tG, E.parte('hip', 'chest', 'resp'), this.bm, swayOL(this.bm, 'saia'))]; for (const n of ['R', 'L']) this.pele.push(por('braco' + n, bG, E.parte('a' + n, 'f' + n)), por('perna' + n, pG, E.parte('l' + n, 's' + n, 't' + n))); }
    if (qP && !mP) { const cP = qP[3] && couracaP(qP[3]); if (cP) pc(J.chest, cP, COP).scale.set(...(fem ? COF : COM)); const pG = cP ? [] : memo(['pt', rc, qP[0], qP[1], fem].join(), () => peitoG(rc, qP[0], qP[1], fem).map(g => g && troncoG(corta(g.clone(), fem, cls)))), o = new THREE.Group(), sk = this.esq.parte('hip', 'chest', 'resp'); if (pG[0]) o.add(malhaS(pG[0], sk, SK.metal)); if (pG[1]) o.add(malhaS(pG[1], sk, SK.glow, null)); J.chest.add(o); for (const [s, n] of [[-1, 'R'], [1, 'L']]) { if (!cP) pc(J['a' + n], ombroG(rc, qP[0], qP[1], s)); if (!Q[5]) pc(J['f' + n], luvaG(rc, qP[0], qP[1])); } } if (qB && !mB) for (const [s, n] of [[-1, 'R'], [1, 'L']]) { if (ehNova(qB[3])) { } else if (ehAurora(qB[3])) { const [pe, cano] = botaA(qB[3], s); pc(J['t' + n], pe, [0, -.074, -.012]).scale.setScalar(ABOT); pc(J['s' + n], cano, [0, -L2 - .074, -.012]).scale.set(ABOT * 1.32, ABOT, ABOT * 1.32); } else { pc(J['s' + n], botaG(qB[0], qB[1], s)); pc(J['t' + n], peG(qB[0])); } } if (vs && Q[5] && !doTrj(5)) for (const [s, n] of [[-1, 'R'], [1, 'L']]) { if (ehNova(Q[5][3])) { } else if (ehAurora(Q[5][3])) pc(J['f' + n], pecaA(Q[5][3], s), [0, -.194, 0]).scale.setScalar(ALUV); else pc(J['f' + n], luvaG('espada', Q[5][0], Q[5][1])); } if (nome === 'weld' && !npc) this.mochila = traje(J, !!qP, !!qB, !!(vs && Q[5])); const pA = [0, .335, .16 + (qP && cls === 'mago' ? .07 : qP ? .035 : 0)], fotoN = op && op.icone; this.nv = []; if (qA && !ehNova(qA[3])) pc(J.chest, amulG(qA[0], qA[1]), pA); for (const q of [!mB && qB, vs && !doTrj(5) && Q[5], qA]) if (q && ehNova(q[3])) this.nv.push(...vesteN(J, q[3], fotoN, pA)); this.fotoN = fotoN;
    if (l.ac && !(qE && l.ac > 1)) J.head.add(mesh(memo(['ac', l.ac, l.dy, cls === 'mago'].join(), () => { const k = new Kit(1), R = DYE[l.dy] || '#e4435f'; if (l.ac === 1) { for (const s of [-1, 1]) { k.tor(.105, .014, '#3a2a2c', [s * .165, .27, .345], [0, s * .3, 0], 20); k.box(.012, .012, .3, '#3a2a2c', [s * .345, .29, .17], [0, s * .12, 0], .004); } k.box(.1, .014, .014, '#3a2a2c', [0, .29, .375], undefined, .004); } if (l.ac === 2) { for (const s of [-1, 1]) k.ball(1, [R, '#ffd6de'], [.33 + s * .085, .62 + s * .035, .1], [.1, .065, .04], [0, .8, s * .5], 10); k.ball(.04, '#fff', [.34, .62, .12], undefined, undefined, 8); } if (l.ac === 3) { for (let i = 0; i < 5; i++) { const q = i * 1.2566; k.ball(.055, ['#ffb3cf', '#ffffff'], [.36 + Math.cos(q) * .035, .52 + Math.sin(q) * .062, .17 - Math.cos(q) * .045], [.8, 1, 1], undefined, 8); } k.ball(.035, '#ffd45e', [.39, .52, .19], undefined, undefined, 8); } if (l.ac === 4) { for (let i = 0; i < 14; i++) { const q = i / 14 * 6.283; k.ball(.085, i % 2 ? R : '#fff3dc', [Math.sin(q) * .2, -.02 + (i % 2) * .01, Math.cos(q) * .18], [1, .8, 1], undefined, 8); } for (const s of [0, 1]) k.box(.11, .3, .035, s ? '#fff3dc' : R, [.1 + s * .09, -.18 - s * .03, -.21], [.25, 0, .1 + s * .15], .015); } if (l.ac === 5) { k.ext([[0, 0], [.05, .1], [.035, .3], [0, .42], [-.035, .3], [-.05, .1]], .02, ['#ffffff', R], [-.37, .5, -.02], [-.35, .2, .35]); k.ball(.045, '#ffd45e', [-.36, .5, 0], undefined, undefined, 8); } return l.ac === 2 || l.ac === 3 ? k.geo().translate(.075, .03, .06) : l.ac === 5 ? k.geo().translate(-.05, 0, 0) : k.geo(); }), TM.base));
    if (npc === 'aurelio') J.head.add(mesh(memo('barba', () => sculpt([{ p: [0, .06, .22], r: [.25, .16, .15], c: '#efe9f4' }, { t: 'c', a: [0, .02, .27], b: [0, -.2, .25], ra: .16, rb: .03, c: '#efe9f4', k: .06 }, { t: 'c', a: [.02, .17, .36], b: [.14, .11, .33], ra: .045, rb: .015, c: '#ffffff', k: .02 }, { t: 'c', a: [-.02, .17, .36], b: [-.14, .11, .33], ra: .045, rb: .015, c: '#ffffff', k: .02 }], .03)), TM.hair));
    if ((cls === 'eng' || qm) && O.f !== 'asas') { } else if (O.f === 'asas') { this.wings = [1, -1].map(s => { const w = mesh(wingG(b), TM.base); w.position.set(s * .06, .3, -.2); w.scale.set(s * 1.15, 1.15, 1.15); J.chest.add(w); return w; }); } else { const w = cls === 'espada' ? .52 : cls === 'arco' ? .5 : .46, h = cls === 'espada' ? .72 : cls === 'pist' ? .62 : cls === 'necro' ? .66 : cls === 'bardo' ? .5 : cls === 'arco' ? .5 : .55, c = this.pano = new Capa(J.chest, w, h * 1.16, cls === 'arco' ? dk(b, .8) : b, m, cls === 'arco'); this.cape = c.mesh; }
    if (mal) { const G = memo('chfM', () => { const k = new Kit(1), g = new Kit(1); chifresM(k, g); lavaM(g, 'testa'); return [k.geo(), g.geo()]; }), lv = n => memo('lvM' + n + fem, () => { const g = new Kit(1); lavaM(g, n, fem); return [null, g.geo()]; }); this.brasa = [pc(J.head, G)]; if (!qP) this.brasa.push(pc(J.chest, lv('peito'))); for (const n of ['R', 'L']) this.brasa.push(pc(J['a' + n], lv('braco'))); }
    this.setWeapon(rar, npc); if(!npc)prepararPostura(this,O.t,qP); if (this.fechado) { const js = new Set(Object.values(J)); for (const o of J.head.children) if (o !== this.fechado && !js.has(o)) o.visible = false; } if (doMico(1) || doMico(2) || doMico(3)) this.mico = new Micotraje(this, { elmo: doMico(1), peito: doMico(2), botas: doMico(3) }); { const q = vs && !dread && leTraje(Q); if (q) this.traje = new Traje(this, q); } if (!npc && !mal && !rea && !this.mico) this.enfeita(vs, qE, qP, qB, !!eq && !dread && !(op && op.classe), op || {}); if (!npc && !dread && !icone && (l.fe || l.cx)) this.rosto3 = tracos(this, !!qE || !!this.chap && this.chap.visible, [l.sk, fem, formaDe(l.mk), aberto ? l.mk : ''].join('.')); this.omb = [J.aR.position.clone(), J.aL.position.clone()]; this.q = {}; this.t = Math.random() * 9; this.bl = 2; this.sp = 0; this.ph = 0; this.act = null; this.em = 0; this.fk = ''; this.fio = npc || dread || op && op.icone ? null : armaCabelo(this); if (dread) vesteDread(this);
  }
  // Ateliê: cabelo e acessório novos, enfeites do conjunto e, sem peitoral, a roupa inicial de remendos. Peça com modelo próprio (elmo ou couraça especial) fica como é
  enfeita(vs, qE, qP, qB, tem, op) {
    const T = q => q && !q[3] && !ehVivo(q[0]) && TEMAS[q[0]] ? q[0] : '', elmo = T(qE), peito = T(qP), campo = vs && tem && !qP && !op.icone && this.cls !== 'weld'; if (elmo && this.elmoV) this.elmoV.removeFromParent(); const semC = campo || !!op.semChapeu; if (semC && this.chap) this.chap.visible = false;
    this.at = atelier(this, { elmo, peito, campo, botas: !!qB, cabelo: !this.roupa && !op.icone && (!qE || !!elmo || qE[3] === 't7'), chapeu: semC ? null : this.chap });
  }
  setWeapon(r, npc) { if (this.wp) this.wp.parent.remove(this.wp); this.rar = r; const W = this.eq[0] && this.eq[0][2], est = this.est = npc ? '' : this.forca ? this.forca : this.cls === 'espada' && W === 'adaga' || this.cls === 'mago' && W === 'guerra' || this.cls === 'eng' && W === 'paraf' ? W : ''; if (npc) return; if (this.w2) this.w2.parent.remove(this.w2); this.w2 = null; this.broca = null; if (this.an) { this.an.solta(); this.an = null; } const an = (!this.forca || this.forca === est) && this.eq[0] && armaN(this.eq[0][3], this.fotoN);
    if (an) { this.an = an; if (this.kat) { this.kat.solta(); this.kat = null; } const J = this.J, c = this.cls; this.tipo = est === 'paraf' ? '' : an.tipo; this.wp = an.g; if (est === 'guerra') this.qB = null; if (est === 'paraf') { this.broca = an.g; this.kick = 0; this.giro = 0; } if (an.g2) { this.w2 = an.g2; J.hL.add(an.g2); } (c === 'arco' ? J.hL : J.hR).add(an.g); if (c === 'arco') an.g.rotation.set(1.57, 0, 0); else if (!est) an.g.rotation.set(1.45, c === 'malog' ? 1.5708 : 0, 0); if (c === 'malog') for (const k of an.g.children) k.position.y += .16; return; }
    if (est === 'adaga') { this.tipo = est; const t = this.eq[0][0]; this.wp = adaga(r, t, -1); this.w2 = adaga(r, t, 1); this.J.hR.add(this.wp); this.J.hL.add(this.w2); return; } if (est === 'guerra') { this.tipo = est; this.wp = bastao(r); this.J.hR.add(this.wp); this.qB = null; return; } if (this.cls === 'weld' || est === 'paraf') { this.tipo = ''; const n = +(/^b(\d+)$/.exec((this.eq[0] && this.eq[0][3]) || '') || [])[1] || (est ? [1, 3, 6, 9, 13][Math.min(4, r | 0)] : 2); this.wp = this.broca = broca(n); this.kick = 0; this.giro = 0; this.J.hR.add(this.wp); return; } { const e0 = (this.eq[0] && this.eq[0][0]) || '', nk = this.usaKat && (/!k(1?\d)$/.exec(e0) || e0 && (e0 !== 'simples' || this.usaKat === 2) && ['', -1]); if (this.kat) { this.kat.solta(); this.kat = null; } if (nk) { this.tipo = ''; const m = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color().setScalar(1 + r * .35) }); this.kat = nk[1] < 0 ? forjarT(e0, r, m) : +nk[1] > 9 ? forjarM(nk[1] - 10, m) : forjar(+nk[1], m); this.wp = this.kat.g; this.wp.glow = { material: m }; this.J.hR.add(this.wp); this.wp.rotation.set(1.45, 0, 0); return; } } const ty = this.tipo = this.cls === 'malog' ? (this.eq[0] && this.eq[0][2]) || 'marreta' : this.cls === 'pist' ? (this.eq[0] && this.eq[0][2]) || 'pistola' : ''; this.wp = weaponObj(this.cls, r, this.eq[0] && this.eq[0][0], ty); if (ty === 'pistola') { this.w2 = weaponObj(this.cls, r, this.eq[0] && this.eq[0][0], ty); this.J.hL.add(this.w2); this.w2.rotation.set(1.45, 0, 0); } if (this.cls === 'arco') { this.J.hL.add(this.wp); this.wp.rotation.set(1.57, 0, 0); } else { this.J.hR.add(this.wp); if (this.cls === 'eng') for (const c of this.wp.children) c.position.y = .2; this.wp.rotation.set(1.45, this.cls === 'eng' ? 1.2 : this.cls === 'malog' ? 1.5708 : 0, 0); if (this.cls === 'malog') for (const c of this.wp.children) c.position.y = .16; } }
  play(k, d) { if (!KF[k]) return; const dash = this.act && /^dash/.test(this.act.k) ? this.act.t > .05 : this.t - (this.tD ?? -9) < .3; if (/^dash/.test(k)) this.tD = -9; else if (dash && /^(s\d|bow|cast\d?|nc\d|tp\d|tr|te|tn|mg\d|ml\d|bA\d|rp\d|ad\d|gu\d)$/.test(k)) { this.tD = -9; this.emenda = 1; if (/^t[ren]$/.test(k)) this.baixa = 1; else k = DHG[this.est] || DH[this.cls]; } if (!/^t[ren]$/.test(k)) this.baixa = 0; if(this.mov&&/^id/.test(k))this.mov.alterna=!this.mov.alterna; if(this.soft)this.w0=1; this.soft=0; this.act = { k, d: d || KF[k].d, t: 0 }; this.em = 0; this.idl = 0; }
  // O Bardo troca de instrumento: o da habilidade aparece no corpo e a lira some da mão
  toca(n, s) { const [j, p, r, e] = LUGARES[n]; this.ins = this.ins || {}; let o = this.ins[n]; if (!o || o.rar !== this.rar) { if (o) o.parent.remove(o); o = this.ins[n] = weaponObj('bardo', this.rar, this.eq[0] && this.eq[0][0], n); o.rar = this.rar; o.position.set(...p); o.rotation.set(...r); o.e = e; o.glow.material.color.setScalar(1.5 + this.rar * .3); this.J[j].add(o); } for (const q of Object.values(this.ins)) q.visible = q === o; o.scale.setScalar(.01); this.toq = [o, s, 0]; }
  mood(f) { if (this.rea && f !== 'shut' && f !== 'dor') f = this.rea[0]; if (this.fk !== f) { this.fk = f; if (!this.rv) this.face.material = rostoM(this.look, f, this.tp); } }
  reage(f, s = 1.8) { this.rea = [f, s]; } // uma reação por alguns segundos, por cima da cara normal
  viva() { this.rv ??= new RostoVivo(this); return this; } // rosto com movimento: o seu herói e o menu
  // Cara de agora: a escolhida (hum), senão cansado com pouca vida, atento na luta, e um sorriso de vez em quando
  cara(o, dt) { this.sr = (this.sr ?? 6 + Math.random() * 12) - dt; if (this.sr < -2.4) this.sr = 9 + Math.random() * 16; if (!(this.tp & 1) && this.aq !== 0) { this.aqT = (this.aqT || 1) - dt; if (this.aqT < 0) { const L = ['decidida', 'esforco', 'brava', 'mira', 'dor', 'ofegante', 'triste', 'alegre'], i = this.aq || 1; if (!this.rv) rostoM(this.look, L[i - 1], this.tp); this.aq = i < L.length ? i + 1 : 0; this.aqT = .5; } } this.par = this.sp < .05 && !o.luta ? (this.par || 0) + dt : 0; return this.hum || (o.vida < .14 && !(this.tp & 1) ? 'susto' : o.vida < .28 ? 'triste' : this.par > 45 && !(this.tp & 1) ? 'sono' : this.folego > .8 && this.sp < .2 ? 'ofegante' : o.luta ? 'decidida' : this.sr < 0 ? this.tp & 1 ? 'happy' : 'alegre' : 'open'); }
  // Cara do golpe: aperta os dentes na preparação, solta no impacto e volta. Quem atira ou conjura mantém o olho no alvo
  careta(A) { const u = A.t / A.d, c = this.cls, k = A.k; if (/^dash/.test(k)) return c === 'bardo' ? 'alegre' : c === 'reaper' ? 'mira' : 'esforco'; const forte = /^(ult|leap|lunge|dh|ml|s2|mg2|rpS|rpD|trem|ad4|adx|adC|adF|gu2|gux)/.test(k), b = (KF[k].k.find(q => q[2] === 'i') || KF[k].k[1] || KF[k].k[0])[0]; if (c === 'bardo' && !/^ult/.test(k)) return u < b ? 'decidida' : 'alegre'; if (/^(bow|fan|pierce|rain|tp|tr|te|tn)/.test(k)) return u < .75 ? 'mira' : 'decidida'; if (u < b * .92) return forte || c === 'malog' || c === 'eng' ? 'esforco' : 'decidida'; if (u < b + .3) return forte || c === 'malog' ? 'brava' : 'decidida'; return c === 'reaper' ? 'mira' : 'decidida'; }
  // Mola de segunda ordem: a junta tem peso, acelera e freia em vez de pular para a pose
  sp2(n, v, w, z, dt) { const s = this.q[n]; if (!s) { this.q[n] = [v, 0]; return v; } const N = Math.min(12, Math.ceil(dt * w / .45)) || 1, h = dt / N; for (let i = 0; i < N; i++) { s[1] += (w * w * (v - s[0]) - 2 * z * w * s[1]) * h; s[0] += s[1] * h; } return s[0]; }
  tick(dt, o = {}) { if (this.rea && (this.rea[1] -= dt) <= 0) this.rea = null; if (this.caiu && !o.down) this.reage('choro', 2.4); this.caiu = !!o.down && !(this.tp & 1); if (this.at) this.at(dt); if (this.rosto3) this.rosto3(dt); if (this.rv) this.rv.tick(dt); if (this.mico) this.mico.tick(dt, o); if (this.traje) this.traje.tick(dt, Math.min(1, o.v || 0)); if (this.kat) this.kat.tick(dt); if (this.an) this.an.tick(dt); for (const q of this.nv) q.tick(dt, this); if (this.ev) this.ev(this.t, Math.min(1, this.sp)); // o: v velocidade 0..1+, ride, down, tr giro, ma direção do passo em relação ao olhar
    dt = Math.max(dt, 1e-4); const J = this.J, S = Math.sin, t = this.t += dt, was = this.sp, sp = this.sp = Math.max(0, this.sp2('vel', o.v || 0, 19, 1, dt)); let ma = o.ma || 0; const run = Math.min(1, sp), back = !o.ride && Math.abs(ma) > 1.95 ? -1 : 1; if (back < 0) ma = Math.atan2(S(ma + Math.PI), Math.cos(ma + Math.PI)); const ly = o.ride ? 0 : this.sp2('ly', ma * run, 13, 1, dt); const j = passoDe(this) || JEITO[this.cls] || JEITO.espada, am = Math.min(1, sp * 1.05), apoio = .6 - .29 * run, Ap = (.1 + .2 * am) * j.pas; { const a = this.ph; this.ph += back * dt * 6.2832 * Math.min(2.62 * j.cad * Math.min(1.35, Math.max(1, sp)), sp * 5.6 * apoio / (2 * Ap)); if (sp > .12) for (const [k, f] of [['R', 1.5708], ['L', 4.7124]]) if (Math.floor((a - f) / 6.2832) !== Math.floor((this.ph - f) / 6.2832)) this.pisou = k; } const p = this.ph, sn = S(p), cs = Math.cos(p), V = this.vivo || (this.vivo = new Vivo({ corpo: 2.2 })), calmo = o.ride || o.down || this.em ? 0 : 1 - Math.min(1, sp * 3), br = V.tick(dt, calmo).resp, rs = run * run * (3 - 2 * run), mi = (n, a, b) => { P[n] = a + (b - a) * rs; }, acc = (sp - was) / Math.max(dt, .001), E = this.cls === 'espada', R3 = this.cls === 'reaper', M = this.cls === 'mago' || this.cls === 'necro' || R3, B = this.cls === 'arco', G = this.cls === 'pist', G2 = G && this.tipo !== 'pistola'; this.ac = this.sp2('ac', clampv(acc * .2, -1, 1), 11, .6, dt); this.tr = this.sp2('tr', clampv((o.tr || 0) * .12, -1, 1), 10, .75, dt);
    // passada: a coxa sobe mais do que desce, o joelho dobra na passagem, o pé bate de calcanhar e empurra com a ponta
    const leg = (q) => { const s = S(q), th = -(.2 + (s > 0 ? 1.0 : .82) * s) * run, kn = (.16 + 1.62 * Math.pow(Math.max(0, Math.cos(q + .34)), 1.25)) * run + .05, fp = (.24 - .5 * s) * run; return [th, kn, clampv(fp - th - kn, -.95, .95)]; }, [lR, kR, tR] = leg(p), [lL, kL, tL] = leg(p + Math.PI), bob = .5 + .5 * Math.cos(2 * p - 1.9), ws = S(t * .55) * (1 - run), F = Math.cos(ly) * back;
    const P = { hipY: .455 - (.035 + j.baixo) * run + bob * j.pulo * run + br * .005 - Math.abs(ws) * .006, hipX: ws * .028, hx: run * .05 * F, hy: -sn * .22 * run + ly, hz: cs * .05 * run + ws * .035, cx: (run * .2 + (o.ride ? 0 : Math.min(.5, Math.max(0, sp - 1)) * .55)) * F + this.ac * .21 + br * .012, cy: sn * j.gira * run - ly * .88, cz: -cs * .045 * run - ws * .05 - S(ly) * .1 * run, headX: -run * .14 * F - this.ac * .15 + br * .018 - bob * .05 * run, headY: 0, headZ: 0, aRx: (sn * 1.0 + .1) * run + .05 + br * .015, aLx: (-sn * 1.0 + .1) * run + .05 - br * .015, aRz: -.2 - br * .025 - run * .1, aLz: .2 + br * .025 + run * .1, fRx: -.32 - run * (1.0 + sn * .38), fLx: -.32 - run * (1.0 - sn * .38), lRx: lR + ws * .03, lLx: lL - ws * .03, sRx: kR + Math.max(0, ws) * .06, sLx: kL + Math.max(0, -ws) * .06, lRz: -.02, lLz: .02, tRx: tR, tLx: tL, ry: 0, py: 0, wz: 0, wr: 1.45, rz: -this.tr * .3 * run, sx: 1, sy: 1 + (bob - .5) * .045 * run + br * .006, sz: 1 }; { const r = 1 - run; if (this.look.g) { P.lRz += .05 * r; P.lLz -= .05 * r; P.aRz -= .08 * r; P.aLz += .08 * r; P.hz += .02 * r; P.cz -= .03 * r; } else { P.lRz -= .07 * r; P.lLz += .07 * r; P.aRz -= .1; P.aLz += .1; } } let k = 18 + run * 30; { const f = clampv(-this.ac, 0, 1) * (1 - run * .55); P.hx -= f * .3; P.lLx -= f * .75; P.sLx += f * .15; P.lRx += f * .35; P.sRx += f * .55; P.hipY -= f * .055; P.aRz -= f * .5; P.aLz += f * .5; P.hx += clampv(this.ac, 0, 1) * .2 + (o.inc || 0) * .45 * F; P.cx -= (o.inc || 0) * .15; }
    if (E) { P.aRx = P.aRx * (1 - run * .7) + run * .42; P.aRz -= run * .34; P.fRx += run * .62; P.wr = 1.45 + run * 2.75 + sn * .1 * run; } if (M) { mi('aRx', -.35, P.aRx * .3 - .35); mi('fRx', -1, -1.2); mi('aRz', -.55, P.aRz); mi('wr', P.wr, 1.2); P.py = run * .05; } if (B) { mi('aLx', -.2, P.aLx); mi('fLx', -.7, P.fLx); mi('aLz', .5, P.aLz); mi('cy', .12, P.cy); mi('lRx', .08, P.lRx); mi('lLx', -.1, P.lLx); } if (G2 && !o.ride) { P.aRx = -.62 + sn * .1 * run; P.fRx = -1.0; P.aRz = -.32; P.aLx = -1.02 + sn * .08 * run; P.fLx = -.62; P.aLz = -.42; P.wr = 2.0; P.cy = -.12 + sn * .14 * run; } else if (G && !o.ride) { P.fRx = -.62 - run * .5; P.fLx = -.62 - run * .5; P.aRx *= .72; P.aLx *= .72; P.wr = 1.75; }
    if (R3 && !o.ride) { P.py += .1 + S(t * 1.9) * .035; for (const n of ['lRx', 'lLx', 'sRx', 'sLx']) P[n] *= 1 - run * .72; P.lRx += run * .5; P.lLx += run * .62; P.sRx += run * .35; P.sLx += run * .2; P.hx += run * .16 * F; P.hy *= .4; P.aRx = -.42 + sn * .08 * run; P.fRx = -1; P.aRz = -.3; P.wr = 1.62 - run * .1; }
    if (this.cls === 'malog' && !o.ride) { P.aRx = -.62 + sn * .1 * run; P.fRx = -.95; P.aRz = .42; P.wr = 1.5 - run * .25 + cs * .05 * run; P.cy += .16 * (1 - run); P.aLx = -.3 + (P.aLx - .1) * run * .6; P.fLx = -.95; P.aLz = -.1 + run * .2; P.lRz -= .1 * (1 - rs); P.lLz += .1 * (1 - rs); }
    if (this.cls === 'eng' && !o.ride) { P.aRx = -.3 + sn * .13 * run; P.fRx = -2.15 + run * .12; P.aRz = -.62 - run * .08; P.wr = 1.55 + cs * .05 * run; P.cy += .1 * (1 - run); P.cz += .03 * (1 - run); }
    if (this.cls === 'bardo' && !o.ride) { P.aRx = -.5 + sn * .16 * run; P.fRx = -1.25; P.aRz = -.42; P.wr = 1.62 + cs * .06 * run; mi('aLx', -.28, P.aLx); mi('fLx', -.55, P.fLx); mi('aLz', .3, P.aLz); P.cz += S(t * 1.1) * .03 * (1 - rs); P.hipX += S(t * 1.1) * .012 * (1 - rs); }
    if(this.mov&&!o.ride&&!o.down&&!this.em)guardaLumiar(this,P,run,t,sn,dt);
    if (!o.ride && !o.down && !this.em) corrida(this, P, run * run * (3 - 2 * run), sn, cs, F, t);
    if ((this.est === 'adaga' || this.est === 'guerra') && !o.ride && !o.down && !this.em) posturaEst(this, P, run, t, sn, rs);
    if (o.ride) { Object.assign(P, { hipY: .337, hipX: 0, hx: 0, hy: 0, hz: 0, tRx: .1, tLx: .1, lRx: -1.15, lLx: -1.15, lRz: -.55, lLz: .55, sRx: 1.1, sLx: 1.1, aRx: -.75, aLx: -.75, aRz: -.1, aLz: .1, fRx: -.45, fLx: -.45, cx: .1 + run * .22, cy: 0, cz: 0, headX: -run * .1, wr: 1.45, py: 0, sy: 1 }); P.hipY += Math.abs(cs) * .05 * run; }
    if (sp < .035 && !this.act && !o.ride && !o.down && !this.em) { this.idl = (this.idl || 0) + dt; if (!this.es && this.idl > 6.5 + .6*(this.look.h%4)) { this.gn = (this.gn || 0) + 1; this.play(IDG[this.est] || { espada: 'idE', arco: 'idA', mago: 'idM', necro: 'idN', pist: this.tipo === 'pistola' ? 'idP' : 'idA', eng: 'idG', weld: 'idP', bardo: 'idB', malog: 'idMg', reaper: 'idR' }[this.cls]); this.idl = -2; this.soft = 1; } } else if (run > .1 || this.act && !this.soft) this.idl = 0; if (this.soft && (run > .1 || o.ride || o.down || this.em)) { this.act = null; this.soft = 0; this.w0=1; }
    if (this.em) { this.em -= dt; if (this.em < 0) this.em = 0; const q = S(t * 9); if (this.ek) { Object.assign(P, { cy: q * .4, hipY: .46 + Math.abs(q) * .07, aRx: -2.6 + q * .4, aLx: -2.6 - q * .4, aRz: -.4, aLz: .4, fRx: -.4, fLx: -.4, hy: S(t * 4.5) * .5, lLx: -Math.max(0, q) * .7, sLx: Math.max(0, q) * 1.1, lRx: -Math.max(0, -q) * .7, sRx: Math.max(0, -q) * 1.1, cz: q * .15 }); } else Object.assign(P, { aRx: -2.7, aRz: -.35 + S(t * 11) * .35, fRx: -.3, cz: .08 }); this.mood(this.ek && !(this.tp & 1) ? 'riso' : 'happy'); } else if (!o.down && !this.act) { this.bl -= dt; if (this.bl < 0) this.bl = 2.2 + Math.random() * 3.5; const c = this.cara(o, dt); this.mood(this.bl < .12 && (EXPR[c]?.ab ?? 1) > 0 ? 'shut' : c); }
    const A = this.act, lR0 = P.lRx; if (A && !o.down) { A.t += dt; const lg = [P.lRx, P.lLx, P.sRx, P.sLx, P.hipY, P.hy, P.tRx, P.tLx]; P.tRx = P.tLx = 9; if(this.mov&&!this.mov.duas&&/^id/.test(A.k)){P.tRx=lg[6];P.tLx=lg[7];}else if(this.mov?.duas&&/^id/.test(A.k)){
        const u=Math.min(1,A.t/A.d),f=S(u*Math.PI)**2;
        P.headX+=f*.33;P.headY+=f*S(5*u)*.26*(this.mov.alterna?1:-1);P.cy-=.28*f;P.hipX+=.026*f;
      }else pose(P,A); if (this.baixa) { const w = S(Math.PI * Math.min(1, A.t / A.d)) ** .6, q = KF.dhP.k[1][1]; for (const n of ['hx', 'hz', 'hipY', 'lLx', 'sLx', 'lRx', 'sRx']) P[n] += (q[n] - P[n]) * w; }
      if (!this.soft && !/^(dash|id)/.test(A.k)) { const g = P.cy + P.hy, m = Math.abs(g); if (m > 1.15) P.cy -= Math.sign(g) * (m - 1.15) * .72; }
      if(this.mov){
        dinamicaAcao(this,P,A);
        const andamento=Math.min(A.t/A.d,1),pulso=S(Math.PI*andamento);
        if(/^nc/.test(A.k)) P.aRz-=.52*Math.sin(Math.PI*Math.min(1,andamento*2.7));
        if(/^rp/.test(A.k)) P.wr+=.29*pulso;
        
        if(!this.soft&&/^(nc|rp|mg|cast|bA)/.test(A.k)){
          P.aRz-=pulso*({eng:.86,reaper:.7,bardo:.79,necro:.56,mago:.28}[this.cls]||0);
        }
      } if (run > .4 && /^(s\d|bow|cast\d?|toss|nc\d|mg\d|ml\d|rp\d|b[aA]\w+|t\w\d?|ad\d|gu\d)$/.test(A.k)) { P.lRx = lg[0]; P.lLx = lg[1]; P.sRx = lg[2]; P.sLx = lg[3]; P.hipY = Math.max(P.hipY, lg[4] - .04); P.hy = lg[5]; P.tRx = lg[6]; P.tLx = lg[7]; } k = this.soft ? 18 : 58; if (this.hum) this.mood(this.hum); else if (A.k === 'hurt') this.mood('dor'); else if (/^(up|pick)$/.test(A.k)) this.mood('happy'); else if (/^id/.test(A.k)) this.mood(this.cara(o, dt)); else if (!this.soft) this.mood(this.careta(A)); if (A.t >= A.d) { if (/^dash/.test(A.k)) this.tD = t; this.baixa = 0; this.act = null; this.soft = 0; this.w0 = 1; } }
    if(this.mov)repousoLateral(this,P,A,dt,o);
    { const q = this.sp2('calmo', calmo && (!A || this.soft) ? 1 - Math.min(1, run * 1.6) : 0, 9, 1, dt); if (q > .002) { const w = q * (A ? 1 - .6 * env(Math.min(1, A.t / A.d), .3, .3) : 1), y = V.olhaY * w; P.headY += y * .62; P.headX += V.olhaX * .5 * w; P.headZ = (P.headZ || 0) + (V.n1 * .035 - y * .07) * q; P.cy += y * .16; P.hipX += V.peso * .017 * q; P.hz += V.peso * .042 * q; P.cz -= V.peso * .05 * q + V.n2 * .012 * q; P.hipY -= Math.abs(V.peso) * .006 * q; P.aLx += V.n2 * .05 * q; P.aLz += V.n1 * .03 * q; if (A && this.soft && /^id/.test(A.k) && !this.npc0) { const G = GESTO[this.cls], u = Math.min(1, A.t / A.d); P.headZ = P.headZ || 0; if (G) G[(this.gn || 0) % G.length](P, env(u, .34, .38) * q, u); } } }
    const flex = this.mov && !this.npc0 && !o.down && !o.ride && !this.em ? (this.flexHeroi || 0) : 0;
    if(flex) (E ? pesoEspada : movimentoClasse)(this,P,A,flex,run,p,F,ly);
    if (o.down) { Object.assign(P, { hipY: .16, hx: -1.45, hipX: 0, tRx: .5, tLx: .4, headX: .1, aRx: -.2, aLx: -.2, aRz: -1.2, aLz: 1.2, lRx: .1, lLx: -.15, sRx: .2, sLx: .1, cx: 0, cy: 0, cz: 0, hy: 0, hz: 0, py: 0, ry: 0, rz: 0, fRx: -.3, fLx: -.3, sx: 1, sy: 1, sz: 1 }); this.mood('shut'); k = 11; this.act = null; }
    estilo(this, P, o, dt, { run, sn, cs, F, t }); if (o.down && this.es) k = 24;
    // pé no chão fica plano; no ar a ponta cai
    for (const n of ['R', 'L']) if (P['t' + n + 'x'] === 9) P['t' + n + 'x'] = P.py > .15 ? .55 : clampv(-(P['l' + n + 'x'] + P['s' + n + 'x'] + (P.hx % 6.2832) * .5) * .9, -1, .9);
    passagem(this, P, o.down ? null : A, dt, !A || P.lRx === lR0);
    k = this.kM = (this.kM || k) + (k - (this.kM || k)) * (1 - Math.exp(-dt * (k > (this.kM || k) ? (A && !this.soft ? 70 : 15) : 13)));
    const H = J.hip, R = J.root, act = A && !o.down && !this.soft, Z = (n, v, w = 1, z = 1) => this.sp2(n, v, k * w, z, dt), ang = act ? [.8, .72, .68] : [.9, .8, .75];
    H.position.y = Z('hipY', P.hipY * LG - HB); H.position.x = Z('hipX', P.hipX || 0, .7); if (A && (A.k === 'dashA' || A.k === 'valsa' || A.k === 'dashP') && !o.down) { H.rotation.x = P.hx % 6.2832; this.q.hx = [H.rotation.x > 3.1416 ? H.rotation.x - 6.2832 : H.rotation.x, 0]; } else H.rotation.x = Z('hx', P.hx); R.rotation.y = P.ry; R.position.y = P.py; R.rotation.z = Z('rz', P.rz, .7); R.scale.set(P.sx, P.sy, P.sz * P.sx); R.visible = P.sy > .06; H.rotation.y = Z('hy', P.hy); H.rotation.z = Z('hz', P.hz);
    // o movimento nasce no quadril e chega atrasado no peito, no braço, na mão e na cabeça
    const C = J.chest.rotation, N = J.head.rotation; C.x = Z('cx', P.cx, .92, ang[0]); C.y = Z('cy', P.cy, .92, ang[0]); C.z = Z('cz', P.cz, .92, ang[0]); N.x = Z('nx', P.headX, .6, ang[1]); N.y = Z('ny', P.headY - P.cy * .5 - ly * .06, .6, ang[1]); N.z = Z('nz', -P.cz * .6 - P.rz * .5 + (P.headZ || 0), .55, ang[1]);
    // ombro sobe com o braço; o peito respira, mais fundo depois de correr ou lutar
    this.folego = (this.folego || 0) + ((run > .5 || act ? 1 : 0) - (this.folego || 0)) * (1 - Math.exp(-dt * (run > .5 || act ? .9 : .28))); this.fr = (this.fr || 0) + dt * (1.9 + this.folego * 3.1); { const q = S(this.fr) * (.014 + .02 * this.folego + flex * .011); J.resp.scale.set(1 + q * .7, 1 + q * .4, 1 + q * 1.5); this.subR = q; }
    if(this.mov){
      J.aR.rotation.y=J.aL.rotation.y=0;
      J.fR.rotation.y=J.fR.rotation.z=J.fL.rotation.y=J.fL.rotation.z=0;
      if(this.mov.duas||this.cls==="espada")this.wp.rotation.set(0,this.cls==='malog'?1.5708:0,0);
    }
    for (const n of ['R', 'L']) { const a = J['a' + n].rotation, l = J['l' + n].rotation; a.x = Z('ax' + n, P['a' + n + 'x'], .95, ang[1]); a.z = Z('az' + n, P['a' + n + 'z'], .95, ang[1]); J['f' + n].rotation.x = Math.min(.05, Z('f' + n, P['f' + n + 'x'], n === 'L' && act ? .6 : .8, n === 'L' && act ? .58 : ang[2])); { const b = this.omb[n === 'R' ? 0 : 1], e = clampv(.5 - .5 * Math.cos(a.x) * Math.cos(a.z), 0, 1), s = n === 'R' ? 1 : -1; J['a' + n].position.set(b.x + s * e * .016, b.y + e * .05 + (this.subR || 0) * .35, b.z - S(a.x) * .022); } l.x = Z('lx' + n, P['l' + n + 'x'], 1.1); l.z = Z('lz' + n, P['l' + n + 'z'], 1.1); J['s' + n].rotation.x = Math.max(-.02, Z('s' + n, P['s' + n + 'x'], 1.1)); J['t' + n].rotation.x = Z('t' + n, P['t' + n + 'x'], 1.1, .9); }
    // pés: parado ou correndo, o pé pisa num ponto do chão e fica nele enquanto o corpo passa por cima
    { const solto = o.ride || o.down || this.em || this.cls === 'reaper' && run > .25 || R.scale.y < .5, soPerna = !act || this.soft || P.lRx === lR0; const w = this.sp2('ik', solto || !soPerna ? 0 : 1, solto || !soPerna ? 44 : 24, 1, dt); this.ikw = w;
      if (w > .01) { const m = clampv((sp - .02) / .3, 0, 1), mm = m * m * (3 - 2 * m), sl = S(ly), cl = Math.cos(ly), base = (this.mov ? this.mov.perfil[1] : .03) * .42 + (this.look.g ? .004 : .02);
        for (const [n, s, f] of [['R', -1, 1.5708], ['L', 1, 4.7124]]) { passo((p - f) / 6.2832, am, Ap, j.sobe * (.35 + .65 * am), apoio, PASSO); const l = J['l' + n], frente = (n === 'R' ? -1 : 1) * (this.look.g ? .022 : .03) * (1 - mm), z = PASSO[0] * mm, x0 = l.position.x + s * (base * (1 - mm * .7) + j.aber * mm * .6 - .02 * mm);
          const pe = this.es ? this.es.pe[n] : ZERO; ALVO.set(x0 * (1 - .3 * mm * Math.abs(sl)) + z * sl + pe[0], .064 + PASSO[1] * mm + pe[1], frente + z * cl + pe[2]); pernaIK(H, l.position, ALVO, L1, L2, PERNA); const q = l.rotation, k0 = J['s' + n].rotation, t0 = J['t' + n].rotation, pt = PASSO[2] * mm * Math.sign(cl || 1) - (H.rotation.x + PERNA[0] + PERNA[2]); q.x += (PERNA[0] - q.x) * w; q.z += (PERNA[1] - q.z) * w; k0.x += (PERNA[2] - k0.x) * w; t0.x += (clampv(pt, -1.1, 1.1) - t0.x) * w; t0.z = -(H.rotation.z + q.z) * w * .8; t0.y = ly && mm ? 0 : s * .12 * w; } } else { J.tR.rotation.z = J.tL.rotation.z = J.tR.rotation.y = J.tL.rotation.y = 0; } }
    this.bm.uPn.value.set(J.lR.rotation.x, J.lR.rotation.z, J.lL.rotation.x, J.lL.rotation.z);
    // cabelo, saia e capa ficam para trás e balançam
    const Q = this.q, yv = clampv(Q.cy[1] * .8 + Math.atan2(S(P.ry-(this.ry0??P.ry)),Math.cos(P.ry-(this.ry0??P.ry)))/dt * .5 + (o.tr || 0) * .7, -24, 24), vv = clampv(Q.hipY[1] + (P.py - (this.py0 ?? P.py)) / dt, -7, 7), fw = sp * Math.cos(o.ma || 0) + (act && !this.soft && /^(dash|lunge)/.test(A.k) ? 1.3 : 0), sd = sp * S(o.ma || 0); this.ry0 = P.ry; this.py0 = P.py; const hw = this.hm.uSw.value, bw = this.bm.uSw.value;
    hw.set(this.sp2('wx', -yv * .012 - sd * .07 + S(t * 1.7) * .008, 13, .32, dt), this.sp2('wz', -fw * .1 - this.ac * .06 + S(t * 1.3 + 1) * .007, 12, .34, dt), this.sp2('wy', -vv * .026, 14, .35, dt), t * 2.6 % 6283.2); bw.set(this.sp2('kx', -yv * .008 - sd * .06 + sn * .018 * run, 12, .38, dt), this.sp2('kz', -fw * .085 + S(p * 2) * .014 * run, 12, .4, dt), this.sp2('ky', -vv * .018, 13, .4, dt), this.sp2('kw', Math.min(.55, Math.abs(yv) * .02), 9, .7, dt));
    if(flex && !this.eq?.[1] && !this.fechado){
      const lag = (id,x) => clampv(this.sp2(id,clampv(x,-.085,.085),17,.54,dt),-.1,.1)*flex;
      hw.x+=lag('fioX',-.009*yv-.08*this.tr+.026*sn*run+.011*S(t*1.8));
      hw.y+=lag('fioZ',-.045*run-.046*this.ac+.022*run*S(2*p-.6));
      hw.z+=lag('fioY',-.014*vv+.021*run*S(2*p));
    }
    if (this.wp) { if (this.w0) { this.wr = P.wr+Math.atan2(S((this.wr??P.wr)-P.wr),Math.cos((this.wr??P.wr)-P.wr)); this.q.wr && (this.q.wr[0] = this.wr); this.w0 = 0; } this.wr = this.sp2('wr', P.wr, act ? 62 : 22, act ? .8 : .9, dt); if (!B) { this.wp.rotation.x = this.wr; if (this.w2) { if (this.est) { this.w2.rotation.set(this.sp2('wl', P.wl ?? P.wr, act ? 62 : 22, act ? .8 : .9, dt), 0, 0); this.wp.anima(t); this.w2.anima(t + 1.3); } else this.w2.rotation.x = this.wr; } } else this.wp.rotation.z = this.sp2("arcoZ",P.wz,43,.86,dt); if (this.gl === undefined) this.gl = 0; this.gl += ((A && !this.soft && !/^(hurt|pick|dash)/.test(A.k) ? 1 : 0) - this.gl) * Math.min(1, dt * 9); this.wp.glow.material.color.setScalar(1 + this.rar * .35 + this.gl * 1.6); if (this.w2) this.w2.glow.material.color.copy(this.wp.glow.material.color); }
    if(this.mov&&this.wp){
      if(this.mov.duas)empunharDuasMaos(this,A,dt,!!(o.down||this.em));
      else if(this.broca)this.posaBroca(dt,o,A);
      else if(this.est==='guerra')this.posaBastao(dt,o,P);
      else if(!o.down){
        if(this.est==='adaga')this.posaPar(dt,o,A);
        afastarArma(this,this.wp,B?'L':'R',dt);
        repousoPunho(this);if(this.w2)afastarArma(this,this.w2,'L',dt);
      }
    }
    if (this.ferr) posaFerr(this, dt, o); estiloArma(this, dt);
    if (this.toq) { const q = this.toq, o = q[0], u = q[2] += dt, e = Math.min(1, u * 9), f = Math.min(1, Math.max(0, q[1] - u) * 8); o.scale.setScalar(Math.max(.01, o.e * e * f * (1 + S(Math.min(1, u * 5) * 3.14) * .14))); if (this.wp) this.wp.visible = f < .1; if (u > q[1]) { o.visible = false; this.wp.visible = true; this.toq = null; } }
    if (this.brasa) { const q = 1 + S(t * 2.6) * .22 + (A && !this.soft ? .5 : 0) + (this.may || 0) * 1.1; for (const b of this.brasa) for (const c of b.children) if (c.material === TM.glow || c.br) { if (!c.br) { c.material = c.material.clone(); c.br = 1; } c.material.color.setScalar(q); } }
    const lift = A && !this.soft ? Math.min(1, Math.abs(P.py) * .5 + (A.k === 'spin' || /^dash|lunge/.test(A.k) ? .9 : .3)) : 0; if (this.pano) this.pano.tick(dt, this.g.position.y); if (this.fio) this.fio.tick(dt); if (this.wings) this.wings.forEach((w, i) => w.rotation.y = (i ? 1 : -1) * (.45 + S(t * (3 + sp * 5)) * .28 - lift * .3));
  }
  // Parafusadeira: o braço direito aponta para a frente do corpo e a ferramenta fica alinhada com a mira. Solta quando um golpe usa o braço
  posaBroca(dt, o, A) {
    const J = this.J, b = this.broca, t = this.t, livre = o.ride || o.down || this.em || A && !this.soft && !/^(ws|hurt)/.test(A.k), m = this.sp2('mira', livre ? 0 : 1, 26, 1, dt), w = b.peso;
    this.kick *= Math.exp(-dt * 14); this.giro += ((this.tFogo > t || this.tTiro > t ? 1 : 0) - this.giro) * (1 - Math.exp(-dt * 10)); const k = this.kick, run = Math.min(1, this.sp);
    if (m > .001) { const pr = A && A.k === 'wsalto' ? -.35 : 0; for (const [j, x, z] of [[J.aR, -.61 + pr + .23 * k + .32 * w + .06 * run * Math.sin(this.ph), -.53 - .17 * w], [J.fR, -.83 + .15 * k + .21 * w, .07]]) { rotBraco.setFromEuler(eulerDescanso.set(x, 0, z, 'XYZ')); j.quaternion.slerp(rotBraco, m); }
      rotLocal.copy(J.hip.quaternion).multiply(J.chest.quaternion).multiply(J.aR.quaternion).multiply(J.fR.quaternion).invert(); rotDescanso.setFromEuler(eulerDescanso.set((A && A.k === 'wsalto' ? .75 : .1) - .32 * k + .03 * Math.sin(t * 2.8), -.09 - .12 * w, .58 * w, 'XYZ')); }
    b.quaternion.setFromEuler(eulerDescanso.set(1.35, 0, 0, 'XYZ')); if (m > .001) b.quaternion.slerp(rotLocal.multiply(rotDescanso), m);
    b.gira(dt, t, k, this.giro); if (this.mochila) this.mochila.rotation.x = .049 * Math.sin(this.ph * 2) * run + k * .11;
  }
  // Adagas: na guarda a da frente fecha a linha e a de trás espera; na corrida as duas ficam para trás. No golpe seguem o punho
  posaPar(dt, o, A) {
    const J = this.J, t = this.t, g = this.sp2('guar', o.ride || o.down || this.em || A && !/^(hurt|pick|up)$/.test(A.k) ? 0 : 1, 24, 1, dt), w = Math.min(1, this.sp); if (g < .002) return;
    for (const [n, s, m] of [['R', -1, this.wp], ['L', 1, this.w2]]) { rotLocal.copy(J.hip.quaternion).multiply(J.chest.quaternion).multiply(J['a' + n].quaternion).multiply(J['f' + n].quaternion).invert(); const p = s * Math.sin(this.ph - 1.28), e = s > 0; rotDescanso.setFromEuler(eulerDescanso.set(.91 + (e ? -.25 : .42), e ? -.065 : .22, -s * (.76 + (e ? .19 : .48) + .064 * Math.sin(2.31 * t + (e ? 1 : 0))), 'XYZ')); if (w > .01) rotDescanso.slerp(rotBraco.setFromEuler(eulerDescanso.set(-1.48 + .15 * p, s * .12, -s * (.71 + .07 * p), 'XYZ')), w); m.quaternion.slerp(rotLocal.multiply(rotDescanso), Math.min(1, g)); }
  }
  // Cajado de guerra: a direção vem da pose, medida no corpo, e a mão esquerda procura o lugar dela no cabo
  posaBastao(dt, o, P) {
    const J = this.J, q = this.qB || (this.qB = new THREE.Quaternion()), act = this.act && !this.soft, m = this.sp2('bst', o.ride || o.down || this.em ? 0 : 1, 22, 1, dt), ml = Math.min(1, Math.max(0, this.sp2('mL', (P.mL ?? 0) * (o.ride || o.down || this.em ? 0 : 1), 24, 1, dt))), my = this.sp2('mY', P.mY ?? .4, 30, 1, dt); if (m < .002) return;
    rotDescanso.setFromEuler(eulerDescanso.set(P.gp ?? .9, P.gr ?? .6, 0, 'YXZ')); q.slerp(rotDescanso, 1 - Math.exp(-dt * (act ? 70 : 14))); rotLocal.copy(J.hip.quaternion).multiply(J.chest.quaternion); rotPulso.copy(rotLocal).multiply(J.aR.quaternion).multiply(J.fR.quaternion).invert(); this.wp.quaternion.slerp(rotPulso.multiply(q), Math.min(1, m)); { const b = this.sp2('br', P.br ?? 1, 30, 1, dt), g = this.sp2('gs', P.gs ?? 0, 30, 1, dt), e = this.look.g ? .9 : 1.12; for (const n of ['R', 'L']) J['a' + n].scale.y = e * b; this.wp.position.set(0, g, 0).applyQuaternion(this.wp.quaternion); } if (ml < .01) return;
    for (const j of [J.aR, J.fR, J.hR]) j.updateMatrix(); matrizArma.copy(J.aR.matrix).multiply(J.fR.matrix).multiply(J.hR.matrix); gripR.setFromMatrixPosition(matrizArma); gripL.set(0, my, 0).applyQuaternion(q).applyQuaternion(rotLocal.invert()).add(gripR); posicionaBraco(J, 'L', gripL, ml);
  }
  atira() { this.kick = 1; this.tTiro = this.t + .3; }
  boca(v, esq) { if (this.broca) { this.broca.ponta.updateWorldMatrix(true, false); return this.broca.ponta.getWorldPosition(v); } const w = esq && this.w2 || this.wp; w.updateWorldMatrix(true, false); return w.localToWorld(v.set(0, this.cls === 'necro' ? .94 : { pistola: .5, rifle: .88, escopeta: .68, sniper: 1.1 }[this.tipo] || .9, -.05)); }
  tip(v, b, dois) { if (this.est === 'adaga') { const w = dois ? this.w2 : this.wp; w.localToWorld(v.set(0, .62, 0)); w.localToWorld(b.set(0, .16, 0)); return; } if (this.est === 'guerra') { const s = dois ? -1 : 1; this.wp.localToWorld(v.set(0, s * 1.02, 0)); this.wp.localToWorld(b.set(0, s * .3, 0)); return; } this.wp.localToWorld(v.set(0, 1.02, 0)); this.wp.localToWorld(b.set(0, .28, 0)); }
  dispose() { if (this.fio) this.fio.solta(); if (this.an) this.an.solta(); for (const q of this.nv) q.solta(); if (this.mico) this.mico.solta(); if (this.traje) this.traje.solta(); if (this.kat) this.kat.solta(); if (this.pano) this.pano.dispose(); for (const m of this.pele) m.skeleton.dispose(); this.bm.dispose(); this.hm.dispose(); if (this.hm2) this.hm2.dispose(); if (this.rv) this.rv.solta(); if (this.wp) this.wp.glow.material.dispose(); if (this.w2) this.w2.glow.material.dispose(); this.g.parent && this.g.parent.remove(this.g); }
}

