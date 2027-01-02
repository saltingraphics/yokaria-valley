import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["espada-01","Facas de Cozinha","Simples","Vila","Dois cabos da cozinha da Vila foram remendados com o mesmo avental.","Adagas"],
 ["espada-02","Bico de Garça","Raro","Brejo","A garça do Brejo deixou no barro duas marcas iguais às lâminas.","Adagas"],
 ["espada-03","Presas da Naja","Épico","Mar de Âmbar","Uma naja do Mar de Âmbar inspirou a guarda de escamas.","Adagas"],
 ["espada-04","Cacos de Espelho","Épico","Salar dos Espelhos","O Salar dos Espelhos partiu um reflexo em duas facas.","Adagas"],
 ["espada-05","Gêmeas do Meteoro","Lendário","Terras Devastadas","A queda de uma estrela nas Terras Devastadas separou a pedra do fogo.","Adagas"],
 ["espada-06","Dito e Feito","Único","Biblioteca Queimada","Uma frase salva da Biblioteca Queimada procura o fim na outra lâmina.","Adagas"]
]
function desenhar(i,{parte,efeito}){
 for(const s of lados){
  const {k,l,pai,mover,fechar}=parte(s===1?'Direita':'Esquerda',s*16)
  pai.rotation.z=-s*.22
  const c=[rubro,azul,verde,couro,s<0?preto:cobre,branco][i],m=[aco,prata,ouro,roxo,preto,rubro][i]
  k.r(c,-9,9,2.52,2.2)
  k.r(m,-10,-8,3.03)
  for(let j=0;j<4;j++)k.cyl(2.66,2.66,i===0?2.95:1.44,i===0?rubro:m,[0,-6+j*3.44,0],[0,0,.28*s],8)
  k.b(m,0,8,0,13,2.5,5)
  if(i===0){
   const p=s<0?[[-4,9],[5,9],[5,32],[-4,35]]:[[-3,9],[5,9],[5,18],[2,29],[-3,38]]
   k.p(aco,p,2.8,0,.24)
   k.p(prata,s<0?[[-4,10],[-2,10],[-2,34],[-4,35]]:[[5,10],[4,22],[-3,38],[2,22],[2,10]],3)
   if(s<0)k.d(escuro,2,29,1.52,1.15,.42)
  }else if(i===1){
   k.p(prata,[[-3,9],[3,9],[2,32],[0,44],[-2,32]],2.3)
   k.j(azul,0,20,1.2,1.54,14,.52)
   for(const d of lados)k.j(azul,5*d,9,0,1.66,6,2,-.97*d)
   k.d(ouro,0,9,0,3,5.4)
  }else if(i===2){
   k.p(ouro,esp([[-4,11],[3,10],[3,23],[11,42],[0,32],[-5,22]],s),3.4,0,.34)
   k.p(verde,esp([[-3,13],[0,16],[1,25],[7,36],[-2,27]],s),4)
   for(const d of lados){
    k.p(verde,esp([[0,8],[7,5],[10,16],[5,21],[0,16]],d),5)
    k.j(ouro,d*6,14,3,3,5,1,d*.4)
    l.j(lima,d*4,16,4,1,2,1)
   }
   k.o(ouro,0,13,3,4,5,2.6)
   k.j(verde,0,12,5,2,3,1)
  }else if(i===3){
   for(let j=-1;j<=1;j++){
    const h=j===0?20:12-j*s*3
    k.j(j===s?['#6742c8','#e0ffff']:prata,j*4,9+h*.81,0,4,h,2,-j*.29)
    l.j('#e4fcff',j*5,10+h,1.51,.84,h*.53,.48,-.29*j)
   }
   k.a(roxo,0,9,0,6,1.2)
   k.j(roxo,0,9,3,4,8,2)
   k.v(couro,[[4,7,0],[8,-2,0],[5,-12,0]],1)
  }else if(i===4){
   const rosto=esp([[-4,8],[-8,20],[-5,22],[-9,32],[-3,29],[3,44],[7,23],[4,17],[7,12]],s)
   k.p(s<0?preto:['#c0171a','#ffb01e'],rosto,4,0,.37)
   for(const d of lados){
    k.j(s<0?aco:rubro,d*6,10,0,4,9,4,-d*.87)
    k.j(preto,d*3,15,2,3,6,2,-d*.41)
   }
   l.p(s<0?fogo:sol,esp([[-3,13],[1,22],[-3,24],[3,35],[0,26],[4,24]],s),5)
   k.d(cobre,0,10,3,4,2);l.j(fogo,0,10,5,2,4,2)
  }else{
   k.p(prata,esp([[-5,9],[5,9],[7,32],[3,43],[0,46],[-6,37]],s),2.7,0,.25)
   k.p(branco,esp([[-4,12],[4,12],[5,34],[1,42],[-4,36]],s),3.25)
   k.v(rubro,[[s*5,9,1],[s*6,23,1],[s*6,33,1],[0,46,1]],.9)
   for(const d of lados){
    k.j(ouro,7*d,9,0,2.25,6,3,-d*1.22)
    k.p(rubro,esp([[0,8],[6,13],[12,16],[11,10],[4,6]],d),4)
   }
   k.d(rubro,0,9,0,5,7);l.j(sol,0,9,4,2,3,1)
   k.v(rubro,[[0,-10,0],[s*6,-12,0],[s*11,-6,0],[s*10,0,0]],.83)
   // Glifos abstratos. A escrita migra de uma lâmina para a outra.
   mover([0,0,0],q=>{
    for(let j=0;j<5;j++){
     const y=16+j*5
     q.b(rubro,0,y,1.93,5,1,.5,j%2?.42:-.21)
     q.b(rubro,(j%3-1),y,1.99,1,4,.56,j%2?0:.43)
     if(j%2)q.j(rubro,2,y-1.6,2.2,1,1,.43)
    }
   },(m,t)=>m.scale.x=Math.max(.001,Math.min(1,s*S(2.62*t)*4)))
  }
  fechar()
 }
 if(i===4)efeito([fogo,sol],(u,a,s)=>[-24+48*u,26+9*S(u*PI)+3*C(a),4+s,.57,1.62,-1.4])
 if(i===5)efeito(['#fc3547',sol],(u,a,s,j,t)=>[24*C(2.62*t+u*.37),16+24*u,4+S(a),.74,1.83,a])
}

export const {lista,montar,vitrine}=colecao('espada','adaga',dados,desenhar,[0,.23,0,.11])
