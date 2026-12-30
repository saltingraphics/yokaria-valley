// Câmera viva: segue com peso, olha um pouco à frente, sente cada golpe na direção dele e respira quando o jogo acalma.
import { KF } from './poses.js';
const S = Math.sin, K = Math.cos, cl = (v, a, b) => Math.max(a, Math.min(b, v));
// Mola com passos curtos: não estoura se o quadro demorar
class Mola { constructor(w, z) { this.w = w; this.z = z; this.x = 0; this.v = 0; } vai(alvo, dt, w = this.w) { const n = Math.min(10, Math.ceil(dt * w / .4)) || 1, h = dt / n; for (let i = 0; i < n; i++) { this.v += (w * w * (alvo - this.x) - 2 * this.z * w * this.v) * h; this.x += this.v * h; } return this.x; } zera() { this.x = this.v = 0; } }
// força do tranco e para onde: positivo acompanha o golpe, negativo é o coice do tiro. Último número: quanto afunda
const TRANCO = [[/^(dhE|dhR)$/, 1.15, .15], [/^dhG$/, 1.1, -.6], [/^mlH$/, 1.5, 1], [/^(dhA|dhP)$/, -.95, 0], [/^dh/, -.85, .1], [/^(s2|mg2|ml2)$/, .9, .8], [/^ml\d$/, .75, .4], [/^(s\d|mg\d|rp\d)$/, .34, 0], [/^(bow|tr)$/, -.2, 0], [/^tp2$/, -.34, 0], [/^tp\d$/, -.16, 0], [/^te$/, -.8, 0], [/^tn$/, -1.1, 0], [/^(cast\d?|nc\d)$/, -.24, 0], [/^bA\d$/, -.18, 0], [/^(lunge|rpD)$/, 1.2, 0], [/^(leap|rpS)$/, .6, 1.7], [/^(pierce|fire|trem|alma)$/, -.8, 0], [/^(ice|guard|ceifa|valvula|rpC)$/, .2, 1], [/^ult/, .5, 1.5]];
const instante = {}; const bate = k => instante[k] ??= (KF[k].k.find(q => q[2] === 'i') || KF[k].k[1] || KF[k].k[0])[0];
export class Cine {
  constructor() { this.fx = new Mola(3.4, 1); this.fz = new Mola(3.4, 1); this.ix = new Mola(19, .5); this.iz = new Mola(19, .5); this.iy = new Mola(17, .5); this.rol = new Mola(9, .62); this.fov = new Mola(9, .72); this.dst = new Mola(3.2, 1); this.t = 0; this.cal = 0; this.act = null; }
  zera() { for (const m of Object.values(this)) if (m instanceof Mola) m.zera(); this.act = null; }
  // empurra a câmera numa direção do mundo; y afunda; z fecha a lente por um instante
  tranco(a, f, y = 0, z = 0) { f = cl(f, -2, 2); this.ix.v += S(a) * f * 2.1; this.iz.v += K(a) * f * 2.1; this.iy.v -= y * 1.7; this.fov.v -= z * 26; }
  tomba(v) { this.rol.v += v; }
  // o: v velocidade 0..1, d direção do passo, a direção da mira, yaw da câmera, dash (direção ou nada), luta, act golpe de agora, T3 terceira pessoa, q balanço escolhido
  tick(dt, o) {
    this.t += dt; const q = o.q, A = o.act; if (A && A !== this.act) { this.act = A; this.ja = 0; } if (!A) this.act = null;
    if (A && !this.ja && A.t / A.d >= bate(A.k)) { this.ja = 1; const T = TRANCO.find(t => t[0].test(A.k)); if (T && !o.solto) this.tranco(o.a, T[1], T[2], Math.abs(T[1]) > .7 ? Math.abs(T[1]) * .55 : 0); }
    const v = Math.min(1, o.v), l = (o.T3 ? .5 : 1.25) * v, m = o.luta ? o.T3 ? .25 : .75 : 0, D = o.dash !== undefined;
    // olha para onde se vai e, na luta, um pouco para onde se mira
    const w = D ? 7 : 3.4, X = this.fx.vai(S(o.d) * l + S(o.a) * m, dt, w), Z = this.fz.vai(K(o.d) * l + K(o.a) * m, dt, w);
    const lado = D ? S(o.dash - o.yaw) : 0, giro = v > .1 ? S(o.d - o.yaw) * v : 0; this.cal = v < .05 && !o.luta && !A ? Math.min(1, this.cal + dt * .16) : Math.max(0, this.cal - dt * 1.6); const c = this.cal * this.cal * (3 - 2 * this.cal);
    const rol = this.rol.vai(-lado * .05 - giro * (o.T3 ? .012 : .006), dt), f = this.fov.vai(D ? 6.5 : v * .9, dt, D ? 15 : 8), d = this.dst.vai((o.luta ? .055 : 0) + v * .025 - c * .075, dt);
    return { x: X, z: Z, y: S(this.t * .8) * .035 * c * q, d: 1 + d, f: f * (o.T3 ? 1.25 : 1) * q, r: rol * q * 1.4, ix: this.ix.vai(0, dt) * q * (o.T3 ? .7 : 1.5), iy: this.iy.vai(0, dt) * q * (o.T3 ? .7 : 1.4), iz: this.iz.vai(0, dt) * q * (o.T3 ? .7 : 1.5), k: D ? 6.2 : 10 };
  }
}
