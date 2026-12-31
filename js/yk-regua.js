// Cópia feita por treino-vfx/leva-ao-jogo.mjs. Mudar no treino, não aqui.
// Régua VFX: as peças de desenho que formam as skills do treino. Só three.js, sem imagem nenhuma.
// Direção "a" igual à do jogo: (sin a, 0, cos a). Tudo passa por live(), como em js/fx.js.
import * as T from 'three';

export const TAU = Math.PI * 2, S = Math.sin, K = Math.cos;
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, mix = (a, b, k) => a + (b - a) * k;
export const sai = u => 1 - (1 - cl(u)) ** 4, entra = u => cl(u) ** 3, faixaT = (a, b, x) => cl((x - a) / (b - a)), suave = u => { u = cl(u); return u * u * (3 - 2 * u); };
export const passa = u => { u = cl(u) - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; }; // passa do ponto e volta
export const V = (x, y, z) => new T.Vector3(x, y, z);
const UP = V(0, 1, 0);

// Cinco tons por elemento: tinta (silhueta), fundo, corpo, claro e a fumaça que ele ilumina
export const TOM = {
  lua: { t: '#0d0630', f: '#3a16c8', c: '#8a55ff', l: '#8fe9ff', s: '#6d6a86' },
  astro: { t: '#0a1040', f: '#2b2fe0', c: '#3f9bff', l: '#9df4ff', s: '#6d7090' },
  sombra: { t: '#0b0726', f: '#3f0fc0', c: '#a02dff', l: '#f08cff', s: '#5c5474' },
  raio: { t: '#071a4a', f: '#1246e8', c: '#22a4ff', l: '#a6f6ff', s: '#8b7f86' },
  vazio: { t: '#07041f', f: '#2c12a0', c: '#7b35f2', l: '#6fd8ff', s: '#4a4270' },
  estrela: { t: '#4a1050', f: '#d02a94', c: '#ff6cc0', l: '#ffd0ee', s: '#8a7a9c' },
  fogo: { t: '#4a0a14', f: '#d8260c', c: '#ff6414', l: '#ffd034', s: '#5a3f48' },
  agua: { t: '#0a2a7c', f: '#1a5fd8', c: '#35aef2', l: '#a4ecff', s: '#7f9ab8' },
  cristal: { t: '#2a2a66', f: '#7a86ff', c: '#b9ccff', l: '#ffffff', s: '#74728c' },
  veneno: { t: '#04201c', f: '#0a6a4a', c: '#3ed840', l: '#d8ff4a', s: '#3c5c50' },
  limo: { t: '#0c5a4c', f: '#1c9a5c', c: '#74dc38', l: '#e4ff62', s: '#3c5c50' },
  poeira: { t: '#626a8c', f: '#868fb0', c: '#a9b2cc', l: '#e0e6f4', s: '#8d8aa2' },
};

const LIB = `varying vec2 v;varying vec3 vP;uniform float u,t,sd,px;uniform vec3 cT,cF,cC,cL;const vec3 BR=vec3(2.1,2.,1.95);
float h(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;n^=n>>15;return float(n)/4294967295.;}
float ns(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.6+ns(p*2.03+7.1)*.28+ns(p*4.1+3.3)*.12;}
float K(float e,float x){float w=min(fwidth(x)*.8,.25)+1e-4;return smoothstep(e-w,e+w,x);}
float pt(float g){vec2 q=mat2(.8,-.6,.6,.8)*gl_FragCoord.xy/px;q=fract(q)-.5;return 1.-smoothstep(-.08,.08,length(q)-g*.72);}
`;
const VERT = 'varying vec2 v;varying vec3 vP;void main(){v=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';

// A fumaça chega um pouco para perto da câmera só na profundidade: assim o chão não corta a base dela em linha reta
const VERTF = VERT.replace(/}$/, 'vec4 m=modelViewMatrix*vec4(position,1.);vec4 c=projectionMatrix*vec4(m.xy,m.z+2.4,1.);gl_Position.z=c.z/c.w*gl_Position.w;}');

