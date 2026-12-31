// Dread Knight: veste a Kaia num herói comum. O corpo comum continua andando, caindo e montando; a camada dela entra por cima.
import { kaia } from './kaiacorpo.js'; import { Traje, palTraje } from './trajes10.js';
const CARA = { dk0: 'esforco', dk1: 'esforco', dk2: 'esforco', dk3: 'brava', dk4: 'shut', dk5: 'brava', dk6: 'brava', dk7: 'shut', dk8: 'shut' };
export const ROSTO = { g: 1, sk: 0, ey: 4, h: 1, hc: 8, mk: 0 };
export function vesteDread(h) {
  const Q = h.quemTraje; if (Q && Q.peito != null) h.palTraje = palTraje(Q.peito); const c = h.dk = kaia(h); if (Q) { if (Q.elmo != null) c.presilha.visible = false; h.traje = new Traje(h, Q, c.lombar); if (Q.peito === 5) c.capa(true); }
  const E = c.esg, solta = h.dispose, como = f => (...a) => { h.cls = 'espada'; try { return f.apply(h, a); } finally { h.cls = 'dread'; } }, tick = como(h.tick), play = como(h.play), arma = como(h.setWeapon); h.cls = 'dread'; h.setWeapon = (...a) => { arma(...a); if (h.wp) h.wp.visible = false; };
  h.play = (k, d) => { if (E.tem(k)) { h.act = null; h.soft = 0; h.idl = 0; h.em = 0; E.play(k, d); return; } if (E.ativo) { if (k === 'hurt' || /^id/.test(k)) return; E.para(); } play(k, d); };
  h.tick = (dt, o = {}) => { if (E.ativo) h.idl = 0; c.antes(); tick(dt, o); c.depois(Math.max(dt, 1e-4), o); if (E.ativo && !h.hum && !o.down) h.mood(E.k === 'dk4' && E.t * E.esc > .8 || E.k === 'dk5' && E.t * E.esc > .78 ? 'brava' : CARA[E.k] || 'decidida'); };
  h.dispose = () => { c.solta(); solta.call(h); }; return h;
}
