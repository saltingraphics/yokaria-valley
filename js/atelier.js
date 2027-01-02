// Ateliê: cabelos com movimento, acessórios, roupa inicial de remendos e os enfeites dos 30 conjuntos.
// Desenho do ChatGPT (Estúdio, estudio/atelier.js). Aqui: formas guardadas entre heróis e elmo separado do peito.
import * as T from 'three'
import {Kit,mesh,TM,toon} from './mats.js'
import {HAIR,DYE} from './chars.js'
import {hairG} from './corpo.js'
import {TEMAS} from './temas.js'
const {sin:S,cos:C,PI}=Math,V=T.Vector3,dupla=[-1,1]
const tom=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString()
const mix=(c,b,k)=>'#'+new T.Color(c).lerp(new T.Color(b),k).getHexString()
// Seção elíptica transportada ao longo da curva. Raiz e ponta independentes.
function mecha(k,pts,w,cor,esp=.44,raiz=.6,fim=.012){
 const path=new T.CatmullRomCurve3(pts.map(p=>new V(...p))),n=pts.length*3,m=8
 const pos=[],idx=[],normal=new V(0,0,1)
 if(Math.abs(path.getTangent(0).z)>.82)normal.set(0,1,0)
 for(let i=0;i<=n;i++){
  const u=i/n,p=path.getPoint(u),d=path.getTangent(u),l=new V().crossVectors(d,normal).normalize()
  normal.crossVectors(l,d).normalize()
  const r=w*(u<.32?raiz+(1-raiz)*Math.sin(u/.32*PI/2):fim+(1-fim)*Math.cos((u-.32)/.68*PI/2))
  for(let j=0;j<m;j++){
   const a=j*2*PI/m
   pos.push(...p.clone().addScaledVector(l,r*C(a)).addScaledVector(normal,r*esp*S(a)).toArray())
   if(i){const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m;idx.push(a,a+m,b,b,a+m,b+m)}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
 k.add(g,cor)
}
function corda(k,p,r,c){k.add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new V(...a))),p.length*3,r,6,false),c)}
function aba(k,w,z,y,h,c,rag=0){
 const g=new T.CylinderGeometry(w*.69,w,h,48,5,true),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),v=.5-p.getY(i)/h
  const r=1+.044*v*C(12*a),rasgo=rag&&v>.99?rag*(.18+.42*Math.abs(S(a*7))+(i%11===2?.65:0)):0
  p.setXYZ(i,p.getX(i)*r,p.getY(i)+rasgo,p.getZ(i)*r*z/w)
 }
 g.computeVertexNormals();k.add(g,c,[0,y,0])
}
function campo(J,pe,sem){
 const linho='#918778',sombra='#5b534c',fio='#c0b5a0',couro='#533f35',lona='#726959'
 pe(J.chest,'Camisa de estopa',k=>{
  k.lathe([[.145,-.018],[.158,.064],[.138,.12],[.166,.26],[.171,.326],[.125,.381],[.078,.396],[.066,.386],[.066,.445]], [lona,linho],undefined,undefined,24)
  k.tor(.092,.024,sombra,[0,.39,0],[1.57,0,0],16)
  for(const s of dupla){
   corda(k,[[s*.082,.384,.074],[s*.045,.326,.17],[0,.259,.17]],.012,sombra)
   k.ball(.097,linho,[s*.133,.304,0],[1, .78,1])
  }
  for(let i=0;i<3;i++)k.box(.038,.006,.009,fio,[0,.287+i*.017,.177],[0,0,i%2?.32:-.32])
  k.box(.084,.081,.014,lona,[-.084,.216,.141],[0,-.43,.14],.005)
  for(let i=0;i<4;i++)k.box(.006,.017,.008,fio,[-.115+.016*i,.25+i*.002,.135+.008*i],[0,-.45,.32])
 })
 pe(J.hip,'Panos remendados',k=>{
  aba(k,.227,.192,-.065,.267,[sombra,linho],.052)
  k.cyl(.16,.166,.061,couro,[0,.065,0])
  for(let i=0;i<2;i++)k.tor(.163,.009,lona,[0,.05+.026*i,0],[1.57,0,0])
  k.box(.103,.11,.061,couro,[.132,0,.129],[0,.78,-.13],.011)
  k.box(.107,.042,.025,lona,[.155,.026,.15],[0,.78,-.13],.006)
  k.ball(.01,fio,[.17,.018,.162])
  k.box(.077,.079,.014,sombra,[-.055,-.081,.169],[-.23,-.27,-.14],.004)
  for(let i=0;i<5;i++)k.box(.004,.016,.007,fio,[-.087+.015*i,-.046-.002*i,.154+.004*i],[0,0,-.36])
  for(let j=0;j<3;j++)corda(k,[[.01,.074,.166],[.036+j*.011,.01,.169],[.018+j*.029,-.095+j*.024,.185]],.005,lona)
 })
 for(const s of ['L','R']){
  pe(J['a'+s],'Manga gasta',k=>{
   k.ball(.086,linho,[0,-.056,0],[1,1.37,1])
   k.cyl(.084,.07,.136,[lona,linho],[0,-.127,0])
   k.cyl(.082,.079,.043,sombra,[0,-.155,0])
  })
  pe(J['f'+s],'Faixas de lona',k=>{
   k.ball(.066,lona,[0,-.067,0],[1,1.76,1])
   k.cyl(.056,.05,.14,couro,[0,-.147,0])
   for(let i=0;i<3;i++)k.cyl(.065-i*.003,.061-i*.003,.037,i===1?lona:linho,[0,-.075-i*.037,0],[.1,0,i%2?.15:-.14])
  })
  pe(J['h'+s],'Luva de trabalho',k=>k.ball(.057,couro,[0,-.024,0],[.94,1.18,1.12]))
  pe(J['l'+s],'Calça de trabalho',k=>{
   k.ball(.089,sombra,[0,-.094,0],[1,1.83,1])
   k.ball(.075,lona,[0,-.191,0],[1,1.16,1])
  })
  if(!sem.botas)pe(J['s'+s],'Perneira',k=>{
   k.ball(.068,sombra,[0,-.044,0],[1,1.64,1])
   k.cyl(.079,.062,.165,couro,[0,-.145,0])
   k.cyl(.084,.08,.038,lona,[0,-.087,0],[0,0,.12])
  })
  if(!sem.botas)pe(J['t'+s],'Bota de roça',k=>{
   k.ball(.081,couro,[0,-.018,.038],[1,.88,1.57])
   k.ball(.083,'#362e29',[0,-.066,.038],[1,.29,1.57])
   k.ball(.068,lona,[0,-.027,.095],[1,.62,1])
  })
 }
}
// aberto: sem chapéu. capuz: o cabelo cabe dentro dele. Senão, chapéu: o topo assenta na cabeça sem encolher por baixo da pele
function cabelo(h,pe,mola,aberto,capuz){
 const {h:st,hc,g:f}=h.look,J=h.J,base=J.head.children.find(o=>o.material===h.hm)
 if(!base)return
 const c=mix(HAIR[hc], '#392a43',.13),luz=mix(c,'#fff0ce',.18),esc=tom(c,.55)
 const geo=memo(["atc",st,hc,+aberto,f,+!!capuz].join(),()=>{
 const geo=hairG(st,hc,capuz?2:false,f).clone(),p=geo.attributes.position,cor=geo.attributes.color
 // Separa as ilhas da cauda da calota original sem alterar a geometria em cache.
 if(st===2){
  const a=geo.index.array,ids=new Int32Array(p.count).map((_,i)=>i)
  const root=i=>{while(i!==ids[i])i=ids[i];return i}
  for(let i=0;i<a.length;i+=3){const r=root(a[i]);ids[root(a[i+1])]=r;ids[root(a[i+2])]=r}
  const tails=new Set()
  for(let i=0;i<p.count;i++)if(p.getZ(i)<-.535)tails.add(root(i))
  geo.setIndex(Array.from(a).filter(i=>!tails.has(root(i))))
 }
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z)
  if(!aberto&&!capuz&&y>.42){
   const ex=x/.44,ey=(y-.41)/.4,ez=(z+.05)/.41,r=Math.hypot(ex,ey,ez),t=Math.min(1,(y-.42)/.17),lim=1.01+.45*(1-t*t*(3-2*t))
   if(r>lim){const q=lim/r;p.setXYZ(i,x*q,.41+(y-.41)*q,(z+.05)*q-.05)}
  }
  const wave=.589+.023*S(4*a)+.02*x
  const band=Math.exp(-(((y-wave)/.025)**2))*(.52+.42*C(19*a+.7*y))
  const v=new T.Color().fromBufferAttribute(cor,i).multiplyScalar(.66+.18*y).lerp(new T.Color(luz),band*.35)
  cor.setXYZ(i,v.r,v.g,v.b)
 }
 return geo})
 const mat=toon({sway:'cabelo'});mat.uSw=h.hm.uSw;mat.uPn=h.hm.uPn
 base.geometry=geo;base.material=mat;base.children.forEach(o=>o.geometry=geo);h.hm2=mat
 const lateral=st===1||st===8
 for(const s of dupla){
  const raiz=new T.Group();raiz.name='Mecha '+(s>0?'esquerda':'direita');raiz.position.set(s*.31,.58,.156);J.head.add(raiz)
  pe(raiz,'Costeletas',k=>{
   const len=lateral?.78:.44+.035*(st%4)
   mecha(k,[[0,0,0],[s*.059,-.159,.044],[s*.088,-len*.73,.01],[s*.12,-len,-.044]],.045,[esc,c])
   mecha(k,[[s*.016,-.025,.02],[s*.078,-.14,.043],[s*.09,-.27,.056],[s*.054,-.37,.068]],.021,[c,luz])
  },TM.base,false)
  mola(raiz,.28,s)
 }
 if(aberto)pe(J.head,'Coroa de mechas',k=>{
  for(let i=-3;i<=3;i++){
   if(st!==2&&Math.abs(i)<2)continue
   const a=i*.325+.07*(st%3)
   const strand=[[.035,.779,-.052],[S(a)*.18,.761,.134],[S(a)*.32,.673,.286*C(a)],[S(a)*.396-.028,.475+(i%2)*.054,.367*C(a)]]
   mecha(k,strand,.078,[c,i%2?c:tom(c,1.15)],.39)
   mecha(k,[strand[1],[S(a)*.32,.689,.305*C(a)],[S(a)*.374,.607,.348*C(a)]],.009,[luz,c],.33)
  }
  if(st!==5&&st!==2)mecha(k,[[.03,.75,0],[-.035,.842,.01],[-.151,.841,.041],[-.194,.788,.071]],.016,[c,luz],.72)
 },TM.base,false)
 if(st===4&&f&&aberto)pe(J.head,'Laços gêmeos',k=>{
  for(const s of dupla){
   k.ball(.102,c,[s*.365,.642,-.122],[1.42,.96,1.12])
   k.tor(.099,.023,'#402139',[s*.408,.657,-.128],[0,1.57,.12])
   k.ball(.037,'#ffcb67',[s*.406,.667,-.023])
  }
 })
 if(st!==2||!aberto)return
 pe(J.head,'Mechas da nuca',k=>{
  for(const s of dupla)for(let i=0;i<4;i++){
   const u=i*.057
   mecha(k,[[s*.081,.77,-.043],[s*.332,.634,.098-u],[s*(.431-u*.36),.493,-.045-u],[s*(.392-u*.68),.23+u,-.16-u]],.057,[esc,i%2?c:tom(c,1.22)],.59)
  }
 },TM.base,false)
 const origem=[0,.735,-.344]
 pe(J.head,'Coque e presilha',k=>{
  k.ball(.135,[esc,c],[0,.67,-.277],[1,.95,1.33],[-.47,0,0])
  for(const s of dupla)for(let i=0;i<3;i++)mecha(k,[[s*.3,.41+i*.05,-.275],[s*.19,.549+i*.05,-.381],[s*.06,.718,-.378]],.055,[esc,c],.59,.25,.45)
  k.tor(.111,.025,'#302745',[0,.753,-.383],[.55,0,0])
  k.tor(.115,.008,'#d6a457',[0,.757,-.392],[.55,0,0])
 },TM.base,false)
 const cauda=new T.Group();J.head.add(cauda);cauda.name='Rabo de cavalo';cauda.position.set(...origem);mola(cauda,1,0)
 pe(cauda,'Cascata',k=>{
  for(let i=-3;i<=3;i++){
   const x=i*.043,len=(f?.98:.61)-Math.abs(i)*.076
   mecha(k,[[x*.26,0,0],[x*.72,.06,-.179],[x*1.09,-.126,-.329-.037*C(i*2)],[x*1.22,-len*.66,-.399+.04*S(i)],[x*.85+.047*S(i),-len,-.276-.064*C(i)]],.084,[i%2?c:esc,i%2?luz:c],.83,.72)
  }
 },TM.base,false)
}
// As peças usam os pivôs do herói. A hierarquia de detalhe é só visual.
const comuns=['simples','viajante','vila','polido','campina']
const altos=['aurora','brasas','eclipse','glomund','veu','estrela','ambar','geada','forja','auberon']
function conjunto(J,pe,id,so){
 const {a,b,d,o,g,n}=TEMAS[id],l=g||b,alto=altos.includes(id),leve=comuns.includes(id)
 const nivel=alto?2:leve?0:1
 if(so==='elmo')pe(J.head,'Insígnia '+n,k=>{
  const arco=(r,y,c,t=.022)=>k.tor(r,t,c,[0,y,-.027],[PI/2,0,0],36)
  const aro=(r,y,c,rot=0)=>k.tor(r,.016,c,[0,y,-.33],[0,rot,0],42)
  const pedra=(x,y,z,r=.05,c=l)=>k.gem(r,[a,c],[x,y,z],[1,1.52,.7])
  const chapeu=(r,y,h,c,top=.09)=>{
   k.cyl(top,r,h,[d,c],[0,y+h/2,-.029],undefined,36);arco(r,y,o,.014)
  }
  const leque=(s,x,y,z,q,c,len,ang=.2)=>{
   for(let j=0;j<q;j++){
    const u=ang+j*.34,r=len*(1-j*.096)
    mecha(k,[[s*x,y,z],[s*(x+.48*r*S(u)),y+.44*r*C(u),z-.03],[s*(x+r*S(u)),y+r*C(u),z-.125]],.065,[d,j%2?c:b],.53)
   }
  }
  const sol=(q,r,c)=>{
   for(let j=-q;j<=q;j++){
    const u=j*1.32/q
    k.gem(.065,[o,c],[.32*S(u),.57+.22*C(u),.302-.107*Math.abs(j/q)],[.67,(j%2?1.34:2.15)*r,.63],[0,0,-u])
   }
  }
  if(!leve){
   arco(.411,.56,d,.039);arco(.424,.544,o,.012)
   pedra(0,.535,.423,.067,o);pedra(0,.535,.452,.045)
  }
  switch(id){
   case 'simples':arco(.41,.544,a,.037);k.box(.113,.067,.042,d,[.19,.546,.353],[0,.52,.1]);break
   case 'viajante':chapeu(.575,.597,.15,a,.28);chapeu(.31,.73,.133,a,.22);arco(.322,.74,d,.035);leque(1,.29,.72,.07,2,b,.34);break
   case 'vila':k.ball(.46,[d,a],[0,.689,-.038],[1,.413,.953],[0,0,.18]);arco(.397,.598,b);k.ball(.053,o,[-.085,.88,0]);break
   case 'campina':chapeu(.657,.579,.289,'#d5a455');for(let i=1;i<6;i++)arco(.657-i*.09,.579+i*.046,'#ffe2a1',.009);arco(.419,.709,d,.028);break
   case 'polido':k.ball(.457,[d,a],[0,.551,-.04],[1,.637,1]);arco(.437,.52,d,.04);arco(.458,.548,b);k.box(.068,.14,.052,o,[0,.52,.42]);break
   case 'dbibl':chapeu(.382,.63,.22,d,.31);k.box(.76,.059,.76,a,[0,.858,0],[0,.65,0],.01);k.box(.75,.012,.75,o,[0,.856,0],[0,.65,0]);corda(k,[[0,.899,0],[.52,.884,.07],[.528,.53,.09]],.013,o);pedra(.528,.51,.09);break
   case 'dcate':sol(4,1.32,b);k.tor(.135,.017,o,[0,.862,0]);k.box(.029,.35,.03,b,[0,.89,0]);k.box(.17,.03,.03,b,[0,.932,0]);break
   case 'dobse':aro(.557,.56,o);k.tor(.521,.012,b,[0,.55,-.25],[.96,0,.51],48);k.ball(.085,l,[.397,.954,-.33]);break
   case 'yokaria':chapeu(.52,.572,.286,d,.126);arco(.443,.615,a,.04);k.tor(.274,.033,o,[0,.834,.27],[0,0,PI],24,PI);pedra(0,.695,.31,.079);break
   case 'dcolm':for(let i=-2;i<=2;i++){let x=.145*i,y=.672+.115*C(i*1.55);for(const [r,c,z] of [[.1,d,.292],[.085,o,.314],[.065,a,.33]])k.cyl(r,r,.036,c,[x,y,z-.04*i*i],[PI/2,0,0],6)}break
   case 'aurora':aro(.52,.51,o);sol(6,1.05,l);break
   case 'eclipse':aro(.55,.561,b);k.ball(.203,d,[0,.961,-.324]);k.tor(.203,.023,l,[0,.961,-.317]);break
   case 'veu':k.tor(.444,.023,o,[0,.962,-.03],[1.57,0,.22]);pedra(0,.898,.198,.101);break
   case 'estrela':for(let j=0;j<5;j++)k.tor(.57,.023,j%2?b:o,[0,.524,-.337],[0,0,j*1.257],12,1.048);sol(2,1.24,b);break
   case 'forja':case 'dfund':chapeu(.416,.585,id==='forja'?.28:.36,a,id==='forja'?.168:.357);arco(.401,.68,o);break
   case 'auberon':chapeu(.383,.623,.211,d,.372);arco(.374,.831,o);sol(7,1.62,b);pedra(0,.759,.4,.09,d);break
  }
  for(const s of dupla){
   const x=s*.38
   switch(id){
    case 'dfund':k.tor(.11,.028,o,[s*.132,.655,.36]);k.ball(.105,d,[s*.132,.655,.355],[1,1,.6]);k.ball(.034,l,[s*.108,.68,.41]);break
    case 'forja':for(let j=0;j<3;j++){k.cyl(.066,.079,.302,d,[x,.712-j*.072,.12-j*.144],[0,0,-s*.25],8);k.cyl(.079,.079,.047,o,[x+s*.034,.844-j*.072,.12-j*.144],[0,0,-s*.25],8);k.ball(.052,l,[x+s*.04,.874-j*.072,.12-j*.144])}break
    case 'dcrip':corda(k,[[0,.72,0],[s*.32,.778,0],[s*.526,.688,0],[s*.526,.51,0]],.018,o);k.ball(.097,l,[s*.526,.461,0],[1,1.22,1]);for(const y of [.358,.56])k.cyl(.075,.076,.039,d,[s*.526,y,0]);pedra(s*.526,.298,0,.039,o);break
    case 'draiz':case 'bosque':{
     const r=id==='draiz'?.49:.26
     mecha(k,[[x,.508,0],[s*.52,.67,-.032],[s*.503,.598+r,-.06],[s*.606,.66+r,-.1]],.069,[d,o],.95)
     mecha(k,[[s*.5,.666,0],[s*.617,.715,0],[s*.636,.69+r*.65,0]],.031,[o,b])
     leque(s,.353,.5,.185,3,l,.303,.76);break}
    case 'brasas':case 'geada':case 'ambar':{
     const r=id==='geada'?.73:id==='ambar'?.635:.477
     mecha(k,[[x,.474,.02],[s*r,.621,.043],[s*(r+.01),.847,.085],[s*(r-.15),id==='brasas'?1.157:.948,.144]],.115,[d,id==='geada'?b:o],.97)
     leque(s,.332,.48,.22,3,l,.263,id==='ambar'?1.42:.53);break}
    case 'dcirc':mecha(k,[[s*.095,.615,0],[x,.911,0],[s*.617,.655,.01]],.192,[d,s>0?a:b],.92,1);k.ball(.064,o,[s*.617,.655,.01]);break
    case 'ruinas':for(let i=0;i<3;i++)k.box(.135,.13+(i===1?.107:0),.136,[d,a],[s*(.09+i*.143),.768-.066*i,.202],[0,0,-s*i*.22],.012);break
    case 'tempestade':corda(k,[[x,.47,.131],[s*.61,.738,.123],[s*.456,.691,.127],[s*.638,.995,.068]],.031,l);break
    case 'dgelo':case 'orvalho':case 'glomund':for(let j=0;j<4;j++)k.gem(.089,[a,j%2?l:b],[s*(.142+j*.106),.735-j*.057,.324-j*.055],[1,(id==='dgelo'?2.93:id==='glomund'?2.1:1.32)-j*.165,1],[0,0,-s*(.13+j*.36)]);break
    case 'ddrag':case 'auberon':case 'aurora':case 'estrela':leque(s,.34,.523,.123,5,id==='ddrag'?a:o,alto?.45:.387,id==='ddrag'?.935:.359);break
    case 'veu':case 'eclipse':for(let j=0;j<3;j++)pedra(s*(.48+j*.074),.431+.154*j,-.085,.051);break
   }
   if(alto)k.tor(.085,.018,o,[x,.505,.19],[0,s*.677,0])
  }
 },TM.metal)
 if(so==='elmo')return
 const plumas=['asa','hoja','folha','galho','gota','gelo','chama','rei','fera'].includes(TEMAS[id].f)
 pe(J.chest,'Gola e fecho '+n,k=>{
  for(const s of dupla){
   corda(k,[[s*.195,.345,.025],[s*.118,.292,.159],[0,.234,.198]],.028+nivel*.007,[d,a])
   corda(k,[[s*.191,.326,.049],[s*.12,.265,.177],[0,.217,.213]],.008,o)
  }
  k.gem(.063,o,[0,.236,.221],[1,1.18,.48]);k.gem(.042,l,[0,.236,.239],[1,1.18,.5])
  if(alto)for(let i=0;i<3;i++)k.gem(.018,o,[0,.151-.028*i,.187],[1,1.26,1])
 })
 // Sobreveste, recorte inferior, bordado e sinete por família
 const familia=TEMAS[id].f
 const ponta=['fera','asa','estrela','gelo','rei','lua'].includes(familia)
 const longo=['lua','rei','pano','gota','coroa','cristal'].includes(familia)
 pe(J.hip,'Sobreveste '+n,k=>{
  const h=longo?.346:alto?.293:.213,w=leve?.084:alto?.149:.115
  const perfil=[[0,.061],[w*.78,.052],[w,-h*.68],[w*(ponta?.49:1),-h*.79],[0,-h],[-w*(ponta?.49:1),-h*.79],[-w,-h*.68],[-w*.78,.052]]
  k.ext(perfil,.018,[d,a],[0,0,.264],[-.46,0,0],1,.003)
  for(const s of dupla){
   corda(k,[[s*w*.67,.034,.268],[s*w*.883,-h*.66,.283+h*.32],[0,-h*.91,.285+h*.45]],.006,o)
   if(alto)corda(k,[[s*w*.53,.034,.27],[s*w*.72,-h*.62,.283+h*.31],[0,-h*.8,.285+h*.41]],.004,b)
  }
  if(leve)return
  const y=-h*.375,z=.29+h*.19
  if(ponta)for(let i=0;i<4;i++)k.gem(.02,o,[.034*S(i*1.571),y+.034*C(i*1.571),z],[.6,1.7,.46],[0,0,-i*1.571])
  else k.tor(.041,.007,o,[0,y,z],[-.28,0,0],familia==='forja'?6:22)
  k.gem(.023,l,[0,y,z+.007],[1,1.32,.54])
 })
 if(leve)return
 for(const s of dupla)pe(s<0?J.aR:J.aL,'Espaldeira '+n,k=>{
  const q=alto?4:2
  for(let i=0;i<q;i++){
   const x=s*(.063+i*.025),y=.018-i*.034,r=.137-i*.015
   if(plumas)mecha(k,[[x,y,.071],[x+s*.099,y+.042,.031],[x+s*(.12+r),y+.114-i*.034,-.103]],.058,[d,i%2?b:a],.78)
   else k.gem(r,[d,i%2?o:a],[x,y,0],[1.27,.56,1],[0,0,s*.28])
  }
  k.gem(.034,l,[s*.082,.011,.118])
 })
 pe(J.hip,'Painéis '+n,k=>{
  for(const s of dupla){
   const h=alto?.32:.225,x=.142*s
   mecha(k,[[x,.06,.171],[x*1.19,-.083,.209],[x*1.59,-h,.239]],.081,[d,a],.21,.76,.42)
   corda(k,[[x*.68,.044,.179],[x*.71,-.098,.195],[x*1.34,-h,.21]],.008,o)
   if(alto)k.gem(.03,l,[x*1.4,-h+.058,.221],[.79,1.46,.53])
  }
 })
}
function acessorio(J,pe,mola,ac,dy){
 const c=DYE[dy]||'#543650',b=tom(c,1.7),o='#edc279'
 if(!ac)return
 if(ac===4)pe(J.chest,'Cachecol',k=>{
  k.tor(.159,.056,c,[0,.341,0],[1.57,0,0])
  mecha(k,[[-.134,.351,.084],[-.16,.221,.143],[-.081,.025,.186]],.067,[b,c],.45,1,.74)
 })
 else pe(J.head,'Adorno',k=>{
  if(ac===1){
   for(const s of dupla){
    k.tor(.121,.011,'#352133',[s*.146,.275,.436],[0,.217*s,0])
    corda(k,[[s*.267,.298,.415],[s*.376,.318,.24],[s*.406,.296,.033]],.01,o)
   }
   k.box(.061,.013,.016,o,[0,.286,.46])
  }else if(ac===2){
   for(const s of dupla)mecha(k,[[.373,.54,.231],[.41+s*.106,.66,.246],[.45+s*.13,.717,.189],[.373,.54,.226]],.061,[c,b],.6)
  }else if(ac===3){
   for(let j=0;j<7;j++){let t=2*PI*j/7;k.ball(.047,[c,'#ffdad2'],[.364+.073*S(t),.54+.073*C(t),.249],[1,1.53,.59],[0,0,-t])}
  }else for(let i=0;i<3;i++)mecha(k,[[.375,.526,.227],[.484,.718,.174],[.527+i*.063,.956-i*.109,.037]],.054,[c,'#fff5ce'])
  if(ac!==1)k.gem(.049,o,[.375,.54,.274])
 },TM.base,false)
 if(ac===2){
  const r=new T.Group();r.name='Fitas';J.head.add(r);r.position.set(.377,.54,.21);mola(r,.62,1)
  pe(r,'Laço',k=>{for(const s of dupla)mecha(k,[[0,0,0],[.094+s*.034,-.132,-.04],[.139+s*.06,-.36,-.162],[.092+s*.055,-.48+s*.054,-.302]],.036,[c,b],.32,1,.72)},TM.base,false)
 }
}

