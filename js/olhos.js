// Rosto novo: dez formatos de olho e 22 reações. Desenho do ChatGPT (Estúdio, estudio/expressoes.js); aqui entrou sem o menu dele.
// ol é o formato escolhido na criação (look.ol): 0 é o rosto original do jogo, 1 a 10 seguem OLHOS.
import { faces } from './tracos.js'; import { LITE } from './device.js'; import { tex, toon } from './mats.js'; import { EYES } from './chars.js'; import { marcaDe, formaDe, EXPR, faceM } from './corpo.js';

const poses={
 open:['Neutra',1,0,0,0,0,.3,1],
 piscar:['Piscando',1,0,0,0,0,.3,1],
 happy:['Sorrindo',.01,0,-4,1,.05,.88,1],
 brava:['Brava',.72,-.5,22,-.6,.66,.65,.89],
 triste:['Triste',.8,.35,3,-.95,0,.56,1],
 alegre:['Alegre',1.08,-.1,-9,1,.95,.94,1.04],
 surpresa:['Surpresa',1.12,.08,-13,0,.59,.22,.65],
 dor:['Com dor',0,-.31,13,-.9,.43,.69,1],
 decidida:['Decidida',.78,-.36,12,.32,0,.21,.95],
 wink:['Piscadinha',1,-.08,-6,.88,.41,.82,1],
 timida:['Envergonhada',.86,.22,0,.3,0,1.4,1],
 paixao:['Apaixonada',1.08,.09,-9,.96,.43,1.28,1],
 estrela:['Deslumbrada',1.09,.03,-11,.75,.78,.69,1.06],
 tonta:['Tonta',1,0,-8,-.4,0,.63,1],
 sono:['Sonolenta',.34,.12,12,0,.37,.46,.98],
 choro:['Chorando',0,.36,7,-.83,1.03,1,1],
 susto:['Apavorada',1.12,.26,-8,-.86,.85,.12,.47],
 duvida:['Desconfiada',.53,-.1,12,-.08,0,.15,.95],
 birra:['Embirrada',.73,-.38,16,-.41,0,1.33,.92],
 riso:['Gargalhando',0,-.07,-8,1,1.25,.92,1],
 confusa:['Sem reação',1,0,0,0,0,.18,.22],
 travessa:['Travessa',.82,-.17,8,.77,.52,.77,1],
}
const modelos={
 aurora:{nome:'F · Aurora',w:1.04,h:1.06,arco:.96,rot:.04,iris:1.08,pup:.98,cil:3,brilho:3,sob:6},
 raposa:{nome:'F · Raposa',w:1.14,h:.58,arco:.39,rot:-.28,iris:.81,pup:.58,cil:2,brilho:1,sob:8,asa:true},
 serena:{nome:'F · Serena',w:1.07,h:.81,arco:.75,rot:.2,iris:1.02,pup:1.22,cil:1,brilho:1,sob:5},
 rubi:{nome:'F · Valquíria',w:1.08,h:.8,arco:.28,rot:-.18,iris:.84,pup:.77,cil:3,brilho:2,sob:10,furia:-.38,asa:true},
 luna:{nome:'F · Lua de mel',w:.85,h:.95,arco:1,rot:0,iris:1.12,pup:1.42,cil:0,brilho:0,sob:6},
 lobo:{nome:'M · Lobo',w:1.09,h:.67,arco:.16,rot:-.23,iris:.75,pup:.81,cil:0,brilho:1,sob:16,furia:-.45},
 ronin:{nome:'M · Ronin',w:1.15,h:.39,arco:.23,rot:-.08,iris:.78,pup:.67,cil:0,brilho:0,sob:10,furia:-.18},
 viajante:{nome:'M · Viajante',w:.96,h:.94,arco:.84,rot:.08,iris:.94,pup:1.14,cil:0,brilho:2,sob:10},
 sombra:{nome:'M · Sombra',w:1.06,h:.61,arco:.08,rot:.09,iris:.87,pup:1.05,cil:0,brilho:1,sob:9},
 dragao:{nome:'M · Dragão',w:1.08,h:.85,arco:.45,rot:-.12,iris:.97,pup:.33,cil:0,brilho:3,sob:13,furia:-.23}
}
const sin=Math.sin,cos=Math.cos,ink='#301e30'
function desenha(x,h,id,t,u,blink,m){
 const {g,ey,mk,fe:f}=h.look,c=EYES[ey],fo=f?0:formaDe(mk)
 const [,ab,si,sy,sm,op,cor,ir]=poses[id]
 const onda=sin(t*4),pico=sin(t*9)
 const oval=(a,b,w,r,color)=>{x.beginPath();x.ellipse(a,b,w,r,0,0,7);x.fillStyle=color;x.fill()}
 function path(color,w,a,b,...p){
  x.beginPath();x.moveTo(a,b)
  for(let i=0;i<p.length;i+=4)x.quadraticCurveTo(...p.slice(i,i+4))
  if(w){x.lineWidth=w;x.strokeStyle=color;x.stroke()}else{x.fillStyle=color;x.fill()}
 }
 function estrela(a,b,r,n,color){
  x.beginPath()
  for(let i=0;i<2*n;i++){const q=i*Math.PI/n,z=i%2?r*.39:r;x.lineTo(a+sin(q)*z,b-cos(q)*z)}
  x.fillStyle=color;x.fill()
 }
 x.clearRect(0,0,512,512);x.lineJoin=x.lineCap='round'
 const mark=marcaDe(mk)
 if(mark===2)path('#af4549bb',8,110,172,138,266,166,362)
 if(mark===4)estrela(372,366,24,5,'#ffbd38')
 if(mark===5)path('#4fd8e8',0,256,128,280,168,256,182,232,168,256,128)
 for(const s of [-1,1]){
  x.save();x.translate(256+s*(f===2?99:f===3?106:114),f===3?275:272);x.scale(s,1)
  const forte=u>.48
  const quente=.25+(cor-.25)*u
  const rubor=x.createRadialGradient(18,85,4,18,85,62)
  rubor.addColorStop(0,'rgba(255,67,99,'+quente*.61+')');rubor.addColorStop(1,'#ff506b00')
  oval(18,85,65,61,rubor)
  if(quente>.65)for(let j=0;j<3;j++)path('#d94b6599',3,4+j*14,91,8+j*14,84,11+j*14,78)
  if(mark===1)for(const [a,b] of [[-24,76],[0,84],[19,75],[-12,96],[11,94]])oval(a,b,5,5,h.tp&2?'#edaa71':'#945138aa')
  if(mark===3)for(const y of [84,110])path('#c83246ca',12,-26,y,15,y-6,51,y-15)
  const du=id==='duvida'?s*20*u:0
  const natural=m?.furia??0
  const y=-88+sy*u+du+2*onda+(m?(1-m.h)*51:0)
  const tilt=si*u+natural*(1-u*.87)
  const altura=m?.h??(g?1:.86)
  const alturaReal=altura*[1,1.03,.86,.82,.96][fo]
  path(ink,m?.sob??(g?7:10),-52,y-tilt*52,-7,y-(m?m.arco*17:17),47,y+tilt*52)
  if(f>1){
   path('#73374578',3,-38,y+25,-5,y+5,44,y+21)
   if(f===3)path('#50233185',2,-42,y+10,4,y+2,43,y-7)
  }
  const shut=(id==='wink'&&s===1)?u:blink
  const apertura=Math.max(0,(1+(ab-1)*u)*(1-shut))
  x.save();x.rotate([0,0,-.05,-.1,.06][fo]+(m?.rot??0)*(1-u*.6))
  x.scale(m?.w??(g?1:.96),alturaReal)
  if(id==='confusa'&&forte){
   oval(0,0,15,20,ink)
  }else if(apertura<.14){
   if(id==='dor'||id==='choro'){
    path(ink,12,48,-32,17,-17,-43,5,14,13,49,31)
   }else{
    const a=['happy','riso','wink'].includes(id)?-48:23
    path(ink,12,-52,14,-2,a,57,8)
    if(m?m.cil:g)path(ink,7,39,3,54,4,66,-9)
   }
  }else{
   const top=57-127*apertura+du*.54,bot=62,edge=top*.47+bot*.53,sl=si*u*43
   const arco=m?.arco??1
   const upper=[-56,edge-sl,-29-25*arco,top+4,4,top,29+21*arco,top,58,edge+sl]
   path('#fffbfa',0,...upper,52,bot,0,bot,-49,bot,-56,edge-sl)
   x.save();x.clip()
   if(id==='tonta'&&forte){
    x.beginPath()
    for(let i=0;i<115;i++){const a=i*.158+t*4;x.lineTo(i*.46*cos(a),i*.46*sin(a))}
    x.lineWidth=8;x.strokeStyle=ink;x.stroke()
   }else if(id==='paixao'&&forte){
    x.scale(.97+.06*onda,.97+.06*onda)
    path('#f32660',0,0,-26,-49,-77,-51,-11,-51,14,0,51,51,14,51,-11,49,-77,0,-26)
    oval(-26,-24,9,11,'white')
   }else{
    x.translate(id==='timida'?s*13*u:id==='duvida'?-s*16*u:0,id==='timida'?16*u:0)
    const r=1+(ir-1)*u
    x.scale(r*(m?.iris??1),r*(m?m.iris/Math.pow(altura,.48):1))
    const grad=x.createLinearGradient(0,-62,0,69)
    grad.addColorStop(0,'#160e29');grad.addColorStop(.33,'#282044');grad.addColorStop(.69,c);grad.addColorStop(1,'#fff5cc')
    oval(0,0,49,69,ink);oval(0,0,44,65,grad)
    if(m?.brilho>=2){
     for(let j=0;j<15;j++){
      const a=.3+j*.18
      path('#ffffff70',2,24*cos(a),36*sin(a),29*cos(a),46*sin(a),36*cos(a),53*sin(a))
     }
    }
    oval(0,-5,20*(m?.pup??1),m?.pup<.5?48:35,'#160d27')
    if(id==='estrela'&&forte){estrela(0,-5,47,5,'#ffcd42');estrela(0,-5,32,5,'#fff8ca')}
    const luz=m?.brilho??2
    if(luz>=2){
     oval(-s*19,-25,13,17,'white');oval(s*21,25,7,9,'#fffaf3')
     estrela(-s*11,40,9,4,'white')
     if(luz===3){estrela(s*15,-14,17,4,'#fffad5');oval(-s*32,6,5,7,'white')}
    }else oval(-s*19,-16,luz?10:5,luz?12:6,'white')
   }
   x.restore()
   path(ink,m?Math.min(16,10/altura):g?11:10,...upper)
   if(m?.asa)path(ink,0,38,top+15,60,top+37,78,top+8,71,edge+sl,55,edge+sl)
   path(ink,4,15,61,43,61,55,edge+sl)
   for(let i=0;i<(m?.cil??(g?2:0));i++)path(ink,7,45+i*6,edge+sl-24+i*14,58+i*5,edge+sl-18+i*13,70+i*5,edge+sl-41+i*16)
  }
  x.restore()
  if((id==='triste'||id==='choro')&&forte){
   const fall=((t*1.18+s*.15+1)%1)
   x.globalAlpha=u
   x.translate(0,53*(alturaReal-1));oval(32,53,23,10,'#92dcff');oval(31,49,13,4,'white')
   x.globalAlpha=u*(1-fall*fall)
   oval(40,58+fall*70,10,16,'#8bdbff');oval(37,54+fall*70,4,7,'white')
  }
  x.restore()
 }
 if(f){
  const escuro=h.tp&2, sombra=escuro?'#38181bad':'#a44b438f'
  if(f>1){
   path(sombra,3,251,313,250,324,245,331,249,336,256,336)
   path(sombra,2,262,337,266,337,268,334)
   path('#fff4dca8',4,256,321,256,323,257,326)
   path('#9b43405a',4,241,404,256,408,272,404)
  }else oval(256,330,4,3,sombra)
 }
 x.save();x.translate(256,(f===3?387:f===2?384:382)+(id==='riso'?pico*4:0))
 const w=(f===3?36:f===2?30:19)+u*(id==='sono'||id==='surpresa'?-5:id==='birra'?0:17)
 const curve=sm*u*24+(f===2?7:f===1?5:0)*(1-u),depth=op*u*(1+.09*onda+(id==='riso'?.15*pico:0))*38
 if(id==='tonta'&&u>.5)path(ink,5,-34,0,-17,-18,0,0,17,18,34,0)
 else if(id==='birra'&&u>.5)path(ink,5,-21,-2,-9,12,0,-2,10,12,21,-2)
 else if(depth<4)path(ink,5,-w,0,0,curve,w,0)
 else{
  path('#69263d',0,-w,-curve*.42,0,-depth*.46,w,-curve*.42,0,depth*1.9,-w,-curve*.42)
  x.clip();oval(0,depth*.85,w*.91,depth*.54,'#ff8896')
  if(id==='travessa'||id==='brava')path('#fff8ee',0,-w,-14,w,-14,w,1,w*.65,2,w*.49,11,w*.44,1,-w,1)
 }
 x.restore()
}

