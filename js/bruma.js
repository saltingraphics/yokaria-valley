// Ilha da Bruma: a ilha de cada um, no meio do mar. Só terreno, contas e dados, sem tela. As falas ficam em brumafala.js.
import { noise, fbm, ss, sorteio } from './ruido.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, MIN = 60, HR = 3600;
export const BX = 0, BZ = 3000, BSPAN = 620, BCX = -90; // o chão da tela fica centrado em BCX para caber a parte assombrada
export const noBruma = z => z > 2000;
export const AX = -262, AZ = -14, HOX = BX + AX, HOZ = BZ + AZ, noAssombro = (x, z) => noBruma(z) && x - BX < -166; // parte assombrada: a horta fica no meio dela
export const CRE = 14, PONTEB = [-206 + CRE, -111, -14, 2.5], CAISB = [-2.6, 2.6, 132, 184], CAISH = [-264.6, -259.4, 34.5 + CRE, 82 + CRE], MURO = -160; // ponte das vinhas, cais grande e cais da horta
export const PORTOB = { x: 57.5, z: 258.2 }, CHEGA = { x: BX, z: BZ + 172 }, CHEGAH = { x: HOX, z: BZ + 72 + CRE };
// CRE: quantos metros a ilha da horta cresceu em volta. O meio abriu e a beirada inteira foi para fora, do jeitinho que era; quem já limpou o mato não vê nada voltar
export const praFora = (u, v) => { const a = u - AX, b = v - AZ, d = hyp(a, b), k = d < 37 ? (37 + CRE) / 37 : 1 + CRE / d; return [AX + a * k, AZ + b * k]; }, praDentro = (u, v) => { const a = u - AX, b = v - AZ, d = hyp(a, b), k = d < 37 + CRE ? 37 / (37 + CRE) : 1 - CRE / d; return [AX + a * k, AZ + b * k]; };
// ---------- construções: [nome, u, v, giro, corpo, o que faz] ----------
export const SITIOS = {
  farol: { n: 'Farol da Última Luz', u: -94, v: -90, a: .8, r: 6.5, d: 'A luz afasta a névoa e guia os navios.', b: ['A névoa recua', 'Navios correm 6% menos risco', 'Navios correm 12% menos risco'] },
  mansao: { n: 'Mansão Salgueiro', u: 0, v: -98, a: 0, r: 13, d: 'O coração da ilha. Leva tempo, muito tempo.', b: ['Um presente de Celeste por dia', 'Presentes maiores e mais uma obra ao mesmo tempo', 'O Baile da Maré: todo dia, essência e uma peça rara'] },
  casa: { n: 'Casa do Zelador', u: 24, v: 30, a: -.7, r: 5.4, d: 'A sua casa. Daqui saem os pedreiros.', b: ['Duas obras ao mesmo tempo', 'Obras 10% mais rápidas', 'Obras 20% mais rápidas'] },
  estal: { n: 'Estaleiro', u: 20, v: 118, a: -1.2, r: 6.5, d: 'Onde os navios contratados atracam.', b: ['Um navio no mar', 'Dois navios no mar', 'Três navios no mar'] },
  exped: { n: 'Casa de Expedição', u: -21, v: 112, a: 1.2, r: 6.5, d: 'Mapas, marinheiros e más ideias.', b: ['Rotas de perto', 'Rotas do mar aberto', 'Rotas que não existem no mapa'] },
  forja: { n: 'Ferraria do Cais', u: -30, v: 34, a: 1.1, r: 5.4, d: 'O Brom não perde uma chaminé dessas.', b: ['Brom abre a forja aqui', 'Você quebra rocha grande e raiz grossa', 'Uma pancada a menos em tudo'] },
  loja: { n: 'Armazém da Praia', u: 28, v: -4, a: -1.5, r: 5.4, d: 'Loja na frente, estoque atrás.', b: ['Lira abre a loja aqui', 'O barco mercante traz mais coisas', 'Vende material da ilha por mais'] },
  taverna: { n: 'Taverna Boia Furada', u: -30, v: -4, a: 1.5, r: 6, d: 'Marinheiro bom se acha onde tem sopa.', b: ['Mais marinheiros aparecem', 'Eles pedem 8% menos', 'Eles pedem 15% menos'] },
  serra: { n: 'Serraria', u: 78, v: 36, a: -1.2, r: 6, d: 'Faz madeira enquanto você faz outra coisa.', b: ['12 madeiras por hora', '20 madeiras por hora', '32 madeiras por hora'], p: { ma: [12, 20, 32] } },
  pedre: { n: 'Pedreira', u: 92, v: -30, a: -1.6, r: 6, d: 'Pedra e, com sorte, ferro.', b: ['10 pedras e 2 ferros por hora', '17 pedras e 4 ferros por hora', '26 pedras e 7 ferros por hora'], p: { pe: [10, 17, 26], fe: [2, 4, 7] } },
  viveiro: { n: 'Viveiro', u: -72, v: 40, a: 1.2, r: 6, d: 'Linho para pano, fibra para corda.', b: ['7 cordas e 4 panos por hora', '12 cordas e 7 panos por hora', '18 cordas e 11 panos por hora'], p: { co: [7, 12, 18], pa: [4, 7, 11] } },
  capela: { n: 'Capela dos Sinos', u: 62, v: -80, a: -.5, r: 6.5, d: 'Os sinos ainda lembram os nomes.', b: ['1 essência por hora', '2 essências por hora', '4 essências por hora'], p: { es: [1, 2, 4] } },
  lar1: { n: 'Casa Azul', u: 56, v: 68, a: -2, r: 5, d: 'Uma família quer voltar.', b: ['160 moedas por hora', '320 moedas por hora', '560 moedas por hora'], p: { mo: [160, 320, 560] } },
  lar2: { n: 'Casa Amarela', u: -56, v: 80, a: 2, r: 5, d: 'Tem um piano dentro. Desafinado.', b: ['160 moedas por hora', '320 moedas por hora', '560 moedas por hora'], p: { mo: [160, 320, 560] } },
  lar3: { n: 'Casa Verde', u: 60, v: 6, a: -1.5, r: 5, d: 'A porta abre para os dois lados. Ninguém sabe por quê.', b: ['160 moedas por hora', '320 moedas por hora', '560 moedas por hora'], p: { mo: [160, 320, 560] } },
};
export const SITK = Object.keys(SITIOS), CAPH = 8; // o que é produzido se acumula por até 8 horas
export const BMAT = { ma: { n: 'Madeira', c: '#b8834f' }, pe: { n: 'Pedra', c: '#a9b0b8' }, fe: { n: 'Ferro-velho', c: '#c98a6a' }, co: { n: 'Corda', c: '#d9b45f' }, vi: { n: 'Vidro', c: '#8fe0e8' }, pa: { n: 'Pano', c: '#e8e0d0' }, es: { n: 'Essência', c: '#9fffe0' } }, BMK = Object.keys(BMAT);
const cu = (t, g, m, rn) => ({ t, g, m, rn });
// Custo de cada nível. A primeira reforma é curta; as últimas atravessam a noite
const PEQ = [cu(8 * MIN, 400, { ma: 24, pe: 16, co: 4 }, 20), cu(50 * MIN, 1800, { ma: 60, pe: 44, vi: 6, fe: 8 }, 35), cu(3 * HR, 6000, { ma: 130, pe: 90, vi: 16, fe: 22, pa: 14 }, 60)];
const MED = [cu(12 * MIN, 600, { ma: 34, pe: 26, co: 6 }, 25), cu(75 * MIN, 2600, { ma: 80, pe: 66, fe: 16, co: 14 }, 45), cu(4 * HR, 9000, { ma: 170, pe: 130, fe: 40, vi: 12, es: 6 }, 80)];
export const OBRAS = {
  farol: [cu(3 * MIN, 0, { ma: 14, pe: 14 }, 30), cu(80 * MIN, 3000, { pe: 90, vi: 18, fe: 18 }, 50), cu(5 * HR, 11000, { pe: 180, vi: 44, fe: 44, es: 12 }, 90)],
  mansao: [cu(2 * HR, 8000, { ma: 160, pe: 160, vi: 24, pa: 20, co: 20 }, 120), cu(6 * HR, 24000, { ma: 340, pe: 320, vi: 60, fe: 60, pa: 50, es: 16 }, 200), cu(10 * HR, 60000, { ma: 620, pe: 600, vi: 130, fe: 130, pa: 110, es: 50 }, 400)],
  casa: PEQ, estal: MED, exped: MED, forja: PEQ, loja: PEQ, taverna: MED, serra: PEQ, pedre: PEQ, viveiro: PEQ, capela: MED, lar1: PEQ, lar2: PEQ, lar3: PEQ,
};
// Fama da ilha: cada faixa abre construções e rotas
export const FAMA = [0, 60, 150, 280, 450, 680, 980, 1350, 1800, 2400, 3200], famaDe = r => { let n = 0; while (n < FAMA.length - 1 && r >= FAMA[n + 1]) n++; return n; };
export const PEDE = { mansao: [2, 5, 7], capela: [1, 4, 6], lar1: [1, 3, 5], lar2: [1, 3, 5], lar3: [2, 3, 5], taverna: [0, 3, 5], pedre: [1, 3, 5], viveiro: [1, 3, 5] }, pedeF = (k, n) => PEDE[k]?.[n] ?? [0, 2, 4][n];
// ---------- entulho ----------
// k: [nome, golpes, o que rende, corpo, precisa da ferraria nível 2]
export const LIXO = {
  seca: { n: 'Árvore morta', g: 4, m: { ma: [4, 7] }, r: .55, v: 'Cortar' }, tronco: { n: 'Tronco caído', g: 3, m: { ma: [3, 6], co: [0, 1] }, r: .9, v: 'Serrar' },
  pedra: { n: 'Pedra', g: 4, m: { pe: [4, 7] }, r: .95, v: 'Quebrar' }, entulho: { n: 'Entulho', g: 4, m: { pe: [2, 4], fe: [1, 2], vi: [0, 2] }, r: 1.1, v: 'Remover' },
  mato: { n: 'Cipó bravo', g: 2, m: { co: [1, 3] }, r: .7, v: 'Arrancar' }, caixa: { n: 'Carga perdida', g: 2, m: { pa: [1, 3], vi: [0, 2], co: [0, 1] }, r: .7, v: 'Abrir' },
  ancora: { n: 'Ferragem de navio', g: 5, m: { fe: [4, 7], co: [0, 2] }, r: .9, v: 'Desmontar' }, rocha: { n: 'Rocha grande', g: 9, m: { pe: [14, 20], fe: [2, 4] }, r: 1.9, v: 'Quebrar', nv: 2 }, raiz: { n: 'Raiz grossa', g: 9, m: { ma: [12, 18], es: [1, 3] }, r: 1.8, v: 'Cortar', nv: 2 },
};
export const LIXK = Object.keys(LIXO);
export const BPATH = [[[0, 184], [0, 132], [0, 96], [-3, 62], [0, 18], [2, -20], [0, -56], [0, -84]], [[0, 96], [-14, 104]], [[0, 96], [12, 108]], [[0, 18], [-30, 14], [-62, 2], [-100, -8], [-134, -14], [-206, -14], [-232, -14]], [[-62, 2], [-72, -34], [-84, -66], [-92, -82]], [[0, 18], [28, 16], [54, 20], [72, 30]], [[54, 20], [74, -4], [84, -24]], [[2, -20], [30, -44], [52, -68]], [[-3, 62], [28, 60], [48, 64]], [[-3, 62], [-26, 68], [-48, 74]], [[-30, 14], [-52, 30], [-64, 36]], [[AX, 82 + CRE], [AX, 40], [AX, 14]]];
const seg = BPATH.flatMap(p => p.slice(1).map((b, i) => [...p[i], b[0] - p[i][0], b[1] - p[i][1]]));
export function trilhaB(u, v) { let m = 14; for (const [a, b, dx, dz] of seg) { if (Math.abs(u - a - dx / 2) > Math.abs(dx) / 2 + 14 || Math.abs(v - b - dz / 2) > Math.abs(dz) / 2 + 14) continue; const t = Math.max(0, Math.min(1, ((u - a) * dx + (v - b) * dz) / (dx * dx + dz * dz))), d = hyp(u - a - dx * t, v - b - dz * t); if (d < m) m = d; } return m + (noise(u * .35, v * .35) - .5) * 1.4; }
export const PRACA = [0, 18, 9.5];
const PLANO = [[0, 18, 26, 44, 2.6], [0, -98, 24, 46, 8.2], [-94, -90, 11, 40, 12.5], ...['estal', 'exped'].map(k => [SITIOS[k].u, SITIOS[k].v, 9, 17, 1.7]), [62, -80, 11, 24, 6], ...['serra', 'pedre', 'viveiro', 'lar1', 'lar2', 'lar3'].map(k => [SITIOS[k].u, SITIOS[k].v, 8, 17, 2.8])];
// Altura do chão, sem píer nem ponte
export function BHG(x, z, velha) {
  const u = x - BX, v = z - BZ; if (u < -350 - CRE || u > 215 || Math.abs(v) > 230) return -7;
  const d = hyp(u * .97, v) - (noise(u * .017 + 9, v * .017 + 4) - .5) * 44 - (noise(u * .06, v * .06 + 7) - .5) * 10, m = 1 - ss(126, 160, d); let h = -7;
  if (m > 0) { let q = 1.5 + 2.4 * (1 - ss(60, 135, d)) + (fbm(u * .024 + 3, v * .024 + 8) - .42) * 9 * (1 - ss(90, 140, d)); q += (q - 2) * .15 * ss(6, 14, trilhaB(u, v)); for (const [a, b, r0, r1, y] of PLANO) { const e = hyp(u - a, v - b); if (e < r1) { const t = ss(r0, r1, e); q = q * t + y * (1 - t); } } h = -7 + m * (7 + q); }
  if (u < (velha ? -166 : -166 + CRE)) { const [s, w] = velha ? [u, v] : praDentro(u, v), e = hyp(s - AX, (w - AZ) * 1.04) - (noise(s * .03 + 40, w * .03) - .5) * 26, n = 1 - ss(60, 80, e); if (n > 0) { const c = hyp(s - AX, w - AZ), t = ss(37, 46, c); let q = 1.3 + (fbm(s * .05 + 60, w * .05 + 9) - .38) * 7 * t; const p = trilhaB(u, v); q += (1.6 - q) * (1 - ss(2, 7, p)); h = Math.max(h, -7 + n * (7 + q)); } }
  return h;
}
export function BH(x, z) { const u = x - BX, v = z - BZ; for (const [a, b, c, d] of [CAISB, CAISH]) if (u > a && u < b && v > c && v < d) return Math.max(1.05, BHG(x, z)); const [a, b, c, w] = PONTEB; if (u > a && u < b && Math.abs(v - c) < w) { const t = (u - a) / (b - a) * 2 - 1; return Math.max(1.35 + (1 - t * t) * 1.5, BHG(x, z)); } return BHG(x, z); }
// Entulho sorteado sempre igual: [tipo, x, z, giro, tamanho]
export const ENTULHO = (() => {
  const r = sorteio(7741), O = [], longe = (u, v, e) => { for (const k of SITK) { const s = SITIOS[k]; if (hyp(u - s.u, v - s.v) < s.r + e) return false; } return hyp(u, v - 18) > 12 && Math.abs(u) + Math.max(0, 126 - v) > 6; };
  const poe = (k, u, v) => { const e = LIXO[k].r; if (trilhaB(u, v) < e + 1.6 || BHG(BX + u, BZ + v, 1) < .1 || !longe(u, v, e + 2.2) || O.some(o => hyp(o.u - u, o.v - v) < LIXO[o.k].r + e + 1.5)) return false; O.push({ k, u, v, x: BX + u, z: BZ + v, a: r() * 6.28, s: .85 + r() * .35, i: O.length }); return true; };
  // caminhos entupidos: a primeira limpeza da história acontece na trilha do cais
  for (const [k, u, v] of [['tronco', 1.2, 121], ['caixa', -2.6, 116], ['mato', 2.4, 111], ['pedra', -1, 105.5], ['entulho', 3.4, 101], ['mato', -4, 95], ['tronco', -1, 88], ['caixa', 2.6, 83], ['pedra', -4.6, 79], ['mato', 0, 74], ['seca', 2.4, 68.5], ['entulho', -5, 66], ['tronco', -1.5, 58], ['mato', 2, 51], ['pedra', -2.4, 45]]) O.push({ k, u, v, x: BX + u, z: BZ + v, a: r() * 6.28, s: .9 + r() * .2, i: O.length });
  const W = [['seca', .27], ['pedra', .47], ['tronco', .59], ['mato', .72], ['entulho', .82], ['caixa', .9], ['rocha', .955], ['ancora', 1]], A = [['raiz', .22], ['seca', .5], ['mato', .76], ['pedra', .88], ['caixa', .94], ['ancora', 1]], tira = (L, q) => L.find(e => q < e[1])[0];
  for (let t = 0; t < 9000 && O.length < 340; t++) { const a = r() * 6.283, d = Math.sqrt(r()) * 146; poe(tira(W, r()), S(a) * d, K(a) * d); } const n = O.length;
  for (let t = 0; t < 5000 && O.length < n + 92; t++) { const a = r() * 6.283, d = 41 + r() * 34, u = AX + S(a) * d, v = AZ + K(a) * d; if (v < 40 || Math.abs(u - AX) > 6) poe(tira(A, r()), u, v); }
  for (const o of O.slice(n)) { [o.u, o.v] = praFora(o.u, o.v); o.x = BX + o.u; o.z = BZ + o.v; }
  return O;
})();
const GC = 8, G = new Map(), cel = (x, z) => Math.floor(x / GC) * 4096 + Math.floor((z - BZ) / GC) + 100; for (const o of ENTULHO) { const e = LIXO[o.k].r + 1.2; for (let i = Math.floor((o.x - e) / GC); i <= Math.floor((o.x + e) / GC); i++) for (let j = Math.floor((o.z - BZ - e) / GC); j <= Math.floor((o.z - BZ + e) / GC); j++) { const k = i * 4096 + j + 100; (G.get(k) || G.set(k, []).get(k)).push(o); } }
export const entulhoEm = (x, z) => G.get(cel(x, z)) || [];
// O que a névoa plantou e ninguém corta: árvores de musgo, vinhas gigantes, cogumelos e lápides da parte assombrada
export const ASSO = (() => { const r = sorteio(911), O = [], T = [['arv', .3, 1.1], ['vinha', .68, 1.2], ['cogu', .84, .7], ['lapide', 1, .8]]; for (let t = 0; t < 6000 && O.length < 58; t++) { const a = r() * 6.283, d = 42 + CRE + r() * 42, u = AX + S(a) * d, v = AZ + K(a) * d, q = r(), [k, , e] = T.find(x => q < x[1]); if (trilhaB(u, v) < e + 3.4 || BHG(BX + u, BZ + v) < -.5 || Math.abs(u - AX) < 7 && v > 20 || hyp(u - AX + 41, v - AZ + 57.5) < 15 || entulhoEm(BX + u, BZ + v).some(o => hyp(o.u - u, o.v - v) < LIXO[o.k].r + e + 1.2) || O.some(o => hyp(o.x - BX - u, o.z - BZ - v) < 6.5)) continue; O.push({ k, x: BX + u, z: BZ + v, a: r() * 6.28, s: .8 + r() * .5, cr: e, i: O.length }); } return O; })();
// Bits do que já foi limpo, num texto curto: cada letra guarda seis peças
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', NL = Math.ceil(ENTULHO.length / 6);
export const limpou = (l, i) => !!(AB.indexOf(l[i / 6 | 0] || 'A') >> i % 6 & 1), marcaL = (l, i) => { const q = l.padEnd(NL, 'A').split(''), k = i / 6 | 0; q[k] = AB[AB.indexOf(q[k]) | 1 << i % 6]; return q.join(''); }, contaL = l => { let n = 0; for (const c of l) { let b = AB.indexOf(c); while (b > 0) { n += b & 1; b >>= 1; } } return n; };
// ---------- maré: a cada 2 horas o mar deixa coisas novas na areia ----------
export const MARE = 2 * HR, NMARE = 14, mareDe = t => Math.floor(t / MARE), MK = [['ma', 5], ['ma', 6], ['co', 3], ['pa', 3], ['vi', 2], ['fe', 3], ['garrafa', 1]];
let mc = [0, null]; export function praia(n) { if (mc[0] === n && mc[1]) return mc[1]; const r = sorteio(n * 7919 + 31), L = []; for (let t = 0; t < 900 && L.length < NMARE; t++) { const a = r() * 6.283; for (let d = 172; d > 90; d -= 1.5) { const u = S(a) * d, v = K(a) * d, h = BHG(BX + u, BZ + v); if (h > -.35) { if (h < 1.2 && u > -168 && !L.some(q => hyp(q.x - BX - u, q.z - BZ - v) < 12) && !entulhoEm(BX + u, BZ + v).some(o => hyp(o.u - u, o.v - v) < 2.5)) { const [k, m] = L.length ? MK[r() * MK.length | 0] : MK[6]; L.push({ x: BX + u, z: BZ + v, k, n: 1 + (r() * m | 0), a: r() * 6.28, i: L.length }); } break; } } } mc = [n, L]; return L; }
// ---------- tesouro: 3 pedaços de mapa mostram onde cavar ----------
export const tesouroEm = s => { const r = sorteio(s * 131 + 5); for (let t = 0; t < 400; t++) { const a = r() * 6.283, d = 30 + r() * 105, u = S(a) * d, v = K(a) * d; if (BHG(BX + u, BZ + v) > .8 && SITK.every(k => hyp(u - SITIOS[k].u, v - SITIOS[k].v) > SITIOS[k].r + 3) && !entulhoEm(BX + u, BZ + v).some(o => hyp(o.u - u, o.v - v) < 3)) return { x: BX + u, z: BZ + v }; } return { x: BX, z: BZ + 60 }; };
// ---------- expedições ----------
export const ROTAS = {
  areal: { n: 'Banco dos Caranguejos', p: [38, 64], nv: 1, t: 15 * MIN, ri: 5, mx: 1500, m: { ma: 26, co: 8, pa: 6 }, d: 'Perto, raso e cheio de caixote encalhado.' },
  recife: { n: 'Recife do Sino Mudo', p: [55, 78], nv: 1, t: 35 * MIN, ri: 11, mx: 4000, m: { fe: 14, vi: 10, pe: 20 }, d: 'Três navios já bateram ali. O que é ruim para eles é bom para você.' },
  latao: { n: 'Rota do Latão', p: [22, 40], nv: 1, t: 60 * MIN, ri: 8, mx: 7000, m: { fe: 26, pa: 14 }, d: 'Comércio honesto. Quase sempre.' },
  neblina: { n: 'Estreito da Neblina', p: [70, 52], nv: 2, t: 100 * MIN, ri: 19, mx: 12000, m: { es: 8, vi: 20, co: 18 }, d: 'Quem entra ouve o próprio nome. Não responda.' },
  kaze: { n: 'Ilhas de Kazemori', p: [84, 30], nv: 2, t: 150 * MIN, ri: 15, mx: 18000, m: { pa: 40, vi: 20 }, d: 'Seda, chá e uma alfândega muito educada.' },
  gelo: { n: 'Mar de Vidro', p: [46, 12], nv: 2, t: 200 * MIN, ri: 24, mx: 26000, m: { vi: 60, fe: 30, es: 6 }, d: 'O gelo canta à noite. Desafinado.' },
  boca: { n: 'Boca do Orochi', p: [92, 64], nv: 3, t: 300 * MIN, ri: 33, mx: 45000, m: { es: 24, fe: 60 }, d: 'O redemoinho tem dentes. Não é jeito de falar.' },
  vazio: { n: 'A Ilha que Não Está Lá', p: [78, 88], nv: 3, t: 480 * MIN, ri: 40, mx: 80000, m: { es: 44, pa: 40, vi: 40 }, d: 'Aparece em três mapas. Todos do mesmo cego.' },
};
export const NAVIOS = {
  sardinha: { n: 'Sardinha Teimosa', nv: 1, g: 120, v: 1, r: 4, c: 1, cap: .6, d: 'Barco de pesca. Range, mas volta.' }, cotovia: { n: 'Cotovia', nv: 1, g: 420, v: .82, r: 0, c: 2, cap: 1, d: 'Escuna rápida e vaidosa.' },
  matriarca: { n: 'Matriarca', nv: 2, g: 1100, v: 1.12, r: -7, c: 3, cap: 1.35, d: 'Galeão de casco duplo. Não tem pressa nem medo.' }, viuva: { n: 'Viúva Alegre', nv: 3, g: 2400, v: .7, r: -2, c: 3, cap: 1.6, d: 'Já afundou duas vezes. Gostou do lugar e voltou melhor.' },
};
// Marinheiros: preço pedido, o menor que aceitam (parte do pedido), paciência e o que mudam na viagem
export const MARUJOS = {
  nando: { n: 'Nando Meia-Vela', g: 180, mn: .62, pa: 4, e: { t: -8 }, tr: 'Corre 8% mais rápido', d: 'Fala sem parar. Rema sem parar também.', L: ['g', 0, 4, 1, 2] }, odara: { n: 'Odara Três-Nós', g: 320, mn: .72, pa: 3, e: { r: -7 }, tr: '7% menos risco', d: 'Lê o vento como quem lê jornal.', L: ['g', 1, 6, 3, 1] },
  bibiano: { n: 'Bibiano Azarado', g: 60, mn: .4, pa: 6, e: { r: 6, s: 16 }, tr: '6% mais risco, 16% mais sorte', d: 'Sobreviveu a nove naufrágios. Causou oito.', L: ['b', 0, 3, 0, 5] }, carlota: { n: 'Carlota Conta-Moeda', g: 420, mn: .85, pa: 2, e: { g: 12 }, tr: '12% mais lucro', d: 'Não ri. Nem do Bibiano.', L: ['g', 1, 2, 1, 6] },
  jorjao: { n: 'Jorjão da Âncora', g: 360, mn: .66, pa: 4, e: { r: -5, m: 20 }, tr: '5% menos risco, 20% mais material', d: 'Levanta a âncora com uma mão. A outra segura o pão.', L: ['b', 0, 7, 2, 0] }, luzia: { n: 'Luzia dos Mapas', g: 520, mn: .78, pa: 3, e: { s: 12, t: -5 }, tr: '12% mais sorte, 5% mais rápido', d: 'Desenha ilhas antes de elas existirem.', L: ['g', 1, 5, 2, 4] },
  tenorio: { n: 'Tenório, o Mudo', g: 250, mn: .7, pa: 5, e: { r: -4, s: 5 }, tr: '4% menos risco, 5% mais sorte', d: 'Fala, sim. Só não acha que valha a pena.', L: ['b', 0, 1, 3, 3] }, mare: { n: 'Dona Maré', g: 900, mn: .8, pa: 2, e: { r: -11, g: 6 }, tr: '11% menos risco, 6% mais lucro', d: 'O mar pede licença para ela.', L: ['g', 1, 11, 3, 1] },
};
export const RUMO = [{ n: 'Beirando a costa', r: -7, t: 1.25, l: .85, d: 'Mais lento, mais seguro, menos lucro' }, { n: 'Rota normal', r: 0, t: 1, l: 1, d: 'O que todo mundo faz' }, { n: 'Atalho perigoso', r: 11, t: .75, l: 1.3, d: 'Mais rápido, mais lucro, mais susto' }];
// No meio da viagem chega uma garrafa com uma pergunta: [texto, [resposta, o que muda, o que acontece]...]
export const DILEMA = [
  ['Há um bote à deriva com um homem acenando. Ele está de terno.', ['Resgatar', { r: 4, s: 14 }, 'Era um banqueiro. Pagou em segredo e em ouro.'], ['Seguir viagem', { r: -3 }, 'O bote tinha remos demais. Ainda bem.']],
  ['A tempestade fechou o caminho. Dá para furar no meio ou dar a volta.', ['Furar no meio', { r: 9, t: -20, g: 10 }, 'Chegaram molhados, rindo e adiantados.'], ['Dar a volta', { r: -6, t: 15 }, 'Demorou. Ninguém reclamou.']],
  ['Uma baleia nada ao lado do navio e canta sempre a mesma nota.', ['Cantar de volta', { s: 10 }, 'Ela mostrou um naufrágio cheio de caixas.'], ['Ficar em silêncio', { r: -4 }, 'Ela foi embora. Levou o mau tempo com ela.']],
  ['Piratas pedem metade da carga. Educadamente. Com canhões.', ['Pagar um pedágio', { g: -14, r: -9 }, 'Deram recibo. Recibo de verdade.'], ['Lutar', { r: 8, g: 16 }, 'Agora vocês têm a carga deles também.']],
  ['O cozinheiro achou um mapa costurado dentro do peixe.', ['Seguir o mapa', { r: 7, s: 18, t: 10 }, 'O peixe tinha razão.'], ['Jantar o peixe', { r: -2, t: -5 }, 'Estava ótimo. O mapa também.']],
  ['A tripulação quer parar numa ilha que não está em mapa nenhum.', ['Descer em terra', { r: 6, s: 15 }, 'A ilha era uma tartaruga. Uma tartaruga rica.'], ['Não parar', { r: -3 }, 'A ilha mergulhou assim que vocês passaram.']],
];
export const lerRand = (sem, i) => { const r = sorteio(sem * 31 + i * 977 + 7); r(); return r(); };
// O risco e a duração, iguais na tela e na conta final
export function contaExp(e, v) {
  const R = ROTAS[e.d], N = NAVIOS[e.s], M = RUMO[e.r], q = { r: R.ri + N.r + M.r, t: N.v * M.t, g: M.l, s: 0, m: 1 }; let tv = 0; for (const c of e.c) { const x = MARUJOS[c].e; q.r += x.r || 0; tv += x.t || 0; q.g += (x.g || 0) / 100; q.s += x.s || 0; q.m += (x.m || 0) / 100; }
  const f = nivelB(v, 'farol'); q.r -= f > 2 ? 12 : f > 1 ? 6 : 0; if (e.q > 0) { const x = DILEMA[e.k][e.q][1]; q.r += x.r || 0; q.s += x.s || 0; q.g += (x.g || 0) / 100; } q.r = Math.max(2, Math.min(75, Math.round(q.r))); q.t = Math.max(60, Math.round(R.t * q.t * (1 + tv / 100))); q.m *= N.cap; return q;
}
// Resultado: 0 naufrágio, 1 fraco, 2 bom, 3 ótimo, 4 lendário. A semente já foi sorteada na saída
export const NOTAEX = ['O navio não voltou', 'Viagem fraca', 'Boa viagem', 'Viagem excelente', 'Viagem lendária'], VOLTA = [0, .7, 1.3, 1.75, 2.6];
export function fimExp(e, v) { const q = contaExp(e, v), a = lerRand(e.x, 1) * 100, b = lerRand(e.x, 2) * 100 + q.s * .6; const n = a < q.r ? 0 : b < 24 ? 1 : b < 74 ? 2 : b < 95 ? 3 : 4; return { n, q, g: Math.round(e.i * (n ? 1 + (VOLTA[n] - 1) * q.g : 0)), m: Object.fromEntries(Object.entries(ROTAS[e.d].m).map(([k, x]) => [k, Math.round(x * q.m * [.15, .7, 1, 1.4, 2][n] * (.8 + lerRand(e.x, 5) * .4) * (.45 + .55 * Math.min(1, e.i / (ROTAS[e.d].mx * .5))))])) }; }
// Pedido do dia de cada marinheiro: muda a cada 6 horas e conforme o humor
export const TURNO = 6 * HR, pedeM = (k, v, t = agoraB()) => { const r = sorteio((Math.floor(t / TURNO) + 1) * 97 + k.charCodeAt(0) * 13 + k.length), x = .85 + r() * .4, tv = nivelB(v, 'taverna'); return Math.round(MARUJOS[k].g * x * (tv > 2 ? .85 : tv > 1 ? .92 : 1) / 5) * 5; };
export const minimoM = (k, v, t = agoraB()) => { const r = sorteio((Math.floor(t / TURNO) + 3) * 53 + k.charCodeAt(1) * 17); return Math.round(pedeM(k, v, t) * Math.min(.95, MARUJOS[k].mn + (r() - .5) * .14)); };
export const noCais = (v, t = agoraB()) => { const L = Object.keys(MARUJOS), n = [3, 5, 6, 8][nivelB(v, 'taverna')], r = sorteio(Math.floor(t / TURNO) * 41 + 9); return L.map(k => [r(), k]).sort((a, b) => a[0] - b[0]).slice(0, n).map(q => q[1]); };
export const VAGAS = v => nivelB(v, 'estal');
// ---------- pedidos dos moradores ----------
const QUEMP = [['Íris', 'O casco pediu remendo.'], ['Pipo', 'É para um castelo. De verdade.'], ['Celeste', 'As cortinas estão um escândalo.'], ['Zeferino', 'A escada do farol range em dó.'], ['Brom', 'Chaminé nova, pressa antiga.'], ['Lira', 'Prateleira vazia não vende.'], ['Tibúrcio', 'Formulário 27-B, em três vias.'], ['Vó Benta', 'Cerca boa faz planta boa.'], ['Nando', 'Perdi uma aposta. Não pergunte.'], ['Luzia', 'Vou desenhar no lençol.']];
export const pedidoDe = (sem, i, f) => { const r = sorteio(sem * 17 + i * 101 + 3); r(); const [n, tx] = QUEMP[r() * QUEMP.length | 0], L = BMK.filter(k => k !== 'es' || f > 3), m = {}; for (let j = 0; j < 1 + (r() < .55) + (f > 5 && r() < .4); j++) { const k = L[r() * L.length | 0], b = { ma: 16, pe: 16, fe: 7, co: 7, vi: 5, pa: 5, es: 2 }[k]; m[k] = Math.round(b * (1 + f * .28) * (.7 + r() * .7)); } const w = Object.entries(m).reduce((s, [k, x]) => s + x * VALB[k], 0); return { n, tx, m, g: Math.round(w * 1.7 / 10) * 10, rn: 8 + f * 2 }; };
export const VALB = { ma: 8, pe: 8, fe: 20, co: 16, vi: 26, pa: 24, es: 90 }, PEDT = 4 * HR; // valor de cada material; um pedido novo chega 4 horas depois de entregar
// ---------- barco mercante: aparece 40 minutos a cada 3 horas ----------
export const MERC = 3 * HR, MERD = 40 * MIN, mercante = t => t % MERC < MERD ? Math.floor(t / MERC) : -1, ofertas = (n, v) => { const r = sorteio(n * 59 + 11), lv = nivelB(v, 'loja'), L = []; for (let i = 0; i < 4 + lv; i++) { const k = BMK[r() * BMK.length | 0], q = Math.round(20 + r() * 40); L.push({ k, n: k === 'es' ? Math.ceil(q / 8) : q, g: Math.round(VALB[k] * (k === 'es' ? Math.ceil(q / 8) : q) * (1.5 + r() * .9) / 10) * 10 }); } L.push({ k: 'mapa', n: 1, g: 2500 }); return L; };
// ---------- enfeites da ilha: [nome, material, corpo, tipo] ----------
export const ENFEITE = {
  cerca: { n: 'Cerca', m: { ma: 2 }, r: .5 }, muro: { n: 'Muro de pedra', m: { pe: 3 }, r: .7 }, poste: { n: 'Lampião', m: { fe: 1, vi: 1 }, r: .3, luz: 1 }, banco: { n: 'Banco', m: { ma: 3 }, r: .7 }, canteiro: { n: 'Canteiro de flores', m: { ma: 1, co: 1 }, r: .8 }, carv: { n: 'Carvalho', m: { ma: 6 }, r: .6 }, cerej: { n: 'Cerejeira', m: { ma: 8, es: 1 }, r: .6 }, palma: { n: 'Palmeira', m: { ma: 6 }, r: .5 }, arbu: { n: 'Arbusto', m: { co: 1 }, r: .6 },
  fonte: { n: 'Fonte', m: { pe: 30, es: 2 }, r: 1.9, f: 3 }, arco: { n: 'Arco de rosas', m: { ma: 6, co: 4 }, r: 0, f: 1 }, estatua: { n: 'Estátua do Zelador', m: { pe: 40, fe: 6 }, r: 1.1, f: 4 }, barraca: { n: 'Barraca listrada', m: { ma: 10, pa: 6 }, r: 1.4, f: 2 }, rede: { n: 'Rede de descanso', m: { ma: 4, co: 4 }, r: 1.2, f: 1 }, fogue: { n: 'Fogueira', m: { ma: 6, pe: 4 }, r: .9, luz: 1 }, piso: { n: 'Pedras de caminho', m: { pe: 2 }, r: 0 }, lanter: { n: 'Lanterna de papel', m: { pa: 2, co: 1 }, r: .3, luz: 1, f: 2 }, canhao: { n: 'Canhão velho', m: { fe: 12 }, r: 1, f: 3 }, bote: { n: 'Bote virado', m: { ma: 12 }, r: 1.4, f: 2 }, coreto: { n: 'Coreto', m: { ma: 60, pe: 30, vi: 6 }, r: 3, f: 5 },
};
export const ENFK = Object.keys(ENFEITE), NENF = 160;
// ---------- estado guardado ----------
export const agoraB = () => Math.floor(Date.now() / 1000);
// f 0 nunca foi, 1 história, 2 com licença · l entulho · m material · o obras {id: [nível, fim, x, z, giro]} · x viagens · r fama · p pedidos · d enfeites · c última coleta · me maré · t tesouro
export const novaB = () => ({ f: 0, l: '', m: {}, o: {}, x: [], r: 0, p: [], d: [], c: {}, me: [0, 0], t: [0, 0, 0], h: 0, g: 0, u: 0, k: {}, z: 0, w: [0, 0] });
const int = (x, a, b, d = 0) => Number.isFinite(+x) ? Math.max(a, Math.min(b, Math.round(+x))) : d, tem = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), meio = x => Math.round(x * 2) / 2;
export function limpaBr(q) {
  const o = novaB(); if (!q || typeof q !== 'object') return o; const t = agoraB(); o.f = int(q.f, 0, 2); if (typeof q.l === 'string') o.l = q.l.replace(/[^\w-]/g, '').slice(0, NL); for (const k of BMK) { const n = int(q.m?.[k], 0, 99999); if (n) o.m[k] = n; }
  for (const k of SITK) { const e = q.o?.[k]; if (!Array.isArray(e)) continue; o.o[k] = [int(e[0], 0, 3), Math.min(t + 86400, int(e[1], 0, 4e9)), ...(Number.isFinite(e[2]) && Number.isFinite(e[3]) ? [int(e[2], -160, 160), int(e[3], -160, 160), Math.round((+e[4] || 0) * 100) / 100] : [])]; }
  for (const e of Array.isArray(q.x) ? q.x.slice(0, 3) : []) if (e && tem(ROTAS, e.d) && tem(NAVIOS, e.s) && Array.isArray(e.c)) o.x.push({ d: e.d, s: e.s, c: e.c.filter(c => tem(MARUJOS, c)).slice(0, 3), i: int(e.i, 0, 100000), r: int(e.r, 0, 2, 1), a: int(e.a, 0, 4e9), b: Math.min(t + 90000, int(e.b, 0, 4e9)), x: int(e.x, 0, 1e9), k: int(e.k, 0, DILEMA.length - 1), q: int(e.q, 0, 2), v: int(e.v, 0, 3) });
  o.r = int(q.r, 0, 99999); for (const e of Array.isArray(q.p) ? q.p.slice(0, 3) : []) o.p.push([int(e?.[0], 0, 1e9), int(e?.[1], 0, t + 86400)]); for (const e of Array.isArray(q.d) ? q.d.slice(0, NENF) : []) if (Array.isArray(e) && Number.isInteger(e[0]) && ENFK[e[0]]) o.d.push([e[0], meio(int(e[1] * 2, -700, 420) / 2), meio(int(e[2] * 2, -460, 460) / 2), int(e[3], 0, 23)]);
  for (const k of [...SITK, 'mansaoD']) if (q.c?.[k]) o.c[k] = int(q.c[k], 0, t); o.me = [int(q.me?.[0], 0, 4e9), int(q.me?.[1], 0, 1 << NMARE)]; o.t = [int(q.t?.[0], 0, 99), int(q.t?.[1], 0, 1e6), int(q.t?.[2], 0, 1e6)]; o.h = int(q.h, 0, 1); o.g = int(q.g, 0, 1e6); o.u = int(q.u, 0, 1e9); o.z = int(q.z, 0, 1); o.w = [int(q.w?.[0], 0, 4e9), int(q.w?.[1], 0, 255)]; if (q.k && typeof q.k === 'object') for (const k in q.k) if (/^[a-z0-9]{1,8}$/.test(k) && Object.keys(o.k).length < 80) o.k[k] = int(q.k[k], 0, 1e6); return o;
}
export const nivelB = (v, k) => v?.br?.o[k]?.[0] || 0, emObra = (v, k) => (v?.br?.o[k]?.[1] || 0) > 0, obrasJa = v => SITK.filter(k => emObra(v, k)).length, maxObras = v => 1 + (nivelB(v, 'casa') > 0) + (nivelB(v, 'mansao') > 1), pressa = v => [1, 1, .9, .8][nivelB(v, 'casa')];
export const lugarB = (v, k) => { const e = v?.br?.o[k], s = SITIOS[k]; return e && e.length > 3 ? { u: e[2], v: e[3], a: e[4], r: s.r } : s; };
// O que já juntou numa construção que produz
export const juntou = (v, k, t = agoraB()) => { const n = nivelB(v, k), P = SITIOS[k].p; if (!n || !P) return null; const h = Math.max(0, Math.min(CAPH, (t - (v.br.c[k] || t)) / HR)), o = {}; for (const m in P) { const q = Math.floor(P[m][n - 1] * h); if (q) o[m] = q; } return Object.keys(o).length ? o : null; };
export const golpesB = (v, k) => Math.max(1, LIXO[k].g - (nivelB(v, 'forja') > 2 ? 1 : 0)), podeLixo = (v, k) => !LIXO[k].nv || nivelB(v, 'forja') >= LIXO[k].nv;
export const muroCai = v => (v?.kz?.bruma?.[0] || 0) > 11; // a luz do farol queima as vinhas da ponte
// Uma peça ou construção cabe ali? Devolve o motivo quando não
export function cabeB(v, u, w, r, ig = {}) { const x = BX + u, z = BZ + w; if (BHG(x, z) < .15) return 'Aí já é água.'; if (hyp(u - AX, w - AZ) < 38 + CRE) return 'Esse canto é da Vó Benta.'; if (Math.abs(u) < 5 && w > 126) return 'O cais precisa ficar livre.'; if (Math.abs(w + 14) < 5 && u < -105 && u > -212) return 'A ponte precisa ficar livre.'; for (const k of SITK) if (k !== ig.k) { const s = lugarB(v, k); if (hyp(u - s.u, w - s.v) < s.r * .82 + r) return 'Muito perto de ' + SITIOS[k].n + '.'; } if (r) for (const o of entulhoEm(x, z)) if (!limpou(v.br.l, o.i) && hyp(o.u - u, o.v - w) < LIXO[o.k].r + r) return 'Limpe o entulho antes.'; if (r) for (let i = 0; i < v.br.d.length; i++) if (i !== ig.i) { const q = v.br.d[i], R = ENFEITE[ENFK[q[0]]].r; if (R && hyp(q[1] - u, q[2] - w) < (R + r) * .8) return 'Já tem um enfeite aí.'; } return ''; }
// ---------- colisão ----------
export const EU = { v: null, H: [] }; // na tela, o herói da pessoa: o entulho e as obras dela seguram o passo. H: corpos da horta
const sai = (p, x, z, m) => { const dx = p.x - x, dz = p.z - z, d = hyp(dx, dz); if (d < m) { const k = d > 1e-3 ? m / d : 1; p.x = x + (d > 1e-3 ? dx : m) * k; p.z = z + dz * k; } };
export function bsolve(p, r = .4) {
  const v = EU.v, b = v && v.br; if (b) { for (let it = 0; it < 2; it++) { for (const o of entulhoEm(p.x, p.z)) if (!limpou(b.l, o.i)) sai(p, o.x, o.z, LIXO[o.k].r * o.s + r); for (const k of SITK) { const s = lugarB(v, k), R = k === 'farol' ? 4.2 : s.r * .72; if (Math.abs(p.x - BX - s.u) < 16 && Math.abs(p.z - BZ - s.v) < 16) sai(p, BX + s.u, BZ + s.v, R + r); } for (const q of b.d) { const R = ENFEITE[ENFK[q[0]]].r; if (R && Math.abs(p.x - BX - q[1]) < 5 && Math.abs(p.z - BZ - q[2]) < 5) sai(p, BX + q[1], BZ + q[2], R + r); } } sai(p, BX, BZ + 18, 2.6 + r); }
  for (const o of EU.H) sai(p, o.x, o.z, o.cr + r); if (p.x - BX < -166) for (const o of ASSO) if (Math.abs(o.x - p.x) < 3 && Math.abs(o.z - p.z) < 3) sai(p, o.x, o.z, o.cr * o.s * .8 + r); if (v && !muroCai(v) && Math.abs(p.x - BX - MURO) < 1.6 + r && Math.abs(p.z - BZ + 14) < 5) p.x = BX + MURO + (p.x - BX > MURO ? 1 : -1) * (1.6 + r);
  for (let i = 0; i < 10 && BH(p.x, p.z) < -1.4; i++) { let dx = BHG(p.x + 1, p.z) - BHG(p.x - 1, p.z), dz = BHG(p.x, p.z + 1) - BHG(p.x, p.z - 1), d = hyp(dx, dz); if (d < .02) { const as = p.x - BX < -176; dx = (as ? HOX : BX) - p.x; dz = (as ? HOZ : BZ) - p.z; d = hyp(dx, dz) || 1; } p.x += dx / d * .5; p.z += dz / d * .5; } return p;
}
export const bvoo = p => { const u = p.x - BX, v = p.z - BZ, d = hyp(u + 90, v), M = 284; if (d > M) { p.x = BX - 90 + (u + 90) * M / d; p.z = BZ + v * M / d; } return p; };
export const zonaB = (x, z) => noAssombro(x, z) ? 'brumal' : 'bruma', ZB = { bruma: { n: 'Ilha da Bruma' }, brumal: { n: 'Bruma Assombrada' } };
