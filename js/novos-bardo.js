// Grupo 1 • Armas do Bardo. Todos os modelos usam o encaixe da lira de mão.
// As coordenadas de desenho em centímetros são convertidas para metros ao montar.
import * as T from 'three'
import {Kit, mesh, TM} from './mats.js'

const fichas = [
 ['bardo-01','Lira de Quintal','Simples','Sítio da Dona Cida','Um galho da cerca do sítio ganhou cordas de barbante depois da colheita.'],
 ['bardo-02','Lira da Taberna','Simples','Vila','A marca de caneca veio de uma noite em que a lira serviu de bandeja na Vila.'],
 ['bardo-03','Lira de Junco','Raro','Brejo','Os juncos das margens do Brejo foram trançados ainda verdes para guardar a curva.'],
 ['bardo-04','Harpa do Riacho','Raro','Campina','Um músico da Campina afinava os fios azuis pelo som da água nas pedras.'],
 ['bardo-05','Lira do Ferreiro','Raro','Fundição Afundada','Duas ferraduras viraram música na última fornalha acesa da Fundição Afundada.'],
 ['bardo-06','Lira de Asas','Épico','Catedral do Véu','As penas douradas repetem o desenho do vitral mais alto da Catedral do Véu.'],
 ['bardo-07','Costela de Baleia','Épico','Ilha da Bruma','A maré deixou a costela e uma corda de navio na mesma praia da Ilha da Bruma.'],
 ['bardo-08','Lira da Teia','Épico','Cripta das Mil Lanternas','Na cripta, fios de prata entre as lanternas ensinaram a um artesão outra forma de encordoar.'],
 ['bardo-09','Lira do Coral Cantor','Lendário','Palácio Submerso do Dragão','No salão inundado do palácio, cada pérola guardou uma nota do último baile.'],
 ['bardo-10','Serenata do Eclipse','Lendário','Véu','No Véu, dois astros se encontraram numa fenda estreita como uma corda.'],
 ['bardo-11','Refrão de Vidro','Único','Salar dos Espelhos','A sétima corda ficou no reflexo do Salar dos Espelhos e só volta quando a lira toca.']
]
export const liras=fichas.map(([id,n,raridade,local,historia])=>({
 id,n,raridade,grupo:'bardo',tipo:'Lira',local,historia,c:'arma',k:id
}))
const escala={Simples:1,Raro:1.05,'Épico':1.10,'Lendário':1.15,'Único':1.2}
const {PI,sin,cos,atan2,hypot,max}=Math
const ouro=['#a45321','#ffdd68'],sol='#fff292',prata=['#6982aa','#f6feff'],marinho='#18203e'
function ponte(k,c,w,y,z=4.65){
 fio(k,c,[-w,y,z],[w,y,z],1.32)
}
const polar=(x,y,r,a)=>[x+r*cos(a),y+r*sin(a)]
const espelho=(s,pts)=>pts.map(([x,y])=>[s*x,y])

