// Montarias articuladas: ossos, carne contínua, casco que pisa no chão, crina e rabo com inércia.
import * as THREE from 'three';
import { TM, mesh, Kit, OL } from './mats.js';
import { sculpt } from './sculpt.js';
import { LITE } from './device.js';
import { Build, Quad, PQ, memo, S, K, cl } from './rig.js';
import { env } from './vivo.js';
import { JEITO } from './bichos.js';
export const olho = (k, x, y, z, r = .06, c = '#1c1626', giro = 0) => { for (const s of [-1, 1]) { k.ball(r, c, [s * x, y, z], [.6, 1.15, 1], [0, s * giro, 0]); k.ball(r * .38, '#fff', [s * (x + r * .42), y + r * .45, z + r * .5]); } };
const c = (j, a, b, ra, rb, c, k = .08, s) => ({ t: 'c', j, a, b, ra, rb, c, k, s }), e = (j, p, r, c, k = .1, s, q) => ({ j, p, r, c, k, s, q });
// perna: ossos + lista de volumes. n nome, pai, x, quadril [y,z], joelho, tornozelo, ponta z
export const perna = (B, n, pai, x, h, k, f, tz) => { B[n + 'h'] = [pai, x, ...h]; B[n + 'k'] = [n + 'h', x, ...k]; B[n + 'f'] = [n + 'k', x, ...f]; B[n + 't'] = [n + 'f', x, 0, tz]; };
const BAR = { w: 14, z: .2, y: .6, px: .012, rz: .05, pz: .012 }, PAP = { w: 12, z: .17, y: .5, px: .014, pz: .012, rv: .03, rz: .08 }; // barriga e papada
const P4 = [{ n: 'a', p: PQ.F0 }, { n: 'b', p: PQ.F1 }, { n: 'c', p: PQ.T0 }, { n: 'd', p: PQ.T1 }];
export const pernas4 = P4;
const ver = (B, n) => ({ h: B[n + 'h'].slice(1), k: B[n + 'k'].slice(1), f: B[n + 'f'].slice(1), t: B[n + 't'].slice(1) });
export const carnePerna = (B, n, r, cor, casco, o = {}) => { const v = ver(B, n), L = [c(n + 'h', v.h, v.k, r[0], r[1], cor, o.k ?? .1, .05), c(n + 'k', v.k, v.f, r[1] * .95, r[2], cor, .05, .04)]; if (o.cx) L.push(e(n + 'h', [v.h[0], v.h[1] - .02, v.h[2]], o.cx, cor, .14, .06)); if (casco) L.push(c(n + 'f', v.f, [v.t[0], r[3] * .8, v.t[2] - .02], r[2] * 1.02, r[3], casco, .02, .03), c(n + 'f', [v.t[0], r[3] * .55, v.t[2] - .03], [v.t[0], r[3] * .55, v.t[2] + .01], r[3], r[3] * .95, casco, .03, .03)); L.forEach(q => { if (q.c === casco) q.hard = 1; }); return L; };
const M = {
  uni() {
    const w = '#fbf8ff', B = { root: [0, 0, 1.12, 0], chest: ['root', 0, 1.14, .12], hip: ['root', 0, 1.12, -.12], n1: ['chest', 0, 1.24, .42], n2: ['n1', 0, 1.52, .6], head: ['n2', 0, 1.84, .76], jaw: ['head', 0, 1.78, .84], e0: ['head', .11, 2.02, .76], e1: ['head', -.11, 2.02, .76], ml0: ['n2', .03, 1.98, .68], mr0: ['n2', -.03, 1.98, .68], ml1: ['n2', .03, 1.72, .56], mr1: ['n2', -.03, 1.72, .56], ml2: ['n1', .03, 1.46, .44], mr2: ['n1', -.03, 1.46, .44], tp: ['head', 0, 2.06, .8], bar: ['root', 0, .94, -.02], t1: ['hip', 0, 1.24, -.6], t2: ['t1', 0, 1.02, -.82], t3: ['t2', 0, .74, -.94] };
    perna(B, 'a', 'chest', .19, [1.02, .36], [.6, .42], [.15, .36], .41); perna(B, 'b', 'chest', -.19, [1.02, .36], [.6, .42], [.15, .36], .41); perna(B, 'c', 'hip', .19, [1.04, -.36], [.6, -.52], [.15, -.44], -.39); perna(B, 'd', 'hip', -.19, [1.04, -.36], [.6, -.52], [.15, -.44], -.39);
    const b = new Build(B, { legs: P4, pe: .88, passo: .82, neck: ['n1', 'n2'], tail: ['t1', 't2', 't3'], tr: .14, ergue: 1.08, tw: 10, mole: { bar: BAR, ...Object.fromEntries(['ml0', 'mr0', 'ml1', 'mr1', 'ml2', 'mr2'].map((n, i) => [n, { w: 9 - (i >> 1), z: .15, rx: -1.3, sz: n[1] === 'l' ? -1.3 : 1.3, rv: .05, rz: .16, vento: .55, trem: .13, brisa: .05 }])), tp: { w: 10, z: .15, rx: 2.4, rv: -.05, rz: .14, vento: -.5, trem: .12, brisa: .05 } }, seat: 1.42, z: -.04, v1: 2.4, v2: 5.8, sela: [.36, 1.36] }), arco = ['#ff9ed8', '#c79bff', '#8fc7ff', '#9df0d8', '#ffd98a'];
    b.carne([e('chest', [0, 1.13, .24], [.318, .36, .43], w), e('hip', [0, 1.14, -.3], [.33, .35, .401], w, .16), e('root', [0, 1.08, -.03], [.29, .3, .4], w, .2), e('bar', [0, .93, -.02], [.245, .2, .4], w, .14, .13), c('n1', [0, 1.2, .4], [0, 1.52, .6], .248, .19, w, .16), c('n2', [0, 1.52, .6], [0, 1.82, .74], .19, .144, w, .06), e('head', [0, 1.87, .84], [.165, .175, .21], w, .06), c('head', [0, 1.8, .96], [0, 1.72, 1.12], .125, .1, w, .08), e('head', [0, 1.71, 1.17], [.115, .096, .081], '#ffdbe6', .05), c('jaw', [0, 1.74, .88], [0, 1.655, 1.08], .085, .06, w, .04), ...['a', 'b'].flatMap(n => carnePerna(B, n, [.135, .082, .06, .088], w, '#e8b64c', { cx: [.14, .24, .172] })), ...['c', 'd'].flatMap(n => carnePerna(B, n, [.16, .08, .062, .088], w, '#e8b64c', { cx: [.162, .29, .218] })), ...[1, -1].map(s => c(s > 0 ? 'e0' : 'e1', [s * .09, 1.99, .77], [s * .13, 2.18, .74], .05, .012, w, .03))], .042);
    const L = []; for (let i = 0; i < 9; i++) { const t = i / 8; for (const s of [-1, 1]) L.push(c('m' + (s > 0 ? 'l' : 'r') + (i / 3 | 0), [0, 2.02 - t * .72, .72 - t * .36], [s * (.13 + (i % 3) * .03), 1.78 - t * .7, .5 - t * .4], .085, .02, arco[i % 4], .045, .07)); } L.push(c('tp', [0, 2.06, .82], [.05, 1.98, 1.0], .075, .015, '#ff9ed8', .04), c('tp', [0, 2.06, .8], [-.07, 1.97, .96], .07, .015, '#8fc7ff', .04)); for (let i = 0; i < 5; i++) { const x = (i - 2) * .06, k = arco[i]; L.push(c('t1', [x * .4, 1.25, -.58], [x, 1.02, -.82], .07, .085, k, .05), c('t2', [x, 1.02, -.82], [x * 1.6, .72, -.95], .085, .07, k, .04), c('t3', [x * 1.6, .72, -.95], [x * 2.6, .36 + (i % 2) * .08, -1.12], .07, .012, k, .03)); } b.carne(L, .04);
    b.duro('head', k => { olho(k, .137, 1.9, .93, .05); for (const s of [-1, 1]) { k.ball(.045, '#ffb3cf', [s * .13, 1.82, .97], [.5, .6, 1]); k.ball(.019, '#794663', [s*.059,1.727,1.235],[.82,1.25,.63],[0,s*.45,s*.38]);
      k.ball(.032,'#544391',[s*.158,1.893,.938],[.45,1,.93],[0,s*.38,0]);
      k.ball(.011,'#fff',[s*.17,1.902,.953]);
      k.ball(.016,'#ffdfa3',[s*.155,1.852,.946],[.7,.84,1.6]);
      k.ball(.026,'#ffaecf',[s*.115,2.076,.785],[.65,2.5,.6],[-.2,0,-s*.21]); } }); for(const n of ['a','b','c','d']) b.duro(n+'f', k=>{
      const [x,y,z]=ver(B,n).f;
      k.cyl(.072,.085,.052,'#544074',[x,.045,z+.025],undefined,12);
      k.cyl(.071,.077,.025,'#ffdb87',[x,.139,z],undefined,12);
      k.add(new THREE.OctahedronGeometry(.024),'#70faff',[x,.14,z+.071]);
    });
    b.duro('chest',k=>{
      for(const s of [-1,1])for(let i=0;i<16;i++){
        const u=i/15;
        k.ball(.033,i%3?'#efb65a':'#ffefc0',[s*.314*Math.sin(1.45*u),1.05+.31*u,.626-.32*u*u],[1,1.3,1]);
      }
      k.add(new THREE.OctahedronGeometry(.084),'#ffd677',[0,1.047,.652],undefined,[.85,1.29,.48]);
      k.add(new THREE.OctahedronGeometry(.063),'#41cde8',[0,1.047,.685],undefined,[.85,1.29,.48]);
    });
    b.brilho('head', k => { for (let i = 0; i < 6; i++) k.cyl(.047 - i * .0075, .054 - i * .0075, .1, i % 2 ? '#fff6cf' : '#ffd668', [0, 2.09 + i * .078, .95 + i * .042], [.49, i * .5, 0], 9); }); return b.pronto();
  },
  raptor() {
    const a = '#e8793f', w = '#ffe2b0', s = '#7c3148', B = { root: [0, 0, 1.05, 0], chest: ['root', 0, 1.08, .14], hip: ['root', 0, 1.05, -.12], n1: ['chest', 0, 1.2, .42], n2: ['n1', 0, 1.48, .6], head: ['n2', 0, 1.72, .72], jaw: ['head', 0, 1.7, .86], cr: ['head', 0, 1.92, .74], bar: ['root', 0, .9, .1], pap: ['n1', 0, 1.24, .62], ra: ['chest', .24, 1.06, .42], la: ['chest', -.24, 1.06, .42], t1: ['hip', 0, 1.1, -.5], t2: ['t1', 0, 1.14, -.88], t3: ['t2', 0, 1.2, -1.24], t4: ['t3', 0, 1.28, -1.58] };
    perna(B, 'a', 'hip', .22, [1, -.06], [.66, .16], [.24, -.14], .1); perna(B, 'b', 'hip', -.22, [1, -.06], [.66, .16], [.24, -.14], .1);
    const b = new Build(B, { legs: [{ n: 'a', p: [0, 0, 0] }, { n: 'b', p: [.5, .5, .5] }], pe: .86, passo: 1.1, ergue: 1.3, neck: ['n1', 'n2'], tail: ['t1', 't2', 't3', 't4'], tr: -.05, tw: 11, mole: { bar: BAR, pap: PAP, cr: { w: 13, z: .13, rx: 1.1, rv: .04, rz: .1, vento: -.4, trem: .1, brisa: .03 } }, seat: 1.4, z: -.1, v1: 2.4, v2: 60, sela: [.34, 1.33], braco: 1 });
    b.carne([e('root', [0, 1.05, -.02], [.32, .35, .46], a), e('chest', [0, 1.06, .26], [.28, .32, .3], a, .16), e('hip', [0, 1.07, -.28], [.29, .31, .32], a, .16), e('chest', [0, .92, .2], [.22, .24, .32], w, .08), e('bar', [0, .87, .06], [.2, .2, .32], w, .1, .11), e('pap', [0, 1.2, .62], [.1, .15, .09], w, .07, .07), c('n1', [0, 1.16, .4], [0, 1.48, .6], .22, .165, a, .15), c('n2', [0, 1.48, .6], [0, 1.72, .7], .165, .15, a, .06), c('n1', [0, 1.1, .5], [0, 1.4, .7], .13, .1, w, .06), e('head', [0, 1.8, .8], [.2, .185, .25], a, .06), e('head', [0, 1.75, 1.05], [.14, .1, .24], a, .1), c('jaw', [0, 1.655, .86], [0, 1.635, 1.2], .1, .07, w, .035), c('t1', [0, 1.08, -.46], [0, 1.14, -.88], .24, .16, a, .16), c('t2', [0, 1.14, -.88], [0, 1.2, -1.24], .16, .1, a, .06), c('t3', [0, 1.2, -1.24], [0, 1.28, -1.58], .1, .055, a, .05), c('t4', [0, 1.28, -1.58], [0, 1.42, -1.9], .055, .015, s, .04),
      ...['a', 'b'].flatMap(n => { const x = B[n + 'h'][1]; return [e(n + 'h', [x, .97, 0], [.15, .25, .21], a, .1), c(n + 'h', [x, .9, .04], [x, .66, .16], .14, .095, a, .08), c(n + 'k', [x, .66, .16], [x, .24, -.14], .09, .055, s, .05, .04), c(n + 'f', [x, .24, -.14], [x, .055, .06], .055, .06, s, .04, .03), ...[-1, 0, 1].map(q => c(n + 'f', [x, .05, .04], [x + q * .075, .04, .2 - Math.abs(q) * .03], .045, .034, s, .03, .03))]; }),
      ...[1, -1].flatMap(q => { const j = q > 0 ? 'ra' : 'la'; return [c(j, [q * .22, 1.08, .4], [q * .28, .9, .54], .068, .05, a, .06), c(j, [q * .28, .9, .54], [q * .25, .86, .7], .05, .03, s, .03)]; })], .042, (x, y, z, q, nx, ny) => { const m = S(z * 12 + Math.abs(x) * 5) * .5 + .5; return ny > .1 && m > .68 && y > .98 && z < .7 ? [.27, .045, .08] : q; });
    b.duro('head', k => { olho(k, .182, 1.86, .87, .056); for (const q of [-1, 1]) { k.box(.05, .035, .16, s, [q * .165, 1.945, .88], [.15, 0, -q * .4], .015); for (let i = 0; i < 4; i++) k.add(new THREE.ConeGeometry(.018, .055, 5), '#fff', [q * (.125 - i * .025), 1.665, 1.02 + i * .065], [PI2, 0, 0]); k.ball(.014, '#3a1420', [q * .06, 1.8, 1.27]); } }); b.duro('cr', k => { for (let i = 0; i < 3; i++) k.add(new THREE.ConeGeometry(.05, .22 + i * .03, 5), ['#7fe0d0', '#eaffff'], [0, 1.98 - i * .02, .8 - i * .1], [-.75 - i * .2, 0, 0]); }); b.duro('n2', k => { for (let i = 0; i < 2; i++) k.add(new THREE.ConeGeometry(.045, .2, 5), ['#7fe0d0', '#eaffff'], [0, 1.72 - i * .14, .52 - i * .08], [-1, 0, 0]); }); b.duro('n1', k => k.add(new THREE.ConeGeometry(.045, .18, 5), ['#7fe0d0', '#eaffff'], [0, 1.42, .36], [-1, 0, 0]));
    for (const n of ['a', 'b']) b.duro(n + 'f', k => { for (const q of [-1, 0, 1]) k.add(new THREE.ConeGeometry(.022, .09, 6), '#fff6e0', [B[n + 'h'][1] + q * .09, .04, .27 - Math.abs(q) * .03], [1.57, 0, 0]); }); return b.pronto();
  },
  tri() {
    const a = '#5f9fb8', w = '#dcefe0', o = '#fff2d8', B = { root: [0, 0, 1, -.05], chest: ['root', 0, 1.02, .18], hip: ['root', 0, 1, -.25], n1: ['chest', 0, 1.05, .55], head: ['n1', 0, 1.1, .7], jaw: ['head', 0, .92, .95], fr: ['head', 0, 1.2, .74], bar: ['root', 0, .8, -.08], pap: ['n1', 0, .82, .7], t1: ['hip', 0, .98, -.75], t2: ['t1', 0, .84, -1.05], t3: ['t2', 0, .7, -1.35] };
    perna(B, 'a', 'chest', .32, [.86, .36], [.48, .3], [.16, .36], .42); perna(B, 'b', 'chest', -.32, [.86, .36], [.48, .3], [.16, .36], .42); perna(B, 'c', 'hip', .33, [.9, -.5], [.5, -.42], [.16, -.56], -.5); perna(B, 'd', 'hip', -.33, [.9, -.5], [.5, -.42], [.16, -.56], -.5);
    const b = new Build(B, { legs: P4, pe: .72, passo: .95, ergue: .8, neck: ['n1'], pasta: .5, tail: ['t1', 't2', 't3'], tr: .05, tw: 7, mole: { bar: { ...BAR, w: 10, y: .8 }, pap: { ...PAP, w: 9 }, fr: { w: 17, z: .16, rx: .9, rv: .02, rz: .05 } }, seat: 1.56, z: -.22, v1: 2.2, v2: 7.5, sela: [.5, 1.47] });
    b.carne([e('chest', [0, 1, .2], [.48, .44, .46], a), e('hip', [0, 1, -.42], [.5, .46, .5], a, .2), e('root', [0, 1.02, -.1], [.5, .47, .5], a, .2), e('bar', [0, .8, -.08], [.41, .35, .62], w, .1, .15), e('pap', [0, .84, .72], [.16, .16, .18], w, .1, .09), c('n1', [0, 1.02, .5], [0, 1.08, .72], .32, .3, a, .16), e('head', [0, 1.08, .86], [.3, .28, .34], a, .1), c('head', [0, 1, 1.08], [0, .9, 1.3], .17, .08, '#e8c98a', .06), c('jaw', [0, .88, .95], [0, .82, 1.2], .13, .07, w, .04), e('fr', [0, 1.46, .6], [.58, .54, .095], a, .07, .06, [-.35, 0, 0]), e('fr', [0, 1.47, .67], [.44, .4, .06], '#f0a45a', .03, .06, [-.35, 0, 0]), c('t1', [0, 1, -.7], [0, .86, -1.05], .28, .19, a, .2), c('t2', [0, .86, -1.05], [0, .7, -1.35], .19, .1, a, .07), c('t3', [0, .7, -1.35], [0, .64, -1.62], .1, .03, a, .05), ...['a', 'b', 'c', 'd'].flatMap(n => { const v = ver(B, n); return [c(n + 'h', v.h, v.k, .21, .165, a, .12), c(n + 'k', v.k, v.f, .165, .15, a, .05), c(n + 'f', v.f, [v.t[0], .1, v.t[2] - .04], .155, .15, a, .05)]; })], .05, (x, y, z, q) => Math.hypot(((x * 3.1 + 9) % 1) - .5, ((z * 2.7 + 9) % 1) - .5) < .2 && y > 1.2 && z < .36 ? [.05, .2, .32] : q);
    b.duro('fr', k => { for (let i = 0; i < 9; i++) { const t = (i / 8 - .5) * 3.6; k.ball(.08, o, [S(t) * .58, 1.44 + K(t) * .53, .6 - K(t) * .2], [1, 1, .7]); } }); b.duro('head', k => { for (const s of [-1, 1]) k.add(new THREE.ConeGeometry(.08, .62, 10), ['#f3dfb8', '#ffffff'], [s * .2, 1.5, 1.06], [.95, 0, -s * .12]); k.add(new THREE.ConeGeometry(.065, .26, 10), ['#f3dfb8', '#ffffff'], [0, 1.24, 1.24], [.6, 0, 0]); olho(k, .262, 1.15, 1.02, .056); }); for (const n of ['a', 'b', 'c', 'd']) b.duro(n + 'f', k => { for (const x of [-.09, 0, .09]) k.ball(.05, o, [B[n + 'h'][1] + x, .06, B[n + 't'][3] + .08 - Math.abs(x) * .3]); }); return b.pronto();
  },
  grifo() {
    const w = '#fff8ea', f = '#d9a05a', am = '#ffb52e', B = { root: [0, 0, 1.1, 0], chest: ['root', 0, 1.14, .14], hip: ['root', 0, 1.08, -.14], n1: ['chest', 0, 1.3, .42], n2: ['n1', 0, 1.52, .58], head: ['n2', 0, 1.74, .7], jaw: ['head', 0, 1.74, .96], e0: ['head', .13, 1.98, .66], e1: ['head', -.13, 1.98, .66], t1: ['hip', 0, 1.14, -.62], t2: ['t1', 0, .98, -.92], t3: ['t2', 0, .9, -1.24], bar: ['root', 0, .92, -.08], m1: ['chest', 0, 1.36, .5], m2: ['n2', 0, 1.62, .62], wa: ['chest', .32, 1.38, .18], wb: ['wa', .72, 1.44, .14], wc: ['wb', 1.2, 1.44, .06], xa: ['chest', -.32, 1.38, .18], xb: ['xa', -.72, 1.44, .14], xc: ['xb', -1.2, 1.44, .06] };
    perna(B, 'a', 'chest', .2, [1, .38], [.58, .42], [.17, .38], .5); perna(B, 'b', 'chest', -.2, [1, .38], [.58, .42], [.17, .38], .5); perna(B, 'c', 'hip', .2, [1.02, -.36], [.54, -.54], [.16, -.48], -.38); perna(B, 'd', 'hip', -.2, [1.02, -.36], [.54, -.54], [.16, -.48], -.38);
    const b = new Build(B, { legs: P4, pe: .86, neck: ['n1', 'n2'], tail: ['t1', 't2', 't3'], tr: .1, tw: 7, mole: { bar: BAR, m1: { w: 11, z: .16, rx: -1.1, rv: .05, rz: .1, vento: .4, trem: .12, brisa: .04 }, m2: { w: 12, z: .16, rx: -1.1, rv: .04, rz: .1, vento: .35, trem: .1, brisa: .04 } }, wings: [['wa', 'wb', 'wc'], ['xa', 'xb', 'xc']], seat: 1.42, z: -.12, v1: 2.4, v2: 6, sela: [.35, 1.36] });
    b.carne([e('chest', [0, 1.14, .26], [.383, .396, .405], w), e('hip', [0, 1.1, -.32], [.328, .36, .398], f, .16), e('root', [0, 1.06, -.04], [.3, .31, .4], f, .2), e('bar', [0, .92, -.08], [.24, .2, .36], f, .13, .12), ...[-1, 0, 1].flatMap(q => [c('m1', [q * .13, 1.4, .56 - Math.abs(q) * .05], [q * .19, 1.08, .7 - Math.abs(q) * .09], .1, .012, w, .035), c('m2', [q * .1, 1.68, .72 - Math.abs(q) * .06], [q * .17, 1.4, .82 - Math.abs(q) * .12], .085, .01, w, .03)]), c('n1', [0, 1.26, .4], [0, 1.52, .58], .293, .21, w, .16), c('n2', [0, 1.52, .58], [0, 1.74, .7], .2, .18, w, .06), e('head', [0, 1.82, .78], [.215, .205, .235], w, .06), { ...c('head', [0, 1.8, .98], [0, 1.74, 1.16], .095, .045, am, .03), hard: 1 }, { ...c('head', [0, 1.74, 1.16], [0, 1.62, 1.17], .045, .012, am, .03), hard: 1 }, { ...c('jaw', [0, 1.7, .95], [0, 1.66, 1.08], .055, .03, '#e8952a', .02), hard: 1 }, c('t1', [0, 1.14, -.6], [0, .98, -.92], .085, .055, f, .08), c('t2', [0, .98, -.92], [0, .9, -1.24], .055, .045, f, .04), e('t3', [0, .94, -1.34], [.1, .12, .15], '#7a4a2c', .05), ...['a', 'b'].flatMap(n => { const v = ver(B, n); return [c(n + 'h', v.h, v.k, .15, .085, w, .1), c(n + 'k', v.k, v.f, .07, .055, am, .03), ...[-1, 0, 1].map(q => c(n + 'f', v.f, [v.t[0] + q * .09, .045, v.t[2] - Math.abs(q) * .04], .052, .04, am, .03))]; }), ...['c', 'd'].flatMap(n => { const v = ver(B, n); return [...carnePerna(B, n, [.16, .085, .065, 0], f, 0, { cx: [.14, .22, .19] }), c(n + 'f', v.f, [v.t[0], .065, v.t[2]], .068, .085, f, .04)]; }), ...[1, -1].map(s => c(s > 0 ? 'e0' : 'e1', [s * .11, 1.95, .7], [s * .2, 2.22, .52], .065, .012, w, .03))], .042, (x, y, z, q) => y > 1.1 && z > .2 && z < .66 && S(y * 24 + S(x * 14) * 1.5) > .7 ? [q[0] * .9, q[1] * .82, q[2] * .72] : q);
    b.duro('head', k => { for(const s of [-1,1]){
        k.ball(.065,'#211b37',[s*.183,1.86,.89],[.59,.83,1.19],[0,s*.48,-s*.28]);
        k.ball(.046,'#ffad29',[s*.204,1.854,.908],[.5,.87,1],[0,s*.52,0]);
        k.ball(.027,'#241933',[s*.22,1.856,.92],[.48,1.22,.78]);
        k.ball(.009,'#ffffff',[s*.232,1.866,.933]);
        k.ball(.015,'#64392c',[s*.077,1.816,1.033]);
        for(let i=0;i<4;i++) k.ball(.048,i===3?'#bd914c':'#fff4d4',[s*(.16+.017*i),1.89-.069*i,.665],[1,.95,4.1],[-.51+i*.24,-s*.45,0]);
      } for (const s of [-1, 1]) k.ball(.045,'#ffe5ac',[s*.165,1.91,.902],[1.1,.65,3.15],[.35,-s*.47,0]); });
    for(const n of ['a','b']) b.duro(n+'f',k=>{
      const x=B[n+'f'][1];
      for(const q of [-1,0,1]) k.add(new THREE.ConeGeometry(.033,.134,8),'#31263a',[x+q*.102,.043,.563-Math.abs(q)*.04],[1.86,q*.19,0]);
    });
    for(const s of [-1,1]) b.duro('n2',k=>{
      for(let i=0;i<6;i++) k.ball(.072,i%2?'#ffe7b3':'#fff7e5',[s*(.175+.026*Math.sin(i)),1.695-.052*i,.604-i*.034],[.75,2.44,1.15],[.72,0,s*.42]);
    });
    b.duro('t3',k=>{for(let i=-1;i<=1;i++) k.ball(.062,'#623653',[i*.064,.966,-1.43],[1,1,3.14],[.44,i*-.32,0]);});
    for (const [s, A] of [[1, ['wa', 'wb', 'wc']], [-1, ['xa', 'xb', 'xc']]]) { const pl = (k, x, z, L, w2, col, y, gi) => {
        // Rêmiges sobrepostas, presas pela borda da frente.
        const outer=x>1.2, len=L*(outer?1.52:1.09), angle=outer?gi-.23:gi;
        const plume=(u,width,hue,dy,size)=>k.ball(1,hue,[s*(x-S(angle)*len*u),y+dy,z-K(angle)*len*u],[width,.025,len*size],[0,s*angle,0],10);
        plume(.46,w2*1.32,outer?['#253363','#729ee8']:col,0,.55);
        if(outer){
          plume(.32,w2*1.27,['#64bce6','#fff8e2'],.013,.4);
          plume(.19,w2*.26,'#fbd284',.036,.235);
        }
      }; b.carne([c(A[0], [s * .32, 1.38, .18], [s * .72, 1.44, .14], .085, .06, w, .06), c(A[1], [s * .72, 1.44, .14], [s * 1.2, 1.44, .06], .06, .04, w, .04), c(A[2], [s * 1.2, 1.44, .06], [s * 1.5, 1.43, -.08], .04, .02, w, .03)], .045);
      b.duro(A[0], k => { for (let i = 0; i < 4; i++) { pl(k, .36 + i * .111, .14, .62, .085, ['#8fb8ff', '#ffffff'], 1.4, -.05); pl(k, .36 + i * .111, .15, .36, .09, [f, w], 1.43, -.05); } }); b.duro(A[1], k => { for (let i = 0; i < 4; i++) { pl(k, .78 + i * .12, .12 - i * .02, .72, .08, ['#8fb8ff', '#ffffff'], 1.41, -.18 - i * .05); pl(k, .78 + i * .12, .13 - i * .02, .4, .085, [f, w], 1.44, -.18); } }); b.duro(A[2], k => { for (let i = 0; i < 5; i++) pl(k, 1.24 + i * .07, .04 - i * .035, .78 - i * .07, .07, ['#5f93ef', '#ffffff'], 1.42 + i * .004, -.42 - i * .2); }); } return b.pronto();
  },
  javali: () => javali('mont').pronto(),
};
const PI2 = Math.PI;
// javali: o mesmo bicho serve de montaria, bando, filhote, mãe e Presa-Velha
const LJ = { mont: ['#b5774c', '#7a4730', '#edc9a0', '#47291f'], javali: ['#b5774c', '#7a4730', '#edc9a0', '#47291f'], filhote: ['#d49c62', '#a06a40', '#f7dcb2', '#7a4a2c'], mae_j: ['#bd8060', '#80503c', '#f2cfb0', '#54302a'], velho: ['#6f6266', '#4a3f47', '#b8a79c', '#d9d3cc'], javneve: ['#dfeaf5', '#8fa9c6', '#ffffff', '#5f7da3'], presa: ['#5b4a52', '#33262e', '#9a7f80', '#2a1e2c'] };
export function javali(tp) {
    const [a, d, w, m] = LJ[tp], old = tp === 'presa' || tp === 'velho', bebe = tp === 'filhote', TK = old ? 1.75 : tp === 'mae_j' ? .6 : 1, D3 = [d, w].map(q => { const u = new THREE.Color(q); return [u.r, u.g, u.b]; }), mz = (p, q, t) => p.map((x, i) => x + (q[i] - x) * cl(t, 0, 1)), B = { root: [0, 0, .98, 0], chest: ['root', 0, 1.02, .16], hip: ['root', 0, .96, -.2], n1: ['chest', 0, 1.08, .52], head: ['n1', 0, 1.08, .72], jaw: ['head', 0, .92, .96], e0: ['head', .26, 1.38, .82], e1: ['head', -.26, 1.38, .82], bar: ['root', 0, .82, -.06], pap: ['n1', 0, .88, .74], c0: ['head', 0, 1.4, .8], c1: ['n1', 0, 1.42, .56], c2: ['chest', 0, 1.42, .2], c3: ['hip', 0, 1.34, -.26], t1: ['hip', 0, 1.1, -.86], t2: ['t1', 0, 1.0, -1.02] };
    perna(B, 'a', 'chest', .27, [.8, .42], [.44, .47], [.13, .4], .45); perna(B, 'b', 'chest', -.27, [.8, .42], [.44, .47], [.13, .4], .45); perna(B, 'c', 'hip', .27, [.8, -.46], [.42, -.58], [.13, -.5], -.45); perna(B, 'd', 'hip', -.27, [.8, -.46], [.42, -.58], [.13, -.5], -.45);
    const b = new Build(B, { legs: P4, pe: .68, neck: ['n1'], pasta: .5, tail: ['t1', 't2'], tw: 14, passo: .84, mole: { bar: { ...BAR, w: 13, y: .75 }, pap: PAP, ...Object.fromEntries(['c0', 'c1', 'c2', 'c3'].map((n, i) => [n, { w: 15 - i, z: .13, rx: 2, rv: .035, rz: .12, vento: -.3, trem: .12, brisa: .03 }])) }, seat: 1.54, z: -.14, v1: 2.2, v2: 5, sela: [.46, 1.46] });
    b.carne([e('chest', [0, 1.06, .22], [.5, .5, .46], a), e('hip', [0, .98, -.44], [.46, .44, .46], a, .2), e('root', [0, 1, -.1], [.5, .48, .5], a, .2), e('bar', [0, .8, -.06], [.42, .3, .5], a, .16, .15), e('pap', [0, .84, .8], [.23, .15, .2], a, .12, .1), c('n1', [0, 1.06, .46], [0, 1.08, .74], .4, .36, a, .16), e('head', [0, 1.1, .92], [.36, .35, .36], a, .1), c('head', [0, 1.0, 1.12], [0, .97, 1.36], .2, .165, a, .1), { ...e('head', [0, .985, 1.5], [.17, .145, .07], '#e79a8c', .035), hard: 1 }, c('jaw', [0, .88, 1.0], [0, .85, 1.32], .16, .1, w, .05), c('t1', [0, 1.1, -.84], [0, 1.0, -1.02], .06, .04, a, .05), c('t2', [0, 1.0, -1.02], [0, .9, -1.12], .04, .07, m, .04), ...['a', 'b', 'c', 'd'].flatMap(n => carnePerna(B, n, [.17, .105, .085, .105], a, '#3a2a2c', { cx: [.16, .2, .18] })), ...[1, -1].map(s => c(s > 0 ? 'e0' : 'e1', [s * .22, 1.34, .84], [s * .4, 1.62, .74], .11, .025, d, .05))], .052, (x, y, z, q) => z > 1.42 || y < .2 ? q : bebe && y > .75 && Math.abs(S(x * 11)) > .8 ? mz(q, [.88, .7, .42], .75) : mz(mz(q, D3[0], (y - 1.0) * 2.2), D3[1], (.72 - y) * 3));
    const L = []; for (let i = 0; i < 9; i++) { const t = i / 8, z = .86 - t * 1.3, y = 1.52 - t * .16; for (const s of [-1, 0, 1]) L.push(c(t < .2 ? 'c0' : t < .4 ? 'c1' : t < .7 ? 'c2' : 'c3', [s * .08, y - .16, z], [s * .14, y + .26 * (1 - t * .5) * (bebe ? .35 : old ? 1.35 : 1), z - .22], .12, .018, m, .05)); } b.carne(L, .05);
    b.duro('head', k => { olho(k, .3, 1.2, 1.12, .06, '#241722', .3); for (const s of [-1, 1]) { if (bebe) { k.ball(.06, '#ff9d92', [s * .33, 1.06, 1.08], [1, .6, .5], [0, s * .6, 0], 8); k.ball(.033, '#7a3a3c', [s * .06, .99, 1.565], [.75, 1.25, .5]); continue; } k.box(.18, .045, .06, m, [s * .24, 1.33, 1.15], [0, s * .42, -s * .3], .02); k.ball(.033, '#7a3a3c', [s * .06, .99, 1.565], [.75, 1.25, .5]); const cv = new THREE.CatmullRomCurve3([[.17, .92, 1.24], [.27, .96, 1.35], [.3, 1.08, 1.4], [.27, 1.22, 1.42]].map(p => new THREE.Vector3(p[0] * s * (1 + (TK - 1) * .2), .92 + (p[1] - .92) * TK, p[2] + (p[1] - .92) * (TK - 1) * .3))); const tb = new THREE.TubeGeometry(cv, 12, .05, 8), tp = tb.attributes.position, tn = tb.attributes.normal; for (let i = 0; i < tp.count; i++) { const r = .05 * (Math.floor(i / 9) / 12) ** 1.6; tp.setXYZ(i, tp.getX(i) - tn.getX(i) * r, tp.getY(i) - tn.getY(i) * r, tp.getZ(i) - tn.getZ(i) * r); } k.add(tb, ['#e9d3a4', '#fffaf0']); } }); if (tp === 'mont') b.duro('chest', k => k.tor(.45, .028, '#f0c35a', [0, 1.03, .5], [.12, 0, 0]));
    if (old) b.duro('chest', k => { for (let i = 0; i < 8; i++) k.ball(.12 + (i % 3) * .04, ['#4f8f4a', '#9fd06a'], [S(i * 2.3) * .4, 1.44 + K(i * 1.7) * .06, .25 - i * .08], [1.2, .45, 1.1]); });
    if (tp === 'javneve') b.brilho('chest', k => { for (const [x, y, z, s, r] of [[0, 1.68, .1, .2, 0], [.2, 1.58, -.12, .15, -.4], [-.2, 1.58, -.12, .15, .4]]) k.gem(s, ['#6fc8ff', '#ffffff'], [x, y, z], [.6, 1.7, .6], [-.4, 0, r]); }); if (tp === 'presa') b.brilho('chest', k => { for (const [x, y, z, s, rx, rz] of [[0, 1.8, .15, .32, -.35, 0], [.24, 1.63, 0, .21, -.3, -.55], [-.24, 1.65, .2, .19, -.2, .5], [.06, 1.57, -.2, .17, -.75, 0]]) k.gem(s, ['#8a4dff', '#f2dcff'], [x, y, z], [.55, 1.75, .55], [rx, 0, rz]); });
    if (tp === 'mae_j') b.duro('head', k => { for (let i = 0; i < 5; i++) { const t = i / 5 * 6.283; k.ball(.07, '#ffb3cf', [.27 + K(t) * .085, 1.46 + S(t) * .085, .98], [1, 1, .5]); } k.ball(.045, '#ffe27a', [.27, 1.46, 1.02]); });
    return b;
}
const HP = Math.PI / 2, PI = Math.PI, mix3 = (a, b, t) => a.map((x, i) => x + (b[i] - x) * cl(t, 0, 1));
// Montarias de Kazemori: a raposa de nove caudas e o dragão que já foi carpa
Object.assign(M, {
  kyubi() {
    const w = '#fff7f0', d = '#ffb59a', r = '#c8321f', B = { root: [0, 0, 1.1, 0], chest: ['root', 0, 1.13, .14], hip: ['root', 0, 1.1, -.14], n1: ['chest', 0, 1.28, .44], n2: ['n1', 0, 1.5, .6], head: ['n2', 0, 1.7, .74], jaw: ['head', 0, 1.62, .9], e0: ['head', .15, 1.94, .7], e1: ['head', -.15, 1.94, .7], m1: ['chest', 0, 1.34, .4], t1: ['hip', 0, 1.22, -.56], t2: ['t1', 0, 1.5, -.98], t3: ['t2', 0, 1.9, -1.24] };
    // A cintura sobe antes das ancas. Os jarretes ficam atrás da linha dos joelhos.
    for(const s of [1,-1]){
      perna(B,s>0?'a':'b','chest',s*.211,[1.04,.51],[.63,.405],[.158,.51],.625);
      perna(B,s>0?'c':'d','hip',s*.205,[1.07,-.51],[.635,-.433],[.17,-.728],-.601);
    }
    B.head=['n2',0,1.71,.96]; B.jaw=['head',0,1.602,1.12];
    B.e0=['head',.197,1.937,.899];B.e1=['head',-.197,1.937,.899];
    const b=new Build(B,{ legs:P4,pe:.87,neck:['n1','n2'],seat:1.4,z:-.06,v1:2.4,v2:6,sela:[.33,1.34] });
    const ink='#23182a', ruby='#ae1730', ivory='#fffaf4';
    const body=[
      e('chest',[0,1.094,.37],[.35,.414,.505],w),
      e('hip',[0,1.075,-.49],[.323,.361,.409],w,.116),
      e('root',[0,1.119,-.063],[.281,.247,.535],w,.122),
      c('n1',[0,1.188,.462],[0,1.54,.784],.335,.253,w,.132),
      c('n2',[0,1.49,.749],[0,1.744,.982],.258,.238,w,.09),
      e('head',[0,1.797,1.016],[.328,.276,.304],ivory,.065),
      e('head',[0,1.73,1.146],[.268,.183,.231],ivory,.05),
      c('head',[0,1.758,1.206],[0,1.654,1.593],.159,.068,ivory,.065),
      c('jaw',[0,1.602,1.159],[0,1.584,1.533],.1,.042,ivory,.043)
    ];
    const locks=[];
    for(const s of [-1,1]){
      const ear=s>0?'e0':'e1';
      for(let i=0;i<4;i++){
        const x=i/3;
        body.push(c(ear,[s*(.088+x*.226),1.967,.928-.071*x],[s*.354,2.431,.783],.084,.012,w,.035));
        locks.push(c('head',[s*.211,1.83-.052*i,1.058],[s*(.435-.021*i),1.876-.095*i,.86-.018*i],.112,.008,ivory,.048));
        locks.push(c('n2',[s*.159,1.607-.088*i,.777-.06*i],[s*(.388+.026*i),1.462-.126*i,.553-.089*i],.147,.012,w,.04));
        locks.push(c('n1',[s*.087,1.474-.102*i,.916-.043*i],[s*(.318-.048*i),1.18-.119*i,.841-.041*i],.127,.01,ivory,.038));
      }
      for(let i=0;i<3;i++)locks.push(c(ear,[s*(.151+.071*i),2.018,.987-.021*i],[s*.33,2.352,.824],.043,.006,'#472134',.014));
      locks.push(c(ear,[s*.21,1.979,1.015],[s*.276,2.158,.948],.061,.006,ivory,.013));
      for(const n of s>0?['a','c']:['b','d']){
        const L=ver(B,n),rear=n>'b',x=L.h[0],z=L.t[2];
        body.push(e(n+'h',[x,1.008,rear?-.513:.446],rear?[.182,.337,.277]:[.153,.294,.206],w,.088),
          c(n+'h',L.h,L.k,rear?.182:.139,rear?.121:.089,w,.079),
          c(n+'f',L.f,[x,.092,z],.079,.097,w,.038),
          e(n+'f',[x,.086,z],[.119,.082,.132],w,.037));
        if(rear){
          body.push(c(n+'k',L.k,[x,.392,-.763],.113,.079,w,.045),
            c(n+'k',[x,.392,-.763],L.f,.077,.071,w,.03));
        }else body.push(c(n+'k',L.k,L.f,.082,.069,w,.031));
        for(let i=-1;i<=1;i++) locks.push(e(n+'f',[x+i*.065,.061,z+.081-.018*Math.abs(i)],[.049,.059,.078],ivory,.009));
      }
    }
    for(let i=0;i<3;i++)locks.push(c('n1',[0,1.49-i*.127,.921-i*.044],[0,1.148-i*.149,.991-i*.084],.136,.008,ivory,.037));
    b.carne(body,LITE?.039:.032,(x,y,z,q)=>y>2.295?[.52,.016,.035]:y<.35?mix3(q,[.41,.028,.039],Math.min(1,(.35-y)*4)):q,true);
    b.carne(locks,LITE?.031:.028,undefined,true); // modo rápido: sem ele a primeira raposa congela o jogo por 3 s
    b.duro('head',k=>{
      for(const s of [-1,1]){
        const rot=[0,s*.66,s*.35];
        k.ball(.089,ink,[s*.176,1.821,1.276],[1.22,.49,.32],rot);
        k.ball(.054,'#f99b22',[s*.178,1.816,1.297],[.91,.638,.38],rot);
        k.ball(.038,ink,[s*.186,1.816,1.311],[.32,.79,.32],rot);
        k.ball(.011,'#fff',[s*.195,1.835,1.31]);
        k.ball(.102,ruby,[s*.186,1.903,1.24],[1.08,.185,.234],[0,s*.71,s*.44]);
        k.ball(.084,ruby,[s*.239,1.746,1.238],[1.13,.165,.251],[0,s*.66,s*.21]);
        k.ball(.052,ruby,[s*.263,1.709,1.185],[1,.175,.23],[0,s*.71,s*.17]);
        k.ball(.114,ink,[s*.086,1.604,1.458],[.088,.078,1],[.066,-s*.32,0]);
      }
      k.gem(.064,[ruby,'#e23127'],[0,1.951,1.281],[.63,1.44,.36]);
      k.ball(.021,'#ffd784',[0,1.948,1.305]);
      k.ball(.065,ink,[0,1.674,1.65],[1.12,.77,.74]);
      k.ball(.014,'#a69fa9',[-.022,1.702,1.685],[1.55,.5,.6]);
    });
    b.duro('n1',k=>{k.tor(.323,.023,['#9e2034','#e1ae43'],[0,1.446,.68],[.72,0,0],28); k.ball(.066,'#efae31',[0,1.297,1.017]);});
    return b.pronto();
  },

  ryu() {
    const V = '#2f9e8f', V2 = '#c8f5d8', O = '#e8b84a', N = 7, B = { root: [0, 0, 1.1, 0], chest: ['root', 0, 1.12, .2], hip: ['root', 0, 1.06, -.3], n1: ['chest', 0, 1.24, .62], n2: ['n1', 0, 1.56, .86], head: ['n2', 0, 1.86, 1.02], jaw: ['head', 0, 1.8, 1.18], e0: ['head', .09, 1.87, 1.64], e1: ['head', -.09, 1.87, 1.64], g0: ['e0', .34, 1.8, 1.74], g1: ['e1', -.34, 1.8, 1.74], m0: ['head', 0, 1.98, .98], m1: ['n2', 0, 1.74, .84], m2: ['n1', 0, 1.46, .72], per: ['chest', 0, .86, .74], bar: ['root', 0, .9, -.05] }, T = []; for (let i = 0; i < N; i++) { const t = i / N; T.push([0, 1 - S(t * 3) * .16 + t * .22, -.62 - t * 3]); B['t' + (i + 1)] = [i ? 't' + i : 'hip', ...T[i]]; }
    perna(B, 'a', 'chest', .24, [.98, .4], [.6, .5], [.2, .42], .54); perna(B, 'b', 'chest', -.24, [.98, .4], [.6, .5], [.2, .42], .54); perna(B, 'c', 'hip', .22, [.96, -.42], [.58, -.6], [.2, -.52], -.4); perna(B, 'd', 'hip', -.22, [.96, -.42], [.58, -.6], [.2, -.52], -.4);
    const b = new Build(B, { legs: P4, pe: .74, neck: ['n1', 'n2'], tail: T.map((_, i) => 't' + (i + 1)), tr: .02, tw: 2, mole: { bar: BAR, per: { w: 5, z: .16, y: 1.3, px: .03, pz: .03 }, e0: { w: 9, z: .14, sz: -2, rv: .05, brisa: .08 }, e1: { w: 9, z: .14, sz: 2, rv: .05, brisa: .08 }, g0: { w: 6, z: .12, rx: -2, sz: -3, rv: .1, rz: .16, vento: .7, trem: .2, brisa: .14 }, g1: { w: 6, z: .12, rx: -2, sz: 3, rv: .1, rz: .16, vento: .7, trem: .2, brisa: .14 }, ...Object.fromEntries(['m0', 'm1', 'm2'].map((n, i) => [n, { w: 10 - i, z: .15, rx: -1.8, rv: .05, rz: .14, vento: .35, trem: .14, brisa: .06 }])) }, seat: 1.36, z: -.04, v1: 2.4, v2: 6.4, sela: [.31, 1.3] }), pin = (x, y, z, q, nx, ny) => ny < -.35 ? mix3(q, [.62, .9, .68], .9) : S(x * 30 + z * 6) * S(z * 26 + y * 20) > .35 ? mix3(q, [.02, .2, .22], .45) : q, L = [e('chest', [0, 1.11, .3], [.27, .29, .42], V), e('root', [0, 1.06, -.05], [.26, .27, .46], V, .2), e('hip', [0, 1.02, -.42], [.255, .26, .4], V, .16), c('n1', [0, 1.2, .58], [0, 1.56, .86], .235, .185, V, .14), c('n2', [0, 1.56, .86], [0, 1.86, 1.02], .185, .17, V, .06)]; for (let i = 0; i < N; i++) { const p = T[i], q = T[i + 1] || [0, 1.24, -3.95], r = .24 * (1 - i / N) + .03; L.push(c('t' + (i + 1), p, q, r, .24 * (1 - (i + 1) / N) + .03, V, .08, .08)); }
    for (const n of ['a', 'b', 'c', 'd']) { const v = ver(B, n); L.push(...carnePerna(B, n, [.12, .07, .055, 0], V, 0, { cx: [.11, .17, .14] }), ...[-1, 0, 1].map(q => c(n + 'f', v.f, [v.t[0] + q * .09, .04, v.t[2] + .02 - Math.abs(q) * .04], .05, .03, O, .03))); } b.carne(L, .044, pin);
    b.carne([e('head', [0, 1.93, 1.1], [.215, .195, .24], V, .06), c('head', [0, 1.9, 1.24], [0, 1.84, 1.6], .14, .1, V, .1), e('head', [0, 1.88, 1.66], [.12, .075, .07], V2, .05), c('head', [-.12, 2.02, 1.24], [.12, 2.02, 1.24], .055, .055, V, .05)], .034, pin); b.carne([c('jaw', [0, 1.77, 1.16], [0, 1.72, 1.52], .1, .06, V2, .06)], .034);
    const J = []; for (let i = 0; i < 16; i++) { const t = i / 15; for (const s of [-1, 0, 1]) J.push(c(t < .4 ? 'm0' : t < .75 ? 'm1' : 'm2', [s * .1, 2.02 - t * .72, 1 - t * .42], [s * (.13 + i % 4 * .07), 2.2 - t * .7 + (s ? -.1 : .06) - i % 3 * .05, .7 - t * .46 - i % 3 * .09], .08, .008, i % 2 ? '#fff4d8' : O, .04)); } b.carne(J, .042); for (let i = 0; i < N; i++) b.duro('t' + (i + 1), k => { for (let j = 0; j < 3; j++) { const p = T[i], q = T[i + 1] || [0, 1.24, -3.95], t = j / 3, h = .22 * (1 - i / N) + .06; k.add(new THREE.ConeGeometry(.05, h, 5), [O, '#fff4c8'], [0, p[1] + (q[1] - p[1]) * t + .24 * (1 - (i + t) / N) + .04, p[2] + (q[2] - p[2]) * t], [-.7, 0, 0]); } if (i === N - 1) for (const s of [-1, 0, 1]) k.add(new THREE.ConeGeometry(.09, .55, 6), [O, '#fff4c8'], [s * .14, 1.26, -4.1], [-HP, 0, s * .5]); });
    b.duro('head', k => { olho(k, .15, 1.99, 1.27, .048, '#b8380f'); for (const s of [-1, 1]) { for (const [a, q, r] of [[[.09, 2.08, 1.08], [.2, 2.42, .84], .034], [[.2, 2.42, .84], [.24, 2.66, .62], .024], [[.17, 2.32, .9], [.34, 2.48, .92], .02]]) { const A = new THREE.Vector3(a[0] * s, a[1], a[2]), Q = new THREE.Vector3(q[0] * s, q[1], q[2]), D = Q.clone().sub(A), E = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize())); k.cyl(r * .6, r, D.length() + .02, ['#c98a2a', '#fff0b8'], [(A.x + Q.x) / 2, (A.y + Q.y) / 2, (A.z + Q.z) / 2], [E.x, E.y, E.z], 7); } k.ball(.02, '#16302e', [s * .05, 1.9, 1.73]); k.add(new THREE.ConeGeometry(.02, .09, 6), '#fffbe8', [s * .075, 1.76, 1.6], [PI, 0, 0]); } });
    b.carne([1, -1].flatMap(s => [c(s > 0 ? 'e0' : 'e1', [s * .09, 1.87, 1.64], [s * .34, 1.8, 1.74], .024, .018, O, .02), c(s > 0 ? 'g0' : 'g1', [s * .34, 1.8, 1.74], [s * .56, 1.56, 1.5], .018, .01, O, .02)]), .024); b.brilho('per', k => { k.ball(.13, ['#6fe8ff', '#ffffff'], [0, .86, .74]); k.tor(.17, .012, '#ffe08a', [0, .86, .74], [.6, .4, 0], 20); }); return b.pronto();
  },
});
const SOM = { kyubi: 'garra', ryu: 'garra', uni: 'casco', tri: 'pesado', javali: 'casco', raptor: 'garra', grifo: 'garra' };
export class Mount extends Quad {
  constructor(k) { super(memo('mt' + k, M[k])); this.kd = k; this.k0 = 1; this.s.children.forEach(o => { if (o.isSkinnedMesh) o.receiveShadow = true; }); const [w, y] = this.ed.sela; const sd = mesh(memo('sel' + k, () => { const q = new Kit(1); q.g.push(new Kit(1).add(sculpt([{ t: 'b', p: [0, 0, 0], r: [w * .8, .05, .3], rd: .05, c: '#7a3550' }, { t: 'c', a: [-w * .4, .1, -.24], b: [w * .4, .1, -.24], ra: .075, rb: .075, c: '#d8566a', k: .08 }, { t: 'c', a: [-.05, .1, .22], b: [.05, .13, .24], ra: .06, rb: .06, c: '#d8566a', k: .08 }, { p: [0, .05, -.02], r: [w * .55, .06, .24], c: '#d8566a', k: .05 }], .035)).geo()); q.ball(.045, '#f0c35a', [0, .19, .25]); return q.geo(); }), TM.base, OL.b); this.est = [-1, 1].map(s => { const o = mesh(memo('est' + k + s, () => { const q = new Kit(1); q.box(.05, .34, .09, '#5a2a3c', [0, -.17, 0], [0, 0, s * .12], .02); q.tor(.06, .016, '#f0c35a', [s * w * .08, -.38, 0], [0, 0, 0], 12); return q.geo(); }), TM.base, OL.b); o.position.set(s * w * .86, 0, .04); sd.add(o); return o; }); const p = this.r.root; sd.position.set(0, y - p[2], this.ed.z - p[3]); this.b.root.add(sd); this.som = SOM[k]; if(k==='uni') this.prisma=prisma(this); if(k==="kyubi") this.spirit=espirito(this); this.jeito = JEITO[k]; this.jp = 9; this.ds = 9; this.gi = -1; this.gt = 1 + Math.random() * 2; this.gu = 0; this.gx = 1; }
  // salto: só quem tem pernas para isso. A raposa troca este pelo dela
  saltar() { if (this.jeito?.alto && this.jp > .95) { this.jp = 0; this.gi = -1; } }
  investir() { this.ds = 0; this.gi = -1; }
  gesto(i) { this.gi = i; this.gu = 0; this.gx = 1; } // o Estúdio pede um gesto pelo número
  dispose(){this.prisma?.dispose();this.spirit?.dispose();super.dispose()}
  prepara(dt,v,o,A,ar){
    const ave=this.kd==='grifo', tr=cl(o.tr||0,-3,3);
    const f=this.flight=cl((this.flight||0)+dt*(o.voo?3.1:-4.4),0,1);
    const fly=f*f*(3-2*f);
    this.noAr=Math.max(fly,Math.min(1,ar*2.45));
    this.curva=this.sp('leme',tr,8,.78,dt);
    const g=cl(this.gait-1,0,1), fase=this.ph*2*Math.PI;
    if(!ave){
      const peso=this.run*(1-this.noAr);
      A.y=(A.y||0)+peso*(.034*K(2*fase-.56)*(1-g)+.048*S(fase-.8)*g-.045);
      A.cx=(A.cx||0)+peso*.065*S(fase+.33)*g;
      A.cy=(A.cy||0)+peso*.047*K(fase);
      A.nx=(A.nx||0)+.088*S(fase-1)*peso*(1-g)+.16*ar;
      A.hx2=(A.hx2||0)-.085*ar;
      A.ty=(A.ty||0)+.085*S(this.t*2.8)-this.curva*.08;
      A.tx=(A.tx||0)-.14*g;
      return;
    }
    const climb=cl(o.sobe||0,-1,1);
    const glide=cl((v-5)/6,0,1)*(1-Math.max(0,climb))*(.64+.36*S(this.t*1.12));
    this.power=this.sp('potencia',1-.86*glide,7,.84,dt);
    this.beat=(this.beat||0)+dt*(5.6+3*this.power+2*Math.max(0,climb));
    this.openWing=cl(this.sp('abrir',Math.max(fly,ar*1.35,A.asa||0,.16*g),14,.86,dt),0,1);
    if(o.voo){
      A.y=fly*(-.092*S(this.beat-.74)*this.power+.042*S(this.t*1.85));
      A.pz=-this.curva*.135*fly;
      A.px=(-.32*climb+.12)*fly;
      A.nx=.17*fly; A.hx2=-.18*fly;
    }
    A.ty=(A.ty||0)+.22*S(this.t*2.8)*(.35+fly)-.19*this.curva;
    A.tx=(A.tx||0)+.12*fly*K(this.beat-.9);
  }
  // Mistura o alvo da passada e o do salto antes de resolver joelho e casco.
  foot(L,x,y,z,p){
    const w=this.noAr;
    if(w>0){
      const front=L.n==='a'||L.n==='b',ave=this.kd==='grifo';
      const u=cl((this.jp-.13)/.72,0,1), lead=L.bx>0?.036:-.036;
      const a=cl((u-(front?.52:.66)+lead)*3.6,0,1), reach=a*a*(3-2*a);
      const tuck=front?1:cl((u+lead)*3,0,1);
      const air=this.flight;
      const h=front?.41-.31*reach:.12+.23*tuck-.27*reach;
      const step=front?-.09+.41*reach:-.39+.44*tuck-.16*reach;
      const angle=front?1.05-1.36*reach:.74-.45*reach;
      y+=w*(h+air*((front?.4:.29)+lead+.027*S((this.beat||0)-1)-h)-y);
      z+=w*(L.bz+step+air*((front?-.24:-.46)+lead-step)-z);
      p+=w*(angle+air*((front?.93:1.22)-angle)-p);
      if(ave)x+=w*.14*L.bx;
    }
    super.foot(L,x,y,z,p);
  }
  plumas(dt,o,A){
    const f=this.openWing, t=this.beat, force=(o.voo?this.power:A.bat??.68);
    const flap=f*force, fold=1-f, bank=this.curva*this.flight;
    for(const s of [1,-1]){
      const n=s===1?'w':'x', b=this.b;
      const stroke=S(t)+.13*S(2*t+.25);
      b[n+'a'].rotation.set(.09*flap*K(t),s*(1.13*fold+.06*f),s*(.48*fold+.19*f+.57*flap*stroke)+.044*bank);
      b[n+'b'].rotation.set(.13*flap*K(t-.6),s*(-1.48*fold+.16*f),s*(.08*fold+.34*flap*S(t-.64)));
      b[n+'c'].rotation.set(.21*flap*K(t-1),s*(1.42*fold+.11*f),s*(-.91*fold+.31*flap*S(t-1.28)));
    }
  }



