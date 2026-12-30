// Profissões: nomes, metais, XP e prestígio. Conta pura, sem mapa, para o perfil do herói poder usar.
const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
export const OF = {
  min: { n: 'Mineração', fe: 'Picareta', id: 'picareta', ic: 'picareta', ac: 'Minerar a pedra', rica: 'Minerar o veio rico', mat: 'pedraB', um: 'pedra quebrada', mt: 'pedras quebradas', onde: 'Em qualquer canto do mapa. Quanto mais longe do reino, mais raro o minério. As que brilham são veios ricos e valem o triplo.' },
  mad: { n: 'Lenha', fe: 'Machado', id: 'machado', ic: 'machadinha', ac: 'Cortar a árvore', rica: 'Cortar a árvore antiga', mat: 'lenha', um: 'árvore cortada', mt: 'árvores cortadas', onde: 'Só nas árvores com uma corda vermelha no tronco. Nascem em grupinhos, e cada espécie tem a sua cara.' },
  pes: { n: 'Pesca', fe: 'Vara', id: 'vara', ic: 'peixe', ac: 'Pescar', rica: 'Pescar no cardume', mat: '', um: 'peixe pescado', mt: 'peixes pescados', onde: 'Na beira de qualquer água. Onde os peixes pulam tem cardume, e lá eles mordem mais.' },
};
// ---------- níveis ----------
export const LMAX = 100, PMAXO = 999;
export const METAIS = [[0, 'Cobre', '#e8925c'], [25, 'Prata', '#cfdcea'], [50, 'Latão', '#d3b25a'], [75, 'Ouro', '#ffcf4a']];
export const PREST = [['Platina', '#a9e6e4'], ['Esmeralda', '#5fe3a0'], ['Safira', '#6fa8ff'], ['Rubi', '#ff7a90'], ['Diamante', '#d6f4ff']];
export const novoOf = () => ({ min: [0, 0, 0, 0, 0], mad: [0, 0, 0, 0, 0], pes: [0, 0, 0, 0, 0] }); // [nível, XP dentro do nível, prestígio, quantos fez, achados extras]
export const nMetal = l => Math.min(3, Math.floor(Math.max(0, l) / 25));
export const metal = o => o[2] ? PREST[Math.min(PREST.length, o[2]) - 1] : METAIS[nMetal(o[0])].slice(1);
export const precisa = o => o[0] < LMAX ? Math.round(30 + 8 * o[0] + .9 * o[0] * o[0]) : 60000 + 20000 * Math.min(20, o[2]);
export function ganha(o, n) {
  const l = o[0], p = o[2], m = nMetal(l); o[1] += Math.max(0, Math.round(n)); while (o[1] >= precisa(o)) { if (o[0] >= LMAX && o[2] >= PMAXO) { o[1] = precisa(o) - 1; break; } o[1] -= precisa(o); if (o[0] < LMAX) o[0]++; else o[2]++; }
  return { nv: o[0] > l, pr: o[2] > p, mt: nMetal(o[0]) > m };
}
export function limpaOf(q) {
  const o = novoOf(), n = (v, b) => Number.isFinite(v) ? Math.max(0, Math.min(b, Math.floor(v))) : 0; if (!q || typeof q !== 'object') return o;
  for (const k in OF) if (own(q, k) && Array.isArray(q[k])) { const a = q[k], c = o[k]; c[0] = n(a[0], LMAX); c[2] = c[0] >= LMAX ? n(a[2], PMAXO) : 0; c[1] = Math.min(precisa(c) - 1, n(a[1], 1e7)); c[3] = n(a[3], 1e9); c[4] = Math.min(c[3], n(a[4], 1e9)); } return o;
}
// O que cada nível dá
export const ritmo = l => .98 - .0032 * Math.min(LMAX, l); // segundos por golpe
export const BATE = .55, JAN = .27; // em que ponto do golpe a ferramenta acerta e quanto antes disso o toque vale como certeiro
// fe: ferramenta usada (0 a 3) · du: dureza do que está sendo tirado
export const golpes = (l, rica, k, fe = nMetal(l), du = 0) => 5 - fe + du + (rica ? 3 : 0) + (k === 'mad' ? 1 : 0);
export const chanceX = l => .12 + .002 * l, xpBase = l => 20 + 1.2 * l, SEQT = 40, SEQM = 10;
export const conta = (b, { perf = 0, seq = 0, extra = 0, mul = 1 } = {}) => Math.round(b * mul * (1 + .06 * perf + .04 * Math.min(SEQM, seq) + (extra ? .6 : 0)));
