// O que acontece dentro do Santuário do Despertar: entrada, bandos, armadilhas, guardião, baús da sala do tesouro e a estátua que libera a Ascensão. Entra no Sim como métodos.
import { DAREAS, DPORTAS, danoB, vidaB, dgArea } from './masmorra.js'; import { gastaM, temM } from './pilha.js'; import { CONV, SNK, PROVA, TBAU, PENT, ehSn, snPode, pontosAsc, armadilha, pisou } from './santuario.js'; import { AR, area } from './areas.js';
import { MATS, mkItem, mkSet, mkUnico } from './data.js'; import { unicosDe } from './unicos.js'; import { rndRune } from './runas.js'; import { raro } from './ia.js'; import { talPode, ascDe, NTAL } from './ascensao.js';
const hyp = Math.hypot, R = Math.random, r2 = n => Math.round(n * 100) / 100;
export const SANT = {
  snEntra(p, i) {
    const k = SNK[i], v = p.v; if (!k || p.down) return; const G = this.gente(k), L = this.lug[k]; if (v.lv < PENT.lv[i]) return this.tell(p, 'msg', `A porta só responde a partir do nível ${PENT.lv[i]}.`); if (!snPode(v, i)) return this.tell(p, 'msg', `Vença a ${PROVA[SNK[i - 1]].n} primeiro.`);
    if (this.dgFora(p, k)) return; const aberta = L && L.dg && !L.dg.fim && L.dg.cv && L.dg.cv[p.i]; // quem já pagou e saiu volta de graça enquanto a sala não fecha
    if (!aberta && temM(v, CONV[i]) < 1) return this.tell(p, 'msg', `Falta a ${MATS[CONV[i]].n}.`);
    if (!G.length && L && !aberta) this.fecha(k); this.dgMarca(k, p, !aberta && !G.length); this.vai(p, k); if (area(p.x) !== k || aberta) return; if (!this.lug[k]) this.snPovoa(k); const N = this.lug[k]; if (N && N.dg) N.dg.cv = { ...N.dg.cv, [p.i]: 1 }; gastaM(v, CONV[i], 1); this.dirty.add(p.i); this.tell(p, 'msg', `${MATS[CONV[i]].n} usada.`);
  },
  snPovoa(k) {
    const A = AR[k], i = SNK.indexOf(k), G = this.gente(k), np = Math.max(1, G.length), md = G.length ? Math.round(G.reduce((s, p) => s + p.v.lv, 0) / G.length) : 1, lv = Math.min(98, Math.max(PENT.lv[i] + 1, Math.min(PENT.lv[i] + 18, md)));
    const L = this.lug[k] = { on: 1, vz: this.t, n: 0, chefe: 0, feito: 0, sai: null }; L.dg = { d: 0, sn: 1, lv, np, md: [], e: -1, b: 0, f: 0, st: [], T: 0, seg: 0, pg: {}, pb: {}, px: {}, ck: null, t0: this.t, fim: 0 }; A.ab = 0;
    A.E.forEach((E, n) => { for (const [mk, x, z, r, q] of E.cp || []) for (let j = 0; j < q; j++) { const m = this.dgCria(k, mk, x, z, r, n); if (R() < (j ? .06 : .2) + i * .04) raro(this, m, 1); } if (E.t === 'quebra') for (const [x, z] of E.o) { const m = this.dgCria(k, E.k, x, z, .05, n); m.alvo = 1; m.mh = m.hp = Math.round(vidaB(lv) * .035 * (1 + (np - 1) * .45)); } });
    const m = this.dgCria(k, A.ch[2], A.ch[0], A.ch[1], .1, 99, 1); m.lv = lv + 1; m.mh = m.hp = Math.round(vidaB(lv + 1) * (1.15 + i * .15) * (1 + (np - 1) * .7)); m.at = danoB(lv + 1) * .75 * (1 + i * .06); m.chefe = 1; L.chefe = 1; this.dgEtapa(k, 0);
  },
  // Armadilhas: dano por fatia da vida, no máximo uma vez a cada 0,9 s. Quem está rolando passa
  snArma() {
    for (const k of SNK) { const L = this.lug[k]; if (!L || !L.dg) continue; const A = AR[k], T = this.t % 80, i = A.sn - 1; for (const p of this.gente(k)) { if (p.down || this.t < (p.arT || 0) || this.t < p.inv) continue; for (const o of A.arm) { const dx = p.x - A.x - o.x, dz = p.z - A.z - o.z; if (dx * dx + dz * dz > 25 || !pisou(o, T, p.x - A.x, p.z - A.z)) continue; p.arT = this.t + .9; const q = 40 + 4 * Math.max(0, p.v.lv - 10); this.hurt(p, p.c.hp * ({ esp: .15, serra: .19, fogo: .13 }[o.k] + i * .025) * (q + p.c.def) / q, A.x + o.x, A.z + o.z, o.k === 'fogo' ? 'fogo' : undefined); break; } } }
  },
  snCaiu(k) {
    const L = this.lug[k], D = L.dg, A = AR[k], i = A.sn - 1; if (D.fim) return; D.fim = 1; L.sai = [r2(A.x + A.tes[0] + 8.5), r2(A.z + A.tes[1] + 8.5)]; for (const q of [...this.mb.values()]) if (q.lug === k && q.gu !== undefined) this.mb.delete(q.i); const g = A.seg.g - 1; this.dgPorta(k, g); this.emit('dgab', k, g, r2(A.x + A.G[g][0]), r2(A.z + A.G[g][1]));
    for (const p of this.gente(k)) { const a = p.v.asc || { d: 0, e: 0, n: 0, t: {} }; p.v.asc = { ...a, d: a.d | 1 << i, n: Math.min(9999, a.n + 1) }; if (p.down) { p.down = 0; p.hp = Math.round(p.c.hp * .5); this.emit('up', p.i); } this.stat(p, 'masm'); this.dirty.add(p.i); } this.emit('dgfim', k, 0, Math.round(this.t - D.t0));
  },
  // O baú grande, no meio da sala
  snBau(p) {
    const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k]; if (!D || !D.fim || D.pg[p.i] || p.down || !this.near(p, A.x + A.bf[0], A.z + A.bf[1], 4.2)) return; D.pg[p.i] = 1; const i = A.sn - 1, lv = Math.min(99, D.lv + 1), c = p.v.cls, O = { g: Math.round((500 + D.lv * 60) * (1 + i * .2)), m: [['po', 8 + i * 5], ['pedf', 2 + i]], i: [mkItem(lv, R() < .22 + i * .1 ? 4 : 3, c), mkItem(lv, 3, c)], r: [] }; if (R() < .1 + i * .05) O.i.push(mkSet(lv)); if (R() < .004 * (i + 1)) O.m.push(['alma', 1]);
    this.emit('fx', 'luz', r2(A.x + A.bf[0]), r2(A.z + A.bf[1])); this.tell(p, 'dgbau', k, 0); this.scatter(p, A.x + A.bf[0], A.z + A.bf[1] + 1.4, O, .9); this.dirty.add(p.i);
  },
  // Os outros baús: cada um guarda uma coisa só. Todo mundo do grupo abre os seus
  snExtra(p, j) {
    const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k], q = A.baus && A.baus[j]; if (!q || !D || !D.fim || p.down || (D.px[p.i] | 0) >> j & 1 || !this.near(p, A.x + q[0], A.z + q[1], 3.8)) return; D.px[p.i] = (D.px[p.i] | 0) | 1 << j; const i = A.sn - 1, lv = Math.min(99, D.lv), c = p.v.cls, O = { g: 0, m: [], i: [], r: [] }, t = TBAU[j][0];
    if (t === 'ouro') O.g = Math.round((900 + D.lv * 95) * (.8 + R() * .5)); if (t === 'forja') O.m.push(['pedf', 2 + i + (R() < .5 ? 1 : 0)], ['ferro', 6 + i * 4]); if (t === 'runa') for (let n = 0; n < 1 + (i > 2); n++) O.r.push(rndRune(D.lv, R, c)); if (t === 'mat') O.m.push(['po', 10 + i * 5], ['cristal', 4 + i * 2], ['selo', 1 + (i > 2)]); if (t === 'peca') O.i.push(mkItem(lv, 3, c), mkItem(lv, R() < .5 ? 3 : 2, c), mkItem(lv, 2, c)); if (t === 'nobre') { const U = unicosDe(c); O.i.push(R() < .3 && U.length ? mkUnico(lv, c, U[R() * U.length | 0]) : mkItem(lv, 4, c)); }
    const x = A.x + q[0] - Math.sign(q[0]) * 1.6, z = A.z + q[1]; this.emit('fx', 'luz', r2(A.x + q[0]), r2(z)); this.tell(p, 'dgbau', k, 2); this.scatter(p, x, z, O, .8); this.dirty.add(p.i);
  },
  // A estátua: na primeira vez em cada provação dá 2 pontos de Ascensão
  snEstatua(p) {
    const k = area(p.x), L = this.lug[k], D = L && L.dg, A = AR[k]; if (!D || !D.fim || p.down || !this.near(p, A.x + A.est[0], A.z + A.est[1], 5)) return; const i = A.sn - 1, a = p.v.asc; if (!a || !(a.d >> i & 1)) return; const novo = !(a.e >> i & 1); if (novo) { p.v.asc = { ...a, e: a.e | 1 << i }; this.emit('fx', 'luz', r2(p.x), r2(p.z)); this.heal(p, p.c.hp); this.dirty.add(p.i); } this.tell(p, 'desperta', k, novo ? 1 : 0, pontosAsc(p.v.asc));
  },
  snMenu(p, a, ok) {
    const v = p.v, k = a.t; if (k === 'snent') { const o = DPORTAS.sant1; if (area(p.x) === '' && this.near(p, o.x, o.z, 7) && SNK[a.i | 0]) this.gdChama(p, SNK[a.i | 0], 0); return true; } if (k === 'snx') { this.snExtra(p, a.i | 0); return true; } if (k === 'sne') { this.snEstatua(p); return true; }
    if (k === 'asc') { const s = v.asc; if (!s || !pontosAsc(s)) return true; if (this.t - (p.hurt || -99) < 5 && !p.down) { this.tell(p, 'msg', 'Espere a luta esfriar para mexer na Ascensão.'); return true; } const c = ascDe(v.cls), L = (s.t[c] || []).slice(), i = a.i | 0; let N = L; if (a.z) N = []; else if (L.includes(i)) N = L.filter(q => q !== i && q !== i + 10); else if (i >= 0 && i < NTAL * 2 && L.length < pontosAsc(s) && (i < 10 || L.includes(i - 10)) && talPode(v, i)) N = [...L, i]; else return true; v.asc = { ...s, t: { ...s.t, [c]: N } }; if (v.cls === 'necro') this.ajeitaS(v); this.recalc(p); this.dirty.add(p.i); ok(); return true; }
    return false;
  },
  snView(me, k) { const D = this.lug[k].dg, i = AR[k].sn - 1; return [D.px[me.i] | 0, (me.v.asc && me.v.asc.e) >> i & 1]; },
};
