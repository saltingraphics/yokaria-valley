// Golpes do Grum, o Coveiro das Cinzas, desenhados com a régua da Yoka. Só desenho: áreas, tempos e dano continuam em js/mundial.js.
import * as T from 'three'; import { Kit, TM, OL } from './mats.js'; import { LITE } from './device.js';
import { FRAG, TOM, V, S, K, TAU, rnd, cl, sai, suave, passa } from './yk-regua.js'; import './yk-mundo.js'; import './yk-pecas.js';
import { EG, EA, ONDA, FOGO, FOGOR, ABRIGO, ABR } from './mundial.js';
const PI = Math.PI, F = (x, n = 3) => Number(x).toFixed(n), RA = 18.3;
Object.assign(TOM, {
  cova: { t: '#330a1c', f: '#c42c0c', c: '#ff7a1c', l: '#ffd05a', s: '#77646c', z: '#ffb684' },
  cinza: { t: '#1b1524', f: '#463c50', c: '#85788a', l: '#e6d6c8', s: '#85788a', z: '#ffc9a0' },
  fatuo: { t: '#062a44', f: '#0c7fa8', c: '#3fe8e4', l: '#d8fff6', s: '#7f98a8', z: '#8fe6ea' },
});
// Tudo em metros de verdade: a beira do desenho é a beira do golpe
Object.assign(FRAG, {
  // Frente da onda: linha de brasa com línguas para trás e o calçamento rachando no rasto
  frente: `uniform float ab,sz,ero;void main(){vec2 p=(v-.5)*2.;float r=length(p),D=(ab-r)*sz;if(D<0.||r<.01)discard;vec2 c=p/r;float n=ns(c*8.+sd),n2=ns(c*29.-sd),W=.35+2.3*n*n2+.5*n;float d=D/W,A=1.-K(1.,d);
    float ve=abs(ns(p*sz*.42+sd)-.5)*2.+abs(ns(p*sz*1.1-sd)-.5)*.5,lim=.16*(1.-D/6.5);float B=(1.-K(max(lim,.0),ve))*step(D,6.5)*step(.001,lim);vec3 o=mix(BR*1.25,cL*1.5,K(.2+.12*n2,d));o=mix(o,cC*1.35,K(.42,d+(n2-.5)*.3));o=mix(o,cF,K(.7,d+(n-.5)*.3));o=mix(o,cT,K(.9,d));vec3 q=mix(cL*1.3,cF,K(1.6,D+n2));q=mix(q,cT*.8,K(3.6,D+n*2.));o=mix(q,o,A);A=max(A,B)*K(ero,ns(p*sz*.8+sd)*.85+.08);gl_FragColor=vec4(o,A);if(A<.02)discard;}`,
  // A lâmina da pá carimbada no chão, com fendas em volta
  carimbo: `uniform float ab,frio,ero,rot;float cx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}void main(){vec2 p=(v-.5)*2.;float R=length(p);p=mat2(cos(rot),-sin(rot),sin(rot),cos(rot))*p;p/=max(ab,.01);float n=ns(p*9.+sd),y=p.y;
    float w=y<-.05?.64*sqrt(max(0.,1.-pow((-.05-y)/.92,2.1))):mix(.64,.57,cl1((y+.05)/.4));float bl=max(abs(p.x)-w,max(-.97-y,y-.36-.07*cos(p.x*9.)));float cb=cx(p-vec2(0.,.6),vec2(.085,.28)),pu=abs(cx(p-vec2(0.,.86),vec2(.2,.06)))-.045;float d=min(bl,min(cb,pu))+(n-.5)*.035;
    float A=1.-K(0.,d);float s=0.;for(int i=0;i<11;i++){float f=float(i),a=f*.571+h(vec2(f,sd))*.35;vec2 q=vec2(cos(a),sin(a));float x=dot(p,q),L=.72+.28*h(vec2(f+4.,sd)),z=(abs(fract(x*5.+f*.37)-.5)-.25)*.13;float yy=abs(dot(p,vec2(-q.y,q.x))-z),ww=.04*(1.-x/L)*step(.3,x)*step(x,L);if(ww>.001)s=max(s,1.-K(1.,yy/ww));}
    float q=frio+(n-.5)*.35,nerv=step(abs(p.x),.05*(1.-cl1((-y)/.75)))*step(y,.3);vec3 o=mix(cC*1.25,cF,K(.3,q));o=mix(o,cT*.75,K(.5,q));float ve=abs(ns(p*6.-sd)-.5)*2.;o=mix(o,mix(cL*1.5,cF,K(.5,frio)),1.-K(.13,ve));o=mix(o,cT*.6,nerv);o=mix(o,mix(BR*1.25,cC,K(.55,frio)),K(-.045,d));vec3 g=mix(cL*1.5,cF,K(.35,q));g=mix(g,cT*.7,K(.6,q));o=mix(g,o,A);A=max(A,s)*K(ero,ns(p*7.+sd)*.85+.08);gl_FragColor=vec4(o,A);if(A<.02)discard;}`.replace('float cx(', 'float cl1(float x){return clamp(x,0.,1.);}float cx('),
  // Hélice do moinho: quatro pás curvas, frente branca, cauda que vira tinta
  moinho: `uniform float ab,gira,ero,bracos,dentro;void main(){vec2 p=(v-.5)*2.;float r=length(p)/max(ab,.01);if(r>1.||r<dentro)discard;float a=atan(p.y,p.x),q=floor(t*14.),k=fract((a-gira)/6.28318*bracos+r*.5);float e=(r-dentro)/(1.-dentro),rg=ns(vec2(r*9.+sd,k*3.+q*.4)),n=fb(vec2(k*4.-sd,r*6.));
    float W=(.25+.62*e)*(.72+.5*rg);float d=k/max(W,.01);float bo=smoothstep(0.,.16,e)*(1.-K(.97,r+.05*k*rg));float A=(1.-K(1.,d))*step(.5,bo)*K(ero,n*.8+.1);A*=1.-K(.7,ns(vec2(r*16.-sd,k*1.6)))*K(.42,d);
    vec3 o=mix(BR*.95,cL*1.2,K(.05+.04*e,d));o=mix(o,cC*1.15,K(.17,d+(n-.5)*.16));o=mix(o,cF,K(.44,d+(n-.5)*.3));o=mix(o,cT,K(.7,d+(n-.5)*.4));o=mix(o,BR*1.1,K(.955,r)*(1.-K(.5,d)));gl_FragColor=vec4(o,A);if(A<.02)discard;}`,
  // Boca da cova: terra escura e funda, brasa na beira
  buraco: `uniform float ab,quente,ero;void main(){vec2 p=(v-.5)*2.;float r=length(p)+(ns(normalize(p+1e-4)*3.5+sd)-.5)*.2;float d=r/max(ab,.01);if(d>1.)discard;float n=ns(p*8.+sd);vec3 o=mix(cT*.18,cT*.55,K(.55,d+(n-.5)*.3));o=mix(o,cF,K(.55-.3*quente,d*.5+n*.35)*quente);o=mix(o,mix(cF,cL*1.5,quente),K(.9,d));float A=K(ero,n*.85+.08);gl_FragColor=vec4(o,A);if(A<.02)discard;}`,
  // Chão em brasa da lanterna: corre da lanterna para fora e respeita os dois abrigos
  brasal: `uniform float raio,ero;uniform vec2 og;void main(){vec2 P=vec2(v.x-.5,.5-v.y)*2.*${F(RA)};if(length(P)>${F(RA)})discard;float D=raio-length(P-og);float n=ns(P*.9+sd);D+=(n-.5)*1.6;if(D<0.)discard;float ga=min(length(P-vec2(${F(ABRIGO[0][0])},0.)),length(P-vec2(${F(ABRIGO[1][0])},0.)))-${F(ABR + .15)};if(ga<0.)discard;
    float f=fb(P*.55+vec2(t*.25,-t*.35)+sd),ve=abs(ns(P*.8-sd)-.5)*2.;vec3 o=mix(cT*.3,cT*.75,K(.5,f));o=mix(o,cF*.75,1.-K(.16,ve+(f-.5)*.3));o=mix(o,cC*1.1,1.-K(.05,ve+(f-.5)*.3));o=mix(o,cC*1.2,1.-K(1.3,D));o=mix(o,BR*1.2,1.-K(.45,D));o=mix(o,cL*1.2,1.-K(.16,ga));float A=.93*K(ero,ns(P*.7+sd)*.85+.08);gl_FragColor=vec4(o,A);if(A<.02)discard;}`,
});
// ---------- peças ----------
const _m = new Map(), memo = (k, f) => { if (!_m.has(k)) _m.set(k, f()); return _m.get(k); }, _M = new T.Matrix4(), _Q = new T.Quaternion(), _E = new T.Euler(), _P = V(0, 0, 0), _S = V(0, 0, 0);
const PD = ['#4b4660', '#9a93ab'], FE = ['#1d1a2c', '#57506a'];
// Duas lápides tortas, com a pá do Grum entalhada
const lapG = i => memo('lap' + i, () => { const k = new Kit(1); if (i) { k.ext([[-.42, -.5], [.42, -.5], [.42, .75], [.24, 1.02], [-.1, .88], [-.42, 1.06]], .2, PD, [0, 0, -.1]); k.box(1.05, .2, .42, PD, [0, .02, 0]); k.box(.5, .07, .05, FE, [0, .6, .14]); k.box(.36, .07, .05, FE, [-.05, .42, .14]); } else { k.ext([[-.44, -.5], [.44, -.5], [.44, .72], [.33, 1.02], [.13, 1.17], [-.13, 1.17], [-.33, 1.02], [-.44, .72]], .2, PD, [0, 0, -.1]); k.box(1.05, .2, .42, PD, [0, .02, 0]); k.box(.07, .5, .05, FE, [0, .68, .14]); k.gem(.17, FE, [0, .36, .14], [.9, 1.25, .25]); } return k.geo(); });
// Grade de cemitério: lanças desiguais, uma torta, um vão quebrado
const LAN = [1, .86, 1.12, .8, 1.02, 0, .74, 1.1, .92, 1.2, .84, 1, .7, 1.08], gradeG = h => memo('grade' + h, () => { const k = new Kit(1), R = 3, q = '#ffffff'; LAN.forEach((L, i) => { if (!L) return; const a = i / LAN.length * TAU, x = S(a) * R, z = K(a) * R, H = 2.3 * L, t = i === 8 ? .22 : 0; if (!h) { k.cyl(.055, .075, H + 1, FE, [x, H / 2 - .5, z], [t, a, 0], 6); k.ball(.12, FE, [x, H - .06, z], [1, .7, 1], undefined, 8); } else k.cyl(.07, .09, H + 1, q, [x, H / 2 - .5, z], [t, a, 0], 6); k.gem(.2, h ? q : FE, [x, H + .28, z], [.62, 2, .36], [t, a, 0]); }); for (const y of [.62, 1.42]) k.tor(R, h ? .075 : .06, h ? q : FE, [0, y, 0], [PI / 2, 0, 0], 40, TAU * .8); return k.geo(); });
const fixa = M => { M.traverse(o => { o.userData.fixo = 1; o.frustumCulled = false; }); return M; };
// Um palco em cima da arena: o chão de pedra conta como chão
const casa = (P, C) => { if (!C.ar0) return; const g = P.gy, A = C.ar0; P.gy = (x, z) => Math.hypot(x - A.x, z - A.z) < 18.8 ? Math.max(A.y, g(x, z)) : g(x, z); };
const roxas = (P, x, z, n, s = 1, r = .1, alt = 1) => { const J = P.lj; for (let i = 0; i < n; i++) { const q = J.i; P.lajes(x + rnd(-r, r), z + rnd(-r, r), .05, 1, { s, alt, l: .8 }); J.I.setColorAt(q, new T.Color(['#6f6980', '#8b849b', '#5a5470', '#a29aac'][rnd(4) | 0])); } };
const fuma = (P, x, y, z, r, o = {}) => P.fumo(V(x, y, z), r, { tom: 'cinza', cor: '#8a7c86', borda: '#ffe0c4', l: 1, ...o });
const q_ = n => LITE ? Math.ceil(n * .5) : n;

