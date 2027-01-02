// Grupo 2 • Colares. Mesma origem de amulG, no osso do peito.
// Escultura em centímetros ao redor do pingente. montarColar devolve metros.
import * as T from 'three'
import {Kit, mesh, TM} from './mats.js'

const dados=[
 ["colar-01","Conta de Rio","Simples","Campina","Três seixos da Campina ainda guardam o polimento da correnteza."],
 ["colar-02","Dente de Leite do Javali","Simples","Bosque","A ponta ficou presa num tronco do Bosque depois da passagem de uma vara de javalis."],
 ["colar-03","Apito do Pastor","Simples","Sítio da Dona Cida","Uma tira de pano da feira da Vila virou laço para este apito."],
 ["colar-04","Trevo de Lata","Simples","Campina","O trevo foi recortado de uma lata esquecida no canteiro do sítio."],
 ["colar-05","Botão da Avó","Simples","Vila","A linha vermelha segurou o botão mesmo depois que a manga se perdeu na Vila."],
 ["colar-06","Sino de Cabra","Simples","Sítio da Dona Cida","O sino ficou amassado contra uma porteira do sítio."],
 ["colar-07","Lágrima de Resina","Raro","Bosque","Uma gota de resina do Bosque prendeu a folha antes que ela tocasse o chão."],
 ["colar-08","Bússola sem Norte","Raro","Ilha da Bruma","A ferrugem da Ilha da Bruma travou a tampa na posição aberta."],
 ["colar-09","Concha do Eco","Raro","Ilha da Bruma","Uma onda do palácio deixou o caracol entre os degraus de coral."],
 ["colar-10","Pena do Mensageiro","Raro","Vila","A fita azul prendia bilhetes entre as casas da Vila."],
 ["colar-11","Chave da Casa Vazia","Raro","Ruínas","A chave apareceu debaixo da única soleira intacta das Ruínas."],
 ["colar-12","Moeda Furada de Kazemori","Raro","Kazemori","O cordão vermelho manteve a moeda de Kazemori presa a uma pipa."],
 ["colar-13","Olho de Coruja","Épico","Bosque dos Gigantes","A coruja vigiava os caminhos do Bosque dos Gigantes do alto de um tronco oco."],
 ["colar-14","Nó da Tecelã","Épico","Véu","A trama foi fechada ao redor de uma lasca de luz do Véu."],
 ["colar-15","Brasa Engarrafada","Épico","Cinzas","A fuligem das Cinzas escondeu por anos a última brasa do frasco."],
 ["colar-16","Floco que Não Cai","Épico","Neve","Mesmo perto da fogueira, o floco trazido da Neve conservou as seis pontas."],
 ["colar-17","Coração de Relojoeiro","Épico","Observatório Partido","Um relógio quebrado do Observatório Partido cedeu suas rodas a este coração."],
 ["colar-18","Máscara do Riso Pequeno","Épico","Kazemori","O pequeno oni ficou para trás depois de uma festa de máscaras em Kazemori."],
 ["colar-19","Lua Enforcada","Lendário","Observatório Partido","As correntes seguravam uma lua de prata na cúpula do Observatório Partido."],
 ["colar-20","Sol de Bolso","Lendário","Mar de Âmbar","O ouro deste sol foi peneirado na areia do Mar de Âmbar."],
 ["colar-21","Aquário da Kappa","Lendário","Palácio Submerso do Dragão","Uma gota do jardim do Palácio Submerso trouxe um peixe inteiro consigo."],
 ["colar-22","Semente do Primeiro Bosque","Lendário","Abismo","A semente brotou onde nem a luz das tochas alcançava o fundo do Abismo."],
 ["colar-23","Trovão Domesticado","Lendário","Campos de Ferrugem","Uma descarga saltou entre as bobinas dos Campos de Ferrugem e ficou presa na pedra."],
 ["colar-24","Ampulheta de Cinza","Lendário","Biblioteca Queimada","As cinzas dos livros da Biblioteca Queimada voltam sempre à primeira página."],
 ["colar-25","O Último Fio de Voz","Único","Catedral do Véu","A garganta de cristal guardou o eco da última voz ouvida na Catedral do Véu."]
]
export const colares=dados.map(([id,n,raridade,local,historia])=>({
 id,n,raridade,grupo:'colar',tipo:'Colar',local,historia,k:id,c:'traje'
}))
const escalas={Simples:1,Raro:1.05,'Épico':1.10,'Lendário':1.15,'Único':1.20}
const {sin,cos,PI,abs,pow,max}=Math,tau=2*PI
const mel=['#985321','#ffda70'],lat=['#8c4733','#efa351'],prata=['#586589','#e4f5ff'],
 frio=['#0b5aa4','#5dfff9'],creme=['#d6a571','#fff3c9'],ferro=['#28314b','#697e94'],
 rubi=['#921935','#ff585b'],uva=['#462884','#b57bea'],folha=['#116652','#c1e441'],
 mar=['#0c426c','#22d9c9'],breu='#18142c',sol='#ffe994',branco='#fffafa'
