// Grupo 3 — Pistoleiro. Perfis em cm, boca à direita e mira acima.
// A montagem converte para metros e para os eixos da mão de arsenal.js.
import * as T from 'three'
import {Kit,mesh,TM} from './mats.js'

const fichas=[
 ['pist-01','Espanta-Corvo','Simples','Escopeta','Sítio da Dona Cida','Um retalho de saco de milho segura a coronha desde a última colheita no sítio.'],
 ['pist-02','Carta Registrada','Raro','Rifle','Vila','O último selo de uma mala postal da Vila ainda prende a aba de couro.'],
 ['pist-03','Boca de Sino','Épico','Escopeta','Catedral do Véu','Quando o campanário da Catedral do Véu caiu, o bronze guardou o som da última badalada.'],
 ['pist-04','Agulha do Farol','Épico','Sniper','Ilha da Bruma','A lente reserva do farol da Ilha da Bruma ainda encontra luz no nevoeiro.'],
 ['pist-05','Trem das Onze','Lendário','Rifle','Campos de Ferrugem','Nos trilhos vazios dos Campos de Ferrugem, a caldeira ainda apita às onze.'],
 ['pist-06','Ponto Final','Único','Sniper','Véu','Uma fenda do Véu se fechou sobre uma estrela e deixou só um ponto de luz.']
]
export const armasPistoleiro=fichas.map(([id,n,raridade,tipo,local,historia])=>({
 id,n,raridade,tipo,local,historia,grupo:'pist',k:id,c:'arma'
}))
const escala={Simples:1,Raro:1.05,'Épico':1.10,'Lendário':1.15,'Único':1.20}
const {PI,sin,cos}=Math,tau=2*PI,lados=[-1,1]
const ferro=['#2b242b','#808497'],madeira=['#582c24','#c4773c'],pano=['#a2744c','#ffdf99'],
 verde=['#093d35','#39ae67'],latao=['#a44b1e','#ffdc68'],ouro='#ffdf82',cera=['#a51e30','#ff5240'],
 vinho=['#571636','#d32e40'],bronze=['#75321f','#ed9944'],creme=['#dba568','#fff8dc'],
 mar=['#121b53','#287cd9'],gelo=['#9fb5d8','#fffeef'],prata=['#55597a','#c4d7f9'],
 breu='#0c0b17',carvao=['#14101c','#43394a'],onix=['#080611','#302e4b'],opal=['#a4a3c5','#ffffff']

function placa(k,c,pts,d,z=0,b=.22){k.ext(pts,d,c,[0,0,z],undefined,undefined,b)}
function bloco(k,c,x,y,z,w,h,d,a=0){k.add(new T.BoxGeometry(w,h,d),c,[x,y,z],[0,0,a])}
function tubo(k,c,x,f,y,r,R=r,z=0,n=12){k.cyl(R,r,f-x,c,[(x+f)/2,y,z],[0,0,-PI/2],n)}
function disco(k,c,x,y,z,r,d,n=10){k.cyl(r,r,d,c,[x,y,z],[PI/2,0,0],n)}
function aro(k,c,x,y,z,r,e,n=14,virado=false){
 k.add(new T.TorusGeometry(r,e,5,n),c,[x,y,z],virado?[0,PI/2,0]:undefined)
}
function perfil(k,c,y,p,n=16){k.lathe(p,c,[0,y,0],[0,0,-PI/2],n)}
function punho(k,c,base){
 placa(k,c,[[-5,3],[4,3],[3,-3],[-.8,-12],[-8,-11],[-4,-4]],6)
 bloco(k,base,-4.4,-11,0,8,2,7,-.14)
 aro(k,base,6,-2,0,3.9,.78,10)
 bloco(k,base,5.9,-2,0,1.2,4,1.4,.36)
}
function remendo(k){
 // Madeira lascada, atadura enviesada e fenda costurada.
 placa(k,madeira,[[-27,2],[-20,3],[-16,2],[-8,3],[6,3],[5,-1],[-10,-4],[-25,-12],[-27,-11],[-26,-7],[-27,-6]],7,0,.47)
 for(const x of [-20,-17])bloco(k,pano,x,-2,0,2.65,10.7,8.4,.29)
 for(const s of lados){
  placa(k,'#48232a',[[-26,0],[-22,-2],[-24,-2],[-22,-6],[-26,-1]],.25,3.98*s,0)
  disco(k,ferro,-18,-2,s*4.3,1.2,.5,6)
 }
 punho(k,madeira,ferro)
 placa(k,ferro,[[-5,6],[1,9],[18,9],[22,5],[20,0],[9,-1],[-4,0]],10,0,.55)
 tubo(k,ferro,16,54,5,5.4,4.7)
 tubo(k,ferro,51,55,5,5.5)
 tubo(k,breu,55,55.2,5,3.65)
 placa(k,madeira,[[18,3],[40,3],[39,-1],[34,-3],[19,-3]],10,0,.4)
 for(const x of [24,35])bloco(k,'#453735',x,.1,0,2,6.8,11)
 bloco(k,ferro,49,10,0,3,2,2)
 for(const s of lados){
  disco(k,'#a09888',4,4,s*5.5,2,.7,8)
  bloco(k,breu,4,4,s*5.92,2.5,.45,.32,.6)
 }
}

