// Miconídeo, Réquiem em Flor: o conjunto do estúdio vestido no herói do jogo.
// Desenho, cores e animação são os originais. Aqui muda o encaixe: três peças (elmo, peito, botas), qualquer classe, chão com relevo e celular.
// Só enfeite: nada daqui causa dano nem mexe em atributo.
import * as T from 'three';
import {mesh,TM} from './mats.js'; import {KitP} from './kitleve.js'; import {LITE} from './device.js';
let solo=()=>0; export const soloMico=f=>{solo=f};
const GEO=new Map(); // geometrias divididas entre todos os heróis que usam o conjunto
const NM=LITE?6:12,NP=LITE?14:32,NF=LITE?20:48;
let mapa=null,luz=null;
export class Micotraje{ constructor(hero,tem){ Object.assign(this,monta(hero,tem)); } }
function monta(hero,tem){
 const J=hero.J,joints=new Set(Object.values(J)),hidden=[],assets=[];
 // O que a peça cobre some: cabeça de caveira, tronco e braços de casca, pernas de raiz
 if(tem.elmo)for(const o of J.head.children)if(!joints.has(o))hidden.push(o);
 for(const o of hero.pele)if(tem.peito&&/^(tronco|braco)/.test(o.peca)||tem.botas&&/^perna/.test(o.peca))hidden.push(o);
 if(tem.peito){if(hero.pano)hidden.push(hero.pano.mesh);for(const w of hero.wings||[])hidden.push(w);for(const o of J.chest.children)if(!joints.has(o)&&o.type==='Mesh')hidden.push(o)}
 const some=()=>{for(const o of hidden)o.visible=false};
 const bone=['#aa7884','#fff2c9'],gold=['#bd6623','#ffdf55'],root=['#174143','#528651'],leaf=['#235551','#89cf73'],violet=['#321b53','#9851cf'],night='#241537',blue='#91e6ff',sun='#ffdc49',ink='#130e28';
 const light=luz||(luz=new T.MeshBasicMaterial({vertexColors:true})),S=Math.sin,C=Math.cos,pi=Math.PI;
 let k,g;

 const labels={elmo:1,peito:1,botas:1},conta={};
 const items={},active={};
 for(const key in labels){items[key]=[];active[key]=!!tem[key]}
 function bind(key,obj){items[key].push(obj)}
 function slot(parent){
   if(parent===J.head)return 'elmo';
   for(const n of ['R','L'])if(parent===J['l'+n]||parent===J['s'+n]||parent===J['t'+n])return 'botas';
   return 'peito';
 }
 function part(parent,name,fn,key=slot(parent)){
   const node=new T.Group(),id=name+(conta[name]=(conta[name]||0)+1);node.name=name;if(!tem[key])return node;
   bind(key,node);parent.add(node);
   if(!GEO.has(id)){k=new KitP;g=new KitP;fn();GEO.set(id,[k.g.length?k.geo():null,g.g.length?g.geo():null])}
   const [a,b]=GEO.get(id);if(a)node.add(mesh(a,TM.base));if(b)node.add(new T.Mesh(b,light));
   return node;
 }
 function ball(pos,r,col,scale=[1,1,1],rot=0,gl=false,n=10){(gl?g:k).ball(r,col,pos,scale,[0,0,rot],n)}
 function blade(pos,r,col,ang=0){k.gem(r,col,pos,[.42,1.35,.26],[0,0,ang])}
 function strand(points,r,col,lit=false){
   const track=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
   (lit?g:k).add(new T.TubeGeometry(track,LITE?Math.max(5,points.length+2):Math.max(7,points.length*2),r,LITE?4:6,false),col);
 }
 function cap(pos,r,tilt,large=false){
   const rot=[0,0,tilt],n=large?(LITE?26:40):LITE?10:16;
   const component=(path,col,kit)=>{
     const geo=new T.LatheGeometry(path.map(([x,y])=>new T.Vector2(x*r,y*r)),n);
     const p=geo.attributes.position;
     for(let j=0;j<p.count;j++){
       const x=p.getX(j),z=p.getZ(j),a=Math.atan2(x,z),d=Math.hypot(x,z)/r;
       p.setY(j,p.getY(j)+r*d*d*(.049*S(5*a)+.021*C(9*a)));
     }
     geo.computeVertexNormals();kit.add(geo,col,pos,rot);
   };
   component([[0,-.07],[.5,-.09],[.91,-.034],[1,0],[.98,.065],[.76,.247],[.57,.444],[.31,.566],[0,.59]],large?['#462263','#ba62ed']:violet,k);
   component([[.95,-.026],[1.008,.004],[.989,.064]],blue,g);
   component([[.99,.062],[.966,.092],[.911,.129]],gold,k);
   const at=(x,y,z)=>[pos[0]+r*(x*C(tilt)-y*S(tilt)),pos[1]+r*(y*C(tilt)+x*S(tilt)),pos[2]+z*r];
   for(let j=0;j<(large?29:7);j++){
     const a=j*2.4,d=[.28,.55,.72,.45,.84][j%5],y=[.58,.465,.297,.51,.192][j%5]+d*d*(.049*S(5*a)+.021*C(9*a));
     ball(at(d*S(a),y,d*C(a)),r*(j%3?.043:.072),j%3?sun:blue,[1,.68,1],tilt,true,7);
   }
   if(large)for(let j=0;j<28;j++){
     const a=j*pi/14;
     strand([at(.32*S(a),-.097,.32*C(a)),at(.64*S(a),-.096,.64*C(a)),at(.941*S(a),-.037+.049*S(5*a)+.021*C(9*a),.941*C(a))],.007,j%4?bone:blue,j%4===0);
   }
 }
 function sprout(pos,r,t){
   strand([[pos[0]+S(t)*r,pos[1]-r*1.15,pos[2]],[pos[0],pos[1],pos[2]]],r*.225,bone);
   cap(pos,r,t);
 }
 const sides=[-1,1];
 part(J.head,'Coroa do Micélio',()=>{
   ball([0,.307,0],.333,night,[1,.98,.94],0,false,22);
   ball([0,.293,.144],.28,bone,[1.02,.87,.76],0,false,22);
   ball([0,.136,.237],.135,bone,[1.12,.78,.87]);
   for(const s of sides){
     ball([s*.119,.263,.332],.089,ink,[1.11,.87,.48],s*.32);
     ball([s*.12,.254,.374],.038,blue,[.72,1.03,.35],s*.26,true);
     ball([s*.113,.263,.386],.013,'#ffffff',[.7,1,.35],0,true);
     strand([[s*.028,.308,.349],[s*.124,.35,.337],[s*.235,.39,.263]],.024,bone);
     strand([[s*.063,.186,.338],[s*.191,.179,.298],[s*.248,.244,.239]],.029,bone);
     strand([[s*.24,.449,.151],[s*.271,.289,.174],[s*.304,.157,.128],[s*.245,.036,.177]],.023,root);
     for(let j=0;j<3;j++)blade([s*(.25+.022*j),.103+j*.057,.176],.072,leaf,s*(.37+j*.27));
     for(let j=0;j<3;j++)ball([s*(.017+j*.036),.099+.009*j,.341-.007*j],.018,bone,[.88,1.51,.9]);
     ball([s*.021,.175,.359],.021,ink,[.78,1.26,.4],s*.42);
   }
   k.gem(.048,gold,[0,.392,.33],[.9,1.5,.62]);g.gem(.032,blue,[0,.393,.36],[.82,1.42,.47]);
   cap([-.011,.515,-.041],.541,-.109,true);
   sprout([.322,.812,-.028],.124,-.38);
   sprout([.447,.712,.071],.083,-.67);
   for(let j=0;j<5;j++)blade([.238+j*.038,.72-j*.017,.066],.092,leaf,-.14-j*.29);
   for(let j=0;j<3;j++){
     const x=-.434+j*.044,y=.331+.05*j;
     strand([[x,.55,.104],[x-.022,.443,.107],[x,y,.141]],.007,root);
     g.gem(.021,j===1?sun:blue,[x,y,.141],[.78,1.7,.78]);
   }
 });
 part(J.chest,'Relicário de Esporos',()=>{
   k.lathe([[.14,-.041],[.161,.041],[.139,.123],[.208,.285],[.198,.345],[.094,.406],[.076,.474]],violet);
   k.lathe([[.171,.347],[.208,.387],[.186,.43],[.109,.449]],night);
   for(const s of sides){
     for(let j=0;j<4;j++){
       const y=.317-j*.049,w=.186-j*.013;
       strand([[s*w,y,-.024],[s*w,y+.017,.053],[s*w*.66,y,.148],[s*(.061-.009*j),y-.048,.204-.009*j]],.018,bone);
       blade([s*.144,.395,.097],.089,leaf,-s*.95);
     }
     strand([[0,.04,.161],[s*.122,.131,.124],[s*.179,.263,.103],[s*.142,.345,.153],[s*.05,.371,.186]],.017,root);
     strand([[s*.164,.355,-.096],[s*.109,.275,-.172],[0,.144,-.161]],.021,bone);
     for(let j=0;j<3;j++)blade([s*(.101+.03*j),.131+j*.031,.163],.047,leaf,-s*.64);
   }
   k.gem(.086,gold,[0,.264,.202],[.87,1.29,.46]);g.gem(.066,blue,[0,.264,.232],[.8,1.31,.5]);
   for(let j=0;j<6;j++)ball([0,.34-j*.045,-.186],.029,bone,[1,.76,1]);
   for(const s of sides)strand([[s*.113,.331,-.225],[s*.099,.194,-.207],[0,.141,-.117]],.024,root);
   sprout([.113,.343,-.225],.109,-.37);sprout([-.092,.245,-.21],.076,.33);
 });
 part(J.hip,'Tassets de folhas',()=>{
   k.lathe([[.201,-.117],[.179,-.035],[.157,.054],[.131,.069]],night);
   k.cyl(.178,.18,.057,root,[0,.019,0]);
   for(let j=0;j<14;j++){
     const a=2*pi*j/14,d=.148+.043*C(a*3);
     k.gem(d,[violet,leaf,metallic()][j%3],[.189*S(a),-.083,.189*C(a)],[.48,1,.19],[-.23,a,0]);
     ball([.182*S(a),.024,.182*C(a)],.013,j%2?sun:blue,[1,1,1],0,true);
   }
   function metallic(){return ['#38204a','#8a4eb5']}
   k.gem(.059,gold,[0,.018,.202],[1,.84,.46]);g.gem(.031,blue,[0,.018,.228]);
 });
 for(const s of sides){
   const n=s===1?'L':'R';
   part(J['a'+n],'Ombreira de Líquen',()=>{
     ball([0,-.072,0],.082,night,[1,1.42,1]);
     ball([s*.028,.005,0],.122,root,[1.04,.88,1.1]);
     for(let j=0;j<4;j++)blade([s*(.053+j*.029),-.055,.103-j*.039],.093,j%2?leaf:bone,s*.38);
     cap([s*.058,.053,0],s>0?.162:.134,-s*.31);
     if(s>0)sprout([s*.17,.13,.046],.066,-s*.48);
   });
   part(J['f'+n],'Manopla de Raízes',()=>{
     k.cyl(.066,.051,.219,violet,[0,-.092,0]);
     for(const y of [-.026,-.173])k.cyl(.073,.069,.029,gold,[0,y,0],undefined,10);
     strand(Array.from({length:16},(_,j)=>[.069*S(j*.67),-j*.013,.069*C(j*.67)]),.012,root);
     blade([s*.045,-.085,.055],.067,bone,-s*.17);g.gem(.026,blue,[s*.05,-.081,.077]);
   });
   part(J['h'+n],'Garras',()=>{
     ball([0,-.028,0],.055,night,[.92,1.17,1]);
     for(let j=-1;j<=1;j++)ball([.008,-.064,j*.028],.018,bone,[1,1.88,.93]);
   });
   part(J['l'+n],'Perneira',()=>ball([0,-.098,0],.087,night,[1,1.78,1]));
   part(J['s'+n],'Greva',()=>{
     k.cyl(.09,.064,.239,violet,[0,-.107,0]);
     ball([0,0,.046],.082,bone,[1,1.07,.66]);
     blade([0,-.098,.074],.076,leaf,s*.18);
     strand([[s*.068,.011,.053],[s*.024,-.054,.098],[-s*.069,-.115,.032],[-s*.043,-.188,.075]],.014,root);
     g.gem(.027,blue,[0,.001,.103]);
   });
   part(J['t'+n],'Botas',()=>{
     ball([0,.002,.044],.086,night,[1,.87,1.55]);
     ball([0,.009,.104],.073,root,[1.09,.84,1.14]);
     for(let j=-1;j<=1;j++)ball([j*.044,-.011,.155],.025,bone,[.85,.92,1.53]);
   });
 }

 const trails=sides.map(s=>part(J.chest,'Cipó pendente',()=>{
   const route=[[s*.113,.373,-.094],[s*.212,.247,-.208],[s*.236,.012,-.241],[s*.307,-.125,-.277],[s*.277,-.224,-.32],[s*.216,-.175,-.353]];
   strand(route,.017,root);
   for(let j=0;j<6;j++){
     const t=j/6;
     blade([s*(.218+t*.052),.219-t*.439,-.211-t*.084],.053,leaf,s*(j%2?.79:-.65));
   }
   g.gem(.032,blue,route[5],[.84,1.44,.84]);
   sprout([s*.236,.107,-.256],.064,-s*.31);
 }));
 part(J.head,'Ramos da coroa',()=>{
   for(const s of sides){
     strand([[0,.867,-.041],[s*.143,.817,.119],[s*.216,.737,.228],[s*.308,.628,.269],[s*.391,.558,.264]],.013,root);
     for(let j=0;j<4;j++)blade([s*(.117+.064*j),.835-j*.065,.135+.055*j],.05,leaf,s*(j%2?1.32:-.27));
     strand([[s*.16,.521,-.244],[s*.24,.329,-.245],[s*.167,.198,-.281],[s*.054,.129,-.271]],.021,root);
     for(let j=0;j<4;j++)blade([s*(.213-j*.039),.316-j*.065,-.263],.062,leaf,-s*.76);
   }
   strand([[-.163,.408,-.38],[-.12,.305,-.36],[-.05,.252,-.306],[0,.202,-.191]],.023,root);
   strand([[-.047,.33,-.366],[-.05,.252,-.306]],.017,root);
   sprout([-.163,.419,-.38],.091,.41);
   sprout([-.047,.334,-.366],.076,.18);
 });
 if(!mapa){const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
 const ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48);
 for(const [u,col] of [[0,'#ffffffff'],[.16,'#ffffffaa'],[.48,'#ffffff41'],[1,'#ffffff00']])grad.addColorStop(u,col);
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96);mapa=new T.CanvasTexture(canvas)}
 const map=mapa,aura=new T.SpriteMaterial({map,color:blue,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 for(const [parent,x,y,z,r] of [[J.chest,0,.26,.264,.361],[J.head,.12,.255,.394,.174],[J.head,-.12,.255,.394,.174]]){
   if(!tem[slot(parent)])continue;const o=new T.Sprite(aura);o.scale.setScalar(r);o.position.set(x,y,z);parent.add(o);bind(slot(parent),o);
 }
 const pos=new T.BufferAttribute(new Float32Array(NP*3),3),geo=new T.BufferGeometry();
 geo.setAttribute('position',pos);
 const spores=new T.PointsMaterial({map,color:blue,transparent:true,size:.057,depthWrite:false,blending:T.AdditiveBlending});
 const cloud=new T.Points(geo,spores);cloud.frustumCulled=false;if(tem.peito)J.root.add(cloud);
 bind("peito",cloud);
 // Asas presas às escápulas. Cada arco termina em espinho ou vagem.
 const wings=sides.map(s=>{
   const pivot=new T.Group();pivot.position.set(.105*s,.321,-.175);J.chest.add(pivot);
   bind('peito',pivot);
   const wing=part(pivot,'Asa de Sarças',()=>{
     const vine=(q,r,col,gl=false)=>strand(q.map(([x,y,z])=>[x*s,y,z]),r,col,gl);
     const thorn=(x,y,z,r,ang,col)=>k.cyl(.001,r*.3,r,col,[s*x,y,z],[0,0,-s*ang],6);
     const spine=[[0,0,0],[.247,.093,-.158],[.49,.412,-.237],[.694,.636,-.208],[.96,.699,-.134],[1.14,.612,-.085]];
     vine(spine,.045,['#212339','#487050']);
     vine(spine.map(([x,y,z],j)=>[x,y+.035*C(j*3),z+.039*S(j*2)]),.025,root);
     vine(spine.map(([x,y,z])=>[x,y+.011,z-.045]),.005,blue,true);
     vine([[1.12,.617,-.085],[1.231,.484,-.058],[1.203,.352,-.042],[1.129,.396,-.062]],.022,root);
     for(let j=0;j<4;j++){
       const x=.399+.17*j,y=[.291,.516,.662,.692][j],z=[-.223,-.222,-.19,-.148][j];
       const tip=.61+j*.169,low=-.363+j*.125;
       const rib=[[x,y,z],[x+.039,y-.184,z-.08],[tip-.1,low+.207,-.362],[tip,low,-.32]];
       vine(rib,.031-j*.003,root);
       vine(rib.map(([u,v,w])=>[u+.021,v,w-.017]),.009,j%2?gold:violet);
       thorn(tip+.031,low-.067,-.316,.18,2.73,bone);
       thorn(x+.014,y+.1,z,.188,.36,violet);
       for(let b=0;b<3;b++){
         const t=b*.24;
         blade([s*(x+.041+t*.168),y-.123-t*(y-low),z-.064-t*.16],.095,b===1?leaf:violet,s*(.73+b*.13));
       }
       g.gem(.027,j%2?sun:blue,[s*(tip-.04),low+.073,-.361],[.73,1.66,.88]);
       if(j>0)vine([[x-.161,y-.197,z-.095],[x-.087,y-.294,z-.12],[x+.028,y-.174,z-.081]],.012,root);
     }
     sprout([s*.719,.748,-.212],.103,-s*.34);
     sprout([s*.87,.762,-.163],.067,-s*.47);
     for(let j=0;j<6;j++)blade([s*(.216+j*.045),.087+j*.055,-.174-j*.019],.102,leaf,s*.97);
     ball([s*.444,.31,-.283],.082,violet,[1,1.4,1]);
     g.gem(.057,blue,[s*.445,.309,-.356],[.89,1.38,.7]);
     k.gem(.032,ink,[s*.445,.309,-.393],[.4,1.72,.43]);
   },'peito');
   return {s,pivot,wing};
 });
 const worldFX=new T.Group();if(tem.botas)hero.g.add(worldFX);bind('botas',worldFX);
 worldFX.name='Jardim das pegadas';
 // Espaço do chão do palco. A transformação inversa conserva as pegadas nas curvas.
 worldFX.matrixAutoUpdate=false;
 const friends=Array.from({length:3},(_,i)=>{
   const node=part(worldFX,'Brotinho '+(i+1),()=>{
     ball([0,.103,0],.089,bone,[.92,1.04,.87]);
     for(const s of sides){
       ball([s*.045,.031,.026],.036,root,[1.05,.82,1.25]);
       ball([s*.032,.112,.071],.014,ink,[.83,1.35,.65]);
       ball([s*.033,.116,.081],.005,blue,[1,1,1],0,true);
       blade([s*.086,.072,0],.044,leaf,-s*.96);
     }
     cap([0,.168,0],.145,(i-1)*.17);
     blade([.016,.259,0],.031,leaf,-.45);
     g.gem(.016,[sun,blue,'#fd9bf5'][i],[0,.171,.143]);
   },'botas');
   return {node,from:new T.Vector3(),to:new T.Vector3(),phase:0,init:false};
 });
 const moss=part(worldFX,'Musgo de esporos',()=>{
   ball([0,.009,-.051],.05,root,[.88,.16,.89],0,false,8);
   ball([0,.009,.039],.064,root,[.88,.16,1.09],0,false,8);
   for(let j=-1;j<=1;j++)ball([j*.036,.011,.117-.009*Math.abs(j)],.016,'#a8ed64',[1,.44,1.4],0,true,6);
   for(let j=0;j<6;j++)ball([.062*C(j*2.4),.016,.077*S(j*2.4)],.029,leaf,[1,.57,1],0,false,6);
 },'botas');
 const venom=part(worldFX,'Beladona espectral',()=>{
   for(let j=0;j<6;j++){
     const q=j*2.4;
     k.gem(.071,j%2?leaf:violet,[.054*C(q),.055,.071*S(q)],[.42,1.17,.32],[0,-q,-.82]);
   }
   strand([[0,0,0],[.027,.092,0],[.006,.138,0]],.008,root);
   for(let j=0;j<5;j++)blade([.006+.036*S(j*1.257),.141,.032*C(j*1.257)],.034,violet,j*1.257);
   g.gem(.028,'#bfff45',[.006,.167,0],[1,1.3,1]);
   for(let j=0;j<3;j++)g.gem(.008,blue,[.046*C(j*2.1),.203+.032*j,.05*S(j*2.1)]);
 },'botas');
 // Réplicas compartilham as geometrias. Sem alocação de malhas por passo.
 if(tem.botas)for(const o of [moss,venom])o.children[0].clear();
 const marks=Array.from({length:NM},(_,j)=>{
   const node=new T.Group(),base=j?moss.clone():moss,bud=j?venom.clone():venom;
   node.add(base,bud);worldFX.add(node);node.visible=false;
   return {node,bud,age:9};
 });
 const last=new T.Vector3(),target=new T.Vector3(),foot=new T.Vector3();
 let next=0,distance=0,side=0,first=true,liso=false;
 // Altura do chão num ponto. Na vitrine e nos retratos o herói está fora do mundo: vale o pé dele
 const chao=(x,z)=>liso?hero.g.position.y:solo(x,z),incl=(o,x,z)=>{const e=.12;o.rotation.x=Math.atan2(chao(x,z+e)-chao(x,z-e),2*e);o.rotation.z=-Math.atan2(chao(x+e,z)-chao(x-e,z),2*e)};
 function clearBoots(){
   for(const f of friends)f.init=false;
   for(const p of marks){p.age=9;p.node.visible=false}
   first=true;distance=0;
 }
 function boots(dt,e){
   if(!tem.botas)return;const actor=hero.g,yaw=actor.rotation.y;
   worldFX.visible=active.botas&&!e.ride&&!e.down;
   if(!worldFX.visible){clearBoots();return}
   actor.updateMatrix();worldFX.matrix.copy(actor.matrix).invert();worldFX.matrixWorldNeedsUpdate=true;
   liso=!actor.parent||!(Math.abs(solo(actor.position.x,actor.position.z)-actor.position.y)<1.6);
  const delta=last.distanceTo(actor.position);
   if(delta>1.7)clearBoots();
   if(!first)distance+=delta;
   const running=delta>.0001&&e.v>.01;
   if(running&&distance>.44){
     actor.updateWorldMatrix(true,false);
     const a=J.tR.getWorldPosition(foot).y,b=J.tL.getWorldPosition(foot).y;
     const n=side|| (a<b?-1:1);
     if((n<0?a:b)-actor.position.y<.124||distance>.88){
       (n<0?J.tR:J.tL).getWorldPosition(foot);
       if(actor.parent)actor.parent.worldToLocal(foot);
       const p=marks[next++%marks.length];p.age=0;p.node.position.set(foot.x,chao(foot.x,foot.z)+.012,foot.z);
       p.node.rotation.set(0,0,0);p.node.rotation.order='XZY';incl(p.node,foot.x,foot.z);p.node.rotation.y=yaw+n*.12;p.bud.rotation.y=next*2.4;distance=0;side=-n;
     }
   }
   for(const p of marks){
     p.age+=dt;p.node.visible=p.age<3.2;
     if(!p.node.visible)continue;
     p.node.scale.setScalar(1.25*Math.min(1,p.age*15,(3.2-p.age)*1.7));
     p.bud.scale.setScalar(Math.min(1,p.age*2.7)*(.92+.09*S(4*p.age)));
   }
   friends.forEach((f,i)=>{
     const x=[-.65,.63,-.19][i],z=[-.55,-.79,-1.24][i];
     target.set(actor.position.x+x*C(yaw)+z*S(yaw),0,actor.position.z-x*S(yaw)+z*C(yaw));
     if(!f.init){f.from.copy(target);f.to.copy(target);f.phase=i*.31;f.init=true}
     f.phase+=dt*(running?3.25:1.42);
     if(f.phase>=1){
       f.phase%=1;f.from.copy(f.to);f.to.copy(target);
       if(running)f.to.addScaledVector(foot.set(S(yaw),0,C(yaw)),Math.min(.67,delta/Math.max(.001,dt)*.15));
     }
     const u=f.phase,jump=4*u*(1-u),size=[1,.87,.74][i];
     f.node.position.lerpVectors(f.from,f.to,u);
     f.node.position.y=chao(f.node.position.x,f.node.position.z)+.009+jump*(running?.241:.099);
     f.node.rotation.set(.153*C(pi*u),yaw+.32*S(time+2*i),.12*S(2*pi*u));
     f.node.scale.set(size*(1.13-.13*jump),size*(.77+.32*jump),size*(1.13-.13*jump));
   });
   last.copy(actor.position);first=false;
 }
 const flecks=new T.BufferAttribute(new Float32Array(NF*3),3),dustGeo=new T.BufferGeometry();
 dustGeo.setAttribute('position',flecks);
 const dustMat=new T.PointsMaterial({map,color:'#ffdf60',size:.046,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const pollen=new T.Points(dustGeo,dustMat);pollen.frustumCulled=false;if(tem.peito)J.chest.add(pollen);bind('peito',pollen);assets.push(dustGeo,dustMat);
 function effects(dt,e){
   boots(dt,e);
   if(!tem.peito)return;
   for(const {pivot,s} of wings){
     pivot.rotation.y=s*(.135+.104*S(time*2.1)+Math.min(.39,(e.v||0)*.35));
     pivot.rotation.z=s*.044*S(time*2.1-.4);
   }
   for(let j=0;j<NF;j++){
     const u=(time*.32+j*.618)%1,q=j*2.4;
     flecks.setXYZ(j,(j%2?1:-1)*(.72+.38*C(q)+.082*S(time+q)),.28+.58*u+.17*S(q),-.52+.188*C(q+time));
   }
   flecks.needsUpdate=true;
 }
 let time=0;
 function tick(dt,e){
   some();if(!hero.g.visible)return;
  time+=dt;effects(dt,e);trails.forEach((o,i)=>{o.rotation.x=.09*S(2*time+i)+Math.min(.4,(e.v||0)*.32);o.rotation.z=.06*C(2.3*time+i)});aura.opacity=.49+.17*S(time*2.3);
   if(tem.peito)for(let j=0;j<pos.count;j++){
     const t=(time*(.13+.016*(j%4))+j*.618)%1,q=2.4*j+t*2.6,r=.42+.184*S(j*7.1);
     pos.setXYZ(j,r*S(q),.23+t*1.63,r*C(q));
   }
   pos.needsUpdate=true;
 }
 tick(0,{});
 return {tick,solta(){for(const o of [...assets,spores,geo,aura])o.dispose()}};
}
