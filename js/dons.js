// O dom de cada item único: uma habilidade especial que só ele tem e que dispara sozinha.
// Um dom é [nome, gatilho, espera, chance %, efeito, números]. A descrição sai dos números, então o texto nunca mente.
import { UNICOS, temU } from './unicos.js'; import { NEU } from './runas.js'; const N0 = NEU();
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = v => Math.round(v * 100) / 100, v1 = n => String(Math.round(n * 10) / 10).replace('.', ',');
const EL = { fogo: 'fogo', gelo: 'gelo', raio: 'raio', vento: 'vento', luz: 'luz', alma: 'alma', veneno: 'veneno', fis: 'físico' }, BUF = { vatk: 'velocidade de ataque', dmg: 'dano', vel: 'velocidade', red: 'proteção', crit: 'chance de crítico' };
export const GAT = { bate: 'Acertar um inimigo', crit: 'Acertos críticos', usa: 'Usar a habilidade desta peça', esq: 'Esquivar', mata: 'Derrotar um inimigo', dor: 'Levar dano', ult: 'Usar a suprema' };
const dn = q => `${Math.round(q.m * 100)}% do ataque como ${q.el === 'fis' ? 'dano físico' : 'dano de ' + EL[q.el]}`;
export const FAZ = {
  nova: q => `estoura uma onda de ${v1(q.r)} m por ${dn(q)}${q.stun ? ` e atordoa por ${v1(q.stun)} s` : ''}${q.slow ? ` e deixa lento por ${v1(q.slow)} s` : ''}`,
  meteoro: q => `derruba um meteoro de ${v1(q.r)} m por ${dn(q)}`,
  corrente: q => `solta uma corrente em ${q.n} alvos por ${dn(q)}`,
  chuva: q => `faz chover ${q.n} impactos por ${dn(q)} cada${q.el2 ? `, alternando com ${EL[q.el2]}` : ''}`,
  leque: q => `dispara ${q.n} lâminas em volta por ${dn(q)} cada`,
  orbita: q => `chama ${q.n} lâminas que giram em volta de você por ${v1(q.T)} s, com ${dn(q)} por volta`,
  zona: q => `deixa o chão ferindo por ${v1(q.T)} s, com ${dn(q)} a cada meio segundo`,
  puxa: q => `abre um vórtice de ${v1(q.r)} m que puxa todos e estoura por ${dn(q)}`,
  escudo: q => `dá um escudo de ${q.v}% da vida por ${v1(q.T)} s`,
  cura: q => `cura você e os aliados perto em ${q.v}% da vida`,
  furia: q => `dá +${q.v}% de ${BUF[q.k]} por ${v1(q.T)} s`,
};
export const domD = (D, sl) => `${D[1] === 'usa' && (sl === 'arma' || sl === 'luvas') ? 'Usar qualquer habilidade' : GAT[D[1]]} ${D[3] < 100 ? `tem ${D[3]}% de chance: ` : ''}${FAZ[D[4]](D[5])}. Espera ${v1(D[2])} s.`;
export const DONS = {
  // chamado em cada gatilho. x, z é onde a coisa aconteceu
  dom(p, g, x, z, i) {
    if (p.down) return; const L = p.uqK === p.c ? p.uq : temU(p.v); if (!L.length) return;
    for (const k of L) { const U = UNICOS[k], D = U && U.dom; if (!D || D[1] !== g) continue; if (g === 'usa' && ({ elmo: 0, peito: 1, botas: 2, amuleto: 3 }[U.sl] ?? i) !== i) continue; const E = p.domT || (p.domT = {}); if (this.t < (E[k] || 0) || Math.random() * 100 >= D[3]) continue; E[k] = this.t + D[2]; this.fazDom(p, k, D, x, z); }
  },
  // Trocou de arma (Tab) ou tirou a peça: o que ela tinha soltado some na hora, e o bônus dela acaba
  soltaDom(p) {
    const L = temU(p.v), fora = q => q.o === p.i && q.uk && !L.includes(q.uk);
    if (this.pr.some(fora)) { for (const q of this.pr) if (fora(q)) this.emit('px', q.i, r2(q.x), r2(q.z)); this.pr = this.pr.filter(q => !fora(q)); }
    if (this.ar.some(fora)) { for (const k of new Set(this.ar.filter(fora).map(q => q.uk))) this.emit('dfim', p.i, k); this.ar = this.ar.filter(q => !fora(q)); }
    for (const b in p.bfU || {}) { const [k, v] = p.bfU[b]; if (L.includes(k)) continue; if (p.bf?.[b]?.[0] === v) delete p.bf[b]; delete p.bfU[b]; }
  },
  fazDom(p, k, D, x, z) {
    const q = D[5], T = this.t, o = { M: N0, x: 1, kb: q.kb ?? .3, stun: q.stun, slow: q.slow, burn: q.el === 'fogo' }, perto = ['nova', 'leque', 'orbita', 'escudo', 'cura', 'furia'].includes(D[4]); if (perto) { x = p.x; z = p.z; }
    const vale = () => temU(p.v).includes(k); this.emit('dom', p.i, k, D[4], r2(x), r2(z), q.r || 0, q.el || '', q.T || 0);
    switch (D[4]) {
      case 'nova': this.at(.12, () => vale() && this.area(p, p.x, p.z, q.r, q.m, q.el, o)); break;
      case 'meteoro': this.at(.75, () => { if (!vale()) return; this.emit('dim', r2(x), r2(z), q.r, q.el); this.area(p, x, z, q.r, q.m, q.el, { ...o, kb: .7 }); }); break;
      case 'corrente': { const L = [...this.mb.values()].filter(m => hyp(m.x - x, m.z - z) < 8 && (!m.d.calm || m.ag > T - 8)).sort((a, b) => hyp(a.x - x, a.z - z) - hyp(b.x - x, b.z - z)).slice(0, q.n); if (!L.length) break; this.emit('dch', [[r2(p.x), r2(p.z)], ...L.map(m => [r2(m.x), r2(m.z)])], q.el); this.at(.06, () => { for (const m of L) this.hit(p, m, q.m, q.el, { ...o, kb: 0 }); }); break; }
      case 'chuva': for (let n = 0; n < q.n; n++) { const a = n * 2.4, d = n ? 1 + (n % 3) * .9 : 0, X = x + S(a) * d, Z = z + K(a) * d; this.at(.35 + n * .16, () => { if (!vale()) return; const el = q.el2 && n % 2 ? q.el2 : q.el; this.emit('dim', r2(X), r2(Z), q.r, el); this.area(p, X, Z, q.r, q.m, el, { ...o, burn: el === 'fogo' }); }); } break;
      case 'leque': for (let n = 0; n < q.n; n++) this.proj(p, 'caco', p.x, p.z, p.a + n * 6.2832 / q.n, { sp: 16, l: .7, m: q.m, r: .5, el: q.el, kb: .2, pc: 4, uk: k, M: { ...N0, x: 1 } }); break;
      case 'orbita': for (let n = 0; n < q.n; n++) this.proj(p, 'caco', p.x, p.z, p.a + n * 6.2832 / q.n, { sp: 17, l: q.T, m: q.m, r: .65, el: q.el, kb: .1, pc: 999, orb: 1, uk: k, M: { ...N0, x: 1 } }); break;
      case 'zona': this.ar.push({ i: this.uid++, uk: k, o: p.i, x, z, r: q.r, m: q.m, el: q.el, n: T + .2, dt: .5, e: T + q.T, opt: { ...o, kb: 0 } }); this.emit('dzn', p.i, k, r2(x), r2(z), q.r, q.T, q.el); break;
      case 'puxa': for (let n = 0; n < 5; n++) this.at(n * .1, () => vale() && this.pull(x, z, q.r, 1.1)); this.at(.6, () => { if (!vale()) return; this.emit('dim', r2(x), r2(z), q.r * .7, q.el); this.area(p, x, z, q.r * .8, q.m, q.el, o); }); break;
      case 'escudo': p.sh = Math.max(p.shT > T ? p.sh : 0, Math.round(p.c.hp * q.v / 100)); p.shT = T + q.T; break;
      case 'cura': for (const w of Object.values(this.pl)) if (!w.down && hyp(w.x - p.x, w.z - p.z) < 8) this.heal(w, w.c.hp * q.v / 100); break;
      case 'furia': this.buff(p, q.k, q.v, q.T); (p.bfU || (p.bfU = {}))[q.k] = [k, q.v];
    }
  },
};
