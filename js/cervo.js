// Veados soltos: um bando pasta longe, levanta a cabeça quando alguém se aproxima e some em disparada. Só enfeite: não dá item nem luta.
import * as THREE from 'three';
import { U } from './mats.js';
import { Build, Quad, memo } from './rig.js';
import { perna, carnePerna, pernas4, olho } from './montarias.js';
import { H, WATER, solve, zoneAt, pathDist } from './terrain.js';
const S = Math.sin, K = Math.cos, rnd = (a, b) => a + Math.random() * (b - a);
const c = (j, a, b, ra, rb, c, k = .08, s) => ({ t: 'c', j, a, b, ra, rb, c, k, s }), e = (j, p, r, c, k = .1, s) => ({ j, p, r, c, k, s });
const modelo = (tipo, neve) => memo('cervo' + tipo + neve, () => {
  const p = neve ? '#b9b0ac' : tipo === 'corca' ? '#c98a55' : '#a96a3c', w = neve ? '#f6f4f2' : '#f3e0c2', esc = neve ? '#6e6470' : '#5a3a2c';
  const B = { root: [0, 0, 1.08, 0], chest: ['root', 0, 1.1, .12], hip: ['root', 0, 1.1, -.12], n1: ['chest', 0, 1.2, .4], n2: ['n1', 0, 1.5, .55], head: ['n2', 0, 1.8, .64], jaw: ['head', 0, 1.74, .74], e0: ['head', .1, 1.93, .6], e1: ['head', -.1, 1.93, .6], bar: ['root', 0, .95, 0], t1: ['hip', 0, 1.24, -.56], t2: ['t1', 0, 1.18, -.7] };
  perna(B, 'a', 'chest', .14, [1, .32], [.6, .36], [.16, .31], .35); perna(B, 'b', 'chest', -.14, [1, .32], [.6, .36], [.16, .31], .35); perna(B, 'c', 'hip', .15, [1.02, -.34], [.62, -.47], [.16, -.41], -.37); perna(B, 'd', 'hip', -.15, [1.02, -.34], [.62, -.47], [.16, -.41], -.37);
  const b = new Build(B, { legs: pernas4, pe: .86, passo: .86, neck: ['n1', 'n2'], tail: ['t1', 't2'], tr: .2, ergue: 1.15, tw: 12, pasta: .78, mole: { bar: { w: 14, z: .2, y: .5, px: .01, rz: .04, pz: .01 } }, seat: 1.4, z: 0, v1: 2.2, v2: 5.4, sela: [.3, 1.3] });
  b.carne([e('chest', [0, 1.1, .24], [.225, .27, .33], p), e('hip', [0, 1.12, -.3], [.235, .265, .31], p, .14), e('root', [0, 1.09, -.02], [.21, .235, .36], p, .18), e('bar', [0, .97, 0], [.17, .15, .36], w, .1, .1), e('chest', [0, 1.02, .46], [.12, .17, .12], w, .1), c('n1', [0, 1.18, .38], [0, 1.5, .54], .155, .115, p, .14), c('n2', [0, 1.5, .54], [0, 1.78, .63], .115, .1, p, .05), c('n1', [0, 1.22, .5], [0, 1.52, .63], .075, .06, w, .06),
    e('head', [0, 1.82, .69], [.128, .135, .16], p, .05), c('head', [0, 1.78, .8], [0, 1.71, .97], .092, .062, p, .06), e('head', [0, 1.7, 1.0], [.052, .046, .04], esc, .02), c('jaw', [0, 1.71, .76], [0, 1.655, .93], .06, .042, w, .03), ...[1, -1].map(s => c(s > 0 ? 'e0' : 'e1', [s * .09, 1.9, .6], [s * .27, 2.0, .55], .062, .022, p, .03, .03)),
    ...['a', 'b'].flatMap(n => carnePerna(B, n, [.088, .052, .038, .052], p, esc, { cx: [.095, .19, .13] })), ...['c', 'd'].flatMap(n => carnePerna(B, n, [.108, .054, .04, .052], p, esc, { cx: [.12, .23, .17] })), c('t1', [0, 1.24, -.55], [0, 1.2, -.7], .075, .065, p, .05), c('t2', [0, 1.18, -.68], [0, 1.08, -.76], .07, .03, w, .04)],
    .04, (x, y, z, q, nx, ny) => { if (y > 1.02 && z < .32 && z > -.52 && ny > -.35 && Math.abs(x) > .07 && tipo !== 'macho' && !neve) { const u = z * 9.5, v = y * 9.5 + Math.floor(u) % 2 * .5, a = u - Math.floor(u) - .5, d = v - Math.floor(v) - .5; if (a * a + d * d < .06) return [.93, .84, .68]; } return q; });
  b.duro('head', k => { olho(k, .105, 1.86, .77, .036); });
  for (const s of [1, -1]) b.duro(s > 0 ? 'e0' : 'e1', k => k.ball(.04, '#f2c4b0', [s * .19, 1.955, .605], [1.5, .55, .35], [0, 0, s * .5]));
  if (tipo === 'macho') b.duro('head', k => { const g = (a, b2, r) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b2).sub(A), L = D.length(), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize())); k.cyl(r * .62, r, L, ['#c9ab80', '#f3e4c6'], [a[0] + D.x * L / 2, a[1] + D.y * L / 2, a[2] + D.z * L / 2], [q.x, q.y, q.z], 7); }; for (const s of [-1, 1]) { const P = [[.06, 1.93, .63], [.17, 2.14, .52], [.3, 2.32, .5], [.33, 2.54, .6]].map(v => [v[0] * s, v[1], v[2]]); g(P[0], P[1], .034); g(P[1], P[2], .028); g(P[2], P[3], .022); g(P[1], [.2 * s, 2.24, .73], .02); g(P[2], [.47 * s, 2.47, .47], .02); g(P[0], [.1 * s, 2.04, .8], .018); } });
  return b.pronto();
});
class Cervo extends Quad { constructor(t, neve) { super(modelo(t, neve)); this.tipo = t; this.s.scale.setScalar(this.k0 = { macho: 1.04, corca: .9, filho: .56 }[t]); if (t === 'filho') this.b.head.scale.setScalar(1.2); } }
const ONDE = new Set(['campos', 'campina', 'bosque', 'cerejal', 'lago', 'sonho', 'neve', 'ksak', 'klag', 'kbam', 'karr', 'ktor', 'kyuk']);
const chao = (x, z) => H(x, z) > WATER + .45;
export class Bando {
  constructor(sc) { this.sc = sc; this.L = {}; this.t = 2; this.on = null; }
  acha(me) { for (let i = 0; i < 5; i++) { const a = me.a + rnd(-1.3, 1.3), d = rnd(27, 38), p = { x: me.x + S(a) * d, z: me.z + K(a) * d }, x = p.x, z = p.z; solve(p, 1.5); if (Math.hypot(p.x - x, p.z - z) > .1 || !ONDE.has(zoneAt(x, z)) || pathDist(x, z) < 4) continue; if ([0, 1, 2, 3].every(k => chao(x + S(k * 1.57) * 4, z + K(k * 1.57) * 4) && Math.abs(H(x + S(k * 1.57) * 4, z + K(k * 1.57) * 4) - H(x, z)) < 2)) return p; } return null; }
  tick(dt, me, fora, snd) {
    if (!this.on) { if (!fora || (this.t -= dt) > 0) return; this.t = 1.5; const p = this.acha(me); if (!p) return; const nv = /neve|kyuk/.test(zoneAt(p.x, p.z)) ? 1 : 0; if (!this.L[nv]) { this.L[nv] = ['macho', 'corca', 'filho'].map(t => { const o = new Cervo(t, nv); this.sc.add(o.g); return o; }); } this.on = this.L[nv]; this.on.forEach((o, i) => { o.x = p.x + [0, 2.2, 2.9][i]; o.z = p.z + [0, -1.4, .3][i]; o.a = o.g.rotation.y = Math.random() * 6.28; o.e = 0; o.w = rnd(1, 4); o.v = 0; o.g.visible = true; }); return; }
    let longe = 1, medo = 0; const rapido = me.v > 1.2 || me.v > .15 && Math.random() < .5; for (const o of this.on) { const d = o.d = Math.hypot(o.x - me.x, o.z - me.z); if (d < 58) longe = 0; if (o.e < 2 && d < (me.v > 1.2 ? 14 : me.v > .15 ? 9 : 4.5)) medo = 1; }
    if (longe || !fora) { this.on.forEach(o => o.g.visible = false); this.on = null; this.t = rnd(12, 40); return; }
    if (medo) { const c = this.on[0]; this.on.forEach((o, i) => { o.e = 2; o.f = rnd(4.5, 6.5); o.a = Math.atan2(o.x - me.x, o.z - me.z) + rnd(-.25, .25); o.at = i * .12; }); snd && c.d < 20 && snd.play('pata', 500, { v: .6 }); }
    for (const o of this.on) { // 0 pasta, 1 em alerta, 2 foge
      let v = 0; const noite = U.night.value > .8; if (o.e === 2) { o.f -= dt; o.at -= dt; if (o.at < 0) v = o.tipo === 'filho' ? 8.2 : 9; if (o.f < 0) { o.e = 1; o.w = 3; } } else { o.w -= dt; if (o.d < 18 && rapido && o.e === 0 && !o.anda) { o.e = 1; o.w = rnd(1.5, 3); } else if (o.w < 0) { o.e = 0; o.anda = !o.anda && !noite && Math.random() < .5; o.w = o.anda ? rnd(1.2, 3) : rnd(4, 9); if (o.anda) o.a += rnd(-1.1, 1.1); } if (o.anda) v = .9; }
      if (v) { const x = o.x + S(o.a) * v * dt * 1, z = o.z + K(o.a) * v * dt, fx = o.x + S(o.a) * 2.5, fz = o.z + K(o.a) * 2.5; if (!chao(fx, fz)) { o.a += (o.lado || (o.lado = Math.random() < .5 ? -1 : 1)) * dt * 5; v *= .5; } else { const p = { x, z }; solve(p, .7); o.x = p.x; o.z = p.z; } }
      const g = o.g, da = Math.atan2(S(o.a - g.rotation.y), K(o.a - g.rotation.y)), giro = Math.max(-1, Math.min(1, da * 6)) * (o.e === 2 ? 5 : 1.6); if (v || Math.abs(da) > .2) g.rotation.y += giro * Math.min(dt, .05); o.v += (v - o.v) * Math.min(1, dt * 5);
      const pulo = o.e === 2 && o.v > 5 ? Math.max(0, S(o.t * 7.5)) * .34 : 0; g.position.set(o.x, H(o.x, o.z) + pulo, o.z); const A = o.e === 1 ? { nx: -.16, ear: .35, hy: Math.atan2(S(Math.atan2(me.x - o.x, me.z - o.z) - g.rotation.y), K(Math.atan2(me.x - o.x, me.z - o.z) - g.rotation.y)) * .3 } : o.e === 2 ? { nx: -.08, tx: -1.1 } : {};
      o.corpo(dt, o.v, { tr: v ? giro : 0, A, gal: o.e === 2 && o.v > 4, pasto: o.e === 0 && !o.anda && o.v < .2 && o.w > .6 ? 1 : 0 });
    }
  }
}
