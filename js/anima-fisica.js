// Correntes com peso: pontos ligados que ficam para trás, balançam, sentem o giro e batem no corpo. Não sabe nada de cabelo: serve para fita, cauda e pingente.
// O passo acompanha o relógio de verdade, então o balanço é igual em 30, 60 ou 144 quadros por segundo.
import * as THREE from 'three';
const V = () => new THREE.Vector3(), Qt = () => new THREE.Quaternion(), M = new THREE.Matrix4(), Mi = new THREE.Matrix4(), P0 = V(), Q0 = Qt(), E0 = V(), pP = V(), pQ = Qt(), alvo = V(), dir = V(), des = V(), ac = V(), gr = V(), q = Qt(), cP = V(), cQ = Qt(), vC = V(), velho = V(), eixo = V(), c0 = V(), ID = Qt(), aQ = Qt(), dQ = Qt(), jQ = Qt();
// Ajustes de um fio. firme: força para voltar ao penteado · freio: quanto para de balançar · ar: vento do próprio movimento · peso: puxa para baixo quando a cabeça deita · max: dobra máxima por gomo · junto: parte do giro da cabeça que já leva o fio (0 fica todo para trás, 1 gira colado)
export const FIO = { firme: 15, ponta: .62, freio: .42, ar: .3, peso: 9, max: .5, vento: .5, junto: .6 };
export class Correntes {
  // pai: junta que carrega · fios: [{ pts: [[x,y,z]...] no espaço do pai, ...ajustes }] · bolas: [{ j: junta, c: [x,y,z], r }]
  constructor(pai, fios, bolas = []) {
    this.pai = pai; this.novo = 1; this.hP = V(); this.hQ = Qt(); this.fios = fios.map(f => { const o = { ...FIO, ...f }, n = o.pts.length - 1; o.a = V().fromArray(o.pts[0]); o.seg = []; for (let i = 0; i < n; i++) { const d = V().fromArray(o.pts[i + 1]).sub(V().fromArray(o.pts[i])), l = d.length() || .01; o.seg.push({ rest: d, n: d.clone().normalize(), l, p: V(), v: V(), rp: V().fromArray(o.pts[i]), rq: Qt(), r: [] }); } return o; }); this.bolas = bolas.map(b => ({ ...b, c: V().fromArray(b.c), w: V() }));
    // nenhum ponto pode nascer dentro de uma bola: o raio dela cede até onde o penteado parado já encosta
    pai.updateWorldMatrix(true, false); for (const b of this.bolas) b.j.updateWorldMatrix(true, false); const S = E0.setFromMatrixScale(pai.matrixWorld).y || 1;
    for (const o of this.fios) o.seg.forEach((s, i) => { s.r = this.bolas.map(b => Math.min(b.r, alvo.fromArray(o.pts[i + 1]).applyMatrix4(pai.matrixWorld).distanceTo(c0.copy(b.c).applyMatrix4(b.j.matrixWorld)) / S * .97)); });
  }
  // Osso i do fio: lugar e giro medidos no pai
  parado() { for (const o of this.fios) o.seg.forEach((s, i) => { s.rp.fromArray(o.pts[i]); s.rq.identity(); }); }
  // Sem física: o fio inteiro gira junto em volta da raiz (q), como peça dura
  duro(q) { for (const o of this.fios) o.seg.forEach((s, i) => { s.rq.copy(q); s.rp.fromArray(o.pts[i]).sub(o.a).applyQuaternion(q).add(o.a); }); }
  tick(dt, t = 0) {
    const pai = this.pai; pai.updateWorldMatrix(true, false); M.copy(pai.matrixWorld); if (!(Math.abs(M.determinant()) > 1e-5)) { this.novo = 1; this.parado(); return; }
    M.decompose(P0, Q0, E0); const S = E0.y; for (const b of this.bolas) { b.j.updateWorldMatrix(true, false); b.w.copy(b.c).applyMatrix4(b.j.matrixWorld); }
    const longe = this.novo || P0.distanceTo(this.hP) > 1.2 * S || dt > .25 || Math.abs(S - this.S) > .2 * S; this.S = S;
    if (longe) { this.novo = 0; this.hP.copy(P0); this.hQ.copy(Q0); for (const o of this.fios) { o.seg.forEach((s, i) => { s.p.fromArray(o.pts[i + 1]).applyMatrix4(M); s.v.set(0, 0, 0); }); } }
    const n = Math.max(1, Math.min(10, Math.ceil(dt * 120))), h = Math.max(1e-4, dt / n); vC.subVectors(P0, this.hP).divideScalar(Math.max(dt, 1e-4)); if (vC.length() > 14 * S) vC.setLength(14 * S); aQ.copy(this.hQ);
    for (let k = 1; k <= n; k++) {
      const u = k / n; cP.lerpVectors(this.hP, P0, u); cQ.slerpQuaternions(this.hQ, Q0, u); dQ.copy(aQ).invert().premultiply(cQ); if (dQ.w < 0) dQ.set(-dQ.x, -dQ.y, -dQ.z, -dQ.w); aQ.copy(cQ); gr.set(0, 1, 0).applyQuaternion(cQ).y -= 1; // só puxa o que saiu do prumo: em pé, o penteado fica como foi desenhado
      for (const o of this.fios) {
        pP.copy(o.a).multiply(E0).applyQuaternion(cQ).add(cP); pQ.copy(cQ); const N = o.seg.length; jQ.slerpQuaternions(ID, dQ, o.junto); for (const s of o.seg) { s.p.sub(cP).applyQuaternion(jQ).add(cP); s.v.applyQuaternion(jQ); }
        for (let i = 0; i < N; i++) {
          const s = o.seg[i], w = o.firme * (1 - (1 - o.ponta) * (N > 1 ? i / (N - 1) : 0)), L = s.l * S; dir.copy(s.n).applyQuaternion(pQ); alvo.copy(pP).addScaledVector(dir, L); velho.copy(s.p);
          ac.subVectors(alvo, s.p).multiplyScalar(w * w); const c = 2 * o.freio * w; ac.addScaledVector(des.copy(s.v).addScaledVector(vC, -(1 - o.ar)), -c); ac.addScaledVector(gr, o.peso * S);
          if (o.vento) { const z = t * 1.9 + (o.fase || 0) + i * .7; ac.x += Math.sin(z) * o.vento * S; ac.z += Math.cos(z * .83) * o.vento * S; }
          s.v.addScaledVector(ac, h); s.p.addScaledVector(s.v, h);
          for (let j = 0; j < this.bolas.length; j++) { const b = this.bolas[j], R = s.r[j] * S; des.subVectors(s.p, b.w); const d = des.length(); if (d < R && d > 1e-5) s.p.addScaledVector(des, (R - d) / d); }
          des.subVectors(s.p, pP); if (des.lengthSq() < 1e-9) des.copy(dir); des.normalize(); const g = Math.acos(Math.max(-1, Math.min(1, des.dot(dir)))); if (g > o.max) { eixo.crossVectors(dir, des); if (eixo.lengthSq() > 1e-9) des.copy(dir).applyAxisAngle(eixo.normalize(), o.max); else des.copy(dir); }
          s.p.copy(pP).addScaledVector(des, L); s.v.subVectors(s.p, velho).divideScalar(h); if (s.v.length() > 18 * S) s.v.setLength(18 * S);
          q.setFromUnitVectors(dir, des); s.wP = (s.wP || V()).copy(pP); pQ.premultiply(q).normalize(); s.wQ = (s.wQ || Qt()).copy(pQ); pP.copy(s.p);
        }
      }
    }
    this.hP.copy(P0); this.hQ.copy(Q0); Mi.copy(M).invert(); q.copy(Q0).invert(); for (const o of this.fios) for (const s of o.seg) { s.rp.copy(s.wP).applyMatrix4(Mi); s.rq.multiplyQuaternions(q, s.wQ); }
  }
}
const Mb = new THREE.Matrix4(), UM = new THREE.Vector3(1, 1, 1);
// Esqueleto que segue as correntes. O osso 0 é a própria junta; os outros são os gomos, na ordem dos fios. origem: onde a malha foi desenhada, medido no pai
export function esqueletoFios(C, origem = [0, 0, 0]) {
  const B = [C.pai], T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), [ox, oy, oz] = origem, I = [T(ox, oy, oz)], S = [];
  for (const o of C.fios) o.seg.forEach((s, i) => { const b = new THREE.Bone(), p = o.pts[i]; b.name = 'Fio'; B.push(b); S.push(s); I.push(T(ox - p[0], oy - p[1], oz - p[2])); });
  const sk = new THREE.Skeleton(B, I), base = sk.update; sk.update = function () { const W = C.pai.matrixWorld; for (let i = 0; i < S.length; i++) B[i + 1].matrixWorld.multiplyMatrices(W, Mb.compose(S[i].rp, S[i].rq, UM)); base.call(this); }; return sk;
}
