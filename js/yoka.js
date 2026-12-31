// Yoka: a ponte entre o jogo e os desenhos do treino (js/yk-*.js, copiados por treino-vfx/leva-ao-jogo.mjs).
// Cada skill lançada ganha um palco próprio, com relógio próprio, em cima de um Mundo só. O desenho nunca muda a luta: quem manda é js/yokaregras.js.
import * as T from 'three'; import { Regua, TOM, V, S, K, cl, suave } from './yk-regua.js'; import { Mundo } from './yk-mundo.js'; import { ARMAS } from './yk-armas.js'; import { GOLPES, CORTES } from './yk-arma-espada.js'; import { SONS } from './yk-sons.js'; import { CORTESD } from './yk-arma-dread.js';
import { desenhoDe, passo, CENTRO } from './yokadados.js'; import { MOBS } from './data.js'; import { LITE } from './device.js';
const POR = Object.fromEntries([...ARMAS, ...CORTESD, ...[...GOLPES, ...CORTES].map(s => ({ ...s, elJogo: s.el === 'brisa' ? 'vento' : 'luz' }))].map(s => [s.id, s])), hyp = Math.hypot, nada = () => { };
// Runa que troca o elemento da skill: qual paleta entra no lugar. Terra, fumaça, osso e metal continuam da cor deles
const DOEL = { fogo: 'fogo', gelo: 'gelo', raio: 'raio', veneno: 'veneno', luz: 'sol', vento: 'brisa', sombra: 'sombra', agua: 'agua', alma: 'alma', fis: '' }, FIXA = new Set(['terra', 'poeira', 'vapor', 'osso', 'breu', 'negro']);
const TROCA = new Set(Object.keys(TOM).filter(k => !FIXA.has(k)));
// Até onde a skill enxerga alvos em volta do centro dela
const VE = { reagrupar: 6.5, clone: 5.5, colheita: 6.6, singular: 7, meiodia: 9, corrente: 9, moeda: 9, tempestade: 4.8, torreta: 11 };
// Invocações: quando a criatura de verdade chega, a do desenho sai. [instante, tamanho dela perto do desenho]
const CHEGA = { torreta: [.76, .83], drone: [3.22, .8], meka: [1.2, .72], bastiao: [1.3, .62] };
// Raio e instante do golpe maior: quando as runas aumentam a área, um anel mostra até onde ela vai
const ALCANCE = { jardim: [7, .5, 1], imperadora: [4.2, 1.6], redemoinho: [4.4, .84, 1], egide: [3.6, .36, 1], falcao: [4.4, .55], juizo: [7, .76], leque: 0, espinhos: [3.4, .78], chuvaf: [4.4, 2.5], fenix: [4.6, 2], bolafogo: [3.2, .67], novagelo: [5.4, 1.77, 1], corrente: [3.1, .98], singular: [4.8, 2.77], meteoro: [6, 1.98], levantar: 0, jaula: [3.2, .5], ceifa: [4.7, .4, 1], colheita: [6.6, 2.5], valsa: [4.6, .68, 1], moeda: [3.5, 1.05], meiodia: [7, 2.13], giratorias: [4.4, .87, 1], nevoa: [4.2, .44], cincofacas: [3.2, 1.8], meianoite: [6, 1.93], bastao: [5.4, 1.57, 1], tempestade: [4.6, .78], esferas: [3.8, 1.33], clone: [4, 2.83], monges: [5.4, 2.8], meka: [4.2, 1.15], ligacao: [8.5, 2.72], cama: [3.6, 1.25], bastiao: [3.2, 1.25], pressao: [3.3, 2.05], reagrupar: [3.7, 1.9], aura: [4.9, .3, 1], borboletas: [4.2, 2.8], yggdrasil: [6, 1.08] };
// Onde o herói anda junto com o desenho; nas outras a skill fica onde foi lançada, igual à regra
const SEGUE = new Set(['corteD0', 'corteD1', 'corteD2', 'corteD3', 'lirionegro', 'pacto', 'jardim', 'fumacanegra', 'cama', 'meianoite', 'investida', 'falcao', 'corte0', 'corte1', 'corte2']), LEVA = new Set(['corteD0', 'corteD1', 'corteD2', 'corteD3', 'investida', 'corte0', 'corte1', 'corte2']); // LEVA: a frente do golpe anda com o herói
// Na repetição não há herói para seguir: o ponto dele corre sozinho. [começo, duração, metros (0 = até o alvo)]
const CORRE = { lirionegro: [.34, .2, 7], investida: [.12, .2, 7.2], falcao: [.07, .48, 0] }, SLIME = k => /slime/i.test(MOBS[k]?.n || '');
const curto = LITE ? .45 : 1, CHEIO = LITE ? 4 : 9;

