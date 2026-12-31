// Katanas comuns da Dread Knight: as que caem com nome de tema (do Bosque, da Forja...) e as cinco da coleção.
// O tema dá a cor, a família dele dá a guarda e a forma da lâmina, e a raridade acrescenta joia e filete aceso.
// Mesmo encaixe das outras katanas: punho embaixo, lâmina subindo em y, fio para +x. Uma malha só por katana.
import * as T from 'three'; import { oficinaU } from './malhauna.js'; import { TEMAS } from './temas.js';
const S = Math.sin, K = Math.cos, PI = Math.PI, TAU = PI * 2, AC = '#edf4ff', dois = [-1, 1], fim = (t, k = 10) => Math.min(1, (1 - t) * k), Y = t => .17 + t * .96;
const mis = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
const NOMES = ['bosque', 'tempestade', 'ruinas', 'brasas', 'eclipse'];
// lâmina de cada família: [curva, meia largura, afina na ponta, dorso]
const LAM = { forja: [.05, .062, 5, 'dente'], gelo: [.03, .043, 4, 'gema'], chama: [.15, .046, 8, 'chama'], lua: [.2, .04, 9, ''], coroa: [.09, .05, 7, 'conta'], galho: [.11, .042, 8, 'espinho'], gota: [.16, .044, 8, 'onda'], estrela: [.08, .038, 6, 'conta'], cristal: [.04, .05, 4, 'gema'], pano: [.1, .037, 11, ''], capuz: [.13, .034, 11, ''], placa: [.06, .056, 7, ''], folha: [.13, .05, 5, 'espinho'], asa: [.12, .036, 9, 'pena'], pedra: [.0, .072, 6, 'dente'], fera: [.21, .052, 6, 'dente'], rei: [.1, .055, 7, 'conta'] };
// tm pode vir como "tema!modelo", do jeito que o herói guarda
export function forjarT(tm, r = 0, brilho) {
  const [t0, sk] = String(tm || 'simples').split('!'), esp = sk === 'estrela' || t0 === 'auberon' && r === 4 ? 'flor' : NOMES.includes(sk) ? sk : NOMES.includes(t0) ? t0 : '', P = TEMAS[esp && esp !== 'flor' ? esp : TEMAS[t0] ? t0 : 'simples'], lisa = !esp && t0 === 'simples';
  const fl = esp === 'flor', a = fl ? '#7d0d24' : lisa ? '#660e28' : P.a, b = fl ? '#ff8a96' : lisa ? '#ffe5a0' : P.b, d = fl ? '#1c0a14' : lisa ? '#191626' : P.d, o = fl ? '#e9ac50' : lisa ? '#e9ac50' : P.o, lz = '!' + (fl ? '#ff2a48' : P.g || b), fam = (P.f || 'pano').replace('#', ''), aco = mis('#a9bdd6', a, .22);
  const g = new T.Group(), F = oficinaU(['katanaT', esp || t0, r].join(), new Set([o, AC, aco])), { oval, anel, bloco, gema, ponta, haste, folha } = F, vivos = [], faces = fn => dois.forEach(fn), osso = (x, y, z) => { const q = new T.Group(); q.position.set(x, y, z); g.add(q); return q; };
  g.name = 'Katana ' + (esp || t0);
  const tira = (c, x, w, e = .012, t1 = 1, z = 0, i0 = 0, n = 32) => { const L = []; for (let j = 0; j <= n; j++) { const t = i0 + (t1 - i0) * j / n, m = Math.max(.001, w(t)); L.push([x(t), Y(t), z, m, Math.min(e, m)]); } haste(g, c, L, 6, true); };
  // punho trançado e pomo
  ponta(g, d, [0, -.212, 0], [0, .134, 0], .026, .025, 14); for (let j = 0; j < 9; j++) faces(s => gema(g, j % 2 ? b : a, 0, -.185 + j * .035, s * .025, .013, .017, .004)); for (const y of [-.214, .118]) ponta(g, o, [0, y - .012, 0], [0, y + .012, 0], .032, .032, 14);
  // lâmina
  const [cur, lar, pt, dorso] = esp === 'ruinas' ? [0, .078, 4, ''] : esp === 'brasas' ? [.17, .052, 7, 'chama'] : esp === 'eclipse' ? [.23, .046, 8, ''] : esp === 'tempestade' ? [.05, .042, 6, 'raio'] : fl ? [.15, .048, 9, 'petala'] : lisa ? [.1, .036, 11, ''] : LAM[fam] || LAM.pano;
  const X = t => cur * t * t, w = t => lar * (1 - .2 * t) * fim(t, pt), esc = esp === 'brasas' || esp === 'eclipse' || fl ? d : esp === 'ruinas' ? P.a : aco;
  tira(esc, X, w, .014); tira(esp === 'brasas' || esp === 'eclipse' ? lz : AC, t => X(t) + w(t) * .76, t => w(t) * .3, .008, .985); tira(o, t => X(t) - w(t) * .86, t => w(t) * .14, .015, .95);
  if (r > 2 || esp) faces(s => tira(lz, t => X(t) - w(t) * .22, () => .0055, .003, .84, s * .0135, .06)); else if (r) faces(s => tira(b, t => X(t) - w(t) * .22, () => .005, .003, .6, s * .0135, .06));
  const costas = (n, fn) => { for (let j = 0; j < n; j++) { const t = .12 + j * .74 / n; fn(X(t) - w(t), Y(t), j, t); } };
  if (dorso === 'dente') costas(7, (x, y) => haste(g, esc, [[x + .02, y - .03, 0, .02, .01], [x - .022, y + .022, 0, .012, .007], [x - .03, y + .05, 0, .001]], 5, true));
  if (dorso === 'gema') costas(6, (x, y, j) => gema(g, j % 2 ? b : lz, x - .012, y, 0, .017, .05, .016, .5));
  if (dorso === 'chama') costas(7, (x, y, j) => folha(g, j % 2 ? lz : a, x + .015, y, 0, -.05, .085, 0, .02, .004));
  if (dorso === 'conta') costas(6, (x, y, j) => oval(g, j % 2 ? o : lz, x - .006, y, 0, .013));
  if (dorso === 'espinho') costas(6, (x, y, j) => { ponta(g, a, [x + .008, y, 0], [x - .045, y + .035, 0], .011, 0, 6); if (j % 2) folha(g, b, x, y, 0, -.06, .05, .02, .02, .008); });
  if (dorso === 'onda') costas(6, (x, y) => anel(g, b, x - .004, y, 0, .021, .006));
  if (dorso === 'pena') costas(7, (x, y, j) => folha(g, j % 2 ? b : a, x + .012, y, 0, -.055, .06, 0, .017, .003));
  if (dorso === 'raio') { const L = []; for (let j = 0; j <= 12; j++) { const t = .04 + j * .072; L.push([X(t) + (j % 2 ? .055 : -.055), Y(t), 0, .009, .017]); } haste(g, lz, L, 5, true); }
  if (dorso === 'petala') costas(8, (x, y, j) => folha(g, j % 2 ? '#c1102c' : lz, x + .012, y, 0, -.07 + .012 * (j % 3), .06, .012 * (j % 2 ? 1 : -1), .015, .012));
  if (esp === 'ruinas') { faces(s => { for (let j = 0; j < 5; j++) { const t = .16 + j * .145; bloco(g, lz, X(t) + .012, Y(t), s * .0145, .034, .012, .004, j % 2 ? .6 : -.6); bloco(g, d, X(t) + .01, Y(t) + .07, s * .013, .1, .006, .004); } }); }
  if (esp === 'eclipse') { anel(g, o, X(.52) - .02, Y(.52), 0, .068, .009); faces(s => oval(g, lz, X(.52) - .02, Y(.52), s * .012, .03, .03, .006)); }
  // guarda
  const y = .145, roda = (n, fn) => { for (let j = 0; j < n; j++) fn(S(j * TAU / n), K(j * TAU / n), j, j * TAU / n); }, disco = (c, R, e = .013) => ponta(g, c, [0, y - e, 0], [0, y + e, 0], R, R, 20);
  const fg = esp === 'bosque' ? 'galho' : esp === 'tempestade' ? 'asa' : esp === 'ruinas' ? 'pedra' : esp === 'brasas' ? 'chama' : esp === 'eclipse' ? 'lua' : fl ? 'flor' : fam;
  if (fg === 'forja') { disco(d, .078, .016); roda(8, (s, k, j, u) => bloco(g, o, s * .092, y, k * .092, .03, .036, .034, 0, 0, u)); }
  else if (fg === 'gelo' || fg === 'cristal') { disco(d, .05); roda(7, (s, k, j) => gema(g, j % 2 ? b : a, s * .07, y + .03 * (j % 2), k * .05, .026, fg === 'gelo' ? .085 : .06, .026, -s * .8)); faces(s => gema(g, b, s * .115, y + .03, 0, .02, .07, .02, -s * 1.1)); }
  else if (fg === 'chama') { disco(d, .058); faces(s => { for (let j = 0; j < 4; j++) folha(g, j % 2 ? lz : a, s * .03, y, 0, s * (.15 - j * .025), -.03 + j * .055, 0, .03, .01); }); }
  else if (fg === 'lua') { anel(g, o, -.015, y + .03, 0, .098, .014); anel(g, a, .012, y + .03, 0, .074, .009); faces(s => oval(g, lz, s * .1, y + .03, 0, .018)); }
  else if (fg === 'coroa' || fg === 'rei') { disco(o, .072, .012); roda(fg === 'rei' ? 8 : 6, (s, k, j) => { ponta(g, o, [s * .068, y, k * .068], [s * .092, y + (j % 2 ? .05 : .085), k * .092], .016, 0, 6); oval(g, j % 2 ? b : lz, s * .078, y + .004, k * .078, .013); }); }
  else if (fg === 'galho') { disco(a, .046); faces(s => { haste(g, d, [[0, y, 0, .024], [s * .08, y - .012, .01, .018], [s * .14, y + .035, 0, .011], [s * .125, y + .1, 0, .001]], 7); folha(g, b, s * .09, y, 0, s * .06, -.06, .02, .028); folha(g, a, s * .12, y + .03, 0, s * .075, .02, -.02, .026); }); }
  else if (fg === 'gota') { faces(s => { haste(g, a, [[0, y, 0, .03], [s * .1, y - .015, 0, .022], [s * .145, y + .045, 0, .02], [s * .1, y + .075, 0, .004]], 8); anel(g, o, s * .12, y + .035, 0, .042, .007); oval(g, lz, s * .12, y + .035, 0, .016); }); disco(d, .05); }
  else if (fg === 'estrela') { disco(d, .05); for (let j = 0; j < 5; j++) { const u = j * TAU / 5; gema(g, j ? o : b, S(u) * .068, y + .028 + K(u) * .068, 0, .022, .072, .022, -u); } faces(s => gema(g, lz, 0, y + .028, s * .03, .022, .022, .014)); }
  else if (fg === 'placa') { bloco(g, o, 0, y, 0, .2, .026, .075); bloco(g, a, 0, y + .012, 0, .15, .03, .056); faces(s => { bloco(g, o, s * .1, y + .022, 0, .026, .07, .05); oval(g, lz, s * .1, y + .03, .026, .009); }); }
  else if (fg === 'folha') roda(8, (s, k, j) => folha(g, j % 2 ? b : a, s * .012, y, k * .012, s * .125, .028 + .02 * (j % 2), k * .1, .034, .02));
  else if (fg === 'asa') { disco(d, .046); faces(s => { for (let j = 0; j < 5; j++) folha(g, j % 2 ? b : a, s * .02, y, 0, s * (.18 - j * .026), .0 + j * .036, 0, .024, .006); oval(g, lz, s * .03, y + .01, .02, .014); }); }
  else if (fg === 'pedra') { bloco(g, d, 0, y, 0, .23, .042, .085); faces(s => { bloco(g, a, s * .098, y + .032, 0, .056, .06, .07, s * .15); bloco(g, lz, s * .098, y + .036, .036, .016, .026, .004, .78); }); bloco(g, a, 0, y + .03, 0, .1, .03, .066); }
  else if (fg === 'fera') { disco(a, .056, .02); faces(s => { haste(g, b, [[s * .03, y, 0, .026], [s * .115, y - .02, 0, .02], [s * .16, y + .04, 0, .012], [s * .13, y + .1, 0, .001]], 8); ponta(g, b, [s * .06, y - .01, .02], [s * .085, y - .075, .02], .012, 0, 6); }); oval(g, lz, 0, y + .012, .052, .014); }
  else if (fg === 'flor') { disco('#1c0a14', .044); roda(9, (s, k, j) => { haste(g, j % 2 ? '#c1102c' : '#ff3a56', [[s * .02, y, k * .02, .012], [s * .1, y + .03, k * .1, .017, .007], [s * .165, y - .005, k * .165, .012, .006], [s * .15, y - .055, k * .15, .001]], 6, true); ponta(g, '#ffb0b8', [s * .02, y, k * .02], [s * .12, y + .11, k * .12], .0035, .002, 5); oval(g, lz, s * .12, y + .112, k * .12, .008); }); }
  else if (fg === 'capuz') { bloco(g, d, 0, y, 0, .13, .024, .13, 0, 0, PI / 4); bloco(g, o, 0, y, 0, .118, .03, .118); roda(4, (s, k) => oval(g, b, s * .062, y + .014, k * .062, .011)); }
  else { disco(d, lisa ? .083 : .076); anel(g, o, 0, y, 0, lisa ? .083 : .076, .009, PI / 2); roda(8, (s, k) => oval(g, b, s * .056, y + .014, k * .056, .01)); }
  ponta(g, o, [0, y + .014, 0], [0, y + .05, 0], .03, .024, 10); if (r > 1) faces(s => gema(g, lz, 0, y + .035, s * .028, .015, .022, .01));
  gema(g, r > 1 ? lz : o, 0, -.243, 0, .024, .034, .024);
  // enfeite pendurado: fita nos temas leves, borla do raro em diante
  if (r > 2 || fam === 'pano' && !lisa || fam === 'capuz') { const q = osso(0, -.225, 0); faces(s => haste(q, s > 0 ? a : b, [[0, 0, 0, .007], [s * .022, -.075, .006, .014, .004], [s * .014, -.15, -.004, .013, .004], [s * .04, -.215 - s * .015, 0, .001]], 6, true)); vivos.push([q, 0]); }
  if (r > 3) for (let j = 0; j < 4; j++) { const q = osso(0, .5, 0); if (fl) folha(q, j % 2 ? '#ff3a56' : lz, 0, 0, 0, .03, .05, 0, .014, .01); else gema(q, j % 2 ? lz : b, 0, 0, 0, .012, .026, .012); vivos.push([q, 1, j / 4]); }
  const M = F.fim(g, brilho); { const x = M.L.find(q => q.material.metalness > .5) || M.L[0], c = g.children; c.splice(c.indexOf(x), 1); c.unshift(x); }
  let t = Math.random() * 9; const anda = dt => { t += dt; for (const [q, k, f] of vivos) if (k) { const u = (f + t * .16) % 1, n = t * 1.7 + f * TAU; q.position.set(X(u) + S(n) * .095, Y(u * .92), K(n) * .095); q.rotation.set(n * .4, n, .4); q.scale.setScalar(Math.max(.01, S(u * PI)) ** .6); } else { q.rotation.z = .28 + .2 * S(t * 2.6); q.rotation.x = .13 * S(t * 1.8); } }; anda(0);
  return { g, tick: anda, solta: M.solta, assa: M.assa };
}
