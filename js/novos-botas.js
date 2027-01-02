import {T,Forma,S,C,PI,tau,lados,madeira,couro,osso,aco,prata,ouro,cobre,preto,azul,verde,roxo,rubro,branco,escuro,gelo,fogo,lima,sol,volta,esp,flor,sino,haste,colecao} from './novos-eng.js'

const dados=[
 ["botas-01","Tamancos da Feira","Simples","Vila","A tinta da banca de frutas da Vila sobrou para estes tamancos.","Par de botas"],
 ["botas-02","Botas de Chuva","Simples","Brejo","O barro do Brejo sai da borracha na primeira chuva.","Par de botas"],
 ["botas-03","Alpargatas do Campo","Simples","Sítio da Dona Cida","A corda das cercas do sítio virou solado.","Par de botas"],
 ["botas-04","Botas do Carteiro","Simples","Vila","O carimbo da Vila marcou até o couro da bota.","Par de botas"],
 ["botas-05","Pés de Sapo","Raro","Brejo","A lama do Brejo guardou uma pegada com três dedos.","Par de botas"],
 ["botas-06","Botas de Alpinista","Raro","Neve","As pontas deixaram uma trilha de furos na Neve.","Par de botas"],
 ["botas-07","Geta da Neblina","Raro","Kazemori","A fita de Kazemori ainda aponta para onde a névoa foi.","Par de botas"],
 ["botas-08","Grevas do Porteiro","Raro","Ruínas","A dobradiça sobreviveu à queda do portão das Ruínas.","Par de botas"],
 ["botas-09","Patas de Raposa","Épico","Kazemori","Um guizo perdido no festival de Kazemori voltou preso ao pelo.","Par de botas"],
 ["botas-10","Botas do Mergulhador","Épico","Fundição Afundada","O vidro resiste à pressão nas galerias da Fundição Afundada.","Par de botas"],
 ["botas-11","Grevas de Obsidiana","Épico","Terras Devastadas","A rocha das Terras Devastadas ainda conserva um brilho violeta.","Par de botas"],
 ["botas-12","Sapatos do Equilibrista","Épico","Carnaval Esquecido","O bico curvo prendia a corda bamba no Carnaval Esquecido.","Par de botas"],
 ["botas-13","Rastro de Cometa","Lendário","Observatório Partido","O Observatório Partido registrou dois cometas rente ao chão.","Par de botas"],
 ["botas-14","Botas do Jardim Suspenso","Lendário","Floresta das Fadas","As flores da Floresta das Fadas procuram cada pegada.","Par de botas"],
 ["botas-15","Cascos do Corcel da Noite","Lendário","Véu","Uma fenda do Véu acendeu uma crina nos cascos.","Par de botas"],
 ["botas-16","Sombra Adiantada","Único","Cripta das Mil Lanternas","Na Cripta das Mil Lanternas a sombra encontrou a saída primeiro.","Par de botas"],
 ["botas-17","Marés nos Calcanhares","Único","Palácio Submerso do Dragão","O Palácio Submerso deixou uma maré em cada concha.","Par de botas"]
]
// Pivô de cada pé no tornozelo, bico em +Z. Medidas em centímetros.
const borracha=['#be6603','#ffdf23'],telha=['#9e321c','#ff9933'],nevoa=['#38416c','#9fbcdc']
function sapato(k,a,b,h,sola=2.5){
 if(sola)k.corpo(b,[[-9,7,12,5],[-8,8.5,13.8,5],[-9+sola,8.5,13.8,5]],12)
 k.corpo(a,[[-9+sola,8,13.42,5],[-2,8.3,13.43,5],[1,7.65,11,3.17],[4,6.74,7.51],[h,7.6,7.9]],12)
 if(h>6){
  k.r(b,h-2.8,h+.43,8,8.63,0,0,12)
  k.r(escuro,h+.4,h+.51,6.88,6.88,0,0,12)
 }
}
function comuns(i,k,l){
 if(i===0){
  k.corpo(madeira,[[-8,7,12,5],[-5,8,14,5],[-3,8,13,5]])
  for(const z of [-3,13])k.b(couro,0,-8,z,13,3,5)
  k.corpo(rubro,[[-3,8.4,9,10],[2,7.6,8,10],[5,5,5,9]])
  k.j(osso,0,2,17,2,2,1)
 }else if(i===1){
  sapato(k,borracha,preto,16)
  k.r(borracha,13.7,15.83,8.45,8.92,0,0,12)
  k.a(borracha,0,16,-7,3.2,.98)
  k.j(sol,4,7,6.84,.95,5,.42)
 }else if(i===2){
  sapato(k,osso,marrom,5)
  for(const y of [-8,-6.76])k.corpo(osso,[[y,8.63,14.24,5],[y+1,8.76,14.25,5]])
  for(const d of lados)k.v(azul,[[d*7,-2,8],[d*3,1,13],[-d*4,4,7],[-d*6,4,0]],1.32)
 }else if(i===3){
  sapato(k,couro,verde,11)
  k.b(madeira,0,7,7,10,6,3)
  k.d(osso,0,7,9,2.84,1,8);k.j(verde,0,7,10,1.5,2,.5)
  k.b(verde,0,2,11,13,2.3,2)
 }else if(i===4){
  sapato(k,verde,lima,7)
  for(let j=-1;j<=1;j++){
   k.o(verde,j*6,-4,17,4.18,3.6,6)
   k.o(sol,j*6,-4,21,3.11,2.38,2.84)
  }
  for(const d of lados){k.o(verde,d*5,5,6,3.64);k.d(escuro,d*5,5,9,1.53,1)}
 }else if(i===5){
  sapato(k,telha,aco,13)
  for(const d of lados){
   for(const z of [0,8,15])k.j(aco,d*6,-8,z,2.44,3,2.4)
   k.v(osso,[[6*d,13,4],[-5*d,8,6],[6*d,4,8],[-6*d,0,12]],1.08,10)
  }
  k.corpo(aco,[[-6,7,6,13],[-2,7,6,13],[1,4,4,12]])
 }else if(i===6){
  k.b(preto,0,-3,4,17,3,26)
  for(const z of [-4,11])k.b(preto,0,-7,z,16,6,3.3)
  k.o(nevoa,0,0,5,7.8,4.3,12)
  for(const d of lados)k.v(preto,[[7*d,-1,0],[d*6,4,8],[0,4,14]],1.24)
  k.r(nevoa,0,8,5.6,6.4);k.r(preto,5,8,6.81)
  k.v(nevoa,[[4,6,3],[10,12,2],[11,5,-4],[13,0,-12]],1.74)
 }else if(i===7){
  sapato(k,madeira,aco,15)
  for(const d of lados)k.b(couro,3*d,9,7,5.6,14,2)
  for(const y of [4,12]){
   k.b(aco,0,y,9,14,2.68,1.6)
   k.r(prata,y-2,y+2,1.7,1.7,0,10)
   for(const d of lados)k.d(escuro,5*d,y,10,1,.83)
  }
 }else if(i===8){
  sapato(k,telha,osso,14)
  for(const [x,z] of volta(10,7.9))k.j(osso,x,12,z,3.9,6,3.7,-x*.057)
  for(const x of [-5,0,5])k.o(osso,x,-4,16,3.1,3.41,4.3)
  sino(k,0,8,11,3.6);l.j(sol,0,8,14,1.2,1.67,.59)
 }else if(i===9){
  sapato(k,azul,cobre,16,4)
  k.d(cobre,0,8,8,7.56,4,14)
  k.o(['#052b8a','#47f6ff'],0,8,10,5.91,5.91,3.1)
  l.j(branco,2,10,12.8,1,1.74,.5)
  for(const [x,y] of volta(8,6.51))k.d(ouro,x,y+8,10,.65,1,6)
  k.corpo(cobre,[[-5,7.8,6,13],[-1,7.6,6,13],[2,5,4,12]])
 }else if(i===10){
  sapato(k,preto,roxo,18)
  for(let j=0;j<3;j++)for(const d of lados)k.j(j%2?roxo:preto,d*(3+j),6+j*4,8+j,4,11,3,-d*.42)
  for(const x of [-5,0,5])k.j(preto,x,-1,15,3.5,6,4,-x*.1)
  l.j('#d196ff',0,8,11,1.76,8,1.33)
 }else{
  sapato(k,rubro,branco,12)
  for(let j=0;j<3;j++)k.r(branco,3+j*3,4.25+j*3,7.98,7.91)
  k.v(rubro,[[0,-4,12],[0,-2,21],[0,7,25],[0,10,21]],3.14,11,7)
  sino(k,0,9,19,2.86)
  for(const d of lados)k.j(branco,d*7,12,1,3.8,7,4,-d*.58)
  l.j(sol,0,10,21,1.6,1.6,.76)
 }
}
const marrom='#9f7149'

