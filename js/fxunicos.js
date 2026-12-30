// Aparência dos itens únicos: cada um deixa a própria marca na habilidade que muda, e um fiozinho dela no herói que o usa.
import { UNICOS, corU, CU } from './unicos.js';
import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), N = n => LITE ? Math.ceil(n * .5) : n;
// f efeitos, x y z centro, a direção, c cor. As formas: 0 brilho, 1 estrela, 2 folha/pétala, 3 bola macia
const AP = {
  sol(f, x, y, z, a, c) { f.ring(x, z, 3.4, c, .5); for (let i = 0; i < N(14); i++) { const q = i / 14 * 6.28; f.part(x + S(q) * .7, y, z + K(q) * .7, S(q) * 7, .6, K(q) * 7, i % 2 ? c : '#fffbe0', .3, .5, 1, 0, 3, 2.2); } },
  folhas(f, x, y, z, a) { for (let i = 0; i < N(16); i++) { const s = rnd(-.8, .8); f.part(x + K(a) * s, y + rnd(-.5, .7), z - S(a) * s, S(a) * rnd(4, 10), rnd(-.5, 1.5), K(a) * rnd(4, 10), i % 3 ? '#8ff0c4' : '#eafff4', .2, .8, 2, 1, 1.2); } },
  luas(f, x, y, z, a, c) { for (let i = 0; i < 3; i++) { const q = a + i * 2.094; f.flash(x + S(q) * 1.5, y + .4, z + K(q) * 1.5, ['#ffffff', '#c9b0ff', '#8a6cff'][i], 1.3, .4); for (let j = 0; j < N(7); j++) { const w = q + j * .16; f.part(x + S(w) * 1.5, y + .4, z + K(w) * 1.5, K(w) * 3, 0, -S(w) * 3, c, .22 - j * .02, .5, 0, 0, .5); } } },
  velas(f, x, y, z, a, c) { for (let i = 0; i < N(7); i++) { const q = i / 7 * 6.28, X = x + S(q) * 1.3, Z = z + K(q) * 1.3; for (let j = 0; j < 3; j++) f.part(X, y - .6 + j * .06, Z, 0, .7 + j * .3, 0, j ? '#ffd9a0' : c, .3 - j * .06, .8, 0, -.6, .5); } },
  moedas(f, x, y, z, a) { f.pecas(x + S(a) * .6, y, z + K(a) * .6, ['#ffd45e', '#fff2b0', '#d9971e'], N(9), { v: 4, s: .13, up: 6, dx: S(a) * 4, dz: K(a) * 4 }); for (let i = 0; i < N(6); i++) f.part(x, y, z, rnd(-3, 3), rnd(2, 5), rnd(-3, 3), '#ffe98a', .22, .6, 1, 8, 1); },
  faiscas(f, x, y, z, a) { for (let i = 0; i < N(18); i++) f.part(x + S(a) * .8, y, z + K(a) * .8, S(a) * 5 + rnd(-5, 5), rnd(1, 6), K(a) * 5 + rnd(-5, 5), ['#ffb04a', '#ffffff', '#ff6a2a'][i % 3], .16, .5, 1, 13, .6, 2.4); },
  notas(f, x, y, z, a) { const C = ['#ff9ed8', '#ffe27a', '#8fe8ff', '#b6f26a', '#c59bff']; for (let i = 0; i < N(6); i++) (f.nota ? f.nota(x + rnd(-.8, .8), y + rnd(.4), z + rnd(-.8, .8), S(a) * 2 + rnd(-1, 1), rnd(1.4, 2.6), K(a) * 2 + rnd(-1, 1), C[i % 5]) : f.part(x, y, z, rnd(-2, 2), 2, rnd(-2, 2), C[i % 5], .3, .9, 3, -1)); },
  gosma(f, x, y, z, a, c) { f.pecas(x, y, z, [c, '#c8ffb0'], N(8), { v: 4, s: .22, up: 5 }); for (let i = 0; i < N(10); i++) f.part(x, y, z, rnd(-3, 3), rnd(2, 5), rnd(-3, 3), i % 2 ? c : '#d8ffc0', .3, .8, 3, 9, 1); },
  espelho(f, x, y, z, a, c) { f.espinhos(x, z, 1.6, N(8), c, .55); for (let i = 0; i < N(8); i++) f.part(x + rnd(-1.2, 1.2), y + rnd(1), z + rnd(-1.2, 1.2), 0, .3, 0, '#ffffff', .22, .5, 1, 0); },
  brasas(f, x, y, z, a, c) { for (let i = 0; i < N(18); i++) f.part(x + rnd(-1, 1), y - .5, z + rnd(-1, 1), rnd(-1, 1), rnd(2, 5), rnd(-1, 1), i % 3 ? c : '#ffe08a', .3, .8, 0, -2, 1); },
  petalas(f, x, y, z) { for (let i = 0; i < N(24); i++) { const q = i * .7, d = .5 + i * .07; f.part(x + S(q) * d, y - .4 + i * .05, z + K(q) * d, K(q) * 3, rnd(.4, 1.4), -S(q) * 3, ['#ffa8cf', '#ffd6e8', '#ff7fb6'][i % 3], .24, 1.3, 2, .5, 1); } },
  neve(f, x, y, z, a, c) { f.ring(x, z, 3.6, c, .5); for (let i = 0; i < N(20); i++) { const q = rnd(6.28), d = rnd(.4, 2.4); f.part(x + S(q) * d, y + rnd(1.4), z + K(q) * d, S(q), -.4, K(q), i % 3 ? '#ffffff' : c, .2, 1.1, 1, .3, 1); } },
  vapor(f, x, y, z, a) { for (let i = 0; i < N(16); i++) f.part(x + S(a) * i * .32 + rnd(-.3, .3), y - .5, z + K(a) * i * .32 + rnd(-.3, .3), rnd(-.6, .6), rnd(.8, 2), rnd(-.6, .6), i % 4 ? '#eef6f4' : '#ffc48a', rnd(.5, .9), rnd(.6, 1.1), 3, -.6, 1.6, .6); },
  horas(f, x, y, z, a, c) { for (let i = 0; i < 12; i++) { const q = i / 12 * 6.28; f.part(x + S(q) * 1.8, y + .1, z + K(q) * 1.8, 0, 0, 0, i % 3 ? c : '#ffffff', i % 3 ? .16 : .3, .6, 1, 0); } f.ring(x, z, 2, c, .5); },
  raios(f, x, y, z, a, c) { for (let i = 0; i < 4; i++) { const q = i * 1.571 + rnd(.6); f.bolt([x, y + .9, z], [x + S(q) * 1.9, y - .7, z + K(q) * 1.9], c); } },
};
const T0 = new Map();
export function enfeita(f, L, i, x, y, z, a) { const U = corU(L, i); if (!U || !AP[U.ap]) return null; const k = U.n + i, t = performance.now(); if (i === 5 && t - (T0.get(k) || 0) < 420) return U; T0.set(k, t); AP[U.ap](f, x, y, z, a, U.c); return U; }
// Fiozinho constante no herói: pouca coisa, para reconhecer de longe
export function aura(f, h, L, dt) { if (Math.random() > dt * (LITE ? 3 : 6)) return; const U = UNICOS[L[Math.random() * L.length | 0]]; if (!U) return; const q = rnd(6.28), r = rnd(.3, .6), folha = /folhas|petalas/.test(U.ap); f.part(h.x + S(q) * r, h.y + rnd(.1, 1), h.z + K(q) * r, 0, rnd(.4, 1), 0, U.c, folha ? .16 : .14, 1, U.ap === 'vapor' ? 3 : folha ? 2 : 1, folha ? .3 : -.3, .5); }
export function uqEv(e, a, X) {
  const { fx, HS, snd, toast } = X; if (e === 'livre') { const h = HS.get(X.me && X.id); snd.play('tique', 60); if (h) { fx.ring(h.x, h.z, 1.4, '#ffe9ff', .4); } return true; }
  if (e === 'esquivou') { const h = HS.get(a[0]); if (h) { X.num && X.num(h.x, h.z, 'Esquivou', '#bff3ff', 0, 1.9); fx.ring(h.x, h.z, 1.1, '#bff3ff', .25); } return true; }
  if (e === 'dom') { const [id, k, ef, x, z, r, el, T] = a, U = UNICOS[k], h = HS.get(id); if (!U) return true; const y = X.gy(x, z) + .9, c = U.c; if (h && X.num) X.num(h.x, h.z, U.dom[0], c, 1, 2.5); if (AP[U.ap]) AP[U.ap](fx, x, y, z, h ? h.a : 0, c);
    if (ef === 'nova') { fx.ring(x, z, r, c, .5); fx.marca(x, z, r * .8, el || 'luz', 1.4); snd.play('h' + el, 90); } else if (ef === 'meteoro') { fx.tele(x, z, r, .75); for (let i = 0; i < N(16); i++) setTimeout(() => { const u = i / 16; fx.part(x + (1 - u) * 4, y + (1 - u) * 13, z - (1 - u) * 3, 0, 1, 0, i % 3 ? c : '#ffffff', .8, .5, i % 4 ? 0 : 3, -1, 1); }, i * 44); snd.play('queda', 200); }
    else if (ef === 'puxa') { fx.ring(x, z, r, c, .6); for (let i = 0; i < N(22); i++) { const q = rnd(6.28); fx.part(x + S(q) * r, y - .3, z + K(q) * r, -S(q) * r * 1.8 + K(q) * 3, .4, -K(q) * r * 1.8 - S(q) * 3, i % 3 ? c : '#fff', .26, .55, 1, 0, .3, 2); } } else if (ef === 'escudo' || ef === 'cura' || ef === 'furia') { fx.pillar(x, z, c, 1.1, 5, .7); snd.play(ef === 'furia' ? 'crit' : 'heal', 150); } return true; }
  if (e !== 'uq') return false; const [id, k, x, z, tx, tz] = a, U = UNICOS[k], h = HS.get(id); if (!U) return true; const y = X.gy(x, z) + .9;
  if (k === 'meteoro') { const Y = X.gy(tx, tz); fx.tele(tx, tz, 3, .75); for (let i = 0; i < N(20); i++) setTimeout(() => { const u = i / 20; fx.part(tx + (1 - u) * 5 + rnd(-.2, .2), Y + (1 - u) * 15 + .4, tz - (1 - u) * 3 + rnd(-.2, .2), 0, 1, 0, i % 3 ? '#ff7a3a' : '#ffe08a', .9, .5, i % 4 ? 0 : 3, -1, 1); }, i * 36); snd.play('queda', 200); }
  else if (k === 'petalas') { fx.pillar(x, z, U.c, 1.4, 5, .9); fx.ring(x, z, 8, U.c, .9); AP.petalas(fx, x, y, z); snd.play('heal', 200); }
  else if (k === 'vapor') { AP.vapor(fx, x, y, z, Math.atan2(tx - x, tz - z)); snd.play('vapor', 200); }
  else AP[U.ap] && AP[U.ap](fx, x, y, z, h ? h.a : 0, U.c); return true;
}