function correio(k){
 placa(k,verde,[[-27,4],[-21,6],[-11,5],[-4,3],[13,3],[13,-.5],[-11,-3],[-25,-11]],7,0,.48)
 bloco(k,latao,-26,-3.3,0,3.2,16.5,8.6,.14)
 punho(k,verde,latao)
 placa(k,verde,[[-4,2],[-1,9],[20,9],[26,6],[42,4],[40,0],[25,-2],[9,-1]],9,0,.45)
 tubo(k,verde,21,72,6,4,2.75)
 tubo(k,latao,66,73,6,3.7,4.1)
 tubo(k,breu,73,73.2,6,2.6)
 for(const x of [24,39,56])tubo(k,latao,x,x+2.3,6,4.35)
 bloco(k,latao,70,10,0,1.8,3,1.8)
 bloco(k,latao,11,9.4,0,24,1.5,9)
 for(const s of lados){
  const z=s*5
  bloco(k,latao,31,1,z,14,1,1)
  // Envelope de esmalte, lacre e franjas de selo.
  bloco(k,creme,10,3,z,18,10,1)
  for(let j=0;j<6;j++)for(const y of [-2,8])bloco(k,ouro,2.5+j*3,y,z,2,1.6,.88)
  for(const d of lados)bloco(k,'#945433',10+d*4.2,5,z+s*.6,10,1,.6,d*.57)
  disco(k,cera,10,2,s*6,3.5,1.4,10)
  k.gem(1.9,ouro,[10,2,s*6.8],[.7,1,.42])
  for(let j=0;j<3;j++)bloco(k,latao,-21+j*3,-1+j*.58,s*3.95,1.4,5,.5,.42)
 }
}

