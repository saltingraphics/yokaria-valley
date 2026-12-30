// Chefes mundiais: lugares no mapa, monstros e prêmios. Só dados, sem importar nada, para o terreno e o jogo lerem.
// Grum acorda sozinho a cada 30 minutos num dos lugares abaixo. Vésper só vem se alguém alimentar o Receptáculo do Tempo.
export const RAIO = 21.5, ARENA = { grum: 18.7, vesper: 21 };
export const LUGARES = [
  { x: 20, z: -140, n: 'entre a Clareira do Rei e a Fenda do Véu' }, { x: 120, z: -20, n: 'no caminho das Dunas' }, { x: 200, z: -90, n: 'nas Dunas de Âmbar' },
  { x: -70, z: 280, n: 'ao lado de Porto Latão' }, { x: -250, z: -190, n: 'depois dos Picos Brancos' }, { x: -160, z: 100, n: 'atrás do Vale das Cerejeiras' },
];
export const RECEP = { x: 80, z: -220, n: 'Receptáculo do Tempo' };
export const TODOS = [...LUGARES, RECEP];
export const CICLO = 1800, AVISO = 120, DURA = 900, PRECISA = 3; // segundos: de quanto em quanto tempo, aviso antes, tempo para vencer; engrenagens para chamar Vésper
export const ENGRE = 'engt', WMATS = { [ENGRE]: { n: 'Engrenagem do Tempo', c: '#ffd27a', vl: 400, o: 'Só o Grum, o Coveiro das Cinzas, guarda essas peças. O Receptáculo do Tempo, a leste da Fenda do Véu, aceita três.' } };
const alma = { boss: true, chef: true, mundo: 1, b: 'mv', mv: ['patada'], dr: ['po', 1] }, trava = { at: 0, sp: 0, xp: 0, g: 0, b: 'ninho', still: 1, hid: 1, trava: 1, dr: ['po', 0], d: '' };
export const WMOBS = {
  grum: { n: 'Grum, o Coveiro das Cinzas', hp: 200000, at: 300, sp: 3.5, r: 2.6, xp: 40, g: 4200, c: '#acb451', c2: '#ff9121', ...alma, df: .15, w: 'gelo', d: 'Enterrou uma vila inteira e guardou o fogo dela na lanterna. Chame três ou quatro amigos: sozinho, a cova é sua.' },
  vesper: { n: 'Vésper, Senhor do Tempo', hp: 240000, at: 340, sp: 3.8, r: 2, xp: 46, g: 6000, c: '#ffda79', c2: '#6cffff', ...alma, df: .15, w: 'fogo', d: 'Já viu o fim desta luta. Atrasou os ponteiros porque gostou. Venha em três ou quatro.' },
  lanterna: { n: 'Lanterna das Cinzas', hp: 9000, r: .8, c: '#ffb04a', c2: '#ff5a1a', ...trava, w: 'gelo' },
  ponteiro: { n: 'Relógio do Véu', hp: 9000, r: .9, c: '#ffda79', c2: '#6cffff', ...trava, w: 'raio' },
};
export const WEVT = { grum: 'Chefe mundial: Grum', vesper: 'Chefe mundial: Vésper' };
// ---------- prêmios só deles ----------
// O Saltin ainda vai modelar as peças exclusivas. Quando chegarem, entram aqui: { sk: 'nome', ch: .1 } (traje) ou { m: ['material', 2], ch: 1 }.
export const SODELE = { grum: [{ m: [ENGRE, 1], ch: 1 }], vesper: [] };
// ---------- força: acompanha o nível de quem está lá ----------
// Vida de um chefe comum em cada nível; o mundial tem várias vezes isso e é pensado para três pessoas no mínimo.
const VIDA = [[1, 5200], [10, 15000], [18, 28160], [29, 54500], [38, 82000], [49, 128000], [58, 165000], [65, 228800], [71, 303880], [78, 402000], [99, 760000]];
export const vidaRef = lv => { for (let i = 1; i < VIDA.length; i++) if (lv <= VIDA[i][0]) { const [a, b] = VIDA[i - 1], [c, d] = VIDA[i]; return b + (d - b) * (lv - a) / (c - a); } return VIDA.at(-1)[1]; };
export const vidaMundo = (k, lv, n) => Math.round(vidaRef(lv) * (k === 'vesper' ? 15 : 11) * (1 + Math.max(0, n - 3) * .3));
export const vidaTrava = (lv, n) => Math.round(vidaRef(lv) * .13 * (1 + Math.max(0, n - 3) * .2));
