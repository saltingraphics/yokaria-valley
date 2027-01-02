// Quem mora na Ilha da Bruma, o que dizem, a história da ilha e os quebra-cabeças. Só texto e contas.
import { BX, BZ, HOX, SITIOS, lugarB, nivelB, novaB, AX, AZ, HOZ } from './bruma.js';
const Q = (u, v) => ({ x: BX + u, z: BZ + v }), pas = v => v?.kz?.bruma?.[0] || 0, frente = (v, k, d = 1.6) => { const s = lugarB(v, k), r = SITIOS[k].r * .72 + d; return { x: BX + s.u + Math.sin(s.a) * r, z: BZ + s.v + Math.cos(s.a) * r, a: s.a }; };
// q: missão de Lumiar em que aparece · se: condição própria · mv: lugar que muda junto com a construção
export const BNPC = {
  zefe: { n: 'Velho Zeferino', r: 'Diz que era cozinheiro', x: 36.4, z: 254.6, a: 1.2, q: 12, se: v => pas(v) < 12 },
  iris: { n: 'Capitã Íris', r: 'Dona do barco Boa Desculpa', x: 55.4, z: 257, a: -1.5, q: 12 },
  irisb: { n: 'Capitã Íris', r: 'Espera no cais, contando piada para as gaivotas', ...Q(1.5, 166), a: 2.9, bru: 1 }, irish: { n: 'Capitã Íris', r: 'Não sai de perto do barco', x: HOX + 1.6, z: BZ + 80, a: 2.8, bru: 1 },
  pipo: { n: 'Pipo', r: 'Tem oito anos. Há quarenta anos', ...Q(4.4, 13.4), a: .8, bru: 1, se: v => pas(v) > 3 && pas(v) !== 5 },
  cele: { n: 'Dona Celeste Salgueiro', r: 'Anfitriã do Baile da Maré', ...Q(0, -81.5), a: 0, bru: 1, se: v => pas(v) > 5 },
  zefeb: { n: 'Velho Zeferino', r: 'O último faroleiro', ...Q(-86.6, -82), a: .9, bru: 1, se: v => pas(v) > 11 },
  tibu: { n: 'Fiscal Tibúrcio', r: 'Repartição das Ilhas, guichê 4', ...Q(-5, 25), a: 2.2, bru: 1, se: v => pas(v) > 15 },
  bromb: { n: 'Brom', r: 'Ferreiro, agora com vista para o mar', ...Q(-22, 36), a: 1.1, bru: 1, se: v => v.br?.f > 1 && nivelB(v, 'forja') > 0, mv: v => frente(v, 'forja') },
  lirab: { n: 'Lira', r: 'Abriu filial e já quer franquia', ...Q(22, -4), a: -1.5, bru: 1, se: v => v.br?.f > 1 && nivelB(v, 'loja') > 0, mv: v => frente(v, 'loja') },
};
export const BGENTE = {
  zefe: ['mago', { h: 9, hc: 11, sk: 2, ey: 1, al: 2 }, 'nnilo'], iris: ['arco', { g: 1, h: 6, hc: 6, sk: 3, ey: 2, ac: 1 }, 'nlira'], pipo: ['espada', { h: 0, hc: 11, sk: 0, ey: 2 }, 'nina'],
  cele: ['mago', { g: 1, h: 2, hc: 11, sk: 0, ey: 2, ac: 3 }, 'nolga'], tibu: ['arco', { h: 4, hc: 0, sk: 1, ey: 4, al: 2 }, 'nbalt'],
}; BGENTE.irisb = BGENTE.irish = BGENTE.iris; BGENTE.zefeb = BGENTE.zefe;
export const FANT = { pipo: '#a8f0ff', cele: '#d8c8ff' }; // quem é fantasma aparece meio transparente
// O que dizem quando não há missão com eles. A primeira que servir vence
const F = {
  zefe: [[v => pas(v) < 1 && !(v.qi >= 12), 'O mar hoje está com cara de quem esconde coisa.'], [() => 1, 'Então? Já foi? Já voltou? Não me conte. Conte. Não, não conte.']],
  iris: [[v => pas(v) < 1, 'Barco Boa Desculpa, capitã Íris, passagem só de ida é mais barata. Brincadeira. É o mesmo preço.'], [v => pas(v) > 16, 'O que o farol falou para o navio? Nada, ele só piscou. Sobe aí, zelador.'], [() => 1, 'Sabe por que o peixe não vai à escola? Porque já nasceu em cardume. ...Ninguém ri em terra firme.']],
  irisb: [[v => pas(v) > 16, 'Meu pai está lá em cima lustrando a lente. Já é a quarta vez hoje. Deixa.'], [v => pas(v) > 12, 'Meu pai. Meu pai está VIVO. Me dá um minuto. Me dá uns quarenta anos.'], [() => 1, 'Eu fico no barco. Coragem eu tenho, só não trouxe hoje.']],
  irish: [[() => 1, 'Aquela senhora ali conversa com planta. E as plantas respondem. Vou esperar aqui, obrigada.']],
  pipo: [[v => pas(v) > 16, 'Agora tem barulho de martelo de dia. É o melhor barulho. Depois do de panela.'], [() => 1, 'Você tem sombra! A minha eu perdi. Se achar, é a que corre mais que a outra.']],
  cele: [[v => nivelB(v, 'mansao') > 2, 'Casa cheia, música no tempo e ninguém derrubou o ponche. Pode anotar: foi hoje que o baile acabou bem.'], [v => pas(v) > 16, 'A casa é sua, querido coração. Eu fico só no salão. E na biblioteca. E na escada, aos domingos.'], [() => 1, 'Não repare na bagunça. É só o teto que caiu.']],
  zefeb: [[v => pas(v) > 16, 'Todo dia eu acendo e fico olhando. Nenhuma música. Só olhando.'], [() => 1, 'A lente está limpa. Eu é que ainda não estou.']],
  tibu: [[() => 1, 'O senhor ou a senhora está em dia. O que é uma pena, eu trouxe três carimbos.']],
  bromb: [[() => 1, 'Maresia enferruja tudo. Ótimo para os negócios. O que vai ser?']],
  lirab: [[() => 1, 'Primeira loja do mundo com vista para uma ilha mal-assombrada. Vou cobrar pela vista.']],
};
export const falaB = (v, k) => F[k] ? F[k].find(q => q[0](v))[1] : '';
// ---------- a história: O Baile que Não Acabou ----------
const T = (ti, tx, t, o) => ({ ti, tx, t, ...o });
export const BTRILHA = {
  bruma: { n: 'O Baile que Não Acabou', bru: 1, q: [
    T('Boato de cais', 'Fale com o Velho Zeferino, no cais de Porto Latão', 'talk', { npc: 'zefe', dl: ['Psiu. Você não ouviu isso de mim. Eu também não ouvi de mim.', 'Lá onde a névoa não sai nem com vento tem uma ilha: a Ilha da Bruma. Tinha farol, mansão e o Baile da Maré. Quarenta anos atrás, numa noite só, tudo se apagou. Dizem que os convidados ainda estão dançando.', 'Eu? Eu era... cozinheiro. Isso. Cozinheiro. Se for até lá, leve uma lanterna. E se alguém perguntar do faroleiro, diga que ele... que ele sente muito.'], rw: { xpn: .21, gold: 300 } }),
    T('A capitã que tem medo do mar', 'Fale com a Capitã Íris, no píer de Porto Latão', 'talk', { npc: 'iris', dl: ['Capitã Íris, barco Boa Desculpa. Levo carga, levo carta, levo gente. Para a Ilha da Bruma eu não levo nem recado.', 'Meu pai era o faroleiro de lá. Morreu na noite em que a luz apagou. Eu tinha seis anos, estava no bote das crianças. Lembro da música, depois do escuro, depois do barulho.', '...Você vai de qualquer jeito, não vai? Está escrito nessa sua testa. Está bem. Eu levo. Mas eu fico no barco, e se eu cantar é porque está tudo ótimo. Se eu parar de cantar, corra.'], rw: { xpn: .21 } }),
    T('Mar de leite', 'Embarque com a Capitã Íris para a Ilha da Bruma', 'barco', { npc: 'iris', rw: { xpn: .28, gold: 200 } }),
    T('Quarenta anos de bagunça', 'Limpe 10 entulhos no caminho do cais', 'limpa', { n: 10, em: Q(0, 104), rw: { xpn: .42, gold: 400 } }),
    T('O menino da fonte', 'Tem alguém sentado na fonte da praça. Fale com ele', 'talk', { npc: 'pipo', dl: ['Achei você! Agora é a sua vez de contar. ...O quê? Você me vê? Vê MESMO? Quantos dedos tem aqui? Três! Acertou! Quer dizer, eu só tenho cinco.', 'Eu sou o Pipo. Estou brincando de esconder faz um tempinho. A Baronesa contava, aí teve um barulhão e ela nunca mais veio procurar. Eu ganhei, né? Se ninguém acha, ganha.', 'Vamos de novo! Se me achar três vezes, eu mostro onde fica a dona da festa. Vale dica: primeiro vou para a casa que tem um piano desafinado.'], rw: { xpn: .21 } }),
    T('Esconde-esconde', 'Ache o Pipo 3 vezes. Siga a risada', 'puz', { k: 'pipo', n: 3, rw: { xpn: .49, gold: 500 } }),
    T('Boas maneiras', 'Fale com Dona Celeste, na porta da Mansão Salgueiro', 'talk', { npc: 'cele', dl: ['Atrasado, sujo de terra e sem luvas. Enfim alguém interessante. Dona Celeste Salgueiro, às suas ordens. O baile começa às nove. São nove há bastante tempo.', 'Sei perfeitamente que estou morta, meu bem. Seria falta de educação comentar. O problema é que os meus convidados não sabem. E ninguém pode ir embora sem se despedir.', 'O relógio parou quando a luz apagou. Lá no fundo da baía há um navio, e no navio há um capitão furioso. Ele não deixa a noite acabar. Mas antes, por favor, a mesa. Um mal de cada vez.'], rw: { xpn: .21 } }),
    T('Um lugar para cada um', 'Arrume os seis convidados na mesa da mansão', 'puz', { k: 'mesa', n: 1, em: Q(0, -84), rw: { xpn: .63, gold: 600 } }),
    T('Os que o mar devolveu', 'Vença 10 Afogados. Eles saem da água à noite e na parte de névoa da ilha', 'kill', { k: ['afoga', 'lampiz'], n: 10, em: Q(0, 120), rw: { xpn: .63, gold: 700, item: ['luvas', 3] } }),
    T('Os nomes dos sinos', 'Toque os cinco sinos da capela na ordem certa', 'puz', { k: 'sinos', n: 1, em: Q(62, -71), rw: { xpn: .63, gold: 700 } }),
    T('A primeira parede em pé', 'Junte material e reforme o Farol da Última Luz. A obra leva alguns minutos', 'obra', { k: 'farol', n: 1, em: Q(-88, -84), rw: { xpn: .63, gold: 900 } }),
    T('Um fio de luz', 'Suba ao farol e alinhe os espelhos', 'puz', { k: 'luz', n: 1, em: Q(-88, -84), rw: { xpn: .7, gold: 900 } }),
    T('Uma música só', 'Alguém chegou ao farol. Fale com ele', 'talk', { npc: 'zefeb', dl: ['Eu vi a luz lá do porto. Remei. Setenta e um anos nas costas, e remei. ...Eu não era cozinheiro.', 'Naquela noite dava para ouvir a orquestra daqui de cima. Eu tinha prometido uma dança para a Celeste. Uma música. Três minutos. Desci. Quando voltei, a chama tinha morrido, e o navio do Capitão Breu já estava nas pedras.', 'Quarenta anos dizendo que não fui eu. O Breu não quer tesouro nenhum. Ele quer que alguém responda pela luz. Vá falar com a Benta, do outro lado da ponte. A luz queimou as vinhas, e ela é a única que nunca foi embora.'], rw: { xpn: .35 } }),
    T('A última moradora', 'Atravesse a ponte até a parte assombrada e fale com Vó Benta, na horta', 'talk', { npc: 'benta', dl: ['Fui ao baile, sim. Saí cedo porque deixei feijão no fogo. Feijão salvou a minha vida e queimou do mesmo jeito.', 'Eu fiquei, minha filha, meu filho, tanto faz, porque alguém tinha que plantar alguma coisa. Névoa não gosta de raiz. Por isso a minha horta ainda tem sol.', 'O navio do Breu está atolado ali na ponta, do lado de lá das árvores tortas. Chame pelo nome. Ele vem. E leve o velho Zeferino no pensamento, porque é dele que essa história precisa.'], rw: { xpn: .35, sem: ['brota', 'cipoal'] } }),
    T('Quem apagou a luz?', 'Chame o Capitão Breu junto ao navio encalhado e vença', 'kill', { k: ['breu'], n: 1, em: { x: HOX - 41, z: HOZ - 57.5 }, rw: { xpn: 1.26, gold: 4000, item: ['arma', 4] } }),
    T('A última dança', 'Conte tudo para Dona Celeste', 'talk', { npc: 'cele', dl: ['Ele disse? Com todas as letras? "Fui eu, eu desci para dançar." ...Quarenta anos esperando, e era só isso. Uma frase.', 'O Breu tirou o chapéu e foi embora com a maré. Os outros também. A Baronesa pagou o que devia no baralho, imagine. Eu? Eu fiquei. Alguém tem que receber as visitas.', 'E o Zeferino me deve o resto daquela música. Falta um minuto e meio. Vá para a praça, sim? Chegou um senhor de pasta procurando quem manda aqui. Eu disse que era você.'], rw: { xpn: .56, gold: 1500 } }),
    T('Em três vias', 'Fale com o Fiscal Tibúrcio, na praça', 'talk', { npc: 'tibu', dl: ['Tibúrcio, Repartição das Ilhas, guichê quatro. Consta aqui uma ilha abandonada, assombrada, sem alvará e com quarenta anos de imposto atrasado. Consta também que alguém a limpou sem preencher o formulário. Gravíssimo.', 'Por isso a Repartição decidiu puni-lo com a Licença de Zelador. Assine aqui, aqui e aqui. Esta é a sua via, esta é a minha, e esta terceira ninguém sabe para que serve, mas é obrigatória.', 'E há um convite, escrito à mão, de uma senhora Salgueiro: "A casa é grande demais para uma pessoa só. Fique. Conserte o que quiser, mude o que precisar. Só não mexa no piano." A ilha é sua. Parabéns e meus pêsames.'], rw: { xpn: 1.05, gold: 5000, ti: 'Zelador da Bruma', brl: 1 } }),
  ] },
  zelador: { n: 'O Zelador da Ilha', bru: 1, dep: v => pas(v) > 16, q: [
    T('Teto antes de tudo', 'Reforme a Casa do Zelador', 'obra', { k: 'casa', n: 1, em: Q(24, 30), rw: { xpn: .42, gold: 800, brm: { ma: 20, co: 6 } } }),
    T('Barulho de martelo', 'Reforme a Ferraria. O Brom já fez as malas', 'obra', { k: 'forja', n: 1, em: Q(-30, 34), rw: { xpn: .42, gold: 800, brm: { fe: 14 } } }),
    T('Cais de verdade', 'Reforme o Estaleiro', 'obra', { k: 'estal', n: 1, em: Q(20, 118), rw: { xpn: .49, gold: 1200, brm: { ma: 30, pe: 20 } } }),
    T('A pior ideia da Luzia', 'Reforme a Casa de Expedição', 'obra', { k: 'exped', n: 1, em: Q(-21, 112), rw: { xpn: .49, gold: 2000 } }),
    T('Boa viagem, seus loucos', 'Mande um navio e abra o baú que ele trouxer', 'viagem', { n: 1, em: Q(-21, 112), rw: { xpn: .63, gold: 1500, mat: ['po', 10] } }),
    T('Vitrine no fim do mundo', 'Reforme o Armazém. A Lira quer abrir filial', 'obra', { k: 'loja', n: 1, em: Q(28, -4), rw: { xpn: .49, gold: 1500, brm: { vi: 10, pa: 10 } } }),
    T('Quem pede, volta', 'Entregue 5 pedidos dos moradores', 'pedido', { n: 5, rw: { xpn: .63, gold: 2500 } }),
    T('Panela no fogo', 'Reforme a Taverna Boia Furada', 'obra', { k: 'taverna', n: 1, em: Q(-30, -4), rw: { xpn: .56, gold: 2000 } }),
    T('Casa com gente dentro', 'Reforme a Casa Azul, a Amarela ou a Verde', 'obra', { k: ['lar1', 'lar2', 'lar3'], n: 1, em: Q(56, 68), rw: { xpn: .56, gold: 2000 } }),
    T('O X era mesmo um X', 'Junte 3 pedaços de mapa e desenterre um tesouro', 'cava', { n: 1, rw: { xpn: .7, gold: 3000, runes: ['tec'] } }),
    T('As portas da mansão', 'Reforme a Mansão Salgueiro pela primeira vez', 'obra', { k: 'mansao', n: 1, em: Q(0, -84), rw: { xpn: .84, gold: 8000, item: ['peito', 4] } }),
    T('A Ilha que Não Está Lá', 'Mande um navio para a rota que não existe e abra o baú', 'viagem', { k: 'vazio', n: 1, em: Q(-21, 112), rw: { xpn: .98, gold: 12000, item: ['amuleto', 4] } }),
    T('O Baile da Maré', 'Termine a Mansão Salgueiro e abra o salão', 'obra', { k: 'mansao', n: 1, nv: 3, em: Q(0, -84), rw: { xpn: 1.4, gold: 30000, runes: ['tec', 'eco'], ti: 'Anfitrião da Maré' } }),
  ] },
};
// ---------- quebra-cabeças ----------
export const PIPO = [{ ...Q(-61.5, 86.5), d: 'Primeiro fui para a casa que tem um piano desafinado. Atrás dela.' }, { ...Q(27, 124), d: 'Agora estou onde navio dorme de barriga para cima. Shhh.' }, { ...Q(-101, -96), d: 'Última! Atrás da coisa mais alta da ilha. De lá dá para ver tudo, menos eu.' }];
export const SINOS = [{ k: 'baleia', n: 'Baleia', c: '#6fa8dc', f: 98 }, { k: 'avo', n: 'Avó', c: '#d9b45f', f: 165 }, { k: 'gaivota', n: 'Gaivota', c: '#f4f8ff', f: 440 }, { k: 'sal', n: 'Sal', c: '#9fe8d8', f: 220 }, { k: 'lua', n: 'Lua', c: '#c9b4ff', f: 330 }], SINOR = [3, 1, 4, 2, 0];
export const SINOD = ['O sal chegou antes de todos nós.', 'A avó veio logo depois e pediu silêncio.', 'A gaivota só canta depois da lua.', 'E a baleia, que é educada, espera todo mundo terminar.'];
export const CONV = [{ n: 'Almirante Pires', c: '#5f86c8' }, { n: 'Baronesa Olívia', c: '#c86a9a' }, { n: 'Doutor Quirino', c: '#6fae7a' }, { n: 'Tia Quitéria', c: '#d9a24a' }, { n: 'Maestro Fúlvio', c: '#9a7ad8' }, { n: 'Senhorita Nanci', c: '#e8806a' }];
export const CADEIRA = ['Cabeceira', 'Lareira', 'Escada', 'Relógio', 'Porta', 'Janela'], CONVD = ['O Almirante só aceita a cabeceira.', 'O Maestro senta bem de frente para o Almirante, para poder encarar.', 'A Baronesa morre de frio, mesmo morta: o lugar dela é a lareira.', 'Tia Quitéria fica entre a Baronesa e o Maestro. Alguém tem que separar os dois.', 'O Doutor senta de frente para Tia Quitéria. Ela reclama, ele anota.'];
export const mesaOk = L => Array.isArray(L) && L.length === 6 && L[0] === 0 && L[3] === 4 && L[1] === 1 && L[2] === 3 && L[5] === 2 && L[4] === 5;
// Espelhos do farol: a luz entra pela esquerda da linha 2 e precisa passar pelas duas lentes e sair por baixo, na névoa. Cada espelho tem dois jeitos
export const LUZ = { w: 7, h: 6, de: [-1, 4], a: [3, 6], esp: [[1, 4], [1, 1], [3, 1], [3, 4], [5, 4], [5, 1], [3, 3], [5, 3], [2, 2]], len: [[2, 1], [4, 4]], par: [[4, 1], [2, 5]] };
export function raio(st) { let [x, y] = LUZ.de, dx = 1, dy = 0; const P = [[x, y]], L = new Set(); for (let n = 0; n < 60; n++) { x += dx; y += dy; P.push([x, y]); if (x === LUZ.a[0] && y === LUZ.a[1]) return { P, L: L.size, ok: L.size === LUZ.len.length }; if (x < 0 || y < 0 || x >= LUZ.w || y >= LUZ.h || LUZ.par.some(q => q[0] === x && q[1] === y)) break; LUZ.len.forEach((q, i) => { if (q[0] === x && q[1] === y) L.add(i); }); const i = LUZ.esp.findIndex(q => q[0] === x && q[1] === y); if (i >= 0) [dx, dy] = st[i] ? [dy, dx] : [-dy, -dx]; } return { P, L: L.size, ok: false }; }
export const LUZ0 = [1, 0, 0, 1, 1, 0, 1, 0, 1];
// ---------- monstros da névoa ----------
export const BMOBS = {
  afoga: { b: 'mv', w: 'raio', mv: ['corte', 'avanco'], n: 'Afogado', hp: 94, at: 13, sp: 2.9, r: .55, xp: 34, g: 16, c: '#6fb8b0', c2: '#2f4a5a', dr: ['alga', .4], d: 'Bateu na porta para perguntar as horas. Quarenta anos seguidos.' },
  lampiz: { b: 'mv', w: 'luz', mv: ['toque', 'sombra'], n: 'Lanterneiro sem Rosto', hp: 84, at: 13, sp: 2.6, r: .55, xp: 36, g: 18, c: '#8fe8d8', c2: '#3a3a5a', dr: ['cristal', .3], d: 'Procura o faroleiro. Tem algumas perguntas.' },
  breu: { b: 'mv', w: 'luz', mv: ['tres', 'passo_r', 'esmaga'], fases: [{ hp: .7, f: '"Eu contei as estrelas. Faltava UMA."', mv: ['onda3', 'laminas'], k: 'afoga', n: 3 }, { hp: .35, f: 'O sino do navio toca sozinho. O mar sobe até os tornozelos.', mv: ['terremoto', 'investida'], k: 'lampiz', n: 2 }], dr: ['nucleo', 1], n: 'Capitão Breu, o Naufragado', hp: 20000, at: 118, sp: 2.7, r: 1.5, xp: 22, g: 1400, c: '#2f4a5a', c2: '#8fe8d8', boss: true, chef: 1, d: 'Afundou com o navio, com a carga e com a razão. Tinha razão.' },
};
