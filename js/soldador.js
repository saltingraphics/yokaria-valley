// Regras da Welding Foreman, a ascensão da Engenheira: parafusadeira, cama elástica, Bastiões que seguem a jornada inteira e o lança-chamas que cai do céu.
// Entra no Sim como métodos. Os Bastiões moram com as outras máquinas (this.sv, mq: 'bast'), mas não têm prazo: só saem de cena quando a vida acaba.
import { solve } from './terrain.js'; import { area } from './areas.js'; import { NEU } from './runas.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, N0 = NEU();
export const BAST = { hp: 1.7, R: 10, segue: 3.4 }, LANCA = { T: 7, R: 6.5, chao: 4 }, FROTA = p => (p.c.k_frota ? 3 : 1) + (p.c.basx || 0);
export const SOLDA = {
  bastioes(p) { return [...this.sv.values()].filter(s => s.o === p.i && s.mq === 'bast'); },
  // ---------- golpe básico: parafusos, ou fogo enquanto o lança-chamas estiver na mão ----------
  parafusa(p, cb, k, M) {
    if (p.lc > this.t) return this.labareda(p, k, M);
    this.at(.07, () => { if (!p.down) this.shoot(p, 'paraf', p.a, { sp: 27, l: .5, m: (cb === 2 ? 1.5 : 1.05) * k, r: .4, el: 'fis', kb: cb === 2 ? .5 : .15 }, M); });
  },
  labareda(p, k, M) {
    this.at(.05, () => { if (p.down) return; const R = LANCA.R * Math.sqrt(M.ar), el = p.lcE || 'fogo', o = { M: { ...M, el: '' }, burn: el === 'fogo', kb: .1 }; this.cone(p, R, .42, .95 * p.lcD * k, el, o);
      if (this.t > (p.lcN || 0)) { p.lcN = this.t + .28; const d = Math.min(R, p.lcX || 5), x = p.x + S(p.a) * d, z = p.z + K(p.a) * d; this.brasa(p, x, z, 1.7 * M.ar, .3 * p.lcD * k, el); if (d > 3.4) this.brasa(p, p.x + S(p.a) * d * .5, p.z + K(p.a) * d * .5, 1.3 * M.ar, .3 * p.lcD * k, el); } });
  },
  // Chão que segue queimando. Uma brasa nova em cima de outra só renova a velha, para o dano não empilhar sem fim
  brasa(p, x, z, r, m, el) {
    const a = this.ar.find(a => a.brs && a.o === p.i && a.el === el && hyp(a.x - x, a.z - z) < 1.1); if (a) { if (a.e < this.t + LANCA.chao - 1) { a.e = this.t + LANCA.chao; this.emit('area', 'brasa', r2(a.x), r2(a.z), r2(a.r), LANCA.chao, p.i, el); } return; }
    this.ar.push({ o: p.i, brs: 1, x, z, r, e: this.t + LANCA.chao, n: this.t + .3, dt: .5, m, el, opt: { burn: el === 'fogo', M: N0, x: 1 } }); this.emit('area', 'brasa', r2(x), r2(z), r2(r), LANCA.chao, p.i, el);
  },
  // ---------- Bastião ----------
  poeBast(p, x, z, k, M, A, el, vida = 1) {
    const q = solve({ x, z }, .8), va = M.va, s = this.monta(p, 'bast', q.x, q.z, M, A, el, { hp: BAST.hp * (va === 'b' && M.i === 1 ? 1.5 : 1), T: 1, nasce: .6, D: { mv: M.i === 1 ? va : '' }, x: { kk: k * (va === 'b' && M.i === 1 ? .8 : 1), r: .95, gr: this.t + 2.5, sh: 0, shT: 0, pr: 0, fer: -9 } });
    s.fim = 1e9; s.df = 22 + p.c.def * 1.25; s.hp = Math.round(s.mh * vida); s.inv = this.t + 1; return s;
  },
  caiBast(s) { const p = this.pl[s.o]; this.sv.delete(s.i); this.emit('mqboom', 'bast', r2(s.x), r2(s.z), 2.6, 'fogo', 0); if (p) { p.sucata = Math.min(FROTA(p), (p.sucata || 0) + 1); this.area(p, s.x, s.z, 2.6, 1.2, 'fogo', { kb: 1, x: 1, srv: 1, M: N0 }); this.tell(p, 'msg', 'Um Bastião caiu. Reagrupar a Frota ergue ele de novo.'); } },
  bast(p, s, dt) {
    const T = this.t, L = this.bastioes(p), n = Math.max(0, L.indexOf(s)), pr = s.pr > T, vz = pr ? 1 + s.prF : 1, vai = v => { s.x += S(s.a) * v * vz * dt; s.z += K(s.a) * v * vz * dt; solve(s, .7); };
    if (pr) s.hp = Math.max(1, s.hp - s.mh * s.prV * dt); else if (T - s.fer > 6) s.hp = Math.min(s.mh, s.hp + s.mh * .02 * dt); if (s.sh > 0 && T > s.shT) s.sh = 0;
    const dp = hyp(p.x - s.x, p.z - s.z), lug = L.length > 1 ? (n - (L.length - 1) / 2) * 1.05 : .7, px = p.x - S(p.a + lug) * 2.9, pz = p.z - K(p.a + lug) * 2.9;
    if (area(p.x) !== area(s.x) || dp > 22) { const q = solve({ x: px, z: pz }, .7); s.x = q.x; s.z = q.z; s.tg = 0; this.emit('fx', 'warp', r2(s.x), r2(s.z)); return; }
    if (T > s.ver) { s.ver = T + .25; const m = p.down || p.ride ? null : this.mira(p, s.x, s.z, 12); s.tg = m && hyp(m.x - p.x, m.z - p.z) < 15 ? m.i : 0; s.st0 = s.tg ? s.st0 || T : 0; } const m = this.mb.get(s.tg);
    if (!m) { s.st = 0; const d = hyp(px - s.x, pz - s.z); if (d > 1.3) { s.a = Math.atan2(px - s.x, pz - s.z); vai(Math.min(p.ride ? 13 : 8, 1.6 + d * 1.5)); } else s.a += Math.atan2(S(p.a - s.a), K(p.a - s.a)) * Math.min(1, dt * 3); return; }
    s.a = Math.atan2(m.x - s.x, m.z - s.z); const d = hyp(m.x - s.x, m.z - s.z) - m.d.r; for (const o of L) if (o !== s) { const dx = s.x - o.x, dz = s.z - o.z, l = hyp(dx, dz) || 1; if (l < 1.9) { s.x += dx / l * dt * 2; s.z += dz / l * dt * 2; } } if (d > 6.5) vai(4.4); if (d > BAST.R || T < s.st0 + .4) { s.st = d > BAST.R ? 0 : 1; return; } s.st = 2;
    const F = s.f * s.M0.dm * s.kk * vz, el = s.el === 'fogo' ? 'fis' : s.el, va = s.D.mv;
    if (T > s.cd && this.balas(s.M)) { s.cd = T + .36 / vz; s.dm = .42 * F * (va === 'a' ? .7 : 1); s.D = { ...s.D, pj: 'bala', sv: 30, l: .42, pc: 1, el, kb: .1 }; this.golpeS(p, s, m); }
    if (T > s.cd) { s.cd = T + .18 / vz; const Q = [...this.mb.values()].filter(b => { const X = b.x - s.x, Z = b.z - s.z, u = X * S(s.a) + Z * K(s.a); return u > -.3 && u < BAST.R + 1.5 && Math.abs(X * K(s.a) - Z * S(s.a)) < .8 * s.M0.ar + b.d.r * .7; }).sort((a, b) => hyp(a.x - s.x, a.z - s.z) - hyp(b.x - s.x, b.z - s.z)).slice(0, 4); Q.forEach((b, j) => this.mb.has(b.i) && this.hit(p, b, .21 * F * (va === 'a' ? .7 : 1) * Math.pow(.8, j), el, { kb: .08, srv: 1, M: s.M, fx: s.x, fz: s.z })); }
    // Morteiro do outro braço
    if (T > s.gr) { s.gr = T + (va === 'a' ? 2.1 : 4.2) / vz; const X = m.x, Z = m.z, r = 2.2 * s.M0.ar; this.emit('bombinha', s.i, r2(X), r2(Z), .6, 'fogo', r2(r)); this.at(.6, () => { if (this.pl[p.i]) this.area(p, X, Z, r, 1.5 * F, 'fogo', { kb: .5, burn: 1, srv: 1, M: s.M }); }); }
  },
};
