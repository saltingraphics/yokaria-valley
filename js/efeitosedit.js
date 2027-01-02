// Põe por cima dos efeitos do jogo os ajustes feitos na aba Partículas do Yoka Studio (guardados em modelo-efeitos.js).
// O código original de cada efeito não muda: sem ajuste guardado, nada aqui é ligado.
import * as THREE from 'three';
import { FX } from './fx.js';
import './impacto.js';
import { H, WATER } from './terrain.js';
import GUARDADO from './modelo-efeitos.js';
const F = FX.prototype, S = Math.sin, K = Math.cos, TAU = Math.PI * 2, rnd = (a, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), gy = (x, z) => Math.max(H(x, z), WATER);
// ---------- efeitos novos ----------
// Cogumelo: o pé sobe em nuvens, o chapéu abre lá em cima e a poeira corre pelo chão. r é o raio, a altura acompanha
F.cogu = function (x, z, r, c) {
  const L = Array.isArray(c) ? c : [c], T = this.tons(L), y = gy(x, z), R = r * (this.rk || 1), nv = (px, py, pz, o) => this.puf(px, py, pz, { c: T.b, d: T.d, ...o });
  this.flash(x, y + R * .5, z, L[0], R * 2.2, .28); this.ring(x, z, r * 1.5, L[0], .6); this.poeiraR(x, z, R * 1.1, 10);
  for (let i = 0; i < 9; i++) { const t = i / 8, a = rnd(TAU), q = R * .16; nv(x + S(a) * q, y + R * (.18 + t * .95), z + K(a) * q, { vy: R * (.1 + 1.5 * t), s: R * (.44 - .12 * t), l: 1.6 - t * .15, k: 2.6, h: 1.25 - t * .3, at: t * .16 }); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + rnd(.3), v = R * rnd(1.3, 1.7); nv(x + S(a) * R * .2, y + R * 1.4, z + K(a) * R * .2, { vx: S(a) * v, vz: K(a) * v, vy: R * rnd(.4, .9), g: R * .3, s: R * rnd(.4, .5), l: rnd(1.35, 1.6), k: 2.4, h: rnd(1, 1.3), at: .2 + rnd(.05) }); }
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; nv(x + S(a) * R * .3, y + R * 1.65, z + K(a) * R * .3, { vx: S(a) * R * .5, vz: K(a) * R * .5, vy: R * 1.1, s: R * .56, l: 1.6, k: 2.6, h: 1.15, at: .22 }); }
  this.apos(.24, () => this.coroa(x, z, r * .7, L, R * .5, .5)); this.riscos(x, y + .5, z, [L[0], '#ffffff'], Math.min(24, 8 + R * 3 | 0), 5 + R * 2, .6); this.shake = Math.max(this.shake, Math.min(.95, R * .12));
};
// Chafariz: jato de partículas que sobe e cai em volta
F.chafariz = function (x, z, r, c, l = .9) { const L = Array.isArray(c) ? c : [c], y = gy(x, z); this.ring(x, z, r * .8, L[0], .5); let n = 0; this.live(new THREE.Group(), l, (u, _, dt) => { for (n += (dt || 0) * 95 * (1 - u); n > 1; n--) { const a = rnd(TAU), v = r * rnd(.15, .8); this.part(x, y + .15, z, S(a) * v, r * rnd(3, 4.6), K(a) * v, L[Math.random() * L.length | 0], rnd(.2, .42), rnd(.7, 1.1), Math.random() < .3 ? 1 : 0, r * 5.4, .4, 1.5); } }); };
// Redemoinho: partículas que giram e sobem
F.redemo = function (x, z, r, c, l = 1.2) { const L = Array.isArray(c) ? c : [c], y = gy(x, z); let n = 0; this.helice(x, z, r * .8, r * 1.8, L, l * .8); this.live(new THREE.Group(), l, (u, _, dt) => { for (n += (dt || 0) * 80; n > 1; n--) { const a = u * 16 + rnd(3) * 2.1, q = r * (.35 + .65 * u) * rnd(.8, 1.1), v = r * 3.4; this.part(x + S(a) * q, y + .1 + u * r * 1.5, z + K(a) * q, K(a) * v, rnd(.6, 2), -S(a) * v, L[Math.random() * L.length | 0], rnd(.2, .4), rnd(.3, .6), 0, -1, 2.4, 1.6); } }); };
// ---------- o que pode ser acrescentado numa skill. f tem o motor, o lugar (x, y, z), as cores (c), o elemento (el) e o rumo (a) ----------
export const PECAS = {
  cogu: f => f.fx.cogu(f.x, f.z, 1.7, f.c), boom: f => f.fx.boom(f.x, f.z, 2.6, [...f.c, f.c[0]]), chafariz: f => f.fx.chafariz(f.x, f.z, 1.7, f.c), redemo: f => f.fx.redemo(f.x, f.z, 1.7, f.c),
  burst: f => f.fx.burst(f.x, f.y + 1, f.z, f.c, 24, { v: 6, s: .35 }), riscos: f => f.fx.riscos(f.x, f.y + 1, f.z, f.c, 16, 10, .6), flash: f => f.fx.flash(f.x, f.y + 1, f.z, f.c[0], 3, .35), ring: f => f.fx.ring(f.x, f.z, 4, f.c[0], .7), pillar: f => f.fx.pillar(f.x, f.z, f.c[0], 1, 7, 1),
  bolt: f => f.fx.bolt([f.x - 2, f.y + 2.5, f.z], [f.x + 2, f.y + .3, f.z], f.c[0]), relampago: f => f.fx.relampago([f.x, f.y + 7, f.z], [f.x, f.y + .1, f.z], f.c[0]), corte: f => f.fx.corte(f.x, f.z, f.a, 0, f.el, 3), impacto: f => f.fx.impacto(f.x, f.y + 1, f.z, f.el, f.a, 1), marca: f => f.fx.marca(f.x, f.z, 2.6, f.el, 1.6),
  crack: f => f.fx.crack(f.x, f.z, 3), fenda: f => f.fx.fenda(f.x, f.z, 3, f.c[0], 1.5), coroa: f => f.fx.coroa(f.x, f.z, 2.4, f.c[0], 1.6, .8), cupula: f => f.fx.cupula(f.x, f.y + .6, f.z, 3, f.c[0], .7), helice: f => f.fx.helice(f.x, f.z, 1.6, 4, f.c[0], 1), estrela: f => f.fx.estrela(f.x, f.y + 1, f.z, f.c[0], 2.4, .35),
  minha: f => { const z = f.l?.z || {}; f.fx.burst(f.x, f.y + 1, f.z, f.c, z.n || 24, { v: z.v, s: z.s, l: z.l, g: z.g, d: z.d, b: z.b, k: z.forma }); },
  sigil: f => f.fx.sigil(f.x, f.z, 3, f.c[0], 1.3), espinhos: f => f.fx.espinhos(f.x, f.z, 2.4, 10, f.c[0], 1), pecas: f => f.fx.pecas(f.x, f.y + .6, f.z, f.c, 14, { v: 5, s: .25, up: 7 }), nuvens: f => f.fx.nuvens(f.x, f.y + .6, f.z, f.c, 1.6, 10)
};
// Outros desenhos para a mesma explosão. Recebem os números da explosão original
export const FORMAS = {
  cogumelo: (f, x, z, r, c) => f.cogu(x, z, r * .66, c),
  coluna: (f, x, z, r, c) => { const L = [].concat(c); f.pillar(x, z, L[0], r * .5, r * 3.4, .8); f.coroa(x, z, r * .8, L, r * 1.1, .6); f.chafariz(x, z, r * .75, L, .5); f.flash(x, gy(x, z) + .8, z, L[0], r * 2, .25); f.shake = Math.max(f.shake, Math.min(.8, r * .09)); },
  onda: (f, x, z, r, c) => { const L = [].concat(c); f.nuvensR(x, gy(x, z) + .2, z, L, r * .9, 14); f.poeiraR(x, z, r * 1.2, 12); f.ring(x, z, r * 1.5, L[0], .7); f.apos(.1, () => f.ring(x, z, r * 1.9, L[1] || L[0], .7)); f.fenda(x, z, r, L, 1.4); f.shake = Math.max(f.shake, Math.min(.9, r * .1)); },
  estrela: (f, x, z, r, c) => { const L = [].concat(c), y = gy(x, z) + r * .3; f.estrela(x, y + .4, z, L, r * 1.5, .3, 13); f.riscos(x, y, z, L, 26, 7 + r * 3, .6); f.burst(x, y, z, L, 30, { v: r * 3.4, s: .4, k: 1, g: 2 }); f.ring(x, z, r * 1.3, L[0], .5); f.shake = Math.max(f.shake, Math.min(.8, r * .08)); }
};
// ---------- os ajustes ----------
// Ajuste: tam, qtd, dur, vel e alt multiplicam; cor troca a cor; forma troca o desenho; off tira. Camada: um efeito a mais, com p (peça), q (junto de quê), t (espera), onde e d (distância)
let D = GUARDADO, cx = null, agora = null, forca = null, relogio = 0, ligado = 0, copia = 0; const golpes = [], agenda = [];
export const dados = () => D, troca = d => { D = d; }, naCamada = () => !!cx?.cam;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), M = (m, k) => lim(+(m[k] ?? 1) || 0, .05, 8), muda = m => m && ['tam', 'qtd', 'dur', 'vel', 'alt'].some(k => m[k] !== undefined && m[k] !== 1);
const com = (c, g, f) => { const a = cx, b = agora; cx = c; agora = g; try { return f(); } finally { cx = a; agora = b; } };
// Um golpe começou: guarda de quem é e marca as camadas dele
F.golpe = function (c, i, x, z, a, tx, tz, h) {
  const id = c + '/' + i, u = golpes[golpes.length - 1]; if (u && u.id === id && relogio - u.t < .06 && Math.abs(u.x - x) + Math.abs(u.z - z) < .5) return u; while (golpes.length && (relogio - golpes[0].t > 12 || golpes.length > 40)) golpes.shift();
  const g = { id, x, z, a: a || 0, tx, tz, h, t: relogio, feito: new Set() }; golpes.push(g); for (const l of D.skills[id]?.c || []) if (l.q === 'inicio') agenda.push({ t: relogio + (l.t || 0), l, g }); return g;
};
// De qual golpe é este efeito? O que está sendo desenhado agora ou, para o que vem depois (tiro que acerta), o mais novo que usa este efeito, no tempo e na distância certos
function dono(k, o) {
  if (forca) return forca.k === k ? { S: D.skills[forca.id] } : null; const serve = g => { const s = D.skills[g.id]; return s && (s.a?.[k] || s.c?.some(l => l.q === k)) ? s : null; }; if (agora) { const s = serve(agora); return s && { S: s, g: agora }; }
  for (let i = golpes.length; i--;) { const g = golpes[i], s = serve(g), d = relogio - g.t; if (!s) continue; const j = s.j?.[k]; if (d < 12 && (!j || d > j[0] - .5 && d < j[1] + 1.2) && (!o || Math.hypot(o[0] - g.x, o[2] - g.z) < 32)) return { S: s, g }; } return null;
}
function camada(fx, l, x, z, a) {
  if (l.off || !PECAS[l.p]) return; const y = gy(x, z), c = [l.cor || '#ffb04a', l.cor2 || '#ffffff'];
  com({ m: muda(l) ? l : null, o: [x, y, z], pai: null, cam: 1 }, null, () => { const tn = fx.tn; fx.tn = ''; try { PECAS[l.p]({ l, fx, x, y, z, c, a: a || 0, el: l.el || 'fogo' }); } finally { fx.tn = tn; } });
}
function solta(fx, { l, g, o }) {
  let x = g?.h?.x ?? g?.x ?? 0, z = g?.h?.z ?? g?.z ?? 0; const a = g?.a ?? 0, d = l.d ?? 3; if (l.onde === 'efeito' && o) [x, , z] = o; else if (l.onde === 'alvo' && Number.isFinite(g?.tx)) { x = g.tx; z = g.tz; } else if (l.onde !== 'heroi' && g) { x += S(a) * d; z += K(a) * d; } camada(fx, l, x, z, a);
}
// Onde o efeito nasce: lido do nome dos números que a função recebe
function lugar(f) { const L = (f.toString().match(/^[^(]*\(([^)]*)/)?.[1] || '').split(',').map(s => s.trim().split(/[ =]/)[0]), ix = L.indexOf('x'), iy = L.indexOf('y'), iz = L.indexOf('z'); return a => { if (ix >= 0 && iz >= 0 && Number.isFinite(a[ix]) && Number.isFinite(a[iz])) return [a[ix], iy >= 0 && Number.isFinite(a[iy]) ? a[iy] : gy(a[ix], a[iz]), a[iz]]; const v = Array.isArray(a[1]) && a[1].length === 3 ? a[1] : a[0]; if (Array.isArray(v) && Number.isFinite(v[2])) return [...v]; if (v && Number.isFinite(v.x) && Number.isFinite(v.z)) return [v.x, Number.isFinite(v.y) ? v.y : gy(v.x, v.z), v.z]; return null; }; }
export const FORA = new Set(['constructor', 'tick', 'sm', 'solta', 'tons', 'col', 'tinted', 'apos', 'aquece', 'ensaia', 'skill', 'golpe', 'endPr', 'passo', 'endTrail', 'turn', 'back', 'part', 'live', 'puf', 'trail', 'treme']);
export function prepara() {
  if (ligado) return; ligado = 1; const part = F.part, live = F.live, puf = F.puf, tick = F.tick, skill = F.skill, treme = F.treme;
  for (const n of Object.getOwnPropertyNames(F)) {
    const f = F[n]; if (typeof f !== 'function' || FORA.has(n)) continue; const onde = lugar(f), duplo = n === 'shot' ? 1 : n === 'area' ? 0 : -1;
    const novo = function (...a) {
      const k = duplo < 0 ? n : `${n}:${a[duplo]}`, geral = D.pecas[k]; let d = null, o; if (!cx && (golpes.length || forca)) { o = onde(a); d = dono(k, o); } const m = d?.S?.a?.[k];
      if (d?.g && !d.g.feito.has(k) && !forca) { d.g.feito.add(k); for (const l of d.S.c || []) if (l.q === k) agenda.push({ t: relogio + (l.t || 0), l, g: d.g, o: o || onde(a) }); }
      if (geral?.c?.length && !cx?.cam) { const p = o || onde(a); if (p) for (const l of geral.c) agenda.push({ t: relogio + (l.t || 0), l: { ...l, onde: 'efeito' }, o: p }); }
      if (m?.off) return; if (!m && !geral?.a && cx) return f.apply(this, a);
      const L = [m, geral?.a].filter(Boolean), cor = m?.cor || geral?.a?.cor, forma = FORMAS[m?.forma || geral?.a?.forma], pt = L.some(muda) ? o || onde(a) : null; let c = { m: null, o: pt, pai: cx, cam: cx?.cam }; for (const q of L) if (muda(q)) c = c.m ? { m: q, o: pt, pai: c, cam: c.cam } : { ...c, m: q };
      const faz = () => forma && (n === 'boom' || n === 'explode') ? forma(this, ...a) : f.apply(this, a), r = com(c, agora, () => { let v; if (cor) this.tinted(cor, this.rk, () => { v = faz(); }); else v = faz(); return v; });
      if (n === 'shot') { const q = this.pr.get(a[0]); if (q?.trail && (c.m || cor)) { const t = q.trail; q.trail = (...b) => com({ ...c, o: [q.x, q.y, q.z] }, null, () => cor ? this.tinted(cor, this.rk, () => t(...b)) : t(...b)); } } return r;
    }; novo.original = f; F[n] = novo;
  }
  // Partículas, nuvens e peças 3D saem por estas três portas: é aqui que tamanho, quantidade, duração e força mudam
  F.part = function (x, y, z, vx, vy, vz, c, s, l, k, g, d, b) {
    if (copia || !cx) return part.call(this, x, y, z, vx, vy, vz, c, s, l, k, g, d, b); let n = 1; const X = x, Y = y, Z = z;
    for (let q = cx; q; q = q.pai) if (q.m) { const m = q.m, o = q.o || (q.o = [X, Y, Z]), T = M(m, 'tam'), A = M(m, 'alt'), V = T * M(m, 'vel'); x = o[0] + (x - o[0]) * T; y = o[1] + (y - o[1]) * T * A; z = o[2] + (z - o[2]) * T; vx *= V; vy *= V * A; vz *= V; s *= T; l *= M(m, 'dur'); if (g) g *= T; n *= M(m, 'qtd'); }
    n = Math.min(8, n); n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); copia = 1; try { for (let i = 0; i < n; i++) if (!i) part.call(this, x, y, z, vx, vy, vz, c, s, l, k, g, d, b); else { const a = rnd(-.5, .5), e = rnd(.7, 1.2); this.part(x, y, z, (vx * K(a) + vz * S(a)) * e, vy * rnd(.75, 1.15), (vz * K(a) - vx * S(a)) * e, c, s * rnd(.8, 1.1), l * rnd(.8, 1.1), k, g, d, b); } } finally { copia = 0; }
  };
  F.puf = function (x, y, z, p) {
    if (!cx) return puf.call(this, x, y, z, p); p = { ...p }; let n = 1; const X = x, Y = y, Z = z; for (let q = cx; q; q = q.pai) if (q.m) { const m = q.m, o = q.o || (q.o = [X, Y, Z]), T = M(m, 'tam'), A = M(m, 'alt'), V = T * M(m, 'vel'); x = o[0] + (x - o[0]) * T; y = o[1] + (y - o[1]) * T * A; z = o[2] + (z - o[2]) * T; p.vx = (p.vx || 0) * V; p.vy = (p.vy || 0) * V * A; p.vz = (p.vz || 0) * V; p.g = (p.g || 0) * T; p.s = (p.s || .5) * T; p.l = (p.l || .7) * M(m, 'dur'); p.at = (p.at || 0) * M(m, 'dur'); n *= M(m, 'qtd'); }
    n = Math.min(4, n); n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); for (let i = 0; i < n; i++) puf.call(this, x, y, z, i ? { ...p, vx: p.vx * rnd(.6, 1.3) + rnd(-.5, .5), vz: p.vz * rnd(.6, 1.3) + rnd(-.5, .5), vy: p.vy * rnd(.7, 1.2) } : p);
  };
  F.live = function (m, l, f, par) {
    const c = cx, g = agora; if (!c && !g) return live.call(this, m, l, f, par); let G = null, s = [1, 1], p = [0, 0, 0];
    for (let q = c; q; q = q.pai) if (q.m) { const T = M(q.m, 'tam'), A = T * M(q.m, 'alt'); l *= M(q.m, 'dur'); if (q.o && (T !== 1 || A !== 1) && !par && (m.isMesh || m.children.length)) { p = [q.o[0] + (p[0] - q.o[0]) * T, q.o[1] + (p[1] - q.o[1]) * A, q.o[2] + (p[2] - q.o[2]) * T]; s = [s[0] * T, s[1] * A]; G ||= new THREE.Group(); } }
    if (G) { G.position.set(...p); G.scale.set(s[0], s[1], s[0]); this.sc.add(G); } return live.call(this, m, Math.min(60, l), (u, o, dt) => { if (G && u >= 1) G.removeFromParent(); return com(c, g, () => f(u, o, dt)); }, G || par);
  };
  if (treme) F.treme = function (x, y, z, f, r, ...o) { let T = 1; for (let q = cx; q; q = q.pai) if (q.m) T *= M(q.m, 'tam'); return treme.call(this, x, y, z, f, r * T, ...o); };
  F.skill = function (c, i, x, z, a, tx, tz, q) { const g = this.golpe(c, i, x, z, a, tx, tz); return com(cx, g, () => skill.call(this, c, i, x, z, a, tx, tz, q)); };
  F.tick = function (dt) { relogio += dt; for (let i = 0; i < agenda.length; i++) if (relogio >= agenda[i].t) { const [e] = agenda.splice(i--, 1); try { solta(this, e); } catch (x) { console.error('camada de efeito', x); } } return tick.call(this, dt); };
}
// Só para o Studio: repetir um efeito sozinho como se fosse da skill, soltar uma camada e esvaziar a fila
export const como = (id, k, f) => { forca = { id, k }; try { return f(); } finally { forca = null; } }, limpa = () => { agenda.length = golpes.length = 0; };
if (Object.keys(D.pecas || {}).length || Object.keys(D.skills || {}).length) prepara();
