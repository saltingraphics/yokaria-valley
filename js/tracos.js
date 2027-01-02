// Três rostos esculpidos e seis cortes novos. Desenho do ChatGPT (Yoka Studio, estudio/tracos.js); aqui as formas ficam guardadas entre heróis e o topo assenta embaixo do chapéu.
// look.fe é o rosto (0 é o de sempre, 1 a 3 seguem faces) e look.cx o corte (0 é o de sempre, 1 a 6 seguem cortes). Nova opção entra sempre no fim.
import * as T from 'three'
import {HAIR} from './chars.js'
import {Kit,mesh,TM} from './mats.js'
import {LITE} from './device.js'
const GC=new Map()
const {PI,sin,cos,exp,abs}=Math
const V=T.Vector3, lados=[-1,1], suave=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
export const faces=[
 {nome:'Pêssego · arredondado',base:2,w:1.03,h:1.05,iris:1.03,arco:.92,cil:2,sob:6,brilho:3,pup:1.1},
 {nome:'Camélia · oval',base:2,w:1.08,h:.71,iris:.83,arco:.64,cil:2,sob:7,brilho:2,pup:.86,rot:-.115,asa:true},
 {nome:'Granito · angular',base:2,w:1.06,h:.53,iris:.75,arco:.32,cil:0,sob:15,brilho:1,pup:.85,rot:-.075,furia:-.27}
]
export const cortes=[
 ['Eclipse · bicolor',8],['Véu lunar · longo',3],['Pétala · chanel',6],
 ['Corvo · desfiado',0],['Geada · espetado',11],['Falcão · raspado',8]
]
const curto=s=>s.split(' ·')[0]
export const NOMEFE=faces.map(f=>curto(f.nome)),NOMECX=cortes.map(c=>curto(c[0]))
// O que muda na aparência ao escolher: i conta primeiro as opções antigas e depois as novas
export const poeCorte=(i,n)=>i<n?{h:i,cx:0}:{h:0,cx:i-n+1}
export const poeRosto=(i,n,mk)=>({mk:6*(i<n?i:faces[i-n].base)+mk%6,fe:i<n?0:i-n+1})

