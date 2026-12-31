// Quem mora nas Terras Vastas: monstros novos, onde cada bando fica, os covis dos chefes e quem aparece em cada região. Sem tela.
import { VX, VW, VHG, WB, WP, ARENA, SEGREDOS, bioma, lugarEm, vcam, vrio, vlava, VULC, GOLFO } from './vasto.js';
import { sorteio } from './ruido.js'; import { FMOBS, FVIVE, COLOSSOS } from './faunacampo.js';
const hyp = Math.hypot, S = Math.sin, K = Math.cos;
// vz: bicho das Terras Vastas. Todo ele nasce esperto (ver ia.js) e mais duro que os da mesma altura
const m = (n, hp, at, sp, r, c, c2, mv, w, dr, d, o = {}) => ({ n, hp, at, sp, r, xp: Math.round(hp / 4.6), g: Math.round(hp / 8), c, c2, b: 'mv', mv, dr, d, w, vz: 1, ...o });
const B = (n, hp, at, sp, r, c, c2, mv, w, dr, d, fases, o = {}) => ({ n, hp, at, sp, r, xp: 32, g: 4200, c, c2, b: 'mv', boss: true, chef: 1, mv, fases, dr: [dr, 1], d, w, vz: 1, ...o });
export const TMOBS = {
  wsen: m('Sentinela de Areia', 270, 24, 3.4, .7, '#d8a64a', '#2a4a6a', ['corte', 'avanco', 'onda', 'areia'], 'gelo', ['ambar', .8], 'Guarda a porta de um templo que a duna engoliu. Ninguém avisou que a porta sumiu.'),
  wnom: m('Saqueadora das Dunas', 215, 25, 4.8, .5, '#b8402f', '#e8c890', ['foice', 'avanco', 'vendaval', 'passo'], 'gelo', ['fibra', .8], 'Ataca de costas para o sol. Se você está vendo a sombra dela, já é tarde.'),
  wlob: m('Lobisomem de Garramata', 300, 26, 5, .75, '#5a4a44', '#c8a878', ['foice', 'pulo', 'investe', 'uivo'], 'fogo', ['presa', .9], 'De dia ele vende lenha. De noite ninguém pergunta.'),
  wjav: m('Javali de Guerra', 420, 27, 3.2, 1.05, '#6a4630', '#d8b878', ['clava', 'atropela', 'esmaga'], 'fogo', ['presa', .9], 'Duas toneladas de mau humor com armadura.', { pes: 1 }),
  went: m('Ent Antigo', 560, 27, 2.4, 1.2, '#5a4630', '#6fa84a', ['clava', 'raizes', 'esmaga', 'onda'], 'fogo', ['fibra', 1], 'Dormiu quando a floresta era semente. Você pisou numa raiz.', { pes: 1, regen: .008 }),
  wdia: m('Demônio da Brasa', 340, 29, 3.8, .85, '#a8281f', '#ffb04a', ['corte', 'brasa', 'pulo', 'magma'], 'gelo', ['nucleo', .9], 'Nasceu de um vulcão com pressa. Continua com pressa.'),
  wcog: m('Guarda-Cogumelo', 330, 24, 2.9, .85, '#c8508a', '#ffe0ec', ['soco', 'esporada', 'esmaga'], 'fogo', ['fibra', .9], 'Proteger a mata é o trabalho dele. Bater em quem entra é o passatempo.'),
  wfae: m('Fada Espinho', 205, 25, 4.4, .45, '#8f6ae8', '#c8ff9a', ['fatuo', 'lufada', 'passo'], 'raio', ['cristal', .9], 'Pequena, linda e sem nenhuma paciência para visita.', { dist: 7 }),
  wsal: m('Golem de Sal', 480, 26, 2.5, 1.1, '#e8ecf4', '#8ab8d8', ['soco', 'pedra', 'onda3'], 'raio', ['cristal', 1], 'O deserto chorou e a lágrima criou pernas.', { pes: 1, df: .15 }),
  wmec: m('Caçador a Vapor', 260, 27, 3.7, .6, '#c98a4a', '#2f7d74', ['faisca', 'rajadinha', 'avanco'], 'raio', ['nucleo', .8], 'Uma lente, um rifle e uma lista. Seu nome acabou de entrar nela.', { dist: 8, df: .1 }),
  // lutadores do torneio
  whla: m('Lanceiro de Valdória', 330, 25, 3.9, .55, '#3a5a9a', '#e8c25a', ['avanco', 'onda', 'corte'], 'raio', ['ferro', .8], 'Treina desde os quatro anos. Nunca perdeu para quem subestimou a lança.', { hum: 1 }),
  whes: m('Duelista de Valdória', 300, 27, 4.6, .5, '#8a2f3f', '#f4e6c8', ['tres', 'iai', 'gira'], 'raio', ['ferro', .8], 'Cumprimenta antes, durante e depois do golpe.', { hum: 1 }),
  whar: m('Arqueira de Valdória', 240, 27, 4.2, .5, '#3f7a4a', '#f4e6c8', ['flecha', 'leque', 'passo'], 'raio', ['fibra', .8], 'Acerta uma moeda no ar. Depois acerta a flecha que acertou a moeda.', { hum: 1, dist: 8 }),
  // chefes
  wfara: B('Faraó Sem Rosto', 520000, 350, 3, 1.4, '#e8b84a', '#2a4a8a', ['corte', 'areia', 'onda3'], 'gelo', 'ambar', 'Mandou apagar o próprio rosto das estátuas para ninguém cobrar promessa.', [{ hp: .72, f: 'O sarcófago abre outra vez.', mv: ['avalanche'], k: 'wsen', n: 2 }, { hp: .36, f: '"Eu fui esquecido por escolha."', mv: ['eclipse', 'laminas'] }]),
  wurra: B('Urrak, Presa Velha', 540000, 360, 4.2, 1.5, '#4a3c3a', '#e8c890', ['foice', 'pulo', 'investida'], 'fogo', 'presa', 'Foi rei dos selvagens antes da coroa. Ainda acha que é.', [{ hp: .7, f: 'A matilha respondeu.', mv: ['uivo', 'rabada'], k: 'wlob', n: 2 }, { hp: .35, f: 'Ele para de brincar com a comida.', mv: ['terremoto', 'gira'] }]),
  wmalg: B('Malgor, Senhor da Brasa', 680000, 400, 3.2, 1.8, '#8a1f1a', '#ffb04a', ['kanabo', 'magma', 'sopro'], 'gelo', 'nucleo', 'Queria um reino. Ganhou um vulcão. Está decidindo qual dos dois apagar.', [{ hp: .72, f: 'O chão de Brasamorta abre a boca.', mv: ['meteoros'], k: 'wdia', n: 2 }, { hp: .4, f: '"QUEIME COMIGO."', mv: ['terremoto', 'investida'] }, { hp: .18, f: 'O coração dele está do lado de fora.', mv: ['eclipse'] }], { pes: 1 }),
  wpist: B('Marechal Pistão', 480000, 380, 3, 1.7, '#c98a4a', '#2f7d74', ['socao', 'rajada', 'serra3'], 'raio', 'nucleo', 'Recebeu a ordem de proteger Vaporália de todos. Todos inclui Vaporália.', [{ hp: .7, f: 'Válvulas abertas.', mv: ['foguetes'], ek: 'valv', esc: 4, dica: 'Quebre as válvulas para ferir o Marechal!' }, { hp: .34, f: '"PRESSÃO MÁXIMA."', mv: ['terremoto', 'investida'], k: 'wmec', n: 2 }], { pes: 1 }),
  wmurc: B('Titânia, a Rainha Murcha', 560000, 365, 3.6, 1.1, '#7a4ab0', '#ffb8e0', ['lufada', 'fatuo', 'passo_r'], 'fogo', 'cristal', 'A primeira rainha de Lumirela. Trocou o perfume por eternidade e fez mau negócio.', [{ hp: .7, f: 'As flores em volta fecham.', mv: ['casulo'], k: 'wfae', n: 2 }, { hp: .35, f: '"Eu era primavera."', mv: ['eclipse', 'nevasca'] }]),
  wcamp: B('Aldara, a Invicta', 400000, 340, 4.4, .8, '#e8e2d2', '#c8a03a', ['tres', 'iai', 'passo_r'], 'raio', 'ferro', 'Quarenta torneios, quarenta vitórias. Pede desculpa para cada um que derruba.', [{ hp: .66, f: '"Muito bem. Agora com as duas mãos."', mv: ['laminas', 'gira'] }, { hp: .3, f: 'O estádio inteiro fica de pé.', mv: ['investida', 'terremoto'] }], { hum: 1 }),
  ...FMOBS, // os 60 do Yoka Studio
};
// Golpes novos, somados aos de golpes.js
export const TMV = G => ({
  investe: G('avanca', 'bote', .5, .3, .55, 7, 1.15, { mn: 3, L: 6, kb: 1, cd: 4.5 }),
  raizes: G('invoca', 'raios', .9, .9, .7, 14, 1.05, { n: 4, ar: 1.9, tm: .85, raiz: 1, cd: 7 }),
  esporada: G('urra', 'circ', .7, .3, .7, 4, .8, { ar: 3, off: 0, nuv: 1, cd: 6 }),
  rajadinha: G('tiro', 'tiro', .85, .3, .6, 12, .6, { n: 4, sp: 15, an: .14, pr: 'faisca', cd: 5 }),
});
// Quem vive em cada bioma: [tipo, quantos no bando]
export const VIVE = {
  wdes: [['wsen', 4], ['wnom', 5], ['naja', 6], ['quim', 2], ['wsen', 3]], wsav: [['wnom', 4], ['wjav', 3], ['quim', 2], ['lobso', 6]], wpla: [['wjav', 3], ['wnom', 4], ['tengu', 4], ['quim', 2]],
  wgig: [['went', 2], ['wlob', 4], ['joro', 3], ['troll', 3]], wsel: [['wlob', 5], ['wjav', 3], ['joro', 4], ['went', 2], ['tengu', 4]], wvul: [['wdia', 5], ['oni', 4], ['golmag', 3], ['wanyu', 4], ['wdia', 4]],
  wfer: [['wmec', 5], ['auto', 6], ['wmec', 4], ['dron', 6], ['chal', 5]], wcan: [['wsen', 4], ['wnom', 5], ['quim', 2], ['golem', 3]], wsal: [['wsal', 3], ['wsen', 4], ['wsal', 2], ['espec', 5]], wfad: [['wfae', 5], ['wcog', 4], ['kitsu', 5], ['wcog', 3], ['went', 2]],
};
// Covis: longe das cidades, perto o bastante para o caminho dar um frio na barriga
export const COVIL = { wfara: [1010, 1040, 92], wurra: [-1300, -1260, 92], wmalg: [560, -1130, 98], wpist: [1560, -560, 94], wmurc: [60, 1700, 94] };
export const TCAMPS = [];
{ const r = sorteio(5150), L = Object.values(COVIL).map(([x, z]) => ({ x, z })); for (const k in COVIL) TCAMPS.push({ k, x: VX + COVIL[k][0], z: COVIL[k][1], r: 2, n: 1, lv: COVIL[k][2] });
  for (let t = 0; t < 30000 && L.length < 235; t++) { const a = r() * 6.283, d = 440 + Math.sqrt(r()) * 1400, u = K(a) * d, v = S(a) * d, q = r(), e = r(); if (d > 1820 || L.some(o => hyp(o.x - u, o.z - v) < 84) || lugarEm(u, v, 44) || vcam(u, v) < 13 || vrio(u, v) < 12 || vlava(u, v) < 10 || hyp(u - GOLFO.x, v - GOLFO.z) < 400 || hyp(u - VULC.x, v - VULC.z) < 200 || SEGREDOS.some(o => hyp(o.x - u, o.z - v) < 26)) continue; if ([[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6]].some(([a, b]) => VHG(VX + u + a, v + b) < VW + .6)) continue; const b = bioma(u, v), V = VIVE[b], [k, n] = V[q * V.length | 0], [a0, a1] = WB[b].lv, lv = Math.max(a0, Math.min(a1, Math.round(a0 + (a1 - a0) * Math.min(1, Math.max(0, (d - 450) / 1150)) * .7 + (a1 - a0) * .3 * e))); L.push({ x: u, z: v }); TCAMPS.push({ k, x: VX + u, z: v, r: 9, n, lv, b }); } }
