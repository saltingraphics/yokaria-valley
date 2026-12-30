// Efeitos das Artes das Armas. Cada um envolve um método do Sim e só age para quem tem o talento com a arma certa na mão.
import { solve } from './terrain.js'; import { NOTAS, tropa } from './data.js'; import { NEU, skillOf } from './runas.js'; import { modo } from './estilos.js'; import { temArte, livreArte, arteDe, abertoA, soltaA, NNO } from './artes.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, R = Math.random, TAU = 6.2832, r2 = n => Math.round(n * 100) / 100, N0 = NEU(), adif = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b))), ELE = ['fogo', 'gelo', 'raio'];
const tem = (p, c, i) => !!(p && p.v && p.v.cls === c && p.c.aw && p.c.aw[i]);
// Runas do ataque básico: a lista 5, ou nenhuma quando falta mana para elas
const bas = (p, M) => !!M && (M.i === 5 || !!p.semMana && !M.i && !M.n);
export function artes(P) {
  const em = (nome, f) => { const o = P[nome]; if (!o) throw new Error('Artes: falta ' + nome); P[nome] = function (...a) { return f.call(this, o.bind(this), ...a); }; };
  const servos = (E, p) => [...E.sv.values()].filter(s => s.o === p.i && !s.mq);
  // Um golpe que derrubaria: em vez disso o herói fica com a fração f da vida
  const segura = (E, o, p, a, f) => { const u = p.ultT, k = p.c.ultimo, h = p.c.hp, n0 = E.ev.length; p.c.ultimo = 1; p.ultT = 0; o(p, ...a); const usou = p.ultT > E.t; p.c.ultimo = k; p.ultT = u; if (usou) { p.hp = Math.max(1, Math.round(h * f)); E.ev = E.ev.filter((e, i) => i < n0 || !(e[1] === 'msg' && /Último Suspiro/.test(e[2]))); } return usou; };
  // Mexe nos projéteis que acabaram de nascer
  const novos = (E, faz, muda) => { const n0 = E.pr.length; faz(); for (let i = n0; i < E.pr.length; i++) if (!E.pr[i].foe) muda(E.pr[i]); };
  // ---------- ataque básico ----------
  em('attack', function (o, p, a, rep) {
    const A = p.c && p.c.aw; if (!A || rep) return o(p, a, rep); const t = this.t, ca = p.ca, ult = p.lastA || -99, c = p.v.cls; if (t < ca) return;
    // seguido: o dedo não saiu do botão desde o último golpe
    const seg = t - ult < Math.max(.34, (p.atT || .4) * 1.35); if (!seg) p.segI = t; p.segN = seg ? (p.segN || 0) + 1 : 0;
    if (c === 'pist') { if (A[0]) { if (seg) this.buff(p, 'vatk', Math.min(30, p.segN * 3), 1); else if (p.bf && p.bf.vatk && p.bf.vatk[2] === 1) p.bf.vatk[1] = 0; } if (A[3] && t - ult > 2) this.buff(p, 'vatk', 60, 1.3); }
    p.basN = ((p.basN || 0) + 1) % 60; p.dupla = c === 'pist' && A[4] && p.segN % 2 === 1 ? 1 : 0; o(p, a); if (p.ca === ca) return; p.atT = p.ca - t; if (p.dupla) p.ca = t + p.atT * 2;
    if (c === 'espada' && A[6] && p.somT > t) { p.somT = 0; this.at(.2, () => { if (p.down) return; const u = p.a + 1.5708; this.attack(this.lado(p, S(u) * 1.1, K(u) * 1.1), a, .6); }); }
    if (c === 'eng' && A[4]) for (const s of this.sv.values()) if (s.o === p.i && s.mq && t > s.nasce) { const d = hyp(s.x - p.x, s.z - p.z); if (d < 13 && adif(Math.atan2(s.x - p.x, s.z - p.z), p.a) < (d < 2 ? 1 : .3) && s.hp < s.mh) { s.hp = Math.min(s.mh, s.hp + s.mh * .03); if (t > (s.sdT || 0)) { s.sdT = t + .5; this.emit('aperta', s.i, r2(s.x), r2(s.z), 1); } } }
  });
  em('adagaB', function (o, p, cb, k, M) { if (!tem(p, 'espada', 4)) return o(p, cb, k, M); o(p, cb, k * .5, M); this.at(.09, () => { if (!p.down) o(p, cb, k * .5, M); }); });
  em('guerraB', function (o, p, cb, k, M) {
    const A = p.v.cls === 'mago' && p.c.aw; if (!A) return o(p, cb, k, M); const t = this.t;
    if (cb === 2 && A[4]) { const el = M.el || ELE[cb]; this.at(.2, () => { if (p.down) return; this.area(p, p.x, p.z, 3.9 * M.ar, 1.85 * M.dm * k, el, { kb: 1.4 * M.kb, M }); this.emit('pulso', r2(p.x), r2(p.z), r2(3.9 * M.ar), el); }); } else o(p, cb, k, M);
    if (k < 1) return; if (cb === 2 && A[6]) this.at(.22, () => { if (!p.down && p.bate > t) this.heal(p, p.c.hp * .02); });
    if (A[7]) { p.punN = (p.punN || 0) + 1; if (p.punN % 5 === 0) { const e = ELE[(p.punN / 5 | 0) % 3]; this.at(.22, () => { if (p.down) return; const x = p.x + S(p.a) * 1.8, z = p.z + K(p.a) * 1.8; this.emit('fx', 'expl', r2(x), r2(z), e); this.area(p, x, z, 2.6, .6, e, { x: 1, kb: .5, M: N0 }); }); } }
  });
  // ---------- tiros ----------
  em('shoot', function (o, p, k, a, op, M) {
    const vai = () => M ? o(p, k, a, op, M) : o(p, k, a, op), A = p.v && p.c && p.c.aw; if (!A) return vai(); const c = p.v.cls, B = bas(p, M || p.M[5]);
    if (c === 'mago' && k === 'orb' && A[0]) return novos(this, vai, q => { q.ch = (q.ch || 0) + 1; q.viv = .5; });
    if (c === 'arco' && k === 'fenix' && A[11]) { op = { ...op, m: op.m * .56 }; for (const s of [-.16, .16]) M ? o(p, k, a + s, op, M) : o(p, k, a + s, op); return; }
    if (c === 'arco' && k === 'fl' && B) return novos(this, vai, q => { if (A[0] && this.t - (p.segI ?? this.t) > .7) q.pc = (q.pc || 0) + 2; if (A[3] && p.basN % 6 === 0) q.pc = (q.pc || 0) + 30; });
    if (c === 'pist' && B) return novos(this, vai, q => { if (A[1] && !p.bala) { q.pc = (q.pc || 0) + 2; q.ch = (q.ch || 0) + 2; } if (p.dupla) { q.m *= 2; q.r *= 1.1; } });
    return vai();
  });
  em('hit', function (o, p, m, mult, el = 'fis', op = {}) {
    const P0 = p && this.pl[p.i], A = P0 && P0.c.aw; if (!A || !this.mb.has(m.i) || m.imune) return o(p, m, mult, el, op); p = P0; const c = p.v.cls, t = this.t, B = bas(p, op.M), pri = !op.ad && !op.x && !op.srv, h0 = m.hp, q0 = m.burnT, x = m.x, z = m.z;
    if (c === 'espada' && A[7] && p.botT > t && pri) { p.botT = 0; op = { ...op, cr: 1 }; }
    if (c === 'arco' && A[2] && pri && op.pj) { p.agu = p.agu && p.agu[0] === m.i ? [m.i, p.agu[1] + 1] : [m.i, 1]; if (p.agu[1] >= 4) { p.agu = 0; op = { ...op, cr: 1 }; } }
    if (c === 'pist' && op.pj && B) { if (A[6] && !(m.mar && m.mar.has(p.i))) { (m.mar || (m.mar = new Set())).add(p.i); op = { ...op, cr: 1 }; } if (A[5] && hyp(x - p.x, z - p.z) < 3.8 + m.d.r) op = { ...op, kb: Math.max(op.kb || 0, 1.8), ...(t > (m.coT || 0) ? (m.coT = t + 1.5, { stun: Math.max(op.stun || 0, .5) }) : {}) }; }
    if (c === 'necro' && A[4] && el === 'alma') op = { ...op, slow: Math.max(op.slow || 0, 1.5) };
    o(p, m, mult, el, op); const d = h0 - Math.max(0, m.hp); if (!(d > 0)) return; const foi = m.hp <= 0;
    if (c === 'mago') {
      if (A[8] && B && pri && t > (p.fonT || 0)) { p.fonT = t + .15; p.mp = Math.min(p.c.mp, p.mp + p.c.mp * .015); } if (A[10] && m.burnBy === p.i && m.burnT !== q0 && m.burnT > t) m.burnT = t + 8;
      if (A[11] && !op.x && el !== 'fis') { const L = m.cjE; if (L && L[0] !== el && L[1] > t && t > (m.cjT || 0)) { m.cjT = t + 1.6; m.cjE = 0; this.at(.05, () => { this.emit('fx', 'expl', r2(x), r2(z), el); this.area(p, x, z, 2.8, .25, el, { x: 1, kb: .4, M: N0 }); }); } else m.cjE = [el, t + 4]; }
    }
    if (c === 'arco' && A[4] && op.root && t > (p.lacT || 0)) { p.lacT = t + .45; this.pull(x, z, 5, .7); }
    if (foi && c === 'necro' && A[6]) p.mp = Math.min(p.c.mp, p.mp + p.c.mp * .06); if (foi && c === 'pist' && A[7]) { p.ca = Math.min(p.ca, t + .04); this.tell(p, 'tiro0'); }
  });
  em('uCrit', function (o, p, m, mult) { o(p, m, mult); if (tem(p, 'espada', 5) && this.mb.has(m.i)) { m.vD = Math.max(m.vT > this.t ? m.vD : 0, p.c.atk * .14); m.vT = this.t + 4; m.vBy = p.i; } });
  // ---------- habilidades ----------
  em('skill', function (o, p, a) {
    const A = p.c.aw, i = a.i | 0; if (!A || i < 0 || i > 4) return o(p, a); const c = p.v.cls, t = this.t, cd0 = p.cd[i], en0 = p.en; if (c === 'bardo' && A[6]) p.noComp = p.combo === 2 && t - (p.lastA || 0) < .9 && t >= (p.cpT || 0);
    if (c === 'bardo' && i < 4) { p.amp = { ar: 1, du: 1 }; if (A[2]) { if (p.refU === i && t - p.refT < 6) p.amp.ar = 1.35; } if (A[3] && this.plateia(p, p.x, p.z, 16, 0).length === 0) p.amp.du = 1.35; }
    o(p, a); const foi = i === 4 ? en0 >= 100 && p.en < 100 : p.cd[i] !== cd0; if (!foi) return;
    if (c === 'bardo') { if (i < 4) { p.refU = i; p.refT = t; } if (i < 4 && p.noComp) { p.noComp = 0; p.cpT = t + 12; p.cd[i] = t + .3; this.tell(p, 'livre', i); } if (i === 4) { let n = p.pgX || 0; p.pgX = 0; const e = Math.min(99, n * 100 / NOTAS + (A[11] ? 50 : 0)); if (e) { p.en = Math.max(p.en, e); this.emit('livro', p.i, Math.round(p.en * NOTAS / 100), 0); } } }
    if (c === 'mago' && A[9] && i < 4 && skillOf(p.v, i, p.M[i]).el === 'gelo') { p.sh = Math.max(p.sh, Math.round(p.c.hp * .25)); p.shT = Math.max(p.shT || 0, t + 7); }
    if (c === 'pist' && A[8] && i < 4) { p.ca = Math.min(p.ca, t + .2); this.tell(p, 'tiro0'); }
  });
  em('cast', function (o, p, i, x, z, k) {
    const A = p.c.aw; if (!A) return o(p, i, x, z, k); const c = modo(p.v), M = p.M[i], troca = q => { const L = p.M; L[i] = { ...M, ...q }; try { o(p, i, x, z, k); } finally { L[i] = M; } };
    if (c === 'bardo' && i < 4 && p.amp && (p.amp.ar > 1 || p.amp.du > 1)) troca({ ar: M.ar * p.amp.ar, du: M.du * p.amp.du }); else if (c === 'necro' && i === 4 && A[7]) troca({ du: M.du + .6 }); else if (c === 'eng' && i === 4 && A[7]) troca({ du: M.du + .75 }); else o(p, i, x, z, k);
    if (k !== 1) return;
    if (c === 'espada' && i === 4 && A[3]) this.at(1.35, () => { if (!p.down) o(p, 4, x, z, .5); });
    if (c === 'mago' && i < 4 && A[3]) { p.ecN = (p.ecN || 0) + 1; if (p.ecN % 3 === 0) this.at(.55, () => { if (!p.down) o(p, i, x, z, .5); }); }
    if (c === 'bardo' && i < 4 && A[0]) { if (i === 3) this.at(6 * M.du, () => { if (p.down) return; this.area(p, p.x, p.z, 4 * M.ar, .5 * M.dm, 'luz', { kb: .5, M }); this.emit('pulso', r2(p.x), r2(p.z), r2(4 * M.ar), 'luz'); }); else this.at([1.1, 6.2 * M.du, 1.5][i], () => { if (!p.down) o(p, i, x, z, .3); }); }
    if (p.v.cls === 'eng' && i === 2 && (A[5] || A[6])) this.at(.35, () => { for (const s of this.sv.values()) if (s.o === p.i && s.mq) { if (A[5]) { s.sh = Math.max(s.shT > this.t ? s.sh || 0 : 0, Math.round(s.mh * .3)); s.shM = Math.max(s.shM || 0, s.sh); s.shT = Math.max(s.shT || 0, this.t + 6); } if (A[6]) s.mnT = this.t + 5; this.emit('aperta', s.i, r2(s.x), r2(s.z), 3); } });
  });
  em('armadilha', function (o, p, x, z, M, k, el, r, T, m) {
    const A = p.v && p.v.cls === 'arco' && p.c.aw; o(p, x, z, M, k, el, r, T, m); if (!A) return; const fim = (X, Z, q) => { if (A[7]) this.at(T, () => { this.emit('brota', r2(X), r2(Z), r2(q * M.ar), el); this.area(p, X, Z, q * M.ar, 1.2 * M.dm * k, el, { kb: .6, M: { ...M, casc: 0 } }); }); }; fim(x, z, r);
    if (A[6] && k === 1 && t0(this, p)) { const u = p.a + 1.5708, X = x + S(u) * r * 1.7, Z = z + K(u) * r * 1.7; o(p, X, Z, M, k, el, r * .7, T, m * .7); fim(X, Z, r * .7); }
  });
  // Só uma armadilha extra por uso, mesmo quando a runa já solta três
  const t0 = (E, p) => { if (p.arU === E.t) return false; p.arU = E.t; return true; };
  // ---------- corpo ----------
  em('dash', function (o, p) { const d0 = p.dashT; o(p); if (p.dashT === d0 || !p.c.aw) return; const t = this.t; if (tem(p, 'espada', 6)) p.somT = t + 4; if (tem(p, 'espada', 7)) p.botT = t + 4; if (tem(p, 'arco', 10)) this.buff(p, 'vatk', 25, 3); });
  em('hurt', function (o, p, n, x, z, el) {
    if (p.srv || p.down || this.t < p.inv) return o(p, n, x, z, el); const t = this.t;
    // o escudo de um Guerreiro cobre quem está atrás dele
    if (n > 1) for (const g of Object.values(this.pl)) if (g !== p && g.sh > 0 && g.shT > t && !g.down && tem(g, 'espada', 10)) { const dx = p.x - g.x, dz = p.z - g.z, d = hyp(dx, dz); if (d < 6 && S(g.a) * dx + K(g.a) * dz < 0) { const k = 60 / (60 + g.c.def), s = Math.min(g.sh, n * k); g.sh -= s; n -= s / k; this.emit('block', g.i); if (n < 1) { p.inv = t + .2; this.emit('block', p.i); return; } break; } }
    const A = p.c.aw; if (!A) return o(p, n, x, z, el); const c = p.v.cls;
    if (c === 'espada' && A[8] && t > (p.ferT || 0)) { p.ferT = t + 8; n *= .5; this.emit('block', p.i); }
    if (c === 'pist' && A[2] && p.m && t - (p.lastA || -9) < .7 && R() < .1) { p.inv = t + .2; this.emit('esquivou', p.i); return; }
    if (c === 'mago' && A[5]) { let b = null, bd = 1.2; for (const m of this.mb.values()) { if (hyp(m.x - p.x, m.z - p.z) - m.d.r > 3.4) continue; const d = hyp(m.x - (x ?? p.x), m.z - (z ?? p.z)) - m.d.r; if (d < bd) { bd = d; b = m; } } if (b) { b.bnF = Math.max(b.burnT > t ? b.bnF || 0 : 0, .22); b.burnT = t + 4; b.burnBy = p.i; b.by.add(p.i); } }
    if (c === 'necro') { const L = servos(this, p); if (A[10] && L.length) { const s = L[R() * L.length | 0]; this.sofre(s, n * .25); n *= .75; } if (A[11] && L.length && t > (p.trjT || 0)) { if (segura(this, o, p, [n, x, z, el], .25)) { p.trjT = t + 60; const s = servos(this, p)[0]; if (s) this.cai(s); this.tell(p, 'msg', 'Um servo caiu no seu lugar.'); } return; } }
    if (c === 'espada' && A[11] && t > (p.lanT || 0)) { if (segura(this, o, p, [n, x, z, el], .1)) { p.lanT = t + 60; p.inv = t + 3; this.emit('fx', 'luz', r2(p.x), r2(p.z)); this.tell(p, 'msg', 'Última Lanterna manteve você de pé.'); } return; }
    return o(p, n, x, z, el);
  });
  // ---------- Bardo ----------
  em('bencao', function (o, p, q, k, v, s) { o(p, q, k, v, s); if (k === 'reg' && tem(p, 'bardo', 4) && q.vnT > this.t) q.vnT = 0; });
  em('escreve', function (o, p, n) { const e0 = p.en; o(p, n); if (tem(p, 'bardo', 8) && e0 >= 100 && (p.pgX || 0) < 2) { p.pgX = (p.pgX || 0) + 1; this.emit('livro', p.i, NOTAS, 1); } });
  // ---------- servos e máquinas ----------
  em('cai', function (o, s) {
    const p = this.pl[s.o]; o(s); if (s.mq || s.fim || !tem(p, 'necro', 2)) return;
    this.at(10, () => { if (this.pl[p.i] !== p || p.down || p.v.cls !== 'necro') return; const L = servos(this, p).filter(q => !q.fim); if (L.length >= tropa(p.v).length || L.some(q => q.n === s.n)) return; const q = solve({ x: p.x + S(p.a + s.n) * 2, z: p.z + K(p.a + s.n) * 2 }, .4), i = 'v' + this.uid++; this.sv.set(i, { ...s, i, x: q.x, z: q.z, hp: Math.round(s.mh * .5), st: 0, tt: this.t, tg: 0, sh: 0, fu: 0, cd: this.t + .8, nasce: this.t + .45, inv: this.t + 1.2 }); this.emit('ergue', r2(q.x), r2(q.z), s.M.el || '', 9); });
  });
  em('monta', function (o, p, mq, ...a) { const s = o(p, mq, ...a); if (mq === 'drone' && tem(p, 'eng', 8) && s.fim < 1e11) s.fim += 3; return s; });
  em('golpeS', function (o, p, s, m) {
    o(p, s, m); if (s.mq !== 'torre' || !m || !p.c.aw || s.dup) return; const A = p.v.cls === 'eng' && p.c.aw; if (!A) return;
    if (A[0]) { let b = null, bd = 5; for (const q of this.mb.values()) if (q !== m && !q.imune && (!q.d.calm || q.ag > this.t - 6)) { const d = hyp(q.x - m.x, q.z - m.z) - q.d.r; if (d < bd) { bd = d; b = q; } } if (b) { const a = s.a, d = s.dm; s.a = Math.atan2(b.x - s.x, b.z - s.z); s.dm = d * .5; s.dup = 1; try { o(p, s, b); } finally { s.a = a; s.dm = d; s.dup = 0; } } }
    if (A[1]) { s.muN = (s.muN || 0) + 1; if (s.muN % 5 === 0) { const x = m.x, z = m.z, f = s.dm; this.at(.25, () => { if (!this.pl[p.i]) return; this.emit('fx', 'expl', r2(x), r2(z), 'fogo'); this.area(p, x, z, 2.2, .8 * f, 'fogo', { srv: 1, x: 1, kb: .4, M: N0 }); }); } }
  });
  em('maquina', function (o, p, s, dt) {
    const A = p.v.cls === 'eng' && p.c.aw; if (!A) return o(p, s, dt); if (A[3] && (s.mq === 'torre' || s.mq === 'meka') && this.t > s.ver) { const f = this.mb.get(p.foco), g = f && f.ag > this.t - 5 ? p.foco : 0, l = g || [...this.sv.values()].find(q => q.o === p.i && q !== s && (q.mq === 'torre' || q.mq === 'meka') && this.mb.has(q.tg))?.tg, m = this.mb.get(l); if (m && !m.imune && hyp(m.x - s.x, m.z - s.z) - m.d.r < 9.5) { s.ver = this.t + .2; s.tg = l; if (s.mq === 'meka') s.st0 = s.st0 || this.t; } }
    const cd = s.cd; o(p, s, dt); if (s.cd !== cd && s.mnT > this.t) s.cd = this.t + (s.cd - this.t) / 1.2;
  });
  em('quebra', function (o, s) { const p = this.pl[s.o]; if (s.mq === 'meka' && !s.volta && tem(p, 'eng', 11)) { s.volta = 1; s.hp = Math.round(s.mh * .5); s.inv = this.t + 1.5; this.emit('aperta', s.i, r2(s.x), r2(s.z), 3); this.tell(p, 'msg', 'O Meka levantou de novo.'); return; } return o(s); });
  em('target', function (o, m, r) { const b = o(m, r); if (b && this.sv.size) for (const s of this.sv.values()) if (s.mq === 'meka' && s.i !== b.i && tem(this.pl[s.o], 'eng', 10) && (!m.col || m.col === s.o) && hyp(s.x - m.x, s.z - m.z) < 8 + m.d.r) return s; return b; });
  // ---------- o que corre com o tempo ----------
  em('step1', function (o, dt) {
    const T = this.t; for (const p of Object.values(this.pl)) { const A = p.c.aw; if (!A || p.down) continue; const c = p.v.cls;
      if (c === 'necro' && A[8] && T > (p.osT || 0)) for (const q of this.pr) if (q.foe && hyp(q.x - p.x, q.z - p.z) < q.r + 1.1) { this.pr = this.pr.filter(e => e !== q); this.emit('px', q.i, r2(q.x), r2(q.z)); p.osT = T + 5; this.emit('block', p.i); this.emit('servobate', r2(q.x), r2(q.z), 1, 'fis'); break; }
      if (c === 'necro' && A[3] && T > (p.legT || 0)) { const L = servos(this, p).filter(s => !s.fim); if (L.length >= tropa(p.v).length && L.some(s => this.mb.has(s.tg))) { p.legT = T + 10; for (const s of L) { s.fu = Math.max(s.fu, T + 3); this.emit('servobate', r2(s.x), r2(s.z), 1.2, 'alma'); } } }
      if (c === 'bardo' && A[10]) { if (hyp(p.x - (p.paX ?? 1e9), p.z - (p.paZ ?? 1e9)) > .05) { p.paX = p.x; p.paZ = p.z; p.paT = T; } else if (T - p.paT > 1) p.mp = Math.min(p.c.mp, p.mp + p.c.mp * .08 * dt); }
      // soltou o botão depois de segurar: sai o Corte Longo
      if (c === 'espada' && A[0] && p.segI !== undefined && T - (p.lastA || 0) > (p.atT || .4) + .12) { const seg = (p.lastA || 0) - p.segI; p.segI = undefined; if (seg > .9 && !p.ride) { this.emit('atk', p.i, r2(p.a), 2, '', 'luz', 1.2); this.shoot(p, 'onda', p.a, { sp: 24, l: .5, m: 1.6, r: 1, el: 'luz', kb: .8, pierce: 1 }, { ...N0, ar: p.M[5].ar }); } } }
    return o(dt);
  });
}
// Aprender, devolver e redistribuir. Volta true quando a ação era daqui
export function arteAct(E, p, a, ok) {
  const v = p.v; if (!temArte(v.cls)) return true; if (E.t - (p.hurt || -99) < 5 && !p.down) { E.tell(p, 'msg', 'Espere a luta esfriar para mexer nas Artes.'); return true; }
  const L = arteDe(v), i = a.i | 0; let N; if (a.z) N = []; else if (i < 0 || i >= NNO) return true; else if (L.includes(i)) N = soltaA(L, i); else if (livreArte(v) > 0 && abertoA(L, i)) N = [...L, i]; else return true;
  v.arte = { ...v.arte, [v.cls]: N }; if (!N.length) delete v.arte[v.cls]; E.recalc(p); E.dirty.add(p.i); ok(); return true;
}
