// O que acontece dentro de uma dungeon: quem abre, etapas, enigmas, portões, chefe, baú e ficha.
import { SETRG, MASMSET } from './conjuntos.js'; import { cedo } from './balanco.js'; import { TDG, DAREAS, DGK, DIF, DLV, dgNivel, DMODS, DPREMIO, DLOJA, DPORTAS, dgFez, dgPode, vidaB, danoB } from './masmorra.js';
import { AR, area } from './areas.js'; import { solve } from './terrain.js'; import { mkItem, mkUnico, unicoDe, doLugar, mkSet, need } from './data.js'; import { rndRune, RARA } from './runas.js'; import { GRUPO } from './grupodg.js'; import { espacos, MOCHILA } from './pilha.js'; import { raro } from './ia.js'; import { est } from './missoes.js';
const hyp = Math.hypot, R = Math.random, r2 = n => Math.round(n * 100) / 100, own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k), S = Math.sin, K = Math.cos;
const emb = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = R() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const MASM = {
  ...GRUPO,
  // Na fenda do pântano a pessoa pula para dentro do chão; nas outras, entra andando
  dgDesce(p, k) { if (k !== 'draiz') return this.vai(p, k); this.emit('fx', 'engole', Math.round(p.x * 100) / 100, Math.round(p.z * 100) / 100); this.tell(p, 'queda'); p.inv = Math.max(p.inv || 0, this.t + 2); this.at(.9, () => { if (this.pl[p.i] === p && !p.down && !area(p.x)) this.vai(p, k); }); },
  dgLiberada(v, k) { const o = DPORTAS[k]; return !!o && v.qi >= o.q && !(o.mt && est(v, 'mata')[0] < o.mt); },
  // Cada dungeon aberta é só de quem entrou nela: o grupo que confirmou ou a pessoa sozinha. O nome serve para quem caiu da rede poder voltar
  dgMarca(k, p, novo) { const M = this.dgM ||= {}; if (novo || !M[k]) M[k] = { o: p.v.name, t: this.t, m: {} }; const D = M[k]; D.t = this.t; D.m[p.i] = D.m['#' + p.v.name + '|' + p.v.cls] = 1; },
  dgDentro(k, p) { const D = this.dgM && this.dgM[k]; return !D || !!(D.m[p.i] || D.m['#' + p.v.name + '|' + p.v.cls]); },
  dgEmUso(k) { const D = this.dgM && this.dgM[k], L = this.lug[k]; return this.gente(k).length > 0 || !!D && this.t - D.t < 2.5 || !!(AR[k].sn && D && L && L.dg && !L.dg.fim); },
  dgFora(p, k) { if (!this.dgEmUso(k) || this.dgDentro(k, p)) return false; const o = this.dgM[k].o; this.tell(p, 'msg', `Esta entrada está com ${o} agora, e só entra quem foi junto. Espere terminar, ou saia do grupo para abrir a sua.`); return true; },
  dgAbre(p, k, d) {
    const v = p.v; if (!own(DAREAS, k) || p.down) return; d = Math.max(0, Math.min(2, d | 0)); if (!this.dgLiberada(v, k)) return this.tell(p, 'msg', 'A entrada não responde. Ainda falta alguma coisa na história.');
    if (this.dgFora(p, k)) return; const G = this.gente(k), L = this.lug[k]; if (!G.length && this.dgEmUso(k)) return this.dgDesce(p, k); if (G.length && L && L.on && L.dg) { if (!dgPode(v, k, L.dg.d)) return this.tell(p, 'msg', `Tem um grupo lá dentro no ${DIF[L.dg.d].n}. Vença a dificuldade anterior para entrar junto.`); if (L.dg.d !== d) this.tell(p, 'msg', `Você entrou com o grupo que já estava lá, no ${DIF[L.dg.d].n}.`); return this.dgDesce(p, k); }
    if (!dgPode(v, k, d)) return this.tell(p, 'msg', `Vença no ${DIF[d - 1].n} para abrir o ${DIF[d].n}.`); if (L) this.fecha(k); this.dgMarca(k, p, 1); this.dgQ = { ...this.dgQ, [k]: d }; this.dgDesce(p, k);
  },
  dgPovoa(k) {
    if (AR[k].sn) return this.snPovoa(k);
    const A = AR[k], d = (this.dgQ && this.dgQ[k]) || 0, F = DIF[d], G = this.gente(k), np = Math.max(1, G.length), Z = dgNivel(k, d), lv0 = Z[0];
    const L = this.lug[k] = { on: 1, vz: this.t, n: 0, chefe: 0, feito: 0, sai: null }, D = L.dg = { d, lv: lv0, np, md: emb(DMODS.length).slice(0, F.md).map(i => DMODS[i]), e: -1, b: 0, f: 0, st: [], T: 0, seg: 0, pg: {}, pb: {}, ck: null, t0: this.t, fim: 0 }; A.ab = 0;
    A.E.forEach((E, i) => { for (const [mk, x, z, r, n] of E.cp || []) for (let j = 0; j < n; j++) { const m = this.dgCria(k, mk, x, z, r, i); if (!j && R() < .25 + d * .2 || R() < .08 + d * .05) raro(this, m, 1); }
      if (E.t === 'quebra') for (const [x, z] of E.o) { const m = this.dgCria(k, E.k, x, z, .05, i); m.alvo = 1; m.mh = m.hp = Math.round(m.hp * 1.4); }
      if (E.t === 'mini') { const [x, z, mk, nm] = E.mini, m = this.dgCria(k, mk, x, z, .1, i); raro(this, m, 2); m.nm = nm; m.mini = 1; m.mh = m.hp = Math.round(Math.max(m.hp, vidaB(lv0) * .2 * F.hp) * (1 + (np - 1) * .6)); m.d = { ...m.d, r: m.d.r * 1.2, elite: 1 }; } });
    const [bx, bz, bk] = A.ch, m = this.dgCria(k, bk, bx, bz, .1, 99, 1), lb = Z[1]; m.lv = lb; m.mh = m.hp = Math.round(vidaB(lb) * F.hp * (1 + (np - 1) * .7)); m.at = danoB(lb) * F.at; m.chefe = 1; L.chefe = 1; this.aplica(m, D.md.filter(q => q !== 'vida')); this.dgEtapa(k, 0);
  },
  dgCria(k, mk, x, z, r, et, ch) { const A = AR[k], L = this.lug[k], D = L.dg, F = DIF[D.d], m = this.spawn({ k: mk, x: A.x + x, z: A.z + z, r, lv: D.lv, cria: 1 }, -1); m.lug = k; m.et = et; L.n++; if (!ch) { m.mh = m.hp = Math.round(m.hp * F.hp * (1 + (D.np - 1) * .45)); m.at *= F.at * (A.sn ? .5 : 1); this.aplica(m, D.md); m.ms = D.md; } return m; },
  dgVivos(k, f) { let n = 0; for (const m of this.mb.values()) if (m.lug === k && f(m)) n++; return n; },
  dgEtapa(k, i) {
    const A = AR[k], L = this.lug[k], D = L.dg, E = A.E[i]; D.e = i; D.f = 0; D.b = 0; D.T = 0; D.on = 0; D.st = []; if (!E) return;
    if (E.t === 'seq') { D.sq = Array.from({ length: E.n }, () => 0); for (let j = 0, u = -1; j < E.n; j++) { let q; do q = R() * E.o.length | 0; while (q === u); D.sq[j] = u = q; } D.vT = this.t + 1; }
    if (E.t === 'luzes') { const n = E.o.length, ch = n => (1 << n) - 1, meta = E.alvo ? ch(n) : 0; do { D.b = meta; for (const q of emb(n).slice(0, 2 + (D.d > 0) + (R() < .5))) D.b = this.dgVira(D.b, q, n); } while (D.b === meta); }
    if (E.t === 'gira') D.st = E.o.map(() => 1 + (R() * 3 | 0)); if (E.t === 'marcas') D.st = emb(E.o.length).map(i => i + 1);
    if (E.t === 'placa') { D.st = E.o.map(() => 0); let l = 0; for (let j = 1; j < E.o.length; j++) l += hyp(E.o[j][0] - E.o[j - 1][0], E.o[j][1] - E.o[j - 1][1]); D.dur = Math.max(E.T, l / 5.6 * (D.d === 2 ? 1.25 : 1.45) + .8); }
    this.emit('dget', k, i);
  },
  dgVira: (b, i, n) => b ^ 1 << i ^ 1 << (i + 1) % n ^ 1 << (i + n - 1) % n,
  dgPassou(k) {
    const A = AR[k], L = this.lug[k], D = L.dg, E = A.E[D.e]; if (!E || D.fim) return; for (const g of E.g || []) { if (g === A.seg.g) continue; this.dgPorta(k, g); const [x, z] = A.G[g]; D.ck = [x, z]; this.emit('dgab', k, g, r2(A.x + x), r2(A.z + z)); }
    for (const p of this.gente(k)) { if (E.t === 'chefe') continue; this.xp(p, Math.round(need(D.lv) * .012 * Math.min(1, need(p.v.lv) / need(D.lv) + .5))); if (!p.down) this.heal(p, p.c.hp * .25); } this.emit('dgok', k, D.e); if (D.e + 1 < A.E.length) this.dgEtapa(k, D.e + 1);
  },
  // A tela do dono da sala também escreve em A.ab, com a última imagem que recebeu. Por isso quem manda é D.ab
  dgPorta(k, g) { const D = this.lug[k].dg; D.ab = D.ab | 1 << g; AR[k].ab = D.ab; },
  dgTick() {
    this.snArma(); this.gdTick();
    for (const m of this.mb.values()) if (m.lug && AR[m.lug]?.dg && area(m.x) !== m.lug) { const A = AR[m.lug], q = solve({ x: A.x + A.ch[0], z: A.z + A.ch[1] }, .4); m.x = q.x; m.z = q.z; m.st = 0; m.ag = 0; } // chefe que se teleporta não sai atrás de ninguém
    for (const k of TDG) { const L = this.lug[k], D = L && L.dg; if (D) AR[k].ab = D.ab | 0; if (!D || D.fim) continue; const G = this.gente(k); if (!G.length) continue; const A = AR[k], E = A.E[D.e], T = this.t; if (!E) continue;
      for (const p of G) this.dgBarra(p, A);
      if (T < (D.nT || 0)) continue; D.nT = T + .1; const nv = G.filter(p => !p.down);
      if (E.t === 'luta') { if (!this.dgVivos(k, m => m.et === D.e)) this.dgPassou(k); }
      else if (E.t === 'mini') { if (!this.dgVivos(k, m => m.et === D.e && m.mini)) this.dgPassou(k); }
      else if (E.t === 'quebra') { const n = this.dgVivos(k, m => m.et === D.e && m.alvo); D.f = E.o.length - n; if (!n) this.dgPassou(k); }
      else if (E.t === 'valv') { if (D.b && T > D.T) { D.b = 0; D.T = 0; this.dgFala(k, 'A pressão voltou. As válvulas giraram de volta.'); this.emit('dgno', k); } }
      else if (E.t === 'seq') { if (T > D.vT) { D.vT = T + 14; if (!D.f) this.emit('dgsq', k, D.sq); else D.f = 0; } }
      else if (E.t === 'placa') { let ok = 1; E.o.forEach(([x, z], i) => { if (nv.some(p => this.near(p, A.x + x, A.z + z, 1.7))) { if (D.st[i] < T) this.emit('dgtk', k, i, 1); D.st[i] = T + D.dur; } if (D.st[i] < T) ok = 0; }); D.b = D.st.reduce((s, q, i) => s | (q > T ? 1 << i : 0), 0); if (ok) this.dgPassou(k); }
      else if (E.t === 'tumba') { if (T > (D.gT || 0) && D.b === (1 << E.o.length) - 1 && !this.dgVivos(k, m => m.gu === D.e)) this.dgPassou(k); }
      else if (E.t === 'onda') { if (D.on && !this.dgVivos(k, m => m.gu === D.e) && T > D.oT) { if (D.f >= E.n) this.dgPassou(k); else this.dgOnda(k); } }
      else if (E.t === 'leva') for (const p of G) if (p.dgc && (p.down || T > p.dgc)) { p.dgc = 0; this.tell(p, 'msg', 'Apagou no caminho. Pegue outra e corra.'); this.emit('fx', 'some', r2(p.x), r2(p.z), 'sombra'); }
    }
  },
  dgFala(k, t) { for (const p of this.gente(k)) this.tell(p, 'msg', t); },
  // quem tentar atravessar um portão fechado num pulo volta para o lado de onde veio
  dgBarra(p, A) { const q = p.dgp; if (q && q[2] === A && hyp(p.x - q[0], p.z - q[1]) < 40) for (let i = 0; i < A.G.length; i++) { if (A.ab >> i & 1) continue; const [gx, gz, a, w] = A.G[i], u = (x, z) => (x - A.x - gx) * S(a) + (z - A.z - gz) * K(a), v = (x, z) => (x - A.x - gx) * K(a) - (z - A.z - gz) * S(a), a0 = u(q[0], q[1]), a1 = u(p.x, p.z); if (a0 * a1 < 0) { const t = a0 / (a0 - a1), vv = v(q[0], q[1]) * (1 - t) + v(p.x, p.z) * t; if (Math.abs(vv) < w + 1.2) { this.warp(p, q[0], q[1]); return; } } } p.dgp = [p.x, p.z, A]; },
  dgOnda(k) { const A = AR[k], D = this.lug[k].dg, E = A.E[D.e], [mk, n] = E.k[D.f % E.k.length], [x, z] = E.o[0]; D.f++; D.oT = this.t + 2.5; this.emit('dgon', k, D.f, E.n); this.at(1.4, () => { const L = this.lug[k]; if (!L || L.dg !== D) return; for (let i = 0; i < n; i++) { const a = i / n * 6.283, m = this.dgCria(k, mk, x + S(a) * 8, z + K(a) * 8, .5, D.e); m.gu = D.e; m.ag = this.t; const G = this.gente(k); if (G.length) { m.tg = G[i % G.length].i; m.st = 1; } if (!i && D.f === E.n) raro(this, m, 1); this.emit('fx', 'invoca', r2(m.x), r2(m.z), 'sombra'); } }); },
  dgToca(p, i) {
    const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k]; if (!D || D.fim || p.down) return; const E = A.E[D.e], o = E && E.o && E.o[i]; if (!o || !this.near(p, A.x + o[0], A.z + o[1], 3.6)) return; if (this.t < (p.dgT || 0)) return; p.dgT = this.t + .25; const n = E.o.length, tk = v => this.emit('dgtk', k, i, v);
    if (E.t === 'valv') { if (D.b >> i & 1) return; if (!D.b) D.T = this.t + E.T * (D.d === 2 ? .85 : 1); D.b |= 1 << i; tk(1); if (D.b === (1 << n) - 1) this.dgPassou(k); }
    else if (E.t === 'seq') { D.vT = this.t + 10; if (D.sq[D.f] === i) { D.f++; tk(1); if (D.f >= D.sq.length) this.dgPassou(k); } else { D.f = 0; tk(0); D.vT = this.t + 1.4; this.emit('dgno', k); this.tell(p, 'msg', 'Essa não era. Olhe a ordem de novo.'); } }
    else if (E.t === 'alav') { if (D.b >> i & 1) return; D.b |= 1 << i; tk(1); const f = n - D.b.toString(2).replace(/0/g, '').length; if (!f) this.dgPassou(k); else this.dgFala(k, f === 1 ? 'Um portão range ao longe. Falta 1 alavanca.' : `Um portão range ao longe. Faltam ${f} alavancas.`); }
    else if (E.t === 'marcas') { if (D.b >> i & 1) return; if (D.st[i] === D.f + 1) { D.f++; D.b |= 1 << i; tk(1); if (D.f >= n) this.dgPassou(k); } else { D.f = 0; D.b = 0; tk(0); this.emit('dgno', k); this.dgFala(k, 'Fora de ordem. Os obeliscos se apagaram: comece pelo que tem 1 traço.'); } }
    else if (E.t === 'luzes') { D.b = this.dgVira(D.b, i, n); tk(1); if (D.b === (E.alvo ? (1 << n) - 1 : 0)) this.dgPassou(k); }
    else if (E.t === 'gira') { D.st[i] = (D.st[i] + 1) % 4; tk(D.st[i] ? 0 : 1); if (D.st.every(q => !q)) this.dgPassou(k); }
    else if (E.t === 'leva') { if (D.b >> i & 1) return; if (!(p.dgc > this.t)) return this.tell(p, 'msg', 'Você não está carregando nada. Procure de onde sai.'); p.dgc = 0; D.b |= 1 << i; tk(1); if (D.b === (1 << n) - 1) this.dgPassou(k); }
    else if (E.t === 'tumba') { if (D.b >> i & 1) return; D.b |= 1 << i; tk(1); const mk = E.k[i % E.k.length]; this.at(.8, () => { if (this.lug[k] !== L) return; for (let j = 0; j < 3; j++) { const m = this.dgCria(k, mk, o[0], o[1], 2.5, D.e); m.gu = D.e; m.tg = p.i; m.st = 1; m.ag = this.t; if (!j) raro(this, m, 1); this.emit('fx', 'invoca', r2(m.x), r2(m.z), 'sombra'); } }); D.gT = this.t + 1.2; }
    else if (E.t === 'onda') { if (D.on) return; D.on = 1; D.oT = this.t; tk(1); }
  },
  dgCaiu(k, m) { // o chefe caiu
    if (AR[k].sn) return this.snCaiu(k);
    const L = this.lug[k], D = L && L.dg; if (!D || D.fim) return; D.fim = 1; const A = AR[k]; L.sai = [r2(A.x + A.ch[0]), r2(A.z + A.ch[1] - 7)]; for (const q of [...this.mb.values()]) if (q.lug === k && q.gu !== undefined) this.mb.delete(q.i);
    for (const p of this.gente(k)) { const v = p.v, a = v.dg[k] || [0, 0]; D.pv = { ...D.pv, [p.i]: a[0] }; const novo = !(a[0] >> D.d & 1); v.dg = { ...v.dg, [k]: [a[0] | 1 << D.d, Math.min(9999, a[1] + 1)] }; this.stat(p, 'masm'); if (novo && D.d === 2 && !v.titles.includes(DPREMIO[k].ti)) v.titles.push(DPREMIO[k].ti); if (novo && D.d === 2) this.tell(p, 'msg', `Título novo: ${DPREMIO[k].ti}.`); this.quest(p, 'dgn', k); this.dirty.add(p.i); } this.emit('dgfim', k, D.d, Math.round(this.t - D.t0));
  },
  // Baú do chefe: um por pessoa e por passagem. O que só cai na dungeon sai daqui
  dgBau(p) {
    if (AR[area(p.x)]?.sn) return this.snBau(p); const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k]; if (!D || !D.fim || D.pg[p.i] || p.down || !this.near(p, A.x + A.ch[0], A.z + A.ch[1], 4.2)) return; D.pg[p.i] = 1; const v = p.v, P = DPREMIO[k], d = D.d, lv = Math.min(99, D.lv + 1, v.lv + 5), pr = !((D.pv && D.pv[p.i]) >> d & 1), O = { g: Math.round((300 + D.lv * 45) * (1 + d * .6)), m: [[P.fi, DIF[d].f + (pr ? 4 : 0)], ['po', 6 + d * 6]], i: [], r: [] };
    O.i.push(doLugar(mkItem(lv, d === 2 ? (R() < .55 ? 4 : 3) : d === 1 ? 3 : R() < .3 ? 3 : 2, v.cls, undefined, undefined, undefined, k), k, v.cls, R)); O.i.push(doLugar(mkItem(lv, d + 1 > 2 ? 3 : 2, v.cls, undefined, undefined, undefined, k), k, v.cls, R)); if (d > 0 && R() < (d === 2 ? .2 : .1) * cedo(lv)) O.i.push(unicoDe(lv, k, v.cls, R, P.u[0])); if (d === 2 && R() < .09 * cedo(lv)) O.i.push(unicoDe(lv, k, v.cls, R, P.u[1])); if (R() < [.04, .16, .4][d]) O.m.push([R() < .5 ? 'mi10' : 'ma10', 1]); if (R() < [0, .003, .012][d]) O.m.push(['alma', 1]); if (R() < [.08, .16, .28][d]) O.i.push(mkSet(lv)); if (d === 2 && R() < MASMSET * (1 + (p.c.drop || 0) / 100)) O.i.push(mkSet(lv, SETRG('masm')[Math.floor(R() * SETRG('masm').length)])); for (let i = 0; i <= d; i++) if (R() < .55 + d * .2) O.m.push(['pedf', 1]); if (R() < (.3 + d * .25) * RARA) O.r.push(rndRune(D.lv, R, v.cls));
    this.emit('fx', 'luz', r2(A.x + A.ch[0]), r2(A.z + A.ch[1])); this.tell(p, 'dgbau', k, 0); this.scatter(p, A.x + A.ch[0], A.z + A.ch[1] + 1.4, O, .9); this.dirty.add(p.i);
  },
  dgSegredo(p, i) {
    const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k]; if (!D || p.down) return; const s = A.seg; if (i === 9) { if (!(D.ab >> s.g & 1) || D.pb[p.i] || !this.near(p, A.x + s.bau[0], A.z + s.bau[1], 3.8)) return; D.pb[p.i] = 1; const P = DPREMIO[k] || { fi: 'po' }; this.tell(p, 'dgbau', k, 1); this.emit('fx', 'luz', r2(A.x + s.bau[0]), r2(A.z + s.bau[1])); this.scatter(p, A.x + s.bau[0], A.z + s.bau[1] + 1.2, { g: 200 + D.lv * 30, m: [[P.fi, 1 + D.d], ['pedf', 1]], i: [mkItem(Math.min(99, D.lv, p.v.lv + 5), R() < .25 + D.d * .2 ? 3 : 2, p.v.cls, undefined, undefined, undefined, A.sn ? undefined : k)], r: [] }, .8); this.dirty.add(p.i); return; }
    const o = s.o[i]; if (!o || D.seg >> i & 1 || !this.near(p, A.x + o[0], A.z + o[1], 3)) return; D.seg |= 1 << i; this.emit('dgsg', k, i, D.seg); if (D.seg === 7) { this.dgPorta(k, s.g); this.emit('dgab', k, s.g, r2(A.x + A.G[s.g][0]), r2(A.z + A.G[s.g][1])); this.dgFala(k, 'Alguma parede se abriu. Tem uma sala que não está no mapa.'); }
  },
  dgMenu(p, a, ok) {
    const k = a.t; if (this.snMenu(p, a, ok)) return true; if (k === 'dgent') { const o = own(DPORTAS, a.k) && DPORTAS[a.k]; if (o && !o.sn && area(p.x) === '' && this.near(p, o.x, o.z, a.k === 'draiz' ? 9 : 6)) this.gdChama(p, a.k, a.d); return true; } if (k === 'gdr') { this.gdResponde(p, a.v); return true; }
    if (k === 'dgo') { this.dgToca(p, a.i | 0); return true; } if (k === 'dgs') { this.dgSegredo(p, a.i | 0); return true; } if (k === 'dgf') { this.dgBau(p); return true; }
    if (k === 'dgp') { const A = AR[area(p.x)], L = A && A.dg && this.lug[area(p.x)], D = L && L.dg, E = D && !D.fim && A.E[D.e]; if (E && E.src && !p.down && this.near(p, A.x + E.src[0], A.z + E.src[1], 3.6)) { p.dgc = this.t + E.T * (D.d === 2 ? .85 : 1) * (p.c.vel < 0 ? 1.15 : 1); this.emit('fx', 'luz', r2(p.x), r2(p.z)); } return true; }
    if (k === 'dgl') { const o = own(DPORTAS, a.k) && DPORTAS[a.k], v = p.v, P = DPREMIO[a.k], I = DLOJA[a.i | 0]; if (!o || o.sn || !I || !this.near(p, o.x, o.z, 8)) return true; if (!(dgFez(v, a.k) >> I.d & 1) && !(I.d === 0 && dgFez(v, a.k))) { this.tell(p, 'msg', `Vença no ${DIF[I.d].n} para liberar essa troca.`); return true; } if (!((v.mats[P.fi] || 0) >= I.c)) { this.tell(p, 'msg', 'Faltam fichas.'); return true; } if (espacos(v) >= MOCHILA) { this.tell(p, 'msg', 'A mochila está cheia.'); return true; } if (!(v.mats[P.fi] -= I.c)) delete v.mats[P.fi]; const lv = Math.max(1, Math.min(99, v.lv)), it = I.k[0] === 'u' ? mkUnico(lv, v.cls, P.u[+I.k[1]]) : mkItem(lv, I.k === 'le' ? 4 : 3, v.cls, undefined, undefined, undefined, a.k); v.bag.push(it); this.tell(p, 'dgtroca', it.n, it.r); ok(); return true; }
    return false;
  },
  dgErgue(p, k) { const D = this.lug[k] && this.lug[k].dg; p.dgc = 0; p.dgp = null; if (!D || !D.ck) return false; const A = AR[k], q = solve({ x: A.x + D.ck[0], z: A.z + D.ck[1] }, .4); this.warp(p, q.x, q.z); return true; },
  dgView(me, k) { const L = this.lug[k], D = L && L.dg; if (!D) return {}; const E = AR[k].E[D.e], T = this.t; return { dg: [k, D.d, D.fim ? 99 : D.e, D.f, D.b, D.st.map(q => E && E.t === 'placa' ? r2(Math.max(0, q - T)) : q), D.T > T ? r2(D.T - T) : 0, D.ab | 0, D.seg, me.dgc > T ? r2(me.dgc - T) : 0, (D.pg[me.i] ? 1 : 0) | (D.pb[me.i] ? 2 : 0) | (D.on ? 4 : 0), D.lv, D.md, E && E.t === 'luta' ? this.dgVivos(k, m => m.et === D.e) : 0, ...(AR[k].sn ? this.snView(me, k) : [])] }; },
};
