// Chefes mundiais: quando aparecem, como lutam e o que deixam. Roda dentro da simulação, no computador de quem abriu a sala.
import { MOBS, mkItem } from './data.js';
import { rndRune, RARA } from './runas.js';
import { LUGARES, RECEP, ARENA, CICLO, AVISO, DURA, PRECISA, ENGRE, SODELE, vidaMundo, vidaTrava } from './mundiais.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, R = Math.random, PI = Math.PI, r2 = n => Math.round(n * 100) / 100, sat = v => Math.max(0, Math.min(1, v)), dif = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b))), pick = L => L[R() * L.length | 0], mmss = t => `${Math.max(0, t) / 60 | 0}:${String(Math.max(0, Math.ceil(t)) % 60).padStart(2, '0')}`;
// Tamanho dos modelos no mundo. As medidas dos golpes vêm da oficina do Estúdio, multiplicadas por isto.
export const EG = 2.05, EV = 1.5, EA = 2.5; // Grum, Vésper e a arena
export const ABRIGO = [[-4.73 * EA, 0], [4.73 * EA, 0]], ABR = 1.46 * EA, FOGO = [1.06 * EG, 2.07 * EG], FOGOR = 10 * EA, ONDA = 7.97 * EA;
// Duração de cada golpe, em segundos do modelo
export const DUR = { pa: 2.52, tremor: 2.93, cova: 2.7, fogo: 6.22, giro: 3.6, salto: 2.5, bate: 1.7, mao: 7.4, passo: 3.5, corte: 2.66, puxao: 2.9, clock: 6.1, noite: 9.1 };
const CD = { pa: 2.4, tremor: 11, cova: 10, fogo: 34, giro: 13, salto: 9, bate: 2.2, mao: 30, passo: 14, corte: 7, puxao: 13, clock: 30, noite: 38 };
const GRANDE = new Set(['fogo', 'noite', 'clock', 'mao']); // estes saem sempre do meio da arena
export class Mundial {
  constructor(s) { this.s = s; this.g = { st: 0, i: -1 }; this.v = { st: 0, n: 0 }; this.agora = () => Date.now() / 1000; this.alvo = 0; }
  gente(q, r) { return Object.values(this.s.pl).filter(p => hyp(p.x - q.x, p.z - q.z) < r); }
  // ---------- relógio do mundo ----------
  tick(dt) {
    const s = this.s, T = s.t, g = this.g, v = this.v; if (!Object.keys(s.pl).length) return;
    if (!g.st) { const n = this.agora(); if (!this.alvo || n > this.alvo + 5) this.alvo = Math.ceil((n + 20) / CICLO) * CICLO; if (this.alvo - n <= AVISO) { let i = R() * LUGARES.length | 0; if (i === g.i) i = (i + 1) % LUGARES.length; Object.assign(g, { st: 1, i, t: T + this.alvo - n, m: null }); this.alvo = 0; const q = LUGARES[i]; s.emit('wb', 'vem', 'grum', q.x, q.z, q.n, Math.round(g.t - T)); } }
    else if (g.st === 1 && T > g.t) { g.st = 2; g.t = T + DURA; g.m = this.nasce('grum', LUGARES[g.i]); }
    if (v.st === 1 && T > v.t) { v.st = 2; v.t = T + DURA; v.m = this.nasce('vesper', RECEP); }
    for (const c of [g, v]) { if (c.st === 2) { if (!s.mb.has(c.m.i)) { if (c.st === 2) { c.st = 3; c.t = T + 45; } } else if (T > c.t) { this.some(c.m); s.emit('wb', 'foge', c.m.k, r2(c.m.x), r2(c.m.z)); c.st = 3; c.t = T + 4; } } else if (c.st === 3 && T > c.t) { c.st = 0; c.m = null; if (c === v) v.n = 0; } }
  }
  // O dono do jogo chamou pelo painel: Grum vem ao lugar escolhido, no mesmo segundo em todas as salas. Se já tem um acordado, nada muda
  chama(i, seg) { const s = this.s, g = this.g, q = LUGARES[i]; if (g.st || !q || !(seg > 0 && seg <= 300)) return false; Object.assign(g, { st: 1, i, t: s.t + seg, m: null }); this.alvo = 0; s.emit('wb', 'vem', 'grum', q.x, q.z, q.n, Math.round(seg)); return true; }
  nasce(k, q) {
    const s = this.s, P = this.gente(q, 60), L = P.length ? P : Object.values(s.pl), lv = Math.max(1, Math.round(L.reduce((a, p) => a + p.v.lv, 0) / L.length)), m = s.spawn({ k, x: q.x, z: q.z, r: .1, lv, cria: 1 }, -1, q.x, q.z);
    Object.assign(m, { wb: 1, keep: 1, a: 0, fz: 0, np: 0, u: 0, atq: '', cds: {}, ac: s.t + 3.2, pd: 0 }); this.mede(m, 1); s.emit('wb', 'chega', k, q.x, q.z, m.i); return m;
  }
  // A força acompanha quantas pessoas entram na arena: mais gente, mais vida. Quem sai não diminui
  mede(m, novo) { const n = Math.max(1, this.gente({ x: m.hx, z: m.hz }, 40).length); if (!novo && n <= m.np) return; const f = novo ? 1 : m.hp / m.mh; m.np = n; m.mh = vidaMundo(m.k, m.lv, n); m.hp = Math.max(1, Math.round(m.mh * f)); }
  some(m) { const s = this.s; for (const b of [...s.mb.values()]) if (b.dono === m.i) s.mb.delete(b.i); s.mb.delete(m.i); }
  zera(m) { for (const b of [...this.s.mb.values()]) if (b.dono === m.i) this.s.mb.delete(b.i); Object.assign(m, { hp: m.mh, fz: 0, imune: 0, atq: '', st: 0, x: m.hx, z: m.hz, np: 0, esc: null, tonto: 0, volta: 0, by: new Set(), ac: this.s.t + 1.5 }); this.solta(m); this.mede(m); this.s.emit('wbg', m.i, '', 0); this.s.emit('wb', 'zera', m.k, m.hx, m.hz); }
  // Bater de fora da arena não vale: o chefe só sente quem está no círculo
  longe(p, m) { return hyp(p.x - m.hx, p.z - m.hz) > ARENA[m.k] + 3; }
  // ---------- receptáculo ----------
  oferece(p) {
    const v = this.v, s = this.s; if (p.down || v.st || hyp(p.x - RECEP.x, p.z - RECEP.z) > 8.5) return; if (!(p.v.mats[ENGRE] > 0)) return s.tell(p, 'msg', 'Falta a Engrenagem do Tempo. O Grum guarda.');
    p.v.mats[ENGRE]--; s.dirty.add(p.i); v.n++; s.emit('wb', 'peca', p.v.name, RECEP.x, RECEP.z, v.n); if (v.n >= PRECISA) { v.st = 1; v.t = s.t + 12; s.emit('wb', 'vem', 'vesper', RECEP.x, RECEP.z, RECEP.n, 12); }
  }
  // ---------- dano: sempre uma parte da vida de quem leva, então serve para qualquer nível ----------
  fere(m, p, f, x = m.x, z = m.z, kb = 0) { if (p.down) return; const s = this.s, c = 40 + 4 * Math.max(0, p.v.lv - 10); s.hurt(p, p.c.hp * f * (c + p.c.def) / c * (m.furia ? 1.25 : 1) * (m.k === 'vesper' ? 1.55 : 1.05), x, z); if (kb && !(p.sedaT > s.t)) { const dx = p.x - x, dz = p.z - z, l = hyp(dx, dz) || 1; s.tell(p, 'emp', r2(dx / l), r2(dz / l), kb); } }
  roda(m, x, z, r, f, kb) { for (const p of Object.values(this.s.pl)) if (!p.down && hyp(p.x - x, p.z - z) < r + .3) this.fere(m, p, f, x, z, kb); }
  at(m, t, f) { m.ev.push([t, f]); }
  depois(m, t, f) { const s = this.s; s.at(t, () => { if (s.mb.has(m.i)) f(); }); }
  // ---------- pensamento, igual para os dois ----------
  passo(m, dt) {
    const s = this.s, T = s.t, L = this.gente({ x: m.hx, z: m.hz }, 34), V = L.filter(p => !p.down); this.mede(m); m.stunT = 0; if (m.ct) { m.ct.a = 0; if (m.ct.k === 'g' || m.ct.k === 'a') m.ct.e = 0; }
    // Área vazia: depois de 6 s a vida volta devagar, 1% por segundo. Só quando enche é que a luta recomeça do zero
    if (!L.length) { m.vz = (m.vz || 0) + dt; if (m.vz > 7) { m.vz -= 1; if (m.hp < m.mh) { if (!m.rgN) { m.rgN = 1; s.emit('wb', 'regen', m.k, r2(m.x), r2(m.z)); } m.hp = Math.min(m.mh, m.hp + Math.ceil(m.mh * .01)); } if (m.hp >= m.mh && (m.rgN || m.fz)) { m.rgN = 0; this.zera(m); } } } else m.vz = m.rgN = 0; if (m.hp < m.mh * .16 && !m.furia) { m.furia = 1; s.emit('wb', 'furia', m.k, r2(m.x), r2(m.z), m.i); } else if (m.furia && m.hp > m.mh * .3) m.furia = 0;
    if (m.tonto > T) { m.stunT = m.tonto; m.st = 1; return; }
    this.protege(m); if (m.hp < m.mh * [.7, .38, -1][Math.min(2, m.fz)]) return this.fase(m, V);
    m.vel = this.ritmo(m, m.atq); if (m.atq) return this.segue(m, dt, V); if (!V.length) { m.st = 0; m.tg = ''; return; }
    let p = V.find(q => q.i === m.tg); if (!p || T > (m.trT || 0) || hyp(p.x - m.hx, p.z - m.hz) > ARENA[m.k] + 4) { m.trT = T + 6 + R() * 3; const D = V.filter(q => hyp(q.x - m.hx, q.z - m.hz) < ARENA[m.k] + 4); p = pick(D.length ? D : V); m.tg = p.i; } m.st = 1;
    const D = hyp(p.x - m.x, p.z - m.z), A = Math.atan2(p.x - m.x, p.z - m.z), anda = (x, z, v) => { const dx = x - m.x, dz = z - m.z, l = hyp(dx, dz); if (l < .05) return l; const q = Math.min(l, v * dt); m.x += dx / l * q; m.z += dz / l * q; return l - q; };
    if (m.volta) { m.a += Math.atan2(S(Math.atan2(m.hx - m.x, m.hz - m.z) - m.a), K(Math.atan2(m.hx - m.x, m.hz - m.z) - m.a)) * Math.min(1, dt * 6); if (anda(m.hx, m.hz, 6.5) < .06) { const k = m.volta; m.volta = 0; m.x = m.hx; m.z = m.hz; this.ataca(m, k, p, V); } return; }
    m.a += Math.atan2(S(A - m.a), K(A - m.a)) * Math.min(1, dt * 4.5);
    if (T > m.ac && dif(A, m.a) < .5) { const k = this.escolhe(m, D, T); if (k) { if (GRANDE.has(k)) { m.volta = k; return; } return this.ataca(m, k, p, V); } }
    if (D > m.d.r + 1.9) { const l = ARENA[m.k] - 5.2, dx = p.x - m.hx, dz = p.z - m.hz, q = Math.min(1, l / (hyp(dx, dz) || 1)); anda(m.hx + dx * q, m.hz + dz * q, m.d.sp * m.vel * (D > 8 ? 1.5 : 1)); }
  }
  // O fogo e os ponteiros têm tempo próprio: a arena é grande e é preciso dar tempo de correr
  ritmo(m, k) { return k === 'fogo' ? .82 : k === 'mao' ? 1 : m.furia ? 1.18 : m.fz ? 1.07 : 1; }
  escolhe(m, D, T) {
    const ok = k => T > (m.cds[k] || 0), L = m.k === 'grum' ? [D < 8 && ok('pa') && 'pa', D < 8 && ok('pa') && 'pa', D < 13 && ok('giro') && 'giro', D > 7 && ok('salto') && 'salto', ok('tremor') && 'tremor', ok('cova') && 'cova', m.hp < m.mh * .9 && ok('fogo') && 'fogo'] : [D < 8 && ok('bate') && 'bate', D < 8 && ok('bate') && 'bate', ok('passo') && 'passo', m.hp < m.mh * .8 && ok('mao') && 'mao', ok('corte') && 'corte', D > 5 && ok('puxao') && 'puxao', m.hp < m.mh * .92 && ok('clock') && 'clock', m.fz && ok('noite') && 'noite']; const Q = L.filter(Boolean), G = Q.filter(k => GRANDE.has(k)); return G.length ? pick(G) : pick(Q);
  }
  ataca(m, k, p, V) { m.atq = k; m.vel = this.ritmo(m, k); m.u = 0; m.ev = []; m.st = 3; m.cds[k] = this.s.t + CD[k] * (m.furia ? .7 : m.fz ? .85 : 1); m.alv = p.i; m.bt = new Set(); if (k === 'fogo') m.a = 0; else m.a = Math.atan2(p.x - m.x, p.z - m.z); this['g_' + k](m, p, V); m.ev.sort((a, b) => a[0] - b[0]); this.s.emit('wbg', m.i, k, r2(m.vel), r2(m.x), r2(m.z), r2(m.a)); }
  segue(m, dt, V) { const a = m.u; m.u += dt * m.vel; while (m.ev.length && m.ev[0][0] <= m.u) { m.ev.shift()[1](); if (!m.atq) return; } if (m.dur2) m.dur2(m.u, a, V); if (m.u >= DUR[m.atq]) { m.atq = ''; m.dur2 = null; m.st = 1; m.ac = this.s.t + (m.furia ? .35 : m.fz ? .6 : .95); } }
  solta(m) { m.dur2 = null; m.atq = ''; const T = this.s.t; for (const p of Object.values(this.s.pl)) if (p.preso > T) this.livra(p); }
  // ---------- proteção: some a chance de ferir até o grupo quebrar o que segura o chefe ----------
  fase(m, V) {
    const s = this.s, n = m.k === 'grum' ? 3 + (m.np > 3 ? 1 : 0) : 4, k = m.k === 'grum' ? 'lanterna' : 'ponteiro', r = ARENA[m.k] * .62, a0 = R() * 6.28; m.fz++; m.hp = Math.max(m.hp, Math.round(m.mh * ([.7, .38][m.fz - 1] - .03))); this.solta(m); m.st = 1; m.ac = s.t + 1.8; m.imune = 1; m.esc = { n, k, t: 0, L: [] }; s.emit('wbg', m.i, '', 0);
    for (let i = 0; i < n; i++) m.esc.L.push([r2(m.hx + S(a0 + i / n * 6.283) * r), r2(m.hz + K(a0 + i / n * 6.283) * r)]); this.trava(m);
    if (m.k === 'grum') for (let i = 0; i < 2 + m.np; i++) { const a = R() * 6.28, x = m.hx + S(a) * 6, z = m.hz + K(a) * 6, b = s.spawn({ k: 'esq_g', x: m.hx, z: m.hz, r: 9, lv: m.lv, cria: 1 }, -1, x, z); Object.assign(b, { dono: m.i, minion: 1, keep: 1, ag: s.t }); s.emit('fx', 'invoca', r2(x), r2(z)); }
    s.emit('wb', 'fase', m.k, r2(m.x), r2(m.z), m.fz, n);
  }
  trava(m) { const s = this.s, V = [...s.mb.values()].filter(b => b.dono === m.i && b.d.trava); for (const [x, z] of m.esc.L) { if (V.some(b => hyp(b.x - x, b.z - z) < 1)) continue; const b = s.spawn({ k: m.esc.k, x, z, r: .1, lv: m.lv, cria: 1 }, -1, x, z); Object.assign(b, { x, z, dono: m.i, minion: 1, keep: 1 }); b.mh = b.hp = vidaTrava(m.lv, m.np); s.emit('fx', 'pop', x, z); } }
  protege(m) {
    if (!m.imune) return; m.burnT = m.vT = m.sgT = 0; const s = this.s, E = m.esc, n = [...s.mb.values()].filter(b => b.dono === m.i && b.d.trava).length;
    if (!n) { m.imune = 0; m.esc = null; this.solta(m); m.tonto = s.t + 6.5; s.emit('wbg', m.i, '', 0); s.emit('wb', 'quebra', m.k, r2(m.x), r2(m.z), m.i); return; }
    // Vésper volta o tempo: os quatro relógios precisam cair quase juntos
    if (m.k === 'vesper') { if (n === E.n) E.t = 0; else if (!E.t) { E.t = s.t + 16; s.emit('wb', 'corre', m.k, r2(m.x), r2(m.z), 16); } else if (s.t > E.t) { E.t = 0; this.trava(m); for (const b of s.mb.values()) if (b.dono === m.i && b.d.trava) b.hp = b.mh; m.hp = Math.min(m.mh, m.hp + m.mh * .03); s.emit('wb', 'volta', m.k, r2(m.x), r2(m.z)); } }
  }
  // ---------- golpes do Grum ----------
  g_pa(m) { const s = this.s, L = 8.2, bate = () => { for (const p of Object.values(s.pl)) if (!p.down) { const D = hyp(p.x - m.x, p.z - m.z); if (D < L + .3 && (D < 2.6 || dif(Math.atan2(p.x - m.x, p.z - m.z), m.a) < 1.25)) this.fere(m, p, .34, m.x, m.z, 1.2); } }, avisa = w => s.emit('cone', r2(m.x), r2(m.z), r2(m.a), L, 1.25, r2(w / m.vel), m.i); avisa(.64); this.at(m, .64, () => { bate(); const p = s.pl[m.alv]; if (p && !p.down) { const q = Math.atan2(p.x - m.x, p.z - m.z) - m.a; m.a += Math.max(-.8, Math.min(.8, Math.atan2(S(q), K(q)))); } avisa(.68); }); this.at(m, 1.32, bate); }
  // Onda no chão a partir do pé: atravesse rolando ou voe longe
  onda(m, x, z) { const s = this.s, H = new Set(); let t0 = s.t, ant = 0; const vai = () => { if (!s.mb.has(m.i)) return; const r = ONDA * sat((s.t - t0) * m.vel / 1.56); for (const p of Object.values(s.pl)) if (!p.down && !H.has(p.i)) { const D = hyp(p.x - x, p.z - z); if (D > ant - .5 && D < r + .45) { if (s.t >= p.inv) H.add(p.i); this.fere(m, p, .42, x, z, 1.4); } } ant = r; if ((s.t - t0) * m.vel < 1.56) s.at(.03, vai); }; vai(); }
  g_tremor(m) { const s = this.s, lx = .571 * EG, lz = .183 * EG, x = m.x + lx * K(m.a) + lz * S(m.a), z = m.z - lx * S(m.a) + lz * K(m.a); s.tele(x, z, 3.4, 1.04 / m.vel); const n = 1 + (m.fz ? 1 : 0) + (m.furia ? 1 : 0); for (let i = 0; i < n; i++) this.at(m, 1.04 + i * .72, () => { if (i) s.emit('wbo', r2(x), r2(z), r2(ONDA), r2(1.56 / m.vel)); this.roda(m, x, z, 3.2, .3, 1); this.onda(m, x, z); }); }
  // Covas: a pá abre buracos em chamas debaixo de cada um
  g_cova(m, p0, V) { const s = this.s; for (let i = 0; i < 3 + m.fz; i++) this.at(m, .4 + i * .5, () => { for (const p of Object.values(s.pl)) if (!p.down && hyp(p.x - m.hx, p.z - m.hz) < ARENA.grum + 5) { const x = p.x, z = p.z; s.tele(x, z, 3.3, .95); this.depois(m, .95, () => { s.emit('wbc', r2(x), r2(z), 3.3); this.roda(m, x, z, 3.3, .3); }); } }); }
  // Lanterna infernal: o chão inteiro queima, menos os dois círculos azuis
  g_fogo(m) { const s = this.s, x0 = m.hx + FOGO[0], z0 = m.hz + FOGO[1]; s.emit('wb', 'fogo', m.k, m.hx, m.hz); m.dur2 = u => { const av = u - 2.04; if (av < 0 || u > 5.5 || s.t < (m.qT || 0)) return; m.qT = s.t + .3; const r = FOGOR * sat(av / 1.78); for (const p of Object.values(s.pl)) if (!p.down && hyp(p.x - x0, p.z - z0) < r && !ABRIGO.some(([x, z]) => hyp(p.x - m.hx - x, p.z - m.hz - z) < ABR + .15)) this.fere(m, p, .34); }; }
  // Moinho da cova: gira com a pá esticada e anda atrás de alguém
  g_giro(m) { const s = this.s, r = 7.6; m.qT = 0; s.tele(m.x, m.z, r, .75 / m.vel); m.dur2 = (u, a) => { if (u < .75 || u > 3) return; const p = s.pl[m.alv]; if (p && !p.down) { const dx = p.x - m.x, dz = p.z - m.z, l = hyp(dx, dz) || 1, q = Math.min(l, (u - a) * 4.6), x = m.x + dx / l * q, z = m.z + dz / l * q; if (hyp(x - m.hx, z - m.hz) < ARENA.grum - 4.5) { m.x = x; m.z = z; } } if (s.t < m.qT) return; m.qT = s.t + .42; s.emit('wbv', r2(m.x), r2(m.z), r); this.roda(m, m.x, m.z, r, .2, 1.1); }; }
  // Pulo do coveiro: salta em cima de quem está longe
  g_salto(m, p) { const s = this.s, l = ARENA.grum - 4.5, dx = p.x - m.hx, dz = p.z - m.hz, q = Math.min(1, l / (hyp(dx, dz) || 1)), x0 = m.x, z0 = m.z, x = m.hx + dx * q, z = m.hz + dz * q; s.tele(x, z, 6.6, 1.45 / m.vel); m.dur2 = u => { const e = sat((u - .6) / .85); m.x = x0 + (x - x0) * e; m.z = z0 + (z - z0) * e; }; this.at(m, 1.45, () => { s.emit('wbj', r2(x), r2(z), 6.6); this.roda(m, x, z, 6.6, .4, 1.6); if (m.furia) { s.emit('wbo', r2(x), r2(z), r2(ONDA), r2(1.56 / m.vel)); this.onda(m, x, z); } }); }
  // ---------- golpes do Vésper ----------
  g_bate(m) { const s = this.s, x = m.x + S(m.a) * 4.4, z = m.z + K(m.a) * 4.4; s.tele(x, z, 5.2, .82 / m.vel); this.at(m, .82, () => { s.emit('wbs', r2(x), r2(z), 5.2); this.roda(m, x, z, 5.2, .36, 1.3); }); }
  // Garra dentada: engrenagens fecham em volta de quem ficar parado
  g_corte(m, p0, V) { const s = this.s, n = Math.min(4, 1 + m.fz + (m.furia ? 1 : 0) + (m.np > 2 ? 1 : 0)), Q = [p0, ...V.filter(p => p !== p0).sort(() => R() - .5)].slice(0, n), r = 2.6; let L = []; this.at(m, .78, () => { L = Q.filter(p => !p.down).map(p => [r2(p.x), r2(p.z)]); for (const [x, z] of L) s.tele(x, z, r, 1.11 / m.vel); s.emit('wbp', L, r2(m.vel)); }); this.at(m, 1.89, () => { for (const [x, z] of L) this.roda(m, x, z, r, .42); }); }
  // Chamado do cajado: um portal segue o mais distante e depois para; quem não sair dele vem parar na frente do chefe
  g_puxao(m, p0, V) { const s = this.s, D = p => hyp(p.x - m.x, p.z - m.z), L = [...V].sort((a, b) => D(b) - D(a)).slice(0, m.fz ? 2 : 1); let Q = []; this.at(m, .06, () => { Q = L.filter(p => !p.down).map(p => ({ p })); s.emit('wbq', Q.map(q => q.p.i), .5); }); this.at(m, .55, () => { for (const q of Q) { q.x = q.p.x; q.z = q.p.z; } s.emit('wbq', Q.map(q => [r2(q.x), r2(q.z)]), .65); });
    this.at(m, 1.22, () => { const x = m.x + S(m.a) * 4.3, z = m.z + K(m.a) * 4.3; let n = 0; for (const q of Q) if (!q.p.down && hyp(q.p.x - q.x, q.p.z - q.z) < 2.1) { s.warp(q.p, r2(x + n * .8), r2(z)); n++; } if (n) { s.tele(x, z, 4.6, .95 / m.vel); this.at(m, m.u + .95, () => { s.emit('wbs', r2(x), r2(z), 4.6); this.roda(m, x, z, 4.6, .45, 1.4); }); m.ev.sort((a, b) => a[0] - b[0]); } }); }
  // Parar o tempo: congela quem estiver no mostrador. Um amigo solto encosta e liberta
  g_clock(m) { const s = this.s, r = 16; s.emit('wb', 'para', m.k, r2(m.x), r2(m.z), r2(2.6 / m.vel)); this.at(m, 2.6, () => { for (const p of Object.values(s.pl)) if (!p.down && hyp(p.x - m.x, p.z - m.z) < r) { const d = 3 / m.vel; p.sedaT = p.preso = s.t + d; p.m = 0; s.emit('wbx', p.i, r2(d), r2(p.x), r2(p.z)); } }); m.dur2 = u => { if (u < 2.7) return; for (const p of Object.values(s.pl)) if (p.preso > s.t && Object.values(s.pl).some(q => q !== p && !q.down && !(q.preso > s.t) && hyp(q.x - p.x, q.z - p.z) < 2.3)) this.livra(p); }; this.at(m, 5.25, () => { for (const p of Object.values(s.pl)) if (p.preso > s.t) { s.emit('wbl', r2(m.x), r2(m.z), r2(p.x), r2(p.z)); this.livra(p); this.fere(m, p, .48); } }); }
  livra(p) { p.preso = 0; p.sedaT = 0; this.s.emit('wbx', p.i, 0, r2(p.x), r2(p.z)); }
  // Ponteiros do fim: dois ponteiros de luz varrem a arena em sentidos opostos. Role através deles
  g_mao(m, p) { const s = this.s, a0 = Math.atan2(p.x - m.x, p.z - m.z) + 1.2, w = (m.furia ? 1.15 : .95), v = -.6, L1 = 19.5, L2 = 12.5, pre = 1.5, H = new Map(); s.emit('wbm', r2(m.x), r2(m.z), r2(a0), w, v, pre, 5.1, L1, L2); const t0 = s.t; m.dur2 = () => { const t = s.t - t0 - pre; if (t < 0 || t > 5.1) return; for (const q of Object.values(s.pl)) { if (q.down || s.t < (H.get(q.i) || 0)) continue; const dx = q.x - m.x, dz = q.z - m.z; for (const [g, l] of [[a0 + w * t, L1], [a0 + PI + v * t, L2]]) { const f = dx * S(g) + dz * K(g), e = Math.abs(dx * K(g) - dz * S(g)); if (f > 0 && f < l && e < .85) { H.set(q.i, s.t + .9); this.fere(m, q, .3, m.x, m.z, 1.2); break; } } } }; }
  // Passo no tempo: some e volta atrás de alguém, três vezes
  g_passo(m) { const s = this.s; for (let i = 0; i < 3; i++) this.at(m, .5 + i * .95, () => { const V = Object.values(s.pl).filter(p => !p.down && hyp(p.x - m.hx, p.z - m.hz) < ARENA.vesper + 3); if (!V.length) return; const p = V[(i + (R() * V.length | 0)) % V.length], b = p.a + PI, l = ARENA.vesper - 4; let x = p.x + S(b) * 4, z = p.z + K(b) * 4; const D = hyp(x - m.hx, z - m.hz); if (D > l) { x = m.hx + (x - m.hx) * l / D; z = m.hz + (z - m.hz) * l / D; } const x0 = m.x, z0 = m.z; m.x = x; m.z = z; m.a = Math.atan2(p.x - x, p.z - z); s.emit('wbt', m.i, r2(x0), r2(z0), r2(x), r2(z), r2(m.a)); s.emit('cone', r2(x), r2(z), r2(m.a), 7.4, 1.2, r2(.56 / m.vel), m.i); this.at(m, m.u + .56, () => { for (const q of Object.values(s.pl)) if (!q.down) { const d = hyp(q.x - m.x, q.z - m.z); if (d < 7.6 && (d < 2 || dif(Math.atan2(q.x - m.x, q.z - m.z), m.a) < 1.2)) this.fere(m, q, .28, m.x, m.z, 1); } }); m.ev.sort((a, b) => a[0] - b[0]); }); }
  // Doze badaladas: um raio a cada quarto de segundo, sempre onde alguém está
  g_noite(m) { const s = this.s, r = 2.1; s.emit('wb', 'noite', m.k, m.hx, m.hz); for (let i = 0; i < 24; i++) this.at(m, 1.8 + i * .25, () => { const V = Object.values(s.pl).filter(p => !p.down && hyp(p.x - m.hx, p.z - m.hz) < ARENA.vesper + 4); if (!V.length) return; for (let j = 0; j < Math.min(V.length, 1 + (V.length >> 1)); j++) { const p = V[(i + j * 2) % V.length], x = p.x, z = p.z; s.emit('wbr', r2(x), r2(z), r, .62, (i + j * 5) % 12); this.depois(m, .62, () => this.roda(m, x, z, r, .24)); } }); }
  // ---------- fim da luta ----------
  morreu(m) {
    const s = this.s, P = Object.values(s.pl).filter(p => m.by.has(p.i) || hyp(p.x - m.hx, p.z - m.hz) < 30), ves = m.k === 'vesper'; this.solta(m); s.emit('wb', 'vence', m.k, r2(m.x), r2(m.z), P.map(p => p.v.name));
    for (const p of P) { const v = p.v, L = { g: 600 + m.lv * (ves ? 60 : 40), m: [['lasca', ves ? 14 : 9], ['pedf', ves ? 6 : 4]], i: [], r: R() < RARA ? [rndRune(m.lv, R, v.cls)] : [], p: 3 }, lv = Math.max(1, Math.min(99, v.lv + 1)); L.i.push(mkItem(lv, R() < (ves ? .4 : .22) ? 4 : 3, v.cls)); for (let i = 0; i < (ves ? 3 : 2); i++) L.i.push(mkItem(lv, R() < .3 ? 3 : 2, v.cls)); for (const o of SODELE[m.k]) if (R() < o.ch) { if (o.m) L.m.push(o.m); if (o.sk) { const q = mkItem(lv, 3, v.cls); q.sk = o.sk; L.i.push(q); } } s.scatter(p, m.x, m.z, L, 2); s.dirty.add(p.i); }
  }
  // ---------- o que aparece na tela ----------
  view(me) {
    const T = this.s.t, c = (o, q) => [o.st, o.st && o.st < 3 ? Math.max(0, Math.ceil(o.t - T)) : 0, o.m && o.st === 2 ? r2(o.m.hp / o.m.mh) : 0, q]; const g = this.g, v = this.v, ev = [], falta = Math.max(0, Math.round(this.alvo - this.agora()));
    const tx = o => o.st === 1 ? `Chega em ${mmss(o.t - T)}. Junte 3 ou 4 amigos` : o.m.imune ? o.m.k === 'grum' ? 'Protegido: quebre as Lanternas das Cinzas' : o.m.esc?.t ? `Quebre todos os relógios em ${Math.ceil(o.m.esc.t - T)} s` : 'Protegido: quebre os quatro relógios quase juntos' : o.m.tonto > T ? 'Sem proteção. Batam agora!' : `Vai embora em ${mmss(o.t - T)}. ${o.m.np} na arena`;
    if (me.x > 700) return { wb: [c(g, g.i), c(v, v.n), falta], ev }; if (g.st === 1 || g.st === 2) { const q = LUGARES[g.i]; ev.push([900001, 'grum', g.st, q.x, q.z, tx(g), g.st === 2 ? r2(1 - g.m.hp / g.m.mh) : -1, 0, 6, 0, 1, hyp(me.x - q.x, me.z - q.z) < 34 ? 1 : 0, g.st === 2 ? g.m.lv : 0]); }
    if (v.st === 1 || v.st === 2) ev.push([900002, 'vesper', v.st, RECEP.x, RECEP.z, tx(v), v.st === 2 ? r2(1 - v.m.hp / v.m.mh) : -1, 0, 6, 0, 1, hyp(me.x - RECEP.x, me.z - RECEP.z) < 34 ? 1 : 0, v.st === 2 ? v.m.lv : 0]);
    return { wb: [c(g, g.i), c(v, v.n), falta], ev };
  }
}