// Deformação no espaço da cabeça. A cópia da superfície facial usa os
// mesmos vértices do volume para as pálpebras não flutuarem de perfil.
function esculpir(h,f,chave){
 const cab=h.J.head.children.find(o=>o.material===TM.skin)
 if(!cab)return
 const por=q=>{cab.geometry=q.g;for(const o of cab.children)if(o.isMesh)o.geometry=q.g;h.face.geometry=q.face}
 const id='fe'+f+'.'+chave;if(GC.has(id))return por(GC.get(id))
 const g=cab.geometry.clone(),{position:p,normal:n}=g.attributes
 const gauss=(a,b)=>exp(-a*a-b*b)
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const a=abs(x),fr=suave(z,.024,.22),baixo=1-suave(y,.22,.42)
  const maxilar=suave(y,.008,.1)*(1-suave(y,.16,.33))*suave(z,-.14,.13)
  const queixo=gauss(x/.18,(y-.075)/.106)*suave(z,.08,.2)
  const bochecha=gauss((a-.201)/.094,(y-.182)/.078)
  const ponta=gauss(x/.038,(y-.191)/.032),ponte=gauss(x/.043,(y-.238)/.079)
  const testa=gauss((a-.156)/.106,(y-.346)/.042)
  const orbita=gauss((a-.155)/.091,(y-.266)/.054)
  if(f===1){
   x*=1-.088*maxilar-.022*bochecha*fr
   y-=.012*queixo
   z+=fr*(.005*bochecha+.006*ponta+.005*ponte-.004*orbita)
  }else if(f===2){
   x*=1-.105*maxilar-.04*baixo*fr
   y-=.026*queixo+.012*baixo*fr
   z+=fr*(.009*bochecha+.024*ponta+.021*ponte+.006*testa-.009*orbita)+.019*queixo
  }else{
   x*=1-.057*maxilar-.032*bochecha*fr
   y-=.037*baixo*fr+.003*queixo
   z+=fr*(.005*bochecha+.018*ponta+.025*ponte+.016*testa-.013*orbita)+.032*queixo
  }
  p.setXYZ(i,x,y,z)
 }
 const old=n.clone()
 g.computeVertexNormals()
 const v=new V(),u=new V()
 for(let i=0;i<n.count;i++){
  const t=suave(p.getZ(i),.1,.26)*(.13+.21*gauss(p.getX(i)/.09,(p.getY(i)-.204)/.1))
  v.fromBufferAttribute(old,i).lerp(u.fromBufferAttribute(n,i),t).normalize()
  n.setXYZ(i,v.x,v.y,v.z)
 }
 g.computeBoundingSphere()
 const pos=[],nor=[],uv=[],col=[],a=g.index?.array
 for(let i=0;i<(a?.length||p.count);i+=3){
  const ids=a?[a[i],a[i+1],a[i+2]]:[i,i+1,i+2]
  if(ids.some(j=>p.getZ(j)<.049||p.getY(j)<.008||n.getZ(j)<.01))continue
  for(const j of ids){
   v.fromBufferAttribute(p,j);u.fromBufferAttribute(n,j)
   uv.push(v.x/.74+.5,(v.y-.29)/.74+.5)
   v.addScaledVector(u,.003).toArray(pos,pos.length)
   u.toArray(nor,nor.length);col.push(1,1,1)
  }
 }
 const face=new T.BufferGeometry()
 for(const [k,b,m] of [['position',pos,3],['normal',nor,3],['uv',uv,2],['color',col,3]])face.setAttribute(k,new T.Float32BufferAttribute(b,m))
 face.computeBoundingSphere()
 const q={g,face};GC.set(id,q);por(q)
}

// Malhas fechadas de mechas, com seção oval e brilho desenhado ao longo da fibra.
function malha(k,n,m,vert){
 const pos=[],idx=[],cor=[]
 for(let i=0;i<=n;i++)for(let j=0;j<m;j++){
  const [v,c]=vert(i/n,j*2*PI/m,i,j)
  v.toArray(pos,pos.length);c.toArray(cor,cor.length)
  if(i){const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m;idx.push(a,b,a+m,b,b+m,a+m)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(cor,3))
 g.setIndex(idx);g.computeVertexNormals();k.add(g,null)
}
function fio(k,p,w,c,d=.45,r=.42,volume=.44){
 const curva=new T.CatmullRomCurve3(p.map(a=>new V(...a)))
 const frente=new V(0,0,1),lateral=new V(),eixo=new V(),meio=new V()
 if(abs(curva.getTangent(0).z)>.9)frente.set(0,1,0)
 const luz=new T.Color(c).lerp(new T.Color('#f3edff'),.18)
 let raio
 malha(k,LITE?Math.max(8,p.length*2):Math.max(12,p.length*3),LITE?6:8,(t,a,i,j)=>{
  if(!j){
   curva.getPoint(t,meio);curva.getTangent(t,eixo)
   lateral.crossVectors(eixo,frente).normalize()
   frente.crossVectors(lateral,eixo).normalize()
   raio=w*(t<volume?r+(1-r)*sin(t/volume*PI*.5):Math.pow(Math.max(.00001,cos((t-volume)/(1-volume)*PI*.5)),.84))
  }
  const pt=meio.clone().addScaledVector(lateral,raio*cos(a)).addScaledVector(frente,d*raio*sin(a))
  const brilho=exp(-(((pt.y-.572+.023*sin(13*pt.x+pt.z))/.049)**2))
  const cor=new T.Color(c).multiplyScalar((.58+.41*sin(PI*t*.94))*(.63+.35*abs(sin(a))))
  return [pt,cor.lerp(luz,brilho*(j===2?.64:.25))]
 })
}

// Mesma conta do ateliê: o que passaria do chapéu encosta na cabeça
function assenta(g){
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<=.42)continue
  const r=Math.hypot(x/.44,(y-.41)/.4,(z+.05)/.41),t=Math.min(1,(y-.42)/.17),lim=1.01+.45*(1-t*t*(3-2*t))
  if(r>lim){const q=lim/r;p.setXYZ(i,x*q,.41+(y-.41)*q,(z+.05)*q-.05)}
 }
}

