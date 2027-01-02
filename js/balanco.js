// O ritmo do jogo inteiro mora aqui: quanto o monstro aguenta, quanto ele bate e quantos abates valem um nível
const ate = (v, a, b) => Math.max(a, Math.min(b, v));
// Dano: o começo segue gentil e aperta até o 30; depois sobe devagar, porque a defesa do herói também sobe
// Linha progressiva (Claude 1, 01/01/2027): cada faixa pede um pouco mais que a anterior. Pontos [nível, vezes], com reta entre eles
export const linha = (P, lv) => { if (lv <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (lv <= P[i][0]) { const [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (lv - a) / (c - a); } return P.at(-1)[1]; };
const LF = [[8, 1], [12, .82], [20, .86], [30, 1.15], [38, 1.35], [45, 1.65], [60, 2], [70, 2.1], [80, 2.35], [100, 2.45]], LV = [[10, 1], [20, .85], [30, .97], [45, 1.15], [60, 1.5], [70, 1.5], [80, 1.4], [90, 1.3]];
// chefes de dungeon e do Santuário: dano (LB) e vida (LBV)
export const LB = [[30, 1], [45, 1.5], [60, 1.8], [80, 1.9], [100, 1.9]], LBV = [[38, 1], [50, 1.45], [80, 1.4], [90, 1.15], [100, 1.1]];
// Chefe a chefe: [vida, dano] por cima da ficha
export const CHEFE = { duna: [.87, .88], quimam: [.8, .9], geleao: [.85, .9], skarn: [.92, .95], cinzal: [1, .95], colosso: [1.18, 1.35], jorog: [3.3, 2.9], noturna: [1.5, 1.3], auberon: [2, .65], nue: [5, 3.2], rodao: [2.4, 2.4], goki: [3.9, 2.4], mitsu: [2.25, 2.6], mukade: [2.1, 2.1], gasha: [7, 3.9], nuri: [2, 1.04], shuten: [7.3, 3.35], yukih: [7.6, 3.2], orochi: [3.75, 3.4] };
// Necromante: o mais frágil do 18 ao 50. Os cadáveres ganham dano e vida nessa faixa, e ele, um pouco de dano e proteção, e menos depois dela
export const ajudaN = lv => linha([[10, 0], [18, 1], [50, 1], [70, .5]], lv);
// Arqueiro: era quem mais morria nos chefes altos. Recebe menos dano, crescendo do 15 ao 45 (% de redução)
export const ajudaA = lv => linha([[15, 0], [28, 11], [45, 20]], lv);
export const forcaM = lv => (1 + ate((lv - 2) * .045, 0, 1.26) + ate((lv - 40) * .012, 0, .72)) * linha(LF, lv);
// Chefes já têm vida e força escritas na ficha: ganham só um empurrão, maior no fim do jogo, onde os itens pesam mais
export const forcaC = lv => (1 + ate((lv - 20) * .01, 0, .2) + ate((lv - 50) * .04, 0, .7)) * cedoF(lv);
export const vidaC = lv => (1 + ate((lv - 50) * .02, 0, .5)) * cedoV(lv);
// 0.34: os chefes das primeiras missões estavam fáceis. Até o nível 20 levam o empurrão inteiro, e ele acaba no 34
const inicio = lv => 1 - ate((lv - 20) / 14, 0, 1); export const cedoF = lv => 1 + .2 * inicio(lv), cedoV = lv => 1 + .22 * inicio(lv);
// Vida do bicho comum
export const vidaM = lv => (1 + ate((lv - 4) * .02, 0, .5) + ate((lv - 50) * .005, 0, .25)) * linha(LV, lv);
// Mapa da Arca é fim de jogo: mais vida e mais dano por tier
export const mapaV = t => 1.45 + t * .06, mapaF = t => 1 + t * .05, mapaX = .75;
// Abates de bicho comum por nível, do 11 em diante (era 36 para sempre)
// 0.29: subir ficou mais devagar e parelho do começo ao fim
export const abates = lv => 70 + Math.max(0, lv - 10) * 2.2 + Math.max(0, lv - 45) * 5.5;
// Quanto um chefe vale do nível: 14% no começo, 5% no fim. forte: 1 é o chefe comum do lugar
export const xpChefe = (lv, forte = 1) => (.05 + .09 * (1 - ate((lv - 10) / 80, 0, 1))) * forte;
// Monstro acima de você conta só até 3 níveis; abaixo, vai valendo cada vez menos
export const xpDif = (eu, m) => eu > m + 20 ? .05 : eu > m + 12 ? .15 : eu > m + 7 ? .35 : eu > m + 4 ? .65 : 1;
// O que se perde do nível ao cair. Nunca passa de zero e nunca desce de nível
export const custo = lv => lv < 10 ? 0 : lv < 20 ? .02 : lv < 35 ? .04 : lv < 50 ? .06 : lv < 65 ? .08 : lv < 80 ? .1 : lv < 90 ? .13 : .16;
// ---------- prêmios ----------
// Raridade do que cai, em mil: normal, mágico, raro, épico, lendário. A sorte empurra mais as raras do que as comuns.
// Desde a 0.18 raridade é número de linhas, não força, então as de cima podem cair mais sem estragar o ritmo
// 0.29: raro voltou a ser raro, e no começo do jogo épico e lendário são quase um milagre
const PESO = [590, 310, 80, 17, 3.5], EMP = [0, .3, .55, .65, .7];
const nobre = lv => ate(lv / 40, .12, 1);
export function sorteR(lk = 1, min = 0, r = Math.random, lv = 99) { const W = PESO.map((w, i) => i < min ? 0 : w * (i > 2 ? nobre(lv) : 1) * Math.pow(Math.max(.1, lk), EMP[i])); let q = r() * W.reduce((a, b) => a + b, 0); for (let i = 0; i < 5; i++) if ((q -= W[i]) < 0) return i; return min; }
// Chance de um bicho comum largar equipamento, e de cada tipo largar um único
export const CAI = .1;
// Balanceio 1: quando um monstro larga equipamento, a chance de vir junto uma arma de outra classe. É peça a mais, nunca no lugar da sua
export const OUTRA = .08;
// Único não cai antes do nível 20; dali até o 50 a chance vai de um quarto até inteira
export const UNICO_LV = 20, cedo = lv => lv < UNICO_LV ? 0 : ate(.25 + (lv - UNICO_LV) * .025, .25, 1);
// Teto de 8% (decidido em 31/12/2026): cerca de 1 a cada 12 chefes
export const TETOU = .08;
export const unicoC = (d, m, top) => Math.min(TETOU, (d.chef ? .14 : m.chefe ? .1 : top ? .08 : m.rk > 1 ? .035 : m.rk || d.elite || m.big ? .009 : .0006) * cedo(m.lv));
// Pedra da Forja: cai desde o nível 8
export const pedraC = (top, rk, mapa) => (top ? .55 : rk > 1 ? .28 : rk ? .09 : .009) * (mapa ? 1.35 : 1);
// ---------- força de cada arma ----------
// Um número por habilidade (1 a 4, suprema) e o sexto para o ataque básico. O sétimo, quando existe, é a Sobrecarga: o cajado de guerra troca de elemento a cada golpe e soltava uma atrás da outra. 1 é o valor escrito no golpe.
// 0.33: medido com tests/medearmas.js. Quem luta colado ou protege pouco bate um pouco mais; quem luta de longe ou deixa máquinas lutando, um pouco menos
export const FARMA = {
  espada: [1.25, 1.25, 1.2, 1.3, 1.2, 1.25], adaga: [1.2, 1.2, 1.2, 1.2, 1.15, 1.2],
  mago: [1, 1.1, 1.2, 1.1, 1, 1.15], guerra: [.85, .9, 1, .8, .8, .82, .35],
  dread: [1.25, 1, 1.25, 1, 1.2, 1.2],
  arco: [1.3, 1.3, 1.25, 1.25, 1.25, 1.2], bardo: [1.35, 1.25, 1.25, 1.2, 1.2, 1.15], necro: [1.25, 1.1, 1.2, 1.15, 1.15, 1.08],
  pistola: [1.05, 1.05, .88, .88, .85, 1.04], rifle: [1.1, 1.1, .88, .88, .85, 1.18], escopeta: [.9, .9, .88, .88, .88, .92], sniper: [1, .92, .9, .9, .92, .95],
  eng: [.65, .72, .8, .75, .8, .85], paraf: [.76, .76, .85, .78, .8, .98],
};
const FCL = { pist: v => (v.eq.arma && v.eq.arma.w) || 'pistola', espada: v => v.eq.arma?.w === 'adaga' ? 'adaga' : 'espada', mago: v => v.eq.arma?.w === 'guerra' ? 'guerra' : 'mago', eng: v => v.eq.arma?.w === 'paraf' ? 'paraf' : 'eng' };
export const forcaA = (v, i) => { const k = FCL[v.cls] ? FCL[v.cls](v) : v.cls, L = FARMA[k]; return (L && L[i]) || 1; };
