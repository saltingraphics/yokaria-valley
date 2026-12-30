// Forasteiros: 42 pessoas soltas pelo mapa, cada uma com a sua rota, a sua hora e o seu assunto. Dezesseis delas guardam um segredo.
// A posição sai só do relógio, então todos os jogadores da sala veem a mesma pessoa no mesmo lugar sem gastar rede.
import { CAMINHOS as C } from './terrain.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, VEL = 1.35;
export const agoraF = () => Date.now() / 1000;
// ---------- quem é cada um ----------
// [corpo, cara, roupa], rota [estrada, de, até], t parada nas pontas, q quando aparece (dia, noite, chuva), papo com quem se encontra, o ofício, fala o que diz, humor de quem ouve
const e = (cls, g, h, hc, sk, ey, out, x = {}) => [cls, { ...(g ? { g: 1 } : {}), h, hc, sk, ey, ...x }, out];
export const FORA = {
  // Vila de Lumiar e arredores
  zica: { n: 'Zica Pão-Quente', o: 'Padeira de estrada', c: e('mago', 1, 4, 3, 2, 1, 'nolga'), r: [7, 0, 4], q: 'dia', fala: ['Vendo pão, compro fofoca. O câmbio hoje está bom para fofoca.', 'Se cheirar queimado, é estilo.', 'O Brom come três destes e jura que foi um.'] },
  tonho: { n: 'Tonho Sem-Pressa', o: 'Entregador', c: e('espada', 0, 7, 8, 1, 4, 'nroca', { al: 2 }), r: [0, 0, 5], fala: ['Esta carta é urgente. Desde o ano passado.', 'Correr? Correr é para quem saiu tarde. Eu saí ontem.', 'Dizem que a pressa é inimiga da perfeição. Eu sou amigo íntimo.'] },
  mirela: { n: 'Mirela Três-Agulhas', o: 'Costureira', c: e('arco', 1, 2, 6, 0, 3, 'ncica', { ac: 1 }), r: [1, 0, 2], q: 'dia', fala: ['Seu ombro esquerdo é mais triste que o direito. Já costurei para muito herói.', 'Roupa rasgada conta história. Roupa nova só conta preço.'] },
  quiel: { n: 'Quiel', o: 'Menino que coleciona', c: e('espada', 0, 3, 5, 3, 2, 'nroca2'), esc: .74, r: [5, 0, 3], q: 'dia', fala: ['Tenho 14 pedras. Uma é um besouro. Ele não sabe que faz parte.', 'Você já lambeu um cristal? Eu também não. Nunca. Ninguém viu.'] },
  orlando: { n: 'Orlando Bigodeira', o: 'Caçador aposentado', c: e('espada', 0, 9, 10, 2, 0, 'ndario', { al: 3 }), r: [5, 1, 4], fala: ['Já lutei com um javali deste tamanho! ...O tamanho muda conforme a plateia.', 'A Presa-Velha me deve um chapéu.'] },
  dita: { n: 'Dona Dita', o: 'Conversa com o lago', c: e('mago', 1, 7, 11, 3, 5, 'nolga'), r: [1, 1, 2], fala: ['O lago está de mau humor hoje. Pisaram nele.', 'Peixe não mente. Também não fala, mas é um começo.'] },
  // Bosque, ruínas e brasas
  umbro: { n: 'Umbro', o: 'Fala com cogumelos', c: e('mago', 0, 1, 7, 1, 6, 'nnilo'), r: [3, 0, 3], fala: ['Shh. Eles estão votando.', 'O vermelho com bolinhas é o prefeito. Cumprimente.', 'Se um cogumelo te chamar pelo nome, não responda pelo sobrenome.'] },
  laurinda: { n: 'Laurinda Lupa', o: 'Arqueóloga', c: e('arco', 1, 5, 4, 1, 1, 'nodete'), r: [2, 0, 3], q: 'dia', fala: ['Isto é um vaso cerimonial de três séculos! Ou um penico. A ciência decide na sexta.', 'Ruína boa é ruína que ainda reclama quando a gente entra.'] },
  faisca: { n: 'Faísca', o: 'Fogueteira', c: e('arco', 1, 6, 9, 0, 0, 'brasa', { ac: 2 }), r: [4, 0, 3], fala: ['Tenho sobrancelhas novas! Quer dizer, tinha.', 'Se eu correr, corra também. Se eu parar, já era.'] },
  // Estrada Real e Reino
  jurema: { n: 'Jurema e o Burro', o: 'Dona de um burro invisível', c: e('espada', 1, 8, 2, 2, 3, 'nroca'), r: [7, 1, 6], fala: ['Não fique atrás dele. Ele coiceia quem não acredita.', 'O nome dele é Eventual.'] },
  ciro: { n: 'Ciro das Contas', o: 'Cobrador educado', c: e('mago', 0, 0, 1, 0, 4, 'nbalt'), r: [7, 4, 7], q: 'dia', fala: ['Bom dia. O senhor deve? Não? Que pena. Digo, que bom.', 'Sorria. Sorriso ainda é isento.'] },
  vespera: { n: 'Dama Véu-Baixo', o: 'Ninguém sabe', c: e('mago', 1, 9, 0, 0, 6, 'rainha'), r: [7, 5, 7], q: 'noite', fala: ['Você me viu. Isso não acontece muito.', 'Não olhe para a terceira janela do castelo. ...Agora todo mundo olha.'] },
  bastos: { n: 'Sargento Bastos', o: 'Guarda de folga', c: e('espada', 0, 4, 0, 1, 2, 'nisolde', { al: 1 }), r: [9, 0, 4], fala: ['Estou de folga. Se for crime, cometa devagar.', 'A Capitã Isolde dorme de armadura. Eu durmo é de olho aberto por causa disso.'] },
  petronio: { n: 'Petrônio Rima-Torta', o: 'Poeta', c: e('arco', 0, 5, 6, 3, 1, 'nbento'), r: [8, 0, 3], fala: ['Ó herói de olhar profundo, que... profundo... imundo... não, espera.', 'Meu melhor verso caiu num poço. Fui buscar. O poço não rimava.'] },
  selma: { n: 'Selma Sete-Chaves', o: 'Chaveira', c: e('arco', 1, 0, 0, 2, 2, 'ndario'), r: [8, 1, 4], q: 'dia', fala: ['Tenho 212 chaves e 40 portas. Falta porta neste reino.', 'Fechadura é timidez de ferro.'] },
  gui: { n: 'Gui Meia-Capa', o: 'Aprendiz de herói', c: e('espada', 0, 6, 9, 0, 3, 'base'), esc: .85, r: [10, 0, 3], fala: ['Hoje derrotei um slime! Ele estava dormindo. Mas eu também estava com sono.', 'Você dá autógrafo em espada de madeira?'] },
  // Cerejeiras, brejo e costa
  aiko: { n: 'Aiko', o: 'Pinta só pétalas', c: e('mago', 1, 3, 0, 0, 4, 'kmomo'), r: [8, 4, 6], q: 'dia', fala: ['Cada pétala cai uma vez só. Eu tento chegar antes do chão.', 'Seu perfil dava um quadro. Pequeno. Mas dava.'] },
  boro: { n: 'Boro', o: 'Carregador de sinos', c: e('espada', 0, 7, 0, 3, 1, 'kgoro', { al: 2 }), r: [12, 0, 3], fala: ['Não é que eu ande torto. É o sino que tem opinião.', 'Dim. Desculpa. Dom.'] },
  nenufar: { n: 'Nenúfar', o: 'Criança do brejo', c: e('mago', 1, 6, 8, 4, 5, 'nroca2'), esc: .74, r: [13, 1, 3], fala: ['Eu tenho um sapo no bolso. Agora você também tem.', 'A névoa é só o brejo respirando pela boca.'] },
  teodora: { n: 'Teodora Lodo', o: 'Pesca coisas perdidas', c: e('arco', 1, 4, 10, 1, 0, 'nnilo'), r: [30, 0, 2], fala: ['Hoje fisguei uma bota. A outra apareceu para reclamar.', 'O que o brejo engole, ele mastiga devagar.'] },
  marlo: { n: 'Marlo Maré', o: 'Vende conchas', c: e('arco', 0, 2, 9, 2, 2, 'brisa'), r: [15, 0, 2], q: 'dia', fala: ['Encoste no ouvido. Isso é o mar. Ou a sua pressão. Procure um médico.', 'Esta aqui é rara: não tem nada de especial. Muito difícil achar uma assim.'] },
  otavia: { n: 'Otávia do Farol', o: 'Apaga velas dos outros', c: e('mago', 1, 5, 11, 0, 3, 'celeste'), r: [24, 0, 2], q: 'noite', fala: ['Muita luz junta deixa o escuro tímido.', 'O Farol das Conchas piscou para mim. Duas vezes. É sério entre nós.'] },
  // Dunas, neve, cinzas e a fenda
  zahir: { n: 'Zahir', o: 'Perdido por escolha', c: e('espada', 0, 9, 2, 3, 0, 'nbalt', { al: 2 }), r: [14, 1, 4], fala: ['Se você sabe onde está, ainda não andou o bastante.', 'Troquei meu mapa por um melão. Excelente mapa, esse melão.'] },
  samira: { n: 'Samira Areia-Fina', o: 'Lê o vento', c: e('mago', 1, 8, 0, 3, 2, 'nodete'), r: [17, 0, 2], fala: ['O vento disse seu nome. Com sotaque.', 'Duna anda. Quem fica parado é a gente.'] },
  olavo: { n: 'Olavo Barba-de-Gelo', o: 'Vende casaco no frio', c: e('espada', 0, 8, 11, 0, 5, 'nroca', { al: 3 }), r: [18, 1, 3], fala: ['Promoção: compre um casaco, leve o frio de graça.', 'Minha barba congelou numa segunda. Não descongelou ainda.'] },
  neve: { n: 'Branca Neves', o: 'Esculpe bonecos de neve', c: e('arco', 1, 1, 11, 0, 4, 'celeste'), r: [19, 0, 2], q: 'dia', fala: ['Este é o Humberto. Ele derrete por elogio.', 'Todo boneco de neve sabe que é por pouco tempo. Por isso sorriem.'] },
  cinza: { n: 'Irmão Cinza', o: 'Varre a cinza', c: e('mago', 0, 8, 11, 2, 3, 'ndario'), r: [16, 1, 3], fala: ['Varro desde menino. Está quase.', 'O vulcão e eu temos um acordo. Ele suja. Eu finjo que limpo.'] },
  brasilda: { n: 'Brasilda', o: 'Cozinha no vapor do vulcão', c: e('espada', 1, 3, 2, 3, 0, 'brasa'), r: [26, 0, 2], fala: ['Ponto da carne? Aqui só existe um: agora ou nunca.', 'Se o chão tremer, o arroz fica pronto antes.'] },
  noel: { n: 'Noel Quase-Lá', o: 'Alpinista', c: e('arco', 0, 6, 3, 1, 1, 'nisolde'), r: [28, 1, 4], fala: ['Subi três picos hoje! O mesmo, três vezes. Esqueci o cantil. Duas vezes.', 'Lá em cima não tem nada. É a melhor parte.'] },
  silencio: { n: 'O Homem do Silêncio', o: 'Não fala muito', c: e('mago', 0, 9, 0, 0, 6, 'ndario'), r: [20, 1, 3], fala: ['...', '...você ouviu isso?', '...ótimo. Nem eu.'] },
  ravena: { n: 'Ravena Fio-de-Véu', o: 'Remenda rasgos no ar', c: e('arco', 1, 9, 6, 0, 6, 'rainha'), r: [27, 0, 3], q: 'noite', fala: ['Cuidado onde pisa. Ali o chão ainda está úmido de costura.', 'O Véu rasga onde alguém mentiu muito.'] },
  // Porto Latão e estradas de fora
  pistao: { n: 'Pistão', o: 'Menino da oficina', c: e('espada', 0, 0, 9, 1, 2, 'nnilo'), esc: .78, r: [21, 2, 4], fala: ['Eu desmontei um relógio. Agora ele é dois relógios quebrados.', 'O Baltazar diz que eu tenho futuro. Longe da oficina dele.'] },
  valquiria: { n: 'Valquíria Parafuso', o: 'Inventora sem patente', c: e('arco', 1, 7, 2, 2, 1, 'nbalt', { ac: 2 }), r: [22, 1, 4], q: 'dia', fala: ['Inventei um guarda-chuva que chove para dentro. Falta achar o cliente.', 'Funciona perfeitamente. Só não faz o que eu queria.'] },
  damiao: { n: 'Damião Dois-Dados', o: 'Apostador', c: e('arco', 0, 3, 1, 1, 4, 'nbento'), r: [21, 0, 2], q: 'noite', fala: ['Aposto que você vai embora agora. Dobro se voltar.', 'Sorte é só azar com paciência.'] },
  celina: { n: 'Celina Carta-Aberta', o: 'Lê as cartas dos outros', c: e('mago', 1, 2, 4, 2, 5, 'ncelia'), r: [23, 0, 3], fala: ['Não leio cartas. Quer dizer, leio. As dos outros.', 'O Tonho entrega em um ano. Eu entrego o assunto em uma hora.'] },
  baru: { n: 'Baru', o: 'Colhe amora e silêncio', c: e('espada', 0, 5, 0, 4, 3, 'nroca'), r: [23, 3, 6], q: 'dia', fala: ['Esta amora é doce. Aquela é vingativa.', 'Fale baixo. As abelhas estão em reunião.'] },
  jocasta: { n: 'Jocasta', o: 'Procura o próprio irmão', c: e('arco', 1, 8, 3, 1, 5, 'nisolde'), r: [29, 3, 5], fala: ['Viu um homem que sorri de lado? Eu sorrio do outro.', 'Já perguntei a todas as pedras daqui até a estrada. Uma ficou de pensar.'] },
  jonas: { n: 'Jonas', o: 'Sorri de lado', c: e('arco', 0, 8, 3, 1, 5, 'nnilo'), r: [25, 2, 5], fala: ['Eu estava indo para casa. Aí a estrada fez uma curva e eu também.', 'Tenho uma irmã. Ela sorri do outro lado.'] },
  murilo: { n: 'Murilo Passo-Curto', o: 'Mede o mundo em passos', c: e('mago', 0, 4, 8, 2, 1, 'nbento'), r: [24, 1, 4], fala: ['Trinta e um mil, quatrocentos e... você me fez perder a conta. Trinta e um mil outra vez.', 'O reino é nove passos menor do que o rei pensa. Não conte.'] },
  corina: { n: 'Corina Corvo', o: 'Tem um corvo que tem ela', c: e('mago', 1, 0, 0, 1, 6, 'nodete'), r: [29, 0, 3], q: 'noite', fala: ['Ele disse que você cheira a baú. É elogio.', 'Corvo não esquece rosto. Só o próprio aniversário.'] },
  tiao: { n: 'Tião Chuvarada', o: 'Só sai quando chove', c: e('espada', 0, 7, 9, 3, 2, 'brisa'), r: [7, 0, 5], q: 'chuva', fala: ['Que dia lindo!', 'Sol é bom, mas deixa tudo tão seco de assunto.'] },
  velhalu: { n: 'Velha Lu', o: 'Já esteve em tudo', c: e('mago', 1, 7, 11, 2, 4, 'ncelia'), r: [0, 3, 6], fala: ['Eu vi esta árvore quando ela ainda tinha medo de altura.', 'Todo segredo quer ser contado. Só não quer saber por quem.', 'Neste mapa há dezesseis pessoas com um segredo. Eu sou uma.'] },
};
export const FORAK = Object.keys(FORA);
// Conversas de encontro: os dois param no mesmo ponto e falam entre si. a e b são o par, p é onde se encontram [estrada, ponto]
export const DUPLAS = [
  { a: 'zica', b: 'tonho', p: [0, 0], L: [['a', 'Tonho, esse pão era para ontem.'], ['b', 'E eu entreguei ontem. Só que de hoje.'], ['a', '...Quer outro?'], ['b', 'Quero. Para amanhã.']] },
  { a: 'orlando', b: 'quiel', p: [5, 1], L: [['a', 'E aí o javali me olhou nos olhos!'], ['b', 'Da última vez era um urso.'], ['a', 'Ele estava de lado. Confunde.'], ['b', 'Vou anotar. Coleciono mentira também.']] },
  { a: 'mirela', b: 'dita', p: [1, 1], L: [['a', 'Dona Dita, a barra da saia está molhada.'], ['b', 'O lago me abraçou.'], ['a', 'De novo?'], ['b', 'Ele é carente.']] },
  { a: 'ciro', b: 'jurema', p: [7, 4], L: [['a', 'Consta aqui um burro não declarado.'], ['b', 'Então prove.'], ['a', '...Onde ele está?'], ['b', 'Em cima do seu pé.'], ['a', 'AI.']] },
  { a: 'petronio', b: 'selma', p: [8, 1], L: [['a', 'Abri meu peito com a chave da saudade!'], ['b', 'Que bitola?'], ['a', 'É... metáfora.'], ['b', 'Não trabalho com importada.']] },
  { a: 'bastos', b: 'vespera', p: [9, 0], L: [['a', 'Alto lá! Quem é?'], ['b', 'Ninguém.'], ['a', 'Ah. Boa noite, dona Ninguém.'], ['b', 'Sempre tão educado.']] },
  { a: 'samira', b: 'zahir', p: [17, 0], L: [['a', 'O vento disse que você vai se perder.'], ['b', 'Finalmente uma boa notícia.'], ['a', 'Ele disse também: leve água.'], ['b', 'Esse vento parece a minha mãe.']] },
  { a: 'damiao', b: 'pistao', p: [21, 2], L: [['a', 'Aposto que você não conserta isto.'], ['b', 'Aposto que conserto.'], ['a', 'E então?'], ['b', 'Ganhei. Agora ele faz fumaça.']] },
  { a: 'olavo', b: 'noel', p: [28, 4], L: [['a', 'Casaco?'], ['b', 'Estou suando.'], ['a', 'Isso é gelo derretendo de susto.'], ['b', '...Me vê dois.']] },
  { a: 'celina', b: 'baru', p: [23, 3], L: [['a', 'Sua prima vai casar.'], ['b', 'Ela me escreveu?'], ['a', 'Escreveu. Está linda a carta.'], ['b', 'Posso ler?'], ['a', 'Quando chegar!']] },
];
// ---------- onde cada um está agora ----------
const PARA = 26, PAPO = 34;
const trecho = ([i, a, b]) => { const L = C[i].slice(Math.min(a, b), Math.max(a, b) + 1).map(p => [p[0], p[1]]); return a > b ? L.reverse() : L; };
function monta(k, i) {
  const P = trecho(FORA[k].r), D = DUPLAS.find(d => d.a === k || d.b === k), lado = (i % 2 ? 1 : -1) * (1.5 + i % 3 * .35);
  // Cada um anda na sua beira da estrada, para não atravessar ninguém
  const L = P.map(([x, z], j) => { const a = P[Math.max(0, j - 1)], b = P[Math.min(P.length - 1, j + 1)], dx = b[0] - a[0], dz = b[1] - a[1], m = hyp(dx, dz) || 1; return [x - dz / m * lado, z + dx / m * lado]; });
  let M = -1; if (D) { const [ex, ez] = C[D.p[0]][D.p[1]]; let q = 1e9; P.forEach(([x, z], j) => { const d = hyp(x - ex, z - ez); if (d < q) { q = d; M = j; } }); const w = D.a === k ? -1 : 1; L[M] = [ex + w * .75, ez + 1.9]; }
  // Vai e volta: lista de pernas [x0, z0, x1, z1, começo, duração], e paradas com duração e direção
  const I = [], n = L.length; let t = 0; const seq = [...Array(n).keys(), ...[...Array(Math.max(0, n - 2)).keys()].map(j => n - 2 - j)]; const g = M >= 0 ? seq.indexOf(M) : 0, R = [...seq.slice(g), ...seq.slice(0, g)];
  R.forEach((j, q) => { const A = L[j], B = L[R[(q + 1) % R.length]], pt = q === 0 && D ? PAPO : j === 0 || j === n - 1 ? PARA + i % 5 * 4 : 0; if (pt) { const enc = q === 0 && D; I.push({ x: A[0], z: A[1], X: A[0], Z: A[1], t, d: pt, a: enc ? (D.a === k ? Math.PI / 2 : -Math.PI / 2) : i * 1.7, papo: enc ? 1 : 0 }); t += pt; } const d = hyp(B[0] - A[0], B[1] - A[1]) / VEL; I.push({ x: A[0], z: A[1], X: B[0], Z: B[1], t, d, a: Math.atan2(B[0] - A[0], B[1] - A[1]), v: 1 }); t += d; });
  return { I, T: t, D, i };
}
const ROTA = {}; FORAK.forEach((k, i) => ROTA[k] = monta(k, i));
// Quem se encontra tem voltas do mesmo tamanho: o mais rápido espera na ponta de lá
for (const D of DUPLAS) { const a = ROTA[D.a], b = ROTA[D.b], T = Math.max(a.T, b.T); D.T = T; for (const r of [a, b]) { const f = T - r.T; if (f > .01) { let q = r.I.findIndex((p, j) => j && !p.v); if (q < 0) { const u = r.I.at(-1); r.I.push({ x: u.X, z: u.Z, X: u.X, Z: u.Z, t: r.T, d: 0, a: 0 }); q = r.I.length - 1; } r.I[q].d += f; for (let j = q + 1; j < r.I.length; j++) r.I[j].t += f; r.T = T; } } }
export function onde(k, t = agoraF(), o = {}) { const r = ROTA[k], q = ((t + (r.D ? DUPLAS.indexOf(r.D) * 37 : r.i * 41)) % r.T + r.T) % r.T; let p = r.I[0]; for (const w of r.I) if (w.t <= q) p = w; const f = p.d ? Math.min(1, (q - p.t) / p.d) : 0; o.x = p.x + (p.X - p.x) * f; o.z = p.z + (p.Z - p.z) * f; o.a = p.a; o.v = p.v ? VEL : 0; o.papo = p.papo ? q : -1; return o; }
export const rota = k => ROTA[k], noiteF = d => d > .77 || d < .22;
export const ruaF = (k, dia, chove) => { const q = FORA[k].q; return !q || (q === 'dia' ? !noiteF(dia) : q === 'noite' ? noiteF(dia) : !!chove); };
// Frase da dupla neste instante: quem fala e o quê
export const fraseF = D => { const o = onde(D.a); if (o.papo < 1.5) return null; const j = Math.floor((o.papo - 1.5) / 5.5); return D.L[j] && [j, D[D.L[j][0]], D.L[j][1]]; };

