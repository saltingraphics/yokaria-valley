// Controle: congelar, chocar e atordoar. Gelo e raio só prendem quando a barra enche, em qualquer monstro (Claude 1, 02/01/2027: antes o comum travava em 3 acertos ou na hora). Chefe, raro e elite enchem uma barra até 100%;
// quando ela estoura o efeito é inteiro, e depois vem um tempo de proteção em que nada enche. Cada estouro deixa o próximo mais difícil.
export const CTN = { g: ['Congelado', 4, '#8fdcff'], r: ['Em choque', 2, '#c59bff'], a: ['Atordoado', 2, '#ffe27a'], q: ['Vulnerável', 4, '#ff9a6a'] }, PROT = 8, VULN = { t: 4, comum: .02, chefe: .1 }, RITMO = 14, RGR = 10, COMUM = { teto: 45, ritmo: 20, toque: 12, preso: 20 }, CHOQUE = 15, CORTA = { f: .5, t: 6 };
export const forte = m => !!(m.d.boss || m.d.elite || m.d.anel || m.chefe || m.big || m.rk || m.abg);
const C0 = { g: 2, r: .8 }, novo = () => ({ g: 0, r: 0, a: 0, bg: RITMO, br: RITMO, ba: RITMO, u: 0, v: 0, n: 0, k: '', e: 0, p: 0, q: 0, qb: RITMO, qn: 0, qe: -99 });
// Chefe de verdade: world boss, chefe e guardião. Raro e único contam como monstro comum na runa Quebra-Escudo
export const chefao = m => !!(m.d.boss || m.d.elite || m.d.anel || m.chefe || m.wb || m.abg);
export const CONTROLE = {
  // As barras esvaziam sozinhas quando ninguém insiste; o ritmo (balde) impede que mil acertos por segundo congelem na hora
  ctPassa(m) { const c = m.ct || (m.ct = novo()), dt = this.t - c.u; if (dt <= 0) return c; c.u = this.t; const f = m.rk && !m.d.boss && !m.chefe ? 2 : 1; const F = forte(m); for (const k of ['g', 'r', 'a']) { const R = k === 'a' ? RITMO * f : F ? RGR * f : COMUM.ritmo, teto = k !== 'a' && !F ? COMUM.teto : R; c['b' + k] = Math.min(teto, c['b' + k] + dt * R); if (this.t - c.v > 3) c[k] = Math.max(0, c[k] - dt * 8); } c.qb = Math.min(F ? RITMO : COMUM.teto, c.qb + dt * (F ? RITMO : COMUM.ritmo)); if (this.t - c.v > 3) c.q = Math.max(0, c.q - dt * 8); return c; },
  // Runa Quebra-Escudo: enche a própria barra; em 100% o monstro fica vulnerável por 4 s e todos batem mais forte nele. Depois, a mesma proteção das outras
  ctQuebra(m, q) { const c = this.ctPassa(m); if (this.t < c.qe + PROT) return; const g = Math.min(c.qb, forte(m) ? q : q + COMUM.toque); c.qb -= g; c.q += g / (1 + .25 * Math.min(4, c.qn)); c.v = this.t; if (c.q < 100) return; c.q = 0; c.qn++; c.qe = this.t + VULN.t; this.emit('ctl', m.i, Math.round(m.x * 100) / 100, Math.round(m.z * 100) / 100, 'q', VULN.t, forte(m) ? 1 : 0); },
  vulnera(m) { return m.ct && m.ct.qe > this.t ? chefao(m) ? VULN.chefe : VULN.comum : 0; },
  // Runa Corta-Cura: metade do que o monstro recuperaria
  curaM(m, n) { m.hp = Math.min(m.mh, m.hp + (m.cuT > this.t ? n * CORTA.f : n)); },
  ctSoma(m, k, q, s = 0) { // s: segundos que o golpe prenderia; no gelo e no raio isso enche a barra, não trava na hora
    const c = this.ctPassa(m); if (this.t < c.p) return; if (!forte(m)) { if (k === 'a') return; const g = Math.min(c['b' + k], COMUM.toque + COMUM.preso * s); c['b' + k] -= g; c[k] += g / (1 + .25 * Math.min(4, c.n)); c.v = this.t; if (c[k] >= 100) this.ctCheia(m, k, C0[k], 5); return; }
    const g = Math.min(c['b' + k], q + s * 6); c['b' + k] -= g; c[k] += g / (1 + .25 * Math.min(4, c.n)); c.v = this.t; if (c[k] >= 100) this.ctCheia(m, k, CTN[k][1], PROT);
  },
  ctCheia(m, k, T, prot) {
    const c = m.ct; c.g = c.r = c.a = 0; c.n++; c.k = k; c.e = this.t + T; c.p = this.t + T + prot; m.stunT = Math.max(m.stunT, c.e); if (k === 'r') m.chT = this.t + T + 4;
    // Golpe que estava sendo armado se perde; quem está no meio de um salto continua dele ao descongelar
    if (m.st === 3) m.tt += T; else if (m.st >= 2) { m.st = 1; m.tt = this.t; } m.cd = Math.max(m.cd || 0, c.e + .6); this.emit('ctl', m.i, Math.round(m.x * 100) / 100, Math.round(m.z * 100) / 100, k, T, forte(m) ? 1 : 0);
  },
  atordoa(m, s) {
    if (forte(m)) return this.ctSoma(m, 'a', 3 + s * 12); if (this.t > (m.stR || 0)) m.stN = 0; const f = [1, .7, .45, .25, 0][Math.min(4, m.stN || 0)]; m.stN = (m.stN || 0) + 1; m.stR = this.t + 5; if (!f) return; m.stunT = Math.max(m.stunT, this.t + s * f); if (m.st >= 2) { m.st = 1; m.tt = this.t; }
  },
  // [gelo %, choque %, atordoar %, efeito em curso, segundos dele, segundos de proteção, outros estados]
  ctView(m) { if (!forte(m)) return 0; const T = this.t, c = this.ctPassa(m), o = (m.vT > T ? 1 : 0) | (m.sgT > T ? 2 : 0) | (m.mkT > T ? 4 : 0) | (m.chT > T ? 8 : 0) | (m.cuT > T ? 16 : 0), qe = c.qe > T ? Math.ceil(c.qe - T) : 0, qq = Math.round(c.q), v = [c.g, c.r, c.a].map(Math.round), e = c.e > T ? Math.ceil(c.e - T) : 0, p = !e && c.p > T ? Math.ceil(c.p - T) : 0; return o || e || p || qe || qq || v[0] || v[1] || v[2] ? [...v, e ? c.k : '', e, p, o, ...(qe || qq ? [qq, qe] : [])] : 0; },
};
