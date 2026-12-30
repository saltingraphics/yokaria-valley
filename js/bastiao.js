// Bastião, o meka da Welding Foreman, e o traje de oficina dela: os modelos do Estúdio Lumiar dentro do jogo.
import * as T from 'three'; import {Kit,mesh,TM} from './mats.js';
const iron='#283149',edge='#54607a',teal='#14737b',light='#33aca5',gold='#ffc66a',bronze='#ac542e',hot='#ef5927',black='#141827',ice='#77fff9',ivory='#ffe9b8';
const X=[Math.PI/2,0,0],Y=[0,0,Math.PI/2], sides=[-1,1];
function joint(parent,x=0,y=0,z=0){
 const j=new T.Group();parent.add(j);j.position.set(x,y,z);return j
}
function talha(draw){
 const k=new Kit(1),gl=new Kit(1);
 const box=(p,w,h,d,color,r,b=.025)=>k.box(w,h,d,color,p,r,b);
 const tube=(p,r,h,color,rot=X,n=16)=>k.cyl(r,r,h,color,p,rot,n);
 const rim=(p,r,t,color,rot)=>k.tor(r,t,color,p,rot,16);
 const lamp=(p,r,h=.018,color=ice)=>gl.cyl(r,r,h,color,p,X,14);
 const bolt=(x,y,z,r=.017)=>tube([x,y,z],r,r*.72,gold,X,6);
 draw({box,tube,rim,lamp,bolt,k,gl});
 return [k.g.length?k.geo():null,gl.g.length?gl.geo():null];
}
// A malha de cada placa é esculpida uma vez só. A chave é a ordem em que ela aparece
const feitas=new Map();let onde='',vez=0;const zera=k=>{onde=k;vez=0};
function plate(parent,draw,chave){
 const k=onde+(chave||vez++);if(!feitas.has(k))feitas.set(k,talha(draw));
 const [a,b]=feitas.get(k);if(a)parent.add(mesh(a,TM.base,null));if(b)parent.add(new T.Mesh(b,TM.glow));
}
// Mochila sempre; ombro, peito, antebraço e canela só onde nenhuma peça equipada cobre
export function traje(j,semPeito,semBota,semLuva){
 zera('e'+[semPeito,semBota,semLuva].map(x=>x?1:0).join(''));
 const bag=joint(j.chest,0,.14,-.264);
 bag.scale.setScalar(1.15); plate(bag,({box,tube,rim,bolt,k})=>{
   box([0,0,0],.458,.39,.21,iron);
   box([0,.119,0],.475,.14,.235,hot);
   box([0,-.063,-.106],.41,.19,.037,teal);
   for(let i=0;i<2;i++){
     box([0,-.019-.09*i,-.128],.36,.072,.02,edge);
     box([0,-.018-.09*i,-.148],.141,.018,.022,gold);
   }
   for(const s of sides){
     box([s*.189,0,-.123],.032,.367,.026,bronze);
     box([s*.134,.073,-.14],.053,.081,.02,gold);
     box([s*.088,.218,0],.023,.084,.027,gold);
     tube([s*.246,.012,0],.038,.29,bronze,[0,0,0]);
     for(const y of [-.107,.09])tube([s*.246,y,0],.046,.028,gold,[0,0,0]);
   }
   tube([0,.255,0],.026,.195,black,Y);
   // Chave de boca e chave de fenda nos suportes externos
   box([.246,.19,0],.021,.255,.034,ivory);
   k.tor(.044,.014,ivory,[.246,.316,0],[0,1.57,2.3],16,4.7);
   tube([-.246,.193,0],.013,.17,ivory,[0,0,0]);
   tube([-.246,.288,0],.031,.123,hot,[0,0,0],8);
 });
 for(const s of sides){
   const n=s<0?'R':'L';
   if(!semPeito)plate(j['a'+n],({box,tube,rim,bolt,k})=>{
     k.ball(1,teal,[s*.034,-.015,0],[.121,.109,.124]);
     box([s*.055,-.025,0],.182,.113,.247,teal,undefined,.049);
     box([s*.054,-.075,0],.19,.033,.25,gold);
     bolt(s*.085,-.012,.127,.022);
   });
   if(!semLuva)plate(j['f'+n],({tube,box})=>{
     tube([0,-.127,0],.086,.147,iron,[0,0,0],10);
     for(const y of [-.07,-.178])tube([0,y,0],.091,.025,bronze,[0,0,0]);
     box([s*.075,-.125,0],.044,.082,.105,hot);
   });
   if(!semBota)plate(j['s'+n],({box,bolt,tube})=>{
     box([0,-.084,.061],.164,.158,.109,teal,undefined,.043);
     box([0,-.034,.112],.138,.026,.027,gold);
     bolt(0,-.096,.119,.025);
     tube([0,-.166,0],.098,.044,iron,[0,0,0],10);
   });
   if(!semPeito)plate(j.chest,({box,bolt})=>{
     box([s*.1,.254,.112],.04,.24,.03,bronze,[0,0,-s*.19]);
     bolt(s*.096,.236,.134);
     box([s*.148,.049,.116],.099,.118,.081,iron);
     box([s*.148,.079,.156],.103,.049,.024,bronze);
   });
 }
 return bag;
}
function titan(root){
 zera('t');
 const core=joint(root,0,1.37,0),legs=[],arms=[],tips=[];
 plate(core,({box,tube,rim,bolt,lamp,k,gl})=>{
   box([0,-.14,0],.97,.84,.82,iron,undefined,.16);
   box([0,.18,0],1.34,.61,.94,teal,undefined,.148);
   for(const s of sides){
     box([s*.393,.156,.427],.456,.54,.198,light,[0,s*.24,-s*.22],.084);
     box([s*.409,.334,.53],.346,.065,.047,gold,[0,s*.24,-s*.22]);
     for(let i=0;i<3;i++)box([s*.375,-.188-i*.078,.403],.21,.051,.079,bronze,[0,0,s*.14]);
     tube([s*.406,.29,-.487],.151,1.086,bronze,[0,0,0]);
     for(const y of [-.12,.361,.758])tube([s*.406,y,-.487],.175,.081,gold,[0,0,0]);
     tube([s*.406,.848,-.487],.118,.142,black,[0,0,0]);
     for(let i=0;i<4;i++)bolt(s*(.302+i*.078),.225,.539,.022);
     // Linhas de pressão do tanque aos ombros
     for(let i=0;i<10;i++){
       const a=i*.184;
       k.ball(.058,i%3?bronze:gold,[s*(.39+.374*Math.sin(a)),.23+.392*Math.cos(a),-.33]);
     }
   }
   tube([0,.034,.502],.317,.186,iron);
   rim([0,.034,.599],.274,.039,gold);
   tube([0,.034,.61],.222,.05,black);
   gl.tor(.152,.026,ice,[0,.034,.646]);
   lamp([0,.034,.655],.083);
   for(let i=0;i<12;i++){
     const a=i*Math.PI/6;
     box([.244*Math.sin(a),.034+.244*Math.cos(a),.644],.038,.074,.046,bronze,[0,0,-a]);
   }
   box([0,-.454,.105],.722,.214,.58,bronze);
   box([0,-.443,.413],.33,.16,.075,iron);
   for(let i=-1;i<=1;i++)box([i*.081,-.443,.459],.045,.11,.025,gold,[0,0,-.28]);
 });
 const head=joint(core,0,.568,.133);
 plate(head,({box,tube,rim,k,gl,bolt})=>{
   box([0,.09,0],.566,.412,.526,iron,undefined,.104);
   box([0,.191,0],.607,.253,.569,teal,undefined,.102);
   box([0,.192,.266],.63,.067,.169,gold);
   box([0,.066,.252],.517,.156,.106,black);
   gl.box(.395,.039,.047,ice,[0,.07,.309]);
   for(const s of sides){
     tube([s*.28,.056,0],.129,.156,bronze,Y);
     tube([s*.363,.056,0],.081,.025,gold,Y,8);
     box([s*.119,.124,.303],.272,.052,.045,edge,[0,0,s*.21]);
   }
   for(let i=-2;i<3;i++)box([.046*i,-.061,.269],.022,.092,.048,bronze);
 });
 for(const s of sides){
   const shoulder=joint(core,s*.842,.249,0),elbow=joint(shoulder,0,-.622,.079);
   arms.push(shoulder);
   plate(shoulder,({box,tube,bolt,k})=>{
     tube([0,-.345,0],.181,.586,black,[0,0,0]);
     for(const z of [-.095,.095])tube([s*.167,-.391,z],.056,.379,gold,[0,0,0]);
     box([0,0,0],.548,.516,.788,iron,undefined,.115);
     box([s*.028,.079,0],.611,.428,.836,s<0?teal:hot,undefined,.099);
     box([s*.028,-.097,0],.622,.07,.842,gold);
     for(let i=-1;i<=1;i++)box([i*.095,.072,.421],.047,.169,.037,ivory,[0,0,-.53]);
     tube([s*.303,.079,0],.176,.093,bronze,Y,12);
     tube([s*.354,.079,0],.113,.026,iron,Y,8);
   });
   plate(elbow,({box,tube,rim,bolt,lamp})=>{
     tube([0,0,0],.243,.515,bronze,Y,12);
     box([0,0,.189],.512,.514,.521,iron,undefined,.086);
     tube([0,0,.407],.316,.296,teal);
     for(const z of [.287,.526])tube([0,0,z],.329,.052,gold);
     for(const x of [-.144,0,.144])bolt(x,.19,.561,.029);
   });
   const hip=joint(root,s*.352,.966,0),knee=joint(hip,0,-.39,.099),boot=joint(knee,0,-.392,-.099);
   legs.push([hip,knee,boot]);
   plate(hip,({box,tube})=>{
     box([0,-.15,0],.37,.42,.403,iron);
     tube([0,-.37,.093],.169,.5,bronze,Y);
   });
   plate(knee,({box,tube,bolt})=>{
     box([0,-.183,-.076],.442,.441,.437,teal,undefined,.074);
     box([0,-.073,.146],.366,.259,.148,bronze,[.14,0,0],.061);
     for(const x of [-.118,.118])bolt(x,-.071,.223,.03);
   });
   plate(boot,({box})=>{
     box([0,0,.086],.545,.269,.741,iron,undefined,.082);
     box([0,-.134,.086],.561,.086,.754,black);
     for(const x of [-.172,0,.172])box([x,.022,.379],.154,.158,.216,edge,[.22,0,0]);
   });
 }
 const reel=joint(arms[0].children[0],0,0,.564);
 plate(reel,({tube,rim,lamp})=>{
   for(let i=0;i<6;i++){
     const x=.173*Math.sin(i*Math.PI/3),y=.173*Math.cos(i*Math.PI/3);
     tube([x,y,.452],.072,.904,edge);
     tube([x,y,.887],.079,.115,bronze);
     tube([x,y,.949],.057,.017,black);
     lamp([x,y,.962],.026);
   }
   for(const z of [.087,.677,.759])tube([0,0,z],.269,.063,z===.759?gold:iron);
 });
 tips.push(joint(reel,0,.173,1));
 const mortar=joint(arms[1].children[0],0,0,.556);
 plate(mortar,({tube,rim,box,lamp})=>{
   tube([0,0,.269],.276,.541,hot,X,12);
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4;
     box([.27*Math.sin(a),.27*Math.cos(a),.262],.086,.067,.386,iron,[0,0,-a]);
   }
   tube([0,0,.54],.312,.161,bronze);
   tube([0,0,.623],.234,.012,black);
   rim([0,0,.632],.257,.03,gold);
   lamp([0,0,.633],.133,.008,'#ff8528');
 });
 tips.push(joint(mortar,0,0,.695));
 const steam=[];
 for(const s of sides)for(let i=0;i<4;i++){
   const puff=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({transparent:true,color:0xe3fff9,depthWrite:false}));
   core.add(puff);steam.push({s,i,puff});
 }
 let phase=0;
 return {tips,dispose(){steam.forEach(({puff})=>puff.material.dispose())},pose(dt,t,v,kick,spin,heavy){
   for(const {s,i,puff} of steam){
     const u=(t*1.3+i*.25+(s+1)*.14)%1;
     puff.position.set(s*(.406+.056*Math.sin(u*5)),.921+u*.42,-.487-u*.22);
     puff.scale.setScalar(.04+u*.117);puff.material.opacity=.33*(1-u);
   }
   phase+=dt*Math.min(9,v*2.3);
   const r=Math.min(1,v/1.5);
   core.position.y=1.37+.023*Math.sin(t*2.6)+r*.052*Math.sin(phase*2)-heavy*.069;
   core.rotation.set(.066*r-.135*heavy,.088*r*Math.sin(phase)+.114*(heavy-kick),.032*r*Math.cos(phase));
   head.rotation.y=.186*Math.sin(t*.9);
   reel.rotation.z-=dt*spin*26;
   arms.forEach((a,i)=>{
     const p=phase+i*Math.PI,f=i?heavy:kick;
     a.rotation.x=.22+.065*Math.sin(2*t+i)-.33*f+.18*r*Math.sin(p);
     a.children[0].rotation.x=-.16-.045*Math.sin(2*t+i);
     a.children[0].position.z=.079-.123*f;
     const [hip,knee,boot]=legs[i],lift=r*Math.max(0,Math.cos(p));
     hip.rotation.x=-.45*r*Math.sin(p)-.44*lift;
     knee.rotation.x=.76*lift;
     boot.rotation.x=-hip.rotation.x-knee.rotation.x;
   });
 }};
}
export const bastiao=()=>{const g=new T.Group(),m=titan(g);return {g,...m}};
