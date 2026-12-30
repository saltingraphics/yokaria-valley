// Regras dos forasteiros: conversa que vira amizade, segredos com passos próprios e a recompensa no fim. Quem manda é sempre a posição do relógio.
import { FORA, SEGREDO, SEGK, segN, onde, passoF, feito, feitos, ruaF, horaF, visita } from './forasteiros.js'; import { BX, BZ, noBruma } from './bruma.js';
import { mkItem, need, MOBS } from './data.js'; import { rndRune } from './runas.js';
const own = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, PAPO = 21600, agora = () => Math.floor(Date.now() / 1000);
export const FORASIM = {
  // Perto dele na estrada ou, se já é amigo, passeando na sua ilha
  fPerto(p, k, r = 14) { const T = p.fCon; if (T && T.k === k && this.t < T.t && this.near(p, T.x, T.z, 7)) return true; const q = noBruma(p.z) && visita(p.v, k); if (q) return this.near(p, BX + q[0], BZ + q[1], r); if (!ruaF(k, this.day, this.E.wx)) return false; const o = onde(k); return this.near(p, o.x, o.z, r); },
  fAnda(p, s, n = 1) {
    const e = p.v.fo.s[s], Q = SEGREDO[s].q[e[0]]; if (!Q) return; if (Q.n > 1 && (e[1] += n) < Q.n) { this.tell(p, 'fse', s, 'conta', e[1]); return this.dirty.add(p.i); }
    p.v.fo.s[s] = [e[0] + 1, 0]; p.fSeg = 0; if (Q.av) this.tell(p, 'fse', s, 'achou', e[0]); if (e[0] + 1 < segN(s)) this.tell(p, 'fse', s, 'passo', e[0] + 1); else this.fPaga(p, s); this.dirty.add(p.i);
  },
  fPaga(p, s) {
    const P = SEGREDO[s].pr, v = p.v, lv = Math.max(2, Math.min(99, v.lv)), g = Math.round(P.g * (1 + v.lv / 40)); v.gold = Math.min(1e7, v.gold + g); this.xp(p, Math.round(need(v.lv) * .12)); const L = { m: [['pedf', P.i]], i: [mkItem(lv, P.i, v.cls)], r: P.i > 2 ? [rndRune(v.lv, Math.random, v.cls)] : [] }; this.scatter(p, p.x, p.z, L); if (P.es) this.bGanha(v, { es: P.es }); for (let i = 0; i < (P.frag || 0); i++) this.bFrag(p); if (P.ti && !v.titles.includes(P.ti)) v.titles.push(P.ti);
    v.fo.a[s] = 5; if (v.fo.x === s) v.fo.x = SEGK.find(k => v.fo.s[k] && !feito(v, k)) || ''; this.tell(p, 'fse', s, 'fim', g); this.emit('fx', 'seal', r2(p.x), r2(p.z)); this.dirty.add(p.i); this.fConta(p);
  },
  fConta(p) { const Q = passoF(p.v, 'velhalu'), e = p.v.fo.s.velhalu; if (Q?.t !== 'conta') return; const n = feitos(p.v); if (n >= Q.n) { e[1] = Q.n - 1; this.fAnda(p, 'velhalu'); } else e[1] = n; },
  foraMata(p, m) { if (!p.v.fo) return; for (const s in p.v.fo.s) { const Q = passoF(p.v, s); if (!Q) continue; if (Q.t === 'mata' && Q.k === m.k || Q.t === 'luta' && m.fo === s && m.po === p.i) this.fAnda(p, s); } },
  // Duas vezes por segundo: seguir alguém e o encontro com quem estava escondido
  foraTick(dt) {
    if ((this.fT = (this.fT || 0) - dt) > 0) return; this.fT = .5; for (const p of Object.values(this.pl)) { const F = p.v.fo; if (!F || p.down) continue; for (const s in F.s) { const Q = passoF(p.v, s); if (!Q) continue;
      if (Q.t === 'segue') { if (!ruaF(Q.k, this.day, this.E.wx)) continue; const o = onde(Q.k), d = hyp(p.x - o.x, p.z - o.z), ok = d < 18 && (Q.k !== 'vespera' || d > 3.2); if (ok) { p.fSeg = (p.fSeg || 0) + .5; if (p.fSeg % 5 === 0) this.tell(p, 'fse', s, 'segue', Math.round(p.fSeg)); if (p.fSeg >= Q.s) this.fAnda(p, s); } else if (p.fSeg) { p.fSeg = Math.max(0, p.fSeg - 1); if (d < 3.2 && !p.fAv) { p.fAv = 1; this.tell(p, 'msg', 'Perto demais. Ela parou para olhar.'); this.at(6, () => p.fAv = 0); } } }
      else if (Q.t === 'luta' && this.near(p, Q.x, Q.z, 14) && ![...this.mb.values()].some(m => m.fo === s && m.po === p.i)) { const m = this.spawn({ k: Q.k, x: Q.x + 4, z: Q.z + 3, r: 10, lv: Math.max(MOBS[Q.k].lv || 1, Math.min(99, p.v.lv + 1)), cria: 1 }, -1, Q.x + 4, Q.z + 3); m.fo = s; m.po = p.i; m.mh = m.hp = Math.round(m.hp * 3); this.emit('fx', 'warp', r2(m.x), r2(m.z)); this.tell(p, 'bfala', Q.nm, '"Isso é MEU!"'); } } }
  },
  foraMenu(p, a, ok) {
    const v = p.v, F = v.fo, k = a.t; if (!F || typeof k !== 'string' || !own(ATO, k)) return false; if (!p.down) ATO[k].call(this, p, a, v, F, t => { this.tell(p, 'msg', t); }); return true;
  },
};
const ATO = {
  // Começou a conversa: ele espera você terminar de ler
  foi(p, a) { if (own(FORA, a.k) && this.fPerto(p, a.k)) p.fCon = { k: a.k, t: this.t + 300, x: p.x, z: p.z }; },
  // Papo pago: uma vez a cada seis horas, com amizade que sobe até cinco
  fpapo(p, a, v, F) { const k = a.k, t = agora(); if (!own(FORA, k) || !this.fPerto(p, k) || t - (F.d[k] || 0) < PAPO) return; F.d[k] = t; const n = F.a[k] = Math.min(5, (F.a[k] || 0) + 1), g = Math.round((25 + v.lv * 4) * n); v.gold = Math.min(1e7, v.gold + g); if (noBruma(p.z) && visita(v, k)) this.bGanha(v, { es: 1 }); this.xp(p, Math.round(need(v.lv) * .006)); this.tell(p, 'fpa', k, n, g); this.dirty.add(p.i); },
  fseg(p, a, v, F, diz) { const s = a.k; if (!own(SEGREDO, s) || F.s[s] || !this.fPerto(p, s)) return; if (v.lv < (SEGREDO[s].lv || 1)) return diz('Volte mais forte.'); F.s[s] = [0, 0]; F.x = s; this.tell(p, 'fse', s, 'novo', 0); this.fConta(p); this.dirty.add(p.i); },
  fpas(p, a, v, F, diz) { const s = a.s; if (!own(SEGREDO, s)) return; const Q = passoF(v, s); if (!Q || Q.t !== 'fala' && Q.t !== 'mat' || !this.fPerto(p, Q.k)) return; if (Q.op && !Q.op[a.r | 0]?.[1]) return; if (Q.t === 'mat') { if (Object.keys(Q.m).some(k => (v.mats[k] || 0) < Q.m[k])) return diz('Ainda falta material.'); for (const k in Q.m) if (!(v.mats[k] -= Q.m[k])) delete v.mats[k]; } this.fAnda(p, s); },
  fver(p, a, v, F, diz) { const s = a.s; if (!own(SEGREDO, s)) return; const Q = passoF(v, s); if (Q?.t !== 'ir' || !this.near(p, Q.x, Q.z, 4.5)) return; if (!horaF(Q.ora, this.day, this.E.wx)) return diz(Q.ora.includes('chuva') ? 'Só de noite ou na chuva.' : 'Só de noite.'); this.fAnda(p, s); },
  fx(p, a, v, F) { F.x = own(F.s, a.s) && !feito(v, a.s) && F.x !== a.s ? a.s : ''; this.dirty.add(p.i); },
};
