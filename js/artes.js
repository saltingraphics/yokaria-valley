// Artes das Armas: três trilhas por classe, cada uma presa a um tipo de arma. Só dado e conta; os efeitos ficam em artesim.js.
// Passivas dão atributo, Ascensão muda a classe, e as Artes mudam como a arma funciona. 1 ponto a cada 10 níveis, 10 no total.
// Nó i: trilha * 12 + passo * 3 + (0 pequeno de cima, 1 pequeno de baixo, 2 grande). É o número que vai salvo: não mudar a ordem
import { est } from './estilos.js';
export const NTRI = 3, NPAS = 4, NNO = 36, PMAX = 10, CADA = 10;
const PE = { alc: ['rArea', 'Alcance', '+2% de alcance', 'area', 2], rit: ['rPulso', 'Ritmo', '+1% de velocidade de ataque', 'vatk', 1], pas: ['run', 'Passo', '+1% de velocidade', 'vel', 1], fol: ['book', 'Fôlego', 'Habilidades gastam 2% menos mana', 'mpc', -2] };
const DU = [[PE.alc, PE.rit], [PE.pas, PE.rit], [PE.alc, PE.fol]];
// Trilha: nome, sobre o quê, ícone, quando vale (função da arma na mão) e quatro talentos [ícone, nome, o que faz, chave que o combate já entende]
const lam = v => est(v) === '', t = () => true, w = (...L) => v => L.includes((v.eq.arma && v.eq.arma.w) || 'pistola');
export const ART = {
  espada: [
    ['Arte da Lâmina', 'Só com a espada', 'arma', lam, [
      ['arma', 'Corte Longo', 'Segure o ataque para carregar. Ao soltar, sai um corte em linha reta que atravessa'],
      ['arma', 'Lâmina Dupla', 'O terceiro golpe do combo acerta duas vezes. A segunda é mais leve', 'k_combo'],
      ['spin', 'Vento Cortante', 'O Redemoinho puxa os inimigos', 'k_spin'],
      ['ultS', 'Segundo Juízo', 'A espada gigante da suprema cai duas vezes. A segunda tem metade do dano']]],
    ['Arte das Sombras', 'Só com as adagas', 'ADAGA', v => est(v) === 'adaga', [
      ['pierce', 'Mãos Trançadas', 'Cada golpe acerta duas vezes, com metade do dano em cada'],
      ['folha', 'Veneno no Fio', 'Todo crítico envenena o alvo'],
      ['rEco', 'Sombra Gêmea', 'Depois de esquivar, uma sombra repete o seu próximo golpe'],
      ['estrela', 'Bote', 'O primeiro golpe depois de esquivar é sempre crítico']]],
    ['Coração da Muralha', 'Com qualquer arma', 'coracao', t, [
      ['coracao', 'Braço de Ferro', 'A cada 8 segundos, você segura um golpe e sofre só metade dele'],
      ['shield', 'Muralha Viva', 'Seus escudos são 60% mais fortes e duram mais', 'k_shield'],
      ['rMuro', 'Escudo do Grupo', 'Enquanto você tem escudo, ele também cobre quem está atrás de você'],
      ['estrela', 'Última Lanterna', 'Um golpe que derrubaria deixa você de pé e protegido por 3 segundos. Uma vez por minuto']]]],
  mago: [
    ['Arte da Magia', 'Só com o cajado', 'CAJADO', lam, [
      ['spark', 'Estilhaço Vivo', 'Depois de acertar, o ataque básico persegue mais um inimigo'],
      ['fire', 'Combustão', 'A Bola de Fogo tem área 40% maior', 'k_fire'],
      ['bolt', 'Sobretensão', 'A Corrente de Raios salta para mais quatro alvos', 'k_chain'],
      ['ultM', 'Eco do Véu', 'Toda terceira magia sai duas vezes. A segunda tem metade do dano']]],
    ['Arte da Guerra', 'Só com o cajado de guerra', 'bastao', v => est(v) === 'guerra', [
      ['bastao', 'Volta Inteira', 'O combo termina girando e pega todos em volta'],
      ['shield', 'Pele de Brasa', 'Quem bate em você de perto se queima'],
      ['coracao', 'Troca de Calor', 'O último golpe do combo devolve um pouco de vida'],
      ['bolt', 'Tempestade no Punho', 'Todo quinto golpe explode em fogo, gelo ou raio, um de cada vez']]],
    ['Sangue do Véu', 'Com qualquer arma', 'ice', t, [
      ['book', 'Fonte Viva', 'Ataques básicos devolvem mana'],
      ['ice', 'Manto Gélido', 'Usar uma magia de gelo também cria um escudo em você'],
      ['fire', 'Brasa Teimosa', 'Suas queimaduras duram o dobro'],
      ['estrela', 'Conjunção', 'Dois elementos no mesmo alvo causam uma explosão em volta']]]],
  arco: [
    ['Arte do Arco', 'Tiro direto', 'ARCO', t, [
      ['ARCO', 'Corda Tensa', 'Segurar o tiro por um instante faz as flechas atravessarem'],
      ['fan', 'Flecha Fantasma', '25% de chance de disparar uma flecha extra', 'k_ghost'],
      ['rLonge', 'Olho de Águia', 'O quarto acerto seguido no mesmo alvo é crítico'],
      ['pierce', 'Tiro Perfeito', 'Todo sexto tiro atravessa tudo']]],
    ['Arte da Caça', 'Armadilhas', 'trap', t, [
      ['trap', 'Laço Firme', 'Quem fica preso puxa os vizinhos para junto'],
      ['trap', 'Raízes Profundas', 'Depois do último aperto, os espinhos ficam no chão por mais 4 segundos', 'k_trap'],
      ['trap', 'Segunda Armadilha', 'Uma segunda armadilha, menor, nasce ao lado e fica por 3 segundos'],
      ['folha', 'Mata Fechada', 'Quando a armadilha termina, espinhos brotam na área toda']]],
    ['Filho do Vento', 'Movimento', 'run', t, [
      ['run', 'Passo Solto', 'Atirar não deixa mais você lento'],
      ['run', 'Sombra Ágil', 'A esquiva recarrega 35% mais rápido', 'k_dash'],
      ['rVeloz', 'Rajada nas Costas', 'Esquivar acelera seus tiros por 3 segundos'],
      ['ultA', 'Segunda Fênix', 'Duas fênix mergulham lado a lado, cada uma com pouco mais da metade da força']]]],
  bardo: [
    ['Palco', 'Dano', 'harpa', t, [
      ['harpa', 'Nota Longa', 'Cada música ecoa mais uma vez no fim, bem mais fraca'],
      ['nota', 'Bis', 'As notas da Harpa saltam para outro alvo', 'k_bis'],
      ['rEco', 'Refrão', 'Repetir a mesma música em até 6 segundos faz ela pegar uma área maior'],
      ['estrela', 'Solo', 'Sem aliados por perto, suas músicas duram mais']]],
    ['Coro', 'Grupo', 'alaude', t, [
      ['coracao', 'Voz Quente', 'Quem recebe a sua cura também se livra de venenos e queimaduras'],
      ['alaude', 'Coro de Aliados', 'Os efeitos das músicas são 40% mais fortes', 'k_coro'],
      ['rPulso', 'Compasso', 'Tocar uma música logo depois do terceiro ataque faz ela recarregar na hora. Uma vez a cada 12 segundos'],
      ['arvore', 'Grande Final', 'A suprema dá 6 bênçãos em vez de 4', 'k_final']]],
    ['Livro Secreto', 'Notas', 'book', t, [
      ['book', 'Página Extra', 'O livro cheio guarda mais duas notas para a próxima suprema'],
      ['nota', 'Ouvido Absoluto', 'Uma nota a mais por habilidade usada', 'k_ouvido'],
      ['coracao', 'Pausa Dramática', 'Ficar parado por 1 segundo faz a mana voltar depressa'],
      ['estrela', 'Partitura Viva', 'Depois da suprema, o livro começa pela metade']]]],
  necro: [
    ['Senhor dos Mortos', 'Exército', 'erguer', t, [
      ['cranio', 'Ordem de Marcha', 'Todos os servos atacam quem você acertou por último', 'k_ordem'],
      ['cranio', 'General dos Ossos', 'O primeiro servo da lista volta gigante', 'k_gen'],
      ['erguer', 'Mortos Teimosos', 'Servos caídos voltam sozinhos em 10 segundos, com metade da vida'],
      ['estrela', 'Legião', 'Com o exército cheio, os servos entram em fúria juntos a cada 10 segundos']]],
    ['Voz das Almas', 'Magia de alma', 'alma', t, [
      ['alma', 'Grito Gelado', 'Dano de alma deixa o alvo lento'],
      ['alma', 'Coro das Almas', 'A Alma Penada atravessa mais dois e volta', 'k_alma'],
      ['book', 'Alma Emprestada', 'Cada inimigo derrotado devolve mana'],
      ['ultC', 'Mil e Uma Almas', 'Depois da foice, as almas continuam ferindo a área por 3 segundos']]],
    ['Dono da Cova', 'Ossos e sacrifício', 'jaula', t, [
      ['rMuro', 'Osso Duro', 'A cada 5 segundos, um osso para um tiro que ia acertar você'],
      ['rBum', 'Cova Explosiva', 'Um servo que cai explode', 'k_cova'],
      ['shield', 'Dor Dividida', 'Os servos levam um quarto do dano no seu lugar'],
      ['estrela', 'Troca Justa', 'No golpe que derrubaria você, um servo cai no seu lugar. Uma vez por minuto']]]],
  pist: [
    ['Mão Leve', 'Só com pistola ou rifle', 'pistola', w('pistola', 'rifle'), [
      ['rPulso', 'Dedo Nervoso', 'Segurar o gatilho deixa os tiros cada vez mais rápidos'],
      ['pierce', 'Sexta Bala', 'Todo sexto disparo atravessa e ricocheteia'],
      ['run', 'Dança de Pólvora', 'Atirar andando dá 10% de chance de não levar dano'],
      ['estrela', 'Tambor sem Fim', 'Parar de atirar por 2 segundos prepara uma rajada']]],
    ['Mão Pesada', 'Só com escopeta ou sniper', 'ESCOPETA', w('escopeta', 'sniper'), [
      ['ESCOPETA', 'Carga Dupla', 'Segurar o gatilho junta dois tiros em um só, com a força dos dois'],
      ['rBum', 'Coice', 'Tiros de perto empurram e atordoam'],
      ['rLonge', 'Alvo Marcado', 'O primeiro tiro em cada inimigo é sempre crítico'],
      ['estrela', 'Bala com Nome', 'Derrubar um alvo faz o próximo tiro sair na hora']]],
    ['Fora da Lei', 'Com qualquer arma', 'moeda', t, [
      ['moeda', 'Coldre Rápido', 'Depois de uma habilidade, o próximo tiro sai na hora'],
      ['shield', 'Colete de Latão', 'A Valsa de Chumbo também cria um escudo', 'k_colete'],
      ['dina', 'Pavio Comprido', 'A Dinamite explode cinco vezes em vez de três', 'k_pavio'],
      ['ultP', 'Duelo ao Meio-Dia', 'A suprema dispara 18 tiros em vez de 12, cada um mais leve', 'k_duelo']]]],
  eng: [
    ['Arte da Chave', 'Só com a chave', 'chave', lam, [
      ['torreta', 'Rebite Duplo', 'O tiro da torreta também pega o inimigo ao lado, com metade da força'],
      ['fire', 'Munição Quente', 'A cada 5 tiros, a torreta solta um que explode'],
      ['valvula', 'Vapor Protetor', 'Abrir a Válvula protege você e os aliados', 'k_vapor'],
      ['estrela', 'Linha de Montagem', 'Torretas e Meka miram juntos no mesmo alvo']]],
    ['Arte da Solda', 'Só com a parafusadeira', 'parafusadeira', v => est(v) === 'paraf', [
      ['reagrupa', 'Solda Viva', 'Atirar numa máquina sua conserta ela'],
      ['shield', 'Solda Reforçada', 'Abrir a Válvula também põe um escudo em todas as suas máquinas'],
      ['pressao', 'Manômetro no Vermelho', 'Abrir a Válvula deixa suas máquinas 20% mais rápidas por 5 segundos'],
      ['macarico', 'Maçarico Eterno', 'O chão da suprema continua ferindo por 3 segundos a mais']]],
    ['Arte do Céu', 'Drone e Meka', 'meka', t, [
      ['drone', 'Hélice Extra', 'Depois das bombas, o drone fica 3 segundos a mais'],
      ['meka', 'Manutenção em Dia', 'Bater no Meka com a chave conserta e aumenta o tempo dele', 'k_manut'],
      ['shield', 'Chapa Blindada', 'O Meka chama a atenção dos inimigos'],
      ['estrela', 'Dupla de Ferro', 'O Meka levanta uma vez depois de cair, com metade da vida']]]],
};
export const temArte = c => typeof c === 'string' && Object.hasOwn(ART, c);
// O que é cada nó
export const noArte = (c, i) => { const l = i / 12 | 0, j = (i % 12) / 3 | 0, k = i % 3, T = ART[c][l], g = k === 2, q = g ? T[4][j] : DU[l][k]; return { l, j, k, g, fim: g && j === 3, ic: q[0], n: q[1], d: q[2], tri: T[0], so: T[1] }; };
// Quem encosta em quem. A trilha começa nos dois primeiros pequenos, e o segundo talento liga uma trilha na outra
export const vizA = Array.from({ length: NNO }, () => []), raizA = new Set();
{ const lig = (a, b) => { vizA[a].push(b); vizA[b].push(a); }; for (let l = 0; l < NTRI; l++) for (let j = 0; j < NPAS; j++) for (let k = 0; k < 2; k++) { const p = l * 12 + j * 3 + k; if (j) lig(p - k - 1, p); else raizA.add(p); lig(p, l * 12 + j * 3 + 2); } lig(5, 17); lig(17, 29); }
export const pontosArte = lv => Math.min(PMAX, Math.floor((lv | 0) / CADA));
export const arteDe = v => (v.arte && v.arte[v.cls]) || [], livreArte = v => Math.max(0, pontosArte(v.lv) - arteDe(v).length);
export const abertoA = (L, i) => raizA.has(i) || vizA[i].some(k => L.includes(k));
// Só fica o que continua ligado ao começo de alguma trilha
export const podaA = L => { const s = new Set(L), F = [...raizA].filter(k => s.has(k)), ok = new Set(F); for (let i = 0; i < F.length; i++) for (const k of vizA[F[i]]) if (s.has(k) && !ok.has(k)) { ok.add(k); F.push(k); } return L.filter(k => ok.has(k)); };
export const soltaA = (L, i) => podaA(L.filter(k => k !== i));
export function limpaArte(o, lv) { const r = {}; if (o && typeof o === 'object') for (const c in ART) if (Array.isArray(o[c])) { const L = podaA([...new Set(o[c].slice(0, 60))].filter(i => Number.isInteger(i) && i >= 0 && i < NNO)); let n = L.slice(0, pontosArte(lv)); n = podaA(n); if (n.length) r[c] = n; } return r; }
export const valeTri = (v, l) => temArte(v.cls) && !!ART[v.cls][l][3](v);
// Entra na conta dos atributos: os pequenos somam, os grandes viram uma chave que o combate já conhece ou uma marca em o.aw (trilha * 4 + passo)
export function somaArte(v, o) { if (!temArte(v.cls)) return; for (const i of arteDe(v)) { const l = i / 12 | 0, j = (i % 12) / 3 | 0, k = i % 3, T = ART[v.cls][l]; if (!T[3](v)) continue; if (k < 2) { const q = DU[l][k]; o[q[3]] = (o[q[3]] || 0) + q[4]; } else if (T[4][j][3]) o[T[4][j][3]] = 1; else (o.aw || (o.aw = {}))[l * 4 + j] = 1; } }