const lados=[-1,1]
const roda=(n,r,x=0,y=0,a=PI/2)=>Array.from({length:n},(_,i)=>[x+r*cos(a+i*tau/n),y+r*sin(a+i*tau/n)])
const refletir=(s,P)=>P.map(([x,y])=>[s*x,y])
function placa(k,c,P,z=0,d=1.38,b=.12){k.ext(P,d,c,[0,0,z],undefined,undefined,b)}
function circulo(k,c,x,y,z,r,d=1.12,n=12){k.cyl(r,r,d,c,[x,y,z],[PI/2,0,0],n)}
function bola(k,c,x,y,z,r,s=[1,1,.79],n=6,a=0){k.ball(r,c,[x,y,z],s,[0,0,a],n)}
function joia(k,c,x,y,z,r,s=1,a=0){k.gem(r,c,[x,y,z],typeof s==='number'?[1,s,.7]:s,[0,0,a])}
function aro(k,c,x,y,z,r,t=.37,n=12,arco=tau,a=0){
 k.add(new T.TorusGeometry(r,t,4,n,arco),c,[x,y,z],[0,0,a])
}
function fio(k,c,P,r=.27,n=P.length*2,z=0){
 const pts=P.map(([x,y,d=z])=>new T.Vector3(x,y,d))
 const cur=pts.length===2?new T.LineCurve3(...pts):new T.CatmullRomCurve3(pts)
 k.add(new T.TubeGeometry(cur,pts.length===2?1:n,r,5,false),c)
}
function estrela(k,c,x,y,z,r,n=4,ratio=.35){
 placa(k,c,roda(n*2,1).map(([u,v],j)=>[x+u*r*(j%2?ratio:1),y+v*r*(j%2?ratio:1)]),z,.25,.015)
}
function ret(k,c,x,y,z,w,h,d,a=0){k.add(new T.BoxGeometry(w,h,d),c,[x,y,z],[0,0,a])}
function tira(k,c,P,w,z=0){
 for(let j=1;j<P.length;j++){
  const [x,y]=P[j-1],[u,v]=P[j]
  ret(k,c,(x+u)/2,(y+v)/2,z,w,Math.hypot(u-x,v-y)+.12,w,Math.atan2(x-u,v-y))
 }
}
function elo(k,c,y=4.54){aro(k,c,0,y,.13,.98,.31,9)}
const cintas=[
 '#dbb471','#623a29','#b9925d','#809a94','#e84339','#83573b','#8b6030','#6a3a25','#e7dcca','#7287cb',
 '#655370','#cc2438',mel,prata,ferro,'#a9e1fb',lat,'#b42331',prata,mel,mar,'#678247',uva,ferro,'#fad0ec'
]
function cordao(k,i){
 const c=cintas[i],w=[4,7,9,11,17].includes(i)?.82:i===24?.53:.64
 // Plano do aro ligeiramente inclinado como no amuleto do jogo.
 const a=new T.CatmullRomCurve3([[-.1,3.64],[-6.75,5.16],[-10.16,10.55],[-9.3,15.96],[-5.5,20],[0,21.17],[5.5,20],[9.3,15.96],[10.16,10.55],[6.75,5.16]].map(([x,y])=>new T.Vector3(x,y,(y-11.6)*.12-1.2)),true)
 k.add(new T.TubeGeometry(a,i<6?24:28,w,i===24?4:5,true),c)
 if(i>=12){
  for(const s of lados){
   const n=i<18?2:i===18?3:i===24?5:6
   for(let j=0;j<n;j++){
    const p=a.getPoint((1+s*(.12+j*.054))%1)
    const x=p.x,y=p.y,z=p.z+.39
    if(i===24)joia(k,j%2?'#fff6ff':['#a93f96','#ffbfea'],x,y,z,1,[.93,1.65,.93],s*.59)
    else if(i===21)joia(k,folha,x,y,z,1,[.81,1.66,.62],s*(j%2?-.62:.81))
    else if(i===19||i===22)joia(k,i===19?sol:'#ffdf63',x,y,z,1,[.59,1.9,.55],s*.77)
    else joia(k,i===20?'#cefffe':i===23?lat:i%2?prata:mel,x,y,z,.96,[1.18,1.27,1.07],.7)
   }
  }
 }
 // Fecho no ponto de encontro do cordão e da joia.
 fio(k,i<6?c:i===17?mel:i===24?branco:prata,[[0,3.68,-2.08],[0,3.91,.38]],w+.13)
 if(i>5)for(const s of lados){
  for(let j=0;j<(i<12?1:2);j++){
   const pos=a.getPoint(s===1?.92+j*.029:.08-j*.029)
   joia(k,i%2?mel:prata,pos.x,pos.y,pos.z+.18,1.18,[1,1.18,1])
  }
 }
}
function simples(i,k){
 if(i===0){
  const tons=[['#53627b','#a1b3bb'],['#777982','#e3dfd2'],['#4f5567','#9097a1']]
  for(let j=-1;j<=1;j++)bola(k,tons[j+1],j*2.62,j===0?.25:1.53,.55,1.97,[.86,1.17,.68],7,-j*.55)
  fio(k,'#e9bd73',[[-3.71,2.36,.5],[-1.9,3.4,.2],[0,3.7,0],[1.9,3.4,.2],[3.71,2.36,.5]],.39)
 }else if(i===1){
  fio(k,creme,[[-1.24,2.62],[-1.35,.81],[-.29,-1.8],[2.5,-3.96]],1.5,9)
  const p=k.g.at(-1).attributes.position
  // Afunila em direção à ponta sem fechar a curva com uma tampa plana.
  for(let j=0;j<p.count;j++){
   const y=p.getY(j),u=T.MathUtils.smoothstep(-y,-.35,4.3),x=-.44-y*.715
   p.setXYZ(j,T.MathUtils.lerp(p.getX(j),x,u*.96),y,p.getZ(j)*(1-u*.97))
  }
  k.g.at(-1).computeVertexNormals()
  k.cyl(1.94,1.82,2,'#784932',[-1.26,2.07,0],[0,0,.16],8)
  fio(k,'#cca875',[[-2.91,1.5,1.34],[.33,2.4,1.5]],.27)
 }else if(i===2){
  placa(k,['#8f4a27','#efad62'],[[-3.7,1.75],[3.79,1.75],[3.79,.15],[1.47,-.49],[.23,-2.47],[-2.75,-2.28],[-4,-.77]],0,2.74,.26)
  circulo(k,'#784326',-1.56,-.31,1.59,1.43,.35)
  ret(k,breu,1.98,1.15,1.69,1.38,.72,.35)
  fio(k,'#339ae5',[[0,4,-.14],[-1.68,2.47,1],[.09,1.84,1.73],[1.2,3.33,.18],[0,4,-.14]],.48)
  ret(k,'#3884de',.16,.87,2,1.06,2.48,.5,.37)
 }else if(i===3){
  for(let j=0;j<4;j++){
   const a=PI*.25+j*PI/2,x=2*cos(a),y=.19+2*sin(a)
   bola(k,['#24613f','#88c652'],x,y,.23,1.89,[1,1,.42],6)
   fio(k,'#b7dae0',[[0,.16,1],[x*1.31,y*1.31,1]],.15)
  }
  fio(k,prata,[[0,0,0],[.5,-2.93],[2.47,-4.25]],.35,5)
 }else if(i===4){
  circulo(k,creme,0,0,0,3.92,1.34,16);aro(k,'#d2975b',0,0,.8,3.27,.36,16)
  for(const x of [-1,1])for(const y of [-1,1])circulo(k,'#673023',x,y,.72,.53,.21,7)
  for(const s of lados)fio(k,'#ca292f',[[-1,s,1.03],[1,-s,1.08]],.34)
 }else{
  k.lathe([[.09,2.51],[1.46,2.41],[2.16,1.47],[2.49,-.74],[3.62,-2.26],[3.58,-2.81],[2.95,-2.84],[2.44,-1.8]].reverse(),lat,[0,0,0],[0,0,-.15],12)
  bola(k,'#603320',-.5,-3.21,0,1.04)
  k.add(new T.TorusGeometry(3.53,.22,4,12),mel,[-.39,-2.52,0],[PI/2,-.15,0])
  placa(k,'#97502e',[[.34,.92],[1.66,.19],[1.48,-.98],[.4,-.45]],2.31,.11,.02)
  elo(k,lat,3.17)
 }
}

