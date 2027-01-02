// Ferramentas de modelagem compartilhadas pelos grupos 5 a 12.
// Perfis em centímetros. A raiz converte para metros e conserva o pivô da mão.
import * as T from 'three'
import {Kit,mesh,TM} from './mats.js'
const {sin:S,cos:C,PI}=Math, tau=PI*2, lados=[-1,1]
const madeira=['#57221d','#c4783c'],couro=['#3b2021','#84482c'],osso=['#bc9161','#fff3ce'],
 aco=['#3d4058','#b2c5dd'],prata=['#94afd1','#fffefd'],ouro=['#ad4819','#ffdc59'],cobre=['#8a3118','#ff9952'],
 preto=['#110d20','#41384a'],azul=['#101848','#2478dd'],verde=['#004045','#3eb964'],
 roxo=['#310c5c','#a54ef5'],rubro=['#720f25','#fb3545'],branco='#fff9ed',escuro='#171222',
 gelo='#52faff',fogo='#ff791d',lima='#a2ff5c',sol='#ffed83'
const esp=(P,s)=>P.map(([x,y])=>[s*x,y])
const volta=(n,r,x=0,y=0,a=PI/2)=>Array.from({length:n},(_,j)=>[x+r*C(a+j*tau/n),y+r*S(a+j*tau/n)])
class Forma extends Kit{
 p(c,P,d,z=0,b=0){this.ext(P,d,c,[0,0,z],undefined,undefined,b)}
 b(c,x,y,z,w,h,d,a=0){this.add(new T.BoxGeometry(w,h,d),c,[x,y,z],[0,0,a])}
 o(c,x,y,z,w,h=w,d=w,a=0,n=7){this.ball(1,c,[x,y,z],[w,h,d],[0,0,a],n)}
 j(c,x,y,z,w,h=w,d=w,a=0){this.gem(1,c,[x,y,z],[w,h,d],[0,0,a])}
 r(c,y,Y,r,R=r,x=0,z=0,n=9){this.cyl(R,r,Y-y,c,[x,(y+Y)*.5,z],undefined,n)}
 d(c,x,y,z,r,h,n=10){this.cyl(r,r,h,c,[x,y,z],[PI/2,0,0],n)}
 a(c,x,y,z,r,e,rx=0,n=14){this.add(new T.TorusGeometry(r,e,4,n),c,[x,y,z],[rx,0,0])}
 v(c,P,r,n=P.length*2,s=5){
  const path=new T.CatmullRomCurve3(P.map(([x,y,z=0])=>new T.Vector3(x,y,z)))
  this.add(new T.TubeGeometry(path,n,r,s,false),c)
 }
 // Anéis elípticos deslocados esculpem palma, tornozelo, peito e sola.
 corpo(c,filas,n=10){
  const p=[],ix=[]
  filas.forEach(([y,w,h,z=0,x=0],j)=>{
   for(let i=0;i<n;i++){
    p.push(x+w*S(i*tau/n),y,z+h*C(i*tau/n))
    if(j){const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
   }
  })
  const f=(filas.length-1)*n
  for(let i=1;i<n-1;i++)ix.push(0,i+1,i,f,f+i,f+i+1)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals()
  this.add(geo,c)
 }
}
function flor(k,c,x,y,z,r){
 for(const [u,v] of volta(5,r*.59))k.j(c,x+u,y+v,z,r*.46,r*.63,r*.34,-Math.atan2(u,v))
 k.o(ouro,x,y,z+r*.3,r*.32,r*.32,r*.26,0,5)
}
function sino(k,x,y,z,r){
 k.r(ouro,y-r,y,r,r*.67,x,z,8);k.o(ouro,x,y,z,r*.68,r*.74,r*.68,0,6)
 k.o(escuro,x,y-r,z,r*.35,r*.4,r*.35,0,5)
}
function haste(k,c,m,baixo,alto){
 k.r(c,baixo,alto,3.1,3.45)
 for(const y of [baixo,baixo+6,-13,10,alto-7])k.r(m,y,y+3,4.06)
 k.r(couro,-10,10,3.54)
 k.j(m,0,baixo,0,5,8,5)
}
// lado: no jogo cada mão e cada pé é montado à parte, com metade das partículas
function lote(raiz,par,cores,caminho,lado=0){
 const n=(par?20:10)>>(lado?1:0),geo=new T.OctahedronGeometry(1),mat=new T.MeshBasicMaterial({toneMapped:false})
 const m=new T.InstancedMesh(geo,mat,n),o=new T.Object3D()
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.frustumCulled=false
 for(let i=0;i<n;i++)m.setColorAt(i,new T.Color(cores[i%cores.length]))
 raiz.add(m)
 return {m,tick(t,estado){
  for(let j=0;j<n;j++){
   const u=(t*.68+j*.618034)%1,a=j*2.4+t*2,s=lado||(j%2?1:-1)
   const [x,y,z,w,h=w,ang=a]=caminho(u,a,s,j,t,estado)
   const b=S(PI*u)
   o.position.set(x,y,z);o.rotation.set(0,0,ang);o.scale.set(w*b,h*b,w*b)
   o.updateMatrix();m.setMatrixAt(j,o.matrix)
  }
  m.instanceMatrix.needsUpdate=true
 },solta(){m.dispose();geo.dispose();mat.dispose()}}
}
const escalas={Simples:1,Raro:1.05,'Épico':1.10,'Lendário':1.15,'Único':1.2}
function colecao(grupo,c,dados,desenhar,vista){
 const lista=dados.map(([id,n,raridade,local,historia,tipo])=>({id,n,raridade,local,historia,tipo,grupo,c,k:id}))
 function montar(item,{particulas=true,automatico=true,lado=0}={}){
  const i=lista.findIndex(a=>a.id===(item?.id??item)),it=lista[i]
  if(!it)throw Error('Item desconhecido em '+grupo)
  const g=new T.Group(),geos=new Set(),materiais=new Set(),anim=[],partes=[]
  g.scale.setScalar(.01*escalas[it.raridade]);g.name=it.n
  let fx,tempo=0,fechado=false
  const estado={automatico,combate:false,alvo:0,ultimo:-9,andando:true}
  function criar(k,pai,luz=false,especial){
   if(!k.g.length)return
   const geo=k.geo();geos.add(geo)
   if(especial)materiais.add(especial)
   const m=mesh(geo,especial||(luz?TM.glow:TM.base),luz||especial?null:undefined)
   if(luz||especial)m.castShadow=m.receiveShadow=false
   pai.add(m);return m
  }
  function efeito(cores,fn){
   if(particulas&&!fx)fx=lote(g,it.raridade==='Único',cores,fn,lado)
  }
  function parte(nome,x=0,y=0,z=0){
   const pai=new T.Group(),k=new Forma(),l=new Forma()
   pai.name=nome;pai.position.set(x,y,z);g.add(pai);partes.push(pai)
   function mover(p,forma,fn,luz=false,especial){
    const q=new Forma();forma(q)
    const m=criar(q,pai,luz,especial)
    m.position.set(...p)
    if(fn)anim.push(t=>fn(m,t,estado))
    return m
   }
   return {k,l,pai,mover,fechar(){criar(k,pai);criar(l,pai,true)}}
  }
  desenhar(i,{parte,efeito,anim,estado})
  function tick(dt){
   tempo+=dt
   for(const fn of anim)fn(tempo)
   fx?.tick(tempo,estado)
  }
  tick(0)
  function solta(){
   if(fechado)return
   fechado=true;fx?.solta()
   for(const geo of geos)geo.dispose()
   for(const mat of materiais)mat.dispose()
   g.removeFromParent();g.clear()
  }
  return {g,partes,tick:anim.length||fx?tick:()=>{},solta,estado,
   golpe(){estado.ultimo=tempo},mostrar(v){if(fx)fx.m.visible=v}}
 }
 function vitrine(it){
  const a=montar(it),g=new T.Group(),[x,y,ang,yaw,esc=1]=vista
  a.g.position.set(x,y,0);if(grupo==='arco')a.partes[0].rotation.y=0
  a.g.rotation.set(0,yaw,ang,'YXZ');a.g.scale.multiplyScalar(esc)
  g.add(a.g)
  return {g,tipo:'coisa',tick:a.tick,solta:a.solta,painel({bt,marca}){
   const p=document.createElement('p'),ui=[p],e=a.estado
   p.textContent=it.tipo+' · '+it.raridade+' · '+it.local+' — '+it.historia
   if(['Lendário','Único'].includes(it.raridade))ui.push(marca('Partículas',true,a.mostrar))
   if(it.id==='malog-06')ui.push(marca('Em combate',false,v=>{e.automatico=false;e.combate=v}))
   if(it.id==='arco-06')for(const n of [-1,0,1])ui.push(bt(['Alvo baixo','Alvo central','Alvo alto'][n+1],()=>{e.automatico=false;e.alvo=n*.37}))
   if(it.id==='reaper-06')ui.push(bt('Golpe',a.golpe),marca('Repetir',true,v=>e.automatico=v))
   if(grupo==='botas'&&Number(it.id.slice(-2))>=13)ui.push(marca('Andar',true,v=>e.andando=v))
   return ui
  }}
 }
 return {lista,montar,vitrine}
}

export {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao}

const dados=[
 ["eng-01","Parafuseta","Simples","Vila","A fita da oficina da Vila sobreviveu a três trocas de carcaça.","Parafusadeira"],
 ["eng-02","Broca do Poço","Raro","Sítio da Dona Cida","O balde desceu pela última vez no poço do sítio e voltou preso à broca.","Parafusadeira"],
 ["eng-03","Beija-Porca","Épico","Campos de Ferrugem","Nos Campos de Ferrugem, chapas de sucata viraram penas de metal.","Parafusadeira"],
 ["eng-04","Caracol de Pressão","Épico","Fundição Afundada","O mostrador da Fundição Afundada ainda marca a pressão da enchente.","Parafusadeira"],
 ["eng-05","Dínamo de Bolso Cheio","Lendário","Campos de Ferrugem","As bobinas reaproveitam as faíscas dos trilhos nos Campos de Ferrugem.","Parafusadeira"],
 ["eng-06","Aperta-Destino","Único","Observatório Partido","O relógio do Observatório Partido perdeu os minutos para esta broca.","Parafusadeira"]
]
function broca(k,c,y,h,r){
 k.r(c,y,y+h,r,.35)
 const pts=[]
 for(let j=0;j<=26;j++){
  const a=j*.68,b=r*(1-j/28)
  pts.push([b*S(a),y+h*j/27,b*C(a)])
 }
 k.v(aco,pts,Math.min(1,r*.19),32,4)
}
function desenhar(i,{parte,efeito}){
 const {k,l,mover,fechar,pai}=parte('Parafusadeira')
 const c=[['#c56709','#ffdf24'],azul,verde,rubro,cobre,roxo][i],m=[preto,cobre,ouro,cobre,preto,ouro][i]
 k.p(preto,[[-4,-14],[4,-14],[5,6],[-4,8]],9,0,.58)
 k.p(c,[[-9,-16],[11,-16],[9,-9],[-6,-9]],12,0,.6)
 k.b(m,1,-16,0,21,2.5,13)
 k.b(m,6,3,0,4,6,4,.28)
 if(i>0)for(const v of [-7,-4,-1])k.b(m,0,v,0,8.5,1,9.65,.04)
 const y=i===0?11:13
 function motor(x,X,r,color,z=0){k.cyl(r,r,X-x,color,[(x+X)/2,y,z],[0,0,-PI/2],12)}
 motor(-13,18,i===0?7:9,c)
 motor(-14,-10,i===0?7.5:9.4,m)
 motor(16,21,7,m)
 if(i===0){
  for(const x of [-5,-1])k.cyl(7.34,7.34,3,preto,[x,y,0],[.14,0,-1.46],12)
  motor(20,27,4,aco);motor(27,40,1.37,aco)
  k.b(aco,40,y,0,3,4,1)
  for(const s of lados)for(let n=0;n<3;n++)k.b(escuro,6+n*3,y,s*7,1.5,6,.6,.27)
 }else if(i===1){
  for(let j=0;j<4;j++)motor(-7+6*j,-5+6*j,9.66,cobre)
  k.v(cobre,[[18,12,0],[18,1,0],[23,0,0]],.8)
  k.r(azul,-9,-1,4.2,6,23);k.r(cobre,-2,0,6.4,6.4,23)
  k.d(ouro,23,-5,4.9,1.55,.8)
  k.cyl(.4,6,23,aco,[32,y,0],[0,0,-PI/2],10)
  for(let j=0;j<5;j++)k.cyl(5.95-j,5.95-j,1.88,cobre,[22+4*j,y,0],[0,0,-1.83],10)
 }else if(i===2){
  k.o(verde,14,14,0,10,9,10)
  k.cyl(.21,4.2,25,ouro,[34,y,0],[0,0,-PI/2],8)
  for(const s of lados){
   k.d(escuro,17,16,9*s,3.2,1.36);l.d(lima,17,16,9.8*s,1.76,.67)
   for(let j=0;j<3;j++)k.p(j%2?verde:ouro,[[5,11],[-9,12],[-23+j*7,24+j*5],[-9+j*6,22+j*4],[6,16]],2,s*(9+j),.18)
   k.j(verde,0,14,s*12,5,6,2)
  }
 }else if(i===3){
  for(const s of lados){
   const p=[]
   for(let j=0;j<=40;j++){const a=j*.34,r=1+j*.31;p.push([1+C(a)*r,14+S(a)*r,s*10])}
   k.v(cobre,p,1.9,40,6)
   k.d(ouro,1,14,12*s,6,2);k.d(osso,1,14,13.2*s,4.89,.56)
   k.b(rubro,2,15,s*13.7,1,6,.61,-.68)
   l.d(fogo,1,14,14*s,1.24,.7)
  }
  motor(21,33,5,cobre);motor(32,37,3,preto);motor(37,46,1.77,aco)
  for(let j=0;j<3;j++)motor(22+j*4,24+j*4,6,rubro)
 }else if(i===4){
  motor(-18,-13,6,aco);motor(18,37,5,preto);for(const x of [21,26,31])motor(x,x+2,5.74,cobre);motor(33,40,4,aco);motor(40,48,1.74,aco)
  for(let j=0;j<3;j++)mover([-7+10*j,13,0],q=>{
   q.add(new T.TorusGeometry(11.8,2.34,6,18,5.22),cobre,[0,0,0],[0,PI/2,0])
   for(const a of [0,5.22])q.o(gelo,0,11.8*S(a),-11.8*C(a),3,3,3,0,5)
  },(o,t)=>o.rotation.x=t*3+j*2)
  for(const x of [-10,17])l.cyl(9.53,9.13,1.58,gelo,[x,y,0],[0,0,-PI/2],10)
  efeito([gelo,branco],(u,a,s,j,t)=>{const n=j%3,b=t*3+n*2+u;return [-(13+S(b)*(12+7*u)),-7+n*10+3*C(a),-C(b)*(12+7*u),.54,2,a]})
 }else{
  for(const s of lados){
   k.a(ouro,3,14,11*s,12.73,.7,0,20)
   for(let j=0;j<3;j++)k.j(j%2?roxo:ouro,-10-j*2,22-j*6,s*6,3,10-j,2,1.13)
   k.d(ouro,3,14,9*s,13,3,16);k.d(preto,3,14,11*s,11.6,1,16)
   for(const [x,v] of volta(12,9.56))k.b(ouro,3+x,14+v,11.7*s,1.06,2.24,.67,-Math.atan2(x,v))
   mover([3,14,12*s],q=>{q.j(sol,0,4,0,1.26,5,.72);q.j(roxo,3,0,0,4,1.38,.84);q.d(ouro,0,0,0,1.75,2)},(o,t)=>o.rotation.z=-t*2.5*s)
  }
  motor(18,25,9.4,ouro);motor(23,26,8,roxo)
  mover([24,13,0],q=>{
   broca(q,roxo,0,24,8)
   for(const [x,z] of volta(8,7.55))q.j(ouro,x,3,z,1.87,6,1.88)
  },(o,t)=>o.rotation.set(2.5*t,0,-PI/2))
  l.cyl(9.56,9.56,1.14,'#ed91ff',[22,y,0],[0,0,-PI/2])
  efeito([sol,'#ff97ff'],(u,a,s)=>[-14-16*S(a),3+16*C(a),s*13,.68,1.92,a])
 }
 fechar()
 // Perfil de trabalho em XY. A broca aponta para +Y no encaixe.
 pai.rotation.z=PI/2
}

export const {lista,montar,vitrine}=colecao('eng','broca',dados,desenhar,[-.12,.41,-1.12,-1.03])