  // devolve onde fica o assento; pit e rol inclinam quem está montado
  tick(dt, v, o = {}) {
    const vr = v * 5.6, J = this.jeito, A = {}; let pe = null, ar = 0; const calmo = vr < .3 && !o.voo && Math.abs(o.tr || 0) < 1.2 && this.jp > 1.1 && this.ds > .6;
    if (J) {
      // repouso: um gesto por vez, com pausa, sem repetir o último. Andou, o gesto some em um sexto de segundo
      if (this.gi >= 0) { const [, dura, f] = J.gestos[this.gi]; this.gu += dt / dura; if (!calmo) this.gx -= dt * 6; if (this.gu >= 1 || this.gx <= 0) { this.gl = this.gi; this.gi = -1; this.gt = J.cada[0] + Math.random() * (J.cada[1] - J.cada[0]); } else pe = f(A, env(this.gu, .22, .26) * this.gx, this.gu, this.t) || null; }
      else if (calmo && !o.quieto && (this.gt -= dt) < 0) { let i = Math.random() * J.gestos.length | 0; if (i === this.gl) i = (i + 1) % J.gestos.length; this.gesto(i); }
      const r = this.run; if (r > .04 && this.gi < 0) J.anda(A, this.ph * 2 * Math.PI, r, cl(this.gait - 1, 0, 1) * r, this.t);
      this.ds += dt; if (this.ds < .6) J.carga(A, S(Math.min(1, this.ds / .6) * Math.PI) ** .6, this.t);
      this.jp += dt; if (this.jp < 1.3 && J.alto) { // agacha, voa em arco, aterrissa amassando
        const j = this.jp, f = cl((j - .13) / .72, 0, 1), ag = S(Math.PI * cl(j / .13, 0, 1)), ca = j < .85 ? 0 : S((j - .85) * 21) * Math.exp(-(j - .85) * 9); ar = 4 * f * (1 - f); if (j - dt < .13 && j >= .13) this.fato = 'pula'; if (j - dt < .85 && j >= .85) this.fato = 'cai';
        A.y = (A.y || 0) - .16 * ag - .24 * ca; A.px = .1 * ag - .3 * S(2 * Math.PI * f) + .13 * ca; A.nx = -.1 * ar; A.ear = -.6 * ar - .2 * ag; A.tx = .3 * ar; if (J.asas) { A.asa = Math.min(1, ar * 1.6); A.bat = .7; }
        if (f > 0 && f < 1) pe = this.legs.length === 2 ? i => [0, ar * .38, ar * (i ? -.16 : .16), ar * .5] : i => i < 2 ? [0, ar * .34, ar * (.1 - f * .1), ar * (1 - f) * 1.1] : [0, ar * .26, -ar * .34 * (1 - f * 1.4), ar * .7]; }
      if (!this.spirit) this.s.position.y = (J.alto || 0) * ar;
      if (J.flutua && !o.voo) { const w = this.t; A.y = (A.y || 0) + .1 + S(w * 1.9) * .05; A.pz = (A.pz || 0) + S(w * 1.1) * .03; A.ty = (A.ty || 0) + S(w * 1.5) * .35 * (1 - r); A.py = (A.py || 0) + S(w * .9) * .04; pe = i => [0, .13 + S(w * 1.9 - .5 + i) * .03 + .16 * r, -.24 * r, .55 + .4 * r]; }
    }
    const pasto = A.pasto || 0; delete A.pasto; if (o.voo) { // no ar: patas soltas, corpo inclina com a subida e a curva, bate asa para subir e plana quando está rápido
      const T = this.vt = (this.vt || 0) + dt, sobe = cl(o.sobe || 0, -1, 1), pl = cl(v * .32 - .25, 0, 1) * (1 - Math.max(0, sobe)) * (S(T * .9) * .5 + .62); A.asa = 1; A.bat = this.vb = (this.vb ?? 1) + (cl(1 - pl * .86, .14, 1) - (this.vb ?? 1)) * Math.min(1, dt * 4); A.px = -sobe * .38 + Math.min(.16, v * .05); A.pz = -cl((o.tr || 0) * .2, -.5, .5); A.y = S(T * 11) * -.07 * A.bat + S(T * 1.7) * .1; A.nx = -.1; A.ear = -.35; A.tx = .16; }
    if(this.kd==='uni'||this.kd==='grifo'){
      this.prepara(dt,vr,o,A,ar);
      if(ar>0)pe=null;
    }
    const foot=this.spirit?this.spirit.pose(dt,vr,o,A):o.voo?null:pe;
    this.corpo(dt, o.voo ? .25 : vr, { tr:o.tr, inc:(o.inc||0)*(1-ar), pasto, A, foot, gal:this.ds<.5 });
    { const h = this.b.root.position.y + this.s.position.y, dv = cl(this.sp('esV', vr, 6, .16, dt) - vr, -6, 6), dy = cl(this.sp('esY', h, 11, .14, dt) - h, -.3, .3); this.est.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.x = -dv * .12 + Math.min(.4, vr * .03) + S(this.ph * 12.57 + i * 3) * .16 * this.run; e.rotation.z = s * Math.max(0, .06 - dy * 2.4 + Math.abs(o.tr || 0) * .03); }); }
    if(this.kd==='grifo')this.plumas(dt,o,A);
    if(this.noAr>.05)this.piso=0;
    this.prisma?.tick(dt,vr,ar);
    this.spirit?.update(dt,vr,o.tr||0); const C = this.b.root; if (this.b.ra) for (const [n, s] of [['ra', 1], ['la', -1]]) this.b[n].rotation.set(this.sp(n, -.25 - this.run * .3 + S(this.ph * 12.57 + s) * .16 * this.run, 12, .4, dt), 0, s * .08); this.pit = C.rotation.x; this.rol = C.rotation.z; const dy = this.ed.seat - this.r.root[2], dz = this.ed.z; this.oz = dz + dy * S(this.pit); this.ox = -dy * S(this.rol); return this.s.position.y + C.position.y + dy * K(this.pit) - dz * S(this.pit);
  }
}

