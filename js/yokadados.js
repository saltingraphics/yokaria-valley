// O que a regra e o desenho das skills novas precisam combinar entre si: nome do desenho, onde é o centro dele e até onde alcança. Servidor e tela leem daqui.
export const DESENHO = {
  espada: ['investida', 'redemoinho', 'egide', 'falcao', 'juizo'],
  arco: ['leque', 'vendaval', 'espinhos', 'chuvaf', 'fenix'], mago: ['bolafogo', 'novagelo', 'corrente', 'singular', 'meteoro'], necro: ['almapenada', 'levantar', 'jaula', 'ceifa', 'colheita'],
  pist: ['valsa', 'moeda', 'dinamite', 'trem', 'meiodia'], adaga: ['giratorias', 'nevoa', 'cincofacas', 'fumacanegra', 'meianoite'], guerra: ['bastao', 'tempestade', 'esferas', 'clone', 'monges'],
  eng: ['torreta', 'drone', 'valvula', 'meka', 'ligacao'], weld: ['cama', 'bastiao', 'pressao', 'reagrupar', 'fogodoceu'], bardo: ['arpejo', 'aura', 'manada', 'borboletas', 'yggdrasil'],
  dread: ['lirionegro', 'pacto', 'feridainferno', 'jardim', 'imperadora'],
};
// Skills que caem onde a mira está: [distância do centro no desenho, menor alcance, maior alcance]. As outras saem do herói e têm tamanho fixo
export const CENTRO = {
  imperadora: [6, 1, 12],
  falcao: [6.8, 1.5, 13], juizo: [6.4, 1, 12],
  leque: [6.2, 3.6, 11], espinhos: [6.2, 1, 13], chuvaf: [6.3, 1, 13], fenix: [7.4, 2, 12], bolafogo: [6.8, 1.5, 13], corrente: [6.6, 1, 13], singular: [6.4, 1, 13], meteoro: [6.8, 1, 12], jaula: [6.2, 1, 13], colheita: [7, 1, 12],
  moeda: [6.2, 1, 13], dinamite: [6, 2, 13], meiodia: [6.6, 1, 12], nevoa: [5.8, 1, 13], cincofacas: [6.2, 1.5, 11], meianoite: [6.2, 1, 12], tempestade: [6, 1, 12], esferas: [6.4, 1.5, 12], clone: [5.6, 2, 10], monges: [6.6, 1, 12],
  torreta: [3, 1.5, 6], meka: [5.6, 1.5, 13], ligacao: [7, 1, 12], cama: [6, 2.5, 8], bastiao: [3.8, 1.5, 10], pressao: [7, 1, 13], reagrupar: [5.6, 1, 12], borboletas: [6, 1, 13], yggdrasil: [6.8, 1, 12],
};
export const desenhoDe = (modo, i) => DESENHO[modo]?.[i] || '';
// Ponto de verdade da skill: a mira, dentro do alcance dela
export function centro(id, x0, z0, a, x, z) { const c = CENTRO[id]; if (!c) return null; const d = Math.hypot(x - x0, z - z0), q = Math.max(c[1], Math.min(c[2], d)), g = d > .3 ? Math.atan2(x - x0, z - z0) : a; return [x0 + Math.sin(g) * q, z0 + Math.cos(g) * q, q, g]; }
// O desenho foi feito com o alvo a d0 metros. Aqui ele estica até o alvo de verdade: antes do centro encolhe ou alonga, depois do centro só acompanha
export const passo = (id, alvo, d) => { const c = CENTRO[id]; if (!c) return d; return d <= c[0] ? d * alvo / c[0] : alvo + d - c[0]; };
