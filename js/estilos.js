// A arma decide o jeito de lutar. Guerreiro, Mago e Engenheiro têm dois tipos de arma; o segundo tipo é um "estilo" com ataque e habilidades próprias.
// Este arquivo só guarda dados e contas simples, sem importar nada, para qualquer outro poder usar.
export const DUAS = {
  espada: {
    lamina: { n: 'Lâmina', p: 'Espada', d: 'Golpes largos de luz.', v: 'Investida, redemoinho, escudo e salto.', T: .4 },
    adaga: { n: 'Adagas', p: 'Par de adagas', d: 'Muito rápidas, com um combo de cinco golpes.', v: 'Fumaça, facas e sangramento.', T: .28 },
  },
  mago: {
    cajado: { n: 'Cajado', p: 'Cajado', d: 'Magia de longe com fogo, gelo e raio.', v: 'Explosões e controle à distância.', T: .5 },
    guerra: { n: 'Cajado de Guerra', p: 'Cajado de guerra', d: 'Artes marciais de perto. Todo golpe leva um elemento.', v: 'Redemoinho, tempestade, clone e monges.', T: .42 },
  },
  eng: {
    chave: { n: 'Chave de Cano', p: 'Chave de cano', d: 'Bate de perto e esquenta as máquinas.', v: 'Cada pancada na torreta deixa ela mais forte.', T: .48 },
    paraf: { n: 'Parafusadeira', p: 'Parafusadeira', d: 'Atira pregos de longe.', v: 'As habilidades são as mesmas da chave.', T: .3 },
  },
};
// Estilos com habilidades próprias. A parafusadeira não entra em "sk": ela usa as máquinas da chave
export const EST = {
  adaga: { c: 'espada', passo: 5, sk: [
    { n: 'Lâminas Giratórias', d: 'Um anel de lâminas gira em volta de você, corta quatro vezes e fecha num golpe mais forte.', cd: 4, mp: 9, el: 'fis', ic: 'spin' },
    { n: 'Névoa da Confusão', d: 'A névoa confunde os inimigos por 4 segundos: eles andam sem rumo, batem uns nos outros e sofrem 10% a mais de dano. Cortes saem de dentro dela, e o último é o mais forte.', cd: 12, mp: 18, el: 'fis', ic: 'nevoa' },
    { n: 'Cinco Facas', d: 'Cinco facas cravam em volta do alvo, ligadas por um fio. O fio aperta e corta todo mundo que ficou dentro. Quem é cortado sangra por 4 segundos.', cd: 7, mp: 15, el: 'fis', ic: 'fan' },
    { n: 'Passo da Fumaça Negra', d: 'Você vira um bando de corvos e atravessa até 8 metros. Quem ficou no caminho leva três cortes logo depois e sangra muito.', cd: 10, mp: 20, el: 'fis', ic: 'ADAGA' },
    { n: 'Seis Lâminas da Meia-Noite', d: 'A noite cai sobre o alvo e você some. Seis cortes apagam a lua pedaço por pedaço, e você reaparece do outro lado no golpe final.', cd: 18, mp: 0, el: 'fis', ic: 'ultAd' }] },
  guerra: { c: 'mago', passo: 3, sk: [
    { n: 'Redemoinho do Bastão', d: 'Gira o cajado no lugar, puxa os inimigos para perto e termina com um estouro de vento.', cd: 5, mp: 12, el: 'vento', ic: 'spin' },
    { n: 'Chamado da Tempestade', d: 'Nuvens de trovão se juntam sobre o alvo, soltam raios nos inimigos e terminam com um raio enorme.', cd: 9, mp: 20, el: 'raio', ic: 'bolt' },
    { n: 'Esferas dos Elementos', d: 'Arremessa as três esferas no alvo: fogo, gelo e raio explodem juntos. Por 10 segundos, todo o seu dano vira um elemento sorteado e às vezes acerta com os três de uma vez.', cd: 18, mp: 24, el: 'fogo', ic: 'esferas' },
    { n: 'Clone Ilusório', d: 'Uma ilusão sua chama os inimigos para perto e floresce em gelo. Depois ela luta ao seu lado por 15 segundos.', cd: 24, mp: 30, el: 'gelo', ic: 'clone' },
    { n: 'Roda dos Seis Monges', d: 'Seis monges batem no alvo um depois do outro, com fogo, gelo e raio. A palma final esmaga a área.', cd: 18, mp: 0, el: 'raio', ic: 'ultMo' }] },
  paraf: { c: 'eng', passo: 3 },
};
const dono = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
// Estilo que o herói está usando agora: '' na arma principal da classe
export const est = v => { const a = v && v.eq && v.eq.arma; return a && dono(EST, a.w) && EST[a.w].c === v.cls ? a.w : ''; };
// Nome que as runas e as habilidades usam: o estilo com habilidades próprias, ou a classe
export const modo = v => { const e = est(v); return e && EST[e].sk ? e : v.cls; };
export const temDuas = cls => dono(DUAS, cls), LV2 = 40, abre2 = v => temDuas(v.cls) && v.lv >= LV2, outroTipo = (cls, w) => Object.keys(DUAS[cls]).find(k => k !== w);
export const classeDe = m => dono(EST, m) ? EST[m].c : m;
// Desenho de cada tipo de arma nos botões
export const ICW = { lamina: 'arma', adaga: 'ADAGA', cajado: 'fire', guerra: 'CAJADO', chave: 'chave', paraf: 'parafusadeira' };
// Nível em que cada habilidade abre: 1 e 2 desde o começo, 3 no 30, 4 no 40 e a suprema no 45. Vale para toda classe e arma
export const NVSK = [1, 1, 30, 40, 45], abriu = (v, i) => v.lv >= NVSK[i];
export const TROCA = { calma: 1, luta: 6 }; // segundos até poder trocar de novo
// Talentos da Ascensão que só valem com uma arma. '' é a arma principal
const SO = { espada: { 1: '', 8: 'adaga' }, mago: { 1: '', 8: 'guerra' }, eng: { 1: '', 2: '', 3: '' } };
export const talArma = (v, i) => { const q = SO[v.cls]; return !q || !(i in q) || q[i] === est(v); };
