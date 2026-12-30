// Vida no repouso: respiração irregular, olhar que procura, peso que muda de perna e gestos sorteados.
// Tudo passa por molas criticamente amortecidas, então nada começa nem termina em tranco. Cada corpo tem o seu tempo.
const S = Math.sin, PI = Math.PI, ss = x => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (6 * x - 15) + 10); };
export const env = (u, a = .28, b = .32) => ss(u / a) * ss((1 - u) / b); // entra e sai macio
export class Vivo {
  constructor(o = {}) { this.o = { olho: 5.2, corpo: 2.4, ritmo: 1.9, cada: 5, dura: 2.6, ...o }; this.fr = Math.random() * 6; this.q = [0, 0, 0, 0, 0, 0]; this.ay = this.ax = 0; this.lado = Math.random() < .5 ? -1 : 1; this.tO = Math.random() * 2; this.tP = Math.random() * 4; this.tG = 1.5 + Math.random() * this.o.cada; this.s1 = Math.random() * 50; this.g = -1; this.gu = 0; this.t = 0; this.resp = this.olhaY = this.olhaX = this.peso = this.n1 = this.n2 = 0; }
  mola(i, v, w, dt) { const q = this.q; const h = dt > .025 ? 2 : 1; dt /= h; for (let k = 0; k < h; k++) { q[i + 1] += (w * w * (v - q[i]) - 2 * w * q[i + 1]) * dt; q[i] += q[i + 1] * dt; } return q[i]; }
  // calmo: 1 parado, 0 em ação. n: quantos gestos esse corpo sabe
  tick(dt, calmo = 1, n = 0) {
    const o = this.o, t = this.t += dt; this.fr += dt * o.ritmo * (1 + .16 * S(t * .23 + this.s1)); this.resp = S(this.fr + .42 * S(this.fr)); // inspira mais rápido do que solta
    if ((this.tO -= dt) < 0) { const longe = Math.random(); this.tO = 1.3 + Math.random() * 3.6; if (longe < .34) { this.ay = 0; this.ax = 0; } else { this.ay = (Math.random() * 2 - 1) * (longe > .8 ? 1 : .6); this.ax = (Math.random() - .45) * .5; } }
    if ((this.tP -= dt) < 0) { this.tP = 3.2 + Math.random() * 4.6; this.lado = -this.lado * (.55 + Math.random() * .45); if (Math.abs(this.lado) < .4) this.lado = Math.sign(this.lado || 1); }
    this.olhaY = this.mola(0, this.ay * calmo, o.olho, dt); this.olhaX = this.mola(2, this.ax * calmo, o.olho * .9, dt); this.peso = this.mola(4, this.lado * calmo, o.corpo, dt);
    this.n1 = S(t * .73 + this.s1) * .6 + S(t * 1.21 + this.s1 * 1.7) * .4; this.n2 = S(t * .57 + this.s1 * 2.3) * .6 + S(t * 1.39 + this.s1) * .4;
    if (this.g >= 0) { this.gu += dt / this.gd; if (calmo < .5) this.gx = Math.max(0, (this.gx ?? 1) - dt * 6); if (this.gu >= 1 || this.gx <= 0) { this.g = -1; this.tG = o.cada * (.6 + Math.random() * .9); } }
    else if (n && calmo > .9 && (this.tG -= dt) < 0) { let k = Math.random() * n | 0; if (k === this.ult && n > 1) k = (k + 1) % n; this.g = this.ult = k; this.gu = 0; this.gx = 1; this.gd = o.dura * (.85 + Math.random() * .4); }
    this.ge = this.g >= 0 ? env(this.gu) * this.gx : 0; return this;
  }
}
// ---------- gestos dos bichos de pé: somam na pose P do Bipede ----------
const BP = {
  coca(P, e, u) { P.rx -= 2.15 * e; P.rz -= .25 * e; P.re -= 1.35 * e + S(u * 46) * .16 * e; P.hx += .2 * e; P.cz += .1 * e; },
  alonga(P, e, u) { P.cx -= .34 * e; P.rz += 1.05 * e; P.lz += 1.05 * e; P.re -= .75 * e; P.le -= .75 * e; P.hx -= .3 * e; P.y += .035 * e; P.jw += .55 * env(u, .5, .4); },
  vigia(P, e, u) { P.cy += S(u * PI * 2) * .42 * e; P.cx += .1 * e; P.hx -= .1 * e; P.y -= .02 * e; },
  bufa(P, e, u) { const b = S(u * PI * 4); P.cx += (.16 + b * .14) * e; P.y -= (.03 + b * .015) * e; P.rz += .16 * b * e; P.lz += .16 * b * e; P.jw += .2 * e * (1 - b); },
  confere(P, e, u) { P.rx -= .85 * e; P.re -= .7 * e; P.wr += S(u * PI * 2) * .5 * e; P.hx += .22 * e; P.cy += .2 * e; },
  estala(P, e, u) { P.cz += S(u * PI * 2) * .2 * e; P.hx -= .06 * e; P.rz += .1 * e; P.lz += .1 * e; P.cx -= .08 * e; },
};
const BL = { leve: ['coca', 'vigia', 'confere', 'estala'], peso: ['bufa', 'estala', 'alonga', 'vigia'], voa: ['vigia', 'alonga', 'estala'] };
export const gBip = d => BL[d.voa ? 'voa' : d.peso ? 'peso' : 'leve'];
export const fazBip = (P, L, V) => { if (V.g >= 0) BP[L[V.g]](P, V.ge, V.gu); };
// ---------- quatro patas: somam em A, que o Quad já amortece ----------
const QP = [
  (A, e, u) => { A.nx = (A.nx || 0) + (.52 + S(u * 40) * .035) * e; A.px = (A.px || 0) + .06 * e; A.hy = (A.hy || 0) + S(u * PI * 2) * .24 * e; }, // fareja
  (A, e, u) => { const k = S(u * 58) * Math.exp(-u * 1.6) * e; A.pz = (A.pz || 0) + k * .15; A.hz = (A.hz || 0) - k * .55; A.ty = (A.ty || 0) + k * .5; A.ear = (A.ear || 0) + k * .5; }, // sacode o pelo
  (A, e) => { A.px = (A.px || 0) + .15 * e; A.y = (A.y || 0) - .07 * e; A.z = (A.z || 0) - .09 * e; A.hx = (A.hx || 0) - .12 * e; A.nx = (A.nx || 0) - .3 * e; A.jaw = (A.jaw || 0) + .35 * e; }, // espreguiça
  (A, e, u) => { A.nx = (A.nx || 0) - .3 * e; A.ny = (A.ny || 0) + S(u * PI * 2) * .5 * e; A.ear = (A.ear || 0) + .25 * e; A.y = (A.y || 0) + .015 * e; }, // escuta
];
export const nQuad = QP.length, fazQuad = (A, V) => { if (V.g >= 0) QP[V.g](A, V.ge, V.gu); };
// ---------- heróis: gestos de cada classe, dois ou três por classe, sempre com a mão livre ----------
const olhaMao = (P, e) => { P.headX += .2 * e; P.headY += .34 * e; };
export const GESTO = {
  espada: [(P, e, u) => { P.aLx -= 2.1 * e; P.aLz -= .1 * e; P.fLx -= 1.3 * e; P.headY += S(u * PI * 2) * .42 * e; P.cy += S(u * PI * 2) * .13 * e; P.headX -= .06 * e; }, (P, e, u) => { const k = S(u * PI * 2); P.headZ += k * .26 * e; P.cz += k * .07 * e; P.aLz += .22 * e; P.aLx += k * .2 * e; }],
  arco: [(P, e, u) => { P.headY += S(u * PI * 2) * .5 * e; P.cy += S(u * PI * 2) * .2 * e; P.cx += .08 * e; P.hipY -= .012 * e; }, (P, e) => { P.cz += .12 * e; P.headZ -= .16 * e; P.headY += .25 * e; }],
  mago: [(P, e, u) => { P.aLx -= 2.25 * e; P.aLz += .22 * e; P.fLx -= 1.05 * e; P.headX += .1 * e; P.headZ += S(u * PI * 2) * .08 * e; }, (P, e, u) => { P.aLx -= .95 * e; P.fLx -= .95 * e; P.aLz += .12 * e + S(u * PI * 4) * .12 * e; olhaMao(P, e); }],
  necro: [(P, e, u) => { P.aLx -= .8 * e; P.fLx -= .8 * e; P.aLz += .1 * e + S(u * PI * 4) * .1 * e; olhaMao(P, e); P.cx += .06 * e; }, (P, e) => { P.headZ += .34 * e; P.headX += .06 * e; P.cz -= .07 * e; }],
  pist: [(P, e) => { P.cy -= .3 * e; P.headY -= .5 * e; P.headX -= .05 * e; P.hipX += .014 * e; }, (P, e, u) => { const k = S(u * PI * 2); P.hipX += k * .016 * e; P.hz += k * .05 * e; P.cz -= k * .08 * e; P.headZ += k * .1 * e; }],
  eng: [(P, e, u) => { P.aLx -= 2.1 * e; P.aLz += S(u * PI * 4) * .16 * e; P.fLx -= 1.3 * e; P.headX -= .06 * e; P.cx -= .05 * e; }, (P, e) => { P.cx -= .22 * e; P.headX -= .2 * e; P.aLz += .5 * e; P.aLx += .25 * e; P.fLx -= .5 * e; }],
  bardo: [(P, e, u) => { const k = S(u * PI * 6); P.cz += k * .06 * e; P.headZ += k * .13 * e; P.hipX += k * .012 * e; P.aLx -= .55 * e; P.fLx -= .6 * e; P.aLz += (.3 + k * .15) * e; }, (P, e) => { P.headX -= .16 * e; P.headZ += .12 * e; P.cx -= .07 * e; P.aLz += .35 * e; }],
  malog: [(P, e, u) => { const k = S(u * PI * 2); P.headZ += k * .34 * e; P.headX -= .05 * e; P.cz += k * .05 * e; }, (P, e, u) => { const b = S(u * PI * 4); P.cx += (.05 + b * .06) * e; P.hipY -= (.012 + b * .006) * e; P.headX -= .1 * e; }],
  weld: [(P, e, u) => { P.aLx -= 1.6 * e; P.aLz += S(u * PI * 4) * .14 * e; P.fLx -= 1.2 * e; olhaMao(P, e); }, (P, e, u) => { P.cx -= .16 * e; P.headX -= .18 * e; P.headY += S(u * PI * 2) * .4 * e; P.aLz += .45 * e; P.fLx -= .6 * e; }],
  reaper: [(P, e, u) => { P.py += .1 * e; P.cy += S(u * PI * 2) * .26 * e; P.headZ += .16 * e; P.aLz += .4 * e; P.aLx -= .3 * e; }, (P, e) => { P.aLx -= .85 * e; P.fLx -= .75 * e; P.aLz += .1 * e; olhaMao(P, e); P.headZ += .1 * e; }],
};
