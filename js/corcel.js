// Corcel da Alvorada: modelo e animação feitos no Estúdio (estudio/corcel.js), copiados como estão. Só os caminhos mudaram, e a montar() no fim
import {Mount,olho,perna,carnePerna,pernas4 as P4} from './montarias.js'
import * as THREE from 'three';
import { TM, mesh, Kit, OL } from './mats.js';
import { sculpt } from './sculpt.js';
import { Build, Quad, PQ, memo, S, K, cl } from './rig.js';
import { JEITO } from './bichos.js';
import { MOUNTS } from './data.js';
const c = (j, a, b, ra, rb, c, k = .08, s) => ({ t: 'c', j, a, b, ra, rb, c, k, s }), e = (j, p, r, c, k = .1, s, q) => ({ j, p, r, c, k, s, q });
const BAR = { w: 14, z: .2, y: .6, px: .012, rz: .05, pz: .012 }, PAP = { w: 12, z: .17, y: .5, px: .014, pz: .012, rv: .03, rz: .08 }; // barriga e papada
const ver = (B, n) => ({ h: B[n + 'h'].slice(1), k: B[n + 'k'].slice(1), f: B[n + 'f'].slice(1), t: B[n + 't'].slice(1) });
function branco(){
    const w = '#fffdf8', B = { root: [0, 0, 1.12, 0], chest: ['root', 0, 1.14, .12], hip: ['root', 0, 1.12, -.12], n1: ['chest', 0, 1.24, .42], n2: ['n1', 0, 1.52, .6], head: ['n2', 0, 1.84, .76], jaw: ['head', 0, 1.78, .84], e0: ['head', .11, 2.02, .76], e1: ['head', -.11, 2.02, .76], ml0: ['n2', .03, 1.98, .68], mr0: ['n2', -.03, 1.98, .68], ml1: ['n2', .03, 1.72, .56], mr1: ['n2', -.03, 1.72, .56], ml2: ['n1', .03, 1.46, .44], mr2: ['n1', -.03, 1.46, .44], tp: ['head', 0, 2.06, .8], bar: ['root', 0, .94, -.02], t1: ['hip', 0, 1.24, -.6], t2: ['t1', 0, 1.02, -.82], t3: ['t2', 0, .74, -.94] };
    perna(B, 'a', 'chest', .19, [1.02, .36], [.6, .42], [.15, .36], .41); perna(B, 'b', 'chest', -.19, [1.02, .36], [.6, .42], [.15, .36], .41); perna(B, 'c', 'hip', .19, [1.04, -.36], [.6, -.52], [.15, -.44], -.39); perna(B, 'd', 'hip', -.19, [1.04, -.36], [.6, -.52], [.15, -.44], -.39);
    const b = new Build(B, { legs: P4, pe: .88, passo: .82, neck: ['n1', 'n2'], tail: ['t1', 't2', 't3'], tr: .23, ergue: 1.08, tw: 10, mole: { bar: BAR, ...Object.fromEntries(['ml0', 'mr0', 'ml1', 'mr1', 'ml2', 'mr2'].map((n, i) => [n, { w: 9 - (i >> 1), z: .15, rx: -1.3, sz: n[1] === 'l' ? -1.3 : 1.3, rv: .05, rz: .16, vento: .55, trem: .13, brisa: .05 }])), tp: { w: 10, z: .15, rx: 2.4, rv: -.05, rz: .14, vento: -.5, trem: .12, brisa: .05 } }, seat: 1.56, z: -.04, v1: 2.4, v2: 5.8, sela: [.39, 1.493] }), arco = ['#d6dfef','#eef4ff','#b4c3db','#fcfdff','#c5cede'];
    b.carne([e('chest', [0, 1.13, .24], [.34, .385, .46], w), e('hip', [0, 1.14, -.3], [.36, .38, .446], w, .16), e('root', [0, 1.08, -.03], [.29, .3, .4], w, .2), e('bar', [0, .93, -.02], [.245, .2, .4], w, .14, .13), c('n1', [0, 1.2, .4], [0, 1.52, .6], .248, .19, w, .16), c('n2', [0, 1.52, .6], [0, 1.82, .74], .19, .144, w, .06), e('head', [0, 1.87, .84], [.165, .175, .21], w, .06), c('head', [0, 1.8, .96], [0, 1.68, 1.14], .125, .1, w, .08), e('head', [0, 1.66, 1.19], [.115, .096, .081], '#81899a', .05), c('jaw', [0, 1.74, .88], [0, 1.595, 1.13], .085, .06, w, .04), ...['a', 'b'].flatMap(n => carnePerna(B, n, [.135, .082, .06, .088], w, '#424052', { cx: [.14, .24, .172] })), ...['c', 'd'].flatMap(n => carnePerna(B, n, [.16, .08, .062, .088], w, '#424052', { cx: [.162, .29, .218] })), ...[1, -1].map(s => c(s > 0 ? 'e0' : 'e1', [s * .09, 1.99, .77], [s * .13, 2.18, .74], .05, .012, w, .03))], .042);
    const L = []; for (let i = 0; i < 9; i++) { const t = i / 8; for (const s of [-1, 1]) L.push(c('m' + (s > 0 ? 'l' : 'r') + (i / 3 | 0), [0, 2.02 - t * .72, .72 - t * .36], [s * (.13 + (i % 3) * .03), 1.78 - t * .7, .5 - t * .4], .085, .02, arco[i % 4], .045, .07)); } L.push(c('tp', [0, 2.06, .82], [.05, 1.98, 1.0], .075, .015, '#eaf3ff', .04), c('tp', [0, 2.06, .8], [-.07, 1.97, .96], .07, .015, '#bccde1', .04)); for (let i = 0; i < 5; i++) { const x = (i - 2) * .06, k = arco[i]; L.push(c('t1', [x * .4, 1.25, -.58], [x, 1.02, -.82], .07, .085, k, .05), c('t2', [x, 1.02, -.82], [x * 1.6, .72, -.95], .085, .07, k, .04), c('t3', [x * 1.6, .72, -.95], [x * 1.65, .22 + (i % 2) * .08, -1.12], .07, .012, k, .03)); } b.carne(L, .04);
    b.duro('head', k => { olho(k, .137, 1.9, .93, .05); for (const s of [-1, 1]) { k.ball(.045, '#f6f6ff', [s * .13, 1.82, .97], [.5, .6, 1]); k.ball(.019, '#794663', [s*.059,1.68,1.253],[.82,1.25,.63],[0,s*.45,s*.38]);
      k.ball(.032,'#34242a',[s*.158,1.893,.938],[.45,1,.93],[0,s*.38,0]);
      k.ball(.011,'#fff',[s*.17,1.902,.953]);
      k.ball(.016,'#cad4e5',[s*.155,1.852,.946],[.7,.84,1.6]);
      k.ball(.026,'#ae8e91',[s*.115,2.076,.785],[.65,2.5,.6],[-.2,0,-s*.21]); } }); for(const n of ['a','b','c','d']) b.duro(n+'f', k=>{
      const [x,y,z]=ver(B,n).f;
      k.cyl(.072,.085,.052,'#242437',[x,.045,z+.025],undefined,12);
      k.cyl(.071,.077,.025,'#ffdb87',[x,.139,z],undefined,12);
      k.add(new THREE.OctahedronGeometry(.024),'#70faff',[x,.14,z+.071]);
    });
    b.duro('chest',k=>{
      for(const s of [-1,1])for(let i=0;i<16;i++){
        const u=i/15;
        k.ball(.033,i%3?'#efb65a':'#ffefc0',[s*.354*Math.sin(1.45*u),1.05+.31*u,.719-.429*u*u],[1,1.3,1]);
      }
      k.add(new THREE.OctahedronGeometry(.084),'#ffd677',[0,1.047,.716],undefined,[.85,1.29,.48]);
      k.add(new THREE.OctahedronGeometry(.063),'#41cde8',[0,1.047,.751],undefined,[.85,1.29,.48]);
    });
  // Filete de couro, testeira e rosetas de latão
  b.duro('head', k=>{
    for(const s of [-1,1]){
      for(let i=0;i<=14;i++){
        const t=i/14
        k.ball(.018,'#553537',[s*(.164-.045*t),1.855-.155*t,.82+.302*t],[.68,1,1.34])
        k.ball(.017,'#26405b',[s*.119*K(t*1.57),1.697+.089*S(t*1.57),1.12+.046*S(t*1.57)])
      }
      k.ball(.038,'#cb9145',[s*.168,1.857,.827],[.5,1,1])
      k.ball(.022,'#33bdb4',[s*.184,1.857,.827],[.5,1,1])
    }
  })
  b.duro('root',k=>{
    for(const s of [-1,1]){
      for(const [r,c,x,y] of [[.042,'#162942',.313,1.263],[.031,'#daa968',.335,1.266],[.021,'#205269',.349,1.27]]){
        k.box(r*2,.39,.595,c,[s*x,y,-.043],[0,0,s*.26],.018)
      }
      k.add(new THREE.OctahedronGeometry(.054),'#eab766',[s*.388,1.207,-.22],undefined,[.42,1.4,1])
    }
  })
  return b.pronto()
}
export class Corcel extends Quad {
  constructor() { const k='corcel'; super(memo('mt'+k,branco)); this.kd = k; this.k0 = 1; this.s.children.forEach(o => { if (o.isSkinnedMesh) o.receiveShadow = true; }); const [w, y] = this.ed.sela; const sd = mesh(memo('sel' + k, () => { const q = new Kit(1); q.g.push(new Kit(1).add(sculpt([{ t: 'b', p: [0, 0, 0], r: [w * .8, .05, .3], rd: .05, c: '#192d4a' }, { t: 'c', a: [-w * .4, .1, -.24], b: [w * .4, .1, -.24], ra: .075, rb: .075, c: '#255674', k: .08 }, { t: 'c', a: [-.05, .1, .22], b: [.05, .13, .24], ra: .06, rb: .06, c: '#255674', k: .08 }, { p: [0, .05, -.02], r: [w * .55, .06, .24], c: '#255674', k: .05 }], .035)).geo()); q.ball(.045, '#f0c35a', [0, .19, .25]); return q.geo(); }), TM.base, OL.b); this.est = [-1, 1].map(s => { const o = mesh(memo('est' + k + s, () => { const q = new Kit(1); q.box(.05, .34, .09, '#5a2a3c', [0, -.17, 0], [0, 0, s * .12], .02); q.tor(.06, .016, '#f0c35a', [s * w * .08, -.38, 0], [0, 0, 0], 12); return q.geo(); }), TM.base, OL.b); o.position.set(s * w * .94, 0, .04); sd.add(o); return o; }); const p = this.r.root; sd.position.set(0, y - p[2], this.ed.z - p[3]); this.b.root.add(sd); 
    Object.assign(this,{som:'casco',jeito:JEITO.uni,jp:9,ds:9,gi:-1,gt:1,gu:0,gx:1,vel:0,rumo:0,repouso:0})
    const mat=new THREE.MeshBasicMaterial({color:0xe3fcff,transparent:true,opacity:0,depthWrite:false})
    this.vento=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),mat,24)
    this.vento.frustumCulled=false
    this.vento.visible=false
    this.vento.count=0
    this.vento.renderOrder=6;this.g.add(this.vento)
    this.part=new THREE.Object3D()
    this.fumaca=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),
      new THREE.MeshBasicMaterial({color:0xfff2d9,transparent:true,depthWrite:false}),40)
    this.fumaca.frustumCulled=false
    this.fumaca.visible=false
    this.fumaca.count=0
    this.g.add(this.fumaca)
  }
  saltar(){if(this.freio?.pose>0)return;Mount.prototype.saltar.call(this)}
  gesto(i){Mount.prototype.gesto.call(this,i)}
  investir(){this.ds=0}
  frear(){
    if(this.vel<.45||this.jp<1.05||this.freio?.pose>0)return false
    this.freio={t:0,v:this.vel,d:.23+.036*this.vel,peso:Math.min(1,this.vel/7),pose:.001,dist:0}
    return true
  }
  poeira(){
    const w=this.fumaca,b=this.freio,q=this.part
    w.count=0;w.visible=false
    if(!b||b.v<2)return
    w.material.opacity=.64*b.peso
    for(let i=0;i<40;i++){
      const j=i>>1, lado=i%2?1:-1, inicio=.07+j*(b.d-.08)/20
      const t=(b.t-inicio)/(.45+.17*S(i*9))
      if(t<=0||t>=1)continue
      const r=(.09+.12*t+.055*S(i*3.8))*b.peso*Math.min(1,t*9,(1-t)*2.3)
      const percurso=b.v*inicio*(1-inicio/(2*b.d))
      q.position.set(lado*(.23+t*(.43+.17*K(i))),.04+t*(.2+.12*S(i*7)), -.18+percurso-b.dist-.35*t)
      q.scale.set(r*1.25,r*.88,r*1.7);q.rotation.set(t,i,t)
      q.updateMatrix();w.setMatrixAt(w.count++,q.matrix)
    }
    w.visible=w.count>0;w.instanceMatrix.needsUpdate=true
  }
  conduzir(dt,v,tr){
    const b=this.freio
    if(b){
      b.t+=dt
      const u=cl(b.t/b.d,0,1), a=cl(Math.min(b.t/.12,(b.d+.34-b.t)/.34),0,1)
      b.pose=a*a*(3-2*a)
      b.dist=b.v*b.d*u*(1-u*.5)
      if(b.t>b.d+.72)this.freio=null
      if(b.pose>0){
        this.rumo*=Math.exp(-10*dt);this.entrada=0
        this.vel=b.v*(1-u);this.impulso=0
        return this.vel
      }
    }
    const delta=cl(v-this.vel,-8*dt,5.5*dt)
    this.vel+=delta
    this.impulso=delta/Math.max(.001,dt)
    this.entrada=(this.entrada||0)+(cl(tr,-3,3)-(this.entrada||0))*(1-Math.exp(-6*dt));this.rumo+=(this.entrada/(1+.095*this.vel)-this.rumo)*(1-Math.exp(-5*dt))
    return this.vel
  }
  foot(L,x,y,z,fp){
    const b=this.freio
    if(b?.pose){
      const tras=L.n==='c'||L.n==='d', k=b.pose, peso=b.peso
      const fase=cl((b.t-.06)/b.d,0,1)*Math.PI*2+(L.n==='a'?0:Math.PI)
      const sobe=tras?0:Math.max(0,S(fase))*.105*peso
      x+=k*(L.bx+(L.bx>0?1:-1)*.04*peso-x)
      y+=k*(sobe-y)
      z+=k*(L.bz+peso*(tras?.27:.14+.13*K(fase))-z)
      fp*=1-k
    }
    super.foot(L,x,y,z,fp)
  }
  corpo(dt,v,o){
    const A=o.A,t=this.t, f=cl((v-4)/7,0,1), p=this.ph*6.283
    this.repouso=v<.18&&this.jp>1.3&&Math.abs(o.tr)<.12?this.repouso+dt:0
    const u=this.repouso%12
    const pasto=this.sp('relva',cl(Math.min(u-1,8-u)/1.5,0,1),8,1,dt)
    o.pasto=0
    A.jaw=.115*pasto*Math.max(0,S(t*8))
    A.ty=.15*S(t*2.4)+.22*S(p-.6)*f+.34*Math.pow(Math.max(0,S(t*1.17)),6)*S(t*5)
    A.tx=.08*f*S(p-.8)
    A.px=(A.px||0)-.009*(this.impulso||0)+.038*f*S(p)
    A.y=(A.y||0)-.078*pasto+f*(.039*K(p-.52)-.036)
    A.nx=(A.nx||0)+.09*f
    A.ny=.14*o.tr+.07*pasto*S(t*1.5)
    A.ear=-.33*f
    const k=this.freio?.pose||0
    if(k){
      const peso=k*this.freio.peso
      A.px=A.px*(1-k)-.24*peso
      A.y=A.y*(1-k)-.19*peso
      A.z=-.07*peso
      A.nx+=.18*peso
      A.hx2=-.18*peso
      A.tx+=.29*peso
      A.ear=-.53*peso
    }
    super.corpo(dt,v*(1-k),o)
    const b=this.b
    b.n1.rotation.x+=(1.79-b.n1.rotation.x)*pasto
    b.n2.rotation.x+=(.56-b.n2.rotation.x)*pasto
    b.head.rotation.x+=(-1.25+.045*S(t*7)-b.head.rotation.x)*pasto
    b.head.rotation.y*=1-pasto
    b.n1.rotation.y*=1-.82*pasto
    b.n2.rotation.y*=1-.82*pasto
  }
  tick(dt,v,o={}){
    this.gt=999
    const h=Mount.prototype.tick.call(this,dt,v,{...o,voo:false,quieto:true})
    const f=cl((v*5.6-6.2)/4,0,1), w=this.vento,q=this.part
    w.visible=f>0;w.material.opacity=.67*f;w.count=Math.ceil(24*f)
    for(let i=0;i<w.count;i++){
      const a=(this.t*(1.95+i%5*.17)+i*.618)%1
      q.position.set((i%2?1:-1)*(.47+.16*(i%4)+.24*a),.24+(i*7%13)*.11+.12*S(a*3+i),1.35-4.2*a)
      q.rotation.set(.075*K(a*3+i),i%2?-.05:.05,0)
      q.scale.set(.014,.019,(.17+.27*f)*S(a*Math.PI))
      q.updateMatrix();w.setMatrixAt(i,q.matrix)
    }
    w.instanceMatrix.needsUpdate=true
    this.poeira()
    return h
  }
  dispose(){for(const w of [this.vento,this.fumaca]){w.removeFromParent();w.geometry.dispose();w.material.dispose();w.dispose()}super.dispose()}
}
// Toda montaria do jogo nasce aqui
export const montar = k => k === 'corcel' ? new Corcel() : new Mount(MOUNTS[k] ? k : 'javali');
