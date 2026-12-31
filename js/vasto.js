// Terras Vastas: o anel de quatro quilômetros em volta de Lumiar. Forma, biomas, reinos, estradas, rios, objetos e colisão, sem nada de tela.
// O centro fica em VX. Aqui dentro as contas usam u = x - VX e v = z, que são as MESMAS coordenadas do mapa antigo: por isso a travessia do portão é só somar VX.
import { noise, fbm, ss, sorteio } from './ruido.js';
const hyp = Math.hypot, S = Math.sin, K = Math.cos, fl = Math.floor;
export const VX = -3400, VR = 1945, VSPAN = 4096, VW = -1.05;
export const noVasto = x => x < -1000;
// ---------- portões do Véu ----------
// Cada um sai do fim de uma estrada antiga e corta a serra em linha reta. t: distância para o lado, r: distância do centro
export const PORTOES = [[-185, 185, 'Portão do Poente'], [0, -272, 'Portão do Norte'], [262, -14, 'Portão do Nascente']].map(([x, z, n]) => { const r = hyp(x, z); return { dx: x / r, dz: z / r, r0: r, n, y: 1.6 }; });
export const RG = 346; const gq = { t: 99, r: 0, g: null };
export function noPortao(u, v) { gq.t = 99; gq.g = null; for (const g of PORTOES) { const r = u * g.dx + v * g.dz; if (r < g.r0 - 6) continue; const t = u * g.dz - v * g.dx; if (Math.abs(t) < Math.abs(gq.t)) { gq.t = t; gq.r = r; gq.g = g; } } return gq; }
export const outroVasto = (x, z) => { const a = noVasto(x), q = noPortao(a ? x - VX : x, z); if (!q.g || Math.abs(q.t) > 12 || q.r > 420) return null; return a ? q.r < RG - 1.5 ? [-VX, 0] : null : q.r > RG + 1.5 ? [VX, 0] : null; };
// A simulação vem um passo atrás da tela: aceita o salto de quem está no corredor, dos dois lados
export const saltoVasto = (x, z, X) => { const a = noVasto(x), d = a ? -VX : VX; if (Math.abs(X - x - d) > 40) return null; const q = noPortao(a ? x - VX : x, z); return q.g && Math.abs(q.t) < 13 && q.r > 322 && q.r < 372 ? [d, 0] : null; };
// O corredor na serra, igual dos dois lados
export function cortaSerra(u, v, h) { const q = noPortao(u, v); if (!q.g || Math.abs(q.t) > 19) return h; const k = (1 - ss(6.5, 19, Math.abs(q.t))) * ss(q.g.r0 + 8, q.g.r0 + 30, q.r); return h + (q.g.y + (noise(u * .2, v * .2) - .5) * .5 - h) * k; }
// ---------- biomas ----------
// O primeiro é o deserto: manda em tudo o que não é de ninguém
export const WB = {
  wdes: { x: 0, z: 0, r: 0, n: 'Mar de Âmbar', lv: [74, 90], c: '#e6b765', g: 0 },
  wsav: { x: 0, z: 0, r: 590, n: 'Estepe da Serra', lv: [70, 80], c: '#b7a24a', g: .6 },
  wpla: { x: -1270, z: 420, r: 610, n: 'Planícies de Valdória', lv: [70, 82], c: '#7fae45', g: .95 },
  wgig: { x: -790, z: -520, r: 370, n: 'Bosque dos Gigantes', lv: [76, 86], c: '#4f8038', g: .9 },
  wsel: { x: -1180, z: -1120, r: 640, n: 'Floresta Proibida', lv: [82, 94], c: '#35622f', g: 1 },
  wvul: { x: 430, z: -1500, r: 610, n: 'Terras Devastadas', lv: [90, 100], c: '#4a3a3d', g: 0 },
  wfer: { x: 1350, z: -430, r: 470, n: 'Campos de Ferrugem', lv: [82, 94], c: '#a87848', g: .06 },
  wcan: { x: 1100, z: 170, r: 350, n: 'Cânion Vermelho', lv: [76, 88], c: '#c9683c', g: .03 },
  wsal: { x: 1390, z: 1290, r: 420, n: 'Salar dos Espelhos', lv: [80, 92], c: '#e9e4da', g: 0 },
  wfad: { x: -190, z: 1440, r: 570, n: 'Floresta das Fadas', lv: [82, 94], c: '#5fae72', g: 1 },
};
export const WBK = Object.keys(WB); const BL = WBK.map(k => WB[k]), W = new Float64Array(BL.length);
//            des sav pla gig sel vul fer can sal fad
const AMP = [.55, .8, .6, 1, 1.35, 1.1, .6, .7, .12, .9], ALT = [2.2, 3, 2.2, 3.6, 4.6, 5, 2.4, 3.4, 1.3, 2.8];
export function vpesos(u, v) {
  const j = (noise(u * .012 + 9, v * .012) - .5) * .3 + (noise(u * .07, v * .07 + 5) - .5) * .06; let m = 1, s = 0; W[0] = 1; for (let i = 1; i < BL.length; i++) { const b = BL[i], d = hyp(u - b.x, v - b.z) / b.r + (i & 1 ? j : -j); W[i] = d; if (d < m) m = d; }
  for (let i = 0; i < W.length; i++) { const w = 1 - (W[i] - m) * 8; W[i] = w > 0 ? w * w : 0; s += W[i]; } for (let i = 0; i < W.length; i++) W[i] /= s; return W;
}
export const bioma = (u, v) => { const w = vpesos(u, v); let b = 0; for (let i = 1; i < w.length; i++) if (w[i] > w[b]) b = i; return WBK[b]; };
// ---------- reinos, cidades e aldeias ----------
// e: estilo das casas. Reino tem muralha e anel de ruas; cidade é menor e aberta
export const WP = {
  xhum: { x: -1270, z: 330, r: 200, e: 'hum', rei: 1, n: 'Valdória, Reino dos Humanos', d: 'Capital das bandeiras', res: [[92, 78, 47], [-78, -62, 34]] },
  xste: { x: 1340, z: -330, r: 100, e: 'vap', rei: 1, n: 'Vaporália, Reino das Engrenagens', d: 'Cidade a vapor', res: [[0, -58, 24]] },
  xsel: { x: -1120, z: -1060, r: 100, e: 'sel', rei: 1, n: 'Garramata, Reino dos Selvagens', d: 'Povo de pelo e presa', res: [[0, -56, 24]] },
  xvul: { x: 330, z: -1480, r: 100, e: 'vul', rei: 1, n: 'Brasamorta, Reino dos Demônios', d: 'Cidadela da lava', res: [[0, -56, 25]] },
  xfad: { x: -150, z: 1440, r: 100, e: 'fad', rei: 1, n: 'Lumirela, Reino das Fadas', d: 'Corte dos cogumelos', res: [[0, -56, 24]] },
  xenc: { x: -480, z: 470, r: 46, e: 'hum', n: 'Encruza do Poente', d: 'Primeira parada' }, xped: { x: 40, z: -660, r: 46, e: 'ped', n: 'Pedra Alta', d: 'Vila de pedra' },
  xmir: { x: 730, z: -560, r: 50, e: 'des', n: 'Miragem', d: 'Cidade do oásis' }, xsaz: { x: 1200, z: 640, r: 50, e: 'des', n: 'Sal Dourado', d: 'Mercado do deserto' },
  xbai: { x: 420, z: 880, r: 48, e: 'hum', n: 'Baía Clara', d: 'Porto do golfo' }, xlua: { x: -830, z: 1020, r: 46, e: 'fad', n: 'Toca da Lua', d: 'Beira da mata encantada' },
  xnor: { x: -430, z: -1500, r: 44, e: 'ped', n: 'Posto Cinzento', d: 'Última vigia do norte' }, xfar: { x: -1740, z: -330, r: 42, e: 'ped', n: 'Farol do Fim', d: 'Onde a terra acaba' },
  xcru: { x: 1720, z: 200, r: 44, e: 'des', n: 'Cruzeiro do Sol', d: 'Caravanas do leste' }, xfun: { x: 1190, z: 1330, r: 44, e: 'des', n: 'Vale dos Espelhos', d: 'Catadores de sal' },
  xrai: { x: -560, z: -790, r: 42, e: 'sel', n: 'Raiz Funda', d: 'Casas entre raízes' }, xfor: { x: 1040, z: -1210, r: 44, e: 'vap', n: 'Última Fornalha', d: 'Mina de ferro e fuligem' }, xmoi: { x: -1500, z: 1080, r: 42, e: 'hum', n: 'Três Moinhos', d: 'Terra do pão' },
};
export const REINOS = Object.keys(WP).filter(k => WP[k].rei), CIDS = Object.keys(WP);
const NVILA = ['Poço Seco', 'Ventosa', 'Beira-Rio', 'Duas Luas', 'Pau Torto', 'Colina Mansa', 'Cisterna', 'Espinheiro', 'Pedra Partida', 'Água Rasa', 'Canto do Grilo', 'Cinco Fornos', 'Osso Branco', 'Lagoa Quieta', 'Trilha Velha', 'Capim Alto', 'Sombra Boa', 'Areal', 'Fim da Picada', 'Chaminé', 'Moita Azul', 'Barro Vermelho', 'Três Cruzes', 'Sereno'];
const ESTB = { wdes: 'des', wsav: 'hum', wpla: 'hum', wgig: 'sel', wsel: 'sel', wvul: 'vul', wfer: 'vap', wcan: 'des', wsal: 'des', wfad: 'fad' };
// ---------- estradas ----------
const PE = i => { const g = PORTOES[i]; return [g.dx * 500, g.dz * 500]; }, PG = i => { const g = PORTOES[i]; return [g.dx * 330, g.dz * 330]; };
const LIG = [[0, 'xenc'], [1, 'xped'], [2, 'xmir'], [2, 'xsaz'], ['xenc', 'xhum'], ['xenc', 'xlua'], ['xenc', 'xrai', [-560, 120], [-590, -300]], ['xlua', 'xfad'], ['xlua', 'xmoi'], ['xmoi', 'xhum'], ['xhum', 'xfar', [-1580, 60]], ['xfar', 'xsel', [-1560, -700]], ['xsel', 'xrai'], ['xsel', 'xnor'], ['xrai', 'xped'], ['xnor', 'xvul'], ['xped', 'xvul', [130, -1050]], ['xped', 'xmir'], ['xvul', 'xfor', [700, -1330]], ['xfor', 'xmir'], ['xfor', 'xste'], ['xmir', 'xste'], ['xste', 'xcru'], ['xcru', 'xsaz'], ['xsaz', 'xfun'], ['xfun', 'xbai', [820, 1180]], ['xbai', 'xfad'], ['xhum', 'xrai', [-1000, -200]]];
const curva = (a, b, amp, sd) => { let L = [a, b]; for (let n = 0; n < 5; n++) { const M = [L[0]]; for (let i = 0; i < L.length - 1; i++) { const [ax, az] = L[i], [bx, bz] = L[i + 1], dx = bx - ax, dz = bz - az, l = hyp(dx, dz); if (l > 34) { const k = (noise((ax + bx) * .011 + sd, (az + bz) * .011) - .5) * amp / (1 + n * .55); M.push([(ax + bx) / 2 - dz * k, (az + bz) / 2 + dx * k]); } M.push(L[i + 1]); } L = M; } return L; };
export const PT = [], TRILHA = []; const AV = {}; for (const k of CIDS) AV[k] = [];
const borda = (k, x, z) => { const p = WP[k], a = Math.atan2(x - p.x, z - p.z); let b = a; for (const q of AV[k]) if (Math.abs(Math.atan2(S(a - q), K(a - q))) < .62) b = q; if (b === a) AV[k].push(a); const R = p.r + 26; return [p.x + S(b) * R, p.z + K(b) * R]; };
for (const [a, b, ...m] of LIG) { const A = typeof a === 'number' ? PE(a) : null, B = WP[b], q0 = m[0] || [B.x, B.z], q1 = m[m.length - 1] || A || [WP[a].x, WP[a].z], ini = A || borda(a, ...q0), fim = borda(b, ...q1), P = [ini, ...m, fim]; let L = []; for (let i = 0; i < P.length - 1; i++) { const c = curva(P[i], P[i + 1], .62, 7 + PT.length); L.push(...(i ? c.slice(1) : c)); } PT.push(L); }
for (let i = 0; i < 3; i++) PT.push([PG(i), PE(i)]);
for (const k of CIDS) { const p = WP[k], n = p.rei ? k === 'xhum' ? 8 : 6 : 4; while (AV[k].length < n) { let b = 0, bd = -1; for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283; let d = 9; for (const q of AV[k]) d = Math.min(d, Math.abs(Math.atan2(S(a - q), K(a - q)))); if (d > bd) { bd = d; b = a; } } AV[k].push(b); p.nr = (p.nr || 0) + 1; } p.av = AV[k]; const N = p.av.length - (p.nr || 0); p.av.forEach((a, i) => PT.push([[p.x, p.z], [p.x + S(a) * (i < N ? p.r + 26 : p.r - 6), p.z + K(a) * (i < N ? p.r + 26 : p.r - 6)]])); p.saida = N; }
// ---------- águas ----------
const RIO = [[11, [-600, -1990], [-640, -1650], [-760, -1350], [-800, -1010], [-770, -640], [-700, -250], [-790, 100], [-760, 450], [-640, 760], [-560, 1100], [-540, 1500], [-660, 1990]], [9, [760, 640], [900, 860], [990, 1130], [900, 1420], [960, 1700], [1050, 1990]],
  [4.5, [-1500, -1520], [-1350, -1270], [-1300, -1000], [-1330, -700], [-1200, -420], [-980, -200], [-790, 100]], [4, [-560, 1250], [-360, 1290], [-330, 1560], [-100, 1650], [90, 1560], [200, 1720], [270, 1990]], [4.5, [-1790, 760], [-1560, 640], [-1350, 730], [-1100, 720], [-930, 600], [-760, 450]], [3.5, [-1650, 60], [-1560, -160], [-1380, -330], [-1200, -420]], [3.5, [-430, -900], [-380, -1100], [-500, -1300], [-740, -1390]], [3.5, [120, 760], [200, 1000], [140, 1200], [-20, 1230], [-120, 1290], [-330, 1390]]];
