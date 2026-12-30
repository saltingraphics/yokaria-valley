// O Pântano da Raiz-Mãe: um pedaço grande e aberto do oeste do mapa, onde as plantas engoliram uma vila. Só dado, sem importar nada.
export const PANT = { on: 0, n: 'Pântano da Raiz-Mãe', lv: [12, 17] };
export const PCIRC = [[-258, 8, 62], [-246, 72, 44], [-240, -58, 46], [-284, -44, 44], [-286, 56, 46], [-228, 106, 30], [-262, -88, 28]];
const hyp = Math.hypot;
// O Brejo da Névoa (o círculo de sempre) continua sendo brejo
export const noPant = (x, z) => x < -190 && x > -345 && z > -120 && z < 140 && hyp(x + 164, z - 4) > 50 && PCIRC.some(([a, b, r]) => hyp(x - a, z - b) < r);
// Lugares do pântano
export const RACHA = { x: -290, z: 2, a: .5 }, PSITIO = [[-222, 50], [-290, -50], [-288, 54]], PNINHO = { x: -313, z: -27 }, PORTEIRA = { x: -226, z: 90, a: -1.1 }, PWAY = { x: -276, z: 9 };
export const PVOLTA = { x: -309, z: -20 };
// A vila engolida: casas [x, z, giro, tipo]
export const PCASAS = [[-308, 34, .6, 0], [-318, 14, 1.3, 0], [-304, 76, 2.3, 0], [-268, 70, -.7, 0], [-238, 30, -1.9, 0], [-268, -26, .2, 0], [-306, -68, .9, 0], [-222, -48, -1, 0], [-301, 22, 0, 1], [-250, -86, .4, 1]];
// Bandos: a espécie é sorteada a cada nascimento. pn 1: plantas · pn 2: um guardião rondando
const B = (x, z, r = 7, n = 4, pn = 1) => ({ k: pn > 1 ? 'dion' : 'brota', x, z, r, n, pn, lv: Math.round(12 + Math.max(0, Math.min(5, (-x - 205) / 21))) });
export const PCAMPS = [B(-219, 18), B(-234, -14), B(-262, -10), B(-268, 34), B(-310, 2, 6, 3), B(-296, 34, 6, 3), B(-320, 50), B(-290, 78), B(-258, 52), B(-238, 64), B(-214, 74), B(-246, 106), B(-268, 98), B(-216, 114), B(-294, -28, 6, 3), B(-264, -42), B(-316, -56), B(-286, -76), B(-262, -92), B(-218, -66), B(-216, -34), B(-254, -66), B(-316, 26, 5, 3), B(-276, -98, 6, 3), B(-300, 60, 2, 1, 2), B(-272, -58, 2, 1, 2), B(-232, 112, 2, 1, 2)];
// Chão firme em volta do que importa; o resto alaga à vontade. 0 seco · 1 pode alagar
const SECO = [[RACHA.x, RACHA.z, 10], [PNINHO.x, PNINHO.z, 9], [PORTEIRA.x, PORTEIRA.z, 7], [PWAY.x, PWAY.z, 5], ...PSITIO.map(([x, z]) => [x, z, 12]), ...PCASAS.map(([x, z]) => [x, z, 3.5])];
export const alaga = (x, z) => { let m = 1; for (const [a, b, r] of SECO) { const d = hyp(x - a, z - b); if (d < r + 6) m = Math.min(m, Math.max(0, (d - r) / 6)); } return m; };
// Enfeites grandes, sorteados uma vez só: [tipo, x, z, giro, tamanho]. Os que têm corpo entram na colisão
export const PDEC = [], PCOR = { mangue: 1.05, cogug: .62, jarra: .75, arco: 0, taboa: 0, vit: 0, espir: .45, cerca: 0, lamp: .3, brilho: 0 };
export function semeia(H, WATER, pathDist, rng) {
  const r = rng(4711), VIP = [...SECO, ...PCAMPS.map(c => [c.x, c.z, 2.5]), [-262, 20, 5], [-249, 16, 4]], G = [], livre = (x, z, d) => !VIP.some(([a, b, q]) => hyp(x - a, z - b) < q + d) && !G.some(([a, b, q]) => hyp(x - a, z - b) < q + d);
  const poe = (k, n, d, vale, s0, s1) => { for (let t = 0, i = 0; t < n * 60 && i < n; t++) { const x = -338 + r() * 140, z = -116 + r() * 252, a = r() * 6.283, s = s0 + r() * (s1 - s0); if (!noPant(x, z) || hyp(x, z) > 331 || !livre(x, z, d * s) || !vale(H(x, z), pathDist(x, z), x, z)) continue; PDEC.push([k, x, z, a, s]); G.push([x, z, d * s]); i++; } };
  poe('mangue', 62, 3.4, (y, p) => p > 3.6, .8, 1.7); poe('arco', 16, 4.6, (y, p) => p > 5.5, .8, 1.35); poe('cogug', 44, 1.9, (y, p) => p > 2.8 && y > WATER, .7, 1.7); poe('jarra', 34, 1.7, (y, p) => p > 3, .75, 1.35); poe('espir', 60, 1.2, (y, p) => p > 2.6, .7, 1.4);
  poe('cerca', 20, 1.6, (y, p, x) => p > 2 && y > WATER + .3, .9, 1.1); poe('vit', 120, .9, y => y < WATER - .06, .6, 1.5); poe('taboa', 170, .6, y => y < WATER + .25 && y > WATER - .2, .7, 1.3); poe('brilho', 190, .45, (y, p) => p > 1.8 && y > WATER + .1, .6, 1.4);
  for (const [x, z] of [[-212, 4.6], [-226, 3.6], [-240, 9], [-254, 3], [-266, 7], [-242, 40], [-250, 60], [-241, 84], [-253, -20], [-246, -44], [-236, -70]]) PDEC.push(['lamp', x, z, r() * 6.283, 1]);
}
// O que some do lugar: árvore de fora vira árvore de pântano, e nada fica em cima das clareiras
export const troca = o => ({ carvalho: 'chorao', pinho: 'seca', cereja: 'cogu', nevado: 'seca', gelo: 'pedra' })[o.k] || o.k;
export const limpo = (x, z, cr) => SECO.some(([a, b, r]) => hyp(x - a, z - b) < r + cr) || PDEC.some(([k, a, b, , s]) => PCOR[k] && hyp(x - a, z - b) < 2.2 * s + cr);
