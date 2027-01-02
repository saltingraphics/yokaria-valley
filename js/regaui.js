// Modo de arrumar a horta: arrastar canteiros, galão e postes, com a mangueira e o alcance aparecendo na hora. Mouse e dedo
import * as THREE from 'three';
import { deco } from './decora.js'; import { AR, HF } from './areas.js'; import { TOUCH } from './device.js';
import { ALC, JATO, maxPoste, repDe, LCS, lcDe, GAL, porqueNaoH, pecasH, rede, sugere } from './horta.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3(), pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), meio = n => Math.round(n * 2) / 2;
// O que a horta deve desenhar enquanto a peça está na mão
export const previa = { ho: null, sel: null };
let X, el, sel = null, novo = null, dedos = new Map(), drag = null, anel, mudou = 0, ult = '';
export const liga = o => { X = o; };
const v = () => X.net().pv.v, H = () => AR.horta, obs = () => H().obj, copia = h => ({ ...h, c: h.c.map(q => [...q]), p: h.p.map(q => [...q]), b: [...h.b], w: h.w ? [...h.w] : 0 });
const RA = { c: 2.9, g: 1.35, p: .7, w: 4.5 }, lugar = (ho, k, i) => k === 'c' ? ho.c[i] : k === 'g' ? ho.b : k === 'w' ? ho.w : ho.p[i];
// A horta com a peça da mão já no lugar novo
function monta() { const h = copia(v().ho); if (novo) { h.p.push([...novo]); previa.sel = ['p', h.p.length - 1]; } else if (drag && drag.t === 'peca' && lugar(h, ...sel)) { const q = lugar(h, ...sel); q[0] = drag.q[0]; q[1] = drag.q[1]; previa.sel = sel; } else previa.sel = sel; return previa.ho = h; }
const motivo = h => { if (!previa.sel) return ''; const [k, i] = previa.sel, q = lugar(h, k, i); return q ? porqueNaoH(h, k, i, q[0], q[1], obs()) : ''; };
const giz = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthTest: false, side: 2 }), aro = (r0, m) => { const g = new THREE.RingGeometry(r0, 1, 72); g.rotateX(-Math.PI / 2); const o = new THREE.Mesh(g, m); o.renderOrder = 9; return o; };
export function abre() {
  if (deco.on || !X.net().pv.v.ho) return; deco.on = true; deco.A = H(); deco.modo = eu; { const L = pecasH(v().ho); deco.x = L.reduce((a, q) => a + q[2], 0) / L.length; deco.z = L.reduce((a, q) => a + q[3], 0) / L.length - .5; } deco.d = innerWidth < innerHeight ? 50 : 35; deco.yaw = 0; deco.pit = 1.05; sel = novo = null; mudou = 0; ult = ''; document.body.classList.add('decorando');
  el = document.createElement('div'); el.id = 'deco'; el.className = 'rega'; el.innerHTML = '<div class="pega"></div><div class="topo"></div><div class="fer"></div><div class="cata"></div>'; document.body.append(el);
  if (!anel) { anel = new THREE.Group(); anel.a = aro(.9, giz('#7fffb0', .95)); anel.j = aro(.975, giz('#6fd0ff', .9)); anel.d = new THREE.Mesh(new THREE.CircleGeometry(1, 60).rotateX(-Math.PI / 2), giz('#6fd0ff', .13)); anel.l = aro(.985, giz('#ffd97a', .75)); anel.add(anel.a, anel.j, anel.d, anel.l); X.sc.add(anel); }
  const p = el.querySelector('.pega'); p.addEventListener('pointerdown', baixa); p.addEventListener('pointermove', move); for (const k of ['pointerup', 'pointercancel']) p.addEventListener(k, solta); p.addEventListener('wheel', e => { e.preventDefault(); deco.d = Math.max(12, Math.min(52, deco.d * Math.exp(e.deltaY * .0012))); }, { passive: false }); p.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('click', clique); X.snd.play('ui');
}
function fecha() { if (!deco.on) return; deco.on = false; deco.modo = null; previa.ho = previa.sel = sel = novo = drag = null; anel.visible = false; el.remove(); document.body.classList.remove('decorando'); dedos.clear(); if (mudou) X.cenas.k = '-'; }
const chao = e => { v2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(v2, X.cam); pl.constant = -HF(H().x, H().z) - .2; return ray.ray.intersectPlane(pl, v3) ? [v3.x - H().x, v3.z - H().z] : null; };
const acha = c => { let b = null, m = .5; for (const [k, i, u, w, s] of pecasH(v().ho)) { const d = (k === 'c' ? Math.max(Math.abs(u - c[0]), Math.abs(w - c[1])) - LCS[s | 0] : k === 'w' ? hyp(u - c[0], w - c[1]) - 3.8 : hyp(u - c[0], w - c[1]) - (TOUCH ? 1.3 : k === 'g' ? 1.2 : .8)) + (k === 'c' ? .3 : -.2); if (d < m) { m = d; b = [k, i]; } } return b; };
const par = () => { const [a, b] = [...dedos.values()]; return { d: hyp(a[0] - b[0], a[1] - b[1]) || 1, a: Math.atan2(b[1] - a[1], b[0] - a[0]), d0: deco.d, y0: deco.yaw }; };
function baixa(e) {
  e.target.setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); if (dedos.size === 2) { drag = { t: 'dois', ...par() }; return; } if (dedos.size > 2) return; if (e.button === 2) { drag = { t: 'gira' }; return; } const c = chao(e); if (!c) return;
  if (novo) { if (TOUCH && hyp(novo[0] - c[0], novo[1] - c[1]) > 4) { drag = { t: 'anda' }; return; } drag = { t: 'novo', dx: TOUCH ? novo[0] - c[0] : 0, dz: TOUCH ? novo[1] - c[1] : 0 }; if (!TOUCH) novo = [meio(c[0]), meio(c[1])]; return; }
  sel = acha(c); if (sel) { const q = lugar(v().ho, ...sel); drag = { t: 'peca', q: [...q], de: [...q], dx: q[0] - c[0], dz: q[1] - c[1] }; X.snd.play('ui'); } else drag = { t: 'anda' };
}
function move(e) {
  if (novo && !TOUCH && !drag) { const c = chao(e); if (c) novo = [meio(c[0]), meio(c[1])]; } if (!dedos.has(e.pointerId)) return; const ant = dedos.get(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); if (!drag) return; const mx = e.clientX - ant[0], my = e.clientY - ant[1];
  if (drag.t === 'dois') { if (dedos.size === 2) { const p = par(); deco.d = Math.max(12, Math.min(52, drag.d0 * drag.d / p.d)); deco.yaw = drag.y0 + (p.a - drag.a); } return; } if (drag.t === 'gira') { deco.yaw -= mx * .006; deco.pit = Math.max(.45, Math.min(1.35, deco.pit + my * .004)); return; }
  if (drag.t === 'anda') { const k = deco.d / innerHeight * 1.15; deco.x -= (mx * K(deco.yaw) + my * S(deco.yaw)) * k; deco.z -= (-mx * S(deco.yaw) + my * K(deco.yaw)) * k; prende(); return; }
  const c = chao(e); if (!c) return; const q = [meio(c[0] + drag.dx), meio(c[1] + drag.dz)]; if (drag.t === 'novo') novo = q; else drag.q = q;
}
const prende = () => { deco.x = Math.max(-27, Math.min(27, deco.x)); deco.z = Math.max(-21, Math.min(26, deco.z)); };
function manda(k, i, q) { const h = v().ho, p = porqueNaoH(h, k, i, q[0], q[1], obs()); if (p) { X.toast(p); X.snd.play('nao'); return false; } X.net().act({ t: 'hmove', k, i, u: q[0], v: q[1] }); if (k === 'c' || k === 'w') mudou = 1; X.snd.play('poe'); return true; }
function solta(e) { dedos.delete(e.pointerId); if (dedos.size) return; const d = drag; if (d && d.t === 'peca' && (d.q[0] !== d.de[0] || d.q[1] !== d.de[1])) manda(...sel, d.q); drag = null; if (d && d.t === 'novo' && !TOUCH) poe(); }
function poe() { if (!novo || !manda('p', -1, novo)) return; const x = H().x + novo[0], z = H().z + novo[1]; X.fx.burst(x, HF(x, z) + .6, z, ['#ffffff', '#6fd0ff'], 18, { v: 3, k: 1, s: .28 }); const resta = v().ho.e - (X.net().s ? 1 : 0); novo = null; if (resta > 0 && !TOUCH) setTimeout(() => { if (deco.modo === eu && v().ho.e > 0) novo = [meio(deco.x), meio(deco.z)]; }, 120); }
const pega = () => { if (v().ho.e > 0) { sel = null; novo = sugere(v().ho, obs(), v().hz) || [meio(deco.x), meio(deco.z)]; X.snd.play('ui'); } }, melhor = () => { const q = v().ho.e > 0 && sugere(v().ho, obs(), v().hz); if (!q) { X.toast(v().ho.e > 0 ? 'Todos os canteiros já recebem água.' : 'Você não tem poste guardado.'); return; } novo = q; poe(); }, guarda = () => { if (sel && sel[0] === 'p') { X.net().act({ t: 'htira', i: sel[1] }); sel = null; X.snd.play('poe'); } };
function clique(e) { const b = e.target.closest('button'); if (!b || b.disabled) return; const f = { fim: fecha, pega, melhor, guarda, poe, larga: () => { novo = null; }, loja: () => { fecha(); X.loja(); } }[b.dataset.a]; if (f) f(); }
const tecla = c => { if (c === 'Escape') { if (novo) novo = null; else fecha(); } else if (c === 'KeyB') fecha(); else if (c === 'Delete' || c === 'Backspace' || c === 'KeyX') guarda(); else return false; return true; };
function pinta(h, no) {
  const R = rede(h), H0 = v().ho, on = R.on.filter(Boolean).length, m = R.c.filter(c => c >= 0).length, [k, i] = previa.sel || [], q = k && lugar(h, k, i);
  const info = !k ? '' : no ? `<b class="no">${no}</b>` : k === 'w' ? '<b>Moinho gigante</b><small>O posto do robô e a esteira vão junto</small>' : k === 'c' ? `<b>${['Canteiro', 'Canteiro médio', 'Canteiro grande'][q[2] | 0]}</b><small>${R.c[i] >= 0 ? 'Recebe água de um poste' : 'Sem água: precisa de um poste a até 5 metros'}</small>` : k === 'g' ? `<b>Galão</b><small>A mangueira alcança 8 metros</small>` : `<b>Poste</b><small>${R.on[i] ? `Ligado. Molha ${R.c.filter(c => c === i).length} ${R.c.filter(c => c === i).length === 1 ? 'canteiro' : 'canteiros'}` : 'Desligado: chegue a até 8 metros do galão ou de outro poste ligado'}</small>`;
  const t = [`<div><b>Arrumando a horta</b><small>${H0.g ? `${on} de ${h.p.length} ${h.p.length === 1 ? 'poste ligado' : 'postes ligados'}. ${m} de ${h.c.length} canteiros recebem água. Galão com ${H0.a} de ${GAL} litros` : 'Arraste os canteiros. A Vó Benta vende o galão e os postes'}</small></div><span><button data-a="fim" class="ok">Pronto</button></span>`,
    q ? `<div class="rg">${info}</div>${novo && TOUCH ? '<button data-a="poe" class="ok">Colocar</button>' : ''}${novo ? '<button data-a="larga">Cancelar</button>' : k === 'p' ? '<button data-a="guarda">Guardar</button>' : ''}` : '<div class="rg"><small>Arraste um canteiro, o galão, um poste ou o moinho</small></div>',
    H0.g ? `<div class="rgp"><b>${H0.e} ${H0.e === 1 ? 'poste guardado' : 'postes guardados'}</b><button data-a="melhor" class="ok" ${H0.e ? '' : 'disabled'}>Pôr no melhor lugar</button><button data-a="pega" ${H0.e ? '' : 'disabled'}>Escolher o lugar</button><button data-a="loja">${H0.p.length + H0.e >= maxPoste(repDe(H0)) ? 'Loja' : 'Comprar mais'}</button></div>` : '<div class="rgp"><button data-a="loja" class="ok">Ver o galão e os postes</button></div>'];
  const s = t.join('|'); if (s === ult) return; ult = s;['.topo', '.fer', '.cata'].forEach((c, n) => { el.querySelector(c).innerHTML = t[n]; });
}
function tick(dt, keys) {
  const j = ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0), i = ((keys.KeyS || keys.ArrowDown) ? 1 : 0) - ((keys.KeyW || keys.ArrowUp) ? 1 : 0); if (i || j) { deco.x += (j * K(deco.yaw) + i * S(deco.yaw)) * dt * 16; deco.z += (-j * S(deco.yaw) + i * K(deco.yaw)) * dt * 16; prende(); }
  const h = monta(), no = motivo(h), k = previa.sel && previa.sel[0], q = k && lugar(h, ...previa.sel); if (k && !q) sel = null; anel.visible = !!q; if (q) { const x = H().x + q[0], z = H().z + q[1]; anel.position.set(x, HF(x, z) + .14, z); { const r = k === 'c' ? lcDe(q) * 1.415 : RA[k]; anel.a.scale.set(r, 1, r); } anel.a.material.color.set(no ? '#ff5a5a' : '#7fffb0'); anel.j.visible = anel.d.visible = k === 'p'; anel.j.scale.set(JATO, 1, JATO); anel.d.scale.set(JATO, 1, JATO); anel.l.visible = k === 'g' || k === 'p'; anel.l.scale.set(ALC, 1, ALC); } pinta(h, no);
}
const eu = { fecha, tecla, tick };
