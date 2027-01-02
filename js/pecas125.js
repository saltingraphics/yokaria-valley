// Põe as 125 peças novas no corpo do herói, no chão e nas fotos. Os modelos vêm do Studio (novos-*.js) e não mudam aqui: só encaixe, tamanho e vida útil.
import * as T from 'three';
import { ehNova, clN, slN, tipoN } from './novos.js'; import { LITE } from './device.js';
import { montarLira } from './novos-bardo.js'; import { montarColar } from './novos-colar.js'; import { montarArmaPistoleiro } from './novos-pist.js'; import { montarCajadoMago } from './novos-mago.js';
import * as eng from './novos-eng.js'; import * as malog from './novos-malog.js'; import * as arco from './novos-arco.js'; import * as necro from './novos-necro.js'; import * as reaper from './novos-reaper.js'; import * as espada from './novos-espada.js'; import * as luvas from './novos-luvas.js'; import * as botas from './novos-botas.js';
const FAZ = { bardo: montarLira, colar: montarColar, pist: montarArmaPistoleiro, mago: montarCajadoMago };
for (const [k, M] of Object.entries({ eng, malog, arco, necro, reaper, espada, luvas, botas })) FAZ[k] = M.montar;
// foto: sem partículas. Aparelho fraco também não tem
const monta = (sk, foto, o) => FAZ[sk.slice(0, sk.indexOf('-'))](sk, { particulas: !foto && !LITE, ...o });
// Encaixe no corpo, em metros: [x, y, z, tamanho]
export const AJ = { luvas: [0, -.205, 0, 1.14], botas: [0, .005, .01, .95], colar: [0, 0, 0, 1], meia: [.072, .046, .2] };
// O corpo corta a perna no joelho quando há bota: esta meia cobre a canela até o cano
let MEIA; const meia = () => { if (!MEIA) { const [a, b, h] = AJ.meia, G = new T.CylinderGeometry(a, b, h, 14, 1); G.translate(0, -h / 2 + .01, 0); MEIA = [G, new T.MeshLambertMaterial({ color: '#4a4038' })]; } const m = new T.Mesh(...MEIA); m.name = 'meia'; return m; };
const par = (sk, s, foto) => { const a = monta(sk, foto || sk === 'luvas-17' && s < 0, { lado: s }), nome = s > 0 ? 'Direita' : 'Esquerda', p = a.partes.find(q => q.name === nome), bota = slN(sk) === 'botas', x = p.position.x; for (const q of a.partes) if (q !== p) q.removeFromParent();
  const g = new T.Group(), A = AJ[bota ? 'botas' : 'luvas'], e = a.g.scale.x * A[3]; a.g.scale.setScalar(e); a.g.position.x = -x * e; g.add(a.g); g.position.set(A[0], A[1], A[2]);
  // quem mexe o pé é o herói: o passo de vitrine do modelo fica parado
  const para = () => { if (bota) { p.position.set(x, 0, 0); p.rotation.set(0, 0, 0); } }; a.estado.andando = false; a.tick(0); para(); return { g, tick(dt, h) { a.estado.andando = h.sp > .12; a.tick(dt); para(); }, solta: a.solta }; };
// Veste bota, luva ou colar nas juntas J e devolve o que precisa de tique e de limpeza
export function vesteN(J, sk, foto, px) { const sl = slN(sk), L = []; if (sl === 'amuleto') { const a = monta(sk, foto), A = AJ.colar, g = new T.Group(); g.add(a.g); g.position.set(px[0] + A[0], px[1] + A[1], px[2] + A[2]); g.scale.setScalar(A[3]); J.chest.add(g); L.push({ g, tick: dt => a.tick(dt), solta: a.solta }); } else for (const [s, n] of [[-1, 'R'], [1, 'L']]) { const o = par(sk, s, foto); J[(sl === 'botas' ? 't' : 'f') + n].add(o.g); if (sl === 'botas' && !foto) J['s' + n].add(meia()); L.push(o); } return L; }
// Arma na mão. Todas apontam para +y; a parafusadeira do Engenheiro aponta para +z, como a antiga
// O herói afasta a arma do corpo olhando a forma dela (chars.js, guardaFinal), que espera uma malha só: aqui vai um contorno invisível com pontos de todas as partes
const CASCO = new Map(), casco = (sk, g) => { let G = CASCO.get(sk); if (!G) { const P = [], v = new T.Vector3(); g.updateMatrixWorld(true); g.traverse(m => { const q = m.isMesh && m.geometry.attributes.position; if (!q) return; const n = m.isInstancedMesh ? 0 : q.count, pulo = Math.max(1, n / 260 | 0); for (let i = 0; i < n; i += pulo) P.push(...v.fromBufferAttribute(q, i).applyMatrix4(m.matrixWorld).toArray()); }); G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); CASCO.set(sk, G); } const o = new T.Object3D(); o.name = 'casco'; o.geometry = G; return o; };
const brilho = g => { g.glow = { material: new T.MeshBasicMaterial() }; g.anima = () => { }; return g; };
export function armaN(sk, foto) {
  if (!ehNova(sk) || slN(sk) !== 'arma') return null; const a = monta(sk, foto), c = clN(sk), g = brilho(new T.Group()), o = { g, g2: null, tipo: tipoN(sk), tick: dt => a.tick(dt), solta() { a.solta(); g.glow.material.dispose(); if (o.g2) o.g2.glow.material.dispose(); } };
  g.add(casco(sk, a.g), a.g);
  if (c === 'espada') { const D = a.partes.find(p => p.name === 'Direita'), E = a.partes.find(p => p.name === 'Esquerda'), h = new T.Group(); for (const p of [D, E]) { p.position.set(0, 0, 0); p.rotation.set(0, 0, 0); } h.scale.copy(a.g.scale); h.add(E); o.g2 = brilho(new T.Group()); o.g2.add(h); }
  if (c === 'eng') { const v = new T.Group(); v.rotation.x = Math.PI / 2; v.add(a.g); g.add(v); g.corpo = v; g.ponta = new T.Object3D(); g.ponta.position.z = .62; g.add(g.ponta); g.peso = .5; g.cor = '#ffdc59'; g.gira = () => { }; }
  return o;
}
// No chão: a peça parada, do tamanho pedido
export function chaoN(sk, tam = .85) { const w = new T.Group(); if (slN(sk) === 'arma' || slN(sk) === 'amuleto') w.add(monta(sk, 1).g); else w.add(monta(sk, 1).g); const b = new T.Box3().setFromObject(w), t = b.getSize(new T.Vector3()), e = tam / Math.max(t.x, t.y, t.z, .01), g = new T.Group(); b.getCenter(w.position).multiplyScalar(-e); w.scale.setScalar(e); g.add(w); return g; }