function raros(i,k){
 if(i===6){
  const forma=[[0,4.37],[3.37,.43],[3.49,-1.67],[2.22,-3.55],[0,-4.16],[-2.22,-3.55],[-3.49,-1.67],[-3.37,.43]]
  placa(k,['#b7420e','#ffe45a'],forma,0,2.9,.33)
  placa(k,folha,[[-1.41,-1.6],[-1.33,.36],[1.52,1.98],[1.76,-.48],[.1,-1.81]],1.86,.25)
  fio(k,'#d8f277',[[-1.91,-2.56,2.17],[1.43,1.78,2.17]],.134)
  bola(k,'#fffad0',-1.66,1.31,1.97,.48,[1,1.97,.45],6,-.56)
  circulo(k,mel,0,3.76,.5,.94,1.7)
 }else if(i===7){
  circulo(k,lat,0,0,0,4.05,1.87,16)
  circulo(k,'#fff4d8',0,0,1,3.32,.34,16)
  aro(k,mel,0,0,1.34,3.64,.37,16)
  for(const [x,y] of roda(8,2.82))joia(k,breu,x,y,1.25,.29)
  for(const s of lados)placa(k,s===1?rubi:ferro,refletir(s,[[-.62,.22],[1.68,2.36],[.58,-.18]]).map(([x,y])=>[x,y*s]),1.54,.27,.05)
  circulo(k,mel,0,0,1.83,.61,.41,8)
  const rot=[0,-.94,0]
  k.cyl(3.42,3.42,.53,lat,[-5.73,0,-2.41],[PI/2,0,-.94],12)
  k.add(new T.TorusGeometry(2.84,.31,4,12),mel,[-6.05,0,-2.19],rot)
  k.cyl(.46,.46,2.69,lat,[-3.94,0,.12],undefined,7)
 }else if(i===8){
  const ros=['#c35787','#ffddda']
  bola(k,ros,0,0,0,4.05,[1,1,.53],9)
  const path=[]
  for(let j=0;j<=26;j++){
   const a=j*.388,r=.31+j*.132
   path.push([cos(a)*r,sin(a)*r,2.12-.083*r*r])
  }
  fio(k,'#fff3eb',path,.38,29)
  for(let j=-1;j<=1;j++)placa(k,ros,[[j*1.44-1.2,-2.45],[j*1.83,-4.42],[j*1.44+1.11,-2.37]],0,1,.1)
  aro(k,prata,0,3.93,1.31,1.08,.3,10)
 }else if(i===9){
  placa(k,['#7887ae','#ffffff'],[[-2.36,-3.81],[-3.2,.52],[-2.45,1.87],[.44,1.38],[-1.77,2.53],[1,4.26],[3.37,4.73],[3.19,1.38],[2.37,.52],[1.84,1.7],[1.95,.15],[-.26,-2.22]],0,1.15)
  fio(k,lat,[[-3.17,-4.52,1],[-.36,-.25,1],[2.65,3.76,.9]],.3)
  aro(k,lat,-1.29,1.8,1.42,2.11,.48,14)
  placa(k,frio,[[-.71,2.67],[.7,3.45],[3.91,-1.56],[2,-1.42],[1.26,-2.88]],2,.38)
 }else if(i===10){
  aro(k,ferro,0,2.24,0,2.04,.63)
  ret(k,prata,0,-1.79,0,1.12,5.34,1.17)
  for(const y of [-2.44,-4.11])ret(k,ferro,1.17,y,0,2.42,.87,1.21)
  ret(k,ferro,0,-.05,0,2.52,.64,1.65)
  joia(k,uva,0,2.13,.39,1.43,1.14)
 }else{
  for(const s of lados){
   const arco=roda(16,4.12).slice(0,9)
   placa(k,mel,refletir(s,[...arco,[0,-1.45],[-1.45,-1.45],[-1.45,1.45],[0,1.45]]),0,1.16,.07)
   for(const y of [-1,1])ret(k,'#b05e23',s*2.21,y*2.04,.68,1.22,.44,.22,s*y*.78)
  }
  aro(k,sol,0,0,.62,3.68,.22,16)
  fio(k,rubi,[[-.54,4.35,-1],[-.55,1.18,.34],[.55,1.2,1.21],[.46,4.86,1.2]],.46,7)
  bola(k,rubi,0,4.67,.93,.92)
 }
}
function epicos(i,k,l){
 if(i===12){
  circulo(k,mel,0,0,0,3.55,1.77)
  for(const s of lados){
   placa(k,['#5a271d','#bc7436'],refletir(s,[[0,0],[4.91,4],[4.57,.32],[3.45,-.22],[4.09,-1],[1.31,-4.62]]))
   for(let j=0;j<3;j++)joia(k,mel,s*(4-j*.84),.38-j*1.26,1,1.1,[.56,1.57,.48],-s*.47)
   fio(k,sol,[[0,1.86,1.44],[s*4.75,4.23,1.47]],.32)
  }
  aro(k,mel,0,.39,1.47,2.49,.54)
  joia(l,'#ffae23',0,.4,1.75,2.05)
  joia(k,breu,0,.4,3,.47,[1,2.71,.86])
  joia(k,sol,0,-2.91,1.37,.78,1.7)
 }else if(i===13){
  for(const s of lados){
   const pts=[]
   for(let j=0;j<=24;j++){
    const a=tau*j/24
    pts.push([s*(1.25+2.88*cos(a)),3.7*sin(a*2),s*1.05*cos(a*3)])
   }
   fio(k,s<0?prata:uva,pts,.61,24)
  }
  joia(k,prata,0,0,1.24,2.22,1.34)
  joia(l,'#cb6aff',0,0,2.41,1.66,1.41)
 }else if(i===14){
  bola(k,ferro,0,-.91,0,3.7,[1,1,.71],8)
  k.cyl(1.49,1.98,2.3,lat,[0,2.89,0],undefined,9)
  k.add(new T.TorusGeometry(1.78,.41,4,10),lat,[0,3.38,0],[PI/2,0,0])
  const fogo=[[0,2.44],[.53,.35],[1.69,.88],[2.06,-1.72],[.52,-3.37],[-1.34,-3.1],[-2.08,-1.27]]
  placa(l,['#ff3508','#ffcc44'],fogo,2.48,.4,.05)
  joia(k,sol,0,-1.57,2.89,.74,1.58)
  for(const s of lados)fio(k,prata,[[s*2.97,-1.71,1.72],[s*2.5,.78,1.61],[s*1.35,1.66,1.41]],.19,5)
 }else if(i===15){
  for(const r of [3.34,4.51])aro(k,prata,0,0,0,r,.29,14)
  for(let j=0;j<6;j++){
   const a=j*PI/3
   joia(k,'#b2f8ff',-2.51*sin(a),2.51*cos(a),.5,1,[.71,2.66,.51],a)
   for(const s of lados)ret(k,branco,s*.6*cos(a)-sin(a)*2.62,s*.6*sin(a)+cos(a)*2.62,.63,.42,1.67,.45,a-.84*s)
  }
  estrela(l,'#3afaff',0,0,1.11,2.34,6,.58)
 }else if(i===16){
  placa(k,lat,[[0,-4.61],[-4.63,.12],[-4.55,2.71],[-2.79,4.08],[-1.26,3.97],[0,2.61],[1.55,3.86],[3.19,3.86],[4.63,2.31],[4.54,.27]],0,2.11,.27)
  for(const [x,y,r] of [[-1.62,1.19,1.68],[1.17,-.32,1.29]]){
   circulo(k,breu,x,y,1.41,r+.27,.37)
   estrela(k,mel,x,y,1.77,r,9,.64)
   circulo(k,'#914029',x,y,2.01,r*.45,.41,8)
  }
  joia(l,'#ff404b',1.89,2.17,1.82,1.1)
  elo(k,lat,3.73)
 }else{
  placa(k,rubi,[[-4.35,2.62],[0,3.38],[4.35,2.62],[3.7,-1.62],[2.17,-2.36],[1.33,-4.22],[-1.33,-4.22],[-2.17,-2.36],[-3.7,-1.62]],0,2)
  for(const s of lados){
   placa(k,mel,refletir(s,[[1.69,2.48],[3.09,4.05],[4.23,5.56],[4.15,2.85],[3.19,1.73]]),1)
   placa(k,breu,refletir(s,[[.21,.21],[3.72,1.81],[2.67,-.01],[1.28,-.41]]),1.24,.46,.06)
   joia(l,'#ffb13f',s*1.84,.48,1.62,.74,[1,.52,.55],s*.35)
   placa(k,creme,refletir(s,[[1,-2.7],[2.14,-1.03],[2.01,-3.11]]),1.72,.68)
  }
  joia(k,mel,0,1.83,1.33,.67,1.57)
  ret(k,breu,0,-2.53,1.38,2.69,.7,.47)
 }
}