// Os 60 do Yoka Studio entram nos espaços que sobraram: primeiro um covil para cada colosso, depois os bandos. Os de cima não mudam de lugar
{ const r = sorteio(6060), L = TCAMPS.map(c => ({ x: c.x - VX, z: c.z })), livre = (u, v, e, m) => !(hyp(u, v) > 1810 || hyp(u, v) < 440 || L.some(o => hyp(o.x - u, o.z - v) < e) || lugarEm(u, v, m) || vcam(u, v) < 13 || vrio(u, v) < 14 || vlava(u, v) < 12 || hyp(u - GOLFO.x, v - GOLFO.z) < 400 || hyp(u - VULC.x, v - VULC.z) < 200 || SEGREDOS.some(o => hyp(o.x - u, o.z - v) < 28) || [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]].some(([a, b]) => VHG(VX + u + a, v + b) < VW + .6)), ponto = () => { const a = r() * 6.283, d = 440 + Math.sqrt(r()) * 1370; return [K(a) * d, S(a) * d]; };
  for (const [k, B] of COLOSSOS) for (let t = 0; t < 9000; t++) { const [u, v] = ponto(), b = bioma(u, v); if (!B.includes(b) || !livre(u, v, t < 5000 ? 74 : 60, 70)) continue; L.push({ x: u, z: v }); TCAMPS.push({ k, x: VX + u, z: v, r: 2, n: 1, lv: WB[b].lv[1], b, fa: 1 }); break; }
  const fila = {}; for (let t = 0, n = 0; t < 40000 && n < 210; t++) { const [u, v] = ponto(), b = bioma(u, v), V = FVIVE[b]; if (!V || !livre(u, v, 58, 44)) continue; if (b === 'wdes' && fila[b] >= 59) continue; const i = fila[b] = (fila[b] ?? -1) + 1, [k, q] = V[i % V.length], [a0, a1] = WB[b].lv; L.push({ x: u, z: v }); TCAMPS.push({ k, x: VX + u, z: v, r: 8, n: q, lv: Math.round(a0 + (a1 - a0) * r()), b, fa: 1 }); n++; } }
for (const c of TCAMPS) c.vz = 1;
// O bando mais perto de um ponto, para as missões apontarem
export const bando = (k, x, z) => { let b = null, m = 1e9; for (const c of TCAMPS) if (c.k === k) { const d = hyp(c.x - x, c.z - z); if (d < m) { m = d; b = c; } } return b && { x: b.x, z: b.z }; };