// A placa de vídeo monta um programa para cada par de material e tipo de malha. O primeiro material de cada par nunca é jogado fora, assim ela não remonta tudo a cada golpe
const GUARDA = new Set(), NOVOS = [], MOLDE = new Map();
const molde = g => { const A = g.attributes, k = Object.keys(A).sort().map(n => n + A[n].itemSize).join(); let q = MOLDE.get(k); if (!q) { q = new T.BufferGeometry(); for (const n in A) q.setAttribute(n, new T.BufferAttribute(new Float32Array(3 * A[n].itemSize), A[n].itemSize)); q.nome = k; MOLDE.set(k, q); } return q; };
function guarda(raiz) { raiz.traverse(o => { if (!o.isMesh && !o.isPoints && !o.isLine || o.isSkinnedMesh) return; const g = molde(o.geometry); for (const m of [].concat(o.material)) { const q = [g.nome, o.type, o.isInstancedMesh ? 1 : 0, m.type, m.vertexShader?.length, m.fragmentShader?.length, m.customProgramCacheKey?.().length, m.side, m.blending, m.vertexColors, m.transparent, m.fog, !!m.map, o.castShadow].join(); if (GUARDA.has(q)) continue; GUARDA.add(q); m.dispose = nada; if (!o.isInstancedMesh) NOVOS.push([o.isPoints ? T.Points : o.isLine ? T.Line : T.Mesh, g, m]); } }); }

