// O que foi mudado no mapa pelo Estúdio: peças movidas, apagadas e novas. Sem nada de tela, porque a simulação e os testes também usam.
import { MAPA } from './mapadados.js';
export { MAPA };
export const ESTUDIO = !!globalThis.LUMIAR_ESTUDIO, EXTRAS = [];
const hyp = Math.hypot, S = Math.sin, K = Math.cos, fin = Number.isFinite;
export const chave = (k, x, z) => `${k}|${x.toFixed(2)}|${z.toFixed(2)}`;
// Marcos únicos do mundo: outros efeitos procuram por eles, então podem mudar de lugar mas não sumir
export const UNICO = new Set(['maecer', 'farol', 'colosso', 'vulcao', 'anel', 'coroa', 'cabana', 'sonho', 'curral']);
// Até onde vão as colisões invisíveis que acompanham cada construção
const VOLTA = { castelo: 9, arco: 3, torii: 3, toriig: 5, coroa: 10, anel: 8, tronco: 3, casaj: 0 };
const invis = o => o.k === 'c' || o.k === '', raioDe = o => VOLTA[o.k] || (o.k === 'casaj' ? hyp(o.w, o.d) / 2 : 0), colDe = e => e && e.col && fin(e.col.x) && fin(e.col.z) ? { x: e.col.x, z: e.col.z, a: fin(e.col.a) ? e.col.a : 0 } : null;
export const regiao = x => x > 4500 ? 'k' : x > 700 ? 'a' : 'v';
// Colisão de uma peça retangular: fileira de círculos no lado comprido. Teto e chão não seguram ninguém
export function barra(o, chao = 0) {
  if (o.passa) return []; const w = o.w * (o.s || 1), d = o.d * (o.s || 1), h = o.h * (o.s || 1), y = (o.y ?? chao) - chao; if (y > 2 || y + h < .5) return [];
  const L = [], c = K(o.a || 0), s = S(o.a || 0), po = (u, v, cr) => L.push({ k: 'c', pai: o.id, x: o.x + u * c + v * s, z: o.z - u * s + v * c, cr, h: Math.max(1, y + h) });
  if (o.f === 'arco') { const q = Math.max(.2, w * .11); for (const e of [-1, 1]) po(e * (w / 2 - q), 0, Math.max(q, d / 2)); return L; }
  if (['coluna', 'cone', 'esfera', 'cristal', 'tocha'].includes(o.f)) { po(0, 0, Math.max(.15, Math.min(w, d) / 2)); return L; }
  const lado = w >= d, a = Math.max(w, d), b = Math.min(w, d), r = b / 2, n = Math.min(60, Math.max(1, Math.ceil(a / Math.max(.45, b * .8)))); for (let i = 0; i < n; i++) { const t = n < 2 ? 0 : (i / (n - 1) - .5) * (a - b); lado ? po(t, 0, r) : po(0, t, r); }
  if (b > 1.4) for (const e of [-1, 1]) for (const f of [-1, 1]) po(e * (w / 2 - r * .3), f * (d / 2 - r * .3), r * .3); return L;
}
// Pisos, escadas e rampas criados no Estúdio: o herói anda por cima. chao é a altura do terreno ali
export const PISOS = []; const SOBE = new Set(['chao', 'escada', 'rampa']);
export const ehPiso = o => o.k === 'bloco' && SOBE.has(o.f) && !o.passa;
export function noPiso(x, z, chao) {
  let m = chao; for (const o of PISOS) { const s = o.s || 1, w = o.w * s / 2, d = o.d * s / 2, dx = x - o.x, dz = z - o.z; if (Math.abs(dx) > w + d || Math.abs(dz) > w + d) continue; const c = K(o.a || 0), n = S(o.a || 0), u = dx * c - dz * n, v = dx * n + dz * c; if (Math.abs(u) > w || Math.abs(v) > d) continue; const y0 = o.y ?? chao, t = o.f === 'chao' ? 1 : (d - v) / (2 * d), y = y0 + o.h * s * t; if (o.f === 'chao' && !o.pisa && y - chao > 1.6) continue; if (y > m) m = y; } return m;
}
// Muda a lista de objetos de uma região no lugar. Devolve true se mexeu em alguma coisa
export function aplica(reg, L, chao = () => 0) {
  const E = MAPA.ed, novos = MAPA.novos.filter(o => fin(o.x) && fin(o.z) && (typeof reg === 'string' ? regiao(o.x) === reg : reg(o.x))); if (!ESTUDIO && !novos.length && !Object.keys(E).length) return false;
  const vis = new Map(), presos = []; let mexeu = 0; const fora = new Set();
  for (const o of L) { if (invis(o)) continue; const c = chave(o.k, o.x, o.z), n = (vis.get(c) || 0) + 1; vis.set(c, n); const id = n > 1 ? c + '#' + n : c; if (ESTUDIO) { o.id = id; o.x0 = o.x; o.z0 = o.z; o.a0 = o.a; o.s0 = o.s; } if (id in E) presos.push([o, E[id]]); }
  // No Estúdio, cada colisão invisível sabe de quem é, para acompanhar a mão
  if (ESTUDIO) for (const o of L) { const R = !invis(o) && o.id && raioDe(o); if (R) for (const q of L) if (invis(q) && hyp(q.x - o.x, q.z - o.z) < R) (q.pais ||= []).push(o.id); }
  const soltas = [];
  for (const [o, e] of presos) {
    mexeu = 1; const R = raioDe(o), junto = R ? L.filter(q => invis(q) && hyp(q.x - o.x, q.z - o.z) < R) : [], x0 = o.x, z0 = o.z, a0 = o.a || 0, s0 = o.s || 1;
    if (!e && !UNICO.has(o.k)) { fora.add(o); junto.forEach(q => fora.add(q)); continue; } if (!e) continue;
    if (fin(e.x)) o.x = e.x; if (fin(e.z)) o.z = e.z; if (fin(e.a)) { o.a = e.a; o.ea = 1; } if (fin(e.y)) o.dy = e.y; if (fin(e.s) && e.s > 0) { const k = e.s / s0; o.s = e.s; o.es = k; if (o.cr) o.cr *= k; if (o.h) o.h *= k; }
    // e.col: a colisão foi separada da peça e fica no lugar dela
    const b = colDe(e) || o, g = (b.a || 0) - a0, k = o.es || 1; for (const q of junto) { const dx = (q.x - x0) * k, dz = (q.z - z0) * k; q.x = b.x + dx * K(g) + dz * S(g); q.z = b.z - dx * S(g) + dz * K(g); q.cr *= k; }
    if (b !== o) { o.col = b; if (o.cr) { soltas.push({ k: 'c', x: b.x, z: b.z, cr: o.cr, h: o.h, ...(ESTUDIO ? { pais: [o.id], dela: 1 } : {}) }); o.raioBase = o.cr; o.cr = 0; } }
  }
  for (const q of soltas) L.push(q);
  if (fora.size) { const q = L.filter(o => !fora.has(o)); L.length = 0; for (const o of q) L.push(o); }
  for (const n of novos) { mexeu = 1; if (n.k === 'marca') { if (ESTUDIO) EXTRAS.push({ ...n }); continue; } if (n.k === 'bloco' || n.k === 'modelo') { const o = { ...n }; EXTRAS.push(o); if (ehPiso(o)) PISOS.push(o); else L.push(...barra(o, chao(o.x, o.z))); } else { const o = { a: 0, s: 1, ...n, ea: 1, novo: 1 }; if (o.w && o.pw) o.w = o.pw; L.push(o); } }
  return !!mexeu;
}
// Moradores, acampamentos, marcos de viagem, colheita e portais: só mudam de lugar
export function muda(tipo, o, k) { const id = `${tipo}|${k}`, e = MAPA.ed[id]; if (ESTUDIO) { o.id = id; o.x0 = o.x; o.z0 = o.z; o.a0 = o.a; } if (!e) return; if (fin(e.x)) o.x = e.x; if (fin(e.z)) o.z = e.z; if (fin(e.a)) { o.a = e.a; o.ea = 1; } if (tipo === 'leilao' && colDe(e)) o.col = colDe(e); if (tipo === 'camp') { if (e.r > 0) o.r = e.r; if (e.n > 0) o.n = Math.min(20, e.n | 0); if (e.lv > 0) o.lv = e.lv | 0; } }
// ---------- desenho ----------
// No Estúdio, cada objeto guarda aqui as peças que o desenham, para acompanhar a mão na hora
export const ALCA = new Map();
export const liga = (o, h) => { if (!ESTUDIO || !o || !o.id) return; if (!ALCA.has(o.id)) ALCA.set(o.id, []); ALCA.get(o.id).push(h); };
export function ajusta(x, o) { if (o.dy) x.position.y += o.dy; if (o.novo) x.scale.setScalar(o.s || 1); else if (o.es) x.scale.multiplyScalar(o.es); liga(o, { g: x }); return x; }
