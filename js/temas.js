// Aparência de cada peça de equipamento: o fim do nome do item diz de onde ele veio, e isso define cor, material e formato.
// a principal · b clara · d escura · o metal/acabamento · g brilho · f família de formato
import { UNICOS } from './unicos.js'; import { cosDe, vesteItem } from './vitrine.js';
const T = (n, s, a, b, d, o, g, f) => ({ n, s, a, b, d, o, g, f });
export const TEMAS = {
  // dungeons
  dfund: T('da Fundição', 'da Fundição Afundada', '#6a4a3a', '#e8a868', '#2a3438', '#c98a4a', '#ff9a4a', 'forja'), dgelo: T('Cantante', 'do Gelo Cantante', '#4f8ac0', '#e6fbff', '#24427a', '#a8e8f8', '#8ff4ff', 'gelo'), dbibl: T('da Biblioteca', 'da Biblioteca Queimada', '#5a2a34', '#f0d8a8', '#2a1620', '#c8923a', '#ff9a4a', 'chama'),
  dcate: T('da Catedral', 'da Catedral do Véu', '#3a2a6a', '#f2e2ff', '#1c1438', '#e0b85a', '#c58bff', 'lua'), dcrip: T('das Mil Lanternas', 'da Cripta das Mil Lanternas', '#4a4250', '#ffe8b8', '#241e2c', '#d8a44a', '#ffd07a', 'coroa'), draiz: T('da Raiz-Mãe', 'da Raiz-Mãe', '#4a3a34', '#c8e88a', '#2a2430', '#8a6a4a', '#a8ff6a', 'galho'),
  ddrag: T('da Maré', 'do Palácio Submerso', '#1f7a8a', '#d8fff4', '#123a5a', '#e8c06a', '#6ffff0', 'gota'), dobse: T('do Observatório', 'do Observatório Partido', '#2c3a78', '#fff0c0', '#141c40', '#d8a84a', '#ffe68a', 'estrela'), dcolm: T('da Colmeia', 'da Colmeia de Âmbar', '#d8861a', '#ffe69a', '#4a2410', '#ffb83a', '#ffc84a', 'cristal'), dcirc: T('do Carnaval', 'do Carnaval Esquecido', '#c8304a', '#fff0d8', '#3a1c4a', '#f0b83a', '#ff8ab0', 'pano'),
  yokaria: T('de Yokaria', 'do Vale de Yokaria', '#b8404a', '#ffe6c0', '#3a2440', '#e8b04a', '#ffb45a', 'lua'),
  simples: T('Simples', 'Simples', '#b58a5e', '#e2c79a', '#6a4a34', '#a8a29a', '', 'pano'), viajante: T('do Viajante', 'do Viajante', '#7f9a6a', '#d9cfa0', '#4a4a34', '#b48a4a', '', 'capuz'), vila: T('da Vila', 'da Vila', '#c9695a', '#ffe2b8', '#7a3a3c', '#c9a24a', '', 'pano'),
  polido: T('Polido', 'Polido', '#8f9bb0', '#e6edf7', '#4f5a70', '#d9dfe8', '', 'placa'), campina: T('da Campina', 'da Campina', '#5fae4a', '#d9f0a0', '#2f6b3c', '#e0b84a', '#c8ff8a', 'folha'), orvalho: T('do Orvalho', 'do Orvalho', '#4fa8d8', '#d8f6ff', '#2a5a9a', '#cfe6f2', '#8fe6ff', 'gota'),
  bosque: T('do Bosque', 'do Bosque', '#3f7a52', '#a9c97a', '#4a3324', '#a4693f', '#9dff8a', 'galho'), tempestade: T('da Tempestade', 'da Tempestade', '#5a5fc0', '#cfd4ff', '#2a2a5c', '#ffd84a', '#ffe96a', 'asa'), ruinas: T('das Ruínas', 'das Ruínas', '#8a9488', '#d4d9c6', '#4f5a55', '#4ad8c8', '#6ff0e0', 'pedra'),
  aurora: T('da Aurora', 'da Aurora', '#fff2dc', '#ffffff', '#e8a0b8', '#f2b83c', '#ffe08a', 'asa'), brasas: T('das Brasas Vivas', 'das Brasas Vivas', '#7a2a24', '#ff9a4a', '#2e1a1e', '#c8541a', '#ff7a2a', 'chama'), eclipse: T('do Eclipse', 'do Eclipse', '#2e2450', '#8a6ad8', '#140e28', '#c9b2ff', '#b07cff', 'lua'),
  glomund: T('de Glomund', 'de Glomund', '#3fbf8f', '#c8ffe0', '#1c6fa8', '#ffd04a', '#7dffc8', 'coroa'), veu: T('do Primeiro Véu', 'do Primeiro Véu', '#6a4ab0', '#f0dcff', '#2a1850', '#e8dff2', '#e0a8ff', 'cristal'), estrela: T('da Estrela Partida', 'da Estrela Partida', '#24407a', '#fff2b8', '#101c40', '#ffe08a', '#fff2a0', 'estrela'),
  ambar: T('de Âmbar', 'da Quimera de Âmbar', '#d9842a', '#ffe6a0', '#7a3420', '#ffb84a', '#ffc85a', 'fera'), geada: T('de Skarn', 'do Rei Troll', '#5f86b8', '#eaf7ff', '#2f4a78', '#e0b04a', '#8fe0ff', 'gelo'), forja: T('da Forja', 'da Forja Profunda', '#4a3a42', '#c8a0a0', '#241a20', '#ffb03a', '#ff6a1a', 'forja'), auberon: T('de Auberon', 'do Rei Esquecido', '#3a3354', '#e8dcff', '#5a1f3c', '#f2c94c', '#ffd97a', 'rei'),
};
const FIM = Object.entries(TEMAS).sort((a, b) => b[1].s.length - a[1].s.length);
// Trajes da loja (vitrine.js). Ficam escondidos das listas de sorteio: nunca caem de monstro nem saem da forja
for (const [k, t] of Object.entries({
  ljcereja: T('Cerejeira da Meia-Noite', '', '#2f2658', '#ff9ec4', '#171030', '#ffd0e0', '#ff7ab8', 'folha'), ljcorsa: T('Corsário Celeste', '', '#1f68a0', '#fff0d0', '#12243f', '#f2b84b', '#7fe0ff', 'gota'), ljimper: T('Imperador Carmim', '', '#a81f36', '#ffe0a8', '#3a0f1c', '#ffcf4a', '#ff6a5a', 'rei'),
  ljcometa: T('Estrela Cadente', '', '#343a9c', '#fff6c8', '#15163f', '#ffe27a', '#fff3a0', 'estrela'), ljraposa: T('Raposa de Neve', '', '#dfe9f6', '#ffffff', '#6f8fbc', '#f09a5a', '#8fe8ff', 'fera'), ljcristal: T('Jardim de Cristal', '', '#1f9a7a', '#e0fff2', '#0f3f3c', '#e8dff2', '#8affdc', 'cristal'),
  // os 10 conjuntos do Yoka Studio (conjuntos.js + trajes10.js): também só existem como conjunto
  tleao: T('de Leão de Aço', 'do Leão de Aço', '#acbed4', '#f4f8ff', '#223359', '#ffce70', '#418fff', '#placa', 'undefined'),
  ttorre: T('Astral', 'da Torre Astral', '#6731ac', '#e8d8ff', '#291751', '#ffca75', '#74ffff', '#estrela', 'undefined'),
  toeste: T('do Oeste', 'da Estrela do Oeste', '#bd673a', '#ffe0b0', '#4b2223', '#ffce76', '#49d9c1', '#pano', 'undefined'),
  tvela: T('Penado', 'da Alma Penada', '#266480', '#cffff6', '#132339', '#9aeedb', '#54ffe6', '#capuz', 'undefined'),
  tpinho: T('Ronin', 'do Pinheiro Negro', '#7f1932', '#ffd8c0', '#151626', '#dbac56', '#ff6950', '#lua', 'undefined'),
  tcoman: T('Escarlate', 'do Comando Escarlate', '#b31231', '#ffe0c8', '#17142a', '#ffcd72', '#25bd8d', '#rei', 'undefined'),
  tforja: T('Vulcânico', 'da Forja Partida', '#681d2a', '#ffb080', '#271932', '#bf7846', '#ff670f', '#forja', 'undefined'),
  trosa: T('Silvestre', 'da Rosa Silvestre', '#3b936f', '#ffe3f0', '#1e4952', '#ffe3aa', '#ff8db6', '#folha', 'undefined'),
  tmarf: T('de Marfim', 'do Clã do Marfim', '#995134', '#ffe1ad', '#37263e', '#ffe1ad', '#51d4e2', '#fera', 'undefined'),
  tsol: T('do Sol', 'da Sacerdotisa do Sol', '#127784', '#ffeec0', '#0c2546', '#ffcd72', '#69ffe1', '#coroa', 'undefined'),
  ljmico: T('Miconídeo', '', '#9851cf', '#fff2c9', '#321b53', '#ffdf55', '#91e6ff', 'folha'), ljnoite: T('Noite dos Esporos', '', '#4a2a7a', '#e8c8ff', '#1e1238', '#d8a0ff', '#d88aff', 'lua'), ljmusgo: T('Guardião do Musgo', '', '#4a7a3a', '#dcf0b0', '#2c3a2c', '#c8a45a', '#b8ff7a', 'galho'),
})) Object.defineProperty(TEMAS, k, { value: t, enumerable: false });
export const temaDe = it => { if (!it) return ''; if (it.tm && TEMAS[it.tm]) return it.tm; for (const [k, t] of FIM) if (it.n && it.n.endsWith(t.s)) return k; return 'simples'; };
export const vesteI = i => { const sk = i.uq && UNICOS[i.uq] && UNICOS[i.uq].sk || i.sk; return temaDe(i) + '.' + i.r + (i.w || sk ? '.' + (i.w || '') : '') + (sk ? '.' + sk : ''); };
// Resumo que viaja na rede: arma, elmo, peito, botas, amuleto como "tema.raridade"
export const vesteDe = v => { const c = cosDe(v); return ['arma', 'elmo', 'peito', 'botas', 'amuleto', 'luvas'].map(k => { const i = v.eq && v.eq[k], tr = c[k]; if (tr) return k === 'elmo' && v.elmo === 0 ? '' : vesteItem(tr, k, i && i.w); return i && !(k === 'elmo' && v.elmo === 0) ? vesteI(i) : ''; }).join(); };
