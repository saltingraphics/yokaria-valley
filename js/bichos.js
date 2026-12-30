// O jeito de cada montaria: gestos de repouso, modo de correr, investida e altura do salto.
// Só números de pose: quem amortece tudo são as molas do Quad (rig.js). Pé 0 e 1 na frente, 2 e 3 atrás.
const S = Math.sin, K = Math.cos, PI = Math.PI, mx = Math.max, so = (n, f) => i => i === n ? f : null;
const bate = (u, n, f = .6) => { const k = (u * n) % 1; return k < f ? S(k / f * PI) : 0; }; // batidas com pausa entre elas
const degrau = (t, s) => { const n = Math.floor(t), r = S(n * 91.7 + s) * 43758.5; return (r - Math.floor(r)) * 2 - 1; }; // cabeça de ave: para, vira num estalo, para
// gesto: [nome, segundos, (A, e, u, t) => pés?]. e entra e sai macio, u vai de 0 a 1
export const JEITO = {
  javali: {
    cada: [1.4, 3.2],
    gestos: [
      ['Fuçar a terra', 4.4, (A, e, u, t) => { A.nx = .74 * e; A.px = .1 * e; A.y = -.05 * e; A.hy = S(t * 2.3) * .3 * e; A.hx2 = (S(t * 11) * .1 - mx(0, S(t * 2.3)) * .22) * e; A.jaw = mx(0, S(t * 11)) * .16 * e; A.ear = -.3 * e; A.ty = S(t * 9) * .7 * e; }],
      ['Cavar com a pata', 2.6, (A, e, u, t) => { A.nx = .4 * e; A.y = -.05 * e; A.z = -.07 * e; A.ear = -.5 * e; const k = (t * 2.2) % 1, d = k < .55; return so(0, [0, d ? 0 : S((k - .55) / .45 * PI) * .2 * e, (d ? .12 - k * .75 : -.29 + (k - .55) / .45 * .41) * e, (d ? k * .7 : .5) * e]); }],
      ['Sacudir a lama', 1.7, (A, e, u, t) => { const k = S(t * 36) * e; A.pz = k * .13; A.hz = -k * .5; A.ear = k * .7; A.ty = k * .8; A.y = -.03 * e; }],
      ['Farejar o ar', 3, (A, e, u, t) => { A.nx = -.34 * e; A.hx2 = S(t * 15) * .055 * e; A.hy = S(u * PI * 2) * .45 * e; A.ear = .35 * e; }],
      ['Bufar', 1.6, (A, e, u) => { const k = S(Math.min(1, u * 2.2) * PI); A.nx = (-.2 * k + (u > .45 ? .34 * S((u - .45) / .55 * PI) : 0)) * e; A.jaw = (u > .45 ? .4 : 0) * e; A.cx = -.05 * k; A.ear = -.5 * e; }],
    ],
    // corpo de barril: trote miúdo, cabeça baixa, garupa que balança
    anda(A, c, r, g) { A.nx = .1 * r + .16 * g; A.pz = S(c) * .055 * r * (1 - g); A.ny = S(c) * .07 * r; A.ear = -.35 * g; A.ty = S(c * 2) * .3 * r; A.hx = -S(c * 2) * .05 * r * (1 - g); },
    carga(A, q) { A.nx = .5 * q; A.px = .1 * q; A.y = -.1 * q; A.ear = -.9 * q; A.hx2 = -.12 * q; },
  },
  raptor: {
    cada: [.9, 2.4], alto: 1.25,
    gestos: [
      ['Vigiar como ave', 4, (A, e, u, t) => { A.hy = degrau(t * 1.7, 1) * .75 * e; A.hz = degrau(t * 1.7, 2) * .3 * e; A.hx2 = degrau(t * 1.7, 3) * .22 * e; A.nx = -.1 * e; }],
      ['Bater a garra', 2.8, (A, e, u, t) => { A.nx = .12 * e; A.hz = .25 * e; A.ty = S(t * 3) * .3 * e; const k = mx(0, S(t * 9)); return so(0, [0, k * .1 * e, .07 * e, -.35 * k * e]); }],
      ['Chamar o bando', 2.2, (A, e, u, t) => { A.nx = -.42 * e; A.jaw = (.55 + S(t * 30) * .12) * e; A.px = -.12 * e; A.tx = .3 * e; A.hx2 = -.15 * e; }],
      ['Farejar o rastro', 3.2, (A, e, u, t) => { A.nx = .5 * e; A.px = .2 * e; A.y = -.1 * e; A.hy = S(t * 2) * .4 * e; A.hx2 = S(t * 17) * .04 * e; A.tx = .22 * e; }],
      ['Limpar a pata', 2.8, (A, e, u, t) => { A.ny = .75 * e; A.nx = .28 * e; A.hy = .55 * e; A.hx2 = (.25 + S(t * 14) * .13) * e; A.jaw = mx(0, S(t * 14)) * .2 * e; }],
    ],
    // corpo deitado para a frente, cabeça parada no ar, rabo de contrapeso
    anda(A, c, r, g) { A.px = .13 * r; A.nx = -.05 * r; A.ty = S(c) * .24 * r; A.tx = .08 * r; A.hx2 = -.08 * r; },
    carga(A, q) { A.px = .2 * q; A.nx = .2 * q; A.jaw = .5 * q; A.y = -.1 * q; },
  },
  tri: {
    cada: [2.4, 4.6],
    gestos: [
      ['Pastar devagar', 6, (A, e, u, t) => { A.pasto = .85 * e; A.jaw = mx(0, S(t * 5)) * .22 * e; A.hz = S(t * 2.5) * .06 * e; A.ty = S(t * 1.6) * .3 * e; }],
      ['Pisar firme', 2.6, (A, e, u) => { const k = bate(u, 2); A.pz = k * .05 * e; A.y = (k ? .01 : -.03) * e; A.nx = .1 * e; return so(1, [0, k * .3 * e, k * .08 * e, .3 * k * e]); }],
      ['Mostrar a gola', 3, (A, e, u, t) => { A.nx = .22 * e; A.hz = S(t * 4.4) * .26 * e; A.hy = S(t * 2.2) * .22 * e; A.jaw = .12 * e; }],
      ['Mugir', 2.6, (A, e, u, t) => { A.nx = -.34 * e; A.jaw = (.4 + S(t * 24) * .04) * e; A.cx = -.05 * e; A.tx = .25 * e; }],
      ['Trocar o peso', 4, (A, e, u) => { A.pz = S(u * PI * 2) * .07 * e; A.hy = -S(u * PI * 2) * .2 * e; A.ty = S(u * PI * 4) * .35 * e; }],
    ],
    // uma casa andando: balança de lado e a cabeça marca cada passo
    anda(A, c, r, g) { A.pz = S(c) * .07 * r * (1 - g * .5); A.hx2 = S(c * 2 + .6) * .08 * r; A.ny = -S(c) * .06 * r; A.y = -.03 * r; A.ty = S(c) * .22 * r; },
    carga(A, q) { A.nx = .34 * q; A.px = .06 * q; A.hx2 = .16 * q; A.tx = .3 * q; },
  },
  uni: {
    cada: [1.8, 3.6], alto: 1.15,
    gestos: [
      ['Pastar', 5, (A, e, u, t) => { A.pasto = e; A.jaw = mx(0, S(t * 7)) * .14 * e; A.ty = S(t * 2.4) * .4 * e; }],
      ['Jogar a crina', 1.9, (A, e, u) => { const k = S(u * PI * 3); A.nx = (-.3 * mx(0, k) + .16 * mx(0, -k)) * e; A.hz = S(u * PI * 4) * .32 * e; A.ear = -.2 * e; }],
      ['Bater o casco', 2.6, (A, e, u) => { const k = bate(u, 4, .7); A.nx = .16 * e; A.hy = .12 * e; return so(0, [0, k * .24 * e, (k * .16 - .05) * e, k * .8 * e]); }],
      ['Descansar a perna', 5, (A, e, u, t) => { A.pz = -.035 * e; A.nx = .1 * e; A.ty = S(t * 2) * .55 * e; A.ear = -.15 * e; return so(2, [0, .045 * e, .07 * e, .75 * e]); }],
      ['Empinar', 2.3, (A, e, u, t) => { A.px = -.5 * e; A.y = .1 * e; A.nx = .16 * e; A.jaw = .2 * e; A.tx = .3 * e; return i => i < 2 ? [0, (.62 + S(t * 9 + i * 2.4) * .13) * e, (.1 + K(t * 9 + i * 2.4) * .1) * e, .9 * e] : null; }],
    ],
    // pescoço arqueado no trote; no galope o corpo todo vira onda
    anda(A, c, r, g) { A.nx = -.12 * r * (1 - g) + S(c + 1) * .14 * g; A.px = S(c + 3.6) * .05 * g; A.tx = .22 * r + .2 * g; A.ty = S(c) * .2 * r; A.ear = -.25 * g; },
    carga(A, q) { A.nx = .3 * q; A.ear = -.7 * q; },
  },
  grifo: {
    cada: [1.4, 3.2], alto: 1.6, asas: 1,
    gestos: [
      ['Arrumar as penas', 4.2, (A, e, u, t) => { A.ny = 1.05 * e; A.nx = .16 * e; A.hy = .75 * e; A.hx2 = (.3 + S(t * 13) * .13) * e; A.jaw = mx(0, S(t * 13)) * .2 * e; A.asa = .16 * e; A.bat = 1 - .8 * e; }],
      ['Esticar as asas', 3.6, (A, e, u, t) => { A.asa = .95 * e; A.bat = 1 - .9 * e; A.px = -.1 * e; A.nx = -.2 * e; A.cx = -.05 * e; A.tx = .2 * e; }],
      ['Espreguiçar', 3.4, (A, e, u) => { A.px = .26 * e; A.y = -.12 * e; A.z = -.1 * e; A.nx = -.45 * e; A.jaw = .4 * S(u * PI) * e; A.tx = .5 * e; return i => i < 2 ? [0, 0, .24 * e, 0] : null; }],
      ['Olhar de águia', 3.6, (A, e, u, t) => { A.hz = degrau(t * 1.2, 4) * .5 * e; A.hy = degrau(t * 1.2, 5) * .7 * e; A.nx = -.08 * e; A.ear = .3 * e; }],
      ['Rabo de gato', 4, (A, e, u, t) => { A.ty = S(t * 2.6) * .8 * e; A.tx = S(t * 5.2) * .16 * e; A.y = -.05 * e; A.nx = .1 * e; A.hy = S(t * .9) * .3 * e; }],
    ],
    // felino baixo, ombro que rola
    anda(A, c, r, g) { A.y = -.05 * r; A.nx = .07 * r; A.pz = S(c) * .045 * r * (1 - g); A.cy = S(c) * .09 * r * (1 - g); A.ty = S(c) * .24 * r; },
    carga(A, q) { A.px = .1 * q; A.nx = .2 * q; A.asa = .8 * q; A.bat = .25; A.ear = -.6 * q; },
  },
  ryu: {
    cada: [1.2, 3], flutua: 1,
    gestos: [
      ['Seguir a pérola', 4, (A, e, u, t) => { A.nx = .34 * e; A.hy = S(t * 1.9) * .4 * e; A.ny = S(t * 1.9 - .6) * .3 * e; A.hx2 = .22 * e; }],
      ['Rugir para a chuva', 2.8, (A, e, u, t) => { A.nx = -.46 * e; A.jaw = (.62 + S(t * 26) * .05) * e; A.px = -.16 * e; A.hz = S(t * 5) * .1 * e; }],
      ['Desenhar um oito', 5.2, (A, e, u) => { const k = u * PI * 4; A.ny = S(k) * .6 * e; A.nx = S(k * 2) * .24 * e; A.cy = S(k - .8) * .22 * e; A.py = -S(k) * .14 * e; A.hz = K(k) * .22 * e; }],
      ['Espiar o cavaleiro', 3, (A, e, u, t) => { A.ny = -1.05 * e; A.hy = -.7 * e; A.nx = -.12 * e; A.hz = -.22 * e; A.jaw = .1 * e; }],
    ],
    // nada no ar: a curva nasce no peito e corre até o rabo
    anda(A, c, r, g, t) { const w = t * 4.4; A.py = S(w) * .12 * r; A.cy = -S(w - .9) * .24 * r; A.ny = S(w + .9) * .26 * r; A.pz = K(w) * .09 * r; A.ty = S(w - 1.9) * .75 * r; A.nx = -.06 * r; },
    carga(A, q, t) { A.nx = .22 * q; A.jaw = .4 * q; A.pz = S(t * 11) * .22 * q; A.px = .08 * q; },
  },
};
