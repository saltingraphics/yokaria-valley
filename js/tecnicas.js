// Peças de regra usadas pelas Técnicas e pelas runas. Entra no Sim como métodos.
import { NEU } from './runas.js';
import { solve } from './terrain.js';
import { SERVO, MOBS } from './data.js';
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
    if (q.va === 'b') { const a0 = Math.random() * TAU; for (let j = 0; j < 6; j++) this.proj(p, 'orb', q.x, q.z, a0 + j * 1.0472, { sp: 11, l: .42, m: q.m * .32, r: .5, el: q.el, kb: .2, splash: 1.1, M: { ...N0, x: 1 } }); }
  },
  // Faíscas do Arco Voltaico
  faisca(p, m, mult, o) { const L = [...this.mb.values()].filter(b => b !== m && hyp(b.x - m.x, b.z - m.z) < 5.5 + b.d.r).sort((a, b) => hyp(a.x - m.x, a.z - m.z) - hyp(b.x - m.x, b.z - m.z)).slice(0, 2); for (const b of L) { this.emit('chain', [[r2(m.x), r2(m.z)], [r2(b.x), r2(b.z)]], 'raio'); this.hit(p, b, mult * .25, 'raio', { M: N0, ad: 1, x: 1, srv: o.srv, fr: .02 }); } },
  // Quem cai pela alma volta como esqueleto, por um tempo
  possui(p, m) { if ([...this.sv.values()].filter(s => s.o === p.i && s.fim).length >= 3) return; const k0 = SERVO[m.k] && !m.rk ? m.k : 'esq_g', D = SERVO[k0].f < 3 ? SERVO[k0] : SERVO.esq_g, k = D === SERVO[k0] ? k0 : 'esq_g', q = solve({ x: m.x, z: m.z }, .4), i = 'v' + this.uid++, mh = Math.round(p.c.hp * D.hp * .7), M = { ...N0, ad: [] }; this.sv.set(i, { srv: 1, i, o: p.i, n: 5, k, D, ge: 0, r: Math.min(1.1, MOBS[k].r), x: q.x, z: q.z, a: p.a, mh, hp: mh, df: 8 + p.c.def, dm: D.d * .8 * (1 + (p.c.svd || 0) / 100), M, st: 0, tt: this.t, cd: this.t + .7, nasce: this.t + .45, inv: this.t + 1, tg: 0, ver: 0, down: 0, fu: 0, fim: this.t + 9 }); this.emit('ergue', r2(q.x), r2(q.z), '', 0); },
  // Armadilha do Arqueiro
  armadilha(p, x, z, M, k, el, r, T, m) { this.ar.push({ o: p.i, x, z, r: r * M.ar, e: this.t + T, n: this.t + .3, dt: .5, m: m * M.dm * k, el, opt: { slow: 1.2, root: 1, M } }); this.emit('area', 'trap', r2(x), r2(z), r2(r * M.ar), T, p.i, el); },
  // Marca o caminho entre dois pontos
  trilha(p, x, z, a, L, passo, M, el, r, T, m) { for (let d = passo / 2; d < L; d += passo) this.mark(p, x + S(a) * d, z + K(a) * d, M, el, r, T, m); },
  // Locomotiva: linha reta que atropela
  linhaTrem(p, X, Z, a, M, k, el, L = 28) { const s = S(a), c = K(a), H = new Set(); this.emit('trem', r2(X), r2(Z), r2(a), L, r2(M.ar), el); for (let n = 0; n < L / 2; n++) this.at(.5 + n * .07, () => this.area(p, X + s * (2 + n * 2), Z + c * (2 + n * 2), 2.2 * M.ar, 4.4 * M.dm * k, el, { kb: 2.4 * M.kb, stun: 1, once: H, burn: el === 'fogo', M })); },
  // ---------- suprema do Necromante: a foice gira, arranca almas e a caveira cresce até morder ----------
  ceifador(p, x, z, k, M, el) {
    const T = 5 * M.du, r = 6.2 * M.ar, n = Math.round(T / .45); let almas = 0; this.emit('area', 'ceifador', r2(x), r2(z), r2(r), r2(T), p.i, el);
    if (k === 1) this.at(.35, () => { if (p.down) return; if (![...this.sv.values()].some(s => s.o === p.i)) this.levanta(p, p.M[1]); for (const s of this.sv.values()) if (s.o === p.i) { s.hp = s.mh; s.fu = this.t + T + 1; } });
    for (let i = 0; i < n; i++) this.at(.6 + i * .45, () => {
      this.pull(x, z, r + 1.5, .35); const L = [...this.mb.values()].filter(m => hyp(m.x - x, m.z - z) < r + m.d.r * .8 && !m.imune && (!m.d.calm || m.ag > this.t - 9 || 1)); this.area(p, x, z, r, .6 * M.dm * k, el, { slow: .7, M, kb: 0 });
      if (!L.length) return; almas = Math.min(24, almas + L.reduce((s, m) => s + (m.d.boss || m.d.elite || m.rk ? 2 : 1), 0)); if (!p.down) this.heal(p, p.c.hp * .006 * Math.min(6, L.length) * k); this.emit('rouba', r2(x), r2(z), L.slice(0, 8).map(m => [r2(m.x), r2(m.z)]), almas, el);
    });
    this.at(.6 + T, () => { this.area(p, x, z, 8 * M.ar, (3 + almas * .12) * M.dm * k, el, { stun: 1.4, kb: 2.2 * M.kb, M }); this.emit('caveirao', r2(x), r2(z), almas, r2(8 * M.ar), el); });
  },
};