// Nove plumas em uma malha. Três pares de molas por cauda, da raiz à ponta.
function espirito(m) {
 const N=LITE?16:28, D=LITE?8:14, len=9*(N+1)*D;
 const geo=new THREE.BufferGeometry(), pos=new THREE.BufferAttribute(new Float32Array(len*3),3).setUsage(THREE.DynamicDrawUsage);
 const cor=new THREE.BufferAttribute(new Float32Array(len*3),3),idx=[], col=new THREE.Color();
 const tau=2*Math.PI, V=THREE.Vector3, a=new V(),b=new V(),axis=new V(),side=new V(),up=new V(), ref=new V();
 const tails=Array.from({length:9},(_,i)=>({n:(i-4)/4,p:Array.from({length:N+1},()=>new V()),spr:Array.from({length:3},()=>({x:0,y:0,v:0,w:0}))}));
 for(let i=0;i<9;i++)for(let j=0;j<=N;j++)for(let k=0;k<D;k++){
   const q=(i*(N+1)+j)*D+k,next=q-k+(k+1)%D,u=j/N+.032*S(k*tau*3/D+i);
   if(j<N)idx.push(q,next,q+D,next,next+D,q+D);
   col.set(u>.795?'#d61b32':u>.73?'#ff5936':u>.685?'#fff5da':u>.64?'#c71b2c':u>.55?'#fff8ee':'#f5efff');
   cor.setXYZ(q,col.r,col.g,col.b);
 }
 geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('color',cor);
 const fur=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.94});
 const fan=new THREE.Mesh(geo,fur);fan.castShadow=true;fan.receiveShadow=true;fan.frustumCulled=false;
 m.b.hip.add(fan);
 const fire=new THREE.MeshBasicMaterial({color:0xffad23}),light=new THREE.MeshBasicMaterial({color:0xfff3ae});
 const shard=new THREE.OctahedronGeometry(1),circle=new THREE.TorusGeometry(1,.012,6,56);
 const flameGeo=new THREE.SphereGeometry(1,10,10);
 const fp=flameGeo.attributes.position;
 for(let i=0;i<fp.count;i++){
   const y=fp.getY(i),r=.98-.68*y;
   fp.setXYZ(i,fp.getX(i)*r+.54*S(3*y),y,fp.getZ(i)*r);
 }
 const flames=new THREE.InstancedMesh(flameGeo,fire,27), embers=new THREE.InstancedMesh(shard,light,36);
 flames.frustumCulled=embers.frustumCulled=false;fan.add(flames);m.g.add(embers);
 const ring=new THREE.Mesh(circle,fire);ring.rotation.x=Math.PI/2;m.g.add(ring);
 const obj=new THREE.Object3D();
 let rest=0,blend=0,still=0,jump=9,time=0,last=0,acc=0,air=0,fall=0;
 m.saltar=()=>{if(jump>=1.28)jump=0};
 const smooth=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
 function pose(dt,v,o,A){
   time+=dt;jump+=dt;
   const quiet=v<.23&&Math.abs(o.tr||0)<.19&&jump>1.35;
   still+=((quiet?1:0)-still)*(1-Math.exp(-dt*5));
   rest+=dt*still;
   const beat=rest%14;
   blend=still*smooth((beat-4.8)/2.1)*(1-smooth((beat-11.7)/2.3));
   A.hy=.15*blend*S(rest*1.22);
   const f=cl((jump-.19)/.82,0,1),crouch=S(Math.PI*cl(jump/.19,0,1));
   air=4*f*(1-f);fall=jump<1.01?0:S((jump-1.01)*23)*Math.exp(-10*(jump-1.01));
   m.s.position.y=1.37*air;
   A.y=-.205*crouch-.31*fall;A.px=.14*crouch-.44*S(tau*f)+.19*fall;
   A.nx=-.09*air;A.ear=-.53*air-.26*crouch;
   A.pz=-cl(o.tr||0,-3,3)*.045*(air+.45);
   acc+=(cl((v-last)/Math.max(dt,.004),-25,25)-acc)*(1-Math.exp(-10*dt));last=v;
   const evt=jump>=1.01?jump-1.01:jump-.19;
   ring.visible=embers.visible=evt>=0&&evt<.49;
   if(ring.visible){
     const z=evt/.49,rad=.25+1.56*(1-(1-z)**2);
     ring.position.set(0,.04,-evt*v);ring.scale.set(rad,rad,.9*(1-z));
     for(let i=0;i<36;i++){
       const ang=i*2.4,r=rad*(.54+.45*(i%5)/4);
       obj.position.set(S(ang)*r,.06+z*(1-z)*(1+i%6*.61),K(ang)*r-evt*v);
       obj.rotation.set(z*5,ang,ang+z*3);obj.scale.set(.051,.173,.051).multiplyScalar(Math.sqrt(1-z));
       obj.updateMatrix();embers.setMatrixAt(i,obj.matrix);
     }
     embers.instanceMatrix.needsUpdate=true;
   }
   return air>0?i=>[0,air*(i<2?.32:.24),air*(i<2?-.23:.19),air*(i<2?.95:-.52)]:undefined;
 }
 // Sakura: pétalas curvas com entalhe, uma chamada de desenho para todo o rastro.
 const shape=new THREE.Shape();
 shape.moveTo(0,-.96);
 shape.bezierCurveTo(-.87,-.19,-.82,1.12,-.19,.94);
 shape.lineTo(0,.67);shape.lineTo(.19,.94);
 shape.bezierCurveTo(.82,1.12,.87,-.19,0,-.96);
 const petal=new THREE.ShapeGeometry(shape,5),xyz=petal.attributes.position;
 for(let i=0;i<xyz.count;i++)xyz.setZ(i,.48*xyz.getX(i)**2+.19*xyz.getY(i)**2);
 const pink=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
 const limit=LITE?32:72,flowers=new THREE.InstancedMesh(petal,pink,limit);
 flowers.name='Sakura';flowers.frustumCulled=false;flowers.count=0;
 flowers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 const colors=['#ff76ab','#ffd4e8','#ff95c4','#fff1f6'].map(x=>new THREE.Color(x));
 const pool=Array.from({length:limit},()=>({age:2,life:1,p:new V()}));
 m.g.add(flowers);
 const prev=new V(),shift=new V(),hipMatrix=new THREE.Matrix4();
 let yaw=0,credit=0,cursor=0,serial=0;
 function sakura(dt,v){
   const angle=m.g.rotation.y,turn=yaw-angle,cs=K(turn),sn=S(turn);
   shift.subVectors(prev,m.g.position);prev.copy(m.g.position);yaw=angle;
   const dx=shift.x*K(angle)-shift.z*S(angle),dz=shift.z*K(angle)+shift.x*S(angle);
   const intensity=smooth((v-2.6)/4.8);
   if(!intensity&&!flowers.count){credit=0;return}
   credit+=dt*intensity*(LITE?31:72);
   const warp=shift.lengthSq()>6;
   if(credit>=1){
     hipMatrix.identity();
     for(let node=m.b.hip;node&&node!==m.g;node=node.parent){
       node.updateMatrix();hipMatrix.premultiply(node.matrix);
     }
   }
   for(const q of pool){
     if(q.age>=q.life)continue;
     if(warp){q.age=q.life;continue}
     q.age+=dt;
     const x=q.p.x,z=q.p.z;
     q.p.x=cs*x+sn*z+dx;
     q.p.z=cs*z-sn*x+dz;
     q.p.y+=shift.y;
   }
   while(credit>=1){
     credit--;
     const q=pool[cursor++%limit],id=serial++,low=id%3===0;
     q.speed=v;q.age=0;q.life=.58+Math.random()*.42;q.phase=Math.random()*tau;
     q.size=.05+Math.random()*.059;q.spin=4+Math.random()*7;
     q.lift=low?1.35+Math.random()*1.4:Math.random()*1.7-.38;
     q.side=(Math.random()-.5)*1.75;q.color=colors[id%4];
     if(low)q.p.set(id%2?.24:-.24,.14+m.s.position.y,-.54);
     else if(id%7===1)q.p.set(id%2?.35:-.35,1.72+m.s.position.y,.66);else q.p.copy(tails[Math.floor(Math.random()*9)].p[Math.floor(N*(.48+Math.random()*.51))]).applyMatrix4(hipMatrix);
   }
   let count=0;
   for(const q of pool){
     if(q.age>=q.life)continue;
     const t=q.age,u=t/q.life,a=q.phase+t*q.spin;
     obj.position.copy(q.p);
     obj.position.x+=q.side*t+.18*(S(a)-S(q.phase));
     obj.position.z+=t*.32*q.speed;
     obj.position.y+=q.lift*t-1.52*t*t+.12*(K(a)-K(q.phase));
     if(obj.position.y<.02)continue;
     obj.rotation.set(a,.77*a+q.phase,1.3*a);
     obj.scale.setScalar(q.size*smooth(u*8)*smooth((1-u)*3.2));
     obj.updateMatrix();flowers.setMatrixAt(count,obj.matrix);flowers.setColorAt(count++,q.color);
   }
   flowers.count=count;flowers.visible=count>0;
   if(count){flowers.instanceMatrix.needsUpdate=true;flowers.instanceColor.needsUpdate=true}
 }


 // A pressão do ar fecha o leque aos poucos. A ponta acompanha a raiz com atraso.
 const fluxo=[0,0,0,0];
 function update(dt,v,tr){
   const alvo=smooth((v-1.6)/5.2)*(1-.38*air);
   for(let k=0;k<4;k++){
     const dest=k?fluxo[k-1]:alvo;
     fluxo[k]+=(dest-fluxo[k])*(1-Math.exp(-dt*(dest>fluxo[k]?13:7)));
   }
   const passada=m.ph*tau;

   const run=cl(v/9,0,1),turn=cl(tr,-4,4);
   for(let i=0;i<9;i++){
     const {n,p,spr}=tails[i],odd=i%2,phase=time*1.54+i*.83;
     let x=.128*S(phase)+blend*(.53*S(rest*1.52-i*.14)-.19*n)+.18*turn,y=.16*K(phase)+blend*(.31*S(rest*1.54-i*.38)-.24)+.012*acc-.35*run+.24*air-.33*fall-.07*m.q.by[1];
     for(let j=0;j<3;j++){
       const h=spr[j],w=13-j*1.9+odd;
       for(let r=Math.min(.1,dt);r>0;){
         const d=Math.min(r,1/120);r-=d;
         h.v+=((x-h.x)*w*w-1.27*w*h.v)*d;h.x+=h.v*d;
         h.w+=((y-h.y)*w*w-1.27*w*h.w)*d;h.y+=h.w*d;
       }x=h.x;y=h.y;
     }
     p[0].set(n*.055,.085,-.58);
     for(let j=1;j<=N;j++){
       const u=j/N,seg=Math.min(1,Math.floor(2*u)),mix=u*2-seg,h=spr[seg],next=spr[seg+1];
       const theta=n*(1.48+.14*air)+u*(h.x+(next.x-h.x)*mix)+.24*S(6*u+i*.68)*u+.39*blend*S(u*4.6+rest*1.52)*u;
       let arc=.19+u*2.02+.59*S(u*5.6)-.41*S(u*9.6)-odd*.35+(h.y+(next.y-h.y)*mix)*u+.52*smooth((u-.76)/.24);
       const l=(2.39-.32*odd-.17*Math.abs(n))/N;
       
       const k=Math.min(2,Math.floor(3*u)),peso=fluxo[k]+(fluxo[k+1]-fluxo[k])*(3*u-k);
       // Três alturas intercaladas. As molas conservam a inércia na curva e na freada.
       const atraso=passada-5.6*u+.48*i;
       const lateral=h.x+mix*(next.x-h.x),vertical=h.y+mix*(next.y-h.y);
       const yaw=.54*n+(.17+.6*u)*lateral+.102*S(atraso+1.7)+.095*S(5*u+phase);
       const pitch=.64-.26*Math.abs(n)-.49*odd+.27*(vertical+.35*run)
          +.39*S(6.8*u+.49*i+time*2.7)+(.09+.15*u)*S(atraso)
          +.21*smooth((u-.76)/.24);
       arc+=(Math.min(arc,1.58)-arc)*smooth(peso*2);
       p[j].set(S(theta)*S(arc),K(theta)*S(arc),-K(arc));
       a.set(S(yaw)*K(pitch),S(pitch),-K(yaw)*K(pitch));
       p[j].lerp(a,peso).normalize().multiplyScalar(l).add(p[j-1]);
     }
     for(let j=0;j<=N;j++){
       const u=j/N,theta=n*1.46;
       axis.subVectors(p[Math.min(N,j+1)],p[Math.max(0,j-1)]).normalize();
       ref.set(K(theta),-S(theta),0);up.crossVectors(axis,ref).normalize();side.crossVectors(up,axis);
       const radius=(.091+.20*S(Math.PI*u*.91))*(1-smooth((u-.69)/.32));
       for(let k=0;k<D;k++){
         const z=tau*k/D,q=(i*(N+1)+j)*D+k;
         const ridge=radius*(1+.047*S(5*z+7*u));a.copy(p[j]).addScaledVector(side,K(z)*ridge*.88).addScaledVector(up,S(z)*ridge);
         pos.setXYZ(q,a.x,a.y,a.z);
       }
     }
     for(let k=0;k<3;k++){
       const l=(.056+.013*S(phase*4+k))*(1+air);
       obj.position.copy(p[N]).addScaledVector(axis,.025+k*.056);obj.position.x+=.029*S(phase*3+k);
       obj.rotation.set(.22*S(phase),0,-n*.47+.27*S(phase*3+k));obj.scale.set(l,l*2.05,l).multiplyScalar(1-.25*k);
       obj.updateMatrix();flames.setMatrixAt(3*i+k,obj.matrix);
     }
   }
   sakura(dt,v);flames.instanceMatrix.needsUpdate=true;pos.needsUpdate=true;geo.computeVertexNormals();
 }
 return {pose,update,dispose(){for(const x of [geo,fur,fire,light,shard,flameGeo,circle,flames,embers,flowers,petal,pink])x.dispose()}};
}


