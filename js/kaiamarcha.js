// Corpo da Dread Knight: a Kaia • Guarda da Camélia, copiada do Yoka Studio (30/12/2026). O original de lá não muda.
import * as T from 'three'
import {pernaIK} from './pele.js'
const {sin,cos,PI}=Math, tau=2*PI,{clamp,lerp,smoothstep}=T.MathUtils
// Metros, passos/min, fração do ciclo por pé, graus. Passada = dois passos.
export const perfis={
 repouso:{v:0,cad:0,passada:0,apoio:1,inclinacao:0},
 andar:{v:1.6,cad:180,passada:1.6*120/180,apoio:.526,inclinacao:6},
 correr:{v:4.7,cad:240,passada:2.35,apoio:.151,inclinacao:13}
}
export const limites={a:[-105,75,44,60],f:[-148,-4,35,22],h:[-28,32,24,21],
 l:[-103,45,25,30],s:[0,142,0,0],t:[-65,62,28,28],head:[-36,32,50,32],hip:[-15,24,25,15]}
// Contato no tênis. A parte plana da sola termina a 14,5 cm do tornozelo.
export const sola={altura:.064,ponta:.145}
const chaves=[[0,.18,1.02],[.145,.367,1.34],[.293,.125,1.9],[.435,-.317,2.01],[.642,-.913,1.54],[.812,-.759,.95],[1,-.59,.815]]
function recolhe(u,k){
 let i=1
 while(i<chaves.length-1&&u>chaves[i][0])i++
 const a=chaves[i-1],b=chaves[i],p=chaves[Math.max(0,i-2)],q=chaves[Math.min(chaves.length-1,i+1)]
 const h=b[0]-a[0],r=(u-a[0])/h
 return lerp(a[k],b[k],r*r*(3-2*r))+h*r*(1-r)*((1-r)*(b[k]-p[k])/(b[0]-p[0])-r*(q[k]-a[k])/(q[0]-a[0]))
}
export function marchaKaia(h,estilo=null){
 const J=h.J,H=J.hip,ik=[],p=new T.Vector3(),q=new T.Quaternion(),r=new T.Euler()
 const um=new T.Vector3(1,1,1)
 const pernas=['R','L'].map((n,i)=>({n,i,ancora:new T.Vector3(),presa:false,escala:J['l'+n].scale.clone()}))
 // A concentração do giro no tornozelo não deve empurrar a ponta do
 // tênis para baixo do piso ao mudar de animação. Medir após a pose final.
 const peAntes=new T.Quaternion()
 const ossoAnterior=pernas.flatMap(b=>['l','s','t'].map(k=>{
  const obj=J[k+b.n]
  return {obj,rot:obj.quaternion.clone()}
 }))
 let valido=false
 function piso(pe){
  pe.updateWorldMatrix(true,false)
  const m=pe.matrixWorld.elements
  return m[13]-sola.altura*m[5]-Math.abs(m[1])*.048+Math.min(-.06*m[9],sola.ponta*m[9])
 }
 function assentar(dt,bloqueado){
  if(bloqueado){valido=false;return}

  for(const {n} of pernas){
   const l=J['l'+n],s=J['s'+n],t=J['t'+n]
   const dif=h.g.position.y-piso(t)
   if(dif>.00004){
    p.setFromMatrixPosition(t.matrixWorld);p.y+=dif
    J.root.worldToLocal(p)
    pernaIK(H,l.position,p,-s.position.y,-t.position.y,ik)
    peAntes.copy(l.quaternion).multiply(s.quaternion).multiply(t.quaternion)
    l.rotation.set(clamp(ik[0],-1.797,.785),0,clamp(ik[1],-.52,.52))
    s.rotation.set(clamp(ik[2],0,2.477),0,0)
    t.quaternion.copy(l.quaternion).multiply(s.quaternion).invert().multiply(peAntes)
   }
  }
  // Limitar o resultado do IK, inclusive no último quadro da transição.
  // Compensar na pelve somente o resíduo deixado por esse limite.
  if(dt>0&&valido)for(const {obj,rot} of ossoAnterior){
   if(rot.angleTo(obj.quaternion)>21*dt)obj.quaternion.copy(rot.rotateTowards(obj.quaternion,21*dt))
  }
  const falta=h.g.position.y-Math.min(piso(J.tL),piso(J.tR))
  if(falta>.000009)H.position.y+=falta/Math.max(.35,J.root.matrixWorld.elements[5])
  for(const {obj,rot} of ossoAnterior)rot.copy(obj.quaternion)
  valido=true
  h.bm.uPn.value.set(J.lR.rotation.x,J.lR.rotation.z,J.lL.rotation.x,J.lL.rotation.z)
 }
 let ciclo=0,mix=0,vel=0
 const m={assentar,pernas,ciclo,cad:0,passada:0,inclinacao:0,
 reiniciar(v){
  mix=v?1:0;vel=v;ciclo=0;valido=false
  for(const b of pernas)b.presa=false
 },
 aplicar(dt,e,livre){
  const real=Math.max(0,(e.v||0)*4.2),andar=perfis.andar,correr=perfis.correr
  const anterior=vel
  vel+=clamp(real-vel,-21*dt,24*dt)
  const v=vel,k=smoothstep(v,andar.v,correr.v)
  const cad=lerp(andar.cad,correr.cad,k)*Math.min(1,Math.sqrt(v/andar.v))*Math.sqrt(Math.max(1,v/4.8))
  const passada=cad?v*120/cad:0
  const corrida=smoothstep(v,2.1,4.45)
  const apoio=Math.min(lerp(andar.apoio,correr.apoio,k),lerp(.615,.355,corrida)/Math.max(.01,passada))
  m.cad=cad;m.passada=passada;m.inclinacao=lerp(andar.inclinacao,correr.inclinacao,k)*Math.min(1,v/andar.v)
  mix=clamp(mix+(livre&&real>.001?1:-1)*dt*6,0,1)
  const w=m.peso=livre?smoothstep(mix,0,1):0
  ciclo=(ciclo+dt*cad/120)%1
  if(Math.abs(ciclo*2-Math.round(ciclo*2))<1e-8)ciclo=Math.round(ciclo*2)/2%1
  m.ciclo=ciclo
  const fase=tau*ciclo+PI/2
  for(const b of pernas)J['l'+b.n].scale.copy(b.escala)
  if(!w){vel=0;m.inclinacao=0;for(const b of pernas)b.presa=false;return}
  h.ph=fase
  const contato=tau*(ciclo-apoio*.5),onda=cos(contato),giro=lerp(.108,.158,k)*sin(fase+.16+.83*k)
  J.root.scale.lerp(um,w)
  J.root.quaternion.slerp(q.identity(),w)
  H.rotation.set(lerp(H.rotation.x,.035+.015*k,w),lerp(H.rotation.y,giro,w),lerp(H.rotation.z,lerp(.038,.056,k)*onda,w))
  H.position.x=lerp(H.position.x,-lerp(.026,.033,k)*onda,w)
  const altura=lerp(.425+.048*cos(2*contato),.455-.023*cos(2*contato-.18),k)
  H.position.y=lerp(H.position.y,estilo?estilo.altura(altura,k,contato):altura,w)
  J.root.updateWorldMatrix(true,false)
  for(const b of pernas){
   const {n,i}=b,l=J['l'+n],s=J['s'+n],t=J['t'+n],u=(ciclo+i*.5)%1
   const a=-s.position.y,d=-t.position.y,lado=i?1:-1
   const voo=clamp((u-apoio)/(1-apoio),0,1),ar=sin(PI*voo)
   const alcance=passada*apoio,frente=alcance*lerp(.5,.201,corrida)+.006
   const borda=Math.min(voo,1-voo)*(1-apoio)
   const recuo=passada*borda*Math.exp(-borda/.055)*corrida
   const z=u<apoio?frente-u*passada:frente+alcance*(smoothstep(voo,0,1)-1)+(2*voo-1)*recuo
   p.set(lado*lerp(.099,.089,k),sola.altura,z)
   if(u<apoio&&w===1&&real>0&&anterior===real){
    if(!b.presa)b.ancora.copy(p).applyMatrix4(J.root.matrixWorld)
    b.presa=true;J.root.worldToLocal(p.copy(b.ancora))
    if(Math.abs(p.z-z)>.1||Math.abs(p.x-lado*.093)>.14){
     p.set(lado*lerp(.099,.089,k),sola.altura,z);b.ancora.copy(p).applyMatrix4(J.root.matrixWorld)
    }
   }else b.presa=false
   // Dorsiflexão, impulso sobre a ponta e recolhimento do calcanhar.
   // O arco leva o tornozelo para cima sem transladar o contato no mundo.
   const flexPe=voo===0?.54*smoothstep(u/apoio,.25,1):
    voo<.285?.54+.76*smoothstep(voo,0,.285):1.30*(1-smoothstep(voo,.285,.902))
   const ang=lerp(.52*ar*ar,flexPe,corrida),ab=lado*.075
   const dz=sola.ponta*(1-cos(ang))+sola.altura*sin(ang)
   const dy=sola.ponta*sin(ang)+sola.altura*(cos(ang)-1)
   p.x+=sin(ab)*dz;p.z+=cos(ab)*dz
   p.y+=dy+ar*lerp(.071,.091,k)*lerp(1,1-Math.exp(-borda/.036),corrida)
   l.scale.lerp(um,w)
   pernaIK(H,l.position,p,a,d,ik)
   const fk=corrida*smoothstep(voo,0,.159)*(1-smoothstep(voo,.766,1))
   const x=lerp(ik[0],recolhe(voo,1),fk),joelho=lerp(ik[2],recolhe(voo,2),fk)
   l.rotation.set(lerp(l.rotation.x,x,w),l.rotation.y*(1-w),lerp(l.rotation.z,ik[1]*(1-fk),w))
   s.rotation.set(lerp(s.rotation.x,joelho,w),0,0)
   q.copy(H.quaternion).multiply(l.quaternion).multiply(s.quaternion).invert()
   const aponta=estilo?.recolher?.(voo)??0
   q.multiply(m.rotPe.setFromEuler(r.set(ang-fk*aponta,ab,0,'YXZ')))
   t.quaternion.slerp(q,w)
  }
  h.bm.uPn.value.set(J.lR.rotation.x,J.lR.rotation.z,J.lL.rotation.x,J.lL.rotation.z)
 },rotPe:new T.Quaternion(),
 limitar(){
  if(!m.peso)return
  for(const [k,lim] of Object.entries(limites))for(const n of k.length>1?['']:['R','L']){
   const a=J[k+n].rotation,f=PI/180
   a.set(clamp(a.x,lim[0]*f,lim[1]*f),clamp(a.y,-lim[2]*f,lim[2]*f),clamp(a.z,-lim[3]*f,lim[3]*f))
  }
 }}
 return m
}
