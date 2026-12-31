// Os 10 conjuntos do Yoka Studio vestidos no herói do jogo. Desenho, cores e balanço são os de lá.
// Aqui muda o encaixe: quatro peças (elmo, peito, luvas, botas), qualquer classe e corpo, tudo numa malha só.
// Só enfeite: os atributos moram em conjuntos.js.
import * as T from 'three';
import { Capa } from './pele.js'; import { oficinaU } from './malhauna.js'; import { KitP } from './kitleve.js'; import { PELE } from './chars.js'; import { uniforme } from './kaiaroupa.js'; import { corda, selo } from './kaiacorpo.js';
export const conjuntos=[
 ['Guerreiro • Leão de Aço','223359','acbed4','ffce70','418fff',1],
 ['Maga • Torre Astral','291751','6731ac','ffca75','74ffff',9],
 ['Faroeste • Estrela do Oeste','4b2223','bd673a','ffce76','49d9c1',5],
 ['Alma Penada • Vigília','132339','266480','9aeedb','54ffe6',7],
 ['Ronin • Pinheiro Negro','151626','7f1932','dbac56','ff6950',0],
 ['Kaia • Comando Escarlate','17142a','b31231','ffcd72','25bd8d',8],
 ['Vulcânico • Forja Partida','271932','681d2a','bf7846','ff670f',3],
 ['Fadas • Rosa Silvestre','1e4952','3b936f','ffe3aa','ff8db6',2],
 ['Selvagem • Clã do Marfim','37263e','995134','ffe1ad','51d4e2',6],
 ['Dunas • Sacerdotisa do Sol','0c2546','127784','ffcd72','69ffe1',4]
].map(([n,a,c,g,l,kat],i)=>({n,i,c:'traje',k:'traje-'+(i+10),kat,pal:[a,c,g,l].map(v=>'#'+v)}))
const LUGAR = { 1: 'elmo', 2: 'peito', 3: 'botas', 5: 'luvas' };
export const ehTraje = sk => /^t\d$/.test(sk || '');
// O que o herói veste, a partir das peças que chegam pela rede: {elmo: 3, peito: 3, ...} ou nulo
export function leTraje(Q) { const o = {}; let n = 0; for (const k in LUGAR) if (Q[k] && ehTraje(Q[k][3])) { o[LUGAR[k]] = +Q[k][3][1]; n++; } return n ? o : null; }
export const palTraje = i => { const [a, c, G] = conjuntos[i].pal; return { sombra: a, anil: a, cereja: c, carmim: a, vivo: c, ouro: G, marfim: G }; };
const NUA = /^(Braço|Munhequeira|Luva de)/, PERNA = /^(Short • perna|Panturrilha|Tênis)/;
export class Traje {
  // lombar só existe na Dread Knight, que já traz a roupa de baixo no corpo dela
  constructor(hero, quem, lombar) {
    const J = hero.J, fem = hero.look.g, propria = !!lombar, W = fem || propria ? null : [1.22, 1, 1.14], F = oficinaU(['traje', JSON.stringify(quem), fem ? 1 : 0, propria ? 'k' : hero.look.sk].join()), juntas = new Set(Object.values(J)), some = [];
    this.quem = quem; this.partes = []; this.postos = []; this.t = Math.random() * 9; lombar = lombar || J.hip; if (W) { F.escala(J.chest, ...W); F.escala(J.hip, ...W); } F.larg = P => W && (P === J.chest || P === J.hip) ? W : [1, 1, 1];
    if (!propria) {
      if (quem.peito === 5) { if (hero.pano) hero.pano.dispose(), hero.pano.mesh.removeFromParent(); hero.pano = new Capa(J.chest, .66, .74, '#df1231', '#86122c', false); hero.cape = hero.pano.mesh; }
      for (const o of hero.pele) if (quem.peito != null && /^(tronco|braco)/.test(o.peca) || quem.botas != null && /^perna/.test(o.peca)) some.push(o);
      if (quem.peito != null) { if (hero.pano && quem.peito !== 5) some.push(hero.pano.mesh); for (const w of hero.wings || []) some.push(w); for (const o of J.chest.children) if (!juntas.has(o) && o.type === 'Mesh' && !(hero.pano && o === hero.pano.mesh)) some.push(o); }
      const veste = (i, quais) => uniforme(J, lombar, (pai, nome, fn) => { if (quais(nome)) F.kit(pai, () => { const k = new KitP(); fn(k); return k.geo(); }); }, corda, selo, { ...palTraje(i), pele: PELE[hero.look.sk] || PELE[0] });
      if (quem.peito != null) veste(quem.peito, n => !PERNA.test(n)); if (quem.botas != null) veste(quem.botas, n => PERNA.test(n));
    }
    // cada conjunto presente esculpe só as peças que estão vestidas
    for (const i of new Set(Object.values(quem))) esculpe(conjuntos[i], F, { J, lombar, partes: this.partes, postos: this.postos }, Object.fromEntries(Object.keys(quem).map(k => [k, quem[k] === i])));
    this.M = F.fim(hero.g); this.some = some; this.esconde();
  }
  esconde() { for (const o of this.some) o.visible = false; }
  tick(dt, mov) {
    const t = this.t += dt; this.esconde();
    for (let j = 0; j < this.partes.length; j++) { const { q, s, y } = this.partes[j], u = t * 3.3 + j * .569; q.rotation.x = .052 * Math.sin(u) + mov * (.273 + .127 * Math.cos(4 * u)); q.rotation.z = .084 * Math.sin(u) * s; if (q.name === 'Fogo-fátuo') { q.position.y = y + .122 * Math.sin(u); q.rotation.y = u; } if (q.name === 'Asa de flor') q.rotation.y = s * (.27 + .251 * Math.sin(t * 5.4)); }
  }
  solta() { this.M.solta(); for (const q of this.postos) q.removeFromParent(); }
}
function esculpe(it,F,{J,lombar,partes,postos},quer){
 const {i,pal:[a,c,G,l]}=it,L='!'+l,K='#120f25',I='#fff1d4'
  const {sin,cos,PI}=Math,tau=2*PI
  const {oval:o,anel:r,gema:m,bloco:b,ponta:p,haste:h,folha:f}=F
  const H=new T.Group(),C=J.chest,Q=J.hip
  H.name='Chapelaria';if(quer.elmo){J.head.add(H);postos.push(H);if(lombar!==J.hip){H.scale.setScalar(1.055);H.position.y=.008}} // o cabelo da Dread é mais alto
  const par=fn=>[-1,1].forEach(fn)
  const anel=(P,col,y,d,esp=.009)=>r(P,col,0,y,0,d,esp,PI/2)
  function elo(P,x,y,z,s,nome){
   const q=new T.Group();q.name=nome;const e=F.larg(P);q.position.set(x*e[0],y,z*e[2]);if(F.dono?F.dono(P):F.tem()){P.add(q);postos.push(q);partes.push({q,s,y})}else q.fora=1;return q
  }
  function joia(P,x,y,z,d,col=L){
   m(P,G,x,y,z,d,d*1.23,d*.43);m(P,col,x,y,z+.26*d,d*.67,d*.92,.34*d)
  }
  function placa(P,col,y0,y1,d0,d1,z=1){
   h(P,col,[[0,y0,0,d0,d0*z],[0,y1,0,d1,d1*z]],16)
  }
  function sol(P,x,y,z,d,n=10){
   o(P,a,x,y,z,d,d,.022);r(P,G,x,y,z+.016,d,.008)
   for(let k=0;k<n;k++){let u=tau*k/n;m(P,G,x+.69*d*sin(u),y+.69*d*cos(u),z+.026,d*.16,d*.37,.01,-u)}
   joia(P,x,y,z+.031,d*.437)
  }
  function flor(P,x,y,z,d){
   for(let k=0;k<6;k++)o(P,k%2?l:I,x+d*.63*sin(k*PI/3),y+d*.63*cos(k*PI/3),z,.377*d,.639*d,.266*d,-k*PI/3)
   o(P,G,x,y,z+.16*d,d*.379)
  }
  function pluma(P,s,x,y,z,col,d){
   h(P,col,[[x,y,z,.015],[x+s*.29*d,y+.361*d,z,.146*d,.037],[x+s*.643*d,y+.783*d,z-.242*d,.103*d,.029],[x+s*d,y+d,z-.523*d,.001]],8,true)
   p(P,G,[x,y,z+.055],[x+s*.638*d,y+.789*d,z-.241*d],.009,.002)
  }
  function chifre(P,s,x,y,z,col,d){
   h(P,col,[[x,y,z,.24*d],[x+s*.54*d,y+.12*d,z+.04,.195*d],[x+s*.79*d,y+.531*d,z,.139*d],[x+s*.72*d,y+d,z-.04,.001]],9)
   r(P,G,x+s*.211*d,y+.061*d,z+.018,d*.236,.013,0,1.57)
  }
  const pesado=[0,4,6,8].includes(i),longo=[1,3,7,9].includes(i)
  // Roupa completa em camadas independentes sobre o uniforme de treino.
  F.so(quer.peito)
  h(C,i===0?c:a,[[0,.074,0,.182,.151],[0,.156,0,.169,.15],[0,.261,0,.197,.17],[0,.332,0,.215,.162],[0,.387,0,.149,.118],[0,.408,0,.121,.11]],20)
  placa(lombar,a,.014,.154,.182,.173,.883)
  placa(Q,i===5?K:c,.018,.097,.21,.195,.851)
  for(const y of [.02,.088])placa(Q,G,y,y+.011,.212-y*.15,.213-y*.15,.863)
  b(Q,G,0,.058,.178,.103,.061,.021);b(Q,a,0,.058,.19,.076,.046,.009)
  joia(Q,0,.058,.202,.022)
  for(let s of [-1,1]){
   const k=s<0?'R':'L',u=J['a'+k],v=J['f'+k],th=J['l'+k],sh=J['s'+k],boot=J['t'+k]
   placa(u,a,-.216,.003,.067,.092);o(u,c,0,-.013,0,.099,.095,.101)
   if(pesado){
    for(let j=0;j<3;j++){
     const d=.144-.013*j,y=.033-j*.056
     h(u,j%2?a:c,[[s*.043,y-.053,0,d,d],[s*.039,y,0,d*.913,d*.93],[s*.027,y+.041,0,d*.591,d*.641]],10,true)
     m(u,G,.047*s,y-.027,d,.04,.016,.013)
    }
    if(i===8||i===6)chifre(u,s,.123*s,.041,0,i===6?K:I,.147)
   }else{
    placa(u,i===5?a:c,-.113,-.042,.104,.093)
    anel(u,G,-.101,.103);anel(u,G,-.081,.101,.004)
   }
   F.so(quer.luvas)
   placa(v,i===2?c:a,-.191,.004,.064,longo?.095:.072)
   if(longo)placa(v,c,-.174,-.009,.127,.081)
   for(let j=0;j<(i===5?3:2);j++)anel(v,i===5?c:G,-.17+j*.031,longo?.124-j*.008:.068,.008)
   joia(v,0,-.083,longo?.109:.069,.029)
   F.so(quer.botas)
   placa(th,a,-.247,-.133,.082,.114);placa(sh,i===5?G:c,-.216,-.008,.076,.096)
   o(sh,a,0,-.02,.065,.082,.084,.043)
   if(i===5||i===0)sol(sh,0,-.026,.103,.058,12)
   else joia(sh,0,-.021,.099,.058)
   for(let j=0;j<3;j++)anel(sh,i===5?'#b87e38':G,-.186+.041*j,.081+.004*j,.006)
   o(boot,i===5?G:a,0,.004,.043,.086,.061,.124)
   o(boot,G,0,-.006,.121,.076,.041,.054)
   F.so(quer.peito)
   if(i!==5){
    const aba=elo(th,0,.021,.011,s,'Tassets '+k)
    const y=longo?.326:i===2?.231:.177
    h(aba,i===9?I:c,[[s*.067,0,0,.067,.125],[s*.097,-y*.488,.004,.071,.145],[s*.123,-y,0,.083,.155]],9,true)
    for(let j=1;j<=(i===4?4:2);j++)b(aba,G,s*(.069+j*.012),-.046*j,.148,.104,.012,.014)
    if(i===7)flor(aba,s*.114,-.172,.164,.054)
   }
   if(longo||i===2||i===4){
    const q=elo(Q,s*.122,.073,-.117,s,'Cauda do casaco '+k),d=longo?.522:.362
    h(q,i===3?c:a,[[0,0,0,.098,.041],[s*.11,-d*.58,-.083,.157,.039],[s*.143,-d*.92,-.116,.18,.048],[s*.218,-d,-.131,.01]],10)
    f(q,G,0,0,-.069,s*.143,-d,-.153,.016,-.026)
   }
   for(let j=0;j<3;j++)o(C,G,s*.079,.146+j*.065,.151,.013)
  }
  placa(C,c,.351,.414,.205,.142,.829)
  par(s=>p(C,G,[.191*s,.357,.069],[0,.268,.19],.014,.011))
  let animo=null
  F.dono=P=>{while(P&&P!==H)P=P.parent;return P===H?quer.elmo:quer.peito}
  switch(i){
   case 0:
    placa(H,c,.531,.712,.477,.421);o(H,c,0,.693,0,.427,.238,.411)
    anel(H,G,.542,.474,.017)
    par(s=>{for(let j=0;j<3;j++)pluma(H,s,s*.388,.549-.036*j,.205,c,.246-j*.035)
     b(H,a,.412*s,.455,.127,.089,.218,.224,-s*.21)
     for(let j=0;j<3;j++)b(H,G,s*.404,.438-j*.036,.247,.092,.01,.018)})
    for(let j=0;j<10;j++)f(H,j%2?a:'#3871e5',0,.802,.218-j*.052,0,.342-j*.017,-.187,.068)
    sol(H,0,.641,.463,.079);sol(C,0,.264,.173,.071);break
   case 1:
    placa(H,a,.57,.607,.673,.658);anel(H,G,.591,.664,.013)
    h(H,c,[[0,.587,0,.452],[0,.777,0,.389],[.052,.974,-.03,.241],[.227,1.149,-.106,.122],[.441,1.16,-.139,.006]],18)
    placa(H,a,.619,.706,.458,.427);anel(H,G,.635,.451)
    sol(H,0,.692,.437,.103,6);joia(C,0,.262,.174,.071)
    animo=elo(H,.44,1.152,-.135,1,'Estrela');joia(animo,0,-.098,0,.06);r(animo,G,0,-.101,0,.077,.005)
    for(let k=0;k<12;k++)joia(H,.531*sin(k*PI/6),.612,.53*cos(k*PI/6),.02)
    break
   case 2:
    placa(H,c,.58,.614,.622,.644);anel(H,a,.606,.634,.016)
    h(H,c,[[0,.611,0,.474],[0,.768,0,.434],[0,.875,0,.391],[0,.911,0,.344],[0,.861,0,.296]],24)
    placa(H,a,.628,.711,.478,.454)
    for(let k=-4;k<=4;k++)o(H,G,.466*sin(.254*k),.671,.466*cos(.254*k),.017)
    par(s=>o(H,c,s*.549,.658,0,.112,.046,.347,.498*s))
    for(let k=0;k<5;k++){let u=k*tau/5;m(H,G,.046*sin(u),.68+.046*cos(u),.489,.037,.071,.016,-u)}
    h(C,'#b32925',[[0,.403,0,.173,.161],[0,.354,.018,.222,.185],[.012,.211,.196,.012]])
    for(let k=0;k<6;k++)p(C,G,[-.173+k*.051,.14+k*.027,.157],[-.161+k*.051,.187+k*.027,.18],.016,.014)
    par(s=>b(Q,a,s*.198,-.02,.12,.089,.143,.089,-s*.29));break
   case 3:
    h(H,a,[[0,.494,-.052,.491,.466],[0,.711,-.052,.46,.44],[0,.936,-.134,.275,.269],[0,1.012,-.336,.015]],20)
    par(s=>{h(H,c,[[s*.416,.585,.113,.105],[s*.441,.207,.134,.094],[s*.532,-.193,-.047,.006]])
     f(H,L,s*.378,.531,.221,s*.142,-.631,-.21,.028)
     const u=elo(C,s*.554,.306,-.167,s,'Fogo-fátuo')
     o(u,l,0,0,0,.065,.081,.066);f(u,L,0,-.033,0,s*.087,.262,0,.072)
     for(let j=0;j<3;j++)f(C,j%2?c:a,s*.098,.371,-.099,s*(.427-.042*j),-.479-j*.13,-.266,.116)})
    joia(H,0,.621,.408,.084);r(C,L,0,.247,.183,.057,.011);break
   case 4:
    h(H,'#9f6133',[[0,.575,0,.675],[0,.617,0,.67],[0,.826,0,.281],[0,.921,0,.089]],32,true)
    for(let k=0;k<36;k++)p(H,G,[0,.954,0],[.667*sin(k*tau/36),.62,.667*cos(k*tau/36)],.003,.006,5)
    anel(H,K,.598,.67,.021);anel(H,c,.758,.42,.019)
    par(s=>{const u=elo(H,s*.418,.579,.217,s,'Cordão');p(u,c,[0,0,0],[.071*s,-.414,0],.014,.009);joia(u,s*.071,-.398,0,.032)})
    for(let k=0;k<5;k++)b(C,k%2?c:a,0,.121+.045*k,.16,.284,.039,.044)
    break
   case 5:
    h(H,a,[[0,.529,0,.469],[0,.616,0,.475],[0,.804,0,.548],[0,.843,0,.521],[0,.862,0,.292]],32)
    placa(H,c,.536,.607,.478,.482)
    o(H,c,0,.539,.278,.401,.022,.29,0,.123);anel(H,G,.538,.476,.009)
    anel(H,c,.815,.543,.008);sol(H,0,.623,.493,.062)
    par(s=>{
     h(C,c,[[s*.016,.352,.03,.081],[s*.171,.482,-.01,.111],[s*.286,.537,-.036,.01]],6,true)
     for(let k=0;k<6;k++)r(C,G,s*(.028+k*.036),.291+k*k*.003,.183-.003*k*k,.021,.005,0,k%2?.841:0)
     for(let k=0;k<2;k++)p(C,l,[0,.305,.199],[s*.047,.133+.046*k,.212],.009,.007)
    });sol(C,0,.305,.209,.045)
    break
   case 6:
    o(H,K,0,.628,-.023,.478,.274,.491)
    par(s=>{chifre(H,s,s*.343,.593,.112,a,.431)
     for(let k=0;k<4;k++){const x=s*(.061+k*.103)
      m(H,k%2?c:a,x,.681-.021*k,.479-.013*k*k,.104,.284-.019*k,.068,-s*.124*k)
      m(H,L,x,.651,.535-.013*k*k,.014,.149,.012,-s*.124*k)}
     for(let j=0;j<4;j++)m(C,j%2?c:K,s*(.21+.083*j),.351-j*.055,-.147,.113,.256,.108,-s*.521)})
    joia(C,0,.214,.177,.087);break
   case 7:
    for(let k=-4;k<=4;k++){const x=.439*sin(k*.397),z=.421*cos(k*.397);flor(H,x,.614+.057*cos(k),z,.107-.008*Math.abs(k))}
    par(s=>{pluma(H,s,s*.307,.684,.244,c,.227)
     for(let j=0;j<4;j++){
      const u=elo(C,s*.112,.264,-.139,s,'Asa de flor')
      f(u,j%2?c:l,0,0,0,s*(.629-.067*j),.389-.254*j,-.212,.127)
      f(u,I,0,0,0,s*(.534-.067*j),.338-.211*j,-.167,.039)
     }})
    flor(C,0,.303,.201,.079);break
   case 8:
    o(H,c,0,.692,-.075,.474,.227,.466)
    par(s=>{chifre(H,s,s*.368,.647,.019,I,.296);o(H,a,.261*s,.74,.316,.097,.065,.038,.37*s)
     m(H,L,.262*s,.736,.35,.048,.023,.013,.37*s)
     for(let j=0;j<4;j++)f(H,j%2?a:c,s*.381,.636,.213,s*.158,-.269-.089*j,-.069*j,.093)
     for(let j=0;j<4;j++)p(C,I,[s*(.029+.053*j),.346,.175-j*.02],[s*(.047+.071*j),.152+.03*j,.215-j*.019],.039)})
    o(H,I,0,.65,.419,.206,.097,.098);o(H,K,0,.661,.51,.074,.043,.031);break
   case 9:
    placa(H,a,.552,.669,.476,.459);anel(H,G,.561,.476,.019);anel(H,G,.673,.457)
    par(s=>{for(let k=0;k<9;k++)p(H,k%2?G:c,[.419*s,.641-.077*k,.175],[.438*s,.566-.077*k,.194],.117,.102)
     for(let k=0;k<4;k++)pluma(H,s,s*.324,.597+.048*k,.164,k%2?c:G,.328-.033*k)})
    sol(H,0,.762,.407,.148,14)
    for(let k=0;k<3;k++)o(C,k%2?c:G,0,.337+k*.026,.065,.205+.019*k,.049,.159)
    joia(C,0,.268,.227,.056);break
  }
  F.dono=null
}
