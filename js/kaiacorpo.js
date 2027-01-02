// Corpo da Dread Knight: a Kaia • Guarda da Camélia, copiada do Yoka Studio (30/12/2026). O original de lá não muda.
import {viraArma} from './anima-estilos.js'
import {uniforme} from './kaiaroupa.js'
import {HAIR,DYE,PELE} from './chars.js'
import {marchaKaia} from './kaiamarcha.js'
import * as T from 'three'
import {Esgrima} from './esgrima.js'
import {Capa} from './pele.js'
import {Kit,mesh,TM} from './mats.js'
const {sin:S,cos:C,PI}=Math,V=T.Vector3,dupla=[-1,1]
const preto='#191626',seda='#393344',fio='#564b63',rubi='#c1102c',vinho='#660e28',ouro='#e9ac50',luz='#ffe5a0'
function mecha(k,pts,w,cor,esp=.44,raiz=.6,fim=.012){
 const path=new T.CatmullRomCurve3(pts.map(p=>new V(...p))),n=pts.length*3,m=8
 const pos=[],idx=[],normal=new V(0,0,1)
 if(Math.abs(path.getTangent(0).z)>.82)normal.set(0,1,0)
 for(let i=0;i<=n;i++){
  const u=i/n,p=path.getPoint(u),d=path.getTangent(u),l=new V().crossVectors(d,normal).normalize()
  normal.crossVectors(l,d).normalize()
  const r=w*(u<.32?raiz+(1-raiz)*Math.sin(u/.32*PI/2):fim+(1-fim)*Math.cos((u-.32)/.68*PI/2))
  for(let j=0;j<m;j++){
   const a=j*2*PI/m
   pos.push(...p.clone().addScaledVector(l,r*C(a)).addScaledVector(normal,r*esp*S(a)).toArray())
   if(i){const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m;idx.push(a,a+m,b,b,a+m,b+m)}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
 k.add(g,cor)
}
export function corda(k,p,r,c){k.add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new V(...a))),p.length*3,r,6,false),c)}

