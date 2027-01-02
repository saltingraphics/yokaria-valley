// Estilos: o jeito de cada arma ficar parada, correr, trabalhar e cair. As poses ficam em anima-estilos-dados.js; aqui é só o motor.
// O herói normal calcula a pose dele; este módulo entra por cima com peso (es.w) e sai em 25 ms quando começa um golpe.
import * as THREE from 'three';
import { ANIMA } from './anima.js'; import { KF, pose } from './poses.js';
import { ESTILOS, OFICIO, MORTES } from './anima-estilos-dados.js';
const S = Math.sin, K = Math.cos, lim = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, w) => a + (b - a) * w, liso = x => x * x * (3 - 2 * x);
// Canais que só existem aqui. v: arma (p inclina: 0 em pé, 1.57 para a frente, 3.14 para baixo; y vira: 0 frente, - direita, 3.14 trás; r rola; z tomba de lado) · u: a segunda arma · gL/gY: mão esquerda no cabo e onde · pe: pés
const SO = { vp: 1.2, vy: -.3, vr: 0, vz: 0, up: 1.2, uy: .3, ur: 0, uz: 0, gL: 0, gY: .2, peRx: 0, peRy: 0, peRz: 0, peLx: 0, peLy: 0, peLz: 0 };
// As animações entram em KF para usar a mesma curva dos golpes
for (const [k, e] of Object.entries(ESTILOS)) e.atos.forEach((a, i) => { KF[`par-${k}-${i + 1}`] = { d: a.d, k: a.k }; });
for (const [k, o] of Object.entries(OFICIO)) if (o.k) KF['of-' + k] = { d: 1, k: o.k };
for (const [k, m] of Object.entries(MORTES)) KF['cai-' + k] = { d: m.d, k: m.k };
// Qual estilo vale para este herói e esta arma
export function estiloDe(h) { const n = h.est || (h.usaKat ? 'katana' : h.cls === 'pist' || h.cls === 'malog' ? h.tipo : h.cls); return ESTILOS[n] ? n : ESTILOS[h.cls] ? h.cls : ''; }
// Ritmo das pernas de cada estilo, usado no lugar do JEITO da classe
export const passoDe = h => ANIMA.estilos && h.es && ESTILOS[h.es.k].passo || null;
const novo = k => ({ k, w: 0, i: 0, n: 0, parado: 0, c: null, cw: 0, qa: new THREE.Quaternion(), qb: new THREE.Quaternion(), ja: 0, pe: { R: [0, 0, 0], L: [0, 0, 0] }, v: { ...SO }, morto: 0 });
// Toca um parado na hora. n: 1, 2... · sempre: repete sem parar (Studio)
export function tocaParado(h, n, sempre) { const e = h.es; if (!e) return 0; const a = ESTILOS[e.k].atos[n - 1]; if (!a) return 0; e.c = { k: `par-${e.k}-${n}`, d: a.d, t: 0 }; e.sempre = sempre ? n : 0; e.parado = 0; h.act = null; if (a.cara) h.reage(a.cara, a.d * .85); return a.d; }
export function paraParado(h) { if (h.es) { h.es.sempre = 0; h.es.parado = 0; } }
// Escolhe a pose deste quadro. Chamado depois das poses da classe e antes das molas
export function estilo(h, P, o, dt, q) {
  if (!ANIMA.estilos || !h.wp && !h.ferr || h.npc0) { h.es = null; return; }
  const k = estiloDe(h); if (!k) { h.es = null; return; } let e = h.es; if (!e || e.k !== k) { e = h.es = novo(k); e.parado = (h.look.h % 4) * .7; }
  const E = ESTILOS[k], A = h.act, { run, sn, cs, F, t } = q, r = liso(run), of = h.ferr && !h.ferr.sai ? h.ferr : null;
  const livre = !o.ride && !h.em && !o.down && (!A || h.soft || of);
  if (o.down) { e.c = null; return morre(h, P, e, dt); } e.morto = 0; e.w += ((livre ? 1 : 0) - e.w) * (1 - Math.exp(-dt * (livre ? 11 : 24))); if (e.w < .002) e.w = 0; if (!e.w) { e.ja = 0; e.c = null; return; }
  // ---- parado ----
  const B = { ...SO, ...(of ? OFICIO[of.k].base : E.base) }, T = E.tempo || 1.5, br = S(t * T), bal = S(t * T * .53 + .6), am = (of ? .6 : 1) * (1 - r);
  B.cx = (B.cx || 0) + .022 * br; B.headX = (B.headX || 0) - .018 * S(t * T - .7); B.hipX = (B.hipX || 0) + .012 * bal * am; B.cz = (B.cz || 0) - .022 * bal; B.hz = (B.hz || 0) + .018 * bal; B.aRx += .035 * S(t * T - .4); B.fRx -= .04 * S(t * T - .9); B.aLx -= .035 * S(t * T - .55); B.fLx += .04 * S(t * T - 1); B.vp += .035 * S(t * T - 1.1); B.hipY -= .005 * (1 - br); if (h.vivo) { B.headY = (B.headY || 0) + h.vivo.olhaY * .5; B.headX += h.vivo.olhaX * .3; }
  if (of) { if (of.g && OFICIO[of.g]?.k) { const u = Math.min(1, of.u / of.d); pose(B, { k: 'of-' + of.g, d: of.d, t: Math.min(of.d, of.u) }); if (u < 1) e.trab = 1; } const x = (of.tr || 0) * S(t * 34); B.aRx += x * .05; B.aLx += x * .05; B.vp += x * .09; B.hx = (B.hx || 0) - (of.tr || 0) * .12; h.idl = 0; }
  else {
    const quieto = run < .035 && !A && livre; if (quieto) { e.parado += dt; if (!e.c && (e.sempre || e.parado > 5.5)) { const n = e.sempre || e.n++ % E.atos.length + 1, s = e.sempre; tocaParado(h, n, s); } } else e.parado = 0;
    if (e.c) { e.c.t += dt; e.cw += ((quieto ? 1 : 0) - e.cw) * (1 - Math.exp(-dt * (quieto ? 30 : 12))); const C = { ...B }; pose(C, { k: e.c.k, d: e.c.d, t: Math.min(e.c.t, e.c.d) }); for (const n in C) B[n] = mix(B[n] ?? P[n] ?? 0, C[n], e.cw); if (e.c.t >= e.c.d || !quieto && e.cw < .02) { e.c = null; e.cw = 0; e.parado = 0; } } else e.cw = 0;
  }
  // ---- correndo ---- o corpo tem inércia: arranca, freia e faz curva com atraso, e a arma pesa no braço
  if (r > .001) {
    const peso = E.peso || 1, ac = h.sp2('esA', lim(h.ac, -1, 1), 10 / Math.sqrt(peso), .36, dt), tr = h.sp2('esT', lim(h.tr, -1, 1), 9 / Math.sqrt(peso), .38, dt), sb = S(2 * h.ph - 1.9 - .9 * peso), C = { ...SO, ...E.corre({ sn, cs, p: h.ph, t, b2: K(2 * h.ph - 1.9), S, K }) }, f = F < 0 ? .35 : 1;
    C.cx = (C.cx || 0) * f + ac * .24; C.hx = (C.hx || 0) * f + ac * .1; C.headX = (C.headX || 0) * f - ac * .2; C.cz = (C.cz || 0) - tr * .26; C.hz = (C.hz || 0) - tr * .1; C.headZ = (C.headZ || 0) + tr * .12; C.headY = (C.headY || 0) + tr * .25;
    C.aRx += (ac * .34 + sb * .05) * peso; C.aLx += ac * .34 + sb * .05; C.aRz -= Math.abs(ac) * .14 + tr * .2; C.aLz += Math.abs(ac) * .14 - tr * .2; C.vp += (sb * .07 - ac * .2) * peso; C.vy -= tr * .35 * peso; C.up += sb * .07 - ac * .2; C.uy -= tr * .35;
    if (ac < -.12) { const z = -ac * r; C.peRz += .1 * z; C.peLz += .16 * z; }
    for (const n in C) { const a = B[n] ?? P[n] ?? 0; B[n] = n === 'baixa' ? 0 : mix(a, C[n], r); } for (const n of ['hipY']) B[n] = mix(B[n], P[n] - (C.baixa || 0), r); for (const n in B) if (!(n in C)) B[n] = mix(B[n], P[n] ?? 0, r); delete B.baixa;
  }
  aplica(h, P, e, B, e.w);
}
function aplica(h, P, e, B, w) { for (const n in B) { if (n in SO) { e.v[n] = B[n]; continue; } if (!Number.isFinite(B[n])) continue; P[n] = mix(P[n] ?? 0, B[n], w); } const v = e.v, z = w; for (const n of ['R', 'L']) { const p = e.pe[n]; p[0] = v['pe' + n + 'x'] * z; p[1] = v['pe' + n + 'y'] * z; p[2] = v['pe' + n + 'z'] * z; } }
// ---------- morte ---------- cada classe cai do seu jeito e fica no chão até levantar
export const morteDe = h => MORTES[h.es?.k] ? h.es.k : MORTES[h.cls] ? h.cls : 'espada';
function morre(h, P, e, dt) {
  const k = morteDe(h), M = MORTES[k]; if (!e.morto) { e.v = { ...SO, ...ESTILOS[e.k].base }; } e.morto += dt; e.w = Math.min(1, e.w + dt * 14); const t = Math.min(e.morto, M.d), B = { ...SO, hipX: 0, ry: 0, rz: 0, sx: 1, sy: 1, sz: 1, py: 0, tRx: .1, tLx: .1, lRz: -.03, lLz: .03, ...ESTILOS[e.k].base, lRx: 0, lLx: 0, sRx: .05, sLx: .05 };
  pose(B, { k: 'cai-' + k, d: M.d, t }); aplica(h, P, e, B, e.w); for (const n of ['R', 'L']) e.pe[n].fill(0); if (h.hum) return; h.rea = null; h.mood(t < M.d * (M.olhos || .6) ? M.cara || 'dor' : 'shut');
}
export const emMorte = h => !!(h.es && h.es.morto);
// ---------- arma na mão ---------- depois das juntas. A direção é medida no corpo inteiro, então o peito pode torcer sem a arma passear
const Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), Q3 = new THREE.Quaternion(), EU = new THREE.Euler(), ME = new THREE.Matrix4(), V = () => new THREE.Vector3(), mao = V(), alvo = V(), EZ = V().set(0, 0, 1), EY = V().set(0, 1, 0), EX = V().set(1, 0, 0), BX = V().set(0, -1, 0), d1 = V(), cot = V(), nor = V(), tmp = V(), R1 = new THREE.Quaternion(), R2 = new THREE.Quaternion();
const giro = (j, g, out) => { out.identity(); for (let o = j; o && o !== g; o = o.parent) out.premultiply(o.quaternion); return out; };
const aponta = (out, p, y, r, z) => out.setFromAxisAngle(EZ, z).multiply(Q3.setFromAxisAngle(EY, y)).multiply(Q3.setFromAxisAngle(EX, p)).multiply(Q3.setFromAxisAngle(EY, r));
// Mão esquerda até um ponto (medido no peito): ombro e cotovelo acham o ângulo
function alcanca(J, lado, onde, w) {
  const a = J['a' + lado], f = J['f' + lado], m = J['h' + lado], s = lado === 'R' ? -1 : 1, l1 = -f.position.y * a.scale.y, l2 = -m.position.y * a.scale.y; d1.subVectors(onde, a.position); const d = lim(d1.length(), .09, l1 + l2 - .002); d1.normalize(); nor.set(s * .8, -1, -.35).addScaledVector(d1, -nor.dot(d1)).normalize(); const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  cot.copy(d1).multiplyScalar(x).addScaledVector(nor, Math.sqrt(Math.max(0, l1 * l1 - x * x))); R1.setFromUnitVectors(BX, tmp.copy(cot).normalize()); a.quaternion.slerp(R1, w); R2.copy(a.quaternion).invert(); d1.multiplyScalar(d).sub(cot).normalize().applyQuaternion(R2); R1.setFromUnitVectors(BX, d1); f.quaternion.slerp(R1, w);
}
export function estiloArma(h, dt) {
  const e = h.es; if (!e || !e.w) return; const w = e.w, J = h.J, q = h.q, v = e.v, of = h.ferr, arma = of ? of.o : h.wp, lado = !of && h.cls === 'arco' ? 'L' : 'R';
  for (const n of ['R', 'L']) { if (!q['ax' + n]) return; J['a' + n].quaternion.slerp(Q.setFromEuler(EU.set(q['ax' + n][0], 0, q['az' + n][0], 'XYZ')), w); J['f' + n].quaternion.slerp(Q.setFromEuler(EU.set(Math.min(.05, q['f' + n][0]), 0, 0, 'XYZ')), w); }
  if (e.morto) for (const n of ['R', 'L']) { const m = J['h' + n], g = h.g; m.updateWorldMatrix(true, false); mao.setFromMatrixPosition(m.matrixWorld); const f = g.matrixWorld.elements[13] + (.07 + (e.sobe?.[n] || 0)) * (g.matrixWorld.elements[5] || 1); if (mao.y < f) { mao.y = f; J.chest.worldToLocal(mao); alcanca(J, n, mao, 1); } } // caído, a mão descansa em cima do chão
  const k = e.ja ? 1 - Math.exp(-dt * (of ? 60 : 20)) : 1; e.qa.slerp(aponta(Q, v.vp, v.vy, v.vr, v.vz), k); e.qb.slerp(aponta(Q, v.up, v.uy, v.ur, v.uz), k); e.ja = 1;
  if (of) of.o.quaternion.identity(); poeArma(h, J, arma, lado, e.qa, of ? 1 : w); if (!of && h.w2) poeArma(h, J, h.w2, 'L', e.qb, w);
  if (e.morto) { const s = e.sobe ||= { R: 0, L: 0 }, f = (a, n) => { if (a) { const x = afunda(h, a); s[n] = lim(s[n] + (x > 0 ? x : x * .15), 0, .45); } }; f(arma, lado); if (!of) f(h.w2, 'L'); } else e.sobe = null; // arma larga (marreta, furadeira): a mão sobe o que a arma ainda afunda
  if (v.gL > .01 && lado === 'R') { J.aR.updateMatrix(); J.fR.updateMatrix(); J.hR.updateMatrix(); ME.copy(J.aR.matrix).multiply(J.fR.matrix).multiply(J.hR.matrix); mao.setFromMatrixPosition(ME); giro(J.chest, h.g, Q2).invert(); alvo.set(0, v.gY, 0).applyQuaternion(e.qa).applyQuaternion(Q2).add(mao); alcanca(J, 'L', alvo, Math.min(1, v.gL) * w); }
}
// Até onde a arma vai para cima e para baixo da mão, e a largura da ponta. Medido uma vez por arma
const DIR = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) DIR.push(new THREE.Vector3(x, y, z).normalize());
// Quantos metros a arma ainda está dentro do chão (negativo: folga)
function afunda(h, a) { const m = medida(a), b = h.g.matrixWorld.elements[13]; a.updateWorldMatrix(true, false); let y = 1e9; for (const p of m.pt) if (p) y = Math.min(y, tmp.copy(p).applyMatrix4(a.matrixWorld).y); return y > 1e8 ? 0 : (b + .01 - y) / (h.g.matrixWorld.elements[5] || 1); }
const MEDIDAS = new WeakMap(), CX = new THREE.Box3(), dir = V(), novoQ = new THREE.Quaternion(), ajuste = new THREE.Quaternion(), PM = V();
function medida(arma) { let m = MEDIDAS.get(arma); if (m) return m; m = { a: .05, b: -.05, la: .03, lb: .03, q: [], pt: [] }; arma.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(arma.matrixWorld).invert(), M = new THREE.Matrix4(), L = []; arma.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.visible || !o.geometry.attributes.position || o.material.transparent) return; const p = o.geometry.attributes.position, s = Math.max(1, p.count / 500 | 0); M.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < p.count; i += s) { PM.fromBufferAttribute(p, i).applyMatrix4(M); L.push([PM.y, Math.hypot(PM.x, PM.z)]); for (let d = 0; d < DIR.length; d++) { const x = PM.dot(DIR[d]); if (!(x <= m.q[d])) { m.q[d] = x; (m.pt[d] ||= V()).copy(PM); } } m.a = Math.max(m.a, PM.y); m.b = Math.min(m.b, PM.y); } }); for (const [y, r] of L) { if (y > m.a * .72) m.la = Math.max(m.la, r); if (y < m.b * .72) m.lb = Math.max(m.lb, r); } MEDIDAS.set(arma, m); return m; }
// Se a ponta ia entrar no chão, a arma levanta só o que falta
function foraDoChao(h, mao, arma, q) { const m = medida(arma), g = h.g; mao.updateWorldMatrix(true, false); const e = mao.matrixWorld.elements, S0 = g.matrixWorld.elements[5] || 1, y = (e[13] - g.matrixWorld.elements[13]) / S0, k = Math.hypot(e[4], e[5], e[6]) / S0; dir.copy(EY).applyQuaternion(q); const dy = dir.y; let alvo = dy; const lado = (c, l) => { const r = l * .8 * Math.sqrt(Math.max(0, 1 - alvo * alvo)); if (y + c * k * alvo - r * k < .015) alvo = lim((.015 + r * k - y) / (c * k), -1, 1); }; for (let i = 0; i < 4; i++) if (dy < 0) lado(m.a, m.la); else lado(m.b, m.lb); if (Math.abs(alvo - dy) < 1e-4) return q; const pl = Math.hypot(dir.x, dir.z); if (pl < 1e-3) { dir.x = 0; dir.z = 1; } const n = Math.sqrt(Math.max(0, 1 - alvo * alvo)) / (pl < 1e-3 ? 1 : pl); tmp.set(dir.x * n, alvo, dir.z * n); dir.copy(EY).applyQuaternion(q); return novoQ.copy(q).premultiply(ajuste.setFromUnitVectors(dir, tmp)); }
function poeArma(h, J, arma, lado, alvoQ, w) { if (!arma) return; const mao = J['h' + lado], q = foraDoChao(h, mao, arma, alvoQ); giro(mao, h.g, Q).invert().multiply(q); arma.quaternion.slerp(Q, w); }
// Uma lâmina desenhada à parte (a katana da Dread Knight)
export function viraArma(h, arma) { const e = h.es; if (e && e.w) poeArma(h, h.J, arma, 'R', e.qa, e.w); }
// Para um esqueleto trocado (Vanguarda): recoloca a arma na mão nova, sem avançar o tempo
export function reempunha(h, J) { const e = h.es; if (!e) return; if (h.ferr) { const o = h.ferr.o; if (o.parent !== J.hR) J.hR.add(o); o.quaternion.identity(); return poeArma(h, J, o, 'R', e.qa, 1); } if (!e.w) return; const l = h.cls === 'arco' ? 'L' : 'R'; poeArma(h, J, h.wp, l, e.qa, e.w); if (h.w2) poeArma(h, J, h.w2, 'L', e.qb, e.w); }
