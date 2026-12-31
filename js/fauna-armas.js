// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Arsenal articulado, um eixo na empunhadura. Armas de ataque à distância apontam para +Z.
export function ferramenta(F,D,P,s){
 const {oval:o,bloco:b,anel:r,gema:g,haste:h,ponta:p,folha:f}=F
 const [a,c,l]=D.cores,L='!'+l,G='#ffcd72',K='#21192b',I='#ffedbd',S='#edf4ff',A=D.arma
 if(A==='punho'||A==='manopla'||A==='garra'||A==='pinça'){
  o(P,c,0,0,0,.184,.219,.195)
  if(A==='pinça'){
   for(const j of [-1,1])h(P,a,[[.108*j,0,.039,.106],[.186*j,.033,.193,.104],[.07*j,.082,.428,.002]],7,true)
  }else for(let j=-1;j<=1;j++){
   g(P,G,j*.085,.035,.187,.05,.077,.044)
   if(A==='garra')h(P,I,[[j*.085,.052,.17,.04],[j*.1,.129,.351,.036],[j*.099,.068,.573,.001]])
  }
  r(P,G,0,.126,0,.17,.028,Math.PI/2);return
 }
 if(A==='escudo'&&s<0||A!=='adagas'&&s>0&&A!=='escudo')return
 if(A==='escudo'){
  for(const [C,w,z] of [[G,.43,.104],[a,.385,.141]])h(P,C,[[0,-.571,z,.015],[0,-.337,z,w,.065],[0,.336,z,w,.065],[0,.469,z,w*.62,.06]],8,true)
  r(P,G,0,0,.207,.211,.029);g(P,L,0,0,.222,.097,.274,.056)
  for(const j of [-1,1])g(P,G,.317*j,.238,.194,.035,.041,.033)
  return
 }
 if(A==='cogumelo'){
  o(P,I,0,.104,.162,.073,.149,.073);o(P,c,0,.243,.162,.177,.103,.177)
  for(const j of [-1,1])o(P,I,j*.081,.268,.309,.029)
  return
 }
 if(A==='bomba'){o(P,K,0,.155,.074,.235);r(P,G,0,.15,.075,.235,.023,1.57);p(P,G,[0,.345,.075],[.042,.494,.075],.032,.028);g(P,L,.042,.511,.075,.048,.109,.042);return}
 if(A==='canhão'||A==='besta'){
  const w=A==='canhão'?.216:.07
  p(P,K,[0,0,-.18],[0,0,.612],w*.85,w,14)
  for(const z of [-.102,.159,.57])r(P,G,0,0,z,w,.031)
  o(P,L,0,0,.614,w*.63,w*.63,.014)
  if(A==='besta')for(const j of [-1,1]){
   h(P,c,[[0,0,.461,.064],[j*.295,0,.447,.056],[j*.52,0,.206,.009]])
   p(P,I,[j*.52,0,.206],[0,0,-.06],.006,.006)
  }
  return
 }
 if(A==='leque'||A==='folha'){
  for(let i=-3;i<=3;i++){
   const x=Math.sin(i*.296),y=Math.cos(i*.296)
   f(P,i%2?c:G,0,0,.043,x*.53,y*.53,.02,.111)
   p(P,G,[0,0,.105],[x*.418,y*.418,.096],.007,.011)
  }return
 }
 if(A==='livro'){
  b(P,I,0,.082,.101,.337,.425,.124);b(P,a,0,.082,.17,.367,.449,.023)
  for(const j of [-1,1])b(P,G,0,.08+j*.16,.19,.351,.035,.021)
  g(P,L,0,.082,.189,.087,.147,.041);return
 }
 if(A==='funda'){
  for(const j of [-1,1]){
   p(P,'#814937',[0,-.067,0],[j*.193,.352,.074],.047,.023)
   p(P,I,[j*.193,.352,.074],[0,.312,-.222],.012,.012)
  }o(P,c,0,.312,-.222,.092);return
 }
 const curta=['espada','sabre','florete','cutelo','adagas'].includes(A),y=curta?.193:.61
 p(P,K,[0,curta?-.16:-.37,0],[0,y,0],.039,.039)
 for(let i=0;i<4;i++)p(P,G,[0,y-.035-i*.089,0],[0,y-.014-i*.089,0],.047,.047)
 g(P,G,0,curta?-.17:-.388,0,.061,.079,.061)
 if(curta){
  const w=({adagas:.067,sabre:.094,espada:.127,florete:.044,cutelo:.169})[A],d=A==='adagas'?.503:A==='cutelo'?.646:1.046
  const bend=A==='sabre'?-.26:A==='cutelo'?.102:0
  b(P,G,0,y,0,.389,.056,.093);g(P,L,0,y,.064,.054,.079,.037)
  h(P,S,[[0,y,0,w,.037],[0,y+d*.64,0,w,.046],[bend*.56,y+d*.815,0,w*(A==='cutelo'?1.37:.664),.036],[bend,y+d,0,.002]],4,true)
  p(P,L,[0,y+.068,.036],[bend*.3,y+d*.778,.036],.017,.002)
  if(A==='florete')r(P,G,-.069,.055,0,.138,.018)
 }else if(A==='martelo'||A==='totem'){
  b(P,a,0,y,.015,.69,.313,.314)
  for(const j of [-1,1]){b(P,G,.257*j,y,.015,.064,.357,.368);b(P,K,.35*j,y,.015,.132,.352,.346)}
  g(P,L,0,y,.191,.113,.145,.047)
  if(A==='totem')for(let j=-1;j<=1;j++)g(P,I,j*.169,y+.196,0,.104,.263,.135)
 }else if(A==='sino'){
  h(P,G,[[0,y-.253,0,.316],[0,y-.161,0,.232],[0,y+.164,0,.172],[0,y+.23,0,.005]],16)
  r(P,K,0,y-.13,0,.218,.023,1.571);o(P,L,0,y-.282,0,.061)
 }else if(['cetro','cajado'].includes(A)){
  r(P,G,0,y+.123,0,.202,.034);g(P,L,0,y+.123,0,.094,.171,.094)
  for(const j of [-1,1])f(P,c,.069*j,y,0,.235*j,.405,0,.064)
 }else if(A==='machado'||A==='foice'){
  for(const j of A==='foice'?[-1]:[-1,1]){
   h(P,S,[[0,y,0,.112,.052],[.221*j,y+.102,0,.162,.046],[j*.369,y+.037,0,.185,.04],[j*(A==='foice'?.727:.447),y-(A==='foice'?.44:.188),0,.005]],6,true)
   g(P,L,j*.195,y+.096,.051,.086,.062,.023)
  }
 }else{
  g(P,S,0,y+.16,0,.103,.302,.079)
  if(A==='tridente')for(const j of [-1,1])h(P,G,[[0,y,0,.055],[j*.184,y+.089,0,.04],[j*.212,y+.388,0,.002]],6,true)
 }
}
