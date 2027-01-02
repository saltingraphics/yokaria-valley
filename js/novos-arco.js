import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["arco-01","Arco de Varal","Simples","Sítio da Dona Cida","O pregador do varal do sítio ainda belisca a corda.","Arco"],
 ["arco-02","Arco do Pescador","Raro","Ilha da Bruma","A maresia da Ilha da Bruma pintou a velha vara de azul.","Arco"],
 ["arco-03","Espinhaço de Lobo","Épico","Neve","O pelo de um lobo da Neve protege os dedos do frio.","Arco"],
 ["arco-04","Arco da Cerejeira","Épico","Kazemori","A primeira flor da primavera de Kazemori nunca deixou este galho.","Arco"],
 ["arco-05","Horizonte Dobrado","Lendário","Mar de Âmbar","Ao meio-dia no Mar de Âmbar já anoitece dentro do arco.","Arco"],
 ["arco-06","A Flecha que Voltou","Único","Véu","No Véu, a flecha voltou antes que o arqueiro soltasse a corda.","Arco"]
]
function desenhar(i,{parte,efeito}){
 const {k,l,mover,fechar,pai}=parte('Arco')
 const c=[madeira,azul,osso,couro,roxo,prata][i],d=[osso,madeira,aco,rubro,ouro,rubro][i]
 const y=63
 const curvatura=[-24,-31,-33,-35,-34,-37][i]
 k.v(i===5?rubro:branco,[[curvatura,-y,0],[curvatura,y,0]],.51,1)
 k.r(d,-11,11,3.51)
 for(const s of lados){
  const pts=[[0,8*s],[-4,27*s],[-14,43*s],[curvatura,63*s]]
  k.v(c,pts,i===1?2.09:3.1,14,8)
  k.r(d,12*s-1.5,12*s+1.5,4.17)
  k.o(d,curvatura,y*s,0,3.55,3.81,3.55)
  const path=P=>P.map(([x,v])=>[x,v*s])
  if(i===0){
   k.v(madeira,[[-5,26*s,0],[-1,36*s,0],[0,42*s,0]],1.5)
   k.b(osso,-24,s*34,0,4,12,3,.12*s);k.d(couro,-24,34*s,1.6,1.6,1)
  }else if(i===1){
   for(const [x,j] of [[-5,27],[-14,43],[-25,56]])k.a(ouro,x,j*s,0,3.6,.76,PI/2,10)
   k.v(ouro,path([[-31,63],[-38,58],[-40,49],[-35,46],[-31,52]]),1.24)
   k.j(ouro,-31,53*s,0,2,4,1)
   k.d(azul,-4,16*s,0,6,6);k.d(ouro,-4,16*s,3,4,1)
  }else if(i===2){
   for(let j=0;j<5;j++){
    const x=[-3,-6,-12,-19,-28][j],h=s*(21+9*j)
    k.o(osso,x,h,0,5.7,5,4)
    k.j(osso,x+5,h+3*s,0,3,10,3,-s*(.73+j*.1))
   }
   for(let j=0;j<4;j++)k.j(j%2?aco:prata,-6+j*3,19*s,4,3,10-j,3,s*(.45-.25*j))
   l.j(gelo,-3,s*20,7,2.5,5,2)
  }else if(i===3){
   k.v(madeira,path([[-12,39],[0,45],[6,55],[12,57]]),2.1)
   k.v(madeira,path([[-6,42],[-4,56],[-8,65]]),1.52)
   k.p(rubro,path([[-8,29],[-22,34],[-25,26],[-38,33],[-34,23],[-21,19],[-17,29]]),1,-4)
   for(const [x,h,r] of [[-7,42,9],[7,56,7],[-8,65,6],[-25,56,5]])flor(k,['#da4272','#ffdfed'],x,h*s,4,r)
   l.j('#ffd6df',-6,41*s,7,2.36,3.4,2)
  }else if(i===4){
   const céu=path([[-30,10],[-13,11],[-6,21],[-16,41],[-30,55]])
   mover([0,0,0],q=>q.p(s>0?['#fff7a2','#f369ff']:['#f369ff','#fff7a2'],céu,1), (m,t)=>{
    const v=.5+.5*S(t*1.55)
    m.material.color.setRGB(.29+v,.21+.33*v,1-.91*v)
   },true,new T.MeshBasicMaterial({vertexColors:true}))
   k.v(ouro,path([[-30,9],[-10,10],[-6,21],[-16,41],[-30,55]]),1.5)
   for(let j=0;j<3;j++)k.j(ouro,-9-8*j,(40+9*j)*s,0,3.5,14-j,3,-s*.35)
   for(const z of lados)k.p(fundoNoite,path([[-30,12],[-30,21],[-26,18],[-22,25],[-14,17],[-9,20],[-8,12]]),.8,z)
  }else{
   for(let j=0;j<4;j++){
    const x=-5-j*7,h=25+j*10
    k.p(j%2?prata:rubro,path([[x-8,h-4],[x+5,h-9],[x+13,h+10],[x+6,h+7],[x,h+15]]),5,j%2,.22)
    k.j(ouro,x+3,h*s,4,2.5,4,1)
   }
   k.v(ouro,path([[-38,63],[-30,73],[-19,70],[-22,61]]),1.2)
   k.j(rubro,-21,s*68,0,3,8,3,-s*.45)
  }
 }
 if(i===4){
  k.a(ouro,-18,0,0,11,1.67)
  l.d(sol,-18,0,0,9,3,20)
  for(const x of [-26,-22,-18,-14,-10])k.j(ouro,x,0,2,1,3,1)
  efeito([sol,'#ff8755'],(u,a,s)=>[-17+12*C(a),s*(11+40*u),4,1,2])
 }
 if(i===5){
  k.a(rubro,0,0,0,11,2.47)
  k.a(ouro,0,0,0,8.7,1.23)
  mover([0,0,6],q=>{
   q.b(rubro,-3,0,0,72,3,3)
   q.p(prata,[[24,0],[19,10],[43,0],[19,-10]],4,0,.32)
   q.j(rubro,30,0,2,10,4,2)
   for(const d of lados)q.p(rubro,[[-39,0],[-45,8*d],[-30,7*d],[-23,0]],3)
  },(m,t,e)=>{m.rotation.z=(e.automatico?.31*S(t*2):e.alvo)+.019*S(38*t);m.position.x=.35*S(t*39)})
  l.j('#ff644a',0,0,10,4,4,2)
  efeito(['#ff3c5c',branco],(u,a,s)=>[36-74*u,s*(5+12*S(a)),7,1.4,3,a])
 }
 fechar()
 pai.rotation.y=-PI/2
}
const fundoNoite='#301957'

export const {lista,montar,vitrine}=colecao('arco','arma',dados,desenhar,[.16,.96,-.09,0])