// Peças móveis usam pivôs locais e materiais próprios apenas para a luz.
function reliquia(i,k,l,mover){
 if(i===18){
  for(const s of [-1,0,1]){
   const x=s*3.31,y=s?4.17:3.86
   fio(k,prata,[[x*1.27,y+.17,-1.96],[x,y,.2],[x*.96,s?1.5:2.57,0]],.21,4)
   aro(k,prata,x*.96,s?1.1:2.55,.36,.61,.22,8)
  }
  const lua=[[-2.7,1.71],[-3.09,-.23],[-2.25,-1.81],[-.13,-2.77],[1.95,-2.21],[3.29,-.56],[3.43,2.01],[4.47,.38],[4.65,-1.69],[3.61,-3.81],[1.41,-5.12],[-1.3,-5.1],[-3.58,-3.74],[-4.45,-1.39],[-4.07,.51]]
  mover([0,1.92,0],q=>{
   placa(q,prata,lua,0,1.55,.16)
   fio(q,'#e6fdff',[[-3,-3.12,1],[-.11,-4.44,1],[2.91,-3.21,1]],.17,7)
   joia(q,'#193887',0,-3.99,1.28,1.12)
  },(m,t)=>m.rotation.z=.126*sin(t*2))
  mover([0,.42,1.43],q=>estrela(q,branco,0,0,0,1.95),(m,t)=>{
   m.rotation.z=.26*sin(t*2);m.material.color.setRGB(.31+.21*cos(2*t),.6+.32*cos(2*t),1)
  },true)
 }else if(i===19){
  circulo(k,lat,0,0,0,3.51,1.89,16)
  aro(k,mel,0,0,1.08,3.08,.47,16)
  bola(l,['#e62b15','#ffa328'],0,0,1.15,2.61,[1,1,.58],9)
  estrela(k,sol,0,0,2.81,1.95,4)
  mover([0,0,.04],q=>{
   for(let j=0;j<14;j++){
    const a=j*PI/7
    joia(q,j%2?mel:'#ffac2d',4.23*cos(a),4.23*sin(a),0,1,[j%2?1.13:1.76,.94,.62],a)
   }
  },(m,t)=>m.rotation.z=t*.7)
 }else if(i===20){
  bola(k,['#0b537b','#3bded3'],0,0,0,4.25,[1,1,.72],10)
  aro(k,mel,0,0,.27,4.22,.41,18)
  fio(k,branco,[[-3.01,.87,2.37],[-2.58,1.89,2.19],[-1.51,2.8,2.18]],.27,6)
  for(const s of lados)for(let j=0;j<2;j++)joia(k,j?sol:'#46f5c1',s*(2.61-j),-2.28-j*.53,2.09,.67,[.79,1.93,.64],-s*.38)
  mover([0,0,3.24],q=>{
   bola(q,'#f9fff3',0,0,0,1.16,[1.36,.86,.54],7)
   placa(q,'#94ffdc',[[-1.1,0],[-2.26,1.09],[-2.26,-1.09]],0,.32,.04)
   circulo(q,'#124272',.71,.19,.63,.22,.16,6)
  },(m,t)=>{const a=t*1.82;m.position.x=1.46*sin(a);m.position.y=1.38*cos(a);m.rotation.z=-a},true)
 }else if(i===21){
  circulo(k,'#502b2a',0,-.78,-1.19,3.04,1.22)
  for(const s of lados){
   placa(k,['#54251d','#c78247'],refletir(s,[[.13,-4.83],[3.81,-2.24],[4.11,.35],[2.33,2.43],[.37,1.27],[1.11,.02],[.03,-1.28],[.96,-2.32]]),0,2.46,.18)
   fio(k,mel,[[s*.61,-4,1.65],[s*2.68,-1.88,1.65],[s*3.01,-.42,1.65]],.21,5)
   mover([0,.73,.93],q=>{
    placa(q,folha,refletir(s,[[0,0],[.31,2.16],[2.74,4.51],[2.68,1.38],[1.74,.39]]),0,.76,.1)
    fio(q,'#dfff8b',[[s*.16,.32,.66],[s*2.23,3.28,.66]],.15)
   },(m,t)=>m.rotation.z=s*(.13+.38*sin(t*2.62)))
  }
  tira(l,'#afff4b',[[.16,-4.32],[.77,-2.53],[.07,-1.24],[.99,.05],[.12,1.54]],.47,1.54)
  fio(k,folha,[[0,.83,0],[0,3.97,-1]],.41)
 }else if(i===22){
  placa(k,ferro,[[-3.61,2.17],[0,4.26],[3.61,2.17],[3.93,-.63],[0,-4.76],[-3.93,-.63]],0,2.26,.37)
  joia(k,uva,0,0,1.54,3.2,1.31)
  for(const s of lados)for(const y of [-1,1]){
   placa(k,prata,refletir(s,[[4.91,.27*y],[4.66,3.46*y],[2.65,3.36*y],[1.94,2.1*y],[3.54,2.34*y]]),1.63,1)
   joia(k,sol,s*4.21,1.94*y,2.31,.63)
  }
  for(const s of lados)mover([0,0,3.91],q=>{
   tira(q,'#fff379',[[s*3.51,2.56],[s*.48,1.18],[s*1.62,.16],[-s*1.77,-2.47]],.41)
  },(m,t)=>{const u=(t*1.37+(s<0?.42:0))%1;m.visible=u<.33;m.position.y=.41-3*u;m.scale.x=.66+.51*abs(sin(t*28))},true)
  estrela(l,'#fff396',0,0,3.95,1.22)
 }else if(i===23){
  ret(k,breu,0,3.38,0,9.93,.74,1.3)
  ret(k,lat,0,3.59,-.25,1.85,1.29,1.88)
  for(const s of lados){
   ret(k,ferro,s*4.29,0,0,.87,6.48,1.96)
   for(const y of lados){
    ret(k,lat,s*4.29,y*2.95,0,1.71,.91,2.42)
    fio(k,prata,[[s*3.91,y*2.54,0],[0,0,0]],.31)
   }
   placa(k,['#22152e','#654452'],refletir(s,[[0,0],[3.83,2.43],[3.83,-2.43]]),-.24,1.05,.07)
   mover([0,0,1],q=>placa(q,['#ff2834','#ff9974'],refletir(s,[[0,.08],[3.71,1.91],[3.71,-1.91]]),0,.34,.05),
    (m,t)=>{m.scale.y=.51+.43*s*sin(2.7*t)})
  }
  ret(k,breu,0,-3.38,0,9.93,.52,1)
  joia(k,mel,0,0,1.73,.61,1.34)
 }else{
  // As lâminas de vidro cercam um fio que vibra preso nas duas extremidades.
  for(const s of lados){
   for(let j=0;j<3;j++){
    const x=1.21+j*1.64,y=.38+j*.76
    const p=refletir(s,[[x-.67,y+2.66],[x-.34,y-2.82],[x+1,y-4.21],[x+1.79,y+.34],[x+.49,y+3.17]])
    placa(k,j%2?['#c73298','#ffb1df']:['#8b66bb','#fff7ff'],p,0,1.53,0)
    placa(k,j%2?'#ffedfc':'#ffa9de',[p[0],p[2],p[4]],.85,.21,0)
    joia(k,branco,s*(x+.37),y+2.82,1.43,.55,1.7)
   }
   fio(k,'#e193bd',[[0,3.93,-.91],[s*2.88,3.54,-.91],[s*5.46,5.14,-.91]],.32,3)
   fio(k,'#fae9ff',[[0,-4.37,.02],[s*2.21,-2.89,.02],[s*4.93,-1.31,0]],.27,3)
  }
  for(const y of [-4.08,3.96]){
   joia(k,uva,0,y,1,1.51,1.19)
   estrela(l,'#fff2f9',0,y,2.17,1.44)
  }
  mover([0,0,1.68],q=>{
   fio(q,'#ff61b5',[[0,4,0],[.59,0,.06],[0,-4,0]],.23,8)
   estrela(q,'#fff2ff',.56,.04,.26,1.4)
  },(m,t)=>{m.scale.x=.72+.49*sin(22*t);m.rotation.y=t*8;m.material.color.setRGB(1,.79+.21*cos(12*t),1)},true)
 }
}