// ---------- os segredos ----------
// Passos: ir (x, z, ac), fala (k), mat ({id: n}), mata (k, n), segue (k, s), ora (só na hora certa), luta (k). dl é a fala que fecha o passo. op são respostas: [texto, 1 certa, resposta]
export const SEGREDO = {
  quiel: { n: 'A pedra número 15', c: '#7fd6ff', chama: 'Você me ajuda com uma pedra? É a quinze. Ela brilha.', q: [
    { t: 'ir', x: 58, z: 28, ac: 'Pegar a pedra que brilha', tx: 'Procure a pedra brilhante no lado norte do Vale das Presas', av: 'A pedra está quente. E está piscando.' },
    { t: 'fala', k: 'quiel', tx: 'Leve a pedra para Quiel', dl: ['Ela pisca igual coração! Olha: três curtas, uma longa.', 'Meu avô fazia esse sinal com a lanterna. Queria dizer "olhe embaixo da árvore grande".'] },
    { t: 'ir', x: -34, z: 24, ac: 'Cavar entre as raízes', tx: 'Cave ao pé da Árvore dos Sonhos', av: 'Uma lata velha. Dentro, um bilhete: "para quem ainda coleciona".' }], pr: { g: 900, i: 2, frag: 1 }, fim: 'Era para mim. Ele deixou para MIM! Fica com o resto, herói. Eu já tenho a quinze.' },
  dita: { n: 'O que o lago guardou', c: '#5fb4e8', chama: 'O lago quer te contar uma coisa. Mas só de noite, que ele é acanhado.', q: [
    { t: 'ir', x: -39, z: 12, ora: 'noite', ac: 'Escutar a água', tx: 'Volte à beira do Lago Espelho de noite e escute', av: 'A água repete um nome: Amadeu. Amadeu. Amadeu.' },
    { t: 'fala', k: 'dita', tx: 'Conte o nome para Dona Dita', dl: ['...Amadeu.', 'Era meu marido. Saiu para pescar há trinta anos. O lago me pediu desculpa todos esses dias e eu achando que ele estava resfriado.'], op: [['Ele ainda pensa na senhora.', 1, 'Pensa, não pensa? A água nunca errou um nome.'], ['Sinto muito.', 1, 'Não sinta. Hoje eu tive resposta.']] },
    { t: 'mat', m: { peL: 3 }, k: 'dita', tx: 'Leve 3 lambaris para Dona Dita soltar no lago', dl: ['Vão, pequenos. Digam que a janta está pronta.', 'Olha! Borbulhou. Mal-educado como sempre.'] }], pr: { g: 1200, i: 2, es: 2 }, fim: 'Fique com a aliança que o lago devolveu. Não, com o que ela vale. A aliança eu uso.' },
  umbro: { n: 'A eleição dos cogumelos', c: '#e07a9a', chama: 'O prefeito dos cogumelos sumiu. Há suspeitos. Você tem cara de imparcial.', q: [
    { t: 'mata', k: 'cogu', n: 8, tx: 'Interrogue 8 Slimes Cogumelo (do seu jeito)' },
    { t: 'fala', k: 'umbro', tx: 'Conte a Umbro o que descobriu', dl: ['Um disse que viu, outro disse que comeu, o terceiro só fez "blop".', 'Diga: quem roubou o prefeito?'], op: [['O que disse "blop".', 0, 'Injúria! Blop é a palavra deles para mamãe.'], ['O que comeu.', 0, 'Comeu bolo. Era aniversário. Pense melhor.'], ['Ninguém. Ele fugiu da eleição.', 1, 'Claro... Cansaço. Quarenta anos de gravata.']] },
    { t: 'ir', x: -62, z: -53, ac: 'Cumprimentar o cogumelo de gravata', tx: 'Procure o prefeito no fundo do Bosque dos Cogumelos', av: 'Ele inclina o chapéu e aponta, com dignidade, para um buraco cheio de moedas públicas.' }], pr: { g: 1500, i: 2 }, fim: 'Ele renunciou? Então o prefeito agora é você. Não conte a ninguém. Principalmente aos vermelhos.' },
  laurinda: { n: 'A porta que não existe', c: '#caa86a', chama: 'Achei a planta de uma sala que não está nas ruínas. Uma sala A MENOS. Me ajuda?', q: [
    { t: 'ir', x: 62, z: 6, ac: 'Ler a pedra virada', tx: 'Ache a pedra virada a leste das Ruínas do Véu', av: '"A sala fica onde a sombra termina e o dia também."' },
    { t: 'ir', x: 38, z: -14, ora: 'noite', ac: 'Empurrar a parede', tx: 'Ache a sala de noite, a oeste das ruínas', av: 'A parede não estava ali. Agora também não está.' },
    { t: 'fala', k: 'laurinda', tx: 'Conte tudo a Laurinda', dl: ['Então existe! Quer dizer, não existe! É a maior não-descoberta do século!', 'Assine aqui como testemunha do nada.'] }], pr: { g: 1500, i: 3 }, fim: 'Dentro da sala havia isto. Dentro do nada, tecnicamente. Então não preciso declarar.' },
  faisca: { n: 'O foguete que pensa', c: '#ff8a4a', chama: 'Meu melhor foguete fugiu. Ele é inteligente. Bom, mais do que eu.', q: [
    { t: 'mat', m: { nucleo: 4 }, k: 'faisca', tx: 'Traga 4 núcleos elementais para Faísca', dl: ['Isca perfeita. Foguete não resiste a um lanchinho instável.'] },
    { t: 'ir', x: 64, z: -62, ac: 'Montar a armadilha', tx: 'Arme a isca a leste da Encosta das Brasas', av: 'Sssss... POC! Algo saiu do mato. E não é um foguete.' },
    { t: 'luta', k: 'trolg', nm: 'Troll de Foguete na Mão', x: 64, z: -62, tx: 'Vença quem roubou o foguete' }], pr: { g: 2200, i: 3 }, fim: 'Ele voltou! E pediu asilo na sua mochila. Brincadeira. Quase tudo que ele roubou é seu.' },
  jurema: { n: 'Eventual, o burro', c: '#b8d06a', chama: 'Meu burro sumiu. Sim, eu sei. Mas agora sumiu MESMO.', q: [
    { t: 'mat', m: { erva: 5 }, k: 'jurema', tx: 'Traga 5 ervas-lume, a comida favorita dele', dl: ['Espalhe no caminho dele. Ele finge que não viu, igual todo burro orgulhoso.'] },
    { t: 'ir', x: -33, z: 116, ac: 'Deixar a erva e virar de costas', tx: 'Deixe a erva a oeste dos Campos Dourados', av: 'Croc, croc. Quando você se vira, a erva sumiu e há pegadas de casco.' },
    { t: 'fala', k: 'jurema', tx: 'Conte a Jurema', dl: ['Ele voltou! Olha ele aí!'], op: [['Fazer carinho no ar.', 1, 'Ele gostou! Ele NUNCA gosta!'], ['Não tem nada aí.', 1, 'Shh! Ele ouviu. ...Está rindo de você.']] }], pr: { g: 1300, i: 2, es: 1 }, fim: 'Toma. Estava na cangalha dele. E não me pergunte como algo invisível carrega algo visível.' },
  vespera: { n: 'A terceira janela', c: '#c79bff', chama: 'Alguém me segue todas as noites. Siga quem me segue. Não. Siga a mim.', q: [
    { t: 'segue', k: 'vespera', s: 40, tx: 'Siga a Dama Véu-Baixo por 40 segundos sem encostar nela', av: 'Atrás dela não vem ninguém. Só a sombra. E a sombra está atrasada.' },
    { t: 'fala', k: 'vespera', tx: 'Conte o que viu', dl: ['Atrasada? ...Então é ela.', 'Sou a rainha que o Rei Aurélio jura que nunca existiu. Minha sombra ficou presa no Véu.'], op: [['Eu trago a sua sombra de volta.', 1, 'Que frase bonita. E perigosa.'], ['O rei sabe?', 1, 'O rei sabe. Por isso olha a terceira janela.']] },
    { t: 'mata', k: 'sombra', n: 10, tx: 'Liberte a sombra: vença 10 Slimes do Véu' },
    { t: 'fala', k: 'vespera', tx: 'Volte à Dama Véu-Baixo', dl: ['Um passo, uma sombra. Dois passos, duas... Está certo. Está certo de novo.'] }], pr: { g: 4000, i: 4, frag: 1 }, fim: 'Um presente de rainha. E um conselho: se um dia vir seu próprio nome numa janela, não acene.' },
  petronio: { n: 'O verso no poço', c: '#ff9ab8', chama: 'Preciso de uma rima para "saudade". Não vale "cidade". Todo mundo usa "cidade".', q: [
    { t: 'fala', k: 'petronio', tx: 'Ajude Petrônio com a rima', dl: ['Diga, diga! Rime com saudade.'], op: [['Tempestade.', 1, 'TEMPESTADE! Ela troveja e volta! Genial!'], ['Abacate.', 0, 'Isso me ofende em três sílabas. Outra.'], ['Cidade.', 0, 'Eu AVISEI.']] },
    { t: 'ir', x: -58, z: 178, ac: 'Ler o verso em voz alta', tx: 'Leia o verso na estrada a oeste do Reino', av: 'O vento para. Lá do fundo do mato, alguém aplaude devagar.' },
    { t: 'fala', k: 'petronio', tx: 'Conte da plateia', dl: ['Alguém aplaudiu? Uma pessoa? DE VERDADE?', 'Então valeu a pena. Os trinta anos. E o poço.'] }], pr: { g: 1400, i: 2 }, fim: 'Metade do meu cachê é seu. Eu nunca tive cachê, então juntei com o dinheiro do pão.' },
  nenufar: { n: 'O sapo que sabe o caminho', c: '#6fd08a', chama: 'Meu sapo escreveu uma coisa na lama. Você sabe ler sapo?', q: [
    { t: 'ir', x: -150, z: 22, ora: 'chuva|noite', ac: 'Ler a lama', tx: 'Leia a lama no Brejo da Névoa, de noite ou na chuva', av: 'Três pegadas e uma seta. O sapo tem letra melhor que a sua.' },
    { t: 'ir', x: -180, z: -8, ac: 'Afastar os juncos', tx: 'Siga a seta: juncos a oeste do brejo', av: 'Um barquinho de brinquedo, com um nome entalhado: Pipo.' },
    { t: 'fala', k: 'nenufar', tx: 'Mostre o barquinho', dl: ['Pipo é o menino da névoa. Ele brinca comigo quando o brejo respira.', 'Ele mora numa ilha. Disse que a casa dele está quebrada.'] }], pr: { g: 1600, i: 2, frag: 1, es: 2 }, fim: 'O sapo diz que confia em você. Ele não confia em NINGUÉM. Nem em outro sapo.' },
  teodora: { n: 'A outra bota', c: '#8ab0a0', chama: 'Pesquei uma bota com um pé de história dentro. Falta a outra.', q: [
    { t: 'mata', k: 'lodo', n: 8, tx: 'Procure dentro de 8 Slimes do Brejo' },
    { t: 'ir', x: -206, z: -8, ac: 'Puxar a linha', tx: 'Puxe a linha presa no Brejo da Névoa, a oeste', av: 'A linha puxa de volta. Com força.' },
    { t: 'luta', k: 'troll', nm: 'Dono da Bota', x: -206, z: -8, tx: 'Resolva a questão com o dono da bota' }], pr: { g: 2400, i: 3 }, fim: 'Era número 58! Fico com a bota. Você fica com o que estava no dedão.' },
  zahir: { n: 'O lugar que não está no mapa', c: '#ffcf6a', chama: 'Quer se perder comigo? Há um lugar que só acha quem não procura.', q: [
    { t: 'segue', k: 'zahir', s: 35, tx: 'Ande com Zahir por 35 segundos', av: 'Vocês andaram em círculo. Ele sorri. Era o plano.' },
    { t: 'ir', x: 178, z: 32, ac: 'Fechar os olhos e dar um passo', tx: 'Vá ao sul das Dunas de Âmbar e pare de procurar', av: 'Seu pé bate em metal. Uma tampa, enterrada, com o seu nome.' },
    { t: 'fala', k: 'zahir', tx: 'Conte a Zahir', dl: ['Seu nome? Ah. Então desta vez era você.', 'No ano passado tinha o meu. Estou perdido desde então. Recomendo.'] }], pr: { g: 2600, i: 3 }, fim: 'O que estava embaixo da tampa é seu. Sempre foi. É assim que funciona.' },
  neve: { n: 'Humberto quer ver o mar', c: '#bfe6ff', chama: 'O Humberto tem um último desejo. Ele é de neve. O mar fica... longe.', q: [
    { t: 'mat', m: { gelo: 5 }, k: 'neve', tx: 'Traga 5 gelos eternos para a viagem dele', dl: ['Com isto ele aguenta até a praia. Leve a cabeça. O resto é detalhe.'] },
    { t: 'ir', x: 128, z: 138, ac: 'Pôr Humberto de frente para o mar', tx: 'Leve Humberto à Costa das Conchas', av: 'Ele olha as ondas por muito tempo. A cenoura cai. É um sorriso.' },
    { t: 'fala', k: 'neve', tx: 'Volte e conte a Branca', dl: ['Ele gostou?'], op: [['Ele sorriu.', 1, 'Eu sabia. Ele treinou o inverno inteiro.'], ['Ele virou mar.', 1, '...Que jeito bonito de dizer. Obrigada.']] }], pr: { g: 3000, i: 3, es: 3 }, fim: 'Ele deixou isto para você no testamento. Tinha testamento. Era muito organizado.' },
  silencio: { n: 'O som que falta', c: '#9aa4c8', chama: '...o Véu tem um som. ...sumiu. ...escute por mim.', q: [
    { t: 'ir', x: -18, z: -196, ora: 'noite', ac: 'Ficar em silêncio', tx: 'Escute a Fenda do Véu de noite', av: 'Nada. Mas é um nada com um buraco no meio.' },
    { t: 'mata', k: 'eco', n: 6, tx: 'Recupere o som: vença 6 Slimes Eco' },
    { t: 'fala', k: 'silencio', tx: 'Devolva o som', dl: ['...', 'Ah! Então é ASSIM que eu falo! Que voz! Eu devia cantar! Eu vou cantar!', 'Lá, lá, lááá... ...não. O outro jeito era melhor. ...obrigado.'] }], pr: { g: 4200, i: 4 }, fim: '...tome. ...não faz barulho. ...testei.' },
  valquiria: { n: 'A máquina de ontem', c: '#e8b060', chama: 'Construí uma máquina que volta no tempo. Cinco minutos. Só que quebra no minuto quatro.', q: [
    { t: 'mat', m: { ferro: 8, po: 6 }, k: 'valquiria', tx: 'Traga 8 minérios de ferro e 6 pós de runa', dl: ['Perfeito! Agora só falta ligar num lugar com relâmpago guardado.'] },
    { t: 'ir', x: 44, z: 236, ac: 'Ligar a máquina', tx: 'Ligue a máquina na estrada leste de Porto Latão', av: 'Tic, tac, cat, cit. Você sente que já leu esta frase.' },
    { t: 'ir', x: 44, z: 236, ac: 'Ligar a máquina (de novo?)', tx: 'Ligue a máquina na estrada leste de Porto Latão', av: 'Agora sim. Há um bilhete com a sua letra: "não aperte o terceiro botão".' },
    { t: 'fala', k: 'valquiria', tx: 'Entregue o bilhete', dl: ['Terceiro botão? Só tem dois.'], op: [['Então não ponha o terceiro.', 1, 'GENIAL. É por isso que ia dar errado!'], ['Aperte e veja.', 1, 'Eu acabei de... Eu... Eu acabei de... Ahá! Funciona.']] }], pr: { g: 3200, i: 3 }, fim: 'Eu já te paguei. Ontem. Não recebeu? Então toma outra vez.' },
  jocasta: { n: 'Do outro lado do sorriso', c: '#f0a070', chama: 'Meu irmão Jonas sumiu na estrada. Se você o vir, ele sorri de lado.', q: [
    { t: 'fala', k: 'jonas', tx: 'Procure Jonas nas estradas do leste, entre as dunas e o vulcão', dl: ['A Jocasta? Ela ainda me procura?', 'Eu não me perdi. Eu quebrei a promessa de ficar. Isso não tem mapa que resolva.'], op: [['Ela só quer saber se está vivo.', 1, 'Então leva isto. É a metade do nosso assobio.'], ['Você deve uma visita a ela.', 1, 'Eu sei. Leva isto na frente, para ela não me bater de primeira.']] },
    { t: 'fala', k: 'jocasta', tx: 'Leve o assobio a Jocasta', dl: ['Fiu, fiu-fiu... É dele. É ELE!', 'Diga que a porta está aberta. E que eu vou bater nele sim.'] },
    { t: 'fala', k: 'jonas', tx: 'Dê o recado a Jonas', dl: ['Ela vai bater? Hahaha! Então ela me perdoou.', 'Estou voltando. Pela estrada mais comprida, para treinar a desculpa.'] }], pr: { g: 3400, i: 3, frag: 1 }, fim: 'Isto era do nosso pai. Ele dizia: "é de quem juntar vocês dois".' },
  velhalu: { n: 'Todos os segredos', c: '#ffe08a', chama: 'Você sabe ouvir. Isso é raro. Ouça dez segredos e volte. Eu conto o meu.', q: [
    { t: 'conta', n: 10, tx: 'Resolva 10 segredos de forasteiros' },
    { t: 'fala', k: 'velhalu', tx: 'Volte à Velha Lu', dl: ['Dez! E nenhum você contou por aí. Eu perguntei.', 'Meu segredo é curto: eu fui a primeira a acender uma lanterna nesta terra. Todas as outras foram acesas na minha.', 'Agora você também sabe acender.'] },
    { t: 'ir', x: 0, z: -88, ora: 'noite', ac: 'Acender a primeira lanterna', tx: 'Acenda a lanterna atrás da Clareira do Rei, de noite', av: 'Por um segundo, todas as luzes de Yokaria piscam juntas. Três curtas, uma longa.' }], pr: { g: 15000, i: 4, es: 10, frag: 2, ti: 'Guarda dos Segredos' }, fim: 'Pronto. Agora somos duas pessoas velhas. Bem-vindo ao clube, tem bolo.' },
};
export const SEGK = Object.keys(SEGREDO), segN = k => SEGREDO[k].q.length;
// O guardado do herói: s passo de cada segredo [passo, conta], a amizade 0..5, d último papo pago, x o que está seguindo
export const novaFo = () => ({ s: {}, a: {}, d: {}, x: '' });
const int = (x, a, b, d = 0) => Number.isFinite(+x) ? Math.max(a, Math.min(b, Math.round(+x))) : d;
export function limpaFo(q) { const o = novaFo(); if (!q || typeof q !== 'object') return o; for (const k of SEGK) if (Array.isArray(q.s?.[k])) o.s[k] = [int(q.s[k][0], 0, segN(k)), int(q.s[k][1], 0, 999)]; for (const k of FORAK) { const a = int(q.a?.[k], 0, 5), d = int(q.d?.[k], 0, 4e9); if (a) o.a[k] = a; if (d) o.d[k] = d; } if (typeof q.x === 'string' && Object.hasOwn(o.s, q.x) && o.s[q.x][0] < segN(q.x)) o.x = q.x; return o; }
export const feito = (v, k) => (v?.fo?.s[k]?.[0] || 0) >= (SEGREDO[k] ? segN(k) : 1e9), feitos = v => SEGK.filter(k => feito(v, k)).length, passoF = (v, k) => v?.fo?.s[k] && !feito(v, k) ? SEGREDO[k].q[v.fo.s[k][0]] : null;
export const pontosF = v => SEGK.flatMap(k => { const q = passoF(v, k); return q?.t === 'ir' ? [[k, q]] : []; });
export const horaF = (o, dia, chove) => !o || o.split('|').some(h => h === 'noite' ? noiteF(dia) : h === 'dia' ? !noiteF(dia) : !!chove);
// Para onde aponta a seta do segredo que está sendo seguido
export function alvoF(v) { const k = v?.fo?.x, q = k && passoF(v, k); if (!q) return null; if (q.t === 'ir' || q.t === 'luta') return { x: q.x, z: q.z }; if (q.k && (q.t === 'fala' || q.t === 'mat' || q.t === 'segue')) return onde(q.k); return null; }
// Quem fica amigo de verdade visita a sua ilha quando ela já é sua
export const VISITA = [[16, 24], [-18, 22], [24, 58], [-22, 62], [8, 84], [-8, 98], [34, 30], [-36, 36], [20, -20], [-20, -26], [40, -6], [-42, 2], [28, 96], [-30, 92], [12, -44], [-12, 44]];
export const visita = (v, k) => { const i = SEGK.indexOf(k); return i >= 0 && v?.br?.f > 1 && feito(v, k) ? VISITA[i] : null; };