// Um único lote de estrelas. Compensa o movimento da montaria e descarta teletransportes.
function prisma(m){
  const cap=LITE?42:96, geo=new THREE.OctahedronGeometry(1), mat=new THREE.MeshBasicMaterial({depthWrite:false});
  const stars=new THREE.InstancedMesh(geo,mat,cap), pose=new THREE.Object3D();
  stars.name='Prisma';stars.frustumCulled=false;stars.count=0;m.g.add(stars);
  const colors=['#ff547f','#ff9739','#ffef65','#62ffab','#51deff','#668bff','#dd80ff'].map(c=>new THREE.Color(c));
  const prev=new THREE.Vector3(),delta=prev.clone(), pool=Array.from({length:cap},()=>({life:0}));
  let credit=0,yaw=0,index=0;
  return {tick(dt,v,ar){
    const a=m.g.rotation.y,c=K(yaw-a),s=S(yaw-a);yaw=a;
    delta.subVectors(prev,m.g.position);prev.copy(m.g.position);
    const dx=delta.x*K(a)-delta.z*S(a), dz=delta.z*K(a)+delta.x*S(a);
    const warp=delta.lengthSq()>10;
    credit+=Math.min(dt,.1)*cl(v*.68,0,1)*(LITE?24:57);
    let n=0;
    for(const q of pool){
      q.life-=dt;
      if(warp)q.life=0;
      if(q.life<=0){
        if(credit<1)continue;
        credit--;q.color=index++%7;q.life=q.max=.56+Math.random()*.43;
        q.x=(index%2?1:-1)*(.14+Math.random()*.14);q.y=.09+.034*q.color+ar*1.15;q.z=-.51;
        q.speed=.6+Math.random()*.54;
      }else{
        const x=q.x;
        q.x=c*x+s*q.z+dx+dt*.21*S(q.life*8+q.color);
        q.z=c*q.z-s*x+dz-dt*(delta.lengthSq()<1e-9?v*.52:.33);
        q.y+=delta.y+dt*q.speed;
      }
      const u=q.life/q.max,r=.041*S(Math.PI*u);
      pose.position.set(q.x,q.y,q.z);pose.rotation.set(.17,q.life*4,.42*S(q.life*6));
      pose.scale.set(r*.68,r*1.53,r*.68);pose.updateMatrix();
      stars.setColorAt(n,colors[q.color]);stars.setMatrixAt(n++,pose.matrix);
    }
    stars.count=n;stars.visible=!!n;
    if(n){stars.instanceMatrix.needsUpdate=true;stars.instanceColor.needsUpdate=true}
  },dispose(){stars.removeFromParent();stars.dispose();geo.dispose();mat.dispose()}};
}
