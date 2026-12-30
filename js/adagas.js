// Adagas do Guerreiro. Modelos feitos no Estúdio Lumiar (estudio/adagas.js), copiados para o jogo.
import * as T from 'three'
import {Kit,mesh,TM} from './mats.js'

// Perfis em metros, da guarda até a ponta. Cada anel tem dois gumes e duas faces.
const projetos=[
 ['Gêmeas da Trilha','735039','bccad6','bc7a43','ffe3b6',[[0,0,.042],[.055,0,.054],[.229,0,.037],[.334,0,0]]],
 ['Dentes do Cais','533829','889aa8','dfae75','c0fdff',[[0,0,.04],[.05,.007,.058],[.175,.038,.073],[.25,.077,.052],[.327,.153,0]]],
 ['Agulhas da Vigília','2e374b','daeafa','ac8e5b','84c1ff',[[0,0,.032],[.071,0,.042],[.097,0,.027],[.347,0,.015],[.462,0,0]]],
 ['Talhos de Pedreira','493332','899597','cc7744','ffdba6',[[0,0,.049],[.038,0,.05],[.095,.018,.078],[.24,.014,.087],[.285,.039,.065],[.296,.104,0]]],
 ['Folhas de Kazemori','14373a','4fb28b','f2c778','9cffe5',[[0,0,.034],[.094,-.026,.056],[.176,-.022,.08],[.27,.013,.058],[.34,.03,.05],[.429,.004,0]]],
 ['Presas do Vulcão','271934','65445c','d56d40','ff6c28',[[0,0,.048],[.085,.017,.073],[.113,.007,.044],[.179,.041,.075],[.198,.029,.046],[.276,.066,.064],[.298,.06,.037],[.408,.143,0]]],
 ['Véus da Maré','132653','539ce6','c5e5ff','64faff',[[0,0,.043],[.072,.028,.041],[.15,.04,.063],[.226,.011,.051],[.303,-.028,.048],[.365,-.032,.039],[.451,.03,0]]],
 ['Ferrões da Oficina','372031','47818e','efab50','77fff4',[[0,0,.048],[.096,0,.065],[.12,0,.038],[.29,0,.031],[.326,0,.051],[.399,0,0]]],
 ['Sol Negro e Lua Branca','271632','b34332','ffb649','ffae37',[[0,0,.05],[.086,-.025,.068],[.2,-.026,.09],[.306,.035,.073],[.385,.143,.041],[.407,.236,0]]],
 ['Dracos do Abismo','241133','8d49e3','d6a7ff','ff6dff',[[0,0,.046],[.082,.036,.08],[.127,.02,.044],[.184,.061,.073],[.256,.053,.041],[.33,.024,.059],[.412,-.013,.032],[.492,.048,0]]]
]
const {sin,cos,PI}=Math
const cor=(c,f)=>new T.Color(c).multiplyScalar(f)
const tom=(c,f)=>'#'+cor(c,f).getHexString()
function fio(k,perfil,c,acento){
 const pontos=[],cores=[]
 function tri(a,b,d,col){
   pontos.push(...a,...b,...d)
   for(let j=0;j<3;j++)cores.push(col.r,col.g,col.b)
 }
 const niveis=perfil.map(([y,x,w])=>{
   const h=Math.min(.019,w*.45)
   return [[-1,0],[-.73,.55],[-.13,1],[.69,.57],[1,0]].map(([s,v])=>[x+w*s,y+.141,v*h])
 })
 for(const lado of [1,-1]){
   const p=niveis.map(n=>n.map(([x,y,z])=>[x,y,lado*z]))
   for(let i=1;i<p.length;i++)for(let j=0;j<4;j++){
     const a=p[i-1][j],b=p[i-1][j+1],d=p[i][j],e=p[i][j+1]
     const face=j===0||j===3?new T.Color(c).lerp(new T.Color(acento),.56).lerp(new T.Color('#ffffff'),.46):cor(c,(j===1?.54:1.24)*(.9+i*.024))
     if(lado>0){tri(a,b,d,face);tri(d,b,e,face)}else{tri(b,a,d,face);tri(b,d,e,face)}
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pontos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(cores,3))
 geo.computeVertexNormals();k.add(geo,null)
}
function haste(k,a,b,w,c){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A)
 const r=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()))
 k.cyl(w*.72,w,v.length()+.001,c,A.lerp(B,.5).toArray(),[r.x,r.y,r.z],7)
}
function criaAdaga(i,s){
 const [,punho,lamina,liga,pedra,base]=projetos[i]
 const lua=i===8&&s<0,mar=i===9&&s<0
 const c=lua?'#6d72cf':mar?'#0f91ad':'#'+lamina
 const ouro=lua?'#dae6ff':mar?'#74d5fe':'#'+liga
 const brilho=lua?'#86eaff':mar?'#60ffe7':'#'+pedra
 const escuro='#'+punho,metal=[tom(ouro,.29),ouro],k=new Kit(1),l=new Kit(1)
 const perfil=lua?[[0,0,.045],[.079,.012,.068],[.193,.066,.057],[.314,.098,.046],[.417,.081,.029],[.49,.015,0]]:base
 fio(k,perfil,c,brilho)
 k.cyl(.029,.025,.218,escuro,[0,0,0],undefined,12)
 for(let j=0;j<8;j++)k.tor(.026,.004,j===3||j===4?ouro:tom(escuro,1.8),[0,-.084+j*.024,0],[PI/2,0,.24],12)
 for(const y of [-.109,.105,.135])k.cyl(.036,.033,.021,metal,[0,y,0])
 if(i===1||i===6||i===8)k.tor(.042,.009,metal,[0,-.155,0])
 else k.gem(.044,metal,[0,-.134,0],[1,1.18,.87])
 if(i===2||i===7)k.cyl(.112,.045,.048,metal,[0,.128,0],undefined,10)
 if(i===1||i===3)k.tor(.109,.012,metal,[0,.005,0],[0,0,-PI/2],22,PI)
 for(const d of [-1,1]){
   const a=[0,.122,0],b=[d*.076,.126+(i%3-1)*.021,0],e=[d*(i===2?.158:.127),.151+(i%2?.044:-.027),0]
   haste(k,a,b,.027,metal);haste(k,b,e,.019,metal)
   k.gem(.022,ouro,e,[.84,1.27,.88])
   if(i>=4){
     const z=d*.032
     for(let j=1;j<perfil.length-1;j++){
       const [y,x]=perfil[j],[yp,xp]=perfil[j-1]
       haste(l,[xp,yp+.14,d*.019],[x,y+.14,d*.019],.0043,brilho)
     }
     k.tor(.041,.008,ouro,[0,.134,z])
     l.gem(.034,brilho,[0,.134,z],[.87,1.29,.64])
   }
   if(i===4||i===9){
     for(let j=0;j<3;j++){
       const x=.043+j*.029
       k.ext([[0,0],[.038,.051],[.027,.123+j*.021],[-.014,.063]],.018,j===1?metal:[tom(c,.31),c],[d*x,.126-j*.017,.009],[0,0,-d*(.38+j*.38)],undefined,.003)
     }
   }
   if(i===5||i===9)for(let j=0;j<3;j++)k.gem(.053,metal,[d*(.044+j*.023),.152+j*.019,-.012],[.29,1,.37],[0,0,-d*.59])
   if(i===3)for(let j=0;j<3;j++)k.ball(.009,ouro,[-.038,.257+j*.036,d*.012],undefined,undefined,7)
   if(i===7)k.cyl(.012,.014,.204,metal,[.054*d,.264,0])
 }
 if(i<4)k.gem(.034,metal,[0,.138,0],[1.34,1.27,1.27])
 if(i===6)for(const d of [-1,1])k.tor(.063,.008,metal,[.068*d,.166,0],[0,0,d===1?-.53:PI-.53],18,PI*1.34)
 if(i===8){
   k.tor(.089,.011,metal,[0,.145,0])
   for(let j=0;j<12;j++){
     const a=j*PI/6
     k.gem(.036,metal,[.108*sin(a),.145+.108*cos(a),0],[.35,1,.39],[0,0,-a])
   }
   if(lua)fio(k,[[0,-.03,.028],[.094,-.048,.024],[.207,.002,0]],c,brilho)
   else k.gem(.043,escuro,[0,.135,.051],[1,1,.32])
 }
 if(i===9){
   // Máscara dracônica em relevo com presas, órbitas e chifres.
   for(const d of [-1,1]){
     k.ext([[0,.209],[.067,.23],[.051,.146],[.025,.1],[0,.083]],.028,[tom(c,.18),c],[0,0,.066],[0,0,0],[d,1,1],.003)
     k.gem(.064,metal,[d*.048,.213,.076],[.26,1,.37],[0,0,-d*.46])
     k.gem(.031,ouro,[d*.022,.098,.086],[.25,1,.32],[0,0,d*.18])
     l.gem(.026,'#ffef88',[d*.028,.161,.088],[1,.34,.45],[0,0,.44*d])
     k.gem(.031,metal,[d*.033,.18,.082],[1.24,.21,.47],[0,0,d*.49])
   }
   k.gem(.043,metal,[0,.134,.084],[.33,1,.39])
 }
 const g=new T.Group(),placa=new T.Group();g.add(placa);placa.scale.x=s
 placa.add(mesh(k.geo(),TM.base))
 const efeitos=[]
 function acende(kit){
   const m=new T.Mesh(kit.geo(),new T.MeshBasicMaterial({vertexColors:true}))
   placa.add(m);m.userData.local=true;return m
 }
 if(l.g.length)acende(l)
 if(i===7||i===8){
   const anel=new Kit(1)
   for(let j=0;j<12;j++){
     const a=j*PI/6;anel.box(.013,.021,.008,ouro,[.056*sin(a),.056*cos(a),0],[0,0,-a],.001)
   }
   anel.tor(.05,.006,brilho)
   const m=acende(anel);m.position.set(0,.134,i===7?.085:.051);efeitos.push(t=>m.rotation.z=t*1.33*s)
 }
 if(i>=8){
   const v=new Kit(1)
   for(let j=0;j<19;j++){
     const a=j*2.4;v.gem(.006,j%2?brilho:'#fff7cf',[.102*sin(a),.015*j,.102*cos(a)],[.66,1.65,.66])
   }
   const m=acende(v);efeitos.push(t=>{m.position.y=.164+.03*sin(t*3);m.rotation.y=t*2*s})
 }
 return {g,tick(t){for(const f of efeitos)f(t)}}
}
// Cada par é montado uma vez; quem empunha usa as mesmas malhas com um brilho só seu
const feitas=new Map()
function modelo(i,s){
 const k=i+'|'+s
 if(!feitas.has(k))feitas.set(k,criaAdaga(i,s).g)
 return feitas.get(k)
}
export const qualAdaga=(r,tema='')=>Math.min(4,Math.max(0,r|0))*2+([...tema].reduce((a,c)=>a+c.charCodeAt(0),0)&1)
export function adaga(r,tema,s){ // s: -1 direita, 1 esquerda
 const i=qualAdaga(r,tema),g=modelo(i,s).clone(),mat=new T.MeshBasicMaterial({vertexColors:true}),gira=[]
 g.traverse(o=>{if(o.isMesh&&o.userData.local)o.material=mat})
 const L=[];g.traverse(o=>{if(o.isMesh&&o.userData.local)L.push(o)})
 // o primeiro brilho é o das gemas; os outros são os anéis e as faíscas dos modelos raros
 if(i>=7)L.slice(1).forEach((m,n)=>gira.push(n===0&&i<9?t=>m.rotation.z=t*1.33*s:t=>{m.position.y=.164+.03*sin(t*3);m.rotation.y=t*2*s}))
 g.glow={material:mat};g.anima=t=>{for(const f of gira)f(t)}
 return g
}
