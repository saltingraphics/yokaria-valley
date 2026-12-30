// Parafusadeiras da Welding Foreman: os 15 modelos do Estúdio Lumiar. Cada um é montado uma vez e as cópias dividem a malha.
import * as T from 'three'; import {Kit,mesh,TM} from './mats.js';
// Nome, escala, raio do motor, comprimento da carcaça, esmalte, liga, luz.
const designs=[
 ['Faísca de Bolso',.91,.086,.24,'ffc339','fff3cd','76fcff'],
 ['Chave de Convés',1.14,.098,.38,'19718a','e7a551','47ffe2'],
 ['Rebitadora de Mina',1.38,.135,.43,'c74129','ffc357','ff8035'],
 ['Agulha de Precisão',1.01,.071,.49,'e8efef','3487b4','77edff'],
 ['Tambor de Latão',1.23,.126,.32,'895135','ffca70','9affaf'],
 ['Vespa da Oficina',1.12,.09,.34,'d7df31','37384c','dbff6b'],
 ['Prensa de Cerco',1.47,.129,.46,'405276','d3e1ed','ffa843'],
 ['Biela a Vapor',1.22,.111,.37,'14776e','fcad5e','a8fffb'],
 ['Rosa de Catraca',.95,.097,.28,'ec6583','ffe499','ffd6fc'],
 ['Condutor de Trilhos',1.27,.087,.52,'624699','bccaff','7dfff3'],
 ['Fauce de Magma',1.52,.131,.47,'ad2733','ffae46','ff540d'],
 ['Órbita de Selene',1.21,.088,.41,'453680','ffdb81','8effff'],
 ['Ferrão da Colmeia',1.14,.103,.39,'eba129','ffde76','caff44'],
 ['Mandíbula do Véu',1.41,.125,.42,'463056','f1dfb9','93ff60'],
 ['Coração da Nevasca',1.36,.106,.48,'3572bb','d3f3ff','64ffff']
];
const brocas=designs.map(([name,scale,r,len,...palette],id)=>({id,scale,r,len,palette,unique:id>=10}));
const X=[Math.PI/2,0,0],Y=[0,0,Math.PI/2],U=[0,0,0],S=Math.sin,C=Math.cos,TAU=2*Math.PI;
const dark='#1b1b30',steel='#45536a',rubber='#302337',silver='#ced5e4';
function part(parent,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
function build(it,tool){
 const {id:i,scale,r,len,unique}=it,[a,m,l]=it.palette.map(x=>'#'+x);
 const y=.036+r,z0=-len*.34,z1=z0+len,mid=(z1+z0)*.5;
 const motor=part(tool,0,y,0),rotor=part(motor,0,0,z1),aura=part(motor,0,0,mid);rotor.name='rotor';aura.name='aura';
 let k=new Kit(1),g=new Kit(1);
 function finish(node){
   if(k.g.length)node.add(mesh(k.geo(),TM.base,null));
   if(g.g.length)node.add(mesh(g.geo(),TM.glow,null));
   k=new Kit(1);g=new Kit(1);
 }
 const box=(x,y,z,w,h,d,col,rot=U,b=.009)=>k.box(w,h,d,col,[x,y,z],rot,b);
 const cyl=(x,y,z,w,d,col,rot=X,n=16)=>k.cyl(w,w,d,col,[x,y,z],rot,n);
 const rim=(x,y,z,w,t,col,rot=U)=>k.tor(w,t,col,[x,y,z],rot,20);
 const glow=(x,y,z,w,h,d,col=l,rot=U)=>g.box(w,h,d,col,[x,y,z],rot,.004);
 const cut=(x,y,z,w,h,d,col,rot=U)=>k.gem(1,col,[x,y,z],[w,h,d],rot);
 const bolt=(x,y,z,w=.011)=>cyl(x,y,z,w,.012,m,Y,6);
 function arc(ax,ay,az,R,t,angle,size,col,rot=U){
   const shape=new T.TorusGeometry(R,t,7,24,size);shape.rotateZ(angle);k.add(shape,col,[ax,ay,az],rot);
 }
 // Empunhadura com encaixe comum, gatilho, sapata da bateria e frisos.
 box(0,-.015,0,.082,.216,.094,dark,[.144,0,0],.024);
 for(let j=0;j<5;j++)box(0,-.091+j*.026,-.011+j*.004,.087,.011,.099,steel,[.144,0,0]);
 box(0,.024,.065,.042,.058,.028,m,[.19,0,0]);
 const bat=i===3||i===11?.116:i===6||i===10?.255:.178;
 box(0,-.126,-.024,.129,.062,bat,a,U,.016);
 box(0,-.162,-.024,.137,.024,bat+.012,dark);
 for(const s of [-1,1]){
   box(s*.065,-.122,-.036,.012,.038,bat*.57,dark);
   for(let j=0;j<3;j++)glow(s*.072,-.122,-.056+.02*j,.006,.014,.011);
 }
 finish(tool);
 const squared=[0,2,5,6,9].includes(i);
 if(squared)box(0,0,mid,2*r,2*r,len,a,U,r*.44);
 else cyl(0,0,mid,r,len,[dark,a],X,i===8?8:16);
 for(const [z,w,col] of [[z0,r*.95,dark],[z0-.024,r*.78,m],[z1-.03,r*1.06,m],[z1,r,dark]])cyl(0,0,z,w,.035,col,X,12);
 for(let j=0;j<4;j++)box(0,(j-1.5)*r*.29,z0-.044,r*.84,.009,.007,dark);
 for(const s of [-1,1]){
   const x=s*r;
   box(x,0,mid,.033,r*1.16,len*.76,dark,U,.014);
   box(x*1.13,0,mid,.025,r*.96,len*.704,a,U,.012);
   for(let j=0;j<3;j++)box(x*1.13+s*.014,0,mid+.008+j*.029,.008,.072,.013,dark,[.35,0,0]);
   for(const dz of [-.29,.29])bolt(x*1.13+s*.017,r*.28,mid+len*dz,.008);
   if(i===0){
     box(x,.018,mid-.043,.064,.09,.082,m,U,.023);
     bolt(x+s*.034,.02,mid-.043,.021);
   }else if(i===1){
     cyl(x,.057,mid,.032,len*.94,steel);
     for(let j=0;j<5;j++)rim(x,.057,mid-.114+j*.056,.033,.006,m);
     box(x,-.051,mid,.035,.035,.27,m);
   }else if(i===2){
     box(x,0,mid,.096,.216,.277,dark,U,.038);
     for(let j=-2;j<=2;j++)box(x+s*.051,0,mid+.046*j,.016,.18,.028,j%2?dark:m,[-.41,0,0]);
     box(x,.18,mid,.043,.096,.29,steel,U,.022);
   }else if(i===3){
     cyl(x,.047,mid+.033,.018,len*.97,m);
     glow(x*1.31,.003,mid,.012,.014,.277);
   }else if(i===4||i===8){
     const R=i===4?.111:.084;
     cyl(x,0,mid,R,.081,steel,Y);
     rim(x+s*.042,0,mid,R*.84,.012,m,[0,Math.PI/2,0]);
     for(let j=0;j<8;j++){
       const t=j*TAU/8;
       if(i===4)cyl(x+s*.048,S(t)*.062,mid+C(t)*.062,.019,.018,m,Y,8);
       else cut(x+s*.055,S(t)*.05,mid+C(t)*.05,.012,.023,.041,j%2?m:a,[-t,0,0]);
     }
     bolt(x+s*.062,0,mid,.031);
   }else if(i===5){
     for(let j=0;j<3;j++)box(x+s*.023,.063-j*.056,mid-j*.028,.027,.026,.232,m,[.21,0,0]);
     cut(x,.101,z0,.023,.051,.136,a,[.26,0,0]);
   }else if(i===6){
     for(let j=0;j<2;j++){
       cyl(x,(j-.5)*.166,mid+.018,.052,.47,steel,X,8);
       cyl(x,(j-.5)*.166,z1+.022,.041,.092,m);
     }
     box(x+s*.046,0,mid,.035,.18,.192,m);
     for(let j=0;j<4;j++)bolt(x+s*.069,0,mid-.066+.043*j,.015);
   }else if(i===7){
     cyl(x,.064,mid-.049,.051,.239,m,U);
     for(const h of [-.021,.13,.18])cyl(x,h,mid-.049,.06,.024,dark,U);
     arc(x,.026,mid+.035,.084,.018,0,Math.PI,m,[0,Math.PI/2,0]);
     glow(x+s*.051,.061,mid-.049,.01,.108,.02);
   }else if(i===9){
     box(x,.036,mid+.04,.062,.097,.548,steel);
     glow(x+s*.033,.036,mid+.047,.011,.018,.46);
     for(const z of [z0+.031,z1])box(x,.036,z,.078,.11,.048,m);
   }else if(i===10){
     // Mandíbulas em duas placas, presas e crista.
     box(x,0,mid,.068,.185,.327,a,[-.11,0,0],.026);
     for(let j=0;j<4;j++){
       cut(x+s*.021,.094,mid-.141+j*.089,.044,.141-j*.018,.058,[a,m],[ -.64,0,-s*.21]);
       cut(x+s*.033,-.079,mid+.044+j*.065,.027,.054,.03,m,[.28,0,0]);
     }
     cut(x+s*.042,.032,mid+.04,.021,.052,.14,dark,[-.28,0,0]);
     glow(x+s*.061,.032,mid+.052,.009,.022,.106,l,[-.28,0,0]);
     cut(x,-.114,z1-.014,.057,.04,.178,steel,[.08,0,0]);
   }else if(i===11){
     arc(x,0,mid,.159,.019,.57,5.14,m,[0,Math.PI/2,0]);
     arc(x,.018,mid-.022,.139,.012,.65,4.79,silver,[0,Math.PI/2,0]);
     cut(x+s*.028,0,mid,.03,.117,.062,m);
     g.gem(.038,l,[x+s*.056,0,mid],[.42,1.93,1]);
   }else if(i===12){
     for(let j=0;j<2;j++){
       k.ball(1,[m,a],[x+s*.047,.104,mid-.093+j*.087],[.026,.139,.057],[-.81,0,-s*.46]);
       cut(x+s*.057,.101,mid-.093+j*.087,.023,.123,.023,silver,[-.81,0,-s*.46]);
     }
     for(let j=0;j<5;j++){
       const h=j%2?.027:-.027;
       cyl(x+s*.022,h,mid-.111+j*.051,.033,.041,dark,Y,6);
       g.cyl(.022,.022,.01,l,[x+s*.047,h,mid-.111+j*.051],Y,6);
     }
   }else if(i===13){
     k.ball(1,m,[x,0,mid],[.071,.121,.139]);
     k.ball(1,dark,[x+s*.058,.022,mid+.033],[.021,.051,.069],[-.29,0,0]);
     g.ball(.028,l,[x+s*.078,.022,mid+.036],[.34,.79,1.42],[-.29,0,0]);
     arc(s*.119,.094,mid-.064,.096,.027,-.54,3.83,m,[0,Math.PI/2,0]);
     for(let j=0;j<5;j++)cut(x+s*.032,-.098,mid-.029+j*.039,.029,.063-j*.005,.024,m);
   }else if(i===14){
     for(let j=0;j<5;j++)cut(x+s*.015,.066,mid-.143+j*.081,.058,.174-j*.019,.064,[a,silver],[-.64,0,-s*.29]);
     for(let j=0;j<3;j++)cut(x+s*.02,-.048,mid-.104+j*.1,.039,.091,.044,[steel,l],[.54,0,0]);
     glow(x+s*.065,.018,mid,.016,.019,.273);
   }
 }
 if(i===2||i===6){
   for(const z of [z0+.059,z1-.071])box(0,r+.04,z,.078,.13,.054,steel,[.21,0,0]);
   box(0,r+.103,mid,.088,.051,len-.035,dark,U,.02);
 }else if(i===3||i===9){
   box(0,r+.031,mid,.037,.088,.136,dark);
   cyl(0,r+.077,mid,.037,.203,m);
   cyl(0,r+.077,mid+.094,.048,.049,dark);
   g.cyl(.029,.029,.016,l,[0,r+.077,mid+.115],X);
 }else if(i===7){
   cyl(0,r+.045,mid,.064,.05,m);
   cyl(0,r+.045,mid+.026,.053,.01,silver);
   box(0,r+.056,mid+.036,.01,.06,.01,dark,[0,0,.74]);
 }else if(i===10||i===13){
   for(let j=0;j<4;j++)cut(0,r+.021,z0+.061+j*.089,.048,.107-j*.011,.073,[dark,m],[-.52,0,0]);
 }else box(0,r,mid,.052,.034,len*.78,m);
 finish(motor);
 const nose=[.111,.179,.182,.249,.144,.195,.217,.182,.121,.244,.213,.202,.188,.19,.255][i];
 k.cyl(.053,r*.94,nose*.68,steel,[0,0,nose*.34],X,12);
 for(let j=0;j<3;j++){
   const u=j/3;
   cyl(0,0,.014+u*nose*.67,r*(1-u)*.91+u*.065,.021,j===1?dark:m,X,12);
 }
 cyl(0,0,nose*.72,.052,.055,dark,X,8);
 cyl(0,0,nose*.88,.039,nose*.28,silver,X,6);
 cyl(0,0,nose,.033,.017,dark,X,6);
 g.cyl(.018,.018,.011,l,[0,0,nose+.01],X,8);
 for(let j=0;j<6;j++){
   const u=j*TAU/6;
   glow(S(u)*r*.73,C(u)*r*.73,nose*.27,.013,.017,.044,l,[0,0,-u]);
 }
 finish(rotor);
 if(unique){
   const n=[10,7,6,8,12][i-10];
   for(let j=0;j<n;j++){
     const u=j*TAU/n,R=r+.048+(i===11?.051:0);
     const p=[S(u)*R,C(u)*R,i===11?0:.113*C(3*u)];
     if(i===12)rim(...p,.03,.004,m);
     g.gem(.012,l,p,[.68,i===14?2.1:1,i===10?2.7:1],[0,0,-u]);
   }
   if(i===11)rim(0,0,0,r+.101,.005,m);
   finish(aura);
 }
 tool.scale.setScalar(scale);
 const tip=part(rotor,0,0,nose+.019);tip.name='ponta';
 return {mid,unique,peso:[0,.08,1,0,.32,.15,1,.54,0,.28,1,.34,.57,.83,.78][i]};
}
const molde=new Map();
// n de 1 a 15. A peça aponta para +z e a mão segura na origem
export function broca(n){
 const id=Math.max(0,Math.min(14,(n|0)-1));
 if(!molde.has(id)){const g=new T.Group();molde.set(id,[g,build(brocas[id],g)])}
 const [M,info]=molde.get(id),g=new T.Group(),c=M.clone(),mat=TM.glow.clone(),acha=k=>c.getObjectByName(k),rotor=acha('rotor'),aura=acha('aura');
 c.traverse(o=>{if(o.material===TM.glow)o.material=mat});g.add(c);
 g.glow={material:mat};g.corpo=c;g.ponta=acha('ponta');g.peso=info.peso;g.cor='#'+brocas[id].palette[2];
 g.gira=(dt,t,kick,speed)=>{
   rotor.rotation.z+=dt*(speed*24+.65);
   if(info.unique){aura.rotation.z+=dt*(.98+speed*4);aura.position.z=info.mid+.044*S(t*2.4)+.05*kick;aura.scale.setScalar(1+.053*S(t*3)+.094*kick)}
 };
 return g;
}
