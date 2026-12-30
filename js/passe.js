// Passe de batalha: temporada, níveis, pontos e prêmios. O jogo e o servidor leem este mesmo arquivo. Nada aqui dá força.
// Cada temporada nova: suba "id" (o que foi ganho na anterior continua da pessoa), troque nome, datas e prêmios.
export const TEMP = { id: 1, n: 'Réquiem dos Esporos', ini: Date.UTC(2026, 11, 28, 3), fim: Date.UTC(2027, 2, 1, 3), pr: 1000 };
export const NIVEIS = 100, POR_NIVEL = 1000, TETO_DIA = 3000, MISSAO = 500, CHAVE = 'passe' + TEMP.id;
export const nivelDe = xp => Math.min(NIVEIS, 1 + Math.floor(Math.max(0, xp) / POR_NIVEL)), restoDe = xp => nivelDe(xp) >= NIVEIS ? POR_NIVEL : xp % POR_NIVEL;
// O dia vira à meia-noite de Brasília
export const diaDe = t => Math.floor((t - 108e5) / 864e5), aberta = t => t >= TEMP.ini && t < TEMP.fim;
// ---------- prêmios: g é a trilha grátis, p é a do passe completo. Número é Lúmens, texto é item da vitrine.js ----------
const G = { 25: 'ravaga', 50: 100, 75: 'ljmusgo', 100: 150 }, P = { 1: 'raesporo', 20: 'ljnoite', 40: 'ljefungo', 60: 'racoro', 80: 'ljeborbo', 100: 'ljmico' };
export const premio = (tr, n) => !Number.isInteger(n) || n < 1 || n > NIVEIS ? 0 : tr === 'g' ? G[n] || (n % 5 ? 0 : 20) : tr === 'p' ? P[n] || (n % 10 ? n % 2 ? 5 : 10 : 30) : 0;
export const lePremio = s => { const m = /^([gp])(\d{1,3})$/.exec(typeof s === 'string' ? s : ''); return m && premio(m[1], +m[2]) ? [m[1], +m[2]] : null; };
export const DESTAQUES = Object.keys(P).map(Number);
// ---------- pontos por jogar: contador do herói → quanto vale cada um ----------
export const VALE = { ab: 4, raro: 40, chef: 120, masm: 150, mapa: 120, ev: 80, of: 10, his: 150 };
const o3 = (v, k) => v.of?.[k]?.[3] || 0;
export const contas = v => { const s = v.st || {}; return { ab: s.kills || 0, raro: (s.raro || 0) + (s.uni || 0), chef: s.chef || 0, masm: s.masm || 0, mapa: s.mapa || 0, ev: s.ev || 0, col: s.col || 0, craft: (s.craft || 0) + (s.up || 0), min: o3(v, 'min'), mad: o3(v, 'mad'), pes: o3(v, 'pes'), of: o3(v, 'min') + o3(v, 'mad') + o3(v, 'pes'), his: v.qi || 0 }; };
// Três missões por dia, iguais para todo mundo: uma de luta, uma de profissão e uma de aventura
const M = [
  [['ab', 40, 'Derrote 40 monstros'], ['raro', 2, 'Derrote 2 monstros raros'], ['ab', 60, 'Derrote 60 monstros']],
  [['min', 12, 'Quebre 12 pedras'], ['pes', 8, 'Pesque 8 peixes'], ['mad', 12, 'Corte 12 árvores'], ['of', 20, 'Trabalhe 20 vezes nas profissões']],
  [['ev', 1, 'Termine 1 evento'], ['chef', 1, 'Vença 1 chefe'], ['craft', 2, 'Crie ou melhore 2 itens'], ['masm', 1, 'Termine 1 masmorra'], ['col', 8, 'Colha 8 materiais pelo mapa']],
];
export const missoes = d => M.map((L, i) => L[(d + i) % L.length]);