function sino(k,l){
 punho(k,vinho,bronze)
 placa(k,vinho,[[-27,8],[-18,6],[-9,7],[9,7],[9,0],[-8,-3],[-21,-12],[-26,-12],[-23,-3]],9,0,.46)
 placa(k,bronze,[[-27,9],[-22,6],[-19,-4],[-22,-13],[-28,-14],[-25,-3]],10)
 placa(k,bronze,[[-4,5],[3,12],[16,12],[28,6],[26,-3],[12,-5],[5,0]],10)
 tubo(k,vinho,9,35,5,7.6,7.1)
 for(const x of [14,22,29])tubo(k,latao,x,x+2,5,8)
 // A boca do sino dobra para dentro e afunila até o fundo escuro.
 perfil(k,bronze,5,[[6,29],[8.7,34],[10,47],[13,54],[18,59],[18.6,62],[16,62],[12,57],[7,49],[5,38]],20)
 perfil(k,latao,5,[[17.8,59],[19.6,59.8],[19.6,62],[18,63],[15.9,63],[15.9,61]],20)
 tubo(k,breu,37,39,5,6)
 perfil(k,vinho,5,[[9,42],[10.6,42],[10.7,46],[9.6,46]])
 for(const x of [34,41,46])perfil(k,latao,5,[[x===34?8:9,x],[x===34?9.2:11,x],[x===34?9.2:11,x+1.2],[x===34?8:9,x+1.2]])
 for(let i=0;i<10;i++){
  const a=i*tau/10
  k.gem(2.9,ouro,[44,5+10.7*cos(a),10.7*sin(a)],[1,.35,.68],[a,0,0])
 }
 for(const s of lados){
  placa(k,latao,[[-21,4],[-8,3],[-18,1],[-19,-5]],.7,s*5,0)
  disco(k,vinho,7,5,s*6,8,3)
  aro(k,latao,7,5,s*7.6,6.3,.96)
  k.gem(5.4,'#ff9c12',[7,5,8*s],[.72,1,.53])
  k.gem(3.8,'#ffeb83',[7,5,9.1*s],[.68,1,.56])
  l.gem(2.48,'#fffaab',[7,5,10.4*s],[.58,1,.49])
 }
 // Badalo de bronze dentro da campânula e fitas de procissão.
 tubo(k,carvao,37,55,5,1.3)
 k.ball(4.1,latao,[56,5,0],undefined,undefined,8)
 aro(k,latao,25,-4,0,3,.9,10)
 placa(k,vinho,[[26,-6],[23,-12],[13,-16],[15,-12],[10,-12],[21,-8],[24,-5]],1.4)
}

function farol(k,l){
 punho(k,mar,prata)
 placa(k,mar,[[-27,4],[-23,8],[-13,8],[2,4],[26,4],[29,-3],[18,-5],[-6,0],[-19,-6],[-25,-11]],7.8,0,.43)
 placa(k,gelo,[[-29,4],[-23,10],[-12,10],[-5,6],[-21,6],[-25,-11],[-29,-9]],8.6)
 tubo(k,mar,22,76,5,3.3,2.15)
 tubo(k,gelo,63,73,5,3,4.25)
 for(const x of [62,71,74])tubo(k,mar,x,x+1.6,5,4.34)
 tubo(k,breu,76,76.2,5,1.64)
 placa(k,gelo,[[-8,7],[-2,10],[25,10],[34,7],[50,7],[43,1],[26,-1],[19,2],[1,2]],10,0,.38)
 for(const x of [3,18])bloco(k,mar,x,12,0,4.5,7,5)
 tubo(k,mar,-6,19,16,3.9,4.25)
 tubo(k,gelo,-9,-4,16,5.6,5)
 // Lente escalonada e capuz azul do farol.
 perfil(k,gelo,16,[[4,12],[5,15],[7.4,19],[7.4,27],[8.3,29],[6.7,29],[6.6,25]])
 for(const x of [19,23,27])tubo(k,mar,x,x+1.65,16,7.88)
 l.ball(6.55,['#0769ee','#91ffff'],[28,16,0],[.49,1,1],undefined,12)
 for(const s of lados){
  placa(k,mar,[[18,5],[31,8],[46,6],[29,5],[24,3]],.8,s*5.3,0)
  for(const x of [2,7,12])bloco(k,mar,x,6,s*5.35,2.3,6,.73,-.47)
  disco(k,prata,-17,2,s*4,3.64,1.35)
  k.gem(3,mar,[-17,2,s*4.9],[1,.43,.37])
  k.gem(3,mar,[-17,2,s*4.9],[.42,1,.37])
  for(let i=0;i<3;i++)bloco(k,'#72edff',20.9+4*i,16,6.97*s,2.1,6.3,1)
 }
 placa(k,mar,[[27,1],[35,1],[45,-9],[36,-6],[33,-9]],5)
}

