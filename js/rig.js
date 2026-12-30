// Esqueletos: uma malha só por bicho, dobrando nas juntas, com pé que pisa de verdade (IK) e rabo, pescoço e pano com inércia.
import * as THREE from 'three';
import { U, toon, OL, Kit } from './mats.js';
import { sculpt, prep, dist } from './sculpt.js';
import { MV } from './golpes.js';
import { Vivo, gBip, fazBip, nQuad, fazQuad } from './vivo.js';
const S = Math.sin, K = Math.cos, PI = Math.PI, cl = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const mm = new Map(), memo = (k, f) => { if (!mm.has(k)) mm.set(k, f()); return mm.get(k); };
// ---------- montagem: ossos em posição absoluta de repouso, carne com o nome do osso em cada volume (j) ----------
export class Build {
  constructor(B, cfg = {}) { this.B = B; this.cfg = cfg; this.n = Object.keys(B); this.ix = Object.fromEntries(this.n.map((k, i) => [k, i])); this.F = []; this.G = []; }
  carne(P, cell, paint, fast) { const g = sculpt(P, cell, paint, fast), p = g.attributes.position, n = p.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), Q = P.filter(o => !o.sub).map(o => ({ o: prep(o), j: this.ix[o.j] ?? 0, s: o.s ?? .055 })), D = new Map();
    for (let i = 0; i < n; i++) { D.clear(); let m = 1e9; for (const { o, j, s } of Q) { const d = dist(o, p.getX(i), p.getY(i), p.getZ(i)) / s; if (d < (D.get(j) ?? 1e9)) D.set(j, d); if (d < m) m = d; } const L = [...D].map(([j, d]) => [j, Math.exp(m - d)]).sort((a, b) => b[1] - a[1]).slice(0, 4); let t = 0; for (const l of L) { if (l[1] < .02) l[1] = 0; t += l[1]; } L.forEach((l, q) => { si[i * 4 + q] = l[0]; sw[i * 4 + q] = l[1] / t; }); }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); this.F.push(g); return this; }
  duro(b, fn, glow) { const k = new Kit(1); fn(k); if (!k.g.length) return this; const g = k.geo(), n = g.attributes.position.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), j = this.ix[b]; for (let i = 0; i < n; i++) { si[i * 4] = j; sw[i * 4] = 1; } g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); (glow ? this.G : this.F).push(g); return this; }
  brilho(b, fn) { return this.duro(b, fn, 1); }
  pronto() { const inv = this.n.map(k => new THREE.Matrix4().makeTranslation(-this.B[k][1], -this.B[k][2], -this.B[k][3])); return { ...this.cfg, B: this.B, n: this.n, ix: this.ix, inv, geo: junta(this.F), glow: this.G.length ? junta(this.G) : null }; }
}
function junta(L) { let nv = 0, ni = 0; for (const g of L) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; } const o = new THREE.BufferGeometry(), A = { position: 3, normal: 3, color: 3, sf: 3, skinIndex: 4, skinWeight: 4 }, id = new (nv > 65535 ? Uint32Array : Uint16Array)(ni); for (const k in A) { const z = A[k], T = k === 'skinIndex' ? Uint8Array : Float32Array, a = new T(nv * z); let q = 0; for (const g of L) { const b = g.attributes[k]; if (b) a.set(b.array, q); q += g.attributes.position.count * z; } o.setAttribute(k, new THREE.BufferAttribute(a, z)); } let v = 0, i = 0; for (const g of L) { const n = g.attributes.position.count; if (g.index) for (const x of g.index.array) id[i++] = x + v; else for (let x = 0; x < n; x++) id[i++] = x + v; v += n; } o.setIndex(new THREE.BufferAttribute(id, 1)); o.computeBoundingSphere(); o.boundingSphere.radius *= 1.7; return o; }
const _m = new THREE.Matrix4(), _n = new THREE.Matrix4(), _v = new THREE.Vector3(), OLR = OL.b;
export class Rig {
  constructor(d, o = {}) {
    this.ed = d; this.g = new THREE.Group(); this.s = new THREE.Group(); this.g.add(this.s); this.m = toon({ rim: .35 }); this.b = {}; this.r = d.B; const bs = d.n.map(k => { const b = new THREE.Bone(), r = d.B[k], p = r[0] && d.B[r[0]]; b.position.set(r[1] - (p ? p[1] : 0), r[2] - (p ? p[2] : 0), r[3] - (p ? p[3] : 0)); b.o = b.position.clone(); b.rotation.order = 'ZYX'; this.b[k] = b; (p ? this.b[r[0]] : this.s).add(b); return b; });
    this.sk = new THREE.Skeleton(bs, d.inv); const mk = (g, m, sh) => { const x = new THREE.SkinnedMesh(g, m); x.boundingSphere = g.boundingSphere; x.boundingBox = new THREE.Box3(); x.bind(this.sk, new THREE.Matrix4()); x.castShadow = x.receiveShadow = !!sh; x.raycast = () => { }; this.s.add(x); return x; };
    mk(d.geo, this.m, 1); mk(d.geo, OLR); if (d.glow) { this.gm = new THREE.MeshBasicMaterial({ vertexColors: true }); mk(d.glow, this.gm); }
    this.q = {}; this.t = Math.random() * 20; this.ph = Math.random(); this.fl = 0; this.rec = 0; this.legs = (d.legs || []).map(l => ({ ...l, ...this.leg(l) })); this.gait = 0; this.run = 0; this.bl = 2;
  }
  leg({ n }) { const r = this.r, h = r[n + 'h'], k = r[n + 'k'], f = r[n + 'f'], T = [k[2] - h[2], k[3] - h[3]], I = [f[2] - k[2], f[3] - k[3]]; return { h: this.b[n + 'h'], k: this.b[n + 'k'], f: this.b[n + 'f'], pb: h[0], L1: Math.hypot(...T), L2: Math.hypot(...I), a1: Math.atan2(T[1], T[0]), a2: Math.atan2(I[1], I[0]), hx: h[1], bend: Math.sign(T[0] * I[1] - T[1] * I[0]) || 1, bx: f[1], bz: r[n + 't'] ? r[n + 't'][3] : f[3] + f[2] * .9, fy: f[2], fz: f[3] }; }
  // mola: q[n] = [valor, velocidade]
  sp(n, v, w, z, dt) { const s = this.q[n] || (this.q[n] = [v, 0]), h = Math.max(1,Math.ceil(Math.min(dt,.16)*75)); dt = Math.min(dt,.16)/h; for (let i = 0; i < h; i++) { s[1] += (w * w * (v - s[0]) - 2 * z * w * s[1]) * dt; s[0] += s[1] * dt; } return s[0]; }
  zero() { for (const k in this.b) { const b = this.b[k]; b.rotation.set(0, 0, 0); b.position.copy(b.o); } }
  loc(k, m) { m.identity(); for (let n = k; n; n = this.r[n][0]) { const b = this.b[n]; b.updateMatrix(); m.premultiply(b.matrix); } return m; }
  // põe a sola em (x,y,z), com o calcanhar girado em fp
  foot(L, x, y, z, fp) {
    if (L.pb !== this.lp) { this.lp = L.pb; this.loc(L.pb, _m); _n.copy(_m).invert(); this.pt = Math.atan2(_m.elements[6], _m.elements[5]); }
    const c = K(fp), s = S(fp), ay = L.fy, az = L.fz - L.bz; _v.set(x, y + ay * c - az * s, z + ay * s + az * c).applyMatrix4(_n); const r = this.r[L.pb], dx = _v.x + r[1] - this.r[L.n + 'h'][1], dy = _v.y + r[2] - this.r[L.n + 'h'][2], dz = _v.z + r[3] - this.r[L.n + 'h'][3];
    const roll = Math.atan2(dx, Math.max(.05, -dy)), py = -Math.hypot(dx, dy), D = cl(Math.hypot(py, dz), Math.abs(L.L1 - L.L2) + .02, (L.L1 + L.L2) * .998), A = Math.atan2(dz, py), c1 = cl((L.L1 * L.L1 + D * D - L.L2 * L.L2) / (2 * L.L1 * D), -1, 1), c2 = cl((L.L2 * L.L2 + D * D - L.L1 * L.L1) / (2 * L.L2 * D), -1, 1), t1 = A - L.bend * Math.acos(c1), t2 = A + L.bend * Math.acos(c2);
    const h = Math.atan2(S(t1 - L.a1), K(t1 - L.a1)), k = Math.atan2(S(t2 - L.a2 - h), K(t2 - L.a2 - h)); L.h.rotation.set(h, 0, roll); L.k.rotation.x = k; L.f.rotation.set(fp - h - k - this.pt, 0, -roll);
  }
  // passada: cada pé fica parado no chão enquanto o corpo anda por cima dele
  walk(dt, v, G, o = {}) {
    const LL = this.ed.pe || (this.legs[0] ? this.legs[0].L1 + this.legs[0].L2 : 1), vv = v / this.k0, r = this.run = this.sp('run', cl(vv / (LL * 1.1), 0, 1), 12, 1, dt), g = this.gait = this.sp('gait', G, 7, 1, dt), D = mix(.64, .4, ss(0, 2, g)), st = LL * mix(.75, 1.75, ss(0, 2, g)) * (this.ed.passo || 1); this.D = D; this.ph = (this.ph + cl(vv * D / st, 0, 3.4) * dt + (o.pisa || 0) * dt) % 1; this.lp = null;
    const lift = LL * mix(.17, .3, ss(0, 2, g)) * (this.ed.ergue || 1); let hit = 0;
    this.legs.forEach((L, i) => { const p = L.p, a = p[0] + dc(p[0], p[1]) * cl(g, 0, 1) + dc(p[1], p[2]) * cl(g - 1, 0, 1), f = (((this.ph + a) % 1) + 1) % 1; let z, y = 0, fp = 0; if (f < D) { const u = f / D; z = st * (.5 - u); fp = ss(.62, 1, u) * .55; if (L.f0 > .5 && f < .3) hit = 1; } else { const u = (f - D) / (1 - D), e = u * u * (3 - 2 * u); z = st * (e - .5); y = lift * S(PI * Math.pow(u, .8)); fp = mix(.75, -.28, ss(0, .8, u)) * (1 - ss(.85, 1, u)); } L.f0 = f; const rr = Math.min(1, r * 1.15), X = o.foot && o.foot(i, L); if (X) this.foot(L, L.bx + (X[0] || 0), Math.max(0, X[1]), L.bz + X[2], X[3] || 0); else this.foot(L, L.bx, y * rr, L.bz + z * rr, fp * rr * (this.ed.dedo ?? 1)); });
    this.piso = hit && r > .3; return g;
  }
  // corrente com inércia: rabo, pescoço, orelha, capa
  chain(N, dt, { w = 9, z = .45, x = 0, y = 0, fx = 0, fy = 0, dx = 0, dy = 0 }) { N.forEach((n, i) => { const f = (i + 1) / N.length, b = this.b[n]; b.rotation.x += this.sp(n + 'x', x + fx * f, w * (1 - f * .35), z, dt) + dx * S(this.t * 1.7 - i * .7); b.rotation.y += this.sp(n + 'y', y + fy * f, w * (1 - f * .35), z, dt) + dy * S(this.t * 2.1 - i * .8); }); }
  // partes moles (barriga, papada, crina, bigode): ficam para trás do corpo e balançam até parar. d.mole = { osso: { w rigidez, z freio, ... } }
  macio(dt, v, tr) {
    const M = this.ed.mole; if (!M) return; const sv = 1 - Math.exp(-dt * 12); v = this.mv = (this.mv ?? v) + (v - (this.mv ?? v)) * sv; tr = this.mt = (this.mt ?? tr) + (tr - (this.mt ?? tr)) * sv; const h = this.b.root.position.y + this.s.position.y, T = this.t, vt = Math.min(1, v / 8); let i = 0;
    for (const n in M) { const k = M[n], b = this.b[n], q = i++ * 1.7, z = k.z ?? .22, dy = cl(this.sp(n + 'Y', h, k.w, z, dt) - h, -.3, .3), dv = cl(this.sp(n + 'V', v, k.w * .55, z, dt) - v, -7, 7), dr = cl(this.sp(n + 'R', tr, k.w * .55, z, dt) - tr, -5, 5);
      b.position.y += dy * (k.y || 0); b.position.z += dv * (k.pz || 0); b.position.x += dr * (k.px || 0);
      b.rotation.x += dy * (k.rx || 0) + dv * (k.rv || 0) + vt * (k.vento || 0) + S(T * 13 + q) * vt * (k.trem || 0) + S(T * 1.3 + q) * (k.brisa || 0); b.rotation.z += dr * (k.rz || 0) + dy * (k.sz || 0) + S(T * 1.7 + q * 1.3) * (k.brisa || 0); }
  }
  hit(c = '#fff', a) { this.fl = .13; this.rec = 1; this.ra = a; this.m.emissive.set(c); }
  luz(dt, st, fl) { const t = this.t; if (this.fl > 0) { this.fl -= dt; if (this.fl <= 0) this.m.emissive.setScalar(0); this.m.emissiveIntensity = .7; } else if (st === 2) { this.m.emissive.setRGB(.55, .08, .03); this.m.emissiveIntensity = .22 + .22 * S(t * 24); } else if (fl & 1) { this.m.emissive.setRGB(.15, .4, .8); this.m.emissiveIntensity = .5; } else if (fl & 2) { this.m.emissive.setRGB(.8, .25, .05); this.m.emissiveIntensity = .4; } else this.m.emissiveIntensity = 0; if (this.gm) this.gm.color.setScalar(1.5 + S(t * 4) * .3 + (st === 2 ? 1 : 0) + (st === 3 ? .8 : 0)); }
  dispose() { this.m.dispose(); if (this.gm) this.gm.dispose(); this.sk.dispose(); this.g.parent && this.g.parent.remove(this.g); }
}
const dc = (a, b) => { let d = (b - a) % 1; if (d > .5) d -= 1; if (d < -.5) d += 1; return d; };
export const PQ = { F0: [0, 0, 0], F1: [.5, .5, .14], T0: [.75, .5, .55], T1: [.25, 0, .67] };
// ---------- quatro patas (montarias, lobo, quimera) e duas (raptor) ----------
export class Quad extends Rig {
  corpo(dt, v, o = {}) {
    const d = this.ed, t = this.t += dt, b = this.b, G = o.gal ? 2 : v > (d.v2 || 7) ? 2 : v > (d.v1 || 3) ? 1 : 0, two = this.legs.length === 2, tr = cl(o.tr || 0, -6, 6), ac = cl((v - (this.v0 ?? v)) / Math.max(dt, .004), -30, 30); this.v0 = v; const A = o.A || {}, g = this.gait, r = this.run, c1 = this.ph * 2 * PI, gg = cl(g - 1, 0, 1) * r, LL = d.pe || this.legs[0].L1 + this.legs[0].L2;
    this.zero(); const C = b.root; if (this.rec > .01) this.rec *= Math.exp(-dt * 8);
    const pq = LL > 1.1, V = this.vivo || (this.vivo = new Vivo({ olho: pq ? 3.6 : 5.4, corpo: 1.9, ritmo: pq ? 1.5 : 2.1, cada: 4.6, dura: 2.5 })), solto = !o.inc && !o.salto && !o.quieto && !o.foot && !o.gal && v < .25 && !(o.pasto > 0) && !Object.keys(A).length, cm = this.sp('cm', solto ? 1 : 0, 8, 1, dt); V.tick(dt, solto ? 1 : 0, nQuad); if (V.g >= 0 && !this.jeito) fazQuad(A, V);
    const br = V.resp * .013, by = r * LL * (two ? S(c1 * 2 + 1) * .05 : mix(S(c1 * 2 + .6) * mix(.018, .05, cl(g, 0, 1)), S(c1 + 2.5) * .12, cl(g - 1, 0, 1))), inc = o.inc || 0;
    C.position.y += this.sp('by', by + (A.y || 0) - LL * .02 * r, 30, .8, dt) + br; C.position.z += this.sp('bz', A.z || 0, 20, .8, dt); C.rotation.x = this.sp('px', (two ? .04 * r : S(c1 + 3.6) * .13 * gg) + (A.px || 0) - ac * .004 - this.rec * .16, 22, .7, dt) + inc; C.rotation.z = this.sp('pz', S(c1) * .035 * r * (1 - gg) - tr * .035 * r + (A.pz || 0) + V.peso * .022 * cm, 14, .6, dt); C.position.x += V.peso * .02 * LL * cm; C.rotation.y = (A.py || 0) + V.n1 * .025 * cm + S(c1) * (two ? .07 : .03) * r;
    if (b.chest) { b.chest.rotation.x = this.sp('cx', -S(c1 + 2.2) * .17 * gg + (A.cx || 0) + V.resp * .012, 24, .7, dt); b.chest.rotation.y = this.sp('cy', tr * .03 + (A.cy || 0) - S(c1) * (two ? .1 : .03) * r, 14, .7, dt); } if (b.hip) b.hip.rotation.x = this.sp('hx', S(c1 + 2.8) * .2 * gg + (A.hx || 0), 24, .7, dt);
    this.walk(dt, v, G, { foot: o.foot, pisa: Math.abs(tr) > 1.4 && v < .4 ? .7 : 0 });
    // pescoço segura a cabeça firme, cabeça olha para onde vira
    const idle = 1 - Math.min(1, r * 1.5), olha = idle * V.olhaY * .8 * (o.pasto > .1 ? .3 : 1), pasto = o.pasto || 0, N = d.neck || [], bob = two ? S(c1 * 2 + 2) * .1 * r : S(c1 * (g > 1.5 ? 1 : 2) + 1) * mix(.05, .1, gg) * r;
    N.forEach((n, i) => { b[n].rotation.x = this.sp(n + 'x', -C.rotation.x * .5 + bob + pasto * (d.pasta || .62) + (A.nx || 0) + r * .06 + S(t * 1.6 - i) * .02 + V.olhaX * .3 * idle, 13 - i * 2, .6, dt); b[n].rotation.y = this.sp(n + 'y', (olha + tr * .09 + (A.ny || 0)) / N.length, 9, .7, dt); });
    b.head.rotation.x = this.sp('hdx', -bob * 1.2 - C.rotation.x * .4 + (A.hx2 || 0) + pasto * .25 + pasto * S(t * 8) * .05 - this.rec * .3, 14, .55, dt); b.head.rotation.y = this.sp('hdy', olha * .6 + tr * .05 + (A.hy || 0), 10, .6, dt); b.head.rotation.z = this.sp('hdz', idle * V.n2 * .1 + (A.hz || 0), 6, .8, dt); if (b.jaw) b.jaw.rotation.x = this.sp('jaw', (A.jaw || 0) + Math.max(0, S(t * .7) - .86) ** 2 * 9 + r * .06, 26, .6, dt);
    const vy = this.q.by[1]; if (d.tail) this.chain(d.tail, dt, { w: d.tw || 9, z: .32, x: (d.tx || 0) + r * (d.tr ?? .1), fx: cl(vy * .16 + ac * .006, -.4, .4) + (A.tx || 0), fy: cl(-tr * .13, -.5, .5) + (A.ty || 0) - V.peso * .14 * idle + V.n1 * .16 * idle, dx: .035, dy: (.05 + .07 * (V.n2 * .5 + .5)) * idle + .05 }); if (d.mane) this.chain(d.mane, dt, { w: 13, z: .3, fx: cl(vy * .22, -.4, .4) - r * .25, fy: cl(-tr * .08, -.3, .3), dx: .04, dy: .03 });
    for (const k of ['e0', 'e1']) if (b[k]) { const s = k === 'e0' ? 1 : -1, w = Math.max(0, S(t * 1.3 + s * 2) - .86) * 5; b[k].rotation.set(this.sp(k, -r * .5 + cl(vy * .3, -.5, .5) + (A.ear || 0), 16, .35, dt), s * w * .5, s * w * .25); }
    if (d.wings) { const f = cl(this.sp('asa', A.asa ?? (g > 1.4 ? r : 0), 9, 1, dt), 0, 1), bt = this.wt = (this.wt ?? t) + dt * mix(1.6, 11, f), fo = 1 - f; d.wings.forEach(([a, c, e], i) => { const s = i ? -1 : 1, bq = A.bat ?? 1, u = S(bt) * mix(.05, .75, f) * bq + (1 - bq) * .16 * f, u2 = S(bt - .9) * mix(.03, .6, f) * bq, u3 = S(bt - 1.7) * mix(.02, .5, f) * bq; b[a].rotation.set(0, s * fo * 1.05, s * (u + fo * .75 + .1 - cl(vy * .12, -.3, .3) * fo)); b[c].rotation.set(0, s * fo * -2.2, s * (u2 - fo * .1)); if (e) b[e].rotation.set(0, s * fo * .5, s * u3); }); }
    this.macio(dt, v, tr);
  }
}
// ---------- bicho de duas pernas e dois braços ----------
// Cada golpe é um par de poses: a preparação (W) e o golpe (G). A mola faz o resto.
const P0 = { y: 0, px: 0, cx: 0, cy: 0, cz: 0, hx: 0, rx: .12, rz: .22, rt: 0, re: -.35, lx: .12, lz: .22, lt: 0, le: -.35, z: 0, jw: 0, wr: 0 };
export const PB = {
  corte: [{ cy: -.7, cx: -.08, rx: -2.2, rz: .5, re: -1.1, lx: -.4, le: -.8, z: -.1 }, { cy: .75, cx: .32, rx: -.55, rz: -.25, re: -.12, lx: .6, le: -.5, z: .28, y: -.1, jw: .5, wr: 1.1 }],
  esmaga: [{ cx: -.42, y: .05, rx: -2.9, re: -.55, rz: .12, lx: -2.9, le: -.55, lz: .12, hx: -.2, z: -.12, jw: .3 }, { cx: .85, y: -.26, rx: -.95, re: -.08, rz: 0, lx: -.95, le: -.08, lz: 0, hx: -.35, z: .3, jw: .7 }],
  clava: [{ cy: -.95, cx: -.12, rx: -1.7, rz: 1.2, re: -.6, lx: -.5, le: -.9, z: -.1 }, { cy: 1.05, cx: .4, rx: -1.05, rz: -.5, re: -.1, lx: .7, lz: .5, le: -.6, z: .3, y: -.14, jw: .6, wr: 1 }],
  soco: [{ cy: -.75, rx: .5, re: -2, rz: .3, lx: -.9, le: -.9, cx: .05, z: -.12 }, { cy: .8, rx: -1.5, re: -.05, rz: -.1, lx: .5, le: -1.2, cx: .35, z: .38, y: -.08, jw: .5 }],
  tiro: [{ cy: -1.05, lt: 1.05, rt: .8, lx: -1.5, lz: .05, le: 0, rx: -1.45, rz: .55, re: -2.05, hx: .02, cx: -.05 }, { cy: -1.05, lt: 1.05, rt: .8, lx: -1.55, lz: .05, le: 0, rx: -.9, rz: 1.1, re: -1.1, cx: -.1, z: -.08 }],
  conjura: [{ cx: -.18, rx: -2.5, rz: .35, re: -.5, lx: -1.3, lz: .7, le: -.7, y: .08, hx: -.15, wr: 2.9 }, { cx: .3, cy: .25, rx: -1.35, rz: 0, re: -.05, lx: -1.2, lz: .5, le: -.2, z: .12, jw: .6, wr: .8 }],
  invoca: [{ cx: .35, rx: -.7, rz: .5, re: -.5, lx: -.7, lz: .5, le: -.5, y: -.14, hx: .2, wr: 1.2 }, { cx: -.3, rx: -2.7, rz: .65, re: -.2, lx: -2.7, lz: .65, le: -.2, y: .16, hx: -.4, jw: .7, wr: 2.9 }],
  joga: [{ cx: -.45, rx: -3, re: -.7, rz: .1, lx: -3, le: -.7, lz: .1, z: -.15, hx: -.1 }, { cx: .6, rx: -1.3, re: 0, rz: .05, lx: -1.3, le: 0, lz: .05, z: .25, y: -.1, jw: .6 }],
  pisa: [{ cx: -.2, rx: -.5, rz: .8, re: -.9, lx: -.5, lz: .8, le: -.9, pe: 1 }, { cx: .45, rx: .3, rz: .6, re: -.4, lx: .3, lz: .6, le: -.4, y: -.2, jw: .8 }],
  gira: [{ cy: -1.1, rx: -1.3, rz: 1.1, re: -.3, lx: -1, lz: .9, le: -.5, y: -.12 }, { cy: 0, rx: -1.45, rz: 1.25, re: 0, lx: -1.45, lz: 1.25, le: 0, y: -.1, gira: 1, wr: .3 }],
  urra: [{ cx: .3, rx: -.3, rz: .4, re: -1.3, lx: -.3, lz: .4, le: -1.3, y: -.1, hx: .3 }, { cx: -.5, rx: .2, rz: 1.25, re: -.9, lx: .2, lz: 1.25, le: -.9, y: .06, hx: -.6, jw: 1 }],
  avanca: [{ cx: .4, cy: -.5, rx: .7, rz: .4, re: -.5, lx: -.7, le: -1, y: -.18, z: -.15 }, { cx: .55, cy: .5, rx: -1.5, rz: 0, re: -.05, lx: .6, le: -.6, y: -.18, z: .3, jw: .6, wr: 1.4 }],
};
export class Bipede extends Rig {
  corpo(dt, v, st, o = {}) {
    const d = this.ed, t = this.t += dt, b = this.b, LL = this.legs[0] ? this.legs[0].L1 + this.legs[0].L2 : 1, tr = cl(o.tr || 0, -6, 6), r = this.run, c1 = this.ph * 2 * PI, sn = S(c1), M = MV[o.mv] || {}, act = PB[M.p] || PB[d.golpe] || PB.corte, w = M.w || .6, P = this.P || (this.P = { ...P0 }), base = { ...P0, ...(d.pose || {}) }; this.rec *= Math.exp(-dt * 7); this.zero();
    let T = base, kw = 9; if (st === 2) { const e = ss(0, .55, this.tt / w); T = { ...base }; for (const k in act[0]) T[k] = mix(base[k] || 0, act[0][k], e); T.cx += S(t * 38) * .012 * e; kw = 14; } else if (st === 3) { T = { ...base, ...act[1] }; kw = d.peso ? 25 : 32; } else if (st === 4) { const e = ss(.1, .9, this.tt / (M.r || .6)); T = { ...base }; for (const k in act[1]) if (k !== 'gira') T[k] = mix(act[1][k], base[k] || 0, e); kw = 11; }
    const V = this.vivo || (this.vivo = new Vivo({ olho: d.peso ? 3 : 4.8, corpo: d.peso ? 1.5 : 2.2, ritmo: d.peso ? 1.35 : 1.95, cada: 4.4, dura: d.peso ? 3.2 : 2.5 })), cm = this.sp('cm', st < 2 && v < .25 ? 1 : 0, 7, 1, dt), GL = this.gl || (this.gl = gBip(d)); V.tick(dt, st < 2 && v < .25 ? 1 : 0, GL.length); if (V.g >= 0) { T = { ...T }; fazBip(T, GL, V); }
    for (const k in P0) P[k] = this.sp('P' + k, T[k] || 0, kw, st === 3 ? .55 : .7, dt); const ac = st === 2 || st === 3 ? .15 : 1, H = b.hip, F = d.voa, hv = d.peso ? 1.5 : 1;
    if (T.gira && st === 3) this.gy = (this.gy || 0) + dt * 15; else this.gy = this.gy ? (this.gy % (2 * PI)) * Math.exp(-dt * 12) : 0;
    H.position.y += this.sp('by', (F ? S(t * 1.8) * .07 + .12 : Math.abs(S(c1)) * .055 * LL * r * hv - LL * (.03 + r * .03)) + P.y * LL, 26, .75, dt) + V.resp * .009 * LL - Math.abs(V.peso) * .012 * LL * cm; H.position.x += this.sp('bx', F ? S(t * 1.1) * .05 : -S(c1 + .5) * .06 * LL * r * hv + V.peso * (F ? .06 : .05) * LL * cm, 14, .8, dt); H.position.z += P.z * LL;
    H.rotation.set(this.sp('hx', r * (F ? .35 : .07) + P.px - this.rec * .12, 13, .7, dt), this.gy + S(c1) * .16 * r, this.sp('hz', -S(c1) * .06 * r * hv - tr * .03 + V.peso * .05 * cm, 12, .7, dt));
    b.chest.rotation.set(this.sp('cx', r * (d.curva ?? .12) + V.resp * .032 - this.rec * .35, 15, .55, dt) + P.cx * .6, P.cy * .8 - S(c1) * .34 * r * ac + V.olhaY * .2 * cm, this.sp('cz', S(c1) * .06 * r * hv - V.peso * .075 * cm + V.n2 * .012, 12, .6, dt) + P.cz); if (b.spine) { b.spine.rotation.x = P.cx * .4; b.spine.rotation.y = P.cy * .2; }
    b.head.rotation.set(this.sp('hdx', -(b.chest.rotation.x + H.rotation.x) * .55 + P.hx - V.resp * .016 + V.olhaX * .4 * cm - this.rec * .4, 14, .5, dt), this.sp('hdy', -P.cy * .75 + S(c1) * .2 * r + V.olhaY * .62 * cm + tr * .06, 11, .6, dt), this.sp('hdz', V.n1 * .07 - V.olhaY * .08 * cm + this.rec * .15 * (this.lr = this.lr || 1), 9, .6, dt)); if (b.jaw) b.jaw.rotation.x = this.sp('jaw', P.jw * .75 + Math.max(0, S(t * .8 + 1) - .86) ** 2 * 12 + (st === 1 ? .08 : 0), 24, .5, dt);
    const sw = (d.balanco ?? .75) * r * ac; for (const [k, s, x, z, tw, e] of [['r', -1, P.rx, P.rz, P.rt, P.re], ['l', 1, P.lx, P.lz, P.lt, P.le]]) { const a = b[k + 'a'], f = b[k + 'e'], q = S(c1 + (s > 0 ? PI : 0)); if (!a) continue; a.rotation.set(this.sp(k + 'ax', q * sw + S(t * 1.5 + s) * .03 + (s > 0 ? V.n1 : V.n2) * .07 * cm - V.resp * .02, 14, .55, dt) + x, tw, s * (z + V.resp * .028 + V.peso * s * .04 * cm + r * .06 + this.rec * .3)); f.rotation.x = this.sp(k + 'ex', -Math.max(0, -q) * .7 * sw - r * .25 * ac, 12, .5, dt) + e; if (b[k + 'h']) b[k + 'h'].rotation.x = this.sp(k + 'hx', cl(-(this.q[k + 'ax'][1]) * .03, -.5, .5), 12, .4, dt) + P.wr; }
    if (this.legs.length) this.walk(dt, v, v > (d.v1 || 4) ? 1.2 : 0, { pisa: Math.abs(tr) > 1.4 && v < .4 ? .8 : 0, foot: st === 2 || st === 3 ? (i => { const wd = LL * .12, q = i ? 1 : -1; if (act[0].pe && !i && st === 2) return [0, LL * .55 * ss(0, .7, this.tt / w), LL * .15, -.2]; return r > .5 ? null : [(i ? -1 : 1) * -wd * .5, 0, q * LL * (.1 + Math.max(0, P.z) * .8), 0]; }) : null });
    const vy = this.q.by[1]; if (d.tail) this.chain(d.tail, dt, { w: d.tw || 8, z: .35, x: (d.tx || 0) + r * (d.tr ?? .22), fx: cl(vy * .2, -.4, .4) + (st === 3 ? .4 : 0), fy: cl(-tr * .12 - S(c1) * .12 * r, -.6, .6), dx: F ? .1 : .04, dy: F ? .1 : .04 }); if (d.pano) d.pano.forEach(N => this.chain(N, dt, { w: 10, z: .35, x: r * .2, fx: cl(vy * .2, -.4, .4) + r * .15 + S(c1 * 2) * .05 * r, fy: cl(-tr * .06, -.3, .3), dx: .05, dy: .02 }));
  }
}
// ---------- cobras: coluna inteira ondula, pescoço ergue e dá o bote ----------
export class Serpe extends Rig {
  corpo(dt, v, st, o = {}) {
    const d = this.ed, t = this.t += dt, b = this.b, M = MV[o.mv] || {}, r = this.run = this.sp('run', cl(v / 2, 0, 1), 10, 1, dt), tr = cl(o.tr || 0, -5, 5); this.rec *= Math.exp(-dt * 7); this.zero(); this.ph = (this.ph + cl(v * .42 / this.k0, 0, 2.4) * dt + dt * .05) % 1; const c = this.ph * 2 * PI, enr = this.sp('enr', st === 0 && r < .2 ? 1 : 0, 3, 1, dt); let up = .0, lz = 0, jaw = 0, cap = .15, k = 10; const V = this.vivo || (this.vivo = new Vivo({ olho: 4, corpo: 1.8, ritmo: 1.4, cada: 4, dura: 2.8 })), cm = this.sp('cm', st < 2 && r < .3 ? 1 : 0, 6, 1, dt); V.tick(dt, st < 2 && r < .3 ? 1 : 0, 2); if (V.g === 0) { up += .22 * V.ge; cap += .5 * V.ge; } else if (V.g === 1) { up -= .16 * V.ge; lz -= .1 * V.ge; }
    if (st === 2) { const e = ss(0, .6, this.tt / (M.w || .5)); up = -.32 * e; lz = -.38 * e; jaw = .25 * e; cap = 1; } else if (st === 3) { if (M.sopro || M.tiro) { up = .15; lz = .1; } else { up = .95; lz = .95; } jaw = 1; cap = 1; k = 30; } else if (st === 1) { up = .12; cap = .45; }
    up = this.sp('up', up, k, .6, dt); lz = this.sp('lz', lz, k, .6, dt); jaw = this.sp('jaw', jaw + Math.max(0, S(t * .9) - .88) ** 2 * 22, 26, .6, dt); cap = this.sp('cap', cap, 9, .5, dt);
    b.root.position.z += lz * d.bote; b.root.position.x += S(c + .4) * .09 * r; b.root.rotation.y = -S(c) * .16 * r;
    d.corpo.forEach((n, i) => { const f = (i + 1) / d.corpo.length, dl = c - i * .82, w = mix(.42, .6, f) * r; b[n].rotation.y = this.sp(n + 'y', S(dl) * w * (1 - enr) + enr * (i ? .62 : .5) + cl(-tr * .08, -.3, .3), 16 - f * 5, .8, dt) + S(t * 1.2 - i * .6) * .03; b[n].rotation.x = 0; });
    d.pesc.forEach((n, i) => { const f = i / Math.max(1, d.pesc.length - 1); b[n].rotation.x = up * mix(.75, .35, f) - this.rec * .25 + S(t * 1.6 - i * .7) * .035; b[n].rotation.y = S(t * 1.1 - i * .6) * .07 + S(c - i * .5) * .09 * r + (V.olhaY * .22 + S(V.gu * 6.283 - i * .5) * .16 * V.ge) * cm; b[n].rotation.z = S(t * .8 - i * .5) * .04; }); b.head.rotation.set(-up * d.pesc.length * .45 - this.rec * .3 + S(t * 1.6 - 2) * .05, S(t * 1.1 - 2) * .06 + V.olhaY * .3 * cm + tr * .05, V.n1 * .07); if (b.jaw) b.jaw.rotation.x = jaw * .75; if (b.capa) b.capa.scale.set(.55 + cap * .5, 1, 1); if (b.ling) { b.ling.position.z += Math.max(0, S(t * 3) - .4) * 1.6 * (.5 - .5 * K(t * 40)) * .16 - .08; }
  }
}
export { S, K, PI, cl, mix, ss };
