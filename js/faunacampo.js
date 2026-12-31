// Fichas dos 60 bichos do Yoka Studio (js/fauna): vida, golpes, onde moram e o que o bestiário diz. Sem tela.
import { bestiario } from './fauna.js';
const TXT = `fagulha|Mora em chaminé. Reclama da fumaça que ele mesmo faz.
escoria|Troca de casca quando a lava esfria. A casca velha ainda belisca.
pavio|O pavio é curto. Os dois.
lacraia|Atravessa vidro derretido para cortar caminho.
cauterio|Fecha a ferida que ele mesmo abriu e chama de favor.
fornalha|Late fagulha. Quando para de latir, corra.
freira|Leu seu futuro na caldeira. Ficou com pena.
ariete|O muro de Brasamorta tem doze buracos. Todos do tamanho da testa dele.
fundidor|Compra almas usadas, paga por quilo.
vesuvia|Voa baixo de propósito, para ver as sombras fugirem.
cratera|Dormia dentro do vulcão. O vulcão pediu para ele sair.
abaddon|Reina sobre a cinza porque já queimou o resto.
semente|Morde o dedo de quem planta sem pedir licença.
libelula|Só aparece onde a lua encosta na água.
agarico|Anda dormindo. Bate dormindo também.
vespa|A rosa é bonita. O resto do corpo discorda.
sino|Se você ouviu o sino, ela já ouviu você.
capuz|Rouba amoras, botões e a sua vez de atacar.
raiz|Tece com raiz viva. A teia cresce enquanto você olha.
musgo|Fica parado até virar paisagem. Depois pula.
orquidea|Tem perfume de sobremesa e boca de armadilha.
cervo|A nascente começa onde ele pisa. Briga por cada gota.
salice|Mudou de bosque andando. O bosque foi junto.
mariposa|Cada asa guarda um sonho roubado. Faltam poucos para mil.
batedor|Largou a muralha e levou os virotes.
pugil|Foi campeão até proibirem o bronze.
rapina|Expulso da guarda por duelar com a própria guarda.
pique|Perdeu o batalhão na neblina. Continua em formação.
viuva|São sete facas. Ela só avisa sobre seis.
escudo|Não ataca primeiro. Também não sai da frente.
juiza|Já decidiu a sentença. O julgamento é por educação.
artifice|A ponte que ele protegia caiu. Foi ele.
gralha|As gralhas contam tudo para ele, até mentira.
coroa|Jurou proteger um rei que ninguém mais lembra.
sinoaco|Cada badalada derruba uma telha em Valdória.
estandarte|Segurou a última muralha sozinho. Ainda está segurando.
doninha|Veste os ossos de quem riu do tamanho dela.
feneco|Some no cipó e aparece na sua mochila.
lebre|O chute dela tem nome. O nome é impublicável.
coruja|Pisca um olho de cada vez para nunca perder você.
lobo|Afia o machado no escuro, pelo som.
puma|A cicatriz tem história. Quem perguntou também ganhou uma.
javali|Quebrou a presa numa árvore. A árvore não existe mais.
iguana|O brejo é dele até onde o tridente alcança.
alce|Traz o inverno nos chifres e não limpa os cascos.
urso|O abraço é sincero. Esse é o problema.
bufalo|O trovão chega depois dele.
mamute|Lembra do mundo antes do deserto e sente falta.
escaravelho|Empurra o sol todo dia. Acha que é ele quem manda.
rato|Vende areia no deserto. Dentro de um pote que explode.
escorpiao|O ferrão é joia. O veneno vem de brinde.
urubu|Não tem pressa nenhuma.
naja|Quebrou uma vez e foi colada com ouro. Ficou pior.
caravaneiro|Cobra pedágio numa estrada que ele mesmo enterrou.
chacal|Pesa o coração dos mortos. Dos vivos, também aceita.
genio|Três desejos, todos dele.
dromedario|Carrega água para sete dias e raiva para oito.
basilisco|Olhou para um lago. Hoje o lago é uma salina.
verme|A duna que se mexe não é vento.
obelisco|Guarda três túmulos. Um está vazio e é do seu tamanho.`;
const DES = Object.fromEntries(TXT.split('\n').map(l => l.split('|'))), BIO = { inferno: ['wvul'], fadas: ['wfad'], coroa: ['wpla', 'wsav'], feras: ['wsel', 'wgig'], dunas: ['wdes', 'wcan', 'wsal'] }, FR = { inferno: 'gelo', fadas: 'fogo', coroa: 'raio', feras: 'fogo', dunas: 'gelo' }, DR = { inferno: 'nucleo', fadas: 'cristal', coroa: 'ferro', feras: 'presa', dunas: 'ambar' };
// o gesto do corpo escolhe o golpe de perto; o efeito desenhado escolhe o segundo
const PERTO = { 'pinça': 'corte', morde: 'mordida', sopro: 'lufada', chifre: 'avanco', voa: 'pulo', salta: 'pulo', cauda: 'patada', evoca: 'sombra', entoar: 'soco', ergue: 'circulo', esmaga: 'esmaga', bate: 'clava', atira: 'flecha', gira: 'serra', duplo: 'foice', chuta: 'patada', estoca: 'avanco', soco: 'soco', corta: 'corte' };
const LONGE = { cone: 'areia', cruz: 'foice', bomba: 'pedra', corte: 'corte', orbe: 'sombra', falha: 'onda', abalo: 'esmaga', chuva: 'nevasca', 'lança': 'leque', folha: 'vendaval', pulso: 'lufada', espinho: 'raizes', raio: 'faisca3' };
const TIRA = new Set(['sopro', 'evoca', 'entoar', 'ergue', 'atira']);
const FASE = { cratera: ['O chão racha até onde a vista alcança.', 'magma', 'meteoros'], abaddon: ['"Ajoelhe. Vai cair cinza."', 'meteoros', 'eclipse'], salice: ['As raízes saem da terra.', 'raizes', 'terremoto'], mariposa: ['Mil asas abrem ao mesmo tempo.', 'casulo', 'eclipse'], sinoaco: ['O sino toca sozinho.', 'terremoto', 'investida'], estandarte: ['"A muralha sou eu."', 'investida', 'laminas'], bufalo: ['O céu responde ao casco.', 'faisca3', 'investida'], mamute: ['Os ancestrais acordaram.', 'avalanche', 'terremoto'], verme: ['A areia começa a girar.', 'onda3', 'terremoto'], obelisco: ['O terceiro túmulo se abre.', 'laminas', 'eclipse'] };
export const REGIAO = {}; // de que reino é cada bicho: decide os conjuntos e as katanas que ele larga
export const BIOREG = Object.fromEntries(Object.entries(BIO).flatMap(([r, l]) => l.map(b => [b, r]))); // reino de cada pedaço do mapa
export const FMOBS = {}, FVIVE = {}, COLOSSOS = [];
for (const D of bestiario) {
  const { k, id, h, c } = D, perto = PERTO[D.gesto], longe = c === 'inferno' && D.efeito === 'cone' ? 'brasa' : LONGE[D.efeito], tira = TIRA.has(D.gesto), mv = [...new Set([perto, longe, ...(tira ? ['soco'] : h > 2.6 ? ['esmaga'] : ['avanco'])])], r = Math.round(Math.max(.42, Math.min(2.5, .2 + h * .25)) * 100) / 100, b = { n: D.n, r, c: D.cores[0], c2: D.cores[2], b: 'mv', d: DES[id], w: FR[c], vz: 1, fa: 1 };
  REGIAO[k] = c;
  if (h >= 5) { const [f, a, z] = FASE[id], hp = Math.round((320 + h * 22) / 10) * 10000; FMOBS[k] = { ...b, hp, at: Math.round(300 + h * 6), sp: 2.8, xp: 32, g: 4200, boss: true, chef: 1, mv: [...new Set([perto, longe, 'esmaga'])], dr: [DR[c], 1], pes: 1, fases: [{ hp: .66, f, mv: [a] }, { hp: .32, f: 'A força dele dobra o ar em volta.', mv: [z] }] }; COLOSSOS.push([k, BIO[c]]); }
  else { const hp = Math.round(150 + h * 95), n = h < 1.4 ? 5 : h < 2.6 ? 4 : 2; FMOBS[k] = { ...b, hp, at: Math.round(22 + h * 1.4), sp: Math.round((5 - h * .55) * 10) / 10, xp: Math.round(hp / 4.6), g: Math.round(hp / 8), mv, dr: [DR[c], .85], ...(tira ? { dist: 7 } : {}), ...(h > 2.6 ? { pes: 1 } : {}) }; for (const q of BIO[c]) (FVIVE[q] ||= []).push([k, n]); }
}