function trem(k,l,mover){
 punho(k,carvao,latao)
 // A cabine vazada forma a coronha.
 placa(k,carvao,[[-27,-8],[-27,6],[-8,6],[1,3],[56,3],[61,-4],[3,-4],[-11,-1],[-22,-8]],10)
 for(const x of [-24,-15,-6])bloco(k,latao,x,10,0,2.25,14,10.5)
 placa(k,carvao,[[-28,15],[-23,19],[-6,19],[-1,15]],13)
 bloco(k,latao,-15,15,0,27,1.5,14)
 bloco(k,latao,-12,4,0,27,1.8,11.1)
 tubo(k,carvao,-4,53,7,8.4,8.4,0,16)
 tubo(k,latao,52.7,62,7,8.8,6)
 tubo(k,carvao,60,72,7,5.5)
 tubo(k,latao,68,73,7,6.6)
 tubo(k,breu,73,73.2,7,4.8)
 for(const x of [-2,11,28,49])tubo(k,latao,x,x+2.1,7,9.02)
 // Chaminé com aba e cúpula de pressão.
 k.lathe([[3,13],[3,18],[6.5,23],[6.5,25],[5.2,25],[4.8,23],[2,18]],carvao,[40,0,0],undefined,12)
 k.cyl(7,7,1.9,latao,[40,24,0],undefined,12)
 k.cyl(5,5,.3,breu,[40,25,0],undefined,12)
 k.cyl(4,5,5,bronze,[19,15,0],undefined,10)
 k.ball(4.2,latao,[19,17,0],[1,.73,1],undefined,8)
 placa(k,carvao,[[53,3],[59,3],[70,-11],[55,-9]],12)
 for(const s of lados){
  for(let j=0;j<3;j++)bloco(k,latao,56+j*3,-5,s*6.3,1.6,9,.7,.59)
  bloco(k,bronze,28,4,s*8,60,2.6,2.6)
  bloco(l,'#ff9324',28,4,s*9.4,57,1,.75)
  for(const x of [-19.5,-10.5])bloco(l,'#ffd773',x,10,3.55*s,6.5,7.7,.49)
  disco(k,latao,-16,0,s*5.2,3,.9,8)
  k.gem(2.4,vinho,[-16,0,6*s],[1,1,.4])
 }
 // Compartilha a malha de cada roda entre os dois lados da caldeira.
 const rodas=new Kit()
 disco(rodas,carvao,0,0,0,7,2,10)
 {const s=1
  disco(rodas,latao,0,0,1.15*s,6.4,.7,12)
  disco(rodas,vinho,0,0,1.61*s,5.2,.46,12)
  for(let j=0;j<3;j++)bloco(rodas,latao,0,0,1.94*s,11.5,1.12,.52,j*PI/3)
  disco(rodas,ouro,0,0,2.28*s,2.1,.8,8)
 }
 const geo=rodas.geo()
 for(const x of [16,30,44])for(const s of lados){
  mover(geo,[x,-4,6.8*s],(m,t)=>{m.scale.z=s;m.rotation.z=-3.2*t})
 }
 const biela=new Kit()
 bloco(biela,prata,0,0,0,30,1.6,.95)
 for(const x of [-14,0,14])disco(biela,latao,x,0,0,1.7,1.41,6)
 const haste=biela.geo()
 for(const s of lados)mover(haste,[30,-4,s*9.98],(m,t)=>{
  m.position.x=30+3.3*cos(3.2*t)
  m.position.y=-4-3.3*sin(3.2*t)
 })
}

