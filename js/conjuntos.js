// Conjuntos (SET): peças de atributos sempre iguais, que valem mais quando usadas juntas. Só conta, sem tela.
import { AFIXO, faixaMin, valor, soma } from './itens.js';
export const CSET = '#5fe8a0';
const C = (n, s, tm, d, pc, bn) => ({ n, s, tm, d, pc, bn }), P = (bs, ...ax) => [bs, ax];
// pc: [base, atributos] de cada peça · bn: o que 2, 3 e 5 peças somam no herói
export const SETS = {
  juramento: C('Juramento de Aurélia', 'do Juramento de Aurélia', 'aurora', 'Feito para os guardas que prometeram não apagar a lanterna.', { elmo: P('d8', 'hp', 'def', 'een', 'cd'), peito: P('v8', 'def', 'hp', 'red', 'reg'), luvas: P('d8', 'hp', 'def', 'vatk', 'eva'), botas: P('v8', 'def', 'hp', 'vel', 'eva'), amuleto: P('v8', 'hp', 'een', 'cura', 'reg') }, { 2: { hpp: 8 }, 3: { red: 5, defp: 10 }, 5: { hpp: 12, dmg: 8 } }),
  brasa: C('Última Brasa', 'da Última Brasa', 'brasas', 'Quem veste esquece o que é frio. E às vezes esquece onde deixou as sobrancelhas.', { elmo: P('v8', 'efogo', 'crit', 'dqueima', 'area'), peito: P('m8', 'hp', 'efogo', 'def', 'mata'), luvas: P('d8', 'atk', 'efogo', 'critd', 'vatk'), botas: P('v8', 'hp', 'vel', 'cd', 'dash'), amuleto: P('f8', 'atk', 'efogo', 'area', 'critd') }, { 2: { efogo: 12 }, 3: { area: 10, dqueima: 10 }, 5: { dmg: 16 } }),
  vigilia: C('Vigília da Geada', 'da Vigília da Geada', 'geada', 'Passaram cem invernos na muralha. Nenhum espirrou.', { elmo: P('e8', 'mp', 'cd', 'egelo', 'mreg'), peito: P('e8', 'hp', 'een', 'egelo', 'red'), luvas: P('e8', 'egelo', 'cd', 'proj', 'crit'), botas: P('n8', 'een', 'vel', 'cd', 'mreg'), amuleto: P('n8', 'mp', 'egelo', 'cd', 'ult') }, { 2: { egelo: 12 }, 3: { cd: 6, dfrio: 10 }, 5: { skd: 18 } }),
  passo: C('Passo Relâmpago', 'do Passo Relâmpago', 'tempestade', 'O trovão chega depois. O inimigo, nem isso.', { elmo: P('a8', 'crit', 'eraio', 'hp', 'sorte'), peito: P('a8', 'hp', 'eva', 'eraio', 'mata'), luvas: P('a8', 'vatk', 'crit', 'atk', 'eraio'), botas: P('a8', 'vel', 'dash', 'eva', 'hp'), amuleto: P('f8', 'atk', 'crit', 'eraio', 'vatk') }, { 2: { vatk: 8 }, 3: { eraio: 12, crit: 5 }, 5: { critd: 30, vel: 6 } }),
  eclipse: C('Eclipse Partido', 'do Eclipse Partido', 'eclipse', 'Metade da lua caiu no colo de alguém. Esse alguém fez um elmo.', { elmo: P('v8', 'exec', 'crit', 'ealma', 'hp'), peito: P('v8', 'hp', 'ealma', 'mata', 'perto'), luvas: P('m8', 'atk', 'leech', 'critd', 'ealma'), botas: P('v8', 'hp', 'vel', 'mata', 'def'), amuleto: P('f8', 'atk', 'leech', 'ealma', 'critd') }, { 2: { ealma: 12 }, 3: { leech: 2, exec: 12 }, 5: { dmg: 12, hpp: 8 } }),
  cacador: C('Caçador do Véu', 'do Caçador do Véu', 'veu', 'Rasgado, remendado e cheio de bolso. Todo bolso tem uma história.', { elmo: P('m8', 'boss', 'sorte', 'hp', 'def'), peito: P('m8', 'hp', 'def', 'eva', 'reg'), luvas: P('m8', 'atk', 'efis', 'vatk', 'crit'), botas: P('a8', 'vel', 'sorte', 'hp', 'dash'), amuleto: P('f8', 'sorte', 'boss', 'atk', 'crit') }, { 2: { sorte: 15 }, 3: { boss: 12, vel: 5 }, 5: { dmg: 10, sorte: 25 } }),
};
const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k), RM = () => .5;
export const ehSet = (k, sl) => own(SETS, k) && own(SETS[k].pc, sl);
// Recalcula as linhas da tabela: duas peças iguais do mesmo nível são sempre idênticas. Mini-sementes ficam
export function setAx(it) { const [bs, ax] = SETS[it.set].pc[it.sl], t = Math.max(2, faixaMin(it.lv)); it.bs = bs; it.ax = [...ax.map(k => [k, valor(k, AFIXO, it, t, RM), t, 0]), ...(it.ax || []).filter(l => l[3] === 2)]; return soma(it); }
export const nSet = (eq, k) => Object.values(eq || {}).filter(i => i && i.set === k).length;
export function bonusSet(eq) { const o = {}, F = new Set(Object.values(eq || {}).map(i => i && i.set).filter(k => own(SETS, k))); for (const k of F) { const n = nSet(eq, k); for (const q in SETS[k].bn) if (n >= +q) for (const a in SETS[k].bn[q]) o[a] = (o[a] || 0) + SETS[k].bn[q][a]; } return o; }
// Chance de um monstro largar uma peça de conjunto
export const setC = (m, top) => top ? .06 : m.big || m.rk > 1 ? .03 : m.rk ? .008 : .0005;
