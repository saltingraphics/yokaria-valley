// Grum, o Coveiro das Cinzas: modelo e movimentos criados na oficina do Estúdio (estudio/ogro.js e cinzas.js), com o andar feito para o jogo.
import * as T from 'three';
import {Kit,mesh,TM} from './mats.js'
const S=Math.sin,C=Math.cos,pi=Math.PI,tau=2*pi,V=T.Vector3
const pedra=['#454259','#89839b'],ferro=['#211f33','#504861'],lat=['#994826','#ffce68'],madeira=['#562431','#ac5931'],osso=['#ae7845','#fff3c3'],pele=['#585034','#acb451'],roxo=['#311932','#832e51'],chama='#ff9121',agua='#55fff2'
const sat=x=>Math.max(0,Math.min(1,x)),r=x=>sat(x)**2*(3-2*sat(x)),jan=(t,a,b,c,d)=>r((t-a)/(b-a))*(1-r((t-c)/(d-c)))
export function no(p,x=0,y=0,z=0,n=''){
 const q=n?new T.Bone():new T.Group();q.name=n;q.position.set(x,y,z);p.add(q);return q
}
export function modelo(p,fn,lit=false){
 const k=new Kit(1);fn(k)
 const q=lit?new T.Mesh(k.geo(),new T.MeshBasicMaterial({vertexColors:true})):mesh(k.geo(),TM.base)
 q.userData.proprio=lit;p.add(q);return q
}
export function aro(p,x,z,raio,cor,h=.035){
 const q=no(p,x,.035,z);modelo(q,k=>k.tor(raio,h,cor,[0,0,0],[pi/2,0,0],80),true);return q
}
export function soltar(g){
 const geos=new Set()
 g.traverse(q=>{if(q.geometry)geos.add(q.geometry);if(q.userData.proprio)q.material.dispose();if(q.isInstancedMesh)q.dispose()})
 for(const a of geos)a.dispose()
}
export const COLUNAS=[[-4,-5.4,3.8,0],[4,-5.4,2.6,0],[-1.9,-6.63,2.32,-1.51],[3.74,5.12,2.34,-1.52],[-5.61,3.43,1.72,1.51]]
export function arena(p){
 const a=no(p),altares=[]
 let seed=997
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 modelo(a,k=>{
   k.cyl(7.5,7.36,.47,ferro,[0,-.27,0],undefined,80)
   k.cyl(1.33,1.36,.15,pedra,[0,-.075,0],undefined,48)
   for(let j=0;j<6;j++){
     const n=10+6*j,h=pi/n-.003
     const d=1.36+j*1.02,e=d+1.002
     for(let i=0;i<n;i++){
       const b=i*tau/n+j*.32
       const pts=[[-h,d],[0,d],[h,d],[h,e],[0,e],[-h,e]].map(([u,l])=>[l*S(b+u),l*C(b+u)])
       k.ext(pts,.14,[pedra,['#474354','#77788a'],['#544251','#9b8b84']][Math.floor(rand()*3)],[0,-.081,0],[-pi/2,0,0],undefined,.008)
     }
   }
   for(let i=0;i<40;i++){
     const b=i*tau/40
     k.box(1.14,.21,.38,pedra,[7.32*S(b),.022,7.32*C(b)],[0,b,0],.043)
   }
   for(let i=0;i<110;i++){
     const b=rand()*tau,d=6.47+rand()*.76,v=.055+rand()**3*.31
     if(Math.abs(S(b))>.93)continue
     k.add(new T.DodecahedronGeometry(v),i%2?ferro:pedra,[S(b)*d,.087,C(b)*d],[b,b*4,0],[1,.83,1.18])
   }
 })
 for(const d of [1.22,2.35,4.39,6.49])aro(a,0,0,d,d===4.39?'#ce7441':chama,.018)
 modelo(a,k=>{
   for(let i=0;i<32;i++){
     const b=i*tau/32
     for(const s of [-1,1])k.box(.03,.017,.186,'#ffad41',[S(b+s*.009)*6.21,.032,C(b+s*.009)*6.21],[0,b,s*.02],0)
     k.gem(.09,'#ffd376',[S(b)*6.02,.043,C(b)*6.02],[.86,.12,1.45],[0,b,0])
   }
   for(let i=0;i<8;i++){
     const b=i*pi/4;k.gem(.35,chama,[1.78*S(b),.041,1.78*C(b)],[.26,.034,1.14],[0,b,0])
   }
 },true)
 for(let i=0;i<6;i++){
   const b=i*pi/3+pi/6
   const q=no(a,S(b)*6.83,.08,C(b)*6.83);q.rotation.y=b
   modelo(q,k=>{
    k.cyl(.31,.51,.31,pedra,[0,.155,0],undefined,8)
    k.cyl(.305,.267,.73,ferro,[0,.595,0],undefined,8)
    k.cyl(.51,.246,.33,lat,[0,1,0],undefined,8)
    for(let j=0;j<8;j++){
      const t=j*pi/4
      k.gem(.188,pedra,[.413*S(t),1.17,.413*C(t)],[.51,1.72,.52],[0,t,0])
      k.gem(.115,lat,[.29*S(t),.547,.29*C(t)],[.62,1.62,.42],[0,t,0])
    }
   })
   const pedraViva=no(q,0,1.5,0);altares.push(pedraViva)
   modelo(pedraViva,k=>{k.gem(.247,i===1||i===4?agua:chama,[0,0,0],[.83,1.68,.83]);k.tor(.288,.018,'#ffe69b',[0,0,0],[1.23,0,0])},true)
 }
 for(const [x,z,h,rot] of COLUNAS){
   const base=no(a,x,rot?.49:.04,z);base.rotation.y=Math.atan2(x,z);base.rotation.z=rot
   modelo(base,k=>{
     k.cyl(.4,.45,h,pedra,[0,h/2,0],undefined,10)
     for(let j=0;j<10;j++)k.cyl(.065,.082,h*.88,ferro,[.417*S(j*pi/5),h/2,.417*C(j*pi/5)],undefined,6)
     for(const y of [.12,h-.12]){
       k.box(1.05,.23,1.05,pedra,[0,y,0])
       k.cyl(.495,.495,.075,lat,[0,y<h/2?.29:h-.29,0])
     }
   })
 }
 return t=>altares.forEach((q,i)=>{q.position.y=1.57+.099*S(t*2+i);q.rotation.y=t+i})
}
export function gigante(p){
 const corpo=no(p,0,0,0,'Quadril'),tronco=no(corpo,0,.28,0,'Dorso'),cab=no(tronco,0,1.12,.316,'Crânio')
 modelo(corpo,k=>{
   k.ball(.88,ferro,[0,.144,0],[1,.61,.85])
   for(let i=0;i<16;i++){
     const b=i*pi/8
     k.gem(.366,i%2?roxo:madeira,[.81*S(b),.034,.725*C(b)],[.49,1.27,.18],[-.19,b,0])
   }
 })
 modelo(tronco,k=>{
   k.ball(1.005,pele,[0,.527,.07],[1.06,.913,.968],undefined,28)
   k.ball(.86,pele,[0,.853,-.124],[1.43,.687,.94])
   k.ball(.038,'#342329',[0,.39,1.038],[1.5,1,.5])
   k.cyl(1.018,.97,.201,madeira,[0,.199,.043],undefined,32)
   k.box(.35,.271,.1,lat,[0,.199,1.051]);k.box(.21,.141,.1,ferro,[0,.2,1.078])
   for(const s of [-1,1]){
     k.ball(.31,pele,[s*.587,.855,.5],[1.18,.86,1.12])
     k.ball(.116,madeira,[s*.841,.942,.356],[1,4.38,3.01],[.76,0,-s*.35])
     for(let i=0;i<4;i++)k.ball(.043,osso,[s*(.257+i*.087),.586+.079*i,.993-.056*i],[.52,1.53,.47],[0,0,-s*.37])
   }
   k.ball(.33,roxo,[-.961,1.143,.045],[1.29,.72,1.43])
   for(let i=0;i<4;i++)k.cyl(.009,.098,.38,osso,[-1.217+i*.153,1.387,.158], [0,0,.78-i*.24])
 })
 modelo(cab,k=>{
   k.ball(.631,pele,[0,.294,.078],[1.13,1.01,1])
   k.ball(.47,pele,[0,.011,.309],[1.34,.94,1.05])
   k.ball(.381,'#371625',[0,-.016,.751],[1.21,.46,.245])
   k.ball(.322,pele,[0,-.154,.677],[1.36,.38,.57])
   for(const s of [-1,1]){
     k.gem(.313,pele,[s*.73,.317,0],[1.28,.55,.41],[0,0,.4*s])
     k.ball(.161,ferro,[s*.262,.342,.658],[1.26,.78,.48],[0,0,s*.32])
     k.ball(.084,'#ffb323',[s*.254,.342,.726],[1,.74,.44])
     k.ball(.034,'#241324',[s*.242,.344,.756],[.71,1.34,.47])
     k.ball(.112,['#39412a','#787f36'],[s*.269,.478,.651],[2.38,.91,.72],[0,0,.39*s])
     k.cyl(.038,.116,.299,osso,[s*.346,.026,.855],[.12,0,-s*.255])
     k.cyl(.017,.079,.211,osso,[s*.397,.236,.872],[-.16,0,-s*.13])
     for(let j=0;j<2;j++)k.cyl(.057,.018,.113,osso,[s*(.061+j*.118),.082,.851],[0,0,.14*s])
     k.cyl(.02,.161,.379,osso,[s*.438,.814,.183],[-.31,0,-.38*s])
     k.tor(.122,.032,lat,[s*.788,.174,.069])
   }
   k.ball(.173,['#7a452c','#c78245'],[0,.241,.79],[1.46,.87,.84])
   for(const s of [-1,1])k.ball(.051,ferro,[s*.124,.218,.901])
   k.tor(.109,.028,lat,[0,.146,.933])
   for(let j=0;j<9;j++)k.gem(.181,ferro,[(j-4)*.037,.933,-.23+.059*j],[.71,1.74,.63],[.11,0,.32])
   for(let i=0;i<3;i++)k.ball(.044,'#64512a',[.46+i*.052,.12-i*.061,.628-i*.025])
 })
 const mochila=no(tronco,0,.826,-1.015,'Cangalha')
 modelo(mochila,k=>{
   for(let i=-3;i<=3;i++)k.box(.206,1.4+.061*C(i*5),.639,i%2?madeira:['#623834','#cb7644'],[i*.218,0,0])
   for(const s of [-1,1]){
     k.box(1.68,.132,.726,ferro,[0,s*.481,0])
     k.box(.128,1.57,.727,madeira,[s*.721,0,0])
     for(let i=-3;i<=3;i++)k.ball(.038,lat,[i*.221,s*.48,-.37])
   }
   k.box(1.71,.114,.103,lat,[.34,.709,.018])
   k.box(1.553,.13,.088,madeira,[0,0,-.382],[0,0,.573])
   k.cyl(.151,.151,1.175,roxo,[0,.831,0],[0,0,pi/2])
 })
 const lan=no(p),brilho=no(lan)
 modelo(lan,k=>{
   k.tor(.14,.027,lat,[0,0,0])
   for(const y of [-.183,-.651])k.cyl(.253,.259,.086,ferro,[0,y,0],undefined,8)
   k.cyl(.091,.267,.124,lat,[0,-.111,0],undefined,8)
   for(let i=0;i<8;i++)k.cyl(.018,.018,.48,ferro,[.209*S(i*pi/4),-.41,.209*C(i*pi/4)])
 })
 modelo(brilho,k=>k.cyl(.198,.198,.45,'#ffba38',[0,-.417,0],undefined,8),true)
 const pa=no(p,0,0,0,'Pá')
 modelo(pa,k=>{
   k.cyl(.061,.058,2.37,madeira,[0,.286,0])
   for(const y of [-.876,-.54,.44,1.426])k.cyl(.081,.081,.134,lat,[0,y,0])
   k.tor(.156,.037,ferro,[0,-1.038,0])
   k.ext([[-.122,1.264],[-.398,1.37],[-.421,1.813],[-.309,2.07],[0,2.225],[.311,2.079],[.416,1.812],[.394,1.37],[.123,1.265]],.113,['#352c43','#aabbc7'],[0,0,0])
   k.gem(.356,ferro,[0,1.581,.093],[.32,1.31,.17])
   for(const s of [-1,1])k.ball(.042,lat,[s*.24,1.499,.087])
 })
 const lados=[-1,1].map(s=>{
   const a=no(p,0,0,0,'Ombro'+s),b=no(p,0,0,0,'Cotovelo'+s),m=no(p,0,0,0,'Mão'+s),c=no(p,0,0,0,'Coxa'+s),d=no(p,0,0,0,'Canela'+s),f=no(p,0,0,0,'Pé'+s)
   modelo(a,k=>k.ball(.351,pele,[0,.418,0],[1,2.02,1]))
   modelo(b,k=>{
     k.ball(.286,pele,[0,.486,0],[1,2.196,1])
     for(let i=0;i<5;i++)k.cyl(.309-i*.018,.324-i*.017,.104,i%4?madeira:lat,[0,.401+.119*i,0])
   })
   modelo(m,k=>{
     k.ball(.248,pele,[0,0,0],[1.09,.97,1])
     for(let j=-1;j<=1;j++)k.ball(.088,pele,[j*.133,-.048,.161],[1,1.51,1])
     k.ball(.124,pele,[-s*.191,0,.103])
   })
   modelo(c,k=>k.ball(.356,ferro,[0,.489,0],[1,1.867,1]))
   modelo(d,k=>{k.cyl(.214,.289,.971,madeira,[0,.511,0]);for(let i=0;i<3;i++)k.cyl(.269,.284,.119,i===1?roxo:lat,[0,.34+i*.159,0])})
   modelo(f,k=>{k.ball(.266,pele,[0,0,.071],[1.19,.773,1.683]);for(let j=-1;j<=1;j++)k.gem(.103,osso,[j*.155,-.08,.436],[.82,.78,1.28])})
   return {s,a,b,m,c,d,f}
 })
 const dir=new V(),mid=new V(),bend=new V(),yAxis=new V(0,1,0),start=new V(),tmp=new V(),apoio=new V(),gancho=new V()
 function trecho(q,x,y){dir.subVectors(y,x);q.position.copy(x);q.scale.y=dir.length();q.quaternion.setFromUnitVectors(yAxis,dir.normalize())}
 function ik(a,b,x,y,s,L,perna){
   dir.subVectors(y,x);const len=dir.length();dir.normalize()
   bend.set(s,perna?0:-1,perna?1.51:-.4);bend.addScaledVector(dir,-bend.dot(dir)).normalize()
   mid.lerpVectors(x,y,.5).addScaledVector(bend,Math.sqrt(Math.max(.005,L*L-len*len*.25)))
   trecho(a,x,mid);trecho(b,mid,y)
 }
 let oscil=0,rot=0,fase=0,forca=0,pose=0
 return function(dt,t,k,u,passada=0,tonto=0){
   forca+=((k?0:Math.min(1,passada/1.3))-forca)*Math.min(1,dt*7);fase+=dt*(2.6+passada*2.1)*Math.min(1,forca*2)
   const bate=k==='pa',pisa=k==='tremor',fogo=k==='fogo'
   const carga=bate?jan(u,0,.47,.48,.79):0
   const corte=bate?jan(u,.47,.82,.99,1.37)-jan(u,1.14,1.51,1.71,2.48):0
   const salto=pisa?jan(u,.14,.77,.85,1.04):0,choque=pisa?jan(u,.92,1.06,1.21,1.85):0
   const busca=fogo?jan(u,0,.66,.83,1.52):0,lanca=fogo?jan(u,1.04,1.51,1.62,2.11):0
   const giro=corte*.54-carga*.44+busca*.49
   const inclina=.074+.046*S(t*2)+.203*choque+.137*Math.abs(corte)+.229*lanca
   corpo.position.set(-.327*salto-.182*corte,1.074+.034*S(2.1*t)-.136*carga-.253*choque-.127*lanca,.097*choque)
   corpo.position.y+=.05*Math.abs(S(fase))*forca-.1*tonto;corpo.position.x+=.09*S(fase)*forca
   {const c=k==='salto'?jan(u,0,.35,.5,.62)+jan(u,1.4,1.5,1.7,2.3):0,f=k==='cova'?.12*Math.pow(Math.abs(S((u-.15)*tau)),3):0,g=k==='giro'?jan(u,.15,.7,3,3.5):0;corpo.position.y-=.27*c+f+.12*g;pose=.3*c+f*1.6+.16*g-(k==='salto'?.22*jan(u,.6,.8,1.1,1.4):0)}
   corpo.rotation.y=giro*.24+.11*S(fase)*forca
   tronco.rotation.set(inclina,giro*.76,-.116*corte+.113*salto)
   tronco.rotation.x+=.34*tonto+pose;tronco.rotation.z+=(.06*S(fase))*forca+.13*S(t*2.7)*tonto
   cab.rotation.set(.3*tonto-inclina*.55+.064*S(t*2.32)+.16*choque,-.61*giro+.105*S(t*1.17),.079*C(t*1.88))
   mochila.rotation.x=.042*S(t*2.1-.42)-.15*choque
   corpo.updateMatrix();tronco.updateMatrix();mochila.updateMatrix()
   gancho.set(1.114,.641,.02).applyMatrix4(mochila.matrix).applyMatrix4(tronco.matrix).applyMatrix4(corpo.matrix)
   const solta=fogo?jan(u,.03,.64,5.52,6.18):0
   const arco=fogo?r((u-.73)/.802):0
   const queda=fogo?sat((u-1.53)/.51):0
   const ang=.26+.08*S(t*2.1)+corte*1.27+(bate?1.19*jan(u,.40,.72,1.67,2.4):0)-carga*.55
   const troca=fogo?jan(u,0,.6,5.6,6.19):0
   pa.position.set(.08-.91*troca,1.597+.26*carga+.042*S(t*2.1)+.128*salto-.172*choque,1.196-.426*troca)
   pa.rotation.set(.17-.08*troca,ang,1.165+.41*Math.abs(corte)-.89*troca,'YXZ')
   // Golpes do jogo: cavar, girar com a pá esticada e pular
   const cava=k==='cova'?jan(u,0,.3,2.05,2.6):0,fura=k==='cova'?Math.pow(Math.abs(S((u-.15)*tau)),3)*cava:0
   const roda=k==='giro'?jan(u,.15,.7,3,3.5):0,ergue=k==='salto'?jan(u,.05,.5,1.2,1.42):0,crava=k==='salto'?jan(u,1.25,1.45,1.75,2.4):0,ar=k==='salto'?jan(u,.55,.75,1.2,1.45):0
   const w=Math.max(cava,roda,ergue,crava)
   if(w>0){
     const X=(cava*(1.75+.5*fura)+roda*1.52-ergue*.45+crava*2.15)/Math.max(.001,cava+roda+ergue+crava),L=T.MathUtils.lerp
     pa.rotation.set(L(pa.rotation.x,X,w),L(pa.rotation.y,0,w),L(pa.rotation.z,.12,w),'YXZ')
     pa.position.x=L(pa.position.x,.1,w);pa.position.y+=.85*ergue-.42*fura-.3*crava+.12*cava;pa.position.z+=.12*roda-.25*ergue+.1*crava
   }
   pa.updateMatrix()
   for(const {s,a,b,m,c,d,f} of lados){
     const q=s===1?salto:0
     const pz=S(fase+(s>0?pi:0)),pe=Math.max(0,C(fase+(s>0?pi:0)));f.position.set(.571*s-.178*q,.212+.613*q+.24*pe*forca,.183*s*(1-forca)+.315*q+.47*pz*forca);if(ar){f.position.y+=.3*ar;f.position.z-=.22*ar*(s>0?1:.3)}f.rotation.set(.21*q-.3*pe*forca+.5*ar,.292*s,0)
     start.set(s*.434,.032,0).applyMatrix4(corpo.matrix);ik(c,d,start,f.position,s,.548,true)
     m.position.set(0,-s*.517,0).applyMatrix4(pa.matrix)
     if(s>0){
       apoio.copy(gancho).lerp(tmp.set(1.06,2.135,1.42),arco)
       apoio.y+=.945*S(arco*pi)
       m.position.lerp(apoio,solta)
       if(fogo&&u>1.53)m.position.lerp(tmp.set(1.31,1.441,.516),jan(u,1.53,2.29,5.45,6.15))
     }
     start.set(s*.943,.847,.073).applyMatrix4(tronco.matrix).applyMatrix4(corpo.matrix)
     ik(a,b,start,m.position,s,.868,false)
   }
   oscil+=(.025*S(t*3)-.21*corte-rot)*dt*52;oscil*=Math.exp(-dt*5);rot+=oscil*dt
   lan.position.copy(gancho);lan.rotation.z=rot
   lan.scale.setScalar(fogo?1-jan(u,2.035,2.072,5.71,6.199):1)
   if(fogo&&u>=.67&&u<2.05){
     lan.position.copy(apoio);lan.position.z+=queda*.648
     lan.position.y+=.69*S(queda*pi)-1.439*queda*queda;lan.rotation.z=rot+tau*queda
   }
   return lados[1].f.position
 }
}