function ponto(k,l,mover){
 // Fragmentos de obsidiana e porcelana em torno de um vazio central.
 punho(k,onix,opal)
 placa(k,onix,[[-27,14],[-18,9],[-8,11],[11,7],[22,3],[6,0],[-5,4],[-18,3],[-25,-7],[-21,4]],8,0,.39)
 placa(k,opal,[[-27,14],[-23,7],[-24,0],[-27,-9],[-29,4]],9)
 placa(k,onix,[[-14,-6],[-3,-1],[17,0],[35,5],[14,-7],[3,-4]],6)
 tubo(k,onix,6,55,6,4.7,2.85,0,16)
 for(const x of [35,40,45])tubo(k,opal,x,x+1,6,4.6)
 for(const s of lados){
  placa(k,onix,[[-24,10],[-15,16],[-4,17],[-14,13],[-16,9]],1.68,s*3.43)
  placa(k,opal,[[-17,15],[-8,18],[-1,17],[-13,15]],1.75,s*3.62,0)
  placa(k,opal,[[-23,10],[-6,8],[4,5],[-12,6]],.68,s*4.3,0)
  placa(k,onix,[[-7,7],[8,14],[23,11],[36,6],[21,5],[10,-4],[-3,1]],3.2,s*4.3)
  placa(k,opal,[[9,12],[22,10],[35,6],[20,7],[11,2],[18,8]],.85,s*6.1,0)
  disco(k,opal,5,5,s*6.1,6.3,1.49,16)
  disco(k,breu,5,5,s*7,4.95,.8,16)
  l.gem(3.7,'#ffffff',[5,5,7.65*s],[.54,1,.37])
  // Dos dois lados, luas partidas se fecham em torno da esfera.
  for(const d of lados){
   const asa=P=>P.map(([x,y])=>[x,6+y*d])
   placa(k,onix,asa([[43,2],[52,10],[63,14],[73,10],[64,11],[55,7],[52,2]]),2.24,s*4)
   placa(k,opal,asa([[48,6],[56,13],[67,14.8],[73,10],[63,12],[55,10]]),2.4,s*4.4,.1)
   placa(k,onix,asa([[20,2],[32,5.5],[45,11],[38,5],[31,3]]),2,s*3)
  }
 }
 // Mira vazada em eclipse.
 aro(k,opal,11,17,0,7,1.49,18)
 aro(k,onix,11,17,0,5.3,.8,18)
 l.gem(2.8,'#ffffff',[11,17,0],[.39,1,.5])
 // Uma órbita fina se recolhe junto com o núcleo.
 const anel=new Kit()
 aro(anel,'#e6eaff',0,0,0,9.75,.24,26)
 mover(anel.geo(),[65,6,0],(m,t,carga)=>{
  m.rotation.set(0,.43+.25*sin(t*2),0)
  m.scale.setScalar(1-.61*carga)
 },true)
 const nucleo=new Kit()
 nucleo.ball(7.6,['#bcbfff','#ffffff'],[0,0,0],undefined,undefined,16)
 mover(nucleo.geo(),[65,6,0],(m,t,carga)=>{m.scale.setScalar(1-.78*carga)},true)
 const orbita=new Kit()
 for(let j=0;j<4;j++){
  const a=j*PI/2
  orbita.gem(2.85,opal,[0,cos(a)*9.55,sin(a)*9.55],[.57,.45,1.4],[a,0,0])
 }
 mover(orbita.geo(),[65,6,0],(m,t,carga)=>{
  m.rotation.x=t*1.5+1.3*carga
  m.scale.setScalar(1-.54*carga)
 })
}

function efeitos(raiz,vapor){
 const qtd=vapor?10:20,geo=vapor?new T.IcosahedronGeometry(1):new T.OctahedronGeometry(1)
 const mat=new T.MeshBasicMaterial({color:vapor?'#ece3d8':'#f7f6ff',transparent:vapor,opacity:vapor?.57:1,depthWrite:!vapor})
 const lote=new T.InstancedMesh(geo,mat,qtd),q=new T.Object3D()
 lote.instanceMatrix.setUsage(T.DynamicDrawUsage)
 lote.boundingSphere=new T.Sphere(new T.Vector3(vapor?35:65,vapor?32:6,0),23)
 raiz.add(lote)
 function tick(t,carga){
  for(let j=0;j<qtd;j++){
   const u=(t*(vapor?.88:.53)+j/qtd)%1,a=t*2.4+j*2.4
   const b=sin(PI*u)
   if(vapor){
    q.position.set(40-13*u*u+2*sin(a),25+17*u,2*cos(a))
    q.scale.setScalar((2+3*u)*b)
    q.rotation.set(a,u,a)
   }else{
    const r=(15-8*u)*(1-.6*carga)
    q.position.set(58+18*u,6+r*cos(a),r*sin(a))
    q.scale.set((1.9+2*carga)*b,.45*b,.45*b)
    q.rotation.set(a,0,-.31)
   }
   q.updateMatrix();lote.setMatrixAt(j,q.matrix)
  }
  lote.instanceMatrix.needsUpdate=true
 }
 return {tick,mostrar(v){lote.visible=v},solta(){lote.dispose();geo.dispose();mat.dispose()}}
}

