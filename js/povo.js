// Moradores com rotina: saem de casa de manhã, trabalham, se juntam na praça no fim da tarde e entram em casa à noite ou quando chove.
// Só enfeite: quem vende ou dá missão continua no posto o dia todo, para ninguém ficar sem loja.
import * as THREE from 'three';
import { Kit, TM, OL, mesh } from './mats.js';
import { memo } from './rig.js';
import { H, OBJ, solve } from './terrain.js';
import { KX, KCASAS } from './kaze.js'; import { wvilas } from './vastogente.js';
import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, gira = (a, b) => Math.atan2(S(b - a), K(b - a));
const lar = o => { const a = o.r ? Math.atan2(-o.x || .001, (167 - o.z) * .6) : Math.atan2(-o.x, 46 - o.z), d = o.v === 3 ? 2.5 : 2.1; return { x: o.x, z: o.z, a, d, f: 5 }; }, larJ = o => ({ x: o.x, z: o.z, a: o.a, d: o.d / 2, f: o.d / 2 + 2.4 });
const casas = OBJ.filter(o => o.k === 'casa' && o.v !== 4);
// gente: [corpo, cara, roupa, serviço, pontos do serviço]
export const VILAS = [
  { n: 'vila', c: [0, 46], roda: [0, 46, 4.3], casas: casas.filter(o => o.z < 120).map(lar), gente: [
    [['espada', { h: 7, hc: 5, sk: 2, ey: 1, al: 2 }, 'nroca'], 'carrega', [[-4.5, 56], [6.5, 40]]], [['mago', { g: 1, h: 2, hc: 3, sk: 1, ey: 3 }, 'nolga'], 'varre', [[3.5, 51.5]]],
    [['arco', { g: 1, h: 6, hc: 2, sk: 3, ey: 2, ac: 1 }, 'nroca2'], 'colhe', [[-7, 34], [-10, 33]]], [['espada', { h: 3, hc: 1, sk: 0, ey: 4 }, 'nnilo'], 'conserta', [[6.5, 58]]], [['mago', { h: 8, hc: 11, sk: 1, ey: 0, al: 2 }, 'nroca2'], 'passeia', [[-6, 45], [2, 39], [6, 47], [-1, 52]]]] },
  { n: 'reino', c: [0, 170], roda: [0, 167, 4.6], casas: casas.filter(o => o.z > 120).map(o => lar({ ...o, r: 1 })), gente: [
    [['arco', { h: 9, hc: 2, sk: 2, ey: 2 }, 'nroca'], 'carrega', [[-7, 152], [7, 182]]], [['mago', { g: 1, h: 4, hc: 6, sk: 0, ey: 5, ac: 1 }, 'nolga'], 'varre', [[6, 157]]],
    [['espada', { h: 0, hc: 4, sk: 3, ey: 1, al: 2 }, 'nbalt'], 'passeia', [[-6, 158], [6, 170], [-5, 180]]], [['mago', { g: 1, h: 1, hc: 1, sk: 2, ey: 6 }, 'ncica'], 'colhe', [[-4, 186], [-6, 189]]], [['espada', { h: 6, hc: 0, sk: 1, ey: 3 }, 'nnilo'], 'conserta', [[16, 185]]]] },
  { n: 'kvila', c: [KX, 850], roda: [KX, 830, 4.6], casas: KCASAS.filter(o => o.z > 780).map(larJ), gente: [
    [['espada', { h: 9, hc: 0, sk: 1, ey: 2, al: 2 }, 'kgoro'], 'carrega', [[KX - 5, 895], [KX + 5, 860]]], [['mago', { g: 1, h: 3, hc: 0, sk: 0, ey: 4, ac: 3 }, 'kmomo'], 'varre', [[KX + 5, 845]]],
    [['arco', { h: 0, hc: 1, sk: 1, ey: 1 }, 'kren'], 'conserta', [[KX - 8, 880]]], [['mago', { g: 1, h: 5, hc: 3, sk: 1, ey: 3 }, 'kkiku'], 'passeia', [[KX - 5, 850], [KX + 4, 870], [KX + 4, 890]]], [['arco', { g: 1, h: 6, hc: 10, sk: 0, ey: 5 }, 'knagi'], 'colhe', [[KX - 22, 843], [KX - 26, 848]]]] },
];
const FALA = { dia: ['Dia bonito para trabalhar.', 'Se vir o Brom, diga que devo a ele um martelo.', 'Cuidado na estrada, viu?', 'Hoje rendeu bastante.', 'Opa! Bom te ver por aqui.'], manha: ['Bom dia! Que neblina, hein?', 'Mal saí da cama e já tem serviço.', 'Cheiro de pão quente logo cedo…'], tarde: ['Por hoje chega. Bora para a praça?', 'O céu está lindo agora.', 'Senta aí, conta como foi a viagem.'], noite: ['Já é tarde, vou para casa.', 'As lanternas já acenderam. Boa noite!'], chuva: ['Corre, vai molhar tudo!', 'Eita, lá vem água!'] };
const caixa = () => memo('pvcx', () => { const k = new Kit(); k.box(.52, .4, .42, '#b8834f', [0, 0, 0], undefined, .03); for (const y of [-.13, .13]) k.box(.56, .07, .46, '#8a5a34', [0, y, 0], undefined, .02); for (let i = 0; i < 5; i++) k.ball(.1, ['#e0563e', '#f0b545'][i % 2], [-.17 + (i % 3) * .17, .22, i < 3 ? -.08 : .09], undefined, undefined, 8); return k.geo(); });
const vassoura = () => memo('pvvs', () => { const k = new Kit(); k.cyl(.024, .028, 1.35, '#9a6a3f', [0, .82, 0], undefined, 7); k.cyl(.05, .15, .34, ['#d9b45f', '#f0d58a'], [0, .15, 0], undefined, 9); k.cyl(.056, .056, .06, '#a8402f', [0, .31, 0], undefined, 9); return k.geo(); });
const cesta = () => memo('pvce', () => { const k = new Kit(); k.cyl(.3, .22, .26, ['#a8743f', '#d1a05f'], [0, .13, 0], undefined, 12); for (let i = 0; i < 7; i++) k.ball(.085, ['#ff8fae', '#ffd66b', '#7fbf5a'][i % 3], [S(i * .9) * .15, .28, K(i * .9) * .15], undefined, undefined, 7); return k.geo(); });
const banco = () => memo('pvbc', () => { const k = new Kit(); k.box(1.1, .09, .5, '#a4713f', [0, .52, 0], undefined, .02); for (const x of [-.44, .44]) for (const z of [-.17, .17]) k.box(.08, .5, .08, '#7a4f2c', [x, .25, z]); k.box(.42, .1, .3, '#c99a5f', [.12, .61, .02], [0, .4, 0], .02); return k.geo(); });
export class Povo {
  constructor(sc) { this.sc = sc; this.V = [...VILAS, ...wvilas()].map(v => ({ ...v, L: null })); this.nasce = 0; this.fala = 5; }
  // onde cada um devia estar agora
  quer(v, p, i, day, chove) { if (chove || day < .272 + i * .009 || day > .752 + i * .008) return 'casa'; if (day > .66 || day > .475 && day < .515) return 'praca'; return 'servico'; }
  alvo(v, p, i, e) { if (e === 'casa') { const h = p.lar; return [h.x + S(h.a) * h.f, h.z + K(h.a) * h.f]; } if (e === 'praca') { const a = i * 1.257 + .5; return [v.roda[0] + S(a) * v.roda[2], v.roda[1] + K(a) * v.roda[2]]; } return p.P[p.ip % p.P.length]; }
  tick(dt, me, day, chove, Hero, fx, snd, bolhas) {
    this.nasce -= dt; for (const v of this.V) {
      const D = Math.hypot(me.x - v.c[0], me.z - v.c[1]); if (D > 240 && v.vz && v.L) { for (const p of v.L) { this.sc.remove(p.o); if (p.solto) this.sc.remove(p.obj); p.h.dispose(); } v.L = null; } if (D > 95) { if (v.L) for (const p of v.L) p.o.visible = false; v.vi = 0; continue; }
      if (!v.L) v.L = []; if (v.L.length < Math.min(v.gente.length, LITE ? v.vz ? 5 : 3 : v.vz ? 20 : 9) && this.nasce < 0) { this.nasce = .25; const i = v.L.length, [G, s, P] = v.gente[i], h = new Hero(...G, 0, 'povo'), o = new THREE.Group(); o.add(h.g); this.sc.add(o); const p = { h, o, s, P, ip: 0, lar: v.casas[(i * 2 + (i > 1 ? 1 : 0)) % v.casas.length], a: 0, x: 0, z: 0, e: '', w: 0, dentro: 0, novo: 1, pr: 0, lado: 0 }; if (s === 'carrega') { p.obj = mesh(caixa(), TM.base, OL.a, [0, .7, .5]); p.obj.scale.setScalar(.78); h.g.add(p.obj); } if (s === 'varre') { p.obj = mesh(vassoura(), TM.base, OL.a, [.16, 0, .42]); h.g.add(p.obj); } if (s === 'colhe' || s === 'conserta') { p.obj = mesh(s === 'colhe' ? cesta() : banco(), TM.base, OL.a); this.sc.add(p.obj); p.solto = 1; } v.L.push(p); }
      v.L.forEach((p, i) => this.passo(dt, v, p, i, me, day, chove, fx, snd)); v.vi = 1;
    }
    if ((this.fala -= dt) < 0) { this.fala = 6 + Math.random() * 7; const L = []; for (const v of this.V) for (const p of v.L || []) if (p.o.visible && !p.dentro && Math.hypot(p.x - me.x, p.z - me.z) < 10 && !bolhas.some(b => b.o === p)) L.push(p); if (L.length) { const p = L[Math.random() * L.length | 0], F = FALA[chove ? 'chuva' : p.e === 'casa' ? 'noite' : day < .36 ? 'manha' : day > .66 ? 'tarde' : 'dia']; bolhas.push({ o: p, t: F[Math.random() * F.length | 0], l: 0, d: 4.2 }); } }
  }
  passo(dt, v, p, i, me, day, chove, fx, snd) {
    const e = this.quer(v, p, i, day, chove); if (e !== p.e) { p.e = e; p.w = 0; p.ch = 0; }
    let [X, Z] = this.alvo(v, p, i, e); if (p.novo || !v.vi) { p.novo = 0; const q = { x: X, z: Z }; solve(q, .4); p.x = q.x; p.z = q.z; p.dentro = e === 'casa' ? 1 : 0; p.a = Math.random() * 6; p.pr = p.dentro; }
    let vel = 0, giro = p.a, d = Math.hypot(X - p.x, Z - p.z); const pm = Math.hypot(p.x - me.x, p.z - me.z), corre = chove && e === 'casa', L = p.lar;
    // porta: entra andando reto para dentro e some; sai do mesmo jeito
    if (e === 'casa' && (d < .7 || p.pr > 0)) { p.pr = Math.min(1, p.pr + dt * (corre ? 1.5 : .7)); giro = L.a + Math.PI; vel = p.pr < 1 ? .8 : 0; if (p.pr >= 1 && !p.dentro) { p.dentro = 1; if (pm < 16) snd.play('poe', 300, { v: .5 }); } }
    else if (p.pr > 0) { p.dentro = 0; p.pr = Math.max(0, p.pr - dt * .7); giro = L.a; vel = .8; }
    else if (d > (p.ch ? 1.2 : .45)) { p.ch = 0; const s = corre ? 3.9 : 1.6; if (p.dv > 0) { p.dv -= dt; giro = Math.atan2(X - p.x, Z - p.z) + p.lado; } else giro = Math.atan2(X - p.x, Z - p.z); if (pm > 1.1 || corre) { const q = { x: p.x + S(p.a) * s * dt, z: p.z + K(p.a) * s * dt }; solve(q, .4); const an = Math.hypot(q.x - p.x, q.z - p.z) / (s * dt + 1e-6), pd = d - Math.hypot(X - q.x, Z - q.z); p.x = q.x; p.z = q.z; vel = corre ? 1 : .72; p.pre = (an < .5 || pd < s * dt * .15) && !(p.dv > 0) ? (p.pre || 0) + dt : Math.max(0, (p.pre || 0) - dt); if (p.pre > .5) { p.pre = 0; p.dv = 1.1; p.lado = (p.ls = -(p.ls || 1)) * 1.35; } } }
    else { p.ch = 1; p.w += dt; // chegou: faz o que veio fazer
      if (e === 'praca') { giro = Math.atan2(v.roda[0] - p.x, v.roda[1] - p.z) + (i % 2 ? .9 : -.9); if (p.w > 5 + i * 1.7) { p.w = 0; if (Math.random() < .4) { p.h.em = 1.3; } } }
      else if (p.s === 'varre') { giro = p.a0 = (p.a0 ?? p.a) + dt * .16; } else if (p.s === 'colhe') { giro = p.a; if (p.w % 2.3 < dt) p.h.play('pick'); if (p.w > 14) { p.w = 0; p.ip++; } }
      else if (p.s === 'conserta') { giro = Math.atan2((p.ox ?? p.x) - p.x, (p.oz ?? p.z) - p.z); if (p.w % 1.5 < dt) { p.h.play('hammer'); if (pm < 22) { setTimeout(() => fx.burst(p.ox, H(p.ox, p.oz) + .7, p.oz, ['#ffd27a', '#c99a5f'], 5, { v: 2, s: .1 }), 330); } } }
      else if (p.w > (p.s === 'carrega' ? 1.6 : 4)) { p.w = 0; p.ip++; } if (pm < 2.2 && p.s !== 'conserta') giro = Math.atan2(me.x - p.x, me.z - p.z); }
    p.a += gira(p.a, giro) * Math.min(1, dt * 7); const g = p.o, dn = p.pr * (L.f - L.d + .3), perto = Math.hypot(me.x - p.x, me.z - p.z) < 62; g.visible = !p.dentro && perto; const x = p.x - S(L.a) * dn, z = p.z - K(L.a) * dn; g.position.set(x, H(p.x, p.z) + p.pr * .12, z); g.scale.setScalar(p.pr > .85 ? Math.max(.02, 1 - (p.pr - .85) * 6.4) : 1); p.h.g.rotation.y = p.a;
    if (p.obj) { const tr = e === 'servico' && p.ch; if (p.solto) { p.obj.visible = perto && e === 'servico' && !!p.ch; if (tr && !p.pos) { p.pos = 1; p.ox = p.x + S(p.a) * .8; p.oz = p.z + K(p.a) * .8; p.obj.position.set(p.ox, H(p.ox, p.oz), p.oz); p.obj.rotation.y = p.a; } if (!tr) p.pos = 0; } else if (p.s === 'varre') { const q = tr ? S(p.w * 3.4) : 0; p.obj.visible = e === 'servico'; p.obj.rotation.set(tr ? -.42 : -.12, 0, q * .42); p.obj.position.x = .16 + q * .12; if (tr && pm < 20 && Math.random() < dt * 5) fx.part(p.x + S(p.a) * .8 + q * .3, H(p.x, p.z) + .1, p.z + K(p.a) * .8, q * .8, .4, 0, '#d8c39a', .14, .6, 3, .3, 1.5, 1); } else p.obj.visible = e === 'servico' && p.ip % 2 === 0; }
    if (g.visible) { if (pm < 45) p.h.tick(dt, { v: vel }); }
  }
}