function penteado(h,id,coberto){
 const raiz=h.J.head,original=raiz.children.find(o=>o.material===h.hm)
 if(!original?.visible||h.fechado)return
 original.visible=false
 const laterais=[],poe=({geo,n,peso,s})=>{
  const obj=mesh(geo,TM.base,null);obj.name=n;raiz.add(obj)
  if(peso){obj.position.set(.27*s,.53,-.14);laterais.push({obj,peso,s,vx:0,vz:0})}
 }
 const chave=['cx',id,h.look.hc,+coberto].join('.'),pronto=GC.get(chave);if(pronto)pronto.forEach(poe)
 else{
 const pecas=[]
 const cor=HAIR[h.look.hc]||'#302843',base=new T.Color(cor)
 const pigmento=(s,t=1)=>id===1&&s<0?new T.Color('#e2dff7').multiplyScalar(t):
   base.clone().multiplyScalar(t*(id===1?.43:id===4?.66:id===6?.48:1))
 const k=new Kit(),baixo=id===6
 const add=(q,n,peso=0,s=0)=>{
  if(!q.g.length)return
  const geo=q.geo()
  if(coberto)assenta(geo)
  // O pivô acompanha a raiz da mecha. O ombro fica livre na corrida.
  if(peso)geo.translate(-.27*s,-.53,.14)
  const pc={geo,n,peso,s};pecas.push(pc);poe(pc)
 }
 // Calota recortada na testa e junto das orelhas.
 malha(k,14,48,(u,a,i,j)=>{
  a=-a
  const t=u*(1.26+(baixo?.85:1.39)*suave(1-cos(a),.12,1.04))
  const r=(baixo?.389:.395)+.004*cos(17*a+2*t)
  const pt=new V(r*sin(t)*sin(a),.38+(baixo?.374:.406)*cos(t),-.023+r*sin(t)*cos(a))
  const c=pigmento(sin(a-PI/48),(.68+.13*cos(17*a+t))*(baixo&&t>1.03?.65:1))
  return [pt,c]
 })
 const par=(s,p)=>p.map(([x,y,z])=>[s*x,y,z])
 for(const s of lados){
  const q=new Kit(),c=pigmento(s)
  if(!baixo){
   for(let j=0;j<6;j++){
    const a=.96+j*.394,b=j/5
    const x=sin(a),z=cos(a)
    const altura=id===3?.04:id===2?-.32:id===1?-.21:.185
    fio(k,par(s,[[.016,.745,-.04],[.228*x,.728,z*.22-.02],[.38*x,.59,z*.37-.021],[.408*x,.385,.406*z-.025],
     [(.37+.09*b)*x+.049,.248+.025*sin(j),.421*z-.014],[.39*x+.058,altura+.068*sin(j*3.7),.402*z-.073]]),.114,c.clone().multiplyScalar(.73+.047*j),.63,.21,.55)
   }
  }
  if(id===1||id===2){
   const lunar=id===2
   for(let j=0;j<6;j++){
    const a=j/5,x=.412-.339*a,z=.095-.521*a
    const y=(lunar?-.69:-.49)+.165*sin(j*2.1+s*.5)
    const f=lunar?.17:.116
    fio(q,par(s,[[x*.89,.565,z*.72],[x,.371,z],[x+.037,.138,z-.046],
     [x+.077,-.076,z-.087],[x+f,-.32,z-.051],[x+f*.89,y+.066,z-.09],
     [x+(lunar?.23:.013),y,z-.133]]),.105+.018*cos(j),pigmento(s,.82+.16*cos(j*4)),.62,.34,.49)
   }
   fio(q,par(s,[[.291,.652,.166],[.354,.455,.192],[.345,.249,.204],[.343,.1,.197],[.418,-.066,.231],[.414,-.182,.247],[.35,-.246,.255]]),.059,c,.59)
   fio(q,par(s,[[.32,.5,.171],[.392,.289,.189],[.405,.157,.184],[.479,.039,.14],[.512,.056,.117]]),.029,pigmento(s,1.11))
   if(lunar){
    for(let j=0;j<2;j++)fio(q,par(s,[[.362,.318,-.028-j*.086],[.431,.071,-.061-j*.086],[.575,-.181-j*.088,-.104],[.687,-.203-j*.084,-.144],[.706,-.104-j*.103,-.186]]),.039-j*.014,c,.64)
   }
  }else if(id===3){
   for(let j=0;j<5;j++){
    const z=.187-.104*j
    fio(q,par(s,[[.268,.639,z*.78],[.354,.471,z],[.418,.246,z],[.424,.1,z+.016],[.357+.029*j,-.032+.014*j,z+.016],[.293+.053*j,-.079+.023*j,z+.042]]),.112,pigmento(s,1.11-.068*j),.68,.28,.62)
   }
  }else{
   const gel=id===5
   for(let j=0;j<(baixo?5:8);j++){
    const a=.88+j*.41,x=sin(a),z=cos(a),pico=.068*sin(7*j+s)
    const r=(gel?.592:baixo?.442:.467)+.048*cos(9*j)
    fio(k,par(s,[[.023,.745,-.041],[x*.225,.736,z*.228],[x*.357,.603,z*.366],
     [x*r, (baixo?.517:gel?.431:.34)+pico,z*r-.066]]),gel?.082:.106,pigmento(s,1+.21*cos(j)),.57,.28,.53)
   }
   if(!baixo)for(let j=0;j<3;j++){
    const z=.198-.102*j
    fio(q,par(s,[[.234,.693,z],[.366,.5,z],[.384,.323+.054*j,z+.031],[.333+j*.069,.142+.054*j,z+.065-.101*j]]),.059,c,.65)
   }
   if(baixo)for(let j=0;j<4;j++)fio(k,par(s,[[.08,.706,-.16],[.138+j*.047,.601,-.31],[.153+j*.05,.46,-.291+j*.023],[.136+j*.074,.334+j*.023,-.342+j*.031]]),.084,c,.63)
   if(baixo)fio(q,par(s,[[.263,.654,.149],[.344,.515,.196],[.373,.299,.164]]),.057,c,.53)
  }
  add(q,s>0?'Mechas · esquerda':'Mechas · direita',id===2?.81:id===1?.69:id===3?.38:.17,s)
 }
 // Linhas da franja em coordenadas da cabeça. Cada ponta tem arco próprio.
 const franjas=[
  [[-.33,.307],[-.222,.405],[-.131,.391],[-.076,.429],[.057,.296],[.249,.373],[.312,.416]],
  [[-.32,.282],[-.213,.399],[-.143,.38],[-.057,.389],[.005,.332],[.13,.389],[.212,.404],[.322,.291]],
  [[-.323,.277],[-.217,.415],[-.118,.374],[-.034,.44],[.007,.313],[.179,.385],[.304,.329]],
  [[-.33,.298],[-.238,.383],[-.136,.338],[-.062,.419],[.033,.278],[.114,.346],[.222,.417],[.334,.321]],
  [[-.357,.278],[-.267,.351],[-.197,.413],[-.119,.311],[-.065,.421],[.016,.298],[.102,.385],[.164,.344],[.281,.411],[.365,.331]],
  [[-.367,.377],[-.284,.329],[-.223,.4],[-.139,.341],[-.064,.379],[.031,.347],[.142,.433],[.292,.466]]
 ][id-1]
 const frente=new Kit()
 franjas.forEach(([x,y],j)=>{
  const s=id===1?j<4?-1:1:Math.sign(x),a=x*2.47
  const dx=id===1&&j===4?-.018:id===3?.043:id===6?.092:.035*sin(j*8)
  const z=.405*cos(a),w=[0,.094,.078,.094,.088,.063,.094][id]
  const c=pigmento(s,1+.11*sin(7*j))
  fio(frente,[[.026*s,.753,-.047],[.14*sin(a)+dx*.49,.759,.159*cos(a)],
    [.299*sin(a)+dx,.66,.329*cos(a)+.01],
    [x+dx*.64,.494,.398*cos(a)+.018],[x,y,z+.013]],w,c,.49,.09,.56)
 })
 if(id===1){
  for(let j=0;j<2;j++)frente.box(.118,.011,.011,'#fff5e2',[.339,.474+.047*j,.293],[-.17,.87,.29+j*.16])
 }else if(id===2){
  for(const s of lados)for(let j=0;j<3;j++)frente.ball(.021,'#ffd591',[s*(.336+.004*j),.435+j*.04,.289-.015*j],[.59,1.45,.51],[0,s*.54,s*.17],6)
 }
 if(id===4||id===5)for(const s of lados){
  const cor=pigmento(s,1.17)
  for(let j=0;j<3;j++){
   const off=.078*j,alto=id===5?.083:0
   fio(frente,par(s,[[.15,.705,.074-off],[.319,.613,.146-off],[.405,.469-off+alto,.118-off],
     [.5-j*.012,.452-off*1.26+alto,-.027-off]]),.061-j*.009,cor,.64,.24,.55)
  }
 }
 if(id===3)for(const s of lados){
  fio(frente,par(s,[[.304,.61,.185],[.346,.421,.237],[.322,.19,.235],[.367,.036,.27],[.294,-.069,.267]]),.069,pigmento(s,1.14),.62,.12,.59)
 }
 if(id>=4){
  for(const s of lados)for(let j=0;j<(id===5?6:3);j++){
   const a=.41+j*.61
   fio(frente,par(s,[[.026,.73,.002],[.109,.79,.068*cos(a)],[.181,.775,.143*cos(a)],
    [id===5?.294+.11*sin(a):.31,(id===5?.862:.744)+.052*sin(8*a+s),.275*cos(a)]]),id===5?.053:.038,pigmento(s,1.09),.67)
  }
 }
 add(k,'Corte · '+cortes[id-1][0])
 add(frente,'Franja',.085)
 GC.set(chave,pecas)
 }
 return dt=>{
  const sw=h.hm.uSw.value,t=Math.min(.08,dt),n=Math.ceil(t*90)
  for(const m of laterais){
   const r=m.obj.rotation,f=16-6*m.peso
   const tx=m.peso*T.MathUtils.clamp(-sw.y*2.84+sw.z+.034*sin(sw.w+m.s),-.12,.69)
   const tz=m.peso*T.MathUtils.clamp(sw.x*2.32+.056*sin(sw.w*.86+1.2*m.s),-.31,.31)
   for(let i=0;i<n;i++){
    const d=t/n
    m.vx+=d*((tx-r.x)*f*f-1.44*f*m.vx)
    m.vz+=d*((tz-r.z)*f*f-1.44*f*m.vz)
    r.x+=d*m.vx;r.z+=d*m.vz
   }
  }
 }
}
// coberto: há chapéu ou elmo por cima. Devolve o movimento das mechas, se houver
export function tracos(h,coberto,chave){
 const {fe,cx}=h.look
 if(faces[fe-1])esculpir(h,fe,chave)
 return cortes[cx-1]&&penteado(h,cx,!!coberto)||null
}