function especiais(i,{k,l,mover},s){
 if(i===12){
  sapato(k,azul,prata,16)
  k.j(prata,0,8,8,6,11,2);l.j(gelo,0,8,10,2,7,1)
  for(const d of lados){
   k.j(prata,d*7,11,0,3,11,5,-d*.35)
   mover([d*4,9,-4],q=>q.v([gelo,branco],[[0,0,0],[d*5,1,-9],[d*6,6,-19],[d*3,5,-27]],1.4,10),(m,t,e)=>{
    m.rotation.x=.32*S(7*t+s+d)*(e.andando?1:.1);m.scale.z=e.andando?.93+.19*C(7*t+s):.47
   },true)
  }
 }else if(i===13){
  sapato(k,verde,madeira,15)
  for(const [x,z] of volta(8,7.81))k.o(verde,x,14,z,4,4,4,0,5)
  for(let j=0;j<3;j++){
   const x=(j-1)*6
   k.j(lima,x,9,7,2.36,8,2,-x*.11)
   mover([x,14+j%2*4,8],q=>flor(q,j===1?branco:['#e52471','#ffcaca'],0,0,0,5.64),(m,t,e)=>{
    m.scale.setScalar(e.andando?.12+.88*(.5+.5*C(t*5+s*PI/2-j*.6)):.68)
   })
  }
  l.j('#ff97cd',0,5,10,2.15,4,1)
 }else if(i===14){
  k.corpo(preto,[[-9,10,12,3],[-6,10,12,3],[1,8,9,2],[7,5,6],[17,8,8]])
  k.corpo(azul,[[-8,10.5,12.5,3],[-6,10.5,12.5,3]])
  for(const x of lados){
   k.j(aco,x*5,9,6,4,10,3,-x*.35)
   l.j(gelo,x*3,-1,12,1.14,4,1,-.24*x)
  }
  for(let j=-2;j<3;j++)mover([j*3.45,13,3],q=>{
   q.j(['#040e2b','#22e0ef'],0,6,0,3.4,11,4)
   q.j(preto,0,4,3,2.79,9,2)
  },(m,t)=>{m.rotation.x=-.67+.24*S(6*t+j);m.rotation.z=-j*.27+.22*C(4*t+j);m.scale.y=.9+.21*C(6*t+j)})
  l.j(gelo,0,11,8,2.24,6,2)
 }else if(i===15){
  sapato(k,preto,roxo,18,0)
  for(const x of lados)for(let j=0;j<3;j++)k.j(j%2?preto:roxo,x*(5+j*1.5),j*5+7,0,3.2,10,4,-x*.46)
  k.j(roxo,0,8,8,6,13,3);l.j('#c187ff',0,7,11,2.3,7,.56)
  mover([0,-12,0],q=>{
   q.o(['#150720','#472178'],0,0,3,8.5,.71,15,0,10)
   q.j('#8946cd',0,0,14,5,1,10)
  },(m,t,e)=>{
   m.position.z=e.andando?15+10*S(t*5+s*PI/2+.88):3
   m.scale.x=.85+.12*S(t*5+s*PI/2)
   m.rotation.x=e.andando?-.114*S(t*5+s*PI/2):0
   m.position.y=(-11.6-(e.andando?4*Math.max(0,S(t*5+s*PI/2)):0)-m.position.z*S(m.rotation.x))/C(m.rotation.x)
  })
 }else{
  sapato(k,azul,prata,17)
  for(const d of lados){
   for(let j=-2;j<=2;j++)k.o(j%2?prata:['#668cde','#eaffff'],d*(7+2*S(j*.74)),10+4*C(j*.61),-2+j*3,2.6,9,2.4,-d*.36,5)
   k.o(branco,d*9,9,4,3.31)
  }
  for(let j=-2;j<=2;j++)k.j(j%2?prata:['#6096f2','#ddffff'],j*2.25,7,10,2.35,7-Math.abs(j),1.9,-j*.32)
  l.o('#b0ffff',0,3,12,2.6,2.6,2.4,0,5)
  mover([0,-7,-6],q=>{
   q.v(['#135dd8','#67fbff'],[[-9,0,2],[-9,5,-3],[0,9,-7],[9,5,-3],[9,0,2]],2.6,12,6)
   for(let j=-2;j<=2;j++)q.o(branco,j*4,10-j*j*1.34,-5,2.7,2.6,2.58,0,5)
  },(m,t,e)=>{
   const u=(t*5/tau+(s+1)*.25)%1
   m.scale.setScalar(e.andando?.04+S(u*PI):.44)
   m.position.z=e.andando?-6-u*10:-7
   m.rotation.x=-.86*u*Number(e.andando)
  })
 }
}
function desenhar(i,{parte,efeito,anim,estado}){
 for(const s of lados){
  const p=parte(s>0?'Direita':'Esquerda',s*13)
  p.pai.scale.x=s
  if(i<12)comuns(i,p.k,p.l)
  else{
   especiais(i,p,s)
   anim.push(t=>{
    const a=5*t+s*PI/2,b=estado.andando?1:0
    p.pai.position.y=b*4*Math.max(0,S(a))
    p.pai.position.z=b*4*C(a)
    p.pai.rotation.x=b*.114*S(a)
   })
  }
  p.fechar()
 }
 if(i<12)return
 efeito([[branco,gelo],['#ff87bb',lima],[gelo,branco],['#ad68f9','#44076e'],[branco,gelo]][i-12],(u,a,s,j,t,e)=>{
  const x=s*13
  if(i===12)return [x+6*S(a),10+6*C(a),-5-u*25,e.andando?.76:0,2*Number(e.andando)]
  if(i===13)return [x+10*S(a),18-21*u,10*C(a),1,1.91]
  if(i===14)return [x+7*C(a),14+15*u,-7*u,.78,3.44]
  if(i===15)return [x+6*C(a),-11+3*u,14+10*S(5*t+s*PI/2+.88),.68,1.7]
  return [x+10*C(a),-5+15*S(u*PI),-10-13*u,1.1,1.6]
 })
}

export const {lista,montar,vitrine}=colecao('botas','relicBota',dados,desenhar,[0,.58,0,.58,3.3])
