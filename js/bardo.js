// Regras do Bardo: cinco instrumentos, bênçãos para o grupo e o livro secreto que carrega a suprema. Entra no Sim como métodos.
import { NOTAS } from './data.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, TAU = 6.2832, adiff = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
// Bênçãos que as pétalas de Yggdrasil podem trazer: [buff, força]
export const BENCAO = [['vel', 28], ['vatk', 26], ['dmg', 24], ['red', 22], ['reg', 2.2], ['cd', 26], ['crit', 18], ['ven', 1]];
export const BARDO = {
  // Quem ouve a música: heróis de pé dentro do alcance
  plateia(p, x, z, r, eu = 1) { return Object.values(this.pl).filter(q => !q.down && (eu || q !== p) && hyp(q.x - x, q.z - z) < r); },
  bencao(p, q, k, v, s) { this.buff(q, k, k === 'ven' ? v : r2(v * (p.c.k_coro ? 1.4 : 1)), s); },
  // Cada música escreve no livro; ele cheio é a suprema carregada
  escreve(p, n = 1) { n += (p.c.k_ouvido ? 1 : 0) + (p.c.notas || 0); const a = p.en; p.en = Math.min(100, p.en + n * 100 / NOTAS * (1 + (p.c.ult || 0) / 100)); if (p.en > 99.9) p.en = 100; if (p.en > a) this.emit('livro', p.i, Math.round(p.en * NOTAS / 100), p.en >= 100 ? 1 : 0); },
  dedilha(p, cb, k, M) { this.at(cb === 2 ? .17 : .12, () => { if (p.down) return; for (const d of cb === 2 ? [-.13, .13] : [0]) this.shoot(p, 'notinha', p.a + d, { sp: 17, l: .85, m: (cb === 2 ? .68 : .92) * k, r: .42, el: 'luz', home: 1, kb: .3 }, M); }); },
  castBardo(p, i, x, z, k, M, el, A, sh) {
    const va = M.va; if (i < 4 && k === 1) this.escreve(p);
    if (i === 0) {
      const M2 = p.c.k_bis ? { ...M, chain: M.chain + 1 } : M, grp = new Map(), toca = t0 => { for (let n = 0; n < 7; n++) this.at(t0 + n * .05, () => { if (!p.down) this.shoot(p, 'nota', p.a + (n - 3) * .085, { el, sp: 20, l: .72, m: .62 * k, r: .5, kb: .3, grp, lim: 5, fr: 0 }, M2); });
        this.at(t0 + .15, () => { for (const q of this.plateia(p, p.x, p.z, 14, 0)) if (hyp(q.x - p.x, q.z - p.z) < 1.6 || adiff(Math.atan2(q.x - p.x, q.z - p.z), p.a) < .55) { this.bencao(p, q, 'dmg', 14, 6); this.emit('bencao', q.i, 'dmg'); } }); };
      toca(.16); if (va === 'a') this.at(.3, () => grp.clear()), toca(.56);
      if (va === 'b') { const a = p.a, d = Math.min(12, Math.max(5, hyp(x - p.x, z - p.z))), X = p.x + S(a) * d, Z = p.z + K(a) * d; this.at(.75, () => { const r = 2.6 * M.ar, T = 3.5 * M.du; this.emit('area', 'pauta', r2(X), r2(Z), r2(r), r2(T), p.i, el); for (let t = .2; t < T; t += .5) this.at(t, () => { this.area(p, X, Z, r, .34 * M.dm * k, el, { slow: .5, M }); for (const q of this.plateia(p, X, Z, r)) this.heal(q, q.c.hp * .015); }); }); }
    }
    if (i === 1) {
      const fixo = va === 'b', T = 6 * M.du * (fixo ? 1.5 : 1), R = 4.7 * (fixo ? 1.3 : 1), X0 = p.x, Z0 = p.z, n = Math.round(T / .75), pulso = (f, m, t) => this.at(t, () => { if (p.down && !fixo) return; const X = fixo ? X0 : p.x, Z = fixo ? Z0 : p.z; A(R * f, m, el, { kb: .35 }, X, Z); this.emit('pulso', r2(X), r2(Z), r2(R * f * M.ar), el); if (k === 1) for (const q of this.plateia(p, X, Z, R * f * M.ar + .6)) { this.bencao(p, q, 'red', 12, 2); this.bencao(p, q, 'vatk', 12, 2); this.bencao(p, q, 'vel', 12, 2); } });
      this.emit('area', fixo ? 'alaudeF' : 'alaude', r2(p.x), r2(p.z), r2(R * M.ar), r2(T), p.i, el); for (let j = 0; j < n; j++) { pulso(1, .62, .25 + j * .75); if (va === 'a') pulso(1.4, .31, .62 + j * .75); }
    }
    if (i === 2) this.at(.3, () => {
      const solta = (X, Z, a, kd, o) => this.shoot({ i: p.i, x: X, z: Z }, kd, a, { el, pierce: 1, kb: 1.3, fr: 0, ...o, m: o.m * k }, M), s = S(p.a), c = K(p.a);
      if (va === 'a') return void solta(p.x - s * 2, p.z - c * 2, p.a, 'javaliG', { sp: 14, l: 1.35, m: 4.6, r: 2.1, stun: 1.1, kb: 2.2 });
      const grp = new Map(); if (va === 'b') { for (let n = 0; n < 8; n++) { const a = n / 8 * TAU; solta(x + S(a) * 8.5, z + K(a) * 8.5, a + Math.PI, 'javali', { sp: 13, l: 1, m: .95, r: .95, grp, lim: 4, kb: .2 }); } for (let t = .1; t < .7; t += .1) this.at(t, () => this.pull(x, z, 7.5 * M.ar, .7)); return; }
      for (let n = 0; n < 7; n++) { const o = (n - 3) * .95, b = 1.2 + (n % 2) * 1.3 + Math.abs(n - 3) * .4; solta(p.x + c * o - s * b, p.z - s * o - c * b, p.a, 'javali', { sp: 14.5, l: 1.15, m: 1.05, r: .85, grp, lim: 3, stun: .25 }); }
    });
    if (i === 3) {
      const T = 6 * M.du * (va === 'a' ? .75 : 1); this.emit('borb', p.i, r2(T), el, 1); const da = (q, f, v) => { this.bencao(p, q, 'vel', v, T); this.bencao(p, q, 'reg', 3 * f, T); };
      if (k === 1) { da(p, 1, va === 'b' ? 31 : 45); this.buff(p, 'ven', 1, T); if (va === 'b') for (const q of this.plateia(p, p.x, p.z, 12, 0)) { da(q, .5, 22); this.emit('borb', q.i, r2(T), el, 0); } }
      if (va === 'a') this.at(T, () => { if (p.down) return; A(4.6, 2.6, el, { kb: .8 }, p.x, p.z); this.emit('poeira', r2(p.x), r2(p.z), r2(4.6 * M.ar), el); });
    }
    if (i === 4) {
      const NB = p.c.k_final ? 6 : 4, T = 8 * M.du, R = 8 * M.ar, L = [...BENCAO], bs = []; while (bs.length < NB) bs.push(L.splice(Math.random() * L.length | 0, 1)[0]); this.emit('ygg', r2(x), r2(z), r2(R), r2(T), el, bs.map(b => b[0]).join('.'), k < 1 ? 1 : 0);
      this.at(1, () => { A(8, 3, el, { stun: 1.2, kb: 1.6 }); }); for (let t = 1.5; t < T + 1; t += .5) this.at(t, () => this.area(p, x, z, R, .56 * M.dm * k, el, { M, kb: 0 }));
      if (k === 1) for (let t = 1.2, n = 0; t < T + 1; t += .4, n++) this.at(t, () => { const u = Math.min(NB, 1 + (n >> 1)); for (const q of this.plateia(p, x, z, R)) { q.yg = q.yg && q.yg.t > this.t ? q.yg : { n: 0 }; q.yg.t = this.t + 6; for (let j = 0; j < u; j++) this.bencao(p, q, bs[j][0], bs[j][1], 6); if (q.yg.n < u) { this.emit('bencao', q.i, bs[u - 1][0]); q.yg.n = u; } } });
    }
  },
};
