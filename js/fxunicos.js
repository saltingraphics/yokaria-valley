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
// ---------- efeito de item é discreto: quem enche a tela é a habilidade ----------
// Mesmas formas de sempre, com um terço das partículas, menores, sem clarão, sem pedaço voando e sem tremor
const LUZ = { fogo: '#ff9a5a', gelo: '#9fd8ff', raio: '#d8c4ff', luz: '#ffe9a8', alma: '#b79aff', veneno: '#a8e070', vento: '#b8f0d8', fis: '#e6dcc8' }, corE = el => LUZ[el] || LUZ.fis;
const calmo = f => ({ part: (x, y, z, a, b, c, k, s, l, ...o) => { if (Math.random() < .34) f.part(x, y, z, a * .6, b * .6, c * .6, k, Math.min(.3, s * .7), Math.min(.7, l), ...o); }, ring: (x, z, r, c) => anel(f, x, z, Math.min(r, 2), c), flash: () => { }, pecas: () => { }, espinhos: () => { }, bolt: (a, b, c) => { if (Math.random() < .5) fio(f, a, b, c, .09, .18); }, nota: f.nota ? (...a) => { if (Math.random() < .4) f.nota(...a); } : undefined });
// Raio ou corrente de item: um fio fino de pontinhos, torto, que some depressa
function fio(f, a, b, c, s = .13, l = .24) { const n = Math.max(4, Math.min(12, Math.hypot(b[0] - a[0], b[2] - a[2]) * 2.2 | 0)); for (let i = 0; i <= n; i++) { const u = i / n, j = i && i < n ? .16 : 0; f.part(a[0] + (b[0] - a[0]) * u + rnd(-j, j), a[1] + (b[1] - a[1]) * u + rnd(-j, j), a[2] + (b[2] - a[2]) * u + rnd(-j, j), 0, 0, 0, c, s, l, 0, 0, 0); } }
// Um fio de luz fino no chão, do tamanho certo da área
function anel(f, x, z, r, c, l = .4, k = .75) { f.decal(x, z, r, l, `void main(){float d=length(v-.5)*2.;float q=1.-pow(1.-u,3.);float e=smoothstep(q-.09,q-.02,d)*smoothstep(q+.01,q-.015,d);gl_FragColor=vec4(c*e*(1.-u)*${k.toFixed(2)},1.);}`, c); }
// Chão que fere: só a borda e um véu bem fraco por dentro, para o inimigo continuar aparecendo
const ZN = new Map();
function zona(f, id, k, x, z, r, T, c) { const o = { fim: 0 }, K = id + k; (ZN.get(K) || ZN.set(K, new Set()).get(K)).add(o); const q = f.decal(x, z, r, T, 'void main(){float d=length(v-.5)*2.;if(d>1.)discard;float s=smoothstep(0.,.06,u)*smoothstep(1.,.85,u);float b=smoothstep(.9,.96,d)*smoothstep(1.,.97,d);float n=ns(v*7.+t*.25);gl_FragColor=vec4(c,(b*.5+.07+.1*smoothstep(.5,.75,n))*s);}', c, u => { if (o.fim) o.m.visible = false; if (u >= 1) ZN.get(K)?.delete(o); }, { blending: 1 }); o.m = q; }
// Lâmina de item: menor e com rasto curto
export function tiroCalmo(q) { if (!q) return; q.m.scale.multiplyScalar(.7); const t = q.trail; q.trail = (o, dt) => t(o, dt * .22); }
const T0 = new Map();
export function enfeita(f, L, i, x, y, z, a) { const U = corU(L, i); if (!U || !AP[U.ap]) return null; const k = U.n + i, t = performance.now(); if (t - (T0.get(k) || 0) < (i === 5 ? 1400 : 500)) return U; T0.set(k, t); AP[U.ap](calmo(f), x, y, z, a, U.c); return U; }
// Fiozinho constante no herói: pouca coisa, para reconhecer de longe
export function aura(f, h, L, dt) { if (Math.random() > dt * (LITE ? 1 : 2)) return; const U = UNICOS[L[Math.random() * L.length | 0]]; if (!U) return; const q = rnd(6.28), r = rnd(.3, .6), folha = /folhas|petalas/.test(U.ap); f.part(h.x + S(q) * r, h.y + rnd(.1, 1), h.z + K(q) * r, 0, rnd(.4, 1), 0, U.c, folha ? .16 : .14, 1, U.ap === 'vapor' ? 3 : folha ? 2 : 1, folha ? .3 : -.3, .5); }
export function uqEv(e, a, X) {
  const { fx, HS, snd, toast } = X; if (e === 'livre') { const h = HS.get(X.me && X.id); snd.play('tique', 60); if (h) { fx.ring(h.x, h.z, 1.4, '#ffe9ff', .4); } return true; }
  if (e === 'esquivou') { const h = HS.get(a[0]); if (h) { X.num && X.num(h.x, h.z, 'Esquivou', '#bff3ff', 0, 1.9); fx.ring(h.x, h.z, 1.1, '#bff3ff', .25); } return true; }
  if (e === 'dim') { const [x, z, r, el] = a, c = corE(el), y = X.gy(x, z) + .2; anel(fx, x, z, r, c); for (let i = 0; i < 4; i++) { const q = rnd(6.28); fx.part(x + S(q) * r * .3, y, z + K(q) * r * .3, S(q) * 1.6, rnd(1.4, 2.6), K(q) * 1.6, c, .18, .4, 0, 4, 1); } snd.play('h' + (el || 'fis'), 160); return true; }
  if (e === 'dch') { const p = a[0], c = corE(a[1]); for (let i = 0; i < p.length - 1; i++) { const A = [p[i][0], X.gy(...p[i]) + 1, p[i][1]], B = [p[i + 1][0], X.gy(...p[i + 1]) + .7, p[i + 1][1]]; setTimeout(() => { fio(fx, A, B, c); }, i * 45); } snd.play('hraio', 160); return true; }
  if (e === 'dzn') { zona(fx, a[0], a[1], a[2], a[3], a[4], a[5], corE(a[6])); return true; }
  if (e === 'dfim') { for (const o of ZN.get(a[0] + a[1]) || []) o.fim = 1; ZN.delete(a[0] + a[1]); return true; }
  if (e === 'dom') { const [id, k, ef, x, z, r, el, T] = a, U = UNICOS[k], h = HS.get(id); if (!U) return true; const y = X.gy(x, z) + .9, c = U.c; if (h && X.num) X.num(h.x, h.z, U.dom[0], c, 0, 2.5); if (AP[U.ap]) AP[U.ap](calmo(fx), x, y, z, h ? h.a : 0, c);
    if (ef === 'nova') { anel(fx, x, z, r, c, .5, 1); snd.play('h' + el, 90); } else if (ef === 'meteoro') { for (let i = 0; i < 10; i++) setTimeout(() => { const u = i / 10; fx.part(x + (1 - u) * 2, y + (1 - u) * 7, z - (1 - u) * 1.5, 0, 0, 0, i % 3 ? c : '#ffffff', .34, .3, 0, 0, 1); }, i * 70); snd.play('queda', 200); }
    else if (ef === 'puxa') { anel(fx, x, z, r, c, .6, .6); for (let i = 0; i < N(9); i++) { const q = rnd(6.28); fx.part(x + S(q) * r, y - .3, z + K(q) * r, -S(q) * r * 1.8 + K(q) * 3, .4, -K(q) * r * 1.8 - S(q) * 3, i % 3 ? c : '#fff', .18, .5, 1, 0, .3); } } else if (ef === 'escudo' || ef === 'cura' || ef === 'furia') { anel(fx, x, z, 1.3, c, .6, 1); for (let i = 0; i < 6; i++) { const q = i * 1.047; fx.part(x + S(q) * .6, y - .6, z + K(q) * .6, 0, 1.8, 0, c, .18, .6, 0, 0, .5); } snd.play(ef === 'furia' ? 'crit' : 'heal', 150); } return true; }
  if (e !== 'uq') return false; const [id, k, x, z, tx, tz] = a, U = UNICOS[k], h = HS.get(id); if (!U) return true; const y = X.gy(x, z) + .9;
  if (k === 'meteoro') { const Y = X.gy(tx, tz); for (let i = 0; i < 10; i++) setTimeout(() => { const u = i / 10; fx.part(tx + (1 - u) * 2, Y + (1 - u) * 7 + .4, tz - (1 - u) * 1.5, 0, 0, 0, i % 3 ? '#ff7a3a' : '#ffe08a', .34, .3, 0, 0, 1); }, i * 70); snd.play('queda', 200); }
  else if (k === 'petalas') { anel(fx, x, z, 8, U.c, .9, .7); AP.petalas(calmo(fx), x, y, z); snd.play('heal', 200); }
  else if (k === 'vapor') { AP.vapor(calmo(fx), x, y, z, Math.atan2(tx - x, tz - z)); snd.play('vapor', 200); }
  else AP[U.ap] && AP[U.ap](calmo(fx), x, y, z, h ? h.a : 0, U.c); return true;
}