// ---------- 1. Pazadas: a pá ceifa uma meia-lua de brasa e deixa o sulco aceso ----------
export function pazada(P, C) {
  casa(P, C); const { x, z } = C.p, a = C.a, L = 8.2, m = C.lado || 1, y = P.gy(x, z), X = (b, r) => V(x + S(b) * r, P.gy(x + S(b) * r, z + K(b) * r), z + K(b) * r), c = V(x, y + 1.25, z);
  P.lua({ c, a, r: L, de: -1.28 * m, ate: 1.28 * m, tom: 'cova', l: .46, larg: .42, inc: PI / 2 + .07 * m, giro: 0, abre: .2, fim: .42 });
  P.lua({ c: c.clone().add(V(0, .55, 0)), a, r: L * .86, de: -1.5 * m, ate: 1.02 * m, tom: 'cinza', l: .62, larg: .26, inc: PI / 2 + .16 * m, giro: 0, abre: .28, fim: .4, ord: 7 });
  const n = q_(15); for (let i = 0; i < n; i++) { const s = (i + .5) / n, b = a - (-1.18 + 2.36 * s) * m, r = L * (.9 + .05 * S(i * 5)); P.depois(.02 + .09 * s, () => { const p = X(b, r), s1 = S(b), c1 = K(b); roxas(P, p.x, p.z, 1, .8 + .4 * rnd(), .2, .9); if (i % 2) P.fagulhas(p, q_(9), 'cova', { a: b - m * .9, leque: .45, v: 11, y1: .9, k: 5 }); if (i % 3 === 1) { fuma(P, p.x, p.y + .5, p.z, rnd(.8, 1.25), { v: V(s1 * 4 - c1 * 3 * m, rnd(1, 2.4), c1 * 4 + s1 * 3 * m), l: rnd(.7, 1) }); P.pedras(p.x, p.z, 2, 8, .9, { a: b - m * .6, s: .8 }); } P.terra(p.x, p.z, q_(5), 7, .9, { a: b - m * .5 }); }); }
  // sulco: a marca da lâmina fica no chão e esfria
  const g = Array.from({ length: 15 }, (_, i) => { const p = X(a - (-1.16 + 2.32 * i / 14) * m, L * .9); p.y += .1; return p; }); P.fita(g, { w: s => .42 * S(PI * Math.min(1, s + .04)) ** .5, tom: 'cova', claro: 1, l: 1.25, rasgo: .7, abre: .1, fim: .35, cauda: .15, lado: (s, p) => V(p.x - x, 0, p.z - z).normalize(), ord: 5 });
  const M = X(a, L * .72).add(V(0, 1.3, 0)); P.luz(M, 'cova', 190, 15, .4, { forte: 1 }); P.treme(a, .42); P.choque(X(a, L * .6).x, X(a, L * .6).z, 4, { f: .8, lente: .4 });
}
// ---------- 2. Tremor: a onda levanta lápides por onde passa ----------
export function onda(P, C) {
  casa(P, C); const { x, z } = C.p, v = C.v || 1, l = 1.56 / v, R0 = ONDA, A = C.ar0; C.pisa !== 0 && pisao(P, x, z);
  const M = P.chao('frente', x, z, R0 + .1, 'cova', { ab: .001, sz: R0 + .1, ero: 0 }, l + .55, (u, U, m, dt, tt) => { U.ab.value = R0 * cl(tt / l) / (R0 + .1); U.ero.value = suave((tt - l) / .5) * 1.1; }, { y: .07, ord: 5 }); M.material.polygonOffsetFactor = -6;
  const L = []; for (let j = 0, r = 2.7; r < R0 - .3; j++, r += 2.35) { const n = Math.round(r * (LITE ? .8 : 1.5) + 3), o = rnd(TAU); for (let i = 0; i < n; i++) { const b = o + (i + rnd(-.27, .27)) / n * TAU, d = r + rnd(-.5, .5), X = x + S(b) * d, Z = z + K(b) * d; if (A && Math.hypot(X - A.x, Z - A.z) > 18.2) continue; L.push({ X, Y: P.gy(X, Z), Z, b, t: d / R0 * l, s: rnd(1.05, 1.8) * (1 - .15 * r / R0), i: rnd(-.25, .25), k: i + j & 1 }); } }
  if (!L.length) return; const G = new T.Group(), I = [0, 1].map(k => { const q = L.filter(o => o.k === k), m = new T.InstancedMesh(lapG(k), TM.base, q.length), c = new T.InstancedMesh(lapG(k), OL.a, q.length); c.instanceMatrix = m.instanceMatrix; m.castShadow = true; G.add(m, c); return [m, q, c]; }); fixa(G);
  P.live(G, l + .75, (u, _, dt, tt) => { for (const [m, q] of I) { q.forEach((o, i) => { const e = tt - o.t, h = e < 0 ? 0 : passa(e / .13) * (1 - suave((e - .3) / .38)); _Q.setFromEuler(_E.set(-.5 * cl(e / .13) + .12, o.b, o.i, 'YXZ')); m.setMatrixAt(i, _M.compose(_P.set(o.X, o.Y - 1.5 * o.s * (1 - h) + .1, o.Z), _Q, _S.setScalar(h > .01 ? o.s : 0))); }); m.instanceMatrix.needsUpdate = true; } if (u >= 1) for (const [m, , c] of I) { m.dispose(); c.dispose(); } });
  for (const o of L) if (rnd() < (LITE ? .12 : .26)) P.depois(o.t, () => { fuma(P, o.X, o.Y + .25, o.Z, rnd(.45, .8), { v: V(S(o.b) * 3, .9, K(o.b) * 3), l: .7 }); P.fagulhas(V(o.X, o.Y + .3, o.Z), q_(5), 'cova', { v: 6, k: 4, l: .7 }); P.terra(o.X, o.Z, 2, 5, 1); });
}
function pisao(P, x, z) { const y = P.gy(x, z), c = V(x, y + .5, z); P.estouro(V(x, y + 1, z), 4, 'cova', { n: 15, l: .2 }); P.luz(V(x, y + 1.6, z), 'cova', 230, 16, .5, { forte: 1 }); P.coroa(x, z, 3, 2.3, 'cinza', { l: .55, pontas: 6, espuma: .25 }); for (let i = 0; i < 9; i++) { const b = i / 9 * TAU; roxas(P, x + S(b) * 2.3, z + K(b) * 2.3, 1, 1.15, .2, 1.2); } P.pedras(x, z, q_(12), 9, 1.1, { s: 1 }); P.fumos(x, z, 3.2, 7, { tom: 'cinza', cor: '#8a7c86', borda: '#ffe0c4', tam: 1 }); P.fagulhas(c, q_(46), 'cova', { v: 14, k: 6 }); P.choque(x, z, 7, { f: 1.1, lente: .7 }); P.treme(0, .75); }
// ---------- 3. Covas: a boca abre durante o aviso; no estouro sobe a grade do cemitério em brasa ----------
export function covaAbre(P, C) {
  casa(P, C); const { x, z } = C.p, y = P.gy(x, z); P.chao('buraco', x, z, 3, 'cova', { ab: .05, quente: 0, ero: 0 }, .98, (u, U) => { const q = Math.floor(u * 4) / 4; U.ab.value = .3 + .62 * Math.min(1, q + sai((u * 4 % 1) * 1.6) * .25); U.quente.value = u * .75; }, { y: .1, ord: 5 });
  for (let i = 0; i < 4; i++) P.depois(i * .235, () => { const b = C.b0 + i * 2.2; P.terra(x + S(b) * 1.6, z + K(b) * 1.6, q_(12), 6.5, 1.35, { a: b, leque: .5 }); fuma(P, x + S(b) * 2, y + .3, z + K(b) * 2, .6, { l: .55, v: V(S(b) * 2.5, 1.4, K(b) * 2.5) }); });
}
export function covaEstoura(P, C) {
  casa(P, C); const { x, z } = C.p, y = P.gy(x, z), c = V(x, y + .8, z); P.chao('buraco', x, z, 3.15, 'cova', { ab: 1, quente: 1, ero: 0 }, 1.35, (u, U) => { U.quente.value = 1 - suave(u / .7); U.ero.value = suave((u - .62) / .38) * 1.1; }, { y: .1, ord: 5 });
  const G = new T.Group(), f = fixa(new T.Group()), q = new T.MeshBasicMaterial({ vertexColors: true }), b = new T.Mesh(gradeG(0), TM.base), o = new T.Mesh(gradeG(0), OL.a), h = new T.Mesh(gradeG(1), q); b.castShadow = true; f.add(b, o); fixa(f); h.scale.setScalar(1.004); h.frustumCulled = false; h.onBeforeRender = () => { }; h.geometry.tmp = 0; G.add(f, h); G.position.set(x, y, z); G.rotation.y = C.b0;
  const q0 = new T.Color('#ff7a1c').multiplyScalar(2.3), q1 = new T.Color('#8a1c12'), q2 = new T.Color('#2a2238'); P.live(G, 1.3, (u, _, dt, tt) => { const s = passa(tt / .14), d = suave((tt - .85) / .42); G.position.y = y - 3.4 * (1 - s) - 3.5 * d; G.scale.set(1, .9 + .1 * s, 1); const e = cl((tt - .12) / .6); q.color.copy(q0).lerp(q1, cl(e * 1.6)).lerp(q2, cl(e * 2 - 1)); });
  P.estouro(c.clone().add(V(0, .5, 0)), 3, 'cova', { n: 13, l: .18 }); for (let i = 0; i < 3; i++) { const a = C.b0 + i * TAU / 3, r = i ? 1.1 : 0; P.labareda(V(x + S(a) * r, y, z + K(a) * r), i ? 2.6 : 4.3, i ? .6 : .95, 'cova', .5); } P.luz(V(x, y + 1.6, z), 'cova', 170, 12, .6, {}); P.fagulhas(c, q_(36), 'cova', { v: 12, y0: .5, y1: 1.3, k: 6 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + C.b0; roxas(P, x + S(a) * 2.9, z + K(a) * 2.9, 1, .8, .2, .9); } P.pedras(x, z, q_(6), 8, 1.2, { s: .8 }); P.fumos(x, z, 2.6, 5, { tom: 'cinza', cor: '#7c6f7c', borda: '#ffd8b8', tam: .75 }); P.choque(x, z, 4.2, { f: .7, lente: .35 }); P.brasas(x, z, 2.6, q_(14), 'cova', { d: .7 }); P.treme(0, .3);
}
// ---------- 5. Moinho da cova: três andares de pás de cinza que andam com ele ----------
export function moinho(P, C) {
  casa(P, C); const m = C.m, v = C.v || 1, t0 = .55 / v, t1 = 3.05 / v, on = () => !C.vivo || C.vivo(); let fim = 0;
  for (const [h, r, tom, w, b, de, or] of [[.5, 7.6, 'cova', 7.2, 4, .34, 7], [2.7, 4.9, 'cinza', 8.4, 3, .36, 8], [4.7, 3.5, 'cinza', 9.8, 3, .34, 9]]) { const M = P.plano('moinho', tom, { ab: .01, gira: 0, ero: 0, bracos: b, dentro: de }, t1 + .4, (u, U, q, dt, tt) => { if (!on() && !fim) fim = tt; const k = fim || t1, y = P.gy(m.x, m.z); q.position.set(m.x, y + h + .12 * S(tt * 5 + h), m.z); U.ab.value = sai((tt - t0) / .35) || .01; q.visible = tt > t0; U.gira.value = -tt * w; U.ero.value = suave((tt - k) / .32) * 1.1; }, r * 2, r * 2, or); M.rotation.x = -PI / 2; }
  const g = { x: m.x, z: m.z, y: P.gy(m.x, m.z), r: 7, h: 6, w: 13, puxa: 1, sobe: 4, l: t1 - t0, f: () => { } }; P.depois(t0, () => P.gira(g)); P.live(new T.Group(), t1, (u, _, dt, tt) => { g.x = m.x; g.z = m.z; if (!on()) { g.l = 0; return; } if (tt > t0 && rnd() < dt * (LITE ? 9 : 20)) { const a = rnd(TAU), r = rnd(4, 7.2), X = m.x + S(a) * r, Z = m.z + K(a) * r, y = P.gy(X, Z); if (rnd() < .3) fuma(P, X, y + .4, Z, rnd(.6, 1), { v: V(K(a) * 7, 1.5, -S(a) * 7), l: .6 }); else P.fagulha(X, y + .3, Z, K(a) * 9, rnd(1, 4), -S(a) * 9, rnd() < .5 ? '#ff7a1c' : '#ffd05a', .05, .8, { g: 1, ar: .9 }); } });
  P.luz(V(m.x, 2, m.z), 'cova', 90, 15, t1, { segue: () => V(m.x, P.gy(m.x, m.z) + 2.2, m.z), cv: u => Math.min(1, u * 6) * (on() ? 1 : 0) * (1 - suave((u - .85) / .15)) });
}
// Cada volta que fere: um estalo na beira exata do golpe
export function moinhoBate(P, C) { casa(P, C); const { x, z } = C.p; P.anel(x, z, C.r, 'cova', { la: .3, w: .9 }); const b0 = rnd(TAU); for (let i = 0; i < 4; i++) { const b = b0 + i * PI / 2, X = x + S(b) * C.r * .9, Z = z + K(b) * C.r * .9; roxas(P, X, Z, 1, .8, .3, .7); P.pedras(X, Z, 1, 7, .9, { a: b + 1.2, s: .7 }); P.terra(X, Z, q_(4), 7, .8, { a: b + 1.2 }); P.fagulhas(V(X, P.gy(X, Z) + .4, Z), q_(8), 'cova', { a: b + 1.4, leque: .4, v: 12, k: 5 }); } P.stomp(x, z, C.r, 0, 0, .8); }
// ---------- 6. Pulo do coveiro: cai com a pá e carimba a cova no chão ----------
export function salta(P, C) { casa(P, C); const m = C.m, { x, z } = C.p, v = C.v || 1; P.depois(.55 / v, () => { const y = P.gy(x, z); P.fumos(x, z, 3.4, 8, { tom: 'cinza', cor: '#8a7c86', borda: '#ffe0c4', tam: 1.1 }); roxas(P, x, z, 7, 1, 1.9, .9); P.terra(x, z, q_(26), 7, 1); P.choque(x, z, 4.5, { f: .7, lente: .3 }); P.treme(0, .3); P.cauda(() => C.vivo && !C.vivo() ? null : V(m.x, P.gy(m.x, m.z) + 3.4 + 4.4 * S(PI * cl((P.t - .6 / v) / (.85 / v))), m.z), .85 / v, { w: 1.5, tom: 'cova', claro: 0, dura: .34, wf: s => .25 + .75 * s }); P.brasas(x, z, 2.5, q_(16), 'cova', { d: .5 }); }); }
export function crava(P, C) {
  casa(P, C); const { x, z } = C.p, a = C.a, y = P.gy(x, z), r = C.r; P.chao('carimbo', x, z, r, 'cova', { ab: .3, frio: 0, ero: 0, rot: PI - a }, 2.1, (u, U, M, dt, tt) => { U.ab.value = .3 + .7 * sai(tt / .13); U.frio.value = cl((tt - .1) / 1.2); U.ero.value = suave((u - .72) / .28) * 1.1; }, { y: .1, ord: 5 });
  P.estouro(V(x, y + 1.6, z), 6.2, 'cova', { n: 19, l: .22 }); P.coroa(x, z, r * .72, 4.2, 'cinza', { l: .7, pontas: 7, espuma: .25, abre: 1.4 }); P.coroa(x, z, r * .5, 3, 'cova', { l: .45, pontas: 5, espuma: .5, abre: 1.3, ord: 8 }); P.anel(x, z, r, 'cova', { la: .45, w: 1.5 }); P.luz(V(x, y + 2.4, z), 'cova', 300, 20, .75, { forte: 1 });
  for (let i = 0; i < 16; i++) { const b = i / 16 * TAU + rnd(.2), d = r * rnd(.82, .96); roxas(P, x + S(b) * d, z + K(b) * d, 1, rnd(1.1, 1.8), .1, 1.3); } P.pedras(x, z, q_(22), 12, 1.1, { s: 1.25, r: 2 }); P.terra(x, z, q_(46), 11, 1.1, { r: 2 }); P.fagulhas(V(x, y + .8, z), q_(90), 'cova', { v: 19, k: 6.5 }); P.fumos(x, z, 5.2, 10, { tom: 'cinza', cor: '#82747f', borda: '#ffdcbc', tam: 1.5, l: 1.25 }); P.choque(x, z, r * 1.35, { f: 1.4, lente: 1 }); P.brasas(x, z, r * .8, q_(34), 'cova', { d: 1 }); P.treme(a, 1);
}
// ---------- 4. Lanterna infernal: as almas que ele enterrou queimam em pé, e algumas olham para você ----------
// Um lote só, feito junto com a arena: nada é montado no meio da luta
export class Incendio {
  constructor(f) {
    const n = this.n = LITE ? 200 : 420, d = [], ox = FOGO[0], oz = FOGO[1]; for (let i = 0, k = 0; d.length < n * 4 && k < 4000; k++) { const a = 2.399963 * k, r = 17.9 * Math.sqrt((k + .5) / (n * 1.12)); if (r > 17.9) break; const x = S(a) * r + S(k * 67) * .45, z = K(a) * r + K(k * 51) * .45, ga = Math.min(...ABRIGO.map(([X, Z]) => Math.hypot(x - X, z - Z))) - ABR; if (ga < .55) continue; const s = Math.abs(S(k * 91.7) * 43.7 % 1); d.push(x, z, s, (1.3 + 2 * Math.abs(S(k * 12.9) * 7.3 % 1) ** 2) * (ga < 2.6 ? .55 : 1)); i++; }
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iD', new T.InstancedBufferAttribute(new Float32Array(d), 4)); g.instanceCount = d.length / 4; const C = k => ({ value: new T.Color(TOM.cova[k]) }), U = this.U = { t: { value: 0 }, raio: { value: 0 }, fim: { value: 0 }, og: { value: new T.Vector2(ox, oz) }, ce: { value: V(0, 0, 0) }, cT: C('t'), cF: C('f'), cC: C('c'), cL: C('l') };
    const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: `attribute vec4 iD;uniform vec3 ce;uniform vec2 og;uniform float t,raio,fim;varying vec2 v;varying float sd,fr;void main(){v=vec2(position.x,position.y);sd=iD.z*40.;float D=raio-length(iD.xy-og);fr=1.-smoothstep(0.,2.2,D);float e=smoothstep(0.,.55,D)*(1.-smoothstep(iD.z*.5,iD.z*.5+.5,fim));float q=floor(t*12.);float vi=.8+.25*sin(t*6.+sd)+.1*sin(q*2.3+sd*3.);float H=iD.w*(vi+fr*1.1)*e,W=iD.w*.5*e;vec3 X=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 P=ce+vec3(iD.x,-.08,iD.y)+X*position.x*W+vec3(0.,position.y*H,0.);P+=X*position.y*position.y*W*.5*sin(t*3.1+sd);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      fragmentShader: `uniform float t;uniform vec3 cT,cF,cC,cL;varying vec2 v;varying float sd,fr;float h(float n){return fract(sin(n*17.17)*43758.5);}float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}float K(float e,float x){float w=fwidth(x)*.8+1e-4;return smoothstep(e-w,e+w,x);}
      void main(){float y=v.y,q=floor(t*12.);float on=(ns(y*5.-t*5.+sd)-.5)*.5*y+(ns(y*11.-q*.9+sd*2.)-.5)*.26*y;float x=v.x+on;float a=pow(max(0.,1.-y),.75)*min(1.,sqrt(max(y,0.)*4.5));float l2=abs(x-.5)/max(.34*(1.-y*1.75),.001),l3=abs(x+.52)/max(.3*(1.-y*2.2),.001);float d=min(abs(x)/max(a*.78,.001),min(l2,l3));if(d>1.||y>.99)discard;
      float n=ns(y*7.-t*3.+sd+x*2.),f=d*.72+y*.62+(n-.5)*.28-fr*.3;vec3 o=mix(vec3(1.75,1.6,1.4),cL*1.2,step(.24,f));o=mix(o,cC*1.12,step(.42,f));o=mix(o,cF,step(.72,f));o=mix(o,cT,step(1.02,f));
      if(h(floor(sd*3.))>.84){float pi=step(.06,abs(fract(t*.37+sd)-.5)-.0);vec2 e=vec2(abs(x)-.24,(y-.34)*1.5);float oh=length(e*vec2(1.25,pi>.5?.8:5.));o=mix(o,vec3(1.9,1.8,1.6),1.-step(.2,oh));o=mix(o,cT*.35,1.-step(.15,oh));float bo=length(vec2(x,(y-.16)*1.7));o=mix(o,cT*.35,1.-step(.11,bo));}
      gl_FragColor=vec4(o,1.);}` }); const M = this.M = new T.Mesh(g, m); M.frustumCulled = false; M.visible = false; f.add(M); this.c = 3;
  }
  // esquenta: os primeiros quadros passam sem tamanho, só para a placa montar
  tick(t, c, raio, fim) { const U = this.U; U.t.value = t; U.raio.value = raio; U.fim.value = fim; U.ce.value.copy(c); this.M.visible = this.c > 0 || raio > 0 && fim < 1; if (this.c > 0) this.c--; }
}
export function lanterna(P, C) { // no instante em que ela quebra no chão
  casa(P, C); const A = C.ar0 || { x: C.p.x, z: C.p.z, y: P.gy(C.p.x, C.p.z) }, v = C.v || .82, x = A.x + FOGO[0], z = A.z + FOGO[1], y = A.y, on = () => !C.vivo || C.vivo(), lim = 3.46 / v; let fim = 0;
  P.chao('brasal', A.x, A.z, RA, 'cova', { raio: 0, ero: 0, og: new T.Vector2(FOGO[0], FOGO[1]) }, lim + .7, (u, U, M, dt, tt) => { if (!fim && (!on() || tt > lim)) fim = tt; U.raio.value = FOGOR * cl(tt * v / 1.78); U.ero.value = fim ? suave((tt - fim) / .6) * 1.1 : 0; }, { y: .07, ord: 4 });
  P.estouro(V(x, y + 1.4, z), 6, 'cova', { n: 19, l: .24 }); P.coroa(x, z, 3.6, 3.6, 'cova', { l: .6, pontas: 6, espuma: .5 }); P.luz(V(x, y + 2.5, z), 'cova', 300, 20, .8, { forte: 1 }); P.luz(V(A.x, y + 4, A.z), 'cova', 130, 26, lim, { cv: u => Math.min(1, u * 5) * (on() ? 1 : 0) * (1 - suave((u - .9) / .1)), pisca: .3 }); P.fagulhas(V(x, y + .8, z), q_(80), 'cova', { v: 17, k: 6 }); P.choque(x, z, 8, { f: 1.2, lente: .8 }); P.treme(0, .8);
  for (let i = 0; i < q_(22); i++) { const a = rnd(TAU), q = rnd(4, 11); P.lasca(V(x, y + .8, z), V(S(a) * q, rnd(4, 11), K(a) * q), i % 3 ? '#ffd05a' : '#d8fff6', .1, .32, rnd(.6, 1.1), 15, .6); } // cacos de vidro
  for (let i = 0; i < q_(16); i++) P.depois(.35 + i * lim / q_(16) * .85, () => { if (!on()) return; const a = rnd(TAU), r = 17 * Math.sqrt(rnd()), X = A.x + S(a) * r, Z = A.z + K(a) * r; if (ABRIGO.some(([p, q]) => Math.hypot(X - A.x - p, Z - A.z - q) < ABR + 2)) return; fuma(P, X, y + 2.2, Z, rnd(.9, 1.5), { cor: '#453a4a', borda: '#ff9a50', v: V(.4, 2.6, .2), sobe: 1.4, l: 1.1 }); P.brasas(X, Z, 2, 5, 'cova', { d: .3 }); });
}
// Abrigo azul: o círculo que salva. Aparece com o aviso e fica até o fogo morrer
export function abrigo(P, C) {
  casa(P, C); const { x, z } = C.p, v = C.v || .82, l = 5.74 / v, on = () => !C.vivo || C.vivo(), y = P.gy(x, z); let fim = 0; const M = P.chao('selo', x, z, ABR, 'fatuo', { ab: 0, ero: 0 }, l + .4, (u, U, q, dt, tt) => { if (!fim && (!on() || tt > l)) fim = tt; U.ab.value = sai(tt / .4); U.ero.value = fim ? suave((tt - fim) / .35) * 1.1 : 0; }, { y: .12, ord: 6 });
  const ct = P.cortina(x, z, ABR, 3.4, 'fatuo', l, { abre: 0, v: 9 }); P.live(new T.Group(), l, () => { ct.visible = on(); }); P.anel(x, z, ABR, 'fatuo', { la: .5, w: .8 }); const n = LITE ? 5 : 9; for (let j = 0; j < l / .5; j++) P.depois(j * .5, () => { if (!on()) return; for (let i = 0; i < n; i++) { const b = (i + (j & 1) * .5) / n * TAU; P.espeto(x + S(b) * ABR * .97, z + K(b) * ABR * .97, rnd(.7, 1.3), 'fatuo', .62, { w: .15, inc: V(S(b) * -.12, 0, K(b) * -.12) }); } });
  P.luz(V(x, y + 2.2, z), 'fatuo', 70, 8, l, { cv: u => Math.min(1, u * 8) * (on() ? 1 : 0) * (1 - suave((u - .92) / .08)), pisca: .05 });
}
// ---------- ligação com a tela dos chefes mundiais ----------
const LISTA = { pazada, onda, covaAbre, covaEstoura, moinho, moinhoBate, salta, crava, lanterna, abrigo };
export class GolpesGrum {
  constructor(yk, arena) { this.yk = yk; this.arena = arena; this.lado = 1; }
  // Ensaio: cada desenho roda uma vez fora da cena antes da luta, para a placa não engasgar
  ensaia() { if (this.ok) return; this.ok = 1; for (const k in LISTA) this.yk.fila.push({ id: 'grum' + k, s: { el: 'cova', d: 3.4, faz: (P, C) => LISTA[k](P, { ...C, b0: 0, r: 6.6, m: { x: C.p.x, z: C.p.z } }) } }); }
  poe(k, x, z, o = {}, d = 4) { const A = this.arena(); return this.yk.poe(LISTA[k], x, z, { b0: rnd(TAU), ar0: A && Math.hypot(x - A.x, z - A.z) < 24 ? A : null, ...o }, { d, id: 'grum' }); }
  vivo(m, k) { return () => m.s && m.s.gp === k && !!m.s.g.parent; }
}
