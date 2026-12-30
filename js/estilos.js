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
    { n: 'Lâminas Giratórias', d: 'Voa para a frente girando com as duas adagas e corta tudo no caminho, na ida e na chegada.', cd: 4, mp: 9, el: 'fis', ic: 'spin' },
    { n: 'Névoa da Confusão', d: 'Uma nuvem confunde os inimigos por 4 segundos. Quem está confuso anda sem rumo, bate nos outros e sofre 10% a mais de dano.', cd: 12, mp: 18, el: 'fis', ic: 'nevoa' },
    { n: 'Cinco Facas', d: 'Salta girando e lança cinco facas para a frente. Quem é acertado sangra por 4 segundos.', cd: 7, mp: 15, el: 'fis', ic: 'fan' },
    { n: 'Passo da Fumaça Negra', d: 'Lança as duas adagas em um inimigo a até 4 metros, aparece nele em fumaça negra e dá três cortes. O sangramento é muito forte.', cd: 10, mp: 20, el: 'fis', ic: 'ADAGA' },
    { n: 'Seis Lâminas da Meia-Noite', d: 'Seis adagas cravam em volta do inimigo. Você some na fumaça e atravessa ele de adaga em adaga, cortando seis vezes.', cd: 18, mp: 0, el: 'fis', ic: 'ultAd' }] },
  guerra: { c: 'mago', passo: 3, sk: [
    { n: 'Redemoinho do Bastão', d: 'Gira o cajado sobre a cabeça e avança dentro de um redemoinho de vento.', cd: 5, mp: 12, el: 'vento', ic: 'spin' },
    { n: 'Chamado da Tempestade', d: 'Bate o cajado no chão. Duas nuvens aparecem e descarregam raios ao seu redor.', cd: 9, mp: 20, el: 'raio', ic: 'bolt' },
    { n: 'Esferas dos Elementos', d: 'Por 10 segundos três esferas giram em volta de você. Todo dano vira um elemento sorteado e às vezes acerta com os três de uma vez.', cd: 18, mp: 24, el: 'fogo', ic: 'esferas' },
    { n: 'Clone Ilusório', d: 'Uma ilusão sua luta ao seu lado por 15 segundos. Ela ataca o seu alvo, ou quem estiver por perto.', cd: 24, mp: 30, el: 'gelo', ic: 'clone' },
    { n: 'Roda dos Seis Monges', d: 'Seis monges elementais surgem em círculo e atacam o seu alvo um depois do outro com seus bastões.', cd: 18, mp: 0, el: 'raio', ic: 'ultMo' }] },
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
