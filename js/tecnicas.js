// Peças de regra usadas pelas Técnicas e pelas runas. Entra no Sim como métodos.
import { NEU } from './runas.js';
import { solve } from './terrain.js';
import { SERVO, MOBS, MAXS, SLIVRE, forteS, tropa } from './data.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, N0 = NEU(), TAU = 6.2832;
export const TECN = {
  // Raio que salta: usado pela Corrente do Mago e pela queda do Falcão da Tempestade
  cadeia(p, M, k, x, z, N, m, el, from) {
    let tx = x, tz = z; const cx = from ? from.x : p.x, cz = from ? from.z : p.z, H = new Set(), pts = [[r2(cx), r2(cz)]];
    for (let n = 0; n < N; n++) { let b = null, bd = n ? 7 * M.ar : 5; for (const q of this.mb.values()) if (!H.has(q)) { const d = hyp(q.x - tx, q.z - tz) - q.d.r; if (d < bd && (n || hyp(q.x - cx, q.z - cz) < 14)) { bd = d; b = q; } } if (!b) break; H.add(b); pts.push([r2(b.x), r2(b.z)]); tx = b.x; tz = b.z; this.hit(p, b, m * Math.pow(.92, n) * M.dm * k, el, { stun: .35, M }); }
    if (pts.length < 2) pts.push([r2(x), r2(z)]); this.emit('chain', pts, el);
  },
  // Explosão de projétil: a bola de fogo pode deixar magma ou soltar brasas
  estoura(p, q, M) {
    this.emit('bm', r2(q.x), r2(q.z), r2(q.splash), q.el); if (q.back) return;
    if (q.va === 'a') { const r = q.splash * .85, T = 3.5 * M.du; this.ar.push({ o: p.i, x: q.x, z: q.z, r, e: this.t + T, n: this.t + .4, dt: .5, m: q.m * .16, el: q.el, opt: { burn: q.el === 'fogo', x: 1, M: { ...N0, el: M.el } } }); this.emit('area', q.el === 'fogo' ? 'lava' : 'marca', r2(q.x), r2(q.z), r2(r), T, p.i, q.el); }
    if (q.va === 'b') { const a0 = q.a + .5236; for (let j = 0; j < 6; j++) this.proj(p, 'orb', q.x, q.z, a0 + j * 1.0472, { sp: 8, l: .5, voo: 1, m: q.m * .5, r: .5, el: q.el, kb: .2, splash: 2 * M.ar, M: { ...N0, x: 1 } }); }
  },
  // Faíscas do Arco Voltaico
  faisca(p, m, mult, o) { const L = [...this.mb.values()].filter(b => b !== m && hyp(b.x - m.x, b.z - m.z) < 5.5 + b.d.r).sort((a, b) => hyp(a.x - m.x, a.z - m.z) - hyp(b.x - m.x, b.z - m.z)).slice(0, 2); for (const b of L) { this.emit('chain', [[r2(m.x), r2(m.z)], [r2(b.x), r2(b.z)]], 'raio'); this.hit(p, b, mult * .25, 'raio', { M: N0, ad: 1, x: 1, srv: o.srv, fr: .02 }); } },
  // Quem cai pela alma volta como esqueleto, por um tempo
  possui(p, m) { if ([...this.sv.values()].filter(s => s.o === p.i && s.fim).length >= 3) return; const conta = {}; for (const q of tropa(p.v)) conta[q] = (conta[q] || 0) + 1; for (const s of this.sv.values()) if (s.o === p.i && s.fim && !s.mq) conta[s.k] = (conta[s.k] || 0) + 1; const cabe = q => (conta[q] || 0) < MAXS; const k0 = SERVO[m.k] && !m.rk ? m.k : 'esq_g', k = !forteS(k0) && cabe(k0) ? k0 : SLIVRE.find(cabe); if (!k) return; const D = SERVO[k], q = solve({ x: m.x, z: m.z }, .4), i = 'v' + this.uid++, mh = Math.round(p.c.hp * D.hp * .7), M = { ...N0, ad: [] }; this.sv.set(i, { srv: 1, i, o: p.i, n: 5, k, D, ge: 0, r: Math.min(1.1, MOBS[k].r), x: q.x, z: q.z, a: p.a, mh, hp: mh, df: 8 + p.c.def, dm: D.d * .8 * (1 + (p.c.svd || 0) / 100), M, st: 0, tt: this.t, cd: this.t + .7, nasce: this.t + .45, inv: this.t + 1, tg: 0, ver: 0, down: 0, fu: 0, fim: this.t + 9 }); this.emit('ergue', r2(q.x), r2(q.z), '', 0); },
  // Armadilha do Arqueiro
  armadilha(p, x, z, M, k, el, r, T, m) { this.ar.push({ o: p.i, x, z, r: r * M.ar, e: this.t + T, n: this.t + .3, dt: .5, m: m * M.dm * k, el, opt: { slow: 1.2, root: 1, M } }); this.emit('area', 'trap', r2(x), r2(z), r2(r * M.ar), T, p.i, el); },
  // Marca o caminho entre dois pontos
  trilha(p, x, z, a, L, passo, M, el, r, T, m) { for (let d = passo / 2; d < L; d += passo) this.mark(p, x + S(a) * d, z + K(a) * d, M, el, r, T, m); },
  // Locomotiva: linha reta que atropela
  linhaTrem(p, X, Z, a, M, k, el, L = 28) { const s = S(a), c = K(a), H = new Set(); this.emit('trem', r2(X), r2(Z), r2(a), L, r2(M.ar), el); for (let n = 0; n < L / 2; n++) this.at(.5 + n * .07, () => this.area(p, X + s * (2 + n * 2), Z + c * (2 + n * 2), 2.2 * M.ar, 4.4 * M.dm * k, el, { kb: 2.4 * M.kb, stun: 1, once: H, burn: el === 'fogo', M })); },
};
