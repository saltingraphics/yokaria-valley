// Corpo da Dread Knight: a Kaia • Guarda da Camélia, copiada do Yoka Studio (30/12/2026). O original de lá não muda.
import * as T from 'three'
import {PELE} from './chars.js'

const {sin,cos,PI}=Math
const aro=[PI/2,0,0]

// Painéis de tecido sobre seções elípticas. A faixa lateral acompanha a
// abertura da barra do short e a rotação independente de cada coxa.
function painel(k,linhas,cor,centro=0,largo=PI,esp=0){
 const pos=[],idx=[],n=Math.ceil(32*largo/PI)+2
 for(let i=0;i<linhas.length;i++){
  const [y,rx,rz,a=0]=linhas[i]
  for(let j=0;j<=n;j++){
   const t=centro+a+(2*j/n-1)*largo
   pos.push((rx+esp)*sin(t),y,(rz+esp)*cos(t))
   if(j&&i){
    const p=pos.length/3-1
    idx.push(p-n-2,p-n-1,p,p-n-2,p,p-1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
 k.add(g,cor)
}
export function uniforme(J,lombar,add,corda,selo,paleta={}){
 const {sombra='#181528',anil='#36344e',cereja='#cf133a',carmim='#831134',vivo='#ff4150',
  ouro='#f6bb56',marfim='#fff2dc',pele=PELE[0]}=paleta
 add(lombar,'Faixa elástica',k=>{
  painel(k,[[.015,.161,.133],[.12,.147,.129],[.191,.154,.134]],[sombra,anil])
 })
 add(J.chest,'Top de treino • Camélia',k=>{
  const forma=[[.086,.156,.137],[.144,.155,.136],[.237,.171,.148],[.306,.191,.15],[.343,.197,.137],[.389,.14,.108],[.405,.094,.092]]
  painel(k,forma,[carmim,vivo])
  painel(k,[[.082,.159,.14],[.12,.159,.141]],sombra)
  painel(k,[[.111,.16,.142],[.118,.16,.142]],ouro)
  k.cyl(.085,.092,.082,pele,[0,.432,0])
  k.cyl(.099,.105,.032,sombra,[0,.409,0])
  k.tor(.100,.006,ouro,[0,.419,0],aro)
  for(const s of [-1,1]){
   painel(k,forma.map(([y,x,z],i)=>[y,x,z,s*(i<4?i*.064:.13)]),[sombra,anil],s*1.49,.54,.002)
   const caminho=forma.map(([y,x,z],i)=>{
    const t=.93+(i<4?i*.064:.13)
    return [s*(x+.003)*sin(t),y,(z+.003)*cos(t)]
   })
   corda(k,caminho,.0055,marfim)
   corda(k,[[s*.174,.346,.061],[s*.127,.316,.115],[s*.061,.277,.142],[0,.254,.152]],.014,sombra)
   corda(k,[[s*.174,.353,.061],[s*.127,.324,.115],[s*.061,.285,.143],[0,.264,.152]],.004,ouro)
   k.ball(.066,cereja,[s*.166,.341,0],[.91,.9,1.52])
  }
  corda(k,[[0,.123,.137],[0,.258,.15],[0,.337,.14],[0,.402,.095]],.0055,carmim)
  selo(k,0,.275,.145,.037)
 })
 add(J.hip,'Short • cós e cordão',k=>{
  painel(k,[[-.085,.161,.11],[-.046,.192,.139],[.026,.187,.148],[.075,.164,.14],[.099,.16,.138]],[sombra,anil])
  painel(k,[[.048,.181,.149],[.073,.169,.148],[.084,.166,.144]],sombra)
  painel(k,[[.069,.174,.15],[.078,.17,.15]],cereja)
  for(const s of [-1,1]){
   corda(k,[[0,.066,.152],[s*.045,.076,.148],[s*.047,.05,.153],[0,.066,.157]],.006,marfim)
   corda(k,[[0,.068,.153],[s*.014,.043,.154],[s*.022,.008+s*.012,.156]],.005,marfim)
   k.ball(.008,ouro,[s*.022,.008+s*.012,.156])
  }
 })
 for(const n of ['R','L']){
  const s=n==='R'?-1:1
  add(J['a'+n],'Braço • treino',k=>{
   k.ball(.078,pele,[0,-.022,0],[1,1.09,1.06])
   k.lathe([[.051,-.216],[.056,-.16],[.069,-.086],[.072,-.018]],pele)
   k.cyl(.073,.069,.039,[sombra,anil],[0,-.103,0])
   k.cyl(.074,.073,.008,cereja,[0,-.094,0])
  })
  add(J['f'+n],'Munhequeira',k=>{
   k.ball(.054,pele)
   k.lathe([[.039,-.199],[.049,-.124],[.058,-.057],[.053,.012]],pele)
   k.lathe([[.056,-.197],[.058,-.155],[.064,-.104],[.061,-.086]],[sombra,anil])
   for(const y of [-.16,-.124])k.cyl(.063,.063,.016,cereja,[0,y,0],[0,0,s*.11])
   k.gem(.016,ouro,[s*.065,-.145,0],[.6,1.4,1])
  })
  add(J['h'+n],'Luva de esgrima',k=>{
   k.ball(.056,sombra,[0,-.017,0],[.92,1.23,1.01])
   for(let i=0;i<4;i++){
    const z=.038-i*.025
    k.ball(.016,anil,[s*.011,-.061,z],[1.38,1.68,1],[-.12,0,-s*.23],8)
    k.ball(.014,sombra,[-s*.009,-.078,z],[1.68,1,.98],undefined,8)
   }
   k.ball(.022,anil,[-s*.042,-.029,.032],[1,1.55,1],[.17,0,s*.38])
   k.gem(.028,cereja,[s*.049,-.028,0],[.39,1.05,1])
  })
  add(J['l'+n],'Short • perna '+n,k=>{
   k.ball(.084,pele,[0,-.179,0],[.94,1.4,.97])
   const perna=[[-.164,.095,.099],[-.158,.108,.113],[-.108,.114,.114],[-.041,.11,.121],[.014,.097,.115],[.047,.077,.098]]
   painel(k,perna,[sombra,anil])
   painel(k,perna,[carmim,cereja],s*1.49,.349,.002)
   painel(k,perna,marfim,s*1.07,.052,.003)
   painel(k,[[-.165,.098,.105],[-.157,.11,.115],[-.145,.111,.116]],cereja)
   painel(k,[[-.147,.111,.117],[-.141,.112,.118]],ouro)
   k.ball(.105,anil,[0,-.009,0],[.989,.71,1.06])
  })
  add(J['s'+n],'Panturrilha e meia',k=>{
   k.ball(.067,pele,[0,-.007,0])
   k.lathe([[.048,-.21],[.054,-.139],[.069,-.074],[.067,-.008]],pele)
   k.cyl(.069,.055,.107,marfim,[0,-.147,0])
   k.cyl(.071,.071,.015,cereja,[0,-.1,0])
   k.cyl(.068,.069,.008,sombra,[0,-.121,0])
  })
  add(J['t'+n],'Tênis • Camélia',k=>{
   const forma=[[-.044,-.060],[.044,-.060],[.064,-.043],[.071,.016],[.076,.094],[.068,.128],[.048,.145],[-.048,.145],[-.068,.128],[-.076,.094],[-.071,.016],[-.064,-.043]]
   k.ext(forma,.018,sombra,[0,-.053,0],[PI/2,0,0],1,.002)
   k.ext(forma,.018,marfim,[0,-.032,0],[PI/2,0,0],1,.004)
   k.ball(.075,[carmim,vivo],[0,-.01,.04],[1.01,.675,1.476])
   k.ball(.075,[sombra,anil],[0,.008,.003],[1,.795,1.04])
   k.tor(.062,.011,sombra,[0,.042,0],aro)
   for(let i=0;i<3;i++)corda(k,[[-.033,.045-i*.006,.05+i*.016],[0,.052-i*.006,.05+i*.016],[.033,.045-i*.006,.05+i*.016]],.0045,marfim)
   corda(k,[[s*.06,.019,-.036],[s*.074,-.005,.03],[s*.066,.008,.088]],.008,ouro)
  })
 }
}
