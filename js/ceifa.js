// Regras da Reaper Queen: foice que sangra e envenena, almas acumuladas e o Golem Carniceiro. Entra no Sim como métodos.
import { ALMAS } from './data.js';
import { solve } from './terrain.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, TAU = 6.2832, adiff = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
export const CDG = [2.2, 2.6, 3]; // recargas dos três golpes do golem
export const CEIFA = {
  colheAlma(p, n) { const a = p.alm || 0; p.alm = Math.min(ALMAS, a + n); if (p.alm > a) this.emit('almaG', p.i, p.alm); },
  // Gasta almas e devolve o quanto o golpe fica mais forte: 10% por alma. O Eco repete o mesmo gasto, sem gastar de novo
  gastaAlma(p, n, k) { if (k === 1) { const u = Math.min(n, p.alm || 0); p.alm = (p.alm || 0) - u; p.almU = u; if (u && p.c.k_manto) this.heal(p, p.c.hp * .012 * u); } return p.almU || 0; },
  foiceB(p, cb, k, M) {
    const fim = cb === 2; this.at(fim ? .2 : .12, () => {
      if (p.down) return; const n = this.cone(p, (fim ? 3.7 : 3.2) * M.ar, fim ? 2.2 : 1.3, [.86, .94, 1.5][cb] * M.dm * k, M.el || 'fis', { kb: (fim ? .9 : .25) * M.kb, M, sang: .1, pec: .055 });
      if (n && k === 1) this.colheAlma(p, fim ? 2 + (p.c.k_fome ? 2 : 0) : 1);
    });
  },
  // Quem está por um fio pode ser ceifado de uma vez
  sentencia(p, x, z, r, w, a) { for (const m of [...this.mb.values()]) { const dx = m.x - x, dz = m.z - z, d = hyp(dx, dz); if (m.imune || m.d.still || m.hp <= 0 || m.hp > m.mh * .1 || d > r + m.d.r || (d > m.d.r + .7 && adiff(Math.atan2(dx, dz), a) > w) || Math.random() >= .05) continue; this.emit('ceifado', p.i, r2(m.x), r2(m.z), m.d.r); this.emit('dmg', m.i, r2(m.x), r2(m.z), Math.ceil(m.hp), 1, 'alma', 'Ceifado', p.i); m.by.add(p.i); m.hp = 0; this.kill(m); this.colheAlma(p, 3); } },
  castReaper(p, i, x, z, k, M, el, A, sh) {
    const va = M.va, u = this.gastaAlma(p, [3, 6, 4, 4, 0][i], k), f = 1 + .1 * u;
    if (i === 0) {
      if (k === 1) { p.budget += 9; p.inv = Math.max(p.inv, this.t + .34); } const sx = p.x, sz = p.z, a = p.a, s = S(a), c = K(a), H = new Set(), o = { kb: .3, sang: .12, pec: .06 };
      for (let n = 1; n <= 4; n++) this.at(n * .055, () => A(1.8, 2.1 * f, el, { ...o, once: H }, sx + s * n * 1.7, sz + c * n * 1.7));
      if (va === 'a') { const H2 = new Set(); this.at(.42, () => this.emit('reflexo', p.i, r2(sx), r2(sz), r2(a), el)); for (let n = 1; n <= 4; n++) this.at(.45 + n * .055, () => A(1.8, 1.26 * f, el, { ...o, once: H2 }, sx + s * n * 1.7, sz + c * n * 1.7)); }
      if (va === 'b') this.at(.2, () => this.trilha(p, sx, sz, a, 7, 2.3, M, 'veneno', 1.4, 3, .34));
    }
    if (i === 1) this.at(.2, () => {
      let n = 4 + u, m = .92, o = {}; if (va === 'a') m = .5; if (va === 'b') { n = Math.ceil(n / 2); m *= 2.3; o = { pc: 1, r: .7 }; } const M2 = va === 'a' ? { ...M, orb: 1 } : M;
      for (let j = 0; j < n; j++) this.at(j * .045, () => { if (!p.down) this.shoot(p, 'fatuo', va === 'a' ? p.a + j / n * TAU : p.a + (j - (n - 1) / 2) * .24, { el, sp: 12.5 + (j % 3), l: 1.5, r: .48, home: 1, kb: .2, ...o, m: m * k }, M2); });
    });
    if (i === 2) {
      const a = p.a, w = va === 'b' ? 3.2 : 1.35, R = 4.6 * M.ar, corta = (g, X, Z) => { const q = { i: p.i, x: X, z: Z, a }; this.cone(q, R, w, 2.8 * f * g * M.dm * k, el, { kb: .7 * M.kb, M, sang: .14, pec: .06, stun: .25, fx: X, fz: Z }); this.sentencia(p, X, Z, R, w, a); };
      this.at(.34, () => { if (!p.down) corta(1, p.x, p.z); }); if (va === 'a') { this.at(.52, () => this.emit('foice2', p.i, el, r2(M.ar))); this.at(.78, () => { if (!p.down) corta(.6, p.x, p.z); }); }
    }
    if (i === 3) {
      const segue = va === 'b', T = 4 * M.du, r = 3.9 * (segue ? .85 : 1) * M.ar, n = Math.round(T / .5), X = () => segue ? p.x : x, Z = () => segue ? p.z : z; this.emit('area', segue ? 'manto' : 'colheita', r2(X()), r2(Z()), r2(r), r2(T), p.i, el);
      for (let j = 0; j < n; j++) this.at(.35 + j * .5, () => { const cx = X(), cz = Z(), L = [...this.mb.values()].filter(m => hyp(m.x - cx, m.z - cz) < r + m.d.r * .8 && !m.imune); this.area(p, cx, cz, r, .46 * f * M.dm * k, el, { slow: 1.2, root: 1, M, pec: .05, kb: 0 }); if (L.length && !p.down) { this.heal(p, p.c.hp * .009 * Math.min(5, L.length) * k * (va === 'a' ? .7 : 1)); if (j % 2) this.emit('dreno', p.i, L.slice(0, 5).map(m => [r2(m.x), r2(m.z)]), el); } });
      if (va === 'a') this.at(.35 + n * .5, () => { this.pull(x, z, r + 2, 2.2); A(4.2, 2.4 * f, el, { stun: .7, kb: -.3 }); this.emit('morde2', r2(x), r2(z), r2(4.2 * M.ar), el); });
    }
    if (i === 4) {
      if (k < 1) { this.emit('golemS', r2(p.x + S(p.a) * 2), r2(p.z + K(p.a) * 2), r2(4 * M.ar), el); return this.at(.35, () => A(4, 9, el, { stun: 1, kb: 1.4 }, p.x + S(p.a) * 2, p.z + K(p.a) * 2)); }
      const T = (7 + (p.c.k_abutre ? 3 : 0)) * M.du; p.gol = this.t + .7 + T; p.golT = T + .7; p.gcd = [0, 0, 0]; p.gcb = 0; p.inv = Math.max(p.inv, this.t + 1); p.ca = this.t + .75; this.buff(p, 'red', 45, T + .7); this.buff(p, 'vel', 18, T + .7); this.emit('golem', p.i, 1, r2(T + .7)); this.at(.5, () => A(4.2, 2.6, el, { stun: 1, kb: 1.4 }, p.x, p.z));
    }
  },
  // ---------- montada no golem: o clique e as teclas 1, 2 e 3 são dele ----------
  golBate(p, a) {
    if (this.t < p.ca) return; p.ca = this.t + .46; const cb = p.gcb = ((p.gcb ?? 2) + 1) % 3, M = p.M[4], el = M.el || 'veneno'; this.emit('golbate', p.i, cb, r2(p.a), el);
    this.at(.2, () => { if (!(p.gol > this.t)) return; const X = p.x + S(p.a) * 2.4, Z = p.z + K(p.a) * 2.4; this.area(p, X, Z, (cb === 2 ? 3.1 : 2.4) * M.ar, (cb === 2 ? 3.2 : 2.1) * M.dm, el, { kb: cb === 2 ? 1.3 : .4, stun: cb === 2 ? .5 : 0, sang: cb ? 0 : .12, pec: .06, M }); });
  },
  golSk(p, a) {
    const i = a.i | 0; if (i < 0 || i > 2 || this.t < p.gcd[i] || this.t < p.ca - .2) return; p.gcd[i] = this.t + CDG[i]; p.ca = this.t + .5; const M = p.M[4], el = M.el || 'veneno', A = (X, Z, r, m, o) => this.area(p, X, Z, r * M.ar, m * M.dm, el, { ...o, M }), an = p.a, s = S(an), c = K(an);
    if (i === 0) { const d = Math.min(8, Math.max(3, Number.isFinite(a.x) && Number.isFinite(a.z) ? hyp(a.x - p.x, a.z - p.z) : 6)), q = solve({ x: p.x + s * d, z: p.z + c * d }, .5); p.budget += 12; p.inv = Math.max(p.inv, this.t + .5); this.emit('golsk', p.i, 0, r2(an), r2(q.x), r2(q.z), el); this.at(.5, () => { if (p.gol > this.t - .6) A(p.x, p.z, 3.9, 4, { stun: 1.3, kb: .8, sang: .12 }); }); }
    if (i === 1) { this.emit('golsk', p.i, 1, r2(an), r2(p.x + s * 5), r2(p.z + c * 5), el); const x = p.x, z = p.z; for (let n = 0; n < 3; n++) this.at(.28 + n * .16, () => { const q = { i: p.i, x, z, a: an }; this.cone(q, 7.5 * M.ar, .55, 1.25 * M.dm, el, { M, pec: .1, slow: 1.5, fx: x, fz: z }); }); this.at(.5, () => { const X = x + s * 4.8, Z = z + c * 4.8, r = 2.6 * M.ar; this.ar.push({ o: p.i, x: X, z: Z, r, e: this.t + 4, n: this.t + .2, dt: .5, m: .42 * M.dm, el, opt: { x: 1, pec: .06, slow: .8, M } }); this.emit('area', 'marca', r2(X), r2(Z), r2(r), 4, p.i, el); }); }
    if (i === 2) { this.emit('golsk', p.i, 2, r2(an), r2(p.x), r2(p.z), el); for (let n = 0; n < 3; n++) this.at(.2 + n * .2, () => { if (p.gol > this.t - .6) A(p.x, p.z, 4.3, 1.6, { kb: n === 2 ? 1.8 : .2, sang: .06 }); }); }
  },
  golFim(p) { p.gol = 0; this.emit('golem', p.i, 0, 0); if (p.down) return; const M = p.M[4], el = M.el || 'veneno'; p.inv = Math.max(p.inv, this.t + .6); this.area(p, p.x, p.z, 4.4 * M.ar, 3.4 * M.dm, el, { kb: 1.6, stun: .5, pec: .08, M }); this.emit('bm', r2(p.x), r2(p.z), r2(4.4 * M.ar), el); this.emit('servocai', 'golem', r2(p.x), r2(p.z), 1); },
};
