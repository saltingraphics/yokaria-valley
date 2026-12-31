// A mesma escultura do Studio, no acabamento do jogo: tudo numa malha só, presa aos ossos, com cor em dois tons, tinta e contorno.
// Este arquivo é nosso: ferramentas/traz-fauna.mjs não mexe nele.
import * as T from 'three';
const S = Math.sin, K = Math.cos, V = new T.Vector3(), N = new T.Vector3(), M3 = new T.Matrix3(), HSL = {};
const nada = () => { };
export function oficina(g, molde) {
  const J = {}, ossos = [], pecas = [], cru = molde.pronto;
  const osso = (p, n, x = 0, y = 0, z = 0) => { const o = new T.Bone(); o.name = n; o.position.set(x, y, z); p.add(o); J[n] = o; o.ix = ossos.push(o) - 1; return o; };
  if (cru) return { osso, J, ossos, oval: nada, bloco: nada, anel: nada, gema: nada, haste: nada, ponta: nada, folha: nada, fim: nada, solta: nada };
  function pinta(p, c, G, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sf = 0) { const luz = c[0] === '!'; G.rotateX(rx); G.rotateY(ry); G.rotateZ(rz); G.translate(x, y, z); pecas.push({ p, G, luz, sf, cor: new T.Color(luz ? c.slice(1) : c) }); }
  const oval = (p, c, x, y, z, a, b = a, d = a, rz = 0, rx = 0, ry = 0) => { const m = Math.max(a, b, d); if (c[0] === '!' && m > .3) c = c.slice(1); /* asa inteira acesa vira clarão: só detalhe pequeno brilha */ pinta(p, c, new T.SphereGeometry(1, m > .2 ? 22 : m > .08 ? 14 : 8, m > .2 ? 15 : m > .08 ? 10 : 6).scale(a, b, d), x, y, z, rx, ry, rz); };
  const bloco = (p, c, x, y, z, a, b, d, rz = 0, rx = 0, ry = 0) => pinta(p, c, new T.BoxGeometry(a, b, d), x, y, z, rx, ry, rz);
  const anel = (p, c, x, y, z, r, t, rx = 0, ry = 0, rz = 0) => pinta(p, c, new T.TorusGeometry(r, t, 7, r > .15 ? 26 : 16), x, y, z, rx, ry, rz);
  const gema = (p, c, x, y, z, w, h = w, d = w, rz = 0) => pinta(p, c, new T.OctahedronGeometry().scale(w, h, d), x, y, z, 0, 0, rz);
  function haste(p, c, pts, n = 10, facet = false, sf = 0) {
    const v = [], idx = [], P = pts.map(a => new T.Vector3(...a)), t = new T.Vector3(), u = new T.Vector3(1, 0, 0), b = new T.Vector3();
    P.forEach((o, i) => { t.subVectors(P[Math.min(i + 1, P.length - 1)], P[Math.max(0, i - 1)]).normalize(); if (Math.abs(t.dot(u)) > .98) u.set(0, Math.abs(t.y) > .8 ? 0 : 1, Math.abs(t.y) > .8 ? 1 : 0); b.crossVectors(t, u).normalize(); u.crossVectors(b, t).normalize();
      for (let j = 0; j < n; j++) { const a = j * 2 * Math.PI / n, r = Math.max(.0003, pts[i][3]), s = pts[i][4] ?? r; v.push(...o.clone().addScaledVector(u, K(a) * r).addScaledVector(b, S(a) * s).toArray()); const l = i * n + j, m = i * n + (j + 1) % n; if (i) idx.push(l - n, m - n, l, m - n, m, l); } });
    const e = (P.length - 1) * n; for (let j = 1; j < n - 1; j++) idx.push(0, j + 1, j, e, e + j, e + j + 1);
    let G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.setIndex(idx); if (facet) G = G.toNonIndexed(); G.computeVertexNormals(); pinta(p, c, G, 0, 0, 0, 0, 0, 0, sf);
  }
  const ponta = (p, c, a, b, r = .08, t = 0, n = 9) => haste(p, c, [[...a, r], [...b, t]], n, n <= 7);
  const folha = (p, c, x, y, z, dx, dy, dz, w, curva = .04) => haste(p, c, [[x, y, z, .012], [x + dx * .35, y + dy * .35, z + dz * .35 + curva, w, .036], [x + dx * .73, y + dy * .73, z + dz * .73 + curva, w * .64, .025], [x + dx, y + dy, z + dz, .001]], 6, true, 6);
  function fim() {
    g.updateMatrixWorld(true); const inv = ossos.map(o => o.matrixWorld.clone().invert()), L = [[], []];
    for (const q of pecas) L[q.luz ? 1 : 0].push(q);
    const junta = lista => { if (!lista.length) return null; let n = 0; for (const q of lista) n += (q.G.index || q.G.attributes.position).count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cor = new Float32Array(n * 3), sf = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), c = new T.Color(); let k = 0;
      for (const { p, G, cor: C, luz, sf: tipo } of lista) { const P = G.attributes.position, Q = G.attributes.normal, I = G.index, q = I ? I.count : P.count, W = p.matrixWorld; M3.getNormalMatrix(W); let y0 = 1e9, y1 = -1e9; for (let i = 0; i < P.count; i++) { const y = V.fromBufferAttribute(P, i).applyMatrix4(W).y; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        C.getHSL(HSL);
        for (let i = 0; i < q; i++, k++) { const j = I ? I.getX(i) : i; V.fromBufferAttribute(P, j).applyMatrix4(W).toArray(pos, k * 3); N.fromBufferAttribute(Q, j).applyMatrix3(M3).normalize().toArray(nor, k * 3); if (luz) c.copy(C); else { const u = (V.y - y0) / Math.max(.02, y1 - y0); c.setHSL(HSL.h, Math.min(1, HSL.s * (1.12 - .14 * u)), Math.min(.96, (HSL.l * .86 + .075) * (.76 + .48 * u) + .03 * u)); } c.toArray(cor, k * 3); sf[k * 3] = tipo; sf[k * 3 + 1] = V.x + V.z; sf[k * 3 + 2] = V.y; si[k * 4] = p.ix; sw[k * 4] = 1; } }
      const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(pos, 3)); o.setAttribute('normal', new T.BufferAttribute(nor, 3)); o.setAttribute('color', new T.BufferAttribute(cor, 3)); o.setAttribute('sf', new T.BufferAttribute(sf, 3)); o.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); o.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); o.computeBoundingSphere(); o.boundingSphere.radius *= 1.9; o.computeBoundingBox(); return o; };
    molde.geo = junta(L[0]); molde.glow = junta(L[1]); molde.inv = inv;
    for (const q of pecas) q.p.add(new T.Mesh(q.G)); // só para medir a altura, some logo depois
  }
  return { osso, J, ossos, oval, bloco, anel, gema, haste, ponta, folha, fim, solta() { for (const o of ossos) for (const m of [...o.children]) if (m.isMesh) { o.remove(m); m.geometry.dispose(); } } };
}
