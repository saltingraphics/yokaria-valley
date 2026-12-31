// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Detalhes de leitura à distância e adereços individuais.
export function acabamentos(D,A,F){
 const {oval:o,anel:r,bloco:b,folha:f,gema:m,ponta:p,haste:h}=F
 const {head:H,ch:C,w,t,bip,hip:Q}=A
 const {id,corpo:B,rosto:R}=D,[a,c,l]=D.cores,L='!'+l,G='#ffcd72',K='#19152c',S='#edf4ff',I='#ffedbd'
 const lados=[-1,1]
 // Tiras de tecido sobrepostas, bordas e fivelas de cada facção.
 if(bip){
  const ouro=D.c==='coroa'?G:D.c==='feras'?I:D.c==='inferno'?L:G
  for(const s of lados){
   for(let i=0;i<3;i++){
    const x=w*s*(.51+.132*i),y=-.094*i
    if(D.c==='feras')f(Q,i===1?a:c,x*.79,.072,w*.67,x*.246,-.295+.042*i,-.063,.082)
    else if(B!=='mago'&&B!=='espectro'&&B!=='duende'){
     h(Q,i%2?a:c,[[x*.88,y+.071,.01,w*.21,w*.648],[x,y-.052,.021,w*.207,w*.536]],8,true)
     p(Q,ouro,[x*.846,y-.042,w*.551],[x*1.084,y-.042,w*.49],.012,.012)
    }
   }
   if(D.c==='dunas'||D.c==='coroa'){
    for(let k=0;k<3;k++)o(C,ouro,s*w*.428,t*(.032+.118*k),w*1.014,.021)
    p(C,ouro,[s*w*.736,t*.418,w*.554],[s*w*.287,t*.246,w*1.025],.014,.014)
   }
   if(D.c==='inferno')for(let k=0;k<3;k++)m(C,L,s*w*(.426+.12*k),t*.198,w*.991,.017,.072-.014*k,.013,-s*.393)
  }
 }
 if(D.c==='feras'||D.c==='dunas'){
  for(const s of lados)for(let k=0;k<2;k++)o(H,D.c==='feras'?c:G,s*(.185+k*.046),-.076-.039*k,.228-k*.02,.049,.009,.016,.246*s)
 }
 const tiara=(clr,q=4)=>{
  for(let i=-q;i<=q;i++){
   const x=i*.298
   m(H,clr,.324*Math.sin(x),.279-.053*Math.abs(x),.303*Math.cos(x),.056,.144+.095*Math.cos(i*3),.048,-x*.38)
  }
  m(H,L,0,.219,.338,.042,.087,.037)
 }
 const marca=(x=.134,y=.119)=>{for(const s of lados)m(H,L,s*x,y,.259,.028,.058,.017,.417*s)}
 const faixa=(cor)=>{for(const s of lados)for(let i=0;i<3;i++)o(H,cor,s*(.201+i*.041),.109-i*.106,.18,.021,.052,.055,-s*.672)}
 const coroa=(num,col)=>{
  for(let k=0;k<num;k++){
   const u=k*6.283/num,x=Math.sin(u),y=Math.cos(u)
   m(C,col,x*.561,t*.837+y*.588,-.246,.036,.097,.052,-u)
  }
 }
 switch(id){
  case 'fagulha':o(H,K,0,-.055,.353,.098,.051,.06);marca();break
  case 'escoria':for(const s of lados)for(let k=0;k<4;k++)p(C,k%2?a:c,[.243*s,.096,.12-k*.123],[s*(.71-.059*k),.222,.177-k*.172],.11);break
  case 'pavio':for(const s of lados){r(H,G,s*.326,-.088,.038,.072,.017);m(H,L,s*.326,-.188,.038,.026,.074,.023)}
   h(H,K,[[0,.206,-.159,.04],[0,.505,-.156,.039],[.103,.637,0,.035]]);m(H,L,.105,.647,0,.064,.144,.061);break
  case 'lacraia':A.coluna.forEach((q,i)=>{for(const s of lados)h(q,i%2?c:a,[[.188*s,.056,0,.057],[s*(.41+.017*i),.132,-.072,.038],[s*.633,-.01,.092,.003]],6,true)});break
  case 'cauterio':for(const s of lados){p(H,K,[s*.152,.386,0],[s*.266,.012,.051],.035,.13);m(H,L,s*.218,.243,.083,.033,.077,.038)}
   o(H,K,0,-.074,.331,.056,.043,.026);break
  case 'fornalha':for(const s of lados){
   for(let k=0;k<3;k++)f(C,k===1?L:c,s*.179,.213,.116-k*.221,s*.102,.39,-.453,.109)
   p(H,I,[s*.122,-.074,.306],[s*.151,-.316,.35],.041)
  }break
  case 'freira':tiara(K);for(const s of lados)f(H,c,s*.168,.126,-.099,s*.281,-.864,-.224,.176);break
  case 'ariete':for(const s of lados)for(let k=0;k<4;k++)m(C,k===1?L:K,s*.304,.342,.343-.19*k,.154,.277,.186,-s*.5);break
  case 'fundidor':for(const s of lados){r(H,G,s*.126,.026,.299,.112,.024);b(H,K,.244*s,.061,.201,.164,.048,.08,.331*s)}
   for(let i=-1;i<=1;i++)m(H,K,i*.116,-.277,.17,.092,.232-.062*Math.abs(i),.108,i*.22);break
  case 'vesuvia':for(const s of lados)for(let i=0;i<4;i++)p(H,i%2?K:G,[s*.249,.14-.084*i,.011],[s*(.373+.051*i),.355-.126*i,-.366],.067);break
  case 'cratera':r(C,K,0,.091,.596,.262,.084);r(C,L,0,.091,.613,.181,.021);o(C,c,0,.091,.582,.164,.163,.075);break
  case 'abaddon':tiara(G);coroa(19,L)
   for(const s of lados)h(H,K,[[s*.215,.091,-.027,.112],[s*.513,.104,-.065,.123],[s*.794,.343,0,.087],[s*.691,.744,.032,.001]],8,true);break
  case 'semente':for(const s of lados)o(H,'#fc8451',.182*s,-.102,.221,.055,.022,.026)
   r(C,G,0,.221,.236,.107,.016);break
  case 'libelula':for(let k=0;k<7;k++)o(C,k%2?a:c,0,.064,-.491-k*.129,.127-.009*k,.131-.01*k,.121);break
  case 'agarico':for(let i=0;i<7;i++)o(H,I,.303*Math.sin(i*.898),.474,.303*Math.cos(i*.898),.058,.03,.058)
   for(const s of lados)f(H,a,s*.169,-.151,.067,s*.198,-.19,.164,.074);break
  case 'vespa':for(let j=0;j<3;j++)r(C,j===1?K:G,0,.068,-.475-j*.112,.339-j*.054,.037);break
  case 'sino':tiara(G,2);for(const s of lados){o(H,a,s*.299,.179,-.087,.134,.134,.125);r(H,G,s*.303,-.126,0,.069,.014)}break
  case 'capuz':for(const s of lados)for(let i=0;i<3;i++)o(H,i===1?'#962260':a,s*(.273+.047*i),.133+Math.sin(i)*.042,.156,.062);break
  case 'raiz':for(let k=0;k<5;k++)f(C,k%2?c:G,0,.245,-.328,.237*(k-2),.446-.065*Math.abs(k-2),-.239,.162);break
  case 'musgo':faixa(K);for(const s of lados){p(H,K,[s*.351,.259,0],[s*.466,.547,-.152],.071);for(let i=0;i<4;i++)f(C,i%2?a:c,s*.194,.195,.239-.19*i,s*.222,.201,-.224,.123)}break
  case 'orquidea':A.coluna.forEach((q,i)=>{if(i%2)for(const s of lados)f(q,i===5?c:a,0,0,0,s*.383,.23,0,.111)});break
  case 'cervo':for(const s of lados)for(let k=0;k<4;k++)o(H,L,s*(.291+k*.124),.793+.029*k,0,.028)
   m(H,G,0,.138,.231,.046,.098,.022);break
  case 'salice':for(let k=-2;k<3;k++){f(H,k%2?a:c,k*.079,-.139,.211,.043*k,-.528+.096*Math.abs(k),.07,.115);o(C,'#f48661',k*.29,.632,-.057,.056)}
   break
  case 'mariposa':tiara(I);for(const s of lados)for(let i=0;i<3;i++)f(H,i%2?a:c,s*.214,.146,-.14,s*(.292-.073*i),-.73+.126*i,-.093,.118);break
  case 'batedor':for(const s of lados){r(H,G,s*.124,.163,.261,.097,.02);o(H,'#123747',s*.124,.162,.25,.082,.086,.019)}break
  case 'pugil':o(H,c,0,.17,0,.349,.059,.302);for(let i=-2;i<=2;i++)m(H,K,i*.071,-.207,.174,.061,.136,.071);break
  case 'rapina':for(const s of lados)f(H,G,s*.281,.073,.021,s*.202,.296,-.171,.058);break
  case 'pique':for(let i=0;i<7;i++)m(H,i%2?c:S,0,.378-.026*i,-.07*i,.065,.189,.08);break
  case 'viuva':for(const s of lados)for(let i=0;i<3;i++)f(H,i%2?a:K,s*.231,.09,-.146,s*.251,-.436,-.211*i,.104)
   b(H,G,0,-.128,.252,.018,.148,.019);break
  case 'escudo':tiara(S,2);for(const s of lados)b(H,a,.309*s,.069,0,.122,.288,.21);break
  case 'juiza':tiara(G);r(C,L,0,.628,-.318,.472,.018)
   for(const s of lados)f(H,S,s*.244,.181,-.068,s*.068,-.763,-.073,.106);break
  case 'artifice':r(H,G,-.139,-.007,.287,.122,.022);o(H,K,-.139,-.007,.288,.097,.101,.034);m(H,L,-.139,-.005,.329,.018,.046,.019)
   for(const s of lados)f(H,K,0,-.109,.254,s*.252,-.109,.052,.069);break
  case 'gralha':for(let i=-2;i<=2;i++)f(H,i%2?a:G,i*.067,.087,0,i*.166,.413,-.146,.085);break
  case 'coroa':tiara(G);for(const s of lados)for(let i=0;i<3;i++)f(H,i%2?I:c,.25*s,.095-.111*i,0,.182*s,-.194,-.179,.084);break
  case 'sinoaco':r(H,G,0,.114,0,.389,.043,1.57);r(C,G,0,.209,.609,.238,.022)
   for(let i=-2;i<=2;i++)b(H,L,.082*i,.166,.291-.019*Math.abs(i),.029,.143,.022);break
  case 'estandarte':for(const s of lados)for(let k=0;k<5;k++)f(H,k%2?G:S,s*.212,.129,0,s*(.402-.072*k),.209+.097*k,-.201,.076)
   break
  case 'doninha':o(H,c,0,.093,0,.327,.051,.293);for(const s of lados)p(H,I,[s*.19,.22,.079],[s*.367,.376,.054],.045);break
  case 'feneco':faixa('#ffcd72');for(const s of lados)r(H,G,s*.368,.232,.026,.063,.018);break
  case 'lebre':for(const s of lados){o(H,K,.257*s,.629,0,.158,.042,.113);f(H,c,s*.186,-.159,-.096,s*.364,.112,-.424,.139)}
   o(H,I,0,-.108,.268,.103,.081,.06);o(H,K,0,-.059,.329,.036);break
  case 'coruja':for(const s of lados){r(H,G,s*.136,.002,.269,.133,.018);f(H,I,s*.092,.104,.273,s*.339,.334,-.154,.089)}break
  case 'lobo':for(let j=0;j<3;j++)o(H,c,-.147+j*.043,.162,.239,.012,.143,.016,-.377)
   for(const s of lados)p(H,I,[s*.113,-.079,.327],[s*.112,-.247,.39],.041);break
  case 'puma':faixa(K);for(let i=-1;i<2;i++)m(H,K,i*.062,.226,.17,.022,.103,.034,.147*i);break
  case 'javali':r(H,G,0,-.119,.442,.081,.019);for(let k=0;k<4;k++)p(H,K,[0,.227,-.086*k],[0,.59-.048*k,-.127*k],.097);break
  case 'iguana':for(let k=0;k<5;k++)m(H,L,0,.297-.016*k,.114-.109*k,.04,.23-.034*k,.071);break
  case 'alce':m(H,L,0,.175,.253,.051,.117,.034)
   for(const s of lados){r(H,G,s*.578,.527,-.057,.065,.013);m(H,L,s*.578,.37,-.057,.042,.108,.031)}break
  case 'urso':for(const s of lados)for(let k=0;k<4;k++)p(C,I,[s*(.108+k*.078),.241,.507],[s*(.102+k*.077),.017+.038*k,.567],.055)
   break
  case 'bufalo':faixa(I);for(const s of lados)h(H,K,[[s*.283,.177,-.19,.104],[s*.693,.236,-.25,.122],[s*.839,.574,-.149,.003]],7,true);break
  case 'mamute':for(let k=1;k<4;k++)r(H,G,0,-.225-.053*k,.477+.028*k,.084,.012,1.57);tiara(I,2);break
  case 'escaravelho':p(H,G,[0,.109,.188],[0,.374,.574],.146,.057)
   for(const s of lados)p(H,G,[0,.348,.523],[s*.176,.492,.595],.065);break
  case 'rato':for(const s of lados){o(H,I,.279*s,.217,.058,.162,.151,.059);o(H,c,.28*s,.227,.091,.118,.115,.047)}
   break
  case 'escorpiao':for(let i=0;i<8;i+=2)r(A.cauda[i],G,0,0,-.086,.102,.014);marca();break
  case 'urubu':for(let i=0;i<10;i++)o(C,I,.337*Math.sin(.628*i),.23,.283*Math.cos(.628*i),.122,.131,.115);break
  case 'naja':tiara(G,2);for(const s of lados){p(H,I,[s*.126,-.122,.294],[s*.124,-.363,.33],.036);m(H,L,s*.501,.121,-.189,.042,.143,.035)}
   break
  case 'caravaneiro':o(H,c,0,-.144,.076,.306,.123,.246)
   for(const s of lados)f(H,a,s*.208,.241,-.047,s*.261,-.675,-.116,.144);break
  case 'chacal':for(const s of lados)for(let i=0;i<4;i++)b(H,i%2?c:G,s*.281,.069-i*.118,.011,.107,.112,.268)
   m(H,G,0,.184,.242,.064,.075,.043);break
  case 'genio':for(let k=0;k<3;k++)r(Q,k%2?G:L,0,-.277-.149*k,0,.472-.047*k,.018,1.57)
   f(H,a,0,.401,-.034,.326,.36,-.09,.082);break
  case 'dromedario':o(C,a,0,.421,-.193,.246,.359,.305)
   for(const s of lados)h(H,c,[[s*.216,0,0,.031],[s*.248,-.219,.18,.025],[s*.09,-.079,.428,.021]])
   break
  case 'basilisco':for(const s of lados)for(let k=0;k<4;k++)o(C,c,.359*s,.176,.302-.229*k,.122,.126,.193)
   marca();break
  case 'verme':for(let i=0;i<15;i++){const x=Math.sin(i*.419),y=Math.cos(i*.419);p(H,L,[x*.18,y*.18,.25],[x*.069,y*.069,.289],.024)}
   break
  case 'obelisco':tiara(G);for(const s of lados)for(let k=0;k<4;k++)b(C,L,s*w*.913,.377+k*.092,-.285,.087,.044,.179,.374);break
 }
}