const desenhar=[remendo,correio,sino,farol,trem,ponto]
export function montarArmaPistoleiro(item,{particulas=true,automatico=true}={}){
 const i=armasPistoleiro.findIndex(it=>it.id===(item?.id??item))
 if(i<0)throw Error('Arma do Pistoleiro desconhecida')
 const ficha=armasPistoleiro[i],g=new T.Group(),raiz=new T.Group()
 g.name=ficha.n
 raiz.rotation.set(-PI/2,-PI/2,0)
 raiz.scale.setScalar(.01*escala[ficha.raridade])
 g.add(raiz)
 const k=new Kit(),l=new Kit(),move=[],geos=new Set()
 function juntar(geo,aceso=false){
  geos.add(geo)
  const m=mesh(geo,aceso?TM.glow:TM.base,aceso?null:undefined)
  if(aceso)m.castShadow=m.receiveShadow=false
  raiz.add(m)
  return m
 }
 function mover(geo,p,animar,aceso){
  const m=juntar(geo,aceso)
  m.position.set(...p)
  move.push({m,animar})
 }
 desenhar[i](k,l,mover)
 juntar(k.geo())
 if(l.g.length)juntar(l.geo(),true)
 const fx=particulas&&i>=4?efeitos(raiz,i===4):null
 let t=0,fim=false,inicio=-1,proximo=1.18
 // Prévia do disparo, sem projétil ou dano. Contração, pausa e retorno.
 function prepararTiro(){inicio=t;proximo=t+2.4}
 function tick(dt){
  t+=dt
  if(i===5&&automatico&&t>=proximo)prepararTiro()
  const u=t-inicio
  const carga=T.MathUtils.smoothstep(u,0,.48)-T.MathUtils.smoothstep(u,.54,.73)
  for(const {m,animar} of move)animar(m,t,carga)
  fx?.tick(t,carga)
 }
 function solta(){
  if(fim)return
  fim=true
  fx?.solta()
  for(const geo of geos)geo.dispose()
  g.removeFromParent();raiz.clear();g.clear()
 }
 if(i>=4)tick(0)
 return {g,tick:i>=4?tick:()=>{},solta,prepararTiro,mostrar(v){fx?.mostrar(v)},repetir(v){automatico=v}}
}

export function vitrinePistoleiro(it){
 const a=montarArmaPistoleiro(it),g=new T.Group(),suporte=new T.Group()
 // Na vitrine o perfil fica inclinado. O encaixe original permanece intacto.
 suporte.quaternion.copy(a.g.children[0].quaternion).invert()
 suporte.add(a.g);g.add(suporte)
 g.rotation.order='YXZ';g.rotation.set(.04,-.23,.49)
 suporte.position.set(-.23,-.06,0)
 g.position.y=.5
 const palco=new T.Group();palco.add(g)
 return {g:palco,tipo:'coisa',tick:a.tick,solta:a.solta,painel({bt,marca}){
  const p=document.createElement('p')
  p.textContent=it.tipo+' · '+it.raridade+' · '+it.local+' — '+it.historia
  const ui=[p]
  if(it.id==='pist-06')ui.push(bt('Preparar tiro',a.prepararTiro),marca('Repetir disparo',true,a.repetir))
  if(['Lendário','Único'].includes(it.raridade))ui.push(marca('Partículas',true,a.mostrar))
  return ui
 }}
}