// Perfil com seções de raio variável, fechado nas duas pontas.
function curso(k,c,pts,z=0,n=7,volume=1){
 const pos=[],idx=[]
 for(let i=0;i<pts.length;i++){
  const [x,y,r]=pts[i],a=pts[max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)]
  const t=atan2(b[1]-a[1],b[0]-a[0])
  for(let j=0;j<n;j++){
   const u=j*2*PI/n,v=r*cos(u)
   pos.push(x-v*sin(t),y+v*cos(t),z+r*sin(u)*volume)
   if(i){
    const m=i*n+j,h=i*n+(j+1)%n
    idx.push(m-n,h-n,m,h-n,h,m)
   }
  }
 }
 const e=(pts.length-1)*n
 for(let i=1;i<n-1;i++)idx.push(0,i+1,i,e,e+i,e+i+1)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx)
 g.computeVertexNormals();k.add(g,c)
}
function fio(k,c,a,b,r=.46){
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2]
 k.cyl(r,r,hypot(x,y,z),c,a.map((v,i)=>(v+b[i])/2),
   new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(
    new T.Vector3(0,1,0),new T.Vector3(x,y,z).normalize())).toArray().slice(0,3),5)
}
function placa(k,c,p,d=5,z=0,b=.62){k.ext(p,d,c,[0,0,z],undefined,undefined,b)}
function aro(k,c,x,y,z,r,t,n=16,arc=2*PI,rot=0){
 k.add(new T.TorusGeometry(r,t,5,n,arc),c,[x,y,z],[0,0,rot])
}
function rebite(k,c,x,y,z,r=1.1){k.cyl(r,r*1.08,1.15,c,[x,y,z],[PI/2,0,0],7)}
function estrela(k,c,x,y,z,r,n=4){
 placa(k,c,Array.from({length:n*2},(_,i)=>polar(x,y,i%2?r*.36:r,PI/2+i*PI/n)),.75,z,.06)
}
function punho(k,c,d,r=3.5){
 k.cyl(r*.95,r,14,c,[0,-.8,0],undefined,10)
 k.cyl(r*1.16,r*.79,3,d,[0,-8,0],undefined,9)
 k.cyl(r*1.23,r,2.7,d,[0,4.29,0],undefined,10)
}
function cordas(k,c,n,baixo,alto,y,topo,r=.47,omite=-1){
 for(let i=0;i<n;i++){
  if(i===omite)continue
  const f=2*i/(n-1)-1
  fio(k,c,[f*baixo,y,5.55],[f*alto,typeof topo==='function'?topo(f):topo,1.92],r)
 }
}
function quintal(k){
 const madeira=['#63361d','#b87b43'],palha='#fbdb95'
 punho(k,madeira,'#775030',3.15)
 curso(k,madeira,[[-18,68,2.4],[-21,59,3.1],[-18,48,2.65],[-20,31,3],[-16,17,3.5],[-7,9,4.1],[2,8,4.8],[13,13,3.9],[19,29,3.1],[17,41,3],[20,53,3.6],[18,65,2.7]],0,9)
 curso(k,madeira,[[18,45,2.3],[23,50,1.7],[25,56,.75]])
 curso(k,madeira,[[-24,58,1.7],[-11,59,2.1],[8,57,1.8],[23,57,1.6]],1)
 k.ball(6,madeira,[0,11,0],[2.1,.86,1],undefined,8)
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)fio(k,palha,[s*16,55+i*1.52,3.4],[s*23,58+i*1.28,3.4],.63)
 }
 ponte(k,'#90562d',9,12,5)
 cordas(k,palha,4,7,11,12,f=>58-f,.53)
}
function taberna(k){
 const mel=['#71361e','#bc7142'],escuro='#502621',lata='#c28942'
 punho(k,escuro,lata)
 placa(k,mel,[[-17,23],[-19,9],[-12,4],[10,4],[18,9],[17,23]],9)
 for(const s of [-1,1]){
  placa(k,escuro,espelho(s,[[11,19],[14,45],[12,61],[17,67],[22,66],[21,56],[22,21],[17,15]]),6)
  placa(k,mel,espelho(s,[[15,22],[16,43],[15,59],[20,63],[19,23]]),1,3.6,.24)
  rebite(k,lata,s*17,58,4.28,1.81)
 }
 fio(k,mel,[-19,58,0],[19,58,0],2.75)
 fio(k,escuro,[-15,20,5],[15,20,5],1.3)
 aro(k,escuro,-6,12,5.12,5.2,.65,20,5.69,.77)
 aro(k,'#da995a',-6,12,5,6,.35,13,3.8,.93)
 for(let i=0;i<3;i++)fio(k,'#693823',[4+i*2,8,5],[8+i*2,13-i,5],.42)
 cordas(k,'#efbf76',5,9.7,11,20,58)
}
function junco(k){
 const oliva=['#376132','#b5d258'],verde=['#193f3e','#5eaa54'],linho='#ffe2a0'
 punho(k,verde,linho)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const pts=[]
   for(let i=0;i<=25;i++){
    const u=i/25,a=u*PI*5+j*2*PI/3
    pts.push([s*(7+13*sin(2.35*u)+2.24*cos(a)),8+52*u,2.28*sin(a)])
   }
   k.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),24,1.59,5,false),[oliva,verde,'#d6c779'][j])
  }
  for(const y of [21,56])for(let i=-1;i<2;i++)k.cyl(4.15,4.05,1.49,linho,[s*(y===21?14.4:17.7),y+i*1.47,0],[0,0,s*(y===21?-.45:.33)],8)
  curso(k,verde,[[s*18,56,2.6],[s*18,60,2.9],[s*22,65,.9]],.2)
  placa(k,oliva,espelho(s,[[17,53],[19,63],[26,69],[25,60]]),2,0,.27)
  placa(k,verde,espelho(s,[[16,14],[22,31],[31,38],[28,26]]),3,-2)
 }
 k.ball(6,oliva,[0,11,0],[2.4,1.45,1.1],undefined,9)
 curso(k,verde,[[-19,14,1],[-9,7,3],[0,5,3.5],[9,7,3],[19,14,1]],3)
 fio(k,linho,[-20,56,0],[20,56,0],1.7)
 fio(k,verde,[-11,17,5],[11,17,5],1.3)
 cordas(k,linho,5,8.4,11.2,17,56)
}
function riacho(k){
 const azul=['#162c7a','#429fda'],espuma='#8ce3fa'
 punho(k,azul,prata)
 const p=[[0,7,5],[13,11,4],[21,21,3.2],[23,33,3],[19,43,3],[10,54,3.3],[0,66,2.9]]
 for(const s of [-1,1]){
  curso(k,s===1?azul:prata,p.map(([x,y,r])=>[x*s,y,r]),0,9)
  curso(k,s===1?espuma:azul,p.map(([x,y])=>[s*x,y,.75]),2.76)
 }
 placa(k,azul,[[-21,22],[-14,26],[0,20],[11,18],[22,26],[16,12],[0,5],[-15,10]],8)
 curso(k,espuma,[[-22,24,.4],[-14,25,2],[3,18,2.38],[15,20,1.4],[22,26,.32]],4)
 curso(k,prata,[[-16,46,1.8],[-7,44,2],[5,47,1.9],[15,50,1.5]],0)
 ponte(k,azul,10,17)
 for(let i=-2;i<=2;i++)fio(k,'#61cdff',[4*i,17,4.9],[5.87*i,[45,44,46,47,49][i+2],1.5],.67)
 k.gem(5.47,prata,[0,61,1],[.93,1.47,.84])
 k.gem(3.53,azul,[0,61,4],[.85,1.3,.61])
 aro(k,prata,-5,14,4.7,3,1,12)
 rebite(k,espuma,1,11,5,1.16)
 rebite(k,espuma,5,13,5,.84)
}
function ferreiro(k){
 const aco=['#34425b','#8c9eb4'],fuligem='#302e3c',laranja='#ff812b'
 punho(k,fuligem,laranja)
 for(const s of [-1,1]){
  placa(k,aco,espelho(s,[[0,6],[15,10],[24,22],[27,38],[24,51],[18,59],[19,67],[11,67],[10,58],[16,48],[19,37],[16,26],[10,21],[0,20]]),8)
  curso(k,fuligem,[[s*15,18,1.4],[s*20,25,1.4],[s*23,38,1.5],[s*20,49,1.3],[s*14,59,.9]],4.12,5)
  for(const [x,y] of [[15,18],[21,28],[23,38],[20,48],[14,58]])rebite(k,laranja,s*x,y,5,1.36)
  placa(k,laranja,espelho(s,[[9,61],[20,61],[21,67],[9,67]]),10,0,.52)
  fio(k,fuligem,[s*12,64,5.15],[s*17,64,5.15],.72)
 }
 fio(k,aco,[-14,56,0],[14,56,0],2.1)
 placa(k,fuligem,[[-14,21],[14,21],[10,16],[6,14],[8,9],[-8,9],[-6,14],[-10,16]],5,4)
 fio(k,laranja,[-12,20,6.5],[12,20,6.5],1)
 cordas(k,'#ffbd75',6,9,9,21,56,.54)
}
function asas(k,l){
 const neve=['#aabce6','#fffdea'],creme='#ffffef'
 punho(k,ouro,neve)
 for(const s of [-1,1]){
  curso(k,ouro,[[0,6,4],[s*15,18,4],[s*18,35,3],[s*14,55,2.5],[s*24,65,.75]])
  for(let i=0;i<4;i++){
   const y=39-6.8*i,x=14.15+i*.17,d=31-i*2.4,z=i*1.12
   placa(k,neve,espelho(s,[[x,y-3],[x+1,y+8],[x+6,y+12],[d,y+29-i*1.96],[d-2,y+17-i*1.6],[x+7-i*.68,y+4],[x+4,y]]),3.7,z)
   curso(k,creme,[[s*(x+1),y+2,.84],[s*(x+3),y+9,.65],[s*(d-.7),y+24-i*2,.12]],z+2,5)
  }
  curso(k,ouro,[[s*2,6,2],[s*13,12,3],[s*22,24,2.4],[s*20,30,2],[s*16,30,.52]],5)
  for(let j=0;j<3;j++)k.gem(2.05,sol,[s*(20+j*1.59),32+j*7,6-j],[.67,1.9,.58],[0,0,-s*.42])
  k.gem(3.6,sol,[s*16,53,1.9],[.9,1.4,.6])
 }
 placa(k,neve,[[-18,19],[0,15],[18,19],[10,8],[0,1],[-10,8]],8)
 fio(k,ouro,[-17,53,0],[17,53,0],2.15)
 ponte(k,ouro,12,15)
 cordas(k,sol,7,9.4,11.6,15,53)
 aro(k,ouro,0,18,5,7,1.36)
 estrela(k,ouro,0,18,6,9)
 l.gem(4.4,'#8ffaff',[0,18,7],[.8,1.3,.62])
}
function baleia(k,l){
 const osso=['#bd916a','#fff1c9'],cordame='#305078'
 punho(k,marinho,osso)
 curso(k,osso,[[-3,7,5.2],[-18,13,6.1],[-25,24,5.3],[-26,39,4.7],[-20,52,4],[-7,61,3.2],[10,65,2.4],[22,68,.23]],0,10)
 curso(k,osso,[[0,7,5.33],[14,11,5.7],[24,22,4.4],[27,37,3.3],[24,50,2.5],[17,57,.48]],0,10)
 curso(k,marinho,[[-20,19,1.5],[-9,13,5],[6,13,6],[18,17,4],[24,25,1]],1)
 for(let i=0;i<3;i++){
  curso(k,osso,[[-18,19+i*6,2.6],[-28,26+i*7,2.2],[-33+i,36+i*6,.18]],1.46,7)
  fio(k,cordame,[20,27+i*2.3,4],[30,30+i*2.3,3.2],1.09)
 }
 curso(k,marinho,[[-16,54,2.5],[0,57,2.2],[16,52,1.9],[24,40,1.52]])
 ponte(k,marinho,11,15)
 for(let i=-2;i<=2;i++){
  const y=57-i*i*1.42
  fio(k,cordame,[5*i,15,5.2],[7.7*i,y,1.95],1.03)
  rebite(k,osso,7.7*i,y,2.43,1.57)
 }
 for(let i=0;i<3;i++)curso(k,'#fbe9c4',[[-18,46+i*3,.37],[-21,45+i*3,.85],[-24,44+i*3,.13]],4.65,5)
 aro(k,osso,0,12,6.1,5.3,1.25,14)
 l.ball(3.55,'#56ede9',[0,12,6.7],[1,1,.7],undefined,8)
}
function teia(k,l){
 const roxo=['#300c57','#b84cd2'],p='#f1cfff'
 punho(k,roxo,prata)
 for(const s of [-1,1]){
  const u=espelho(s,[[0,6],[17,8],[28,28],[22,39],[26,55],[14,68],[16,54],[13,44],[18,32],[12,18]])
  placa(k,roxo,u,6)
  curso(k,prata,[[s*4,9,2],[s*15,12,2.3],[s*24,29,1.8],[s*19,39,1.13],[s*22,54,1.55],[s*14,68,.38]],3.44)
  for(const y of [24,42])placa(k,prata,espelho(s,[[19,y],[30,y+10],[28,y+2],[21,y-7]]),2,1)
  k.gem(4.1,p,[s*20,54,4],[.75,1.18,.62])
 }
 curso(k,prata,[[-21,54,2],[0,59,1.7],[21,54,2]])
 const a=[[0,59],[18,53],[20,32],[12,15],[0,10],[-12,15],[-20,32],[-18,53]]
 for(const r of [1,.69,.36]){
  const puntos=a.map(([x,y])=>[x*r,35+(y-35)*r,3.35])
  for(let i=0;i<8;i++){
   const A=puntos[i],B=puntos[(i+1)%8]
   if(r===1)fio(k,prata,A,[0,35,3.35],.68)
   const C=[(A[0]+B[0])*.441,35+(A[1]+B[1]-70)*.441,3.35]
   fio(k,p,A,C,.43);fio(k,p,B,C,.43)
  }
 }
 for(const s of [-1,1])for(const j of [-1,1])curso(k,prata,[[s*2,35,1],[s*6,35+j*6,.75],[s*11,35+j*3,.11]],5,5)
 k.gem(6.6,roxo,[0,35,4],[.82,1.23,.61])
 l.gem(3.71,'#ff70e6',[0,35,6.91],[.78,1.3,.64])
 k.gem(6,prata,[0,10,5],[1.24,1,.65])
}
function coral(k,l,anim){
 const recife=['#b92b48','#ff9b73'],rosa='#ffceb1',turq=['#075878','#35eed0']
 punho(k,turq,ouro,3.86)
 for(const s of [-1,1]){
  curso(k,turq,[[0,7,5],[s*14,15,5.3],[s*21,32,4.2],[s*17,53,4],[s*24,63,1.6]],-1,9)
  curso(k,recife,[[s*3,11,5],[s*14,16,4.4],[s*17,28,3],[s*22,39,3.7],[s*18,49,2.9],[s*19,59,2],[s*15,65,1.66]],3,8)
  for(const [x,y,u,v,w,t] of [[17,23,28,28,30,37],[21,39,30,48,29,55],[19,53,26,57,29,65],[18,34,15,38,15,43]]){
   curso(k,recife,[[s*x,y,2.65],[s*u,v,2.18],[s*w,t,1.5]],2,7)
   k.ball(1.59,rosa,[s*w,t,2],undefined,undefined,6)
  }
  curso(k,recife,[[s*28,46,1.9],[s*35,51,1.23],[s*36,55,.81]],1)
  curso(k,ouro,[[s*1,6,1.1],[s*15,9,1.73],[s*24,20,1.26],[s*22,26,.46]],4)
 }
 curso(k,ouro,[[-21,54,2],[0,58,1.75],[21,54,2]])
 cordas(k,'#a4fff0',7,9.6,12.3,16,f=>57.5-2.6*Math.abs(f),.52)
 for(let i=-3;i<=3;i++){
  const a=-i*.351
  k.ball(3.48,i%2?turq:['#cf4963','#ffd9bc'],[sin(-a)*10,9+cos(a)*6,4],[1,2.62,.88],[0,0,a],7)
 }
 aro(k,ouro,0,13,7,5.07,1.1,12)
 const perlas=[[-27,38],[-14,60],[0,58],[14,60],[27,38],[0,13]]
 perlas.forEach(([x,y],i)=>{
  const r=i===5?4.4:3.02
  aro(k,turq,x,y,i===5?7:4,r+.55,1.05,8)
  const q=anim([x,y,i===5?8:5],(a)=>a.ball(r,'#ffffff',[0,0,0],undefined,undefined,7))
  q.material.color.set('#83adaf')
 })
}
function eclipse(k,l,anim){
 const noche=['#180f43','#5954ae'],luna=['#5985ec','#ecfffd']
 punho(k,noche,ouro,4)
 placa(k,noche,[[-20,18],[-14,10],[0,2],[14,10],[20,18],[0,24]],8)
 for(const s of [-1,1]){
  const pts=[[0,11,4],[13,15,4],[21,27,4],[25,39,4],[24,52,3],[18,59,2.4],[11,63,.4]]
  curso(k,s<0?ouro:noche,pts.map(([x,y,r])=>[s*x,y,r]),0,10)
  curso(k,s<0?sol:luna,pts.map(([x,y])=>[s*(x+2),y,1]),3)
  k.gem(4.8,ouro,[s*16,16,4],[.8,1.5,.5],[0,0,-s*.58])
 }
 fio(k,ouro,[-23,50,0],[23,50,0],2.06)
 ponte(k,ouro,12,20)
 cordas(k,'#ffeea5',7,9,13,20,50)
 aro(k,ouro,0,15,5,7,1.68)
 k.ball(6,noche,[0,15,5],[1,1,.5],undefined,8)
 estrela(l,sol,0,15,8.4,5.8)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)estrela(k,s<0?sol:prata,s*(21.5+j),27+j*4.36,4.18,1.61)
 }
 const x=-21,y=52
 aro(k,ouro,x,y,4,9.1,1.7)
 for(let i=0;i<14;i++){
  const a=i*PI/7,[u,v]=polar(x,y,12,a)
  k.gem(3.9,i%2?ouro:sol,[u,v,3],[i%2?1:1.42,.54,.49],[0,0,a])
 }
 anim([x,y,5],q=>q.ball(7.63,'#ffffff',[0,0,0],[1,1,.49],undefined,10))
 const lua=[[0,15],[9,12],[15,5],[15,-4],[10,-11],[2,-15],[-6,-14],[-11,-10],[-4,-10],[2,-7],[5,-1],[4,6]]
 placa(k,luna,lua.map(([u,v])=>[20+u,52+v]),6,2)
 anim([20,52,6.16],q=>q.ext(lua,.54,'#ffffff',[0,0,0],undefined,.8,.15))
 for(const [u,v,r] of [[18,54,5],[11,60,2.5],[10,45,2.25]])estrela(k,sol,u,v,4,r)
 aro(k,ouro,0,37,-3,22,.62,24,PI*.9,PI*.05)
}
function vidro(k,l,anim){
 const rubi=['#990e70','#ff66a5'],opala=['#fe6cad','#ffe3f6'],gelo=['#8d75ce','#fff8ff']
 punho(k,rubi,gelo,3.72)
 function lasca(x,y,w,h,t,c,z){
  const a=sin(t),b=cos(t)
  const p=(i,j)=>[x+b*i*w-a*j*h,y+a*i*w+b*j*h]
  const U=p(0,1),D=p(0,-1),E=p(-1,.04),L=p(1,-.18)
  placa(k,c,[D,L,U,E],5,z,.32)
  placa(k,gelo,[D,U,E],.54,z+2.84,.03)
  placa(k,'#fff7fe',[p(-.18,.21),p(0,.97),p(0,-.54)],.32,z+3.35,.01)
 }
 for(const s of [-1,1]){
  lasca(s*12,16,6.53,17,-s*.66,rubi,1.42)
  lasca(s*24,34,4.9,15,-s*.37,opala,-1)
  lasca(s*18,47,4.92,11,s*.145,rubi,1.46)
  lasca(s*29,56,4.12,13,-s*.474,opala,-1.6)
  lasca(s*34,36,2.99,8,-s*.73,rubi,-1.6)
  lasca(s*10,58,3.38,10,-s*.87,opala,1)
  curso(l,'#fff3fb',[[s*7,9,.79],[s*23,30,.86],[s*17,54,.86],[s*6,58,.44]],-.7,5)
  for(let j=0;j<3;j++)k.gem(2.1,gelo,[s*(17+j*3.8),12+j*3.8,1],[1,1.65,.94],[0,0,-s*.3])
 }
 placa(k,rubi,[[-17,19],[0,8],[17,19],[10,21],[0,18],[-10,21]],6,2)
 lasca(0,13,8.38,11,0,opala,5)
 lasca(0,60,5.1,9,0,rubi,4)
 for(const y of [13,60])estrela(l,'#fffafd',0,y,y===13?9.2:7.9,y===13?6.5:3.6)
 curso(k,rubi,[[-16,52,1.2],[0,57.3,1.72],[16,52,1.2]],2,6)
 ponte(k,rubi,11,17,5.14)
 for(const s of [-1,1]){
  curso(k,opala,[[s*2,7,1.42],[s*15,11,1.66],[s*24,20,.67]],4.8,6)
  curso(k,gelo,[[s*19,22,1.12],[s*32,31,1.36],[s*35,50,.2]],-4,6)
  lasca(s*7,6,2.4,6,-s*1.13,rubi,2)
  estrela(l,'#fff6fc',s*25,36,4,2.46)
 }
 cordas(k,'#ffc2e5',7,10,13.54,17,f=>57-4.4*Math.abs(f),.55,3)
 for(const s of [-1,1])for(let i=1;i<=3;i++)rebite(k,rubi,s*4.46*i,57-1.4*i,3.8,.96)
 anim([0,37,4.12],q=>{
  fio(q,'#ffffff',[0,-20,1.5],[.47,0,.12],.81)
  fio(q,'#ffffff',[.47,0,.12],[0,20,-2.2],.81)
  estrela(q,'#fffaff',0,0,.4,3.73)
 })
}
const desenhos=[quintal,taberna,junco,riacho,ferreiro,asas,baleia,teia,coral,eclipse,vidro]