export const FRAG = {
  // Lua: por fora uma curva limpa e branca; por dentro rasgada, com línguas de tinta. x cauda->cabeça, y dentro->fora
  lamina: `uniform float cab,cau,larg,ero;void main(){float q=floor(t*14.),x=v.x,L=max(cab-cau,.001),k=(x-cau)/L;if(k<=0.||k>=1.)discard;
    float rg=ns(vec2(k*7.+sd,q*.37))*.6+ns(vec2(k*19.-sd,q*.7))*.4;
    float W=larg*2.04*pow(k,.8)*pow(1.-k,.5)*1.12*(1.-rg*.75*smoothstep(.78,.1,k));float d=(1.-v.y)/max(W,.0005);
    vec2 g=vec2(x*5.5-sd,v.y*3.);float n=fb(g+vec2(q*.05,0.)),A=1.-K(1.,d);
    A*=K(ero,n*.72+k*.3+.02+(1.-min(d,1.))*.16);
    float f=k+(n-.5)*.5;vec3 o=cT;o=mix(o,cF*1.1,K(.24,f));o=mix(o,cC*1.12,K(.44,f));
    float gr=smoothstep(.42,.86,k+(.5-d)*.2);o=mix(o,mix(cC*1.15,cL*1.25,clamp(gr*.8+pt(gr)*.3,0.,1.)),K(.5,f));
    float li=ns(vec2(k*5.-sd*2.,d*1.7+sd));o=mix(o,cT,K(.6+.34*smoothstep(.35,.95,k),li)*K(.2,d));
    o=mix(o,cF*1.3,K(.9,d)*step(.12,k));
    float bd=.07+.3*smoothstep(.55,.98,k)+.1*ns(vec2(k*9.,sd))*k;o=mix(BR,o,K(bd,d));
    o=mix(o,BR,K(.93,k-abs(d-.4)*.05));gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Fita afinada nas duas pontas; claro=1 vira luz branca com beira colorida, claro=0 vira tinta com reflexo
  fita: `uniform float cab,cau,claro,ero,rasgo,fio,afia;void main(){float q=floor(t*14.),x=v.x,L=max(cab-cau,.001),k=(x-cau)/L;if(k<=0.||k>=1.)discard;
    float y=(v.y-.5)*2.,W=pow(k,.6)*pow(1.-k,afia)*(1.55+afia);W=min(W,1.);float r=ns(vec2(k*8.+sd,y>0.?q*.4:q*.4+9.))*.6+ns(vec2(k*21.,sd+q*.6+(y>0.?3.:0.)))*.4;
    W*=1.-rasgo*r*smoothstep(.95,.2,k);float d=abs(y)/max(W,.0005),n=fb(vec2(x*6.-t*1.5+sd,v.y*2.6));float A=(1.-K(1.,d))*K(ero,n*.8+k*.25+.02);
    vec3 a=mix(cT,cF*.9,K(.56,n+y*.22));a=mix(a,cC*1.2,K(.7,n+y*.34));a=mix(a,cL*mix(1.,1.6,fio),K(mix(.55,.8,fio),y/max(W,.01)+(n-.5)*mix(1.1,.4,fio))*step(.2,k));
    vec3 b=mix(BR,cL*1.35,K(.5,d+(n-.5)*.7));b=mix(b,cC*1.3,K(.74,d+(n-.5)*.5));b=mix(b,cF*1.2,K(.3,(1.-k)+(n-.5)*.5-.38));
    gl_FragColor=vec4(mix(a,b,claro),A);if(A<.02)discard;}`,
  // Feixe: miolo branco com veios rasgados, beira viva e ponta redonda. v.x*comp em metros
  feixe: `uniform float comp,meia,ab,cab;void main(){float q=floor(t*18.),X=v.x*comp,Y=(v.y-.5)*2.*meia*1.6,w=meia*ab;
    w*=.9+.1*ns(vec2(X*1.3-t*26.,sd))+.06*sin(X*2.-t*40.);w*=smoothstep(-.3,1.1,X)*.55+.45;float E=cab*comp-w;
    float d=X>E?length(vec2(X-E,Y)):X<w*.8?length(vec2((X-w*.8)*1.25,Y)):abs(Y);d/=max(w,.001);
    float ra=ns(vec2(X*.55-t*13.,Y*2.4+sd)),rb=ns(vec2(X*.9-t*19.,Y*4.-sd));float A=1.-K(1.+.16*ra*(1.-ab),d);
    vec3 o=mix(cC*1.5,cF*1.35,K(.9,d+(ra-.5)*.12));o=mix(cL*1.6,o,K(.78,d+(rb-.5)*.16));o=mix(BR*1.05,o,K(.66,d+(ra-.5)*.2));
    float ve=K(.69,ra*.7+rb*.42)*(1.-K(.72,d));o=mix(o,cL*1.25,ve);o=mix(o,cC*1.35,K(.8,ra*.7+rb*.42)*(1.-K(.62,d)));
    gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Chama rasgada: manchas com buracos, quatro tons secos, corre para a frente. Serve de fogo, sombra ou veneno
  chama: `uniform float comp,cab,cau,ero,boca,vel,furo;void main(){float x=v.x,y=(v.y-.5)*2.;vec2 p=vec2(x*comp*.62-t*vel,y*1.55+sd);
    vec2 w=vec2(ns(p*1.1+3.),ns(p*1.1+11.))-.5;float n=fb(p*vec2(1.25,1.7)+w*1.2),n2=ns(p*vec2(2.1,3.1)+w*1.3+20.);
    float e=mix(boca,1.,pow(x,.72)),m=1.-abs(y+.12*sin(x*7.-t*9.)*x)/e;float fr=smoothstep(cab,cab-.3,x)*smoothstep(cau-.02,cau+.2,x+.04);
    float f=m*.95+.1+(n-.5)*(1.1+x*1.5)+(n2-.5)*.5*x-ero-x*x*.3-(1.-fr)*1.3;f-=smoothstep(.6,.74,n2)*furo*smoothstep(.15,.6,x)*.75;f-=smoothstep(.62,.98,x+(n-.5)*.3)*1.5+smoothstep(.72,1.,abs(y))*1.4;
    float A=K(.12,f);vec3 o=mix(cF*1.05,cC*1.3,K(.27,f));o=mix(o,cL*1.45,K(.56,f+(n2-.5)*.3));o=mix(o,BR,K(.86-.1*(1.-x),f+(n2-.5)*.34));
    o=mix(mix(cT,cF,.55),o,K(.17,f));gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Bola de energia
  orbe: `uniform float ab,buraco;void main(){vec2 p=(v-.5)*2.;float r=length(p)/max(ab,.001),q=t*2.2;float a=r*2.4-q;vec2 g=mat2(cos(a),-sin(a),sin(a),cos(a))*p*2.1/max(ab,.001);
    float n=fb(g+sd),n2=ns(g*2.2-sd),R=.82+(n-.5)*.22;float A=1.-K(R,r);vec3 o=mix(cF*1.2,cT,K(.6,n));o=mix(o,cC*1.4,K(.5,n2*.6+n*.5));
    o=mix(o,cL*1.4,K(.62,n*.7+(1.-r)*.45));float mi=length(p/max(ab,.001)-vec2(-.12,-.1))+(n2-.5)*.26;o=mix(BR*1.15,o,K(.38,mi));
    if(buraco>.5){o=mix(cT*.35,cT*.6,K(.5,n));o=mix(o,BR,K(.7,r+(n2-.5)*.07));o=mix(o,cC*1.6,K(.8,r+(n-.5)*.1));}
    o=mix(o,cC*1.5,K(R-.09,r)*(1.-buraco));gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Redemoinho no plano: braços em espiral, rasgados como fogo
  vortice: `uniform float ab,gira,ero,bracos;void main(){vec2 p=(v-.5)*2.;float r=length(p)/max(ab,.001);if(r>1.||r<.02)discard;float lr=log(r+.02);
    float a=atan(p.y,p.x)+lr*2.1+gira;vec2 c=vec2(cos(a),sin(a));float n=fb(c*2.6+lr*1.1+sd),n2=ns(c*7.+lr*2.3-sd);
    float br=.5+.5*cos(a*bracos),f=br*.62+n*.62+(n2-.5)*.34-r*.72-ero+.02;f*=smoothstep(1.,.82,r);
    float A=K(.2,f);vec3 o=mix(cT,cF,K(.3,f));o=mix(o,cC*1.25,K(.48,f+(n2-.5)*.2));o=mix(o,cL*1.5,K(.72,f+(.45-r)*.3));o=mix(o,BR,K(.94,f+(.4-r)*.55));
    gl_FragColor=vec4(o,A*.97);if(A<.01)discard;}`,
  // Coroa rasgada que sobe do chão: pontas desiguais, escorridos verticais, espuma na beira
  coroa: `uniform float alt,ero,pontas,espuma;void main(){float q=floor(t*12.),X=v.x*6.28318;vec2 c=vec2(cos(X),sin(X));
    float a=ns(c*pontas*.5+sd),b=ns(c*pontas+sd*2.),z=ns(c*pontas*2.3-sd);float e=(.2+.8*pow(a*.55+b*.6,1.9)+z*.1*a)*alt;float y=v.y,d=y/max(e,.001);
    float s=ns(vec2(dot(c,vec2(9.,5.))+c.x*c.y*8.,y*1.6-t*1.4)+sd),s2=ns(c*pontas*2.8+vec2(0.,y*2.2-t*2.));float A=(1.-K(1.,d))*K(ero,s*.6+s2*.45+.03);
    vec3 o=mix(cF*1.05,cC*1.15,K(.42,s*.55+d*.5));o=mix(o,cL*1.2,K(.72,s2*.65+d*.42));o=mix(o,BR*.85,K(.97-espuma*.32,d+(s2-.5)*.45));
    o=mix(o,cT,K(.62,s)*(1.-K(.5,d)));if(!gl_FrontFacing)o=mix(o,cT,.45);gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Estrela de impacto torta: poucas pontas longas, muitas curtas, com miolo que abre
  estouro: `uniform float ab,n,esti;void main(){vec2 p=(v-.5)*2.;p.x/=esti;float r=length(p),a=(atan(p.y,p.x)/6.28318+.5)*n,k=floor(a),f=fract(a);float l=h(vec2(k,sd)),tor=.25+.5*h(vec2(k+3.,sd));
    float w=f<tor?f/tor:(1.-f)/(1.-tor);float e=(.13+.87*pow(w,1.7)*(l>.68?1.:.2+.4*l))*ab;float A=(1.-K(1.,r/max(e,.001)))*smoothstep(-.04,.0,r-u*u*.75*e);
    float d=r/max(e,.001);vec3 o=mix(cC*1.5,cF*1.1,K(.84,d));o=mix(cL*1.6,o,K(.68,d));o=mix(BR*1.1,o,K(.52,d));gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Brilho de quatro pontas
  brilho: `uniform float ab;void main(){vec2 p=abs(v-.5)*2.;float a=pow(p.x,.38)+pow(p.y,.38);float A=1.-K(ab,a);vec3 o=mix(BR*1.2,cL*1.5,K(ab*.88,a));gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Fumaça de desenho: nove bolas, cada uma com lua clara em cima e sombra embaixo; some mordida por círculos
  fumo: `uniform vec3 b[9];uniform vec3 cS,cM,cR;uniform vec2 luz,Ld;uniform vec3 Lc,Am;uniform float mo;void main(){vec2 p=(v-.5)*2.;float A=0.;vec3 o=cM;
    for(int i=0;i<9;i++){vec3 B=b[i];float r=B.z*(1.-mo*.35);vec2 d=p-B.xy*(1.+mo*.25);float l=length(d);float a=1.-K(r,l);if(a<=0.)continue;
      float al=dot(B.xy,luz);vec3 b0=mix(cS,cM,smoothstep(-.42,.02,al)),c=mix(b0,mix(cM,cR,.42),K(r*.86,length(d+luz*r*.5))*step(-.3,al));c=mix(c,cS,K(r*1.04,length(d-luz*r*.4))*.75);c=mix(c,cR,K(r,length(d+luz*r*.13))*step(.12,al));c*=Am;c+=Lc*(cM+.12)*(.35+1.5*K(.12,dot((d/r)*.75+B.xy*.6,Ld)));o=mix(o,c,a);A=max(A,a);}
    for(int i=0;i<7;i++){vec3 B=b[i];float r=mo*mo*(.42+.6*h(vec2(float(i),sd)));A*=K(r,length(p-B.xy*1.15+vec2(h(vec2(sd,float(i)))-.5,h(vec2(float(i)+5.,sd))-.5)*.3));}
    gl_FragColor=vec4(o,A);if(A<.01)discard;}`,
  // Chão: clarão em degraus, rachaduras em quina e poeira riscada
  clarao: `uniform float ab;void main(){vec2 p=(v-.5)*2.;float r=length(p)+(ns(normalize(p+1e-4)*4.+sd)-.5)*.16;float f=(1.-r/max(ab,.001));float a=K(.02,f)*.16+K(.32,f)*.2+K(.62,f)*.28;gl_FragColor=vec4(cC*1.2*a*(1.-u)*1.3,1.);}`,
  trinca: `uniform float ab,frio;void main(){vec2 p=(v-.5)*2.;float r=length(p),s=0.;for(int i=0;i<9;i++){float f=float(i),a=f*.698+h(vec2(f,sd))*.5,L=(.45+.55*h(vec2(f+9.,sd)))*ab;vec2 d=vec2(cos(a),sin(a));float x=dot(p,d),y=dot(p,vec2(-d.y,d.x));
      float g=x*7.+f*3.,z=(abs(fract(g)-.5)-.25)*.16*smoothstep(0.,.25,x)*(h(vec2(floor(g),f))-.2);float w=.03*(1.-x/L)*step(0.,x)*step(x,L);if(w>.0015)s=max(s,1.-smoothstep(.75,1.15,abs(y-z)/w));
      float g2=(x-L*.45)*.9;float w2=.016*(1.-(x-L*.45)/(L*.4))*step(L*.45,x)*step(x,L*.85);if(w2>.0015)s=max(s,1.-smoothstep(.75,1.15,abs(y-g2-z)/w2));}
    vec3 o=mix(mix(BR,cC*1.6,smoothstep(0.,.35,frio)),cT*.7,smoothstep(.3,1.,frio));gl_FragColor=vec4(o,s*(1.-smoothstep(.8,1.,u)));if(s<.01)discard;}`,
  halo: `uniform float ab;void main(){float r=length(v-.5)*2.;float a=pow(max(0.,1.-r),2.2);gl_FragColor=vec4(cC*a*ab,1.);}`,
  escuro: `uniform float ab;void main(){float r=length((v-.5)*vec2(1.,.8))*1.5;gl_FragColor=vec4(cT*.35,ab*(1.-smoothstep(.25,1.,r)*.35));}`,
};

const MEMO = new Map(), memo = (k, f) => { if (!MEMO.has(k)) MEMO.set(k, f()); return MEMO.get(k); };
const PL = () => memo('pl', () => new T.PlaneGeometry(1, 1)), PLX = () => memo('plx', () => new T.PlaneGeometry(1, 1).translate(.5, 0, 0));

export class Regua {
  constructor(sc, cam) {
    this.sc = sc; this.cam = cam; this.L = []; this.t = 0; this.Q = []; this.px = 6; this.pausa = 0; this.tremor = V(0, 0, 0); this.gy = () => 0; // altura do chão: 0 no palco liso, relevo de verdade no mapa
    // lascas: riscos em forma de losango que apontam para onde voam. É a "partícula" da régua
    const n = this.nl = 420, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, .15, .5, 0, .15, -.5, 0, .5, 0, 0], 3)); g.setIndex([0, 2, 1, 1, 2, 3]);
    this.lm = new T.InstancedMesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false }), n); this.lm.frustumCulled = false; this.lm.renderOrder = 12; this.ld = Array.from({ length: n }, () => ({ l: 0 })); this.li = 0;
    for (let i = 0; i < n; i++) { this.lm.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); this.lm.setColorAt(i, new T.Color(1, 1, 1)); } sc.add(this.lm);
  }
  // ---- motor ----
  live(m, l, f) { this.sc.add(m); this.L.push({ m, l, t: 0, f }); f(0, m, 0, 0); return m; }
  depois(s, f) { this.Q.push([this.t + s, f]); }
  limpa() { for (const e of this.L) this.solta(e.m); this.L = []; this.Q = []; for (const d of this.ld) d.l = 0; this.pausa = 0; this.tremor.set(0, 0, 0); }
  solta(m) { this.sc.remove(m); m.traverse(o => { if (o.geometry?.tmp) o.geometry.dispose(); if (o.material && !o.userData.fixo) o.material.dispose?.(); }); }
  tick(dt) {
    if (this.pausa > 0) { this.pausa -= dt; dt *= .06; } // o quadro que segura o golpe
    this.t += dt; const Q = this.Q.filter(q => q[0] <= this.t); this.Q = this.Q.filter(q => q[0] > this.t); Q.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
    for (const e of [...this.L]) { e.t += dt; const u = Math.min(1, e.t / e.l); e.f(u, e.m, dt, e.t); if (u >= 1) { this.solta(e.m); this.L.splice(this.L.indexOf(e), 1); } }
    const tq = this.t; for (const e of this.L) e.m.traverse(o => { if (o.material?.uniforms?.t) { o.material.uniforms.t.value = tq; if (o.material.uniforms.px) o.material.uniforms.px.value = this.px; } });
    this.tremor.multiplyScalar(Math.exp(-dt * 13)); this.lascasTick(dt); return dt;
  }
  mat(k, tom, un = {}, o = {}) {
    const c = typeof tom === 'string' ? TOM[tom] : tom, C = q => ({ value: new T.Color(q) });
    return new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: VERT, fragmentShader: LIB + FRAG[k], uniforms: { u: { value: 0 }, t: { value: this.t }, sd: { value: rnd(40) }, px: { value: this.px }, cT: C(c.t), cF: C(c.f), cC: C(c.c), cL: C(c.l), ...Object.fromEntries(Object.entries(un).map(([a, b]) => [a, { value: b }])) }, ...o });
  }
  treme(a, f = .3) { this.tremor.add(V(S(a) * f, f * .5, K(a) * f)); }
  segura(s = .07) { this.pausa = Math.max(this.pausa, s); }
  // ---- fitas em 3D: f(s) devolve [dentro, fora] ----
  tiraG(f, n = 72) {
    const p = [], uv = [], I = []; for (let i = 0; i <= n; i++) { const s = i / n, [a, b] = f(s); p.push(a.x, a.y, a.z, b.x, b.y, b.z); uv.push(s, 0, s, 1); if (i < n) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.tmp = 1; return g;
  }
  // Corte em lua. o: centro c, direção a, raio r, de/ate (ângulos no plano), inc (tomba o plano), ex (achata), larg, avanca (m/s)
  lua(o) {
    const { c, a, r, de, ate, tom = 'lua', l = .5, larg = .5, inc = 0, ex = 1, av = 0, giro = .1, abre = .22, fim = .5, ord = 8 } = o, D = V(S(a), 0, K(a)), X = D.clone().cross(UP), N = UP.clone().applyAxisAngle(D, inc), g = this.tiraG(s => { const q = de + (ate - de) * s, R = r * (1 + giro * (s - .5)), P = k => D.clone().multiplyScalar(K(q) * R * ex * k).addScaledVector(N, S(q) * R * k); return [P(1 - .62), P(1)]; }, 96);
    const m = this.mat('lamina', tom, { cab: 0, cau: 0, larg: larg / .62, ero: 0 }), M = new T.Mesh(g, m), U = m.uniforms; M.renderOrder = ord; M.frustumCulled = false; M.position.copy(c);
    return this.live(M, l, (u, q, dt, tt) => { U.cab.value = .02 + sai(u / abre) * .98; U.cau.value = suave((u - .25) / .75) * .55; U.larg.value = larg / .62 * (1 - .55 * suave((u - fim) / (1 - fim))); U.ero.value = suave((u - fim) / (1 - fim)) * 1.12; M.position.copy(c).addScaledVector(D, av * tt * (1 - u * .4)); const e = 1 + u * .1; M.scale.setScalar(e); });
  }
  // Fita livre por uma curva de pontos; w largura; n lado (vetor) ou null para virar para a câmera
  fita(P, o = {}) {
    const { w = .3, tom = 'poeira', l = .6, claro = 0, rasgo = .6, abre = .35, fim = .5, lado = null, ord = 7, prof = 0, cauda = .7, f = null, fio = tom === 'poeira' ? 0 : 1, afia = tom === 'poeira' ? .85 : .5 } = o, cv = Array.isArray(P) ? new T.CatmullRomCurve3(P) : P, eye = this.cam.position;
    const g = this.tiraG(s => { const p = cv.getPoint(s), d = cv.getTangent(s), e = lado ? (typeof lado === 'function' ? lado(s, p, d) : lado.clone()) : d.clone().cross(eye.clone().sub(p)).normalize(); const W = typeof w === 'function' ? w(s) : w; return [p.clone().addScaledVector(e, -W), p.clone().addScaledVector(e, W)]; }, 80);
    const m = this.mat('fita', tom, { cab: 0, cau: 0, claro, ero: 0, rasgo, fio, afia }, { depthWrite: !!prof }), M = new T.Mesh(g, m), U = m.uniforms; M.renderOrder = ord; M.frustumCulled = false;
    return this.live(M, l, (u, q, dt, tt) => { U.cab.value = .02 + sai(u / abre) * .98; U.cau.value = suave((u - .2) / .8) * cauda; U.ero.value = suave((u - fim) / (1 - fim)) * 1.1; f && f(u, M, dt, tt); });
  }
  // Fumaça baixa que varre o chão com ponta afiada, como nas referências
  varre(x, z, a, L, alt, o = {}) {
    const D = V(S(a), 0, K(a)), X = V(K(a), 0, -S(a)), gf = this.gy(x + S(a) * L, z + K(a) * L) - this.gy(x, z), b = o.curva ?? rnd(-.35, .35), P = V(x, this.gy(x, z) + .05, z), q = [[0, .02], [.3, .1], [.62, .34], [.86, .75], [1, 1]].map(([s, y], i) => P.clone().addScaledVector(D, L * s * (1 - .12 * (i === 4))).addScaledVector(X, L * b * s * s).add(V(0, alt * y + gf * s, 0)));
    return this.fita(q, { w: s => (o.w ?? Math.min(.34, alt * .26 + .06)) * (1.25 - .7 * s), tom: o.tom || 'poeira', l: o.l || .55, rasgo: .85, abre: .3, fim: .35, ord: o.ord ?? 6, cauda: .85 });
  }
  // Raio fininho em quina: grosso nas dobras, afiado nas pontas, três desenhos que se alternam
  fio(ger, o = {}) {
    const { w = .07, tom = 'lua', l = .35, fps = 14, ord = 11, some = .55, beira = 2.1 } = o, G = new T.Group(), c = TOM[tom], ma = new T.MeshBasicMaterial({ color: new T.Color(c.c).multiplyScalar(1.5), side: T.DoubleSide, transparent: true, depthWrite: false }), mb = new T.MeshBasicMaterial({ color: new T.Color(2.3, 2.25, 2.3), side: T.DoubleSide, transparent: true, depthWrite: false }), A = new T.Mesh(new T.BufferGeometry(), ma), B = new T.Mesh(new T.BufferGeometry(), mb);
    A.renderOrder = ord; B.renderOrder = ord + 1; A.frustumCulled = B.frustumCulled = false; G.add(A, B); let q0 = -1;
    const faz = (Ls, k) => { const p = [], I = []; for (const [P, W] of Ls) { const n = P.length, b = p.length / 3; for (let i = 0; i < n; i++) { const d = P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]), e = d.cross(this.cam.position.clone().sub(P[i])).normalize(), r = W[i] * k; p.push(P[i].x + e.x * r, P[i].y + e.y * r, P[i].z + e.z * r, P[i].x - e.x * r, P[i].y - e.y * r, P[i].z - e.z * r); if (i < n - 1) { const j = b + i * 2; I.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(I); g.tmp = 1; return g; };
    return this.live(G, l, (u, m, dt, tt) => { const q = Math.floor(tt * fps); if (q !== q0) { q0 = q; const f = u > some ? 1 - (u - some) / (1 - some) : 1, Ls = ger(q, u).map(P => [P, P.map((_, i) => i === 0 || i === P.length - 1 ? 0 : w * rnd(.35, 1.25) * Math.max(.12, f))]); A.geometry.dispose(); B.geometry.dispose(); A.geometry = faz(Ls, beira); B.geometry = faz(Ls, 1); } G.visible = u < .97 && !(u > some && q % 3 === 1); });
  }
  // Caminho quebrado entre dois pontos, com um ou dois galhos
  quebra(A, B, d = .5, n = 7, galho = 1) { const P = [], L = [P]; for (let i = 0; i <= n; i++) { const s = cl((i + (i && i < n ? rnd(-.3, .3) : 0)) / n), k = Math.sin(s * Math.PI) ** .5; P.push(A.clone().lerp(B, s).add(V(rnd(-d, d) * k, rnd(-d, d) * k, rnd(-d, d) * k * .5))); } for (let j = 0; j < galho; j++) { const i = 1 + (rnd(n - 2) | 0), D = B.clone().sub(A).multiplyScalar(rnd(.15, .3)).add(V(rnd(-d, d), rnd(-d, d), 0).multiplyScalar(1.8)), q = [P[i].clone()]; for (let k = 1; k < 4; k++) q.push(P[i].clone().addScaledVector(D, k / 3).add(V(rnd(-d, d) * .3, rnd(-d, d) * .3, 0))); L.push(q); } return L; }
  // ---- placas viradas para a câmera ----
  placa(k, P, s, tom, un, l, f, o = {}) { const m = this.mat(k, tom, un, o.mat), M = new T.Mesh(PL(), m); M.position.copy(P); M.renderOrder = o.ord ?? 9; const rot = o.rot || 0; return this.live(M, l, (u, q, dt, tt) => { M.quaternion.copy(this.cam.quaternion); M.rotateZ(rot); M.scale.setScalar(s * 2); m.uniforms.u.value = u; f && f(u, m.uniforms, M, dt, tt); }); }
  estouro(P, r, tom, o = {}) { return this.placa('estouro', P, r, tom, { ab: .5, n: o.n || 17, esti: o.esti || 1 }, o.l || .24, (u, U) => { U.ab.value = .6 + .4 * sai(u * 1.6); }, { ord: o.ord ?? 10, rot: o.rot ?? rnd(TAU) }); }
  brilho(P, r, tom, o = {}) { return this.placa('brilho', P, r, tom, { ab: .2 }, o.l || .4, (u, U, M) => { U.ab.value = Math.sin(Math.PI * Math.min(1, u ** .6)) * .98; M.scale.x *= o.x || 1; M.rotateZ(u * .3); if (o.v) M.position.addScaledVector(o.v, 1 / 60); }, { ord: 13, rot: o.rot || 0 }); }
  halo(P, r, tom, k = .5, l = .5, f) { return this.placa('halo', P, r, tom, { ab: k }, l, (u, U, M) => { U.ab.value = k * (f ? f(u) : Math.min(1, u * 12) * (1 - u) ** 1.5); }, { ord: 3, mat: { blending: T.AdditiveBlending, depthTest: false } }); }
  orbe(P, r, tom, l, f, buraco = 0) { return this.placa('orbe', P, r, tom, { ab: .01, buraco }, l, f, { ord: 9 }); }
  // Apaga o mundo por um instante para o golpe saltar
  apaga(k = .5, l = .35, tom = 'lua') { const m = this.mat('escuro', tom, { ab: 0 }, { depthTest: false }), M = new T.Mesh(PL(), m); M.renderOrder = 2; M.frustumCulled = false; const gruda = () => { const c = this.cam, d = 1, H = 2 * d * Math.tan(c.fov * Math.PI / 360); M.quaternion.copy(c.quaternion); M.position.copy(c.position).add(V(0, 0, -d).applyQuaternion(c.quaternion)); M.scale.set(H * c.aspect * 1.8, H * 1.8, 1); M.updateMatrixWorld(); }; M.onBeforeRender = gruda; return this.live(M, l, u => { gruda(); m.uniforms.ab.value = k * Math.min(1, u * 8) * (1 - suave((u - .35) / .65)); }); }
  // ---- placas presas num eixo (feixe, sopro) ----
  eixo(k, P, D, L, w, tom, un, l, f, ord = 8, prof = false) { const m = this.mat(k, tom, un, { depthWrite: prof }), M = new T.Mesh(PLX(), m); M.renderOrder = ord; M.frustumCulled = false; M.position.copy(P); const X = D.clone().normalize(), Mt = new T.Matrix4(); return this.live(M, l, (u, q, dt, tt) => { const Z = this.cam.position.clone().sub(M.position); Z.addScaledVector(X, -Z.dot(X)).normalize(); Mt.makeBasis(X, Z.clone().cross(X), Z); M.quaternion.setFromRotationMatrix(Mt); M.scale.set(L, w * 2, 1); m.uniforms.u.value = u; f && f(u, m.uniforms, M, dt, tt); }); }
  // ---- chão ----
  chao(k, x, z, r, tom, un, l, f, o = {}) { const m = this.mat(k, tom, un, { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, ...o.mat }), M = new T.Mesh(PL(), m); M.rotation.x = -Math.PI / 2; M.position.set(x, this.gy(x, z) + (o.y ?? .03), z); M.scale.setScalar(r * 2); this.molda?.(M, x, z, r, o.y ?? .05); M.renderOrder = o.ord ?? 4; return this.live(M, l, (u, q, dt, tt) => { m.uniforms.u.value = u; f && f(u, m.uniforms, M, dt, tt); }); }
  clarao(x, z, r, tom, l = .5) { return this.chao('clarao', x, z, r, tom, { ab: .1 }, l, (u, U) => { U.ab.value = sai(u * 2.4); }, { mat: { blending: T.AdditiveBlending } }); }
  trinca(x, z, r, tom, l = 1.8) { return this.chao('trinca', x, z, r, tom, { ab: .1, frio: 0 }, l, (u, U) => { U.ab.value = sai(u * 7); U.frio.value = cl(u * 1.7); }); }
  coroa(x, z, r, h, tom, o = {}) { const m = this.mat('coroa', tom, { alt: .1, ero: 0, pontas: o.pontas || 5, espuma: o.espuma ?? .3 }), g = memo('co' + (o.abre ?? 1.5), () => new T.CylinderGeometry(o.abre ?? 1.5, .8, 1, 96, 6, true).translate(0, .5, 0)), M = new T.Mesh(g, m); M.position.set(x, this.gy(x, z) - .06, z); M.rotation.y = rnd(TAU); M.renderOrder = o.ord ?? 7; const l = o.l || .6, U = m.uniforms; return this.live(M, l, u => { U.alt.value = sai(u * 3.4) * (1 - .75 * entra(u)); U.ero.value = suave((u - .4) / .6) * 1.05; const q = r * (.35 + .65 * sai(u * 1.5)); M.scale.set(q, h, q); }); }
  // ---- volume ----
  fumo(P, r, o = {}) {
    const tom = TOM[o.tom || 'poeira'], base = new T.Color(o.cor || tom.s), b = [], n = 9; for (let i = 0; i < n; i++) { const a = i / 8 * TAU + rnd(.5), d = i === 8 ? 0 : rnd(.26, .5), g = i % 3 === 0; b.push(V(S(a) * d, K(a) * d * .78, i === 8 ? .52 : g ? rnd(.36, .46) : rnd(.17, .28))); } b.sort((p, q) => q.y - p.y);
    const luz = new T.Vector2(...(o.luz || [-.35, .94])).normalize(), m = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: VERTF, fragmentShader: LIB.replace('uniform vec3 cT,cF,cC,cL;', '') + FRAG.fumo, uniforms: { u: { value: 0 }, t: { value: 0 }, sd: { value: rnd(40) }, px: { value: 6 }, b: { value: b }, luz: { value: luz }, mo: { value: 0 }, Lc: { value: V(0, 0, 0) }, Ld: { value: new T.Vector2(0, 1) }, Am: { value: V(1, 1, 1) }, cM: { value: base }, cS: { value: base.clone().lerp(new T.Color('#120c2c'), .34) }, cR: { value: base.clone().lerp(new T.Color(o.borda || '#ffffff'), .62).multiplyScalar(o.k || 1) } } });
    const M = new T.Mesh(PL(), m), v = o.v || V(0, 0, 0), l = o.l || .9, rot = rnd(-.4, .4); M.position.copy(P); M.renderOrder = o.ord ?? 6;
    return this.live(M, l, (u, q, dt) => { M.quaternion.copy(this.cam.quaternion); M.rotateZ(rot + u * .25); M.position.addScaledVector(v, dt); v.multiplyScalar(Math.exp(-dt * (o.ar ?? 3.6))); v.y += dt * (o.sobe ?? .5); M.scale.setScalar(2 * r * (.35 + .65 * sai(u * 2.2)) * (1 + u * .15)); m.uniforms.mo.value = suave((u - .34) / .66) * 1.15; });
  }
  fumos(x, z, r, n, o = {}) { for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(.5), s = rnd(.7, 1.2); this.fumo(V(x + S(a) * r * .3, this.gy(x + S(a) * r * .3, z + K(a) * r * .3) + r * .16 * s, z + K(a) * r * .3), (o.tam || r * .42) * s, { ...o, v: V(S(a), 0, K(a)).multiplyScalar(r * rnd(1.6, 3)).add(V(0, rnd(.2, 1.1), 0)), l: rnd(.75, 1.15) * (o.l || 1), ord: K(a) > 0 ? 7 : 5 }); } }
  rochas(x, z, n, o = {}) {
    const c = TOM[o.tom || 'raio'], g = memo('ro', () => { const q = new T.DodecahedronGeometry(.5, 0), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .22 * S(p.getX(i) * 9 + p.getY(i) * 5); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .75, p.getZ(i) * k); } q.computeVertexNormals(); return q; });
    for (let i = 0; i < n; i++) { const m = new T.ShaderMaterial({ vertexShader: 'varying vec3 w,p;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;p=position;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: 'varying vec3 w,p;uniform vec3 a,b,l;uniform vec3 o;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));float k=dot(n,normalize(vec3(-.3,.9,.4))),r=dot(n,normalize(o-w));vec3 c=k>.55?b*1.5:k>.0?b:a;c=mix(c,l*1.2,step(.45,r)*.75);gl_FragColor=vec4(c,1.);}', uniforms: { a: { value: new T.Color('#1a1428') }, b: { value: new T.Color(o.cor || '#4a4058') }, l: { value: new T.Color(c.c) }, o: { value: V(x, .9, z) } } }), M = new T.Mesh(g, m), a = rnd(TAU), q = rnd(o.r || 2.5), s = rnd(.12, .42) * (o.s || 1), v = V(S(a) * q * 1.6, rnd(3, 7.5) * (o.up || 1), K(a) * q * 1.6), w = V(rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)); M.position.set(x + S(a) * .5, .2, z + K(a) * .5); M.castShadow = true; this.live(M, rnd(1.1, 1.7), (u, _, dt) => { v.y -= 15 * dt; M.position.addScaledVector(v, dt); if (M.position.y < s * .4) { M.position.y = s * .4; v.y = Math.abs(v.y) * .32; v.x *= .55; v.z *= .55; w.multiplyScalar(.5); } M.rotation.x += w.x * dt; M.rotation.y += w.y * dt; M.rotation.z += w.z * dt; M.scale.setScalar(s * (1 - suave((u - .8) / .2))); }); }
  }
  // Um material vivo por peça: a placa de vídeo monta o desenho uma vez só, no carregamento
  aquece() { const G = new T.Group(); for (const k in FRAG) { if (k === 'fumo' || FRAG[k].includes('vec3 vN')) continue; const M = new T.Mesh(PL(), this.mat(k, 'lua')); M.frustumCulled = false; M.scale.setScalar(.001); G.add(M); } const f = this.fumo(V(0, 0, 0), .001); this.L.pop(); this.sc.remove(f); f.frustumCulled = false; G.add(f); this.rochas(0, 0, 1); const r = this.L.pop()?.m; if (r) { this.sc.remove(r); r.frustumCulled = false; r.scale.setScalar(.001); G.add(r); } this.sc.add(G); return () => { G.visible = false; }; }
  // ---- lascas ----
  lasca(P, v, cor, w, L, l, g = 0, ar = 2, k = 1.6) { const d = this.ld[this.li]; if (!d.c) d.c = new T.Color(); d.c.set(cor).multiplyScalar(k); d.p = P.clone(); d.v = v; d.w = w; d.L = L; d.l = d.m = l; d.g = g; d.ar = ar; this.lm.setColorAt(this.li, d.c); this.lm.instanceColor.needsUpdate = true; this.li = (this.li + 1) % this.nl; }
  lascasTick(dt) { const M = new T.Matrix4(), O = V(0, 0, 0); this.ld.forEach((d, i) => { if (!(d.l > 0)) { if (d.on) { d.on = 0; this.lm.setMatrixAt(i, M.makeScale(0, 0, 0)); } return; } d.on = 1; d.l -= dt; d.v.y -= d.g * dt; d.v.multiplyScalar(Math.exp(-dt * d.ar)); d.p.addScaledVector(d.v, dt); const ch = this.gy(d.p.x, d.p.z) + .04; if (d.p.y < ch) { d.p.y = ch; d.v.y *= -.3; } const u = cl(d.l / d.m), X = d.v.clone(), sp = X.length(); if (sp < .01) X.set(0, 1, 0); X.normalize(); const Z = this.cam.position.clone().sub(d.p), Y = Z.cross(X).normalize(), N = X.clone().cross(Y), W = d.w * Math.min(1, u * 1.8), q = d.L * (.35 + Math.min(1.6, sp * .12)) * (.4 + .6 * u); M.makeBasis(X.multiplyScalar(q), Y.multiplyScalar(W), N).setPosition(d.p); if (d.l <= 0) M.makeScale(0, 0, 0); this.lm.setMatrixAt(i, M); }); this.lm.instanceMatrix.needsUpdate = true; }
  chuva(P, n, tom, o = {}) { const c = TOM[tom], C = ['#ffffff', c.l, c.c, c.c, c.f]; for (let i = 0; i < n; i++) { const a = o.a !== undefined ? o.a + rnd(-1, 1) * (o.leque ?? .5) : rnd(TAU), v = (o.v || 9) * rnd(.35, 1.1), y = rnd(o.y0 ?? -.1, o.y1 ?? .9); this.lasca(P.clone(), V(S(a) * v, v * y, K(a) * v), C[i % 5], rnd(.05, .13) * (o.s || 1), rnd(.35, .9) * (o.s || 1), rnd(.3, .7) * (o.l || 1), o.g ?? 9, o.ar ?? 2.4); } }
  // Lascas puxadas para um ponto, durante o preparo
  suga(P, r, n, tom, l = .4) { const c = TOM[tom]; for (let i = 0; i < n; i++) this.depois(rnd(l * .7), () => { const a = rnd(TAU), y = rnd(-.3, 1), q = P.clone().add(V(S(a) * r, y * r * .7, K(a) * r)), v = P.clone().sub(q).multiplyScalar(3.4 / l * .4); q.y = Math.max(.1, q.y); this.lasca(q, v, i % 3 ? c.l : '#ffffff', .07, .6, l * .8, 0, .1); }); }
}
