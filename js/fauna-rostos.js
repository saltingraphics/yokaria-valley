// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Crânios, máscaras, mandíbulas e coroas.
export function cranio(F,H,D,A){
 const {oval:o,bloco:b,anel:r,gema:g,haste:h,ponta:p,folha:f,osso}=F
 const {rosto:R,manto:M}=D,[a,c,l]=D.cores,L='!'+l,K='#18142a',I='#ffedbd',G='#ffcd72',S='#edf4ff'
 const lados=[-1,1],hum=R==='humano',elm=R==='elmo',fada=R==='fada',peixe=R==='inseto',ave=['ave','coruja'].includes(R)
 const pele=hum?['#b86d48','#f6b787','#e69a73'][D.n.length%3]:fada?'#fac19b':R==='caveira'?I:R==='mascara'?'#ebdfd4':elm?K:a
 const J=osso(H,'Mandíbula',0,-.103,.096)
 A.boca=J
 if(R==='verme'){
  o(H,K,0,0,0,.435,.402,.247);r(H,c,0,0,.18,.367,.085);r(H,L,0,0,.245,.235,.013)
  for(let i=0;i<20;i++){
   const x=Math.sin(i*.31416),y=Math.cos(i*.31416)
   p(H,I,[x*.343,y*.343,.217],[x*.16,y*.16,.295],.058)
   if(i%2)p(J,c,[x*.4,y*.4+.1,0],[x*.64,y*.64+.1,.3],.098)
  }
  return
 }
 o(H,pele,0,.01,0,.32,.304,.276)
 if(hum||fada){
  o(H,K,0,.115,-.062,.341,.272,.276)
  for(let i=-3;i<=3;i++)f(H,i%2?a:K,i*.061,.32,.09,.074,-.232+.024*i,.18-Math.abs(i)*.02,.077)
  o(J,'#772f3e',0,-.042,.149,.046,.009,.008)
 }
 if(elm){
  h(H,c,[[0,.04,0,.37,.324],[0,.23,0,.317,.297],[0,.325,-.03,.24,.208],[0,.41,-.06,.014]],12,true)
  h(H,a,[[0,-.28,0,.233,.261],[0,-.157,0,.338,.34],[0,-.054,0,.349,.309]],10,true)
  g(H,G,0,.119,.307,.083,.158,.056)
  for(let i=-2;i<=2;i++)b(H,K,i*.047,-.167,.334-Math.abs(i)*.012,.017,.122,.012)
 }
 const fel=['lobo','gato','raposa','doninha','chacal','urso','javali','bode','cervo','camelo','mamute'].includes(R)
 const mon=['caveira','diabo','arvore','ciclope','dragao','cobra'].includes(R)
 if(fel||mon){
  const d=R==='camelo'||R==='dragao'||R==='chacal'?.26:R==='gato'||R==='ciclope'?.115:.166
  o(J,K,0,-.064,.141,.187,.073,d)
  o(J,mon?a:c,0,-.105,.149,.178,.065,d)
  o(H,fel&&R!=='chacal'?I:pele,0,-.091,.226,.188,.08,d)
  if(fel||R==='caveira')o(H,R==='javali'?'#ed8f77':K,0,-.049,.221+d,.085,.048,.047)
  for(let j=-2;j<=2;j++)p(J,I,[.057*j,-.085,.13+d-.012*Math.abs(j)],[.059*j,j%2?-.026:.002,.14+d-.012*Math.abs(j)],.022)
 }
 if(ave){
  h(H,G,[[0,-.02,.221,.102],[0,-.057,.36,.073],[0,-.163,.414,.004]],7,true)
  o(J,'#b88745',0,-.034,.195,.08,.046,.085)
 }
 if(R==='mamute')h(H,a,[[0,0,.287,.125],[0,-.2,.473,.088],[0,-.46,.55,.071],[0,-.504,.692,.053],[0,-.43,.732,.051]])
 if(R==='arvore'||R==='mascara')g(H,G,0,.175,.253,.055,.097,.04)
 if(R==='ciclope'){r(H,K,0,0,.232,.154,.047);o(H,L,0,0,.252,.141,.141,.057);o(H,K,0,0,.305,.03,.107,.01)}
 for(const s of lados){
  if(R!=='ciclope'){
   const x=peixe?.206:.137,z=peixe?.178:.237,w=peixe?.128:ave?.113:.092,y=peixe?.028:.003
   const angle=s*(fada?.07:peixe?.43:.246)
   o(H,K,x*s,y,z,w+.026,peixe?.155:ave||fada?.117:.07,.051,angle)
   o(H,hum||fada?S:L,x*s,y-.011,z+.025,w,peixe?.119:ave||fada?.094:.047,.038,angle)
   if(fel||ave||hum||fada||R==='cobra')o(H,K,x*s,y-.011,z+.059,hum||fada?.041:.016,ave||fada?.067:.039,.015)
   o(H,'!#ffffff',x*s-.015,y+.009,z+.073,.012)
   if(!peixe)o(H,elm?G:K,s*.153,.077,.263,.134,.027,.027,s*.31)
  }
  if(peixe){
   o(H,L,.085*s,.159,.235,.034)
   h(J,a,[[s*.19,0,.032,.083],[s*.267,-.134,.187,.089],[s*.212,-.166,.317,.053],[s*.081,-.114,.414,.003]],7,true)
   p(J,I,[s*.217,-.16,.307],[s*.118,-.126,.284],.026)
  }
  if(fel){
   if(['urso','mamute','doninha'].includes(R)){
    const w=R==='mamute'?.241:.114
    o(H,a,.27*s,.178,0,w,w,.077);o(H,c,.27*s,.178,.048,w*.72,w*.72,.045)
   }else{
    const y=R==='lebre'?.874:R==='chacal'?.664:R==='raposa'?.544:.405
    for(const [col,z,w] of [[a,0,.138],[c,.079,.084]])h(H,col,[[s*.181,.14,z,w*.6],[s*.288,.241,z,w,w*.65],[s*(R==='lebre'?.354:.422),y,z-.049,.004]],8)
   }
   for(let i=0;i<3;i++)f(H,i===0?c:a,s*.234,.035-.08*i,.202,s*(.24-.025*i),-.103-i*.044,-.082,.081)
  }
  if(R==='lebre')for(const [col,z,w] of [[a,0,.14],[c,.076,.091]])h(H,col,[[s*.137,.172,z,.057],[s*.219,.57,z,w,w*.55],[s*.285,.94,z-.08,.011]])
  if(R==='bode')h(H,G,[[s*.224,.186,0,.113],[s*.418,.327,0,.129],[s*.572,.178,0,.106],[s*.534,-.054,.052,.068],[s*.384,-.087,.12,.003]],9,true)
  if(['diabo','dragao','arvore'].includes(R)){
   h(H,R==='diabo'?I:c,[[s*.19,.169,0,.134],[s*.388,.315,-.068,.108],[s*.429,.507,-.091,.06],[s*.347,.681,-.012,.001]],9,true)
   o(H,G,s*.293,.24,-.03,.134,.044,.145,-s*.68)
   p(H,c,[s*.258,0,0],[s*.57,-.218,-.115],.124)
  }
  if(['mamute','javali','diabo'].includes(R)){
   const a=R==='mamute'?1.86:1
   h(J,I,[[s*.146,-.097,.112,.068],[s*.247,-.044,.186*a,.056],[s*.258*a,.136*a,.249*a,.001]])
  }
  if(M==='galhos'||R==='cervo'){
   h(H,'#784933',[[s*.161,.19,0,.074],[s*.315,.46,0,.05],[s*.578,.599,-.08,.048],[s*.696,.911,0,.003]])
   for(let i=0;i<3;i++)p(H,i===2?G:'#784933',[s*(.32+.122*i),.465+.067*i,-.03],[s*(.25+.183*i),.804+.088*i,0],.041)
  }
  if(ave)for(let j=0;j<3;j++)f(H,j===0?c:a,s*.12,.16-j*.115,.075,s*(.4-.03*j),.22-j*.151,-.18,.109)
  if(M==='antena'||R==='fada'||M==='borboleta'){
   h(H,G,[[s*.094,.23,0,.026],[s*.175,.452,0,.018],[s*.307,.527,0,.007]])
   o(H,L,s*.307,.527,0,.041)
  }
  if(M==='capelo')for(let i=0;i<6;i++)f(H,i%2?G:c,s*.09,-.29,-.205,s*(.63-i*.043),.2+i*.127,.014,.142)
  if(M==='capuz'||M==='lenço'||M==='turbante'){
   o(H,c,s*.29,0,0,.086,.263,.265)
   if(M==='capuz')o(H,G,s*.263,-.149,.148,.032)
  }
 }
 if(M==='capuz')h(H,a,[[0,.118,0,.371,.329],[0,.286,0,.307,.29],[0,.437,-.227,.144],[0,.293,-.564,.005]])
 if(M==='turbante'){for(let i=0;i<4;i++)o(H,i%2?I:c,0,.181+i*.059,-.021,.412-i*.02,.094,.389-i*.02,i%2?.135:-.13);g(H,G,0,.217,.381,.077,.128,.067)}
 if(M==='pluma')for(let i=-1;i<2;i++)f(H,i?c:I,0,.304,-.012,i*.109,.348,-.493,.1)
 if(M==='broto'||M==='copa')for(let j=-2;j<=2;j++)f(H,j%2?'#b0dc59':c,0,.222,0,j*.174,.415-.055*Math.abs(j),-.242,.127)
 if(M==='juba'||M==='peles')for(let j=0;j<17;j++){
  const x=Math.sin(j*6.283/17),y=Math.cos(j*6.283/17)
  f(H,j%2?c:G,x*.207,y*.207,-.1,x*.309,y*.338-.068,-.093,.11)
 }
 if(M==='rosa'||M==='cogumelo'){
  for(let j=0;j<10;j++){
   const x=Math.sin(j*.6283),z=Math.cos(j*.6283)
   if(M==='rosa')o(H,j%2?c:'#fe7896',x*.344,z*.336,-.11,.145,.29,.096,-j*.6283)
   else o(H,I,x*.39,.346,z*.39,.066,.051,.062)
  }
  if(M==='cogumelo'){o(H,c,0,.255,0,.573,.284,.575);o(H,I,0,.16,0,.552,.126,.544)}
 }
}
