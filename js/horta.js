// A horta de cada um: onde ficam canteiros, galão e postes, a rede de mangueiras e a rega sozinha. Só regra, sem tela.
// v.ho = { g: tem galão, b: lugar do galão, a: litros de água, p: postes no chão, e: postes guardados, c: lugar dos canteiros, t: até quando a rega foi contada }
// r: reputação com a Vó Benta · w: lugar do moinho · j: javalis na esteira · o: robô { b: carga, s: 4 compartimentos [adubo, quantos], l: ligado, t: até quando foi contado, a: [canteiro, adubo, hora em que termina] }
// Canteiro é [u, v] ou [u, v, tamanho]. Lugar é sempre [u, v]: metros a partir do meio da horta.
import { AAREAS, ANPC, CANT, MESA, BAUV, BAUH, SEMT, NADT, semDe, agora, plantas, tempoP, estadoC, aduboOk } from './abismo.js';
const A = AAREAS.horta, hyp = Math.hypot, meio = n => Math.round(n * 2) / 2;
// GAL: litros que cabem · ALC: mangueira mais longa · JATO: até onde o poste molha · NPOSTE: limite
export const GAL = 300, ALC = 8, JATO = 5, NPOSTE = 18, AGUA = [0, 5, 7, 10, 16, 22];
export const litros = k => AGUA[semDe(k).t], litrosQ = q => { const L = plantas(q); return L.length < 2 ? litros(q[0]) : Math.ceil(L.reduce((a, k) => a + litros(k), 0) * .75); }; // plantas juntas dividem a água
// Preços. Água e adubo acompanham o nível, para nunca virar troco
const porNv = (g, lv) => g * (1 + lv * .04);
export const pGalao = 5000, pPoste = n => 600 + n * 300, pAgua = (l, lv) => Math.ceil(porNv(6, lv) * l), pAdubo = (g, lv) => Math.round(porNv(g, lv) / 5) * 5;
// ---------- reputação com a Vó Benta ----------
// Sobe colhendo e adubando. Cada nível abre coisas na loja; quem já tinha comprado continua com tudo
export const REP = [[0, 'Cara nova'], [40, 'Vizinho'], [120, 'Ajudante'], [260, 'Jardineiro'], [480, 'Mão verde'], [800, 'Mestre da horta'], [1250, 'Guardião do Último Sol'], [1900, 'Da família']];
export const repDe = ho => { let n = 0; while (n < REP.length - 1 && (ho.r || 0) >= REP[n + 1][0]) n++; return n + 1; }, repColhe = k => 1 + semDe(k).t * 2;
export const ABRE = { galao: 1, adOsso: 1, adMuda: 1, adMel: 2, adHumus: 2, adFerm: 3, adOuro: 4, adCinza: 4, adOrva: 5, robo: 5, moinho: 6, javali: 6 };
export const maxPoste = n => [0, 4, 6, 8, 10, 12, 15, NPOSTE][Math.min(7, n)], maxCant = (s, n) => s === 1 ? [0, 0, 1, 2, 2, 3, 4, 5, 5][n] : [0, 0, 0, 0, 1, 1, 2, 3, 4][n], maxJav = n => n < 6 ? 0 : n === 6 ? 2 : NJAV;
export const MAXC = [0, 5, 4]; // quantos canteiros médios e grandes cabem na conta de cada um
export const nCant = (ho, s) => ho.c.filter(q => (q[2] | 0) === s).length, desc = (g, ho) => repDe(ho) > 7 ? Math.ceil(g * .9) : g; // no último nível, 10% a menos em tudo
// ---------- robô, moinho e javalis ----------
export const CARGA = 4000, GASTA = 160, GERA = 2, PASSO = 3, NFENDA = 4, CABE = 30, NJAV = 4; // carga cheia, quanto gasta cada adubo, carga por segundo de cada javali, segundos por adubo
export const pCant = (s, n) => s === 1 ? 8000 + n * 7000 : 32000 + n * 28000, pRobo = 25000, pMoinho = 45000, pJav = n => [4000, 8000, 14000, 22000][n], pCarga = (ho, lv) => Math.max(5, Math.ceil(porNv(600, lv) * (CARGA - ho.o.b) / CARGA / 5) * 5);
export const geraS = ho => ho.w ? ho.j * GERA : 0, cargaDe = (ho, t = agora()) => ho.o ? Math.min(CARGA, ho.o.b + geraS(ho) * Math.max(0, t - ho.o.t)) : 0;
export const posto = ho => ho.w ? [ho.w[0] + 2.5, ho.w[1] + 2.6] : [-8.5, 15]; // de onde o robô sai
const C0 = CANT.map(c => [c.x - A.x, c.z - A.z]), B0 = [-13.5, -.5];
const par = (q, d) => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1]) && Math.abs(q[0]) < 40 && Math.abs(q[1]) < 40 ? [meio(q[0]), meio(q[1])] : d && [...d];
export const nPostes = ho => ho.p.length + ho.e;
// ---------- onde cada peça cabe ----------
export const LCS = [2.05, 2.9, 4.1], lcDe = q => LCS[q && q[2] | 0]; const RAIO = { g: 1.05, p: .35, w: 4.3 };
const FIXO = [[MESA, 2.3, 'a Mesa da Seiva'], [BAUV, 1.5, 'o Baú da Colheita'], [BAUH, 1.2, 'o baú da fazenda'], [ANPC.benta, 1.3, 'a Vó Benta']].map(([o, r, n]) => [o.x - A.x, o.z - A.z, r, n]);
const dentro = (u, v, m) => A.sh.some(s => s.length === 3 && hyp(u - s[0], v - s[1]) < s[2] - m);
// Distância de um ponto até a borda da peça: canteiro é quadrado, o resto é redondo
const ate = (k, u, v, x, z, L) => k === 'c' ? hyp(Math.max(0, Math.abs(x - u) - L), Math.max(0, Math.abs(z - v) - L)) : hyp(x - u, z - v) - RAIO[k];
export const pecasH = ho => [...ho.c.map((q, i) => ['c', i, ...q]), ...(ho.g ? [['g', 0, ...ho.b]] : []), ...(ho.w ? [['w', 0, ...ho.w]] : []), ...ho.p.map((q, i) => ['p', i, ...q])];
// Devolve o motivo de não caber, ou ''. obs: pedras e árvores da horta, em metros do mundo
export function porqueNaoH(ho, k, i, u, v, obs = [], s = 0) { // s: tamanho de um canteiro que ainda não está no chão
  const LC = k === 'c' ? LCS[ho.c[i] ? ho.c[i][2] | 0 : s] : 0;
  const cantos = k === 'c' ? [[-LC, -LC], [LC, -LC], [-LC, LC], [LC, LC]].map(([a, b]) => [u + a, v + b]) : [[u, v]];
  if (!cantos.every(([a, b]) => dentro(a, b, k === 'c' ? .5 : RAIO[k] + .6))) return 'Fora da horta.';
  if (hyp(u - A.ent[0], v - A.ent[1]) < 5) return 'Deixe a porteira livre.';
  for (const [x, z, r, n] of FIXO) if (ate(k, u, v, x, z, LC) < r) return `Muito perto de ${n[0] === 'a' ? 'a' + n.slice(1) : n}.`.replace('de a ', 'da ').replace('de o ', 'do ');
  for (const [q, j, x, z, t] of pecasH(ho)) { if (q === k && j === i) continue; const L = LCS[t | 0], d = k === 'c' && q === 'c' ? Math.max(Math.abs(x - u), Math.abs(z - v)) - LC - L : k === 'c' ? ate('c', u, v, x, z, LC) - RAIO[q] : ate(q, x, z, u, v, L) - RAIO[k]; if (d < -.01) return { c: 'Tem um canteiro aí.', w: 'O moinho está aí.', g: 'O galão está aí.', p: 'Já tem um poste aí.' }[q]; }
  for (const o of obs) if (o.cr && ate(k, u, v, o.x - A.x, o.z - A.z, LC) < o.cr) return 'Tem uma pedra ou árvore no caminho.';
  return '';
}
// Um lugar livre para peça nova, o mais perto possível do meio da horta. null: não cabe
export function vaga(ho, k, s, obs = []) { let b = null, m = 1e9; for (let u = -36; u <= 36; u += .5) for (let v = -36; v <= 40; v += .5) { const d = hyp(u, v - 4); if (d < m && !porqueNaoH(ho, k, -1, u, v, obs, s)) { m = d; b = [u, v]; } } return b; }
// ---------- a rede ----------
// Do galão, a mangueira vai sempre para o poste solto mais perto, até 8 m. on: poste ligado · l: mangueiras · c: qual poste molha cada canteiro (-1: nenhum)
export function rede(ho) {
  const on = ho.p.map(() => false), l = []; if (ho.g) { const N = [[-1, ho.b]]; for (;;) { let m = ALC + .01, a = null, j = -1; for (const n of N) ho.p.forEach((q, i) => { if (on[i]) return; const d = hyp(q[0] - n[1][0], q[1] - n[1][1]); if (d < m) { m = d; a = n; j = i; } }); if (j < 0) break; on[j] = true; l.push([a[0], j]); N.push([j, ho.p[j]]); } }
  return { on, l, c: ho.c.map(c => { let b = -1, m = JATO + .01; const fo = lcDe(c) - LCS[0]; ho.p.forEach((q, i) => { const d = hyp(q[0] - c[0], q[1] - c[1]) - fo; if (on[i] && d < m) { m = d; b = i; } }); return b; }) };
}
// Melhor lugar para mais um poste: ligado na rede e molhando o maior número de canteiros secos, primeiro os que já têm planta
export function sugere(ho, obs = [], hz = []) {
  const R = rede(ho), N = [ho.b, ...ho.p.filter((_, i) => R.on[i])], F = ho.c.map((c, i) => [c[0], c[1], hz[i] && hz[i][1] < 3 ? 1.6 : 1, lcDe(c) - LCS[0]]).filter((_, i) => R.c[i] < 0); if (!ho.g || !F.length) return null; let b = null, bs = 0;
  for (let u = -36; u <= 36; u += .5) for (let v = -36; v <= 36; v += .5) { const p = Math.min(...N.map(n => hyp(n[0] - u, n[1] - v))); if (p > ALC || p < 1.5) continue; const D = F.map(c => hyp(c[0] - u, c[1] - v) - c[3]), n = D.filter(d => d <= JATO).length, s = D.reduce((a, d, i) => a + (d <= JATO ? F[i][2] : 0), 0) * 100 + 50 - Math.min(...D) + p * .1 - (n ? D.filter(d => d <= JATO).reduce((a, d) => a + d, 0) / n : 0); if (s > bs && !porqueNaoH(ho, 'p', -1, u, v, obs)) { bs = s; b = [u, v]; } }
  return b;
}
// ---------- a rega sozinha ----------
// Conta tudo o que aconteceu desde a última vez, na ordem certa, mesmo com o jogo fechado. Devolve os canteiros regados
function agua(v, t, foi) {
  const ho = v.ho; const t0 = Math.min(ho.t || t, t); ho.t = t; if (!ho.g || ho.a < AGUA[1] || !ho.p.length) return foi; const C = rede(ho).c;
  for (let n = 0; n < 60; n++) {
    let b = -1, m = t + 1; v.hz.forEach((q, i) => { if (!q || C[i] < 0 || q[1] >= 3 || q[3] && q[1] >= 2 || ho.a < litrosQ(q)) return; const h = q[3] ? Math.max(q[2], t0) : t0; if (h <= t && h < m) { m = h; b = i; } });
    if (b < 0) break; const q = v.hz[b]; if (q[3]) q[1]++; ho.a -= litrosQ(q); q[2] = m + tempoP(q); q[3] = 1; foi.push(b);
  }
  return foi;
}
// O que o robô faria agora: o primeiro canteiro com planta crescendo que ainda aceita um dos adubos dele
export function tarefa(v, t) { const ho = v.ho, o = ho.o; if (!o || !o.l) return null; for (let i = 0; i < v.hz.length; i++) { const q = v.hz[i]; if (!q || estadoC(q, t) === 3) continue; const L = q[4] || []; if (L.length >= NADT[ho.c[i][2] | 0]) continue; const f = o.s.find(s => s && s[1] > 0 && !L.includes(s[0])); if (f) return [i, f[0]]; } return null; }
export function rega(v, t = agora()) {
  const ho = v.ho, foi = []; if (!ho) return foi; const o = ho.o; foi.ad = []; foi.mu = 0; if (!o) { agua(v, t, foi); return foi; }
  let T = Math.min(o.t || t, t); const g = geraS(ho), enche = ate => { if (ate > T) { o.b = Math.min(CARGA, o.b + g * (ate - T)); T = ate; } };
  for (let n = 0; n < 200; n++) {
    agua(v, T, foi); if (!o.a) { const q = tarefa(v, T); if (!q) break; if (o.b < GASTA) { if (!g) break; const e = T + Math.ceil((GASTA - o.b) / g); if (e > t) break; enche(e); continue; } o.a = [...q, T + PASSO]; foi.mu = 1; }
    const [i, k, f] = o.a; if (f > t) break; enche(Math.max(T, f)); agua(v, T, foi); o.a = 0; foi.mu = 1; const q = v.hz[i], s = o.s.find(s => s && s[0] === k && s[1] > 0), L = q && q[4] || []; if (!q || !s || !o.l || o.b < GASTA || estadoC(q, T) === 3 || L.includes(k) || L.length >= NADT[ho.c[i][2] | 0]) continue;
    o.b -= GASTA; if (!--s[1]) s[1] = 0; q[4] = [...L, k]; foi.ad.push([i, k]);
  }
  enche(t); o.t = t; agua(v, t, foi); return foi;
}
// ---------- salvamento ----------
// Os 9 canteiros de sempre vêm primeiro; os comprados vêm depois, com o tamanho junto
const extras = c => { const t = [0, 0, 0]; return (Array.isArray(c) ? c : []).slice(C0.length, C0.length + MAXC[1] + MAXC[2]).map(q => { const p = par(q), s = p && q[2] | 0; return p && (s === 1 || s === 2) && ++t[s] <= MAXC[s] ? [...p, s] : null; }).filter(Boolean); };
const limpaRobo = (o, n) => !o || typeof o !== 'object' ? 0 : { b: n(o.b, CARGA), s: Array.from({ length: NFENDA }, (_, i) => { const q = Array.isArray(o.s) && o.s[i]; return Array.isArray(q) && aduboOk(q[0]) && n(q[1], CABE) > 0 && !o.s.slice(0, i).some(x => x && x[0] === q[0]) ? [q[0], n(q[1], CABE)] : 0; }), l: o.l ? 1 : 0, t: Math.min(agora(), n(o.t, 1e11)), a: 0 };
export function limpaHo(h, nc = 0) {
  const o = h && typeof h === 'object' ? h : {}, P = (Array.isArray(o.p) ? o.p : []).slice(0, NPOSTE).map(q => par(q)).filter(Boolean), n = (a, b) => Math.max(0, Math.min(b, Math.floor(+a) || 0));
  return { g: o.g ? 1 : 0, b: par(o.b, B0), a: o.g ? n(o.a, GAL) : 0, p: P, e: n(o.e, NPOSTE - P.length), c: [...C0.map((d, i) => par(Array.isArray(o.c) && o.c[i], d)), ...extras(o.c)], t: Math.min(agora(), n(o.t, 1e11)),
    r: o.r === undefined ? Math.min(480, n(nc, 99) * 6) : n(o.r, 1e6), w: o.w && par(o.w) || 0, j: par(o.w) ? n(o.j, NJAV) : 0, o: limpaRobo(o.o, n) };
}
export const mundoH = ([u, v]) => ({ x: A.x + u, z: A.z + v });
