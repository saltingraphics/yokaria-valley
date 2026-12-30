// Regras do Bardo: cinco instrumentos, bênçãos para o grupo e o livro secreto que carrega a suprema. Entra no Sim como métodos.
import { NOTAS } from './data.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, TAU = 6.2832, adiff = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b)));
// Bênçãos que as pétalas de Yggdrasil podem trazer: [buff, força]
export const BENCAO = [['vel', 28], ['vatk', 26], ['dmg', 24], ['red', 22], ['reg', 2.2], ['cd', 26], ['crit', 18], ['ven', 1]];
export const BARDO = {
  // Quem ouve a música: heróis de pé dentro do alcance
  plateia(p, x, z, r, eu = 1) { return Object.values(this.pl).filter(q => !q.down && (eu || q !== p) && hyp(q.x - x, q.z - z) < r); },
  bencao(p, q, k, v, s) { this.buff(q, k, k === 'ven' ? v : r2(v * (p.c.k_coro ? 1.4 : 1)), s); },
  // Cada música escreve no livro; ele cheio é a suprema carregada
  escreve(p, n = 1) { n += (p.c.k_ouvido ? 1 : 0) + (p.c.notas || 0); const a = p.en; p.en = Math.min(100, p.en + n * 100 / NOTAS * (1 + (p.c.ult || 0) / 100)); if (p.en > 99.9) p.en = 100; if (p.en > a) this.emit('livro', p.i, Math.round(p.en * NOTAS / 100), p.en >= 100 ? 1 : 0); },
  dedilha(p, cb, k, M) { this.at(cb === 2 ? .17 : .12, () => { if (p.down) return; for (const d of cb === 2 ? [-.13, .13] : [0]) this.shoot(p, 'notinha', p.a + d, { sp: 17, l: .85, m: (cb === 2 ? .68 : .92) * k, r: .42, el: 'luz', home: 1, kb: .3 }, M); }); },
};
