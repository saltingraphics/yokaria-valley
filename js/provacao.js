// A Provação do Engenho: embarque no expresso, masmorra a vapor, queda sem volta e a estátua que troca a vocação. Entra no Sim como métodos.
import { AR, ESTA, area } from './areas.js';
import { SUBS, PAUSA, VEIO, CLS, NPROV, baseDe, viraClasse } from './data.js';
import { TREMC, parado } from './terrain.js';
const hyp = Math.hypot;
export const VOLTA = { x: -8, z: 313.4 }, naPlat = (x, z) => x > -37 && x < 16 && z > 309 && z < 317.4;
// Quem já é de uma vocação pausada continua com ela na lista, para poder voltar à classe de origem
export const vocacoes = v => { const c = v.cls, a = Object.keys(VEIO).find(k => (v.voc || {})[k] && (c === k || c === VEIO[k])); if (a) return [VEIO[a], a]; const b = baseDe(c); return [b, ...(SUBS[b] || []).filter(k => k === c || !PAUSA.includes(k))]; };
export const PROV = {
  provLv() { const G = this.gente('provacao'), L = G.length ? G : Object.values(this.pl); return Math.max(NPROV, Math.min(100, Math.round(L.reduce((s, p) => s + p.v.lv, 0) / (L.length || 1)))); },
  provMenu(p, a) {
    if (a.t === 'trem') {
      if (p.down || !naPlat(p.x, p.z)) return true; if (p.v.lv < NPROV) { this.tell(p, 'msg', 'O bilhete da Provação é para heróis a partir do nível ' + NPROV + '.'); return true; }
      if (!parado(this.t % TREMC)) { this.tell(p, 'msg', 'Espere o trem parar na plataforma.'); return true; } const L = this.lug.provacao; if (L && L.on && L.fora && L.fora[p.i]) { this.tell(p, 'msg', 'Seu grupo ainda está lá dentro. Espere a tentativa deles terminar.'); return true; }
      if (p.viaja > this.t) return true; p.viaja = this.t + 5; p.inv = this.t + 7; this.tell(p, 'viagem', 1); this.at(2, () => { if (this.pl[p.i] === p && !p.down) this.vai(p, 'provacao'); }); return true;
    }
    if (a.t === 'voc') { const i = ESTA.findIndex(e => hyp(e.x - p.x, e.z - p.z) < 5); if (i < 0 || p.down || !p.v.prov || !vocacoes(p.v).includes(a.c) || a.c === p.v.cls) return true; this.vocacao(p, a.c); return true; }
    return false;
  },
  vocacao(p, c) {
    this.cancelTrade(p.i); for (const s of [...this.sv.values()]) if (s.o === p.i) this.sv.delete(s.i); this.pr = this.pr.filter(q => q.o !== p.i); this.ar = this.ar.filter(q => q.o !== p.i); viraClasse(p.v, c); p.bf = {}; this.recalc(p); p.hp = p.c.hp; p.mp = p.c.mp; p.en = 0; p.cd = [0, 0, 0, 0, 0]; p.combo = 0; p.evK = null; p.uqK = null; this.emit('vocacao', p.i, c, Math.round(p.x * 100) / 100, Math.round(p.z * 100) / 100);
  },
  provCai(p) { // ninguém reergueu: a tentativa acabou para quem caiu; sem ninguém de pé, a masmorra recomeça do zero
    const L = this.lug.provacao; if (L && !L.feito) (L.fora = L.fora || {})[p.i] = 1; this.warp(p, VOLTA.x, VOLTA.z); this.tell(p, 'falhou'); if (L && !this.gente('provacao').some(q => !q.down)) { for (const q of this.gente('provacao')) { q.down = 0; q.hp = q.c.hp; this.emit('up', q.i); this.warp(q, VOLTA.x, VOLTA.z); this.tell(q, 'falhou'); } this.fecha('provacao'); }
  },
  provVence() { for (const p of this.gente('provacao')) { p.v.prov = 1; this.dirty.add(p.i); if (p.down) { p.down = 0; p.hp = Math.round(p.c.hp * .5); this.emit('up', p.i); } this.tell(p, 'provou'); } },
};
