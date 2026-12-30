// Clima de verdade: tempestade com raio e trovão atrasado, poças, arco-íris, neblina da manhã e nevasca nas regiões de neve.
// A regra só diz se chove (1) ou se é tempestade (2); tudo daqui é desenho e som, não muda dano nem caminho.
import * as THREE from 'three';
import { U } from './mats.js';
import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const FRIO = { neve: 1, kyuk: 1, ktopo: 1 }, SECO = { dunas: .15, cinzas: .3, kvul: .3, neve: .6, kyuk: .6, ktopo: .6, lago: 1.25, brejo: 1.25, bosque: 1.15, klag: 1.25, karr: 1.2 };
// raio: xyz direção no céu, w brilho. iris: arco-íris. poca: água parada no chão, demora a secar
export const CL = { temp: 0, frio: 0, neva: 0, neb: 0, iris: 0, luzR: 0, raio: { value: new THREE.Vector4(0, .3, 1, 0) }, uIris: { value: 0 }, poca: { value: 0 }, fech: { value: 0 }, uNeva: { value: 0 } };
const A = new THREE.Color(), nevoa = '#dfe9f6';
// Mexe na luz do dia depois que a hora e a região já escolheram as cores
export function luz(sun, hemi, fog, topo, n) {
  const e = 1 - n * .78, t = CL.temp, v = CL.neva, b = CL.neb;
  if (t > .01) { sun.intensity *= 1 - .4 * t; hemi.intensity *= 1 - .2 * t; fog.color.lerp(A.set('#4a5872').multiplyScalar(e), .75 * t); topo.lerp(A.set('#1d2740').multiplyScalar(e), .8 * t); }
  if (b > .01) { fog.color.lerp(A.set('#f3e3dc').multiplyScalar(.55 + .45 * e), .5 * b); fog.near += (6 - fog.near) * .75 * b; fog.far += (92 - fog.far) * .62 * b; sun.intensity *= 1 - .12 * b; }
  if (v > .01) { sun.intensity *= 1 - .55 * v; fog.color.lerp(A.set(nevoa).multiplyScalar(e), .85 * v); topo.lerp(A.set('#aebfd6').multiplyScalar(e), .8 * v); fog.near += (-4 - fog.near) * v; fog.far += (34 - fog.far) * v; }
  if (CL.luzR > .01) { const q = CL.luzR; hemi.intensity += q * (1 + 1.1 * n); hemi.color.lerp(A.set('#cfe0ff'), .7 * q); fog.color.lerp(A.set('#aebfe8'), .3 * q); }
}
const flocoV = `uniform vec3 c,off;uniform float k,px;attribute float aS;varying float vA;void main(){vec3 w=position*vec3(36.,18.,36.)+off*vec3(1.,.75+aS*.5,1.);w.xz=mod(w.xz-c.xz,36.)-18.;w.y=mod(w.y,18.)-3.;float R=length(w.xz);w+=c;w.x+=sin(w.y*.8+aS*40.)*.3;vec4 q=viewMatrix*vec4(w,1.);vA=smoothstep(18.,12.,R)*step(aS,.07+k)*smoothstep(.6,2.5,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(.075+.12*fract(aS*7.))/max(.6,-q.z),1.2,26.);}`;
export class Clima {
  constructor(sc) {
    this.sc = sc; this.prox = 6; this.fila = []; this.fl = []; this.seca = 0; this.ir = 0; this.ch = 0; this.v = new THREE.Vector2();
    const n = LITE ? 700 : 3600, p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([Math.random(), Math.random(), Math.random()], i * 3); s[i] = Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
    this.nm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Vector3() }, off: { value: new THREE.Vector3() }, k: { value: 0 }, px: { value: 900 }, a: U.amb }, vertexShader: flocoV, fragmentShader: 'varying float vA;uniform vec3 a;void main(){float d=length(gl_PointCoord-.5);float q=smoothstep(.5,.18,d)*vA;if(q<.02)discard;gl_FragColor=vec4(vec3(.92,.96,1.)*(.55+a*.6),q*.92);}' });
    this.neve = new THREE.Points(g, this.nm); this.neve.frustumCulled = false; this.neve.renderOrder = 9; this.neve.visible = false; sc.add(this.neve);
    const N = this.N = 60, bg = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < N; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); bg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 12), 3)); bg.setAttribute('aL', new THREE.BufferAttribute(new Float32Array(N * 8), 2)); bg.setIndex(ix);
    this.rm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'attribute vec2 aL;varying vec2 v;void main(){v=aL;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float k;void main(){float e=1.-abs(v.x);gl_FragColor=vec4((vec3(1.6,2.3,5.)*pow(e,2.)+vec3(7.,8.,9.)*smoothstep(.62,.9,e))*v.y*k,1.);}' });
    this.risco = new THREE.Mesh(bg, this.rm); this.risco.frustumCulled = false; this.risco.visible = false; this.risco.renderOrder = 3; sc.add(this.risco);
  }
  // Um raio cai longe: a luz chega na hora e o trovão depois, conforme a distância
  cai(p, yaw, d = rnd(48, 190)) {
    const a = Math.random() < .6 ? yaw + Math.PI + rnd(-.7, .7) : rnd(0, 6.28), x = p.x + S(a) * Math.min(d, 125), z = p.z + K(a) * Math.min(d, 125), ox = K(a), oz = -S(a), P = this.risco.geometry.attributes.position.array, L = this.risco.geometry.attributes.aL.array; let n = 0;
    const seg = (x0, y0, x1, y1, w0, w1, b) => { if (n >= this.N) return; const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = (y1 - y0) / l, ny = -(x1 - x0) / l; [[x0, y0, w0, -1], [x0, y0, w0, 1], [x1, y1, w1, -1], [x1, y1, w1, 1]].forEach(([u, y, w, s], i) => { const h = u + nx * w * s; P.set([x + ox * h, y + ny * w * s, z + oz * h], (n * 4 + i) * 3); L.set([s, b], (n * 4 + i) * 2); }); n++; };
    const ramo = (u, y, ate, w, b, dir) => { const pas = 13; for (let i = 0; i < pas && y > ate; i++) { const u1 = u + rnd(-3.4, 3.4) + dir, y1 = y - rnd(3.2, 6.8), q = 1 - i / pas * .55; seg(u, y, u1, y1, w * q, w * q * .94, b); if (b > .9 && Math.random() < .42) ramo(u1, y1, y1 - rnd(9, 20), w * .4, .5, rnd(1.4, 3) * (Math.random() < .5 ? -1 : 1)); u = u1; y = y1; } };
    ramo(0, p.y + 62, p.y - 6, .62, 1, 0); P.fill(0, n * 12); this.risco.geometry.attributes.position.needsUpdate = this.risco.geometry.attributes.aL.needsUpdate = true;
    const f = 1.12 - d / 260; this.fl.push({ t: 0, f }); CL.raio.value.set(S(a) * .95, .26, K(a) * .95, 0); this.fila.push({ t: d / 62, d });
  }
  // on: 0 sem chuva, 1 chuva, 2 tempestade; fora: céu aberto (dungeon não tem tempo ruim)
  tick(dt, on, p, zona, day, fora, yaw, cam, snd, chuva, alt) {
    if (!fora) on = 0; const e = r => Math.min(1, dt * r), f = FRIO[zona] || 0; CL.frio += (f - CL.frio) * e(.7); CL.temp += ((on === 2 ? 1 : 0) * (1 - CL.frio * .7) - CL.temp) * e(.5); CL.uNeva.value = CL.neva; CL.fech.value = Math.max(CL.temp, CL.neva * .35); CL.neva += ((on ? (on === 2 ? 1 : .88) : 0) * f - CL.neva) * e(.55);
    CL.neb += ((fora ? ss(.215, .262, day) * (1 - ss(.3, .385, day)) * (SECO[zona] ?? 1) * .85 * (1 - CL.temp) : 0) - CL.neb) * e(.8);
    // poças: enchem em meio minuto e secam em pouco mais de um
    const poc = CL.poca, ch = chuva * (1 - CL.frio); poc.value = Math.max(0, Math.min(1, poc.value + (ch > .3 ? dt / 24 : -dt / 80))); if (!fora) poc.value = 0;
    // arco-íris: aparece quando a chuva para, de dia, do lado oposto ao sol
    if (this.ch && !on && !CL.frio) this.ir = 75; this.ch = on; if (on) this.ir = Math.min(this.ir, 0); this.ir -= dt; const di = this.ir > 0 && this.ir < 71 && fora ? Math.min(1, this.ir / 14) * (1 - ss(.15, .4, U.night.value)) * (1 - CL.frio) : 0; CL.iris += (di - CL.iris) * e(.6); CL.uIris.value = CL.iris;
    // neve: sempre cai um pouco no frio; na nevasca vem deitada pelo vento
    const m = this.nm.uniforms, q = CL.frio, raj = .7 + .3 * S(U.time.value * .7) * S(U.time.value * .23 + 1); this.neve.visible = q > .05 && fora; if (this.neve.visible) { const o = m.off.value, w = (1.4 + 15 * CL.neva) * raj; o.x += w * dt; o.z += w * .35 * dt; o.y -= (1.5 + 3.6 * CL.neva) * dt; m.c.value.set(p.x, p.y, p.z); m.k.value = q * (.12 + .9 * CL.neva); m.px.value = alt * cam.projectionMatrix.elements[5] * .5; }
    // raios
    if (on === 2 && CL.temp > .5) { if ((this.prox -= dt) <= 0) { this.cai(p, yaw); this.prox = Math.random() < .22 ? rnd(1.4, 2.4) : rnd(5, 13); } } else this.prox = Math.min(this.prox, 2.5);
    let b = 0; for (let i = this.fl.length; i--;) { const o = this.fl[i]; o.t += dt; if (o.t > 1.1) { this.fl.splice(i, 1); continue; } b = Math.max(b, o.f * (Math.exp(-o.t * 6.5) + .45 * ss(.2, .24, o.t) * Math.exp(-Math.max(0, o.t - .24) * 5))); } CL.luzR = Math.min(1, b); CL.raio.value.w = b; this.rm.uniforms.k.value = Math.min(1, b * 1.15) ** 2; this.risco.visible = b > .05 && fora;
    for (let i = this.fila.length; i--;) { const o = this.fila[i]; if ((o.t -= dt) > 0) continue; this.fila.splice(i, 1); if (fora) snd.play(o.d < 95 ? 'trovaop' : 'trovaol', 300, { v: Math.max(.35, 1.1 - o.d / 240) }); }
  }
}
// Janelas e lanternas: cada uma acende na sua vez, como se alguém passasse acendendo
export const vez = (x, z) => .5 + .27 * S(x * .31 + 1.3) + .23 * S(z * .27 + x * .11);
export const NJ = { value: 0 };
export const acesa = (x, z) => ss(0, .09, NJ.value - .1 - vez(x, z) * .56);
export function janelas(m) {
  m.onBeforeCompile = s => { s.uniforms.uNj = NJ; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vJ;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{vec4 j=vec4(position,1.);\n#ifdef USE_INSTANCING\nj=instanceMatrix*j;\n#endif\nvJ=(modelMatrix*j).xz;}'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vJ;uniform float uNj;').replace('#include <color_fragment>', '#include <color_fragment>\n{float w=.5+.27*sin(vJ.x*.31+1.3)+.23*sin(vJ.y*.27+vJ.x*.11),l=smoothstep(0.,.09,uNj-.1-w*.56);diffuseColor.rgb*=mix(vec3(.75),mix(vec3(.2,.25,.42),vec3(.95+1.3*uNj)+(1.-l)*1.8,l),smoothstep(.02,.16,uNj));}'); }; m.customProgramCacheKey = () => 'janela1'; return m;
}
