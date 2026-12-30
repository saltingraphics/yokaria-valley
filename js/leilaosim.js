// Casa de leilões, a parte da partida: tira da mochila, segura as moedas e entrega. O preço, a busca e quem levou são do servidor (nuvem/leilao.js).
// Cada passo é guardado no herói (v.lei) antes de falar com o servidor, então fechar o jogo no meio não perde nem dobra nada. v.leh lembra o que já foi entregue.
import { RUNES } from './runas.js'; import { vendeM, limpaIt, MATS } from './data.js'; import { temM, gastaM, espacos, MOCHILA } from './pilha.js'; import { PMAXL } from './leilaoregra.js';
const okK = k => typeof k === 'string' && /^[a-z0-9]{10,23}$/.test(k), own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
export const LEILAO = {
  leilao(p, a) {
    const v = p.v, L = v.lei ||= [], H = v.leh ||= [], suja = () => { this.dirty.add(p.i); return true; }, por = (tipo, d) => { if (tipo === 'eq') { (v.bag.length < 120 ? v.bag : v.bau).push(d); return; } if (tipo === 'mat') v.mats[d.k] = Math.min(9999, (v.mats[d.k] || 0) + d.n); else v.runas[d.k] = Math.min(999, (v.runas[d.k] || 0) + d.n); };
    if (a.o === 'por') { // separa o item para anunciar
      if (!okK(a.k) || L.some(q => q.k === a.k) || H.includes(a.k) || L.length >= 8 || !Number.isInteger(a.pr) || a.pr < 1 || a.pr > PMAXL) return false; let d = null; const n = a.n | 0;
      if (a.tipo === 'eq') { const i = v.bag.findIndex(q => q.id === a.id); if (i < 0) return false; d = v.bag.splice(i, 1)[0]; } else if (a.tipo === 'mat') { if (!vendeM(a.id) || n < 1 || temM(v, a.id) < n) return false; gastaM(v, a.id, n); d = { k: a.id, n }; } else if (a.tipo === 'runa') { if (!own(a.id) || n < 1 || (v.runas[a.id] || 0) < n) return false; v.runas[a.id] -= n; if (!v.runas[a.id]) delete v.runas[a.id]; d = { k: a.id, n }; } else return false;
      L.push({ t: 'v', k: a.k, pr: a.pr, tipo: a.tipo, d }); return suja();
    }
    if (a.o === 'pagar') { if (!okK(a.k) || !okK(a.id) || L.some(q => q.k === a.k || q.id === a.id) || L.length >= 8 || !Number.isInteger(a.pr) || a.pr < 1 || v.gold < a.pr) return false; v.gold -= a.pr; L.push({ t: 'c', k: a.k, id: a.id, pr: a.pr }); return suja(); }
    if (a.o === 'certo' || a.o === 'volta') { const i = L.findIndex(q => q.k === a.k); if (i < 0) return false; const q = L.splice(i, 1)[0]; if (a.o === 'volta') { if (q.t === 'c') v.gold = Math.min(1e7, v.gold + q.pr); else por(q.tipo, q.d); } return suja(); }
    if (a.o === 'pega') { // entrega que o servidor reservou para este herói
      if (typeof a.id !== 'string' || !/^[a-z0-9]{10,24}$/.test(a.id) || H.includes(a.id)) return false; const g = Number.isInteger(a.ouro) ? Math.max(0, Math.min(PMAXL, a.ouro)) : 0; if (g && v.gold + g > 1e7) return false;
      if (a.d && a.tipo === 'eq' && a.mot !== 'venda') { if (espacos(v) >= MOCHILA) return false; const d = limpaIt(a.d, a.d.c || v.cls); if (!d) return false; while (v.bag.some(q => q.id === d.id)) d.id = Math.random().toString(36).slice(2, 10); v.bag.push(d); } else if (a.d && a.mot !== 'venda') { const n = a.d.n | 0; if (n < 1 || n > 9999 || (a.tipo === 'mat' ? !vendeM(a.d.k) : !own(a.d.k))) return false; if (a.tipo === 'mat' && !v.mats[a.d.k] && espacos(v) >= MOCHILA) return false; if ((a.tipo === 'mat' ? (v.mats[a.d.k] || 0) + n > 9999 : (v.runas[a.d.k] || 0) + n > 999)) return false; por(a.tipo, { k: a.d.k, n }); }
      if (g) v.gold += g; H.push(a.id); while (H.length > 40) H.shift(); return suja();
    }
    return false;
  },
};
