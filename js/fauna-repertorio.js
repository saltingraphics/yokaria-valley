// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Preservar os quatro clipes iniciais para projetos antigos. Todas as fichas usam ID estável.
import * as T from 'three'
const {PI,sin,cos}=Math,tau=2*PI,{smoothstep:ss}=T.MathUtils
const fichas=new Map(`fagulha|Farejar fagulhas|sopro Chama de retorno|rasgo Mergulho rubro
escoria|Limar as tenazes|tesoura Metais em brasa|sismo Martelo de carapaça
pavio|Acender o pavio|lob Salto de pólvora|repique Reação em cadeia
lacraia|Raspar quitina|chicote Chibata de vidro|espiral Moinho de lascas
cauterio|Afiar o cutelo|machado Corte de execução|cruz Duplo cautério
fornalha|Uivar ao magma|bote Mordida sísmica|uivo Bafo de carvão
freira|Ler as cinzas|oracao Ofício da pira|eclipse Eclipse da cripta
ariete|Raspar o casco|pique Arranque de enxofre|sismo Casco da caldeira
fundidor|Testar o malho|machado Aço cadente|repique Três marteladas
vesuvia|Inflar o peito|rasgo Lâminas de asa|sopro Torrente de magma
cratera|Ventilar a crosta|sismo Deriva continental|coroa Colunas do fosso
abaddon|Saudar a corte|pique Lança infernal|eclipse Céu de escarlate
semente|Broto curioso|lob Fruto espinhoso|rodopio Hélice de folhas
libelula|Provar o vento|rasgo Implosão de orvalho|rajada Dardos prismáticos
agarico|Soltar esporos|pulso Sonâmbulo|lob Sementes de fungo
vespa|Limpar antenas|pique Veneno de rosa|espiral Furacão de mel
sino|Afinar os sinos|oracao Acorde da mata|pulso Murmúrio prateado
capuz|Contar amoras|cruz Facas de seiva|bote Furtivo da sebe
raiz|Tecer uma teia|tesoura Costura de musgo|coroa Prisão de cipós
musgo|Espreitar a presa|bote Emboscada da moita|chicote Cauda de urtiga
orquidea|Abrir a corola|chicote Cipó estrangulador|sopro Néctar ácido
cervo|Escutar a fonte|sismo Galope de espuma|uivo Canto da nascente
salice|Acordar o bosque|repique Troncos gêmeos|coroa Raiz ancestral
mariposa|Dobrar o casulo|oracao Pó de estrelas|eclipse Lua das pétalas
batedor|Armar a besta|rajada Trinca da muralha|lob Virote de sinal
pugil|Girar os ombros|gancho Ascensão do bronze|repique Sequência do ringue
rapina|Saudação de sala|pique Finta real|rasgo Talho de seda
pique|Prestar continência|gancho Guarda ascendente|pique Investida do sol
viuva|Cruzar as lâminas|cruz Navalhas do véu|espiral Turbilhão de aço
escudo|Firmar a guarda|sismo Rompe-fileiras|pulso Retaliação do escudo
juiza|Consultar o códice|oracao Véu de sentença|coroa Círculo da lei
artifice|Resfriar o cano|lob Granada de cerco|rajada Linha de fogo
gralha|Contemplar as asas|rodopio Ceifa negra|machado Foice do poente
coroa|Bater no peito|gancho Presa de ouro|cruz Brasão partido
sinoaco|Ajustar o badalo|pulso Dobre de aço|repique Jaula de sinos
estandarte|Erguer os pendões|machado Queda da coroa|sismo Última muralha
doninha|Farejar a trilha|rasgo Salto de osso|cruz Corrente de facas
feneco|Limpar a funda|lob Pomo de barro|rajada Tiros do mato
lebre|Erguer as orelhas|coice Coice crescente|gancho Punho da lebre
coruja|Virar a cabeça|uivo Grito de caça|eclipse Sol da meia-noite
lobo|Marcar a presa|machado Lua de aço|uivo Chamado da alcateia
puma|Inspecionar garras|bote Assalto dourado|tesoura Marca das garras
javali|Mostrar as presas|gancho Presa de baixo|pique Carga selvagem
iguana|Observar o brejo|chicote Varredura reptiliana|rodopio Hélice do pântano
alce|Erguer a galhada|oracao Frio do vale|coroa Cerco da nevasca
urso|Rugir na encosta|tesoura Patas de ferro|sismo Desaba penhasco
bufalo|Inclinar os chifres|machado Relâmpago fendido|pique Carga trovejante
mamute|Sacudir o marfim|uivo Trombeta do vale|repique Passos do ancião
escaravelho|Polir o casco|espiral Esfera solar|bote Chifre de âmbar
rato|Conferir provisões|lob Cabaça incendiária|coice Poeira dos pés
escorpiao|Preparar veneno|tesoura Pinças de ametista|chicote Estalo do ferrão
urubu|Arrumar penas|rasgo Voo de rapina|uivo Berro das dunas
naja|Hipnotizar a presa|chicote Laço de faiança|sopro Névoa venenosa
caravaneiro|Apertar o turbante|cruz Sabre duplo|coice Chute de sal
chacal|Julgar a alma|oracao Rito do chacal|eclipse Sombra da pirâmide
genio|Tecer uma miragem|espiral Coluna de vento|rajada Agulhas do siroco
dromedario|Procurar o oásis|coice Patada da caravana|pique Avanço da carga
basilisco|Abrir o capelo|sopro Sopro de quartzo|bote Presa da salina
verme|Provar a areia|bote Engole-dunas|pulso Tremor do abismo
obelisco|Ler os hieróglifos|coroa Sepulcro real|eclipse Disco do faraó`.split('\n').map((s,i)=>{
 const [id,nome,...ataques]=s.split('|')
 return [id,{nome,ataques,i}]
}))
// Cada linha segue a ordem das fichas de uma região. Pose, sentido, 
// elevação do punho dominante, flexão da cabeça e abertura das asas/cauda.
const sinais=[
 [0,1,0,.32,.53],[1,-1,.46,.18,0],[2,-1,.64,.21,.27],[3,1,0,.22,-.28],
 [4,-1,.53,.24,0],[5,1,0,-.28,.42],[1,-1,.49,.27,0],[7,1,0,.26,.29],
 [4,-1,.72,.16,0],[5,1,0,-.11,.79],[6,1,.36,-.29,0],[6,-1,.63,-.21,.12],
 [3,1,.61,.16,-.22],[7,-1,0,-.33,.48],[5,-1,.29,.26,0],[1,1,0,.44,-.71],
 [4,-1,.67,.07,.37],[1,-1,.67,.13,.63],[1,1,.6,-.08,0],[7,-1,0,.34,.46],
 [5,1,0,-.16,.67],[3,-1,0,-.09,.66],[6,1,.45,.12,0],[2,1,.37,-.07,-1.15],
 [1,-1,.84,.16,0],[4,1,.69,-.26,0],[4,-1,.87,.23,0],[2,-1,.86,-.21,0],
 [1,-1,.47,.09,0],[2,1,.28,.11,0],[1,-1,.86,.26,0],[3,-1,.71,.18,0],
 [3,1,.58,.33,.68],[2,-1,.66,-.19,0],[4,1,.39,.14,0],[6,-1,.75,.11,0],
 [7,1,.36,.33,-.32],[1,-1,.51,.31,.24],[3,1,.37,-.22,.19],[3,-1,.25,-.15,-.37],
 [0,-1,.67,.29,-.26],[1,-1,.87,.34,.28],[5,1,.56,-.21,.11],[7,-1,.27,-.09,.68],
 [0,1,.52,-.17,.28],[5,1,.16,-.34,.29],[7,-1,.65,.24,-.14],[3,-1,.16,-.12,0],
 [7,1,0,.22,.14],[4,1,.58,.27,-.07],[1,1,.54,-.15,.41],[3,-1,0,.47,.46],
 [3,-1,0,.11,.41],[6,1,.38,.28,0],[2,-1,.87,.24,-.07],[6,1,.67,.13,0],
 [3,1,0,-.28,.28],[0,-1,0,.08,.56],[7,1,0,.37,.31],[1,1,.63,.38,0]
]
export function variacoes(D){
 const {i,nome,ataques}=fichas.get(D.id)
 const clips=[{id:'vigia',nome,v:0,d:3.2,variante:sinais[i][0]}]
 for(const [j,frase] of ataques.entries()){
  const [tipo,...nome]=frase.split(' ')
  const d=Math.round((1.15+.055*Math.min(D.h,8)+.43*j+.031*(i%7))*60)/60
  clips.push({id:'especial'+j,ataque:true,nome:nome.join(' '),tipo,v:0,d,mao:i%2?-1:1,indice:i})
 }
 return clips
}
// Preparação, golpe, contração e retorno. Amplitudes em radianos e unidades do rig.
export function especial(D,A,c,t,a){
 const p=(i,j,k,l)=>ss(t,i,j)*(1-ss(t,k,l))
 const n=c.indice??0,s=c.mao||1
 const tempo=.038*sin(n*1.723),antec=p(0,.189+tempo,.238+tempo,.397),hit=p(.214+tempo,.388,.469,.736)
 const b=p(.444,.583,.64,.844),e=p(.621,.745,.805,1),tenso=p(.039,.22,.698,.997)
 const peso=1+sin(n*.797)*.104
 let giro=0,dobra=0,bra=0,abre=0,cot=0,punho=0,queixo=0,chute=0,curva=0,dupla=0
 a.peso=.54*antec+.28*b
 a.z=-.092*antec;a.pitch=-.097*antec
 switch(c.tipo){
  case 'gancho':
   a.peso+=.63*antec;a.z+=.409*hit;giro=-.751*antec+.855*hit
   bra=2.406*hit+.801*b;cot=.65*antec+.351*hit;abre=.54*antec;punho=.68*hit;break
  case 'cruz':
   a.x=.201*(b-hit);a.z+=.544*hit+.348*b;giro=-.68*antec+1.034*hit-.916*b
   bra=.59*antec+1.42*hit+1.034*b;abre=.925*antec-.54*hit+.823*b;punho=1.269*tenso;dupla=hit-b;break
  case 'machado':
   a.z+=.419*hit;a.pitch+=.402*hit;a.peso+=.427*hit
   giro=-.659*antec+.517*hit;bra=2.71*antec+.69*hit+1.222*b;cot=.578*antec;punho=.807*hit;break
  case 'coice':
   a.y=.155*hit;a.z+=.277*hit;chute=hit+e*.741;giro=.65*hit-.766*b+.611*e
   a.pitch=-.379*hit;abre=.749*tenso;bra=.557*b;break
  case 'pique':
   a.z+=.96*hit+.37*b;a.pitch+=.286*hit;a.yaw=.27*s*(antec-b)
   bra=1.47*hit;cot=.85*antec-.332*hit;punho=1.52*hit;queixo=.422*antec-.241*hit;curva=.47*hit;break
  case 'tesoura':
   a.z+=.556*hit;abre=1.082*antec-.756*hit+.65*b-.489*e
   bra=1.178*tenso;cot=.657*antec-.255*hit;queixo=.25*hit;giro=.37*(hit-e);break
  case 'repique':
   giro=.38*antec-.537*hit+.49*b-.43*e;dupla=hit-b+e;bra=1.802*antec+.852*(hit+b+e)
   a.peso=.432*(hit+b+e);a.pitch=.262*(hit+b+e);punho=.571*(hit+b+e);break
  case 'bote':case 'rasgo':
   a.y=(c.tipo==='bote'?.482:.74)*sin(PI*ss(t,.143,.651))
   a.z+=.98*hit+.573*b;a.peso+=.73*b
   a.pitch+=.399*hit-.206*antec;dobra=a.y;queixo=-.25*antec+.176*b
   giro=.894*(hit-b);bra=1.827*hit;abre=.704*antec-.328*b;curva=.217*hit;break
  case 'chicote':
   a.yaw=1.19*s*(hit-antec*.641);curva=.769*antec-.487*hit+.24*b
   giro=-.958*antec+.732*hit;queixo=.216*b;abre=.892*tenso;bra=.74*hit;break
  case 'sopro':case 'uivo':
   a.pitch=.277*hit-.167*antec;queixo=-.621*antec+(c.tipo==='uivo'?-.395:.184)*hit
   giro=.263*sin(PI*3*t)*tenso;curva=.262*hit;abre=.907*hit;bra=.817*tenso;break
  case 'sismo':
   a.peso=.372*antec+.923*hit;a.pitch=.289*hit;queixo=.238*hit
   a.y=.329*sin(PI*ss(t,.116,.417));dobra=a.y;bra=2.04*antec+.62*hit;punho=.58*hit;abre=.475*antec;break
  case 'oracao':case 'coroa':case 'eclipse':
   a.y=(A.ar?.35:.087)*tenso;abre=(c.tipo==='oracao'?.274:.931)*tenso
   queixo=-.326*tenso+.396*e;bra=2.292*tenso-.753*e;cot=.257*antec
   giro=.244*sin(tau*t)*tenso;curva=-.28*hit;break
  case 'rajada':case 'lob':
   giro=-.458*antec+.354*hit-.24*b;cot=.788*antec;bra=(c.tipo==='lob'?2.45:1.28)*antec+1.209*tenso-.408*(hit+b+e)
   a.z-=.165*(hit+b+e);queixo=-.24*antec+.168*b;break
  case 'espiral':case 'rodopio':
   a.yaw=s*tau*ss(t,.105,.814);abre=1.23*tenso;bra=.674*tenso;punho=1.48*tenso
   a.y=(c.tipo==='espiral'?.294:.102)*tenso;giro=-s*.509*antec;dobra=a.y;break
  case 'pulso':a.pitch=-.192*antec+.177*b;bra=1.735*tenso;abre=-.391*antec+.91*hit;queixo=-.37*hit;break
 }
 a.z*=peso
 return {giro,dobra,bra,abre,cot,punho,queixo,chute,curva,dupla,antec,hit,b,e,tenso}
}
export function atitude(D,A,c,t,rel,mix,ataque){
 const {head:H,ch:C,bracos,asas,boca}=A
 const {i}=fichas.get(D.id)
 const v=c.id==='vigia',fase=tau*(rel%1)
 const w=v?sin(fase*.5)**2:0
 const pa=sin(fase*2),olhar=sin(fase+.526)
 if(w){
  const armar=(h,f,g)=>bracos.forEach(({u,v,s})=>{
   u.rotateX(-h*w);u.rotateZ(g*w*s);v.rotateX(-f*w)
  })
  H.rotateZ(.141*w*olhar);H.rotateY(.337*pa*w);C.rotateY(-.132*w*olhar)
  switch(c.variante){
   case 0: H.rotateX(-.461*w);boca.rotation.x+=.405*w;armar(.452,.344,.32);break
   case 1: H.rotateX(.251*w);armar(.747,.351,-.39+.25*pa);break
   case 2: armar(.701,.632,-.214);H.rotateY(-.328*w);break
   case 3: H.rotateY(.739*w);C.rotateY(.32*w);armar(.311,.41,.092);break
   case 4: H.rotateX(.202*w);armar(.633,.241,-.273);C.rotateZ(.104*w);break
   case 5: H.rotateX(-.285*w);boca.rotation.x+=.572*w;armar(.482,.442,.616);break
   case 6: armar(1.39,.28,.271);H.rotateX(-.173*w);break
   case 7: H.rotateX(.281*w);C.rotateX(.079*w);armar(.258,.188,.307);break
  }
  const [,lado,altura,ang,pena]=sinais[i]
  const acento=w*(.74+.26*sin(fase*(1+i%3)+i))
  H.rotateX(ang*acento);H.rotateY(lado*.212*acento)
  C.rotateZ(lado*acento*.105);C.rotateX(acento*(.08+ang*.188))
  for(const {u,v,s,q} of bracos)if(s===lado){
   u.rotateX(-altura*acento);v.rotateX(-altura*w*.68);q.rotateZ(.35*pa*w*s)
  }
  for(const {u,v,s} of asas){u.rotateY(pena*w*s);v.rotateZ(s*acento*pena*.74)}
  A.cauda.forEach((q,j)=>q.rotateY(pena*w*.235*sin(fase-j*.21)))
  A.coluna.forEach((q,j)=>q.rotateZ(.066*w*sin(fase-j*.5+i)))
  if(D.id==='coruja')H.rotateY(-w*1.18)
  if(D.id==='escorpiao')A.cauda.forEach(q=>q.rotateX(.123*w))
  if(D.id==='pugil')bracos.forEach(({u,s})=>u.rotateZ(s*.404*w*pa))
  if(D.id==='ariete'){const {u,v}=A.pernas[0];u.rotateX(-w*.31*(1+.52*pa));v.rotateX(w*.92)}
  if(D.id==='orquidea')boca.rotation.x+=w*.23*(1+pa)
 }
 const force=ataque?.tenso||0
 if(ataque){
  boca.rotation.x+=.328*ataque.hit
  for(const {u,s} of bracos)u.rotateX(s*ataque.dupla*.326)
  for(const {u,s} of asas)u.rotateZ(s*.343*ataque.hit)
  A.cauda.forEach((q,j)=>q.rotateY(.114*(ataque.antec-ataque.hit)*sin(j*.24)))
 }
 for(const [j,{obj,modo,s,base}] of A.detalhes.entries()){
  const a=t*tau/3.2+j*.75+i*.347,r=sin(a),b=cos(2*a),k=sin(4*a)
  obj.rotation.copy(base)
  switch(modo){
   case 'flutua':obj.position.y=obj.userData.altura+.039*r+.089*force;obj.rotateY(.494*r);break
   case 'ventila':obj.rotateZ(s*(.076*b+.146*w+.279*force));break
   case 'caixa':obj.rotateX(-.063*r-.31*w-.57*force);break
   case 'respira':obj.scale.setScalar(1+.054*b+.13*force);break
   case 'gira':obj.rotateZ(s*(t*tau/3.2+1.26*force));break
   case 'ouvido':obj.rotateX(-.093*r-.337*w+.618*force);obj.rotateZ(.089*s*b);break
   default:obj.rotateZ(.118*r+.127*mix*k);obj.rotateX(.073*b+.357*mix-.18*force)
  }
 }
}

const formas={gancho:'corte 2',cruz:'cruz 2',machado:'falha 5',coice:'cruz 3',pique:'lança 1',tesoura:'cruz 4',repique:'abalo 3',bote:'espinho 5',rasgo:'corte 3',chicote:'corte 4',sopro:'cone 8',uivo:'pulso 4',sismo:'abalo 4',oracao:'orbe 7',coroa:'espinho 9',eclipse:'chuva 9',rajada:'lança 3',lob:'bomba 3',espiral:'folha 7',rodopio:'corte 5',pulso:'pulso 6'}
export function varianteFX(D,c){
 const [efeito,n]=formas[c.tipo].split(' ')
 return {...D,efeito,quant:+n,tecnica:c.tipo}
}