function particulasDoColar(g,i){
 const n=i===24?15:9
 let geo
 if(i===24){
  const nota=new T.Shape([[-.39,-.12],[0,-.12],[0,.91],[.71,.6],[.71,.31],[.18,.52],[.18,-.38],[-.15,-.64],[-.58,-.48],[-.6,-.27]].map(p=>new T.Vector2(...p)))
  geo=new T.ShapeGeometry(nota)
 }else geo=new T.OctahedronGeometry(1)
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false})
 const m=new T.InstancedMesh(geo,mat,n),obj=new T.Object3D()
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.boundingSphere=new T.Sphere(new T.Vector3(),10)
 const cores=['#bbcaff','#ffd667','#90fff9','#b2ff60','#fcde38','#ff6742','#ff72ce']
 for(let j=0;j<n;j++)m.setColorAt(j,new T.Color(j%3?cores[i-18]:branco))
 g.add(m)
 function tick(t){
  for(let j=0;j<n;j++){
   const a=t*.81+j*2.4,u=(t*.54+j*.618)%1,b=sin(PI*u),s=j%2?1:-1
   let x=cos(a)*5.41,y=sin(a)*5.41,z=2.03,r=.31*b,h=1.61,rot=a
   switch(i){
    case 18:y+=.4*cos(t*2);h=1.97;break
    case 19:x*=1.12;y*=1.12;rot=a-PI/2;break
    case 20:x=2.84*sin(j*3.7+u);y=-2.38+6.3*u;z=3.87;h=1;break
    case 21:x=s*(1+4.67*u);y=2.83-6*u+sin(a);rot=.68*sin(a);h=1.94;break
    case 22:x=s*(3.67+2.79*u);y=2.92*sin(3*a);h=2.56;r*=abs(sin(t*13));break
    case 23:x=3.38*sin(2.7*t+j*.214);y=.44*sin(j*2.71)*abs(x);r*=.62;z=1.64;break
    case 24:x=s*(2.47+4.09*u)+.66*sin(a*2);y=-3.88+10.83*u;z=2.74;r=.81*b;h=1;rot=.39*sin(3*a);break
   }
   obj.position.set(x,y,z);obj.scale.set(r,r*h,r);obj.rotation.set(0,0,rot);obj.updateMatrix()
   m.setMatrixAt(j,obj.matrix)
  }
  m.instanceMatrix.needsUpdate=true
 }
 return {tick,mostrar(v){m.visible=v},solta(){m.dispose();mat.dispose();geo.dispose()}}
}
export function montarColar(item,{particulas=true}={}){
 const i=colares.findIndex(v=>v.id===(item?.id??item))
 if(i<0)throw new Error('Colar desconhecido')
 const f=colares[i],g=new T.Group(),k=new Kit(),l=new Kit(),moves=[],geos=[]
 g.name=f.n
 const escala=.01*escalas[f.raridade]
 g.scale.setScalar(escala)
 // O encaixe está no peito. A vitrine usa uma ampliação externa independente.
 const raiz=new T.Group()
 raiz.position.set(0,-6.6,1.6)
 g.add(raiz)
 function juntar(kit,aceso){
  const geo=kit.geo();geos.push(geo)
  const m=mesh(geo,aceso?TM.glow:TM.base,aceso?null:undefined)
  if(aceso)m.castShadow=m.receiveShadow=false
  raiz.add(m);return m
 }
 function mover(pos,desenhar,atualizar,aceso=false){
  const kit=new Kit();desenhar(kit)
  const m=juntar(kit,aceso)
  if(aceso)m.material=TM.glow.clone()
  m.position.set(...pos);moves.push({m,atualizar,aceso})
 }
 cordao(k,i)
 if(i<6)simples(i,k)
 else if(i<12)raros(i,k)
 else if(i<18)epicos(i,k,l)
 else reliquia(i,k,l,mover)
 juntar(k,false)
 if(l.g.length)juntar(l,true)
 const fx=particulas&&i>=18?particulasDoColar(raiz,i):null
 let tempo=0,fechado=false
 function tick(dt){
  tempo+=dt
  for(const {m,atualizar} of moves)atualizar(m,tempo)
  fx?.tick(tempo)
 }
 function solta(){
  if(fechado)return
  fechado=true
  fx?.solta()
  for(const {m,aceso} of moves)if(aceso)m.material.dispose()
  for(const geo of geos)geo.dispose()
  g.removeFromParent();raiz.clear();g.clear()
 }
 if(i>=18)tick(0)
 return {g,tick:i<18?()=>{}:tick,solta,mostrar(v){fx?.mostrar(v)}}
}

export function vitrineColar(it){
 const a=montarColar(it),g=new T.Group()
 g.add(a.g);g.scale.setScalar(7.97);a.g.position.y=.157
 return {g,tipo:'coisa',tick:a.tick,solta:a.solta,painel({marca}){
  const p=document.createElement('p')
  p.textContent=it.raridade+' · '+it.local+' — '+it.historia
  return ['Único','Lendário'].includes(it.raridade)?[p,marca('Partículas',true,v=>a.mostrar(v))]:[p]
 }}
}
