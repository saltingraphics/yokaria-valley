// Runas: cada peça do equipamento comanda uma tecla, e as runas encaixadas nela mudam o que a habilidade faz.
// Regra da casa: runa nenhuma troca a habilidade por outra. Ela apoia (e cobra por isso) ou leva a mesma habilidade mais longe (Técnica).
import { EST, est, classeDe, DUAS, temDuas } from './estilos.js'; import { skDe } from './data.js';
import { CLS, SERVO, tropa } from './data.js';
import { pedraDe } from './icons.js'; import { FARMA } from './balanco.js';
import { UNICOS } from './unicos.js';
// Qual tecla cada peça comanda. 0 a 3 são as habilidades, 4 a suprema, 5 o ataque básico.
export const LINK = { arma: [5, 4], elmo: [0], peito: [1], botas: [2], amuleto: [3], luvas: [] };
export const PIECE = ['elmo', 'peito', 'botas', 'amuleto', 'arma', 'arma'];
export const GRUPO = { pj: { n: 'Projétil', f: 'losango' }, ar: { n: 'Forma', f: 'circulo' }, el: { n: 'Elemento', f: 'hexagono' }, fo: { n: 'Força', f: 'escudo' }, vi: { n: 'Sustento', f: 'gota' }, ri: { n: 'Ritmo', f: 'circulo' }, co: { n: 'Conversão', f: 'hexagono' }, te: { n: 'Técnica', f: 'estrela' } };
// Graus: quanto mais forte, mais rara, mais cara de gravar e mais pesada de usar
export const GRAU = [null, { n: 'Comum', c: '#c9d1d6' }, { n: 'Rara', c: '#62b4ff' }, { n: 'Épica', c: '#c58bff' }, { n: 'Mítica', c: '#ffb547' }];
// O que cada habilidade é: a runa só entra onde faz sentido
export const TAGN = { proj: 'projéteis', area: 'área', dur: 'duração', corte: 'golpes corpo a corpo', cadeia: 'saltos entre alvos', efis: 'dano físico', efogo: 'dano de fogo', egelo: 'dano de gelo', eraio: 'dano de raio', evento: 'dano de vento', eluz: 'dano de luz', ealma: 'dano de alma' };
const TAG = {
  adaga: [['corte', 'area', 'gira'], ['area', 'dur'], ['proj', 'area'], ['corte', 'area'], ['corte', 'area'], ['corte', 'area']],
  guerra: [['corte', 'area', 'gira'], ['area', 'dur'], ['area', 'dur'], ['inv', 'dur', 'area'], ['area'], ['corte', 'area']],
  paraf: [['proj', 'area', 'dur', 'maq'], ['area', 'dur'], ['area', 'gira'], ['proj', 'area', 'dur', 'maq'], ['area', 'dur'], ['proj']],
  espada: [['corte', 'area'], ['corte', 'area', 'gira'], ['area', 'dur'], ['area'], ['area'], ['corte', 'area']],
  dread: [['corte', 'area'], ['dur'], ['corte', 'area'], ['area', 'dur'], ['area'], ['corte', 'area']],
  malog: [['area'], ['area'], ['area', 'dur'], ['area', 'dur'], ['area'], ['corte', 'area']],
  reaper: [['corte', 'area'], ['proj'], ['corte', 'area'], ['area', 'dur'], ['area'], ['corte', 'area']],
  weld: [['area'], ['inv', 'proj', 'area'], ['area', 'dur'], ['area', 'dur'], ['area', 'dur'], ['proj']],
  arco: [['proj', 'area'], ['proj', 'area'], ['area', 'dur'], ['area'], ['proj', 'area'], ['proj']],
  mago: [['proj', 'area'], ['area'], ['cadeia', 'area'], ['area', 'dur'], ['area', 'dur'], ['proj', 'area']],
  necro: [['proj'], ['inv', 'area'], ['area', 'dur'], ['area'], ['area', 'dur'], ['proj']],
  pist: [['proj', 'gira', 'area'], ['cadeia', 'area'], ['area'], ['area'], ['area'], ['proj']],
  bardo: [['proj', 'area'], ['area', 'dur'], ['proj', 'area'], ['area', 'dur'], ['area', 'dur'], ['proj']],
  eng: [['proj', 'area', 'dur', 'maq'], ['area', 'dur'], ['area', 'gira'], ['proj', 'area', 'dur', 'maq'], ['area', 'dur'], ['corte', 'area']],
};
// t grau · mp quanto multiplica a mana · mais/menos: as linhas da descrição · rq o que a habilidade precisa ter · nao onde não entra
const R = (n, c, ic, g, t, mp, d, mais, menos, m, f, o) => ({ n, c, ic, g, t, mp, d, mais, menos, m, f, ...o }), PJ = { rq: ['proj'] }, AR = { rq: ['area'] };
export const RUNES = {
  // ---------- projétil ----------
  garfo: R('Garfo', '#7df0b4', 'rGarfo', 'pj', 2, 1.3, 'Ao acertar, o projétil se divide em dois.', ['Projéteis se dividem em 2 no impacto'], ['Suporta com 15% menos dano', 'Cada parte causa 40% menos'], 'alga', M => { M.fork++; M.dm *= .85; }, PJ),
  retorno: R('Retorno', '#8fdcff', 'rRetorno', 'pj', 2, 1.3, 'No fim do caminho ou ao acertar, o projétil volta para você ferindo de novo.', ['Projéteis retornam e acertam na volta'], ['Suporta com 20% menos dano'], 'fibra', M => { M.ret = 1; M.dm *= .8; }, { rq: ['proj'], nao: ['maq'], sv: 0 }),
  multi: R('Legião', '#ffd97a', 'rMulti', 'pj', 3, 1.5, 'Dispara mais dois projéteis.', ['+2 projéteis'], ['Cada projétil causa 55% menos dano'], 'presa', M => { M.multi++; }, { rq: ['proj'], nao: ['gira'] }),
  perfura: R('Perfuração', '#dfe8f2', 'pierce', 'pj', 1, 1.2, 'O projétil atravessa mais dois inimigos.', ['Atravessa +2 inimigos'], ['Suporta com 12% menos dano'], 'ferro', M => { M.perf += 2; M.dm *= .88; }, PJ),
  ricochete: R('Ricochete', '#c59bff', 'rRico', 'pj', 2, 1.35, 'Depois de acertar, salta para alvos próximos.', ['Salta para +2 alvos'], ['Suporta com 20% menos dano'], 'ambar', M => { M.chain += 2; M.dm *= .8; }, { rq: ['proj', 'cadeia'] }),
  caca: R('Caçadora', '#ff9ec4', 'rAlvo', 'pj', 1, 1.15, 'O projétil faz curva atrás do inimigo.', ['Projéteis perseguem'], ['Suporta com 10% menos dano'], 'gelA', M => { M.home = 1; M.dm *= .9; }, PJ),
  veloz: R('Flecha do Vento', '#c8fff0', 'rVeloz', 'pj', 1, 1.15, 'O projétil voa mais rápido e mais longe.', ['Projéteis 45% mais velozes', 'Alcance maior'], ['Suporta com 6% menos dano'], 'alga', M => { M.sp *= 1.45; M.dm *= .94; }, PJ),
  pesado: R('Projétil Colossal', '#ffc48a', 'rPesado', 'pj', 3, 1.45, 'O projétil fica enorme, lento e pesado.', ['Suporta com 28% mais dano', 'Projéteis 60% maiores', 'Empurra mais'], ['Projéteis 40% mais lentos', 'Recarga 20% maior'], 'cristal', M => { M.dm *= 1.28; M.tz *= 1.6; M.sp *= .6; M.kb *= 1.3; M.cd *= 1.2; }, PJ),
  espiral: R('Espiral', '#a4ffb8', 'rEspiral', 'pj', 2, 1.25, 'O projétil voa serpenteando e varre uma faixa larga.', ['O tiro serpenteia', 'Atravessa +1 inimigo'], ['Suporta com 14% menos dano', '20% mais lento'], 'esporo', M => { M.esp = 1; M.perf++; M.sp *= .8; M.dm *= .86; }, PJ),
  orbita: R('Órbita', '#9fb8ff', 'rOrbita', 'pj', 3, 1.5, 'Em vez de ir embora, o projétil gira em volta de você.', ['Projéteis orbitam você por 2,4 s', 'Podem ferir o mesmo alvo a cada volta'], ['Suporta com 45% menos dano', 'Perde o alcance'], 'cristal', M => { M.orb = 1; M.dm *= .55; }, { rq: ['proj'], nao: ['gira', 'maq'], sv: 0 }),
  roda: R('Rosa dos Ventos', '#ffe08a', 'rRoda', 'pj', 4, 1.8, 'Os projéteis saem para todos os lados de uma vez.', ['Dispara em 6 direções'], ['Cada projétil causa 55% menos dano', 'Recarga 15% maior'], 'coroa', M => { M.roda = 1; M.cd *= 1.15; }, { rq: ['proj'], nao: ['gira'] }),
  final: R('Ponto Final', '#ff9a7a', 'rFim', 'pj', 2, 1.35, 'O projétil explode onde o caminho termina.', ['Explode no fim por 60% do dano'], ['Suporta com 15% menos dano'], 'nucleo', M => { M.fim = 1; M.dm *= .85; }, PJ),
  onda: R('Corte Voador', '#eaf4ff', 'rOnda', 'pj', 2, 1.35, 'O próprio corte se solta da lâmina e voa para a frente. Depois disso, aceita runas de Projétil.', ['Cada golpe solta o corte à frente'], ['Suporta com 18% menos dano'], 'ferro', M => { M.onda = 1; M.dm *= .82; }, { rq: ['corte'], tg: 'proj', sv: 0 }),
  // ---------- forma ----------
  vasta: R('Vastidão', '#a9e87a', 'rArea', 'ar', 1, 1.3, 'A habilidade alcança mais longe para todos os lados.', ['Área 30% maior'], ['Suporta com 12% menos dano'], 'gelV', M => { M.ar *= 1.3; M.dm *= .88; }, AR),
  foco: R('Lente', '#ffe9b0', 'rLente', 'ar', 2, 1.35, 'Aperta a força num espaço menor.', ['Suporta com 25% mais dano'], ['Área 30% menor'], 'cristal', M => { M.ar *= .7; M.dm *= 1.25; }, AR),
  eco: R('Eco', '#b9a4ff', 'rEco', 'ar', 4, 1.7, 'A habilidade se repete sozinha.', ['Repete 1 vez com metade da força'], ['Suporta com 22% menos dano', 'Recarga 10% maior'], 'esporo', M => { M.eco = 1; M.dm *= .78; M.cd *= 1.1; }, { sv: 0 }),
  estouro: R('Estouro', '#ff9a5a', 'rBum', 'ar', 3, 1.45, 'Cada acerto explode e fere quem estiver em volta.', ['Acertos explodem por 30% do dano'], ['Suporta com 16% menos dano'], 'nucleo', M => { M.expl = 1; M.dm *= .84; }),
  estilhaco: R('Estilhaço', '#cfe6ff', 'rCaco', 'ar', 1, 1.25, 'Quem for derrotado se parte em pedaços que ferem.', ['Mortes soltam 5 estilhaços'], ['Suporta com 8% menos dano'], 'cristal', M => { M.shard = 1; M.dm *= .92; }),
  rastro: R('Rastro', '#ffb04a', 'rRastro', 'ar', 2, 1.35, 'Deixa o chão marcado por 3 segundos.', ['Marca o chão e fere quem pisa'], ['Suporta com 12% menos dano'], 'nucleo', M => { M.trail = 1; M.dm *= .88; }, { sv: 0 }),
  ampulheta: R('Ampulheta', '#e8d29a', 'rRelogio', 'ar', 1, 1.25, 'O que fica no chão ou no corpo dura mais.', ['Dura 50% mais'], ['Suporta com 10% menos dano'], 'fibra', M => { M.du *= 1.5; M.dm *= .9; }, { rq: ['dur'], sv: 0 }),
  cascata: R('Cascata', '#8fc8ff', 'rCascata', 'ar', 4, 1.65, 'O golpe se repete dos dois lados, como onda que se abre.', ['+2 áreas ao lado, com 45% da força'], ['Suporta com 25% menos dano', 'Área 12% menor'], 'alga', M => { M.casc = 1; M.dm *= .75; M.ar *= .88; }, { rq: ['area'], sv: 0 }),
  vortice: R('Vórtice', '#9a8cff', 'rVortice', 'ar', 2, 1.35, 'O golpe suga quem está em volta para o centro.', ['Puxa os inimigos para o golpe'], ['Suporta com 12% menos dano', 'Não empurra'], 'cristal', M => { M.vor = 1; M.kb *= 0; M.dm *= .88; }, { rq: ['area'], sv: 0 }),
  // ---------- elemento: converter ou somar ----------
  brasa: R('Brasa', '#ff8a4c', 'fire', 'el', 1, 1.2, 'Converte a habilidade em fogo.', ['Todo o dano vira fogo', 'Queima fraca por 4 s'], ['Suporta com 5% menos dano'], 'nucleo', M => { M.el = 'fogo'; M.dm *= .95; }),
  geada: R('Geada', '#8fdcff', 'ice', 'el', 1, 1.2, 'Converte a habilidade em gelo.', ['Todo o dano vira gelo', 'Deixa lento por 2,5 s'], ['Suporta com 8% menos dano'], 'gelo', M => { M.el = 'gelo'; M.dm *= .92; }),
  trovao: R('Trovão', '#c59bff', 'bolt', 'el', 2, 1.35, 'Converte a habilidade em raio.', ['Todo o dano vira raio', 'Suporta com 10% mais dano'], ['Recarga 10% maior'], 'ambar', M => { M.el = 'raio'; M.dm *= 1.1; M.cd *= 1.1; }),
  ventania: R('Ventania', '#7df0b4', 'spin', 'el', 1, 1.15, 'Converte a habilidade em vento.', ['Todo o dano vira vento', 'Empurra 40% mais longe'], ['Suporta com 4% menos dano'], 'alga', M => { M.el = 'vento'; M.kb *= 1.4; M.dm *= .96; }),
  peconha: R('Peçonha', '#c987ff', 'gota', 'el', 2, 1.3, 'Converte a habilidade em veneno, que continua agindo.', ['Todo o dano vira veneno', 'Mais 45% do dano em 4 s'], ['Suporta com 22% menos dano na hora'], 'esporo', M => { M.el = 'veneno'; M.ven = 1; M.dm *= .78; }),
  ticao: R('Tição', '#ffa25a', 'rTicao', 'el', 2, 1.35, 'Soma fogo ao que a habilidade já causa.', ['+22% do dano como fogo', 'Queima por 4 s'], ['Suporta com 6% menos dano'], 'nucleo', M => { M.ad.push(['fogo', .22]); M.dm *= .94; }),
  orvalho: R('Orvalho Gelado', '#b8ecff', 'rOrvalho', 'el', 2, 1.35, 'Soma gelo ao que a habilidade já causa.', ['+18% do dano como gelo', 'Deixa lento'], ['Suporta com 6% menos dano'], 'gelo', M => { M.ad.push(['gelo', .18]); M.dm *= .94; }),
  fagulha: R('Fagulha', '#dcc0ff', 'rFagulha', 'el', 2, 1.4, 'Soma raio ao que a habilidade já causa.', ['+26% do dano como raio'], ['Suporta com 8% menos dano'], 'ambar', M => { M.ad.push(['raio', .26]); M.dm *= .92; }),
  voltaico: R('Arco Voltaico', '#b48cff', 'rArco', 'el', 3, 1.5, 'Cada acerto solta uma faísca que pula para quem está perto.', ['Faísca em +2 alvos por 25% do dano'], ['Suporta com 16% menos dano'], 'ambar', M => { M.arc = 1; M.dm *= .84; }),
  prisma: R('Prisma', '#ffd0f4', 'rPrisma', 'el', 4, 1.8, 'Fogo, gelo e raio no mesmo golpe.', ['+15% do dano como fogo', '+15% como gelo', '+15% como raio'], ['Suporta com 10% menos dano', 'Você recebe 6% mais dano'], 'coroa', M => { M.ad.push(['fogo', .15], ['gelo', .15], ['raio', .15]); M.dm *= .9; M.vul += 6; }),
  // ---------- força ----------
  forca: R('Força Bruta', '#ff7f6e', 'arma', 'fo', 2, 1.45, 'Bate mais forte e demora mais para voltar.', ['Suporta com 28% mais dano'], ['Recarga 25% maior'], 'presa', M => { M.dm *= 1.28; M.cd *= 1.25; }),
  pressa: R('Pressa', '#ffe27a', 'rPressa', 'fo', 2, 1.2, 'Volta mais rápido.', ['Recarga 22% menor'], ['Suporta com 16% menos dano'], 'fibra', M => { M.cd *= .78; M.dm *= .84; }),
  olho: R('Olho Fino', '#ffd04a', 'olho', 'fo', 1, 1.25, 'Procura o ponto fraco.', ['+12% de chance de crítico'], ['Suporta com 4% menos dano'], 'ambar', M => { M.crit += 12; M.dm *= .96; }),
  cruel: R('Golpe Cruel', '#ff6a8a', 'rCruel', 'fo', 3, 1.4, 'Crítico pesado, golpe comum fraco.', ['+55% de dano crítico'], ['Sem crítico, causa 15% menos'], 'presa', M => { M.critd += 55; M.nc *= .85; }),
  sentenca: R('Sentença', '#e05a7a', 'cranio', 'fo', 2, 1.3, 'Termina o que já começou.', ['+40% de dano em quem tem menos de 35% da vida'], ['Suporta com 8% menos dano'], 'ferro', M => { M.exe = 1; M.dm *= .92; }),
  gigante: R('Quebra-Gigantes', '#d9a05a', 'rGigante', 'fo', 2, 1.35, 'Feita para o que é grande demais.', ['+22% de dano em raros, únicos e chefes'], ['18% menos dano nos comuns'], 'presa', M => { M.gig = 1; }),
  marreta: R('Marreta', '#a9b0c4', 'rMarreta', 'fo', 1, 1.25, 'O golpe tira o fôlego.', ['15% de chance de atordoar por 0,8 s'], ['Recarga 12% maior'], 'ferro', M => { M.atd = 1; M.cd *= 1.12; }),
  furia: R('Fúria', '#ff5a4a', 'rFuria', 'fo', 3, 1.3, 'Quanto menos vida você tem, mais forte bate.', ['Até +45% de dano com pouca vida'], ['Com vida cheia, 10% menos dano', 'Você recebe 8% mais dano'], 'presa', M => { M.fur = 1; M.vul += 8; }),
  vidro: R('Coração de Vidro', '#e8f6ff', 'rVidro', 'fo', 4, 1.6, 'Todo o poder para fora, nada para dentro.', ['Suporta com 45% mais dano'], ['Você recebe 18% mais dano'], 'coroa', M => { M.dm *= 1.45; M.vul += 18; }),
  avareza: R('Avareza', '#ffcf4a', 'rAvareza', 'fo', 3, 1.25, 'Derrubar com esta habilidade rende mais.', ['+35% de sorte no que o inimigo deixa'], ['Suporta com 20% menos dano'], 'coroa', M => { M.ava = 1; M.dm *= .8; }),
  // ---------- sustento ----------
  sangue: R('Pacto', '#ff5f6d', 'gota', 'vi', 3, 1, 'Paga com vida em vez de mana.', ['Suporta com 25% mais dano', 'Não gasta mana'], ['Custa 10% da vida'], 'esporo', M => { M.sangue = 1; M.dm *= 1.25; }, { sv: 0 }),
  vampira: R('Vampira', '#e4577f', 'coracao', 'vi', 3, 1.4, 'Bebe um pouco do dano.', ['2,5% do dano volta como vida'], ['Suporta com 14% menos dano'], 'erva', M => { M.leech += 2.5; M.dm *= .86; }),
  clareza: R('Clareza', '#7fc8ff', 'mente', 'vi', 1, .7, 'Mente limpa, gasto menor.', [], ['Suporta com 14% menos dano'], 'gelA', M => { M.dm *= .86; }),
  sifao: R('Sifão', '#6fb0ff', 'rSifao', 'vi', 2, 1, 'Cada acerto devolve um gole de mana.', ['Acertos devolvem 1,2% da mana'], ['Suporta com 14% menos dano'], 'gelA', M => { M.sif = 1; M.dm *= .86; }),
  casca: R('Casca', '#b8d0a0', 'shield', 'vi', 2, 1.4, 'Usar a habilidade levanta uma casca de proteção.', ['Escudo de 8% da vida por 4 s'], ['Suporta com 16% menos dano'], 'gelV', M => { M.casca = 1; M.dm *= .84; }, { sv: 0, atk: 0 }),
  colheita: R('Colheita', '#d8f07a', 'folha', 'vi', 2, 1.3, 'Cada derrota adianta a próxima.', ['Derrotar tira 0,6 s da recarga'], ['Suporta com 10% menos dano'], 'erva', M => { M.colh = 1; M.dm *= .9; }, { sv: 0, atk: 0 }),
  // ---------- ritmo: mexem no herói inteiro, não só na habilidade ----------
  asas: R('Passo Alado', '#bff5e4', 'rAsa', 'ri', 1, 1.1, 'Enquanto estiver encaixada, você anda mais rápido.', ['+7% de velocidade de movimento'], ['Suporta com 8% menos dano'], 'fibra', M => { M.dm *= .92; }, { st: { vel: 7 }, sv: 0 }),
  pulso: R('Pulso Rápido', '#ffd9a0', 'rPulso', 'ri', 2, 1.15, 'Seu ataque básico acelera.', ['+10% de velocidade de ataque'], ['Suporta com 10% menos dano'], 'presa', M => { M.dm *= .9; }, { st: { vatk: 10 }, sv: 0 }),
  compasso: R('Compasso', '#a8d4ff', 'rCompasso', 'ri', 3, 1.25, 'Todas as habilidades voltam mais cedo, não só esta.', ['Todas as recargas 6% menores'], ['Suporta com 14% menos dano'], 'gelA', M => { M.dm *= .86; }, { st: { cd: 6 }, sv: 0 }),
  mare: R('Maré Curta', '#7fd4ff', 'rMare', 'ri', 2, 1.45, 'A habilidade volta logo, mas bebe muita mana.', ['Recarga 16% menor'], [], 'alga', M => { M.cd *= .84; }, { sv: 0 }),
  embalo: R('Embalo', '#d6ff9a', 'rEmbalo', 'ri', 2, 1.2, 'Usar a habilidade solta as suas pernas.', ['+22% de velocidade por 2,5 s ao usar'], ['Suporta com 8% menos dano'], 'fibra', M => { M.emb = 1; M.dm *= .92; }, { sv: 0, atk: 0 }),
  cadencia: R('Cadência', '#ffb27a', 'rCad', 'ri', 3, 1.25, 'Cada acerto acelera o próximo ataque.', ['+3% de velocidade de ataque por acerto, até 15%'], ['Suporta com 12% menos dano', 'Perde tudo após 3 s sem acertar'], 'presa', M => { M.cad = 1; M.dm *= .88; }, { sv: 0 }),
  contratempo: R('Contratempo', '#ffe9ff', 'rInf', 'ri', 4, 1.5, 'De vez em quando o tempo esquece de cobrar.', ['20% de chance de voltar na hora'], ['Suporta com 14% menos dano'], 'coroa', M => { M.livre = .2; M.dm *= .86; }, { sv: 0, atk: 0 }),
  folego: R('Fôlego Curto', '#c8fff0', 'run', 'ri', 1, 1.1, 'A esquiva volta mais rápido.', ['Esquiva recarrega 15% mais rápido'], ['Suporta com 7% menos dano'], 'erva', M => { M.dm *= .93; }, { st: { dash: 15 }, sv: 0 }),
  acumulador: R('Acumulador', '#ffcf6b', 'estrela', 'ri', 2, 1.2, 'A suprema carrega mais depressa.', ['Suprema carrega 14% mais rápido'], ['Suporta com 10% menos dano'], 'nucleo', M => { M.dm *= .9; }, { st: { ult: 14 }, sv: 0 }),
  paciente: R('Golpe Paciente', '#d9b38c', 'rRelogio', 'ri', 3, 1.4, 'Quem sabe esperar bate uma vez só.', ['Suporta com 42% mais dano'], ['Recarga 50% maior'], 'ferro', M => { M.dm *= 1.42; M.cd *= 1.5; }, { atk: 0 }),
  // ---------- conversão: um tipo de dano vira outro ----------
  aurora: R('Aurora', '#ffe08a', 'rSol', 'co', 2, 1.3, 'Converte a habilidade em luz, que marca quem toca.', ['Todo o dano vira luz', 'Alvo recebe 7% mais dano por 3 s'], ['Recarga 8% maior'], 'ambar', M => { M.el = 'luz'; M.mk = 1; M.dm *= 1.02; M.cd *= 1.08; }),
  penumbra: R('Penumbra', '#8dffb0', 'rLua', 'co', 2, 1.3, 'Converte a habilidade em alma, que devolve um pouco de vida.', ['Todo o dano vira alma', '1,2% do dano volta como vida'], ['Recarga 8% maior'], 'esporo', M => { M.el = 'alma'; M.leech += 1.2; M.dm *= 1.02; M.cd *= 1.08; }),
  ferro: R('Punho de Ferro', '#d8dee8', 'arma', 'co', 2, 1.25, 'Tira a magia e deixa só o peso.', ['Todo o dano vira físico', 'Suporta com 14% mais dano', 'Empurra 30% mais'], ['Perde queima, gelo e reações do elemento original'], 'ferro', M => { M.el = 'fis'; M.dm *= 1.14; M.kb *= 1.3; }, { nao: ['efis'] }),
  meiofogo: R('Meia Chama', '#ff9a5c', 'rMeia', 'co', 1, 1.2, 'Parte o golpe em dois: metade continua como era, metade vira fogo.', ['50% do dano vira fogo'], ['O total fica 4% menor'], 'nucleo', M => meia(M, 'fogo'), { nao: ['efogo'] }),
  meiogelo: R('Meia Geada', '#a4e2ff', 'rMeia', 'co', 1, 1.2, 'Metade do golpe continua como era, metade vira gelo.', ['50% do dano vira gelo', 'Deixa lento'], ['O total fica 4% menor'], 'gelo', M => meia(M, 'gelo'), { nao: ['egelo'] }),
  meioraio: R('Meia Tormenta', '#cfa8ff', 'rMeia', 'co', 2, 1.25, 'Metade do golpe continua como era, metade vira raio.', ['50% do dano vira raio'], ['O total fica 4% menor'], 'ambar', M => meia(M, 'raio'), { nao: ['eraio'] }),
  meialuz: R('Meia Alvorada', '#ffe6a0', 'rMeia', 'co', 2, 1.25, 'Metade do golpe continua como era, metade vira luz.', ['50% do dano vira luz'], ['O total fica 4% menor'], 'ambar', M => meia(M, 'luz'), { nao: ['eluz'] }),
  meiaalma: R('Meia Assombração', '#a6ffc4', 'rMeia', 'co', 2, 1.25, 'Metade do golpe continua como era, metade vira alma.', ['50% do dano vira alma'], ['O total fica 4% menor'], 'esporo', M => meia(M, 'alma'), { nao: ['ealma'] }),
  fisfogo: R('Ferro em Brasa', '#ff7a4a', 'rTroca', 'co', 2, 1.3, 'Só para golpe físico: esquenta o metal até ele virar fogo.', ['Dano físico vira fogo', 'Suporta com 16% mais dano'], ['Recarga 10% maior'], 'ferro', M => { M.el = 'fogo'; M.dm *= 1.16; M.cd *= 1.1; }, { rq: ['efis'] }),
  fogogelo: R('Cinza Fria', '#9fd4ff', 'rTroca', 'co', 2, 1.3, 'Só para fogo: a chama congela no ar.', ['Dano de fogo vira gelo', 'Suporta com 12% mais dano', 'Deixa lento'], ['Não queima mais'], 'gelo', M => { M.el = 'gelo'; M.dm *= 1.12; }, { rq: ['efogo'] }),
  geloraio: R('Geleira Elétrica', '#b9a8ff', 'rTroca', 'co', 2, 1.35, 'Só para gelo: o frio estala e vira raio.', ['Dano de gelo vira raio', 'Suporta com 16% mais dano'], ['Não deixa mais lento'], 'ambar', M => { M.el = 'raio'; M.dm *= 1.16; }, { rq: ['egelo'] }),
  raioluz: R('Tempestade Santa', '#fff0a8', 'rTroca', 'co', 3, 1.35, 'Só para raio: o trovão vira clarão.', ['Dano de raio vira luz', 'Suporta com 18% mais dano', 'Alvo recebe 7% mais dano por 3 s'], ['Recarga 10% maior', 'Não ganha força na chuva'], 'cristal', M => { M.el = 'luz'; M.mk = 1; M.dm *= 1.18; M.cd *= 1.1; }, { rq: ['eraio'] }),
  luzalma: R('Eclipse', '#7ee0a6', 'rTroca', 'co', 3, 1.35, 'Só para luz: apaga o brilho e solta o que havia atrás dele.', ['Dano de luz vira alma', 'Suporta com 12% mais dano', '1,5% do dano volta como vida'], ['Você recebe 4% mais dano'], 'esporo', M => { M.el = 'alma'; M.leech += 1.5; M.dm *= 1.12; M.vul += 4; }, { rq: ['eluz'] }),
  ventoveneno: R('Vento Pestilento', '#b6f06a', 'rTroca', 'co', 2, 1.35, 'Só para vento: a rajada carrega esporos.', ['Dano de vento vira veneno', 'Mais 45% do dano em 4 s'], ['Suporta com 14% menos dano na hora'], 'esporo', M => { M.el = 'veneno'; M.ven = 1; M.dm *= .86; }, { rq: ['evento'] }),
  almafogo: R('Fogo-Fátuo', '#ffb07a', 'rTroca', 'co', 2, 1.3, 'Só para alma: o espírito pega fogo.', ['Dano de alma vira fogo', 'Suporta com 14% mais dano', 'Pode queimar'], ['Recarga 8% maior'], 'nucleo', M => { M.el = 'fogo'; M.dm *= 1.14; M.cd *= 1.08; }, { rq: ['ealma'] }),
  caldeirao: R('Choque Térmico', '#ffc0d8', 'rVapor', 'co', 4, 1.8, 'Gelo primeiro, fogo em seguida. Os dois se provocam sozinhos.', ['Todo o dano vira fogo', 'Soma 30% como gelo', 'Fogo em alvo gelado causa 70% a mais'], ['Suporta com 34% menos dano', 'Recarga 15% maior'], 'nucleo', M => { M.el = 'fogo'; M.ad.push(['gelo', .3]); M.dm *= .66; M.cd *= 1.15; }),
  // ---------- mais força e sustento ----------
  perto: R('Cara a Cara', '#ff9a8a', 'rPerto', 'fo', 1, 1.2, 'Feita para quem briga colado.', ['+20% de dano a até 4 m de você'], ['12% menos dano além de 8 m'], 'presa', M => { M.pt = 1; }),
  longe: R('Mira Distante', '#ffe0a0', 'rLonge', 'fo', 1, 1.2, 'Quanto mais longe, melhor.', ['+20% de dano além de 8 m'], ['12% menos dano a até 4 m'], 'fibra', M => { M.lg = 1; }, { sv: 0 }),
  abertura: R('Primeira Palavra', '#ffc46a', 'rUm', 'fo', 2, 1.3, 'O primeiro golpe é o que mais conta.', ['+45% de dano em quem está com a vida cheia'], ['Suporta com 8% menos dano'], 'ambar', M => { M.cheio = 1; M.dm *= .92; }),
  muralha: R('Muralha', '#c4cfe0', 'rMuro', 'vi', 2, 1.2, 'Pedra sobre pedra.', ['Você recebe 5% menos dano'], ['Suporta com 12% menos dano'], 'ferro', M => { M.dm *= .88; }, { st: { red: 5 }, sv: 0 }),
  raiz: R('Raiz Funda', '#9ee07a', 'rRaiz', 'vi', 2, 1.15, 'Vida que vem do chão.', ['+8% de vida máxima'], ['Suporta com 10% menos dano'], 'erva', M => { M.dm *= .9; }, { st: { hpp: 8 }, sv: 0 }),
  nascente: R('Nascente', '#6fd0ff', 'rMare', 'vi', 1, 1, 'A mana brota mais depressa.', ['+12% de mana máxima', 'Mana volta 25% mais rápido'], ['Suporta com 9% menos dano'], 'gelA', M => { M.dm *= .91; }, { st: { mpp: 12, mreg: 25 }, sv: 0 }),
  brotar: R('Brotar', '#b8f08a', 'folha', 'vi', 1, 1.1, 'Você se fecha aos poucos, sem parar.', ['Recupera 0,4% da vida por segundo'], ['Suporta com 9% menos dano'], 'erva', M => { M.dm *= .91; }, { st: { reg: .4 }, sv: 0 }),
  espinheiro: R('Casca de Espinho', '#a8d070', 'rEspinho', 'vi', 2, 1.2, 'Quem bate em você se machuca.', ['Devolve 60% do dano recebido'], ['Suporta com 9% menos dano'], 'presa', M => { M.dm *= .91; }, { st: { esp: 60 }, sv: 0 }),
  ima: R('Ímã da Fortuna', '#ffd66b', 'rIma', 'vi', 2, 1.15, 'As coisas boas rolam para o seu lado.', ['+12% de sorte'], ['Suporta com 12% menos dano'], 'coroa', M => { M.dm *= .88; }, { st: { sorte: 12 }, sv: 0 }),
  suspiro: R('Último Suspiro', '#ffd0d8', 'coracao', 'vi', 4, 1.4, 'Uma vez, quando tudo acaba, não acaba.', ['Golpe fatal deixa você com 25% da vida', 'Intocável por 2 s'], ['Só funciona a cada 90 s', 'Suporta com 20% menos dano'], 'selo', M => { M.dm *= .8; }, { st: { ultimo: 1 }, sv: 0 }),
  // ---------- apoio contra o monstro (Claude 1, 02/01/2027) ----------
  cortacura: R('Corta-Cura', '#ff8fa8', 'rCorta', 'vi', 2, 1.2, 'A ferida não fecha: o monstro recupera menos vida.', ['O alvo cura 50% menos por 6 s'], ['Suporta com 8% menos dano'], 'erva', M => { M.cc = 1; M.dm *= .92; }),
  quebraescudo: R('Quebra-Escudo', '#ff9a6a', 'rQuebra', 'fo', 3, 1.3, 'Cada acerto racha a defesa do monstro, até ela se partir.', ['Enche uma barra de 0 a 100%', 'Em 100%, o alvo fica vulnerável por 4 s', 'Vulnerável recebe 2% mais dano de todos; chefes, 10%'], ['Suporta com 8% menos dano'], 'ferro', M => { M.qb = 1; M.dm *= .92; }),
};
// Metade do golpe troca de elemento: o que já era fica com metade, o resto entra somado
const meia = (M, el) => { M.dm *= .5; M.ad.push([el, .92]); };
// ---------- Técnicas: a mesma habilidade, levada mais longe. Só servem na classe e na peça dela ----------
const INK = { espada: '#ffcf6b', arco: '#7df0b4', mago: '#b79bff', necro: '#b6f26a', pist: '#ffa05c', eng: '#5fd3c4', bardo: '#ff9ed8', malog: '#ff6a2c', reaper: '#7dffa0', dread: '#ff3048', weld: '#77fff9' }, PO = { espada: 'ferro', arco: 'fibra', mago: 'cristal', necro: 'esporo', pist: 'nucleo', eng: 'ferro', bardo: 'cristal', malog: 'nucleo', reaper: 'esporo', dread: 'ferro', weld: 'ferro' };
// {280} num texto é o número da regra: sai multiplicado pela força da classe (FARMA), que é o que o golpe dá de verdade
const pct = (cls, i) => t => t.replace(/\{([\d.]+)\}/g, (_, n) => Math.round(n * ((FARMA[cls === 'pist' ? 'pistola' : cls] || [])[i] || 1)));
const T = (cls, i, l, n, ic, d, mais, menos, o = {}) => { mais = mais.map(pct(cls, i)); RUNES[cls + i + l] = { n, c: o.c || INK[cls], ic, g: 'te', t: 3, mp: o.mp || 1.25, d, mais, menos, m: PO[cls], tec: 1, cls, i, tg: o.tg, f: M => { M.va = l; if (o.dm) M.dm *= o.dm; if (o.cd) M.cd *= o.cd; } }; };
T('espada', 0, 'a', 'Investida Espelhada', 'dash', 'Um reflexo de luz refaz a sua investida logo atrás de você.', ['A investida se repete com 60% da força'], ['Recarga 20% maior'], { cd: 1.2, mp: 1.4 });
T('espada', 0, 'b', 'Rastro do Sol', 'dash', 'O caminho da investida fica em brasa.', ['O caminho queima por 3 s'], ['Investida com 20% menos dano'], { dm: .8, mp: 1.35 });
T('espada', 1, 'a', 'Olho do Furacão', 'spin', 'O redemoinho gira o dobro de vezes e puxa quem está em volta.', ['8 giros', 'Puxa os inimigos'], ['Cada giro causa cerca de 40% menos dano'], { dm: .58, mp: 1.4 });
T('espada', 1, 'b', 'Lâmina Aberta', 'spin', 'Cada volta do redemoinho solta um corte para fora.', ['4 cortes voam a cada giro'], ['Giro com 25% menos dano', 'Recarga 15% maior'], { dm: .75, cd: 1.15, mp: 1.45, tg: 'proj' });
T('espada', 2, 'a', 'Égide Ardente', 'shield', 'Quando o escudo acaba, a luz guardada nele explode.', ['Explode ao acabar por {280}% do ataque'], ['Escudo 25% menor'], { mp: 1.3 });
T('espada', 2, 'b', 'Coroa de Lâminas', 'shield', 'Lâminas de luz giram em volta do escudo.', ['Lâminas ferem quem chega perto por 6 s'], ['Escudo 40% menor', 'Recarga 15% maior'], { cd: 1.15, mp: 1.4 });
T('espada', 3, 'a', 'Falcão da Tempestade', 'leap', 'Você cai junto com um raio, que salta entre os inimigos.', ['Raio salta em até 6 alvos por {120}%'], ['Queda com 20% menos dano'], { mp: 1.4 });
T('espada', 3, 'b', 'Abalo', 'leap', 'A queda empurra três ondas de choque pelo chão, cada uma maior.', ['+2 ondas cada vez maiores'], ['Queda com 25% menos dano', 'Não atordoa'], { dm: .75, mp: 1.4 });
T('arco', 0, 'a', 'Leque em Dobro', 'fan', 'Um segundo leque de flechas crava logo depois do primeiro.', ['Dispara o leque duas vezes'], ['Cada flecha causa 35% menos dano'], { dm: .65, mp: 1.45 });
T('arco', 0, 'b', 'Feixe', 'fan', 'As cinco flechas cravam juntas, quase num só ponto.', ['Leque bem fechado', 'As rajadas estouram todas no mesmo lugar'], ['Cada flecha causa 15% menos dano', 'Recarga 20% maior'], { dm: .85, cd: 1.2, mp: 1.35 });
T('arco', 1, 'a', 'Olho da Tormenta', 'pierce', 'O gavião arrasta os inimigos junto com o vento.', ['Suga quem está perto do caminho'], ['10% menos dano'], { dm: .9, mp: 1.35 });
T('arco', 1, 'b', 'Corredor de Vento', 'pierce', 'O caminho da flecha continua cortando por alguns segundos.', ['O rastro fere por 3 s'], ['Flecha com 25% menos dano'], { dm: .75, mp: 1.4 });
T('arco', 2, 'a', 'Jardim de Espinhos', 'trap', 'Mais duas armadilhas nascem, uma de cada lado da primeira.', ['+2 armadilhas menores por 4 s'], ['Suporta com 25% menos dano'], { dm: .75, mp: 1.45 });
T('arco', 2, 'b', 'Espinheiro Vivo', 'trap', 'No último aperto, as raízes correm atrás de quem ficou de fora.', ['Raízes brotam em até 3 inimigos perto, por {130}%', 'Atordoam quem elas pegam'], ['Recarga 10% maior'], { cd: 1.1, mp: 1.35 });
T('arco', 3, 'a', 'Nuvem Errante', 'rain', 'Depois do estouro, a nuvem continua chovendo e anda atrás dos inimigos.', ['A chuva persegue por mais 1,5 s'], ['Suporta com 18% menos dano'], { dm: .82, mp: 1.35 });
T('arco', 3, 'b', 'Granizo', 'rain', 'Poucas flechas, do tamanho de lanças.', ['3 impactos de {150}% que atordoam, cada um maior'], ['Recarga 20% maior'], { cd: 1.2, mp: 1.35 });
T('mago', 0, 'a', 'Bola de Magma', 'fire', 'Onde a bola de fogo estoura, fica uma poça de magma.', ['Poça que queima por 3,5 s'], ['Explosão com 22% menos dano'], { dm: .78, mp: 1.4 });
T('mago', 0, 'b', 'Fogos de Festa', 'fire', 'A explosão solta seis bolinhas de fogo para todos os lados.', ['+6 brasas que estouram em volta, com 50% do dano'], ['Explosão com 20% menos dano'], { dm: .8, mp: 1.45 });
T('mago', 1, 'a', 'Chão de Inverno', 'ice', 'Quando o gelo se quebra, o chão continua congelado.', ['Gelo no chão fere e deixa lento por 4 s'], ['Suporta com 12% menos dano', 'Recarga 15% maior'], { dm: .88, cd: 1.15, mp: 1.45, tg: 'dur' });
T('mago', 1, 'b', 'Coroa de Lanças', 'ice', 'O gelo se quebra em lanças que voam para fora.', ['8 lanças de gelo de {75}%'], ['O estouro do gelo causa 40% menos dano'], { mp: 1.45, tg: 'proj' });
T('mago', 2, 'a', 'Novelo de Raios', 'bolt', 'No meio da explosão sobra uma esfera, que descarrega em quem chega perto.', ['Esfera que descarrega por 3 s', 'Cada descarga causa {40}% do ataque'], ['Recarga 20% maior'], { cd: 1.2, mp: 1.35 });
T('mago', 2, 'b', 'Passo Fulminante', 'bolt', 'Você viaja dentro do raio até o primeiro alvo da corrente.', ['Aparece no alvo e a corrente começa ali', 'Intocável por 0,4 s'], ['Corrente com 15% menos dano', 'Recarga 15% maior'], { dm: .85, cd: 1.15, mp: 1.35 });
T('mago', 3, 'a', 'Colapso', 'hole', 'Quanto mais inimigos ela engole, maior a explosão.', ['+15% na explosão por inimigo engolido (até 90%)'], ['Recarga 10% maior'], { cd: 1.1, mp: 1.4 });
T('mago', 3, 'b', 'Horizonte Errante', 'hole', 'Da explosão sai uma singularidade menor, que anda recolhendo o campo.', ['Avança 9 m puxando e ferindo'], ['Suporta com 10% menos dano'], { dm: .9, mp: 1.35, tg: 'proj' });
T('necro', 0, 'a', 'Possessão', 'alma', 'Quem cai pela alma levanta do seu lado por um tempo.', ['Vítimas viram esqueletos por 9 s (até 3)'], ['Alma com 20% menos dano'], { dm: .8, mp: 1.4 });
T('necro', 0, 'b', 'Alma Faminta', 'alma', 'A alma cresce a cada inimigo que atravessa.', ['+30% de dano e +12% de tamanho por alvo', 'Atravessa +3'], ['Começa com 30% menos dano', '20% mais lenta'], { dm: .7, mp: 1.35 });
T('necro', 1, 'a', 'Despertar Furioso', 'erguer', 'Os mortos voltam com raiva.', ['Frenesi por 6 s ao levantar'], ['Servos com 25% menos vida'], { mp: 1.35 });
T('necro', 1, 'b', 'Terra Revirada', 'erguer', 'Levantar de novo estoura o exército antigo antes de erguer o novo.', ['Cada servo antigo explode por {160}%'], ['Servos com 15% menos dano', 'Recarga 10% maior'], { dm: .85, cd: 1.1, mp: 1.4 });
T('necro', 2, 'a', 'Coração Faminto', 'jaula', 'O coração da jaula bate por você.', ['Cada batida com alguém preso cura 2% da sua vida'], ['Recarga 10% maior'], { cd: 1.1, mp: 1.4 });
T('necro', 2, 'b', 'Fileira de Costelas', 'jaula', 'Mais duas jaulas menores brotam em fila com a primeira.', ['+2 jaulas, uma na frente e uma atrás'], ['Suporta com 18% menos dano'], { dm: .82, mp: 1.4 });
T('necro', 3, 'a', 'Ceifa Dupla', 'ceifa', 'A foice volta cortando para o outro lado.', ['2 cortes'], ['Cada corte causa 32% menos dano e cura 40% menos'], { dm: .68, mp: 1.35 });
T('necro', 3, 'b', 'Foice Lançada', 'ceifa', 'Depois do corte, a foice voa para a frente e volta para a sua mão.', ['A foice vai e volta por {130}%'], ['Corte com 25% menos dano', 'Recarga 10% maior'], { dm: .75, cd: 1.1, mp: 1.4, tg: 'proj' });
T('pist', 0, 'a', 'Valsa do Furacão', 'valsa', 'O giro é tão forte que puxa os inimigos para a chuva de balas.', ['Puxa quem está em volta', 'Um terço a mais de tiros', 'As balas atravessam inimigos'], ['Cada bala causa 28% menos dano'], { dm: .72, mp: 1.4 });
T('pist', 0, 'b', 'Último Passo', 'valsa', 'No fim da dança, você deixa uma dinamite no chão.', ['Dinamite logo à sua frente, cerca de 220%'], ['Balas com 18% menos dano'], { dm: .82, mp: 1.4 });
T('pist', 1, 'a', 'Duas Moedas', 'moeda', 'Uma segunda moeda faz as balas voltarem pelo mesmo caminho.', ['2 sequências de ricochete'], ['Cada tiro causa 40% menos dano'], { dm: .6, mp: 1.45 });
T('pist', 1, 'b', 'Tudo ou Nada', 'moeda', 'Todos os ricochetes vão no mesmo alvo.', ['8 acertos críticos num alvo só'], ['Cada tiro causa 65% menos dano', 'Recarga 20% maior'], { dm: .35, cd: 1.2, mp: 1.35 });
T('pist', 2, 'a', 'Bombas-Filhote', 'dina', 'Cada bomba que explode solta duas bombinhas nos inimigos mais perto.', ['+2 bombinhas de {42.5}% por bomba'], ['Explosões 15% mais fracas'], { dm: .85, mp: 1.3 });
T('pist', 2, 'b', 'Pavio Curto', 'dina', 'As bombas correm e estouram na metade do tempo, uma empurrando a outra.', ['Explodem em menos de 1,3 s'], ['Área 20% menor', '8% menos dano'], { dm: .92, mp: 1.35 });
T('pist', 3, 'a', 'Cruzamento', 'trem', 'Um segundo trem cruza o caminho do primeiro.', ['2 trens em cruz'], ['Cada um causa 38% menos dano', 'Recarga 10% maior'], { dm: .62, cd: 1.1, mp: 1.45 });
T('pist', 3, 'b', 'Trilhos em Brasa', 'trem', 'Os trilhos continuam em chamas depois que o trem passa.', ['Trilhos queimam por 4 s'], ['Trem com 18% menos dano'], { dm: .82, mp: 1.35 });
T('eng', 0, 'a', 'Torreta Morteiro', 'torreta', 'A torreta troca os rebites por granadas que explodem em área.', ['Tiros explodem em área', 'Cada granada causa 70% mais dano'], ['Atira 55% mais devagar'], { mp: 1.4 });
T('eng', 0, 'b', 'Caldeira Instável', 'torreta', 'A torreta já nasce no limite. Poucas marteladas e ela vai pelos ares.', ['Sobrecarrega com 5 golpes em vez de 10', 'Explosão 5% mais forte e 15% maior'], ['Tiros com 25% menos dano', 'Recarga 10% maior'], { dm: .75, cd: 1.1, mp: 1.4 });
T('eng', 1, 'a', 'Esquadrilha', 'drone', 'Dois drones menores voltam para lutar com você no lugar de um.', ['2 drones ao mesmo tempo'], ['Cada bomba causa 38% menos dano'], { dm: .62, mp: 1.45 });
T('eng', 1, 'b', 'Último Voo', 'drone', 'Quando o combustível acaba, o drone mergulha no inimigo mais perto.', ['Mergulha e explode por {279}%'], ['Bombas com 18% menos dano'], { dm: .82, mp: 1.35 });
T('eng', 2, 'a', 'Encanamento Rompido', 'valvula', 'Depois dos jatos, o cano estoura por baixo da terra e abre gêiseres em fila.', ['4 gêiseres que atordoam'], ['Jatos com 22% menos dano', 'Recarga 10% maior'], { dm: .78, cd: 1.1, mp: 1.4 });
T('eng', 2, 'b', 'Panela de Pressão', 'valvula', 'O vapor não vai embora: fica fervendo à sua frente.', ['Nuvem que fere e deixa lento por 4 s'], ['Jatos com 25% menos dano'], { dm: .75, mp: 1.35, tg: 'dur' });
T('eng', 3, 'a', 'Mochila de Foguetes', 'meka', 'O Meka vem com lançadores nos ombros.', ['Salva de 4 foguetes a cada 3 s'], ['Minigun com 25% menos dano', 'Recarga 10% maior'], { cd: 1.1, mp: 1.45 });
T('eng', 3, 'b', 'Contrato Curto', 'meka', 'O Meka fica menos tempo e se despede em grande estilo.', ['Explosão final 90% mais forte e 20% maior', 'Recarga 20% menor'], ['Luta por 8 s em vez de 15'], { cd: .8, mp: 1.35 });
T('bardo', 0, 'a', 'Acorde Aberto', 'harpa', 'A segunda mão responde: outra rajada de notas sai logo depois.', ['Duas rajadas'], ['Cada nota causa 34% menos dano'], { dm: .66, mp: 1.45 });
T('bardo', 0, 'b', 'Nota Sustentada', 'harpa', 'O último cristal continua vibrando no chão.', ['Deixa um acorde no chão por 3,5 s', 'Fere inimigos e cura aliados'], ['Suporta com 20% menos dano'], { dm: .8, mp: 1.4 });
T('bardo', 1, 'a', 'Contraponto', 'alaude', 'Uma segunda aura, mais larga, responde entre um pulso e outro.', ['Pulso extra 40% mais largo, com metade da força'], ['Suporta com 12% menos dano', 'Recarga 12% maior'], { dm: .88, cd: 1.12, mp: 1.45 });
T('bardo', 1, 'b', 'Serenata', 'alaude', 'A aura fica tocando sozinha onde você estava.', ['A aura fica no lugar', 'Área 30% maior', 'Dura 50% mais'], ['Não acompanha você'], { mp: 1.35 });
T('bardo', 2, 'a', 'Rei da Manada', 'flauta', 'Em vez de muitos, um só, do tamanho de uma casa.', ['Um javali gigante que atravessa tudo', 'Causa o triplo e atordoa', 'No fim, pisa o chão e acerta em volta'], ['Só um javali', 'Recarga 10% maior'], { cd: 1.1, mp: 1.35 });
T('bardo', 2, 'b', 'Debandada', 'flauta', 'Outra manada vem de todos os lados e se encontra no alvo.', ['+6 javalis em volta do alvo', 'Puxa todos para uma briga no meio, que termina num estouro'], ['Cada javali causa menos dano'], { dm: .85, mp: 1.4 });
T('bardo', 3, 'a', 'Metamorfose', 'ocarina', 'Quando a música acaba, as borboletas em volta de você estouram em pó venenoso.', ['Termina num estouro de {260}% à sua volta'], ['Os efeitos em você duram 25% menos'], { mp: 1.4 });
T('bardo', 3, 'b', 'Revoada', 'ocarina', 'As borboletas também pousam nos amigos.', ['Aliados ganham metade da velocidade e da cura'], ['Você corre 30% menos'], { mp: 1.35 });
T('malog', 0, 'a', 'Cratera Viva', 'marretaL', 'Onde a marreta cai, a lava fica.', ['Deixa uma cratera de lava por 4 s'], ['Impacto com 15% menos dano'], { dm: .85, mp: 1.35 });
T('malog', 0, 'b', 'Peso do Mundo', 'marretaL', 'A marreta é tão pesada que tudo escorrega para perto dela.', ['Puxa os inimigos antes do impacto', 'Atordoa por mais tempo'], ['Recarga 20% maior'], { cd: 1.2, mp: 1.3 });
T('malog', 1, 'a', 'Coroa de Pedra', 'estacas', 'Uma segunda volta de estacas nasce mais longe.', ['Segundo anel, quase o dobro do tamanho'], ['Cada anel causa 25% menos dano'], { dm: .75, mp: 1.4 });
T('malog', 1, 'b', 'Espinha da Terra', 'estacas', 'As estacas correm em linha, uma atrás da outra.', ['Cinco estacas em linha à sua frente'], ['Não protege as suas costas'], { mp: 1.3 });
T('malog', 2, 'a', 'Casca Instável', 'couraca', 'Quando a couraça acaba, ela vai pelos ares.', ['Explode ao acabar por 260% do ataque'], ['Escudo 20% menor'], { mp: 1.3 });
T('malog', 2, 'b', 'Irmãos de Forja', 'couraca', 'A lava também cobre quem luta ao seu lado.', ['Aliados perto ganham 60% do escudo'], ['O seu escudo é 20% menor'], { mp: 1.4 });
T('malog', 3, 'a', 'Gêiseres', 'anelF', 'O chão não aguenta e cospe lava para cima.', ['A cada 2 s, três gêiseres estouram sob os inimigos'], ['Anel com 25% menos dano'], { dm: .75, mp: 1.4 });
T('malog', 3, 'b', 'Boca do Vulcão', 'anelF', 'O círculo fica onde você o abriu, bem maior.', ['Área 40% maior'], ['O círculo não acompanha você'], { mp: 1.2 });
T('weld', 0, 'a', 'Dilúvio de Parafusos', 'trampolim', 'O dedo não sai do gatilho enquanto você está no ar.', ['8 parafusos de 60% durante o salto'], ['Recarga 15% maior'], { cd: 1.15, mp: 1.4, tg: 'proj' });
T('weld', 0, 'b', 'Mola Minada', 'trampolim', 'A cama elástica fica para trás com um presente.', ['Ela explode por 176% depois que você sai'], ['Pouso com 20% menos dano'], { dm: .8, mp: 1.35 });
T('weld', 1, 'a', 'Bastião Granadeiro', 'bastiao', 'O morteiro vira a arma principal.', ['Granadas saem duas vezes mais rápido'], ['Minigun com 30% menos dano'], { mp: 1.4 });
T('weld', 1, 'b', 'Bastião Blindado', 'bastiao', 'Mais chapa, menos conversa.', ['50% mais vida', 'Chega com um portão, que tomba e empurra os inimigos'], ['20% menos dano'], { mp: 1.35 });
T('weld', 2, 'a', 'Sobrepressão', 'pressao', 'O ponteiro passou do vermelho e continuou andando.', ['Mais 15% de velocidade e dano'], ['A pressão come o dobro da vida deles'], { mp: 1.35 });
T('weld', 2, 'b', 'Válvula de Alívio', 'pressao', 'Quando a pressão acaba, ela precisa sair por algum lugar.', ['Depois de 5 s, cada Bastião solta um jato de 190%'], ['Recarga 10% maior'], { cd: 1.1, mp: 1.4 });
T('weld', 3, 'a', 'Solda Quente', 'reagrupa', 'O que pinga da solda vira uma salamandra de fogo.', ['A salamandra corre pela frota por 3 s e queima cada inimigo até 2 vezes, por 90%'], ['Recarga 10% maior'], { cd: 1.1, mp: 1.4 });
T('weld', 3, 'b', 'Kit de Campo', 'reagrupa', 'Sobrou fita para você também.', ['Cura 15% da sua vida e dá um escudo'], ['Recarga 15% maior'], { cd: 1.15, mp: 1.35 });
T('reaper', 0, 'a', 'Sombra Atrasada', 'veuC', 'A sua sombra repete o corte logo depois.', ['O corte se repete com 60% da força'], ['Recarga 20% maior'], { cd: 1.2, mp: 1.4 });
T('reaper', 0, 'b', 'Rastro Podre', 'veuC', 'O caminho por onde você passou apodrece.', ['O caminho envenena por 3 s'], ['Corte com 20% menos dano'], { dm: .8, mp: 1.35 });
T('reaper', 1, 'a', 'Ciranda', 'enxame', 'As almas giram em volta de você antes de sumir.', ['As almas orbitam e ferem quem chega perto'], ['Elas não perseguem'], { mp: 1.3 });
T('reaper', 1, 'b', 'Almas Gordas', 'enxame', 'Metade das almas, o dobro da fome.', ['Cada alma causa 130% mais dano e atravessa um inimigo'], ['Metade das almas'], { mp: 1.35 });
T('reaper', 2, 'a', 'Dupla Sentença', 'sentenca', 'A foice volta pelo mesmo caminho.', ['Um segundo corte com 60% da força'], ['Recarga 15% maior'], { cd: 1.15, mp: 1.4 });
T('reaper', 2, 'b', 'Lua Cheia', 'sentenca', 'O corte dá a volta inteira.', ['Acerta em todas as direções'], ['20% menos dano'], { dm: .8, mp: 1.3 });
T('reaper', 3, 'a', 'Última Safra', 'colheita', 'No fim, as mãos puxam tudo para o centro e estouram.', ['Termina puxando e causando 240%'], ['Cura 30% menor'], { mp: 1.4 });
T('reaper', 3, 'b', 'Jardim que Anda', 'colheita', 'As mãos seguem os seus passos.', ['A área acompanha você'], ['Área 15% menor'], { mp: 1.35 });
T('dread', 0, 'a', 'Segundo Florescer', 'lirioN', 'O mesmo caminho é cortado de novo, quando ninguém mais espera.', ['O corte se repete com 60% da força'], ['Recarga 20% maior'], { cd: 1.2 });
T('dread', 0, 'b', 'Passo sem Sombra', 'lirioN', 'A sombra demora a perceber que ela já foi.', ['Avança 11 metros em vez de 7'], ['15% menos dano'], { dm: .85 });
T('dread', 1, 'a', 'Pacto Profundo', 'pactoS', 'Molag Hul gosta de quem não pechincha.', ['Dura 5 segundos e cura 50% da vida'], ['Custa 60% da vida atual']);
T('dread', 1, 'b', 'Sangue Frio', 'pactoS', 'Só o suficiente. Nem uma gota a mais.', ['Custa só 30% da vida atual'], ['20% de velocidade e 22% de cura']);
T('dread', 2, 'a', 'Ferida Aberta', 'feridaI', 'Ninguém fecha o que ela abriu.', ['O sangramento quase dobra'], ['Corte com 15% menos dano']);
T('dread', 2, 'b', 'Três Feridas', 'feridaI', 'O chão racha em leque.', ['Três cortes abertos em leque'], ['Cada um mais fraco']);
T('dread', 3, 'a', 'Primavera Longa', 'jardimE', 'Os lírios esqueceram de murchar.', ['O jardim fica mais 4 segundos'], ['Devolve 80% do que guardou']);
T('dread', 3, 'b', 'Jardim Faminto', 'jardimE', 'Raízes também têm sede.', ['Quem pisa nele sangra sem parar'], ['Recarga 15% maior'], { cd: 1.15 });
// Runas de Poder das versões antigas viram Técnicas da classe
const VELHAS = { pLanca: '0a', pOrbe: '2a', pLaminas: '2b', pTotem: '1a', pPasso: '3a', pTornado: '1a' }, SLI = { elmo: 0, peito: 1, botas: 2, amuleto: 3 };
export const troca = (k, cls, sl) => VELHAS[k] ? cls + (sl in SLI ? SLI[sl] : VELHAS[k][0]) + VELHAS[k][1] : k;
// ---------- onde cada runa entra ----------
const BASEL = { mago: ['efogo', 'egelo', 'eraio'], necro: ['ealma'], bardo: ['eluz'], malog: ['efogo'] }, base = (cls, i) => [...TAG[cls][i], ...(i < 5 ? ['e' + (EST[cls]?.sk || CLS[classeDe(cls)].sk)[i].el] : BASEL[cls] || ['efis'])];
const pede = (r, tg, i) => (!r.rq || r.rq.some(q => tg.includes(q))) && !(r.nao && r.nao.some(q => tg.includes(q))) && !(r.atk === 0 && i === 5);
export const tagsDe = (cls, i, ru = []) => { const t = base(cls, i); for (const k of ru) { const r = RUNES[k]; if (r && r.tg && (r.tec ? r.i === i : pede(r, base(cls, i), i))) t.push(r.tg); } return t; };
export const serve = (k, cls, i, ru = []) => { const r = RUNES[k]; return !!r && (r.tec ? r.cls === (EST[cls]?.sk ? cls : classeDe(cls)) && r.i === i : pede(r, tagsDe(cls, i, ru), i)); };
// Runa encaixada que não combina com a arma da mão dorme: continua no lugar e volta a valer quando a arma troca
const LADOS = cls => [cls, ...Object.keys(EST).filter(k => EST[k].c === cls)], modoR = v => est(v) || v.cls;
export const armaR = modoR, dorme = (k, v, sl, ru = []) => !LINK[sl].some(i => serve(k, modoR(v), i, ru));
// Cada arma tem o seu próprio conjunto de runas: rs é o da arma na mão (rsw diz qual) e rs2 é o da outra, guardado. Nada se perde na troca
export function runasDaArma(v) {
  if (!temDuas(v.cls)) return; const L = Object.keys(DUAS[v.cls]), w = v.eq.arma?.w || v.rsw || L[0];
  if (!v.rsw) { v.rsw = w; v.rs2 = v.rs2 || {}; for (const s in v.rs) { const fora = v.rs[s].filter(k => dorme(k, v, s, v.rs[s])); if (!fora.length) continue; v.rs[s] = v.rs[s].filter(k => !fora.includes(k)); v.rs2[s] = [...(v.rs2[s] || []), ...fora]; } }
  if (w !== v.rsw) { const q = v.rs; v.rs = v.rs2 || {}; v.rs2 = q; v.rsw = w; }
}
export const cabe = (k, cls, sl, ru = []) => LADOS(cls).some(c => LINK[sl].some(i => serve(k, c, i, ru)));
export const porque = (k, cls, sl, ru = []) => { const r = RUNES[k]; if (r.tec) return r.cls !== (EST[cls]?.sk ? cls : classeDe(cls)) ? classeDe(r.cls) === classeDe(cls) ? 'É da outra arma' : 'É de outra classe' : r.i !== LINK[sl][0] ? 'É de outra habilidade' : ''; if (LINK[sl].some(i => serve(k, cls, i, ru))) return ''; return r.rq && !LINK[sl].some(i => r.rq.some(q => tagsDe(cls, i, ru).includes(q))) ? 'Só em habilidade com ' + r.rq.map(q => TAGN[q]).join(' ou ') : 'Não combina com esta habilidade'; };
// ---------- encaixes: são do herói, um conjunto por tecla. Começa com 2 e só os orbes raros abrem o 3º, o 4º e o 5º ----------
export const ENC0 = 2, ENCX = 5, encDe = (v, s) => Math.max(ENC0, Math.min(ENCX, (v.ens && v.ens[s]) | 0));
// A runa nativa da peça equipada soma sem ocupar encaixe, se servir na habilidade e não repetir
export const nativa = (v, s) => { const k = v.eq[s] && v.eq[s].ru && v.eq[s].ru[0], L = (v.rs && v.rs[s]) || []; return k && RUNES[k] && !L.includes(k) && cabe(k, v.cls, s, L) && !(RUNES[k].tec && L.some(r => RUNES[r].tec)) ? k : ''; };
export const ruDe = (v, s) => { const L = (v.rs && v.rs[s]) || [], k = nativa(v, s); return k ? [...L, k] : L; };
// Runas mais raras (pedido do João, 02/01/2027): RARA corta toda queda sorteada, e a nativa das peças também (era .04, .08, .14, .2, .28)
export const RARA = .35, NATIVA = [.015, .03, .05, .07, .1], sorteiaNativa = (cls, sl, lv, r, rnd = Math.random) => !CLS[cls] || rnd() >= NATIVA[r] ? [] : brotaRuna(cls, sl, lv, rnd);
export const brotaRuna = (cls, sl, lv, rnd = Math.random) => { for (let n = 0; n < 14; n++) { const k = rndRune(lv, rnd, cls); if (cabe(k, cls, sl)) return [k]; } return []; };
// Orbes de encaixe: peso 1 num monstro comum, 70 num chefe
export const rndEnc = (lv, w, rnd = Math.random) => { if (lv < 8 || rnd() >= .00035 * w) return ''; const u = rnd(); return lv >= 50 && u < .07 ? 'enc5' : lv >= 25 && u < .3 ? 'enc4' : 'enc3'; };
// Tira da peça o que não serve mais (runa que dependia de outra, versão antiga)
export const arruma = (it, cls, devolve) => { for (let n = 0; n < 5; n++) { const x = it.ru.findIndex((k, i) => !cabe(k, cls, it.sl, it.ru) || it.ru.indexOf(k) !== i || RUNES[k].tec && it.ru.findIndex(q => RUNES[q].tec) !== i); if (x < 0) break; devolve(it.ru.splice(x, 1)[0]); } };
// ---------- servos: cada morto-vivo tem os próprios encaixes ----------
export const encS = v => v.lv >= 25 ? 2 : 1;
export const tagsS = D => ['e' + (D.el || 'fis'), ...(D.pj ? ['proj', ...(D.sp2 ? ['area'] : [])] : D.ar ? ['corte', 'area'] : ['corte'])];
export const serveS = (k, D) => { const r = RUNES[k]; return !!r && !r.tec && r.sv !== 0 && pede(r, tagsS(D), 0); };
export function modsS(v, D, n) { const M = NEU(); for (const k of ((v.svr || [])[n] || []).slice(0, encS(v))) if (serveS(k, D)) { M.L.push(k); M.n++; M.mp *= RUNES[k].mp; RUNES[k].f(M); } return M; }
// ---------- gravar ----------
// Era 120, 320, 800 e 2.200 moedas, com perto da metade do material
const CU = [0, [600, { po: 8, lasca: 8 }, 6], [2000, { po: 15, lasca: 15, tinta: 4 }, 10], [6000, { po: 26, lasca: 26, tinta: 10, selo: 2 }, 14], [18000, { po: 45, lasca: 45, tinta: 20, selo: 6, olhov: 2 }, 18]];
export const runeCost = k => { const r = RUNES[k], [gold, m, n] = CU[r.t]; return { gold, m: { ...m, [r.m]: (m[r.m] || 0) + n } }; };
export const runePo = k => ({ po: RUNES[k].t * 2, lasca: RUNES[k].t * 2 - 1 });
export const rndRune = (lv = 1, rnd = Math.random, cls) => { const u = rnd() * (1 + lv * .004), t = u > .985 ? 4 : u > .86 ? 3 : u > .5 ? 2 : 1, L = Object.keys(RUNES).filter(k => RUNES[k].t === t && (RUNES[k].tec ? RUNES[k].cls === cls : !cls || PIECE.some((s, i) => serve(k, cls, i, ['onda'])))); return L[rnd() * L.length | 0] || 'perfura'; };
export const NEU = () => ({ L: [], n: 0, dm: 1, cd: 1, mp: 1, ar: 1, kb: 1, sp: 1, tz: 1, du: 1, nc: 1, critd: 0, fork: 0, ret: 0, multi: 0, perf: 0, chain: 0, home: 0, eco: 0, expl: 0, shard: 0, trail: 0, el: '', sangue: 0, leech: 0, crit: 0, exe: 0, gig: 0, atd: 0, ma: 0, va: '', ad: [], vul: 0, i: 0, emb: 0, cad: 0, livre: 0, mk: 0, pt: 0, lg: 0, cheio: 0, cc: 0, qb: 0 });
export function mods(v, c) {
  const md = modoR(v), A = [0, 1, 2, 3, 4, 5].map(i => { const M = NEU(), ru = ruDe(v, PIECE[i]); M.i = i; if (c) M.ar *= Math.sqrt(1 + (c.area || 0) / 100); for (const k of ru) { if (!serve(k, md, i, ru)) continue; const r = RUNES[k]; M.L.push(k); M.n++; M.mp *= r.mp; r.f(M); } if (c) { const w = i < 4 ? i : -1; if (w >= 0) { M.dm *= 1 + (c['s' + w + 'd'] || 0) / 100; M.cd *= 1 - (c['s' + w + 'c'] || 0) / 100; } if (i === 4) M.dm *= 1 + (c.ultd || 0) / 100; if (i === 5) M.dm *= 1 + (c.basd || 0) / 100; if (i < 5) { M.dm *= 1 + (c.skd || 0) / 100; M.mp *= 1 + (c.mpc || 0) / 100; } } M.ma = M.sangue ? 0 : Math.max(0, Math.round((M.mp - 1) * 40) / 10); return M; });
  for (const s in v.eq) { const u = v.eq[s] && UNICOS[v.eq[s].uq]; if (u && u.f) { const n = LINK[s]; u.f(A, n, v, c); } } A.vul = [0, 1, 2, 3, 5].reduce((s, i) => s + (A[i].vul || (i === 5 ? A[4].vul : 0)), 0); if (v.cls === 'necro') A[1].svm = tropa(v).reduce((s, k, n) => s + (modsS(v, SERVO[k], n).mp - 1) * .35, 0); return A;
}
// Habilidade já com runas: nome, elemento, custo e recarga de verdade
export function skillOf(v, i, M = mods(v)[i]) { const b = skDe(v)[i], q = M.va && RUNES[v.cls + i + M.va], x = v.cls === 'necro' && i === 1 ? M.svm || 0 : 0; return { ...b, n: q ? q.n : b.n, base: b.n, d: q ? q.d : b.d, el: M.el || b.el, cd: b.cd * M.cd, mp: M.sangue ? 0 : Math.round(b.mp * (M.mp + x)), blood: M.sangue, M }; }
export const ELN = { luz: 'luz', vento: 'vento', fogo: 'fogo', gelo: 'gelo', raio: 'raio', fis: 'dano físico', alma: 'alma', veneno: 'veneno' };
// Frase que explica a combinação das runas
export function combo(M) { const o = []; if (M.onda) o.push('solta o corte à frente'); if (M.roda) o.push('sai em seis direções'); if (M.orb) o.push('gira em volta de você'); if (M.esp) o.push('serpenteia'); if (M.fork && M.ret) o.push('divide no primeiro alvo e as partes voltam para você'); else if (M.fork) o.push('divide no primeiro alvo'); else if (M.ret) o.push('volta para você'); if (M.multi) o.push(`+${M.multi * 2} projéteis`); if (M.chain) o.push('salta entre alvos'); if (M.perf) o.push('atravessa'); if (M.home) o.push('persegue'); if (M.eco) o.push('se repete'); if (M.casc) o.push('abre para os lados'); if (M.vor) o.push('puxa'); if (M.expl) o.push('explode'); if (M.fim) o.push('explode no fim'); if (M.shard) o.push('solta estilhaços'); if (M.trail) o.push('marca o chão'); if (M.arc) o.push('solta faíscas'); if (M.ven) o.push('envenena'); for (const [e, f] of M.ad) o.push(`+${Math.round(f * 100)}% de ${ELN[e]}`); if (M.mk) o.push('marca o alvo'); if (M.emb) o.push('solta suas pernas'); if (M.cad) o.push('acelera a cada acerto'); if (M.livre) o.push('às vezes volta na hora'); if (M.pt) o.push('dói mais de perto'); if (M.lg) o.push('dói mais de longe'); if (M.cheio) o.push('castiga quem está inteiro'); if (M.exe) o.push('termina os feridos'); if (M.gig) o.push('derruba os grandes'); if (M.atd) o.push('atordoa'); if (M.cc) o.push('corta a cura'); if (M.qb) o.push('quebra a defesa'); if (M.fur) o.push('cresce com pouca vida'); if (M.casca) o.push('protege'); if (M.sif) o.push('devolve mana'); if (M.colh) o.push('volta antes a cada derrota'); if (M.ava) o.push('rende mais itens'); return o.join(', '); }
export const pedra = k => pedraDe(RUNES[k], GRUPO[RUNES[k].g].f);
const vir = n => n.toFixed(2).replace('.', ',').replace(/,?0+$/, '');
// Linhas da descrição: o que dá, o que tira e quanto pesa na mana
export const linhas = k => { const r = RUNES[k]; return `<div class="rl2"><i style="color:${GRAU[r.t].c}">${GRUPO[r.g].n} · ${GRAU[r.t].n}</i>${r.mais.map(t => `<p class="mais">${t}</p>`).join('')}${r.menos.map(t => `<p class="menos">${t}</p>`).join('')}${r.mp === 1 ? '' : `<p class="${r.mp > 1 ? 'mana' : 'mais'}">Custo de mana x${vir(r.mp)}</p>`}</div>`; };
