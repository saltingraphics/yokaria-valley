// Atributos dos itens: o que cada peça pode ter, faixas de força, bancada e a Mesa da Seiva. Só conta, sem tela.
// Uma linha de atributo é [atributo, valor, faixa, origem]. Faixa 1 é a melhor, 5 a mais fraca. Origem: 0 comum · 1 do Abismo · 2 mini-semente · 3 bancada
// it.fr é o atributo fraturado: nada tira nem troca. it.ve são três linhas veladas esperando a escolha
import { brotaRuna, RUNES } from './runas.js'; import { extraN } from './novos.js';
const R0 = Math.random, tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// Peças da 0.18 em diante levam g: 1. Nelas a raridade diz QUANTAS linhas cabem, não quanto cada linha vale: um raro bem sorteado passa um lendário ruim.
// As de antes continuam com a conta antiga, para ninguém perder força no que já tinha
const QM = [1, 1.25, 1.55, 1.95, 2.5], QG = [1.3, 1.5, 1.75, 1.8, 1.85], QL = 1.9, qb = (r, g) => (g ? QG : QM)[r], ql = (r, g) => g ? QL : QM[r], PLANO = ['atk', 'def', 'hp', 'mp', 'een'], rint = v => v < 3 ? Math.round(v * 10) / 10 : Math.round(v);
// Quantas linhas cabem em cada raridade (o segundo número). O primeiro é o nascer antigo, que hoje só vale para peça do Abismo
export const LIN = [[0, 0], [1, 2], [3, 6], [4, 6], [5, 6]];
// Balanceio 1: quantas linhas nascem. Raridade maior sempre nasce com mais; bancada e Mesa da Seiva ainda enchem até o limite de LIN
export const NASCE = [[0, 0], [1, 2], [3, 3], [4, 4], [5, 5]];
// Balanceio 1: o que cada classe usa. [principais, secundários]. Dano de tipo que não está na lista ainda sai, mas é raro; o resto fica neutro
const TIPOS = new Set(['efis', 'efogo', 'egelo', 'eraio', 'evento', 'eluz', 'ealma', 'eveneno']), PUXA = [2.5, 1.5, 1, .25];
export const GOSTO = Object.fromEntries(Object.entries({
  espada: ['eluz perto vatk hp def leech', 'evento efis'],
  arco: ['evento efis proj longe crit vatk', 'critd eva'],
  mago: ['efogo eraio area cd mp', 'egelo dqueima dfrio mreg'],
  necro: ['ealma area cd mp', 'efis een mreg'],
  pist: ['eluz efogo proj crit vatk', 'efis longe dqueima'],
  eng: ['efogo area cd', 'efis evento dqueima hp'],
  weld: ['efis proj vatk', 'efogo evento eluz area'],
  bardo: ['eluz cd area mp', 'ealma evento eveneno cura mreg'],
  malog: ['efogo perto hp def area', 'efis dqueima red'],
  reaper: ['ealma eveneno leech crit', 'perto vatk area'],
  dread: ['efis crit critd vatk leech', 'perto eva'],
}).map(([c, L]) => [c, L.map(s => s.split(' '))]));
// Peso do sorteio para uma classe. Sem classe (peça de conjunto) o sorteio é o de sempre
export const pesaCls = c => { const G = tem(GOSTO, c) && GOSTO[c]; return G ? k => PUXA[G[0].includes(k) ? 0 : G[1].includes(k) ? 1 : TIPOS.has(k) ? 3 : 2] : undefined; };
// Metade das linhas são prefixos (força bruta e proteção) e metade sufixos (o que tempera). No mágico cabe 1 de cada; do raro para cima, 3 de cada
const PRE = new Set(['atk', 'def', 'hp', 'mp', 'een', 'efis', 'efogo', 'egelo', 'eraio', 'evento', 'eluz', 'ealma', 'eveneno', 'proj', 'boss', 'exec', 'cheio', 'perto', 'longe', 'dqueima', 'dfrio', 'vel', 'praga', 'casca', 'semea', 'nuvem']);
// Base sorteada: cada peça nasce com um jeito próprio, então o mesmo elmo pode vir com vida e sem defesa. A soma vale quase o mesmo em todas; o algarismo é a qualidade (0 a 9)
// [nome, partes de defesa, vida, escudo, mana, esquiva, peso em placa, couro, manto]
const BV = { v: ['vida', 0, 2.15, 0, 0, 0, 3, 3, 2], d: ['defesa', 2.1, 0, 0, 0, 0, 4, 1, 1], m: ['defesa e vida', 1.15, 1, 0, 0, 0, 3, 2, 1], e: ['escudo de energia', 0, .5, 1.45, 0, 0, 0, 0, 4], n: ['mana e vida', 0, 1.2, 0, 1, 0, 0, 1, 3], a: ['esquiva e vida', 0, 1.35, 0, 0, 1, 0, 4, 1], f: ['esquiva e defesa', 1.35, 0, 0, 0, 1, 1, 3, 0] };
// Armas têm sempre ataque; às vezes um pouco menos, com um extra. Amuletos escolhem o que guardam
const BA = { t: ['ataque', 1, '', 0, 5], c: ['ataque e crítico', .9, 'crit', 4, 2], k: ['ataque e dano crítico', .9, 'critd', 12, 2], r: ['ataque e ritmo', .9, 'vatk', 5, 2], g: ['ataque e área', .92, 'area', 7, 1], s: ['ataque e roubo de vida', .92, 'leech', 1, 1] }, BM = { n: ['mana', 'mp', 9, 3], v: ['vida', 'hp', 7.5, 3], f: ['ataque', 'atk', 1.25, 2], e: ['escudo de energia', 'een', 5.5, 2], d: ['defesa', 'def', 1.5, 2] };
const BT = sl => sl === 'arma' ? BA : sl === 'amuleto' ? BM : BV;
export const bsOk = (bs, sl) => typeof bs === 'string' && /^[a-z]\d$/.test(bs) && tem(BT(sl), bs[0]), baseN = it => bsOk(it.bs, it.sl) ? BT(it.sl)[it.bs[0]][0] : '', baseQ = it => 86 + 3 * it.bs[1];
export function sorteiaBs(it, rnd = R0) { const B = BT(it.sl), i = it.sl === 'arma' ? 4 : it.sl === 'amuleto' ? 3 : { couro: 7, manto: 8 }[it.bt] || 6; let q = rnd() * Object.values(B).reduce((s, b) => s + b[i], 0), k = Object.keys(B)[0]; for (const c in B) if ((q -= B[c][i]) < 0) { k = c; break; } it.bs = k + Math.min(9, rnd() * 10 | 0); return it; }
export const lado = k => PRE.has(k) ? 0 : 1, teto = r => r === 1 ? 1 : r ? 3 : 0;
// Do que a peça é feita: muda o que ela protege de base
export const FEITO = { placa: ['Placa', 'muita defesa'], couro: ['Couro', 'defesa e esquiva'], manto: ['Manto', 'escudo de energia e mana'] }, VESTE = ['elmo', 'peito', 'botas', 'luvas'];
// b: valor da faixa 1 (a melhor). s: peças em que nasce, com peso. f: família, para a Mesa da Seiva escolher
const A = (b, f, s) => ({ b, f, s }), T5 = n => ({ arma: n, elmo: n, peito: n, botas: n, amuleto: n, luvas: n });
export const AFIXO = {
  atk: A(1.9, 'rub', { arma: 10, amuleto: 5, elmo: 2, luvas: 6 }), crit: A(8, 'rub', { arma: 8, amuleto: 7, elmo: 5, luvas: 7 }), critd: A(26, 'rub', { arma: 8, amuleto: 7, luvas: 5 }), vatk: A(10, 'rub', { arma: 8, botas: 4, amuleto: 4, luvas: 11 }), efis: A(18, 'rub', { arma: 6, amuleto: 3, luvas: 4 }), boss: A(12, 'rub', { arma: 4, elmo: 3, amuleto: 3 }), exec: A(18, 'rub', { arma: 4, elmo: 3 }), cheio: A(18, 'rub', { arma: 4, elmo: 3 }), perto: A(14, 'rub', { arma: 3, peito: 3, luvas: 4 }), longe: A(14, 'rub', { arma: 3, elmo: 3 }), leech: A(2, 'rub', { arma: 4, amuleto: 3, luvas: 4 }),
  def: A(1.7, 'dou', { elmo: 8, peito: 10, botas: 8, luvas: 7 }), hp: A(9, 'dou', { elmo: 9, peito: 11, botas: 8, amuleto: 5, luvas: 7 }), een: A(7, 'vio', { elmo: 5, peito: 6, botas: 4, luvas: 4, amuleto: 4 }), eva: A(7, 'dou', { elmo: 3, peito: 4, botas: 7, luvas: 4 }), reg: A(.7, 'dou', { peito: 6, elmo: 3, amuleto: 3 }), red: A(5, 'dou', { peito: 5, elmo: 2 }), cura: A(16, 'dou', { peito: 5, amuleto: 3 }), mata: A(1.6, 'dou', { peito: 4, botas: 3 }), vel: A(7, 'dou', { botas: 13 }), dash: A(14, 'dou', { botas: 7 }), sorte: A(16, 'dou', { botas: 5, amuleto: 6, elmo: 2 }),
  mp: A(7, 'vio', { elmo: 7, amuleto: 8, peito: 3 }), mreg: A(22, 'vio', { elmo: 5, amuleto: 5, botas: 3 }), cd: A(6, 'vio', { elmo: 6, amuleto: 6, botas: 3, luvas: 4 }), area: A(15, 'vio', { arma: 4, amuleto: 5, elmo: 3 }), proj: A(16, 'vio', { arma: 5, amuleto: 4, luvas: 3 }), ult: A(14, 'vio', { elmo: 4, amuleto: 4 }), dqueima: A(15, 'vio', { arma: 2, elmo: 3 }), dfrio: A(15, 'vio', { arma: 2, elmo: 3 }),
  ...Object.fromEntries(['efogo', 'egelo', 'eraio', 'evento', 'eluz', 'ealma', 'eveneno'].map(k => [k, A(20, 'vio', { arma: 3, amuleto: 3, elmo: 1, peito: 1, luvas: 1 })])),
};
// Só nascem em peças tocadas pelo Abismo
export const ABAFIXO = {
  pven: A(24, 'vio', { arma: 10, amuleto: 8 }), nuvem: A(20, 'vio', { arma: 6, amuleto: 6, peito: 6 }), praga: A(28, 'rub', T5(6)), eveneno: A(32, 'vio', { arma: 6, elmo: 6, amuleto: 6 }), casca: A(9, 'dou', { peito: 10, elmo: 7, botas: 5 }), raizf: A(14, 'dou', { botas: 10, peito: 5 }), fome: A(2.4, 'rub', { arma: 6, peito: 6, elmo: 5 }), colhe: A(22, 'dou', { botas: 6, amuleto: 6, elmo: 4 }), semea: A(12, 'rub', { arma: 5, elmo: 6, botas: 5 }),
};
// Mini-sementes: uma por item, fora do limite de linhas
export const MINIS = { rub: ['dmg', 9], dou: ['hpp', 10], vio: ['skd', 10] };
export const STX = { een: 'Escudo de energia', eva: 'Esquiva %', boss: 'Dano em chefes %', exec: 'Dano em quase mortos %', cheio: 'Dano em vida cheia %', perto: 'Dano a até 4 m %', longe: 'Dano além de 8 m %', red: 'Dano sofrido reduzido %', cura: 'Curas recebidas %', mata: 'Vida por derrota %', dash: 'Recarga da esquiva %', mreg: 'Mana por segundo %', ult: 'Carga da suprema %', dqueima: 'Dano em quem queima %', dfrio: 'Dano em quem está lento %', pven: 'Chance de envenenar %', nuvem: 'Chance de nuvem tóxica ao derrotar %', praga: 'Dano em criaturas do Abismo %', casca: 'Casca: dano de veneno sofrido e geral reduzido %', raizf: 'Velocidade fora de combate %', fome: 'Fome: vida por derrota %', colhe: 'Seiva e brotos a mais %', semea: 'Chance de soltar brotos ao derrotar %', dmg: 'Dano total %', hpp: 'Vida total %', skd: 'Dano das habilidades %' };
export const faixaMin = lv => lv >= 60 ? 1 : lv >= 40 ? 2 : lv >= 22 ? 3 : lv >= 9 ? 4 : 5;
const FX = [0, 1, .84, .68, .54, .42]; export const valor = (k, D, it, t, rnd) => { const d = D[k] || AFIXO[k]; return Math.max(PLANO.includes(k) ? 1 : .1, rint(d.b * FX[t] * (PLANO.includes(k) ? ql(it.r, it.g) * (1 + it.lv * .16) : 1) * (.88 + rnd() * .24))); };
// Quanto uma linha dessa faixa pode dar nesta peça, do pior ao melhor sorteio
export const faixaV = (it, l) => { const D = l[3] === 1 ? ABAFIXO : AFIXO; return l[2] && D[l[0]] ? [valor(l[0], D, it, l[2], () => 0), valor(l[0], D, it, l[2], () => 1)].map(v => l[3] === 2 || forcaSet(it) === 1 ? v : Math.round(v * forcaSet(it) * 10) / 10) : null; };
// Peso de cada faixa: o nível da peça abre as melhores, mas elas continuam raras. Igual para toda raridade
const PF = [0, 7, 15, 25, 28, 25], sorteiaT = (lv, rnd, sorte = 0) => { const m = faixaMin(lv), W = t => PF[t] * (1 + sorte * 4) ** (5 - t); let q = 0; for (let t = m; t < 6; t++) q += W(t); q *= rnd(); for (let t = m; t < 6; t++) if ((q -= W(t)) < 0) return t; return 5; };
export const base = (lv, r, sl, g, bt, bs) => { const q = qb(r, g) * (1 + lv * .16), s = {}; if (g && bsOk(bs, sl)) { const u = .86 + .03 * bs[1], b = BT(sl)[bs[0]], poe = (k, v) => { if (v) s[k] = rint(v); }; if (sl === 'arma') { poe('atk', 4.4 * q * b[1] * u); if (b[2]) poe(b[2], b[3] * u); } else if (sl === 'amuleto') poe(b[1], b[2] * q * u); else { const [d, h] = { peito: [2.6, 13], luvas: [1.3, 5] }[sl] || [1.7, 7]; poe('def', d * b[1] * q * u); poe('hp', h * b[2] * q * u); poe('een', h * b[3] * q * u); poe('mp', h * b[4] * q * u); if (b[5]) poe('eva', ({ peito: 6, luvas: 3 }[sl] || 4) * u); } return s; } if (g && VESTE.includes(sl)) { const [d, h] = { peito: [2.6, 13], luvas: [1.3, 5] }[sl] || [1.7, 7]; if (bt === 'manto') { s.def = rint(d * .5 * q); s.hp = rint(h * .7 * q); s.een = rint(h * .75 * q); s.mp = rint(h * .3 * q); } else if (bt === 'couro') { s.def = rint(d * .72 * q); s.hp = rint(h * q); s.eva = { peito: 6, luvas: 3 }[sl] || 4; } else { s.def = rint(d * 1.25 * q); s.hp = rint(h * 1.05 * q); } return s; } if (sl === 'arma') s.atk = rint(4.4 * q); else if (sl === 'amuleto') s.mp = rint(9 * q); else { s.def = rint((sl === 'peito' ? 2.6 : 1.7) * q); s.hp = rint((sl === 'peito' ? 13 : 7) * q); } return s; };
// Uma linha nova que ainda não exista na peça. o: { f família, ab do Abismo, es atributo certo, s sorte }
export function linha(it, rnd = R0, o = {}) {
  const D = o.ab ? ABAFIXO : AFIXO, ja = new Set(it.ax.map(l => l[0])), nl = [0, 0]; for (const l of it.ax) if (l[3] !== 2) nl[lado(l[0])]++; const cabeL = k => nl[lado(k)] < teto(it.r); let L = Object.keys(D).filter(k => D[k].s[it.sl] && !ja.has(k) && (!o.f || D[k].f === o.f)), k = o.es; if (!o.solto) { const M = L.filter(cabeL); if (M.length || !o.f) L = M; } if (!k || ja.has(k)) { if (!L.length) return null; const W = k => D[k].s[it.sl] * (o.pesa ? o.pesa(k, D[k]) : 1); let q = rnd() * L.reduce((s, k) => s + W(k), 0); k = L[0]; for (const j of L) if ((q -= W(j)) < 0) { k = j; break; } }
  const t = sorteiaT(it.lv, rnd, o.s || 0); return [k, valor(k, D, it, t, rnd), t, o.ab ? 1 : 0];
}
// Conjuntos com a força cortada: o Juramento de Aurélia vale 40% do que valia (pedido do João, 02/01/2027)
export const SETF = { juramento: .4 }, forcaSet = it => tem(SETF, it.set) ? SETF[it.set] : 1;
export const soma = it => { const s = base(it.lv, it.r, it.sl, it.g, it.bt, it.bs), fs = forcaSet(it); if (fs < 1) for (const k in s) s[k] = rint(s[k] * fs); for (const [k, v] of it.ax) s[k] = rint((s[k] || 0) + v); { const e = extraV(it); if (e) s[e[0]] = rint((s[e[0]] || 0) + e[1]); } it.st = s; return it; };
// Os 23 lendários do Plano dos itens têm um atributo a mais, sempre o mesmo: vale uma linha comum de faixa 3 e não ocupa vaga
export const extraV = it => { const k = extraN(it); return k ? [k, valor(k, AFIXO, it, 3, () => .5)] : null; };
// Refazer uma peça nunca tira linha dela: conta quantas tinha, e o gravado na bancada fica. o.novo: a peça acabou de cair, é sorteio de nascer
export function sorteiaIt(it, rnd = R0, o = {}) { const tinha = o.novo ? 0 : cheias(it), [a, b] = (it.ab && !tinha ? LIN : NASCE)[it.r], g = it.ax.filter(l => l[3] === 2), gr = o.novo ? [] : it.ax.filter(l => l[3] === 3); let n = a; for (; n < b && it.r && rnd() < [0, .5, .72, .6, .5][it.r]; n++); n = Math.max(Math.min(LIN[it.r][1], tinha), n); const fr = it.fr ? it.ax.filter(l => l[3] !== 2 && l[0] === it.fr) : []; it.ax = [...new Set([...fr, ...(o.fica || []), ...gr])]; if (o.es) { const l = linha(it, rnd, { es: o.es }); if (l) it.ax.push(l); } if (it.ab && it.ax.length < Math.max(1, n)) { const m = o.ab2 || n > 3 && rnd() < .45 ? 2 : 1; for (let i = 0; i < m; i++) { const l = linha(it, rnd, { ab: 1 }); if (l) it.ax.push(l); } } while (it.ax.length < n) { const l = linha(it, rnd, { s: o.s, pesa: o.pesa }); if (!l) break; it.ax.push(l); } it.ax.push(...g); return soma(it); }
// Peças antigas não têm linhas: o que passar da base vira atributo, sem perder nada
export function migra(it) { if (it.ax) return it; const b = base(it.lv, it.r, it.sl); if (b.atk) b.atk = rint(b.atk * 4 / 4.4); it.ax = []; for (const k in it.st) { const v = rint(it.st[k] - (b[k] || 0)); if (v >= (PLANO.includes(k) ? 1 : .1)) it.ax.push([k, v, 0, 0]); } const s = it.st; soma(it); for (const k in s) if ((it.st[k] || 0) < s[k]) it.st[k] = s[k]; return it; }
export const cheias = it => it.ax.filter(l => l[3] !== 2).length;
const cabe1 = it => cheias(it) < LIN[it.r][1], solta = it => it.ax.filter(l => l[3] !== 2 && l[0] !== it.fr), tira = (it, rnd) => { const L = solta(it); if (!L.length) return null; const q = L[rnd() * L.length | 0]; it.ax.splice(it.ax.indexOf(q), 1); return q; }, poe = (it, rnd, o) => { const l = linha(it, rnd, o); if (l) it.ax.push(l); soma(it); return l; }, livre = it => !it.uq && !it.x && !it.ve && !it.set;
// Escolha do atributo velado
export function revela(it, n, rnd = R0) { const l = it.ve && !it.x && it.ve[n]; if (!l) return false; delete it.ve; { const s = lado(l[0]), M = solta(it).filter(q => lado(q[0]) === s); if (it.ax.filter(q => q[3] !== 2 && lado(q[0]) === s).length >= teto(it.r) && M.length) it.ax.splice(it.ax.indexOf(M[rnd() * M.length | 0]), 1); else if (!cabe1(it)) tira(it, rnd); } if (!it.ax.some(q => q[0] === l[0])) it.ax.push(l); soma(it); return true; }
// ---------- bancada: você escolhe o atributo, uma faixa abaixo da melhor. Um por item, ocupa espaço ----------
const semB = it => it.ax.filter(l => l[3] !== 3), cabeB = it => semB(it).filter(l => l[3] !== 2).length < LIN[it.r][1];
export const bancL = it => Object.keys(AFIXO).filter(k => AFIXO[k].s[it.sl] && !semB(it).some(l => l[0] === k) && semB(it).filter(l => l[3] !== 2 && lado(l[0]) === lado(k)).length < teto(it.r)), bancV = (it, k) => { const t = Math.min(5, faixaMin(it.lv) + 1); return [k, valor(k, AFIXO, it, t, () => .5), t, 3]; }, bancC = it => ({ gold: 60 + it.lv * 14 * (it.r + 1), m: { po: 4 + it.r * 2, cristal: 1 + it.r } }), bancPode = it => livre(it) && it.r > 0 && cabeB(it), bancTem = it => it.ax.some(l => l[3] === 3);
export function bancada(it, k) { if (!livre(it) || !it.r) return false; if (!k) { if (!bancTem(it)) return false; it.ax = semB(it); soma(it); return true; } if (!cabeB(it) || typeof k !== 'string' || !bancL(it).includes(k)) return false; const l = bancV(it, k); it.ax = [...semB(it), l]; soma(it); return true; }
// ---------- recombinador: duas peças do mesmo tipo viram uma, com atributos das duas ----------
export const recoPode = (a, b) => !!a && !!b && a !== b && a.id !== b.id && a.sl === b.sl && (a.c || '') === (b.c || '') && [a, b].every(i => livre(i) && i.r > 0 && !i.fr), recoC = (a, b) => ({ gold: 200 + 30 * (a.lv + b.lv), m: { cristal: 4, lasca: 4 } });
export function recomb(a, b, rnd = R0) {
  const A = rnd() < .5 ? a : b, q = { ...A, ru: [...A.ru], lv: Math.min(Math.max(a.lv, b.lv), Math.round((a.lv + b.lv) / 2) + 2), up: Math.max(a.up || 0, b.up || 0) }, esc = i => ql(i.r, i.g) * (1 + i.lv * .16), pool = new Map(); if (a.ab || b.ab) q.ab = 1;
  for (const i of [a, b]) for (const l of i.ax) if (l[3] < 2 && (!pool.has(l[0]) || rnd() < .5)) pool.set(l[0], [l[0], PLANO.includes(l[0]) ? rint(l[1] * esc(q) / esc(i)) : l[1], Math.max(l[2], faixaMin(q.lv)), l[3]]);
  const na = a.ax.filter(l => l[3] < 2).length, nb = b.ax.filter(l => l[3] < 2).length, lo = Math.min(na, nb), hi = Math.max(na, nb), n = Math.min(LIN[q.r][1], pool.size, lo + (rnd() * (hi - lo + 2) | 0)), L = [...pool.values()], g = A.ax.filter(l => l[3] === 2).map(l => [...l]); q.ax = []; while (q.ax.length < n && L.length) { const l = L.splice(rnd() * L.length | 0, 1)[0]; if (q.ax.filter(j => lado(j[0]) === lado(l[0])).length < teto(q.r)) q.ax.push(l); } q.ax.push(...g); return soma(q);
}
// ---------- Mesa da Seiva ----------
// c: custo em seiva e mini-sementes. Cada receita mira num resultado, coisa que o sorteio da forja não faz
const F = { rub: 'de força', dou: 'de proteção ou fortuna', vio: 'de magia' }, NF = { rub: 'Rubra', dou: 'Dourada', vio: 'Violeta' }, ESF = { rub: 'seRub', dou: 'seDou', vio: 'seVio' }, sv = i => livre(i) && i.r > 0;
export const SEIVA = {
  ...Object.fromEntries(['rub', 'dou', 'vio'].flatMap(f => [
    ['en_' + f, { n: 'Enxerto ' + (NF[f] === 'Dourada' ? 'Dourado' : NF[f] === 'Rubra' ? 'Rubro' : 'Violeta'), f, d: `Soma 1 atributo ${F[f]}.`, c: { [ESF[f]]: 12 }, pode: i => sv(i) && cabe1(i), usa: (i, r) => !!poe(i, r, { f }) }],
    ['po_' + f, { n: 'Poda ' + NF[f], f, d: `Arranca 1 atributo ao acaso e põe um ${F[f]} no lugar.`, c: { [ESF[f]]: 20 }, pode: i => sv(i) && cheias(i) > 0, usa: (i, r) => { tira(i, r); return !!poe(i, r, { f }); } }],
    ['mi_' + f, { n: 'Mini-semente ' + NF[f], f, d: { rub: 'Implanta +9% de dano total. Uma por item, fora do limite.', dou: 'Implanta +10% de vida total. Uma por item, fora do limite.', vio: 'Implanta +10% de dano das habilidades. Uma por item, fora do limite.' }[f], c: { [ESF[f]]: 30, mini: 3 }, pode: i => !i.ax.some(l => l[3] === 2 && l[0] === MINIS[f][0]), usa: i => { i.ax = i.ax.filter(l => l[3] !== 2); i.ax.push([MINIS[f][0], MINIS[f][1], 1, 2]); soma(i); return true; } }],
  ])),
  raiz: { n: 'Raiz Firme', d: 'Troca todos os atributos, menos o melhor.', c: { seRub: 12, seDou: 12, seVio: 12 }, pode: i => sv(i) && cheias(i) > 1, usa: (i, r, lv, cls) => { const L = i.ax.filter(l => l[3] !== 2).sort((a, b) => (a[2] || 9) - (b[2] || 9)); sorteiaIt(i, r, { fica: [L[0]], pesa: pesaCls(i.c || cls) }); return true; } },
  adubo: { n: 'Adubo Dourado', d: 'Sobe a faixa do atributo mais fraco em 1.', c: { seDou: 26 }, pode: i => !i.x && !i.set && i.ax.some(l => l[3] !== 2 && l[2] > faixaMin(i.lv)), usa: (i, r) => { const l = i.ax.filter(l => l[3] !== 2 && l[2] > faixaMin(i.lv)).sort((a, b) => b[2] - a[2])[0]; l[2]--; l[1] = Math.max(l[1], valor(l[0], l[3] === 1 ? ABAFIXO : AFIXO, i, l[2], r)); soma(i); return true; } },
  soque: { n: 'Nó na Madeira', d: 'Faz brotar uma runa nativa numa peça que não tem nenhuma.', c: { seVio: 24, seRub: 10 }, pode: i => !i.ru.length, usa: (i, r, lv, cls) => { i.ru = brotaRuna(i.c || cls, i.sl, i.lv, r); return i.ru.length ? `Brotou: ${RUNES[i.ru[0]].n}.` : ''; } },
  idade: { n: 'Anel de Crescimento', d: 'O item cresce até o seu nível. A base e os atributos crescem junto.', c: { seDou: 18, seRub: 18, mini: 1 }, pode: (i, lv) => !i.x && i.lv < lv, usa: (i, r, lv) => { const k = (1 + lv * .16) / (1 + i.lv * .16); i.lv = lv; for (const l of i.ax) if (PLANO.includes(l[0])) l[1] = rint(l[1] * k); soma(i); return true; } },
  abis: { n: 'Beijo da Primeira Fome', d: 'Troca 1 atributo ao acaso por um do Abismo.', c: { seVio: 22, seRub: 14, mini: 1 }, pode: i => sv(i) && cheias(i) > 0, usa: (i, r) => { tira(i, r); i.ab = 1; return !!poe(i, r, { ab: 1, s: .1 }); } },
  fruto: { n: 'Fruto Proibido', d: 'Metade das vezes, 2 atributos do Abismo. Na outra metade, perde 2 atributos.', c: { seRub: 20, seDou: 20, seVio: 20, mini: 2 }, pode: i => sv(i) && i.r > 1 && cheias(i) > 1, usa: (i, r) => { i.ab = 1; const bom = r() < .5; tira(i, r); tira(i, r); if (bom) { poe(i, r, { ab: 1, s: .2 }); poe(i, r, { ab: 1, s: .2 }); } soma(i); return bom ? 'O fruto era doce.' : 'O fruto era amargo.'; } },
};
// Conferência do que vem de fora
export const limpaAx = (L, STN) => { if (!Array.isArray(L)) return null; const o = []; for (const l of L.slice(0, 9)) if (Array.isArray(l) && typeof l[0] === 'string' && tem(STN, l[0]) && Number.isFinite(l[1])) o.push([l[0], Math.min(PLANO.includes(l[0]) ? 2000 : 80, Math.max(0, l[1])), Math.max(0, Math.min(5, l[2] | 0)), Math.max(0, Math.min(3, l[3] | 0))]); return o; };
// Únicos: os atributos são sempre os mesmos para a mesma peça, mas a força de cada linha é sorteada
export const fixos = (it, id, rnd = R0) => { let h = 7; for (const c of id) h = h * 31 + c.charCodeAt(0) | 0; const r = () => { h = Math.imul(h ^ h >>> 15, 2246822519) + 0x6D2B79F5 | 0; return ((h ^ h >>> 13) >>> 0) / 4294967296; }; it.ax = []; for (let i = 0; i < 4; i++) { const l = linha(it, r); if (l) { l[2] = Math.max(faixaMin(it.lv), 1 + (rnd() < .3 ? 0 : rnd() < .6 ? 1 : 2)); l[1] = valor(l[0], AFIXO, it, l[2], rnd); it.ax.push(l); } } return soma(it); };
