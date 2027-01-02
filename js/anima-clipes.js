// Criar animação nova com palavras simples: partes do corpo em português, ângulos em graus. Vira uma pose-chave igual às de poses.js e toca com heroi.play('nome').
//   novoClipe('golpe-lua', { dura: .6, chaves: [
//     { em: .2, jeito: 'solta', peito: { torcer: -50 }, bracoR: { frente: -80, abrir: -40 } },   prepara
//     { em: .4, jeito: 'bate', peito: { torcer: 45 }, bracoR: { frente: -85, abrir: 50 }, quadril: { altura: .4 } },   acerta
//     { em: .7, jeito: 'solta', peito: { torcer: 55 } } ] })   sobra. A volta para a guarda é sozinha
// Números de tempo vão de 0 a 1. A regra de ouro: prepara devagar, acerta rápido, sobra um pouco e volta.
import { KF } from './poses.js'; import { JUNTAS } from './anima-ossos.js';
export const PARTE = { corpo: 'root', quadril: 'hip', peito: 'chest', cabeca: 'head', bracoR: 'aR', bracoL: 'aL', cotoveloR: 'fR', cotoveloL: 'fL', coxaR: 'lR', coxaL: 'lL', joelhoR: 'sR', joelhoL: 'sL', peR: 'tR', peL: 'tL' };
export const JEITOS = { solta: 'o', bate: 'i', passa: 'b', reta: 'l', suave: 's' }; // sai rápido · entra rápido · passa do ponto e volta · constante · suave
// Medidas que não são ângulo: [canal, menor, maior]
const MEDIDA = { quadril: { altura: ['hipY', .16, .6], lado: ['hipX', -.3, .3] }, corpo: { pulo: ['py', 0, 4], largura: ['sx', .5, 1.5], alturaCorpo: ['sy', .5, 1.5], fundo: ['sz', .5, 1.5] }, arma: { punho: ['wr', -3.5, 5] } };
const limite = Object.fromEntries(Object.values(JUNTAS).flatMap(([n, , C]) => Object.entries(C).map(([k, [p, a, b]]) => [k, [a, b, n + ', ' + p]])));
const DIREITOS = { aR: 'aL', fR: 'fL', lR: 'lL', sR: 'sL', tR: 'tL' };
const rad = g => +(g * Math.PI / 180).toFixed(4);
function canais(c, erros, onde) {
  const o = {}; for (const [parte, v] of Object.entries(c)) {
    if (parte === 'em' || parte === 'jeito') continue; const j = PARTE[parte], M = MEDIDA[parte] || {}; if (!j && !MEDIDA[parte]) { erros.push(`${onde}: não conheço a parte "${parte}". Use: ${Object.keys(PARTE).join(', ')}, arma.`); continue; }
    for (const [nome, x] of Object.entries(v)) { if (!Number.isFinite(x)) { erros.push(`${onde}: ${parte}.${nome} não é número.`); continue; } if (M[nome]) { const [k, a, b] = M[nome]; if (x < a || x > b) erros.push(`${onde}: ${parte}.${nome} = ${x}, mas vai de ${a} a ${b}.`); o[k] = x; continue; }
      const C = j ? JUNTAS[j][2] : {}, k = Object.keys(C).find(k => C[k][0] === nome); if (!k) { erros.push(`${onde}: ${parte} não tem "${nome}". Tem: ${[...Object.values(C).map(q => q[0]), ...Object.keys(M)].join(', ')}.`); continue; } const [, a, b] = C[k]; if (x < a || x > b) erros.push(`${onde}: ${parte}.${nome} = ${x}°, mas a junta vai de ${a}° a ${b}°.`); o[k] = rad(x); }
  } return o;
}
// Confere sem gravar: devolve { erros, clipe }
export function monta({ dura, chaves }) {
  const erros = [], K = []; if (!(dura > .05 && dura < 12)) erros.push('dura: diga os segundos, de 0,05 a 12.'); if (!Array.isArray(chaves) || !chaves.length) return { erros: [...erros, 'chaves: falta pelo menos uma.'] }; let ant = 0;
  chaves.forEach((c, i) => { const onde = `chave ${i + 1}`; if (!(c.em > ant && c.em <= 1)) erros.push(`${onde}: "em" precisa ser maior que ${ant} e no máximo 1.`); ant = c.em; const j = JEITOS[c.jeito || 'suave']; if (!j) erros.push(`${onde}: jeito "${c.jeito}" não existe. Use: ${Object.keys(JEITOS).join(', ')}.`); K.push([c.em, canais(c, erros, onde), j || 's']); });
  return { erros, clipe: { d: dura, k: K } };
}
export function novoClipe(nome, ficha) { if (KF[nome] && !KF[nome].novo) throw Error(`Já existe a animação "${nome}" em poses.js. Escolha outro nome.`); const { erros, clipe } = monta(ficha); if (erros.length) throw Error(`Animação "${nome}":\n` + erros.join('\n')); KF[nome] = { ...clipe, novo: 1 }; return KF[nome]; }
// O mesmo golpe do outro lado: troca direita e esquerda e inverte torção e tombo
export function espelha(nome, novo) { const o = KF[nome]; if (!o) throw Error('Não achei ' + nome); if (KF[novo]) throw Error('Já existe ' + novo); const vira = k => { for (const [r, l] of Object.entries(DIREITOS)) { if (k.startsWith(r)) return l + k.slice(2); if (k.startsWith(l)) return r + k.slice(2); } return k; }; KF[novo] = { ...o, novo: 1, k: o.k.map(([t, P, c]) => [t, Object.fromEntries(Object.entries(P).map(([k, v]) => [vira(k), /^(hy|hz|hipX|cy|cz|headY|headZ|ry|rz|wz)$|^[al][RL]z$/.test(k) ? -v : v])), c]) }; return KF[novo]; }
// Lista o que passa do limite nas animações que já existem. Só informa
export const confereTudo = () => Object.entries(KF).flatMap(([n, o]) => o.k.flatMap(([t, P]) => Object.entries(P).filter(([k, v]) => limite[k] && (v * 57.2958 < limite[k][0] - 1 || v * 57.2958 > limite[k][1] + 1)).map(([k, v]) => `${n} em ${t}: ${limite[k][2]} = ${Math.round(v * 57.2958)}°`)));