export const LAVA = [[6, [650, -1740], [580, -1590], [560, -1400], [440, -1270], [250, -1230], [60, -1300], [-90, -1290]], [5, [650, -1740], [790, -1610], [900, -1500], [930, -1380]], [4.5, [90, -1860], [130, -1680], [90, -1540], [-10, -1450], [-120, -1470]]];
for (const L of [...RIO, ...LAVA]) { const w = L.shift(), P = []; for (let i = 0; i < L.length - 1; i++) { const c = curva(L[i], L[i + 1], .7, 31); P.push(...(i ? c.slice(1) : c)); } L.length = 0; L.push(...P); L.w = w; }
export const RIOS = RIO, VULC = { x: 650, z: -1740, r: 270, h: 84 }, GOLFO = { x: 540, z: 480, r: 330 };
export const LAGOS = [[800, -650, 24], [1010, 60, 22], [1560, -780, 22], [640, -1000, 20], [1480, 860, 24], [560, -250, 20], [-1520, -820, 38], [-370, 1130, 30], [-1650, 60, 42], [-430, -900, 26], [120, 760, 24], [-980, 1330, 26], [1650, -80, 18], [-200, -1010, 18], [1000, 900, 0]].filter(l => l[2]);
const CE = 24, MC = (u, v) => (fl(u / CE) + 100) * 400 + fl(v / CE) + 100, celas = (L, E, f) => { const M = new Map(); for (const p of L) for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], e = f(p); for (let a = fl((Math.min(ax, bx) - E) / CE); a <= fl((Math.max(ax, bx) + E) / CE); a++) for (let b = fl((Math.min(az, bz) - E) / CE); b <= fl((Math.max(az, bz) + E) / CE); b++) { const k = (a + 100) * 400 + b + 100; if (!M.has(k)) M.set(k, []); M.get(k).push([ax, az, bx - ax, bz - az, e]); } } return M; };
const dist = (M, u, v, m) => { const L = M.get(MC(u, v)); if (L) for (let i = 0; i < L.length; i++) { const q = L[i], dx = q[2], dz = q[3]; let t = ((u - q[0]) * dx + (v - q[1]) * dz) / (dx * dx + dz * dz); t = t < 0 ? 0 : t > 1 ? 1 : t; const d = hyp(u - q[0] - dx * t, v - q[1] - dz * t) + q[4]; if (d < m) m = d; } return m; };
const MR = celas(RIO, 40, p => -p.w), ML = celas(LAVA, 40, p => -p.w);
// distância até a margem: negativo é dentro d'água
export const vrio = (u, v) => dist(MR, u + (noise(u * .04 + 3, v * .04) - .5) * 9, v + (noise(u * .04, v * .04 + 7) - .5) * 9, 30), vlava = (u, v) => dist(ML, u + (noise(u * .05 + 3, v * .05) - .5) * 6, v + (noise(u * .05, v * .05 + 7) - .5) * 6, 30);
// ---------- aldeias, casas soltas e segredos: sorteados uma vez, sempre iguais ----------
let MP = celas(PT, 26, () => 0); const cam0 = (u, v) => dist(MP, u, v, 26), lago = (u, v) => { let m = 60; for (const l of LAGOS) m = Math.min(m, hyp(u - l[0], v - l[1]) - l[2]); return m; };
const golfo = (u, v) => { const G = GOLFO, a = Math.atan2(v - G.z, u - G.x); let R = G.r + (noise(K(a) * 2.4 + 5, S(a) * 2.4 + 5) - .5) * 130 + (noise(u * .03, v * .03) - .5) * 26; return hyp(u - G.x, v - G.z) - R; };
export const ALDEIAS = [], SEGREDOS = [];
{ const r = sorteio(8123), longe = (u, v, d) => CIDS.every(k => hyp(u - WP[k].x, v - WP[k].z) > WP[k].r + d) && ALDEIAS.every(a => hyp(u - a.x, v - a.z) > d + 60), seco = (u, v, d) => vrio(u, v) > d && vlava(u, v) > d && lago(u, v) > d && golfo(u, v) > d + 8 && hyp(u - VULC.x, v - VULC.z) > VULC.r + d;
  const E = PT.slice(0, LIG.length); for (let t = 0; t < 4000 && ALDEIAS.length < NVILA.length; t++) { const p = E[r() * E.length | 0], i = r() * (p.length - 1) | 0, [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = r() < .5 ? 1 : -1, d = 26 + r() * 26, u = (ax + bx) / 2 - (bz - az) / L * d * s, v = (az + bz) / 2 + (bx - ax) / L * d * s, R = hyp(u, v); if (R < 500 || R > 1780 || !longe(u, v, 190) || !seco(u, v, 26) || cam0(u, v) < 21) continue; const w = { x: u, z: v, r: 21, e: ESTB[bioma(u, v)], n: NVILA[ALDEIAS.length], av: [Math.atan2((ax + bx) / 2 - u, (az + bz) / 2 - v)], al: 1 }; ALDEIAS.push(w); TRILHA.push([[u, v], [(ax + bx) / 2, (az + bz) / 2]]); }
  for (let t = 0; t < 6000 && SEGREDOS.length < 14; t++) { const p = E[r() * E.length | 0], i = r() * (p.length - 1) | 0, [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = r() < .5 ? 1 : -1, d = 95 + r() * 90, u = ax - (bz - az) / L * d * s, v = az + (bx - ax) / L * d * s, R = hyp(u, v); if (R < 520 || R > 1800 || !longe(u, v, 60) || !seco(u, v, 14) || cam0(u, v) < 25 || SEGREDOS.some(o => hyp(o.x - u, o.z - v) < 420)) continue; SEGREDOS.push({ x: u, z: v, i: SEGREDOS.length, b: bioma(u, v) }); const c = curva([ax, az], [u, v], 1.3, 90 + t); c.oculto = 1; TRILHA.push(c); }
}
MP = celas([...PT, ...TRILHA], 26, p => p.oculto ? 1.15 : 0);
export const LUGARES = [...CIDS.map(k => (WP[k].k = k, WP[k])), ...ALDEIAS.map((a, i) => (a.k = 'xv' + i, a))]; for (const a of ALDEIAS) WP[a.k] = a;
export const WSAFE = LUGARES.map(p => p.k), WLV = { ...Object.fromEntries(WBK.map(k => [k, WB[k].lv])), ...Object.fromEntries(WSAFE.map(k => [k, [1, 1]])), xare: [70, 100] };
// quem está perto de cada quadrado de 128 m
const G1 = 128, IX = new Map(), ik = (u, v) => (fl(u / G1) + 40) * 100 + fl(v / G1) + 40; const poeIX = (o, R) => { for (let a = fl((o.x - R) / G1); a <= fl((o.x + R) / G1); a++) for (let b = fl((o.z - R) / G1); b <= fl((o.z + R) / G1); b++) { const k = (a + 40) * 100 + b + 40; if (!IX.has(k)) IX.set(k, []); IX.get(k).push(o); } };
for (const p of LUGARES) poeIX(p, p.r * 1.55 + 26); for (const [x, z, r] of LAGOS) poeIX({ x, z, r, lago: 1 }, r + 50);
export const lugarEm = (u, v, m = 0) => { const L = IX.get(ik(u, v)); if (L) for (const p of L) if (!p.lago && hyp(u - p.x, v - p.z) < p.r + m) return p; return null; };
// distância até o caminho mais perto, com os anéis de rua dos reinos e a praça de cada lugar
const aneis = p => p.an ??= p.rei ? Array.from({ length: Math.floor((p.r - 34) / 32) + 1 }, (_, i) => 30 + i * 32).filter(r => r < p.r - 10) : [];
export const praca = p => p.rei ? p.r > 150 ? 22 : 17 : p.al ? 5 : 10;
export function vcam(u, v) { let m = dist(MP, u, v, 26); const p = lugarEm(u, v); if (p) { const d = hyp(u - p.x, v - p.z); m = Math.min(m, Math.max(0, d - praca(p))); for (const r of aneis(p)) m = Math.min(m, Math.abs(d - r)); if (p.k === 'xhum') { const a = hyp(u - p.x - 92, v - p.z - 78); m = Math.min(m, Math.max(0, a - 40)); } } return m; }
export const vpath = (x, z) => vcam(x - VX, z) + (noise(x * .35, z * .35) - .5) * 1.4;
// ---------- relevo ----------
const costa = (u, v) => { const a = Math.atan2(v, u); return 1880 + (noise(K(a) * 4 + 5, S(a) * 4 + 5) - .5) * 130 + (noise(K(a) * 13 + 2, S(a) * 13) - .5) * 50; };
const MESA = (u, v) => { const n = fbm(u * .0125 + 3, v * .0125 + 8); return ss(.5, .56, n) * 9 + ss(.6, .65, n) * 9 + ss(.7, .74, n) * 8; };
function cru(u, v) {
  const w = vpesos(u, v); let a = 0, b = 0; for (let i = 0; i < w.length; i++) { a += w[i] * AMP[i]; b += w[i] * ALT[i]; }
  let h = (fbm(u * .013 + 5, v * .013 + 2) - .42) * 15 * a + (fbm(u * .05, v * .05) - .45) * 2.4 * a + b; const d = w[0] + w[6] * .4 + w[7] * .5;
  if (d > .02) { const q = u * .0125 + v * .0055 + fbm(u * .005, v * .005) * 3.4, f = q - fl(q), D = (f < .64 ? ss(0, .64, f) : 1 - ss(.64, 1, f)); h += d * (D * 6.6 * (.35 + noise(u * .008 + 2, v * .008)) - 1.2); } // dunas: subida longa, descida curta
  if (w[7] > .02) h += w[7] * MESA(u, v); if (w[5] > .02) { const n = Math.abs(noise(u * .045, v * .045) - .5) * 2; h += w[5] * (1 - ss(0, .3, n)) * 5.5 * fbm(u * .02, v * .02); }
  return h;
}
const serra = (u, v) => 13 + fbm(u * .07, v * .07) * 26;
let antigo = null; export const liga = f => { antigo = f; }; // relevo do mapa antigo, para a serra bater dos dois lados
for (const p of LUGARES) { let s = 0; for (let i = 0; i < 12; i++) s += cru(p.x + S(i * .524) * p.r * .6, p.z + K(i * .524) * p.r * .6); p.y = Math.max(1.3, Math.min(7, s / 12)); }
export function VHG(x, z) { // chão, sem as pontes
  const u = x - VX, v = z, r = hyp(u, v); if (r > 1990) return -6;
  if (r < 386 && antigo) return antigo(u, v); let h = cru(u, v);
  const pd = dist(MP, u, v, 26); if (pd < 20) { const m = 1 - ss(2, 20, pd), q = cru(u + 9, v) + cru(u - 9, v) + cru(u, v + 9) + cru(u, v - 9); h += (Math.max(.6, q * .25) - h) * m * .88; }
  const L = IX.get(ik(u, v)); if (L) for (const p of L) { if (p.lago) { const d = hyp(u - p.x, v - p.z) + (noise(u * .09, v * .09) - .5) * 9; if (d < p.r + 26) { h += (.1 - h) * (1 - ss(p.r + 2, p.r + 26, d)); h -= 3.6 * (1 - ss(p.r - 9, p.r + 2, d)); } continue; } const d = hyp(u - p.x, v - p.z), R = p.r + (p.rei ? 10 : 4); if (d < R * 1.45) h = p.y + (h - p.y) * ss(R, R * 1.45, d); }
  const V = hyp(u - VULC.x, v - VULC.z); if (V < VULC.r) { const t = 1 - V / VULC.r; h += VULC.h * Math.pow(t, 1.5) * (1 + (noise(u * .05, v * .05) - .5) * .22); if (V < 52) h += (VULC.h * .62 - h) * (1 - ss(30, 52, V)); }
  const rd = vrio(u, v); if (rd < 20) { const q = 1 - ss(1, 20, rd); h += (.5 - h) * q * .92; if (rd < 1.5) h = Math.min(h, -3 * (1 - ss(-4.5, 1.5, rd)) + h * ss(-4.5, 1.5, rd)); }
  if (vlava(u, v) < 20 && V > 60) { const ld = vlava(u, v), q = 1 - ss(1, 16, ld); if (V > 120) h += (.7 - h) * q * .95; else h += (VULC.h * .3 - h) * 0; if (ld < 1 && V > 120) h = Math.min(h, -3 * (1 - ss(-2.6, 1, ld)) + h * ss(-2.6, 1, ld)); }
  const g = golfo(u, v); if (g < 46) { const f = ss(-14, 46, g); h = h * f + .4 * (1 - f); h = Math.min(h, h * ss(-12, 6, g) - 4.6 * (1 - ss(-12, 6, g))); }
  const c = costa(u, v); if (r > c - 70) { const f = 1 - ss(c - 52, c + 12, r); h = Math.min(h, h * f * f + 1.6 * f) * f - 5 * (1 - f); }
  if (r < 452) { const e = 1 - ss(392, 452, r), sea = ss(150, 260, (u * .74 + v * .673)) * ss(20, 80, u) * ss(-10, 60, v), H = serra(u, v) * (1 - sea) - 4.6 * sea; h = cortaSerra(u, v, h * (1 - e) + H * e); if (r < 400) { const k = ss(386, 400, r), a = antigo ? antigo(u, v) : h; h = a * (1 - k) + h * k; } }
  return h;
}
// ---------- pontes: onde a estrada cruza água ou lava ----------
export const PONTES = []; const gp = new Map();
export function VH(x, z) { let h = VHG(x, z); const L = gp.get(fl(x / 32) * 1000 + fl(z / 32)); if (L) for (const p of L) { const a = x - p.x, b = z - p.z, l = a * p.s + b * p.c, t = a * p.c - b * p.s; if (Math.abs(t) < p.w && Math.abs(l) < p.l) { const y = p.y0 + (p.y1 - p.y0) * (l / p.l * .5 + .5) + p.h * (1 - (l / p.l) ** 2); if (y > h) h = y; } } return h; }
for (const p of [...PT, ...TRILHA]) for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], L = hyp(bx - ax, bz - az), s = (bx - ax) / L, c = (bz - az) / L, mo = (u, v) => vrio(u, v) < .5 || vlava(u, v) < .3 || golfo(u, v) < 4; let a = null; for (let t = 0; t <= L; t += 1.5) { const m = mo(ax + s * t, az + c * t) && VHG(VX + ax + s * t, az + c * t) < -.4; if (m && a === null) a = t; if ((!m || t + 1.5 > L) && a !== null) { const m0 = a - 4, m1 = t + 4, l = (m1 - m0) / 2, k = (m0 + m1) / 2; if (l > 4.2) { const P = { x: VX + ax + s * k, z: az + c * k, s, c, l, w: p.oculto ? 1.5 : 3, h: Math.min(2.6, l * .13) }; P.y0 = Math.max(.2, VHG(P.x - s * l, P.z - c * l)); P.y1 = Math.max(.2, VHG(P.x + s * l, P.z + c * l)); P.f = vlava(P.x - VX, P.z) < 12 ? 1 : 0; const o = PONTES.find(q => hyp(q.x - P.x, q.z - P.z) < q.l + P.l && Math.abs(q.s * P.s + q.c * P.c) > .3); if (o) { /* a curva cai dentro d'água: estica a que já existe */ const pts = [[o.x - o.s * o.l, o.z - o.c * o.l], [o.x + o.s * o.l, o.z + o.c * o.l], [P.x - s * l, P.z - c * l], [P.x + s * l, P.z + c * l]]; let D = 0, A, B; for (const q of pts) for (const w of pts) { const d = hyp(q[0] - w[0], q[1] - w[1]); if (d > D) { D = d; A = q; B = w; } } Object.assign(o, { x: (A[0] + B[0]) / 2, z: (A[1] + B[1]) / 2, s: (B[0] - A[0]) / D, c: (B[1] - A[1]) / D, l: D / 2, h: Math.min(2.6, D * .065) }); o.y0 = Math.max(.2, VHG(A[0], A[1])); o.y1 = Math.max(.2, VHG(B[0], B[1])); } else PONTES.push(P); } a = null; } } }
for (const p of PONTES) for (let a = fl((p.x - p.l - 4) / 32); a <= fl((p.x + p.l + 4) / 32); a++) for (let b = fl((p.z - p.l - 4) / 32); b <= fl((p.z + p.l + 4) / 32); b++) { const k = a * 1000 + b; if (!gp.has(k)) gp.set(k, []); gp.get(k).push(p); }
const naPt = (x, z, m) => { const L = gp.get(fl(x / 32) * 1000 + fl(z / 32)); if (L) for (const p of L) { const a = x - p.x, b = z - p.z; if (Math.abs(a * p.c - b * p.s) < p.w + m && Math.abs(a * p.s + b * p.c) < p.l + m) return true; } return false; };
export function vzone(x, z) { const u = x - VX, p = lugarEm(u, z); return p && p.k === 'xhum' && hyp(x - ARENA.x, z - ARENA.z) < 27.6 ? 'xare' : p ? p.k : bioma(u, z); }
// ---------- objetos ----------
// fixos: construções. O mato nasce por quadrado de 64 m quando alguém chega perto, sempre igual, na sala e na tela
export const CEL = 64, chC = (x, z) => fl(x / CEL) * 1000 + fl(z / CEL); const GC = 6, FIX = [], fixC = new Map(), grid = new Map(), feito = new Map(), ch = (x, z) => fl(x / GC) * 1000 + fl(z / GC);
const prende = o => { if (!o.cr) return; const e = o.cr + 1; for (let i = fl((o.x - e) / GC); i <= fl((o.x + e) / GC); i++) for (let j = fl((o.z - e) / GC); j <= fl((o.z + e) / GC); j++) { const k = i * 1000 + j; let L = grid.get(k); if (!L) grid.set(k, L = []); L.push(o); } };
const bate = (x, z, d) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const L = grid.get((fl(x / GC) + a) * 1000 + fl(z / GC) + b); if (L) for (const o of L) if (hyp(o.x - x, o.z - z) < d + o.cr) return true; } return false; };
const bota = o => { FIX.push(o); const k = chC(o.x, o.z); if (!fixC.has(k)) fixC.set(k, []); fixC.get(k).push(o); prende(o); return o; };
export const fixos = () => (abre(), FIX);
// medidas das casas por estilo: [largura, fundo, altura]
export const CASAS = { hum: [[8, 7, 9], [9, 7.5, 11], [7, 7, 8], [10, 8, 9.5], [7.5, 8, 12]], ped: [[8, 7, 7.5], [9, 7, 8], [7, 7, 9]], des: [[8, 7.5, 6], [9, 8, 8], [7, 7, 7]], vap: [[8, 7.5, 10], [9, 8, 12], [7.5, 7, 9]], sel: [[7.5, 7.5, 7], [8, 8, 8], [7, 7, 9]], vul: [[8, 7.5, 9], [8.5, 8, 11], [7, 7, 8]], fad: [[7.5, 7.5, 8], [8, 8, 9], [7, 7, 7.5]] };
const colCasa = (o, w, d, h) => { const n = Math.max(1, Math.round(w / d * 1.5)), q = Math.min(w, d) / 2 + .2, s = S(o.a), k = K(o.a); for (let i = 0; i < n; i++) { const t = n < 2 ? 0 : (i / (n - 1) - .5) * (w - q * 1.3); bota({ k: '', x: o.x + k * t, z: o.z - s * t, cr: q, h }); } };
export const ARENA = { x: VX + WP.xhum.x + 92, z: WP.xhum.z + 78, r: 26 };
export const NPCP = {}; // lugar de cada pessoa com serviço, preenchido por vastogente.js
let pronta = 0;
export function abre() {
  if (pronta) return; pronta = 1; const r = sorteio(31337), G = Object.values(NPCP), livre = (x, z, d) => !bate(x, z, d) && !G.some(n => hyp(n.x - x, n.z - z) < d + 1.6);
  // o portão de cada saída
  for (const g of PORTOES) { const x = VX + g.dx * RG, z = g.dz * RG, a = Math.atan2(g.dx, g.dz); bota({ k: 'veu', x, z, a, s: 1, g: 1, cr: 0 }); for (const s of [-1, 1]) bota({ k: '', x: x + g.dz * 7.4 * s, z: z - g.dx * 7.4 * s, cr: 2, h: 14 }); }
  for (const p of LUGARES) {
    const X = VX + p.x, Z = p.z, E = CASAS[p.e], pr = praca(p), noRes = (u, v, m) => (p.res || []).some(([a, b, q]) => hyp(u - a, v - b) < q + m), rua = (u, v) => { let m = 99; for (const a of p.av) { const l = u * S(a) + v * K(a); if (l > 0) m = Math.min(m, Math.abs(u * K(a) - v * S(a))); } return m; };
    if (p.al) { bota({ k: 'poco', x: X, z: Z, a: r() * 6, s: 1, cr: 1.4, h: 3 }); const n = 5 + (r() * 3 | 0); for (let i = 0; i < n; i++) { const a = p.av[0] + .75 + i * (4.8 / (n - 1)), d = 12.5 + r() * 4, v = r() * E.length | 0, [w, dd, h] = E[v], x = X + S(a) * d, z = Z + K(a) * d; if (!livre(x, z, 4.4) || vcam(x - VX, z) < 4.6) continue; const o = bota({ k: 'casa_' + p.e + v, x, z, a: a + Math.PI, s: 1, cr: 0, w, d: dd, casa: p.k }); colCasa(o, w, dd, h); } for (let i = 0; i < 9; i++) { const a = r() * 6.283, d = 7 + r() * 13, x = X + S(a) * d, z = Z + K(a) * d; if (livre(x, z, 1.4) && vcam(x - VX, z) > 2.6) bota({ k: ['caixas', 'poste_' + p.e, 'cerca', 'carroca'][i % 4], x, z, a: r() * 6.283, s: 1, cr: i % 4 === 3 ? 1.3 : i % 4 === 1 ? .3 : .8, luz: i % 4 === 1 }); } continue; }
    // peça principal: castelo, torre-relógio, fortaleza de osso, cidadela, árvore-palácio
    if (p.rei) { const M = p.k === 'xhum' ? [['castelo_hum', -78, -62, 21, 40]] : [['castelo_' + p.e, 0, -58, p.e === 'fad' ? 12 : 13, 38]]; for (const [k, a, b, cr, h] of M) { const an = p.k === 'xhum' ? Math.atan2(78, 62) : 0; bota({ k, x: X + a, z: Z + b, a: an, s: 1, cr, h, g: 1 }); } bota({ k: 'heroi_' + p.e, x: X, z: Z, a: 0, s: p.k === 'xhum' ? 1.35 : 1, cr: p.k === 'xhum' ? 3.4 : 2.6, h: 9, g: 1 }); }
    else bota({ k: 'fonte_' + (p.e === 'ped' ? 'hum' : p.e), x: X, z: Z, a: 0, s: 1, cr: 2.5, h: 4 });
    // muralha
    if (p.rei) { const R = p.r - 1, n = Math.round(6.283 * R / 8), out = p.av.slice(0, p.saida); for (let i = 0; i < n; i++) { const a = i / n * 6.283, d = Math.min(...out.map(q => Math.abs(Math.atan2(S(a - q), K(a - q))) * R)); if (d < 8.4) continue; const x = X + S(a) * R, z = Z + K(a) * R; bota({ k: 'muro_' + p.e, x, z, a, s: 1, cr: 0, g: 2 }); for (const s of [-1, 0, 1]) bota({ k: '', x: x + K(a) * 2.7 * s, z: z - S(a) * 2.7 * s, cr: 1.5, h: 7 }); } for (const a of out) { bota({ k: 'porta_' + p.e, x: X + S(a) * R, z: Z + K(a) * R, a, s: 1, cr: 0, g: 1 }); for (const s of [-1, 1]) bota({ k: '', x: X + S(a) * R + K(a) * 6.6 * s, z: Z + K(a) * R - S(a) * 6.6 * s, cr: 2.3, h: 12 }); } }
    // arena dos humanos: arquibancada redonda, quatro entradas e muretas para se proteger
    if (p.k === 'xhum') { bota({ k: 'arena', x: ARENA.x, z: ARENA.z, a: 0, s: 1, cr: 0, g: 1 }); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, q = a % 1.5708; if (q < .1 || q > 1.47) continue; for (const R of [29.5, 33.5]) bota({ k: '', x: ARENA.x + S(a) * R, z: ARENA.z + K(a) * R, cr: 2, h: 9 }); } for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39, R = i % 2 ? 17 : 10.5; bota({ k: i % 2 ? 'mureta' : 'pilar', x: ARENA.x + S(a) * R, z: ARENA.z + K(a) * R, a, s: 1, cr: i % 2 ? 0 : 1.15, h: 4 }); if (i % 2) for (const s of [-1, 0, 1]) bota({ k: '', x: ARENA.x + S(a) * R + K(a) * 1.5 * s, z: ARENA.z + K(a) * R - S(a) * 1.5 * s, cr: .8, h: 1.6 }); } }
    // casas em volta, de frente para a rua mais perto
    const an = aneis(p), RR = p.rei ? an.flatMap(q => [q - 9.2, q + 9.2]).filter(q => q > pr + 5 && q < p.r - 9) : [pr + 8, pr + 23].filter(q => q < p.r - 4);
    for (const R of RR) { const n = Math.floor(6.283 * R / 11.4), f = r() * 6.283; for (let i = 0; i < n; i++) { const a = f + i / n * 6.283, u = S(a) * R, v = K(a) * R, q = r() * E.length | 0, [w, dd, h] = E[q], rr = rua(u, v); if (rr < 7.6 || noRes(u, v, 6) || r() < .06) continue; let g = p.rei ? (an.some(z => Math.abs(z - R - 9.2) < .1) ? a : a + Math.PI) : a + Math.PI; if (rr < 13) { let bm = 99, bg = g; for (const t of p.av) { const l = u * S(t) + v * K(t), o = u * K(t) - v * S(t); if (l > 0 && Math.abs(o) < bm) { bm = Math.abs(o); bg = t + (o > 0 ? -1 : 1) * Math.PI / 2; } } g = bg; } const x = X + u, z = Z + v; if (!livre(x, z, Math.max(w, dd) / 2 + .7)) continue; const o = bota({ k: 'casa_' + p.e + q, x, z, a: g, s: 1, cr: 0, w, d: dd, casa: p.k }); colCasa(o, w, dd, h); } }
    // feira na praça, postes nas ruas, caixas e carroças
    const nb = p.rei ? p.r > 150 ? 12 : 8 : 4; for (let i = 0; i < nb; i++) { const a = (i + .5) / nb * 6.283, R = pr - 1.5; if (rua(S(a) * R, K(a) * R) < 4.4 || !livre(X + S(a) * R, Z + K(a) * R, 1.8)) continue; bota({ k: 'feira' + i % 4, x: X + S(a) * R, z: Z + K(a) * R, a: a + Math.PI, s: 1, cr: 1.6, h: 3 }); }
    for (const a of p.av) for (let d = pr + 4, e = 1; d < p.r - 5; d += 15, e = -e) { const x = X + S(a) * d + K(a) * 4.3 * e, z = Z + K(a) * d - S(a) * 4.3 * e; if (livre(x, z, .5) && !noRes(x - X, z - Z, 1)) bota({ k: 'poste_' + p.e, x, z, a: a + (e > 0 ? -1 : 1) * 1.5708, s: 1, cr: .3, h: 4, luz: 1 }); }
    for (let i = 0, n = p.rei ? p.r * .75 : 22; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (p.r - 6), x = X + S(a) * d, z = Z + K(a) * d, k = ['caixas', 'barris', 'vaso_' + p.e, 'carroca', 'banco'][r() * 5 | 0]; if (vcam(x - VX, z) < 3.6 || noRes(S(a) * d, K(a) * d, 2) || !livre(x, z, 1.5)) continue; bota({ k, x, z, a: r() * 6.283, s: 1, cr: k === 'carroca' ? 1.3 : .75 }); }
  }
  // barcos e cais da Baía Clara, moinhos, farol
  { const p = WP.xmoi; for (let i = 0; i < 3; i++) { const a = [.5, 2.4, 4.4][i], x = VX + p.x + S(a) * 62, z = p.z + K(a) * 62; if (vcam(x - VX, z) > 5 && livre(x, z, 3)) bota({ k: 'moinhog', x, z, a: a + Math.PI, s: 1, cr: 3.2, h: 15, g: 1 }); } const f = WP.xfar; bota({ k: 'farolg', x: VX + f.x - 58, z: f.z - 10, a: 0, s: 1, cr: 4, h: 34, g: 1 }); }
  // segredos: um altar escondido no fim de cada trilha
  for (const s of SEGREDOS) bota({ k: 'segredo', x: VX + s.x, z: s.z, a: r() * 6.283, s: 1, cr: 1.6, h: 3, g: 1 });
  // esculturas espalhadas pelo mundo e casas sozinhas no meio do nada
  const ES = { wdes: ['e_rosto', 'e_mao', 'e_obel', 'e_osso'], wsav: ['e_guarda', 'e_obel', 'e_anel'], wpla: ['e_guarda', 'e_dama', 'e_anel'], wgig: ['e_rosto', 'e_guarda', 'e_fera'], wsel: ['e_fera', 'e_rosto', 'e_totem'], wvul: ['e_demo', 'e_mao', 'e_demo'], wfer: ['e_auto', 'e_mao', 'e_auto'], wcan: ['e_rosto', 'e_obel', 'e_osso'], wsal: ['e_mao', 'e_anel', 'e_dama'], wfad: ['e_dama', 'e_fera', 'e_anel'] }, CR = { e_rosto: 4, e_mao: 2.6, e_obel: 1.6, e_osso: 0, e_guarda: 2.4, e_anel: 0, e_dama: 2.2, e_fera: 2.8, e_totem: 1.4, e_demo: 4.4, e_auto: 3.6 }, seco = (u, v, d) => vrio(u, v) > d && vlava(u, v) > d && golfo(u, v) > d && hyp(u - VULC.x, v - VULC.z) > 250 && VHG(VX + u, v) > .3, L = [];
  for (let t = 0; t < 5000 && L.length < 120; t++) { const a = r() * 6.283, d = 480 + Math.sqrt(r()) * 1330, u = K(a) * d, v = S(a) * d, b = bioma(u, v), pd = vcam(u, v); if (d > 1810 || pd < 7 || lugarEm(u, v, 16) || !seco(u, v, 9) || L.some(o => hyp(o.x - u, o.z - v) < 125) || SEGREDOS.some(o => hyp(o.x - u, o.z - v) < 24)) continue; const Q = ES[b], k = Q[r() * Q.length | 0], s = .8 + r() * .7; L.push({ x: u, z: v }); bota({ k, x: VX + u, z: v, a: r() * 6.283, s, cr: CR[k] * s, h: 9 * s, g: 1 }); if (k === 'e_anel') { const o = FIX[FIX.length - 1]; for (const e of [-1, 1]) bota({ k: '', x: o.x + K(o.a) * 3.4 * s * e, z: o.z - S(o.a) * 3.4 * s * e, cr: .9 * s, h: 7 }); } }
  for (let t = 0, n = 0; t < 4000 && n < 46; t++) { const a = r() * 6.283, d = 480 + Math.sqrt(r()) * 1300, u = K(a) * d, v = S(a) * d, pd = vcam(u, v), b = bioma(u, v); if (d > 1780 || pd < 9 || pd > 25 || lugarEm(u, v, 70) || !seco(u, v, 12) || !livre(VX + u, v, 9)) continue; const e = ESTB[b], q = r() * CASAS[e].length | 0, [w, dd, h] = CASAS[e][q], g = r() * 6.283, o = bota({ k: 'casa_' + e + q, x: VX + u, z: v, a: g, s: 1, cr: 0, w, d: dd, so: 1 }); colCasa(o, w, dd, h); for (let i = 0; i < 4; i++) { const x = o.x + S(g + i * 1.3) * 7.5, z = o.z + K(g + i * 1.3) * 7.5; if (livre(x, z, 1)) bota({ k: ['caixas', 'poste_' + e, 'cerca', 'barris'][i], x, z, a: r() * 6, s: 1, cr: i === 1 ? .3 : .8, luz: i === 1 }); } n++; }
  enfeita();
}
// enfeite das praças, como na vila antiga: cordões de bandeirinhas e canteiros. Vem por último e não tranca passagem nem muda o resto de lugar
function enfeita() { const G = Object.values(NPCP); for (const p of LUGARES) { if (p.al) continue; const X = VX + p.x, Z = p.z, pr = praca(p), rua = (u, v) => { let m = 99; for (const a of p.av) { const l = u * S(a) + v * K(a); if (l > 0) m = Math.min(m, Math.abs(u * K(a) - v * S(a))); } return m; }, vago = (x, z, d) => !bate(x, z, d) && !G.some(n => hyp(n.x - x, n.z - z) < d + 1.4);
  const R = pr - 4.6, n = Math.max(4, fl(6.283 * R / 10.4)); if (R > 5) for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.283, u = S(a) * R, v = K(a) * R; if ([-1, 1].some(s => rua(u + K(a) * 4.7 * s, v - S(a) * 4.7 * s) < 1.8 || !vago(X + u + K(a) * 4.7 * s, Z + v - S(a) * 4.7 * s, .3))) continue; bota({ k: 'festao_' + p.e, x: X + u, z: Z + v, a, s: 1, cr: 0 }); }
  for (const [q, m] of [[p.rei ? 6.4 : 4.6, 8], [pr + 1.6, p.rei ? 26 : 14]]) for (let i = 0; i < m; i++) { const a = (i + .25) / m * 6.283, u = S(a) * q, v = K(a) * q; if (rua(u, v) < 3 || !vago(X + u, Z + v, 1.1)) continue; bota({ k: 'canteiro_' + p.e, x: X + u, z: Z + v, a, s: 1, cr: 0 }); } } }
