// Regras das segundas armas: a troca, as adagas do Guerreiro e o cajado de guerra do Mago. A parafusadeira do Engenheiro usa o tiro da Welding Foreman.
import { est, modo, temDuas, abre2, TROCA } from './estilos.js'; import { NEU } from './runas.js'; import { solve } from './terrain.js'; import { area } from './areas.js'; import { forte } from './controle.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, R = Math.random, TAU = 6.2832, r2 = n => Math.round(n * 100) / 100, N0 = NEU(), TRES = ['fogo', 'gelo', 'raio'], sorte = () => TRES[R() * 3 | 0];
export const CLONE = { T: 15, R: 1.5, sp: 7.2, t: .5 };
export const ESTILO = {
  // ---------- troca de arma ----------
  trocaArma(p) {
    const v = p.v, t = this.t; if (!v.ar2 || !abre2(v) || p.down || p.ride || t < (p.trA || 0) || t < (p.ulT || 0)) return; if (this.presoLuta(p, 'trocar de arma')) return;
    const de = modo(v), a = v.eq.arma; v.eq.arma = v.ar2; if (a) v.ar2 = a; else delete v.ar2; const vai = modo(v);
    if (de !== vai) { const G = p.cdG || (p.cdG = {}); G[de] = p.cd; p.cd = G[vai] || [0, 0, 0, 0, 0]; }
    p.trA = t + (t - Math.max(p.hurt ?? -99, p.bate ?? -99) < 5 ? TROCA.luta : TROCA.calma); p.combo = 0; p.lastA = 0; p.ca = Math.max(p.ca, t + .22); this.recalc(p);
    const onda = v.cls === 'espada' && p.c.as?.[0]; if (v.cls === 'mago' && p.c.as?.[0]) p.maos = t + 8;
    this.emit('troca', p.i, v.eq.arma.w, r2(p.x), r2(p.z), onda ? 1 : 0); if (onda) this.at(.08, () => this.area(p, p.x, p.z, 4.2, 1, 'luz', { kb: 2.2, x: 1, M: N0 }));
  },
  // A segunda arma mora num espaço só dela: equipar uma arma do outro tipo põe ela lá
  poeReserva(p, it) { const v = p.v; if (it.sl !== 'arma' || !abre2(v) || !v.eq.arma || it.w === v.eq.arma.w) return false; if (v.ar2) v.bag.push(v.ar2); v.ar2 = it; return true; },
  // Quem a habilidade procura: perto da mira, depois o último alvo, depois o mais próximo
  alvoDe(p, x, z, alc, mira = 5) {
    let b = null, bd = 1e9; const f = this.mb.get(p.foco); for (const m of this.mb.values()) { if (m.imune || m.col && m.col !== p.i) continue; const d = hyp(m.x - p.x, m.z - p.z) - m.d.r; if (d > alc) continue; const q = hyp(m.x - x, m.z - z) - m.d.r, manso = m.d.calm && m.ag < this.t - 8; const n = q < mira ? q + (manso ? 3 : 0) : manso ? 1e8 : 100 + d - (m === f ? 50 : 0); if (n < bd && n < 1e8) { bd = n; b = m; } } return b;
  },
  // ---------- golpes básicos ----------
  adagaB(p, cb, k, M) {
    const el = M.el || 'fis', g = (t, r, w, m, o) => this.at(t, () => { if (!p.down) this.cone(p, r * M.ar, w, m * M.dm * k, el, { kb: .15 * M.kb, M, ...o }); });
    if (cb < 3) return g(.07, 2.45, 1.05, [.74, .74, .84][cb]); if (cb === 3) { g(.06, 2.6, 1.5, .48); return g(.15, 2.6, 1.5, .48); }
    g(.12, 3, 2.3, 1.55, { kb: 1.1 * M.kb, sang: .06 }); if (p.c.k_combo) g(.26, 3, 2.3, .9, { sang: .06 });
  },
  guerraB(p, cb, k, M) {
    const el = M.el || (p.c.as?.[8] && p.elU ? p.elU : TRES[cb]), o = { kb: (cb === 2 ? 1.4 : .35) * M.kb, M }, m = [1.08, 1.08, 1.7][cb] * M.dm * k;
    if (cb === 0) return this.at(.1, () => { if (!p.down) this.cone(p, 3.3 * M.ar, .75, m, el, o); }); if (cb === 1) return this.at(.11, () => { if (!p.down) this.cone(p, 3 * M.ar, 1.9, m, el, o); });
    this.at(.2, () => { if (!p.down) this.area(p, p.x + S(p.a) * 1.7, p.z + K(p.a) * 1.7, 2.7 * M.ar, m, el, o); });
  },
  // Esferas dos Elementos: o dano sai de um elemento sorteado e às vezes dos três
  esfera(p, m, mult, el, o) {
    const e = sorte(); if (!o.x && R() < .22 && this.t > (m.trioT || 0)) { m.trioT = this.t + .35; this.emit('trio', r2(m.x), r2(m.z)); for (const q of TRES) if (q !== e) this.at(.07 + R() * .06, () => { if (this.mb.has(m.i)) this.hit(p, m, mult * .4, q, { M: N0, ad: 1, x: 1, srv: o.srv, fr: .02 }); }); } return e;
  },
  // Confuso: anda sem rumo e bate em quem estiver do lado. Chefe não se confunde, mas também sofre mais dano
  confunde(p, m, T, o) { if (o.cfS) { if (o.cfS.has(m)) return; o.cfS.add(m); } m.cfV = this.t + T; m.cfP = p.i; if (forte(m) || m.d.still || m.wb) return; m.cfT = this.t + T; m.cfN = 0; if (m.st >= 2) { m.st = 1; m.tt = this.t; } },
  tonto(m, dt) {
    const t = this.t; if (m.st >= 2) { m.st = 1; m.tt = t; } m.cd = Math.max(m.cd || 0, m.cfT + .4); if (t > (m.cfN || 0)) { m.cfN = t + .35 + R() * .5; m.cfA = R() * TAU; }
    let b = null, bd = 1.5; for (const q of this.mb.values()) if (q !== m && !q.imune && !q.d.still && !q.wb) { const d = hyp(q.x - m.x, q.z - m.z) - q.d.r - m.d.r; if (d < bd) { bd = d; b = q; } }
    const vai = b ? Math.atan2(b.x - m.x, b.z - m.z) : m.cfA; m.a += Math.atan2(S(vai - m.a), K(vai - m.a)) * Math.min(1, dt * 9); if (b && bd < .5) { if (t > (m.cfB || 0)) { m.cfB = t + .9; if (this.pl[m.cfP]) b.by.add(m.cfP); this.emit('servobate', r2(b.x), r2(b.z), 0, 'fis'); this.bite(m, b, m.at * 1.4); } } else this.step(m, m.d.sp * .6 * dt);
  },
  // Aparece noutro lugar sem o clarão do teleporte comum
  salto(p, x, z, a) { const q = solve({ x, z }, .35); p.x = q.x; p.z = q.z; p.budget = Math.max(p.budget, 7); if (a !== undefined) p.a = a; this.tell(p, 'tp', r2(q.x), r2(q.z), a === undefined ? undefined : r2(a)); return q; },
  // O clone anda até o alvo do dono e repete o combo dele
  ilusao(p, s, dt) {
    const t = this.t; if (t > s.fim || p.down && t > s.fim - 1) return this.desmonta(s); if (area(p.x) !== area(s.x) || hyp(p.x - s.x, p.z - s.z) > 22) { const q = solve({ x: p.x - S(p.a) * 1.5, z: p.z - K(p.a) * 1.5 }, .4); s.x = q.x; s.z = q.z; s.tg = 0; }
    if (t > s.ver) { s.ver = t + .25; const m = this.mira(p, s.x, s.z, 14); s.tg = m && hyp(m.x - p.x, m.z - p.z) < 18 ? m.i : 0; } const m = this.mb.get(s.tg); let tx, tz, para, v = CLONE.sp;
    if (m) { tx = m.x; tz = m.z; para = m.d.r + CLONE.R; } else { tx = p.x + K(p.a) * 1.7 - S(p.a) * .6; tz = p.z - S(p.a) * 1.7 - K(p.a) * .6; para = .5; }
    const dx = tx - s.x, dz = tz - s.z, d = hyp(dx, dz); if (d > .1) { const a = d > para || m ? Math.atan2(dx, dz) : p.a; s.a += Math.atan2(S(a - s.a), K(a - s.a)) * Math.min(1, dt * 12); }
    if (d > para) { const w = Math.min(d - para, (m ? v : Math.min(v * 1.2, 2 + d * 2.6)) * dt); s.x += dx / d * w; s.z += dz / d * w; solve(s, .35); s.st = 1; if (d > para + .5) return; }
    if (!m) { s.st = 0; return; } if (t < s.cd) return; const cb = s.cb = (s.cb + 1) % 3, e = s.M0.el || TRES[cb]; s.cd = t + CLONE.t + (cb === 2 ? .16 : 0); s.st = 2; this.emit('cloneA', s.i, cb, r2(s.a), e);
    this.at(cb === 2 ? .2 : .11, () => { if (!this.sv.has(s.i) || !this.pl[p.i]) return; this.area(p, s.x + S(s.a) * 1.3, s.z + K(s.a) * 1.3, 1.9 * s.M0.ar, [.4, .4, .62][cb] * s.M0.dm, e, { kb: .2, srv: 1, M: { ...s.M0, el: '' } }); });
  },
};
