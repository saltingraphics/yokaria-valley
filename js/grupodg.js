// Entrada em grupo nas dungeons: quem abre chama, cada um confirma na própria tela e só então o grupo desce junto.
import { AR, area } from './areas.js'; import { DPORTAS, DIF, dgPode } from './masmorra.js'; import { CONV, SNK, PENT, ehSn, snPode } from './santuario.js'; import { MATS } from './data.js'; import { temM } from './pilha.js';
export const PERTO = 2, LARGA = 6, PRAZO = 60; // metros para ser chamado, metros para continuar valendo depois do sim, segundos de espera
const hyp = Math.hypot;
// Situação de cada um: 0 longe · 1 pensando · 2 aceitou · 3 não quis · 4 ainda não pode entrar
export const GRUPO = {
  gdFalta(q, k, d) {
    const v = q.v; if (!ehSn(k)) return !this.dgLiberada(v, k) ? 'Ainda não liberou na história' : !dgPode(v, k, d) ? `Falta vencer no ${DIF[d - 1].n}` : '';
    const i = SNK.indexOf(k); return v.lv < PENT.lv[i] ? `Precisa do nível ${PENT.lv[i]}` : !snPode(v, i) ? 'Falta vencer a prova anterior' : temM(v, CONV[i]) < 1 ? `Falta a ${MATS[CONV[i]].n}` : '';
  },
  gdVai(p, k, d) { if (ehSn(k)) this.snEntra(p, SNK.indexOf(k)); else this.dgAbre(p, k, d); },
  gdChama(p, k, d) {
    d = Math.max(0, Math.min(2, d | 0)); if (p.down) return; if (this.gd && (this.gd.o === p.i || this.gd.r[p.i] === 2)) return;
    // Sozinho na sala, sem poder entrar ou com o grupo já lá dentro: segue como sempre foi
    if (Object.keys(this.pl).length < 2 || this.dgEmUso(k) || this.gdFalta(p, k, d)) return this.gdVai(p, k, d);
    if (this.gd) return this.tell(p, 'msg', 'O grupo já está combinando uma dungeon. Espere um instante.');
    this.gd = { o: p.i, k, d, ate: this.t + PRAZO, r: {}, s: '', nT: 0, x: p.x, z: p.z }; this.gdTick(1); const L = Object.values(this.pl).filter(q => this.gd && this.gd.L && this.gd.L[q.i] === 0).map(q => q.v.name);
    if (L.length) this.tell(p, 'msg', L.length === 1 ? `${L[0]} não está perto da entrada. Chame para ficar a até ${PERTO} metros de você.` : `${L.join(', ')} não estão perto da entrada. Chame para ficarem a até ${PERTO} metros de você.`);
  },
  gdResponde(p, v) {
    const G = this.gd; if (!G) return; if (p.i === G.o) { if (v === 1) this.gdParte(); else this.gdFim(`${p.v.name} cancelou a entrada.`); return; }
    if (v === 1) { if (G.L[p.i] !== 1) return; G.r[p.i] = 2; } else if (G.L[p.i] === 1 || G.L[p.i] === 2) { G.r[p.i] = 3; this.tell(this.pl[G.o], 'msg', `${p.v.name} preferiu não entrar.`); } this.gdTick(1);
  },
  gdFim(t) { const G = this.gd; if (!G) return; this.gd = null; for (const i in this.pl) { this.dirty.add(i); if (t && (i === G.o || G.L && (G.L[i] === 1 || G.L[i] === 2))) this.tell(this.pl[i], 'msg', t); } },
  gdParte() {
    const G = this.gd, p = this.pl[G.o]; this.gdTick(1); if (this.gd !== G) return; const L = Object.values(this.pl).filter(q => G.L[q.i] === 2); this.gdFim(); this.gdVai(p, G.k, G.d); if (!this.dgM || !this.dgM[G.k] || !this.dgM[G.k].m[p.i]) return; for (const q of L) this.dgMarca(G.k, q);
    for (const q of L) if (!q.down) { if (ehSn(G.k)) this.snEntra(q, SNK.indexOf(G.k)); else this.dgDesce(q, G.k); }
  },
  gdTick(ja) {
    const G = this.gd; if (!G || !ja && this.t < G.nT) return; G.nT = this.t + .2; const p = this.pl[G.o], o = ehSn(G.k) ? DPORTAS.sant1 : DPORTAS[G.k];
    if (!p || p.down || area(p.x) || hyp(p.x - o.x, p.z - o.z) > 14) return this.gdFim(p ? 'Quem chamou saiu da entrada.' : 'Quem chamou saiu do grupo.'); if (this.t > G.ate) return this.gdFim('O tempo para confirmar acabou.');
    G.L = {}; for (const i in this.pl) { const q = this.pl[i]; if (q === p) continue; const r = G.r[i], u = area(q.x) || q.down ? 1e9 : hyp(q.x - p.x, q.z - p.z); if (r === 2 && u > LARGA) G.r[i] = 0; G.L[i] = r === 3 ? 3 : this.gdFalta(q, G.k, G.d) ? 4 : G.r[i] === 2 ? 2 : u <= PERTO ? 1 : 0; }
    const s = JSON.stringify(G.L); if (s !== G.s) { G.s = s; for (const i in this.pl) this.dirty.add(i); } const V = Object.values(G.L); if (!ja && V.length && V.every(n => n > 1) && V.includes(2)) this.gdParte();
  },
  gdV(id) {
    const G = this.gd; if (!G || !G.L) return null; const dono = G.o === id; if (!dono && G.L[id] !== 1 && G.L[id] !== 2) return null;
    return { k: G.k, d: G.d, dono: dono ? 1 : 0, de: this.pl[G.o].v.name, eu: dono ? 2 : G.L[id], L: Object.keys(G.L).filter(i => this.pl[i]).map(i => [this.pl[i].v.name, this.pl[i].v.cls, this.pl[i].v.lv, G.L[i], G.L[i] === 4 ? this.gdFalta(this.pl[i], G.k, G.d) : '']) };
  },
};
