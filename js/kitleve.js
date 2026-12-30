// Kit para as peças do estúdio: no celular as mesmas formas saem com menos lados
import { Kit } from './mats.js'; import { LITE } from './device.js';
const q = (n, m) => LITE ? Math.max(m, Math.round(n * .6)) : n;
export class KitP extends Kit { constructor() { super(1); } ball(R, c, p, s, r, n = 16) { return super.ball(R, c, p, s, r, q(n, 6)); } cyl(a, b, h, c, p, r, n = 14) { return super.cyl(a, b, h, c, p, r, q(n, 5)); } }
