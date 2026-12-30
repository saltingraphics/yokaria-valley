// Banco de efeitos: cada som é esculpido uma vez, em camadas (estalo, corpo, cauda e sala), e tocado como gravação.
// Tudo em conta própria: ressonadores de metal, madeira, vidro e couro, corda dedilhada, sopro filtrado e saturação.
let SR = 44100; const PI2 = Math.PI * 2, S = Math.sin, ex = Math.exp; let sd = 7; const r = (a = 1, b) => { sd = (sd * 16807) % 2147483647; const q = (sd - 1) / 2147483646; return b === undefined ? q * a : a + q * (b - a); };
class Fita {
  constructor(d) { this.n = Math.ceil(d * SR); this.L = new Float32Array(this.n); this.R = new Float32Array(this.n); }
  // lança a amostra com posição entre as caixas
  _p(pan = 0) { return [Math.cos((pan + 1) * Math.PI / 4), S((pan + 1) * Math.PI / 4)]; }
  // sopro: ruído por um filtro que passeia. env: subida a, queda com curva c
  ar(t, d, v, f, o = {}) { const i0 = t * SR | 0, n = Math.min(this.n - i0, d * SR | 0), a = Math.max(1, (o.a ?? .003) * SR), q = 1 / (o.q || .8), to = o.to || f, m = o.m || 0, [pl, pr] = this._p(o.pan), w = o.w || 0; let lo = 0, bd = 0, lo2 = 0, bd2 = 0; for (let i = 0; i < n; i++) { const u = i / n, k = o.arco ? S(Math.min(1, u) * Math.PI) : u; const F = m ? (u < .5 ? f * (m / f) ** (u * 2) : m * (to / m) ** (u * 2 - 1)) : f * (to / f) ** (o.arco ? u : k), g = Math.min(1.2, .96*(Math.sqrt(q*q+4)-q), 2 * S(Math.PI * Math.min(F, SR * .22) / SR)), x = r(-1, 1), y = w ? r(-1, 1) : x, e = o.sino ? S(u * Math.PI) ** (o.c || 1.5) : Math.min(1, i / a) * (1 - u) ** (o.c || 3); lo += g * bd; const hi = x - lo - q * bd; bd += g * hi; const s = (o.ty === 'lp' ? lo : o.ty === 'hp' ? hi : bd * q) * e * v; let s2 = s; if (w) { lo2 += g * bd2; const h2 = y - lo2 - q * bd2; bd2 += g * h2; s2 = (o.ty === 'lp' ? lo2 : o.ty === 'hp' ? h2 : bd2 * q) * e * v; } this.L[i0 + i] += s * pl * 1.2; this.R[i0 + i] += s2 * pr * 1.2; } return this; }
  // tom que desliza; fm dá corpo metálico ou voz, h soma harmônicos
  tom(t, d, v, f, o = {}) { const i0 = t * SR | 0, n = Math.min(this.n - i0, d * SR | 0), a = Math.max(1, (o.a ?? .002) * SR), to = o.to || f, [pl, pr] = this._p(o.pan), h = o.h || 0, fm = o.fm || 0, ra = o.ra || 2, gl = o.gl || 1; let p = r(o.fase ?? 0), q = 0; for (let i = 0; i < n; i++) { const u = i / n, F = f * (to / f) ** (1 - (1 - u) ** gl) * (1 + (o.vib || 0) * S(PI2 * (o.vf || 5.5) * i / SR) * Math.min(1, u * 3)); p += F / SR; q += F * ra / SR; const e = o.sino ? S(u * Math.PI) ** (o.c || 1) : Math.min(1, i / a) * (1 - u) ** (o.c || 2.5), z = PI2 * p + fm * (1 - u * .7) * S(PI2 * q); let s = S(z); for (let j = 2; j <= h; j++) if (F * j < SR * .42) s += S(z * j) / j ** (o.hq || 1.2); s *= e * v; this.L[i0 + i] += s * pl; this.R[i0 + i] += s * pr; } return this; }
  // corpo que ressoa: lista de [frequência, volume, segundos]
  corpo(t, v, M, o = {}) { const i0 = t * SR | 0; for (const [f, g, d] of M) { if (f > SR * .45) continue; const n = Math.min(this.n - i0, d * 2.2 * SR | 0), w = PI2 * f * (1 + r(-.004, .004)) / SR, c = 2 * Math.cos(w) * ex(-3 / (d * SR)), b = ex(-6 / (d * SR)), [pl, pr] = this._p((o.pan || 0) + r(-.35, .35) * (o.larg ?? 1)); let y1 = 0, y2 = -S(w), at = Math.max(1, (o.a || .0006) * SR); y1 = 0; for (let i = 0; i < n; i++) { const y = c * y1 - b * y2; y2 = y1; y1 = y; const s = y * g * v * Math.min(1, i / at) * (i > n - 200 ? (n - i) / 200 : 1); this.L[i0 + i] += s * pl; this.R[i0 + i] += s * pr; } } return this; }
  // corda dedilhada
  corda(t, d, v, f, br = .5, o = {}) { const i0 = t * SR | 0, n = Math.min(this.n - i0, d * SR | 0), P = SR / f - .5, N = Math.floor(P), fr = P - N, b = new Float32Array(N + 2), [pl, pr] = this._p(o.pan); let lp = 0; for (let i = 0; i < N + 2; i++) { lp += (r(-1, 1) - lp) * br; b[i] = lp; } let k = 0, z = 0, ap = 0, xa = 0; const de = ex(-3.2 / (d * f)); for (let i = 0; i < n; i++) { const x = b[k]; z = (x + z) * .5 * de; const xx = x; const w = (xx + (o.surdo ? z : xx)) * .5; b[k] = (x * .5 + b[(k + 1) % (N + 1)] * .5) * de; k = (k + 1) % (N + 1); const s = w * v * (i > n - 400 ? (n - i) / 400 : 1); this.L[i0 + i] += s * pl; this.R[i0 + i] += s * pr; } return this; }
  // punhado de migalhas espalhadas no tempo
  migalhas(t, d, n, f) { for (let i = 0; i < n; i++) { const u = r() ** 1.7; f(t + u * d, 1 - u, i, r(-.7, .7)); } return this; }
  satura(k) { const g = 1 / Math.tanh(k); for (const X of [this.L, this.R]) for (let i = 0; i < this.n; i++) X[i] = Math.tanh(X[i] * k) * g; return this; }
  escuro(f) { const a = 1 - ex(-PI2 * f / SR); for (const X of [this.L, this.R]) { let y = 0; for (let i = 0; i < this.n; i++) { y += (X[i] - y) * a; X[i] = y; } } return this; }
  // sala: reflexões primeiras e cauda difusa
  sala(m = .2, T = .6, br = .45) { for (const [X, k] of [[this.L, 0], [this.R, 23]]) { const seco = X.slice(), W = new Float32Array(this.n); for (const [dl, g] of [[.0113, .5], [.0197, .4], [.0291, .32], [.0383, .22]]) { const D = (dl * SR | 0) + k; for (let i = D; i < this.n; i++) W[i] += seco[i - D] * g; } for (const dl of [.0297, .0371, .0411, .0437]) { const D = (dl * SR | 0) + k, b = new Float32Array(D), g = 10 ** (-3 * dl / T); let j = 0, z = 0; for (let i = 0; i < this.n; i++) { const y = b[j]; z += (y - z) * br; b[j] = seco[i] + z * g; j = (j + 1) % D; W[i] += y * .28; } } for (const dl of [.005, .0017]) { const D = (dl * SR | 0) + (k >> 1), b = new Float32Array(D); let j = 0; for (let i = 0; i < this.n; i++) { const y = b[j], x = W[i]; b[j] = x + y * .7; W[i] = y - x * .7; j = (j + 1) % D; } } for (let i = 0; i < this.n; i++) X[i] = seco[i] + W[i] * m; } return this; }
  // acerta o volume percebido: o trecho mais forte de 50 ms chega em alvo
  fim(alvo) { let mx = 0, pk = 0; const w = SR * .05 | 0, a = 1 - ex(-PI2 * 140 / SR), E = new Float32Array(Math.ceil(this.n / w) + 1); for (const X of [this.L, this.R]) { let y = 0, dc = 0; for (let i = 0; i < this.n; i++) { dc += (X[i] - dc) * .0009; X[i] -= dc; y += (X[i] - y) * a; const h = X[i] - y * .65; E[i / w | 0] += h * h; pk = Math.max(pk, Math.abs(X[i])); } } for (const e of E) mx = Math.max(mx, Math.sqrt(e / w / 2)); const g = Math.min(alvo / (mx || 1), .92 / (pk || 1)), f = Math.min(this.n, SR * .02 | 0); for (const X of [this.L, this.R]) for (let i = 0; i < this.n; i++) X[i] *= g * (i > this.n - f ? (this.n - i) / f : 1); return this; }
}
const T = d => new Fita(d), metal = (f, d = .5, v = 1) => [[f, v, d], [f * 2.76, v * .6, d * .7], [f * 5.4, v * .35, d * .45], [f * 8.93, v * .2, d * .28], [f * 1.51, v * .3, d * .8]], lamina = (f, d) => [[f, .8, d], [f * 1.483, .6, d * .85], [f * 2.09, .5, d * .7], [f * 2.97, .38, d * .55], [f * 4.21, .26, d * .4], [f * 5.83, .15, d * .3]], madeira = (f, d = .07) => [[f, 1, d], [f * 2.57, .5, d * .6], [f * 4.9, .25, d * .4]], vidro = (f, d = .3) => [[f, 1, d], [f * 2.32, .55, d * .7], [f * 4.25, .3, d * .45], [f * 6.63, .16, d * .3]], pedra = (f, d = .05) => [[f, 1, d], [f * 1.71, .8, d * .8], [f * 2.63, .5, d * .6], [f * 3.9, .3, d * .5]];
const hz = n => 440 * 2 ** ((n - 69) / 12), corte = (q, t, d, f, m, to, v) => q.ar(t, d, v, f, { m, to, q: 1.3, sino: 1, c: 1.6, w: 1 }).ar(t + d * .12, d * .7, v * .45, f * 2.6, { m: m * 1.5, to: to * 2, q: 2.2, sino: 1, c: 2, w: 1 }), soco = (q, t, v, f = 150, d = .16) => q.tom(t, d, v, f, { to: f * .3, gl: 3, c: 2 }).ar(t, .012, v * .9, 3200, { q: .5, c: 1.5 }), trovao = (q, t, d, v, f = 420) => q.ar(t, d, v, f, { to: 60, ty: 'lp', q: .8, c: 2.2, w: 1 }).tom(t, d * .6, v * .8, 92, { to: 28, gl: 2.4, c: 1.7 });
const pedras = (q, t, d, n, v) => q.migalhas(t, d, n, (a, k, i, p) => q.corpo(a, v * k * r(.4, 1), pedra(r(260, 1300), r(.02, .05)), { pan: p })), brasas = (q, t, d, n, v) => q.migalhas(t, d, n, (a, k, i, p) => q.ar(a, r(.006, .02), v * k * r(.3, 1), r(1800, 6500), { q: 2.5, pan: p, c: 1.5 })), cacos = (q, t, d, n, v, f = 2600) => q.migalhas(t, d, n, (a, k, i, p) => q.corpo(a, v * k * r(.3, 1), vidro(r(f, f * 2.4), r(.05, .2)), { pan: p }));
// nome: [volume, variações, receita]
export const BANCO = {
  // ---- armas ----
  sword: [.15, 4, () => { const k = r(.88, 1.14), q = T(.5); corte(q, 0, r(.17, .22), 620 * k, 3400 * k, 1100 * k, .9); return q.corpo(.05, .05, lamina(r(1900, 2300) * k, .22)).sala(.14, .35); }],
  adaga: [.13, 5, () => { const k = r(.9, 1.16), q = T(.34); corte(q, 0, r(.09, .13), 1100 * k, 5600 * k, 1900 * k, 1); return q.corpo(.03, .07, lamina(r(2700, 3300) * k, .14)).sala(.12, .25); }],
  bastao: [.17, 4, () => { const k = r(.9, 1.12), q = T(.5); q.ar(0, .24, 1, 260 * k, { m: 1700 * k, to: 420, q: 1, sino: 1, w: 1 }); return q.corpo(.07, .3, madeira(330 * k, .07)).tom(.06, .1, .3, 130, { to: 70 }).sala(.16, .35); }],
  fumaca: [.2, 4, () => { const k = r(.9, 1.1), q = T(.9); return q.ar(0, .55, 1, 1500 * k, { to: 180, ty: 'lp', a: .015, w: 1, c: 1.6 }).tom(0, .3, .6, 120 * k, { to: 44 }).ar(.03, .4, .25, 4200, { to: 900, q: 1.2, w: 1 }).sala(.34, .8); }],
  troca: [.17, 3, () => { const q = T(.6), k = r(.95, 1.08); corte(q, 0, .15, 500 * k, 3000, 900, .7); return q.corpo(.07, .16, lamina(1700 * k, .28)).corpo(.13, .2, madeira(480 * k, .05)).sala(.2, .4); }],
  gongo: [.3, 2, () => { const q = T(2.6), k = r(.97, 1.03); q.corpo(0, .55, metal(128 * k, 1.7)).corpo(.004, .25, metal(211 * k, 1.1)).tom(0, 1.4, .5, 64 * k, { to: 58 }); return q.ar(0, .05, .5, 1400, { q: .7 }).satura(1.3).sala(.5, 1.6); }],
  sword2: [.2, 3, () => { const q = T(.75); corte(q, 0, .32, 320, 2700, 620, 1); return q.tom(.04, .24, .45, 130, { to: 58 }).corpo(.1, .08, lamina(r(1300, 1500), .4)).sala(.2, .5); }],
  balanca: [.17, 3, () => { const q = T(.6), k = r(.9, 1.1); q.ar(0, .26, 1, 240 * k, { m: 1500, to: 400, q: 1.1, sino: 1, w: 1 }); return q.corpo(.1, .13, metal(560 * k, .3)).tom(.02, .18, .3, 110, { to: 60 }).sala(.18, .4); }],
  bow: [.15, 4, () => { const k = r(.93, 1.08), q = T(.45); return q.corda(0, .16, .9, 172 * k, .75).corpo(0, .35, madeira(420 * k, .05)).ar(.012, .2, .5, 2400, { to: 700, q: 1.2, w: 1 }).ar(0, .02, .5, 1500, { q: 1 }).sala(.12, .3); }],
  hit: [.2, 5, () => { const k = r(.85, 1.2), q = T(.34); soco(q, 0, .9, 170 * k, .14); return q.ar(0, .08, .9, 900 * k, { to: 260, q: .7, w: 1 }).ar(.004, .05, .35, 2600 * k, { to: 1200, q: 1.4 }).satura(1.6).sala(.1, .25); }],
  crit: [.27, 4, () => { const k = r(.92, 1.1), q = T(.62); soco(q, 0, 1, 140 * k, .24); return q.ar(0, .13, 1, 1300 * k, { to: 240, q: .6, w: 1 }).corpo(.004, .24, lamina(1240 * k, .3)).ar(.02, .3, .28, 5200, { to: 2200, q: 1, w: 1 }).satura(1.9).sala(.2, .45); }],
  block: [.19, 3, () => { const q = T(.7); return q.corpo(0, .5, metal(r(480, 560), .4)).corpo(.003, .3, lamina(r(1500, 1750), .3)).ar(0, .03, .8, 2800, { q: .8 }).tom(0, .1, .5, 190, { to: 80 }).satura(1.3).sala(.2, .45); }],
  hurt: [.17, 3, () => { const q = T(.4); soco(q, 0, .8, 210, .18); return q.ar(0, .14, .7, 620, { to: 180, q: .8, w: 1 }).tom(.01, .2, .28, 330, { to: 150, fm: .8 }).satura(1.5).sala(.12, .3); }],
  tiro: [.24, 5, () => { const k = r(.92, 1.1), q = T(.7); q.ar(0, .035, 1.3, 3600 * k, { q: .4, c: 1.4, w: 1 }).ar(.002, .2, 1, 950 * k, { to: 120, ty: 'lp', q: .8, c: 2.6, w: 1 }).tom(0, .11, .9, 210 * k, { to: 48, gl: 3 }); return q.corpo(.05, .06, metal(2300 * k, .06)).satura(2.4).sala(.32, .55); }],
  rajada: [.17, 5, () => { const k = r(.9, 1.12), q = T(.4); return q.ar(0, .028, 1.2, 2900 * k, { q: .45, c: 1.4, w: 1 }).ar(0, .11, .8, 800 * k, { to: 150, ty: 'lp', c: 2.4 }).tom(0, .08, .7, 170 * k, { to: 55, gl: 3 }).satura(2.1).sala(.22, .35); }],
  minigun: [.13, 5, () => { const k = r(.9, 1.12), q = T(.26); return q.ar(0, .022, 1.2, 2500 * k, { q: .5, c: 1.4, w: 1 }).tom(0, .06, .7, 190 * k, { to: 66, gl: 3 }).corpo(.01, .12, metal(1400 * k, .04)).satura(2).sala(.16, .25); }],
  chumbo: [.33, 3, () => { const q = T(1.1); q.ar(0, .05, 1.4, 2600, { q: .35, c: 1.3, w: 1 }); trovao(q, 0, .5, 1.2, 900); q.satura(2.8).sala(.4, .7); return q.corpo(.36, .3, metal(620, .06)).ar(.36, .03, .3, 1800, { q: 2 }).corpo(.47, .35, metal(840, .05)).ar(.47, .03, .3, 2400, { q: 2 }); }],
  snipe: [.33, 3, () => { const q = T(1.5); q.ar(0, .03, 1.6, 5200, { q: .35, c: 1.2, w: 1 }).ar(.004, .9, .55, 1500, { to: 130, ty: 'lp', c: 2.4, w: 1 }).tom(0, .3, 1, 140, { to: 34, gl: 3 }); return q.satura(2.6).sala(.5, 1.1); }],
  bombinha: [.24, 3, () => { const q = T(.7); q.ar(0, .02, 1, 3000, { q: .5 }); trovao(q, 0, .3, 1, 700); return q.satura(2.2).sala(.24, .4); }],
  // ---- impactos grandes ----
  boom: [.36, 4, () => { const q = T(1.7), k = r(.9, 1.1); q.ar(0, .03, 1.2, 2600, { q: .4, c: 1.2, w: 1 }); trovao(q, 0, .9, 1.2, 760 * k); brasas(q, .08, .9, 22, .32); pedras(q, .12, .8, 12, .12); return q.satura(2.3).sala(.34, 1); }],
  slam: [.32, 4, () => { const q = T(1.2), k = r(.9, 1.12); q.tom(0, .42, 1.2, 96 * k, { to: 30, gl: 2.6, c: 1.8 }).ar(0, .16, 1, 460, { to: 130, ty: 'lp', w: 1 }).ar(0, .02, .7, 1900, { q: .7 }); pedras(q, .03, .55, 20, .28); return q.satura(1.9).sala(.26, .7); }],
  rocha: [.24, 3, () => { const q = T(1.1); pedras(q, 0, .7, 34, .5); return q.ar(0, .6, .6, 210, { to: 110, ty: 'lp', w: 1, a: .05 }).tom(0, .3, .5, 74, { to: 40 }).satura(1.5).sala(.24, .6); }],
  passao: [.27, 3, () => { const q = T(.6); q.tom(0, .24, 1.1, 84, { to: 32, gl: 2.6 }).ar(0, .12, .7, 340, { to: 120, ty: 'lp', w: 1 }).corpo(.01, .14, metal(170, .2)); return q.satura(1.7).sala(.2, .45); }],
  // ---- elementos ----
  fire: [.24, 4, () => { const q = T(1.05), k = r(.9, 1.12); q.ar(0, .55, 1, 260 * k, { m: 1250, to: 300, q: .7, sino: 1, c: 1, w: 1 }).ar(0, .3, .5, 120, { to: 70, ty: 'lp', w: 1 }).tom(0, .3, .5, 105, { to: 46 }); brasas(q, .05, .85, 34, .5); return q.satura(1.6).sala(.18, .5); }],
  ice: [.18, 4, () => { const q = T(1.1), k = r(.94, 1.08); [0, .035, .08].forEach((t, i) => q.corpo(t, .4, vidro([1480, 2220, 2960][i] * k, .42))); cacos(q, .06, .6, 16, .2, 2800); return q.ar(0, .16, .5, 6200, { to: 3000, ty: 'hp', c: 3, w: 1 }).sala(.34, .9); }],
  raio: [.32, 4, () => { const q = T(1.5); for (let i = 0; i < 5; i++) q.ar(i * r(.012, .03), r(.01, .03), r(.6, 1.3), r(3000, 7500), { q: .5, c: 1.2, w: 1 }); trovao(q, .02, 1.1, 1, 1100); q.migalhas(.05, .5, 14, (t, k) => q.ar(t, .008, k * .6, r(2500, 7000), { q: 1 })); return q.satura(2.3).sala(.42, 1.1); }],
  bolt: [.21, 4, () => { const q = T(.6), k = r(.92, 1.1); for (let i = 0; i < 9; i++) q.ar(i * r(.012, .026), .014, r(.4, 1.1), r(2200, 7000) * k, { q: .8, c: 1.2, w: 1 }); return q.tom(0, .2, .45, 92 * k, { to: 60, h: 12, hq: .8 }).tom(0, .12, .3, 1700 * k, { to: 300, fm: 2 }).satura(1.8).sala(.2, .4); }],
  sombra: [.2, 3, () => { const q = T(1.4); return q.ar(0, 1, .8, 900, { to: 160, q: 1.6, a: .25, w: 1, c: 1.6 }).tom(0, 1.1, .5, 172, { to: 62, vib: .03, vf: 6, h: 4, a: .1, c: 1.6 }).tom(.05, 1, .3, 178, { to: 60, h: 3, a: .1, c: 1.6 }).sala(.5, 1.3); }],
  magia: [.15, 3, () => { const q = T(1), b = [62, 66, 69, 73][r(4) | 0]; [0, 7, 12, 16].forEach((n, i) => q.corpo(i * .045, .3, vidro(hz(b + 12 + n), .5))); return q.ar(0, .6, .35, 1600, { m: 5200, to: 2600, q: 2, sino: 1, w: 1 }).sala(.45, 1.1); }],
  orb: [.12, 4, () => { const q = T(.55), k = r(.95, 1.06); return q.tom(0, .26, .5, 540 * k, { to: 1080 * k, fm: 1.1, ra: 1.5 }).corpo(.02, .2, vidro(1620 * k, .2)).ar(0, .18, .3, 3200, { to: 5600, q: 1.5, w: 1 }).sala(.3, .6); }],
  ult: [.34, 2, () => { const q = T(2.4); q.ar(0, .5, .6, 300, { to: 4200, q: 1, w: 1, sino: 1, c: 1 }); [38, 45, 50, 57, 62].forEach(n => q.tom(.32, 1.9, .16, hz(n), { h: 9, hq: 1, a: .02, c: 1.4 })); trovao(q, .34, 1, 1, 900); [74, 78, 81, 86].forEach((n, i) => q.corpo(.36 + i * .05, .16, vidro(hz(n), .9))); return q.satura(1.7).sala(.45, 1.5); }],
  hfogo: [.18, 4, () => { const q = T(.55); q.ar(0, .28, 1, 1000 * r(.85, 1.15), { to: 260, q: .7, w: 1 }).tom(0, .14, .6, 135, { to: 55 }); brasas(q, .02, .4, 14, .5); return q.satura(1.5).sala(.12, .35); }],
  hgelo: [.15, 4, () => { const q = T(.6); cacos(q, 0, .22, 10, .45, 2100); return q.ar(0, .05, .8, 5200, { q: .7, w: 1 }).tom(0, .08, .4, 180, { to: 90 }).sala(.24, .5); }],
  hraio: [.18, 4, () => { const q = T(.36); for (let i = 0; i < 6; i++) q.ar(i * r(.008, .02), .012, 1, r(2400, 7200), { q: .7, w: 1 }); return q.tom(0, .13, .5, 74, { h: 10, hq: .7 }).satura(1.8).sala(.14, .3); }],
  hvento: [.15, 4, () => { const q = T(.45); corte(q, 0, .26, 500, 2300 * r(.9, 1.1), 900, 1); return q.sala(.18, .35); }],
  halma: [.15, 3, () => { const q = T(.7); return q.tom(0, .5, .5, 392 * r(.95, 1.05), { to: 220, vib: .03, fm: .7, a: .01 }).ar(0, .36, .5, 1500, { to: 500, q: 3, w: 1 }).sala(.45, .8); }],
  hveneno: [.15, 4, () => { const q = T(.5); for (let i = 0; i < 5; i++) q.tom(i * r(.02, .06), .07, .5, r(220, 420), { to: r(600, 980), gl: .6, pan: r(-.5, .5) }); return q.ar(0, .28, .4, 3600, { to: 1400, q: .8, w: 1 }).sala(.14, .3); }],
  heal: [.14, 3, () => { const q = T(1.5), b = 67 + [0, 2, 5][r(3) | 0]; [0, 4, 7, 12].forEach((n, i) => q.corpo(i * .07, .34, vidro(hz(b + n), .75)).tom(i * .07, .9, .12, hz(b + n), { a: .06, vib: .004 })); return q.ar(0, .9, .16, 2600, { m: 6000, to: 3600, q: 1.4, sino: 1, w: 1 }).sala(.5, 1.4); }],
  mana: [.12, 3, () => { const q = T(1.1), b = 74; [0, 5, 9].forEach((n, i) => q.corpo(i * .06, .3, vidro(hz(b + n), .5))); return q.sala(.45, 1.1); }],
  // ---- corpo e movimento ----
  dash: [.15, 4, () => { const q = T(.5), k = r(.92, 1.1); corte(q, 0, .27, 300 * k, 2100 * k, 520, 1); return q.ar(0, .07, .4, 380, { ty: 'lp' }).sala(.12, .3); }],
  asa: [.13, 3, () => { const q = T(.45); return q.ar(0, .22, 1, 210, { m: 760, to: 260, q: .8, sino: 1, w: 1 }).ar(.02, .1, .3, 1800, { q: 1, sino: 1, w: 1 }).sala(.1, .3); }],
  pousa: [.19, 3, () => { const q = T(.5); q.tom(0, .18, .9, 104, { to: 42, gl: 2.4 }).ar(0, .16, .8, 520, { to: 170, ty: 'lp', w: 1 }); pedras(q, .02, .2, 7, .12); return q.satura(1.3).sala(.12, .3); }],
  casco: [.1, 5, () => { const q = T(.2); return q.corpo(0, .6, madeira(r(330, 430), .045)).tom(0, .06, .5, 150, { to: 80 }).ar(0, .04, .35, 900, { q: .8 }).sala(.1, .2); }],
  pata: [.08, 5, () => T(.18).tom(0, .06, .6, r(120, 150), { to: 70 }).ar(0, .06, .7, r(420, 620), { q: .7, w: 1 })],
  splash: [.17, 4, () => { const q = T(.85); q.ar(0, .34, 1, 1300, { to: 500, q: .6, w: 1, a: .008 }).ar(.03, .4, .3, 4600, { to: 2600, ty: 'hp', w: 1 }); q.migalhas(.05, .5, 11, (t, k, i, p) => q.tom(t, .05, .3 * k, r(500, 1100), { to: r(1200, 2400), gl: .7, pan: p })); return q.sala(.2, .5); }],
  boing: [.13, 3, () => T(.45).tom(0, .32, .8, 190 * r(.94, 1.08), { to: 420, gl: .5, fm: 1.4, ra: .5, vib: .06, vf: 17 }).ar(0, .03, .4, 900, { q: 1 }).sala(.12, .3)],
  pop: [.15, 4, () => { const q = T(.34), k = r(.9, 1.15); return q.tom(0, .09, 1, 300 * k, { to: 900 * k, gl: .6 }).ar(0, .09, .7, 1100 * k, { to: 500, q: .9, w: 1 }).tom(.05, .09, .3, 560 * k, { to: 1200 * k, gl: .6 }).sala(.12, .3); }],
  // ---- bichos ----
  roar: [.32, 3, () => { const q = T(2), k = r(.9, 1.1); q.tom(0, 1.5, .5, 92 * k, { to: 58, h: 18, hq: .75, fm: 1.6, ra: .5, vib: .05, vf: 23, a: .09, c: 1.3 }).tom(.02, 1.4, .3, 139 * k, { to: 84, h: 12, hq: .8, fm: 2, ra: .51, vib: .06, vf: 19, a: .1, c: 1.4 }).ar(0, 1.5, .8, 520, { m: 1100, to: 320, q: 1.1, a: .1, w: 1, c: 1.4 }); return q.satura(2.3).escuro(3800).sala(.36, 1.1); }],
  urra: [.26, 3, () => { const q = T(1.3), k = r(.9, 1.12); q.tom(0, .95, .5, 128 * k, { to: 74, h: 14, hq: .8, fm: 1.5, ra: .5, vib: .05, vf: 21, a: .05, c: 1.4 }).ar(0, .9, .6, 760, { to: 340, q: 1.3, a: .06, w: 1, c: 1.6 }); return q.satura(2.2).escuro(3400).sala(.26, .7); }],
  rosna: [.18, 3, () => { const q = T(.8), k = r(.9, 1.14); return q.tom(0, .6, .5, 104 * k, { to: 76, h: 16, hq: .8, fm: 1.2, ra: .5, vib: .09, vf: 28, a: .05, c: 1.3 }).ar(0, .5, .4, 620, { q: 1.6, a: .05, w: 1 }).satura(2).escuro(2800).sala(.14, .4); }],
  uivo: [.16, 2, () => { const q = T(2.6); return q.tom(0, .6, .5, 300, { to: 560, h: 3, hq: 2.4, a: .16, c: .4, sino: 0 }).tom(.5, 1.5, .55, 565, { to: 400, h: 3, hq: 2.4, vib: .012, a: .06, c: 1.1 }).sala(.6, 1.8); }],
  sibilo: [.12, 3, () => T(.8).ar(0, .6, 1, 5600, { m: 7600, to: 4600, q: 1.3, a: .07, w: 1, c: 1.4 }).ar(0, .5, .3, 2600, { q: 2, a: .1, w: 1 }).sala(.16, .4)],
  osso: [.14, 4, () => { const q = T(.55); q.migalhas(0, .26, 7, (t, k, i, p) => q.corpo(t, .6 * k, madeira(r(620, 1500), .045), { pan: p })); return q.sala(.18, .4); }],
  ossos: [.2, 3, () => { const q = T(1.2); q.migalhas(0, .8, 26, (t, k, i, p) => q.corpo(t, .6 * k, madeira(r(480, 1700), .05), { pan: p })); return q.ar(.05, .4, .4, 340, { to: 160, ty: 'lp', w: 1 }).sala(.24, .6); }],
  // ---- mundo e objetos ----
  bau: [.18, 2, () => { const q = T(1.3); for (let i = 0; i < 9; i++) q.tom(.02 + i * r(.028, .036), .05, .28, r(190, 260), { h: 8, hq: .9 }); q.corpo(0, .4, metal(780, .08)).corpo(.34, .7, madeira(170, .12)).ar(.34, .12, .5, 460, { ty: 'lp', w: 1 }); [79, 83, 86, 91].forEach((n, i) => q.corpo(.44 + i * .06, .2, vidro(hz(n), .5))); return q.sala(.26, .7); }],
  forge: [.2, 3, () => { const q = T(1.1); q.corpo(0, .7, metal(r(640, 700), .6)).corpo(0, .4, lamina(r(1700, 1950), .4)).ar(0, .02, 1, 3400, { q: .8 }).tom(0, .1, .6, 170, { to: 80 }); brasas(q, .01, .3, 10, .3); return q.satura(1.2).sala(.3, .8); }],
  bigorna: [.2, 3, () => { const q = T(1.2); return q.corpo(0, .8, metal(r(430, 470), .8)).corpo(0, .4, lamina(r(1250, 1400), .5)).ar(0, .02, .9, 2600, { q: .8 }).tom(0, .12, .7, 150, { to: 66 }).satura(1.2).sala(.32, .9); }],
  equipa: [.15, 3, () => { const q = T(.6); q.ar(0, .08, .8, 1500, { to: 700, q: 1, w: 1 }).corpo(.07, .35, metal(r(900, 1050), .14)).corpo(.075, .4, madeira(240, .06)); return q.sala(.16, .35); }],
  lata: [.17, 3, () => { const q = T(.7); q.migalhas(0, .35, 5, (t, k, i, p) => q.corpo(t, .6 * k, metal(r(420, 980), .16), { pan: p })); return q.ar(0, .03, .6, 2600, { q: 1 }).sala(.2, .4); }],
  vapor: [.15, 3, () => T(1).ar(0, .75, 1, 5200, { to: 2300, q: .5, a: .02, w: 1, c: 2 }).ar(0, .4, .5, 900, { to: 300, q: .7, w: 1 }).sala(.18, .4)],
  assobio: [.13, 3, () => { const q = T(1.1), k = r(.92, 1.1); return q.tom(0, .95, .6, 720 * k, { to: 2100 * k, gl: .8, vib: .02, vf: 13, a: .05, c: .9, fm: .3 }).ar(0, .95, .35, 2200, { to: 5200, q: 2, a: .1, w: 1, c: 1 }).sala(.4, 1); }],
  fogo: [.3, 4, () => { const q = T(2); q.ar(0, .03, 1.2, 2200, { q: .5, w: 1 }); trovao(q, 0, .7, 1, 620); q.migalhas(.12, 1.2, 60, (t, k, i, p) => q.ar(t, r(.006, .02), k * .55, r(2800, 8000), { q: 1.8, pan: p, c: 1.4 })); return q.satura(1.7).sala(.5, 1.5); }],
  poe: [.16, 3, () => { const q = T(.45), k = r(.92, 1.1); return q.corpo(0, .8, madeira(210 * k, .09)).corpo(.004, .3, madeira(560 * k, .05)).ar(0, .09, .5, 620, { to: 240, ty: 'lp', w: 1 }).tom(0, .1, .6, 120, { to: 66 }).sala(.16, .35); }],
  papel: [.12, 3, () => { const q = T(.6); for (let i = 0; i < 5; i++) q.ar(i * r(.05, .08), r(.05, .11), r(.4, 1), r(2200, 5200), { to: r(1800, 6000), q: .9, sino: 1, w: 1 }); return q.sala(.1, .25); }],
  gema: [.13, 3, () => { const q = T(.9), b = 81 + [0, 3, 5][r(3) | 0]; return q.corpo(0, .6, vidro(hz(b), .5)).corpo(.07, .5, vidro(hz(b + 7), .55)).ar(0, .03, .3, 6000, { q: 1 }).sala(.4, .9); }],
  portal: [.22, 2, () => { const q = T(2.6); q.ar(0, 2, .8, 220, { m: 2600, to: 420, q: 1.6, sino: 1, c: 1, w: 1 }); [50, 57, 62, 65, 69].forEach((n, i) => q.tom(i * .1, 2, .13, hz(n), { h: 5, hq: 1.6, a: .3, vib: .006, c: 1.2, pan: r(-.6, .6) })); q.tom(0, 1.5, .4, 48, { to: 72, a: .3 }); cacos(q, .7, 1, 12, .1, 2400); return q.sala(.55, 1.8); }],
  runa: [.17, 2, () => { const q = T(1.7); q.corpo(0, .5, pedra(320, .08)).ar(0, .9, .3, 1800, { m: 6400, to: 3000, q: 1.8, sino: 1, w: 1 }); [67, 74, 79, 86].forEach((n, i) => q.corpo(.05 + i * .06, .32, vidro(hz(n), .8))); return q.tom(.02, .8, .25, hz(43), { h: 4, a: .02 }).sala(.45, 1.3); }],
  // ---- moedas, itens e interface ----
  coin: [.11, 5, () => { const q = T(.6), k = r(.96, 1.05); return q.corpo(0, .5, metal(2050 * k, .22)).corpo(.045, .6, metal(2740 * k, .34)).ar(0, .008, .5, 6000, { q: .8 }).sala(.16, .4); }],
  loot: [.13, 3, () => { const q = T(.6); q.ar(0, .1, .6, 1300, { to: 600, q: .9, w: 1 }).corpo(.03, .5, madeira(300, .05)); [76, 83].forEach((n, i) => q.corpo(.06 + i * .06, .4, vidro(hz(n), .32))); return q.sala(.22, .5); }],
  ui: [.055, 3, () => T(.14).corpo(0, .7, madeira(r(880, 940), .03)).corpo(0, .25, vidro(1960, .05)).ar(0, .006, .3, 3600, { q: 1 })],
  open: [.09, 2, () => { const q = T(.5); q.ar(0, .2, .7, 1500, { m: 3600, to: 2200, q: .9, sino: 1, w: 1 }).corpo(.05, .4, vidro(hz(79), .24)).corpo(.09, .3, vidro(hz(86), .26)); return q.sala(.2, .45); }],
  nao: [.1, 2, () => { const q = T(.36); q.corpo(0, .8, madeira(230, .08)).corpo(.1, .8, madeira(182, .1)); return q.tom(0, .08, .3, 196).tom(.1, .13, .3, 156).sala(.12, .3); }],
  xpg: [.04, 1, () => T(.3).corpo(0, .6, vidro(hz(84), .16)).sala(.3, .4)],
  trovaop: [.42, 2, () => { const q = T(4.2); for (let i = 0; i < 6; i++) q.ar(i * r(.012, .035), r(.012, .04), r(.6, 1.2), r(2200, 5200), { q: .5, c: 1.2, w: 1 }); trovao(q, .03, 1.7, 1.1, 620); trovao(q, r(.5, .8), 1.8, .7, 300); trovao(q, r(1.3, 1.8), 2, .45, 190); return q.satura(1.9).sala(.5, 1.6); }],
  trovaol: [.34, 2, () => { const q = T(5); trovao(q, 0, 2, .8, 230); trovao(q, r(.6, 1), 2.2, 1, 170); trovao(q, r(1.6, 2.2), 2.4, .6, 130); return q.satura(1.4).sala(.55, 1.8); }],
  star: [.14, 2, () => { const q = T(1.4); [81, 85, 88, 93, 97].forEach((n, i) => q.corpo(i * .06, .4, vidro(hz(n), .6), { pan: -.6 + i * .3 })); return q.sala(.5, 1.3); }],
  lider: [.25, 2, () => { const q = T(2.6); q.tom(0, .5, 1, 78, { to: 38, gl: 2.2 }).ar(0, .3, .5, 320, { ty: 'lp', w: 1 }); [38, 45, 50, 53].forEach(n => q.tom(.02, 2, .16, hz(n), { h: 12, hq: .9, a: .09, c: 1.2, vib: .003 })); return q.satura(1.5).escuro(3000).sala(.45, 1.6); }],
  sinao: [.24, 2, () => { const q = T(4); q.corpo(0, .7, [[131, 1, 2.6], [262, .6, 2.1], [314, .5, 1.8], [393, .35, 1.4], [524, .3, 1.1], [787, .18, .7], [1180, .1, .4]]).ar(0, .03, .4, 1500, { q: .8 }); return q.sala(.4, 2); }],
  // ---- Kazemori ----
  taiko: [.3, 3, () => { const q = T(1.1); return q.tom(0, .55, 1.2, 98 * r(.96, 1.05), { to: 56, gl: 3, c: 2 }).corpo(0, .3, [[172, 1, .16], [246, .6, .12], [331, .4, .09]]).ar(0, .04, .7, 900, { to: 400, q: .7, w: 1 }).satura(1.4).sala(.32, .8); }],
  suzu: [.09, 3, () => { const q = T(1); q.migalhas(0, .4, 12, (t, k, i, p) => q.corpo(t, .4 * k, metal(r(3000, 4600), .2), { pan: p })); return q.sala(.36, .8); }],
  furin: [.1, 3, () => { const q = T(1.8), f = r(2300, 2900); return q.corpo(0, .5, vidro(f, .9)).corpo(r(.1, .3), .3, vidro(f * 1.02, .7)).sala(.45, 1.2); }],
  sinoK: [.2, 1, () => { const q = T(5.5); q.corpo(0, .8, [[98, 1, 3.6], [99.2, .8, 3.4], [207, .5, 2.6], [331, .35, 1.8], [489, .24, 1.2], [702, .14, .7]]).corpo(0, .3, madeira(140, .09)); return q.sala(.45, 2.4); }],
};
for (const [n, f, v, d, o] of [['neve', 2100, .055, .1, 1], ['areia', 2900, .045, .09, 1], ['agua', 0, .075, 0], ['cinza', 1300, .05, .08, 1], ['grama', 1700, .05, .08, 1], ['pedra', 0, .06, 0], ['madeira', 0, .075, 0]]) BANCO['p_' + n] = [v, 6, () => { const q = T(.24), k = r(.85, 1.18); if (n === 'pedra') return q.corpo(0, .6, pedra(520 * k, .03)).ar(0, .04, .5, 1700 * k, { q: .9, w: 1 }).tom(0, .05, .4, 150, { to: 90 }).sala(.12, .25); if (n === 'madeira') return q.corpo(0, .8, madeira(190 * k, .06)).ar(0, .03, .35, 900 * k, { q: .9 }).tom(0, .06, .5, 110, { to: 70 }).sala(.14, .25); if (n === 'agua') return q.ar(0, .12, .8, 1100 * k, { to: 600, q: .8, w: 1 }).tom(.02, .06, .35, 520 * k, { to: 1200 * k, gl: .7 }).sala(.1, .25); q.ar(0, d, .8, f * k, { to: f * .6, q: .8, w: 1, a: .012 }).ar(.03, d, .5, f * k * 1.3, { q: 1, w: 1, a: .015 }).tom(0, .05, .3, 95, { to: 60 }); if (n === 'neve') q.migalhas(0, .1, 8, t => q.ar(t, .008, .5, r(2500, 5000), { q: 2 })); return q; }];
// Devolve [esquerda, direita, taxa] de uma variação
// Transientes curtos para combate. A normalização e o limite de vozes continuam no banco.
// Corpo e textura impressos pelo worker, sem filtros adicionais por voz.
const PESO = {
 sword:[.061,98,.46],sword2:[.098,76,.74],balanca:[.055,121,.34],bow:[.012,141,.36],
 hit:[.008,88,.78],crit:[.012,66,1.04],block:[.006,104,.66],hurt:[.012,89,.44],
 tiro:[.004,94,.73],rajada:[.003,118,.46],minigun:[.003,112,.4],chumbo:[.006,68,.96],snipe:[.009,64,1.08],
 bombinha:[.012,93,.67],boom:[.024,55,1.12],slam:[.018,61,1.24],rocha:[.02,79,.81],passao:[.01,67,.8],
 fire:[.024,86,.69],ice:[.037,109,.48],raio:[.009,67,.94],bolt:[.035,108,.55],sombra:[.057,63,.7],
 magia:[.072,121,.39],orb:[.063,93,.42],ult:[.085,57,1.12],dash:[.047,103,.48],asa:[.05,88,.44],
 pousa:[.01,75,.79],casco:[.006,128,.42],pata:[.01,119,.36],roar:[.045,68,.68],urra:[.036,82,.64],
 forge:[.008,103,.63],bigorna:[.009,89,.74],taiko:[.012,70,.58]
};
function assinatura(q,k,i){
 const perfil=PESO[k], lado=(i%2?1:-1)*r(.18,.46);
 if(perfil){
   const [t,f,v]=perfil, base=f*r(.94,1.06), dur=(f<80 ? .29:.16)*r(.87,1.12);
   q.tom(t,dur,v,base*1.96,{to:base*.88,gl:5,h:3,hq:1.8,a:.003,c:1.85});
   q.ar(t+.003,.058,v*.48,base*6,{to:base*2,q:1.6,a:.002});
 }
 if(/^(sword2?|block|forge|bigorna)$/.test(k)){
   const t=perfil[0], f=r(1180,1810);
   q.tom(t+.009,.18,.16,f,{to:f*.955,pan:lado,a:.001});
   q.ar(t+.016,.073,.31,5300,{to:1900,pan:-lado,q:2});
 }else if(/^(tiro|rajada|minigun|chumbo|snipe|lata|equipa)$/.test(k)){
   const t=r(.047,.084);
   q.ar(t,.024,.54,3450,{to:820,pan:lado,q:2.3});
   q.tom(t+.026,.035,.21,r(540,840),{to:310,pan:-lado,h:3});
 }else if(/^(ice|hgelo|magia|gema|runa|mana|heal|orb|portal|star)$/.test(k)){
   const f=k==='ice'||k==='hgelo'?2240:1318;
   for(let n=0;n<3;n++)q.tom(.032+n*r(.042,.072),.22,.103/(1+n*.4),f*[1,1.5,2.01][n],{a:.004,pan:n%2?lado:-lado});
 }else if(/^(boom|slam|rocha|crit|raio|hraio|ossos|osso|ult)$/.test(k)){
   for(let n=0;n<5;n++)q.ar(.032+r(.14),r(.015,.052),r(.16,.44),r(870,4600),{to:420,q:2.5,pan:r(-.7,.7)});
 }else if(/^(fire|fogo|hfogo|sombra|halma|hvento|hveneno|dash|asa|vapor)$/.test(k)){
   const f=r(340,570);
   q.ar(.014,.19,.45,f,{to:f*5,pan:lado,q:1.7,a:.035});
   q.ar(.106,.21,.32,f*4,{to:220,pan:-lado,q:1.2});
 }else if(k.startsWith('p_')||/^(casco|pata|pousa)$/.test(k)){
   const f=({p_pedra:1850,p_madeira:820,p_agua:3100,p_neve:2850,p_areia:1520,p_grama:2270,p_cinza:1150})[k]||980;
   q.ar(r(.032,.072),r(.045,.095),.19,f*r(.88,1.15),{to:f*.44,pan:lado,q:1.3});
 }
 return q;
}

