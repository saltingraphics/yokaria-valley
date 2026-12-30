// Golem Carniceiro: um corpo costurado de bichos mortos. Cabeça de abutre, garra de ave, pata de urso, um casco, uma pata e rabo de rato.
import * as THREE from 'three';
import { TM, mesh, Kit } from './mats.js';
import { sculpt } from './sculpt.js';
import { LITE } from './device.js';
const S = Math.sin, K = Math.cos, TAU = 6.2832, GC = new Map(), memo = (k, f) => { if (!GC.has(k)) GC.set(k, f()); return GC.get(k); }, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const CARNE = '#423747', CARNE2 = '#6d4251', PELO = ['#0f1214', '#30383a'], PENA = ['#0c0f12', '#2a3a34'], OSSO = ['#a99f82', '#f1e8cc'], NEGRO = ['#0e0d10', '#35323a'], VERDE = ['#46ff7a', '#dcffd0'];
const c = (a, b, ra, rb, c, k = .1) => ({ t: 'c', a, b, ra, rb, c, k }), e = (p, r, c, k = .14, q) => ({ p, r, c, k, q });
const curva = (k, P, r0, r1, cor, n = 8) => { const q = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))); for (let i = 0; i < n; i++) { const a = q.getPoint(i / n), b = q.getPoint((i + 1) / n), d = b.clone().sub(a), L = d.length(), u = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); k.cyl(r0 + (r1 - r0) * (i + 1) / n, r0 + (r1 - r0) * i / n, L * 1.14, cor, [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2], [u.x, u.y, u.z], 8); } };
const tufo = (k, p, n, R, L, cor, dir = [0, -1, 0], ab = .6) => { for (let i = 0; i < n; i++) { const a = i / n * TAU, d = new THREE.Vector3(dir[0] + S(a) * ab, dir[1] + (i % 3) * .12, dir[2] + K(a) * ab).normalize(), u = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)), l = L * (.8 + (i % 3) * .2); k.add(new THREE.ConeGeometry(L * .32, l, 5), cor, [p[0] + S(a) * R + d.x * l * .4, p[1] + d.y * l * .4, p[2] + K(a) * R + d.z * l * .4], [u.x, u.y, u.z]); } };
// costura: linha acesa com pontos atravessados
const costura = (k, g, P) => { const q = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), n = Math.round(q.getLength() / .085); curva(k, P, .016, .016, '#20161a', n); for (let i = 0; i <= n; i++) { const a = q.getPoint(i / n), t = q.getTangent(i / n), u = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), t)); g.box(.018, .1, .03, VERDE, [a.x, a.y, a.z], [u.x, u.y, u.z + (i % 2 ? .3 : -.3)], .005); } };
const garra = (k, p, L, a, dir = 1) => curva(k, [[p[0], p[1], p[2]], [p[0] + S(a) * L * .55, p[1] + L * .12 * dir, p[2] + K(a) * L * .55], [p[0] + S(a) * L * .95, p[1] - L * .42, p[2] + K(a) * L * .95]], .062, .008, NEGRO, 6);
const G = {
  corpo: (k, g) => { k.add(sculpt([e([0, .16, .52], [.66, .5, .5], CARNE), e([.42, .22, .5], [.36, .4, .38], CARNE2), e([-.42, .2, .5], [.4, .42, .4], CARNE), e([0, .12, -.05], [.46, .42, .55], CARNE2, .2), e([0, -.04, -.62], [.48, .423, .49], CARNE, .2), e([0, .5, .18], [.3, .2, .4], CARNE, .16), e([.2, -.1, .1], [.3, .24, .4], '#444f40', .16)], .06));
    costura(k, g, [[-.12, .66, .62], [.05, .67, .2], [-.06, .55, -.3], [.02, .36, -.8]]); costura(k, g, [[.5, .6, .5], [.72, .36, .62], [.76, .05, .56]]); costura(k, g, [[-.3, .55, .72], [-.66, .42, .74], [-.8, .1, .6]]); costura(k, g, [[.4, .28, -.1], [.5, .0, -.1], [.38, -.22, .1]]);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) curva(k, [[s * .4, .3 - i * .02, -.06 - i * .17], [s * .53, .08, -.03 - i * .17], [s * .36, -.2, .0 - i * .17]], .036, .02, OSSO, 6); // costelas à mostra
    tufo(k, [0, .3, .86], LITE ? 14 : 22, .3, .5, PENA, [0, .1, .7], 1.1); tufo(k, [0, .1, .94], LITE ? 8 : 14, .2, .42, PELO, [0, -.7, .7], .8); tufo(k, [0, -.1, -.86], 9, .2, .34, PELO, [0, -.2, -.8], .8); for (let i = 0; i < 6; i++) k.add(new THREE.ConeGeometry(.07, .26, 5), OSSO, [S(i * 2.4) * .05, .66 - Math.abs(i - 1.5) * .045, .42 - i * .22], [-.5, 0, 0]);
    for(const s of [-1,1]){
      for(let i=0;i<5;i++){
        const y=.56-i*.138;
        curva(k,[[s*.37,y,.742],[s*.59,y+.075,.621],[s*(.89-.047*i),y+.22,.281]],.134,.006,i%2?PENA:['#22192d','#49384c'],5);
      }
      for(let i=0;i<3;i++)curva(k,[[s*.615,.35-i*.083,.49],[s*.832,.526-i*.113,.43],[s*(.998+.06*i),.667-i*.125,.29]],.109,.005,OSSO,6);
    }
  },
  // Duas mantas de penas falciformes, com raque óssea e pontas de veneno.
  manto:(k,g)=>{
    for(let i=0;i<7;i++){
      const u=i/6, x=.04+.36*u, y=.12-.28*u, len=1.55-.66*u;
      const end=[.42+.58*u,y+len*.47-.34*u,-len];
      curva(k,[[x,y,0],[x+.17,y+.29*len/1.55,-len*.42],end],.092,.004,i%2?['#110f20','#50445d']:['#11162a','#354351'],6);
      k.ball(1,['#141323','#373550'],[(x+end[0])/2,y+.15+len*.13,-len*.44],[.142,.108,len*.51],[.44-.39*u,-.33,0],9);
      if(i%2===0)curva(g,[[end[0]-.064,end[1]-.034,end[2]+.13],[end[0]-.032,end[1]-.018,end[2]+.065],end],.029,.004,VERDE,3);
    }
  },
  cabeca:(k,g)=>{
    const hide='#89374a';
    k.add(sculpt([c([0,-.16,-.32],[0,.13,.06],.264,.235,hide),
      e([0,.195,.17],[.341,.308,.384],hide),
      e([0,.293,.28],[.285,.208,.302],'#a04b55'),
      e([0,.185,.505],[.237,.18,.223],'#785051')],.036));
    // Gancho maciço, ponta recurvada e narinas nas faces laterais.
    k.add(sculpt([e([0,.212,.63],[.213,.171,.307],'#503644'),
      c([0,.225,.71],[0,.176,.95],.156,.116,'#322736'),
      c([0,.176,.95],[0,.056,1.027],.12,.071,'#231e2e',.05),
      c([0,.056,1.027],[0,-.128,.979],.072,.009,'#161423',.03)],.024));
    for(const s of [-1,1]){
      const rot=[.38,s*.61,0];
      k.ball(1,'#1b1123',[s*.26,.217,.394],[.09,.117,.206],rot,14);
      g.ball(1,VERDE,[s*.32,.222,.441],[.069,.054,.144],rot,12);
      k.ball(1,'#101023',[s*.376,.216,.479],[.012,.053,.019],[0,s*.64,0],9);
      k.ball(1,'#150f1d',[s*.189,.266,.687],[.022,.038,.079],[.18,s*.26,0],9);
      curva(k,[[s*.107,.279,.583],[s*.29,.33,.412],[s*.36,.423,.14],[s*.39,.46,.021]],.072,.014,OSSO,8);
      curva(k,[[s*.165,.096,.498],[s*.31,.104,.31],[s*.408,.029,.046]],.058,.008,OSSO,6);
      for(let j=0;j<3;j++){
        curva(k,[[s*.247,.13-j*.054,.25],[s*.36,.065-j*.066,.095],[s*(.49-j*.027),.038-j*.107,-.211]],.075,.005,PENA,5);
      }
      for(let j=0;j<4;j++)k.add(new THREE.ConeGeometry(.034,.114-j*.011,7),OSSO,[s*(.154-j*.012),.046,.53+j*.091],[3.02,0,0]);
      for(let j=0;j<3;j++)curva(k,[[s*.27,.067,.28],[s*.46,.082-j*.04,.45],[s*.69,-.012-j*.084,.61]],.011,.002,'#958284',4);
    }
    for(let i=-2;i<=2;i++)curva(k,[[i*.069,.438,.185],[i*.088,.532,.013],[i*.127,.54-.023*Math.abs(i),-.245]],.052,.003,'#32273d',5);
    costura(k,g,[[0,.497,.12],[.033,.491,.32],[.005,.42,.485]]);
  },
  bico:(k,g)=>{
    k.add(sculpt([e([0,-.045,.19],[.181,.075,.278],'#321e2e'),c([0,-.04,.33],[0,.013,.54],.071,.019,'#170f21')],.025));
    k.ball(1,'#ae3955',[0,.018,.193],[.121,.041,.201]);
    g.ball(1,VERDE,[0,.053,.102],[.091,.025,.078]);
  },
  coxa:k=>{k.add(sculpt([e([0,0,0],[.264,.314,.341],'#31273c'),c([0,0,0],[0,-.41,.176],.231,.129,'#473042')],.043));},
  canela:k=>{curva(k,[[0,0,0],[0,-.23,-.165],[0,-.398,-.281]],.133,.079,'#694051',6);},
  tarso:k=>{
    k.ball(1,'#794953',[0,-.122,.094],[.124,.094,.187]);
    for(let i=-2;i<=2;i++){
      const z=.403-.052*Math.abs(i);
      curva(k,[[0,-.109,.123],[i*.06,-.148,.244],[i*.083,-.174,z]],.047,.029,'#995869',4);
      curva(k,[[i*.083,-.174,z],[i*.088,-.163,z+.044],[i*.093,-.209,z+.092]],.031,.004,OSSO,4);
    }
  },


  bico: (k, g) => { curva(k, [[0, .0, .0], [0, -.02, .22], [0, .03, .4]], .1, .014, NEGRO, 7); k.ball(1, ['#5a2030', '#b04a5a'], [0, .045, .16], [.05, .025, .17], undefined, 8); g.ball(.028, VERDE, [0, .06, .05], undefined, undefined, 6); },
  bracoE: (k, g) => { k.add(sculpt([e([0, 0, 0], [.27, .3, .27], CARNE2), c([0, -.05, 0], [.04, -.62, .02], .2, .13, CARNE2)], .045)); costura(k, g, [[.16, .16, .2], [.22, -.1, .16], [.17, -.34, .12]]); },
  anteE: (k, g) => { k.add(sculpt([c([0, .02, 0], [0, -.4, .04], .135, .1, '#5c5a48'), c([0, -.4, .04], [0, -.6, .08], .1, .13, '#4a4a3c')], .04)); for (let i = 0; i < 5; i++) k.tor(.118 - i * .003, .02, ['#2e3028', '#6e6c50'], [0, -.12 - i * .1, .02 + i * .012], [1.5, 0, 0], 12); for (const a of [-.62, 0, .62]) { curva(k, [[S(a) * .06, -.6, .1], [S(a) * .2, -.58, .1 + K(a) * .2], [S(a) * .3, -.66, .1 + K(a) * .34]], .072, .052, ['#3a3a2e', '#77745a'], 5); garra(k, [S(a) * .29, -.63, .1 + K(a) * .33], .34, a); } garra(k, [0, -.6, .0], .26, Math.PI); g.tor(.13, .014, VERDE, [0, -.05, 0], [1.5, 0, 0], 14); },
  bracoD: (k, g) => { k.add(sculpt([e([0, 0, 0], [.3, .32, .3], CARNE), c([0, -.05, 0], [-.04, -.6, .0], .23, .19, CARNE)], .045)); costura(k, g, [[-.2, .14, .2], [-.27, -.12, .12], [-.2, -.36, .16]]); },
  anteD: (k, g) => { k.add(sculpt([c([0, .02, 0], [0, -.42, .04], .2, .22, '#1c2224'), e([0, -.56, .12], [.25, .16, .28], '#262d30')], .045)); tufo(k, [0, .0, 0], LITE ? 9 : 14, .17, .3, PELO, [0, -.8, 0], .5); tufo(k, [0, -.24, .02], LITE ? 9 : 14, .19, .3, PELO, [0, -.8, 0], .5); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .125; k.ball(.075, PELO, [x, -.6, .36], undefined, undefined, 8); curva(k, [[x, -.58, .4], [x * 1.1, -.6, .52], [x * 1.12, -.68, .6]], .035, .006, OSSO, 5); } for (const y of [-.02, .06]) g.box(.16, .02, .02, VERDE, [0, y, .2], [0, 0, .15], .005); },
};
for (let i = 0; i < 6; i++) G['rabo' + i] = k => { const a = .115 - i * .015, b = .115 - (i + 1) * .015; k.cyl(b, a, .34, ['#5a4648', '#a08088'], [0, 0, -.16], [-1.5708, 0, 0], 9); for (const z of [-.06, -.16, -.26]) k.tor(a - .004, .009, '#4a383c', [0, 0, z], undefined, 9); };
const peca = n => memo(n, () => { const k = new Kit(1), g = new Kit(1); G[n](k, g); return [k.geo(), g.g.length ? g.geo() : null]; });
export const SELA = [0, 1.71, -.02]; // onde ela senta
export class Golem {
  constructor() {
    this.g = new THREE.Group(); const J = this.J = {}, P = (n, pai, x, y, z, q) => { const o = new THREE.Group(); o.position.set(x, y, z); pai.add(o); J[n] = o; if (q) { const [a, b] = peca(q); o.add(mesh(a, TM.base)); if (b) { const m = new THREE.Mesh(b, this.br); o.add(m); } } return o; }; this.br = TM.glow.clone(); this.br.color.setScalar(1.3);
    P('raiz', this.g, 0, 0, 0); P('corpo', J.raiz, 0, 1.28, 0, 'corpo'); P('pesc', J.corpo, 0, .383, .98); P('cab', J.pesc, 0, .06, .2, 'cabeca'); P('bico', J.cab, 0, .08, .38, 'bico');
    P('oE', J.corpo, .72, .16, .52, 'bracoE'); P('cE', J.oE, .04, -.62, .02, 'anteE'); P('oD', J.corpo, -.74, .16, .52, 'bracoD'); P('cD', J.oD, -.04, -.6, 0, 'anteD'); 
    for(const s of [1,-1]){
      const id=s>0?'E':'D';
      const hip=P('p'+id,J.corpo,s*.32,-.12,-.68,'coxa');
      const knee=P('j'+id,hip,0,-.41,.176,'canela');
      P('f'+id,knee,0,-.398,-.281,'tarso');
      P('asa'+id,J.corpo,s*.365,.387,.058,'manto').scale.x=s;
    }
    let q = J.corpo; for (let i = 0; i < 6; i++) q = P('r' + i, q, 0, i ? 0 : .06, i ? -.31 : -.98, 'rabo' + i); this.t = Math.random() * 9; this.ph = 0; this.sp = 0; this.nas = 0; this.act = null; this.q = {}; this.oy = 0; this.tmp=new THREE.Vector3(); this.spr={};
  }
  play(k, d) { this.act = { k, d, t: 0 }; }
  z(n, v, w, dt) { const s = this.q[n] ?? (this.q[n] = v); return this.q[n] = s + (v - s) * (1 - Math.exp(-dt * w)); }
  hit(){ this.shock=.17; }
  spring(key,target,dt,w=13){
    const a=this.spr[key]??=[target,0];
    const h=Math.min(dt,.12),steps=Math.max(1,Math.ceil(h*90));
    for(let j=0;j<steps;j++){
      a[1]+=(w*w*(target-a[0])-1.22*w*a[1])*h/steps;
      a[0]+=a[1]*h/steps;
    }
    return a[0];
  }
  // IK em dois elos no plano da passada. Compensa a altura e rotação do tronco.
  apoio(side,front,phase,run,blend,lift,reach){
    const J=this.J, a=J[(front?'o':'p')+side], b=J[(front?'c':'j')+side];
    const pt=this.tmp.copy(a.position).applyQuaternion(J.corpo.quaternion);
    const step=Math.max(0,K(phase))*run;
    const h=J.corpo.position.y+pt.y-(front?0:.215)-step*(front?.245:.183)-lift;
    const dz=(front?.244:-.1)+S(phase)*run*(front?.41:.38)+reach;
    const l=front?(side==='E'?.62:.6):.446, r=front?(side==='E'?.755:.72):.487;
    const d=cl(Math.hypot(h,dz),.22,l+r-.002);
    const flex=Math.acos(cl((d*d-l*l-r*r)/(2*l*r),-1,1))*(front?-1:1);
    const pitch=-Math.atan2(dz,h)-Math.atan2(r*S(flex),l+r*K(flex))-J.corpo.rotation.x;
    const rot=pitch+(front?(side==='E'?.032:0):.406);
    const elbow=flex+(front?(side==='E'?.093:.17):-1.02);
    a.rotation.x+=(rot-a.rotation.x)*blend;
    b.rotation.x+=(elbow-b.rotation.x)*blend;
    if(!front)J['f'+side].rotation.x=-(a.rotation.x+b.rotation.x+J.corpo.rotation.x)+.4*step;
  }
  tick(dt,v){
    const J=this.J,t=this.t+=dt, yaw=this.g.parent?.rotation.y||this.g.rotation.y;
    const diff=yaw-(this.yaw??yaw);this.yaw=yaw;
    const turn=this.spring('turn',cl(Math.atan2(S(diff),K(diff))/Math.max(.005,dt),-3,3),dt);
    const prev=this.sp, speed=this.sp=this.z('speed',v,9,dt),run=cl(speed);
    const acc=cl((speed-prev)/Math.max(.005,dt),-5,5);
    const p=this.ph+=dt*(5.6+speed*5.4)*cl(speed*2.4);
    this.nas=cl(this.nas+dt/.55);
    const n=1-(1-this.nas)**3, breath=S(t*2.64), idle=(1-run)*Math.max(0,K(t*1.08))**10;
    const A=this.act;
    let y=1.16+.019*breath+.044*run*S(2*p-.58),x=.031*breath+.063*run*S(p*2)+.012*acc;
    let roll=.047*run*S(p)-.033*turn, twist=.066*run*K(p),spin=0,jump=0,drive=0;
    let neck=.028+.044*breath+.082*run*S(p*2-.61)-.24*idle;
    let look=.23*S(t*.83)*(1-run)+turn*.12,jaw=.125+.074*breath+idle*.55;
    let impact=0, spread=0, rear=0;
    const arm=[[0,.09,0,0],[0,-.09,0,0]];
    if(A){
      const q=A.t=Math.min(A.d,A.t+dt),u=q/A.d;
      const rise=ss(0,.116,q),strike=ss(.113,.2,q),relax=1-ss(.251,A.d,q);
      const load=rise*(1-strike),hit=strike*relax, power=load+hit;
      const pulse=(time,width)=>Math.exp(-(((q-time)/width)**2));
      look*=1-ss(0,.1,q)*(1-ss(.7,1,u));
      if(['garra','pata','duplo'].includes(A.k)){
        const both=A.k==='duplo',left=A.k==='garra',s=left?1:-1;
        impact=pulse(.223,.054)*(both?1:.69);
        x+=-(both?.43:.19)*load+.12*hit;
        y+=.105*load-.108*impact;
        drive=-.12*load+.245*hit;
        twist+=(both?0:s*(.48*load-.52*hit));
        roll+=both?0:s*(-.13*load+.098*hit);
        neck+=.21*load-.19*hit;jaw+=.56*power;spread=.55*power;
        for(let i=0;i<2;i++)if(both||i===(left?0:1)){
          const sign=i?-1:1;
          arm[i]=[-(both?1.89:left?1.13:2.15)*load-(left?1.08:.71)*hit,
            sign*(.09+(left?1.22:.41)*load-(left?.84:.19)*hit),-.55*load+.31*hit,left?power:load];
        }
      }else if(A.k==='bote'){
        const f=cl((q-.093)/.407),arc=4*f*(1-f),coil=S(Math.PI*cl(q/.093));
        impact=pulse(.515,.054);jump=1.68*arc;y-=.126*coil+.132*impact;
        x+=-.34*S(TAU*f)+.12*impact;spread=arc;rear=.31*arc;
        neck-=.14*arc;jaw+=.65*arc;
        for(let i=0;i<2;i++)arm[i]=[-1.38*arc,(i?-1:1)*(.13+.37*arc),-.6*arc,cl(arc*1.72)];
      }else if(A.k==='vomito'){
        const pull=ss(0,.196,q)*(1-ss(.19,.28,q)),fire=ss(.184,.28,q)*(1-ss(.64,A.d,q));
        impact=pulse(.28,.039)+pulse(.44,.039)+pulse(.6,.039);
        neck+=-.61*pull+.24*fire-.13*impact;jaw+=.78*fire+.14*impact;
        x+=-.17*pull+.082*fire;drive=.2*fire-.12*impact;spread=.48*fire;
        y-=.065*fire;
      }else if(A.k==='giro'){
        const sweep=ss(0,.129,q)*(1-ss(.65,A.d,q));
        spin=TAU*(ss(.074,.326,q)+ss(.3,.5,q)+ss(.474,.726,q));
        impact=pulse(.2,.036)+pulse(.4,.036)+pulse(.6,.036);
        jump=.134*sweep;roll+=.137*S(spin)*sweep;spread=sweep;
        for(let i=0;i<2;i++)arm[i]=[-.62*sweep,(i?-1:1)*(1.37+.17*impact),-.17,sweep];
      }
      if(u>=1)this.act=null;
    }
    this.shock=Math.max(0,(this.shock||0)-dt);
    x-=this.shock;neck+=this.shock*2;
    J.raiz.scale.setScalar(Math.max(.02,n));J.raiz.position.y=jump-(1-n)*.8;J.raiz.rotation.y=spin;
    J.corpo.position.set(0,y,drive);J.corpo.rotation.set(x,twist,roll);
    J.pesc.rotation.set(this.spring('nx',neck*.58,dt,26),look*.52,0);
    J.cab.rotation.set(neck*.56,look*.48,.051*S(t*1.61)-.11*idle);
    J.bico.rotation.x=this.z('jaw',jaw,35,dt);
    for(let i=0;i<2;i++){
      const side=i?'D':'E',sign=i?-1:1,phase=p+i*Math.PI;
      const [ax,az,ex,w]=arm[i];
      J['o'+side].rotation.set(ax,0,az);J['c'+side].rotation.x=ex;
      this.apoio(side,true,phase,run,1-w,0,drive*(A?.k==="pata"||A?.k==="duplo"?1.15:-.4));
      this.apoio(side,false,phase+Math.PI+.3,run,1,rear,-rear*.62-drive*.28);
      J['asa'+side].rotation.set(this.spring('wing'+side,.06-.17*run+.23*spread-.25*impact+.062*S(phase+1)*run+.043*breath,dt,16),
        -sign*this.spring('fan'+side,.12+.52*spread+.07*idle,dt,15),sign*(.07+.21*spread));
    }
    let tail=-.26*turn-.46*twist+.14*S(t*2.12)+run*.123*S(p);
    for(let i=0;i<6;i++){
      tail=this.spring('tail'+i,tail,dt,18-i);
      J['r'+i].rotation.set(this.spring('curl'+i,i?.072+.047*S(t*2.3-i*.64):-.54-x+.14*impact,dt,14-i),tail*.45,0);
    }
    this.br.color.setScalar(1.17+.23*breath+impact*.94+idle*.27);
    return this.sela={y:(y+SELA[1]-1.16+jump)*n,z:SELA[2]+drive+x*.35,rx:x*.7,ry:spin+twist*.5};
  }


  boca(v) { return this.J.bico.localToWorld(v.set(0, 0, .3)); }
  dispose() { this.br.dispose(); this.g.parent && this.g.parent.remove(this.g); }
}
