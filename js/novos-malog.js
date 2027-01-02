import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["malog-01","Racha-Lenha","Simples","Bosque","Uma lasca do velho carvalho do Bosque ainda prende a cunha.","Machado de Duas Mãos"],
 ["malog-02","Totem de Barro","Raro","Brejo","A argila do Brejo guardou três expressões de quem a moldou.","Cajado de Guerra"],
 ["malog-03","Mandíbula de Pedra","Épico","Bosque dos Gigantes","A dentada de um rochedo do Bosque dos Gigantes marcou o gume.","Machado de Duas Mãos"],
 ["malog-04","Mastro do Naufrágio","Épico","Ilha da Bruma","A maré devolveu o mastro à Ilha da Bruma com a âncora presa nas cordas.","Cajado de Guerra"],
 ["malog-05","Fenda Andante","Lendário","Terras Devastadas","A fenda das Terras Devastadas continua crescendo dentro do basalto.","Machado de Duas Mãos"],
 ["malog-06","O Avô da Montanha","Único","Bosque dos Gigantes","A chuva do Bosque dos Gigantes fez brotar sobrancelhas no rosto da montanha.","Cajado de Guerra"]
]
function desenhar(i,{parte,efeito}){
 const {k,l,mover,fechar}=parte('Malog Hul')
 if(i===0){
  k.v(madeira,[[3,-46],[0,-21],[0,4],[-4,45],[0,77],[0,103]],3.8,13,9)
  for(const y of [65,69,95])k.r(couro,y,y+3,5.4)
  k.p(aco,[[-10,70],[-9,93],[10,94],[26,103],[34,92],[30,90],[35,88],[36,74],[30,60],[13,70]],9,0,.45)
  k.p(prata,[[26,103],[34,92],[30,90],[35,88],[36,74],[30,60],[29,75],[28,90]],10)
  k.d(couro,0,81,0,5,11)
 }else if(i===1){
  haste(k,madeira,osso,-53,59)
  for(let j=0;j<3;j++){
   const y=58+j*20
   k.corpo(j===1?cobre:['#7a3325','#de7950'],[[y-10,10,9],[y-6,14,11],[y+8,15,12],[y+10,12,10]],8)
   k.r(osso,y+8,y+10,14)
   for(const s of lados){
    k.b(osso,s*6,y+4,11,9,2,2,s*(1-j)*.38);k.d(escuro,s*6,y,11,2.1,3)
    k.o(cobre,s*14,y,0,2.6,5,3)
   }
   k.j(madeira,0,y,12,3,5,3)
   k.o(escuro,0,y-5,11,6-j*2,1+j,1)
  }
 }else if(i===2){
  haste(k,preto,aco,-47,92)
  for(const s of lados){
   k.p(aco,esp([[0,68],[25,62],[33,72],[24,72],[36,83],[34,99],[23,109],[16,94],[0,92]],s),12,0,.66)
   k.p(preto,esp([[3,78],[26,73],[31,84],[21,96]],s),14)
   for(let j=0;j<4;j++)k.j(osso,s*(10+7*j),68-j,4,4,12,5,.34*s)
   l.p(fogo,esp([[5,81],[23,84],[18,90]],s),15)
   k.j(aco,s*10,98,0,6,13,6,-.37*s)
  }
  k.j(preto,0,82,0,13,24,13);k.j(cobre,0,82,7,7,13,5);l.j(sol,0,82,11,3,8,2)
 }else if(i===3){
  haste(k,madeira,ouro,-54,111)
  k.b(madeira,0,95,0,55,5.9,6,-.08)
  k.p(azul,[[-23,94],[22,91],[26,73],[15,78],[17,70],[-19,72]],2,-5,.24)
  k.a(ouro,0,94,5,7,1.9)
  k.b(aco,0,73,6,5,33,4);k.b(ouro,0,83,6,20,3,5)
  for(const s of lados){
   k.v(aco,[[0,56,6],[14*s,59,6],[23*s,70,6]],3.35)
   k.p(prata,esp([[15,70],[28,77],[28,62]],s),5,6)
   k.v(osso,[[0,109,0],[s*25,93,0],[s*24,81,3],[0,43,0]],1.2)
  }
  l.j(gelo,0,73,9,3,6,2)
 }else if(i===4){
  haste(k,preto,cobre,-46,105)
  for(const s of lados){
   const path=esp([[0,90],[17,106],[27,115],[45,92],[39,91],[46,84],[42,65],[28,50],[21,68],[0,77]],s)
   l.p(['#ff3304','#ffe54a'],path,6)
   mover([0,82,0],q=>{
    for(const d of lados){
     const face=[[3,3],[15,12],[25,30],[41,13],[38,9],[45,3],[28,5],[25,1],[14,6]]
     q.p(preto,face.map(([x,y])=>[x*s,y*d]),13,0,.5)
     q.p(cobre,[[24,28],[41,12],[37,10],[32,15]].map(([x,y])=>[x*s,y*d]),14)
     q.j(fogo,29*s,d*11,7,3,5,1)
    }
   },(m,t)=>{m.position.x=s*(1+3*S(t*3));m.rotation.z=s*.04*S(t*3)})
  }
  k.j(aco,0,82,0,14,26,10);l.j(fogo,0,82,8,7,18,5);k.j(preto,0,82,12,4,10,2)
  efeito([fogo,sol],(u,a,s)=>[s*(14+24*u),78+28*u+4*S(a),10,1.2,3])
 }else{
  haste(k,couro,verde,-54,77)
  const rocha=['#414556','#a8a197']
  for(const d of lados){
   k.p(rocha,esp([[0,42],[13,58],[19,51],[17,36],[7,46],[2,30]],d),13)
   k.v(madeira,[[2*d,60,0],[23*d,75,0],[30*d,104,0],[42*d,111,0]],4.7)
   k.j(rocha,25*d,80,0,8,22,12,-d*.36)
   k.j(verde,26*d,85,10,4,15,3,-d*.32)
   for(let j=0;j<4;j++)k.o(verde,d*(8+j*9),104+6*S(j*3.8),2,9,7,9)
  }
  k.corpo(rocha,[[48,8,7],[60,17,13],[85,23,16],[98,21,13],[105,16,12]],9)
  for(const s of lados){
   k.p(verde,esp([[0,82],[19,93],[24,91],[15,81],[2,77]],s),9,13,.35)
   k.j(rocha,10*s,67,14,11,9,5,s*.37)
   k.j(verde,8*s,58,12,7,19,6,-.27*s)
   mover([s*9,76,15],q=>q.o(lima,0,0,0,6.8,3.8,2), (m,t,e)=>{
    const p=e.automatico?.5-.5*C(t*2.62):Number(e.combate)
    m.scale.y=.04+.96*T.MathUtils.smoothstep(p,.33,.68)
   },true)
   k.j(ouro,s*14,96,12,4,9,3,-s*.4)
  }
  k.j(rocha,0,71,17,6,13,7);k.j(rocha,0,52,13,8,19,6);l.j(lima,0,95,15,4,8,2)
  efeito([lima,sol],(u,a,s)=>[s*(22+18*C(a)),63+54*u,14+8*S(a),1.5,3])
 }
 fechar()
}

export const {lista,montar,vitrine}=colecao('malog','arma',dados,desenhar,[0,.71,-.17,.14])
