import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["luvas-01","Luvas de Jardinagem","Simples","Sítio da Dona Cida","O canteiro do sítio emprestou o molde para o remendo.","Par de luvas"],
 ["luvas-02","Mitenes do Padeiro","Simples","Vila","A farinha da primeira fornada da Vila ficou presa nos punhos.","Par de luvas"],
 ["luvas-03","Faixas de Treino","Simples","Vila","A poeira da Campina tingiu as pontas das faixas.","Par de luvas"],
 ["luvas-04","Luvas de Arrieiro","Simples","Sítio da Dona Cida","A fivela veio de uma sela guardada no Sítio da Dona Cida.","Par de luvas"],
 ["luvas-05","Pegada do Guaxinim","Raro","Bosque","As pegadas junto à água do Bosque viraram um desenho na palma.","Par de luvas"],
 ["luvas-06","Manoplas de Estanho","Raro","Ruínas","Chapas recolhidas nas Ruínas ganharam uma segunda vida.","Par de luvas"],
 ["luvas-07","Luvas do Relojoeiro","Raro","Observatório Partido","A lente ajustava os ponteiros no Observatório Partido.","Par de luvas"],
 ["luvas-08","Punho de Coral","Raro","Ilha da Bruma","O coral das enseadas da Ilha da Bruma cresceu sobre o couro.","Par de luvas"],
 ["luvas-09","Garras do Tengu","Épico","Kazemori","Penas de um leque de Kazemori acompanharam as garras.","Par de luvas"],
 ["luvas-10","Luvas de Vidro Fosco","Épico","Salar dos Espelhos","O vidro nasceu do reflexo de uma manhã no Salar dos Espelhos.","Par de luvas"],
 ["luvas-11","Manoplas do Sineiro","Épico","Catedral do Véu","Os sinos menores da Catedral do Véu cabem sobre os punhos.","Par de luvas"],
 ["luvas-12","Dedos de Marionete","Épico","Carnaval Esquecido","Fios de ouro sobraram do último espetáculo do Carnaval Esquecido.","Par de luvas"],
 ["luvas-13","Mãos da Maré Alta","Lendário","Palácio Submerso do Dragão","Uma corrente do Palácio Submerso ainda corre por estas escamas.","Par de luvas"],
 ["luvas-14","Punhos do Vulcão Menino","Lendário","Terras Devastadas","Uma brasa das Terras Devastadas encontrou abrigo sob a pedra.","Par de luvas"],
 ["luvas-15","Luvas da Constelação","Lendário","Observatório Partido","No Observatório Partido cada dedo apontava para outra estrela.","Par de luvas"],
 ["luvas-16","Manoplas do Rei Besouro","Lendário","Bosque dos Gigantes","Um besouro do Bosque dos Gigantes deixou a carapaça intacta.","Par de luvas"],
 ["luvas-17","A Mão que Assinou","Único","Biblioteca Queimada","A última assinatura da Biblioteca Queimada se recusa a secar.","Par de luvas"],
 ["luvas-18","Luvas do Ladrão de Trovões","Único","Campos de Ferrugem","A tempestade dos Campos de Ferrugem ficou presa nos rebites.","Par de luvas"],
 ["luvas-19","Abraço da Raiz","Único","Abismo","As raízes do Abismo procuram o pulso de quem as veste.","Par de luvas"],
 ["luvas-20","Palmas de Kazemori","Único","Kazemori","Os moinhos de Kazemori inspiraram as pequenas pás de seda.","Par de luvas"],
 ["luvas-21","Fome de Prata","Único","Neve","Uma voz de lobo atravessou a Neve e parou nas palmas.","Par de luvas"],
 ["luvas-22","Mãos do Titereiro","Único","Carnaval Esquecido","No Carnaval Esquecido os fios continuaram dançando sem bonecos.","Par de luvas"],
 ["luvas-23","Luvas de Ontem","Único","Cinzas","As Cinzas devolvem ao tecido cada floco que o fogo roubou.","Par de luvas"],
 ["luvas-24","Ferrão Gêmeo","Único","Colmeia de Âmbar","A colmeia guardava duas pontas de âmbar na mesma célula.","Par de luvas"]
]
// O dorso olha para +Z. Cada mão tem seu pivô e um polegar oposto.
const cinza=['#413b52','#bfc2ce'],seda=['#42aeaa','#eeffff'],rosa=['#ba2947','#ff8665']
function base(i,k,a,b,m){
 const curta=i===1||i===2
 k.corpo(a,[[-5,5,2.9],[-3,5.9,3.5],[2,5.6,3.5],[5,4.42,3]],9)
 for(let j=0;j<4;j++){
  const x=j*2.68-4,y=(curta?-6.6:-9.47)+[.6,0,.44,1.25][j]
  k.r(i===9?prata:a,y,-3,1.19,1.45,x,0,6)
  k.o(curta?b:a,x,y,0,1.2,1.5,1.44,0,5)
  if(i>4)k.b(b,x,-5.6,1.38,2.2,1.38,1.1)
 }
 k.o(a,-6.04,-2,-.69,2.04,4.3,2.3,-.5)
 k.corpo(b,[[4,4.6,3.46],[7,5.4,4],[m-.24,6.35,4.85]],9)
 k.corpo(a,[[m-1.7,6.6,4.95],[m,6.68,5.1]],9)
 k.corpo(escuro,[[m,m>9?5.44:5,3.91],[m+.1,5.3,3.8]],9)
}
function baixas(i,k,l){
 if(i===0){
  base(i,k,verde,osso,9)
  k.p(osso,[[-4,-1],[1,-4],[4,1],[0,4]],1,3.5)
  k.j(verde,0,0,4.23,1.34,2.72,.56,-.54)
  for(const x of lados)k.b(madeira,2*x,x,4.33,1.53,.4,.32,.7)
 }else if(i===1){
  base(i,k,osso,couro,8)
  k.b(couro,0,4,3.1,10,2,1)
  for(let j=0;j<9;j++)k.j(branco,4*S(j*7),2.4*C(j*3),3.44,.75,1,.49)
  k.a(osso,5,6,0,2,.51)
 }else if(i===2){
  base(i,k,branco,rubro,11)
  for(let j=0;j<5;j++)k.add(new T.CylinderGeometry(5.82,5.73,2.2,9),j===2?rubro:prata,[0,j*2.78-3,0],[0,0,j%2?.27:-.22],[1,1,.71])
  k.p(rubro,[[0,4],[7,5],[10,1],[8,2],[7,-2]],1,2)
 }else if(i===3){
  base(i,k,couro,madeira,10)
  for(const y of [0,6])k.b(couro,0,y,3.47,11,2.5,1.7,.11)
  k.b(aco,0,0,4.3,6,4.7,1.3,.11);k.b(couro,0,0,5,3.86,2.6,.45)
  k.b(prata,1.4,0,5.37,2.5,.57,.44)
 }else if(i===4){
  base(i,k,cinza,preto,10)
  k.o(preto,0,-.7,-3.37,3.42,2.83,1.1)
  for(let j=0;j<4;j++)k.o(escuro,j*2.68-4,-6,-1.6,1.15,1.8,.9,0,5)
  for(let j=0;j<3;j++)k.p(preto,[[-5,2-j*2],[4,1-j*2],[1,3-j*2]],.78,3.48)
 }else if(i===5){
  base(i,k,aco,azul,9)
  for(let j=0;j<3;j++){
   const y=1+j*4
   k.p(prata,[[-6,y+2],[-4,y-1],[0,y-3],[4,y-1],[6,y+2]],2,3.24+j*.47,.22)
   k.j(azul,0,y,4.55+j*.47,2,1.43,.64)
  }
 }else if(i===6){
  base(i,k,couro,ouro,11)
  k.d(ouro,0,1,3,5.05,3,14);k.d(azul,0,1,4.54,4,1)
  k.o(seda,0,1,5,3.49,3.49,1.48);k.j(branco,-1,2,6.55,.8,1.3,.31)
  k.b(ouro,4,-3,4,1.6,7,1.5,.78)
  k.b(couro,0,7,4,11,2,1.35)
 }else{
  base(i,k,azul,rosa,11)
  for(const x of lados){
   k.v(rosa,[[0,-3,3.42],[x*4,2,4],[x*6,8,3],[x*9,11,2]],1.28)
   k.v(rosa,[[x*5,6,3],[x*8,5,3],[x*9,7,3]],.98)
   k.j(seda,x*4,1,5,1,2,1)
  }
  k.o(osso,0,2,4,2.8,2.8,2)
 }
}
function epicas(i,k,l){
 if(i===8){
  base(i,k,preto,rubro,12)
  for(let j=0;j<4;j++)k.j(preto,2.68*j-4,-10,1,1.32,5,1.6,-.1)
  for(let j=-1;j<=1;j++)k.j(rubro,4*j,6,4,3,10,1.24,-j*.38)
  k.j(preto,0,2,5.2,4,7,2);l.j('#ff3128',0,2,7,1.25,4,.67)
 }else if(i===9){
  base(i,k,seda,prata,11)
  for(let j=-2;j<=2;j++)k.j(j%2?prata:['#4093d9','#e8ffff'],j*2.71,6,4,2.36,11-Math.abs(j)*1.36,1.8,-.24*j)
  for(let j=0;j<3;j++)l.j(branco,0,1,6,.67,5,.62,j*PI/3)
 }else if(i===10){
  base(i,k,roxo,cobre,12)
  k.v(ouro,[[-5,7,4],[0,4,5],[5,7,4]],.72)
  k.a(ouro,0,5,5,2,.68,0,10)
  sino(k,0,.54,5.6,4.27)
  l.j(sol,0,0,9.19,1.43,2,.52)
  for(const x of lados)k.j(roxo,x*5,9,2,2,7,3,-.42*x)
 }else{
  base(i,k,vinho,ouro,12)
  for(let j=0;j<4;j++){
   const x=2.68*j-4
   k.v(ouro,[[x,-9,1.52],[x,-4,4],[x,1,4.8],[x*.53,7,5.4]],.36,6,4)
   k.d(ouro,x,-5,2.22,1,.86,6)
  }
  for(const d of lados)k.b(madeira,0,7,5,14,2.2,2,d*.58)
  l.j(sol,0,7,6.28,1.68,3,.74)
 }
}
const vinho=['#460d33','#bf2758']
function altas(i,{k,l,mover},s){
 if(i===12){
  base(i,k,azul,prata,14)
  for(let j=0;j<4;j++)for(let d=-1;d<=1;d++)k.j((j+d)%2?azul:seda,3.56*d,3.8*j,4+j*.27,2.7,3.57,1,-.27*d)
  for(const x of lados)mover([x*2,0,6],q=>q.j(gelo,0,0,0,1.14,3.24,.55),(m,t)=>{m.position.y=-7+21*((t+x*.26+1)%1)},true)
  k.o(branco,0,11,6,2.43,2.43,2)
 }else if(i===13){
  base(i,k,preto,cobre,13)
  for(let j=0;j<3;j++)for(const d of lados)k.j(preto,4*d,1+j*5,4,4,5.3,2,-d*.43)
  mover([0,0,5.9],q=>q.p([fogo,sol],[[-1,-4],[1,2],[-2,4],[2,14],[1,6],[3,4]],1),(m,t)=>m.scale.x=.88+.5*S(t*4),true)
  for(let j=0;j<4;j++)l.b(fogo,j*2.68-4,-6,2,2,.57,.36)
 }else if(i===14){
  base(i,k,azul,ouro,14)
  const p=[[-5,7,6],[-3,-2,5],[2,1,5],[0,10,6],[5,12,6]]
  k.v(ouro,p,.31,7,4)
  p.forEach((xyz,j)=>mover(xyz,q=>{
   q.j(sol,0,0,0,.67,2.65,.4);q.j(branco,0,0,0,2,.54,.41)
  },(m,t)=>m.scale.setScalar(.42+Math.max(0,C(t*3-j*1.25))),true))
  for(const d of lados)k.j(ouro,d*6,10,0,2,7,2,-d*.54)
 }else if(i===15){
  base(i,k,verde,roxo,12)
  k.o(preto,0,4,4,5.8,9,2);l.j(lima,0,4,6,1.6,7,1)
  for(const d of lados)mover([2*d,-3,6],q=>{
   q.o(['#213385','#51ea93'],d*1.34,6.8,0,3.41,8.35,2.24)
   q.j(roxo,d*1.4,6.8,2,1.47,6,1)
   q.j(ouro,d,10,2.65,.85,2.7,.5)
  },(m,t)=>m.rotation.z=-d*(.29+.38*S(t*2.7)))
  k.j(ouro,0,-3,5,2.1,5.4,2)
 }else if(i===16){
  base(i,k,s>0?preto:couro,s>0?ouro:madeira,s>0?14:8)
  if(s>0){
   k.p(ouro,[[-6,13],[0,-4],[6,13],[0,7]],2,4.9,.15)
   k.j(preto,0,6,6.22,1.86,5,1)
   for(const x of [-4,0,4])mover([x,0,2.5],q=>{
    q.o(escuro,0,0,0,1.56,2.13,1.49)
    q.j('#fff5a4',.57,.5,1.47,.3,.73,.31)
   },(m,t)=>{m.position.y=-6-6*(.5+.5*S(3*t+x));m.scale.y=1+.43*C(3*t+x)})
   l.j(sol,0,8,7,1,2,.64)
  }else k.b(ouro,0,5,4,9,1.74,1.1)
 }else if(i===17){
  base(i,k,roxo,preto,14)
  for(let j=0;j<4;j++){
   const x=j*2.68-4
   k.r(ouro,-12,-7,.54,.73,x,1,6)
   k.d(ouro,x,-12,1,1.36,1.5,6)
  }
  k.p(ouro,[[-4,13],[3,13],[0,7],[5,7],[-3,-3],[-1,4],[-5,4]],1.8,4.91)
  for(const d of lados)k.j(ouro,d*5,11,1,2,9,2,-d*.41)
  mover([-4,-11,2.2],q=>q.p(sol,[[0,0],[1,2],[1.5,.1],[2.68,0],[1,-1]],1),(m,t)=>{
   m.position.x=-4+2.68*(Math.floor(t*9)%3);m.scale.y=1+.7*S(t*32)
  },true)
 }else if(i===18){
  base(i,k,couro,verde,15)
  for(let j=-1;j<=1;j++)mover([0,2,0],q=>{
   const x=j*3.57
   q.v(madeira,[[x,-10,2],[x+2,-4,4],[x-2,2,5],[x+2,9,5],[x,19,4]],1.42,12)
   for(const h of [6,13])q.j(verde,x+2*j,h,6,2.48,5,1.5,j*.84)
  },(m,t)=>m.scale.x=.95+.14*S(3*t+j))
  l.j(lima,0,4,7.4,1.31,4.1,.76)
 }else if(i===19){
  base(i,k,branco,seda,13)
  for(const d of lados)k.p(verde,esp([[1,10],[10,15],[7,5],[11,3],[2,0]],d),1,2)
  mover([0,3,6],q=>{
   for(let j=0;j<4;j++){
    const a=j*PI/2
    q.p(j%2?branco:['#02858e','#58f5dc'],[[0,0],[0,8],[5,5],[4,2]].map(([x,y])=>[x*C(a)-y*S(a),x*S(a)+y*C(a)]),.83)
   }
  },(m,t)=>m.rotation.z=3.6*t)
  k.d(ouro,0,3,6,2.1,3);l.j(gelo,0,3,8,1.57,1.57,.74)
 }else if(i===20){
  base(i,k,cinza,prata,14)
  for(const d of lados){
   k.j(prata,5*d,10,-3,3,8,3,-d*.33)
   k.j(aco,4*d,6,-5,3,7,2,-d*.57)
   l.j(gelo,3*d,5,-7,1.15,2.35,.61,-d*.54)
   k.j(prata,d*4,3,4,2.8,7,2,-d*.42)
  }
  k.o(escuro,0,0,-5,5,5,1.47)
  mover([0,1,-6.8],q=>q.o(gelo,0,0,0,4,3,1),(m,t)=>m.scale.y=.58+.51*C(3*t),true)
  for(const d of lados)mover([0,0,-7],q=>{
   q.o(prata,0,0,0,5,2.59,2.2)
   for(const x of lados)q.j(osso,x*3,-1.5*d,0,1,2,1)
   if(d>0)q.o(preto,0,1,-2,2,1.5,1)
  },(m,t)=>m.position.y=1+d*(3.1+1.41*C(t*3)))
 }else if(i===21){
  base(i,k,roxo,branco,13)
  k.b(prata,0,11,6,16,2,2)
  for(let j=0;j<5;j++){
   const x=-6+j*2.63
   mover([x,11,7],q=>{
    q.v(branco,[[0,0,0],[0,-21,0]],.19,1,4)
    q.j(ouro,0,-21,0,.71,1.45,.71)
   },(m,t)=>{m.rotation.z=.094*S(t*4+j);m.scale.y=.87+.17*S(t*4.8+j)})
  }
  l.j('#ff96ed',0,4,6,2.7,5,.61)
 }else if(i===22){
  base(i,k,cinza,cobre,12)
  for(let j=-2;j<=2;j++){
   k.j(preto,j*2.64,9,4,2.48,6+2*S(j*4),2,-.16*j)
   mover([j*2.51,13,6],q=>q.j([fogo,sol],0,0,0,1.6,6,.76),(m,t)=>{
    m.scale.y=.66+.33*S(t*5+j);m.position.y=16-5*((t*.78+j+1)%1)
   },true)
  }
 }else{
  base(i,k,preto,ouro,15)
  for(let j=0;j<4;j++)k.p(j%2?preto:ouro,[[-7,j*3],[0,j*3-3],[7,j*3],[6,4+j*3],[-6,4+j*3]],2,4+j*.42)
  for(const d of lados)k.j(osso,d*7,9,0,2.9,10,2,-d*.42)
  mover([0,1,6],q=>{q.j(ouro,0,-5,0,2.9,9,2);q.j(preto,0,-5,2,1,6,.6)},(m,t)=>m.position.y=-.5+4.65*S(3*t))
  l.j(sol,0,10,7,2,2.7,1)
 }
}
function desenhar(i,{parte,efeito}){
 for(const s of lados){
  const p=parte(s>0?'Direita':'Esquerda',s*(i===15?13.5:11))
  p.pai.scale.x=s
  p.pai.rotation.y=i===20||i===4?PI:s*.12
  if(i<8)baixas(i,p.k,p.l)
  else if(i<12)epicas(i,p.k,p.l)
  else altas(i,p,s)
  p.fechar()
 }
 if(i<12)return
 const cores=[[branco,gelo],[sol,fogo],[sol,branco],[lima,'#ca80ff'],[escuro,ouro[1]],[sol,'#ffba12'],[lima,'#5db230'],[gelo,branco],[branco,gelo],['#ff96ed',branco],[fogo,'#c9c5c6'],[sol,'#ffac0a']]
 efeito(cores[i-12],(u,a,s,j,t)=>{
  const x=s*11,h=7*C(a)
  switch(i){
   case 12:return [x+4*C(a),-9+23*u,6,.44,1.34,0]
   case 13:return [x+h,2+14*u,6,.38,1]
   case 14:return [x+h,6+9*S(a),7,.46,.97]
   case 15:return [x+h,2+15*u,6,.44,1.23]
   case 16:return [11+h,-5-10*S(u*PI),4,.66,1.16,0]
   case 17:return [x-4+9*u,-11+2*S(a*3),4,.36,1.54,a]
   case 18:return [x+8*C(a),21-24*u,7,.72,1.47,a]
   case 19:return [x+9*C(a),4+10*S(a),7,.55,1.24]
   case 20:return [x+h,(u-.5)*12,9,.32,1.51,.86*a]
   case 21:return [x+5*C(a),12-23*u,7,.34,.74]
   case 22:return [x+h,23-14*u,7,.55,1.24]
   default:return [x+3*C(a),-13+12*u,6,.53,.81]
  }
 })
}

export const {lista,montar,vitrine}=colecao('luvas','relicLuva',dados,desenhar,[0,.83,0,.18,3.6])
