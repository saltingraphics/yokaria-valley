// Cozinhar (só com o Quitute, pagando) e comer (em qualquer lugar): a conta dos ingredientes e o que a sala decide. (Claude 1, 02/01/2027)
import { COMIDAS, ehComida, precoC } from './comidas.js'; import { temM, gastaM, cabeMat } from './pilha.js'; import { brotoDe, origem } from './abismo.js';
// Broto vem com nível ou mapa no nome: a cozinha aceita qualquer um e gasta os mais fracos primeiro
const brotos = (v, k) => [...new Set([...Object.keys(v.mats), ...Object.keys(v.bam || {})])].filter(x => x.startsWith('s_') && brotoDe(x.slice(2)) === k.slice(2)).sort((a, b) => { const A = origem(a.slice(2)), B = origem(b.slice(2)); return A.t - B.t || A.lv - B.lv || A.m.length - B.m.length; });
export const temIng = (v, k) => k.startsWith('s_') ? brotos(v, k).reduce((s, x) => s + temM(v, x), 0) : temM(v, k);
export const quantas = (v, id) => Math.min(20, ...Object.entries(COMIDAS[id].ing).map(([k, n]) => Math.floor(temIng(v, k) / n)));
const gasta = (v, k, n) => { if (!k.startsWith('s_')) return gastaM(v, k, n); for (const x of brotos(v, k)) { const q = Math.min(n, temM(v, x)); gastaM(v, x, q); if (!(n -= q)) return; } };
export function cozinhaAct(S, p, a) {
  const k = a.t, v = p.v, id = a.id; if (k !== 'cozer' && k !== 'comer') return false; if (!ehComida(id) || p.down) return true;
  if (k === 'cozer') {
    const n = Math.max(1, Math.min(20, a.n | 0)); if (S.luta(p)) S.tell(p, 'msg', 'Espere o combate acabar para cozinhar.'); else if (!S.pertoDe(p, 'quitute', 7)) S.tell(p, 'msg', 'Fale com o Quitute, na taverna da Vila de Lumiar.'); else if (quantas(v, id) < n) S.tell(p, 'msg', 'Faltam ingredientes.'); else if (v.gold < precoC(v, id) * n) S.tell(p, 'msg', 'Falta ouro para pagar o Quitute.'); else if (!cabeMat(v, id, n)) S.tell(p, 'msg', 'A mochila está cheia.');
    else { v.gold -= precoC(v, id) * n; for (const [m, q] of Object.entries(COMIDAS[id].ing)) gasta(v, m, q * n); v.mats[id] = (v.mats[id] || 0) + n; S.dirty.add(p.i); S.tell(p, 'ok', 'forge'); }
    return true;
  }
  if (!(v.mats[id] > 0) || S.t < (p.cmT || 0)) return true; p.cmT = S.t + 1; if (!--v.mats[id]) delete v.mats[id];
  v.cm = [id, COMIDAS[id].s]; S.recome(p); S.emit('fx', 'pot', Math.round(p.x * 100) / 100, Math.round(p.z * 100) / 100); S.tell(p, 'msg', `${COMIDAS[id].n}: ${COMIDAS[id].tx} por ${COMIDAS[id].s / 60} minutos.`); return true;
}
