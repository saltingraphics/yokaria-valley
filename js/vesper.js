// Vésper, Senhor do Tempo: modelo e movimentos criados na oficina do Estúdio (estudio/vesper.js), com passos no lugar para o jogo.
import * as T from 'three';
import {Kit,mesh,TM} from './mats.js'
const {sin:S,cos:C,PI}=Math,tau=2*PI,V=T.Vector3
const ouro=['#9f4e24','#ffda79'],aco=['#131125','#565166'],cobre=['#59252a','#cb6939'],vinho=['#250e26','#882037'],luz='#ffde80',azul='#6cffff',eixo=[PI/2,0,0]
export function no(p,x=0,y=0,z=0,n){
 const q=n?new T.Bone():new T.Group();q.name=n||'';p.add(q);q.position.set(x,y,z);return q
}
export function faz(p,f,lit=false){
 const k=new Kit(1);f(k)
 const m=lit?new T.Mesh(k.geo(),new T.MeshBasicMaterial({vertexColors:true})):mesh(k.geo(),TM.base)
 m.userData.local=lit;p.add(m);return m
}
export function vesper(){
 const corpo=new T.Group(),mundo=new T.Group(),g=no(corpo),torso=no(g,0,2.48,0,'Coluna'),cab=no(torso,0,1.57,.164,'Elmo'),costas=no(torso,0,.79,-.72)
 const rodas=[],dedos=[],panos=[]
 function gira(p,w){rodas.push([p,w]);return p}
 function roda(p,x,y,z,r,w,n=16,c=ouro){
   const q=gira(no(p,x,y,z),w);q.scale.setScalar(r)
   faz(q,k=>{
     k.add(new T.CylinderGeometry(.23,.23,.21,12),c,[0,0,0],eixo)
     k.tor(.77,.115,c,[0,0,0],undefined,n)
     k.tor(.67,.036,cobre,[0,0,.046],undefined,n)
     for(let i=0;i<n;i++){
       const a=i*tau/n
       k.add(new T.BoxGeometry(2.96/n,.22,.154),c,[.885*S(a),.885*C(a),0],[0,0,-a])
       if(i%2===0)k.add(new T.BoxGeometry(.107,.59,.105),c,[.44*S(a),.44*C(a),0],[0,0,-a])
     }
     k.gem(.115,luz,[0,0,.1])
   })
   return q
 }
 const cv=document.createElement('canvas');cv.width=cv.height=512
 const ctx=cv.getContext('2d');ctx.translate(256,256)
 const grad=ctx.createRadialGradient(0,0,68,0,0,252);grad.addColorStop(0,'#542433');grad.addColorStop(.54,'#ffda91');grad.addColorStop(.55,'#632d23');grad.addColorStop(.58,'#fff3cf');grad.addColorStop(1,'#dfa452')
 ctx.fillStyle=grad;ctx.fillRect(-256,-256,512,512);ctx.fillStyle='#351823';ctx.textAlign='center';ctx.font='bold 49px Georgia'
 for(const n of 'XII I II III IV V VI VII VIII IX X XI'.split(' ')){
   ctx.fillText(n,0,-168);for(let i=0;i<5;i++){ctx.fillRect(-2,-246,4,i?10:21);ctx.rotate(tau/60)}
 }
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 const face=new T.MeshBasicMaterial({map:tex})
 function relogio(p,x,y,z,r){
   const q=no(p,x,y,z);q.scale.setScalar(r)
   faz(q,k=>{k.cyl(1.12,1.17,.24,cobre,[0,0,-.14],eixo,40);k.tor(1.04,.076,ouro);k.tor(.55,.027,ouro)})
   q.add(new T.Mesh(new T.CircleGeometry(1,48),face))
   roda(q,0,0,.047,.48,.69,12,cobre)
   for(const [h,w,cor] of [[.72,-.31,aco],[.94,-1.57,aco],[1,-3.14,'#f32c26']]){
     faz(gira(no(q,0,0,.145+h*.08),w),k=>{k.gem(.5,cor,[0,h*.38,0],[h===1?.042:.147,h*1.27,.066]);k.ball(.067,ouro)})
   }
 }
 const pernas=[]
 for(const s of [-1,1]){
   roda(costas,s*1.24,.11,0,1.01,-.55,24)
   const pe=no(g,0,0,0,'Bota '+s),coxa=no(g,0,0,0,'Coxa '+s),canela=no(g,0,0,0,'Canela '+s)
   pernas.push({s,pe,coxa,canela})
   faz(pe,k=>{
     k.ball(.35,aco,[0,0,.17],[1,.68,1.69])
     k.box(.57,.081,.86,cobre,[0,-.191,.17],undefined,.036)
     for(let j=0;j<3;j++)k.tor(.286,.031,j===1?ouro:cobre,[0,-.064,.285+j*.097],undefined,14,PI)
   })
   faz(coxa,k=>{
     k.cyl(.265,.322,1.06,aco,[0,.5,0])
     k.ball(.301,cobre,[0,1,0])
     k.tor(.278,.037,ouro,[0,.68,0],eixo)
   })
   faz(canela,k=>{
     k.cyl(.214,.277,1.04,aco,[0,.5,0])
     for(const y of [.11,.66,.84])k.cyl(.285,.296,.075,ouro,[0,y,0])
     k.gem(.343,cobre,[0,.048,.239],[.87,1,.58])
     k.gem(.174,ouro,[0,.048,.408],[.78,1.18,.54])
   })
 }
 roda(costas,0,1.2,-.13,.93,.6,22,cobre)
 faz(gira(no(costas,0,.29,-.35),-.85),k=>{k.gem(1.4,ouro,[0,.68,0],[.098,1,.055]);k.tor(.296,.061,ouro)})
 faz(torso,k=>{
   k.ball(.85,aco,[0,.19,0],[1.03,1.16,.73])
   k.cyl(.73,.85,.34,aco,[0,-.54,0]);k.cyl(.864,.866,.05,ouro,[0,-.711,0]);k.gem(.18,ouro,[0,-.656,.84],[1,.89,.33])
   k.cyl(.82,.56,.49,vinho,[0,.962,-.36],[.31,0,0])
   for(const s of [-1,1]){
     k.box(.148,1.18,.12,ouro,[s*.67,.735,.314],[.01,0,-s*.41])
     for(let i=0;i<3;i++){
       const p=[s*(.963+i*.12),.964-i*.123,0]
       k.cyl(.24+i*.052,.51,.28,aco,p,[0,0,-s*.38])
       k.tor(.493,.038,ouro,[p[0],p[1]-.103,.003],[PI/2,0,-s*.38])
     }
   }
 })
 const inicio=rodas.length;relogio(torso,0,.206,.59,.748);const peito=rodas.slice(inicio+1)
 // Painéis com pregas, vivos dourados e pontas assimétricas.
 for(let i=-5;i<=5;i++){
   const q=no(torso,0,.54,-.18,'Manto '+i);q.rotation.y=i*.465;panos.push([q,i])
   faz(q,k=>{
     const h=2.44+.19*C(i*2.4)
     k.ext([[-.18,0],[.18,0],[.385,-h+.12],[.13,-h],[-.32,-h+.11]],.075,i%2?vinho:['#160f22','#631938'],[0,0,-.54],[.364,0,0])
     for(const s of [-1,1])k.cyl(.013,.028,h-.09,ouro,[s*.263,-h*.45,-1.058],[.364,0,s*.07],6)
     for(let j=0;j<4;j++)k.gem(.091,ouro,[0,-1.38-.233*j,-1.147-.09*j],[.67,1,.52])
   })
 }
 faz(cab,k=>{
   cab.scale.setScalar(1.11);k.ball(.487,aco,[0,0,0],[1,1.22,.95]);k.tor(.469,.044,ouro,[0,.116,0],eixo)
   k.gem(.35,ouro,[0,.018,.48],[.254,1.31,.277])
   for(const s of [-1,1]){
     k.ext([[.045,.04],[.432,.146],[.36,-.355],[.105,-.512],[.096,-.187],[.33,-.061]],.081,ouro,[0,0,.397],[0,s*.28,0],[s,1,1],.012)
     for(let i=0;i<3;i++)k.box(.029,.195,.05,aco,[s*(.128+.065*i),-.317+i*.026,.432-i*.019],[0,0,-s*.21])
   }
 })
 faz(cab,k=>{for(const s of [-1,1]){k.gem(.178,'#ff061e',[s*.214,-.063,.502],[1,.373,.388],[0,s*.27,s*.38]);k.ball(.036,'#ffed9b',[s*.202,-.071,.57])}},true)
 for(let i=-2;i<=2;i++)roda(cab,i*.258,.63-i*i*.075,.211-i*i*.064,i===0?.245:.182,i%2?1.33:-1,12,i%2?cobre:ouro)
 const garra=no(g,0,0,0,'Garra'),vara=no(g,0,0,0,'Cajado')
 faz(garra,k=>{k.ball(.282,aco,[0,0,0],[1.1,1,.74]);k.tor(.246,.045,ouro,[0,0,.133])})
 relogio(garra,0,0,.2,.19)
 for(let i=-2;i<=2;i++){
   const a=no(garra,i*.119,-.148,0,'Falange'),b=no(a,0,-.257,0,'Unha')
   dedos.push([a,b,i]);a.rotation.z=i*.241
   faz(a,k=>{k.cyl(.078,.054,.27,cobre,[0,-.132,0]);k.ball(.077,ouro,[0,-.25,0])})
   faz(b,k=>k.gem(.214,ouro,[0,-.127,0],[.315,1,.33]))
 }
 faz(vara,k=>{
   k.cyl(.08,.054,3.75,aco,[0,-.075,0])
   for(let i=0;i<32;i++)k.ball(.049,ouro,[.069*S(i*.65),i*.098-1.58,.069*C(i*.65)],[1,1.64,1])
   for(const y of [-1.78,-1.61,-.26,.26,1.23,1.49])k.cyl(.145,.126,.084,ouro,[0,y,0])
   k.ball(.211,cobre);for(let i=-1;i<=1;i++)k.box(.19,.099,.21,ouro,[0,i*.112,.167])
   k.tor(.512,.044,ouro,[0,1.92,0]);k.tor(.456,.027,cobre,[0,1.92,0],[.55,.36,0])
   k.gem(.294,ouro,[0,2.549,0],[.37,1,.37])
 })
 faz(vara,k=>k.gem(.354,azul,[0,1.92,0],[.62,1,.62]),true)
 for(const s of [-1,1])roda(vara,s*.436,1.68,0,.223,s*1.46,14)
 relogio(vara,0,1.377,.098,.236)

 const bracos=[-1,1].map(s=>{
   const a=no(g,0,0,0,'Braço'),b=no(g,0,0,0,'Antebraço')
   faz(a,k=>{k.cyl(.22,.293,1.07,vinho,[0,.5,0]);k.ball(.241,aco,[0,1,0])})
   faz(b,k=>{
     k.cyl(.194,.279,1,aco,[0,.49,0])
     for(const y of [.1,.21,.87])k.cyl(.272,.293,.073,ouro,[0,y,0])
     for(let i=0;i<8;i++)k.cyl(.044,.048,.61,cobre,[.23*S(i*PI/4),.54,.23*C(i*PI/4)],undefined,7)
   })
   return {s,a,b}
 })
 const dir=new V(),mid=new V(),bend=new V(),up=new V(0,1,0),start=new V()
 function ligar(m,a,b){
   dir.subVectors(b,a);m.position.copy(a);m.scale.y=dir.length();m.quaternion.setFromUnitVectors(up,dir.normalize())
 }
 const alvo=no(mundo),prisao=no(mundo),pulso=no(mundo),portal=no(mundo)
 for(let i=0;i<6;i++){
   const a=i*tau/6
   roda(prisao,1.13*S(a),.85+.29*S(2*a),1.13*C(a),.541,i%2?4:-4,16)
 }
 faz(alvo,k=>{
   k.tor(.94,.031,azul,[0,.063,0],eixo)
   for(let i=0;i<12;i++)k.gem(.149,azul,[.89*S(i*PI/6),.34,.89*C(i*PI/6)],[.21,1.95,.21])
 },true)
 function selo(q,cor){
   faz(q,k=>{
     k.tor(1,.008,cor,[0,.046,0],eixo,96);k.tor(.937,.004,cor,[0,.05,0],eixo,96)
     for(let i=0;i<60;i++){
       const a=i*tau/60;k.gem(.042,cor,[.917*S(a),.052,.917*C(a)],[.13,.13,i%5?.53:1.62],[0,a,0])
     }
   },true)
 }
 selo(portal,azul)
 const raio=no(mundo)
 faz(raio,k=>{k.cyl(.036,.109,1,azul,[0,.5,0]);for(let i=0;i<7;i++)k.gem(.31,luz,[.18*S(i*2),.54,.18*C(i*2)],[.103,1.43,.103])},true)
 // Mostrador projetado, em metros. A textura permanece fixa sob o ponteiro.
 const alcance=16,preparo=2.6,meia=2.4
 const plano=document.createElement('canvas');plano.width=plano.height=1536
 const tinta=plano.getContext('2d');tinta.translate(768,768)
 const fundo=tinta.createRadialGradient(0,0,0,0,0,756)
 ;[[0,'#200d42dd'],[.57,'#15133bba'],[.74,'#16507acc'],[.78,'#202145ee'],[1,'#090c2df0']].forEach(([v,c])=>fundo.addColorStop(v,c))
 tinta.fillStyle=fundo;tinta.beginPath();tinta.arc(0,0,756,0,tau);tinta.fill()
 tinta.shadowBlur=12;tinta.shadowColor='#00eaff'
 function circulo(r,c,w){
   tinta.beginPath();tinta.arc(0,0,r,0,tau);tinta.strokeStyle=c;tinta.lineWidth=w;tinta.stroke()
 }
 for(const r of [153,167,421,528,544,699,749])circulo(r,r===544||r===749?luz:azul,4)
 tinta.fillStyle='#fff0a2';tinta.font='bold 85px Georgia';tinta.textAlign='center'
 for(const n of 'XII I II III IV V VI VII VIII IX X XI'.split(' ')){
   tinta.fillText(n,0,-594)
   for(let i=0;i<5;i++){
     tinta.fillRect(-3,-747,6,i?23:44)
     tinta.rotate(tau/60)
   }
   tinta.beginPath();tinta.moveTo(-154,-393);tinta.lineTo(0,-529);tinta.lineTo(154,-393)
   tinta.strokeStyle='#5ae8ff99';tinta.stroke()
 }
 const mapa=new T.CanvasTexture(plano);mapa.colorSpace=T.SRGBColorSpace
 const disco=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:mapa,transparent:true,depthWrite:false}))
 disco.userData.local=true;disco.rotation.x=-PI/2;disco.position.y=.055;pulso.add(disco)
 const agulha=no(pulso,0,.093,0)
 faz(agulha,k=>{
   k.gem(.505,luz,[0,0,-.316],[.038,.008,1])
   k.gem(.144,'#ffffff',[0,0,-.764],[.32,.04,1])
   k.tor(.055,.011,azul,[0,0,.195],eixo)
   for(let i=1;i<15;i++){
     const a=i*.047;k.gem(.151,azul,[-.7*S(a),0,-.7*C(a)],[.051,.012,1-i/15],[0,a,0])
   }
 },true)
 const coro=no(mundo),relojes=[]
 for(let i=0;i<12;i++){
   const a=i*tau/12,q=no(coro,9.5*S(a),2,-9.5*C(a))
   q.rotation.x=-.98
   const placa=new T.Mesh(new T.CircleGeometry(1,40),face);q.add(placa)
   faz(q,k=>{
     k.tor(1,.056,luz);k.tor(1.15,.022,azul)
     for(let j=0;j<12;j++)k.gem(.118,luz,[1.14*S(j*PI/6),1.14*C(j*PI/6),0],[.52,1,.5],[0,0,-j*PI/6])
   },true)
   const h=no(q),m=no(q)
   faz(h,k=>k.gem(.44,'#351237',[0,.26,.079],[.23,1,.06]),true)
   faz(m,k=>{k.gem(.568,'#d80028',[0,.344,.143],[.077,1,.04]);k.ball(.085,luz,[0,0,.17])},true)
   relojes.push({q,h,m})
 }
 const poeira=no(mundo)
 faz(poeira,k=>{
   for(let i=0;i<138;i++){
     const a=i*2.4,d=.42+.57*Math.abs(S(37*i))
     k.gem(.015,i%3?azul:luz,[d*S(a),.04+.15*Math.abs(C(i)),d*C(a)],[.28,1+.78*S(i),.28])
   }
 },true)
 // A passada segue um arco. O pé de apoio conserva posição e rumo no mundo.
 const movimentos={andar:0,correr:0,esq:-1,dir:1,recuar:0}
 const quadril=new V(),joelho=new V(),vetor=new V(),frente=new V(),tornozelo=new V()
 function mover(ant){
   const corre=acao==='correr',anda=acao==='andar'||corre
   const lateral=movimentos[acao]||0,recuo=acao==='recuar',salta=lateral||recuo
   const r=400,passo=corre?.31:.54,apoio=corre?.37:.56
   const ang=(corre?1.288:.909)/r
   const ciclo=anda?pas/passo:0,a=0
   const f=(x,y)=>ease(u,x,y)
   const carga=salta?f(0,.17)-f(.17,.31):0
   const voo=salta?f(.173,.416)-f(.416,.565):0
   const pouso=salta?f(.43,.58)-f(.58,.93):0
   const sai=salta?f(.17,.59):0
   const retorno=salta?2*T.MathUtils.clamp((u-.98)/1.62,0,1):0
   const dx=lateral*2.36,dz=recuo?-2.61:0
   const passoVolta=salta?S(retorno*PI*3):0
   const eixoX=anda?.108*C(PI*(ciclo-apoio)):lateral*(-.154*carga+.17*pouso)
   const sobe=anda?(corre?.19:.087)*(.5-.5*C(tau*ciclo))-.10:voo*.224-.295*carga-.32*pouso+.056*Math.abs(passoVolta)
   const braco=anda?S(PI*(ciclo-apoio+.54)):0
      const impulso=voo+.6*pouso
   torso.position.x+=eixoX;torso.position.y+=sobe
   torso.rotation.x+=(anda?(corre?.249:.098):.19*carga+.13*pouso-.15*voo)
   torso.rotation.z+=-lateral*(.34*voo-.14*carga+.08*pouso)-eixoX*.46
   torso.rotation.y+=braco*.176+lateral*impulso*.44+.105*passoVolta
   cab.rotation.x-=(corre?.18:0)+.087*pouso
   cab.rotation.z+=.17*lateral*voo
   cab.rotation.y-=.12*braco+.23*lateral*impulso
   garra.position.z+=.53*braco+.64*impulso
   garra.position.y+=sobe+(corre?.48:0)+.27*impulso
   garra.position.x-=.37*voo
   vara.position.z-=.43*braco
   vara.position.y+=(anda?.24+.115*C(PI*ciclo):.257*impulso)
   vara.rotation.x+=(corre?.39:0)+.116*braco+impulso*.44
   vara.rotation.z+=lateral*.28*impulso
   for(const [q,i] of panos){
     const ar=anda?(corre?.39:.18)+.073*S(PI*ciclo-i*.34):0
     q.rotation.x+=ar*C(i*.465)+.13*(carga+pouso)+.18*voo
     q.rotation.z=.19*lateral*impulso*C(i*.465)+.044*braco
   }
   for(const {s,pe,coxa,canela} of pernas){
     let x=s*.56,z=0,h=0,inclina=0,giro=0
     if(anda){
       const b=(ciclo*.5+(s>0?.5:0))%1,progresso=T.MathUtils.clamp((b-apoio)/(1-apoio),0,1)
       const delta=ang*(apoio-2*b+2*ease(progresso,0,1))
       x=r+(s*.51-r)*C(delta);z=(r-s*.51)*S(delta);giro=delta
       const levanta=S(PI*progresso)
       h=levanta**2*(corre?.456:.236)
       inclina=levanta*(.3+.56*C(PI*progresso))
     }else if(salta){
       const lider=s===(lateral||1)
       const ida=lider?f(.144,.538):f(.209,.628)
       // Passos curtos de recuperação, sem cruzar as botas.
       const troca=lider?.27:0
       let volta=0,ergue=0
       for(let j=0;j<3;j++){
         const inicio=.98+troca+j*.54
         const v=f(inicio,inicio+.27)
         volta+=v/3
         ergue+=S(PI*v)
       }
       const dif=ida-volta-sai+.5*retorno
       x+=dx*dif;z+=dz*dif
       h=.37*S(PI*ida)+.17*ergue;inclina=h*(lider?-.31:.88)
     }
     pe.position.set(x,.24+h,z);pe.rotation.set(inclina,s*.19+giro,0,'YXZ')
     quadril.set(.423*s+eixoX,torso.position.y-.676,.043)
     tornozelo.copy(pe.position)
     vetor.subVectors(tornozelo,quadril);const d=vetor.length();vetor.normalize()
     frente.set(s*.218,0,1);frente.addScaledVector(vetor,-frente.dot(vetor)).normalize()
     joelho.lerpVectors(quadril,tornozelo,.5).addScaledVector(frente,Math.sqrt(Math.max(.012,.86**2-d*d*.25)))
     ligar(coxa,quadril,joelho);ligar(canela,joelho,tornozelo)
   }
 }

 let t=0,u=0,acao='',tempo=0,pas=0
 const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b),fase=(a,b,c,d)=>ease(u,a,b)*(1-ease(u,c,d))
 function tick(dt,k='',hora=0,vel=0,tonto=0,pressa=1){
   t+=dt;u=hora;acao=k||(vel>2.6?'correr':vel>.25?'andar':'')
   pas+=dt*vel/(acao==='correr'?4.15:1.68)
   const noite=acao==='noite',clock=acao==='clock',corte=acao==='corte',puxao=acao==='puxao'
   const mira=noite?fase(.1,1.61,8.3,9.1):clock?fase(.04,2.3,5,6.05):corte?fase(.13,.79,1.91,2.66):0
   const passo=acao==='passo',mao=acao==='mao',bate=acao==='bate',tres=(a,b,c,d)=>Math.max(fase(a,b,c,d),fase(a+.95,b+.95,c+.95,d+.95),fase(a+1.9,b+1.9,c+1.9,d+1.9)),golpe=passo?tres(.94,1.07,1.15,1.4):clock?fase(4.86,5.26,5.41,6.02):bate?fase(.58,.82,.98,1.62):0
   const alto=mao?fase(.1,1.3,6.5,7.2):passo?tres(.5,.8,.92,1.05):noite?fase(.58,2.3,8.24,9.1):puxao?fase(0,.88,.94,1.18):bate?fase(0,.52,.58,.82):clock?fase(2.6,4.84,4.85,5.26):0
   const peso=puxao?fase(.94,1.18,1.29,2.02):golpe
   tempo+=dt*pressa*(1+alto*2+mira)*(1-.85*tonto)
   for(const [q,w] of rodas)q.rotation.z=w*tempo
   if(noite)for(const [q] of peito)q.rotation.z-=tau*3*ease(u,0,meia)
   torso.position.set(.114*alto-.103*mira,2.48+.032*S(t*2)+.103*alto-.18*peso,.114*peso)
   torso.rotation.set(.043+.032*S(t*1.9)+.21*peso-.086*alto,.103*S(t*.97)+.351*mira-.28*alto,-.094*alto+.076*mira)
   cab.rotation.set(.039*S(t*1.5)-.12*alto+.074*peso,-torso.rotation.y+.084*S(t*.86),.055*C(t))
   for(const [q,i] of panos)q.rotation.x=.037*S(t*2.4+i*.72)+.11*alto+.083*mira+.04*C(t*4+i)
   garra.position.set(-1.52+.83*mira,1.99+.08*S(t*1.91)+1.07*mira-.36*golpe,.43+1.34*mira)
   garra.rotation.set(-.16-1.24*mira,.14+.12*C(t),-.19+.26*mira)
   for(const [a,b,i] of dedos){
     a.rotation.x=-.12-.16*S(2*t+i*.28)+mira*(i===0?.4:-.4)
     b.rotation.x=-.56+.15*C(2*t+i*.4)+mira*(i===0?.78:-.32)
   }
   garra.position.y-=.5*tonto;torso.rotation.x+=.34*tonto;torso.rotation.z+=.1*S(t*2.9)*tonto;cab.rotation.x+=.3*tonto;cab.rotation.z+=.16*S(t*3.3)*tonto
   vara.rotation.set(.06+.056*S(t)+.15*alto+.62*golpe,0,-.204+.054*S(t*1.6)+.204*peso)
   vara.position.set(1.79-.26*alto+.081*S(t),2.04+.04*S(t*2)+.945*alto,.58+.54*peso)
   if(puxao)vara.position.y=T.MathUtils.lerp(vara.position.y,1.95*C(vara.rotation.x)*C(vara.rotation.z),peso)
   mover(0)
   torso.updateMatrix()
   for(const {s,a,b} of bracos){
     const end=s<0?garra.position:vara.position
     start.set(s*1.01,.793,0).applyMatrix4(torso.matrix)
     dir.subVectors(end,start);const len=dir.length();dir.normalize()
     bend.set(s*.72,-1,-.71);bend.addScaledVector(dir,-bend.dot(dir)).normalize()
     mid.lerpVectors(start,end,.5).addScaledVector(bend,Math.sqrt(Math.max(.014,.92-len*len*.25)))
     ligar(a,start,mid);ligar(b,mid,end)
   }
 }
 function solta(){mapa.dispose();tex.dispose();face.dispose();for(const m of [corpo,mundo])m.traverse(o=>{o.geometry?.dispose();if(o.userData.local)o.material.dispose()})}
 for(const q of [raio,alvo,pulso,prisao,portal,coro,poeira])q.visible=false
 tick(0);return {corpo,mundo,tick,solta,raio,alvo,pulso,disco,agulha,prisao,portal,coro,relojes,poeira,rodas,roda,relogio,selo}
}
