// Grupo 4 • Cajados de Guerra. Desenho em cm, empunhadura central e eixo Y
// de js/bastoes.js. A escala externa converte as medidas em metros.
import * as T from 'three'
import {Kit,mesh,TM} from './mats.js'

const fichas=[
 ['mago-01','Bastão de Pilão','Simples','Sítio da Dona Cida','Duas pedras de pilão gastas ganharam um cabo novo no galpão do sítio.'],
 ['mago-02','Remo do Rio Seco','Raro','Brejo','As marcas de nível nos esteios do Brejo viraram runas nas pás deste remo.'],
 ['mago-03','Cajado do Pagode','Épico','Kazemori','As janelas guardam a luz das lanternas que sobem a colina de Kazemori.'],
 ['mago-04','Vértebra de Dragão','Épico','Palácio Submerso do Dragão','Entre os arcos do Palácio Submerso, cristais verdes cresceram nos ossos de um dragão.'],
 ['mago-05','Eixo do Mundo','Lendário','Observatório Partido','No Observatório Partido, cada metade do céu passou a girar para um lado.'],
 ['mago-06','Discussão de Dois Sóis','Único','Terras Devastadas','Nas Terras Devastadas, uma chama e uma estrela de gelo disputam o mesmo horizonte.']
]
export const cajadosMago=fichas.map(([id,n,raridade,local,historia])=>({
 id,n,raridade,local,historia,grupo:'mago',tipo:'Cajado de Guerra',c:'arma',k:id
}))
const tamanhos={Simples:1,Raro:1.05,'Épico':1.1,'Lendário':1.15,'Único':1.2}
const {PI,cos,sin}=Math,tau=PI*2,lados=[1,-1]
const madeira=['#5e301f','#ce803e'],palha=['#906037','#ffe4a2'],pedra=['#48434e','#989796'],
 nogueira=['#47201e','#ba6336'],azul=['#102955','#3479cf'],turquesa='#59dcff',
 laca=['#680d24','#f12838'],telha=['#300f24','#9e2138'],dourado=['#ac5116','#ffdf64'],
 ouro='#ffdc74',sombra='#2d172c',marfim=['#b38a58','#fff3cf'],jade=['#025150','#3bf7a4'],
 fundo=['#141032','#203f83'],prata=['#81728b','#fff4dc'],noite=['#130e29','#4a2e5e']
function tubo(k,c,y,Y,r,R=r,n=10){k.cyl(R,r,Y-y,c,[0,(Y+y)/2,0],undefined,n)}
function perfil(k,c,p,n=10){k.lathe(p,c,undefined,undefined,n)}
function bloco(k,c,p,s,a=0){k.add(new T.BoxGeometry(...s),c,p,[0,0,a])}
function placa(k,c,p,d,z=0,b=.14){k.ext(p,d,c,[0,0,z],undefined,undefined,b)}
function aro(k,c,y,r,e,a=[0,0,0],n=18){
 k.add(new T.TorusGeometry(r,e,5,n),c,[0,y,0],a)
}
function espelho(p,s){return p.map(([x,y])=>[s*x,y])}
function cabo(k,i){
 const cor=[madeira,nogueira,laca,'#185049',fundo,noite][i]
 const faixa=[palha,azul,dourado,marfim,dourado,prata][i]
 tubo(k,cor,0,i===3?41:54,3.06,3.48)
 if(!i)return
 tubo(k,i===1?madeira:sombra,0,17,3.27)
 for(const y of [3,9,15])k.cyl(3.56,3.56,2.64,cor,[0,y,0],[.28,0,.14],8)
 tubo(k,faixa,17,20,4.16,3.75)
 if(i>1){
  tubo(k,faixa,22,23,3.59)
  for(const z of lados)k.gem(2.9,faixa,[0,28,3.19*z],[.52,1.62,.26])
 }
}
function pilao(k){
 perfil(k,madeira,[[3.25,51],[4,59],[5.8,62],[6,68],[5,72],[5.7,80]],9)
 perfil(k,pedra,[[4.5,72],[7.5,74],[9,80],[8.3,89],[6,92],[0,92]],9)
 for(const y of [66,69,72])k.cyl(6.17,6.17,2.45,palha,[0,y,0],[0,0,.16],9)
 for(const s of lados){
  placa(k,'#564336',[[-1,76],[2,81],[-1,81],[-3,86],[-2,80],[.7,80]],.45,8.43*s,0)
  bloco(k,'#b48757',[1,69,s*5.9],[2,8,.94],-.36)
 }
}
function remo(k){
 placa(k,nogueira,[[-3,45],[-8,54],[-11,74],[-10,87],[0,92],[10,87],[11,74],[8,54],[3,45]],6,0,.48)
 tubo(k,azul,39,50,3.77,4.9)
 for(const y of [40,47])tubo(k,turquesa,y,y+1,4.86)
 for(const s of lados){
  placa(k,azul,[[0,49],[-6.6,59],[-8,80],[0,88],[8,80],[6.6,59]],.68,s*3.6)
  placa(k,turquesa,[[0,82],[-5.6,72],[0,63],[5.6,72]],.48,s*4.1,0)
  placa(k,azul,[[0,78],[-2.9,72],[0,67],[2.9,72]],.5,s*4.45,0)
  for(const d of lados){
   placa(k,turquesa,espelho([[0,60],[5,65],[5,62],[0,56]],d),.49,s*4.13,0)
   placa(k,palha,espelho([[0,92],[10,87],[10,83],[0,89]],d),.68,s*3.6,0)
  }
 }
}

