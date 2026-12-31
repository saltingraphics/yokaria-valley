// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Proporções independentes para altura da bacia, tórax, ombros, cabeça e membros.
import {aprofundar} from './fauna-oficios.js'
import * as T from 'three'
import {oficina} from './fauna-formas.js'
import {acabamentos} from './fauna-adornos.js'
import {cranio} from './fauna-rostos.js'
import {ferramenta} from './fauna-armas.js'
import {movimento} from './fauna-passo.js'
const tipos={
 duende:[.46,.38,.29,1.06,.115],soldado:[.79,.57,.337,.91,.123],leve:[.86,.532,.284,.87,.101],
 brigao:[.616,.59,.435,.97,.148],mago:[.745,.61,.302,.9,.116],fadinha:[.686,.479,.25,1,.085],
 bruto:[.627,.65,.527,1.09,.186],tita:[.809,.774,.564,1.064,.194],golem:[.615,.72,.582,1.085,.21],
 espectro:[.84,.553,.358,.944,.119],asa:[.858,.39,.33,1.103,.116],vespa:[.873,.368,.26,.946,.083],
 fera:[.56,.451,.297,.947,.112],dragao:[.68,.488,.373,.97,.138],touro:[.705,.491,.41,1,.148],
 cervo:[.834,.408,.254,.83,.089],aranha:[.493,.304,.37,.847,.084],caranguejo:[.426,.303,.448,.84,.103],
 escorpiao:[.39,.26,.339,.762,.084],besouro:[.386,.275,.402,.7,.085],
 verme:[.288,.32,.42,1.05,.135],serpente:[.182,.396,.322,.976,.103]
}
export function criatura(D,molde){
 const g=new T.Group(),F=oficina(g,molde),{osso:j,oval:o,bloco:b,ponta:p,haste:h,gema:m,anel:r,folha:f}=F
 const {corpo:B,rosto:R,arma:W,manto:M,id}=D,[a,c,l]=D.cores,L='!'+l,G='#ffcd72',I='#ffedbd',K='#1d192c',S='#edf4ff'
 const [altura,t,w,sk,e]=tipos[B],quad=['fera','dragao','touro','cervo'].includes(B),bug=['aranha','escorpiao','caranguejo','besouro'].includes(B)
 const ar=['asa','espectro','vespa','fadinha'].includes(B),serp=['serpente','verme'].includes(B),bip=!quad&&!bug&&!serp&&!['asa','vespa'].includes(B)
 const raiz=j(g,'Base'),base=j(raiz,'Centro de massa'),hip=j(base,'Quadril',0,altura),ch=j(hip,'Tórax',0,bip?t*.41:.048,0)
 const A={raiz,base,hip,ch,altura,t,w,e,quad,bug,ar,serp,bip,pernas:[],asas:[],bracos:[],cauda:[],tecido:[],coluna:[]}
 const lados=[-1,1],lado=s=>s>0?' E':' D',larg=quad?.85:bug?.582:.24
 let neck
 if(bip){
  const fac=B==='golem',d=w*.72
  h(hip,a,[[0,-.074,0,w*.56,d*.97],[0,.085,0,w*.682,d],[0,t*.538,0,w*.62,d]],fac?7:14,fac)
  h(ch,a,[[0,-t*.252,0,w*.61,d],[0,t*.144,.016,w*.896,d*1.16],[0,t*.376,0,w*1.018,d*1.25],[0,t*.553,0,w*.648,d*.853]],fac?7:16,fac)
  for(const s of lados){
   h(ch,c,[[s*w*.348,-t*.08,d*.923,.049,.041],[s*w*.463,.228*t,d*.928,w*.467,.108],[s*w*.55,t*.437,d*.603,w*.39,.079]],7,true)
   p(ch,G,[0,.021,d+.038],[s*w*.807,t*.358,d*.83+.03],.018,.03)
  }
  m(ch,G,0,t*.209,d*1.24,.105,.142,.054);m(ch,L,0,t*.209,d*1.24+.042,.059,.09,.026)
  h(hip,K,[[0,0,0,w*.719,d*1.076],[0,.111,0,w*.704,d*1.112]])
  b(hip,G,0,.052,d*1.105,.135,.09,.034)
  if(['mago','espectro','fadinha'].includes(B)){
   const y=B==='espectro'?-.656:-.335
   h(hip,c,[[0,y,0,w*1.37,.332],[0,-.148,0,w,.247],[0,.059,0,w*.764,.206]],14,true)
   for(let k=0;k<10;k++){const x=Math.sin(.6283*k),z=Math.cos(.6283*k);p(hip,G,[x*w*.72,.055,z*.213],[x*w*1.38,y,z*.334],.009,.019)}
   if(B==='espectro')for(let i=0;i<4;i++)r(hip,i%2?L:a,0,-.73-.038*i,0,.294-.068*i,.028,1.57)
  }
  neck=j(ch,'Pescoço',0,t*.531,0);p(neck,K,[0,-.098,0],[0,.137,0],.124,.117)
 }else if(serp){
  for(let i=0;i<3;i++)r(hip,i%2?a:c,0,-altura+.115+.113*i,0,.5-.108*i,.125,1.57)
  neck=ch
  for(let i=0;i<7;i++){
   const q=j(neck,'Vértebra '+(i+1),0,i?.147:0,i<4?-.063:.066),d=B==='verme'?.312:.171
   o(q,i%2?a:c,0,.056,0,d,.173,d)
   o(q,I,0,.072,d*.862,d*.656,.08,d*.218)
   if(B==='verme')for(const s of lados)p(q,I,[s*.235,.061,0],[s*.538,.131,-.166],.079)
   A.coluna.push(q);neck=q
  }
 }else{
  o(ch,a,0,0,0,w*1.126,t,larg*.806)
  o(ch,c,0,-.043,larg*.44,w*1.119,t*1.03,larg*.507)
  if(bug||B==='vespa'){
   const big=B==='aranha'||B==='vespa',len=big?.533:.406
   o(ch,c,0,.071,-.313,w*1.264,t*1.23,len)
   for(const s of lados){
    o(ch,a,s*w*.553,.171,-.322,w*.719,t*.924,len*1.02,-.186*s)
    for(let k=0;k<3;k++)m(ch,L,s*w*(.48+k*.147),t*1.255-.038*k,-.34+.16*k,.04,.038,.075)
   }
   if(B==='vespa')p(ch,K,[0,.038,-.692],[0,.048,-1.285],.113)
  }
  if(quad){
   o(ch,a,0,0,-.469,w*1.108,t*.872,.398)
   h(ch,I,[[0,-t*.657,.573,.088],[0,0,.673,w*.617,.121],[0,t*.354,.574,w*.804,.128]])
   for(let x=-1;x<=1;x++)m(ch,G,.097*x,.043,.806,.046,.138,.033)
  }
  const y=B==='cervo'?.695:quad?.292:bug?.038:.316
  neck=j(ch,'Pescoço',0,y,quad?.596:bug?.368:.108)
  if(quad)p(ch,a,[0,.025,.403],[0,y+.117,.636],w*.792,w*.504)
 }
 const H=j(neck,'Cabeça',0,serp?.262:bip?.299:.082,quad||bug?.204:.044)
 H.scale.setScalar(sk);A.head=H;A.neck=neck
 cranio(F,H,D,A)
 // Pernas em cadeia de duas juntas, com uma ponta independente.
 if(!serp&&B!=='espectro')for(const s of lados){
  const n=bug?(B==='besouro'?3:4):quad?2:1
  for(let i=0;i<n;i++){
   const x=s*w*(bip?.494:bug?.76:.818),z=bug?.265-.216*i:quad?.493-i*.971:0
   const sufixo=lado(s)+(n>1?' '+(i+1):''),l1=bug?.526:altura*.526,l2=bug?.65:altura*.502
   const u=j(hip,'Coxa'+sufixo,x,0,z),v=j(u,'Joelho'+sufixo,0,-l1),q=j(v,'Pé'+sufixo,0,-l2)
   const sole=bug?.026:e*.733
   A.pernas.push({u,v,q,l1,l2,x,z,i,s,n,sole})
   if(bug){
    h(u,a,[[0,.038,0,e],[0,-l1*.646,0,e*.67],[0,-l1,0,e*.96]],7,true)
    o(v,c,0,0,0,e*1.054);m(v,L,0,0,e*.921,.041,.053,.021)
    h(v,K,[[0,0,0,e*.89],[0,-l2*.268,0,e*.914],[0,-l2,0,.014]],7,true)
    p(q,c,[0,.047,0],[0,-.024,.076],.036)
   }else{
    const duro=B==='golem'
    h(u,bip?K:a,[[0,.026,0,e*1.096],[0,-l1*.341,.01,e*1.208],[0,-l1,0,e*.781]],duro?6:11,duro)
    o(v,a,0,0,0,e*.872)
    h(v,c,[[0,-.019,0,e*.934],[0,-l2*.342,0,e*1.008],[0,-l2,0,e*.66]],8,duro)
    if(bip){m(v,G,0,0,e*.843,e*.77,e*.92,e*.285);p(v,G,[0,-l2*.29,0],[0,-l2*.38,0],e*1.043,e*1.018)}
    o(q,K,0,0,e*.391,e*1.019,sole,e*1.438)
    if(quad||ar||D.c==='feras')for(let k=-1;k<=1;k++)p(q,I,[k*e*.479,0,e*1.239],[k*e*.609,-sole*.635,e*2.167],.031)
    else o(q,a,0,.014,e*1.098,e*.914,sole*.841,e*.956)
   }
  }
 }
 if(bip||W==='pinça')for(const s of lados){
  const x=s*w*(bug?1:.969),len=bug?.203:t*.516
  const u=j(ch,'Ombro'+lado(s),x,bug?.067:t*.324,bug?.265:0)
  const v=j(u,'Cotovelo'+lado(s),0,-len),q=j(v,'Punho'+lado(s),0,-len*.93)
  const P=j(q,'Empunhadura'+lado(s),0,-.038,.069)
  A.bracos.push({s,u,v,q,P})
  o(u,a,0,-len*.308,0,e*.904,len*.758,e*.942)
  o(u,c,0,0,0,e*1.38,e*1.182,e*1.385)
  p(u,G,[0,-e*.426,0],[0,-e*.208,0],e*1.346,e*1.39,12)
  if(['bruto','tita','golem','brigao'].includes(B))for(let k=0;k<3;k++)p(u,k%2?G:I,[s*e*.58,0,.117*(k-1)],[s*e*2.11,.238,.195*(k-1)],.082)
  o(v,K,0,0,0,e*.817)
  h(v,a,[[0,0,0,e*.812],[0,-len*.556,0,e*1.08],[0,-len*.968,0,e*.63]],9,true)
  p(v,G,[0,-len*.686,0],[0,-len*.791,0],e*.981,e*.931)
  o(q,K,0,0,0,e*.91,e*1.095,e*.927)
  for(let k=-1;k<=1;k++)o(q,c,s*e*.559,.052*k,.04,.059,.035,.078)
  ferramenta(F,D,P,s)
 }
 // Asas, bandeiras e ornamentos regionais.
 const wings=id==='vesuvia'||['morcego','borboleta','libélula','penas'].includes(M)||B==='vespa'||B==='asa'
 if(wings)for(const s of lados){
  const u=j(ch,'Asa'+lado(s),s*w*.63,bip?t*.249:.176,-.133)
  const v=j(u,'Ponta da asa'+lado(s),s*.445,.406,-.107)
  A.asas.push({u,v,s})
  p(u,G,[0,0,0],[s*.445,.406,-.107],.061,.042)
  if(M==='morcego'||id==='vesuvia'){
   for(let k=0;k<5;k++){
    const x=.834-.228*k,y=.286-k*.212
    f(v,c,-s*.104,-.083,0,x*s,y-.322,-.114,.17)
    p(v,a,[-s*.079,-.033,.019],[s*(x+.061),y-.38,-.091],.044,.01)
   }
   p(v,I,[0,0,0],[s*.063,.214,.036],.077)
   f(u,c,0,-.169,0,.449*s,.499,-.106,.222)
  }else if(M==='borboleta'||M==='libélula'||B==='vespa'){
   const lib=M!=='borboleta'
   for(const k of [-1,1]){
    const d=k===1?.824:.592
    for(const [i,col] of [a,c,L].entries()){
     const len=d*(1-i*.173)
     o(v,col,(d*.51-.08)*s,k*.324-.166,i*.044,len,lib?.142-i*.029:.354-i*.071,.052,.579*s*k)
    }
    o(v,a,d*.87*s,k*.496-.158,.129,.093,.121,.028)
   }
  }else for(let k=0;k<8;k++){
   f(v,k%2?c:a,-s*.098,-k*.036,0,s*(1.12-k*.15),.284-k*.133,-.21,.126)
   f(u,k%2?G:a,s*.038,.16,0,s*(.817-k*.088),.428-k*.102,-.143,.103)
  }
 }
 if(M==='sol'||M==='torre'||M==='bandeira'||M==='vulcão'||M==='chaminé'||M==='carga'){
  if(M==='sol'){
   r(ch,G,0,.485,-.364,.614,.038);r(ch,L,0,.485,-.364,.53,.012)
   for(let i=0;i<14;i++)m(ch,G,Math.sin(i*.4488)*.627,.485+Math.cos(i*.4488)*.627,-.364,.049,.162,.053,-i*.4488)
  }else for(const s of lados){
   const x=s*w*.694
   if(M==='bandeira'){
    p(ch,G,[x,0,-.225],[x,.896,-.256],.027,.022)
    const q=j(ch,'Estandarte'+lado(s),x,.832,-.254)
    b(q,c,s*.162,-.234,0,.324,.472,.024);m(q,G,s*.162,-.215,.018,.089,.142,.031)
    A.tecido.push(q)
   }else if(M==='carga'){
    b(ch,a,x,.445,-.22,.305,.39,.49);b(ch,G,x,.438,-.22,.073,.413,.526);o(ch,c,x,.735,-.216,.174,.197,.258)
   }else{
    const y=M==='torre'?.87:M==='chaminé'?.65:.773
    h(ch,a,[[x,0,-.216,.187],[x*1.322,y-.125,-.303,.137],[x*1.322,y,-.303,.172]],M==='torre'?4:9,true)
    r(ch,G,x*1.322,y,-.303,.151,.023,1.571);o(ch,L,x*1.322,y,-.303,.13,.045,.13)
    if(M==='torre')p(ch,c,[x*1.322,y,-.303],[x*1.322,y+.327,-.303],.186,.003,4)
    else f(ch,L,x*1.322,y,-.303,s*.078,.246,.061,.075)
   }
  }
 }
 if(M==='copa'||M==='pedra'||M==='cristal'||M==='fogo'||M==='osso'||M==='vulcão'){
  for(let k=-3;k<4;k++){
   const x=.228*k,z=-.282-.14*Math.cos(k),y=bug?.245:bip?t*.436:t*.623
   if(M==='copa')o(ch,k%2?c:'#8bbe36',x,y+.374-.032*k*k,z,.347,.32,.364)
   else if(M==='osso')p(ch,I,[x*.432,y*.372,z],[x*.944,y+.225,z-.132],.087)
   else m(ch,M==='fogo'?L:k%2?c:a,x*.69,y+.104,z,.167,.202+Math.cos(k*4)*.128,.152,-k*.206)
  }
 }
 if(M==='corrente')for(let i=0;i<13;i++)r(ch,G,(i-6)*.062,.215+.004*(i-6)**2,w*.835+.089,.049,.011,0,i%2?1.004:0)
 if(M==='lenço'||['soldado','mago','leve'].includes(B)){
  o(ch,c,0,t*.511,0,w,.103,.251)
  for(const s of lados){
   const q=j(ch,'Faixa'+lado(s),s*.095,t*.453,-.185)
   f(q,s>0?c:a,0,0,0,s*.165,-t*.875,-.291,.114)
   A.tecido.push(q)
  }
 }
 if(quad||B==='escorpiao'||M==='rabo'||D.c==='feras'&&B!=='golem'&&!wings){
  const sc=B==='escorpiao',N=sc?10:8,th=R==='raposa'||R==='lobo'?.109:.059,len=sc?.161:.129
  let q=ch
  for(let i=0;i<N;i++){
   q=j(q,'Cauda '+(i+1),0,i?0:bip?-.163:.036,i?-len:quad?-.698:bug?-.528:-.137)
   A.cauda.push(q);o(q,i===N-1?I:i%3===0?c:a,0,0,-len*.534,sc?.098:th,sc?.098:th,len*.789)
  }
  if(sc){o(q,L,0,0,-.124,.136,.103,.133);p(q,K,[0,0,-.131],[0,-.162,-.424],.115)}
 }
 acabamentos(D,A,F)
 aprofundar(D,A,F)
 F.fim()
 const box=new T.Box3()
 const anim=movimento(D,A,g,F)
 anim.tick(0,{v:0})
 if(!molde.pronto)box.setFromObject(base,true)
 const escala=molde.escala??(molde.escala=D.h/box.max.y)
 raiz.scale.setScalar(escala);A.escala=escala
 const anda=anim.clipes[1]
 if(!ar&&!serp)anda.v=+(Math.min(anda.v,altura*(bug?1.716:1.748)*escala*4/anda.d)).toFixed(4)
 anim.distancia=7.106*escala
 anim.evasao=(D.evasao==='tonel'?11.8:ar||wings?8.42:6.64)*escala
 return {g,A,anim,F}
}
