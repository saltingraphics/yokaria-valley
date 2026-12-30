// Ascensão: dez talentos por classe, liberados pela estátua do Santuário do Despertar. Só dado e conta; os efeitos ficam em ascensaosim.js.
// Talento i (0 a 9) é o pequeno do caminho; i + 10 é o grande, que só abre com o pequeno. Cada um custa 1 ponto, e são 8 pontos no total
import { talArma } from './estilos.js';
import { pontosAsc } from './santuario.js';
export const NTAL = 10;
// O que os pequenos dão, repetindo em volta da roda
export const PEQ = [['coracao', 'Vida', '+3% de vida', 'hpp', 3], ['rMuro', 'Defesa', '+3% de defesa', 'defp', 3], ['run', 'Passo', '+2% de velocidade', 'vel', 2], ['rPulso', 'Recarga', '+2% de recarga mais rápida', 'cd', 2], ['book', 'Mana', '+4% de mana', 'mpp', 4]];
// [ícone, nome, o que faz, arma que pede]
export const ASC = {
  espada: [
    ['estrela','Mestre de Armas','Trocar de arma solta uma onda que empurra quem estiver perto'],
    ['arma','Sol na Lâmina','A cada 4 acertos, a espada solta uma onda de luz','Só com a espada'],
    ['run','Investida Dupla','A Investida Solar guarda duas cargas'],
    ['shield','Guarda Perfeita','Levantar o escudo na hora do golpe devolve o dano'],
    ['ultS','Estandarte da Aurora','A suprema deixa um estandarte por 8 segundos: quem está perto sofre 15% menos dano e não fica envenenado'],
    ['coracao','Fôlego de Batalha','Com menos de 35% da vida, você recupera 3% por segundo'],
    ['leap','Passo do Falcão','Derrotar alguém recarrega a Queda do Falcão'],
    ['rMarreta','Quebra-Muralha','Seu atordoamento funciona em chefe por meio segundo. Uma vez a cada 20 segundos'],
    ['ADAGA','Dança das Facas','Esquivar lança quatro facas em volta','Só com as adagas'],
    ['fire','Sangue Quente','Quanto mais inimigos por perto, mais depressa a suprema carrega'],
  ],
  mago: [
    ['spark','Mãos Trocadas','Depois de trocar de arma, a próxima magia sai sem recarga'],
    ['CAJADO','Palavra de Poder','Segurar a magia do cajado carrega ela: sai maior e atravessa','Só com o cajado'],
    ['fire','Coração de Brasa','Quem cai queimando explode'],
    ['hole','Olho do Vazio','A Singularidade puxa de mais longe e explode numa área bem maior'],
    ['ultM','Céu em Pedaços','O Meteoro do Véu traz três meteoros menores'],
    ['book','Livro Proibido','Sem mana, a magia sai do mesmo jeito e gasta vida'],
    ['run','Passo Etéreo','A esquiva deixa no chão o elemento da última magia'],
    ['ice','Inverno Longo','Quem você congela fica preso 1 segundo a mais'],
    ['bastao','Punho do Véu','Golpes de perto levam o elemento da última magia','Só com o cajado de guerra'],
    ['bolt','Voz do Trovão','Seus críticos chamam um raio, um por segundo'],
  ],
  arco: [
    ['fan','Leque Perfeito','O Leque de Flechas dispara três flechas a mais, que seguem em frente'],
    ['pierce','Vendaval Vivo','A Flecha Vendaval volta e acerta de novo'],
    ['rLonge','Alcance da Águia','Suas flechas voam o dobro da distância'],
    ['run','Dois Passos','Você pode esquivar duas vezes seguidas'],
    ['ultA','Cinzas da Fênix','Ao cair, você volta com 40% da vida. Uma vez a cada 3 minutos'],
    ['trap','Raiz Faminta','Quem fica preso na armadilha perde vida, e parte dela vai para você'],
    ['folha','Veneno da Mata','Três acertos seguidos no mesmo alvo envenenam'],
    ['estrela','Marca da Presa','Suas flechas fazem curva até o inimigo mais perto'],
    ['rVeloz','Corda Viva','Derrotar alguém deixa você atirar correndo por 4 segundos'],
    ['rain','Chuva sem Nuvem','A Chuva de Flechas segue o inimigo'],
  ],
  bardo: [
    ['arvore','Raízes do Mundo','A Yggdrasil levanta os aliados caídos'],
    ['harpa','Acorde Partido','As notas do Arpejo de Cristal se dividem quando acertam'],
    ['flauta','Estouro da Manada','Os javalis dão meia-volta e atropelam de novo'],
    ['nota','Duas Músicas','Duas músicas diferentes em seguida tocam juntas por 4 segundos'],
    ['run','Andamento Rápido','Aliados por perto andam 8% mais rápido'],
    ['book','Nota de Rodapé','Você começa cada luta com 4 notas no livro'],
    ['shield','Plateia Fiel','Cada aliado por perto corta 4% do dano que você recebe'],
    ['coracao','Cura que Sobra','A cura que passa da vida cheia vira escudo'],
    ['ocarina','Casulo','As borboletas também cobrem o aliado mais ferido'],
    ['alaude','Aura sem Fim','A Aura do Alaúde dura 3 segundos a mais'],
  ],
  necro: [
    ['erguer','Mais um Caixão','Um servo a mais, mas todos ficam um pouco mais fracos'],
    ['cranio','Poucos e Fortes','Metade dos servos, mas gigantes: cada um vale por dois'],
    ['alma','Coral dos Mortos','A Alma Penada sai em dupla'],
    ['jaula','Jaula Faminta','Quem cai dentro da jaula vira servo por 15 segundos'],
    ['ultC','Fome sem Fim','A caveira da suprema morde duas vezes'],
    ['book','Pacto','Suas magias gastam vida no lugar de mana'],
    ['run','Passo do Fantasma','Esquivar faz os inimigos perderem você por 1 segundo'],
    ['shield','Muro de Ossos','A Jaula de Ossos também põe um escudo em você'],
    ['ceifa','Foice Larga','A Ceifa puxa os inimigos para perto de você'],
    ['folha','Peste','Seu dano de alma também envenena'],
  ],
  pist: [
    ['ultP','Hora Extra','A suprema prende o tempo por 2 segundos a mais'],
    ['pistola','Duas Mãos','Cada tiro mira sozinho em um inimigo diferente','Só com pistola ou rifle'],
    ['valsa','Valsa Final','A Valsa de Chumbo dá um giro a mais'],
    ['moeda','Sempre Cara','Se a Moeda derrotar alguém, ela recarrega na hora'],
    ['dina','Bombas-Filhote','Cada bomba da Dinamite solta duas bombinhas nos inimigos mais perto'],
    ['trem','Segundo Vagão','O Trem das Seis passa duas vezes'],
    ['estrela','Procurado','O primeiro que você acerta vira Procurado: ao cair, deixa o dobro de ouro e recarrega sua esquiva'],
    ['rLonge','Olho de Vidro','Parado por 1 segundo, o próximo tiro atravessa tudo'],
    ['ESCOPETA','Bala de Canhão','O tiro explode no primeiro alvo','Só com escopeta ou sniper'],
    ['run','Rolamento','Depois de esquivar, o próximo tiro é crítico'],
  ],
  eng: [
    ['meka','Meka de Estimação','O Meka fica 10 segundos a mais'],
    ['torreta','Mais uma Torreta','Uma torreta a mais no chão, mas todas atiram um pouco mais devagar','Só com a chave'],
    ['torreta','Esquadrão','Outra torreta a mais no chão, com o mesmo preço','Só com a chave'],
    ['chave','Chave Mestra','Bater numa máquina faz ela repetir o último ataque','Só com a chave'],
    ['shield','Oficina Blindada','Toda máquina nasce com um escudo'],
    ['estrela','Hora do Serviço','A suprema também conserta todas as suas máquinas'],
    ['drone','Drone de Guarda','Depois do ataque, o drone nunca vai embora, mas solta menos bombas'],
    ['reagrupa','Peças de Reposição','Um Bastião caído volta sozinho em 20 segundos','Só com a parafusadeira'],
    ['bastiao','Segundo Bastião','Um Bastião a mais na frota, mas todos batem um pouco mais fraco','Só com a parafusadeira'],
    ['bastiao','Terceiro Bastião','Outro Bastião a mais, com o mesmo preço','Só com a parafusadeira'],
  ],
};
// Quem ainda não tem arma para usar o talento: ele aparece na roda, mas espera as armas novas
const PEND = { mago: [1], eng: [7, 8, 9], weld: [0, 1, 2, 3, 6] };
export const ascDe = c => c === 'weld' ? 'eng' : c, temAsc = c => Object.hasOwn(ASC, ascDe(c)), espera = (c, i) => (PEND[c] || []).includes(i);
export const talPode = (v, i) => temAsc(v.cls) && i >= 0 && i < NTAL * 2 && (i < NTAL || !espera(v.cls, i - NTAL));
export const talDe = v => (v.asc && v.asc.t && v.asc.t[ascDe(v.cls)]) || [], livreAsc = v => Math.max(0, pontosAsc(v.asc) - talDe(v).length);
// Entra na conta dos atributos: soma os pequenos e marca os grandes em o.as
export function somaAsc(v, o) { const L = talDe(v); if (!L.length || !temAsc(v.cls)) return; for (const i of L) if (i < NTAL) { const q = PEQ[i % 5]; o[q[3]] = (o[q[3]] || 0) + q[4]; } else if (!espera(v.cls, i - NTAL) && talArma(v, i - NTAL)) (o.as || (o.as = {}))[i - NTAL] = 1; if (o.as && v.cls === 'eng') o.torx = (o.as[1] ? 1 : 0) + (o.as[2] ? 1 : 0); if (o.as && v.cls === 'weld') o.basx = (o.as[8] ? 1 : 0) + (o.as[9] ? 1 : 0); }
// Tropa do Necromante com os dois talentos que mexem no tamanho dela
export const vagaAsc = (v, n) => { if (v.cls !== 'necro') return n; const L = talDe(v); if (L.includes(10)) n++; return L.includes(11) ? Math.ceil(n / 2) : n; };
