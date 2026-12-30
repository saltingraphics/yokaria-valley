// A horta de cada um: onde ficam canteiros, galão e postes, a rede de mangueiras e a rega sozinha. Só regra, sem tela.
// v.ho = { g: tem galão, b: lugar do galão, a: litros de água, p: postes no chão, e: postes guardados, c: lugar dos canteiros, t: até quando a rega foi contada }
// Lugar é sempre [u, v]: metros a partir do meio da horta.
import { AAREAS, ANPC, CANT, MESA, BAUV, SEMT, semDe, agora } from './abismo.js';
const A = AAREAS.horta, hyp = Math.hypot, meio = n => Math.round(n * 2) / 2;
// GAL: litros que cabem · ALC: mangueira mais longa · JATO: até onde o poste molha · NPOSTE: limite
export const GAL = 300, ALC = 8, JATO = 5, NPOSTE = 12, AGUA = [0, 5, 7, 10, 16, 22];
export const litros = k => AGUA[semDe(k).t];
// Preços. Água e adubo acompanham o nível, para nunca virar troco
const porNv = (g, lv) => g * (1 + lv * .04);
export const pGalao = 5000, pPoste = n => 600 + n * 300, pAgua = (l, lv) => Math.ceil(porNv(6, lv) * l), pAdubo = (g, lv) => Math.round(porNv(g, lv) / 5) * 5;
const C0 = CANT.map(c => [c.x - A.x, c.z - A.z]), B0 = [-13.5, -.5];
const par = (q, d) => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1]) && Math.abs(q[0]) < 40 && Math.abs(q[1]) < 40 ? [meio(q[0]), meio(q[1])] : d && [...d];
export const nPostes = ho => ho.p.length + ho.e;
// ---------- onde cada peça cabe ----------
const LC = 2.05, RAIO = { g: 1.05, p: .35 };
const FIXO = [[MESA, 2.3, 'a Mesa da Seiva'], [BAUV, 1.5, 'o Baú da Colheita'], [ANPC.benta, 1.3, 'a Vó Benta']].map(([o, r, n]) => [o.x - A.x, o.z - A.z, r, n]);
const dentro = (u, v, m) => A.sh.some(s => s.length === 3 && hyp(u - s[0], v - s[1]) < s[2] - m);
// Distância de um ponto até a borda da peça: canteiro é quadrado, o resto é redondo
const ate = (k, u, v, x, z) => k === 'c' ? hyp(Math.max(0, Math.abs(x - u) - LC), Math.max(0, Math.abs(z - v) - LC)) : hyp(x - u, z - v) - RAIO[k];
export const pecasH = ho => [...ho.c.map((q, i) => ['c', i, ...q]), ...(ho.g ? [['g', 0, ...ho.b]] : []), ...ho.p.map((q, i) => ['p', i, ...q])];
// Devolve o motivo de não caber, ou ''. obs: pedras e árvores da horta, em metros do mundo
export function porqueNaoH(ho, k, i, u, v, obs = []) {
  const cantos = k === 'c' ? [[-LC, -LC], [LC, -LC], [-LC, LC], [LC, LC]].map(([a, b]) => [u + a, v + b]) : [[u, v]];
  if (!cantos.every(([a, b]) => dentro(a, b, k === 'c' ? .5 : RAIO[k] + .6))) return 'Fora da horta.';
  if (hyp(u - A.ent[0], v - A.ent[1]) < 5) return 'Deixe a porteira livre.';
  for (const [x, z, r, n] of FIXO) if (ate(k, u, v, x, z) < r) return `Muito perto de ${n[0] === 'a' ? 'a' + n.slice(1) : n}.`.replace('de a ', 'da ').replace('de o ', 'do ');
  for (const [q, j, x, z] of pecasH(ho)) { if (q === k && j === i) continue; const d = k === 'c' && q === 'c' ? Math.max(Math.abs(x - u), Math.abs(z - v)) - LC * 2 : k === 'c' ? ate('c', u, v, x, z) - RAIO[q] : ate(q, x, z, u, v) - RAIO[k]; if (d < -.01) return { c: 'Tem um canteiro aí.', g: 'O galão está aí.', p: 'Já tem um poste aí.' }[q]; }
  for (const o of obs) if (o.cr && ate(k, u, v, o.x - A.x, o.z - A.z) < o.cr) return 'Tem uma pedra ou árvore no caminho.';
  return '';
}
// ---------- a rede ----------
// Do galão, a mangueira vai sempre para o poste solto mais perto, até 8 m. on: poste ligado · l: mangueiras · c: qual poste molha cada canteiro (-1: nenhum)
export function rede(ho) {
  const on = ho.p.map(() => false), l = []; if (ho.g) { const N = [[-1, ho.b]]; for (;;) { let m = ALC + .01, a = null, j = -1; for (const n of N) ho.p.forEach((q, i) => { if (on[i]) return; const d = hyp(q[0] - n[1][0], q[1] - n[1][1]); if (d < m) { m = d; a = n; j = i; } }); if (j < 0) break; on[j] = true; l.push([a[0], j]); N.push([j, ho.p[j]]); } }
  return { on, l, c: ho.c.map(c => { let b = -1, m = JATO + .01; ho.p.forEach((q, i) => { const d = hyp(q[0] - c[0], q[1] - c[1]); if (on[i] && d < m) { m = d; b = i; } }); return b; }) };
}
// Melhor lugar para mais um poste: ligado na rede e molhando o maior número de canteiros secos, primeiro os que já têm planta
export function sugere(ho, obs = [], hz = []) {
  const R = rede(ho), N = [ho.b, ...ho.p.filter((_, i) => R.on[i])], F = ho.c.map((c, i) => [...c, hz[i] && hz[i][1] < 3 ? 1.6 : 1]).filter((_, i) => R.c[i] < 0); if (!ho.g || !F.length) return null; let b = null, bs = 0;
  for (let u = -26; u <= 26; u += .5) for (let v = -22; v <= 26; v += .5) { const p = Math.min(...N.map(n => hyp(n[0] - u, n[1] - v))); if (p > ALC || p < 1.5) continue; const D = F.map(c => hyp(c[0] - u, c[1] - v)), n = D.filter(d => d <= JATO).length, s = D.reduce((a, d, i) => a + (d <= JATO ? F[i][2] : 0), 0) * 100 + 50 - Math.min(...D) + p * .1 - (n ? D.filter(d => d <= JATO).reduce((a, d) => a + d, 0) / n : 0); if (s > bs && !porqueNaoH(ho, 'p', -1, u, v, obs)) { bs = s; b = [u, v]; } }
  return b;
}
// ---------- a rega sozinha ----------
// Conta tudo o que aconteceu desde a última vez, na ordem certa, mesmo com o jogo fechado. Devolve os canteiros regados
export function rega(v, t = agora()) {
  const ho = v.ho, foi = []; if (!ho) return foi; const t0 = Math.min(ho.t || t, t); ho.t = t; if (!ho.g || ho.a < AGUA[1] || !ho.p.length) return foi; const C = rede(ho).c;
  for (let n = 0; n < 60; n++) {
    let b = -1, m = t + 1; v.hz.forEach((q, i) => { if (!q || C[i] < 0 || q[1] >= 3 || q[3] && q[1] >= 2 || ho.a < litros(q[0])) return; const h = q[3] ? Math.max(q[2], t0) : t0; if (h <= t && h < m) { m = h; b = i; } });
    if (b < 0) break; const q = v.hz[b]; if (q[3]) q[1]++; ho.a -= litros(q[0]); q[2] = m + SEMT[semDe(q[0]).t].T; q[3] = 1; foi.push(b);
  }
  return foi;
}
// ---------- salvamento ----------
export function limpaHo(h) {
  const o = h && typeof h === 'object' ? h : {}, P = (Array.isArray(o.p) ? o.p : []).slice(0, NPOSTE).map(q => par(q)).filter(Boolean), n = (a, b) => Math.max(0, Math.min(b, Math.floor(+a) || 0));
  return { g: o.g ? 1 : 0, b: par(o.b, B0), a: o.g ? n(o.a, GAL) : 0, p: P, e: n(o.e, NPOSTE - P.length), c: C0.map((d, i) => par(Array.isArray(o.c) && o.c[i], d)), t: Math.min(agora(), n(o.t, 1e11)) };
}
export const mundoH = ([u, v]) => ({ x: A.x + u, z: A.z + v });
