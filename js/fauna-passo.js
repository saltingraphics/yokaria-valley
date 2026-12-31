// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
import {variacoes,especial,atitude,varianteFX} from './fauna-repertorio.js'
import * as T from 'three'
// O jogo usa os efeitos dele; os de vitrine ficam no Studio.
const efeitos=()=>({tick(){},solta(){}})
const {sin,cos,PI,abs,sqrt,sign}=Math,tau=PI*2,{clamp,lerp,smoothstep:ss}=T.MathUtils
const down=new T.Vector3(0,-1,0),up=new T.Vector3(0,1,0)
// Resolver em coordenadas do quadril sem reconstruir a hierarquia a cada passo.
function pernas(A,onda,passada,mix,chute,dobra,peso,passo){
 const {altura,bug,hip,ar}=A
 const p=new T.Vector3(),vetor=new T.Vector3(),d=new T.Vector3(),rot=new T.Quaternion().copy(hip.quaternion).invert()
 for(const {s,i,u,v,q,l1,l2,n,x,z,sole} of A.pernas){
  const fase=(onda+(s>0?.5:0)+(i%2)*.5)%1
  const apoio=.54,arco=ss(fase,apoio,1),voo=Math.max(0,sin(arco*PI))
  // A ponta já recua quando toca o piso. Hermite iguala a derivada nas duas pontas.
  const xAr=Math.max(0,(fase-apoio)/(1-apoio))
  const dz=passada*(fase<apoio?apoio*.5-fase:apoio*(arco-.5)-(1-apoio)*xAr*(1-xAr)*(1-2*xAr))
  const bico=chute*(s===-1&&(!A.quad||i===1)?1:0)
  const lateral=bug?.484:0
  p.set(x-hip.position.x+s*lateral+s*.055*peso,sole-hip.position.y+voo*altura*.29*mix,
   z+dz+(bug?(.5-i/(n-1))*.62:0))
  if(ar)p.y+=.235+.042*sin(tau*fase)
  p.z+=bico*(A.quad?-.538:.57)+(ar?-.133:0)
  p.y+=voo*.081*mix+bico*.489+dobra*altura*.32+passo*altura*(s>0?.36:.21)
  p.applyQuaternion(rot).sub(u.position)
  const dist=clamp(p.length(),abs(l1-l2)+.002,l1+l2-.0004)
  const along=(l1*l1-l2*l2+dist*dist)/(2*dist)
  p.normalize()
  vetor.set(bug?s*.947:s*.112,bug?1:0,A.quad&&i===1?-1:bug?.091:1)
  vetor.addScaledVector(p,-vetor.dot(p)).normalize()
  d.copy(p).multiplyScalar(along).addScaledVector(vetor,sqrt(Math.max(.0001,l1*l1-along*along)))
  u.quaternion.setFromUnitVectors(down,d.clone().normalize())
  v.quaternion.setFromUnitVectors(down,p.multiplyScalar(dist).sub(d).normalize()).premultiply(u.quaternion.clone().invert())
  q.quaternion.copy(hip.quaternion).multiply(u.quaternion).multiply(v.quaternion).invert()
  q.rotateX(voo*.585*mix-bico*.78+ar*.19)
 }
}
// Parâmetros individuais da evasão em larguras de corpo, elevação e sentido.
function esquivar(D,t,a){
 const x=D.lado,h=D.alto,s=sign(x),k=ss(t,.1,.74),curva=sin(PI*k)
 const abre=ss(t,.04,.438)*(1-ss(t,.57,1)),pico=sin(PI*ss(t,.13,.82))
 a.passo=abs(pico);a.x=x*abre;a.y=h*pico;a.roll=-x*.24*abre;a.z=-.194*abre
 switch(D.evasao){
  case 'tonel':a.roll=-s*tau*k;a.y+=1.042*curva;a.z=-.42*curva;break
  case 'rasante':a.z=-.145*sin(tau*t)*abre;a.peso=.72*abre;a.yaw=-x*.63*abre;break
  case 'salto':a.z=-.456*pico;a.pitch=-.3*sin(tau*k);a.yaw=-.58*x*abre;break
  case 'mergulho':a.y=-2.55*ss(t,.04,.33)*(1-ss(t,.622,.963));a.x=x*ss(t,.21,.54)*(1-ss(t,.704,1));a.pitch=.491*sin(tau*k);break
  case 'recuo':a.z=-.76*abre;a.x*=.539;a.pitch=-.37*abre;a.peso=.47*abre;break
  case 'espiral':a.yaw=tau*s*k;a.z=-.582*curva;a.roll+=.34*sin(tau*k);break
  case 'zig':a.x=x*sin(PI*2.42*t)*sin(t*PI);a.yaw=-a.x*.642;a.roll=a.x*.42;a.z=-.361*abre;break
  case 'giro':a.yaw=-tau*s*k;a.z=.305*sin(tau*k);a.peso=.41*abre;break
  case 'pivo':a.yaw=-x*1.66*abre;a.x*=.567;a.peso=.98*abre;a.roll=-x*.593*abre;break
  case 'rola':a.roll=-s*tau*k;a.peso=.93*abre;a.y+=(D.corpo==="besouro"?.836:.625)*curva;a.pitch=.3*abre;break
 }
}
export function movimento(D,A,g,F){
 const {raiz,base,hip,ch,altura,ar,quad,bug,serp,bip,head,neck}=A
 const {gesto:G,corpo:B}=D,fx=efeitos(D,A)
 const peso=clamp((D.h-1)/7,0,1),seg=(n)=>Math.round(n*100)/100
 const cad=seg(.526+.361*peso+.049*(D.quant%3)+(bug?-.112:0))
 const dur=seg(1.09+.512*peso+D.quant*.047+(['evoca','ergue','entoar'].includes(G)?.536:0))
 const clipes=[
  {nome:'Em alerta',id:'idle',d:3.2,v:0},
  {nome:ar?'Voar':serp?'Rastejar':'Avançar',id:'andar',d:cad*4,v:seg(Math.min(10,D.h*(bug?1.13:ar?1.49:serp?.766:1.005)/cad))},
  {nome:D.ataque,id:'golpe',d:dur,v:0,ataque:true},
  {nome:D.esquiva,id:'desvio',d:seg(.818+.294*peso+D.alto*.613+abs(D.lado)*.19),v:0,ataque:true}
 ]
 clipes.push(...variacoes(D))
 const extras=clipes.slice(5).map(c=>efeitos(varianteFX(D,c),A))
 let c=clipes[0],tempo=0,t=0,onda=0,mix=0
 const api={clipes,get tempo(){return tempo},impulso:0,efeitos:true,
 iniciar(n,reset){tempo=0;c=n;if(reset){onda=t=0;mix=c.v?1:0}},
 cancelar(){c=clipes[0];tempo=0},
 poe(i,u,dt=0){c=clipes[i];tempo=u*c.d-dt},
 tick(dt,{v=0,tr=0}={}){
  t+=dt;tempo+=dt
  const vel=Math.max(.001,clipes[1].v),corr=v/vel
  mix+=((v>.001?1:0)-mix)*(1-Math.exp(-dt*22))
  const freq=Math.max(.694,Math.pow(corr,.61),corr)/cad
  onda=(onda+freq*dt)%1
  const passo=onda*tau,resp=t*tau/3.2,bal=sin(passo)*mix,pulso=cos(passo*2)*mix
  const u=clamp(tempo/c.d,0,1),golpe=c.id==='golpe'&&u<1,esq=c.id==='desvio'&&u<1
  const faixa=(i,j,k,l)=>golpe?ss(u,i,j)*(1-ss(u,k,l)):0
  const carga=faixa(0,.24,.267,.45),bate=faixa(.256,.443,.523,.854),volta=faixa(.48,.609,.64,.92)
  const levanta=faixa(.036,.29,.597,.924),impacto=faixa(.396,.46,.504,.677)
  const a={x:0,y:0,z:0,pitch:0,yaw:0,roll:0,peso:carga*.84+impacto*.375,passo:0}
  if(esq)esquivar(D,u,a)
  let giro=0,dobra=0,bra=0,abre=0,cot=0,punho=0,queixo=0,chute=0,curva=0
  if(golpe){
   a.pitch-=.092*carga;a.z=-.101*carga+.157*bate
   switch(G){
    case 'pinça':abre=.91*carga-.685*bate;bra=1.33*levanta;cot=.356*bate;a.pitch+=.216*bate;break
    case 'morde':a.z+=.612*bate;queixo=-.377*carga+.31*bate;a.y+=.178*bate;a.pitch+=.143*volta;curva=-.551*carga+.507*bate;break
    case 'sopro':queixo=-.541*carga+.187*bate;curva=-.192*carga+.398*bate;abre=.853*levanta;a.z-=.136*volta;break
    case 'chifre':a.pitch=.394*carga+.255*bate;queixo=.42*carga-.322*volta;a.z+=.827*bate;bra=1.32*bate;break
    case 'voa':a.y=.656*carga+.081*bate+.245*volta;a.pitch+=.56*bate;a.z+=.768*bate;break
    case 'salta':a.y=.462*faixa(.183,.369,.424,.61);a.z+=.578*bate;bra=1.52*bate;abre=.832*carga;dobra=a.y;break
    case 'cauda':a.yaw=-.484*carga+.672*bate;curva=.759*carga-.563*bate;queixo=.32*bate;break
    case 'evoca':bra=2.37*levanta;abre=.457*levanta;giro=.483*sin(PI*2*u);a.y=.173*levanta;break
    case 'entoar':bra=1.447*levanta+.473*volta;abre=.325*carga+.925*bate;queixo=-.311*bate;break
    case 'ergue':bra=2.741*levanta;cot=.362*levanta;queixo=-.336*levanta;a.pitch=-.161*levanta;break
    case 'esmaga':bra=2.496*carga+.561*bate;cot=.681*carga-.241*bate;punho=.822*bate;giro=-.438*carga+.522*bate;a.pitch=.438*bate;break
    case 'bate':bra=1.816*carga+.385*bate;abre=.67*carga;punho=(B==="duende"?.32:.984)*bate;a.pitch=.34*bate;a.peso+=.734*impacto;break
    case 'atira':bra=1.151*levanta-.348*impacto;cot=.536*carga;giro=-.531*carga+.234*bate;punho=.862*bate;break
    case 'gira':a.yaw=tau*ss(u,.149,.711);abre=1.03*levanta;bra=.753*levanta;punho=1.432*levanta;break
    case 'duplo':giro=-.818*carga+1.017*bate-1.017*volta;bra=1.538*(bate+.613*volta);punho=1.29*levanta;break
    case 'chuta':chute=bate;giro=.462*levanta;a.pitch=-.292*bate;abre=.638*levanta;break
    case 'estoca':case 'soco':bra=.53*carga+1.596*bate;cot=.803*carga-.353*bate;giro=-.584*carga+.704*bate;punho=G==='estoca'?1.577*bate:0;a.z+=.48*bate;break
    case 'corta':bra=1.173*carga+1.478*bate;abre=1.194*carga-.669*bate;punho=1.347*bate;giro=-.916*carga+1.084*bate;break
   }
  }
  // A resposta secundária diferencia golpes mesmo entre armas da mesma família.
  if(golpe){
   if(D.id==='escoria')a.x=.244*(carga-volta)
   if(D.id==='libelula')a.x=.394*sin(tau*u)*levanta
   if(D.id==='ariete')a.yaw=.225*sin(PI*4*u)*bate
   if(D.id==='bufalo')a.y=.16*faixa(.23,.312,.39,.475)
   if(D.id==='escorpiao')a.yaw*=.33
   if(D.id==='coruja')a.y=.309*levanta
   if(D.id==='batedor')a.peso+=.951*carga
   if(D.id==='viuva')a.x=-.367*volta
   if(D.id==='puma')a.roll+=.461*sin(tau*u)*levanta
   if(D.id==='iguana')a.x=.391*levanta
   if(D.id==='vespa')a.z+=.751*bate
   if(D.id==='dromedario')a.yaw=.289*carga
   if(D.id==='naja')a.x=.44*levanta*sin(tau*u)
   if(D.id==='sinoaco')giro=.414*levanta*sin(3*PI*u)
   if(D.id==='salice')abre=.847*levanta
   if(D.id==='abaddon')abre=.54*levanta
  }
  const extra=c.tipo&&u<1?especial(D,A,c,u,a):null
  if(extra)({giro,dobra,bra,abre,cot,punho,queixo,chute,curva}=extra)
  const flutua=ar? .072*sin(resp*2)+.064*mix:0
  const osc=serp?0:.015*sin(resp*2)-.022*pulso
  
  // Pivô no centro para rolamentos e curvas.
  base.rotation.set(0,a.yaw,0)
  if(serp){a.y+=.0098; a.roll*=.061}
  if(B==='espectro')a.y+=.21
  if(ar||A.asas.length&&esq&&D.evasao==='tonel')a.y+=ar?.184:1.16*a.passo
  base.position.set(a.x,a.y,a.z)
  hip.position.set((bug?.012:.032)*bal,altura+flutua+osc-(serp?0:altura*(quad||bug?.064:.209)*a.peso),0)
  hip.rotation.set((bug||quad?.091:.27)*a.pitch,-.124*bal+.277*giro,(esq&&["tonel","rola"].includes(D.evasao)?1:quad||bug?.34:1)*a.roll+.041*bal,'YXZ')
  ch.rotation.set((bug||quad?.235:.73)*a.pitch+(bug||quad?.025:.093)*mix+.024*sin(resp*2),.247*bal+giro,-.062*bal-.123*tr*mix)
  if(serp)hip.rotation.set(0,hip.rotation.y,0)
  const alcance=clamp(v/Math.max(.1,(A.escala||1)*freq),0,altura*2.42)
  pernas(A,onda,alcance,mix,chute,dobra,a.peso,a.passo)
  for(const [i,q] of A.coluna.entries())q.rotation.set(.017+.075*sin(resp*2-i*.562)+curva*.273,.075*bal,.052*cos(resp-i*.482)+.088*mix*sin(passo-i*.723))
  if(!serp)neck.rotation.set(-.047*mix+.021*cos(resp),.175*sin(resp)+tr*.138,-.024*bal)
  head.rotation.set(queixo-.034*mix+.021*sin(resp*2+.7),.055*sin(resp-.3)-.271*giro,.024*bal-.072*tr)
  if(A.boca)A.boca.rotation.x=.062+.052*cos(resp*2)+(['morde','sopro'].includes(G)?carga*.62+bate*.42:.188*bate)
  for(const {s,u:v1,v:v2,q,P} of A.bracos){
   const swing=mix*s,carrega=s<0||D.arma==='escudo',fator=carrega?.526:.935
   const dupla=G==='duplo'?(s<0?bate:volta):0
   const at=golpe&&G==='duplo'?1.461*dupla:bra*(carrega||['pinça','ergue','evoca','entoar','bate','salta'].includes(G)?1:.41)
   const apoio=carrega&&D.arma==='escudo'?.714:0
   v1.rotation.set(-.111-(bug?1.382:0)-apoio+fator*swing*sin(passo)-at+(bug?-.227:.194)*a.peso+.041*sin(resp*2),-giro*.252,
    s*(.3+abre+.024*cos(resp*2)+.411*a.passo+.731*dupla), 'ZXY')
   v2.rotation.set(-.376-.315*mix+.272*swing*sin(passo-.494)-cot-.338*dupla-.216*a.passo,0,s*.057)
   q.rotation.set(.091+.152*swing*sin(passo-.823),0,-s*.083)
   const proj=['canhão','besta','escudo'].includes(D.arma)
   P.rotation.set(proj?-v1.rotation.x-v2.rotation.x-q.rotation.x:(D.arma==="totem"?.455:.719)+punho+(at*.658)+(bug?.71:0),proj?-.756*giro:0,s*(-.599+.48*dupla+.31*at))
  }
  for(const {u,v,s} of A.asas){
   const freq=B==='vespa'||D.manto==='libélula'?8:ar?4:2
   const z=resp*freq
   u.rotation.set(.164*mix,-s*(.505+.287*cos(z)),s*((ar?.478:.316)*sin(z)+.193*levanta-.263*a.passo))
   v.rotation.set(0,-s*.171,s*((ar?.39:.255)*sin(z-.962)-.109))
  }
  A.tecido.forEach((q,i)=>q.rotation.set(.069*sin(resp*2+i)+.514*mix+.282*bate,.247*bal+.084*sin(resp+i),.083*tr))
  A.cauda.forEach((q,i)=>{
   const sc=B==='escorpiao'
   q.rotation.set(sc?(i===0?.962:.346)+.046*sin(resp-.5*i)+.098*bate-.09*carga:
    (i===0?-.192:.087)+.036*cos(resp*2-i*.51)+.041*mix,
    (sc?.042:.114)*sin(resp*2-i*.416)+.041*sin(passo-i*.3)*mix-.043*tr+.061*giro,0)
  })
  atitude(D,A,c,t,tempo/c.d,mix,extra)
  extras.forEach((f,i)=>f.tick(u,c.id==='especial'+i,false,base.position,api.efeitos))
  fx.tick(u,golpe,esq,base.position,api.efeitos)
 },solta(){fx.solta();extras.forEach(f=>f.solta())}}
return api
}
