// Na criação, tocar numa habilidade faz o herói do palco usar ela de verdade: uma luta escondida dá os mesmos efeitos do jogo.
import { Sim } from './sim.js'; import { newProfile, clean, MOBS } from './data.js'; import { PISOS } from './mapaedit.js'; import { ALTO } from './palco3d.js';
const S = Math.sin, K = Math.cos, ID = 'palco', FORA = new Set(['dmg', 'die', 'hurt', 'heal', 'lvl', 'chat', 'toast', 'cool', 'drop', 'esquivou', 'join', 'sys', 'msg']);
// Onde a habilidade cai, em passos à frente do herói
const LONGE = { adaga: [3, 2, 3, 3, 2.4], guerra: [2.6, 2.4, 2, 2.6, 2.4], espada: [3, 1.4, 1, 1.6, 2.4], dread: [1.6, 1.6, 2.4, 3, 4.6], bardo: [3, 2.6, 2, 2, 2], eng: [2.6, 1.4, 3.4, 1.8, 3], necro: [3.6, 3, 2.4, 3, 2.6] };
let sim = null, D = null; const piso = p => ({ k: 'bloco', f: 'chao', x: p.x, z: p.z, a: 0, s: 1, w: 2.5, d: 2.5, h: ALTO });
// G: { sc, fx, HS, evento, tropas, em(net, f), limpa() } vem do main.js, dono do desenho
export function usa(G, hero, cls, i, pos, ang) {
  fim(G); if (!sim) { sim = new Sim(); sim.spawn2 = sim.spawn; sim.wb.tick = () => { }; sim.E = { tick() { }, died() { }, view: () => ({ ev: [], ac: [] }), L: [], modsM: () => [] }; }
  const s = sim; s.pl = {}; s.mb.clear(); s.sv.clear(); s.pr = []; s.ar = []; s.q = []; s.ev = []; s.spawn = s.spawn2; const v = newProfile('Palco', cls, {}, hero.arma); v.lv = 60; const p = s.join(ID, clean(v)); s.ev = []; Object.assign(p, { x: pos.x, z: pos.z, a: ang, en: 100, mp: p.c.mp, ca: 0, inv: 1e9 });
  const L = (LONGE[hero.arma] || LONGE[cls] || [])[i] ?? 3.2, x = pos.x + S(ang) * L, z = pos.z + K(ang) * L, k = Object.keys(MOBS).find(q => !MOBS[q].boss && !MOBS[q].elite && !MOBS[q].still && !MOBS[q].mv && !MOBS[q].calm), alvo = [];
  for (const [f, l] of [[0, 0], [.9, 1.1], [.7, -1.2]]) { const m = s.spawn({ k, x, z, r: 0, lv: 60 }, -1, x, z); if (!m) continue; m.x = m.hx = x + S(ang) * f + K(ang) * l; m.z = m.hz = z + K(ang) * f - S(ang) * l; m.hp = m.mh = 1e9; m.d = { ...m.d, still: 1, dmg: 0, sp: 0 }; m.at = 0; m.ag = 1e9; alvo.push(m); }
  s.spawn = () => null; const chao = piso(pos); PISOS.push(chao); const h = { id: ID, h: hero, x: pos.x, z: pos.z, a: ang, v: 0, y: hero.g.position.y, rk: '', w: 2 }; G.HS.set(ID, h);
  D = { h, p, pos, ang, chao, alvo, t: 0, d: G.dura ? G.dura(hero.arma || cls, i) || 6 : i === 4 ? 6 : hero.arma === 'guerra' && i > 1 ? 7 : cls === 'eng' || cls === 'necro' ? 5 : 3.8, net: { me: '', solo: true, s: { pl: s.pl, day: .4 }, pv: { v: p.v } } }; s.skill(p, { i, x, z }); return D.d;
}
export const ativo = () => !!D;
export function tick(G, dt, hero) {
  if (!D) return; if (D.h.h !== hero || D.t > D.d) return fim(G); const s = sim, p = D.p; D.t += dt; D.h.a = hero.g.rotation.y; D.ac = Math.min(.25, (D.ac || 0) + dt);
  while (D.ac > .02) { D.ac -= .02; p.x = D.pos.x; p.z = D.pos.z; p.a = D.ang; for (const m of D.alvo) m.ag = s.t; s.step1(.02); }
  G.em(D.net, () => { for (const e of s.ev.splice(0)) { if (e[0][0] === '@') continue; if (e[0] === 'dmg') { const m = D.alvo.find(q => q.i === e[1]); if (m) G.batida(m.x, m.z, e[6], D.ang, e[5]); continue; } if (!FORA.has(e[0])) try { G.evento(e); } catch (x) { console.warn('palco', e[0], x); } } G.tropas(s.svView(p), dt); });
}
export function fim(G) { if (!D) return; const d = D; D = null; const n = PISOS.indexOf(d.chao); if (n >= 0) PISOS.splice(n, 1); G.HS.delete(ID); if (sim) { sim.sv.clear(); sim.pr = []; sim.ar = []; sim.q = []; sim.ev = []; } G.em(d.net, () => G.tropas([], 0)); G.limpa(d.h); }