// Cada beiral sobe nos quatro cantos. As faces se encontram na cumeeira.
function telhado(k,y,r){
 const anel=(larg,altura,curva)=>Array.from({length:8},(_,i)=>{
  const a=i*PI/4
  return [Math.round(cos(a))*larg,y+altura+(i%2)*curva,Math.round(sin(a))*larg]
 })
 const base=anel(r,-1.2,2.4),borda=anel(r,0,2.4),meio=anel(.65*r,1.4,.7),topo=anel(.33*r,5,0)
 function faces(a,b,cor){
  const v=[]
  for(let i=0;i<8;i++){
   const j=(i+1)%8
   v.push(...a[i],...b[i],...a[j],...b[i],...b[j],...a[j])
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals()
  k.add(geo,cor)
 }
 faces(anel(.26*r,-1.1,0),base,telha)
 faces(base,borda,dourado)
 faces(borda,meio,telha)
 faces(meio,topo,laca)
 faces(topo,anel(0,5.13,0),dourado)
}
function pagode(k,l){
 tubo(k,dourado,39,44,3.8,5)
 perfil(k,laca,[[4,43],[6,46],[4,50],[8,52]],8)
 tubo(k,dourado,51,54,9,9,8)
 for(let i=0;i<3;i++){
  const y=53+i*10,r=7-1.37*i
  bloco(k,telha,[0,y+3,0],[r*2,7.7,r*2])
  for(const x of lados)for(const z of lados)bloco(k,laca,[x*r,y+3,z*r],[1.68,8,1.68])
  for(const s of lados){
   bloco(l,'#ffcd54',[0,y+3,s*r],[r*1.31,4.7,.57])
   bloco(k,laca,[0,y+3,s*(r+.35)],[.91,5.2,.56])
   bloco(l,'#ff9631',[s*r,y+3,0],[.45,4,r])
  }
  telhado(k,y+7,12-i*2.1)
 }
 tubo(k,dourado,84.5,88,3.25,1.44,8)
 k.gem(3.45,ouro,[0,88.6,0],[.65,1,.65])
 for(const x of lados){
  bloco(k,ouro,[x*11,58,11],[.54,6,.51])
  k.gem(2.61,dourado,[x*11,54,11],[.55,1,.55])
 }
}
function vertebra(k,l){
 // Vértebras imbricadas. Espinhos laterais e canal dorsal de jade.
 for(let j=0;j<4;j++){
  const y=34+j*7,r=4.1+j*.74
  perfil(k,marfim,[[3.2,y],[r,y+1.6],[r+.8,y+5.8],[r-1,y+7]],8)
  for(const d of lados){
   k.gem(3.6+j*.6,marfim,[d*(r+.7),y+4,0],[.51,1,.55],[0,0,-.81*d])
   k.gem(2.47,jade,[0,y+4,d*(r+.32)],[.85,1.1,.46])
  }
 }
 tubo(k,'#213648',58,66,6,8,8)
 for(const s of lados){
  placa(k,marfim,espelho([[1,57],[9,60],[15,73],[14,81],[10,73],[9,68],[5,67],[2,64]],s),8,0,.4)
  placa(k,marfim,espelho([[6,68],[10,71],[13,79],[9,87],[9,79],[5.6,74]],s),5)
  for(const d of lados){
   placa(k,marfim,espelho([[0,57],[8,60],[11,66],[5,64],[0,70]],s),3,d*6.22)
   k.gem(2.6,'#008c72',[s*5,63,d*7.91],[1.43,.54,.34],[0,0,.34*s])
   k.gem(1.8,'#ffef9b',[s*5,63,d*8.43],[.28,.63,.31])
  }
 }
 k.gem(15,jade,[0,77,0],[.61,1,.56])
 for(const d of lados){
  l.gem(9.4,['#12e795','#d9ffac'],[0,77,7.62*d],[.4,1,.32])
  k.gem(3.8,marfim,[0,66,8.37*d],[.59,1,.39])
 }
}

// Continentes de ouro aplicados à esfera por latitude e longitude.
// Os polígonos seguem a curvatura do globo, inclusive nas costas.
function mundo(){
 const k=new Kit()
 k.ball(11.45,['#101050','#228dff'],[0,0,0],undefined,undefined,14)
 const ponto=(a,b,r)=>[r*sin(a)*cos(b),r*sin(b),r*cos(a)*cos(b)]
 for(let i=0;i<5;i++){
  const a=tau*i/5,b=(i%2?-.42:.32)+.13*sin(i*3)
  const c=ponto(a,b,11.96),p=[]
  for(let j=0;j<13;j++){
   const t=tau*j/13,u=.77+.21*sin(j*2.76+i*7)
   p.push(ponto(a+u*.69*cos(t),b+u*.73*sin(t),12))
  }
  const v=[]
  for(let j=0;j<p.length;j++)v.push(...c,...p[j],...p[(j+1)%p.length])
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals()
  k.add(geo,['#be721e','#fff486'])
  k.gem(1.25,ouro,ponto(a+.28,b-.75,11.55))
 }
 return k.geo()
}
function eixo(k,l){
 tubo(k,dourado,36,38,3.75)
 tubo(k,azul,40,53,4,6)
 tubo(k,dourado,51,55,7.39,7.39)
 tubo(k,fundo,55,61,6.45,4.28)
 tubo(k,dourado,59,62,5.16,4.37)
 for(const d of lados){
  placa(k,dourado,espelho([[0,41],[5,49],[13,55],[19,67],[8,58],[3,57]],d),4)
  k.gem(5,dourado,[d*16.1,74,0],[.72,1,.62])
  l.gem(3.44,'#7bfdff',[0,48,d*6.13],[.69,1.37,.43])
 }
 aro(k,dourado,74,15.03,1.43,[0,0,0],19)
 aro(k,ouro,74,15.8,.81,[1.28,0,.45],19)
 aro(l,'#8aefff',74,13.4,.24,[1.19,0,-.61])
 k.gem(4.41,dourado,[0,87.59,0],[.81,1,.81])
}

// Duas coroas diferentes ao redor da haste partida.
function coroa(k,l,s){
 const fogo=s>0,cor=fogo?['#aa1433','#ff8424']:['#153f9f','#39caff']
 const metal=fogo?dourado:prata,brilho=fogo?'#ffba32':'#70ffff'
 // Duas caudas de cometa envolvem a haste em sentidos opostos.
 for(const d of lados){
  const fio=espelho([[2,23],[9,32],[11,42],[8,49],[6,44],[7,35]],d)
  placa(k,metal,fio,2.6,d*1.5,0)
  k.gem(4.2,cor,[d*9.3,37,d*1.5],[.74,1.56,.69],[0,0,.13*d])
  l.gem(4.2,brilho,[d*9.3,37,d*1.5+2.8],[.34,1,.31],[0,0,.13*d])
 }
 tubo(k,metal,34,36,4.1)
 tubo(k,cor,37,54,3.91,6.6)
 tubo(k,noite,48,59,7,5)
 for(const y of [43,47,55])tubo(k,metal,y,y+1.54,y===43?5.8:7.24)
 for(const d of lados){
  const a=fogo?[[0,41],[8,51],[16,54],[20,67],[15,63],[15,72],[11,61],[2,55]]:
   [[0,42],[6,48],[12,45],[11,53],[21,59],[14,69],[14,59],[5,56]]
  placa(k,metal,espelho(a,d),5)
  placa(k,noite,espelho([[0,45],[10,52],[17,58],[17,63],[10,57],[3,56]],d),6.4)
  k.gem(7.7,cor,[d*13.4,56,0],[.62,1,.58],[0,0,-d*.79])
  for(const z of lados){
   k.gem(4,metal,[d*6,54,z*5.2],[.84,1.37,.43],[0,0,-d*.52])
   l.gem(3,brilho,[d*6,54,z*6.42],[.54,1.27,.41],[0,0,-d*.52])
  }
  k.gem(7.8,metal,[0,54,6.5*d],[.63,1,.41])
  k.gem(5.4,cor,[0,54,8.89*d],[.62,1,.37])
  l.gem(2.86,brilho,[0,54,10.3*d],[.6,1,.32])
 }
}

// As pontas crescem a partir do encaixe. O pé do efeito nunca se desloca.
function sol(fogo){
 const k=new Kit(),l=new Kit()
 if(fogo){
  const chama=[[-2,0],[-9,5],[-12,13],[-9,20],[-9,15],[-3,22],[0,30],[-1,35],[7,27],[10,19],[7,13],[13,18],[11,8],[6,2]]
  placa(k,['#ba0b35','#ff8300'],chama,6,0,.22)
  k.ball(9,['#cd1c0c','#ff9814'],[0,11.5,0],[1.04,1.19,.76],undefined,9)
  for(const d of lados){
   placa(k,['#ff4108','#ffcd27'],[[-2,2],[-8,8],[-7,13],[-3,11],[1,20],[3,28],[7,20],[6,10],[9,14],[6,5],[2,3]],3.8,d*4)
   placa(l,['#fff6ab','#ff950d'],[[-1,3],[-5,10],[-2,9],[2,18],[5,9],[3,4]],1.7,d*6.19,0)
   // Línguas laterais em planos cruzados e miolo de luz.
   k.ext([[1,3],[9,6],[13,16],[11,22],[9,16],[5,19]],4.6,['#db1937','#ffac0e'],[0,0,0],[0,d*PI/2,0],undefined,.16)
   l.gem(5.7,'#fff181',[0,11,d*10.48],[.42,1,.42],[.24*d,0,0])
   placa(k,['#fc2328','#ff9717'],espelho([[9,5],[14,11],[15,20],[18,16],[16,7],[11,3]],d),2.4)
  }
 }else{
  k.gem(17.5,['#053ca6','#62faff'],[0,17.5,0],[.59,1,.56])
  for(let j=0;j<6;j++){
   const a=j*PI/3
   k.gem(12.4,['#2056bf','#adffff'],[9*sin(a),12,9*cos(a)],[.39,1,.43],[.55,a,0,'YXZ'])
  }
  for(const d of lados){
   l.gem(12,['#1592fb','#d8ffff'],[0,18,d*7],[.32,1,.28])
   for(const x of lados)k.gem(6.1,['#218dfc','#97ffff'],[14*x,11,d*3],[.46,1,.45],[0,0,-x*.94])
  }
 }
 return [k.geo(),l.geo()]
}

function poeira(g,dupla){
 const n=dupla?22:12,geo=new T.OctahedronGeometry(1),mat=new T.MeshBasicMaterial()
 const m=new T.InstancedMesh(geo,mat,n),obj=new T.Object3D()
 m.boundingSphere=new T.Sphere(new T.Vector3(),101)
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 for(let j=0;j<n;j++){
  const cor=dupla?(j%2?'#4beaff':'#ff7815'):'#ffdf60'
  m.setColorAt(j,new T.Color(j%3?cor:'#fffbe3'))
 }
 g.add(m)
 function tick(t,pulso){
  for(let j=0;j<n;j++){
   const s=j%2?-1:1,u=(t*(dupla?.67:.49)+j*.618)%1
   const a=t*s*1.96+j*2.4,b=sin(PI*u),f=s===1?pulso:1-pulso
   if(dupla){
    const r=10+9*b,h=.6+.4*f
    obj.position.set(cos(a)*r,s*(59+33*u*h),sin(a)*r)
    obj.rotation.set(0,a*.6,.42*cos(a))
    obj.scale.set(b*1.2,b*(1.8+f*2.3),b*1.2)
   }else{
    obj.position.set(19*cos(a),s*(74+12*sin(1.61*a)),17*sin(a))
    obj.rotation.set(.17,a,a)
    obj.scale.set(b*.88,b*1.86,b*.88)
   }
   obj.updateMatrix();m.setMatrixAt(j,obj.matrix)
  }
  m.instanceMatrix.needsUpdate=true
 }
 return {tick,mostrar(v){m.visible=v},solta(){m.dispose();geo.dispose();mat.dispose()}}
}

export function montarCajadoMago(item,{particulas=true}={}){
 const i=cajadosMago.findIndex(f=>f.id===(item?.id??item))
 if(i<0)throw Error('Cajado do Mago desconhecido')
 const f=cajadosMago[i],g=new T.Group(),corpo=new Kit(),aceso=new Kit()
 g.name=f.n;g.scale.setScalar(tamanhos[f.raridade]*.01)
 const geos=new Set(),pontas=[]
 function juntar(geo,luz=false,alvo=g){
  geos.add(geo)
  const m=mesh(geo,luz?TM.glow:TM.base,luz?null:undefined)
  if(luz)m.castShadow=m.receiveShadow=false
  alvo.add(m)
  return m
 }
 const globo=i===4?mundo():null
 for(const s of lados){
  const k=new Kit(),l=new Kit(),r=[0,0,s===1?0:PI]
  cabo(k,i)
  const ponta=[pilao,remo,pagode,vertebra,eixo,coroa][i]
  ponta(k,l,s)
  corpo.add(k.geo(),null,[0,0,0],r)
  if(l.g.length)aceso.add(l.geo(),null,[0,0,0],r)
  if(i===4){
   const m=juntar(globo)
   m.position.y=74*s
   pontas.push(m)
  }else if(i===5){
   const m=new T.Group(),[casca,luz]=sol(s===1)
   m.position.y=57*s;m.rotation.z=r[2]
   juntar(casca,false,m);juntar(luz,true,m)
   pontas.push(m);g.add(m)
  }
 }
 juntar(corpo.geo())
 if(aceso.g.length)juntar(aceso.geo(),true)
 const fx=i>=4&&particulas?poeira(g,i===5):null
 let t=0,fechado=false
 function tick(dt){
  t+=dt
  const p=.5+.5*cos(t*tau/2.4)
  if(i===4){
   pontas[0].rotation.y=t*tau/4.8
   pontas[1].rotation.y=-t*tau/4.8
  }else{
   for(let j=0;j<2;j++){
    const q=j?1-p:p,m=pontas[j]
    m.scale.set(.68+.32*q,.47+.53*q,.68+.32*q)
    m.rotation.y=.22*sin(t*3.2+j*PI)
   }
  }
  fx?.tick(t,p)
 }
 function solta(){
  if(fechado)return
  fechado=true
  fx?.solta()
  for(const geo of geos)geo.dispose()
  g.removeFromParent();g.clear()
 }
 if(i>=4)tick(0)
 return {g,tick:i>=4?tick:()=>{},solta,mostrar(v){fx?.mostrar(v)}}
}
export function vitrineMago(it){
 const a=montarCajadoMago(it),g=new T.Group()
 a.g.position.y=1.14
 a.g.rotation.set(0,.16,-.42,'ZXY')
 g.add(a.g)
 return {g,tipo:'coisa',tick:a.tick,solta:a.solta,painel({marca}){
  const p=document.createElement('p')
  p.textContent=it.tipo+' · '+it.raridade+' · '+it.local+' — '+it.historia
  return ['Lendário','Único'].includes(it.raridade)?[p,marca('Partículas',true,a.mostrar)]:[p]
 }}
}