function acento(q,k,i){
 const p=(i%2?1:-1)*.2,j=1+.026*(i-1);
 const ar=(at,d,v,f,to,pan=0)=>q.ar(at,d,v,f*j,{a:.0018,to:to*j,q:1.22,pan,w:.64});
 const grave=(at,v,f,d)=>q.tom(at,d,v,f*j,{a:.001,to:f*.32,gl:3,h:.18});
 const metal=(at,f,v)=>{for(const [n,m] of [[1,1],[1.57,.42],[2.31,.17]])q.tom(at,.21/n,v*m,f*j*n,{a:.0016,pan:n===1?p:-p,to:f*j*n*.982})};
 switch(k){
  case 'sword':case 'sword2':{
   const forte=k==='sword2',t=forte?.098:.062;
   ar(.002,t+.02,.77,410,5450,-p);ar(t,.142,.74,4300,460,p);
   grave(t,forte?.92:.61,forte?194:262,.125);metal(t+.006,forte?1090:1580,.22);break;
  }
  case 'hit':case 'crit':{
   const cr=k==='crit';ar(0,.028,1.04,5460,1230);grave(.004,cr?1.25:.88,cr?154:212,.16);
   ar(.02,.107,.58,820,270);if(cr){metal(.022,1260,.34);ar(.057,.14,.48,3800,600,-p)}break;
  }
  case 'dash':ar(0,.097,.82,320,3600,-p);ar(.072,.205,.69,2900,240,p);grave(.043,.55,185,.155);break;
  case 'bow':ar(.009,.062,.64,3400,760,p);grave(.008,.53,410,.08);metal(.027,795,.097);break;
  case 'tiro':case 'chumbo':case 'snipe':case 'rajada':{
   const forte=k==='chumbo'||k==='snipe';
   ar(0,.029,1.05,5810,920);grave(.002,forte?1.24:.78,forte?158:227,.15);
   ar(forte?.117:.063,.032,.53,2310,1300,p);metal(forte?.146:.085,1920,.091);break;
  }
  case 'slam':case 'boom':ar(.006,.105,.93,1720,310);grave(.019,1.31,136,.32);ar(.085,.26,.57,690,165,-p);break;
  case 'magia':case 'bolt':case 'sombra':case 'orb':{
   const dark=k==='sombra';ar(0,.15,.51,430,2840,-p);ar(.117,.21,.37,3260,470,p);
   metal(.068,dark?692:1540,.16);grave(.06,.42,dark?139:285,.19);break;
  }
 }
 return q;
}

export function esculpe(k, i = 0, taxa = 44100) { SR = taxa; sd = 1 + [...k].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7) * 13 + i * 7919; for (let j = 0; j < 9; j++) r(); const q = assinatura(acento(BANCO[k][2](),k,i),k,i).fim(BANCO[k][0]); 
  // Reforço paralelo após normalização. Limite suave apenas nos picos.
  if(PESO[k]){
    const alpha=1-ex(-PI2*126/SR);
    
    for(const x of [q.L,q.R]){
      let low=0;
      for(let j=0;j<x.length;j++){
        low+=alpha*(x[j]-low);
        x[j]+=.69*low;
        if(Math.abs(x[j])>.72)x[j]=Math.sign(x[j])*(.72+.2*Math.tanh((Math.abs(x[j])-.72)*5));
      }
    }
    
  }
  return [q.L, q.R, SR]; }
