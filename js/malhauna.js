// Oficina dos trajes e katanas do Yoka Studio: cada peça é esculpida no lugar dela, mas tudo vira uma malha só presa às articulações.
// Assim um conjunto inteiro custa cinco desenhos por quadro, e heróis com a mesma roupa dividem a mesma forma.
import * as T from 'three';
import { SK, OLS } from './pele.js'; import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, V = new T.Vector3(), N = new T.Vector3(), M3 = new T.Matrix3(), HSL = {}, GEO = new Map(), I4 = new T.Matrix4(), n0 = (n, m) => LITE ? Math.max(m, Math.round(n * .62)) : n;
export const METAL = new Set(['#ffcd72', '#ffcf74', '#b87e38', '#bf7846', '#edf4ff']);
export function oficinaU(chave, metais = METAL) {
  const pronto = GEO.get(chave), ossos = [], ix = new Map(), esc = new Map(), pecas = []; let on = true;
  // devolve 1 quando não há o que esculpir; o osso entra na lista de todo jeito, na mesma ordem
  const pula = p => { if (p.fora) return 1; if (F.dono ? !F.dono(p) : !on) return 1; if (!ix.has(p)) ix.set(p, ossos.push(p) - 1); return pronto; };
  const guarda = (p, c, G, sf = 0) => { const luz = c[0] === '!', cor = luz ? c.slice(1) : c, E = esc.get(p); if (E) { G.scale(...E); } pecas.push({ i: ix.get(p), G, q: luz ? 2 : metais.has(cor) ? 1 : 0, sf, cor: new T.Color(cor) }); };
  const poe = (p, c, G, x, y, z, rx = 0, ry = 0, rz = 0) => { G.rotateX(rx); G.rotateY(ry); G.rotateZ(rz); G.translate(x, y, z); guarda(p, c, G); };
  const F = {
    ossos, so(v) { on = !!v; return on; }, escala(p, ...e) { esc.set(p, e); }, tem: () => on,
    oval: (p, c, x, y, z, a, b = a, d = a, rz = 0, rx = 0, ry = 0) => { if (pula(p)) return; const m = Math.max(a, b, d); poe(p, c, new T.SphereGeometry(1, n0(m > .3 ? 26 : m > .08 ? 16 : 9, 7), n0(m > .3 ? 18 : m > .08 ? 11 : 6, 5)).scale(a, b, d), x, y, z, rx, ry, rz); },
    bloco: (p, c, x, y, z, a, b, d, rz = 0, rx = 0, ry = 0) => { if (!pula(p)) poe(p, c, new T.BoxGeometry(a, b, d), x, y, z, rx, ry, rz); },
    anel: (p, c, x, y, z, r, t, rx = 0, ry = 0, rz = 0) => { if (!pula(p)) poe(p, c, new T.TorusGeometry(r, t, n0(7, 5), n0(r > .3 ? 40 : r > .09 ? 26 : 16, 10)), x, y, z, rx, ry, rz); },
    gema: (p, c, x, y, z, w, h = w, d = w, rz = 0) => { if (!pula(p)) poe(p, c, new T.OctahedronGeometry().scale(w, h, d), x, y, z, 0, 0, rz); },
    // Perfil variável ao longo de um eixo curvo. Cada seção é [x, y, z, raio, espessura]
    haste(p, c, pts, n = 10, facet = false) {
      if (pula(p)) return; if (n > 12) n = n0(n + 6, 12); const v = [], id = [], P = pts.map(a => new T.Vector3(...a)), t = new T.Vector3(), u = new T.Vector3(1, 0, 0), b = new T.Vector3();
      P.forEach((o, i) => { t.subVectors(P[Math.min(i + 1, P.length - 1)], P[Math.max(0, i - 1)]).normalize(); if (Math.abs(t.dot(u)) > .98) u.set(0, Math.abs(t.y) > .8 ? 0 : 1, Math.abs(t.y) > .8 ? 1 : 0); b.crossVectors(t, u).normalize(); u.crossVectors(b, t).normalize();
        for (let j = 0; j < n; j++) { const a = j * 2 * Math.PI / n, r = Math.max(.0003, pts[i][3]), s = pts[i][4] ?? r; v.push(...o.clone().addScaledVector(u, K(a) * r).addScaledVector(b, S(a) * s).toArray()); const l = i * n + j, m = i * n + (j + 1) % n; if (i) id.push(l - n, m - n, l, m - n, m, l); } });
      const e = (P.length - 1) * n; for (let j = 1; j < n - 1; j++) id.push(0, j + 1, j, e, e + j, e + j + 1);
      let G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.setIndex(id); if (facet) G = G.toNonIndexed(); G.computeVertexNormals(); guarda(p, c, G);
    },
    ponta: (p, c, a, b, r = .08, t = 0, n = 9) => F.haste(p, c, [[...a, r], [...b, t]], n, n <= 7),
    folha: (p, c, x, y, z, dx, dy, dz, w, curva = .04) => F.haste(p, c, [[x, y, z, .012], [x + dx * .35, y + dy * .35, z + dz * .35 + curva, w, .036], [x + dx * .73, y + dy * .73, z + dz * .73 + curva, w * .64, .025], [x + dx, y + dy, z + dz, .001]], 6, true),
    // peça já pintada, vinda do Kit do jogo (a roupa de baixo)
    kit(p, faz) { if (pula(p)) return; const G = faz(), E = esc.get(p); if (E) G.scale(...E); pecas.push({ i: ix.get(p), G, q: 0, feita: 1 }); },
    fim(raiz, brilho) {
      let M = pronto; if (!M) { M = [0, 1, 2].map(q => junta(pecas.filter(o => o.q === q))); GEO.set(chave, M); for (const o of pecas) o.G.dispose(); pecas.length = 0; }
      const sk = new T.Skeleton(ossos, ossos.map(() => new T.Matrix4())), mk = (g, m, sh) => { const x = new T.SkinnedMesh(g, m); x.boundingSphere = new T.Sphere(new T.Vector3(0, .8, 0), 1.9); x.boundingBox = new T.Box3(); x.bind(sk, I4); x.castShadow = x.receiveShadow = sh; x.raycast = () => { }; raiz.add(x); return x; }, L = [];
      if (M[0]) L.push(mk(M[0], SK.base, true), mk(M[0], OLS, false)); if (M[1]) L.push(mk(M[1], SK.metal, true), mk(M[1], OLS, false)); if (M[2]) L.push(mk(M[2], brilho || SK.glow, false));
      return { L, sk, solta() { for (const x of L) x.removeFromParent(); sk.dispose(); }, assa: dx => assa(L, sk, raiz, dx) };
    },
  }; return F;
}
function junta(L) {
  if (!L.length) return null; let n = 0; for (const { G } of L) n += (G.index || G.attributes.position).count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cor = new Float32Array(n * 3), sf = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), c = new T.Color(); let k = 0;
  for (const { G, i: osso, q, cor: C, feita } of L) {
    const P = G.attributes.position, Q = G.attributes.normal, A = G.attributes.color, I = G.index, m = I ? I.count : P.count; let y0 = 1e9, y1 = -1e9; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < y0) y0 = y; if (y > y1) y1 = y; } if (C) C.getHSL(HSL);
    for (let i = 0; i < m; i++, k++) {
      const j = I ? I.getX(i) : i; V.fromBufferAttribute(P, j).toArray(pos, k * 3); N.fromBufferAttribute(Q, j).normalize().toArray(nor, k * 3);
      if (feita) c.fromBufferAttribute(A, j); else if (q === 2) c.copy(C); else { const u = (V.y - y0) / Math.max(.02, y1 - y0); c.setHSL(HSL.h, Math.min(1, HSL.s * (1.1 - .12 * u)), Math.min(.96, (HSL.l * .88 + .06) * (.76 + .46 * u) + .03 * u)); }
      c.toArray(cor, k * 3); si[k * 4] = osso; sw[k * 4] = 1;
    }
  }
  const o = new T.BufferGeometry(); for (const [a, v, s] of [['position', pos, 3], ['normal', nor, 3], ['color', cor, 3], ['sf', sf, 3], ['skinIndex', si, 4], ['skinWeight', sw, 4]]) o.setAttribute(a, new T.BufferAttribute(v, s)); o.boundingSphere = new T.Sphere(new T.Vector3(0, .8, 0), 1.9); return o;
}
// Para as fotos da mochila: a mesma peça, parada, sem ossos
function assa(L, sk, raiz, dx) {
  const g = new T.Group(), inv = new T.Matrix4().copy(raiz.matrixWorld).invert(), Ms = sk.bones.map(b => { b.updateWorldMatrix(true, false); const M = new T.Matrix4().multiplyMatrices(inv, b.matrixWorld); if (dx) M.elements[12] += dx(b); return M; });
  for (const x of L) { const G = new T.BufferGeometry(), P = x.geometry.attributes.position, Q = x.geometry.attributes.normal, X = x.geometry.attributes.skinIndex, p = new Float32Array(P.count * 3), q = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const M = Ms[X.getX(i)]; V.fromBufferAttribute(P, i).applyMatrix4(M).toArray(p, i * 3); N.fromBufferAttribute(Q, i).applyMatrix3(M3.getNormalMatrix(M)).normalize().toArray(q, i * 3); } G.setAttribute('position', new T.BufferAttribute(p, 3)); G.setAttribute('normal', new T.BufferAttribute(q, 3)); G.setAttribute('color', x.geometry.attributes.color); G.setAttribute('sf', x.geometry.attributes.sf); g.add(new T.Mesh(G, x.material)); }
  return g;
}