const GC=new Map(),memo=(k,f)=>{if(!GC.has(k))GC.set(k,f());return GC.get(k)}
const FECHADOS=['campina','viajante','dbibl','dfund','forja','polido','vila','yokaria','auberon','dcirc']
// o: elmo e peito são o tema (ou ''), campo põe a roupa inicial, cabelo refaz o cabelo e o acessório, botas avisa que já há botas
export function atelier(h,o){
 const springs=[],J=h.J,L=h.look
 const chave=[L.h,L.hc,L.g,L.ac,L.dy,o.elmo||'',o.peito||''].join()
 function pe(parent,n,fn,mat=TM.base,outline=true){
  const oque=['Camisa de estopa','Panos remendados','Manga gasta','Faixas de lona','Luva de trabalho','Calça de trabalho','Perneira','Bota de roça'].includes(n)?'':chave
  const g=memo(['at',n,oque,Object.keys(J).find(k=>J[k]===parent)||''].join(),()=>{const k=new Kit();fn(k);return k.g.length?k.geo():null})
  if(!g)return
  const obj=outline?mesh(g,mat):mesh(g,mat,null),gr=new T.Group();gr.name=n;gr.add(obj);parent.add(gr)
 }
 function mola(obj,w,s){springs.push({obj,w,s,vx:0,vz:0})}
 const elmo=TEMAS[o.elmo]?o.elmo:'',peito=TEMAS[o.peito]?o.peito:''
 if(o.cabelo)for(const obj of J.head.children.slice(3))if(!Object.values(J).includes(obj)&&(!o.chapeu||obj!==o.chapeu))obj.visible=false
 if(elmo)conjunto(J,pe,elmo,'elmo')
 if(peito)conjunto(J,pe,peito,'corpo')
 if(o.campo){
  for(const obj of h.pele)obj.visible=false
  if(h.cape)h.cape.visible=false
  campo(J,pe,{botas:o.botas})
 }
 if(o.cabelo){
  if(!L.cx)cabelo(h,pe,mola,(!o.chapeu||h.cls==='eng')&&(!elmo||!FECHADOS.includes(elmo)),!!o.chapeu&&h.cls==='necro')
  acessorio(J,pe,mola,L.ac,L.dy)
 }
 return dt=>{
  const sw=h.hm.uSw.value,tempo=Math.min(dt,.1),steps=Math.ceil(tempo*90)
  for(const m of springs){
   const r=m.obj.rotation,f=14-5*m.w
   const tx=m.w*T.MathUtils.clamp(-sw.y*3.9+sw.z*1.3+.033*S(sw.w+m.s),-.19,.93)
   const tz=m.w*T.MathUtils.clamp(sw.x*3.3+.046*S(sw.w*.81+m.s),-.49,.49)
   for(let i=0;i<steps;i++){
    const t=tempo/steps
    m.vx+=t*((tx-r.x)*f*f-1.34*f*m.vx)
    m.vz+=t*((tz-r.z)*f*f-1.34*f*m.vz)
    r.x+=t*m.vx;r.z+=t*m.vz
   }
  }
 }
}
