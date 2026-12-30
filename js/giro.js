// Giro da câmera com o mouse. O navegador às vezes manda um movimento falso, grande e ao contrário, quando recoloca o cursor preso no meio da tela.
// A mão não faz isso: para inverter ela passa pelo zero. Movimento suspeito espera o próximo; se ele confirma, os dois valem, senão o falso é jogado fora.
const eixo = () => ({ u: 0, t: -1e9, g: 0, p: null });
export class Giro {
  constructor() { this.zera(); this.fora = 0; }
  zera() { this.x = eixo(); this.y = eixo(); }
  // e: eixo; d: quanto andou; t: hora em ms. Devolve quanto girar
  um(e, d, t) {
    if (!d) return 0; let soma = 0; if (t - e.t > 140) { e.u = e.g = 0; }
    if (e.p) { const p = e.p; e.p = null; if (t - p.t < 90 && Math.sign(d) === Math.sign(p.d) && Math.abs(d) > Math.abs(p.d) * (p.v ? .3 : .12)) { soma = p.d; e.u = p.d; e.g = Math.abs(p.d); } else this.fora++; }
    const a = Math.abs(d), vira = e.u * d < 0 && Math.abs(e.u) > 14 && a > 24, salto = a > 180 && a > e.g * 4; if (!soma && (vira || salto)) { e.p = { d, t, v: vira }; e.t = t; return 0; }
    e.u = d; e.g = Math.max(a, e.g * .8); e.t = t; return soma + d;
  }
  move(dx, dy, t) { return [this.um(this.x, dx, t), this.um(this.y, dy, t)]; }
}
