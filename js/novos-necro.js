import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["necro-01","Caveira de Vela","Simples","Ruínas","Uma vela ainda se agarra aos escombros do altar das Ruínas.","Cajado de Caveira"],
 ["necro-02","Pá do Coveiro","Raro","Cripta das Mil Lanternas","A pá esperava junto à última lanterna da cripta.","Cajado de Caveira"],
 ["necro-03","Buquê Seco","Épico","Ruínas","O vento das Ruínas trançou as flores de uma oferenda esquecida.","Cajado de Caveira"],
 ["necro-04","Gaiola de Almas","Épico","Abismo","Da escuridão do Abismo veio uma luz que insiste em escapar.","Cajado de Caveira"],
 ["necro-05","Coro dos Três","Lendário","Catedral do Véu","Os três ecos da Catedral do Véu se revezam num canto sem voz.","Cajado de Caveira"],
 ["necro-06","Quem Embala o Berço","Único","Ilha da Bruma","O berço voltou vazio numa maré da Ilha da Bruma.","Cajado de Caveira"]
]
function cranio(k,l,x,y,z,r,c,olho,mandibula=true){
 k.o(c,x,y,z,r,r*.94,r*.81,0,10)
 k.b(c,x,y-.55*r,z+.21*r,1.33*r,.65*r,r)
 for(const s of lados){
  k.o(escuro,x+.41*r*s,y-.1*r,z+.67*r,.36*r,.34*r,.21*r,s*.32)
  if(olho)l.j(olho,x+.41*r*s,y-.11*r,z+.87*r,.15*r,.21*r,.09*r)
 }
 k.j(escuro,x,y-.45*r,z+.71*r,.13*r,.23*r,.09*r)
 for(let j=-2;j<=2;j++)k.b(c,x+j*.24*r,y-.91*r,z+.48*r,.195*r,.39*r,.43*r)
 if(mandibula)k.o(c,x,y-1.13*r,z+.15*r,.68*r,.24*r,.61*r)
}
function desenhar(i,{parte,efeito}){
 const {k,l,mover,fechar}=parte('Cajado de caveira')
 const c=[madeira,couro,preto,preto,azul,roxo][i]
 haste(k,c,i<3?couro:i===4?ouro:osso,-55,i===5?51:i===3?63:78)
 if(i===0){
  cranio(k,l,0,84,0,11,osso)
  k.r(osso,92,104,5,4.8)
  for(let j=0;j<4;j++)k.o(branco,-5+j*3,94,4,1.5,3+j%2*2,1.5)
  k.b(escuro,0,105,0,1.4,3,1.4,.15)
 }else if(i===1){
  cranio(k,l,0,53,4,9,osso)
  k.p(aco,[[-16,74],[-15,95],[0,112],[15,95],[16,74],[6,70],[-6,70]],5,0,.5)
  k.p(prata,[[-15,95],[0,112],[15,95],[0,105]],6)
  k.j(couro,0,82,3,5,18,4)
  for(const d of lados)k.j(osso,d*10,83,3,1.7,7,1,d*.61)
  k.v(aco,[[-3,-54,0],[-9,-63,0],[0,-66,0],[9,-63,0],[3,-54,0]],2)
 }else if(i===2){
  cranio(k,l,0,80,0,16,osso,'#ff3f67')
  for(const s of lados){
   k.v(couro,[[0,55,0],[17*s,68,0],[24*s,94,0],[19*s,108,0]],2.4)
   for(let j=0;j<3;j++)k.j(preto,(8+j*7)*s,89+j*6,-2,6,14,3,-s*.54)
   k.p(rubro,esp([[0,54],[10,60],[18,48],[12,50],[11,40]],s),2,3)
  }
  for(const [x,y,r] of [[-18,93,8],[-10,103,10],[1,97,10],[10,108,9],[19,94,9]])flor(k,['#4c0d2a','#df3354'],x,y,7,r)
 }else if(i===3){
  for(const y of [61,69,97])k.r(aco,y,y+3,17,17)
  for(const [x,z] of volta(9,16))k.v(preto,[[x*.23,56,z*.23],[x,68,z],[x,97,z],[0,110,0]],1.4,9)
  l.o(['#00ca6e',lima],0,83,0,10,15,10)
  k.a(verde,0,111,0,6,1.91)
  cranio(k,l,0,61,14,7,aco,lima)
  for(const s of lados)k.j(verde,s*16,66,0,4,15,5,s*.21)
 }else if(i===4){
  for(const s of lados)k.j(ouro,7*s,44,0,4,15,3,s*.36)
  k.a(ouro,0,84,-5,26,2.4,0,20)
  for(let j=0;j<3;j++){
   const x=(j-1)*20,y=j===1?99:78
   cranio(k,l,x,y,0,11,osso,gelo,false)
   mover([x,y-11,0],q=>{
    q.o(osso,0,-3,2,8,3.4,7)
    for(const d of lados)q.j(osso,d*6,-1,7,1.76,4,2)
   },(m,t)=>{const b=Math.max(0,C(2.62*t-j*tau/3));m.rotation.x=b*.56;m.position.y=y-11-b*4})
   k.j(ouro,x,y+13,0,4,9,5)
  }
  for(const s of lados)k.v(ouro,[[0,44,0],[s*23,54,0],[s*30,73,0]],2)
  efeitoCoro(efeito)
 }else{
  k.v(ouro,[[0,8,0],[4,21,0],[-4,32,0],[0,49,0],[-23,68,3],[-30,91,3]],1.26)
  for(let j=0;j<3;j++)k.j(osso,-5-j*6,51+j*6,0,4,10,4,-.6)
  k.v(osso,[[0,51,0],[-24,70,0],[-28,98,0],[-14,115,0],[5,119,0],[19,112,0]],4.6,18,8)
  for(let j=0;j<6;j++)k.j(j%2?roxo:osso,-27+3*j,87+j*6,0,4,12,4,.86)
  cranio(k,l,0,116,0,9,osso,'#db81ff')
  k.a(ouro,1,103,0,4,1.55)

  mover([1,103,0],q=>{
   for(const s of lados){
    q.v(ouro,[[0,0,0],[s*14,-23,0]],.87,2)
    q.v(osso,[[-17,-19,s*5],[-12,-29,s*7],[0,-32,s*7],[14,-27,s*6],[17,-17,s*5]],2,11)
   }
   q.o(roxo,0,-26,0,15,6,8)
   for(let j=-2;j<=2;j++)q.v(osso,[[j*5,-22,8],[j*5,-31,0],[j*5,-22,-8]],1.13,7)
   q.a(ouro,0,-35,0,3.1,.8)
   q.j(prata,0,-40,0,2,4,2)
  },(m,t)=>m.rotation.z=.31*S(2.62*t))
  mover([1,103,0],q=>q.o(['#901ffe','#ffdbff'],0,-21,0,10,6,6),(m,t)=>m.rotation.z=.31*S(2.62*t),true)
  efeito(['#c490ff',branco],(u,a,s,j,t)=>[1+14*C(a)+9*S(t*2.62),73+33*u,11*S(a),1,2.4])
 }
 fechar()
}
function efeitoCoro(efeito){
 efeito([gelo,branco],(u,a,s,j,t)=>[(j%3-1)*20+4*S(a),(j%3===1?87:66)-19*u,10,1.28,3.16])
}

export const {lista,montar,vitrine}=colecao('necro','arma',dados,desenhar,[0,.82,-.18,.1])
