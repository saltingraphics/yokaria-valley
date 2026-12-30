// Terras de Kazemori: a ilha do outro lado do mar. Forma, caminhos, rios, objetos e colisão, sem nada de tela.
// O centro fica em KX; aqui dentro as contas usam u = x - KX e v = z. Tudo pesado só é montado na primeira visita.
import { noise, fbm, ss, sorteio } from './ruido.js'; import { aplica } from './mapaedit.js'; import { pisoP } from './ponte.js';
const hyp = Math.hypot, S = Math.sin, K = Math.cos;
export const KX = 6000, KR = 1150, KSPAN = 2400, KW = -1.05;
export const noKaze = x => x > 4500 && x < 7600;
// Biomas: centro, alcance, nome e nível. Quem está mais perto (na proporção do alcance) manda no chão
export const KB = {
  ksak: { x: 0, z: 470, r: 250, n: 'Campos de Mil Pétalas', lv: [20, 28], c: '#93b552', g: 1 },
  karr: { x: -430, z: 560, r: 235, n: 'Terraços de Arroz', lv: [26, 34], c: '#9dbb45', g: .7 },
  kbam: { x: 440, z: 500, r: 240, n: 'Bambuzal Sussurrante', lv: [32, 42], c: '#5f9a45', g: .85 },
  klag: { x: 60, z: 60, r: 215, n: 'Lago das Mil Luas', lv: [36, 46], c: '#76a859', g: 1 },
  ktor: { x: -600, z: 40, r: 270, n: 'Monte dos Mil Torii', lv: [42, 54], c: '#b98a3e', g: .75 },
  kvul: { x: 610, z: 10, r: 260, n: 'Vale das Fontes Fumegantes', lv: [52, 64], c: '#8a8a5c', g: .4 },
  kjig: { x: -430, z: -470, r: 270, n: 'Planície dos Lamentos', lv: [60, 74], c: '#6c6446', g: .55 },
  kyuk: { x: 80, z: -520, r: 290, n: 'Monte Yukigane', lv: [70, 86], c: '#eef4ff', g: 0 },
  kmar: { x: 590, z: -520, r: 260, n: 'Costa do Dragão', lv: [80, 96], c: '#6f9a68', g: .8 },
};
// Lugares com chão plano: [x, z, raio, altura forçada]
export const KP = {
  kvila: { x: 0, z: 850, r: 82, y: 1.2, n: 'Hanamori', d: 'Porto das lanternas' }, konsen: { x: 705, z: 70, r: 42, n: 'Pousada das Sete Fontes', d: 'Descanso no vale' },
  kbuda: { x: -770, z: 130, r: 36, n: 'O Buda que Escuta' }, kcast: { x: -640, z: -640, r: 62, n: 'Castelo Akagane' }, kbat: { x: -430, z: -440, r: 40, n: 'Campo dos Dez Mil' },
  kilha: { x: 60, z: 60, r: 25, y: .9, n: 'Santuário da Lua' }, ktopo: { x: 80, z: -520, r: 32, n: 'Cratera de Yukigane' }, kdrag: { x: 640, z: -610, r: 44, n: 'Olho do Dragão' },
  kalde: { x: 690, z: 640, r: 36, n: 'Aldeia das Raposas' }, kteng: { x: -650, z: -90, r: 30, n: 'Dojo dos Tengu' }, kclar: { x: 440, z: 400, r: 26, n: 'Clareira da Princesa' },
};
export const KSAFE = ['kvila', 'konsen', 'kalde'];
export const KLV = { ...Object.fromEntries(Object.keys(KB).map(k => [k, KB[k].lv])), kvila: [1, 1], konsen: [1, 1], kalde: [1, 1] };
// Estradas
const PT = [
  [[0, 1000], [0, 930], [0, 850], [0, 765], [-26, 690], [14, 600], [0, 480]],
  [[0, 480], [-150, 515], [-290, 580], [-430, 560], [-545, 440], [-590, 280], [-575, 130], [-600, 40]],
  [[-600, 40], [-660, -20], [-650, -90], [-590, -200], [-500, -320], [-430, -440]], [[-600, 40], [-690, 90], [-770, 130]],
  [[-430, -440], [-530, -520], [-600, -580], [-640, -640]], [[-430, -440], [-300, -520], [-180, -480], [-90, -400], [-40, -470], [80, -520]],
  [[0, 480], [140, 505], [290, 450], [440, 400], [545, 330], [600, 190], [610, 90], [600, -20]], [[440, 400], [450, 520], [400, 640], [280, 700]], [[610, 90], [705, 70]],
  [[600, -20], [650, -160], [610, -320], [570, -470], [640, -610]], [[570, -470], [430, -560], [300, -480], [210, -420], [80, -520]],
  [[0, 480], [24, 380], [-10, 290], [-70, 205], [-105, 60], [-60, -70], [30, -110], [110, -220], [60, -330], [-90, -400]],
  [[-105, 60], [60, 60]], [[-105, 60], [-250, 90], [-400, 30], [-600, 40]], [[-10, 290], [120, 235], [215, 160], [235, 50], [400, 10], [600, -20]], [[-40, 850], [40, 850]], [[0, 812], [-46, 826]], [[0, 880], [44, 884]],
];
const RIO = [[[-10, -300], [70, -240], [40, -170], [80, -80], [70, -20]], [[140, 130], [190, 220], [170, 330], [225, 440], [250, 560], [330, 720], [400, 860], [440, 1010]], [[-340, -300], [-290, -190], [-330, -60], [-260, 20], [-160, 30], [-30, 50]], [[-560, 700], [-480, 640], [-330, 690], [-270, 800], [-330, 960]]];
const CE = 24, celas = L => { const M = new Map(); for (const p of L) for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], E = 26; for (let u = Math.floor((Math.min(ax, bx) - E) / CE); u <= Math.floor((Math.max(ax, bx) + E) / CE); u++) for (let w = Math.floor((Math.min(az, bz) - E) / CE); w <= Math.floor((Math.max(az, bz) + E) / CE); w++) { const k = (u + 100) * 400 + w + 100; if (!M.has(k)) M.set(k, []); M.get(k).push([ax, az, bx - ax, bz - az]); } } return M; };
const MP = celas(PT), MR = celas(RIO);
const dist = (M, u, v) => { let m = 26; const L = M.get((Math.floor(u / CE) + 100) * 400 + Math.floor(v / CE) + 100); if (L) for (const [ax, az, dx, dz] of L) { let t = ((u - ax) * dx + (v - az) * dz) / (dx * dx + dz * dz); t = t < 0 ? 0 : t > 1 ? 1 : t; const d = hyp(u - ax - dx * t, v - az - dz * t); if (d < m) m = d; } return m; };
const cam = (u, v) => dist(MP, u + (noise(u * .03, v * .03) - .5) * 9 * 0, v), rio = (u, v) => dist(MR, u + (noise(u * .05 + 3, v * .05) - .5) * 9, v + (noise(u * .05, v * .05 + 7) - .5) * 9);
export const kpath = (x, z) => cam(x - KX, z) + (noise(x * .35, z * .35) - .5) * 1.6;
// Peso de cada bioma num ponto
const BK = Object.keys(KB), BL = BK.map(k => KB[k]), W = new Float64Array(BK.length);
function pesos(u, v) { const j = (noise(u * .02 + 9, v * .02) - .5) * .2 + (noise(u * .11, v * .11 + 5) - .5) * .05; let m = 9, s = 0; for (let i = 0; i < BL.length; i++) { const b = BL[i], d = hyp(u - b.x, v - b.z) / b.r + (i & 1 ? j : -j); W[i] = d; if (d < m) m = d; } for (let i = 0; i < W.length; i++) { const w = 1 - (W[i] - m) * 6; W[i] = w > 0 ? w * w : 0; s += W[i]; } for (let i = 0; i < W.length; i++) W[i] /= s; return W; }
const costaR = (u, v) => { const a = Math.atan2(v, u); const c = 1075 + (noise(K(a) * 3 + 5, S(a) * 3 + 5) - .5) * 170 + (noise(K(a) * 9 + 2, S(a) * 9) - .5) * 50; return v > 700 ? c + (962 - c) * (1 - ss(70, 190, Math.abs(u))) : c; };
//            sak  arr  bam  lag  tor  vul  jig  yuk  mar
const AMP = [.75, .8, .95, .5, 1.5, 1.2, .55, .9, 1.25], ALT = [.8, 3.4, 1.8, .4, 6.5, 4, 2.2, 6, 5.5];
let planos = null; const PK = Object.keys(KP);
function cru(u, v) { // relevo antes de aplainar os lugares
  const r = hyp(u, v); if (r > KR + 40) return -5; const w = pesos(u, v); let a = 0, b = 0; for (let i = 0; i < w.length; i++) { a += w[i] * AMP[i]; b += w[i] * ALT[i]; }
  let h = (fbm(u * .016 + 5, v * .016 + 2) - .42) * 15 * a + (fbm(u * .06, v * .06) - .45) * 2.6 * a + b; const arr = w[1]; if (arr > .5) { const q = h / 1.35, f = Math.floor(q), t = (f + ss(.74, 1, q - f)) * 1.35; h += (t - h) * ss(.5, .75, arr); }
  const D = hyp(u - 80, v + 520); if (D < 300) h += 58 * Math.pow(1 - D / 300, 1.45);
  return h;
}
export function KHG(x, z) { // chão, sem as pontes
  const u = x - KX, v = z, r = hyp(u, v); if (r > KR + 60) return -5; let h = cru(u, v);
  if (!planos) { planos = 1; planos = PK.map(k => { const p = KP[k]; return [p.x, p.z, p.r, p.y ?? Math.max(1.1, k === 'ktopo' ? 46 : cru(p.x, p.z))]; }); }
  const pd = cam(u, v); if (pd < 20) { const m = 1 - ss(2, 20, pd), q = cru(u + 7, v) + cru(u - 7, v) + cru(u, v + 7) + cru(u, v - 7); h += (Math.max(.35, q * .25) - h) * m * .85; }
  if (planos !== 1) for (const [px, pz, pr, y] of planos) { const d = hyp(u - px, v - pz); if (d > pr * 1.7) continue; h = y + (h - y) * ss(pr * .85, pr * 1.7, d); }
  const L = hyp(u - 60, v - 60); if (L < 175) { const n = (noise(u * .06, v * .06) - .5) * 14, i = ss(20, 31, L); h = h * ss(112, 140, L + n) + (L < 60 ? .9 * (1 - i) - 3.6 * i : -3.6) * (1 - ss(112, 140, L + n)); }
  const rd = rio(u, v); if (rd < 17 && hyp(u, v - 850) > 90) { const q = 1 - ss(4.2, 16, rd); h = h * (1 - q) + -2.5 * q; if (rd < 6) h = Math.min(h, -1.9); }
  const c = costaR(u, v); if (r > c - 60) { const f = 1 - ss(c - 46, c + 12, r); h = Math.min(h, h * f * f + 1.6 * f) * f - 5 * (1 - f); }
  return h;
}
// Pontes: onde a estrada cruza água, um arco vermelho liga as duas margens
export const PONTES = []; let pronta = 0;
const CAISK = { x0: -4, x1: 4, z0: 925, z1: 1041 };
export function KH(x, z) {
  const pp = pisoP(x, z); if (pp !== null) return pp;
  const u = x - KX; if (u > CAISK.x0 && u < CAISK.x1 && z > CAISK.z0 && z < CAISK.z1) return 1.15; if (!pronta) abre(); let h = KHG(x, z);
  for (const p of PONTES) { const a = x - p.x, b = z - p.z; if (a > 60 || a < -60 || b > 60 || b < -60) continue; const l = a * p.s + b * p.c, t = a * p.c - b * p.s; if (Math.abs(t) < p.w && Math.abs(l) < p.l) { const y = p.y0 + (p.y1 - p.y0) * (l / p.l * .5 + .5) + p.h * (1 - (l / p.l) ** 2); if (y > h) h = y; } } return h;
}
export function kzone(x, z) { const u = x - KX; for (const k of KSAFE) if (hyp(u - KP[k].x, z - KP[k].z) < KP[k].r) return k; const w = pesos(u, z); let b = 0; for (let i = 1; i < w.length; i++) if (w[i] > w[b]) b = i; return BK[b]; }
export const kpesos = (x, z) => pesos(x - KX, z);
export const KBK = BK;
// Rio e lago: água de verdade; arrozal: lâmina rasa entre os degraus
export const karroz = (x, z, h) => { const u = x - KX; if (pesos(u, z)[1] < .8 || cam(u, z) < 5) return 0; const q = h / 1.35, f = q - Math.floor(q); return h > -.2 && f < .12 ? 1 : 0; };
// ---------- objetos ----------
export const KO = []; const GC = 6, grid = new Map(), ch = (x, z) => (Math.floor((x - KX) / GC) + 400) * 900 + Math.floor(z / GC) + 400;
const bota = o => { KO.push(o); prende(o); }, prende = o => { if (!o.cr) return; const e = o.cr + 1; for (let i = Math.floor((o.x - e) / GC); i <= Math.floor((o.x + e) / GC); i++) for (let j = Math.floor((o.z - e) / GC); j <= Math.floor((o.z + e) / GC); j++) { const k = ch(i * GC + 1, j * GC + 1); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(o); } };
export const kperto = (x, z) => { if (!pronta) abre(); return grid.get(ch(x, z)) || []; };
export const kblocked = (x, z, d) => { if (!pronta) abre(); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const o of grid.get(ch(x + a * GC, z + b * GC)) || []) if (hyp(o.x - x, o.z - z) < d + o.cr) return true; return false; };
export function ksolve(p, r = .4) {
  if (!pronta) abre(); for (let it = 0; it < 2; it++) for (const o of grid.get(ch(p.x, p.z)) || []) { const dx = p.x - o.x, dz = p.z - o.z, d = hyp(dx, dz), m = o.cr + r; if (d < m) { const k = d > 1e-3 ? m / d : 1; p.x = o.x + (d > 1e-3 ? dx : m) * k; p.z = o.z + dz * k; } }
  for (let i = 0; i < 8 && KH(p.x, p.z) < KW - .35; i++) { let dx = KH(p.x + .8, p.z) - KH(p.x - .8, p.z), dz = KH(p.x, p.z + .8) - KH(p.x, p.z - .8); const d = hyp(dx, dz); if (d < .02) { dx = KX - p.x; dz = -p.z; } const q = hyp(dx, dz) || 1; p.x += dx / q * .45; p.z += dz / q * .45; }
  return p;
}
export const kvoo = p => { const d = hyp(p.x - KX, p.z); if (d > KR) { p.x = KX + (p.x - KX) * KR / d; p.z *= KR / d; } return p; };
// Casas de Hanamori, da pousada e da aldeia escondida: [x, z, giro, largura, fundo, andares, tipo]
export const KCASAS = [
  [-14.5, 902, 1.57, 9, 8, 2, 0], [15.5, 901, -1.57, 9, 8, 2, 1], [-15.5, 888.5, 1.57, 9, 7, 1, 2], [-14.8, 872, 1.57, 10, 8, 2, 1], [15.2, 870, -1.57, 9, 8, 1, 0], [15, 889.6, -1.57, 9, 7, 1, 2], [-40, 872, 1.57, 8, 7, 1, 0], [47, 864, -1.57, 9, 8, 2, 2], [-52, 846, 1.57, 9, 8, 2, 2], [54, 842, -1.57, 8, 8, 1, 1], [-22, 806, 1.2, 8, 7, 1, 1], [24, 802, -1.2, 9, 8, 2, 0], [-24, 790, 1.4, 7, 7, 1, 2], [38, 818, -1.1, 8, 7, 1, 2], [62, 868, -1.57, 7, 7, 1, 0], [-62, 868, 1.57, 7, 7, 1, 1],
  [705, 38, 0, 17, 9, 2, 3], [676, 58, 1.57, 9, 7, 1, 3], [735, 62, -1.57, 9, 7, 1, 3],
  [676, 622, .7, 7, 6, 1, 4], [706, 618, -.6, 7, 6, 1, 4], [670, 648, 1.4, 6, 6, 1, 4], [712, 650, -1.5, 7, 6, 1, 4], [690, 668, 3.1, 7, 6, 1, 4],
].map(([x, z, a, w, d, f, t]) => ({ k: 'casaj', x: KX + x, z, a, w, d, f, t }));
// Peças únicas: [tipo, x, z, giro, raio de colisão, altura]
const UNI = [['toriig', 0, 772, 0, 0, 13], ['toriig', 0, 925, 0, 0, 13], ['pagode', -50, 806, 0, 7.4, 26], ['santua', 52, 802, -.5, 6, 9], ['navio', 14, 972, 0, 0, 10], ['sino', -40, 830, 0, 2.2, 5], ['palco', 32, 842, 0, 5, 2], ['poco', -10, 838, 0, 1.4, 3], ['sakurag', 0, 830, 0, 1.9, 13], ['toriia', 60, 128, 0, 0, 12], ['santua', 60, 50, 0, 6, 9], ['buda', -770, 112, 0, 9.5, 19], ['castelo', -640, -680, 0, 19, 34], ['portao', -606, -588, .8, 0, 9], ['caveira', -452, -462, .7, 6, 5], ['pagode', -610, 78, 0, 7.4, 26], ['dojo', -650, -112, 0, 9, 9], ['toriig', 80, -482, 0, 0, 13], ['serpe', 668, -640, -.8, 9, 8], ['santua', 690, 600, 0, 6, 9], ['sakurag', 690, 641, 0, 1.9, 13], ['fonte7', 705, 74, 0, 0, 1], ['lapide', -418, -470, .4, 1.2, 3], ['cama', 440, 392, 0, 0, 1], ['toriig', -575, 150, 0, 0, 13], ['toriig', 440, 442, 0, 0, 13]];
const CRV = { kaza: .7, kcer: .5, kmom: .45, kmat: .45, kbamb: .55, kcaixa: .8 };
export const TORII = []; // portais em fila no caminho da montanha
function abre() {
  if (pronta) return; pronta = 1; const r = sorteio(4711), G = [];
  for (const p of PT) for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = (bx - ax) / L, c = (bz - az) / L; let a = -1; for (let t = 0; t <= L; t += 1) { const x = ax + s * t, z = az + c * t, m = KHG(KX + x, z) < KW + .35 && !(z > 900); if (m && a < 0) a = t; if ((!m || t + 1 > L) && a >= 0) { const m0 = a - 3, m1 = t + 3, l = (m1 - m0) / 2, k = (m0 + m1) / 2; if (l > 4) { const P = { x: KX + ax + s * k, z: az + c * k, s, c, l, w: 2.5, h: Math.min(2.4, l * .16) }; P.y0 = Math.max(.1, KHG(P.x - s * l, P.z - c * l)); P.y1 = Math.max(.1, KHG(P.x + s * l, P.z + c * l)); G.push(P); } a = -1; } } }
  PONTES.push(...G);
  for (const c of KCASAS) { KO.push(c); const n = Math.max(1, Math.round(c.w / c.d * 1.5)), q = Math.min(c.w, c.d) / 2 + .3, s = S(c.a), k = K(c.a); for (let i = 0; i < n; i++) { const t = n < 2 ? 0 : ((i / (n - 1)) - .5) * (c.w - q * 1.3); bota({ k: '', x: c.x + k * t, z: c.z - s * t, cr: q, h: c.f * 3 + 3.4 }); } }
  for (const [k, x, z, a, cr, h] of UNI) { bota({ k, x: KX + x, z, a, cr, h, s: 1 }); if (/^tori/.test(k)) for (const s of [-1, 1]) bota({ k: '', x: KX + x + K(a) * 4.1 * s, z: z - S(a) * 4.1 * s, cr: .6 }); }
  const cb = K(.8), sb = S(.8); for (const s of [-1, 1]) bota({ k: '', x: KX - 606 + cb * 5 * s, z: -588 - sb * 5 * s, cr: 1.8 });
  // fila de portais: do lago até o dojo, e a subida da cratera
  const fila = (p, a, b, passo) => { let acc = 0; for (let i = a; i < b; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = (bx - ax) / L, c = (bz - az) / L; for (; acc < L; acc += passo) { const x = KX + ax + s * acc, z = az + c * acc; if (KHG(x, z) > KW + .4) { TORII.push({ x, z, a: Math.atan2(s, c), s: .92 + r() * .16 }); for (const e of [-1, 1]) bota({ k: '', x: x + c * 1.95 * e, z: z - s * 1.95 * e, cr: .2 }); } } acc -= L; } };
  fila(PT[1], 5, 7, 3); fila(PT[2], 0, 2, 3); fila(PT[13], 2, 3, 3.4); fila(PT[3], 0, 1, 4.4);
  // lanternas de pedra e postes nas estradas
  for (const p of PT) for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = (bx - ax) / L, c = (bz - az) / L; for (let t = 12, e = 1; t < L - 6; t += 24, e = -e) { const x = KX + ax + s * t + c * 3.5 * e, z = az + c * t - s * 3.5 * e; if (KHG(x, z) < KW + .6 || kblocked(x, z, 1.2) || kpath(x, z) < 2.6) continue; bota({ k: 'toro', x, z, a: r() * 6, s: 1, cr: .42 }); } }
  // alameda de cerejeiras, túnel de bambu e jardins das vilas
  const ladeia = (p, a, b, k, passo, d0, d1, s0, cr) => { for (let i = a; i < b; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = (bx - ax) / L, c = (bz - az) / L; for (let t = passo / 2; t < L; t += passo) for (const e of [-1, 1]) { const q = d0 + r() * (d1 - d0), x = KX + ax + s * t + c * q * e, z = az + c * t - s * q * e; if (cam(x - KX, z) < d0 - .8 || KHG(x, z) < KW + .7 || kblocked(x, z, cr + .9) || rio(x - KX, z) < 8) continue; bota({ k, x, z, a: r() * 6.283, s: s0 + r() * .4, cr: cr * s0 }); } } };
  ladeia(PT[0], 3, 6, 'kcer', 10, 6, 7.2, 1.45, .5); ladeia(PT[1], 0, 2, 'kcer', 11, 6, 7.4, 1.35, .5); ladeia(PT[6], 0, 1, 'kcer', 11, 6, 7.4, 1.35, .5); ladeia(PT[11], 0, 2, 'kcer', 13, 6, 8, 1.3, .5); for (const [q, a, b] of [[6, 2, 5], [7, 0, 3]]) for (const [d0, d1] of [[4.6, 5.6], [6.8, 8.6], [9.6, 13]]) ladeia(PT[q], a, b, 'kbamb', 3.1, d0, d1, 1.05, .5); ladeia(PT[2], 2, 4, 'kmom', 12, 6, 8, 1.3, .42); ladeia(PT[13], 1, 3, 'kmom', 13, 6, 8, 1.3, .42); ladeia(PT[8], 0, 1, 'kmat', 9, 5, 6, 1.2, .45);
  for (const [k, R, n] of [['kvila', 80, 230], ['konsen', 40, 90], ['kalde', 34, 70]]) for (let t = 0; t < n; t++) { const a = r() * 6.283, d = Math.sqrt(r()) * R, x = KX + KP[k].x + K(a) * d, z = KP[k].z + S(a) * d, q = r(), m = q < .3 ? 'kaza' : q < .52 ? (k === 'konsen' ? 'kmom' : 'kcer') : q < .68 ? 'kmat' : q < .8 ? 'kbamb' : 'kcaixa', cr = CRV[m]; if (cam(x - KX, z) < (m === 'kcaixa' ? 5.4 : 5.8) || hyp(x - KX - KP[k].x, z - KP[k].z + (k === 'kvila' ? 12 : 0)) < 12 || KHG(x, z) < KW + .8 || kblocked(x, z, cr + 1.7) || Object.values(KNPC).some(o => hyp(o.x - x, o.z - z) < 3) || KWAYS.some(o => hyp(o.x - x, o.z - z) < 4)) continue; bota({ k: m, x, z, a: r() * 6.283, s: .9 + r() * .4, cr }); }
  // vegetação e pedras de cada bioma
  const MIX = { ksak: [['kcer', 7], ['kmat', 1.4], ['kaza', 3], ['kped', 1]], karr: [['kcer', 1.4], ['kmat', 2], ['kaza', 1.4], ['kped', .6]], kbam: [['kbamb', 13], ['kaza', 1], ['kped', 1], ['kmom', .8]], klag: [['kcer', 2.5], ['kmom', 2.5], ['kmat', 2], ['kaza', 2.5], ['kped', 1]], ktor: [['kmom', 8], ['kced', 5], ['kped', 1.6], ['kaza', 1]], kvul: [['kmat', 3], ['kmom', 2], ['kped', 3.4], ['ksec', 1.2]], kjig: [['ksec', 3.4], ['kesp', 3], ['kped', 1.8], ['kced', .8]], kyuk: [['kpnv', 8], ['kped', 2]], kmar: [['kmat', 7], ['kped', 3], ['kcer', 1], ['kaza', 1.4]] };
  const DEN = { ksak: .4, karr: .13, kbam: 1.6, klag: .42, ktor: .74, kvul: .42, kjig: .34, kyuk: .46, kmar: .5 }, CRR = { kcer: .5, kmat: .45, kmom: .42, kced: .6, kbamb: .55, kpnv: .5, ksec: .4, kesp: .25, kped: .9 }, TOT = 74000;
  for (let t = 0; t < TOT; t++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 1090, x = KX + K(a) * d, z = S(a) * d, u = x - KX, w = pesos(u, z); let b = 0; for (let i = 1; i < 9; i++) if (w[i] > w[b]) b = i; const zn = BK[b], mata = fbm(x * .02, z * .02); if (r() > DEN[zn] * (mata > .5 ? 1.35 : mata > .38 ? .8 : .28)) continue;
    const pd = cam(u, z); if (pd < 4.4) continue; if (PK.some(k => hyp(u - KP[k].x, z - KP[k].z) < KP[k].r + (k === 'kvila' ? 3 : 1))) continue; const h = KHG(x, z); if (h < KW + .9 || rio(u, z) < 8) continue; if (zn === 'karr' && h / 1.35 % 1 < .14 && mata < .55) continue; if (h > 40 && hyp(u - 80, z + 520) < 80 && r() > .3) continue;
    const M = MIX[zn]; let q = r() * M.reduce((s, e) => s + e[1], 0), k = M[0][0]; for (const [n, p] of M) { if ((q -= p) < 0) { k = n; break; } } const s = k === 'kped' ? .5 + r() * r() * 1.9 : k === 'kaza' ? .6 + r() * .8 : k === 'kced' ? 1.05 + r() * .8 : k === 'kcer' || k === 'kmom' ? 1 + r() * .75 : k === 'kbamb' ? .95 + r() * .5 : .95 + r() * .6, cr = (CRR[k] || 0) * s; if (cr && kblocked(x, z, cr + (k === 'kbamb' ? .9 : 1.7))) continue; bota({ k, x, z, a: r() * 6.283, s, cr });
  }
}
let mudou = 0; export const montaKaze = () => { abre(); if (!mudou) { mudou = 1; if (aplica('k', KO, KHG)) { grid.clear(); for (const o of KO) prende(o); } } };
// ---------- gente, marcos, colheita e monstros ----------
export const KWAYS = [[4.6, 905, 'Hanamori'], [6, 474, 'Encruzilhada das Pétalas'], [-424, 551, 'Terraços de Arroz'], [434, 408, 'Bambuzal Sussurrante'], [-98, 68, 'Lago das Mil Luas'], [-592, 47, 'Monte dos Mil Torii'], [697, 88, 'Pousada das Sete Fontes'], [-438, -424, 'Planície dos Lamentos'], [-82, -392, 'Pé de Yukigane'], [562, -462, 'Costa do Dragão'], [686, 654, 'Aldeia das Raposas']].map(([x, z, n]) => ({ x: KX + x, z, n, kz: 1 }));
export const KNPC = {
  haruto: { n: 'Capitão Haruto', r: 'Barco para Lumiar', x: -3, z: 936, a: 2.6 }, sayo: { n: 'Sacerdotisa Sayo', r: 'Guardiã das lanternas', x: 3.4, z: 838, a: .6 }, tetsu: { n: 'Mestre Tetsu', r: 'Forja de Hanamori: criar e desmontar', x: -8.6, z: 887, a: 1.4 }, kiku: { vd: 1, n: 'Dona Kiku', r: 'Casa de penhores: compra de tudo', x: 8.8, z: 900, a: -1.5 }, momo: { n: 'Momo', r: 'Chás e poções', x: 8.6, z: 868.5, a: -1.4 }, ume: { n: 'Vó Ume', r: 'Contadora de histórias', x: 27, z: 835, a: -.9 },
  goro: { n: 'Goro', r: 'Plantador de arroz', x: -416, z: 546, a: 1 }, ren: { n: 'Ren', r: 'Cortador de bambu', x: 426, z: 416, a: .8 }, nagi: { n: 'Nagi', r: 'Pescadora do lago', x: -96, z: 78, a: 1.5 }, unkai: { n: 'Monge Unkai', r: 'Varredor dos degraus', x: -606, z: 52, a: .5 }, okami: { n: 'Dona Hana', r: 'Dona da pousada', x: 705, z: 47, a: 0 }, jin: { n: 'Jin', r: 'Samurai sem senhor', x: -424, z: -422, a: -.6 }, yuki: { n: 'Yukiko', r: 'Guia da montanha', x: -92, z: -388, a: .9 }, ryo: { n: 'Velho Ryo', r: 'Faroleiro do dragão', x: 553, z: -458, a: .8 }, inari: { n: 'Senhora Inari', r: 'Anciã das raposas', x: 690, z: 609, a: 0 },
}; for (const k in KNPC) KNPC[k].x += KX;
// Acampamentos: [monstro, x, z, raio, quantos, nível]
export const KCAMPS = [];
{ const r = sorteio(90210), T = { ksak: ['karakasa', 'chochin', 'kitsu'], karr: ['kappa', 'karakasa', 'kamai'], kbam: ['kitsu', 'joro', 'kamai'], klag: ['kappa', 'chochin', 'onryo'], ktor: ['tengu', 'kitsu', 'oni'], kvul: ['wanyu', 'oni', 'kamai'], kjig: ['ashi', 'onryo', 'wanyu'], kyuk: ['yukio', 'tengu', 'oni'], kmar: ['kappa', 'oni', 'joro', 'tengu'] };
  for (let t = 0; t < 5000 && KCAMPS.length < 200; t++) { const a = r() * 6.283, d = Math.sqrt(r()) * 1010, u = K(a) * d, v = S(a) * d; if (Object.values(KP).some(p => hyp(u - p.x, v - p.z) < p.r + 24) || KCAMPS.some(c => hyp(c[1] - KX - u, c[2] - v) < 52) || hyp(u - 60, v - 60) < 140 || cam(u, v) < 8) continue; const w = pesos(u, v); let b = 0; for (let i = 1; i < 9; i++) if (w[i] > w[b]) b = i; const zn = BK[b], [l0, l1] = KB[zn].lv, L = T[zn], m = L[r() * L.length | 0]; KCAMPS.push([m, KX + u, v, 8 + r() * 5, 3 + (r() * 3 | 0), Math.round(l0 + (l1 - l0) * Math.min(1, Math.max(0, hyp(u, v - 850) / 1500 * .6 + r() * .5)))]); } }
