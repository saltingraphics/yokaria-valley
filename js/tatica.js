// Tática dos inimigos: enxergar e ouvir, avisar o bando, cercar, achar caminho nas paredes, sair do fogo e aprender como o herói luta.
// Quem escolhe e solta o golpe continua sendo a ia.js. Roda só em quem abriu a sala, junto com a simulação.
import { area, AR, sd } from './areas.js'; import { zoneAt } from './terrain.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, R = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v, volta = a => Math.atan2(S(a), K(a));
// Tem parede ou portão fechado no meio? Só os lugares fechados têm
export function ve(x0, z0, x1, z1) {
  const A = AR[area(x0)]; if (!A || !A.dg) return true; const D = hyp(x1 - x0, z1 - z0), n = Math.ceil(D / .7); for (let i = 1; i < n; i++) if (sd(A, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n) < .2) return false;
  if (A.G) for (let i = 0; i < A.G.length; i++) { if (A.ab >> i & 1) continue; const [gx, gz, a, w] = A.G[i], u = (x, z) => (x - A.x - gx) * S(a) + (z - A.z - gz) * K(a), v = (x, z) => (x - A.x - gx) * K(a) - (z - A.z - gz) * S(a), a0 = u(x0, z0), a1 = u(x1, z1); if (a0 * a1 < 0 && Math.abs(v(x0, z0) + (v(x1, z1) - v(x0, z0)) * a0 / (a0 - a1)) < w + 1) return false; }
  return true;
}
// Rastro do herói: por onde ele passou, para quem perdeu de vista ir atrás. Junto vai o que se aprende dele
function lembra(E, p) {
  const T = E.t, M = p.ia ||= { r: [], n: -1, es: [], d: 4, da: 0, at: -9 }; if (T < M.n) return M; M.n = T + .2; const u = M.r[M.r.length - 1]; if (u && hyp(u[0] - p.x, u[1] - p.z) > 9) M.r.length = 0; if (!u || hyp(u[0] - p.x, u[1] - p.z) > .8) { M.r.push([p.x, p.z]); if (M.r.length > 50) M.r.shift(); }
  if (p.dashT > T && p.dashT !== M.da) { M.da = p.dashT; M.es.push(T); if (M.es.length > 6) M.es.shift(); } return M;
}
export const alcance = m => m.lug ? 14 : m.lv < 4 ? 8 : 10;
// Monstro parado percebe quem está perto, quem entra na frente dele e quem está lutando. Parede esconde
export function nota(E, m, p, d) {
  if (m.st !== 0 || m.d.calm || m.prey || m.chefe || m.d.boss) return true; const M = lembra(E, p), perto = m.lug ? 6 : 5.5; if (d > perto && !(E.t - (p.aT || -9) < 1.2) && Math.abs(volta(Math.atan2(p.x - m.x, p.z - m.z) - m.a)) > 1.15) return false; return ve(m.x, m.z, p.x, p.z);
}
// O primeiro que vê chama os vizinhos. Quem foi chamado não chama de novo, então não vira corrente
export function alerta(E, m, p) {
  if (m.cham || m.d.calm || m.prey || m.lv < 4 || !p.v) return; let n = 0; const r = m.lug ? 9 : 6.5;
  for (const b of E.mb.values()) { if (n >= (m.lv < 15 ? 2 : 4)) break; if (b === m || b.st !== 0 || b.d.calm || b.d.still || b.d.boss || b.chefe || b.prey || b.ev || b.wb || b.col || b.bo || b.lug !== m.lug || hyp(b.x - m.x, b.z - m.z) > r || !ve(m.x, m.z, b.x, b.z)) continue; n++; E.at(.25 + R() * .6, () => { if (!E.mb.has(b.i) || b.st !== 0 || p.down) return; b.cham = 1; b.st = 1; b.tt = E.t; b.tg = p.i; b.ag = E.t; b.cd = E.t + .5 + R(); E.emit('aggro', b.i); }); }
}
// Perdeu de vista: vai até onde viu por último e procura um pouco. Devolve a direção, ou null se desistiu
export function procura(E, m) { if (m.lx === undefined || E.t - m.lT > 3.5 || m.d.calm) return null; const x = m.lx - m.x, z = m.lz - m.z; return hyp(x, z) < 1 ? null : Math.atan2(x, z); }
// Para onde andar até o herói: contorna parede seguindo o rastro dele e, com o bando junto, cada um vem por um lado
export function rumo(E, m, p, D, A) {
  const T = E.t; if (T > (m.vT2 || 0)) { m.vT2 = T + .22 + R() * .1; m.vis = ve(m.x, m.z, p.x, p.z); m.via = null; if (m.vis) { m.lx = p.x; m.lz = p.z; m.lT = T; } else if (p.v) { const L = lembra(E, p).r; for (let i = L.length; i--;) if (ve(m.x, m.z, L[i][0], L[i][1])) { m.via = L[i]; break; } } }
  if (!m.vis) return m.via && hyp(m.via[0] - m.x, m.via[1] - m.z) > .4 ? Math.atan2(m.via[0] - m.x, m.via[1] - m.z) : A;
  if (D < 2.6 + m.d.r || D > 16 || m.d.boss || m.chefe || m.lv < 3) return A;
  if (T > (m.flT || 0)) { m.flT = T + .5 + R() * .2; const L = []; let sx = 0, sz = 0; for (const b of E.mb.values()) if (b.tg === m.tg && b.st > 0 && !b.d.dist && !b.d.boss && !b.chefe && hyp(b.x - p.x, b.z - p.z) < 14) { const a = Math.atan2(b.x - p.x, b.z - p.z); L.push([b, a]); sx += S(a); sz += K(a); } const n = L.length; m.fl = null; if (n > 1 && !m.d.dist) { const c = Math.atan2(sx, sz); L.sort((a, b) => volta(a[1] - c) - volta(b[1] - c)); const i = L.findIndex(q => q[0] === m); if (i >= 0) m.fl = c + (i - (n - 1) / 2) * Math.min(1.15, 5 / n); } }
  if (m.fl === null || m.fl === undefined) return A; const r = m.d.r + 2, X = p.x + S(m.fl) * r - m.x, Z = p.z + K(m.fl) * r - m.z, B = Math.atan2(X, Z); return A + cl(volta(B - A), -.85, .85);
}
// Os espertos saem de cima do que queima no chão
export function foge(E, m) { if (!m.es || m.d.boss) return null; for (const q of E.ar) if (!q.foe && !q.fo && q.r && q.e > E.t + .3) { const x = m.x - q.x, z = m.z - q.z, d = hyp(x, z); if (d < q.r + .2) { m.qT ||= E.t; return E.t - m.qT > .7 ? d < .1 ? m.a : Math.atan2(x, z) : null; } } m.qT = 0; return null; }
// O que o monstro esperto sabe do herói: guardou a esquiva? luta de longe?
export function le(E, m, p) { if (!m.es || !p.v) return { espera: 0, ja: 0, longe: 0 }; const T = E.t, M = lembra(E, p); if (p.aT && p.aT !== M.at) { M.at = p.aT; const f = p.v.cls !== 'espada' && p.v.cls !== 'pist' ? 1 : 0; M.d += ((f ? hyp(p.x - m.x, p.z - m.z) : 3) - M.d) * .12; } return { espera: M.es.filter(t => T - t < 9).length >= 3 && p.dashT <= T, ja: p.dashT > T + .25, longe: M.d > 6 }; }
// Um não fica dentro do outro: quem está colado abre espaço, sempre dentro do chão
export function aparta(E, m, dt) {
  const T = E.t; if (m.d.boss || m.d.still) return; if (T > (m.vzT || 0)) { m.vzT = T + .25 + R() * .1; m.viz = []; for (const b of E.mb.values()) if (b !== m && b.st > 0 && !b.d.still && Math.abs(b.x - m.x) < 3.5 && Math.abs(b.z - m.z) < 3.5) { m.viz.push(b); if (m.viz.length > 5) break; } }
  let x = 0, z = 0; for (const b of m.viz) { let dx = m.x - b.x, dz = m.z - b.z, d = hyp(dx, dz); const q = (m.d.r + b.d.r) * .95 + .25; if (d >= q) continue; if (d < .05) { const g = R() * 6.283; dx = S(g); dz = K(g); d = 1; } x += dx / d * (1 - Math.min(d, q) / q + .15); z += dz / d * (1 - Math.min(d, q) / q + .15); }
  const l = hyp(x, z); if (l < .01) return; const a = m.a, v = Math.min(1, l) * 3.4 * dt; m.a = Math.atan2(x, z); E.step(m, v); m.a = a;
}