// ---------- cinzas, fendas e fumaça ----------

const {sin,cos,PI}=Math;
const frac=x=>x-Math.floor(x),noise=i=>frac(sin(17.173*i+84)*43758.54)
const ease=x=>T.MathUtils.smoothstep(x,0,1)

// Um lote por geometria. O relógio do golpe controla pausa e câmera lenta.
export function cinzas(fx,root){
 const dummy=new T.Object3D(),color=new T.Color(),lotes=[]
 function lote(geo,cap,paleta){
   const pos=geo.attributes.position,cores=[]
   for(let i=0;i<pos.count;i++){
     let luz=pos.getY(i)-.29*pos.getX(i)+.17*pos.getZ(i)
     if(geo.type==="DodecahedronGeometry")luz=pos.getY(i)<-.47?-1:.26+.4*geo.attributes.normal.getY(i)-.2*geo.attributes.normal.getX(i)
     color.set(paleta[luz>.51?2:luz>-.19?1:0])
     cores.push(color.r,color.g,color.b)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(cores,3))
   const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({vertexColors:true}),cap)
   m.count=0;m.frustumCulled=false;m.userData.proprio=true;fx.add(m);lotes.push(m)
   return (x,y,z,w,h,d,cor,ry=0,rx=0,rz=0)=>{
     if(w<=0||h<=0||d<=0)return
     dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.scale.set(w,h,d)
     dummy.updateMatrix();m.setMatrixAt(m.count,dummy.matrix);m.setColorAt(m.count++,color.set(cor))
   }
 }
 const rocha=lote(new T.DodecahedronGeometry(1),160,[0xff5015,0x594354,0xb08d7c])
 const bruma=lote(new T.IcosahedronGeometry(1,1),390,[0x827384,0xd2bcc1,0xffffff])
 const risco=lote(new T.OctahedronGeometry(1),360,[0xff8727,0xffde75,0xffffff])
 const fenda=lote(new T.BoxGeometry(1,1,1),180,[0xff6218,0xff7813,0xffde68])
 const reduz=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 function sismo(q,R,pe){
   const x=pe.x,z=pe.z,fim=1-ease((q-1.22)/.59)
   // Fraturas irregulares que se abrem a partir do calcanhar.
   for(let i=0;i<20;i++){
     const a=i*PI/10+noise(i)*.18
     let px=x,pz=z
     for(let j=1;j<=8;j++){
       const b=a+.16*(noise(i*81+j)-.5),d=j*(.36+.31*noise(i+42))
       const nx=x+d*sin(b),nz=z+d*cos(b),dx=nx-px,dz=nz-pz
       const w=(.17-.018*j)*fim*ease((R+.48-d)*4)
       fenda(px+dx/2,.025,pz+dz/2,w,.025,Math.hypot(dx,dz)+.04,0xffffff,Math.atan2(dx,dz))
       px=nx;pz=nz
     }
   }
   for(let i=0;i<54;i++){
     const a=i*2.4,d=.68+1.95*Math.sqrt(i/54),u=q-d*.102
     if(u<0)continue
     const v=noise(i),k=ease(u*11)*fim,w=(.27+.25*v)*k
     const y=k*(.08+.26*v+.47*Math.max(0,1-((u-.17)/.17)**2))
     const X=x+d*sin(a),Z=z+d*cos(a)
     rocha(X,y,Z,w,w*(.62+v),w*.88,0xffffff,a,.17+.45*v)
     risco(X,.068,Z,w*1.19,.078*k,w*1.29,0xffa32a,a)
   }
   for(let i=0;i<90;i++){
     const a=i*2.4,u=q-.18*noise(i),v=noise(i+9),d=.6+(2+v*4)*u
     const y=u*(3+noise(i+30)*6-8*u)
     if(y<=0)continue
     const k=(.046+v*.114)*Math.min(1,y*4)
     rocha(x+d*sin(a),y,z+d*cos(a),k,k*.71,k*.91,0xffebca,a+u*7,u*11)
     risco(x+d*cos(a),y*.75,z-d*sin(a),.021,.14,.025,0xffed93,a+PI/2,u*3)
   }
   // A crista de poeira acompanha o raio usado pelo dano.
   for(let i=0;i<72;i++){
     const a=i*PI/36,v=noise(i),d=R-.52*v,k=ease(q*4)*(1-ease((q-1.18)/.38))
     const w=(.21+.42*v)*k
     for(let j=-1;j<2;j++){
       const b=a+j*.046
       bruma(x+d*sin(b),w*(.42+.24*cos(i+q*8)),z+d*cos(b),w,w*(j?.53:.93),w*.74,j?0xffd7a1:0xffefd1,b,q*4+i)
     }
     risco(x+R*sin(a),.14,z+R*cos(a),R*.071*k,.041*k,.094,0xffed90,a)
   }
 }
 function incendio(t){
   const fim=1-ease((t-3.09)/1.02)
   for(let i=0;i<94;i++){
     const a=i*2.4,d=1.3+5.64*Math.sqrt(i/94),x=d*sin(a),z=d*cos(a)
     const u=t-Math.hypot(x-.87,z-1.7)*.178
     if(u<0||Math.hypot(Math.abs(x)-4.73,z)<2.54||Math.hypot(x,z)<2.22)continue
     const v=noise(i),f=frac(u*.72+v),k=ease(u*4)*fim
     const w=k*(.18+.31*v)*sin(PI*f)**.62
     const X=x+.41*f*sin(i+t*3),Y=.31+f*(1.28+v),Z=z+.24*f
     for(let j=-1;j<=1;j++){
       bruma(X+j*w*.62,Y-Math.abs(j)*w*.4,Z+j*w*.3,w*.92,w*(j?.66:1.12),w*.87,
          f<.23?0x974332:f<.67?0x342e36:0x645e67,i,t*.47)
     }
     for(let j=0;j<3;j++){
       const b=frac(u*(.66+.15*j)+v+j*.34)
       risco(x+.37*sin(a+b*5),.46+b*2.39,z+.42*cos(i+b*4),.026*k,.114*k,.026*k,j?0xffc14a:0xfffde3,a,.43*sin(i+t))
     }
   }
 }
 return (ter,q,R,pe,inc,t)=>{
   const impacto=ter?q:inc?t:-1
   const k=reduz||impacto<0?0:(ter?.124:.063)*Math.exp(-impacto*5)
   root.position.set(k*sin(impacto*83),k*sin(impacto*103),k*sin(impacto*72))
   for(const m of lotes)m.count=0
   if(ter&&q>=0)sismo(q,R,pe)
   if(inc&&t>=0)incendio(t)
   for(const m of lotes)if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 }
}
