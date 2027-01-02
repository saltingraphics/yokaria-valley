// Efeitos dos talentos de Ascensão. Cada um envolve um método do Sim e só age para quem tem o talento, sem mexer nas regras da classe.
import { solve } from './terrain.js'; import { NOTAS } from './data.js'; import { NEU, skillOf } from './runas.js'; import { FROTA } from './soldador.js'; import { modo } from './estilos.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, R = Math.random, TAU = 6.2832, r2 = n => Math.round(n * 100) / 100, N0 = NEU(), adif = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
const tem = (p, c, i) => !!(p && p.v && p.v.cls === c && p.c.as && p.c.as[i]);
// Duas cargas com um relógio reserva. O principal é o que a tela mostra
const carga = (p, k, t, novo) => { const q = p.cg2 || (p.cg2 = {}), r = q[k] || 0; if (r <= t) { q[k] = novo; return t + .32; } q[k] = novo; return r; };
export function ascende(P) {
  const em = (nome, f) => { const o = P[nome]; if (!o) throw new Error('Ascensão: falta ' + nome); P[nome] = function (...a) { return f.call(this, o.bind(this), ...a); }; };
  // ---------- magias ----------
  em('skill', function (o, p, a) {
    const i = a.i | 0, t = this.t, c = p.v.cls; if (!p.c.as || i < 0 || i > 4) return o(p, a); const cd0 = p.cd[i], en0 = p.en, mp0 = p.mp; let preco = 0, falta = 0;
    if (i < 4 && (tem(p, 'necro', 5) || tem(p, 'mago', 5))) { const Q = skillOf(p.v, i, p.M[i]), mp = this.modsP(p).includes('seco') ? Math.round(Q.mp * 1.3) : Q.mp; if (!Q.blood && (c === 'necro' || p.mp < mp)) { preco = Math.min(p.c.hp * .12, p.c.hp * .4 * mp / p.c.mp); if (c === 'necro') preco = Math.max(preco * 1.5, p.c.hp * .02); /* Pacto do Necromante: metade a mais, e nunca menos de 2% da vida (pedido do João, 02/01/2027) */ if (p.hp <= preco + 1) return; falta = 1; p.mp += mp; } }
    o(p, a); const foi = i === 4 ? en0 >= 100 && p.en < 100 : p.cd[i] !== cd0; if (falta) { p.mp = mp0; if (foi) p.hp -= preco; } if (!foi) return;
    p.elU = skillOf(p.v, i, p.M[i]).el; if (i < 4 && p.maos > t) { p.maos = 0; p.cd[i] = t + .3; this.tell(p, 'livre', i); } const md = modo(p.v); if (i === 0 && md === 'espada' && tem(p, 'espada', 2)) p.cd[0] = carga(p, 's0', t, p.cd[0]); if (i === 2 && md === 'espada' && tem(p, 'espada', 3)) p.guT = t + .5;
    if (i < 4 && tem(p, 'bardo', 3)) { if (p.muU !== undefined && p.muU !== i && t - p.muT < 6) { const D = { 0: [['dmg', 14]], 1: [['red', 12], ['vatk', 12]], 2: [['crit', 10]], 3: [['vel', 22], ['reg', 1.5]] }; for (const q of this.plateia(p, p.x, p.z, 10)) { for (const j of [i, p.muU]) for (const [k, v] of D[j]) this.bencao(p, q, k, v, 4); this.emit('bencao', q.i, D[i][0][0]); } } p.muU = i; p.muT = t; }
    if (i === 4 && tem(p, 'eng', 5) || i === 4 && tem(p, 'weld', 5)) for (const s of this.sv.values()) if (s.o === p.i && s.mq) { s.hp = s.mh; this.emit('aperta', s.i, r2(s.x), r2(s.z), 3); }
    if (i === 4 && tem(p, 'espada', 4)) { const x = p.x, z = p.z; this.at(.8, () => { (this.bnr || (this.bnr = [])).push({ x, z, r: 6.5, e: this.t + 8 }); this.emit('area', 'estandarte', r2(x), r2(z), 6.5, 8, p.i, 'luz'); }); }
  });
  em('cast', function (o, p, i, x, z, k) {
    if (!p.c.as) return o(p, i, x, z, k); const c = modo(p.v), M = p.M[i], troca = q => { const L = p.M; L[i] = { ...M, ...q }; try { o(p, i, x, z, k); } finally { L[i] = M; } }, el = skillOf(p.v, i, M).el, dano = (t, X, Z, r, m, e, op) => this.at(t, () => this.area(p, X, Z, r * M.ar, m * M.dm * k, e || el, { ...op, M }));
    if (c === 'arco' && i === 3 && p.c.as[9] && M.va !== 'b') return troca({ va: 'a' }); if (c === 'bardo' && i === 1 && p.c.as[9]) return troca({ du: M.du * 1.5 }); if (c === 'pist' && i === 2 && p.c.as[4] && !M.va) return troca({ va: 'a' });
    o(p, i, x, z, k); if (c === 'arco' && i === 0 && p.c.as[0]) this.at(.12, () => { for (const d of [-.42, 0, .42]) this.shoot(p, 'fl', p.a + d, { el, sp: 24, l: .62, m: .6 * k, r: .4, kb: .6 }, M); });
    if (c === 'mago' && i === 3 && p.c.as[3]) { for (let t = .6; t < 2.6; t += .3) this.at(t, () => this.pull(x, z, 9.5 * M.ar, .5)); dano(2.85, x, z, 7, 1.1, el, { kb: 1.6, stun: .5 }); this.at(2.85, () => this.emit('bm', r2(x), r2(z), r2(7 * M.ar), el)); }
    if (c === 'mago' && i === 4 && p.c.as[4] && k === 1) for (let n = 0; n < 3; n++) { const a = R() * TAU, X = x + S(a) * 5.5, Z = z + K(a) * 5.5; this.at(1.5 + n * .35, () => this.emit('bm', r2(X), r2(Z), r2(3.2 * M.ar), el)); dano(1.5 + n * .35, X, Z, 3.2, 1.5, el, { kb: 1, burn: el === 'fogo' }); }
    if (c === 'bardo' && i === 4 && p.c.as[0] && k === 1) this.at(1.1, () => { for (const q of Object.values(this.pl)) if (q.down && hyp(q.x - x, q.z - z) < 9 * M.ar) { q.down = 0; q.hp = Math.round(q.c.hp * .4); q.inv = this.t + 2; this.stat(p, 'rv'); this.emit('up', q.i); } });
    if (c === 'bardo' && i === 3 && p.c.as[8] && k === 1) { const q = this.plateia(p, p.x, p.z, 14, 0).sort((a, b) => a.hp / a.c.hp - b.hp / b.c.hp)[0]; if (q) { const T = 6 * M.du; this.bencao(p, q, 'vel', 22, T); this.bencao(p, q, 'reg', 2, T); this.emit('borb', q.i, r2(T), el, 0); } }
    if (c === 'necro' && i === 2 && p.c.as[7] && k === 1) { p.sh = Math.max(p.sh, Math.round(p.c.hp * .14)); p.shT = Math.max(p.shT || 0, this.t + 6); }
    if (c === 'necro' && i === 3 && p.c.as[8]) this.at(.2, () => this.pull(p.x, p.z, 8.5 * M.ar, 3.4)); if (c === 'necro' && i === 4 && p.c.as[4]) { const t = 3.05; dano(t, x, z, 8, 2.4, el, { stun: .8, kb: 1 }); this.at(t, () => this.emit('caveirao', r2(x), r2(z), 6, r2(8 * M.ar), el)); }
    if (c === 'pist' && i === 0 && p.c.as[2] && k === 1) for (let n = 0; n < 5; n++) this.at(.76 + n * .05, () => { for (let j = 0; j < 4; j++) this.shoot(p, 'bala', p.a + n * .62 + j * TAU / 4, { el, sp: 26, l: .3, m: .4, r: .42, kb: .4, fr: .3 }, M); });
    if (c === 'pist' && i === 3 && p.c.as[5] && k === 1) { const a = p.a, X = p.x - S(a) * 4, Z = p.z - K(a) * 4; this.at(1.5, () => this.linhaTrem(p, X, Z, a, M, .5, el)); }
    if (c === 'pist' && i === 4 && p.c.as[0] && k === 1) for (const t of [1.15, 2.05]) this.at(t, () => { for (const m of this.mb.values()) if (hyp(m.x - x, m.z - z) < 11 * M.ar) { m.slowT = Math.max(m.slowT, this.t + 2); if (!m.d.boss && !m.rk && !m.chefe) m.stunT = Math.max(m.stunT, this.t + 1); } });
  });
  // ---------- golpes e tiros ----------
  em('shoot', function (o, p, k, a, op, M) {
    if (!p.v || !p.c || !p.c.as) return M ? o(p, k, a, op, M) : o(p, k, a, op); const c = p.v.cls, A = p.c.as, B = M || p.M[5], w = (p.v.eq.arma && p.v.eq.arma.w) || 'pistola', bas = c === 'pist' && B === p.M[5]; op = { ...op };
    if (c === 'arco') { if (k === 'vend' && A[1]) op.rt = 1; if (A[2] && (k === 'fl' || k === 'vend')) op.l *= 2; if (A[7] && k === 'fl') op.home = 1; }
    if (c === 'mago' && k === 'buraco' && A[3]) { op.pull = 2.6; M = { ...B, fim: 1 }; } if (c === 'bardo') { if (k === 'nota' && A[1]) M = { ...B, fork: B.fork + 1 }; if ((k === 'javali' || k === 'javaliG') && A[2]) op.rt = 1; }
    if (bas) { if (A[7] && p.quT && this.t - p.quT > 1) { op.pc = (op.pc || 0) + 9; op.r *= 1.2; this.at(0, () => { p.quT = this.t; }); } if (A[8] && (w === 'escopeta' || w === 'sniper')) { op.splash = w === 'sniper' ? 2.2 : 1.3; op.pc = 0; } if (A[1] && (w === 'pistola' || w === 'rifle')) { const L = [...this.mb.values()].filter(m => !m.imune && (!m.d.calm || m.ag > this.t - 8) && hyp(m.x - p.x, m.z - p.z) < 14 && adif(Math.atan2(m.x - p.x, m.z - p.z), a) < 1).sort((q, b) => q.i - b.i); if (L.length) { const m = L[(p.dmI = (p.dmI | 0) + 1) % L.length]; a = Math.atan2(m.x - p.x, m.z - p.z); } } }
    if (c === 'necro' && k === 'alma' && A[2]) { op.m *= .6; o(p, k, a + .17, op, B); return o(p, k, a - .17, op, B); } return o(p, k, a, op, M || B);
  });
  em('cone', function (o, p, r, w, m, el, op) { const n = o(p, r, w, m, el, op); if (n && tem(p, 'espada', 1)) { p.solN = (p.solN || 0) + 1; if (p.solN >= 4) { p.solN = 0; this.shoot(p, 'onda', p.a, { sp: 18, l: .5, m: .8, r: .9, el: 'luz' }, p.M[5]); } } return n; });
  em('hit', function (o, p, m, mult, el = 'fis', op = {}) {
    const P0 = p && this.pl[p.i]; if (!P0 || !P0.c.as || !this.mb.has(m.i)) return o(p, m, mult, el, op); p = P0; const c = p.v.cls, A = p.c.as, t = this.t, h0 = m.hp, en0 = p.en, X = m.x, Z = m.z, fe = m.ct && m.ct.e;
    if (c === 'bardo' && A[5] && t - (p.bate ?? -99) > 8 && t - (p.hurt || -99) > 8 && p.en < 400 / NOTAS) { p.en = 400 / NOTAS; this.emit('livro', p.i, 4, 0); }
    if (c === 'pist' && A[9] && p.rol && op.pj) { op = { ...op, cr: 1 }; p.rol = 0; } if (c === 'mago' && A[7] && el === 'gelo' && op.stun) op = { ...op, stun: op.stun + 1 }; if (c === 'necro' && op.root) m.jaT = t + 1.2;
    if (c === 'pist' && A[6] && !op.ad && !(this.mb.has(p.proc) && this.mb.get(p.proc).ag > t - 10)) { p.proc = m.i; this.emit('dmg', m.i, r2(X), r2(Z), 0, 0, 'fis', 'Procurado', p.i); }
    if (c === 'espada' && A[7] && op.stun && (m.d.boss || m.chefe) && !m.imune && t > (p.qmT || 0)) { p.qmT = t + 20; m.stunT = Math.max(m.stunT, t + .5); this.emit('dmg', m.i, r2(X), r2(Z), 0, 0, 'fis', 'Quebrou', p.i); }
    o(p, m, mult, el, op); const d = Math.max(0, h0 - Math.max(0, m.hp)), foi = d > 0 && m.hp <= 0; if (!d) return;
    if (c === 'espada' && A[9] && p.en > en0) { let n = 0; for (const b of this.mb.values()) if (hyp(b.x - p.x, b.z - p.z) < 6 && ++n > 5) break; p.en = Math.min(100, p.en + (p.en - en0) * .12 * n); }
    if (c === 'mago' && A[7] && m.ct && m.ct.k === 'g' && m.ct.e > t && m.ct.e !== fe) { m.ct.e += 1; m.ct.p += 1; m.stunT = Math.max(m.stunT, m.ct.e); }
    if (c === 'necro' && A[9] && el === 'alma' && !op.ad) { m.vD = Math.max(m.vT > t ? m.vD : 0, d * .06); m.vT = t + 4; m.vBy = p.i; } if (c === 'arco' && A[5] && op.root) this.heal(p, Math.min(d * .3, p.c.hp * .02));
    if (c === 'arco' && A[6] && !op.ad && !op.x) { p.vna = p.vna && p.vna[0] === m.i ? [m.i, p.vna[1] + 1] : [m.i, 1]; if (p.vna[1] >= 3) { p.vna = 0; m.vD = Math.max(m.vT > t ? m.vD : 0, d * .12); m.vT = t + 4; m.vBy = p.i; } }
    if (!foi) return; if (c === 'espada' && A[6]) p.cd[3] = t; if (c === 'arco' && A[8]) this.buff(p, 'corda', 1, 4); if (c === 'pist' && A[3] && op.M && op.M.i === 1) p.cd[1] = Math.min(p.cd[1], t + .3); if (c === 'necro' && A[3] && m.jaT > t) this.possui(p, m, 15);
    if (c === 'pist' && A[6] && p.proc === m.i) { p.proc = 0; p.dashT = t; this.scatter(p, X, Z, { g: Math.round(m.d.g * (1 + (m.lv - 1) * .12)), m: [], i: [], r: [] }, m.d.r); }
    if (c === 'mago' && A[2] && (m.burnT > t || el === 'fogo') && t > (p.brT || 0)) { p.brT = t + .12; this.at(.06, () => { this.emit('fx', 'expl', r2(X), r2(Z), 'fogo'); this.area(p, X, Z, 2.6, .8, 'fogo', { x: 1, kb: .4, M: N0 }); }); }
  });
  em('uCrit', function (o, p, m, mult) { o(p, m, mult); if (tem(p, 'mago', 9) && this.t > (p.trT || 0) && this.mb.has(m.i)) { p.trT = this.t + 1; const x = m.x, z = m.z; this.emit('chain', [[r2(x + .4), r2(z - 3)], [r2(x), r2(z)]], 'raio'); this.at(.06, () => this.area(p, x, z, 1.3, .7, 'raio', { x: 1, M: N0 })); } });
  // ---------- corpo: esquiva, dano, cura ----------
  em('dash', function (o, p) {
    const d0 = p.dashT, t = this.t; o(p); if (p.dashT === d0 || !p.c.as) return; p.rol = 1; if (tem(p, 'arco', 3)) p.dashT = carga(p, 'esq', t, p.dashT);
    if (tem(p, 'espada', 8)) for (let n = 0; n < 4; n++) this.shoot(p, 'faca', p.a + .785 + n * 1.5708, { sp: 22, l: .4, m: .5, r: .4, el: 'fis', kb: .2, sang: .08 }, N0);
    if (tem(p, 'mago', 6)) for (let n = 0; n < 3; n++) this.mark(p, p.x + S(p.a) * n * 1.7, p.z + K(p.a) * n * 1.7, p.M[5], p.elU || 'raio', 1.3, 2.5, .22);
    if (tem(p, 'necro', 6)) { p.sumT = t + 1; p.inv = Math.max(p.inv, t + 1); for (const m of this.mb.values()) if (m.tg === p.i) m.tg = 0; this.emit('fx', 'warp', r2(p.x), r2(p.z)); }
  });
  em('hurt', function (o, p, n, x, z, el) {
    if (p.srv) return o(p, n, x, z, el); const t = this.t; if (p.down || t < p.inv) return o(p, n, x, z, el);
    if (p.guT > t && tem(p, 'espada', 3)) { p.guT = 0; p.inv = t + .4; let b = null, bd = 6; for (const m of this.mb.values()) { const d = hyp(m.x - (x ?? p.x), m.z - (z ?? p.z)) - m.d.r; if (d < bd) { bd = d; b = m; } } this.emit('block', p.i); if (b) this.hit(p, b, Math.min(5, n / p.c.atk), 'luz', { M: N0, x: 1, kb: 1.2 }); return; }
    if (this.bnr) { this.bnr = this.bnr.filter(b => b.e > t); if (this.bnr.some(b => hyp(b.x - p.x, b.z - p.z) < b.r)) { n *= .85; p.vnT = 0; } } if (tem(p, 'bardo', 6)) n *= 1 - .04 * Math.min(5, this.plateia(p, p.x, p.z, 12, 0).length);
    if (tem(p, 'arco', 4) && t > (p.cinT || 0)) { const u = p.ultT, k = p.c.ultimo, h0 = p.c.hp; p.c.ultimo = 1; p.ultT = 0; o(p, n, x, z, el); const usou = p.ultT > t; p.c.ultimo = k; p.ultT = u; if (usou) { p.cinT = t + 180; p.hp = Math.round(h0 * .4); this.tell(p, 'msg', 'Cinzas da Fênix trouxe você de volta.'); } return; } return o(p, n, x, z, el);
  });
  em('heal', function (o, p, n) { const falta = p.c.hp - p.hp; o(p, n); if (n > falta && !p.down && tem(p, 'bardo', 7)) { p.sh = Math.min(Math.max(p.sh, Math.round(p.c.hp * .25)), Math.round((p.shT > this.t ? p.sh : 0) + n - falta)); p.shT = Math.max(p.shT || 0, this.t + 6); } });
  em('possui', function (o, p, m, T) { const a = new Set(this.sv.keys()); o(p, m); if (T) for (const [i, s] of this.sv) if (!a.has(i)) s.fim = this.t + T; });
  em('alvos', function (o) { const L = o(), t = this.t; return L.some(p => p.sumT > t) ? L.filter(p => !(p.sumT > t)) : L; });
  // ---------- servos e máquinas ----------
  em('levanta', function (o, p, M, k = 1, P = []) { const a = new Set(this.sv.keys()); o(p, M, k, P); const f = (tem(p, 'necro', 0) ? .85 : 1) * (tem(p, 'necro', 1) ? 2 : 1); if (f !== 1) for (const [i, s] of this.sv) if (!a.has(i)) { s.dm *= f; s.mh = Math.round(s.mh * f); s.hp = s.mh; if (f > 1) { s.ge = 1; s.r = Math.min(1.4, s.r * 1.3); } } });
  em('monta', function (o, p, mq, ...a) { const s = o(p, mq, ...a); if (!p.c.as) return s; if (tem(p, 'eng', 0) && mq === 'meka') s.fim += 10; if (tem(p, 'eng', 6) && mq === 'drone') s.fim = 1e12; if (tem(p, 'eng', 4) || tem(p, 'weld', 4)) { s.sh = s.shM = Math.round(s.mh * .3); s.shT = 1e12; } return s; });
  em('maquina', function (o, p, s, dt) {
    const A = p.c.as || {}, cd = s.cd; if (s.mq === 'drone' && s.fim > 1e11 && !tem(p, 'eng', 6)) s.fim = this.t + 1; if (s.mq === 'bast') { s.f0 ??= s.f; s.f = s.f0 * (1 - .15 * (p.c.basx || 0)); if (!s.fora) { const L = this.bastioes(p); if (L.length > FROTA(p) && L[0] === s) return this.desmonta(s); } } o(p, s, dt); if (s.cd === cd) return;
    if (s.mq === 'torre' && p.c.torx) s.cd = this.t + (s.cd - this.t) * (1 + .22 * p.c.torx); if (s.mq === 'drone' && A[6] && s.fim > 1e11) s.cd += .34;
  });
  em('aperta', function (o, p, s, n) { o(p, s, n); if (!tem(p, 'eng', 3) || this.t < (s.rpT || 0)) return; const m = this.mb.get(s.tg); if (!m) return; s.rpT = this.t + .3; if (s.mq === 'torre' && s.dm) this.golpeS(p, s, m); else if (s.mq === 'meka') this.hit(p, m, 1.1 * s.f, s.el === 'fogo' ? 'fis' : s.el, { srv: 1, M: s.M, kb: .2 }); });
  em('caiBast', function (o, s) { const p = this.pl[s.o]; o(s); if (tem(p, 'weld', 7)) this.at(20, () => { if (!this.pl[p.i] || p.v.cls !== 'weld' || p.down || !p.sucata || this.bastioes(p).length >= FROTA(p)) return; const m1 = p.M[1]; p.sucata--; this.poeBast(p, p.x + 1.5, p.z + 1, 1, m1, (r, m, e, op, X, Z) => this.area(p, X, Z, r * m1.ar, m * m1.dm, e, { ...op, kb: (op && op.kb || 0) * m1.kb, M: m1 }), m1.el || 'fis', .6); this.tell(p, 'msg', 'Um Bastião voltou sozinho.'); }); });
  // ---------- o que corre com o tempo ----------
  em('step1', function (o, dt) {
    o(dt); for (const p of Object.values(this.pl)) { if (!p.c.as || p.down) continue; if (tem(p, 'espada', 5) && p.hp < p.c.hp * .35) p.hp = Math.min(p.c.hp, p.hp + p.c.hp * .03 * dt);
      if (tem(p, 'pist', 7)) { const d = hyp(p.x - (p.quX ?? 1e9), p.z - (p.quZ ?? 1e9)); if (d > .05) { p.quX = p.x; p.quZ = p.z; p.quT = this.t; } } if (tem(p, 'bardo', 4) && this.t > (p.anT || 0)) { p.anT = this.t + 1; for (const q of this.plateia(p, p.x, p.z, 11)) if (!(this.bv(q, 'vel') >= 8)) this.buff(q, 'vel', 8, 2.2); } }
  });
}
