// Regras do Engenheiro: chave de cano, torreta que esquenta a marteladas, drone, válvula, meka e o míssil. Entra no Sim como métodos.
// As máquinas moram no mesmo Map dos servos (this.sv), marcadas com `mq`, para monstros, rede e tela tratarem igual.
import { solve } from './terrain.js';
import { area } from './areas.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, TAU = 6.2832, adiff = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
// Marteladas até sobrecarregar, tempo de vida e alcance de cada máquina
export const TORRE = { T: 39, R: 9.5, calor: 10, mais: 1.1 }, DRONE = { T: 6, R: 7.5 }, MEKA = { T: 15, R: 10 };
const REB = { pj: 'rebite', sv: 27, el: 'fis', kb: .15, t: .55, d: .5 }, MORT = { pj: 'granada', sv: 13, el: 'fogo', kb: .5, t: 1.25, d: .85, sp2: 2.3 };
export const ENGENHO = {
  // ---------- chave de cano: três marteladas, e as máquinas perto levam junto ----------
  martela(p, cb, k, M) {
    this.at(cb === 2 ? .24 : .13, () => { if (p.down) return; const r = (cb === 2 ? 3.2 : 2.7) * M.ar; this.cone(p, r, cb === 2 ? 1.7 : 1.2, [1.1, 1.15, 2][cb] * M.dm * k, M.el || 'fis', { kb: (cb === 2 ? 1.6 : .5) * M.kb, stun: cb === 2 ? .3 : 0, M });
      if (k === 1) for (const s of [...this.sv.values()]) if (s.o === p.i && s.mq && !s.voa && this.t > s.nasce) { const d = hyp(s.x - p.x, s.z - p.z); if (d < 3.1 && (d < 1.6 || adiff(Math.atan2(s.x - p.x, s.z - p.z), p.a) < 1.4)) this.aperta(p, s, 1); } });
  },
  aperta(p, s, n) {
    if (s.quente) return; if (s.mq === 'meka') { if (p.c.k_manut && s.bonus < 6) { s.bonus += .5; s.fim += .5; s.hp = Math.min(s.mh, s.hp + s.mh * .04); } this.emit('aperta', s.i, r2(s.x), r2(s.z), 0); return; }
    if (s.mq !== 'torre') return; s.calor += n; s.fim += TORRE.mais * n * s.M0.du; s.hp = Math.min(s.mh, s.hp + s.mh * .1 * n); s.nv = Math.min(5, Math.floor(s.calor / s.max * 5)); this.emit('aperta', s.i, r2(s.x), r2(s.z), s.nv); if (s.calor >= s.max) { s.quente = 1; s.fim = this.t + 1.4; this.emit('sobre', s.i, r2(s.x), r2(s.z), 1.4); }
  },
  minhas(p, k) { return [...this.sv.values()].filter(s => s.o === p.i && s.mq === k); },
  monta(p, mq, x, z, M, A, el, o) {
    const i = 'q' + this.uid++, mh = Math.round(p.c.hp * (o.hp || 1)), D = o.D || { mv: '' }, s = { srv: 1, mq, i, o: p.i, n: 0, k: mq, D, r: .7, x, z, a: p.a, mh, hp: mh, df: 12 + p.c.def, M: { ...M, eco: 0, ret: 0, trail: 0, va: '' }, M0: M, A, el, f: 1 + (p.c.mqd || 0) / 100, st: 0, tt: this.t, cd: this.t + .5, nasce: this.t + (o.nasce || .4), inv: this.t + 1, tg: 0, ver: 0, down: 0, fu: 0, calor: 0, nv: 0, bonus: 0, ...o.x }; s.fim = this.t + (o.T || 9) * M.du * (1 + (p.c.mqt || 0) / 100); this.sv.set(i, s); return s;
  },
  // Fim de uma máquina: estourada (força f) ou só desmontada
  estouraMq(p, s, f, r) { this.sv.delete(s.i); this.emit('mqboom', s.mq, r2(s.x), r2(s.z), r2(r * s.M0.ar), s.el === 'fis' ? 'fogo' : s.el, f > 3 ? 1 : 0); s.A(r, f * s.f, s.el === 'fis' ? 'fogo' : s.el, { kb: 1.8, stun: .8, burn: 1, srv: 1 }, s.x, s.z); },
  desmonta(s) { this.sv.delete(s.i); if (s.mq === 'clone') return this.emit('cloneF', s.i, s.o, r2(s.x), r2(s.z)); this.emit('mqcai', s.mq, r2(s.x), r2(s.z)); },
  quebra(s) { if (s.mq === 'bast') return this.caiBast(s); const p = this.pl[s.o]; if (p && s.mq === 'meka') return this.estouraMq(p, s, 2.5, 4.5); this.desmonta(s); },
  // Runa Eco numa máquina: cada disparo sai de novo com metade da força
  ecoMq(p, s, t) { if (s.M0.eco) this.at(t, () => { const m = this.mb.get(s.tg); if (!m || !this.sv.has(s.i) || p.down) return; const d = s.dm; s.dm = d * .5; this.golpeS(p, s, m); s.dm = d; }); },
  // Runa que mexe em projétil transforma a rajada do Meka em balas de verdade, que dividem, saltam, perseguem e atravessam
  balas(M) { return M.multi || M.roda || M.fork || M.chain || M.perf || M.home || M.esp || M.fim || M.sp !== 1 || M.tz !== 1; },
  mira(p, x, z, R) { const f = this.mb.get(p.foco); let b = null, bd = 99; for (const m of this.mb.values()) { if (m.imune || m.col && m.col !== p.i || m.d.calm && m.ag < this.t - 6 || (m.d.boss || m.d.elite || m.chefe || m.d.still) && m.ag < this.t - 8 && !m.st) continue; const d0 = hyp(m.x - x, m.z - z) - m.d.r; if (d0 > R) continue; const d = d0 - (m === f && m.ag > this.t - 4 ? 3 : 0); if (d < bd) { bd = d; b = m; } } return b; },
  maquina(p, s, dt) { if (s.mq === 'clone') return this.ilusao(p, s, dt); if (s.mq === 'bast') return p.v.cls === 'weld' ? this.bast(p, s, dt) : this.desmonta(s);
    const T = this.t, vai = v => { s.x += S(s.a) * v * dt; s.z += K(s.a) * v * dt; solve(s, .6); };
    if (s.mq === 'torre') {
      if (area(p.x) !== area(s.x) || hyp(p.x - s.x, p.z - s.z) > 40) return this.desmonta(s); if (T > s.fim) return s.quente ? this.estouraMq(p, s, 6.2 * (s.M0.va === 'b' ? 1.4 : 1), 4.8 * (s.M0.va === 'b' ? 1.15 : 1)) : this.desmonta(s);
      if (T > s.ver) { s.ver = T + .2; const m = this.mira(p, s.x, s.z, TORRE.R * Math.max(1, s.M.sp)); s.tg = m ? m.i : 0; } const m = this.mb.get(s.tg); if (!m) { s.st = 0; return; } s.a = Math.atan2(m.x - s.x, m.z - s.z); if (T < s.cd) { if (T > s.cd - s.D.t * .5) s.st = 0; return; }
      const n = s.quente ? 7 : s.nv; s.cd = T + s.D.t / (1 + .16 * n); s.dm = s.D.d * s.M0.dm * s.f * (1 + .18 * n); s.st = 2; this.golpeS(p, s, m); this.ecoMq(p, s, .16); return;
    }
    if (s.mq === 'drone') {
      if (T > s.fim) { if (s.M0.va === 'b') { const m = this.mira(p, p.x, p.z, 10); if (m) { s.x = m.x; s.z = m.z; } this.estouraMq(p, s, 3.4, 3.4); } else this.desmonta(s); return; } if (area(p.x) !== area(s.x) || hyp(p.x - s.x, p.z - s.z) > 16) { s.x = p.x; s.z = p.z; }
      s.ag = (s.ag || s.n * 3.14) + dt * 1.5; const tx = p.x + S(s.ag) * 2.6, tz = p.z + K(s.ag) * 2.6, k = Math.min(1, dt * 5); s.a = Math.atan2(tx - s.x, tz - s.z); s.x += (tx - s.x) * k; s.z += (tz - s.z) * k; if (T < s.cd || p.down) return; s.cd = T + .32;
      const R = DRONE.R * s.M0.ar, L = [...this.mb.values()].filter(m => !m.imune && !(m.d.calm && m.ag < T - 6) && !((m.d.boss || m.d.elite || m.chefe || m.d.still) && m.ag < T - 8 && !m.st) && hyp(m.x - p.x, m.z - p.z) < R + m.d.r), m = L.length && Math.random() < .8 ? L[Math.random() * L.length | 0] : null, b = Math.random() * TAU, d = 2.5 + Math.random() * (R - 3), X = m ? m.x + S(b) * .5 : p.x + S(b) * d, Z = m ? m.z + K(b) * .5 : p.z + K(b) * d;
      this.emit('bombinha', s.i, r2(X), r2(Z), .4, s.el, r2(1.9 * s.M0.ar)); this.at(.4, () => s.A(1.9, .5 * s.f, s.el, { kb: .35, burn: s.el === 'fogo', srv: 1 }, X, Z)); return;
    }
    // Meka: anda atrás do alvo, gira a minigun e varre a linha de tiro
    if (T > s.fim) { if (!s.quente) { s.quente = 1; s.fim = T + 1.1; s.st = 0; this.emit('sobre', s.i, r2(s.x), r2(s.z), 1.1); return; } return this.estouraMq(p, s, 5.2 * (s.M0.va === 'b' ? 1.9 : 1), 5.6 * (s.M0.va === 'b' ? 1.2 : 1)); } if (s.quente) return;
    const dp = hyp(p.x - s.x, p.z - s.z); if (area(p.x) !== area(s.x) || dp > 24) { const q = solve({ x: p.x + 2, z: p.z + 1 }, .6); s.x = q.x; s.z = q.z; this.emit('fx', 'warp', r2(s.x), r2(s.z)); return; }
    if (T > s.ver) { s.ver = T + .25; const m = this.mira(p, s.x, s.z, 13); s.tg = m && !p.down ? m.i : 0; s.st0 = m ? s.st0 || T : 0; } const m = this.mb.get(s.tg);
    if (!m) { s.st = 0; s.st0 = 0; if (dp > 3.6) { s.a = Math.atan2(p.x - s.x, p.z - s.z); vai(Math.min(7, 2 + dp)); } return; }
    s.a = Math.atan2(m.x - s.x, m.z - s.z); const d = hyp(m.x - s.x, m.z - s.z) - m.d.r; if (d > 7) vai(4.6); if (d > MEKA.R || T < s.st0 + .45) { s.st = d > MEKA.R ? 0 : 1; return; } s.st = 2;
    if (T > s.cd && this.balas(s.M)) { s.cd = T + .34; s.dm = .54 * (s.M0.va === 'a' ? .75 : 1) * s.f * s.M0.dm * s.kk; s.D = { ...s.D, pj: 'bala', sv: 30, l: .42, pc: 2, el: s.el === 'fogo' ? 'fis' : s.el, kb: .12 }; this.golpeS(p, s, m); this.ecoMq(p, s, .17); }
    if (T > s.cd) { s.cd = T + .17; const L = [...this.mb.values()].filter(b => { const X = b.x - s.x, Z = b.z - s.z, u = X * S(s.a) + Z * K(s.a); return u > -.3 && u < MEKA.R + 1.5 && Math.abs(X * K(s.a) - Z * S(s.a)) < .85 * s.M0.ar + b.d.r * .7; }).sort((a, b) => hyp(a.x - s.x, a.z - s.z) - hyp(b.x - s.x, b.z - s.z)).slice(0, 5); const rajada = f => L.forEach((b, n) => this.mb.has(b.i) && this.hit(p, b, f * .27 * (s.M0.va === 'a' ? .75 : 1) * Math.pow(.8, n) * s.f * s.M0.dm * s.kk, s.el === 'fogo' ? 'fis' : s.el, { kb: .12 * s.M0.kb, srv: 1, M: s.M, fx: s.x, fz: s.z })); rajada(1); if (s.M0.eco) this.at(.08, () => rajada(.5)); }
    if (s.M0.va === 'a' && T > (s.fog || 0)) { s.fog = T + 3; for (let n = 0; n < 4; n++) { const a = n * 1.571 + .5, X = m.x + S(a) * 1.3, Z = m.z + K(a) * 1.3; this.at(.1 + n * .12, () => { this.emit('bombinha', s.i, r2(X), r2(Z), .55, s.el, r2(2 * s.M0.ar)); this.at(.55, () => s.A(2, .7 * s.f, s.el, { kb: .5, burn: s.el === 'fogo', srv: 1 }, X, Z)); }); } }
  },
  // ---------- habilidades ----------
  castEng(p, i, x, z, k, M, el, A) {
    const va = M.va;
    if (i === 0) this.at(.34, () => {
      if (p.down) return; const L = this.minhas(p, 'torre'); if (k < 1) return; let d = hyp(x - p.x, z - p.z), X = x, Z = z; if (d > 6) { X = p.x + (x - p.x) / d * 6; Z = p.z + (z - p.z) / d * 6; } if (d < 1.3) { X = p.x + S(p.a) * 1.5; Z = p.z + K(p.a) * 1.5; }
      const vaga = (x, z) => [...this.sv.values()].every(s => !s.mq || s.voa || s === L[0] && L.length > ((p.c.k_torre2 ? 1 : 0) + (p.c.torx || 0)) || hyp(s.x - x, s.z - z) > 1.9); let q = solve({ x: X, z: Z }, .6); for (let R = 2; R < 5 && !vaga(q.x, q.z); R += 1.2) for (const w of [1.571, -1.571, 0, 3.142, .8, -.8]) { const e = solve({ x: X + S(p.a + w) * R, z: Z + K(p.a + w) * R }, .6); if (vaga(e.x, e.z)) { q = e; break; } } while (L.length > ((p.c.k_torre2 ? 1 : 0) + (p.c.torx || 0))) { const s = L.shift(); this.estouraMq(p, s, 1.2 + s.nv * .5, 3); }
      const s = this.monta(p, 'torre', q.x, q.z, M, A, el, { hp: .7, T: TORRE.T, D: { ...(va === 'a' ? MORT : REB), mv: va }, x: { max: va === 'b' ? 5 : TORRE.calor } }); this.emit('mqnasce', 'torre', r2(s.x), r2(s.z)); A(2, .9, el, { kb: 1.2, srv: 1 }, s.x, s.z);
    });
    if (i === 1) this.at(.4, () => { if (p.down) return; const L = this.minhas(p, 'drone'); if (k < 1) { for (const s of L) s.fim += 2; return; } for (const s of L) this.desmonta(s); for (let n = 0; n < (va === 'a' ? 2 : 1); n++) { const s = this.monta(p, 'drone', p.x + S(p.a + 1.57 + n * 3.14) * .8, p.z + K(p.a + 1.57 + n * 3.14) * .8, M, A, el, { T: DRONE.T, nasce: .1, x: { voa: 1, n, cd: this.t + .55 + n * .16 } }); s.inv = 1e9; } });
    if (i === 2) { const jato = (X, Z, r, m, o) => { A(r, m, el, { kb: 1.3, slow: 1.6, ...o }, X, Z); };
      if (k === 1 && p.c.k_vapor) for (const q of Object.values(this.pl)) if (!q.down && this.near(q, p.x, p.z, 6 * M.ar)) { q.sh = Math.max(q.sh, Math.round(p.c.hp * .2 + p.c.def)); q.shT = this.t + 6; }
      for (let n = 0; n < 3; n++) this.at(.34 + n * .34, () => { if (p.down) return; jato(p.x, p.z, 4.2, n ? 1 : 1.3); for (const s of [...this.sv.values()]) if (s.o === p.i && s.mq && hyp(s.x - p.x, s.z - p.z) < 14) { if (!s.voa) { jato(s.x, s.z, 2.7, .55, { srv: 1 }); this.emit('jato', r2(s.x), r2(s.z), r2(2.7 * M.ar), el); } if (!n && k === 1) { if (s.mq === 'torre') this.aperta(p, s, 2); else if (!s.quente) s.fim += s.mq === 'meka' ? 2 : 1.5; } } });
      if (va === 'a') for (let n = 0; n < 4; n++) { const X = p.x + S(p.a) * (3.4 + n * 2.3), Z = p.z + K(p.a) * (3.4 + n * 2.3); this.at(.5 + n * .14, () => { jato(X, Z, 1.8, 1.25, { stun: .5, kb: .2 }); this.emit('geiser', r2(X), r2(Z), r2(1.8 * M.ar), el); }); }
      if (va === 'b') this.at(1.05, () => { const T = 4 * M.du, r = 4.6 * M.ar; this.ar.push({ o: p.i, x: p.x, z: p.z, r, e: this.t + T, n: this.t + .3, dt: .5, m: .36 * M.dm * k, el, opt: { slow: 1.2, M } }); this.emit('area', 'vapor', r2(p.x), r2(p.z), r2(r), T, p.i, el); }); }
    if (i === 3) { if (k < 1) return; const q = solve({ x, z }, .8); this.emit('mekacai', r2(q.x), r2(q.z), .95, el); this.at(.95, () => { for (const s of this.minhas(p, 'meka')) this.estouraMq(p, s, 2, 4); const s = this.monta(p, 'meka', q.x, q.z, M, A, el, { hp: 2.2, T: MEKA.T * (va === 'b' ? .53 : 1), nasce: .5, D: { mv: va }, x: { kk: k, r: 1.1, fog: this.t + 1.5 } }); s.inv = this.t + 1.5; A(4.2, 3, el, { stun: 1.1, kb: 1.8, burn: el === 'fogo', srv: 1 }, q.x, q.z); }); }
    if (i === 4) { this.emit('nuke', p.i, r2(x), r2(z), 2.7, r2(9.5 * M.ar), el); this.at(2.7, () => { A(9.5, 10.5, el, { stun: 1.8, kb: 2.8, burn: el === 'fogo' }, x, z); this.ar.push({ o: p.i, x, z, r: 6.5 * M.ar, e: this.t + 4 * M.du, n: this.t + .5, dt: .6, m: .45 * M.dm * k, el, opt: { burn: el === 'fogo', M } }); this.emit('area', 'radio', r2(x), r2(z), r2(6.5 * M.ar), 4 * M.du, p.i, el); }); }
  },
};