export class Yoka {
  constructor(o) { // { sc, cam, fx, H, stomp, OBJ, WATER, CAPIM, chaoMat, post, cfg, MS, HS, eu, me }
    Object.assign(this, o); const v4 = () => ({ value: [0, 1, 2, 3].map(() => new T.Vector4()) }); this.falso = { fin: { uniforms: { ex: { value: 1 }, wv: v4() } } };
    this.R = new Mundo(o.sc, o.cam, { H: o.H, WATER: o.WATER, stomp: o.stomp, OBJ: o.OBJ, CAPIM: LITE ? [] : o.CAPIM, chaoMat: LITE ? () => new T.MeshLambertMaterial() : o.chaoMat, post: this.falso, luzes: LITE ? 0 : 4, sombra: 0 });
    this.L = []; this.fila = []; this.fov = this.fovA = this.long = 0; this.exA = 1; this.pul = new Set(); this.mostra = []; this.naCena = []; this.visto = new Set();
  }
  dura(modo, i) { const s = POR[desenhoDe(modo, i)]; return s ? s.d + .6 : 0; }
  tem(modo, i) { return !!POR[desenhoDe(modo, i)]; }
  // Um palco para um golpe: mesmos pedaços do Mundo, relógio e lista de desenhos só dele
  palco(el, seco) {
    const R = this.R, P = Object.create(R), Y = this; Object.assign(P, { L: [], Q: [], t: 0, pausa: 0, olha: [], lascasTick: nada, segura: nada, tremor: V(0, 0, 0) });
    P.mat = function (k, tom, un, op = {}) { if (el && typeof tom === 'string' && TROCA.has(tom)) tom = el; const m = Regua.prototype.mat.call(this, k, tom, un, op); return m; }; P.live = function (m, l, f) { P.olha.push(m); return Regua.prototype.live.call(this, m, l, f); };
    P.depois = function (s, f) { this.Q.push([this.t + s, () => { try { f(); } catch (e) { Y.erro(e); } }]); };
    if (el) for (const n of ['luz', 'fagulhas', 'brasas', 'anel', 'choque', 'estouro', 'brilho', 'halo', 'orbe', 'fita', 'varre', 'coroa', 'chuva', 'suga', 'aro', 'cauda', 'labareda', 'bum', 'espeto', 'cortina', 'cupula', 'selo', 'chao', 'figura', 'pauta', 'fio']) { const f = R[n]; if (f) P[n] = function (...a) { return f.apply(this, a.map((q, i) => typeof q === 'string' ? i && TROCA.has(q) ? el : q : q && q.constructor === Object && (TROCA.has(q.tom) || q.cor && (n === 'luz')) ? { ...q, ...(TROCA.has(q.tom) ? { tom: el } : 0), ...(n === 'luz' ? { cor: undefined } : 0) } : q)); }; }
    // o que mexe em listas do Mundo vai direto a ele
    for (const n of ['fagulha', 'lasca', 'corpo']) P[n] = seco ? nada : R[n].bind(R);
    if (seco) for (const n of ['pinta', 'risco', 'sacode', 'lajes', 'explode', 'stomp', 'capim', 'terra', 'pedras', 'luz', 'treme', 'ofusca', 'gira', 'lente', 'fagulhas']) P[n] = n === 'luz' ? () => ({}) : nada;
    else if (curto < 1 || this.cfg.graf === 'leve') for (const n of ['fagulhas', 'terra', 'pedras', 'capim', 'suga', 'fumos']) { const f = P[n], i = { fagulhas: 1, suga: 2, terra: 2, pedras: 2, capim: 3, fumos: 3 }[n]; P[n] = function (...a) { a[i] = Math.ceil(a[i] * .45); return f.apply(this, a); }; }
    if (!seco) P.lente = (p, r, f = 1, l = .45) => { const O = this.fx.on ||= []; O.push({ x: p.x, y: p.y, z: p.z, r, f: f * .5, t: 0, l }); if (O.length > 4) O.shift(); };
    P.on = { push: q => P.lente(q, q.r, q.f, q.l) }; if (seco) P.on = [];
    return P;
  }
  erro(e) { if (this.err !== e.message) { this.err = e.message; console.error('skill', e); } }
  // h: herói da tela; [tx, tz] já vem do servidor com o alcance certo
  lanca({ id, h, x, z, a, tx, tz, ar = 1, el = '', va = '', ids, du = 1, meu, eco, som, snd, gira = 0, at = 0, o = {} }) {
    const s = POR[id]; if (!s) return false; const me = this.me, perto = hyp(x - me.x, z - me.z); if (perto > 48) return true; const cort = id.startsWith('corte'), J = this.L.filter(c => c.cort === cort); if (J.length >= (cort ? 5 : CHEIO)) { this.solta(J[0]); this.L.splice(this.L.indexOf(J[0]), 1); }
    const R = this.R; if (!this.L.length) R.hk.fill(-1e9); R.comeca(x, z); const tom = DOEL[el] && DOEL[el] !== DOEL[s.elJogo] ? DOEL[el] : '', P = this.palco(tom), Y = this, dist = CENTRO[id] ? Math.max(.5, hyp(tx - x, tz - z)) : 0, g = dist > .3 && hyp(tx - x, tz - z) > .3 ? Math.atan2(tx - x, tz - z) + gira : a, D = V(S(g), 0, K(g)), y = R.gy(x, z), queda = Math.max(0, 1 - perto / 26);
    P.treme = (_, f = .3) => { Y.fx.shake = Math.min(1.35, Y.fx.shake + f * (meu ? 1 : .6) * queda); }; if (!meu) { P.ofusca = nada; P.apaga = nada; } else P.ofusca = f => R.ofusca(f * .7);
    if (CHEGA[id]) { const [t1, k] = CHEGA[id]; P.modelo = function (m, l, f) { const t0 = this.t; return R.modelo.call(this, m, l, (u, M, dt, tt) => { f(u, M, dt, tt); M.scale.multiplyScalar(1 + (k - 1) * cl((t0 + tt) / t1)); M.visible = eco || t0 + tt < t1; }); }; }
    const cx = CENTRO[id] ? tx : x, cz = CENTRO[id] ? tz : z, her = this.heroi(h, x, y, z, g, SEGUE.has(id) && !eco, eco && CORRE[id], P, D, dist), C = { p: { x, z }, a: g, D, her, H: eco || !h ? MUDO : h.h, lam: null, ponta: null, fov: 0, foco: 0, longe: 0, alt: 0, el: tom || s.el, alc: dist / 6.2 || 1, some: nada, bate: (X, Z, r, q = {}) => Y.bate(X, Z, r, q),
      frente: d => { if (LEVA.has(id)) { const X = her.x + D.x * d, Z = her.z + D.z * d; return V(X, R.gy(X, Z), Z); } const e = passo(id, dist, d), X = x + D.x * e, Z = z + D.z * e; return V(X, R.gy(X, Z), Z); }, alvos: () => Y.alvos(id, x, z, D, cx, cz, ids), ...o };
    if (cort) Object.assign(C, { leve: 1, tp: .19, ar }); if (id === 'egide') C.guarda = f => { c.toca = f; }; if (id === 'falcao') Object.defineProperty(C, 'alt', { get: () => 2.6 * Math.max(0, S(Math.PI * cl((P.t - .07) / .5))) }); if (id === 'imperadora' && meu) C.cena = (l, alt, q) => { const d = Math.atan2(S((this.yaw || 0) - g), K((this.yaw || 0) - g)); this.cine = { t: 0, l, alt, yaw: g + (d < 0 ? -1 : 1) * 1, g, mx: (q.x - her.x) * .55, mz: (q.z - her.z) * .55 }; return this.cine.yaw; }; if (id === 'jardim') { C.fica = 6 * du * (va === 'a' ? 5 / 3 : 1); C.guardaJ = (t, d) => { c.toca = t; c.devolve = d; }; } if (id === 'pacto') C.du = du * (va === 'a' ? 5 / 3 : 1); if (id === 'lirionegro' && va === 'b') C.L = 11; if (id === 'yggdrasil') C.fica = 8 * du - 3.8; if (ids) C.nA = Math.max(5, ids.length); if (id === 'levantar' && !eco) C.troca = 1.45; const c = { id, P, C, h, her, meu: meu && !eco && !cort, cort, t: -at, d: s.d + 1.5, va, du };
    c.faz = () => { try { s.faz(P, C); } catch (e) { Y.erro(e); } if ((!eco || som) && snd) for (const [t, k] of SONS[id] || []) if (!(id === 'egide' && k === 'block')) P.depois(t, () => { if (!k.startsWith('slime') || this.temSlime(cx, cz)) snd.play(k); }); const A = ALCANCE[id]; if (A && ar > 1.12) P.depois(A[1], () => P.anel(A[2] ? x : cx, A[2] ? z : cz, A[0] * ar, tom || s.el, { la: .4, w: .45 })); };
    this.L.push(c); if (!at) c.faz(), c.ok = 1; return true;
  }
  temSlime(x, z) { for (const m of this.MS.values()) if (SLIME(m.k) && hyp(m.x - x, m.z - z) < 8) return true; return false; }
  // O jardim da Dread Knight acende a cada golpe guardado; o próximo ataque devolve
  jardim(h, dev, x, z, snd) { if (!h) return; const c = this.L.findLast(c => c.id === 'jardim' && c.h === h && c.devolve); if (!c) return; try { dev ? c.devolve(x, z) : c.toca(); } catch (e) { this.erro(e); } snd?.play(dev ? 'boom' : 'block', 90); }
  // A cúpula da Égide devolveu alguém: acende onde bateu
  cupula(h, x, z) { const c = this.L.find(c => c.id === 'egide' && c.h === h && c.toca && !c.C.mudo); if (!c) return false; const dx = x - c.C.p.x, dz = z - c.C.p.z, d = hyp(dx, dz) || 1, X = c.C.p.x + dx / d * 2.9, Z = c.C.p.z + dz / d * 2.9; try { c.toca(V(X, this.R.gy(X, Z) + .9, Z)); } catch (e) { this.erro(e); } return true; }
  heroi(h, x, y, z, a, segue, corre, P, D, dist) { const o = { x, y, z, a, vis: null, anda: nada }; if (corre) { const [t0, l, L] = corre, u = () => (L || dist * .88) * cl((P.t - t0) / l); Object.defineProperty(o, 'x', { get: () => x + D.x * u() }); Object.defineProperty(o, 'z', { get: () => z + D.z * u() }); return o; } if (!h) return o; if (segue) for (const k of ['x', 'y', 'z']) Object.defineProperty(o, k, { get: () => h[k], set: nada, enumerable: false }); return o; }
  // O relógio de algumas skills muda com a runa: pavio curto estoura antes, névoa longa dura mais
  ritmo(c) { if (c.id === 'dinamite' && c.va === 'b' && c.P.t > .4 && c.P.t < 2.6) return 2.5; const t = c.P.t, d = c.du; if (c.id === 'nevoa' && t > .44 && t < 2.97) return 1 / Math.max(.4, d); if (c.id === 'jaula' && d > 1 && t > .5 && t < 3) return 2.5 / (2.5 + 2.55 * (d - 1)); return 1; }
  alvos(id, x, z, D, cx, cz, ids) {
    const MS = this.MS; if (ids) { const L = ids.map(i => MS.get(i)).filter(Boolean).map(m => this.bicho(m)); return L.length ? L : [this.vazio(cx, cz)]; }
    const L = [], r = VE[id] || 9; for (const m of MS.values()) { const dx = m.x - x, dz = m.z - z, f = dx * D.x + dz * D.z, l = Math.abs(dx * D.z - dz * D.x); if (id === 'fumacanegra' ? f > -.8 && f < 9.6 && l < 1.7 + m.s.R : id === 'almapenada' ? f > 0 && f < 14 && l < 1.5 + f * .4 : hyp(m.x - cx, m.z - cz) < r + m.s.R) L.push([f, m]); }
    L.sort((p, q) => p[0] - q[0]); if (!L.length) return id === 'corrente' ? [this.vazio(cx, cz)] : id === 'almapenada' ? [this.vazio(x + D.x * 6, z + D.z * 6), this.vazio(x + D.x * 9, z + D.z * 9)] : []; return L.slice(0, id === 'almapenada' ? 5 : 12).map(q => this.bicho(q[1]));
  }
  vazio(x, z) { return { px: x, pz: z, py: this.R.gy(x, z), R: .5, k: '', hit: nada, on: 1, t: 0 }; }
  bicho(m) { if (m.yk) return m.yk; const Y = this; return m.yk = { get px() { return m.x + m.ox; }, get pz() { return m.z + m.oz; }, get py() { return m.s.g.position.y; }, get R() { return m.s.R; }, k: m.k, on: 1, t: 0, hit() { m.s.hit && m.s.hit('#fff'); }, get vy() { return m.pv || 0; }, set vy(v) { Y.pula(m, v); } }; }
  // O pulo do monstro é só da tela: no servidor ele continua no mesmo lugar
  pula(m, v) { const d = MOBS[m.k] || {}; if (!(v > 0) || d.boss || d.still || d.elite) return; v = Math.min(7, v) * (m.s.R > 1 ? .45 : .8); if (v > (m.pv || 0)) m.pv = v; m.ph ??= 0; this.pul.add(m); }
  bate(x, z, r, q) { let n = 0; for (const m of this.MS.values()) if (hyp(m.x - x, m.z - z) < r + m.s.R) { n++; this.pula(m, q.up || 0); } return n; }
  corta() { for (const c of this.L.splice(0)) this.solta(c); this.R.limpa(true); }
  solta(c) { for (const e of c.P.L) Regua.prototype.solta.call(c.P, e.m); for (const e of c.P.L) e.fim?.(); c.P.L = []; c.P.Q = []; this.volta(c); }
  volta(c) { if (c.h && c.her.vis) c.h.h.g.visible = true; c.her.vis = null; }
  tick(dt, rdt) {
    if (this.fila.length) this.aquecer(); for (const o of this.naCena.splice(0)) this.sc.remove(o); for (const o of this.mostra.splice(0, 2)) { o.position.copy(this.cam.position); o.position.y -= 1; this.sc.add(o); this.naCena.push(o); } const R = this.R; R.px = Math.max(4, this.alt() / 190); let meu = null;
    this.L = this.L.filter(c => { c.t += dt; if (!c.ok) { if (c.t < 0) return true; c.ok = 1; c.faz(); } const P = c.P, q = dt * this.ritmo(c); P.px = R.px; try { Regua.prototype.tick.call(P, q); if (P.olha.length) for (const m of P.olha.splice(0)) guarda(m); } catch (e) { this.erro(e); this.solta(c); return false; }
      const v = c.her.vis, g = c.h && c.h.h.g; if (g && g.parent) { if (v) { if (v.some) g.visible = false; else { g.visible = true; if (v.y) g.position.y += v.y; } c.viu = 1; } else if (c.viu) { g.visible = true; c.viu = 0; } }
      if (c.meu) { meu = c; c.C.fov *= Math.exp(-rdt * 5); } if (P.L.length || P.Q.length) return true; this.volta(c); return false; });
    const sf = meu ? meu.C.fov : 0, sl = meu && meu.t < meu.d - 2 ? meu.C.longe : 0; this.fov += (sf - this.fov) * (1 - Math.exp(-rdt * 26)); this.long += (sl - this.long) * (1 - Math.exp(-rdt * 3));
    if (this.cine) { const q = this.cine; q.t += dt; const f = Math.min(1, q.t / .5, (q.l + .45 - q.t) / .45); q.w = f * f * (3 - 2 * f); if (q.t > q.l + .45) this.cine = null; }
    this.nq = (this.nq || 0) + 1; Mundo.prototype.tick.call(R, dt); for (const k in R.B) { const b = R.B[k]; b.I.visible = this.nq < 40 || b.L.some(q => q.l > 0 || q.vis); }
    for (const m of this.pul) { m.pv -= 19 * dt; m.ph += m.pv * dt; if (m.ph <= 0) { m.ph = m.pv = 0; this.pul.delete(m); continue; } if (this.MS.get(m.i) === m) m.s.g.position.y += m.ph; else this.pul.delete(m); }
    const ex = this.falso.fin.uniforms.ex.value; if (ex !== 1 || this.exA !== 1) { this.post.fin.uniforms.ex.value = this.cfg.ex * (this.cfg.graf === 'leve' ? 1 : ex); this.exA = ex; }
  }
  // ---- ensaio: roda as cinco skills da arma num palco invisível para a placa montar tudo antes da luta ----
  ensaia(modo, ja) { const outra = ja && { espada: 'adaga', mago: 'guerra' }[modo]; if (outra) setTimeout(() => this.ensaia(outra), 4000); if (this.visto.has(modo) || !desenhoDe(modo, 0)) return; this.visto.add(modo); if (modo === 'espada') this.fila.push({ id: 'corte0', ja }, { id: 'corte2', ja }); if (modo === 'dread') this.fila.push({ id: 'corteD0', ja }, { id: 'corteD3', ja }); for (let i = 0; i < 5; i++) this.fila[ja ? 'unshift' : 'push']({ id: desenhoDe(modo, i), ja }); }
  aquecer() {
    const q = this.fila[0], t0 = performance.now(), lim = q.ja ? 14 : 3, s = POR[q.id]; if (!q.P) { q.P = this.palco('', 1); q.P.sc = new T.Scene(); const D = V(0, 0, 1), R = this.R, { x, z } = this.me; q.d = 0; const her = this.heroi(null, x, R.gy(x, z), z, 0), f = d => V(x, R.gy(x, z + d), z + d); try { s.faz(q.P, { p: { x, z }, a: 0, D, her, H: MUDO, fov: 0, foco: 0, longe: 0, alt: 0, el: s.el, alc: 1, frente: f, alvos: () => [this.vazio(x, z + 5), this.vazio(x + 1, z + 7)], bate: () => 0, some: nada }); } catch (e) { this.erro(e); } }
    while (performance.now() - t0 < lim && q.d < s.d) { q.d += .05; try { Regua.prototype.tick.call(q.P, .05); for (const m of q.P.olha.splice(0)) guarda(m); } catch (e) { this.erro(e); q.d = 99; } } if (q.d < s.d) return;
    for (const e of q.P.L) Regua.prototype.solta.call(q.P, e.m); this.fila.shift(); this.monta();
  }
  // Montar não basta: a placa só termina o serviço no primeiro desenho. Por isso cada material passa um quadro na cena, pequeno demais para se ver
  monta() { if (!NOVOS.length) return; const G = new T.Scene(), ir = () => { for (const o of [...G.children]) { G.remove(o); this.mostra.push(o); } }; for (const [Q, g, m] of NOVOS.splice(0)) { const o = new Q(g, m); o.frustumCulled = false; o.scale.setScalar(1e-5); G.add(o); } const r = this.placa, a = r.getRenderTarget(); if (this.post.rt) r.setRenderTarget(this.post.rt); try { r.compileAsync(G, this.cam, this.sc).then(ir, ir); } catch { ir(); } r.setRenderTarget(a); }
}
// Herói de mentira para ensaio e eco: aceita qualquer pose e não mostra nada
const MUDO = new Proxy({ g: new T.Group(), act: null, boca: v => v && v.set(0, -50, 0), tip: (a, b) => { a && a.set(0, -50, 0); b && b.set(0, -50, 1); return a; } }, { get: (o, k) => k in o ? o[k] : nada, set: () => true });
