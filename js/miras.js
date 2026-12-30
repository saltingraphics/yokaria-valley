// Desenhos da mira, em pixels a partir do centro. O jogo e a amostra dos Ajustes usam os mesmos.
// w grossura, l traços [x1, y1, x2, y2], c raios de círculo, d raio do ponto. f vai de 0 (chão) a 1 (inimigo na mira): a mira fecha
const quatro = (a, b) => [[a, 0, b, 0], [-a, 0, -b, 0], [0, a, 0, b], [0, -a, 0, -b]], sinais = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
export const MIRAS = {
  cruz: { n: 'Clássica', t: f => ({ w: 3, l: quatro(12 - 4 * f, 22 - 4 * f), d: 2.2 }) },
  ponto: { n: 'Ponto', t: f => ({ w: 2, d: 3 + f }) },
  fina: { n: 'Cruz fina', t: f => ({ w: 1.6, l: quatro(5 - 2 * f, 13 - 2 * f) }) },
  circulo: { n: 'Círculo', t: f => ({ w: 1.6, c: [11 - 3 * f], d: 1.6 }) },
  cantos: { n: 'Cantos', t: f => { const r = 12 - 3 * f, q = 5; return { w: 1.8, l: sinais.flatMap(([i, j]) => [[i * r, j * r, i * (r - q), j * r], [i * r, j * r, i * r, j * (r - q)]]), d: 1.4 }; } },
  aspas: { n: 'Laterais', t: f => { const r = 13 - 4 * f; return { w: 2, l: [-1, 1].flatMap(i => [[i * r, 0, i * (r - 5), -6], [i * r, 0, i * (r - 5), 6]]), d: 1.6 }; } },
  xis: { n: 'Xis', t: f => ({ w: 1.8, l: sinais.map(([i, j]) => [i * (4 - f), j * (4 - f), i * (10 - 2 * f), j * (10 - 2 * f)]) }) },
  losango: { n: 'Losango', t: f => { const r = 10 - 3 * f; return { w: 1.6, l: [[0, -r, r, 0], [r, 0, 0, r], [0, r, -r, 0], [-r, 0, 0, -r]], d: 1.4 }; } },
  nada: { n: 'Ocultar', t: () => null } // continua mirando do mesmo jeito, só não desenha
};
export const CHAO = [['sempre', 'Sempre', 'Marca o ponto do chão e o inimigo.'], ['alvo', 'Só no inimigo', 'O anel aparece quando há alguém na mira.'], ['nunca', 'Nunca', 'Fica só a mira, sem nada no chão.']];
export const miraDe = k => MIRAS[k] || MIRAS.cruz;
export const amostra = k => { const m = miraDe(k).t(0); if (!m) return '<svg viewBox="-26 -26 52 52" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#100e22b3" stroke-width="5" d="M-15 0Q0-15 15 0Q0 15-15 0zM-13 13 13-13"/><path stroke="#fff" stroke-width="2.4" d="M-15 0Q0-15 15 0Q0 15-15 0zM-13 13 13-13"/></g></svg>'; const p = (cor, x) => `<g fill="none" stroke="${cor}" stroke-width="${m.w + x}" stroke-linecap="round" stroke-linejoin="round">${(m.l || []).map(q => `<path d="M${q[0]} ${q[1]}L${q[2]} ${q[3]}"/>`).join('')}${(m.c || []).map(r => `<circle r="${r}"/>`).join('')}</g>${m.d ? `<circle r="${m.d + x / 2}" fill="${cor}"/>` : ''}`; return `<svg viewBox="-26 -26 52 52" aria-hidden="true">${p('#100e22b3', 2.4)}${p('#fff', 0)}</svg>`; };
