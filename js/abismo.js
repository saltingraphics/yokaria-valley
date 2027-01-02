// O pântano: fendas abissais, plantas que andam, a horta e o Miconídeo. Só dado, sem tela.
// Uma semente caiu do Véu numa vila pequena. Em vez de crescer para cima, cresceu para baixo. E ficou com fome.
import { noPant, PSITIO, PNINHO, PORTEIRA, PWAY, PVOLTA, RACHA } from './pantano.js';
import { HOX, HOZ } from './bruma.js';
const HX = HOX; // a horta fica no meio da parte assombrada da Ilha da Bruma
export const noAbismo = x => x > 7600 && x < 10200;
// Tudo o que é das plantas: o pântano aberto, as covas e a horta
export const noMato = (x, z) => noAbismo(x) || noPant(x, z);
export const ABK = ['garg', 'veia', 'poco', 'ninhom', 'horta'];
export const abArea = x => x < 8600 ? '' : ABK[Math.max(0, Math.min(4, Math.round((x - 8800) / 200)))];
export const COVAS = ['garg', 'veia', 'poco'];
export const PRAGA = ['brota', 'cipoal', 'espora', 'vespa', 'cuspe', 'ourico', 'casca', 'lobot', 'ossot', 'jardi'], GUARDA = ['dion', 'raff', 'cervo', 'hidra', 'trepa', 'driade', 'urso', 'carv', 'raizg', 'espan'];
const b = (x, z, r = 6, n = 4) => ['?', x, z, r, n];
export const AAREAS = {
  garg: { x: 8800, z: 0, n: 'Garganta Verde', tm: 'abismo', sem: 82, fa: 1.3, sh: [[0, 62, 9], [0, 62, 0, 44, 4.4], [0, 34, 13], [0, 34, -26, 18, 4.6], [-30, 12, 12], [0, 34, 26, 20, 4.6], [30, 14, 12], [-30, 12, 0, -12, 4.6], [30, 14, 0, -12, 4.6], [0, -14, 13], [0, -14, 0, -36, 5], [0, -54, 21]], ent: [0, 63], ch: [0, -56, 'dion'], cp: [b(0, 36, 7, 6), b(-30, 12), b(-32, 8, 5, 3), b(30, 14), b(32, 10, 5, 3), b(0, -14, 7, 6)] },
  veia: { x: 9000, z: 0, n: 'Veias da Terra', tm: 'abismo', sem: 83, fa: 1.3, sh: [[0, 66, 9], [0, 66, -20, 48, 4.4], [-24, 44, 11], [-24, 44, 14, 26, 4.8], [20, 22, 12], [20, 22, -16, 2, 4.8], [-22, -2, 12], [-22, -2, 12, -22, 4.8], [18, -26, 11], [18, -26, 0, -44, 5], [0, -60, 20.5]], ent: [0, 67], ch: [0, -62, 'raff'], cp: [b(-24, 44), b(20, 22, 7, 6), b(-22, -2, 7, 6), b(-26, 2, 4, 2), b(18, -26, 6, 5)] },
  poco: { x: 9200, z: 0, n: 'Poço sem Sol', tm: 'abismo', sem: 84, fa: 1.3, sh: [[0, 64, 9], [0, 64, 0, 40, 4.4], [0, 30, 11], [0, 30, 28, 10, 4.4], [32, 2, 11], [32, 2, 18, -26, 4.4], [0, 30, -28, 10, 4.4], [-32, 2, 11], [-32, 2, -18, -26, 4.4], [18, -26, -18, -26, 5], [0, -28, 11], [0, -28, 0, -44, 5.4], [0, -60, 21]], ent: [0, 65], ch: [0, -62, 'urso'], cp: [b(0, 30, 6, 5), b(32, 2, 6, 5), b(-32, 2, 6, 5), b(-10, -26, 5, 4), b(10, -26, 5, 4)] },
  ninhom: { x: 9400, z: 0, n: 'Trono de Raízes', tm: 'abismo', sem: 85, fa: 1.2, sh: [[0, 52, 9], [0, 52, 0, 26, 5], [0, 22, 12], [0, 22, 0, 0, 6], [0, -22, 27]], ent: [0, 53], ch: [0, -26, 'micon'], cp: [b(0, 22, 7, 5)] },
  horta: { x: HX, z: HOZ, n: 'Horta do Último Sol', tm: 'hortal', sem: 86, fa: 1.7, sh: [[0, 0, 38], [0, 38, 9], [-32, -13, 10], [32, -13, 10]], ent: [0, 40], cp: [] },
};
const Q = (u, v) => ({ x: HX + u, z: HOZ + v });
export const APORTAS = { horta: { ...PORTEIRA, q: 12 } };
export const VOLTAM = PVOLTA;
export const ALV = { garg: [15, 18], veia: [15, 18], poco: [15, 18], ninhom: [19, 21], horta: [14, 14] };
export const AWAY = { ...PWAY, n: 'Fenda do Pântano' };
// Três clareiras com lâmpadas antigas. Só uma delas racha por vez
export const SITIO = PSITIO.map(([x, z]) => ({ x, z, l: [0, 1, 2].map(i => { const a = i * 2.094 + .5; return { x: x + Math.sin(a) * 9, z: z + Math.cos(a) * 9 }; }) }));
export const LUZL = 3, NINHO = PNINHO, NCOR = 3;
export const CANT = [[-9, 3], [-3, 3], [3, 3], [9, 3], [-9, -4], [-3, -4], [3, -4], [9, -4], [0, -11]].map(([u, v]) => Q(u, v)), MESA = Q(-19, -10), BAUV = Q(19, -10), BAUH = Q(-9, 14.5); // BAUH: o baú de guardar, ao lado da Vó Benta
export const ANPC = {
  jaci: { n: 'Jaci', r: 'Acendedora de lâmpadas', x: -206, z: 8.6, a: 1.9, q: 12 }, jacim: { n: 'Jaci', r: 'Acendedora de lâmpadas', x: RACHA.x + 8.4, z: RACHA.z + 5.6, a: -2.2, q: 12 },
  benta: { n: 'Vó Benta', r: 'Planta o que tentou comer você', ...Q(-6, 13), a: .5, q: 12 },
};
export const AGENTE = { jaci: ['arco', { g: 1, h: 3, hc: 1, sk: 3, ey: 2, mk: 1 }, 'vkoto'], benta: ['mago', { g: 1, h: 6, hc: 11, sk: 2, ey: 1, al: 2 }, 'vakar'] }; AGENTE.jacim = AGENTE.jaci;
// ---------- monstros ----------
const mv = o => ({ b: 'mv', ab: 1, w: 'fogo', dr: ['fibra', .4], ...o });
export const AMOBS = {
  brota: mv({ n: 'Brotinho Bravo', hp: 92, at: 17, sp: 3.9, r: .45, xp: 22, g: 10, c: '#8fd65a', c2: '#3f7a35', mv: ['ab_bica', 'ab_pula'], d: 'Tem dois dias de vida e já escolheu o lado errado.' }),
  cipoal: mv({ n: 'Cipoal', hp: 128, at: 18, sp: 2.8, r: .6, xp: 26, g: 12, c: '#5a8a3c', c2: '#3a2230', mv: ['ab_chico', 'ab_puxa'], d: 'Um novelo que aprendeu a puxar de volta.' }),
  espora: mv({ n: 'Esporela', hp: 100, at: 17, sp: 2.4, r: .55, xp: 25, g: 12, c: '#c77ae0', c2: '#5a2f6a', dist: 5, mv: ['ab_nuvem', 'ab_cuspe'], dr: ['esporo', .6], d: 'Prenda a respiração. Ela não vai prender a dela.' }),
  vespa: mv({ n: 'Vespa-orquídea', hp: 88, at: 18, sp: 4.6, r: .45, xp: 27, g: 12, c: '#ffb23a', c2: '#8a2f5a', dist: 5, mv: ['ab_ferrao', 'ab_rasante'], d: 'A flor imitou a vespa tão bem que um dia saiu voando.' }),
  cuspe: mv({ n: 'Jarra Cuspideira', hp: 124, at: 18, sp: 2, r: .6, xp: 28, g: 13, c: '#9fcf4a', c2: '#a83a4a', dist: 8, mv: ['ab_cuspe', 'ab_cuspe3'], dr: ['alga', .5], d: 'Dentro dela tem o almoço de ontem. E ela está mirando em você.' }),
  ourico: mv({ n: 'Ouriço-cacto', hp: 160, at: 19, sp: 3, r: .6, xp: 30, g: 14, c: '#6fae52', c2: '#f07aa8', df: .12, mv: ['ab_rola', 'ab_espinho'], d: 'Quer um abraço. É por isso que está bravo.' }),
  casca: mv({ n: 'Casca-errante', hp: 250, at: 20, sp: 2.2, r: .8, xp: 38, g: 18, c: '#8a6a45', c2: '#7fc04a', pes: 1, df: .15, mv: ['ab_soco', 'ab_raiz'], d: 'Foi a sombra preferida da vila. Lembra do nome de todo mundo.' }),
  lobot: mv({ n: 'Lobo Enraizado', hp: 165, at: 20, sp: 4.5, r: .6, xp: 36, g: 17, c: '#4f7a3f', c2: '#d8503a', mv: ['ab_morde', 'ab_salta', 'uivo'], d: 'A hera cresceu por dentro. Por fora ele ainda balança o rabo.' }),
  ossot: mv({ n: 'Ossada Florida', hp: 180, at: 20, sp: 3.1, r: .6, xp: 38, g: 18, c: '#e8dcc0', c2: '#6fae52', mv: ['corte', 'ab_avanca'], d: 'Alguém plantou flores no túmulo. As flores não gostaram do lugar.' }),
  jardi: mv({ n: 'Jardineiro Perdido', hp: 215, at: 21, sp: 2.9, r: .65, xp: 44, g: 22, c: '#7a9a4a', c2: '#5a3a5a', dist: 6, mv: ['ab_semeia', 'ab_foice', 'ab_circ'], d: 'Veio podar a mata. A mata podou o jardineiro.' }),
  // mini-chefes: a mata cresceu em volta de alguém grande
  dion: mv({ n: 'Dioneia Faminta', hp: 470, at: 24, sp: 2.3, r: 1.35, xp: 90, g: 60, c: '#e0483a', c2: '#4f9a3a', pes: 1, mv: ['ab_bocada', 'ab_cuspe3', 'ab_puxao', 'ab_roda'], d: 'Conta moscas para dormir. Acorda antes da terceira.' }),
  raff: mv({ n: 'Rafflésia, a Perfumada', hp: 520, at: 23, sp: 1.8, r: 1.5, xp: 90, g: 60, c: '#d8503a', c2: '#ffd9a0', pes: 1, mv: ['ab_bafo', 'ab_chuva', 'ab_anel'], d: 'O cheiro chega primeiro. Ele também sai por último.' }),
  cervo: mv({ n: 'Cervo de Galhada Viva', hp: 450, at: 25, sp: 4, r: 1.2, xp: 92, g: 62, c: '#6a8a4a', c2: '#ffcf6b', mv: ['ab_galhada', 'investida', 'ab_raizes'], d: 'Era o guardião da mata. Ainda é, só trocou de mata.' }),
  hidra: mv({ n: 'Hidra de Três Botões', hp: 500, at: 24, sp: 2.1, r: 1.4, xp: 95, g: 64, c: '#5aa04a', c2: '#c83a6a', pes: 1, mv: ['ab_tres', 'ab_leque', 'ab_bafo'], d: 'Três cabeças, uma opinião: você.' }),
  trepa: mv({ n: 'Trepadeira Rainha', hp: 460, at: 24, sp: 3.2, r: 1.2, xp: 92, g: 62, c: '#3f8a5a', c2: '#9a5ad8', mv: ['bote', 'ab_leque', 'ab_roda', 'ab_puxao'], d: 'Subiu na torre da vila em uma noite. A torre não aguentou o carinho.' }),
  driade: mv({ n: 'Dríade Rachada', hp: 430, at: 25, sp: 3.1, r: .95, xp: 95, g: 66, c: '#c9a878', c2: '#6fd08a', dist: 6, mv: ['ab_circ', 'ab_chuva', 'ab_brotos', 'passo'], d: 'Canta para as árvores dormirem. Elas dormiram demais.' }),
  urso: mv({ n: 'Urso Musgoso', hp: 610, at: 26, sp: 2.9, r: 1.5, xp: 100, g: 70, c: '#5a7a3f', c2: '#4a3428', pes: 1, mv: ['patada', 'ab_pisao', 'investida', 'ab_espinhos'], d: 'Hibernou em cima da semente. Acordou com raízes.' }),
  carv: mv({ n: 'Carvalho Quebra-Casas', hp: 680, at: 26, sp: 1.9, r: 1.6, xp: 102, g: 72, c: '#7a5a3a', c2: '#7fae3f', pes: 1, df: .12, mv: ['ab_tronco', 'ab_raizes', 'ab_pedra', 'terremoto'], d: 'A vila cresceu em volta dele. Depois ele cresceu em volta da vila.' }),
  raizg: mv({ n: 'Golem de Raiz', hp: 720, at: 25, sp: 1.9, r: 1.6, xp: 102, g: 72, c: '#5a4030', c2: '#e0a03a', pes: 1, df: .18, mv: ['soco', 'ab_raizes', 'ab_espinhos', 'ab_pisao'], d: 'Um poço, duas cercas e o chão da praça. Tudo muito bem amarrado.' }),
  espan: mv({ n: 'Espantalho sem Dono', hp: 480, at: 26, sp: 3.6, r: 1.05, xp: 100, g: 70, c: '#e0b04a', c2: '#6a3f7a', mv: ['ab_foice3', 'ab_corvos', 'passo_r', 'ab_gira'], d: 'Cansou de espantar passarinho. Agora espanta gente, que grita mais.' }),
  bulbo: mv({ n: 'Bulbo de Seiva', hp: 85, at: 0, sp: 0, r: .8, xp: 4, g: 2, c: '#ff7a3a', c2: '#5a2f3a', mv: [], still: 1, hid: 1, d: '' }),
  micon: mv({ n: 'Miconídeo, a Primeira Fome', hp: 30500, at: 150, sp: 1.6, r: 2.5, xp: 26, g: 900, c: '#c8322a', c2: '#4f7a3a', boss: true, chef: 1, pes: 1, gir: 3, mv: ['ab_mordida', 'ab_chicote', 'ab_cuspe5'], dr: ['coroa', 1],
    fases: [{ hp: .8, f: 'As raízes sentem os seus passos.', mv: ['ab_raizes5', 'ab_puxao'], k: 'brota', n: 3 }, { hp: .58, f: 'Os bulbos bombeiam seiva para o tronco. Ele não sente mais nada.', mv: ['ab_bafao'], ek: 'bulbo', esc: 4, dica: 'Estoure os quatro bulbos de seiva para ferir o Miconídeo!' }, { hp: .36, f: '"FOME." É a primeira palavra que ele aprendeu. É a única.', mv: ['ab_dança', 'ab_chuvao'], k: 'cipoal', n: 3 }, { hp: .15, f: 'O tronco racha. O que tem dentro brilha.', mv: ['ab_aneis'] }],
    d: 'A semente que caiu do Véu numa noite sem lua. Plantaram com carinho, regaram com carinho, e ele comeu o carinho.' }),
};
// golpes: G(pose, tipo, prepara, golpeia, recupera, alcance, dano, extras). ven deixa veneno, puxa traz você para perto
export const AMV = G => ({
  ab_bica: G('bote', 'cone', .42, .18, .4, 2, .9, { an: .9, cd: 1.5 }), ab_pula: G('pulo', 'salto', .5, .4, .6, 6, 1.1, { mn: 2.6, ar: 1.4, cd: 4.5 }),
  ab_chico: G('chicote', 'cone', .55, .2, .5, 3.6, 1, { an: .8, ven: 1, cd: 2 }), ab_puxa: G('abraca', 'bote', .6, .25, .6, 5.5, .9, { L: 3.4, puxa: .8, ven: 1, cd: 5.5 }),
  ab_nuvem: G('sopro', 'circ', .75, .25, .7, 3.2, .8, { ar: 2.8, off: 0, ven: 1, nuv: 1, cd: 5 }), ab_cuspe: G('cuspir', 'tiro', .65, .2, .5, 10, .9, { n: 1, sp: 12, pr: 'veneno', cd: 2.4 }), ab_cuspe3: G('cuspir', 'tiro', .85, .2, .6, 10, .8, { n: 3, an: .28, sp: 11, pr: 'veneno', cd: 5.5 }),
  ab_ferrao: G('bote', 'bote', .45, .22, .5, 5, 1, { L: 3.8, ven: 1, cd: 3 }), ab_rasante: G('gira', 'carga', .6, .6, .6, 9, .9, { mn: 3, L: 8, v: 13, W: .7, ven: 1, cd: 6 }),
  ab_rola: G('rola', 'carga', .7, .8, .8, 11, 1.15, { mn: 2.5, L: 10, v: 13, W: .9, cd: 4.5 }), ab_espinho: G('esmaga', 'circ', .6, .2, .5, 2.6, .9, { ar: 2.2, off: 0, ven: 1, cd: 3 }),
  ab_soco: G('soco', 'cone', .7, .24, .6, 2.9, 1.2, { an: 1, kb: 1, cd: 2 }), ab_raiz: G('esmaga', 'linha', .9, .3, .8, 8, 1.1, { L: 8.5, W: 1, n: 1, ven: 1, raiz: 1, cd: 5 }),
  ab_morde: G('morde', 'cone', .4, .2, .45, 2.1, 1, { an: .9, ven: 1, cd: 1.6 }), ab_salta: G('pulo', 'salto', .5, .42, .6, 7, 1.2, { mn: 3, ar: 1.6, cd: 4.5 }), ab_avanca: G('avanca', 'bote', .55, .28, .6, 6, 1.1, { mn: 2.4, L: 4.4, ven: 1, cd: 4.5 }),
  ab_semeia: G('invoca', 'invoca', 1, .3, .7, 13, 0, { k: 'brota', n: 2, mx: 3, cd: 13 }), ab_foice: G('corte', 'cone', .5, .22, .5, 2.7, 1.1, { an: 1.3, ven: 1, cd: 2 }), ab_circ: G('invoca', 'alvo', .75, .35, .6, 13, 1.2, { ar: 2.2, tm: .95, n: 1, el: 'veneno', ven: 1, cd: 5 }),
  ab_bocada: G('morde', 'cone', .7, .24, .6, 3.4, 1.4, { an: .9, ven: 1, kb: 1, cd: 2.2 }), ab_puxao: G('avanca', 'linha', .9, .3, .7, 11, .9, { L: 11, W: 1.2, n: 1, ven: 1, puxa: 2.2, raiz: 1, cd: 7 }), ab_roda: G('gira', 'gira', .7, 1.1, .8, 4, .5, { ar: 2.8, v: 3.6, ven: 1, cd: 8 }),
  ab_bafo: G('sopro', 'sopro', .85, 1.3, .7, 6, .42, { an: .55, L: 6.4, el: 'veneno', cd: 6 }), ab_chuva: G('invoca', 'chuva', .9, .5, .8, 18, .95, { n: 6, ar: 1.7, tm: 1.05, pr: 'veneno', cd: 8 }), ab_anel: G('esmaga', 'aneis', 1, .3, 1, 12, 1.05, { n: 2, ven: 1, cd: 10 }),
  ab_galhada: G('pata', 'cone', .6, .24, .5, 3.4, 1.3, { an: 1.1, kb: 1.4, cd: 2.2 }), ab_raizes: G('esmaga', 'linha', 1, .3, .9, 10, 1.15, { L: 11, W: 1.1, n: 3, an: .45, ven: 1, raiz: 1, cd: 6.5 }),
  ab_tres: G('morde', 'cone', .5, .22, .3, 3.4, .85, { an: 1, cb: 3, ven: 1, cd: 3 }), ab_leque: G('tiro', 'leque', .85, .3, .7, 14, .9, { n: 5, an: .3, sp: 10, pr: 'veneno', cd: 5.5 }), ab_brotos: G('invoca', 'invoca', 1.1, .3, .8, 14, 0, { k: 'brota', n: 3, mx: 4, cd: 15 }),
  ab_pisao: G('esmaga', 'circ', .95, .25, .8, 4, 1.45, { ar: 3.4, off: 1.6, kb: 1.2, cr: 1, cd: 4.5 }), ab_espinhos: G('invoca', 'raios', 1, 1.2, .8, 18, .95, { n: 5, ar: 1.7, tm: .85, raiz: 1, ven: 1, cd: 9 }), ab_tronco: G('clava', 'cone', .85, .26, .7, 3.7, 1.4, { an: 1.35, kb: 1.4, cr: 1, cd: 2.4 }), ab_pedra: G('joga', 'arco', 1, .25, .8, 13, 1.2, { mn: 4.5, ar: 2.1, tm: .85, pr: 'pedra', cd: 6 }),
  ab_foice3: G('corte', 'cone', .45, .2, .25, 3.2, .85, { an: 1.4, cb: 3, ven: 1, cd: 2.8 }), ab_corvos: G('conjura', 'leque', .85, .3, .6, 14, .85, { n: 7, an: .26, sp: 9.5, pr: 'sombra', cd: 6 }), ab_gira: G('gira', 'gira', .6, 1.2, .7, 4, .55, { ar: 2.6, v: 5, ven: 1, cd: 8 }),
  // o Miconídeo
  ab_mordida: G('bote', 'cone', .95, .3, .7, 6.2, 1.5, { an: .62, ven: 1, kb: 1.2, cr: 1, cd: 2.4 }), ab_chicote: G('chicote', 'circ', .9, .3, .7, 7, 1.15, { ar: 5.6, off: 0, ven: 1, kb: 1.4, cd: 5 }), ab_cuspe5: G('cuspir', 'leque', .9, .3, .7, 24, .95, { n: 5, an: .22, sp: 11.5, pr: 'veneno', cd: 4.5 }),
  ab_raizes5: G('esmaga', 'linha', 1.1, .3, .9, 18, 1.25, { L: 17, W: 1.25, n: 7, an: .8976, ven: 1, raiz: 1, cd: 7 }), ab_bafao: G('sopro', 'sopro', 1.1, 2.2, .8, 10, .42, { an: .5, L: 11, el: 'veneno', cd: 9 }), 'ab_dança': G('gira', 'raios', 1, 2.2, .8, 26, 1.1, { n: 10, ar: 2, tm: .85, raiz: 1, ven: 1, cd: 10 }), ab_chuvao: G('urra', 'chuva', 1, .6, .8, 26, 1.1, { n: 10, ar: 2, tm: 1.15, pr: 'veneno', cd: 11 }), ab_aneis: G('rola', 'aneis', 1.1, .3, 1, 26, 1.3, { n: 4, ven: 1, cd: 9 }),
});
// ---------- sementes ----------
// Três cores. Rubra: força · Dourada: casca e fortuna · Violeta: magia e veneno. t: raridade, de 1 (comum) a 5
export const CORS = { rub: { n: 'Rubra', c: '#ff5a4a', m: 'seRub' }, dou: { n: 'Dourada', c: '#ffc94a', m: 'seDou' }, vio: { n: 'Violeta', c: '#b06aff', m: 'seVio' } };
export const SEMT = [null, { n: 'comum', ch: .3, n0: 5, T: 14 }, { n: 'incomum', ch: .2, n0: 5, T: 22 }, { n: 'rara', ch: .13, n0: 4, T: 34 }, { n: 'épica', ch: .8, n0: 1, T: 55 }, { n: 'lendária', ch: .7, n0: 1, T: 80 }];
export const SEM = Object.fromEntries([['brota', 'dou', 1], ['cipoal', 'rub', 1], ['espora', 'vio', 1], ['vespa', 'dou', 2], ['cuspe', 'vio', 2], ['ourico', 'rub', 2], ['casca', 'dou', 3], ['lobot', 'rub', 3], ['ossot', 'vio', 3], ['jardi', 'dou', 3], ['dion', 'rub', 4], ['raff', 'vio', 4], ['cervo', 'dou', 4], ['hidra', 'rub', 4], ['trepa', 'vio', 4], ['driade', 'dou', 4], ['urso', 'rub', 5], ['carv', 'dou', 5], ['raizg', 'rub', 5], ['espan', 'vio', 5]].map(([k, c, t]) => [k, { c, t }]));
export const AMATS = {
  luzv: { n: 'Gota de Luz', c: '#fff0a0', o: 'Plantas do Pântano da Raiz-Mãe. Três acendem uma lâmpada antiga.' }, corv: { n: 'Coração Enraizado', c: '#ff5a4a', o: 'Guardiões do abismo. Três abrem o Trono de Raízes.' },
  seRub: { n: 'Seiva Rubra', c: '#ff5a4a', o: 'Colheita de sementes rubras.' }, seDou: { n: 'Seiva Dourada', c: '#ffc94a', o: 'Colheita de sementes douradas.' }, seVio: { n: 'Seiva Violeta', c: '#b06aff', o: 'Colheita de sementes violetas.' }, mini: { n: 'Mini-semente', c: '#9fffb0', o: 'Colheitas raras e o Miconídeo.' },
  ...Object.fromEntries(Object.entries(SEM).map(([k, s]) => ['s_' + k, { n: 'Broto de ' + AMOBS[k].n.split(',')[0], c: CORS[s.c].c, sem: k, o: `Semente ${CORS[s.c].n.toLowerCase()} ${SEMT[s.t].n}.` }])),
};
// ---------- de onde o broto veio ----------
// Um broto guarda a origem no nome: "raff@T10.vida.veloz" nasceu num mapa T10; "raff@45" num lugar de nível 45. Sem @ é broto antigo: nasce no nível de quem planta
export const PMOD = {
  vida: { n: '40% mais vida', b: 12 }, dano: { n: '25% mais dano', b: 14 }, veloz: { n: '20% mais velocidade', b: 12 }, duro: { n: '20% menos dano sofrido', b: 13 }, estouro: { n: 'estouro ao morrer', b: 15 }, brasa: { n: 'golpes que queimam', b: 13 }, geada: { n: 'golpes que gelam', b: 12 }, sede: { n: 'cura ao ferir você', b: 11 },
  raros: { n: 'muito mais raras no meio', b: 18 }, horda: { n: 'bando 50% maior', b: 16 }, seivosa: { n: '40% mais seiva', b: 6, bom: 1 }, fertil: { n: 'broto quase certo na colheita', b: 5, bom: 1 },
};
const PMK = Object.keys(PMOD), PMX = 6;
// ---------- adubos ----------
// Vó Benta vende. Cada canteiro aceita 2 tipos diferentes por plantio. g: preço de base · b: prêmio a mais, em %
export const ADUBO = {
  adOsso: { n: 'Farinha de Osso', c: '#f0e2c8', g: 150, d: 'Monstros com 50% mais vida e 30% mais dano. A colheita paga 40% mais.', r: 'mais fortes', vida: .5, dano: .3, b: 40 },
  adHumus: { n: 'Húmus Profundo', c: '#d8935f', g: 170, d: 'Nascem 4 níveis acima, e os itens caem nesse nível.', r: '+4 níveis', lv: 4, b: 10 },
  adOuro: { n: 'Esterco Dourado', c: '#ffc94a', g: 220, d: 'Cada monstro larga item com o dobro da chance, e o prêmio final traz mais uma peça.', r: 'mais itens', item: 1 },
  adOrva: { n: 'Orvalho da Lua', c: '#8fd8ff', g: 260, d: 'Os itens desta colheita vêm com atributos mais altos.', r: 'atributos altos', sorte: .15 },
  adFerm: { n: 'Fermento Bravo', c: '#ff9a5a', g: 200, d: 'Bando 40% maior, com 20% de chance de vir em dobro.', r: 'bando maior', bando: .4, dobra: .2 },
  adCinza: { n: 'Cinza do Véu', c: '#c58bff', g: 210, d: 'Três vezes mais chance de nascer monstro raro.', r: 'mais raros', raros: 3 },
  adMel: { n: 'Mel de Seiva', c: '#ff7a8a', g: 160, d: 'A colheita dá 60% mais seiva.', r: 'mais seiva', seiva: .6 },
  adMuda: { n: 'Pó de Muda', c: '#8fe05a', g: 140, d: 'O broto volta quase sempre, e às vezes voltam dois.', r: 'broto volta', broto: 1 },
}, NADUBO = 2;
export const aduboOk = k => typeof k === 'string' && Object.prototype.hasOwnProperty.call(ADUBO, k);
// Tamanho do canteiro: 0 pequeno · 1 médio · 2 grande. Quantas plantas e quantos adubos diferentes cabem em cada um
export const TAMC = ['Canteiro', 'Canteiro médio', 'Canteiro grande'], NPLT = [1, 2, 5], NADT = [NADUBO, 3, 4];
export const limpaAd = (L, s = 0) => [...new Set((Array.isArray(L) ? L : []).filter(aduboOk))].slice(0, NADT[s] || NADUBO);
// Soma do que os adubos de um canteiro fazem
export const somaAd = L => { const o = { vida: 0, dano: 0, lv: 0, item: 0, sorte: 0, bando: 0, dobra: 0, raros: 1, seiva: 0, broto: 0, b: 0 }; for (const k of L) for (const x in o) if (ADUBO[k][x]) o[x] = x === 'raros' ? ADUBO[k][x] : o[x] + ADUBO[k][x]; return o; };
for (const k in ADUBO) AMATS[k] = { n: ADUBO[k].n, c: ADUBO[k].c, o: 'Adubo da Vó Benta. ' + ADUBO[k].d };
export const brotoDe = q => String(q).split('@')[0];
export const semDe = q => SEM[brotoDe(q)];
export const origem = q => { const s = String(q).split('@')[1]; if (!s) return { t: 0, lv: 0, m: [] }; const [a, ...m] = s.split('.'), T = a[0] === 'T'; return { t: T ? +a.slice(1) : 0, lv: T ? 0 : +a, m }; };
export const fazB = (k, t, lv, m = []) => k + '@' + (t ? 'T' + t : lv) + PMK.filter(q => m.includes(q)).slice(0, PMX).map(q => '.' + q).join('');
// Só passa o que tem forma conhecida. Devolve '' quando não é broto
export const limpaB = q => { if (typeof q !== 'string' || q.length > 90) return ''; const k = brotoDe(q); if (!Object.prototype.hasOwnProperty.call(SEM, k)) return ''; if (!q.includes('@')) return k; const o = origem(q), t = Math.floor(o.t), lv = Math.floor(o.lv); if (!(t >= 1 && t <= 25) && !(lv >= 1 && lv <= 99)) return ''; return fazB(k, t || 0, lv || 0, o.m); };
// O que os brotos de um mapa T herdam: os perigos do próprio mapa e mais alguns do solo, que crescem com o tier
export const herda = (t, m, r = Math.random) => { const L = PMK.filter(k => m.includes(k)), F = PMK.filter(k => !L.includes(k)); for (let n = Math.ceil(t / 4); n > 0 && F.length && L.length < PMX; n--) L.push(F.splice(r() * F.length | 0, 1)[0]); return L.slice(0, PMX); };
// Fora dos mapas o nível anda de 5 em 5, para os brotos iguais ficarem na mesma pilha
export const nivelB = lv => Math.max(10, Math.floor(lv / 5) * 5);
export const premioB = o => o.m.reduce((s, k) => s + (PMOD[k] ? PMOD[k].b : 0), 0) + (o.t ? 10 + o.t * 6 : 0);
// ---------- horta: cada canteiro é [semente, fase 0 a 3, hora em que a fase acaba, regado, adubos] ----------
export const agora = () => Math.floor(Date.now() / 1000);
// Canteiro com mais de uma planta guarda as outras no sexto lugar: [semente, fase, hora, regado, adubos, outras sementes]
export const plantas = q => q ? [q[0], ...(Array.isArray(q[5]) ? q[5] : [])] : [];
export const tempoP = q => Math.max(...plantas(q).map(k => SEMT[semDe(k).t].T));
export const montaHz = (k, f, t, r, ad = [], mais = []) => [k, f, t, r, ...(ad.length || mais.length ? [ad] : []), ...(mais.length ? [mais] : [])];
export const limpaHz = (h, c) => Array.from({ length: c ? c.length : CANT.length }, (_, i) => { const s = c && c[i][2] | 0, q = Array.isArray(h) && h[i]; const k = Array.isArray(q) && limpaB(q[0]); if (!k) return 0; return montaHz(k, Math.max(0, Math.min(3, q[1] | 0)), Math.max(0, Math.min(agora() + 3600, +q[2] || 0)), q[3] ? 1 : 0, limpaAd(q[4], s), (Array.isArray(q[5]) ? q[5] : []).map(limpaB).filter(Boolean).slice(0, (NPLT[s] || 1) - 1)); });
// Estado para a tela: 0 vazio · 1 seco, pede água · 2 crescendo · 3 maduro
export const estadoC = (q, t = agora()) => !q ? 0 : q[1] >= 3 ? 3 : !q[3] ? 1 : t >= q[2] ? (q[1] + 1 >= 3 ? 3 : 1) : 2;
export const faseC = (q, t = agora()) => !q ? 0 : Math.min(3, q[1] + (q[3] && t >= q[2] ? 1 : 0));
// ---------- história ----------
export const ATRILHA = { mata: { n: 'O Pântano que Engoliu a Vila', ab: 1, q: [
  { ti: 'Fumaça verde', tx: 'Fale com Jaci, na beira do pântano, a oeste do Brejo da Névoa', t: 'talk', npc: 'jaci', dl: ['Você luta? Luta mesmo? Ótimo, porque eu só sei acender lâmpada.', 'Minha vila ficava aí na frente. Está vendo os telhados? Uma noite caiu uma semente do céu, dessas que o Véu anda derrubando. A gente plantou. Quem é que não planta uma semente?', 'Ela não cresceu para cima. Cresceu para baixo. O chão afundou, a água subiu e tudo o que era verde começou a obedecer a ela. Abra caminho. Eu vou logo atrás de você. Bem atrás.'], rw: { xpn: .3, gold: 200 } },
  { ti: 'Poda', tx: 'Derrube 12 plantas que andam no Pântano da Raiz-Mãe', t: 'kill', k: PRAGA, n: 12, rw: { xpn: .5, gold: 300 } },
  { ti: 'A rachadura', tx: 'Fale com Jaci, ao lado da fenda no meio do pântano', t: 'talk', npc: 'jacim', dl: ['Foi aqui que a gente plantou. Agora é isso: uma rachadura no chão, e ela respira.', 'Lá embaixo mora a Raiz-Mãe. Ela abraçou a mesa do meu avô, a Mesa da Seiva, e não soltou mais. É da mesa que ela tira a força.', 'Viu o que cai das plantas? Uma gotinha de luz, que elas roubaram do sol. Junte três e acorde uma lâmpada velha. Com três lâmpadas acesas a raiz se encolhe, e aí dá para descer.'], rw: { xpn: .3 } },
  { ti: 'Três luzes', tx: 'Junte Gotas de Luz e acenda 3 lâmpadas nas clareiras', t: 'lamp', n: 3, rw: { xpn: .6, gold: 400 } },
  { ti: 'Dentro da fenda', tx: 'Entre na fenda do chão e vença a Raiz-Mãe', t: 'dgn', k: 'draiz', n: 1, rw: { xpn: 1.2, gold: 900, item: ['botas', 3], ab: 1 } },
  { ti: 'A mesa do avô', tx: 'Leve a mesa para Vó Benta, na Horta do Último Sol', t: 'talk', npc: 'benta', dl: ['Feche a porteira. Isso. ...Essa mesa. Meu velho fez essa mesa. Põe ali no canto, devagar, ela morde quem não pede licença.', 'Este é o último pedaço de chão que ainda me obedece. Tudo o que você derruba larga broto. Rubro dá força, dourado dá casca e moeda, violeta dá feitiço e dor de barriga. Plante, regue três vezes e colha.', 'Só tem um porém: elas nascem bravas. O ovo estoura e o jantar tenta jantar você. Aí a seiva é sua, e a mesa faz com ela o que ferreiro nenhum faz.'], rw: { xpn: .3, sem: ['brota', 'cipoal', 'espora'] } },
  { ti: 'Mão na terra', tx: 'Plante 3 brotos nos canteiros da horta', t: 'planta', n: 3, rw: { xpn: .4, gold: 300 } },
  { ti: 'Colheita brava', tx: 'Regue, espere amadurecer e vença 3 colheitas', t: 'colhe', n: 3, rw: { xpn: .8, gold: 600, mat: ['mini', 1] } },
  { ti: 'A Mesa da Seiva', tx: 'Use a Mesa da Seiva em um item', t: 'seiva', n: 1, rw: { xpn: .5, gold: 500, mat: ['corv', 1] } },
  { ti: 'Fundo, mais fundo', tx: 'Acenda as lâmpadas de uma clareira, salte no broto que abrir e vença 2 guardiões', t: 'fenda', n: 2, rw: { xpn: 1, gold: 1200, item: ['amuleto', 3], ab: 1, mat: ['corv', 1] } },
  { ti: 'O nome da semente', tx: 'Fale com Jaci, ao lado da fenda', t: 'talk', npc: 'jacim', dl: ['Três corações enraizados. Bateram juntos quando você chegou perto, não bateram? Eles sentem falta de casa.', 'A gente deu nome para a semente. Miconídeo. Era para ser bonito. As crianças davam boa noite para ela.', 'Lá no canto mais fundo do pântano tem um chão que respira. Ponha os corações ali. E estoure os bulbos quando ele parar de sentir dor, porque a seiva sobe por eles.'], rw: { xpn: .4, mat: ['corv', 2] } },
  { ti: 'A Primeira Fome', tx: 'Vença o Miconídeo no Trono de Raízes', t: 'kill', k: ['micon'], n: 1, rw: { xpn: 2, gold: 5000, item: ['arma', 4], ab: 1, mat: ['mini', 3] } },
  { ti: 'Boa noite', tx: 'Conte para Jaci, ao lado da fenda', t: 'talk', npc: 'jacim', dl: ['Acabou? Ele... disse alguma coisa? "Fome." Só isso. Coitado. Ninguém ensinou outra palavra.', 'A vila não vai voltar a ser o que era. Raiz é teimosa, e ele brota de novo, sempre brota. Mas agora a gente sabe acender a luz.', 'A horta é sua também. E se as plantas aparecerem em outros mundos, não estranhe. Semente viaja.'], rw: { xpn: .8, gold: 2000, ti: 'Podador do Abismo' } },
] } };
