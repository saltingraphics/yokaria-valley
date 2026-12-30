// Casa de Leilões: modelo do Estúdio (estudio/leilao.js), sem mudar a forma. Aqui a luz solta virou brilho próprio, para não pesar, e o letreiro do lote mostra anúncios de verdade.
import {Hero} from './chars.js'
import {GENTE} from './gente.js'
import {ARMADURAS,couraca} from './couracas50.js'
import {ELMOS,elmo} from './elmos50.js'
import {coleta,mostraColeta} from './coleta.js'
import * as T from 'three'
import {mesh,TM} from './mats.js'
// No jogo a couraça e o elmo devolvem só as formas (opaca e brilhante); aqui elas ganham o mesmo material do Estúdio
const peca=([a,b])=>{const g=new T.Group();if(a)g.add(mesh(a,TM.metal));if(b)g.add(new T.Mesh(b,TM.glow));return {g,solta(){a?.dispose();b?.dispose()}}}
const ouro=0xffb534, luz=0xffe598, carvalho=0x92482d, mel=0xca703d, cafe=0x502538, ferro=0x253245, cobre=0xc36837, verde=0x077a80, pano=0xffedc4, vinho=0xb72742, mar=0x144760
const pi=Math.PI, sin=Math.sin, cos=Math.cos
export function leilao(){
 const g=new T.Group(), mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.62})
 const grupo=(p,x,y,z)=>{const a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
 // Agrupa formas rígidas por articulação, uma malha por pivô.
 const lotes=new Map()
 const suave=mat.clone()
 suave.emissive.setHex(0x352324)
 function forma(p,geo,c,x,y,z,r=0,a=0,b=0){
   geo.rotateX(a);geo.rotateY(b);geo.rotateZ(r);geo.translate(x,y,z)
   const m=lotes.get(p)||{v:[],n:[],c:[],i:[]},offset=m.v.length/3,col=new T.Color(c)
   const {position,normal}=geo.attributes
   m.v.push(...position.array);m.n.push(...normal.array)
   for(let i=0;i<position.count;i++)m.c.push(col.r,col.g,col.b)
   if(geo.index)for(const i of geo.index.array)m.i.push(i+offset)
   else for(let i=0;i<position.count;i++)m.i.push(i+offset)
   lotes.set(p,m);geo.dispose()
 }
 const box=(p,c,x,y,z,w,h,d,r,a,b)=>forma(p,new T.BoxGeometry(w,h,d),c,x,y,z,r,a,b)
 const cil=(p,c,x,y,z,w,h,u=w,r=0,a=0,n=16)=>forma(p,new T.CylinderGeometry(u,w,h,n),c,x,y,z,r,a)
 const bola=(p,c,x,y,z,w,h=w,d=w,r=0)=>forma(p,new T.SphereGeometry(1,12,9).scale(w,h,d),c,x,y,z,r)
 const aro=(p,c,x,y,z,w,h)=>forma(p,new T.TorusGeometry(w,h,7,32),c,x,y,z)
 const disco=(p,c,x,y,z,w,d)=>cil(p,c,x,y,z,w,d,w,0,pi/2,32)
 const telas=[]
 function tela(p,x,y,z,w,h){
   const canvas=document.createElement('canvas');canvas.width=768;canvas.height=Math.round(768*h/w)
   const ctx=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));p.add(m);m.position.set(x,y,z);telas.push(tex)
   return (bg,fn)=>{ctx.fillStyle=bg;ctx.fillRect(0,0,768,canvas.height);fn(ctx,canvas.height);tex.needsUpdate=true}
 }
 function placa(p,x,y,z,w,h,n){
   box(p,cafe,x,y,z,w+.16,h+.16,.16);box(p,ouro,x,y,z+.06,w+.07,h+.07,.09)
   tela(p,x,y,z+.112,w,h)('#153446',(c,H)=>{c.fillStyle='#ffdf90';c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.min(H*.71,680/n.length*1.5)+'px Georgia';c.fillText(n,384,H*.53,735)})
 }
 const rodas=[]
 function engrena(p,x,y,z,r,vel){
   const q=grupo(p,x,y,z);rodas.push([q,vel])
   aro(q,cobre,0,0,0,r*.83,r*.14);disco(q,ouro,0,0,.02,r*.32,.17)
   for(let i=0;i<12;i++){let a=i*pi/6;box(q,ouro,r*cos(a),r*sin(a),0,r*.28,r*.25,.13,a);if(i<3)box(q,cobre,0,0,0,r*1.6,r*.14,.1,a*2)}
 }
 // Embasamento, enxaimel e cobertura de escamas
 box(g,ferro,0,.09,0,12,.18,4.9)
 for(let i=0;i<24;i++)box(g,i%2?mel:carvalho,i*.5-5.75,.2,0,.486,.12,4.84)
 for(let i=0;i<3;i++)box(g,i===1?mel:carvalho,0,.19-i*.054,2.5+i*.23,3.2+i*.25,.14,.31)
 box(g,pano,0,1.93,-1.25,4.8,3.34,2.22)
 for(let s of [-1,1]){
  for(let x of [1.42,2.27]){
    box(g,cafe,s*x,1.96,.01,.2,3.4,.34)
    for(let y of [.44,2.76,3.43])box(g,cobre,s*x,y,.02,.27,.19,.4)
  }
  for(let j=0;j<4;j++)box(g,j%2?mar:verde,s*1.85,1.38+j*.4,.02,.64,.36,.13)
  for(let i=0;i<8;i++)for(let j=0;j<10;j++){
    const u=.21+i*.36
    box(g,[mar,verde,0x146578,0x208989][(i*3+j*7+j*j)%4],s*u,5.12-.55*u-i*.012,-2.26+j*.43,.53,.14,.425,-s*.5)
  }
  box(g,cafe,s*1.43,4.25,1.91,3.35,.26,.28,-s*.536)
  box(g,ouro,s*1.43,4.29,2.065,3.36,.055,.04,-s*.536)
  box(g,mel,s*1.12,4.02,1.7,2.75,.13,.14,-s*.52)
  cil(g,cafe,s*2.2,1.8,1.5,.115,3.1)
  for(let y of [.48,2.55,3.25])cil(g,ouro,s*2.2,y,1.5,.154,.16)
  cil(g,ferro,s*2.2,2.36,1.8,.22,.54,.14)
  cil(g,0xffce56,s*2.2,2.36,1.8,.19,.39,.2)
  cil(g,ouro,s*2.2,2.67,1.8,.26,.2,.04)
 }
 for(const z of [1.55,-2.23])for(let j=0;j<13;j++)box(g,carvalho,(j-6)*.39,3.52+(6-Math.abs(j-6))*.112,z,.4,.21+(6-Math.abs(j-6))*.224,.22)
 box(g,cafe,0,3.47,1.73,5.66,.24,.36)
 box(g,cobre,0,5.11,-.17,.24,.24,4.74)
 disco(g,cafe,0,4.31,2.04,.66,.19);aro(g,ouro,0,4.31,2.16,.58,.065)
 disco(g,pano,0,4.31,2.15,.52,.035)
 for(let i=0;i<12;i++)box(g,cafe,.43*sin(i*pi/6),4.31+.43*cos(i*pi/6),2.19,.037,.1,.025,-i*pi/6)
 const ponteiro=grupo(g,0,4.31,2.22);box(ponteiro,ferro,0,.17,0,.044,.39,.04);box(g,cafe,-.11,4.39,2.2,.29,.055,.04,-.62)
 for(let j=-6;j<=6;j++){
   const c=j%2?vinho:pano
   box(g,c,j*.389,3.19,1.55,.392,.11,1.53,0,.32)
   bola(g,c,j*.389,2.94,2.27,.196,.2,.055)
 }
 placa(g,0,3.52,2.25,2.27,.55,'Auction')
 for(let j=-4;j<=4;j++)box(g,j%2?carvalho:cafe,j*.398,1.57,-.05,.39,2.56,.21)
 for(let s of [-1,1])for(let j=0;j<3;j++){
   box(g,mel,s*1.06,.96+j*.56,.18,.81,.08,.55)
   for(let i=0;i<5;i++)box(g,[verde,vinho,cobre,mar,pano][i],s*(.77+i*.14),1.19+j*.56,.19,.12,.39,.31)
 }
 box(g,cafe,0,.73,1.66,3.51,.96,.82)
 for(let j=-6;j<=6;j++)box(g,j%2?mel:carvalho,j*.26,.73,2.08,.25,.81,.06)
 box(g,ouro,0,1.18,1.68,3.74,.08,1.02);box(g,carvalho,0,1.26,1.68,3.83,.12,1.08)
 disco(g,mar,0,.76,2.15,.34,.08);aro(g,ouro,0,.76,2.21,.31,.031)
 box(g,ouro,0,.76,2.22,.25,.25,.05,pi/4);box(g,verde,0,.76,2.26,.139,.139,.04,pi/4)
 // Mestre de pregão
 const npc=new Hero(...GENTE.baltazar,0,'baltazar')
 g.add(npc.g);npc.g.position.set(0,.61,1.13);npc.g.scale.setScalar(1.07)
 const mao=grupo(g,0,0,0),pos=new T.Vector3()
 cil(mao,mel,0,0,.15,.034,.53,.036,0,pi/2)
 cil(mao,cafe,0,0,.406,.106,.271)
 for(const s of [-1,1])cil(mao,ouro,0,.098*s,.406,.11,.037)
 cil(g,ouro,-.5,1.34,2.08,.186,.041)
 for(let i=0;i<7;i++){
   for(let j=0;j<1+i%4;j++)cil(g,j%2?ouro:luz,-1.48+.17*i,1.34+j*.044,1.86+.112*sin(i*4),.084,.044)
 }
 for(let s of [-1,1]){
   box(g,ouro,s*.109,1.5,1.454,.044,.044,.05,.785)
   for(let i=0;i<3;i++)box(g,ouro,s*1.48,.73,2.145,.12,.12,.05,.785+i*.3)
 }
 const lote=tela(g,.89,1.61,2.04,1.22,.49)
 box(g,ouro,.89,1.61,1.981,1.29,.56,.11)
 // Carroça e talha de carga
 const carro=grupo(g,-4.11,0,.41);carro.rotation.y=.17
 for(const s of [-1,1]){
   for(const x of [-.86,.86]){
     aro(carro,ferro,x,.78,s*.81,.48,.075);aro(carro,mel,x,.78,s*.81,.414,.051)
     for(let i=0;i<5;i++)box(carro,carvalho,x,.78,s*.81,.87,.062,.06,i*pi/5)
     disco(carro,ouro,x,.78,s*.86,.115,.2)
   }
   for(let i=0;i<3;i++){
    box(carro,i===1?mel:carvalho,0,1.03+i*.153,s*.646,2.87,.143,.09)
    box(carro,carvalho,1.39*s,1.03+i*.153,0,.09,.143,1.27)
   }
   for(let x of [-1.3,0,1.3])box(carro,ferro,x,1.18,s*.704,.083,.6,.045)
 }
 box(carro,cafe,0,.93,0,2.79,.15,1.32)
 function saco(p,x,y,z){
   bola(p,0xd49645,x,y,z,.31,.37,.29)
   cil(p,carvalho,x,y+.308,z,.15,.067)
   cil(p,0xe6aa57,x,y+.386,z,.13,.121,.21)
   for(let i=0;i<14;i++)cil(p,i%2?luz:ouro,x+.136*sin(i*2.4),y+.45+.025*sin(i),z+.117*cos(i*2.4),.06,.037,.06,i)
   disco(p,ouro,x,y,z+.294,.105,.028)
 }
 saco(carro,-1,1.437,.27);saco(carro,-.84,1.51,-.24)
 for(let i=0;i<17;i++){
   const x=-.42+.21*sin(i*2.4),y=2+.16*cos(i*4)
   cil(carro,ouro,x,1.69,-.26,.018,.77,.014)
   for(let j=0;j<5;j++)bola(carro,j%2?luz:ouro,x+.029*(j%2),y+j*.064,-.26+.11*sin(i),.038,.088,.035,j%2?.45:-.45)
 }
 for(let i=0;i<11;i++)forma(carro,new T.DodecahedronGeometry(.14),[mar,ferro,0x4acdcc][i%3],-.3+.24*sin(i),1.43+.11*cos(i),.32+.18*sin(4*i))
 const cargaReal=[]
 function expor(item,x,y,z,altura,rot){
   const modelo=item.g, b=new T.Box3().setFromObject(modelo), k=altura/(b.max.y-b.min.y)
   modelo.scale.setScalar(k);modelo.rotation.z=rot
   const bb=new T.Box3().setFromObject(modelo)
   modelo.position.set(x-(bb.min.x+bb.max.x)/2,y-bb.min.y,z)
   carro.add(modelo);cargaReal.push(item)
 }
 expor(peca(couraca(ARMADURAS[0])),.61,1.32,.13,.65,0)
 expor(peca(elmo(ELMOS.find(i=>i.n==='Dama da Aurora'))),.61,1.96,.13,.54,0)
 expor(mostraColeta(coleta[3]),-1.11,1.21,-.43,1.61,.46)
 expor(mostraColeta(coleta[6]),-.63,1.23,-.47,1.47,-.14)
 const grua=grupo(g,-5.63,0,-.69)
 box(grua,carvalho,0,2,0,.225,3.52,.23);box(grua,mel,1.25,3.66,0,2.97,.18,.21)
 box(grua,cafe,.45,3.13,0,1.41,.166,.155,.79)
 engrena(grua,0,3.67,.18,.325,.44)
 const roldana=grupo(grua,0,3.6,.18),carga=grupo(roldana,0,0,0),corda=grupo(roldana,0,0,0)
 disco(roldana,ferro,0,0,0,.147,.14);disco(roldana,ouro,0,0,.075,.077,.05)
 cil(corda,mel,0,-.5,0,.024,1)
 saco(carga,0,-.29,0)
 // Bolsa mecânica
 const painel=grupo(g,4.08,0,.36);painel.rotation.y=-.18
 for(const s of [-1,1]){
  cil(painel,ferro,s*1.18,1.88,0,.133,3.21)
  for(const y of [.41,.83,3.26])cil(painel,cobre,s*1.18,y,0,.207,.216)
  bola(painel,ouro,s*1.18,3.53,0,.15)
  cil(painel,cobre,s*1.57,1.87,-.17,.077,2.11)
  for(let y of [.88,2.88])box(painel,cobre,s*1.43,y,-.17,.32,.145,.152)
 }
 box(painel,cafe,0,2.02,0,2.98,2.55,.35)
 box(painel,ouro,0,2.02,.185,2.896,2.47,.084)
 const mercado=tela(painel,0,2.02,.234,2.753,2.32)
 engrena(painel,0,3.45,0,.554,.48)
 for(const s of [-1,1])engrena(painel,s*.877,3.4,0,.295,-.87)
 placa(painel,0,3.32,.27,2.17,.38,'MERCADO')
 const vapor=grupo(painel,0,0,0)
 for(let i=0;i<4;i++)bola(vapor,pano,.08*sin(i*4),i*.116,.021*i,.12+i*.017)
 const produtos=['Trigo','Minério','Madeira','Armadura']
 const anuncios=[],precos=[42,158,71,420]
 let t=0,ultima=-1,anterior=-1
 function cotacoes(k){
  mercado('#102235',(c,H)=>{
   for(let i=0;i<4;i++){
    const y=H*(i+.5)/4,alta=(k+i)%2===0,cor=alta?'#64f5bc':'#ff886c'
    c.fillStyle=i%2?'#173544':'#1d3b50';c.fillRect(9,y-72,750,144)
    c.font='bold 54px Georgia';c.fillStyle='#fff2c7';c.fillText(produtos[i],32,y+17)
    c.strokeStyle=cor;c.lineWidth=8;c.beginPath()
    for(let j=0;j<8;j++)c.lineTo(306+j*23,y+(alta?-1:1)*((j-3)*9+17*sin(j*4+k+i)))
    c.stroke();c.fillStyle=cor;c.font='bold 55px Arial';c.fillText((alta?'▲ ':'▼ ')+(precos[i]+Math.round(6*sin(k+i))),504,y+17)
   }
  })
 }
 function mostra(){
   const item=anuncios[0]
   lote('#133541',(c,H)=>{
    c.fillStyle='#fff4cd';c.textAlign='center';c.font='bold 113px Georgia'
    c.fillText(item?.nome||'LOTE',384,H*.43,725)
    c.fillStyle='#ffd366';c.font='bold 94px Arial';c.fillText(item?item.preco+' ouro':'ABERTO',384,H*.83,720)
   })
 }
 mostra();cotacoes(0)
 for(const [p,m] of lotes){
   const geo=new T.BufferGeometry()
   for(const [n,v] of [['position',m.v],['normal',m.n],['color',m.c]])geo.setAttribute(n,new T.Float32BufferAttribute(v,3))
   geo.setIndex(m.i);const mesh=new T.Mesh(geo,p===mao?suave:mat);mesh.castShadow=mesh.receiveShadow=true;p.add(mesh)
 }
 lotes.clear()
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function tick(dt){
  t+=dt
  const f=t%3.6,batida=ease((f-.31)/.74)-ease((f-1.05)/.161)
  npc.tick(dt,{v:0})
  const J=npc.J
  J.head.rotation.x+=.09*sin(f*2.4)-batida*.09;J.head.rotation.y+=.24*sin(t*1.73)
  J.aR.rotation.set(-1.05-.53*batida,0,-.41)
  J.fR.rotation.set(-.53-.35*batida,0,0)
  J.hR.getWorldPosition(pos);g.worldToLocal(pos);mao.position.copy(pos)
  mao.rotation.x=-.77*batida-(f>1.21?.15*Math.abs(sin((f-1.21)*26))*Math.exp(-(f-1.21)*6):0)
  ponteiro.rotation.z=-t*.105
  for(const [q,v] of rodas)q.rotation.z=v*t
  const u=t%8
  roldana.position.x=2.19-1.42*(ease((u-1)/2)-ease((u-5)/2))
  const h=1.02+.43*(1-ease(u))+.83*(ease((u-3)/1.23)-ease((u-4.3)/.7))
  corda.scale.y=h;carga.position.y=-h;carga.rotation.z=.1*sin(t*3.6)
  const a=t%2/2;vapor.position.set(1.57+.31*a,2.96+a,0);vapor.scale.setScalar(.69*sin(pi*a))
  const k=Math.floor(t/3.6)
  if(k!==ultima){cotacoes(k);ultima=k}
  if(f>=1.21&&anterior!==k){anterior=k;if(anuncios.length>1){anuncios.push(anuncios.shift());mostra()}}
 }
 const anuncia=L=>{anuncios.splice(0,anuncios.length,...L.slice(0,8).map(a=>({nome:String(a.nome).slice(0,24),preco:a.preco.toLocaleString('pt-BR')})));mostra()}
 return {g,tipo:'coisa',tick,anuncia,solta(){npc.g.removeFromParent();npc.dispose();for(const item of cargaReal){item.g.removeFromParent();item.solta()}g.traverse(o=>{o.geometry?.dispose();if(o.material&&o.material!==mat&&o.material!==suave)o.material.dispose()});mat.dispose();suave.dispose();telas.forEach(x=>x.dispose())}}
}

