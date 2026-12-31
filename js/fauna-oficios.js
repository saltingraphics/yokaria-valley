// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Esculturas de cada espécie. Coordenadas locais para acompanhar a articulação real.
export function aprofundar(D,A,F){
 const {osso:j,oval:o,anel:r,bloco:b,gema:m,ponta:p,haste:h,folha:f}=F
 const {w,t,e,head:H,ch:C,hip:Q}=A,[a,c,l]=D.cores,L='!'+l,G='#ffcd72',I='#ffedbd',K='#171427',S='#edf4ff',B='#b88745'
 const {sin,cos,PI}=Math,par=fn=>[-1,1].forEach(fn)
 A.detalhes=[]
 function novo(parent,n,x,y,z,modo,s=1){
  const obj=j(parent,n,x,y,z);obj.userData.altura=y
  A.detalhes.push({obj,modo,s,base:obj.rotation.clone()});return obj
 }
 function leque(q,s,n,d,col,dy=.46,sz=.11){
  for(let i=0;i<n;i++){
   const k=i/(n-1),x=s*(d-.24*k),y=dy-k*.74,z=-.188*k
   f(q,i%2?col:c,0,0,0,x,y,z,sz)
   p(q,i%2?G:L,[0,0,.048],[x*.88,y*.88,z+.053],.014,.002,5)
  }
 }
 function medalha(q,x,y,z,d,col=L,n=8){
  o(q,K,x,y,z,d,d,d*.26);r(q,G,x,y,z+.011,d,.018)
  for(let i=0;i<n;i++){const u=i*2*PI/n
   m(q,i%2?B:G,x+sin(u)*d*.71,y+cos(u)*d*.71,z+.029,d*.17,d*.33,.021,-u)}
  m(q,col,x,y,z+.052,d*.48,d*.58,.04)
 }
 function joia(q,x,y,z,d=.1){
  m(q,G,x,y,z,d*.71,d,.034);m(q,L,x,y,z+.023,d*.41,d*.77,.031)
 }
 function cordao(q,s,x,y,z,k,col=G){
  const u=novo(q,'Pingente '+s,x,y,z,'pende',s)
  for(let i=0;i<k;i++)r(u,col,0,-.054*i,0,.035,.009,0,i%2?.958:0)
  joia(u,0,-.054*k-.04,0,.082)
 }
 function flor(q,x,y,z,d,col){
  for(let i=0;i<7;i++){let u=i*PI*2/7;o(q,i%2?col:c,x+d*.62*sin(u),y+d*.62*cos(u),z,d*.302,d*.57,d*.228,-u)}
  o(q,G,x,y,z+d*.147,d*.372);o(q,L,x,y,z+d*.412,d*.183)
 }
 function dente(q,s,x,y,z,d,col=I){
  h(q,col,[[x,y,z,d*.28],[x+s*d*.34,y+d*.11,z+d*.54,d*.209],[x+s*d*.49,y+d*.46,z+d*.736,d*.141],[x+s*d*.428,y+d,z+d*.742,.001]],10)
  p(q,G,[x,y,z],[x+d*.116*s,y+d*.031,z+d*.165],d*.308,d*.274)
 }
 function torre(q,s,d,col){
  h(q,col,[[0,0,0,.173],[0,d*.71,0,.109],[0,d,0,.152]],8,true)
  for(const y of [.12,.67,.91])r(q,G,0,d*y,0,y===.67?.117:.146,.017,1.571)
  for(let i=0;i<5;i++)p(q,i%2?G:L,[.127*sin(i*1.257),d*.93,.127*cos(i*1.257)],[.193*sin(i*1.257),d+.17,.193*cos(i*1.257)],.056)
  m(q,L,0,d,0,.096,.191,.096)
 }
 function maske(col,len=.197){
  par(s=>{
   h(H,col,[[s*.018,.091,.345,.025],[s*.139,.163,.303,.09,.048],[s*.286,.139,.182,.088,.062],[s*.334,-len,.195,.002]],6,true)
   p(H,G,[s*.023,.069,.362],[s*.256,.128,.258],.011,.017)
   m(H,L,s*.253,.159,.238,.024,.046,.023,-s*.412)
  });joia(H,0,.193,.315,.083)
 }
 function capa(n,col,len=.64){
  for(let i=0;i<n;i++){
   const k=(i/(n-1)-.5)*PI*1.49,x=sin(k)*w,z=-cos(k)*w
   const q=novo(Q,'Aba '+i,x*.623,.08,z*.668,'pende')
   const y=len*(.91+.096*cos(k*4))
   h(q,i%2?col:c,[[0,0,0,.153,.071],[x*.383,-.32*y,z*.374,.172,.056],[x*.701,-y*.857,z*.813,.139,.042],[x*.782,-y,z*.869,.007]],7,true)
   p(q,G,[0,0,-.047],[x*.769,-y*.936,z*.824-.028],.017,.009)
  }
 }
 function parCostas(nome,fn,y=t*.342,z=-.191,x=w*.722,modo='ventila'){
  par(s=>fn(novo(C,nome+' '+s,s*x,y,z,modo,s),s))
 }
 function placas(col,n=3){
  for(const {u,s} of A.bracos)for(let i=0;i<n;i++){
   const d=e*(1.496-.119*i),y=.087-.071*i
   h(u,i%2?c:col,[[s*e*.542,y-.082,0,d,d*.937],[s*e*.42,y,0,d*.966,d*.92],[s*e*.32,y+.042,0,d*.73,d*.74]],10,true)
   r(u,G,s*e*.542,y-.078,0,d*.989,.012,1.571)
   m(u,L,s*e*.61,y-.049,d*.954,.024,.035,.019)
  }
 }
 const lados=(nome,fn,y=.12,z=.035,x=.242,modo='ventila')=>par(s=>fn(novo(H,nome+' '+s,s*x,y,z,modo,s),s))
 function lata(q,x,y,z,col,d=.14){
  h(q,col,[[x,y-d,z,d*.59],[x,y-d*.58,z,d],[x,y+d*.41,z,d],[x,y+d*.89,z,d*.51],[x,y+d,z,d*.49]],10)
  for(let k of [-.64,.47,.94])r(q,G,x,y+d*k,z,d*(k>.9?.54:.982),d*.115,1.571)
  joia(q,x,y,z+d,d*.55)
 }
 let q
 switch(D.id){
  case 'fagulha':
   lados('Orelha de brasa',(q,s)=>{f(q,a,0,0,0,s*.431,.37,0,.162);f(q,L,0,0,.05,s*.329,.278,0,.068)},.065,.052,.236,'ouvido')
   medalha(C,0,.017,.502,.141);break
  case 'escoria':
   for(const {v,s} of A.bracos){q=novo(v,'Serrilha '+s,0,-.181,0,'caixa');for(let i=0;i<5;i++)p(q,I,[s*.061,-.063*i,.086],[s*.252,-.064*i,.17],.046)}
   parCostas('Geodo',(q,s)=>torre(q,s,.32,K),.221,-.279);break
  case 'pavio':
   q=novo(C,'Tonel de pólvora',0,.226,-.285,'pende');lata(q,0,0,0,'#994627',.316)
   h(q,I,[[0,.299,0,.03],[.22,.62,0,.028],[.417,.669,0,.022]])
   for(let i=0;i<7;i++)m(q,i%2?L:c,.42+.10*cos(i* .9),.67+.10*sin(i*.9),0,.026,.073,.022,i)
   maske(K);break
  case 'lacraia':
   A.coluna.forEach((u,i)=>par(s=>{const v=novo(u,'Serra '+i+' '+s,s*.231,.037,.074,'ventila',s);m(v,K,s*.203,0,0,.381,.081,.112,.267*s);m(v,L,s*.22,0,.076,.28,.022,.047,.267*s)}))
   lados('Foice',(q,s)=>dente(q,s,0,0,0,.368,c),-.17,.226);break
  case 'cauterio':
   capa(6,K,.533);placas(K);cordao(H,-1,-.276,.06,.093,6)
   for(let i=-2;i<=2;i++)b(H,B,i*.054,-.124,.327,.023,.142-.013*Math.abs(i),.032);break
  case 'fornalha':
   parCostas('Costelas',(q,s)=>{for(let k=0;k<4;k++)h(q,k%2?K:B,[[0,.24,-k*.18,.036],[s*.185,.02,-k*.18,.057],[s*.126,-.248,-k*.18,.011]],7,true)},.04,.224)
   dente(H,1,.188,-.191,.251,.352);dente(H,-1,-.188,-.191,.251,.352);break
  case 'freira':
   q=novo(C,'Astrolábio da pira',0,.493,-.402,'gira');for(let i=0;i<9;i++)joia(q,.812*cos(i*.698),.812*sin(i*.698),0,.119)
   lados('Véu',(q,s)=>{f(q,K,0,.136,0,s*.174,-.83,-.25,.212);cordao(q,s,s*.071,-.04,.106,6)})
   break
  case 'ariete':
   maske(B,.275);lados('Espiral de lava',(q,s)=>{r(q,K,.133*s,0,0,.226,.082);r(q,L,.133*s,0,.079,.221,.016);dente(q,s,.17*s,-.17,0,.426,B)},.132,.14)
   break
  case 'fundidor':
   placas('#843623');q=novo(Q,'Avental de fundição',0,.1,.401,'pende')
   h(q,K,[[0,0,0,.27,.043],[0,-.34,.101,.331,.049],[0,-.481,.145,.221,.022]])
   medalha(q,0,-.201,.131,.121);maske(B);break
  case 'vesuvia':
   for(const {v,s} of A.asas){q=novo(v,'Gadanha '+s,0,.02,0,'ventila',s);dente(q,s,.01,.014,0,.371,K);leque(q,s,5,1.17,K,.431,.093)}
   maske(K);break
  case 'cratera':
   parCostas('Fissura',(q,s)=>{for(let k=0;k<4;k++){m(q,a,s*(.26+k*.112),.383-.207*k,0,.191,.399,.208,-s*.48);m(q,L,s*(.29+k*.112),.37-.207*k,.177,.049,.208,.035,-s*.48)}},.261,0,.48,'flutua')
   medalha(C,0,.151,.634,.217);break
  case 'abaddon':
   capa(9,K,.62);placas(K)
   lados('Diadema',(q,s)=>{leque(q,s,4,.451,K,.584,.113);cordao(q,s,.112*s,0,.062,4)})
   maske(B);break
  case 'semente':
   q=novo(H,'Catavento',0,.413,.053,'gira');flor(q,0,0,0,.252,'#f8fdca')
   lados('Cotilédone',(q,s)=>f(q,'#73dc51',0,0,0,s*.312,.186,0,.146));break
  case 'libelula':
   for(const {v,s} of A.asas){q=novo(v,'Prisma '+s,s*.45,.071,.138,'ventila',s);for(let i=-1;i<=1;i++)joia(q,s*(.131*i),.091*i,0,.141)}
   
   for(let i=0;i<5;i++)o(C,i%2?c:L,0,-.071+.044*i,-.732-.13*i,.071,.071,.086);break
  case 'agarico':
   for(let i=0;i<7;i++){const k=i*.897,q=novo(H,'Colônia '+i,.374*cos(k),.375,.352*sin(k),'respira');p(q,I,[0,0,0],[0,.184,0],.035,.024);o(q,i%2?c:a,0,.182,0,.091,.068,.087);o(q,L,0,.24,0,.031)}
   flor(C,.195,.16,.246,.108,I);break
  case 'vespa':
   parCostas('Espinhos da roseira',(q,s)=>{leque(q,s,4,.543,a,.149,.097);flor(q,0,0,.127,.188,'#fa4876')},.043,.124)
   for(let i=0;i<4;i++)r(C,G,0,.058,-.621-.129*i,.238-i*.046,.019);break
  case 'sino':
   lados('Brincos de sino',(q,s)=>{cordao(q,s,.107*s,0,0,3);p(q,G,[.108*s,-.16,0],[.108*s,-.29,0],.064,.129);o(q,L,.108*s,-.311,0,.045)},.108,.088,.283,'pende')
   flor(H,-.173,.231,.205,.132,I);capa(7,'#dd8eee',.403);break
  case 'capuz':
   q=novo(Q,'Cesto de amoras',.279,.029,.142,'pende');lata(q,0,0,0,B,.153)
   for(let k=0;k<8;k++)o(q,k%2?a:'#c5408b',.115*cos(k*2.4),.137+.021*(k%3),.121*sin(k*2.4),.064)
   for(let k=0;k<4;k++)f(H,'#67b363',-.127,.24,0,-.29,.352-k*.096,-.19,.078)
   break
  case 'raiz':
   parCostas('Roca de seda',(q,s)=>{r(q,I,s*.213,0,0,.315,.028);for(let i=0;i<6;i++)p(q,L,[s*.213,0,0],[s*.213+.308*sin(i*1.047),.308*cos(i*1.047),0],.008,.008);flor(q,s*.213,0,.041,.131,'#fcf2a3')},.573,-.322)
   break
  case 'musgo':
   lados('Penacho',(q,s)=>leque(q,s,5,.444,'#7acc63',.224,.085),.062,.006,.278,'ouvido')
   parCostas('Musgo',(q,s)=>{for(let i=0;i<3;i++)flor(q,.091*s*i,.11*i,-.221*i,.099+i*.021,I)},.261,.097)
   break
  case 'orquidea':
   lados('Corola',(q,s)=>{leque(q,s,7,.812,'#f580bb',.331,.172);for(let i=0;i<4;i++){const x=s*(.271+i*.071);p(q,I,[0,0,0],[x,.47-.162*i,.138],.011,.018);o(q,L,x,.47-.162*i,.138,.047)}},0,-.071)
   break
  case 'cervo':
   lados('Gotas',(q,s)=>{for(let i=0;i<3;i++)joia(q,s*(.147*i+.051),.118*i,0,.128-.019*i)},.32,.04,.294,'flutua')
   parCostas('Espuma',(q,s)=>leque(q,s,4,.531,S,.391),.21,-.06);break
  case 'salice':
   parCostas('Ramo',(q,s)=>{h(q,a,[[0,0,0,.168],[s*.55,.24,0,.131],[s*.672,.626,0,.037]],7,true);for(let i=0;i<4;i++){o(q,i%2?c:'#95c338',s*(.43+.111*i),.497+.091*sin(i*2),.105*i,.21,.19,.208);f(q,c,.167*i*s,.434,0,.137*s,-.963,.16,.089)}},.211,-.42)
   flor(C,0,.212,.599,.194,I);break
  case 'mariposa':
   capa(10,'#583999',.799);lados('Pétalas lunares',(q,s)=>{leque(q,s,3,.473,'#ac63cb',.564,.131);flor(q,.024*s,.056,.147,.141,S)})
   for(const {v,s} of A.asas)medalha(v,s*.695,.287,.171,.168)
   break
  case 'batedor':
   q=novo(C,'Aljava',-.201,.189,-.217,'pende');p(q,B,[0,-.283,0],[-.156,.329,0],.129,.11)
   for(let i=-2;i<=2;i++){let x=-.191+i*.083;p(q,G,[-.115,.209,0],[x,.574,0],.015,.013);f(q,i%2?I:c,x,.508,0,i*.026,.191,0,.043)}
   for(let i=-1;i<=1;i++)b(Q,B,i*.129,.026,.238,.112,.117,.064);break
  case 'pugil':
   for(const {q,s} of A.bracos){const u=novo(q,'Pistão '+s,0,0,.162,'respira');medalha(u,0,0,0,.122);for(let i=-1;i<2;i++)b(u,S,i*.089,-.127,0,.078,.107,.099)}
   b(H,c,0,.106,.285,.496,.062,.067,-.041);break
  case 'rapina':
   q=novo(H,'Pluma de gala',-.217,.247,0,'ouvido');leque(q,-1,3,.489,I,.556,.082)
   capa(5,a);flor(C,.231,.218,.208,.124,I);break
  case 'pique':
   placas(S);q=novo(H,'Crista',0,.267,0,'ventila');for(let i=-3;i<4;i++)f(q,i%2?c:S,0,0,.059*i,0,.261,-.198+i*.064,.065)
   maske(S,.145);break
  case 'viuva':
   parCostas('Facas do véu',(q,s)=>{for(let i=0;i<3;i++){let x=s*(.354+.143*i),y=.721-.196*i;p(q,G,[0,0,0],[x*.51,y*.51,0],.032,.034);p(q,S,[x*.49,y*.49,0],[x,y,0],.084,0,4);joia(q,x*.51,y*.51,.063,.051)}})
   flor(H,.251,.138,.224,.121,'#dc3354');capa(7,K,.72);break
  case 'escudo':
   placas('#7388af');maske(S);parCostas('Baluarte',(q,s)=>{b(q,a,0,.222,0,.195,.592,.155);for(let k=-1;k<2;k++)b(q,G,.077*k,.534,0,.046,.11,.171);joia(q,0,.283,.088)},.212,-.283,.481,'caixa');break
  case 'juiza':
   parCostas('Balança',(q,s)=>{p(q,G,[0,0,0],[s*.48,.35,0],.04,.032);for(let k of [-1,1])p(q,G,[s*.48,.35,0],[s*.48+k*.139,-.041,0],.009,.009);o(q,B,s*.48,-.048,0,.167,.058,.155);joia(q,s*.48,.072,0)},.363,-.262)
   capa(8,'#fbefd6',.621);break
  case 'artifice':
   lados('Lente',(q,s)=>{o(q,K,0,0,0,.129,.111,.066);r(q,B,0,0,.061,.106,.022);o(q,L,0,0,.071,.072,.076,.019)},.143,.291,.124,'caixa')
   for(let i=-2;i<=2;i++)lata(Q,i*.103,.024,.361,c,.058);break
  case 'gralha':
   capa(9,K,.74);lados('Viseira de penas',(q,s)=>leque(q,s,5,.432,'#6977a8',.315,.083),.109,.055)
   h(H,G,[[0,.038,.248,.131],[0,-.078,.482,.107],[0,-.214,.531,.003]],7,true);break
  case 'coroa':
   placas(B);capa(8,a,.343);medalha(C,0,.158,.565,.176)
   lados('Juba',(q,s)=>{for(let k=0;k<5;k++)f(q,k%2?G:B,0,.089*k,0,s*(.221+.091*sin(k)),-.349+.084*k,.04,.107)},-.112,.029);break
  case 'sinoaco':
   parCostas('Carrilhão',(q,s)=>{torre(q,s,.41,B);for(let i=-1;i<=1;i++){const x=s*(.26+.147*i);p(q,G,[0,.231,0],[x,.154,0],.023,.014);p(q,B,[x,.154,0],[x,-.329+i*.101,0],.051,.059);o(q,L,x,-.341+i*.101,0,.05)}},.34,-.132,.686)
   break
  case 'estandarte':
   placas(S);capa(10,'#264c8a',.624);parCostas('Águia real',(q,s)=>leque(q,s,6,.885,G,.531),.297,-.222,.53)
   maske(B);medalha(C,0,.144,.589,.171);break
  case 'doninha':
   lados('Costela',(q,s)=>{for(let k=0;k<3;k++)dente(q,s,.057*k*s,-.069*k,0,.213-.039*k)},-.091,.146)
   for(let k=-2;k<=2;k++)p(C,I,[.094*k,.167,.252],[.121*k,-.074+.022*Math.abs(k),.314],.051);break
  case 'feneco':
   lados('Pavilhão',(q,s)=>{for(let i=0;i<3;i++)f(q,[a,I,c][i],0,0,.036*i,s*(.462-.07*i),.512-.088*i,-.11,.168-.038*i)},.087,.147,.218,'ouvido')
   lata(Q,-.205,.011,.151,a);break
  case 'lebre':
   q=novo(H,'Faixa da encosta',.268,.146,0,'pende')
   for(let i=0;i<2;i++)f(q,i?a:c,0,0,0,.39,-.21*i,-.627,.088)
   for(const {v,s} of A.pernas){r(v,B,0,-.131,0,.123,.021,1.571);leque(v,s,3,.304,I,.291,.066)}break
  case 'coruja':
   lados('Disco facial',(q,s)=>{leque(q,s,5,.372,I,.31,.092);r(q,G,-.059*s,.014,.237,.14,.019)},-.032,.047,.185)
   medalha(C,0,.168,.353,.112);break
  case 'lobo':
   placas('#7888a1');q=novo(C,'Lua partida',-.284,.27,-.239,'flutua')
   h(q,S,[[0,-.201,0,.006],[-.281,-.091,0,.059],[-.422,.219,0,.077],[-.325,.456,0,.049],[-.117,.59,0,.001]])
   for(let k=-2;k<=2;k++)f(C,I,k*.12,.277,.196,k*.043,-.303+.066*Math.abs(k),.168,.084);break
  case 'puma':
   lados('Bigode',(q,s)=>{for(let k=-1;k<=1;k++)p(q,I,[0,0,0],[s*.359,.092*k,.041],.012,.002)},-.105,.348,.157,'ouvido')
   for(let k=0;k<3;k++)p(H,c,[.029+.061*k,.281,.206],[.124+.064*k,.037,.305],.023,.006)
   for(const {v,s} of A.bracos)for(let i=0;i<3;i++)dente(v,s,.105*s,-.066*i,0,.142)
   break
  case 'javali':
   r(H,G,0,-.136,.473,.084,.023);placas(K)
   lados('Marfim',(q,s)=>dente(q,s,0,0,0,s===1?.471:.267),-.199,.264,.235,'respira')
   break
  case 'iguana':
   lados('Gola',(q,s)=>leque(q,s,8,.548,'#fba043',.23,.145),.028,.033)
   A.cauda.forEach((q,i)=>m(q,L,0,.086,-.067,.039,.141-i*.013,.071));break
  case 'alce':
   lados('Gelo',(q,s)=>{for(let i=0;i<4;i++)m(q,i%2?S:L,s*.109*i,-.039*i,0,.068,.293-.036*i,.056,-s*.28)},.344,.083,.24,'flutua')
   capa(7,S,.683);break
  case 'urso':
   parCostas('Cume',(q,s)=>{m(q,'#76627b',s*.196,.161,0,.317,.395,.304);m(q,S,s*.196,.414,0,.143,.163,.144);cordao(q,s,.296*s,.143,.249,5)},.24,0,.431)
   for(const {v} of A.bracos)medalha(v,0,-.172,.196,.131);break
  case 'bufalo':
   lados('Para-raios',(q,s)=>{h(q,L,[[0,0,0,.026],[s*.226,.313,0,.046],[s*.063,.309,0,.032],[s*.262,.624,0,.001]],4,true);r(q,G,0,.013,0,.129,.021)},.238,.06,.414,'flutua')
   placas('#7888a1');capa(6,K,.566);break
  case 'mamute':
   lados('Orelha de guerra',(q,s)=>{o(q,c,s*.159,0,0,.283,.342,.081,-.264*s);medalha(q,s*.226,0,.073,.131);cordao(q,s,s*.229,-.213,0,4)},0,.041,.276,'ouvido')
   par(s=>dente(H,s,s*.214,-.246,.189,.621));capa(8,c,.403);break
  case 'escaravelho':
   parCostas('Élitro',(q,s)=>{o(q,a,.09*s,0,0,.264,.131,.489,-s*.316);for(let k=0;k<4;k++)m(q,k%2?G:L,s*.147,.127,-.32+.16*k,.096,.04,.106)},.326,-.291,.139,'caixa')
   dente(H,1,-.114,.108,.164,.42,G);break
  case 'rato':
   q=novo(C,'Provisões',.087,.168,-.317,'pende')
   lata(q,0,0,0,'#e88b46',.253);p(q,I,[-.417,.193,0],[.313,.193,0],.092,.092)
   for(let s of [-1,1])lata(q,.239*s,-.108,0,c,.122)
   r(H,G,-.328,.257,.107,.096,.017);break
  case 'escorpiao':
   for(const {u,s} of A.bracos){q=novo(u,'Ametista '+s,.092*s,.12,0,'ventila',s);for(let k=0;k<4;k++)m(q,k%2?L:c,s*.081*k,.093,0,.079,.24-.032*k,.108,-s*.224*k)}
   for(let i=3;i<9;i++)r(A.cauda[i],G,0,0,-.062,.098,.012);break
  case 'urubu':
   lados('Gola de ossos',(q,s)=>leque(q,s,6,.503,I,.024,.112),-.162,.149)
   par(s=>cordao(C,s,s*.202,.03,.238,4,I));break
  case 'naja':
   lados('Olhos falsos',(q,s)=>{medalha(q,s*.279,.04,0,.158);m(q,K,.279*s,.036,.104,.032,.091,.019)},.037,-.137,.218,'respira')
   A.coluna.forEach((q,i)=>joia(q,0,.061,.193,.069));break
  case 'caravaneiro':
   capa(6,'#f1b576',.551);q=novo(H,'Véu de sal',0,-.07,.303,'pende')
   h(q,c,[[0,.046,0,.272,.061],[0,-.153,.051,.201,.054],[.09,-.343,.043,.016]],9)
   joia(q,0,-.131,.098,.069);lata(Q,.223,0,.227,B);break
  case 'chacal':
   lados('Nêmes',(q,s)=>{for(let k=0;k<7;k++)p(q,k%2?G:c,[s*.018*k,-k*.081,0],[s*.018*(k+1),-(k+1)*.081,0],.106,.124)},.121,.178,.256,'pende')
   medalha(C,0,.161,.37,.146);break
  case 'genio':
   parCostas('Incensário',(q,s)=>{lata(q,.193*s,0,0,B,.164);for(let k=0;k<4;k++)o(q,k%2?c:L,s*(.182+.066*cos(k*2)),.206+.122*k,0,.084-.01*k)},.317,.022,.495,'flutua')
   joia(H,0,.26,.289,.148);break
  case 'dromedario':
   parCostas('Sela',(q,s)=>{h(q,c,[[0,.156,0,.265],[s*.168,0,0,.222],[s*.153,-.585,.011,.12]],7,true);for(let i=-1;i<=1;i++)cordao(q,s*5+i,s*.243,-.318,.137*i,3)},.379,-.241,.196,'pende')
   maske(B);break
  case 'basilisco':
   lados('Cristal de sal',(q,s)=>{for(let i=0;i<6;i++)m(q,i%2?S:L,s*(.109+.046*i),.262-.081*i,0,.083,.274,.086,-s*(.24+.221*i))})
   for(let i=1;i<7;i++)dente(A.cauda[i],1,0,.022,0,.192-.014*i,G);break
  case 'verme':
   q=novo(H,'Coroa dentada',0,0,.182,'gira')
   for(let k=0;k<16;k++){let x=sin(k*PI/8),y=cos(k*PI/8);h(q,k%2?B:I,[[x*.366,y*.366,0,.078],[x*.551,y*.551,.123,.066],[x*.602,y*.602,.331,.003]],6,true)}
   break
  case 'obelisco':
   parCostas('Santuário',(q,s)=>{torre(q,s,.73,a);for(let i=0;i<3;i++)joia(q,0,.176*i+.123,.133,.075)},.076,-.259,.918,'flutua')
   capa(9,c,.461);placas(B);medalha(C,0,.192,.609,.211);maske(G);break
 }
}
