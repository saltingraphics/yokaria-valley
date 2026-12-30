// Catálogo da loja de cosméticos. O servidor lê este mesmo arquivo: preço e nome só mudam aqui. Nada daqui dá força.
// tr = traje: dá as seis peças, que podem ser usadas juntas ou separadas. el = só elmo, com animação (desenho em elmosvivos.js). ra = rastro ao andar. pr = preço em Lúmens (0 é presente). rs = também à venda em dinheiro, em centavos (200 = R$ 2,00)
export const VITRINE = {
  ljcereja: { t: 'tr', n: 'Cerejeira da Meia-Noite', d: 'Pétalas rosa sobre tecido azul da noite.', pr: 900, c: '#ff9ec4' },
  ljcorsa: { t: 'tr', n: 'Corsário Celeste', d: 'Azul de mar aberto com botões de ouro.', pr: 900, c: '#7fe0ff' },
  ljimper: { t: 'tr', n: 'Imperador Carmim', d: 'Vermelho de cerimônia. Modéstia não incluída.', pr: 1200, c: '#ff6a5a' },
  ljcometa: { t: 'tr', n: 'Estrela Cadente', d: 'Céu escuro costurado com luz de cometa.', pr: 1200, c: '#fff3a0' },
  ljraposa: { t: 'tr', n: 'Raposa de Neve', d: 'Branco macio com pontas cor de brasa.', pr: 1200, c: '#8fe8ff' },
  ljcristal: { t: 'tr', n: 'Jardim de Cristal', d: 'Verde profundo que floresce em pedra.', pr: 900, c: '#8affdc' },
  ljebrasa: { t: 'el', an: 1, n: 'Coroa da Fornalha', d: 'O fogo sobe e desce sozinho. Não chegue perto de feno.', pr: 1500, c: '#ff8a3a' },
  ljeasas: { t: 'el', an: 1, n: 'Asas da Alvorada', d: 'Batem de tempos em tempos. Voar continua não incluído.', pr: 1500, c: '#ffe48a' },
  ljeorbita: { t: 'el', an: 1, n: 'Coroa Planetária', d: 'Três planetas giram em volta da sua cabeça.', pr: 1800, c: '#8fa8ff' },
  ljekitsu: { t: 'el', an: 1, n: 'Festival da Raposa', d: 'As orelhas escutam tudo e os foguinhos seguem você.', pr: 1500, c: '#ff9a4a' },
  ljevapor: { t: 'el', an: 1, n: 'Cartola a Vapor', d: 'Engrenagens, chaminé e uma tampa que não para quieta.', pr: 1500, c: '#ffcf7a' },
  ljemedusa: { t: 'el', an: 1, n: 'Água-viva de Estimação', d: 'Respira, brilha e balança. Prometemos que não queima.', pr: 1800, c: '#c8a8ff' },
  // Só do passe de batalha (ps): não aparecem na loja e não têm preço. pc = quais peças o traje dá, sk = modelo especial
  ljmico: { t: 'tr', ps: 1, an: 1, pc: ['elmo', 'peito', 'botas'], sk: 'mico', n: 'Miconídeo, Réquiem em Flor', d: 'Caveira, micélio e esporos vivos. O prêmio de quem foi até o fim.', c: '#91e6ff' },
  ljnoite: { t: 'tr', ps: 1, n: 'Noite dos Esporos', d: 'Roxo de caverna com pontos que brilham.', c: '#c98bff' },
  ljmusgo: { t: 'tr', ps: 1, n: 'Guardião do Musgo', d: 'Verde de pedra antiga, macio e um pouco úmido.', c: '#a8e07a' },
  ljefungo: { t: 'el', ps: 1, an: 1, n: 'Chapéu de Cogumelo', d: 'Três cogumelinhos moram nele e pulam quando querem.', c: '#e07ac8' },
  ljeborbo: { t: 'el', ps: 1, an: 1, n: 'Coroa das Borboletas', d: 'Flores no aro e três borboletas que não largam você.', c: '#8fe0ff' },
  raesporo: { t: 'ra', ps: 1, n: 'Esporos', d: 'Uma nuvem que brilha e fica para trás.', c: '#c98bff' },
  ravaga: { t: 'ra', ps: 1, n: 'Vaga-lumes', d: 'Luzinhas verdes que sobem devagar.', c: '#d8ff7a' },
  racoro: { t: 'ra', ps: 1, n: 'Coroa de luz', d: 'Faíscas azuis e douradas a cada passo.', c: '#91e6ff' },
  rafolhas: { t: 'ra', n: 'Folhas ao vento', d: 'Um presente da loja para você experimentar.', pr: 0, c: '#9be36a' },
  rapetala: { t: 'ra', n: 'Pétalas', d: 'A primavera anda atrás de você.', pr: 350, c: '#ff9ec4' },
  raestrela: { t: 'ra', n: 'Poeira de estrela', d: 'Brilhos dourados a cada passo.', pr: 500, c: '#ffe27a' },
  rabolha: { t: 'ra', n: 'Bolhas', d: 'Leves, redondas e sem utilidade nenhuma.', pr: 350, c: '#a6f0ff' },
};
// Pacotes de Lúmens, a única coisa vendida em dinheiro. rs é o preço em centavos, lu quanto cai na conta e mais quanto disso é bônus. 100 Lúmens valem R$ 1,00
export const PACOTES = {
  lu500: { n: 'Punhado', lu: 500, mais: 0, rs: 500 },
  lu1100: { n: 'Bolsa', lu: 1100, mais: 100, rs: 1000 },
  lu2400: { n: 'Cofre', lu: 2400, mais: 400, rs: 2000 },
  lu6500: { n: 'Tesouro do Véu', lu: 6500, mais: 1500, rs: 5000 },
};
export const pacote = k => typeof k === 'string' && Object.hasOwn(PACOTES, k) ? PACOTES[k] : null;
const tem = k => typeof k === 'string' && Object.hasOwn(VITRINE, k);
export const item = k => tem(k) ? VITRINE[k] : null;
// O que o herói está usando da loja. "pode" confere a posse quando se sabe dela
// Guarda um item por espaço: as seis peças e o rastro
export const PECAS = ['arma', 'elmo', 'peito', 'botas', 'amuleto', 'luvas'], ESPACOS = [...PECAS, 'ra'];
// Regra do João: a skin é da conta e serve em todos os personagens dela. Só a peça ARMA pode ser restrita: ar = tipos que servem, pela classe ('arco') ou pela arma ('marreta').
// Quem não usa aquela arma veste o resto do conjunto e fica com a própria arma. Sem "ar", serve em qualquer arma
export const serveArma = (k, v) => { const L = VITRINE[k].ar; const w = v?.eq?.arma?.w; if (v && (w === 'adaga' || w === 'guerra' || w === 'paraf')) return !!L && (L.includes(w) || w === 'paraf' && L.includes('weld')); return !L || !v || L.includes(v.cls) || L.includes(w); };
export const pecasDe = (k, v) => { const L = VITRINE[k].pc || PECAS; return serveArma(k, v) ? L : L.filter(s => s !== 'arma'); };
export const cosDe = v => { const o = limpaCos(v.cos); if (o.arma && !serveArma(o.arma, v)) delete o.arma; return o; };
export const cabeEm = (s, k) => { const t = tem(k) && VITRINE[k].t; return s === 'ra' ? t === 'ra' : s === 'tr' ? t === 'tr' : PECAS.includes(s) && (t === 'tr' && pecasDe(k).includes(s) || t === 'el' && s === 'elmo'); };
export const limpaCos = (c, pode) => { const o = {}; for (const s of ESPACOS) { const k = c && typeof c === 'object' ? c[s] : ''; if (cabeEm(s, k) && (!pode || pode(k))) o[s] = k; } return o; };
// Veste k no espaço s ('tr' são as seis peças). Sem k, tira
export const vesteCos = (c, s, k, v) => { const o = { ...c }; for (const p of s === 'tr' ? PECAS : [s]) if (k && (s !== 'tr' || pecasDe(k, v).includes(p)) && (p !== 'arma' || serveArma(k, v))) o[p] = k; else delete o[p]; return limpaCos(o); };
// O traje que está vestido inteiro, ou ''
export const trajeInteiro = (c, v) => { const k = c.peito; return tem(k) && VITRINE[k].t === 'tr' && PECAS.every(p => pecasDe(k, v).includes(p) ? c[p] === k : !c[p]) ? k : ''; };
// Como a peça k viaja na rede: tema.raridade.arma.modelo
export const vesteItem = (k, s, w) => k + '.' + (s === 'arma' ? 3 : 4) + (w || VITRINE[k].sk ? '.' + (w || '') : '') + (VITRINE[k].sk ? '.' + VITRINE[k].sk : '');
export const trajeEm = e => [...new Set(String(e || '').match(/\blj[a-z]+/g) || [])];
