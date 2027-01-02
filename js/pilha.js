// A mochila: tudo o que cai vira item. Material, orbe e broto juntam em pilhas de até 500; passou disso, ocupa outro espaço.
import { MATS, LVM } from './data.js';
import { brotoDe, limpaB, origem, PMOD } from './abismo.js';
export const nId = () => Math.random().toString(36).slice(2, 11) + Math.random().toString(36).slice(2, 7);
export const PILHA = 500, MOCHILA = 120;
const tem = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k), n64 = n => Math.ceil(Math.max(0, n) / PILHA);
export const nPilhas = m => { let s = 0; for (const k in m) s += n64(m[k]); return s; };
// Runa também é item: cada tipo ocupa um espaço (Claude 1, 02/01/2027)
export const espacos = v => v.bag.length + nPilhas(v.mats) + nPilhas(v.runas), cabeRuna = (v, k) => v.runas[k] > 0 || espacos(v) < MOCHILA;
// A forja, a oficina de runas e a Mesa da Seiva contam o baú junto com a mochila. Gasta primeiro o que está na mochila
export const temM = (v, k) => (v.mats[k] || 0) + (v.bam?.[k] || 0), paga = (v, c) => v.gold >= (c.gold || 0) && Object.keys(c.m || {}).every(k => temM(v, k) >= c.m[k]);
export const gastaM = (v, k, n) => { for (const o of [v.mats, v.bam]) { const q = Math.min(n, o?.[k] || 0); if (q > 0) { n -= q; if (!(o[k] -= q)) delete o[k]; } } };
// Quanto desta conta sai do baú
export const doBau = (v, k, n) => Math.max(0, Math.min(n, temM(v, k)) - (v.mats[k] || 0));
// Coube? Completar uma pilha aberta não gasta espaço
export const cabeMat = (v, k, n) => { const a = v.mats[k] || 0, novo = n64(a + n) - n64(a); return !novo || espacos(v) + novo <= MOCHILA; };
export const pilhas = m => Object.keys(m).flatMap(k => Array.from({ length: n64(m[k]) }, (_, i) => [k, Math.min(PILHA, m[k] - i * PILHA)]));
// Nome e cor de qualquer material, inclusive broto que veio de um mapa
export const matOk = k => tem(MATS, k) || (typeof k === 'string' && k.startsWith('s_') && limpaB(k.slice(2)) === k.slice(2));
export const matI = k => { if (tem(MATS, k)) return MATS[k]; const q = k.slice(2), b = MATS['s_' + brotoDe(q)] || { n: k, c: '#fff' }, o = origem(q); return { ...b, n: b.n + (o.t ? ' T' + o.t : ' Nv. ' + o.lv), ti: o.t ? 'T' + o.t : '' + o.lv, or: o, o: `${b.o} Nasce no nível ${o.t ? LVM(o.t) : o.lv}${o.m.length ? ', com ' + o.m.map(m => PMOD[m].n).join(', ') : ''}.` }; };
// Quanto um comprador paga por unidade
export const valeM = k => /^enc\d/.test(k) ? 2000 : MATS[k]?.orb ? 30 : k.startsWith('fi') ? 60 : k.startsWith('s_') ? 12 + origem(k.slice(2)).t * 4 : MATS[k]?.vl || 4;