// mato de cada bioma: [tipo, quanto]; DEN: quanto do quadrado enche
const MIX = { wdes: [['cac', 3], ['cacr', 3], ['sec', 1.4], ['pedd', 3], ['oss', .5], ['cap', 4]], wsav: [['car', 1.6], ['sec', 1], ['ped', 2.4], ['arb', 3], ['cap', 4]], wpla: [['car', 5], ['cer', 1.4], ['arb', 3.4], ['ped', 1.2], ['flo', 2.4]], wgig: [['gig', 4], ['pin', 4], ['arb', 3], ['ped', 1.6], ['sam', 4]], wsel: [['gig', 3.2], ['cip', 6], ['pin', 2], ['sam', 7], ['ped', 1.4], ['tot', .25], ['arb', 2]], wvul: [['bas', 6], ['obs', 3], ['que', 3], ['pedl', 4]], wfer: [['suc', 3], ['tub', 1.3], ['sec', 1.4], ['pedd', 2.6], ['cacr', 1.4]], wcan: [['pil', 1.6], ['cac', 2.6], ['pedv', 4.4], ['cacr', 1.6], ['sec', .8]], wsal: [['cri', 4], ['pedd', 1], ['oss', .4]], wfad: [['cogg', 3.4], ['cogb', 2.8], ['cogp', 4], ['fad', 4.6], ['flg', 2.6], ['sam', 3], ['flo', 3]] };
const DEN = { wdes: 13, wsav: 22, wpla: 26, wgig: 50, wsel: 74, wvul: 40, wfer: 20, wcan: 24, wsal: 12, wfad: 64 }, CRR = { cac: .5, cacr: .5, sec: .4, pedd: .9, ped: .9, pedl: .9, pedv: 1, oss: 0, cap: 0, car: .55, cer: .5, arb: 0, flo: 0, gig: 1.5, pin: .5, sam: 0, cip: .8, tot: .8, bas: .9, obs: .8, que: .4, suc: 1.1, tub: .8, pil: 2.2, cri: .8, cogg: .75, cogb: .65, cogp: 0, fad: .55, flg: .3, pal: .35 };
const ESC = { gig: r => 1.5 + r() * 1.1, cip: r => 1 + r() * .7, cogg: r => 1 + r() * 1.3, cogb: r => .9 + r() * 1.2, pil: r => .8 + r() * .9, bas: r => .7 + r() * 1.1, obs: r => .6 + r() * .9, pin: r => 1.1 + r() * .9, car: r => 1.1 + r() * .7, fad: r => 1.1 + r() * .7 }, PEDR = /^ped/;
const semente = (i, j) => (Math.imul(i + 5000, 73856093) ^ Math.imul(j + 5000, 19349663)) | 0;
export function mato(i, j) { // objetos do quadrado (i, j); a colisão entra na grade junto
  const id = i * 1000 + j; let L = feito.get(id); if (L) return L; if (!pronta) abre(); feito.set(id, L = []); const x0 = i * CEL, z0 = j * CEL, r = sorteio(semente(i, j)), cu = x0 + 32 - VX, cv = z0 + 32, cr0 = hyp(cu, cv); if (cr0 < 345 || cr0 > 1960) return L;
  const GP = Object.values(NPCP).filter(n => n.x > x0 - 5 && n.x < x0 + CEL + 5 && n.z > z0 - 5 && n.z < z0 + CEL + 5); // gente e pontos de missão daqui
  const MX = 74; for (let t = 0; t < MX; t++) {
    const x = x0 + r() * CEL, z = z0 + r() * CEL, q = r(), e = r(), g = r(), s0 = r(), u = x - VX, R = hyp(u, z); if (R < 392 || R > 1900) continue; const b = bioma(u, z), mata = fbm(x * .018, z * .018); if (q > DEN[b] / MX * (mata > .5 ? 1.45 : mata > .38 ? .85 : .3)) continue;
    const pd = vcam(u, z); if (pd < 3.6 || lugarEm(u, z, 5)) continue; const la = lago(u, z), rd = vrio(u, z); if (rd < 1.4 || la < 1.2 || vlava(u, z) < 2.4 || naPt(x, z, 2)) continue; const h = VHG(x, z); if (h < VW + .8 || h > 46) continue;
    const M = MIX[b]; let n = e * M.reduce((s, m) => s + m[1], 0), k = M[0][0]; for (const [a, p] of M) if ((n -= p) < 0) { k = a; break; } if ((b === 'wdes' || b === 'wfer' || b === 'wcan') && (la < 16 || rd < 9)) k = 'pal'; const s = ESC[k] ? ESC[k](() => s0) : PEDR.test(k) ? .5 + s0 * s0 * 2 : .85 + s0 * .6, cr = (CRR[k] || 0) * s; if (pd < cr + 2.6 + (k === 'gig' ? 2 : 0) || GP.some(n => hyp(n.x - x, n.z - z) < cr + 1.6)) continue; if (bate(x, z, cr ? cr + (k === 'gig' ? 3 : 1.5) : .3)) continue;
    const o = { k, x, z, y: h, a: g * 6.283, s, cr, h: k === 'gig' ? 16 : 0 }; L.push(o); prende(o);
  } // palmeiras em volta dos oásis
  for (const [lx, lz, lr] of LAGOS) if (hyp(lx - cu, lz - cv) < lr + 60 && bioma(lx, lz) !== 'wsel') for (let t = 0; t < 26; t++) { const a = r() * 6.283, d = lr + 4 + r() * 12, x = VX + lx + S(a) * d, z = lz + K(a) * d; if (fl(x / CEL) !== i || fl(z / CEL) !== j || vcam(x - VX, z) < 3 || lugarEm(x - VX, z, 3) || bate(x, z, 1.4)) continue; const h = VHG(x, z); if (h < VW + .7) continue; const b = bioma(lx, lz), o = { k: b === 'wfad' ? 'cogb' : b === 'wpla' || b === 'wgig' ? 'cer' : 'pal', x, z, y: h, a: r() * 6.283, s: .9 + r() * .6, cr: .4 }; L.push(o); prende(o); }
  return L;
}
const garante = (x, z) => { const i = fl(x / CEL), j = fl(z / CEL), a = x - i * CEL, b = z - j * CEL; mato(i, j); if (a < 8) mato(i - 1, j); if (a > CEL - 8) mato(i + 1, j); if (b < 8) mato(i, j - 1); if (b > CEL - 8) mato(i, j + 1); };
export const noQuadro = (i, j) => { mato(i, j); return fixC.get(i * 1000 + j) || []; };
export const vperto = (x, z) => { garante(x, z); return grid.get(ch(x, z)) || []; };
export const vblocked = (x, z, d) => { garante(x, z); return bate(x, z, d); };
const limita = (p, voa) => { const u = p.x - VX, r = hyp(u, p.z); if (r < 404) { const q = noPortao(u, p.z), g = q.g; if (g && Math.abs(q.t) < 10) { const m = 5.6, t = Math.max(-m, Math.min(m, q.t)), rr = Math.max(338, q.r); if (rr !== q.r || t !== q.t) { p.x = VX + g.dx * rr + g.dz * t; p.z = g.dz * rr - g.dx * t; } } else { const k = 404 / (r || 1); p.x = VX + u * k; p.z *= k; } } else if (r > VR) { p.x = VX + u * VR / r; p.z *= VR / r; } return p; };
export function vsolve(p, r = .4) {
  garante(p.x, p.z); for (let it = 0; it < 2; it++) { const L = grid.get(ch(p.x, p.z)); if (L) for (const o of L) { const dx = p.x - o.x, dz = p.z - o.z, d = hyp(dx, dz), m = o.cr + r; if (d < m) { const k = d > 1e-3 ? m / d : 1; p.x = o.x + (d > 1e-3 ? dx : m) * k; p.z = o.z + dz * k; } } }
  for (let i = 0; i < 8 && VH(p.x, p.z) < VW - .35; i++) { let dx = VH(p.x + .9, p.z) - VH(p.x - .9, p.z), dz = VH(p.x, p.z + .9) - VH(p.x, p.z - .9); if (hyp(dx, dz) < .02) { dx = GOLFO.x + VX - p.x; dz = GOLFO.z - p.z; if (hyp(p.x - VX, p.z) < 1700) { dx = -dx; dz = -dz; } else { dx = VX - p.x; dz = -p.z; } } const q = hyp(dx, dz) || 1; p.x += dx / q * .5; p.z += dz / q * .5; }
  return limita(p);
}
export const vvoo = p => limita(p, 1);
export const vteto = (x, z) => { let m = 0; for (const o of vperto(x, z)) { const a = o.h || 0; if (a > m && hyp(o.x - x, o.z - z) < o.cr + 2.6) m = a; } return m; };
export const vmar = (x, z) => VHG(x, z) < VW - .1;
// ---------- marcos de viagem ----------
export const VWAYS = CIDS.map(k => { const p = WP[k], a = p.av[0] + .5, d = praca(p) - 4; return { x: VX + p.x + S(a) * d, z: p.z + K(a) * d, n: p.n.split(',')[0], vz: 1 }; });