export function selo(k,x,y,z,r){
 k.cyl(r,r,.022,ouro,[x,y,z],[PI/2,0,0],24)
 k.tor(r*.91,.005,luz,[x,y,z+.012])
 k.ball(r*.8,vinho,[x,y,z+.009],[1,1,.17])
 for(let i=0;i<5;i++){
  const a=i*PI*.4
  k.ball(r*.213,[ouro,luz],[x+r*.46*S(a),y+r*.46*C(a),z+.023],[1,1.55,.44],[0,0,-a],8)
 }
 k.ball(r*.18,luz,[x,y,z+.028])
}
function katana(k){
 k.cyl(.024,.023,.362,vinho,[0,-.036,0])
 for(let i=0;i<11;i++){
  const y=-.192+i*.029
  k.tor(.024,.004,preto,[0,y,0],[1.57,.34,0],10)
  for(const s of dupla)k.gem(.009,luz,[s*.024,y,0],[.5,1.23,1])
 }
 for(const y of [-.224,.126,.162])k.cyl(.031,.03,.025,ouro,[0,y,0])
 k.cyl(.083,.083,.016,preto,[0,.142,0],undefined,24)
 k.tor(.083,.007,ouro,[0,.142,0],[PI/2,0,0])
 for(let i=0;i<8;i++)k.ball(.011,luz,[.059*S(i*.785),.15,.059*C(i*.785)])
 // Lâmina curva com dorso azulado e fio de prata
 const courbe=t=>.098*t*t
 const bande=(z,w,col)=>{
  const bord=[]
  for(let i=0;i<=22;i++){const t=i/22;bord.push([courbe(t)+z*(1-t*.23),t*.965])}
  bord.push([.121,1.037])
  for(let i=22;i>=0;i--){const t=i/22;bord.push([courbe(t)+(z+w)*(1-t*.23),t*.965])}
  k.ext(bord,.013,col,[0,.166,0],[0,0,0],1,.0004)
 }
 bande(-.034,.014,'#65719b');bande(-.02,.038,['#a8bfdc','#f4fbff']);bande(.018,.015,'#ffffff')
}
// Cor escolhida na criação: o cabelo tem três tons e a roupa tem três vermelhos. Sem escolha, ficam os da Kaia
const tom=(c,l,s=1)=>{const o=new T.Color(c),q={};o.getHSL(q,T.SRGBColorSpace);return '#'+o.setHSL(q.h,Math.min(1,q.s*s),Math.min(.97,q.l*l),T.SRGBColorSpace).getHexString()}
export function kaia(h){
 const J=h.J,L=h.look||{},hc=L.hc===8||L.hc===undefined?0:HAIR[L.hc],ty=DYE[L.dy]
 const preto=hc?tom(hc,.62):'#191626',seda=hc||'#393344',fio=hc?tom(hc,1.22):'#564b63',c1=hc?tom(hc,.95):'#37304c',c2=hc?tom(hc,1.08):'#433950',c3=hc?tom(hc,1.14):'#493e60',c4=hc?tom(hc,.78):'#292035'
 const roupa={pele:PELE[L.sk]||PELE[0],...(ty?{cereja:ty,carmim:tom(ty,.6),vivo:tom(ty,1.2)}:{})}
 const owned=[],locks=[]
 function add(parent,name,fn,mat=TM.base,ol=false){
  const k=new Kit();fn(k)
  const g=k.geo(),obj=ol?mesh(g,mat):mesh(g,mat,null)
  owned.push(g);obj.name=name;parent.add(obj);return obj
 }
 for(const m of h.pele)m.visible=false
 const vest=h.roupa||{},temCapa=!!h.pano&&!!(vest.out||vest.peito)&&!vest.mico?.peito
 for(const o of vest.cabelo||J.head.children.slice(2))o.visible=false
 if(h.chap&&!vest.out&&!vest.peito)h.chap.visible=false
 h.wp.visible=false
 // com armadura ou skin fica a capa que já vem com ela; a da Kaia espera escondida
 const dela=temCapa?h.pano:null
 if(h.pano&&!dela){J.chest.remove(h.cape);h.pano.dispose()}
 h.pano=new Capa(J.chest,1.032,.84,ty||'#df1231',ty?tom(ty,.6):'#86122c',false);h.cape=h.pano.mesh
 h.cape.name='Manto de escarlate'
 h.cape.visible=false
 // Cobrir o topo e ligar a risca à franja sem depender do quepe.
 add(J.head,'Coroa de mechas',k=>{
  k.ball(.424,[preto,c1],[0,.406,-.057],[1.022,.955,.945],undefined,40)
  for(const s of dupla){
   for(let i=0;i<6;i++){
    const a=.64+i*.403
    const pts=[.06,.51,.88,1.29,1.68,1.98].map((t,j)=>{
     const az=a+.25*S(t*1.6)+.06*i*t
     const r=j===5?.91:1
     return [s*.424*S(t)*S(az)*r,.41+.397*C(t),-.055+.399*S(t)*C(az)*r]
    })
    mecha(k,pts,.086,[preto,i%2?seda:c2],.41)
   }
   for(let i=0;i<4;i++){
    const a=.069*i,dx=s*a
    mecha(k,[[dx*.6-.04,.79,.032],[dx-.025,.726,.202],[dx*1.29,.593,.309-.16*a],[dx*1.54+.064,.486+a*.39,.32-.28*a]],
      .069,[preto,i%2?seda:c3],.48)
   }
  }
  mecha(k,[[-.085,.792,.02],[.027,.866,.008],[.143,.84,-.008],[.21,.825,-.022]],.025,[preto,fio],.56)
 })
 const presilha=add(J.head,'Presilha • Camélia',k=>{
  for(let i=0;i<5;i++){
   const a=2*PI*i/5
   k.ball(.041,[vinho,'#ff425d'],[.048*S(a),.048*C(a),0],[1,1.39,.51],[0,0,-a])
  }
  selo(k,0,0,.012,.043)
  for(const s of dupla)corda(k,[[0,0,-.014],[s*.047,-.097,-.014],[s*.054,-.138,.006]],.007,ouro)
 })
 presilha.position.set(.329,.549,.321);presilha.rotation.set(-.22,.68,.34)
 add(J.head,'Franja de seda',k=>{
  k.ball(.362,[preto,seda],[0,.308,-.181],[1.1,.98,.75])
  for(const s of dupla)for(let i=0;i<4;i++){
   const z=.103-i*.074
   mecha(k,[[s*.316,.592,z],[s*.393,.34,z-.017],[s*.359,.143,z-.08],[s*.301,-.091,z-.199]],.083,[preto,seda],.73)
  }
  k.ball(.409,[preto,seda],[0,.438,-.093],[1.035,.886,.839])
  for(const s of dupla){
   for(let i=0;i<4;i++){
    const d=i*.038
    mecha(k,[[s*.09,.629,.222],[s*.215,.548,.323-d],[s*.338,.419+d,.238-d],[s*(.451-d*.38),.477+d,.125-d]],.079,[preto,i%2?fio:seda],.53)
   }
  }
  for(let i=-1;i<=1;i++){
   const a=i*.064
   mecha(k,[[a-.105,.614,.233],[a-.058,.482,.34],[a-.011,.347+.041*i,.394],[.106+a,.266+.057*i,.381]],.072,[preto,i===0?fio:seda],.4)
  }
 })
 function lock(name,x,y,z,w,phase,fn){
  const obj=add(J.head,name,fn);obj.position.set(x,y,z)
  const {position,normal}=obj.geometry.attributes
  const comprimento=w<.5?.73:1
  const pesos=Float32Array.from({length:position.count},(_,i)=>T.MathUtils.smoothstep(-position.getY(i)/comprimento,.24,1))
  obj.geometry.boundingSphere.radius+=.28
  locks.push({obj,w,phase,v:0,q:0,px:0,pz:0,vx:0,vz:0,pesos,
   pontos:position.clone(),normais:normal.clone()})
 }
 for(const s of dupla){
  lock('Ondas laterais',s*.34,.465,.074,.45,s,k=>{
   for(let i=0;i<3;i++){
    const a=i*.038
    mecha(k,[[0,.048,0],[s*.049,-.201,.066-a],[s*(.072+a),-.39,.083],[s*(.176-a),-.578,.214-a],[s*(.151-a),-.738+i*.039,.231]],.069,[preto,i===1?fio:seda],.62)
   }
   mecha(k,[[0,.01,0],[s*.019,-.163,.163],[s*.046,-.35,.159],[s*-.02,-.546,.229]],.032,[seda,preto])
  })
 }
 for(let i=-5;i<=5;i++){
  const a=i/5,x=a*.348,z=-.357+.186*a*a,len=.997-.146*a*a+.084*C(i*4)
  lock('Cascata '+(i+6),x,.464,z,.83+.15*C(i*2),i*.86,k=>{
   for(const j of [-1,1]){
    const path=[[0,.125,0],[x*.08,-.102,-.085],[x*.26,-len*.48,-.112],[x*.41+j*.044,-len*.82,-.183+.043*j],[x*.72+j*.051,-len-.041*j,-.14+.043*S(i)]]
    mecha(k,path,.088,[preto,j===1?seda:c4],.74)
   }
  })
 }
 // A cintura termina na base das costelas. O peito gira acima desse apoio.
 const lombar=new T.Group()
 lombar.name='Lombar • Kaia'
 J.hip.add(lombar)
 uniforme(J,lombar,add,corda,selo,{...roupa,...h.palTraje})
 // Katana do Studio na mão dela, ou a Lua de Aço de sempre
 const kat=h.kat;if(kat){h.kat=null;const w=h.wp;h.wp=new T.Group();h.wp.glow=w.glow;h.wp.add(new T.Mesh(w.children[0].geometry,TM.metal));h.wp.visible=false;J.hR.add(h.wp);kat.g.rotation.set(0,0,0);kat.g.visible=true}
 const espada=kat?kat.g:add(J.hR,'Katana • Lua de Aço',katana,TM.metal)
 if(kat)J.hR.add(espada)
 let time=0,mov=0,peso=1
 const pano=h.pano
 // Simular o manto somente depois de definir a posição final dos ombros.
 h.pano=dela
 const apoio=new V(),base=new T.Quaternion(),mirar=new T.Quaternion()
 const dobra=.126
 const mola=(freq,amort)=>{
  let x=0,v=0
  return (destino,dt)=>{
   const n=Math.max(1,Math.ceil(dt*120)),passo=Math.min(dt,.12)/n
   for(let i=0;i<n;i++){
    v+=((destino-x)*freq*freq-2*amort*freq*v)*passo
    x+=v*passo
   }
   return x
  }
 }
 const bacia=mola(24,.86),torax=mola(18,.83),curva=mola(15,.9),olhar=mola(21,.86)
 // O punho armado acompanha o ombro com mais atraso que o braço livre.
 const cotoveloR=mola(34,.81),cotoveloL=mola(43,.78)
 const punhoL=mola(32,.82),punho=mola(27,.79),ponta=mola(20,.79)
 const limite=T.MathUtils.clamp
 const q=new T.Quaternion(),inversa=q.clone(),alvo=q.clone(),dir=new V(),up=new V(0,1,0)
 const fioLocal=new V(),dobrado=new V(),dobraMecha=new T.Quaternion()
 const esg=new Esgrima(h,espada)
 h.tip=(v,b)=>{espada.localToWorld(v.set(.12,1.19,0));espada.localToWorld(b.set(0,.2,0))}
 h.boca=v=>{espada.updateWorldMatrix(true,false);return espada.localToWorld(v.set(.1,1.1,0))}
 const marcha=marchaKaia(h)
 return {marcha,esg,espada,lombar,presilha,capa:v=>{h.cape.visible=v},
  // antes: zera o que a camada da Kaia mexeu; depois: põe o jeito dela por cima do corpo comum
  antes(){
   J.chest.position.set(0,0,0)
   J.hR.rotation.set(0,0,0);J.hL.rotation.set(0,0,0)
  },
  depois(dt,e={}){
   time+=dt;h.wp.visible=false;if(kat)kat.tick(dt)
   const run=Math.min(1,e.v||0),livre=!(h.act&&!h.soft||e.down||h.em||e.ride)
   marcha.aplicar(dt,e,livre)
   mov+=(run-mov)*(1-Math.exp(-dt*9))
   peso+=((livre?1:0)-peso)*(1-Math.exp(-dt*22))
   const resp=S(time*2.61)*(1-marcha.peso),passo=S(h.ph),sw=h.hm.uSw.value
   function pose(o,x,y,z,w=peso){o.quaternion.slerp(q.setFromEuler(rot.set(x,y,z)),w)}
   const ritmo=limite(h.sp,0,1),arranque=limite(h.ac,-.75,.8)
   const lado=curva(limite(e.tr||0,-2,2)*ritmo,dt)
   const ar=S(h.fr)*(1-marcha.peso),onda=C(2*h.ph-1.9)
   const eixo=bacia(.013+.145*ritmo+.087*arranque+.012*onda*ritmo,dt)
   const inclinacao=torax(.012+T.MathUtils.lerp(.277*ritmo,marcha.inclinacao*PI/180,marcha.peso)+.15*arranque+.016*ar,dt)
   const foco=olhar(.012+.028*ritmo+.027*arranque-.011*ar,dt)
   // O pé direito toca em π/2. O ombro oposto começa a voltar antes do apoio.
   const fase=h.ph+.79*ritmo
   const impulso=mov*mov*(3-2*mov)
   const amplitude=limite(mov*(.71+.29*ritmo+.105*arranque),0,1.08)
   const arco=S(fase)*(.88+.12*S(fase)**2)
   const atrasoR=cotoveloR(amplitude*S(fase-.12),dt)
   const atrasoL=cotoveloL(amplitude*S(fase-.09),dt)
   const carga=punho(amplitude*arco*(1-.29*impulso),dt)
   const lamina=ponta(carga-.34*arranque,dt)
   // com o estilo da katana ligado, tronco, braços e lâmina vêm de anima-estilos.js; aqui ficam a cintura e as pernas
   const ew=h.es?h.es.w:0,w=(e.down||e.ride?0:peso)*(1-ew)
   lombar.quaternion.identity()
   if(w>.001){
    // Cadeia quadril → lombar → tórax. A passada e o IK das pernas ficam intactos.
    base.copy(J.root.quaternion).multiply(J.hip.quaternion).invert()
    lombar.quaternion.slerp(q.setFromEuler(rot.set(eixo,.53*J.hip.rotation.y,-.038*lado)).premultiply(base),w)
    const giro=-(.157+.048*impulso)*amplitude*S(fase+.21)+.035*S(time*1.24)*(1-ritmo)*(1-marcha.peso)
    const balanco=(.057+.012*impulso)*amplitude*S(h.ph-.71)-.088*lado
    q.setFromEuler(rot.set(inclinacao+(.029-.006*impulso)*ritmo*S(2*h.ph-.41),giro,balanco,'YXZ')).premultiply(base)
    J.chest.quaternion.slerp(q,w)
    apoio.set(0,dobra,0).applyQuaternion(lombar.quaternion)
    J.chest.position.set(0,-dobra,0).applyQuaternion(J.chest.quaternion).add(apoio).multiplyScalar(w)
    // Olhar adiante mesmo na compressão da passada. A cabeça antecipa a curva.
    mirar.copy(J.chest.quaternion).invert().multiply(base)
    mirar.multiply(q.setFromEuler(rot.set(foco+.009*onda*ritmo,.085*(1-ritmo)*(1-marcha.peso)*S(time*1.1)+.116*lado,-.027*lado+.01*passo*ritmo,'YXZ')))
    J.head.quaternion.slerp(mirar,w)
    // Na recuperação, fechar o cotovelo encurta a alavanca e libera o joelho.
    const retorno=amplitude*C(fase-.22)
    const frente=amplitude*arco
    // O braço armado mantém a altura do cabo enquanto o braço livre conduz a passada.
    const solto=1-.71*impulso
    pose(J.aR,-.082+.38*mov+.032*impulso+.765*frente*solto,.075-.13*frente*solto,-.31-.18*impulso+.105*frente*solto,w)
    pose(J.fR,-.64-.043*resp-1.005*impulso+(.38*atrasoR-.14*retorno)*solto,.11*impulso,-.12*impulso,w)
    pose(J.aL,-.17+.33*mov-.926*frente,-.17+.13*mov-.14*frente,.65-.39*impulso-.08*frente,w)
    pose(J.fL,-.78-.61*impulso-.198*atrasoL+.129*retorno,.22-.31*impulso,-.97+.85*impulso,w)
    pose(J.hR,(.21*carga-.09*lamina)*solto,.1*retorno*solto,-.075*impulso,w)
    pose(J.hL,-.14*punhoL(atrasoL,dt),.08*retorno,.06*impulso,w)
    for(const n of ['R','L']){
     const sinal=n==='R'?-1:1
     J['a'+n].position.lerp(h.omb[n==='R'?0:1],marcha.peso)
     J['a'+n].position.y+=w*(.018*sinal*frente+.009*impulso*onda)
     J['a'+n].position.z+=w*.028*sinal*frente
    }
   }
   if(ew>.001){
    lombar.quaternion.slerp(q.identity().slerp(J.chest.quaternion,.45),ew)
    apoio.set(0,dobra,0).applyQuaternion(lombar.quaternion)
    J.chest.position.lerp(dir.set(0,-dobra,0).applyQuaternion(J.chest.quaternion).add(apoio),ew)
   }
   // A compensação do pescoço no combo já desloca o tórax.
   // Evitar somar o balanço lateral duas vezes em velocidade de corrida.
   if((e.down||e.ride||h.em)&&esg.ativo)esg.para(1)
   const lutando=esg.w>.4
   if(!lutando)marcha.limitar()
   esg.poe(dt,mov)
   marcha.assentar(dt,e.ride||e.down||h.em||h.act&&!h.soft||esg.w>.02)
   if(h.cape.visible)pano.tick(dt,h.g.position.y)
   // Orientação da lâmina no espaço da personagem com retorno à mão durante golpes.
   h.g.getWorldQuaternion(q);J.hR.getWorldQuaternion(inversa).invert().multiply(q)
   dir.set(-.71-.41*S(PI*mov)-.22*carga,-.186+.032*resp+.044*mov+.168*lamina-.085*(carga-lamina),.735-1.99*mov).normalize()
   // Aponta para trás já no passo lento, preservando corrida, repouso e cortes.
   const andando=T.MathUtils.smoothstep(mov,0,.18)*(1-T.MathUtils.smoothstep(mov,.46,1))
   dir.lerp(fioLocal.set(-.33-.085*carga,-.086+.06*lamina,-1).normalize(),andando).normalize()
   alvo.setFromUnitVectors(up,dir)
   espada.quaternion.copy(h.wp.quaternion).slerp(inversa.multiply(alvo),peso)
   viraArma(h,espada)
   esg.lamina(dt)
   // Forro e dobras. Mantém a barra aberta e atrás do quadril, durante a corrida.
   if(h.cape.visible){
    const pt=pano.g.attributes.position
    for(let i=0;i<pt.count;i++){
     const u=pano.rep[i*3],v=Math.max(0,(.425-pano.rep[i*3+1])/.84)
     const f=v*(.36+.26*mov)
     const x=pt.getX(i)*(1-f)+u*f*1.12
     const limite=.425-v*(.818-.399*mov)
     const queda=Math.min(pt.getY(i),limite+.075*v)
     const y=queda*(1-.65*mov)+limite*.65*mov+v*v*(.044*C(u*13+time*3)+.065*Math.abs(u))
     const z=Math.min(pt.getZ(i),-.155-.23*v-.48*v*mov)-.042*v*C(u*26+v*2+time*2)
     // Recolhe o lado direito da capa junto ao corredor da lâmina.
     const folga=andando*T.MathUtils.smoothstep(-u,.06,.49)*T.MathUtils.smoothstep(v,.25,.76)
     pt.setXYZ(i,x+.245*folga,y,z)
    }
    pano.g.computeVertexNormals();pt.needsUpdate=true
   }
   const n=Math.ceil(Math.min(.1,dt)*90)
   for(const l of locks){
    const r=l.obj.rotation,f=18-5*l.w
    // As raízes seguem a cabeça. A ponta reage mais tarde à aceleração e à curva.
    const p=h.ph+.16*l.phase
    const x=l.w*(.072+(.68+.15*l.w)*mov+.24*arranque+limite(sw.z,-.13,.13)
     +.034*S(time*2.85+l.phase)+.188*mov*C(2*p-.4)-.016*Math.abs(esg.vy)*esg.pose)
    const z=l.w*(limite(sw.x*1.35-.15*lado,-.36,.36)+.044*C(time*2.24+l.phase)+.247*mov*S(p-.32)-.034*esg.vy*esg.pose)
    for(let j=0;j<n;j++){
     const step=Math.min(.1,dt)/n
     l.v+=step*(f*f*(x-r.x)-1.34*f*l.v);r.x+=step*l.v
     l.q+=step*(f*f*(z-r.z)-1.3*f*l.q);r.z+=step*l.q
     l.vx+=step*(132*(-.081*l.v+.115*mov*S(2*p)-l.px)-13*l.vx)
     l.vz+=step*(132*(-.09*l.q-.05*lado-l.pz)-13*l.vz)
     l.px=limite(l.px+step*l.vx,-.32,.32)
     l.pz=limite(l.pz+step*l.vz,-.26,.26)
    }
    const {position,normal}=l.obj.geometry.attributes
    dobraMecha.setFromEuler(rot.set(l.px,0,l.pz))
    for(let i=0;i<position.count;i++){
     const pesoPonta=l.pesos[i]
     fioLocal.fromBufferAttribute(l.pontos,i);fioLocal.y+=.24
     fioLocal.lerp(dobrado.copy(fioLocal).applyQuaternion(dobraMecha),pesoPonta)
     position.setXYZ(i,fioLocal.x,fioLocal.y-.24,fioLocal.z)
     fioLocal.fromBufferAttribute(l.normais,i)
     fioLocal.lerp(dobrado.copy(fioLocal).applyQuaternion(dobraMecha),pesoPonta).normalize()
     normal.setXYZ(i,fioLocal.x,fioLocal.y,fioLocal.z)
    }
    position.needsUpdate=normal.needsUpdate=true
   }
  },
  solta(){pano.dispose();if(kat)kat.solta();owned.forEach(g=>g.dispose())}
 }
}
const rot=new T.Euler()
