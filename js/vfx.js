// Segunda camada de efeitos: cortes e impactos por elemento, acentos de cada runa, pedaços com física e os golpes dos monstros.
import * as THREE from 'three';
import { FX } from './fx.js'; import { U, Kit } from './mats.js'; import { H, WATER } from './terrain.js'; import { EL } from './data.js'; import { RUNES } from './runas.js'; import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, PI = Math.PI, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), gy = (x, z) => Math.max(H(x, z), WATER), M = new Map(), memo = (k, f) => { if (!M.has(k)) M.set(k, f()); return M.get(k); }, F = FX.prototype, Q = LITE ? .55 : 1, N = n => Math.max(1, Math.round(n * Q));
export const PAL = { fis: ['#ffffff', '#ffe9b0', '#cfe0ff'], luz: ['#fff6d8', '#ffd97a', '#ffb84a'], fogo: ['#ffe9a0', '#ff8a34', '#e03a1a'], gelo: ['#ffffff', '#9fe4ff', '#4fa4f0'], raio: ['#ffffff', '#d2a8ff', '#8a5cff'], vento: ['#ffffff', '#a8ffd4', '#4fd69a'], alma: ['#f0fff4', '#8dffb0', '#3fae78'], veneno: ['#eaffb0', '#9fe05a', '#8a4ad0'], sombra: ['#e6d0ff', '#9a5cff', '#3a1a6a'], pedra: ['#e8dcc4', '#a8987c', '#6a5c4a'], vapor: ['#ffffff', '#e8dcd0', '#c8b8a8'], bala: ['#fff6c8', '#ffb04a', '#ff6a2a'], faisca: ['#eafffb', '#5fe0d4', '#2a9a98'], nota: ['#ffffff', '#ff9ed8', '#8fd0ff'] }, pal = e => PAL[e] || PAL.fis;
// ---------- pedaços sólidos: caem, quicam, rolam e param no chão ----------
const NP = LITE ? 90 : 220, D = new THREE.Object3D(), Cc = new THREE.Color();
F.pecas = function (x, y, z, cols, n, o = {}) {
  if (!this.pc) { const g = memo('peca', () => new THREE.DodecahedronGeometry(.5, 0)), m = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0 }); const I = this.pc = new THREE.InstancedMesh(g, m, NP); I.frustumCulled = false; I.castShadow = !LITE; I.instanceMatrix.setUsage(THREE.DynamicDrawUsage); I.setColorAt(0, Cc.set('#fff')); this.pd = Array.from({ length: NP }, () => ({ l: 0 })); this.pn = 0; for (let i = 0; i < NP; i++) { D.scale.setScalar(0); D.updateMatrix(); I.setMatrixAt(i, D.matrix); } this.sc.add(I); }
  for (let i = 0; i < N(n); i++) { const a = rnd(6.28), v = (o.v || 5) * rnd(.4, 1), q = this.pd[this.pn], s = (o.s || .2) * rnd(.6, 1.4); Object.assign(q, { x: x + S(a) * rnd(.3), y: y + rnd(.3), z: z + K(a) * rnd(.3), vx: S(a) * v + (o.dx || 0) * rnd(.6, 1.2), vy: rnd(.5, 1) * (o.up || v * .9), vz: K(a) * v + (o.dz || 0) * rnd(.6, 1.2), rx: rnd(6), ry: rnd(6), rz: rnd(6), wx: rnd(-14, 14), wz: rnd(-14, 14), s, sx: rnd(.7, 1.3), sy: rnd(.5, 1), l: rnd(1.1, 1.9), q: 0 }); this.pc.setColorAt(this.pn, Cc.set(Array.isArray(cols) ? cols[i % cols.length] : cols)); this.pn = (this.pn + 1) % NP; } this.pc.instanceColor.needsUpdate = true; this.pv = 1;
};
const tick0 = F.tick; F.tick = function (dt) {
  tick0.call(this, dt); if (!this.pv) return; let on = 0; for (let i = 0; i < NP; i++) { const q = this.pd[i]; if (q.l <= 0) { if (q.s) { q.s = 0; D.scale.setScalar(0); D.updateMatrix(); this.pc.setMatrixAt(i, D.matrix); } continue; } on++; q.l -= dt; q.vy -= 22 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const h = gy(q.x, q.z) + q.s * .35; if (q.y < h) { q.y = h; if (q.vy < -2) { q.vy *= -.42; q.vx *= .62; q.vz *= .62; q.wx *= .6; q.wz *= .6; } else { q.vy = 0; const f = Math.exp(-dt * 7); q.vx *= f; q.vz *= f; q.wx *= f; q.wz *= f; } } q.rx += q.wx * dt; q.rz += q.wz * dt; D.position.set(q.x, q.y, q.z); D.rotation.set(q.rx, q.ry, q.rz); const k = q.s * Math.min(1, q.l * 3.5); D.scale.set(k * q.sx, k * q.sy, k); D.updateMatrix(); this.pc.setMatrixAt(i, D.matrix); } this.pc.instanceMatrix.needsUpdate = true; if (!on) this.pv = 0;
};
// ---------- cortes: cada elemento tem um desenho próprio dentro do arco ----------
const NOISE = { // devolve intensidade e; v.x ao longo do arco, v.y da base à ponta
  fis: 'float e=smoothstep(.0,.9,y)*smoothstep(1.,.95,y)*(.62+.38*ns(vec2(x*6.,y*20.)));',
  luz: 'float e=smoothstep(.0,.8,y)*smoothstep(1.,.93,y)*(.7+.3*ns(vec2(x*5.,y*16.)))+smoothstep(.06,.0,abs(y-.62))*.7;',
  fogo: 'float n=ns(vec2(x*7.-u*3.,y*3.5-t*4.))*.65+ns(vec2(x*17.,y*8.-t*9.))*.35;float e=smoothstep(.95-y*.75,1.05-y*.2,n+.42)*smoothstep(1.02,.8,y+n*.12)*1.25;',
  gelo: 'float s=abs(fract(x*13.)-.5)*2.;float e=smoothstep(s*.55+.22,s*.55+.34,y)*smoothstep(1.,.96,y)*(.55+.6*step(.5,ns(vec2(x*26.,y*9.))));',
  raio: 'float q=.62+.26*(ns(vec2(x*9.,t*19.))-.5)*2.;float r=.42+.22*(ns(vec2(x*13.+4.,t*23.))-.5)*2.;float e=smoothstep(.11,.0,abs(y-q))*2.+smoothstep(.07,.0,abs(y-r))*1.3+smoothstep(.34,.0,abs(y-q))*.35+smoothstep(.75,1.,y)*.5;',
  vento: 'float e=0.;for(int i=0;i<5;i++){float k=float(i)*.17+.18;e+=smoothstep(.045,.0,abs(y-k-.05*sin(x*7.+float(i)*2.+t*8.)))*(.4+k);}',
};
const arco = w => memo('sl' + w, () => { const g = new THREE.BufferGeometry(), p = [], u = [], I = []; for (let i = 0; i <= 34; i++) { const t = i / 34, q = (t - .5) * w; for (const r of [.36, .7, 1]) { p.push(S(q) * r, r === .7 ? .05 : 0, K(q) * r); u.push(t, (r - .36) / .64); } if (i < 34) for (const o of [0, 1]) { const a = i * 3 + o; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(I); return g; });
// Corte em três planos de cor. O mesmo arco acompanha a espada, a foice e os ecos.
function pincel(f,x,z,a,cb,el,R,o={},tinta){
 const P=pal(el),w=cb===2?2.7:2.35,dir=cb===1?-1:1;
 const mat=f.sm({c2:{value:new THREE.Color(tinta||P[2])}},`
 uniform vec3 c2;
 float linha(float d,float r){return 1.-smoothstep(r,r+.012,abs(d));}
 void main(){
   float x=v.x,y=v.y;
   `+(NOISE[el]||NOISE.fis)+`
   float frente=1.01*(1.-pow(1.-min(1.,u*1.68),2.));
   float cauda=smoothstep(.15,1.,u);
   float p=clamp((x-cauda)/max(.001,frente-cauda),0.,1.);
   float pulso=pow(max(0.,sin(p*3.14159)),.62);
   float janela=smoothstep(cauda,cauda+.06,x)*(1.-smoothstep(frente-.025,frente,x));
   float borda=.928-.055*(1.-p)*(1.-p)-.022*sin(x*7.-u*4.);
   float largura=(.32+.16*step(.6,e))*pulso;
   float d=borda-y;
   float base=smoothstep(-.012,.012,d)*(1.-smoothstep(largura,largura+.018,d));
   float nervo=linha(d-.028*pulso,.012+.03*pulso);
   float fita=linha(d-.17*pulso,.009+.008*pulso)*step(.32,p);
   float fio=linha(d-.61*pulso,.009)*step(.24,ns(vec2(x*9.-u*6.,1.)));
   float fora=linha(d+.055,.005)*smoothstep(.22,.5,p);
   float rasgo=smoothstep(.25,.55,d)*step(.56,ns(vec2(x*9.,y*44.+u*3.)));
   vec3 tinta=mix(c2*.65,c*1.55,clamp(1.-d*3.,0.,1.));
   vec3 luz=mix(tinta,vec3(1.35,1.28,1.12),max(nervo,fita*.78));
   luz+=c*(fio+fora)*1.8;
   float alpha=max(base*(.71+.26*e)*(1.-rasgo),max(nervo,max(fio,fora)))*janela*(1.-smoothstep(.63,1.,u));
   gl_FragColor=vec4(luz,clamp(alpha,0.,1.));
 }`,undefined,{blending:THREE.NormalBlending});
 mat.uniforms.c.value.set(tinta||P[1]);
 const m=new THREE.Mesh(arco(w),mat);
 m.position.set(x,gy(x,z)+.8+(o.h||0),z);
 m.rotation.set(0,a,cb===2?1.26:dir*.32,'YXZ');m.renderOrder=7;
 const total=o.eco?0:N(cb===2?16:10),pt=new THREE.Vector3(),vel=new THREE.Vector3();
 let i=0;
 f.live(m,o.l||(cb===2?.35:.31),u=>{
   mat.uniforms.u.value=u;
   const rad=R*(.86+.17*Math.sqrt(u));
   m.scale.set(dir*rad,rad,rad);
   const frente=1-(1-Math.min(1,u*1.68))**2;
   while(i<total&&(i+.5)/total<=frente){
     const ang=((i+.5)/total-.5)*w,ss=S(ang),cc=K(ang);
     pt.set(dir*ss*.93,.018,cc*.93).multiplyScalar(rad).applyQuaternion(m.quaternion).add(m.position);
     vel.set(dir*cc*3.3,rnd(.4,2.2),-ss*3.3).applyQuaternion(m.quaternion);
     f.part(pt.x,pt.y,pt.z,vel.x,vel.y,vel.z,i%3?tinta||P[1]:P[0],rnd(.085,.19),rnd(.16,.34),i%3?4:1,3.4,3,1.8);
     if(i%3===1&&!tinta)f.lasca(el,pt.x,pt.y,pt.z,vel.x,vel.y,vel.z,.72);
     i++;
   }
 });
}
F.corte=function(x,z,a,cb,el,R=2.8,o={}){pincel(this,x,z,a,cb,el,R,o)};
F.slash=function(x,z,a,cb,c='#dff1ff',R=2.6){pincel(this,x,z,a,cb,'fis',R*(this.rk||1),{},this.col(c))};

// Estrela de impacto em espaço de câmera. Sem flash global.
const vertexImpacto=`varying vec2 v;void main(){
 v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
 p.xy+=position.xy*length(modelMatrix[0].xyz);p.z+=.14;
 gl_Position=projectionMatrix*p;}`;
const fragImpacto=`uniform float crit;uniform float ang;
void main(){
 vec2 p=(v-.5)*2.;float r=length(p);
 float a=atan(p.y,p.x)+ang+.22*u;
 float k=pow(abs(cos(a*2.)),12.);
 float n=pow(abs(sin(a*4.)),16.);
 float rayon=.115+.74*k*k*k*k+.29*n*n;
 float b=1.-smoothstep(rayon-.024,rayon,r);
 float coeur=1.-smoothstep(rayon*.61,rayon*.72,r);
 float onde=abs(r-(.12+.73*sqrt(u)));
 float anneau=(1.-smoothstep(.008,.022,onde))*step(.04,sin(5.*a+u*4.))*crit;
 float opacity=max(b*(1.-smoothstep(.23,.8,u)),anneau*(1.-u));
 gl_FragColor=vec4(mix(c*1.5,vec3(1.6,1.52,1.36),coeur),opacity);
}`;
function impactoAnime(f,x,y,z,cor,cr){
 const m=f.sm({crit:{value:cr?1:0},ang:{value:rnd(.8)}},fragImpacto,vertexImpacto,{blending:THREE.NormalBlending});
 m.uniforms.c.value.set(cr?'#ff9c23':cor);
 const o=new THREE.Mesh(memo('impactoAnime',()=>new THREE.PlaneGeometry(2,2)),m);
 o.position.set(x,y,z);o.renderOrder=9;
 f.live(o,cr?.275:.182,u=>{m.uniforms.u.value=u;o.scale.setScalar((cr?1.09:.68)*(.49+.55*Math.sin(Math.min(1,u*3)*PI*.5)))});
}

F.lasca = function (el, x, y, z, vx, vy, vz, k = 1) {
  const P = pal(el); if (el === 'fogo') this.part(x, y, z, vx * .5, vy + 1.6, vz * .5, P[1 + (Math.random() < .3)], .34 * k * rnd(.7, 1.3), .5, 0, -3, 2.2); else if (el === 'gelo') this.part(x, y, z, vx, vy + 1, vz, P[Math.random() < .5 ? 0 : 1], .2 * k * rnd(.7, 1.4), .6, 2, 11, .8); else if (el === 'raio') this.part(x, y, z, vx * 1.7, vy * rnd(-1, 2), vz * 1.7, P[Math.random() < .4 ? 0 : 1], .15 * k, .22, 1, 0, 5, 2.4); else if (el === 'vento') this.part(x, y, z, vx * 1.3, vy * .4, vz * 1.3, P[Math.random() < .4 ? 0 : 1], .2 * k, .5, Math.random() < .35 ? 2 : 0, .5, 1.4); else if (el === 'veneno' || el === 'sombra' || el === 'alma') this.part(x, y, z, vx * .4, vy * .7, vz * .4, P[1 + (Math.random() < .5)], .32 * k, .8, 3, -1.2, 2); else this.part(x, y, z, vx, vy, vz, P[Math.random() * 3 | 0], .16 * k, .32, 1, 3, 2, 2);
};
// ---------- impacto: faísca na direção do golpe, clarão em cruz e marca do elemento ----------
F.cruz = function (x, y, z, c, s, l = .16) { const g = memo('cruz', () => new THREE.PlaneGeometry(2, 2)), m = this.sm({}, 'void main(){vec2 p=(v-.5)*2.;float e=smoothstep(.09*(1.-u),.0,abs(p.x)*abs(p.y)*6.+abs(p.x*p.y))*smoothstep(1.,.1,length(p));float o=smoothstep(.45,.0,length(p))*(1.-u);gl_FragColor=vec4((c*e*1.8+o*1.2)*(1.-u),1.);}', 'varying vec2 v;uniform float r;void main(){v=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);float a=r,s=length(modelMatrix[0].xyz);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*s;gl_Position=projectionMatrix*(m+vec4(q,.6,0.));}', { depthTest: false }); m.uniforms.r = { value: rnd(1.5) }; m.uniforms.c.value.set(c); const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.renderOrder = 9; this.live(o, l, u => { m.uniforms.u.value = u; o.scale.setScalar(s * (.6 + .6 * u)); }); };
F.impacto = function (x, y, z, el, a, cr, corpo) {
  const P = pal(el), k = cr ? 1.5 : 1, n = N(cr ? 15 : 8); impactoAnime(this,x,y,z,P[1],cr); for (let i = 0; i < n; i++) { const q = a + rnd(-.9, .9), v = rnd(4, 9) * k; this.lasca(el, x, y, z, S(q) * v, rnd(-1, 5), K(q) * v, k); } if (corpo) this.pecas(x, y, z, corpo, cr ? 5 : 2, { v: 2.4, s: .13, dx: S(a) * 3, dz: K(a) * 3 });
  if (el === 'fogo') this.burst(x, y, z, P, N(5), { v: 1.6, s: .5, l: .5, g: -4 }); else if (el === 'gelo') { if (cr) this.espinhos(x, z, 1.1, 5); } else if (el === 'raio') { for (let i = 0; i < (cr ? 3 : 1); i++) { const q = rnd(6.28); this.bolt([x, y, z], [x + S(q) * 1.6, y + rnd(-.6, 1), z + K(q) * 1.6], P[1]); } } else if (el === 'vento') this.ring(x, z, 1.5 * k, P[1], .3);
};
F.espinhos = function (x, z, r, n = 9, c = '#9fe4ff', l = .9) { const g = memo('esp', () => { const k = new Kit(); k.gem(.5, ['#6ab4f4', '#ffffff'], [0, .5, 0], [.34, 1.5, .34]); return k.geo(); }), mt = memo('espm' + c, () => new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(c).lerp(new THREE.Color('#fff'), .35).multiplyScalar(1.25) })); const G = new THREE.Group(); for (let i = 0; i < n; i++) { const a = i * 2.4 + rnd(.4), d = Math.sqrt((i + .3) / n) * r, o = new THREE.Mesh(g, mt); o.position.set(x + S(a) * d, gy(x + S(a) * d, z + K(a) * d), z + K(a) * d); o.rotation.set(K(a) * .4 * d / r, rnd(6), -S(a) * .4 * d / r); o.h = rnd(.6, 1.25) * (1.25 - d / r * .5) * Math.min(1.5, .5 + r * .35); o.dl = d / r * .12; G.add(o); } this.live(G, l, u => { for (const o of G.children) { const q = Math.min(1, Math.max(0, u * l - o.dl) * 14), b = q < 1 ? q * (1.35 - .35 * q) : 1; o.scale.setScalar(Math.max(.001, o.h * b * Math.min(1, (1 - u) * 5))); } }); };
// Marca no chão deixada por golpes fortes
F.marca = function (x, z, r, el, l = 2.4) { const P = pal(el), f = { fogo: 'float n=ns(v*13.+t*.3);float e=smoothstep(.5,.75,n)*(1.-u);gl_FragColor=vec4(c*e*1.6*q,q*.62*(1.-u*.8));', gelo: 'float n=abs(sin(a*6.+ns(v*7.)*3.));float e=smoothstep(.3,.0,n)*.8+.18;gl_FragColor=vec4(c*e*q*(1.-u)*.9,q*.35*(1.-u));', raio: 'float n=ns(vec2(a*3.,d*9.));float e=smoothstep(.09,.0,abs(n-.5))*step(.3,h(vec2(floor(t*13.),3.))+.3);gl_FragColor=vec4(c*e*q*1.6*(1.-u),q*.4*(1.-u));' }[el] || 'float n=ns(v*9.);float e=smoothstep(.55,.7,n)*.3;gl_FragColor=vec4(c*e*q*(1.-u),q*.34*(1.-u));'; this.decal(x, z, r, l, 'void main(){vec2 p=v-.5;float d=length(p)*2.,a=atan(p.y,p.x);float q=smoothstep(1.,.55,d+ns(v*9.)*.3);' + f + '}', P[1], null, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); };
// ---------- acento de cada runa equipada, desenhado por cima da habilidade ----------
const AC = {
  garfo(f, x, y, z, a, c) { for (const s of [-1, 1]) for (let i = 1; i < N(9); i++) { const q = a + s * .5 * i / 8, d = .6 + i * .32; f.part(x + S(q) * d, y, z + K(q) * d, S(q) * 7, .4, K(q) * 7, c, .22, .3, 0, 0, 3); } },
  retorno(f, x, y, z, a, c) { for (let i = 0; i < N(16); i++) { const q = i / 16 * 6.28; f.part(x + S(a) * 1.4 + S(q) * 1.3, y, z + K(a) * 1.4 + K(q) * 1.3, K(q) * 4, 0, -S(q) * 4, c, .2, .42, 0, 0, 1); } },
  multi(f, x, y, z, a, c) { for (const s of [-.42, 0, .42]) { f.flash(x + S(a + s) * 1.1, y, z + K(a + s) * 1.1, c, 1, .16); for (let i = 0; i < N(4); i++) f.part(x + S(a + s), y, z + K(a + s), S(a + s) * rnd(6, 11), rnd(1), K(a + s) * rnd(6, 11), c, .17, .28, 1, 0, 3); } },
  perfura(f, x, y, z, a, c) { for (let i = 0; i < N(12); i++) f.part(x + S(a) * i * .22, y + rnd(-.08, .08), z + K(a) * i * .22, S(a) * 13, 0, K(a) * 13, c, .15, .24, 1, 0, 2, 2.2); },
  ricochete(f, x, y, z, a, c) { let q = [x, y, z]; for (let i = 0; i < 3; i++) { const b = a + (i % 2 ? .8 : -.8), n = [q[0] + S(b) * .9, y + rnd(-.2, .3), q[2] + K(b) * .9]; f.bolt(q, n, c); q = n; } },
  caca(f, x, y, z, a, c) { f.decal(x + S(a) * 3, z + K(a) * 3, 1.1, .55, 'void main(){vec2 p=(v-.5)*2.;float d=length(p),r=.92-u*.3;float e=smoothstep(.05,.0,abs(d-r))+smoothstep(.05,.0,min(abs(p.x),abs(p.y)))*step(.45,d)*step(d,1.);gl_FragColor=vec4(c*e*(1.-u)*1.8,1.);}', c); },
  vasta(f, x, y, z, a, c) { f.ring(x, z, 4.6, c, .55); f.ring(x, z, 3.2, c, .4); },
  foco(f, x, y, z, a, c) { for (let i = 0; i < N(18); i++) { const q = rnd(6.28), d = 2.2; f.part(x + S(q) * d, y + rnd(-.4, .8), z + K(q) * d, -S(q) * 8, 0, -K(q) * 8, c, .2, .26, 1, 0, 0, 2); } },
  eco(f, x, y, z, a, c) { for (let i = 0; i < 3; i++) setTimeout(() => f.ring(x, z, 1.2 + i * .8, c, .4), i * 110); },
  estouro(f, x, y, z, a, c) { f.burst(x + S(a), y, z + K(a), [c, '#ffe9a0'], N(12), { v: 6, s: .34, l: .35, g: 2 }); },
  estilhaco(f, x, y, z, a, c) { f.pecas(x + S(a) * .8, y, z + K(a) * .8, ['#cfe6ff', '#ffffff', '#8fc4ff'], 5, { v: 3, s: .14, dx: S(a) * 4, dz: K(a) * 4 }); },
  rastro(f, x, y, z, a, c) { for (let i = 0; i < N(10); i++) f.part(x + S(a) * i * .35 + rnd(-.2, .2), gy(x, z) + .1, z + K(a) * i * .35 + rnd(-.2, .2), 0, rnd(.6, 2), 0, c, .3, .7, 0, -1, 1); },
  brasa(f, x, y, z, a) { for (let i = 0; i < N(14); i++) f.lasca('fogo', x + rnd(-.5, .5), y - .4, z + rnd(-.5, .5), S(a) * 3 + rnd(-2, 2), rnd(1, 3), K(a) * 3 + rnd(-2, 2), 1.3); },
  geada(f, x, y, z, a) { f.espinhos(x + S(a) * 1.4, z + K(a) * 1.4, .9, N(6), '#9fe4ff', .6); for (let i = 0; i < N(8); i++) f.part(x + rnd(-.8, .8), y + rnd(.6), z + rnd(-.8, .8), 0, -.4, 0, '#e8f8ff', .16, 1, 1, .4, 1); },
  trovao(f, x, y, z, a) { for (let i = 0; i < 3; i++) { const q = rnd(6.28); f.bolt([x + S(q) * .4, y + .5, z + K(q) * .4], [x + S(q) * 1.7, gy(x, z) + .1, z + K(q) * 1.7], '#c59bff'); } },
  ventania(f, x, y, z, a, c) { for (let i = 0; i < N(18); i++) { const q = i / 18 * 12.56, d = .5 + i * .06; f.part(x + S(q) * d, gy(x, z) + .1 + i * .11, z + K(q) * d, K(q) * 5, 1, -S(q) * 5, i % 3 ? c : '#fff', .19, .45, i % 4 ? 0 : 2, 0, .8); } },
  forca(f, x, y, z, a, c) { f.ring(x, z, 2.6, c, .28); f.crack(x + S(a) * 1.3, z + K(a) * 1.3, 1.5); f.pecas(x + S(a), gy(x, z) + .1, z + K(a), PAL.pedra, 5, { v: 3, s: .16, up: 5 }); f.shake = Math.max(f.shake, .18); },
  pressa(f, x, y, z, a, c) { for (let i = 0; i < N(12); i++) { const s = rnd(-.7, .7), h = rnd(.2, 1.6); f.part(x + K(a) * s, gy(x, z) + h, z - S(a) * s, -S(a) * 9, 0, -K(a) * 9, c, .13, .26, 1, 0, 1, 2); } },
  olho(f, x, y, z, a, c) { f.cruz(x + S(a) * 1.2, y + .3, z + K(a) * 1.2, c, 1.3, .3); },
  sentenca(f, x, y, z, a, c) { f.corte(x, z, a, 2, 'sombra', 2.2, { eco: 1, l: .36, h: .5 }); f.burst(x, y + .8, z, ['#e05a7a', '#3a1024'], N(8), { v: 2, s: .3, k: 3, g: -2 }); },
  gigante(f, x, y, z, a, c) { f.ring(x + S(a) * 2, z + K(a) * 2, 2.8, c, .5); f.pillar(x + S(a) * 2, z + K(a) * 2, c, .5, 5, .35); },
  marreta(f, x, y, z, a, c) { for (let i = 0; i < N(7); i++) { const q = i / 7 * 6.28; f.part(x + S(q) * .6, y + 1.1, z + K(q) * .6, K(q) * 3, .4, -S(q) * 3, '#ffe27a', .26, .6, 1, 0, .6); } },
  sangue(f, x, y, z, a, c) { for (let i = 0; i < N(13); i++) f.part(x, y, z, rnd(-3, 3), rnd(2, 5), rnd(-3, 3), i % 3 ? '#e02a3c' : '#7a0f1e', .22, .7, 3, 12, 1); f.ring(x, z, 1.3, '#ff3f52', .35); },
  vampira(f, x, y, z, a, c) { for (let i = 0; i < N(12); i++) { const q = rnd(6.28), d = rnd(1.6, 2.6); f.part(x + S(q) * d, y + rnd(-.5, .5), z + K(q) * d, -S(q) * 4, .5, -K(q) * 4, c, .22, .5, 0, 0, .4); } },
  clareza(f, x, y, z, a, c) { for (let i = 0; i < N(9); i++) f.part(x + rnd(-.6, .6), gy(x, z) + rnd(.2, 1), z + rnd(-.6, .6), 0, 1.6, 0, c, .14, .8, 1, 0, .8); },
  veloz(f, x, y, z, a, c) { for (const s of [-.35, 0, .35]) for (let i = 0; i < N(5); i++) f.part(x + K(a) * s - S(a) * i * .3, y + rnd(-.1, .1), z - S(a) * s - K(a) * i * .3, S(a) * 17, 0, K(a) * 17, i ? c : '#fff', .12, .2, 1, 0, 1, 3); },
  pesado(f, x, y, z, a, c) { f.ring(x + S(a), z + K(a), 1.9, c, .34); f.pecas(x + S(a) * .8, gy(x, z) + .1, z + K(a) * .8, PAL.pedra, 4, { v: 2.4, s: .17, up: 4 }); f.shake = Math.max(f.shake, .12); },
  espiral(f, x, y, z, a, c) { for (let i = 0; i < N(20); i++) { const q = i * .7, d = .4 + i * .14, w = S(q) * .5; f.part(x + S(a) * d + K(a) * w, y + K(q) * .3, z + K(a) * d - S(a) * w, S(a) * 4, 0, K(a) * 4, i % 3 ? c : '#fff', .17, .4, 0, 0, 1); } },
  orbita(f, x, y, z, a, c) { for (let i = 0; i < N(20); i++) { const q = i / 20 * 6.28, k = i % 2 ? .35 : -.35; f.part(x + S(q) * 1.7, y + S(q * 2) * k, z + K(q) * 1.7, K(q) * 6, 0, -S(q) * 6, c, .16, .45, 0, 0, .8); } },
  roda(f, x, y, z, a, c) { for (let i = 0; i < 6; i++) { const q = a + i * PI / 3; for (let j = 0; j < N(4); j++) f.part(x + S(q) * (.5 + j * .3), y, z + K(q) * (.5 + j * .3), S(q) * 9, .2, K(q) * 9, j ? c : '#fff', .2, .28, 1, 0, 2, 2); } },
  final(f, x, y, z, a, c) { const X = x + S(a) * 1.3, Z = z + K(a) * 1.3; f.cruz(X, y, Z, c, 1.1, .24); f.burst(X, y, Z, [c, '#ffffff'], N(8), { v: 4, s: .22, l: .3 }); },
  onda(f, x, y, z, a, c) { f.corte(x + S(a) * .8, z + K(a) * .8, a, 0, 'vento', 1.9, { eco: 1, l: .3, h: .15 }); },
  ampulheta(f, x, y, z, a, c) { for (let i = 0; i < N(16); i++) { const q = i * 1.3, h = i / 16, r = .15 + Math.abs(h - .5) * 1.1; f.part(x + S(q) * r, y + .5 + h * 1.3, z + K(q) * r, 0, -.8, 0, i % 4 ? c : '#fff', .13, .9, 1, .6, .6); } },
  cascata(f, x, y, z, a, c) { for (const s of [-1, 1]) setTimeout(() => f.ring(x + K(a) * s * 1.8, z - S(a) * s * 1.8, 1.5, c, .4), 90); for (const s of [-1, 1]) for (let i = 0; i < N(7); i++) f.part(x + K(a) * s * i * .3, gy(x, z) + .2, z - S(a) * s * i * .3, K(a) * s * 5, rnd(1, 3), -S(a) * s * 5, c, .2, .4, 0, 6, 1); },
  vortice(f, x, y, z, a, c) { for (let i = 0; i < N(22); i++) { const q = i * .57, d = 2.6 - i * .06; f.part(x + S(q) * d, gy(x, z) + .3 + rnd(.5), z + K(q) * d, -S(q) * 5 + K(q) * 4, .2, -K(q) * 5 - S(q) * 4, i % 3 ? c : '#fff', .18, .4, 0, 0, .5); } },
  peconha(f, x, y, z, a) { for (let i = 0; i < N(12); i++) f.lasca('veneno', x + rnd(-.5, .5), y - rnd(.4), z + rnd(-.5, .5), S(a) * 4 + rnd(-2, 2), rnd(1, 3), K(a) * 4 + rnd(-2, 2), .9); },
  ticao(f, x, y, z, a) { for (let i = 0; i < N(8); i++) f.lasca('fogo', x + rnd(-.3, .3), y, z + rnd(-.3, .3), S(a) * 6 + rnd(-1.5, 1.5), rnd(1, 2.5), K(a) * 6 + rnd(-1.5, 1.5), .75); },
  orvalho(f, x, y, z, a) { for (let i = 0; i < N(9); i++) f.lasca('gelo', x + rnd(-.3, .3), y, z + rnd(-.3, .3), S(a) * 5 + rnd(-2, 2), rnd(.5, 2.5), K(a) * 5 + rnd(-2, 2), .9); },
  fagulha(f, x, y, z, a) { const q = a + rnd(-.7, .7); f.bolt([x, y, z], [x + S(q) * 1.5, y + rnd(-.4, .4), z + K(q) * 1.5], '#d9b8ff'); for (let i = 0; i < N(6); i++) f.lasca('raio', x, y, z, S(a) * 4 + rnd(-3, 3), rnd(3), K(a) * 4 + rnd(-3, 3)); },
  voltaico(f, x, y, z, a, c) { for (let i = 0; i < 4; i++) { const q = i * 1.57 + a, w = q + 1.57; f.bolt([x + S(q) * 1.2, y + rnd(-.3, .3), z + K(q) * 1.2], [x + S(w) * 1.2, y + rnd(-.3, .3), z + K(w) * 1.2], c); } },
  prisma(f, x, y, z, a) { ['#ff8a4c', '#8fdcff', '#c59bff', '#a8ffd4', '#ffe27a'].forEach((c, i) => { const q = a + (i - 2) * .26; for (let j = 0; j < N(4); j++) f.part(x + S(q) * j * .3, y, z + K(q) * j * .3, S(q) * 8, .2, K(q) * 8, c, .19, .32, 1, 0, 2, 2.4); }); },
  cruel(f, x, y, z, a, c) { for (const s of [-.25, 0, .25]) f.corte(x + K(a) * s, z - S(a) * s, a + s, 1, 'fis', 1.7, { eco: 1, l: .2, h: s }); for (let i = 0; i < N(6); i++) f.part(x, y, z, rnd(-4, 4), rnd(1, 4), rnd(-4, 4), c, .16, .4, 1, 8, 1); },
  furia(f, x, y, z, a, c) { for (let i = 0; i < N(14); i++) { const q = rnd(6.28); f.part(x + S(q) * .5, gy(x, z) + .1, z + K(q) * .5, S(q), rnd(3, 6), K(q), i % 3 ? c : '#ffe27a', .24, .45, 0, -2, 1); } f.ring(x, z, 1.4, c, .25); },
  vidro(f, x, y, z, a, c) { f.pecas(x + S(a) * .6, y, z + K(a) * .6, ['#ffffff', c, '#d8f4ff'], 5, { v: 3.4, s: .11, dx: S(a) * 3, dz: K(a) * 3 }); f.cruz(x + S(a), y, z + K(a), c, .9, .2); },
  avareza(f, x, y, z, a) { for (let i = 0; i < N(8); i++) f.part(x + rnd(-.4, .4), y, z + rnd(-.4, .4), rnd(-2, 2), rnd(3, 5), rnd(-2, 2), i % 2 ? '#ffd45e' : '#fff0a8', .17, .7, 1, 12, .8); },
  sifao(f, x, y, z, a, c) { for (let i = 0; i < N(12); i++) { const d = 1 + i * .22, w = S(i * 1.1) * .4; f.part(x + S(a) * d + K(a) * w, y, z + K(a) * d - S(a) * w, -S(a) * 6, .3, -K(a) * 6, c, .17, .4, 0, 0, .4); } },
  casca(f, x, y, z, a, c) { for (let i = 0; i < N(14); i++) { const q = i / 14 * 6.28; f.part(x + S(q) * .8, gy(x, z) + .2 + (i % 3) * .5, z + K(q) * .8, 0, .7, 0, c, .2, .6, 1, 0, .6); } f.ring(x, z, 1.1, c, .4); },
  colheita(f, x, y, z, a, c) { for (let i = 0; i < N(10); i++) { const q = rnd(6.28), d = rnd(1, 2.2); f.part(x + S(q) * d, gy(x, z) + .1, z + K(q) * d, -S(q) * 1.5, rnd(1, 2.4), -K(q) * 1.5, i % 2 ? c : '#f2ffd0', .19, .8, 2, 0, .8); } },
};
F.runas = function (L, x, y, z, a, only) { const R = typeof L === 'string' ? L.split('.') : L; let i = 0; for (const k of R) if (AC[k] && (!only || only.includes(k))) { const d = i++ * 38; setTimeout(() => AC[k](this, x, y, z, a, RUNES[k].c), d); } };
export const comEfeito = () => Object.keys(AC);
export const LEVES = ['garfo', 'multi', 'perfura', 'brasa', 'geada', 'trovao', 'ventania', 'pressa', 'sangue', 'estouro', 'foco', 'veloz', 'espiral', 'orvalho', 'ticao', 'fagulha', 'peconha', 'prisma', 'final', 'vidro'];
// Círculo de runas sob os pés: uma pedra acesa por runa encaixada
F.selo = function (L, x, z, c, l = .8) { const R = L ? L.split('.') : []; if (!R.length) return; const P = []; R.forEach((k, i) => { const a = i / R.length * 6.28; P.push([a, RUNES[k]?.c || c]); }); this.decal(x, z, 1.7 + R.length * .2, l, 'void main(){vec2 p=(v-.5)*2.;float d=length(p),a=atan(p.y,p.x)+u*1.6;float o=smoothstep(0.,.15,u)*smoothstep(1.,.5,u);float e=smoothstep(.03,.0,abs(d-.93))+smoothstep(.02,.0,abs(d-.74))+smoothstep(.02,.0,abs(d-.835))*step(.5,fract(a*3.8197));gl_FragColor=vec4(c*e*o*1.5,1.);}', c); for (const [a, k] of P) for (let i = 0; i < N(5); i++) this.part(x + S(a) * 1.6, gy(x, z) + .15, z + K(a) * 1.6, 0, rnd(1, 3.4), 0, k, .24, .6, 1, 0, 1, 2); };
// ---------- avisos e golpes dos monstros ----------
const RED = '#ff3b2f', NB = { blending: THREE.NormalBlending };
F.cone = function (x, z, a, L, an, w) { this.decal(x, z, L, w, 'uniform float A,W;void main(){vec2 p=(v-.5)*2.;float d=length(p),q=abs(mod(atan(p.x,-p.y)-A+9.42478,6.28318)-3.14159);if(d>1.||q>W)discard;float e=smoothstep(.95,.98,d)+smoothstep(W-.05/max(d,.1),W,q)*.9+step(d,u)*.36+smoothstep(u-.05,u,d)*step(d,u)*.6+.16;gl_FragColor=vec4(c*e,min(.75,e*.8));}'.replace('atan(p.x,-p.y)', 'atan(p.x,-p.y)'), RED, null, NB).material.uniforms; const q = this.L.at(-1).m.material.uniforms; q.A = { value: a }; q.W = { value: an }; };
F.anel = function (x, z, r0, r1, t) { this.decal(x, z, r1, t, 'uniform float r0;void main(){float d=length(v-.5)*2.;if(d>1.||d<r0)discard;float k=(d-r0)/(1.-r0);float e=smoothstep(.93,.98,d)+smoothstep(r0+.05,r0,d)+step(k,u)*.4+.15;gl_FragColor=vec4(c*e,min(.75,e*.8));}', RED, null, NB); this.L.at(-1).m.material.uniforms.r0 = { value: r0 / r1 }; };
F.eclipse = function (L, r, t) { for (const [x, z] of L) { this.decal(x, z, r, t + .5, 'void main(){vec2 p=(v-.5)*2.;float d=length(p);if(d>1.)discard;float e=smoothstep(.9,.96,d)*1.4+.25+.2*ns(v*6.+t);gl_FragColor=vec4(c*e,.55);}', '#8fe8ff', (u, m, dt) => { if (Math.random() < .5) { const a = rnd(6.28), d = rnd(r); this.part(x + S(a) * d, gy(x, z), z + K(a) * d, 0, rnd(1.5, 3.5), 0, '#bff4ff', .22, .8, 1, 0, .5); } }, NB); this.pillar(x, z, '#8fe8ff', r * .7, 7, t); } };
// Pedra ou bola de fogo jogada em arco, com sombra crescendo embaixo
F.arco = function (x0, z0, x1, z1, t, pr, alt = 1) { const ven = pr === 'veneno', fogo = pr === 'fogo', o = new THREE.Mesh(memo('apd' + (ven ? 'v' : fogo), () => { const k = new Kit(); if (ven) { k.ball(.46, ['#6a3fae', '#c8f07a'], [0, 0, 0]); k.ball(.24, ['#9fe05a', '#f4ffc8'], [.3, .16, .1]); k.ball(.18, ['#9fe05a', '#f4ffc8'], [-.26, .2, -.12]); return k.geo(); } k.gem(.5, fogo ? ['#ff5a1a', '#ffd97a'] : ['#6a5c4a', '#b8a88c'], [0, 0, 0], [1, .85, 1]); k.gem(.34, fogo ? ['#ffb04a', '#fff2b0'] : ['#7a6c58', '#cfc0a4'], [.24, .14, .1]); return k.geo(); }), fogo ? memo('apf', () => new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.5, 1.3, 1.2) })) : memo('apm', () => new THREE.MeshLambertMaterial({ vertexColors: true }))); const y0 = gy(x0, z0) + 1.6 * alt + .8, y1 = gy(x1, z1) + .3, h = 3 + Math.hypot(x1 - x0, z1 - z0) * .22; o.castShadow = true; o.scale.setScalar(.8 + alt * .35); this.live(o, t, (u, m, dt) => { o.position.set(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + S(u * PI) * h, z0 + (z1 - z0) * u); o.rotation.x += dt * 7; o.rotation.z += dt * 4; if (fogo) for (let i = 0; i < 2; i++) this.lasca('fogo', o.position.x, o.position.y, o.position.z, rnd(-1, 1), rnd(1), rnd(-1, 1), 1.7); else if (Math.random() < .5) this.part(o.position.x, o.position.y, o.position.z, 0, 0, 0, '#a8987c', .26, .5, 3, 2, 1); }); };
// Onda que rasga o chão: rochas sobem em fila e descem
F.onda = function (x, z, a, L, W, el) { if (el === 'raiz') { const n = Math.ceil(L / 1.5); for (let i = 0; i < n; i++) setTimeout(() => { const d = 1 + i * 1.5; this.raizes(x + S(a) * d, z + K(a) * d, W * .9, 3); }, i * 38); return; } const n = Math.ceil(L / 1.15), fogo = el === 'fogo'; for (let i = 0; i < n; i++) setTimeout(() => { const d = 1 + i * 1.15, X = x + S(a) * d, Z = z + K(a) * d; this.espinhos(X, Z, W * .8, 3, fogo ? '#ff8a34' : '#a8987c', .55); this.pecas(X, gy(X, Z) + .2, Z, fogo ? ['#ff8a34', '#5a2a20'] : PAL.pedra, 3, { v: 2.6, s: .2, up: 6 }); this.burst(X, gy(X, Z) + .2, Z, fogo ? PAL.fogo : ['#cdbb95', '#a8926a'], N(6), { v: 3, s: .42, k: fogo ? 0 : 3, g: fogo ? -2 : 3, l: .5 }); }, i * 34); };
F.sopro = function (get, el, L, an, s) { const o = new THREE.Object3D(); this.live(o, s, (u, m, dt) => { const g = get(); if (!g) return; const n = N(9) * Math.min(2, dt * 60); for (let i = 0; i < n; i++) { const q = g.a + rnd(-an, an) * .9, v = L / .55 * rnd(.7, 1.1), X = g.x + S(g.a) * g.r, Z = g.z + K(g.a) * g.r, Y = gy(X, Z) + g.h; const P = pal(el); if (el === 'bala') { if (i % 3) continue; this.part(X, Y - g.h * .35, Z, S(q) * v * 1.5, rnd(-.6, .2), K(q) * v * 1.5, P[Math.random() * 3 | 0], rnd(.24, .4), .4, 1, 0, .4, 2); continue; } this.part(X, Y, Z, S(q) * v, rnd(-1.4, .6), K(q) * v, P[Math.random() * 3 | 0], rnd(.4, .95), .55, el === 'gelo' && i % 3 === 0 ? 2 : 0, el === 'fogo' || el === 'vapor' ? -2 : 1, 1.3); } }); };
// Alma, pena, fumaça: sombra que surge ou some
F.fumaca = function (x, z, c = PAL.sombra, r = 1) { const y = gy(x, z); for (let i = 0; i < N(26); i++) { const a = rnd(6.28), d = rnd(r); this.part(x + S(a) * d, y + rnd(1.8 * r), z + K(a) * d, K(a) * 2.4, rnd(.6, 2.4), -S(a) * 2.4, c[Math.random() * c.length | 0], rnd(.4, .9) * r, rnd(.5, 1), 3, -1.2, 1.4); } this.ring(x, z, 1.8 * r, c[1], .4); };
export const FXM = {
  nova(f, x, z, el) { const P = pal(el); f.boom(x, z, 3.2, P); if (el === 'gelo') f.espinhos(x, z, 2.6, 14); f.marca(x, z, 3, el); return 'boom'; },
  raio(f, x, z) { const y = gy(x, z); for (let i = 0; i < 2; i++) f.bolt([x + rnd(-1, 1), y + 13, z + rnd(-1, 1)], [x, y, z], '#d2a8ff'); f.flash(x, y + .5, z, '#e8d0ff', 4, .2); f.ring(x, z, 2.2, '#c59bff', .35); f.marca(x, z, 1.8, 'raio', 1.4); f.shake = Math.max(f.shake, .3); f.riscos(x, y + .3, z, ['#d2a8ff', '#ffffff'], N(14), 10, .6); f.treme(x, y + .5, z, .5, 5); return 'raio'; },
  soco(f, x, z, r = 2) { f.crack(x, z, r); f.ring(x, z, r * 1.5, '#ffe9c0', .35); f.pecas(x, gy(x, z) + .1, z, PAL.pedra, 12, { v: 4 + r, s: .2 + r * .04, up: 6 + r }); f.burst(x, gy(x, z) + .2, z, ['#cdbb95', '#a8926a'], N(14), { v: 4 + r, s: .6, k: 3, g: 2, up: .4 }); f.shake = Math.max(f.shake, .35 + r * .12); f.riscos(x, gy(x, z) + .3, z, ['#ffc86a', '#fff2c0'], N(12), 7 + r * 1.5, .6); f.treme(x, gy(x, z) + .3, z, Math.min(1, r / 4), r * 2.2); return 'slam'; },
  pilar(f, x, z, el = 'fogo') { const P = pal(el); f.pillar(x, z, P[1], 1.3, 9, .7); f.burst(x, gy(x, z) + .3, z, P, N(22), { v: 5, up: 2.4, s: .5, g: el === 'fogo' ? -2 : 6 }); f.marca(x, z, 1.9, el, 2); f.shake = Math.max(f.shake, .2); return el === 'gelo' ? 'ice' : 'fire'; },
  pedra(f, x, z, r = 2) { return FXM.soco(f, x, z, +r || 2); },
  anelao(f, x, z, r = 8) { f.ring(x, z, r, '#ffe0a0', .7); f.ring(x, z, r * .7, '#ffb04a', .55); f.treme(x, gy(x, z) + .3, z, 1, r * 1.5); f.shake = Math.max(f.shake, .9); for (let i = 0; i < N(26); i++) { const a = i / 26 * 6.28; f.part(x + S(a), gy(x, z) + .2, z + K(a), S(a) * r * 2.2, 1.4, K(a) * r * 2.2, '#cdbb95', .7, .6, 3, 1, 1.6); } return 'slam'; },
  invoca(f, x, z) { f.fumaca(x, z); f.sigil(x, z, 1.8, '#9a5cff', .9); return 'sombra'; }, some(f, x, z) { f.fumaca(x, z, PAL.sombra, 1.3); return 'sombra'; },
  eclipse(f, x, z) { f.ring(x, z, 26, '#9a5cff', 1.1); f.pillar(x, z, '#c59bff', 5, 24, 1.4); f.shake = 1.4; for (let i = 0; i < N(70); i++) { const a = rnd(6.28), d = rnd(18); f.part(x + S(a) * d, gy(x, z) + rnd(3), z + K(a) * d, S(a) * 6, rnd(3, 9), K(a) * 6, i % 2 ? '#9a5cff' : '#e6d0ff', .5, 1.4, 0, 1, .8); } return 'ult'; },
};
// Morte com peso: pedaços voam na direção do último golpe
F.queda = function (x, z, cols, r, kx, kz, rk) { const y = gy(x, z) + r * .7, l = Math.hypot(kx, kz), k = Math.min(1, l / 12) * 6 / (l || 1); this.pecas(x, y, z, cols, 7 + r * 7, { v: 3 + r * 1.6, s: .16 + r * .13, dx: kx * k, dz: kz * k, up: 6 }); if (rk) { const c = rk > 1 ? '#ff9a3c' : '#ffe27a'; this.pillar(x, z, c, 1, 9, .9); this.ring(x, z, 3.4, c, .6); this.burst(x, y, z, [c, '#fff'], N(24), { v: 7, k: 1, s: .4, g: 3, l: 1 }); } };
// Poeira de passo, conforme o chão
F.passo = function (x, z, chao, k = 1) { const c = { neve: ['#ffffff', '#dcecff'], areia: ['#f0d49a', '#d9b070'], agua: ['#d8f4ff', '#8fd4f0'], cinza: ['#8a7a7c', '#5a4a50'], grama: ['#c9b98f', '#9fc46a'], pedra: ['#d6ccb8', '#b8ab94'] }[chao] || ['#d8c8a2']; for (let i = 0; i < N(3 * k); i++) this.part(x + rnd(-.15, .15), gy(x, z) + .06, z + rnd(-.15, .15), rnd(-.9, .9), rnd(.5, chao === 'agua' ? 2.6 : 1.3), rnd(-.9, .9), c[i % c.length], rnd(.14, .28) * k, .5, chao === 'agua' ? 1 : 3, chao === 'agua' ? 9 : 1.4, 2); };
// Luzinhas de experiência: sobem do monstro e correm até o herói
F.orbes = function (x, z, get, n) { for (let i = 0; i < Math.min(14, n); i++) { const a = rnd(6.28), o = new THREE.Object3D(), p = [x, gy(x, z) + .5, z], v = [S(a) * rnd(2, 5), rnd(4, 7), K(a) * rnd(2, 5)]; o.fim = 0; this.live(o, 1.3 + rnd(.4), (u, m, dt) => { const h = get(); if (!h || o.fim || !dt) return; const k = Math.max(0, u - .22) * 95, dx = h.x - p[0], dy = h.y + .9 - p[1], dz = h.z - p[2], d = Math.hypot(dx, dy, dz) || 1; v[1] -= (u < .25 ? 14 : 0) * dt; for (const [j, q] of [[0, dx], [1, dy], [2, dz]]) { v[j] += q / d * k * dt; v[j] *= Math.exp(-dt * (u < .25 ? 1 : 4)); p[j] += v[j] * dt; } if (u > .3 && d < .7) { o.fim = 1; this.flash(p[0], p[1], p[2], '#8fe8ff', .5, .12); return; } this.part(p[0], p[1], p[2], 0, 0, 0, i % 3 ? '#8fe8ff' : '#fff2b0', .2, .22, 1, 0, 0, 2); }); } };
// Projéteis dos monstros usam os desenhos que já existem, na cor certa
const shot0 = F.shot, PJ = { flecha: ['fl', 'fis'], sombra: ['orb', 'raio'], veneno: ['orb', 'veneno'], lamina: ['lanca', 'raio'], pedra: ['caco', 'fis'], faisca: ['orb', 'faisca'] };
F.shot = function (i, k, x, z, a, sp, l, el, sc) { const q = PJ[k]; const res=q ? shot0.call(this, i, q[0], x, z, a, sp, l, q[1], (sc || 1) * (k === 'sombra' ? 1.7 : k === 'veneno' ? 1.4 : k === 'pedra' ? 1.6 : 1)) : shot0.call(this, i, k, x, z, a, sp, l, el, sc);
 const tiro=this.pr.get(i);
 if(tiro&&['fl','orb','lanca','bala','flecha','faisca','orbe','sombra','lamina'].includes(k)){
   const original=tiro.trail,cores=pal(el||q?.[1]||(k==='bala'?'bala':'fis'));
   let atraso=0;
   tiro.trail=(p,dt)=>{
     original(p,dt);atraso+=dt;
     if(atraso<(LITE?.096:.055))return;
     atraso=0;const lado=rnd(-1,1),forca=lado*1.45;
     this.part(p.x,p.y,p.z,K(p.a)*forca,rnd(.18,1.1),-S(p.a)*forca,cores[1],.115,.23,1,2,1.1,1.9);
   };
 }
 return res; };
