import * as T from 'three';
import {KitP} from './kitleve.js';
// Nome, máscara, silhueta, metal, acabamento e luz.
const projetos=[
['Carrasco do Abismo',0,0,'e5d3b0 ad6741 ff3924'],
['Rei dos Mortos',0,1,'d3dce7 f3b651 45ffda'],
['Crânio de Sangue',0,2,'ad243a f8bc67 ffa521'],
['Coveiro de Obsidiana',0,3,'514964 a987dd fa46ae'],
['O Último Berrante',0,4,'ead7b6 82513b 86dfff'],
['Mandíbula de Ferro',1,5,'76859b e9ad58 ff6135'],
['Demônio da Geada',1,6,'9dccf2 d8ffff 3affff'],
['Devorador de Sóis',1,7,'452c41 f89535 ffd342'],
['Ossada do Tirano',1,8,'d8ceb3 994133 f92538'],
['Arauto da Peste',1,9,'687552 c4be7a a9ff23'],
['Máscara do Oni',2,2,'d43835 fdc35b ffe34f'],
['Fúria da Montanha',2,0,'344469 c3dcfc 44cbff'],
['O Sorriso Vazio',2,10,'d7d1cb e83545 da2455'],
['General das Cinzas',2,11,'71405a cda852 ff722b'],
['Guardião da Caldeira',2,4,'ac4629 f5ad53 ffef8c'],
['Paladino do Alvorecer',3,12,'ece6d4 edaf45 54eaff'],
['Bastião Azul',3,13,'3053a1 e7c35d 97f9ff'],
['Sentinela de Prata',3,14,'a5bbd5 fff1b9 55bbff'],
['Soberano de Ébano',3,1,'39384c f4bb4d ff6a66'],
['Chama da Guarda',3,15,'b93537 ffad42 ffe33b'],
['Bico de Aço',4,16,'697d94 e7bf69 73fff4'],
['Corvo Imperial',4,7,'382c56 a082ca ee70ff'],
['Águia de Guerra',4,12,'f6e9cb f5b04e 48c9ff'],
['Olho do Falcão',4,17,'257073 d9b36b 86ffc3'],
['Vigia do Poente',4,13,'873e4a ffc579 ffa676'],
['Raposa de Marfim',5,10,'f9eed6 c43832 ff8735'],
['Lobo do Inverno',5,6,'7895b6 e1f9ff 69fdff'],
['Gato da Meia-Noite',5,18,'403860 e6ac62 ef78ff'],
['Caçador das Brumas',5,9,'5c947e d8c580 b8ffa0'],
['Dente de Sabre',5,5,'c07a39 4f3032 ffd75a'],
['Vapor de Cobre',6,19,'ba683d e9c06d 57ecff'],
['Olho de Ciclope',6,3,'525c79 ef9441 ff4c23'],
['Piloto do Relâmpago',6,17,'285591 f4d358 55ffff'],
['Engrenagem Real',6,14,'238585 fcc666 ffa65a'],
['Forno de Cerco',6,8,'674044 ff9143 ffda3e'],
['Coroa da Serpente',7,11,'397d6e f8c467 caff45'],
['Dragão Carmesim',7,5,'a8253a f49c36 ffed63'],
['Hidra Ancestral',7,2,'345549 8dcd77 edff55'],
['Leviatã',7,16,'215783 6bdcd6 afffff'],
['Ruína do Céu',7,0,'614189 e6b6ff fb77ff'],
['Andorinha Celeste',8,12,'72b9d3 fcebc3 d5ffff'],
['Rosa de Cristal',8,18,'cc719e ffe4c4 ffabdd'],
['Oráculo da Lua',8,7,'58448c f7d9a7 8ce4ff'],
['Cervo de Jade',8,9,'46a694 ffd688 aafffd'],
['Dama da Aurora',8,15,'faf0de da935a f77aaa'],
['Samurai do Vento',9,11,'29456b f1ae45 83f9ff'],
['Guerreiro do Sol',9,13,'994329 f9cf50 ffff72'],
['Ronin das Sombras',9,4,'483d57 d24b52 ff4b74'],
['Comandante de Jade',9,1,'267169 d5ad54 9cffdb'],
['Shogun do Fim',9,8,'762134 f7af49 ff782d']
];
export const ELMOS=projetos.map(([n],i)=>({n,i,c:'elmo',k:'elmo-'+String(i+1).padStart(2,'0')}));
export function elmo({i}){
 const [,f,h,pal]=projetos[i], [a,m,l]=pal.split(' ').map(v=>'#'+v);
 const k=new KitP,g=new KitP,dark='#171426',ink='#0b0a16',shade='#'+new T.Color(a).multiplyScalar(.31).getHexString();
 const metal=[shade,a], trim=[m,'#fff0bc'],both=[-1,1],PI=Math.PI;
 const ball=(x,y,z,w,H,d,c,r=0)=>k.ball(1,c,[x,y,z],[w,H,d],[0,0,r],14);
 const gem=(x,y,z,r,col=l)=>g.gem(r,col,[x,y,z],[.76,1.3,.58]);
 // Placas curvadas ao redor das têmporas, incluindo os recortes das órbitas.
 function plate(pts,z,c,d=.024,bend=.95,holes=[],target=k){
   const path=q=>q.map(v=>new T.Vector2(...v)),sh=new T.Shape(path(pts));
   for(const q of holes)sh.holes.push(new T.Path(path(q)));
   const geo=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSegments:1,bevelSize:.005,bevelThickness:.004});
   const P=geo.attributes.position;
   for(let j=0;j<P.count;j++)P.setZ(j,P.getZ(j)-bend*P.getX(j)**2);
   geo.computeVertexNormals();target.add(geo,c,[0,0,z]);
 }
 // Chifre de seção variável com anéis perpendiculares à curva.
 function horn(points,R,c,band=true){
   const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)));
   const N=22,M=10,F=curve.computeFrenetFrames(N,false),v=[],idx=[];
   for(let j=0;j<=N;j++){
     const t=j/N,center=curve.getPointAt(t),r=R*(1-t)**.76*(1+.04*Math.cos(12*PI*t))+.0006;
     for(let b=0;b<M;b++){
       const ang=b*2*PI/M,q=center.clone().addScaledVector(F.normals[j],r*Math.cos(ang)).addScaledVector(F.binormals[j],r*Math.sin(ang));
       v.push(...q.toArray());
       if(j<N){const x=j*M+b,y=j*M+(b+1)%M;idx.push(x,y,x+M,y,y+M,x+M)}
     }
     if(band&&(j===3||j===6)){
       const geo=new T.TorusGeometry(r,.009,5,12);
       geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),F.tangents[j]));k.add(geo,m,center.toArray());
     }
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();k.add(geo,c);
 }
 const H=[.373,.345,.327,.392,.346,.32,.345,.342,.344,.31][f];
 k.lathe([[.285,-.234],[.35,-.19],[.391,.002],[.383,.121],[.331,H*.65],[.22,H*.87],[.09,H*.98],[0,H]],metal,undefined,undefined,32);
 ball(0,-.064,.045,.36,.294,.355,ink);
 for(let j=0;j<3;j++){
   const r=.348-j*.021;
   k.add(new T.LatheGeometry([[r-.018,-.09],[r+.019,-.172],[r+.024,-.186],[r-.024,-.183]].map(q=>new T.Vector2(...q)),20,1.15,3.98),j===1?shade:metal,[0,-j*.073,-.019]);
 }
 const sockets=[];
 for(const s of both){
   const mirror=q=>q.map(([x,y])=>[s*x,y]),P=(q,...args)=>plate(mirror(q),...args),hornS=(q,...args)=>horn(q.map(([x,y,z])=>[s*x,y,z]),...args);
   const eye=mirror([[.044,-.041],[.108,.002],[.251,.065],[.281,.019],[.241,-.082],[.123,-.11],[.063,-.09]]);
   sockets.push(eye);
   plate(eye,.405,ink,.016);
   P([[.078,-.039],[.238,.019],[.184,-.048],[.117,-.061]],.426,l,.007,.95,[],g);
   ball(s*.355,.013,0,.066,.124,.12,shade);
   k.tor(.092,.014,m,[s*.41,.02,0],[0,PI/2,0],16);
   k.gem(.064,m,[s*.414,.02,0],[.43,1,1]);
   // Silhuetas laterais
   const routes=[
    [[.28,.17,0],[.47,.25,-.06],[.585,.48,-.07],[.515,.694,.062],[.463,.76,.19]],
    [[.27,.183,.01],[.391,.361,.012],[.367,.607,.069]],
    [[.245,.192,.162],[.302,.413,.223],[.249,.592,.297],[.185,.685,.35]],
    [[.32,.092,0],[.541,.13,.048],[.661,.015,.162],[.58,-.179,.233],[.47,-.108,.29],[.521,-.025,.31]],
    [[.314,.101,.02],[.504,.128,.082],[.677,.242,.063],[.804,.417,-.082]],
    [[.298,.123,.017],[.483,.201,-.212],[.514,.402,-.509],[.421,.525,-.664]],
    [[.26,.17,.03],[.466,.321,.017],[.542,.619,-.07]],
    [[.286,.115,0],[.536,.335,-.095],[.466,.623,-.14],[.26,.757,-.03]],
    [[.281,.128,.052],[.443,.313,.052],[.499,.557,.111]],
    [[.245,.177,0],[.422,.364,-.056],[.433,.623,.015],[.524,.766,.116]]
   ];
   if(h<10)hornS(routes[h],h===9?.062:h===3?.124:.103,h===0||h===2||h===4?[dark,shade]:[shade,m]);
   if(h===9)for(let j=0;j<2;j++)hornS([[.42,.38+j*.17,-.025],[.55,.452+j*.184,0],[.65,.59+j*.149,.02]],.038,trim,false);
   if(h===8||h===6||h===5)for(let j=0;j<2;j++)hornS([[.34,.082-j*.089,0],[.481,.122-j*.112,-.077],[.61,.215-j*.16,-.21]],.064,h===6?trim:metal,false);
   if(h===10||h===18||f===5){
     const x=h===18?.51:.403,y=h===10?.677:.521;
     P([[.115,.25],[x,y],[.407,.165],[.304,.088]],.128,metal,.092,.28);
     P([[.205,.245],[x-.036,y-.11],[.363,.187]],.228,m,.012,.28);
   }
   if(h===11||h===12||h===16||h===17){
     for(let j=0;j<4;j++){
       const y=.284-j*.096,w=.59+.045*Math.sin(j);
       P([[.283,y-.13],[.442,y-.042],[w,y+(h===12?.285:h===16?-.21:.126)],[.491,y-.112],[.319,y-.194]],.148+j*.014,j%2?metal:trim,.036,.62);
     }
   }
   if(h===19||h===14){
     for(let j=0;j<(h===19?2:1);j++){
       k.cyl(.053,.082,.286,metal,[s*(.365-j*.121),.236,-.125],[0,0,-s*.37],10);
       k.cyl(.068,.068,.035,m,[s*(.415-j*.121),.363,-.125],[0,0,-s*.37],10);
     }
   }
   if(f<2){
     P([[.153,-.162],[.308,-.072],[.341,-.162],[.238,-.206],[.185,-.286]],.407,metal,.047);
     if(f===1||h===4)hornS([[.194,-.257,.382],[.274,-.18,.487],[.302,-.044,.524]],.046,trim,false);
   }else{
     P([[.307,.064],[.378,-.03],[.325,-.276],[.17,-.355],[.111,-.166],[.263,-.083]],.383,metal,.042);
     P([[.329,-.033],[.315,-.213],[.204,-.302],[.262,-.195]],.438,m,.013);
   }
   if(f===2||f===7){
     for(let j=0;j<3;j++)P([[.082+j*.052,-.163],[.127+j*.052,-.145],[.118+j*.052,-.242-(j%2)*.039]],.469,trim,.021);
     hornS([[.204,-.267,.384],[.287,-.19,.471],[.298,-.098,.527]],.048,trim,false);
   }
   if(f===9)for(let j=0;j<3;j++){
     P([[.289,-.053-j*.072],[.391,-.018-j*.052],[.446+j*.018,-.131-j*.073],[.305,-.163-j*.076]],.242+j*.038,j===1?shade:metal,.052,.27);
     for(let b=0;b<3;b++)ball(s*(.331+b*.04),-.11-j*.069,.27+j*.038,.012,.012,.012,m);
   }
   if(f===8||f===5)for(let j=0;j<3;j++)P([[.127,-.12-j*.057],[.319,-.057-j*.076],[.211,-.145-j*.062]],.449,m,.011);
 }
 if(f<2){
   plate([[-.113,-.265],[-.154,-.155],[-.306,-.124],[-.342,.087],[-.276,.209],[-.137,.304],[0,.325],[.137,.304],[.276,.209],[.342,.087],[.306,-.124],[.154,-.155],[.113,-.265]],.437,metal,.038,1.03,[...sockets,[[0,-.066],[.049,-.178],[0,-.16],[-.049,-.178]]]);
   for(let j=-3;j<=3;j++){
     const u=Math.abs(j);
     k.box(.041,.074-u*.006,.056,[shade,a],[j*.045,-.264+u*.009,.46-u*.009],[0,j*.094,0],.009);
     if(f===1)k.box(.038,.053,.05,a,[j*.043,-.341+u*.006,.432-u*.009],undefined,.006);
   }
   if(f===1)ball(0,-.346,.308,.194,.062,.123,metal);
 }else if(f===6){
   for(const s of h===3?[0]:both){
     const R=s?.114:.163,x=s*.163;
     k.cyl(R,R,.084,shade,[x,0,.393],[1.571,0,0],16);
     k.tor(R,.024,m,[x,0,.44]);g.ball(R*.79,l,[x,0,.441],[1,1,.28]);
     k.tor(R*.46,.009,ink,[x,0,.479]);k.gem(.029,ink,[x,0,.487]);
   }
   for(let j=-2;j<=2;j++)k.box(.033,.112,.048,m,[j*.052,-.205,.395-.011*Math.abs(j)],undefined,.006);
 }else if(f===4||f===5||f===7){
   const W=f===4?.14:.185,Z=f===4?.766:f===5?.594:.637;
   for(const s of both){
     const q=[0,.076,.441,s*W,-.125,.395,0,-.162,Z,0,-.162,Z,s*W,-.125,.395,0,-.295,.378];
     const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(s<0?q:[...q.slice(6,9),...q.slice(3,6),...q.slice(0,3),...q.slice(15),...q.slice(12,15),...q.slice(9,12)],3));geo.computeVertexNormals();k.add(geo,f===4?trim:metal);
   }
   if(f!==4)ball(0,-.153,Z-.018,.069,.04,.039,ink);
 }else if(f===3||f===9||f===8){
   plate([[-.222,-.102],[0,-.064],[.222,-.102],[.158,-.299],[0,-.396],[-.158,-.299]],.394,metal,.033,1.57);

   if(f===3){
     for(let j=-3;j<=3;j++){
       const x=j*.043,y=-.223,d=.085-.011*Math.abs(j);
       plate([[x-.01,y+d],[x+.01,y+d],[x+.008,y-d],[x-.008,y-d]],.434,j===0?m:ink,.006,1.57);
     }
   }else if(f===9){
     for(const r of both){
       for(let j=0;j<3;j++)plate([[0,-.14-j*.062],[r*.15,-.108-j*.062],[r*.15,-.127-j*.062],[0,-.171-j*.062]],.439,j===1?m:shade,.009,1.57);
       horn([[r*.063,-.175,.444],[r*.155,-.174,.476],[r*.203,-.112,.472]],.027,trim,false);
     }
   }else{
     for(const r of both)for(let j=0;j<3;j++)plate([[0,-.156-j*.074],[r*(.177-.023*j),-.092-j*.073],[r*.068,-.209-j*.068],[0,-.255-j*.07]],.439+j*.009,j===1?trim:metal,.016,1.5);
   }
 }else{
   ball(0,-.299,.301,.221,.084,.128,metal);
   k.gem(.10,m,[0,-.063,.422],[.73,1.06,.76]);
 }
 if(f!==6)for(const s of both){
   const z=f<2?.481:.428;
   plate([[0,.015],[s*.148,.074],[s*.328,.155],[s*.287,.071],[s*.071,-.002],[0,-.034]],z,f<2?metal:trim,.019);
 }
 if(h===13||h===15){
   for(let j=0;j<6;j++)horn([[0,.282,.06],[0,.526,.06-j*.03],[0,.655-j*.035,-.261],[0,.418-j*.064,-.579],[0,.165-j*.072,-.647]],.081,j%2?m:a,false);
 }else if(h===1||h===8||h===11){
   for(let j=-2;j<=2;j++)k.gem(.115,j%2?metal:trim,[j*.097,.327-.007*j*j,.207],[.59,j===0?2.05:1.44,.54],[0,0,-j*.24]);
 }
 if(f===9||h===11){
   for(const s of both)plate([[0,.106],[s*.233,.209],[s*.45,.539],[s*.329,.171],[0,.027]],.416,trim,.029);
 }
 if(h!==13&&h!==15){
   const z=f<2?.482:.405;

   if(i%5===0&&f<2){
     for(const r of both)plate([[r*.021,.113],[r*.113,.187],[r*.073,.193],[r*.128,.241],[r*.048,.2],[r*.089,.181]],z,shade,.006);
     horn([[0,.304,.131],[0,.312,.365],[0,.248,.474],[0,.088,.495]],.051,metal,false);
   }else if(i%5===1||h===1){
     k.tor(.064,.012,m,[0,.185,z],undefined,18);
     k.gem(.054,shade,[0,.185,z],[1,1,.48]);gem(0,.185,z+.022,.033);
   }else if(i%5===2){
     for(const r of both)plate([[0,.094],[r*.189,.234],[r*.093,.201],[r*.126,.267],[0,.188]],z,m,.012);
   }else if(i%5===3){
     k.gem(.083,m,[0,.177,z],[.8,1.5,.41]);gem(0,.178,z+.035,.047);
   }else{
     for(let j=-1;j<=1;j++)k.gem(.04,m,[j*.069,.163+Math.abs(j)*.034,z-j*j*.006],[.84,1.87,.46]);
   }
 }

 for(const r of both){
   // Ponte entre a máscara e a charneira.
   ball(r*.318,-.055,.21,.071,.119,.146,metal);
   ball(r*.336,-.028,.287,.024,.024,.024,m);
   if(f<2){
     ball(r*.183,.135,.315,.145,.114,.104,metal);
     if(i%2===0)k.cyl(.031,.005,.124,trim,[r*.102,-.314,.445],[0,0,-r*.119],8);
   }
   if(f===7){
     for(let q=0;q<3;q++)horn([[r*(.072+q*.051),.294,.193],[r*(.09+q*.061),.428-q*.032,.12],[r*(.134+q*.071),.462-q*.043,-.061]],.047,trim,false);
   }
   if(f===2)plate([[0,-.142],[r*.103,-.122],[r*.198,-.149],[r*.052,-.193],[0,-.184]],.459,shade,.014);
   if(f===4||f===5)for(let j=0;j<3;j++)plate([[r*.065,.068+j*.044],[r*.231,.1+j*.043],[r*.269,.137+j*.043],[r*.144,.114+j*.043]],.416-j*.014,j%2?m:metal,.012,1.31);
 }
 return [k.geo(),g.geo()];
}
