// Dungeons: forma, portões, etapas, monstros e prêmios de cada uma. Só dado e conta, sem tela e sem importar nada do jogo.
import { cedoF, linha, LB, LBV, cedoV } from './balanco.js';
// Cada dungeon é um destino: etapas em ordem, cada uma com um tipo de sala, até o chefe e o baú. Três dificuldades.
import { RACHA } from './pantano.js'; import { SIPORTA } from './santilha.js'; import { SNK, planta, SMOBS } from './santuario.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, PI = Math.PI;
export const DX = 10400, DPASSO = 260, noDg = x => x > 10200;
export const DGK = ['dfund', 'dgelo', 'dbibl', 'dcate', 'dcrip', 'draiz', 'ddrag', 'dobse', 'dcolm', 'dcirc'];
// As provações do Santuário usam as mesmas regras de portão e enigma, mas não entram na lista das dungeons (sem ficha, sem dificuldade)
export const TDG = [...DGK, ...SNK], dgArea = x => TDG[Math.max(0, Math.min(TDG.length - 1, Math.round((x - DX) / DPASSO)))];
// q: sala retangular [x, z, meia largura, meio comprimento] · h: sala de seis lados [x, z, raio do lado reto]
const q = (x, z, w, d) => [x, z, w, d, 0, 'r'], h = (x, z, r) => [x, z, r, r, 0, 'h'];
// portão no meio de uma passagem: g(x, z, direção, meia largura); ge fica a uma fração t entre duas salas
const g = (x, z, a, w) => [x, z, a, w], ge = (x0, z0, x1, z1, t, w) => [x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, Math.atan2(x1 - x0, z1 - z0), w];
const roda = (x, z, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 2 * PI; return [Math.round((x + S(a) * r) * 10) / 10, Math.round((z + K(a) * r) * 10) / 10]; });
// Etapas. t: luta · valv (três de uma vez, contra o relógio) · seq (repetir a ordem) · luzes (cada toque muda as vizinhas) · placa (todas pisadas juntas)
// gira (alinhar) · leva (carregar antes que apague) · onda (aguentar) · quebra (destruir) · tumba (abrir e vencer) · mini · chefe
// tx: o que fazer · o: objetos · cp: monstros · g: portões que abrem no fim · ac: texto da ação · ob: qual modelo de objeto
export const DAREAS = {
  dfund: { n: 'Fundição Afundada', tm: 'dfund', fech: 1, liso: 1, alt: 7.5, ent: [0, 69], ch: [0, -58, 'escaf'],
    sh: [q(0, 66, 9, 8), q(0, 54, 3.4, 6), q(0, 32, 20, 16), q(-25, 32, 6, 3), q(-40, 32, 11, 11), q(25, 32, 6, 3), q(40, 32, 11, 11), q(0, 12, 3.6, 6), q(0, -10, 24, 17), q(-29, -10, 6, 2.6), q(-41, -10, 8, 8), q(0, -31, 4, 6), [0, -56, 22]],
    G: [g(0, 13, PI, 3.6), g(0, -30, PI, 4), g(-27, -10, -PI / 2, 2.6)],
    E: [{ t: 'luta', tx: 'Abra caminho pela Casa das Caldeiras', cp: [['auto', 0, 34, 9, 4], ['chal', 0, 26, 9, 3], ['lodo', -8, 40, 6, 3]] },
      { t: 'valv', tx: 'Gire as 3 válvulas antes que a pressão volte', ac: 'Girar a válvula', ob: 'valvula', o: [[-47, 32], [47, 32], [0, 45.5]], T: 34, cp: [['dron', -40, 32, 6, 4], ['auto', 40, 32, 6, 3], ['chal', 40, 32, 5, 2]], g: [0] },
      { t: 'mini', tx: 'Vença a Caldeireira na sala dos cadinhos', mini: [0, -14, 'chal', 'Caldeireira de Turno Dobrado'], cp: [['auto', -12, -8, 6, 3], ['golmag', 12, -10, 5, 1], ['dron', 0, -4, 8, 3]] },
      { t: 'leva', tx: 'Leve o ferro quente do cadinho até as 3 formas antes que esfrie', ac: 'Despejar o ferro', pega: 'Pegar o ferro quente', ob: 'forma', src: [19, 2], o: [[-19, 2], [-19, -22], [19, -22]], T: 13, cp: [['chal', 0, -10, 12, 3]], g: [1] },
      { t: 'chefe', tx: 'Enfrente o Escafandro, dono da fundição' }],
    seg: { o: [[-49.5, 41], [49.5, 23], [18, 18]], g: 2, bau: [-42, -10] } },
  dgelo: { n: 'Gruta do Gelo Cantante', tm: 'dgelo', fech: 1, cav: 1, alt: 8.5, ent: [0, 67], ch: [0, -60, 'vozg'],
    sh: [[0, 64, 9], [0, 64, -14, 42, 4.4], [-14, 40, 13.5], [-14, 40, 20, 22, 4.4], [22, 20, 13.5], [22, 20, -4, 0, 4.4], [-4, -2, 15], [-4, -2, -38, 8, 3.6], [-38, 8, 9], [-4, -2, 18, -24, 4.4], [19, -26, 12], [19, -26, 0, -44, 4.8], [0, -60, 21.5]],
    G: [ge(-14, 40, 22, 20, .54, 4.4), ge(22, 20, -4, -2, .48, 4.4), ge(-4, -2, 19, -26, .56, 4.4), ge(19, -26, 0, -60, .42, 4.8), ge(-4, -2, -38, 8, .56, 3.6)],
    E: [{ t: 'luta', tx: 'Espante a matilha da primeira galeria', cp: [['lobo', -14, 40, 8, 5], ['floco', -14, 42, 8, 4]], g: [0] },
      { t: 'seq', tx: 'Escute e toque os cristais na ordem do canto', ac: 'Tocar o cristal', ob: 'sino', o: roda(22, 20, 8, 5, .4), n: 4, cp: [['espec', 22, 20, 7, 4]], g: [1] },
      { t: 'leva', tx: 'Leve a brasa até as 3 lanternas congeladas', ac: 'Derreter a lanterna', pega: 'Pegar uma brasa', ob: 'lanterna', src: [-4, 9], o: [[-15, -6], [-5, -14], [8, -1]], T: 11, cp: [['trolg', -4, -2, 8, 2], ['floco', -4, -4, 9, 5]], g: [2] },
      { t: 'mini', tx: 'Vença Urg, o Surdo', mini: [19, -28, 'trolg', 'Urg, o Surdo'], cp: [['lobo', 19, -24, 7, 4]], g: [3] },
      { t: 'chefe', tx: 'Cale a Voz do Gelo' }],
    seg: { o: [[-24, 48.5], [32, 27], [28, -33.5]], g: 4, bau: [-39, 8] } },
  dbibl: { n: 'Biblioteca Queimada', tm: 'dbibl', fech: 1, liso: 1, alt: 8, ent: [0, 68], ch: [0, -58, 'bibli'],
    sh: [q(0, 64, 8, 8), q(0, 52, 3.4, 6), q(0, 34, 15, 14), q(-20, 34, 6, 2.8), q(-36, 26, 11, 20), q(20, 34, 6, 2.8), q(36, 26, 11, 20), q(-36, 0, 3, 8), q(36, 0, 3, 8), q(-36, -18, 11, 12), q(36, -18, 11, 12), q(-20, -18, 6, 3), q(20, -18, 6, 3), q(0, -14, 15, 12), q(0, -31, 3.6, 6), q(0, -55, 20, 19), q(0, 17, 2.4, 4), q(0, 8, 8, 6)],
    G: [g(-20, 34, -PI / 2, 2.8), g(20, 34, PI / 2, 2.8), g(-36, 1, PI, 3), g(36, 1, PI, 3), g(0, -31, PI, 3.6), g(0, 17.5, PI, 2.4)],
    E: [{ t: 'luta', tx: 'Silencie os leitores do saguão', cp: [['mago', 0, 36, 8, 3], ['esq_g', 0, 32, 9, 5]], g: [0] },
      { t: 'luzes', tx: 'Apague os 5 braseiros. Cada um mexe com os vizinhos', ac: 'Abafar o braseiro', ob: 'braseiro', alvo: 0, o: roda(-36, 26, 8, 5), cp: [['magma', -36, 32, 7, 4], ['mago', -36, 18, 6, 2]], g: [1] },
      { t: 'placa', tx: 'Pise nas 3 pedras do silêncio enquanto elas brilham', ob: 'placa', o: [[29, 40], [43, 26], [29, 12]], T: 6.5, cp: [['esq_a', 36, 34, 7, 3], ['golem', 36, 18, 5, 2]], g: [2, 3] },
      { t: 'mini', tx: 'Vença a Traça-Mestra no salão de leitura', mini: [0, -14, 'quim', 'Traça-Mestra'], cp: [['mago', -36, -18, 6, 3], ['obsid', -36, -18, 6, 2], ['mago', 36, -18, 6, 3], ['magma', 36, -18, 6, 3]], g: [4] },
      { t: 'chefe', tx: 'Devolva o livro ao Bibliotecário' }],
    seg: { o: [[-45, 44], [45, 8.5], [45, -28]], g: 5, bau: [0, 5] } },
  dcate: { n: 'Catedral do Véu', tm: 'dcate', fech: 1, liso: 1, alt: 12, ent: [0, 70], ch: [0, -50, 'regen'],
    sh: [q(0, 66, 9, 8), q(0, 38, 11, 22), q(-17, 40, 9, 2.8), [-34, 40, 10.5], q(17, 40, 9, 2.8), [34, 40, 10.5], q(0, 14, 4.4, 5), q(0, 0, 36, 11), q(-31, -13, 2.6, 5), [-31, -25, 9], q(0, -15, 5, 8), [0, -46, 24]],
    G: [g(0, 14, PI, 4.4), g(0, -15, PI, 5), g(-31, -13, PI, 2.6)],
    E: [{ t: 'luta', tx: 'Passe pela guarda da nave', cp: [['cavo', 0, 42, 8, 4], ['espec', 0, 30, 8, 4]] },
      { t: 'gira', tx: 'Vire os 4 vitrais até a luz fechar o caminho', ac: 'Virar o vitral', ob: 'vitral', o: [[-34, 40], [34, 40], [-7.5, 24], [7.5, 52]], cp: [['lobso', -34, 40, 6, 3], ['mago', 34, 40, 6, 3]], g: [0] },
      { t: 'tumba', tx: 'Toque os 3 sinos e vença quem responder', ac: 'Tocar o sino', ob: 'campana', o: [[-26, 3], [0, -5], [26, 3]], k: ['cavo', 'espec', 'lobso'], cp: [['mago', -26, 0, 6, 2], ['mago', 26, 0, 6, 2]] },
      { t: 'onda', tx: 'Aguente o coro no cruzeiro', o: [[0, 1]], ob: 'coro', n: 3, k: [['espec', 5], ['lobso', 5], ['cavo', 4]], g: [1] },
      { t: 'chefe', tx: 'Enfrente o Regente da Última Missa' }],
    seg: { o: [[-41, 46], [41, 46], [34, -9]], g: 2, bau: [-31, -26] } },
  dcrip: { n: 'Cripta das Mil Lanternas', tm: 'dcrip', fech: 1, cav: .5, alt: 7.5, ent: [0, 73], ch: [0, 1, 'veloz'],
    sh: [[0, 70, 9], [0, 70, 0, 46, 4], [0, 42, 12], [0, 42, 37, 21, 4], [37, 21, 12], [37, 21, 37, -21, 4], [37, -21, 12], [37, -21, 0, -42, 4], [0, -42, 12], [0, -42, -37, -21, 4], [-37, -21, 12], [-37, -21, -37, 21, 4], [-37, 21, 12], [0, -42, 0, -14, 4.6], [0, 0, 20.5], [37, -21, 64, -26, 3], [65, -26, 8.5]],
    G: [ge(0, 42, 37, 21, .5, 4), ge(37, 21, 37, -21, .5, 4), ge(37, -21, 0, -42, .5, 4), ge(0, -42, -37, -21, .5, 4), ge(-37, -21, -37, 21, .5, 4), ge(0, -42, 0, 0, .47, 4.6), ge(37, -21, 64, -26, .6, 3)],
    E: [{ t: 'luta', tx: 'Vença os coveiros da entrada', cp: [['esq_g', 0, 42, 7, 6], ['esq_a', 0, 40, 8, 3]], g: [0] },
      { t: 'tumba', tx: 'Abra os 3 sarcófagos e vença quem dorme neles', ac: 'Abrir o sarcófago', ob: 'sarcofago', o: roda(37, 21, 7, 3, .5), k: ['cavo', 'esq_g', 'mago'], cp: [['espec', 37, 21, 6, 3]], g: [1] },
      { t: 'luzes', tx: 'Acenda as 6 lanternas. Cada uma mexe com as vizinhas', ac: 'Tocar a lanterna', ob: 'votiva', alvo: 1, o: roda(37, -21, 7.5, 6), cp: [['mago', 37, -21, 6, 3], ['lobso', 37, -21, 7, 4]], g: [2, 3] },
      { t: 'onda', tx: 'Proteja a chama dos sem-nome', o: [[-37, -21]], ob: 'pira', n: 3, k: [['esq_g', 6], ['espec', 5], ['cavo', 4]], g: [4] },
      { t: 'mini', tx: 'Vença a Coveira das Sete Pás', mini: [-37, 21, 'cavo', 'Coveira das Sete Pás'], cp: [['esq_a', -37, 21, 7, 4]], g: [5] },
      { t: 'chefe', tx: 'Encontre o Velador no centro da cripta' }],
    seg: { o: [[-7, 51], [46, 28], [-46, -27]], g: 6, bau: [66, -26] } },
  draiz: { n: 'Raiz-Mãe', tm: 'draiz', fech: 1, cav: 1, alt: 8.5, ent: [0, 69], ch: [0, -64, 'raizm'],
    sh: [[0, 66, 9], [0, 66, -24, 44, 4.2], [-26, 42, 13.5], [-26, 42, 12, 27, 4.2], [14, 26, 13], [14, 26, 42, 6, 4], [44, 4, 11.5], [14, 26, -12, -2, 4.4], [-14, -4, 14.5], [-14, -4, -46, 4, 3.4], [-48, 5, 9], [-14, -4, 14, -28, 4.4], [16, -30, 11], [16, -30, 0, -48, 4.8], [0, -64, 22.5]],
    G: [ge(-26, 42, 14, 26, .5, 4.2), ge(14, 26, -14, -4, .5, 4.4), ge(-14, -4, 16, -30, .56, 4.4), ge(16, -30, 0, -64, .36, 4.8), ge(-14, -4, -48, 5, .6, 3.4)],
    E: [{ t: 'luta', tx: 'Corte o mato da primeira câmara', cp: [['brota', -26, 42, 8, 5], ['cipoal', -26, 42, 8, 3], ['espora', -28, 46, 6, 2]], g: [0] },
      { t: 'quebra', tx: 'Estoure os 4 bulbos que bombeiam a seiva', k: 'bulbo', o: [[8, 32], [20, 18], [38, 8], [50, 0]], cp: [['lobot', 14, 26, 8, 3], ['cuspe', 44, 4, 6, 3], ['ourico', 44, 4, 6, 2]], g: [1] },
      { t: 'leva', tx: 'Leve a luz da flor até as 3 lâmpadas do fundo', ac: 'Acender a lâmpada', pega: 'Colher a luz', ob: 'lampada', src: [-14, 6], o: [[-25, -8], [-14, -15.5], [-3, -7]], T: 10, cp: [['casca', -14, -4, 8, 2], ['vespa', -14, -4, 9, 4]], g: [2] },
      { t: 'mini', tx: 'Vença o Jardineiro que não voltou', mini: [16, -31, 'jardi', 'O Jardineiro que Não Voltou'], cp: [['ossot', 16, -28, 7, 3], ['brota', 16, -30, 7, 3]], g: [3] },
      { t: 'chefe', tx: 'Arranque a Raiz-Mãe e traga a mesa de volta' }],
    seg: { o: [[-37, 49], [53, 10], [24.5, -36]], g: 4, bau: [-49, 5] } },
  ddrag: { n: 'Palácio Submerso do Dragão', tm: 'ddrag', liso: 1, mur: 1, alt: 5.5, fim: 1, ent: [0, 70], ch: [0, -58, 'ryumi'],
    sh: [q(0, 66, 9, 8), q(0, 54, 3.8, 6), q(0, 34, 22, 14), q(-25, 34, 6, 3.2), [-39, 34, 12], q(25, 34, 6, 3.2), [39, 34, 12], q(0, 16, 4, 8), [0, -4, 17.5], q(-24, -4, 9, 3.2), [-42, -4, 12.5], q(24, -4, 9, 3.2), [42, -4, 12.5], q(42, -20, 2.8, 6), [42, -32, 9], q(0, -26, 4.4, 8), [0, -56, 24]],
    G: [g(0, 15, PI, 4), g(0, -26, PI, 4.4), g(42, -20.5, PI, 2.8)],
    E: [{ t: 'luta', tx: 'Vença a guarda do salão das marés', cp: [['kappa', 0, 36, 10, 5], ['ashi', 0, 30, 10, 3]] },
      { t: 'gira', tx: 'Vire os 4 dragões para a pérola do salão', ac: 'Virar o dragão', ob: 'dragao', o: [[-39, 34], [39, 34], [-15, 26], [15, 42]], cp: [['onryo', -39, 34, 6, 3], ['kappa', 39, 34, 6, 4]], g: [0] },
      { t: 'placa', tx: 'Pise nas 4 conchas antes que a maré feche', ob: 'concha', o: [[0, 9], [13, -4], [0, -17], [-13, -4]], T: 7.5, cp: [['joro', 0, -4, 8, 2], ['kappa', 0, -4, 10, 3]] },
      { t: 'tumba', tx: 'Abra as 2 arcas do tesouro real', ac: 'Abrir a arca', ob: 'arcam', o: [[-46, -4], [46, -4]], k: ['oni', 'yukio'], cp: [['onryo', -42, -4, 6, 3], ['ashi', 42, -4, 6, 3]], g: [1] },
      { t: 'chefe', tx: 'Acorde Ryūmi, a Maré que Lembra' }],
    seg: { o: [[-20, 46], [47, 42], [-50, 3]], g: 2, bau: [42, -33] } },
  dobse: { n: 'Observatório Partido', tm: 'dobse', fim: 1, ent: [0, 69], ch: [0, -64, 'relog'],
    sh: [[0, 66, 9], [0, 66, 0, 40, 3], [0, 38, 13], [0, 38, -38, 16, 3], [-38, 14, 13], [0, 38, 38, 16, 3], [38, 14, 13], [-38, 14, 0, -20, 3], [38, 14, 0, -20, 3], [0, -20, 15], [38, 14, 62, -14, 2.6], [62, -14, 8.5], [0, -20, 0, -46, 3.8], [0, -62, 23]],
    G: [ge(0, 38, -38, 14, .5, 3), ge(0, 38, 38, 14, .5, 3), ge(-38, 14, 0, -20, .5, 3), ge(38, 14, 0, -20, .5, 3), ge(0, -20, 0, -62, .48, 3.8), ge(38, 14, 62, -14, .55, 2.6)],
    E: [{ t: 'luta', tx: 'Limpe o pátio dos relógios', cp: [['dron', 0, 38, 8, 5], ['auto', 0, 38, 7, 3]], g: [0] },
      { t: 'gira', tx: 'Alinhe as 4 lentes com a estrela partida', ac: 'Girar a lente', ob: 'lente', o: roda(-38, 14, 8, 4, .78), cp: [['espec', -38, 14, 7, 5], ['mago', -38, 14, 6, 2]], g: [1] },
      { t: 'seq', tx: 'Repita a constelação na ordem em que ela pisca', ac: 'Acender a estrela', ob: 'estrela', o: roda(38, 14, 8.5, 6), n: 5, cp: [['dron', 38, 14, 7, 4], ['cavo', 38, 14, 6, 3]], g: [2, 3] },
      { t: 'onda', tx: 'Segure a ponte até o telescópio acordar', o: [[0, -20]], ob: 'orbe', n: 3, k: [['dron', 6], ['auto', 5], ['golem', 3]], g: [4] },
      { t: 'chefe', tx: 'Pare o Relojoeiro das Estrelas' }],
    seg: { o: [[8, 47], [-49, 18], [10, -29]], g: 5, bau: [63, -15] } },
  dcolm: { n: 'Colmeia de Âmbar', tm: 'dcolm', fech: 1, liso: 1, alt: 7.5, fim: 1, ent: [0, 69], ch: [0, -52, 'rainh'],
    sh: [h(0, 67, 8.5), [0, 67, 0, 42, 3.4], h(0, 42, 11.5), [0, 42, -27, 42, 3.4], h(-27, 42, 11.5), [0, 42, 27, 42, 3.4], h(27, 42, 11.5), [0, 42, -13.5, 18.6, 3.4], h(-13.5, 18.6, 11.5), [0, 42, 13.5, 18.6, 3.4], h(13.5, 18.6, 11.5), [-13.5, 18.6, -27, -4.8, 3.4], h(-27, -4.8, 11.5), [-13.5, 18.6, 0, -4.8, 3.4], [13.5, 18.6, 0, -4.8, 3.4], h(0, -4.8, 11.5), [13.5, 18.6, 27, -4.8, 3.4], h(27, -4.8, 11.5), [27, -4.8, 53, -4.8, 2.8], h(53, -4.8, 9), [0, -4.8, 0, -36, 4.2], h(0, -50, 22)],
    G: [ge(0, 42, -13.5, 18.6, .5, 3.4), ge(0, 42, 13.5, 18.6, .5, 3.4), ge(-13.5, 18.6, -27, -4.8, .5, 3.4), ge(-13.5, 18.6, 0, -4.8, .5, 3.4), ge(13.5, 18.6, 0, -4.8, .5, 3.4), ge(13.5, 18.6, 27, -4.8, .5, 3.4), g(0, -22, PI, 4.2), g(41, -4.8, PI / 2, 2.8)],
    E: [{ t: 'luta', tx: 'Passe pelas operárias da entrada', cp: [['abelh', 0, 42, 7, 6], ['areia', 0, 42, 7, 3]] },
      { t: 'quebra', tx: 'Quebre os 4 tampões de âmbar', k: 'cristal', o: [[-32, 47], [-24, 37], [32, 47], [24, 37]], cp: [['abelh', -27, 42, 7, 5], ['naja', 27, 42, 7, 4]], g: [0, 1] },
      { t: 'placa', tx: 'Afunde os 4 favos ao mesmo tempo', ob: 'favo', o: [[-19, 24], [-8, 13], [19, 24], [8, 13]], T: 8, cp: [['abelh', -13.5, 18.6, 7, 4], ['golem', 13.5, 18.6, 5, 2]], g: [2, 3, 4, 5] },
      { t: 'leva', tx: 'Leve a geleia real até as 3 larvas adormecidas', ac: 'Alimentar a larva', pega: 'Pegar a geleia real', ob: 'larva', src: [0, -4.8], o: [[-31, -4.8], [31, -10], [31, 1]], T: 13, cp: [['abelh', -27, -4.8, 6, 4], ['abelh', 27, -4.8, 6, 4]] },
      { t: 'mini', tx: 'Vença a Zangada', mini: [0, -6, 'abelh', 'A Zangada'], cp: [['abelh', 0, -4, 7, 4]], g: [6] },
      { t: 'chefe', tx: 'Curve-se, ou não, diante da Rainha de Âmbar' }],
    seg: { o: [[-35, 34], [22, 25], [-35, -11]], g: 7, bau: [54, -4.8] } },
  dcirc: { n: 'Carnaval Esquecido', tm: 'dcirc', liso: 1, mur: 1, alt: 5, fim: 1, ent: [0, 70], ch: [0, -56, 'risad'],
    sh: [q(0, 66, 10, 8), q(0, 44, 7, 16), q(-14, 44, 9, 3), [-32, 44, 13], q(14, 44, 9, 3), [32, 44, 13], q(0, 27, 4, 5), [0, 10, 17.5], q(-24, 8, 9, 3), [-40, 8, 11.5], q(24, 8, 9, 3), [40, 8, 11.5], q(-40, -8, 2.6, 6), [-40, -20, 8.5], q(0, -14, 4.4, 9), [0, -48, 26]],
    G: [g(0, 26.5, PI, 4), g(0, -13, PI, 4.4), g(-40, -8, PI, 2.6)],
    E: [{ t: 'luta', tx: 'Atravesse a rua das barracas', cp: [['karakasa', 0, 46, 9, 4], ['chochin', 0, 40, 9, 3]] },
      { t: 'seq', tx: 'Toque os tambores na ordem do palhaço', ac: 'Bater no tambor', ob: 'tambor', o: roda(-32, 44, 7.5, 5), n: 5, cp: [['karakasa', -32, 44, 7, 4], ['kamai', -32, 44, 6, 2]] },
      { t: 'luzes', tx: 'Acenda as 6 lâmpadas da roleta. Cada uma mexe com as vizinhas', ac: 'Tocar a lâmpada', ob: 'bulbol', alvo: 1, o: roda(32, 44, 8, 6), cp: [['chochin', 32, 44, 7, 4], ['auto', 32, 44, 6, 2]], g: [0] },
      { t: 'onda', tx: 'O show começou: aguente os três atos', o: [[0, 10]], ob: 'picadeiro', n: 3, k: [['karakasa', 6], ['kamai', 5], ['chochin', 6]] },
      { t: 'mini', tx: 'Encontre o Domador sem Leão', mini: [40, 8, 'espan', 'O Domador sem Leão'], cp: [['kamai', -40, 8, 6, 3], ['auto', -40, 8, 6, 3], ['chochin', 40, 8, 6, 2]], g: [1] },
      { t: 'chefe', tx: 'Suba no picadeiro com Mestre Risada' }],
    seg: { o: [[-41, 53], [41, 35], [48, 15]], g: 2, bau: [-40, -21] } },
};
DGK.forEach((k, i) => { const A = DAREAS[k]; A.x = DX + i * DPASSO; A.z = 0; A.dg = 1; A.sem = 101 + i; A.cp = []; A.ab = 0; for (const s of A.sh) if (s[5] === 'r' && Math.min(s[2], s[3]) < 5.5) s[s[2] < s[3] ? 2 + 1 : 2] += 1.7; if (A.fech) A.mur = 1; if (!A.mur) A.ponte = 1; });
SNK.forEach((k, i) => { const A = DAREAS[k] = planta(k, i); A.x = DX + (DGK.length + i) * DPASSO; A.z = 0; A.dg = 1; A.mur = 1; A.sem = 201 + i; A.cp = []; A.ab = 0; });
export const DLV = { dfund: [14, 16], dgelo: [23, 26], dbibl: [33, 36], dcate: [44, 47], dcrip: [49, 51], draiz: [15, 18], ddrag: [50, 54], dobse: [50, 54], dcolm: [50, 54], dcirc: [50, 54] };
// Nível fixo de cada dificuldade: o Médio leva do meio ao fim do jogo, o Difícil é sempre do 90 para cima. O chefe fica 2 acima no Médio e 1 no Difícil
export const DNV = { dfund: [40, 90], draiz: [43, 91], dgelo: [48, 92], dbibl: [54, 93], dcate: [60, 94], dcrip: [64, 95], ddrag: [68, 96], dobse: [71, 97], dcolm: [74, 98], dcirc: [77, 98] };
export const dgNivel = (k, d) => d ? [DNV[k][d - 1], DNV[k][d - 1] + (d > 1 ? 1 : 2)] : DLV[k];
export const DIF = [{ n: 'Normal', c: '#8fe07a', hp: 1, at: 1, md: 0, f: 2, d: 'O caminho da história.' }, { n: 'Médio', c: '#ffc85a', hp: 1.5, at: 1.25, md: 1, f: 4, d: 'Bem acima da história. Um perigo.' }, { n: 'Difícil', c: '#ff6a5a', hp: 2.1, at: 1.38, md: 3, f: 7, d: 'Do nível 90 para cima. Três perigos.' }];
export const DMODS = ['vida', 'dano', 'veloz', 'duro', 'estouro', 'brasa', 'geada', 'sede'];
// vida e dano de chefe por nível: a mesma curva dos chefes das masmorras antigas
export const vidaB = lv => 28500 * Math.pow(lv / 20, 1.85) * cedoV(lv) * linha(LBV, lv), danoB = lv => 130 * Math.pow(lv / 20, 1.25) * cedoF(lv) * linha(LB, lv);
// tm: tema das peças · u: únicos que só saem dali [a partir do Médio, só no Difícil] · ti: título do Difícil · fi: ficha
export const DPREMIO = {
  dfund: { fi: 'fiFund', fn: 'Rebite da Fundição', c: '#ff9a4a', u: ['visorfund', 'botasancora'], ti: 'Quem Fechou as Válvulas', tx: 'Uma fundição inteira afundou no brejo numa noite só. As máquinas não souberam que era para parar.' },
  dgelo: { fi: 'fiGelo', fn: 'Lasca Cantante', c: '#8fe8ff', u: ['diapasao', 'mantovoz'], ti: 'Ouvido Absoluto', tx: 'O gelo aqui guardou a última canção de uma aldeia. Ela ainda está sendo cantada.' },
  dbibl: { fi: 'fiBibl', fn: 'Página Chamuscada', c: '#ffb06a', u: ['oculosbib', 'capamargem'], ti: 'Multa em Dia', tx: 'O fogo começou na seção dos finais felizes. Ninguém achou o livro que faltava.' },
  dcate: { fi: 'fiCate', fn: 'Caco de Vitral', c: '#c59bff', u: ['badalo', 'solavitral'], ti: 'Último da Missa', tx: 'Foi erguida do avesso, do lado de dentro do Véu. Os sinos tocam antes de alguém puxar a corda.' },
  dcrip: { fi: 'fiCrip', fn: 'Cera sem Nome', c: '#ffd97a', u: ['coroacera', 'velavel'], ti: 'Lembrado por Mil', tx: 'Cada lanterna é alguém que entrou no Véu atrás do rei. O Velador conta todas, toda noite.' },
  draiz: { fi: 'fiRaiz', fn: 'Lasca de Raiz-Mãe', c: '#9fe05a', u: ['cascamae', 'passoraiz'], ti: 'Mão Verde', tx: 'Embaixo do pântano, a primeira raiz abraçou uma mesa de pedra e não soltou mais.' },
  ddrag: { fi: 'fiDrag', fn: 'Escama de Maré', c: '#5fe0d0', u: ['perolamare', 'elmoryu'], ti: 'Amigo da Maré', tx: 'O mar entrou no palácio e pediu licença. O dragão disse que sim, e nunca mais saiu.' },
  dobse: { fi: 'fiObse', fn: 'Ponteiro Estelar', c: '#ffe08a', u: ['astrolabio', 'botasorbita'], ti: 'Atrasou a Meia-noite', tx: 'Quiseram consertar uma estrela. Desmontaram. Sobraram peças.' },
  dcolm: { fi: 'fiColm', fn: 'Gota de Âmbar', c: '#ffb02a', u: ['coroamel', 'peitofavo'], ti: 'Persona Non Grata na Colmeia', tx: 'Debaixo das dunas, um zumbido de mil anos. Ela já sabia que você vinha.' },
  dcirc: { fi: 'fiCirc', fn: 'Ingresso Rasgado', c: '#ff7a9a', u: ['cartolar', 'narizv'], ti: 'Respeitável Público', tx: 'O circo chegou, a cidade foi embora. O show continua, porque ninguém disse que acabou.' },
};
export const DFICHAS = Object.fromEntries(DGK.map(k => { const P = DPREMIO[k]; return [P.fi, { n: P.fn, c: P.c, o: DAREAS[k].n + '. Troque na porta da dungeon por peças de lá.' }]; }));
// Troca de fichas, na porta: [o que é, custo, dificuldade que precisa ter vencido]
export const DLOJA = [{ k: 'ep', n: 'Peça épica da dungeon', c: 10, d: 0 }, { k: 'le', n: 'Peça lendária da dungeon', c: 24, d: 1 }, { k: 'u0', n: 'Único', c: 40, d: 1 }, { k: 'u1', n: 'Único', c: 60, d: 2 }];
export const limpaDg = o => { const r = {}; if (o && typeof o === 'object') for (const k of DGK) if (Array.isArray(o[k])) r[k] = [(o[k][0] | 0) & 7, Math.max(0, Math.min(9999, o[k][1] | 0))]; return r; };
export const dgFez = (v, k) => (v.dg && v.dg[k] && v.dg[k][0]) || 0;
export const dgPode = (v, k, d) => d === 0 || !!(dgFez(v, k) & 1 << d - 1);
// distância até a beirada de sala reta ou de seis lados
export const sdF = (s, x, z) => { const dx = Math.abs(x - s[0]), dz = Math.abs(z - s[1]); if (s[5] === 'h') return s[2] - Math.max(dx, dx * .5 + dz * .866); const a = s[2] - dx, b = s[3] - dz; return a > 0 && b > 0 ? Math.min(a, b) : -hyp(Math.min(a, 0), Math.min(b, 0)); };
// segura quem encosta em portão fechado
export function trancaDg(A, p, r) { if (A.G) for (let i = 0; i < A.G.length; i++) { if (A.ab >> i & 1) continue; const [gx, gz, a, w] = A.G[i], dx = p.x - A.x - gx, dz = p.z - A.z - gz, u = dx * S(a) + dz * K(a), v = dx * K(a) - dz * S(a), m = .7 + r; if (Math.abs(v) < w + 1 && Math.abs(u) < m) { const s = u < 0 ? -m : m; p.x += S(a) * (s - u); p.z += K(a) * (s - u); } } return p; }
export const DMOBS = (mv => ({
  abelh: mv({ n: 'Operária de Âmbar', hp: 96, at: 17, sp: 4.2, r: .5, xp: 40, g: 20, c: '#ffb02a', c2: '#5a2f14', dist: 4, mv: ['ab_ferrao', 'ab_rasante'], dr: ['ambar', .5], w: 'gelo', d: 'Trabalha desde antes de existir folga.' }),
  escaf: mv({ n: 'Escafandro, o Fundidor', hp: 28500, at: 130, sp: 2, r: 1.9, xp: 22, g: 900, c: '#e0914a', c2: '#2f6a70', boss: true, chef: 1, pes: 1, mv: ['soco', 'esmaga', 'vaporada'], df: .1, dr: ['ferro', 1], w: 'raio', fases: [{ hp: .7, f: 'Ele abre os respiros. A água da sala começa a ferver.', mv: ['onda3', 'rajada'], ek: 'valv', esc: 3, dica: 'Quebre as 3 válvulas para tirar a pressão do Escafandro!' }, { hp: .36, f: '"O turno não acabou."', mv: ['terremoto'], k: 'chal', n: 3 }], d: 'Desceu para consertar um vazamento. O vazamento era o brejo inteiro.' }),
  vozg: mv({ n: 'A Voz do Gelo', hp: 28500, at: 130, sp: 3, r: 1.3, xp: 22, g: 1100, c: '#bff2ff', c2: '#4a7fd0', boss: true, chef: 1, mv: ['toque', 'laminas', 'sopro_g'], dr: ['gelo', 1], w: 'fogo', fases: [{ hp: .72, f: 'A gruta inteira canta junto. Está um pouco desafinada.', mv: ['nevasca'], k: 'lobo', n: 3 }, { hp: .4, f: 'Ela segura uma nota só. O teto não aguenta.', mv: ['avalanche', 'passo_r'], ek: 'cristal', esc: 3, dica: 'Quebre os 3 cristais que sustentam a nota!' }], d: 'Cantava para os filhos dormirem. A avalanche também dormiu ouvindo.' }),
  bibli: mv({ n: 'O Bibliotecário', hp: 28500, at: 130, sp: 2.8, r: 1.4, xp: 23, g: 1500, c: '#ff9a5a', c2: '#3a1c2a', boss: true, chef: 1, mv: ['sombra', 'circulo', 'laminas'], dr: ['tinta', 1], w: 'gelo', fases: [{ hp: .7, f: '"Silêncio. SILÊNCIO!"', mv: ['magma', 'passo_r'], k: 'mago', n: 2 }, { hp: .36, f: 'Os livros abrem todos na mesma página.', mv: ['meteoros', 'aneis'], k: 'magma', n: 3 }], d: 'Faltava devolver um livro. Ele está esperando há trezentos anos, com a multa anotada.' }),
  regen: mv({ n: 'O Regente da Última Missa', hp: 28500, at: 130, sp: 3, r: 1.5, xp: 26, g: 2200, c: '#e8bf5a', c2: '#4a2f8a', boss: true, chef: 1, mv: ['tres', 'laminas', 'passo_r'], dr: ['cristal', 1], w: 'raio', fases: [{ hp: .74, f: 'Os sinos respondem ao braço dele.', mv: ['aneis', 'eclipse'], k: 'espec', n: 3 }, { hp: .42, f: '"Todos de pé."', mv: ['meteoros', 'gira'], k: 'cavo', n: 2 }], d: 'Regia um coro de mil vozes. Quando elas pararam, ele virou a página.' }),
  veloz: mv({ n: 'O Velador', hp: 28500, at: 130, sp: 2.9, r: 1.5, xp: 28, g: 2600, c: '#ffd97a', c2: '#4a3a5a', boss: true, chef: 1, mv: ['corte', 'gira', 'investida'], dr: ['coroa', 1], w: 'luz', fases: [{ hp: .75, f: '"Novecentas e noventa e nove..."', mv: ['laminas'], k: 'esq_g', n: 4 }, { hp: .48, f: 'As lanternas baixam. Ele conta com o dedo quem está faltando.', mv: ['eclipse', 'terremoto'] }, { hp: .22, f: '"...mil. Era você."', mv: ['meteoros'], k: 'cavo', n: 2 }], d: 'Prometeu não deixar nenhuma apagar. Esqueceu de contar a própria.' }),
  raizm: mv({ n: 'Raiz-Mãe, a que Não Solta', ab: 1, hp: 28500, at: 130, sp: 1.5, r: 2.1, xp: 24, g: 1200, c: '#7a4a5a', c2: '#9fe05a', boss: true, chef: 1, pes: 1, mv: ['ab_tronco', 'ab_raizes', 'ab_pedra'], dr: ['fibra', 1], w: 'fogo', fases: [{ hp: .72, f: 'O chão inteiro é a mão dela.', mv: ['ab_espinhos', 'ab_puxao'], k: 'brota', n: 4 }, { hp: .4, f: 'A mesa de pedra aparece entre as raízes. Ela aperta mais.', mv: ['ab_raizes5', 'ab_bafo'], ek: 'bulbo', esc: 3, dica: 'Estoure os 3 bulbos para ela soltar a mesa!' }], d: 'A semente cresceu para baixo e achou uma mesa posta. Está esperando servirem.' }),
  ryumi: mv({ n: 'Ryūmi, a Maré que Lembra', hp: 28500, at: 130, sp: 3, r: 1.9, xp: 30, g: 3200, c: '#4fd0c0', c2: '#1c4a8a', boss: true, chef: 1, mv: ['bote', 'jato', 'veneno8'], dr: ['alga', 1], w: 'raio', fases: [{ hp: .74, f: 'A cúpula de água desce um palmo.', mv: ['laminas', 'onda3'], k: 'kappa', n: 3 }, { hp: .4, f: '"Eu lembro de cada barco."', mv: ['nevasca', 'aneis'], k: 'onryo', n: 2 }], d: 'Guarda no fundo tudo o que o mar pegou emprestado.' }),
  relog: mv({ n: 'O Relojoeiro das Estrelas', hp: 28500, at: 130, sp: 2.8, r: 1.6, xp: 30, g: 3200, c: '#ffe08a', c2: '#2a3a7a', boss: true, chef: 1, df: .1, mv: ['corte', 'serra3', 'laminas'], dr: ['nucleo', 1], w: 'gelo', fases: [{ hp: .74, f: 'Os ponteiros giram para trás.', mv: ['meteoros', 'passo_r'], k: 'dron', n: 4 }, { hp: .4, f: '"Falta uma peça. Falta sempre uma peça."', mv: ['aneis', 'trovoada'], ek: 'valv', esc: 4, dica: 'Quebre os 4 pesos do relógio!' }], d: 'Consertava estrelas por encomenda. A última ainda está na bancada.' }),
  rainh: mv({ n: 'Rainha de Âmbar', hp: 28500, at: 130, sp: 3, r: 1.8, xp: 30, g: 3200, c: '#ffb02a', c2: '#5a2f14', boss: true, chef: 1, mv: ['ab_ferrao', 'ab_leque', 'rajada'], dr: ['ambar', 1], w: 'gelo', fases: [{ hp: .74, f: 'A colmeia inteira prende o fôlego. Depois zumbe.', mv: ['ab_chuva', 'ab_rasante'], k: 'abelh', n: 4 }, { hp: .4, f: 'O mel escorre das paredes. Ela não gosta de desperdício.', mv: ['ab_anel', 'trovoada'], ek: 'cristal', esc: 4, dica: 'Quebre os 4 favos que alimentam a Rainha!' }], d: 'Governa sem levantar a voz. O zumbido já é a voz.' }),
  risad: mv({ n: 'Mestre Risada', hp: 28500, at: 130, sp: 3.4, r: 1.3, xp: 30, g: 3200, c: '#ff5a7a', c2: '#4a2a7a', boss: true, chef: 1, mv: ['ab_foice3', 'ab_corvos', 'passo_r'], dr: ['fibra', 1], w: 'fogo', fases: [{ hp: .75, f: '"Respeitável público! O próximo número é você!"', mv: ['ab_gira', 'fatuo'], k: 'karakasa', n: 4 }, { hp: .45, f: 'As luzes piscam. Agora são dois aplausos, e só um público.', mv: ['trovoada', 'meteoros'], k: 'chochin', n: 3 }, { hp: .2, f: '"Bis! BIS!"', mv: ['aneis'] }], d: 'Ri de tudo desde a noite em que ninguém riu.' }),
  ...SMOBS,
}))(o => ({ b: 'mv', ...o }));
// Portas no mundo. mt: além da história, passo da trilha do pântano. x e z são conferidos nos testes
export const DPORTAS = { dfund: { x: -178, z: 34, q: 13 }, dgelo: { x: -92, z: -146, q: 19 }, dbibl: { x: 160, z: -140, q: 25 }, dcate: { x: -34, z: -196, q: 33 }, dcrip: { x: -60, z: -62, q: 37 }, draiz: { ...RACHA, q: 12, mt: 4 }, ddrag: { x: 6060, z: 860, q: 38 }, dobse: { x: 100, z: -96, q: 38 }, dcolm: { x: 262, z: 14, q: 38 }, dcirc: { x: -120, z: 176, q: 38 } };
for (const k in DPORTAS) DPORTAS[k].dg = 1;
DPORTAS.sant1 = { ...SIPORTA, q: 0, dg: 1, sn: 1 };
export const HIST = ['dfund', 'dgelo', 'dbibl', 'dcate', 'dcrip', 'draiz'];