// Uma única chamada de desenho por emissor, também ao trocar de nota.
function poeira(g,i){
 const count=i===10?20:10
 const geo=i===8?new T.IcosahedronGeometry(1,0):new T.OctahedronGeometry(1)
 const mat=new T.MeshBasicMaterial({toneMapped:false})
 const m=new T.InstancedMesh(geo,mat,count),q=new T.Object3D()
 m.boundingSphere=new T.Sphere(new T.Vector3(0,34,0),60)
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const cores=[['#60ecd8','#fdf6eb'],['#ffe263','#a9cdff'],['#ff67c1','#fff7fe']][i-8]
 for(let j=0;j<count;j++)m.setColorAt(j,new T.Color(cores[j%2]))
 g.add(m)
 return {tick(t,onda){
  for(let j=0;j<count;j++){
   const u=(t*(.4+j%3*.075)+j*.618)%1,a=j*2.4+t*.72,s=j%2?1:-1
   const r=sin(PI*u)
   if(i===8){
    q.position.set(s*(22+9*sin(a)),10+58*u,5+6*cos(a))
    q.scale.setScalar(r*(.91+.6*(j%3)))
   }else if(i===9){
    q.position.set(-s*21+14*cos(a),49+15*sin(a),5+4*cos(a*2))
    q.scale.set(.97*r,2.24*r,r)
   }else{
    q.position.set(s*(14+u*24+4*sin(a)),10+56*u,4+5*cos(a))
    q.scale.set(.95*r,(1.8+2.5*onda)*r,r)
   }
   q.rotation.set(a*.5,t+s*j,i===10?-.38*s:a)
   q.updateMatrix();m.setMatrixAt(j,q.matrix)
  }
  m.instanceMatrix.needsUpdate=true
 },solta(){m.dispose();mat.dispose();geo.dispose()}}
}
export function montarLira(item,{particulas=true,automatico=true}={}){
 const i=liras.findIndex(v=>v.id===(item?.id??item))
 if(i<0)throw new Error('Lira desconhecida')
 const ficha=liras[i],g=new T.Group(),corpo=new Kit(),luz=new Kit()
 const soltas=[],geos=[]
 g.name=ficha.n
 function unir(kit,material,delinear=false){
  const geo=kit.geo()
  geos.push(geo)
  const m=mesh(geo,material,delinear?undefined:null)
  if(!delinear)m.castShadow=false
  g.add(m);return m
 }
 function anim(p,desenho){
  const q=new Kit();desenho(q)
  const m=unir(q,TM.glow.clone());m.position.set(...p)
  soltas.push(m);return m
 }
 desenhos[i](corpo,luz,anim)
 const fixo=unir(corpo,TM.base,true)
 if(luz.g.length)unir(luz,TM.glow)
 // Mesma altura de referência, sem deslocar o ponto de pega em y=0.
 fixo.geometry.computeBoundingBox()
 const h=fixo.geometry.boundingBox
 g.scale.setScalar(.81*escala[ficha.raridade]/(h.max.y-h.min.y))
 const fx=particulas&&i>=8?poeira(g,i):null
 const tempoNota=i===8?.43:1.92
 let t=0,idade=10,indice=-1,prox=.18,auto=automatico,fechado=false
 function tocar(n=indice+1){
  indice=Math.abs(n|0)%6;idade=0;prox=t+tempoNota
 }
 function tick(dt){
  t+=dt;idade+=dt
  if(auto&&i!==9&&t>=prox){const atraso=t-prox;tocar();prox-=atraso;idade=atraso}
  const u=Math.min(1,idade/(i===8?.53:.99)),onda=sin(PI*u)
  if(i===8){
   for(let j=0;j<soltas.length;j++){
    const m=soltas[j],a=j===indice?onda:.03
    m.material.color.setRGB(.28+a*1.46,.57+.66*a,.68+.42*a)
    m.scale.setScalar(.91+.065*sin(t*3+j)+.33*a)
    m.position.z=(j===5?8:5)+a*1.82
   }
  }else if(i===9){
   const e=(1+cos(t*2.31))*.5,[dia,noite]=soltas
   dia.material.color.setRGB(.59+.67*e,.106+.72*e,.025+.23*e)
   noite.material.color.setRGB(.08+.72*(1-e),.118+.83*(1-e),.39+.95*(1-e))
   dia.scale.setScalar(.85+e*.16)
   noite.rotation.z=.079*sin(t*2.31)
  }else if(i===10){
   const m=soltas[0]
   m.visible=u<1
   m.material.color.setRGB(1.3,.27+onda*.67,.58+onda*.51)
   m.scale.x=.45+onda*1.12
   m.scale.x+=.33*sin(idade*52)*(1-u)
  }
  fx?.tick(t,onda)
 }
 function solta(){
  if(fechado)return
  fechado=true;g.removeFromParent();fx?.solta()
  for(const q of geos)q.dispose()
  for(const q of soltas)q.material.dispose()
  g.clear()
 }
 if(i>=8)tick(0)
 return {g,tick:i>=8?tick:()=>{},solta,tocar,repetir(v){auto=v;if(v)prox=t}}
}
export function vitrineBardo(item){
 const a=montarLira(item),g=new T.Group()
 g.add(a.g);a.g.position.y=.16
 return {g,tipo:'coisa',tick:a.tick,solta:a.solta,painel({bt,marca}){
  const p=document.createElement('p');p.textContent=item.raridade+' · '+item.local+' — '+item.historia
  if(!['bardo-09','bardo-11'].includes(item.id))return [p]
  return [p,bt('Tocar nota',()=>{a.tocar()}),marca('Toque automático',true,v=>a.repetir(v))]
 }}
}
