// Regras do Malog Hul: golpes que racham o chão, lava, couraça e o Modo Mayhem. Entra no Sim como métodos.
import { PESO } from './data.js';
import { solve } from './terrain.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, adiff = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
// O que cada arma pesada faz no golpe do chão. r impacto, L fissura, f largura, T lava no chão
const JEITO = { marreta: { m: 1.56, r: 1.9, L: 5.4, f: 1.25, T: 1.6, t: .3 }, machado: { m: 1.08, r: 1.7, L: 5, f: 1, T: 1.5, t: .23, sang: .1 }, bastao: { m: 1.24, r: 1.5, L: 7, f: .95, T: 2.4, t: .2 } };
export const armaP = p => { const w = p.v.eq.arma && p.v.eq.arma.w; return PESO[w] ? w : 'marreta'; };
export const MAY = 10; // quanto dura o Modo Mayhem
export const VULCAO = {
  // Golpe num leque à frente que se espalha como onda: cada inimigo é atingido uma vez só
  onda(p, x, z, a, R, w, m, el, o) { const H = new Set(); for (let n = 1; n <= 5; n++) this.at((n - 1) * .09, () => { for (const b of [...this.mb.values()]) { if (H.has(b)) continue; const dx = b.x - x, dz = b.z - z, d = hyp(dx, dz); if (d < R * n / 5 + b.d.r && (d < b.d.r + 1.6 || adiff(Math.atan2(dx, dz), a) < w)) { H.add(b); this.hit(p, b, m, el, { ...o, fx: x, fz: z }); } } }); },
  racha(p, cb, k, M) {
    const w = armaP(p), J = JEITO[w], el = M.el || 'fogo', fim = cb === 2, t = J.t + (fim ? .06 : 0);
    this.at(t, () => {
      if (p.down) return; const a = p.a, s = S(a), c = K(a), X = p.x + s * 1.7, Z = p.z + c * 1.7, r = J.r * (fim ? 1.3 : 1) * M.ar, may = p.may > this.t ? 1.25 : 1, m = J.m * [1, 1.06, 1.55][cb] * M.dm * k, H = new Set(), o = { kb: (fim ? 1.2 : .35) * M.kb, M, once: H, sang: J.sang || 0 };
      this.area(p, X, Z, r, m, el, { ...o, stun: fim && w === 'marreta' ? .7 : 0 }); const L = J.L * may * Math.sqrt(M.ar) * (fim ? 1.2 : 1), f = J.f * may * Math.sqrt(M.ar), B = p.c.k_placa ? [0, -.55, .55] : [0];
      this.emit('fissura', p.i, r2(X), r2(Z), r2(a), r2(L), r2(r), el, J.T, B.length, cb, w);
      for (const da of B) { const S1 = S(a + da), C1 = K(a + da), g = da ? .55 : 1; for (let n = 1; n <= 4; n++) this.at(n * .045, () => this.area(p, X + S1 * L * n / 4.4, Z + C1 * L * n / 4.4, f, m * .5 * g, el, o)); if (!da || fim) for (const u of [.35, .8]) this.ar.push({ o: p.i, x: X + S1 * L * u, z: Z + C1 * L * u, r: f * 1.15, e: this.t + J.T, n: this.t + .35, dt: .5, m: .13 * M.dm * k * g, el, opt: { burn: el === 'fogo', x: 1, kb: 0, M: { ...M, expl: 0 } } }); }
    });
  },
  castMalog(p, i, x, z, k, M, el, A) {
    const va = M.va;
    if (i === 0) {
      let d = hyp(x - p.x, z - p.z), a = d > .3 ? Math.atan2(x - p.x, z - p.z) : p.a; d = Math.min(11, Math.max(3, d)); const q = solve({ x: p.x + S(a) * d, z: p.z + K(a) * d }, .45), x0 = p.x, z0 = p.z;
      this.emit('marretaV', p.i, r2(x0), r2(z0), r2(q.x), r2(q.z), .46, el, k < 1 ? 1 : 0); if (k === 1) p.inv = Math.max(p.inv, this.t + .75); if (va === 'b') for (const t of [.3, .38, .46]) this.at(t, () => this.pull(q.x, q.z, 6 * M.ar, .9));
      this.at(.54, () => { if (k === 1) { if (p.down) return; p.x = q.x; p.z = q.z; p.budget = 6; this.tell(p, 'tp', r2(q.x), r2(q.z)); this.emit('evapora', p.i, r2(x0), r2(z0), r2(q.x), r2(q.z), el); } A(3.2, 1.35, el, { stun: va === 'b' ? 1.9 : 1.4, burn: 1, kb: .3 }, q.x, q.z); this.emit('bm', r2(q.x), r2(q.z), r2(3.2 * M.ar), el);
        if (va === 'a') { const r = 2.7 * M.ar, T = 4 * M.du; this.ar.push({ o: p.i, x: q.x, z: q.z, r, e: this.t + T, n: this.t + .4, dt: .5, m: .28 * M.dm * k, el, opt: { burn: 1, x: 1, M } }); this.emit('area', el === 'fogo' ? 'lava' : 'marca', r2(q.x), r2(q.z), r2(r), T, p.i, el); } });
    }
    if (i === 1) {
      const anel = (X, Z, r, n, t0, linha) => { this.at(t0, () => { this.emit('estacas', r2(X), r2(Z), r2(r * M.ar), n, r2(p.a), el, linha ? 1 : 0); A(r + .9, .9, el, { stun: .8, slow: 1 }, X, Z); }); this.at(t0 + .78, () => { this.emit('estacasB', r2(X), r2(Z), r2(r * M.ar), n, r2(p.a), el, linha ? 1 : 0); A(r + 1.3, 1.9, el, { stun: 1, kb: 1.1 }, X, Z); }); };
      if (va === 'b') { const a = p.a, X = p.x, Z = p.z; for (let n = 0; n < 5; n++) anel(X + S(a) * (2.2 + n * 2.3), Z + K(a) * (2.2 + n * 2.3), .9, 3, .16 + n * .09, 1); } else { anel(p.x, p.z, 2.7, 9, .18); if (va === 'a') anel(p.x, p.z, 5.2, 15, .5); }
    }
    if (i === 2) {
      const T = 9 * M.du, v = Math.round((p.c.hp * .3 + p.c.def * 2) * (p.c.k_lava ? 1.5 : 1) * (va ? .8 : 1) * k); p.sh = k < 1 ? p.sh + v : Math.max(p.sh, v); p.shT = Math.max(p.shT, this.t + T); this.emit('couraca', p.i, r2(T), el);
      if (k === 1) { this.buff(p, 'red', 12, T); if (va === 'a') p.eg = () => { this.emit('bm', r2(p.x), r2(p.z), r2(4.4 * M.ar), el); A(4.4, 2.6, el, { kb: 1.3, stun: .5, burn: 1 }, p.x, p.z); }; if (va === 'b') for (const q of Object.values(this.pl)) if (q.i !== p.i && !q.down && this.near(q, p.x, p.z, 9 * M.ar)) { q.sh = Math.max(q.sh, Math.round(v * .75)); q.shT = Math.max(q.shT, this.t + T); this.emit('couraca', q.i, r2(T), el); } }
      this.ar.push({ o: p.i, fo: 1, ex: p.ex, ez: p.ez, x: p.x, z: p.z, r: 2.3 * M.ar, e: this.t + T, n: this.t + .4, dt: .6, m: .2 * M.dm * k, el, opt: { burn: 1, kb: .1, M } });
    }
    if (i === 3) {
      const T = (14 + (p.c.k_anel ? 4 : 0)) * M.du, fixo = va === 'b', r = 4.2 * (fixo ? 1.4 : 1) * M.ar, X0 = p.x, Z0 = p.z, ex = p.ex || 0, ez = p.ez || 0; this.ar.push({ o: p.i, fo: fixo ? 0 : 1, ex, ez, x: X0, z: Z0, r, e: this.t + T, n: this.t + .35, dt: .7, m: .42 * M.dm * k, el, opt: { burn: 1, grave: 1, kb: 0, M } }); this.emit('area', fixo ? 'anelfogoF' : 'anelfogo', r2(X0), r2(Z0), r2(r), r2(T), p.i, el);
      if (va === 'a') for (let t = 1.2; t < T; t += 2) this.at(t, () => { if (p.down) return; const X = p.x, Z = p.z, L = [...this.mb.values()].filter(m => hyp(m.x - X, m.z - Z) < 8 * M.ar && (!m.d.calm || m.ag > this.t - 8)).sort((a, b) => hyp(a.x - X, a.z - Z) - hyp(b.x - X, b.z - Z)).slice(0, 3); for (const m of L) { const gx = m.x, gz = m.z; this.emit('jatoL', r2(gx), r2(gz), r2(1.9 * M.ar), el); this.at(.3, () => A(1.9, 1, el, { kb: .6, burn: 1, stun: .3 }, gx, gz)); } });
    }
    if (i === 4) {
      const a = p.a, X = p.x, Z = p.z, eco = k < 1, t = eco ? .3 : 2; if (!eco) { p.inv = Math.max(p.inv, this.t + 2.4); p.ca = this.t + 2.3; p.dashT = Math.max(p.dashT, this.t + 2.3); } this.emit('mayhem', p.i, r2(X), r2(Z), r2(a), r2(15 * M.ar), el, eco ? 1 : 0);
      this.at(t, () => { if (!eco && p.down) return; this.onda(p, X, Z, a, 15 * M.ar, .82, 8.6 * M.dm * k, el, { stun: 2, kb: 1.8 * M.kb, burn: 1, M }); this.area(p, X, Z, 4.5 * M.ar, 2 * M.dm * k, el, { stun: 1, kb: 1.4, M }); if (eco) return;
        p.hp = Math.max(1, Math.round(p.c.hp * .2)); p.may = this.t + MAY * M.du; const T = MAY * M.du; this.buff(p, 'reg', 7, T); this.buff(p, 'red', 45, T); this.buff(p, 'dmg', 25, T); this.buff(p, 'vatk', 22, T); p.vnT = 0; this.emit('mayon', p.i, r2(T)); });
    }
  },
};
