import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["reaper-01","Foice de Feno","Simples","Sítio da Dona Cida","A colheita do sítio deixou no gume a cor do feno.","Foice"],
 ["reaper-02","Meia-Lua de Sal","Raro","Salar dos Espelhos","O sal do Salar dos Espelhos formou uma lua no cabo esquecido.","Foice"],
 ["reaper-03","Asa de Mariposa","Épico","Floresta das Fadas","Uma asa caída na Floresta das Fadas emprestou suas cores ao metal.","Foice"],
 ["reaper-04","Foice do Pomar Negro","Épico","Abismo","O último fruto do Abismo amadurece preso entre espinhos.","Foice"],
 ["reaper-05","Sorriso da Rainha","Lendário","Carnaval Esquecido","Um sorriso de máscara do Carnaval Esquecido aprendeu a morder.","Foice"],
 ["reaper-06","Véspera","Único","Véu","A lâmina levou consigo um pedaço da noite do Véu.","Foice"]
]
function desenhar(i,{parte,efeito}){
 const {k,l,mover,fechar}=parte('Foice')
 const c=[madeira,aco,couro,preto,rubro,azul][i],m=[palha,prata,ouro,rubro,prata,ouro][i]
 haste(k,c,m,-61,102)
 if(i===0){
  k.p(aco,[[-6,92],[24,95],[46,87],[54,77],[51,74],[57,74],[68,52],[44,73],[19,82],[-6,80]],5,0,.47)
  k.p(prata,[[9,82],[28,83],[48,75],[68,52],[44,73],[19,82]],6)
  for(let j=0;j<4;j++)k.r(osso,76+j*4,79+j*4,5)
  k.b(madeira,8,14,0,17,4,5,.17)
 }else if(i===1){
  const p=[]
  for(let j=0;j<=18;j++){const a=2.21-j*.14;p.push([22+45*C(a),54+45*S(a)])}
  for(let j=17;j>=0;j--){const a=2.21-j*.14;p.push([22+45*C(a)-12*S(j*PI/18),54+45*S(a)-14*S(j*PI/18)])}
  k.p(prata,p,4,0,.28)
  for(let j=0;j<5;j++)k.j(j%2?aco:prata,-9+j*5,96+4*S(j),0,5,12-j,5,.65-j*.25)
  k.d(aco,0,88,0,9,8);k.j(branco,0,88,5,5,8,3)
 }else if(i===2){
  const asas=[[[-3,84],[9,114],[35,117],[65,99],[78,65],[62,75],[45,81],[38,76],[9,85]],
   [[1,84],[18,78],[41,80],[43,66],[33,61],[35,48],[19,56],[2,74]]]
  for(const p of asas)k.p(['#442030','#b86039'],p,5,0,.42)
  for(const z of lados){
   for(const [x,y] of [[27,113],[49,104],[67,86],[27,66]])k.v(ouro,[[2,85,3*z],[x*.64,88+(y-88)*.44,z*3],[x,y,3*z]],1.17)
   for(const [x,y,r] of [[29,100,10],[53,91,6],[23,70,6]]){
    k.d(ouro,x,y,3*z,r,1.28);k.d(couro,x,y,4*z,.72*r,1.45);l.j(sol,x,y,5*z,.34*r,.55*r,1.1)
   }
  }
  k.o(ouro,0,87,0,7,20,7)
  k.v(ouro,[[0,102,0],[-9,110,0],[-14,108,0]],1.14)
 }else if(i===3){
  k.p(preto,[[-5,88],[20,99],[44,96],[65,82],[72,47],[50,75],[25,80],[6,69]],6,0,.61)
  k.p(rubro,[[10,75],[41,82],[60,71],[72,47],[50,75],[25,80]],7)
  k.v(couro,[[-5,22,0],[6,49,0],[-11,74,0],[14,101,0],[50,103,0]],3)
  for(let j=0;j<4;j++){
   const x=j*15
   k.j(verde,x,101,0,5,11,3,-.89)
   k.v(couro,[[x,101,0],[x+6,90,7],[x+4,80-6*(j%2),8]],1.21)
   k.o(rubro,x+4,78-6*(j%2),8,7,7,6)
   l.j('#ff6d69',x+6,81-6*(j%2),13,1.5,2.2,1)
  }
 }else if(i===4){
  for(const s of lados){
   mover([0,84,0],q=>{
    const face=P=>P.map(([x,y])=>[x,y*s])
    q.p(prata,face([[-8,2],[17,14],[40,17],[62,13],[81,0],[57,22],[29,26],[3,19]]),6,0,.49)
    q.p(rubro,face([[-7,4],[26,22],[54,19],[78,2],[55,23],[20,25]]),7)
    for(let j=0;j<6;j++)q.j(osso,15+j*9,s*(12+4*S(j*.67)),0,4.65,j%2?6:10,3,s*.17)
   },(o,t)=>o.rotation.z=s*(.03-.12*C(3.6*t)))
   k.j(rubro,-10,82+s*13,0,8,24,5,s*.73)
   sino(k,-24,82+s*30,0,4.8)
  }
  k.d(escuro,0,84,0,15,12,16);k.a(ouro,0,84,6,13,1.8);l.j('#ff3545',0,84,7,9,12,3)
  k.j(escuro,0,84,10,3,9,2)
  efeito([branco,'#ff3545'],(u,a,s)=>[20+54*u,84+s*(19+9*S(a)),7,1.2,3.5])
 }else{
  const p=[[-13,85],[3,111],[23,119],[49,113],[73,92],[82,64],[80,31],[69,59],[51,74],[33,78],[11,70]]
  mover([0,0,0],q=>q.p(['#121345','#5241a2'],p,5,0,.32),null,false,
   new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.72,depthWrite:false,side:T.DoubleSide}))
  k.v(prata,p.slice(0,7),2.28,21)
  l.v('#bbddff',p.slice(6),1.26,19)
  for(let j=0;j<12;j++){
   const x=9+j*5.9,y=88+16*S(.46*j)-Math.max(0,j-8)*2
   l.j(branco,x,y,0,1.16,2.6,1)
  }
  k.a(ouro,0,91,0,18,2.41,0,20)
  k.d(azul,0,91,0,14,8)
  for(let j=0;j<4;j++)k.j(prata,0,91,5,3.1,j%2?13:21,2.4,j*PI/4)
  l.j(gelo,0,91,8,5,8,2)
  for(const s of lados){
   k.v(ouro,[[0,32,0],[s*5,55,4],[s*13,75,2]],1.15)
   k.j(prata,s*14,70,0,5,16,4,-s*.31)
  }
  efeito([branco,gelo,sol],(u,a,s,j,t,e)=>{
   const tempo=t-e.ultimo<1.1?t-e.ultimo:e.automatico?t%2.4:2
   const v=T.MathUtils.clamp((tempo-.2*(j%4)/3)*1.16,0,1)
   const x=11+j*3.33,b=1.86*S(v*PI)
   return [x+5*v,89+12*S(j*.25)-51*v*v,4+s*2,b,2.4*b,0]
  })
 }
 fechar()
}
const palha='#c99548'

export const {lista,montar,vitrine}=colecao('reaper','arma',dados,desenhar,[-.19,.83,.15,.13])