export const OLHOS = ['', ...Object.keys(modelos)], NOMEOL = ['Original', ...Object.values(modelos).map(m => m.nome.slice(4))], REACOES = Object.fromEntries(Object.entries(poses).map(([k, p]) => [k, p[0]]));
const doJogo = { shut: 'open', mira: 'decidida', esforco: 'brava', ofegante: 'surpresa' }, poseDe = s => doJogo[s] || (poses[s] ? s : 'open'), PX = LITE ? 384 : 768;
const pinta = (x, px, q, id, t, u, blink) => { x.setTransform(px / 512, 0, 0, px / 512, 0, 0); desenha(x, { look: q, tp: q.tp | 0 }, id, t, u, blink, modelos[OLHOS[q.ol | 0]] || faces[q.fe - 1]); };
// Amostra para os botões da criação
export const amostraOlho = (c, look, id = 'open', t = 0, u = 1) => pinta(c.getContext('2d'), c.width, { ...look, tp: look.sk > 3 && look.sk < 6 ? 2 : 0 }, id, t, u, 0);
const pele = map => { const m = toon({ map, transparent: true, rim: 0 }); m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
// Rosto parado de cada reação, guardado: serve para todo mundo que não é o seu herói
const guarda = new Map();
export function rostoM(look, est, tp) {
  const ol = look.ol | 0; if (!ol && !look.fe && EXPR[est]) return faceM(look.ey, est, look.g, look.mk, tp);
  const k = [ol, look.fe | 0, look.ey, look.g, look.mk, tp & 2, est].join(); let m = guarda.get(k); if (!m) { m = pele(tex(PX, PX, x => pinta(x, PX, { ...look, tp }, poseDe(est), .8, 1, est === 'shut' ? 1 : 0))); guarda.set(k, m); } return m;
}
const vai = (a, b, k) => a + Math.sign(b - a) * Math.min(Math.abs(b - a), k), macio = v => v * v * (3 - 2 * v);
// Rosto vivo: a mesma cara, com a passagem entre as reações, a piscada e o movimento. Uma textura só, do seu herói e do menu
export class RostoVivo {
  constructor(h) { this.h = h; this.u = 0; this.b = 0; this.t = 0; this.id = 'open'; this.ult = ''; }
  tick(dt) {
    const h = this.h, est = h.fk || 'open', L = h.look, velho = !(L.ol | 0) && !L.fe && EXPR[est]; if (velho) { if (this.usa) { this.usa = 0; h.face.material = faceM(L.ey, est, L.g, L.mk, h.tp); } this.u = 0; this.id = 'open'; return; }
    if (!this.m) this.m = pele(this.map = tex(PX, PX, () => { })); if (h.face.material !== this.m) h.face.material = this.m; this.usa = 1;
    const quer = est === 'shut' ? this.id : poseDe(est); this.t += dt; this.b = vai(this.b, est === 'shut' ? 1 : 0, dt * 14);
    if (quer !== this.id) { this.u = vai(this.u, 0, dt * 13); if (this.u <= 0) { this.id = quer; this.t = 0; } } else this.u = vai(this.u, quer === 'open' ? 0 : 1, dt * 7);
    const anda = this.u > 0 && !['open', 'happy', 'decidida', 'timida', 'birra', 'confusa', 'surpresa', 'susto'].includes(this.id), k = [this.id, Math.round(this.u * 12), Math.round(this.b * 5), anda ? this.t * 24 | 0 : 0].join(); if (k === this.ult) return; this.ult = k;
    pinta(this.map.image.getContext('2d'), PX, { ...L, tp: h.tp }, this.id, this.t, macio(this.u), macio(this.b)); this.map.needsUpdate = true;
  }
  solta() { this.map?.dispose(); this.m?.dispose(); }
}