export const KNODES = []; { const r = sorteio(616), NK = { ksak: 'erva', karr: 'fibra', kbam: 'fibra', klag: 'alga', ktor: 'erva', kvul: 'cristal', kjig: 'ferro', kyuk: 'gelo', kmar: 'cristal' }; for (let t = 0; t < 4000 && KNODES.length < 260; t++) { const a = r() * 6.283, d = Math.sqrt(r()) * 940, u = K(a) * d, v = S(a) * d; if (Object.values(KP).some(p => hyp(u - p.x, v - p.z) < p.r + 3) || cam(u, v) < 4 || rio(u, v) < 9 || hyp(u - 60, v - 60) < 145) continue; const w = pesos(u, v); let b = 0; for (let i = 1; i < 9; i++) if (w[i] > w[b]) b = i; KNODES.push({ x: KX + u, z: v, k: r() < .25 ? 'erva' : NK[BK[b]], kz: 1 }); } }
// Vigias da região (chefes de campo): [monstro, x, z, nível]
export const KBOSS = [['jorog', 440, 400, 42], ['nue', -650, -84, 54], ['gasha', -430, -440, 74], ['shuten', -640, -632, 80], ['yukih', 80, -520, 86], ['orochi', 636, -606, 96]].map(([k, x, z, l]) => [k, KX + x, z, l]);
export const kmar = (x, z) => KHG(x, z) < KW - .1;
