// Relíquias da Aurora no corpo do herói: as mesmas formas do Estúdio Lumiar, soltas da vitrine e cortadas por junta.
import * as T from 'three'; import {Kit} from './mats.js';
// Nome, esmalte, sombra, metal, luz, motivo, corte, efeito especial (opcional).
const catalogo=[
[
'Baluarte do Carneiro b73536 321e31 ffc060 ff7228 0 0 fogo',
'Seda da Lua Afogada 4743a2 161338 bbaaff 70ffff 1 2 lua',
'Sentinela do Estreito 43617a 1c2236 e7bc7c 82eaff 2 1',
'Jardim das Mariposas 168777 173643 ffe4a6 ffa6f9 3 3',
'Dorso do Basilisco 507148 172c31 bdc74e aeff48 4 0',
'Oráculo da Ampulheta 5e347e 241837 ffd178 ff94ed 5 1',
'Pacto da Fornalha 494255 191629 f17c38 ff491a 6 2 fogo',
'Vestes da Geada Eterna 9dcffa 28488a f5ffff 67efff 7 0',
'Couraça do Escaravelho 16778a 182642 fbb848 32ffb9 8 3',
'Sobrepeliz das Nove Chamas d7375d 512450 fff0b6 fff388 9 2',
'Muralha do Urso Cinzento 695347 292337 eac695 ffb260 10 1',
'Relicário do Fim do Dia 58379a 211638 f9a644 ff64ff 11 3 lua',
'Cota do Javali de Ferro 677283 222a37 eca272 fa6550 12 2',
'Dália do Pântano 97366b 302143 ffb4a6 9bff99 13 0',
'General da Tempestade 395384 1f183c ffd790 7bfaff 14 3'
],[
'Chapéu do Astrólogo 523298 281945 f9c06b 81f6ff 5 1 lua',
'Mandíbula de Kharon 413340 160f24 ecd09d ff4922 0 2 fogo',
'Diadema de Lírio 34929c 203354 ffda94 75ffdb 13 0',
'Visor da Vigília 51728c 14223d d5e3ec ffcd4e 2 1',
'Capuz do Sol Negro 692588 191027 e8ad50 ff65df 11 2',
'Máscara de Ferro Rubro b42b43 2c1c2b f6bd55 ffa337 12 0',
'Tiara dos Cristais 54aee1 192954 e4f8ff 6dffff 7 3 gelo',
'Elmo do Besouro-Rei 146465 141934 e8b354 61ffc9 8 1',
'Máscara da Raposa de Sal f5e3ca 672b4a dd4938 ffae47 9 2',
'Carrasco da Caldeira 724547 241e30 fc8d36 ff6026 6 3',
'Véu do Bicho-da-Seda 9553af 31204f fcd798 ffc2f0 3 1',
'Coroa da Serpente 307460 152b36 e3bd64 bfff46 4 0 veneno',
'Bruxa da Maré 267590 1b224e badff9 74fff6 1 3',
'Focinho do Inverno 9d7560 302633 fce1b5 9eeaff 10 1',
'Máscara do Trovão 404797 1c1842 f8c857 60ecff 14 2'
],[
'Passos de Cerco 506073 1e2738 f6c27a ffa545 2 0',
'Botinas da Astrônoma 6045ad 211939 f7cf7c 9dfaff 5 1',
'Pisada Vulcânica 6e312e 22172a ff8943 ff6523 6 2 fogo',
'Sapatilhas de Orvalho 348573 132b3a ffe6af 8bffcb 13 3',
'Grevas do Rinoceronte 676174 271e32 dbceb8 ff5979 12 1',
'Voo da Borboleta 92459a 331c49 f9b7dd 6dfbff 3 0 lua',
'Marcha de Bronze a45026 3c2731 ffce77 65ffff 8 2',
'Neve Silenciosa bce6ff 244985 e7fbff 42ffff 7 1',
'Galope do Carneiro b33242 36192a febc57 ff8b41 0 3',
'Viajante do Eclipse 583475 1a1632 f6c357 fb77ff 11 0'
],[
'Luvas do Arcanista 2e7eab 20234d f7d080 84faff 5 2',
'Punhos do Colosso 4e5669 181b2e f39248 ff682c 6 1 fogo',
'Garras de Madrepérola eb91ad 613557 fff2ba 73fcff 13 3',
'Manoplas da Fera 93502d 301e27 f4d198 ff8044 10 0',
'Pacto de Gelo 4184be 181f48 d4ebff 56ffff 7 1 gelo',
'Escamas de Azinhavre 3e8768 132d32 eed76b b5ff51 4 2',
'Luvas da Lua Minguante 58418c 251844 e9cfee cb8fff 1 0',
'Guarda do Relâmpago 314c87 171d32 f4c557 68faff 14 3',
'Fios da Tecelã 863e76 231b35 ffaeac ff86f8 3 1',
'Quebra-Muralhas a4263a 291823 f7bb59 ff8946 0 2'
]];
const itens=catalogo.map((list,slot)=>list.map((row,i)=>{
 const q=row.split(' '),n=q.findIndex(x=>/^[0-9a-f]{6}$/.test(x)),[a,b,m,l,f,r,fx]=q.slice(n);
 return {slot,colors:[a,b,m,l].map(x=>'#'+x),f:+f,r:+r,fx,magic:(i+slot)%2===1};
}));
const pi=Math.PI,tau=2*pi,S=Math.sin,C=Math.cos,sides=[-1,1],flat=[pi/2,0,0];
// 'a1x12' é o elmo 12. Lugares: 0 peito, 1 elmo, 2 botas, 3 luvas
export const reliquia=sk=>{const m=/^a([0-3])x(\d+)$/.exec(sk||'');return m&&itens[m[1]][m[2]-1]||null};
export const ehAurora=sk=>!!reliquia(sk);
// Elmo aberto deixa rosto e cabelo de fora
export const elmoAberto=sk=>{const i=reliquia(sk);return !!i&&i.magic&&i.f!==9&&i.f!==11};
function esculpe(it,lado){
 const {slot,f,r,magic,colors:[a,b,m,l]}=it;
 const k=new Kit(1),light=new Kit(1);
 const gem=(x,y,z,w,h=w,col=l)=>light.gem(w,col,[x,y,z],[1,h/w,.52]);
 const bar=(p,w,h,d,col,rot)=>k.box(w,h,d,col,p,rot,.014);
 const ring=(p,w,th,col=m,rot)=>k.tor(w,th,col,p,rot,24);
 // Seções elípticas com centro deslocável para botas, gorjais e chapéus.
 function shell(x,z,rows,col,n=24){
   const pts=[],ix=[];
   for(const [y,w,d,dx=0,dz=0,wave=0] of rows)for(let i=0;i<n;i++){
     const u=i*tau/n;pts.push(x+dx+w*S(u),y+wave*C(u*4),z+dz+d*C(u));
   }
   for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
     if(slot===1&&magic&&f!==9&&f!==11&&rows[0][0]<0&&j<=2&&C((i+.5)*tau/n)>.44)continue;
     const q=(j-1)*n+i,v=(j-1)*n+(i+1)%n;
     ix.push(q,v,q+n,v,v+n,q+n);
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(ix);geo.computeVertexNormals();k.add(geo,col);
 }
 function horn(path,w,col){
   const curve=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)));
   for(let i=0;i<8;i++){
     const p=curve.getPoint(i/8),q=curve.getPoint((i+1)/8),axis=q.clone().sub(p);
     const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize()));
     k.cyl(w*(7-i)/8,w*(8-i)/8,axis.length()*1.12,i===1?m:col,p.lerp(q,.5).toArray(),[rot.x,rot.y,rot.z],9);
   }
 }
 function leaf(x,y,z,w,h,ang,col,depth=.026){
   k.gem(w,col,[x,y,z],[1,h/w,depth/w],[0,0,ang]);
 }
 function seal(x,y,z,w){
   const n=[6,4,8,5][r];
   if(f===1||f===11){
     ring([x,y,z],w,.012);k.ball(w*.79,b,[x,y,z],[1,1,.38]);
     ring([x+w*.23,y+w*.14,z+.017],w*.72,.009);
   }else if(f===5||f===6||f===8){
     ring([x,y,z],w,.016);
     for(let i=0;i<n;i++)bar([x+w*S(i*tau/n),y+w*C(i*tau/n),z],w*.33,w*.49,.035,m,[0,0,-i*tau/n]);
   }else{
     for(let i=0;i<n;i++)leaf(x+w*.72*S(i*tau/n),y+w*.72*C(i*tau/n),z,w*.42,w*.74,-i*tau/n,m);
   }
   k.gem(w*.84,b,[x,y,z+.021],[1,1.15,.4]);
   gem(x,y,z+.05,w*.48,w*.74);
 }
 // Emblemas esculpidos a partir da mesma origem, espelhados por lado.
 function crest(x,y,z,s,u){
   const spike=(dx,dy,w,h,rot,col)=>leaf(x+s*dx*u,y+dy*u,z,w*u,h*u,-s*rot,col,.042*u);
   const hook=(points,w,col)=>horn(points.map(([i,j,d])=>[x+s*i*u,y+j*u,z+d*u]),w*u,col);
   switch(f){
     case 0: hook([[0,0,0],[.13,.08,0],[.176,.005,.06],[.114,-.066,.135],[.072,.016,.156]],.066,[b,m]);break;
     case 1: hook([[0,-.064,0],[.09,.012,0],[.09,.123,0],[.019,.198,0]],.042,m);gem(x+s*.047*u,y+.075*u,z,.021*u);break;
     case 2: for(let j=0;j<3;j++)bar([x+s*j*.022*u,y+j*.046*u,z],.189*u,.04*u,.073*u,j===1?m:a,[0,0,s*.26]);break;
     case 3: for(let j=0;j<4;j++)k.ball(1,j%2?[a,m]:[b,a],[x+s*(.09+j*.011)*u,y+(.132-j*.068)*u,z],[.052*u,(.148-j*.015)*u,.023*u],[0,0,-s*(.52+j*.42)],10);break;
     case 4: for(let j=0;j<4;j++)spike(.022*j,.05*j,.065,.105,.9-j*.18,j%2?a:m);break;
     case 5: ring([x+s*.06*u,y+.065*u,z],.073*u,.011*u);spike(.06,.065,.031,.122,.34,m);gem(x+s*.06*u,y+.065*u,z+.034*u,.022*u);break;
     case 6: for(let j=0;j<2;j++){const p=[x+s*j*.093*u,y+.055*u,z];k.cyl(.045*u,.054*u,(.21-j*.06)*u,b,p,[0,0,-s*.26],10);ring([p[0]+s*.021*u,p[1]+(.074-j*.027)*u,z],.045*u,.012*u,m,[pi/2,0,-s*.26])}break;
     case 7: for(let j=-1;j<=1;j++)spike(.045*j,.081-.022*Math.abs(j),.037,.146-.032*Math.abs(j),.39+j*.36,[a,l]);break;
     case 8: hook([[0,0,0],[.096,.14,0],[.075,.26,-.016]],.059,a);spike(.012,.087,.026,.095,.32,m);break;
     case 9: spike(.053,.086,.078,.148,.47,b);spike(.05,.089,.042,.111,.47,m);break;
     case 10: k.ball(.097*u,[b,a],[x,y+.052*u,z]);for(let j=-1;j<=1;j++)spike(.061*j,-.024,.024,.08,.14*j,m);break;
     case 11: for(let j=0;j<5;j++)spike(.076*S(j*.64),.074*C(j*.64),.026,.126,j*.64,m);break;
     case 12: hook([[0,-.045,0],[.091,-.022,.057],[.166,.118,.114]],.057,'#ffe6b4');break;
     case 13: for(let j=-2;j<=2;j++)spike(.063*S(j*.74),.063*C(j*.74),.039,.09,j*.74,[a,m]);break;
     case 14: spike(.026,.105,.047,.143,.61,m);spike(.103,.058,.032,.12,.84,[a,l]);break;
   }
 }
 if(slot===0){
   const waist=magic?.168:.196;
   shell(0,0,[[-.16,.25,.184],[0,waist,.135],[.112,.215,.151],[.24,.268,.182],[.327,.238,.139],[.38,.126,.105],[.35,.11,.09]],[b,a]);
   for(let i=0;i<3;i++){
     const y=.02+i*.061,w=waist+.035+i*.008;
     shell(0,0,[[y,w,.154],[y+.014,w,.162],[y+.072,w-.017,.14]],i===0?b:[b,a]);
     shell(0,0,[[y,w+.004,.164],[y+.011,w+.003,.164]],m);
   }
   shell(0,0,[[.33,.129,.118],[.405,.127,.108],[.417+magic*.055,.155,.135],[.427+magic*.055,.142,.12],[.342,.109,.094]],[b,m]);
   for(const s of sides){
     const x=s*(magic?.266:.291),y=.29+.014*r;
     k.ball(1,[b,a],[x,y,0],[magic?.124:.164,.133,.188]);
     for(let j=0;j<(magic?1:3);j++){
       const p=[x+s*.017*j,y-.048*j,.014];
       k.ball(1,[b,a],p,[.158-.008*j,.083,.19],[0,0,s*.12]);
       bar([p[0],p[1]-.018,.187],.211,.019,.022,m,[0,0,s*.12]);
     }
     crest(x+s*.041,y+.073,.032,s,1.02);
     if(magic){
       const hem=.31+r*.049;
       for(let j=0;j<3;j++){
         const xx=s*(.162+j*.036);
         leaf(xx,-.128,.042-j*.039,.084,hem-j*.041,-s*(.16+j*.14),j===0?m:[b,a],.038);
       }
       for(let j=0;j<8;j++)k.ball(.012,m,[s*(.02+j*.026),.249+.118*(j/7)**2,.205-.057*(j/7)**2]);
     }else if(r%2===0){
       for(let j=0;j<3;j++)bar([s*.172,-.034-j*.056,.15],.158,.065,.051,j===2?m:a,[0,0,-s*.19]);
     }
     const count=magic?3:2;
     for(let j=0;j<count;j++){
       const len=(magic?.27:.15)+.037*r-.024*j;
       leaf(s*(.102+.072*j),-.058,.133-j*.029,.088,len,-s*(.25+j*.17),j%2?[m,a]:[b,a],.061);
     }
     bar([s*.133,.236,.191],.279,.047,.041,m,[0,0,s*(.35+r*.083)]);
     bar([s*.135,.268,.18],.24,.048,.041,a,[0,0,s*(.35+r*.083)]);
     for(let j=0;j<3;j++)k.ball(.012,m,[s*(.092+j*.046),.2+j*.023,.216]);
   }
   if(f===6||f===8){
     for(const s of sides){
       ring([s*.31,.31,.198],.083,.017);
       k.ball(.067,b,[s*.31,.31,.198]);gem(s*.31,.31,.26,.041);
     }
   }
   if(f===0||f===12){
     k.ball(1,'#f5d5a4',[0,.215,.256],[.114,.092,.067]);
     for(const s of sides){k.ball(1,b,[s*.053,.215,.311],[.046,.032,.019],[0,0,s*.37]);gem(s*.054,.213,.329,.017)}
     for(let i=-2;i<=2;i++)bar([.026*i,.146,.286],.02,.054,.03,'#ffdfa6');
   }else seal(0,.213,.212,.089);
   bar([0,.038,.174],.117,.064,.037,m);
   gem(0,.038,.202,.024);
 }else if(slot===1){
   const hat=f===5||f===1, mask=f===0||f===9||f===10||f===12;
   shell(0,0,[[-.14,.331,.286],[.04,.356,.323],[.19,.304,.272],[.283,.207,.191],[.331,.022,.021]],[b,a]);
   if(magic&&!mask&&f!==11){
     shell(0,0,[[.131,.352,.316],[.17,.357,.329],[.202,.329,.298]],m);
     for(const s of sides)horn([[s*.185,.184,.283],[s*.287,.122,.201],[s*.316,-.09,.147]],.026,m);
   }
   if(hat){
     const sign=f===1?-1:1;
     shell(0,0,[[.101,.299,.27],[.103,.581,.529,0,0,.033],[.124,.59,.54,0,0,.033],[.147,.574,.525,0,0,.033],[.159,.301,.288]],[m,a],40);
     shell(0,0,[[.13,.341,.311],[.292,.257,.223],[.514,.158,.133,.067*sign],[.631,.081,.079,.21*sign],[.607,.009,.009,.362*sign]],[b,a]);
     shell(0,0,[[.182,.326,.295],[.235,.301,.267]],m);
   }else if(magic){
     for(let i=-3;i<=3;i++)leaf(i*.091,.223-.011*Math.abs(i),.271-.016*i*i,.062,.211-.034*Math.abs(i),-i*.239,i%2?[b,m]:[m,a]);
   }else{
     shell(0,0,[[.066,.361,.338],[.098,.371,.346],[.123,.349,.319]],[m,a]);
     for(let i=-1;i<=1;i++)leaf(i*.082,.249,-.037,.064,.163-i*i*.045,-i*.35,i?m:[a,b],.166);
   }
   for(const s of sides){
     crest(s*.298,hat?.16:.086,.055,s,hat?.73:1.18);
     leaf(s*.252,-.068,.204,.092,.222,-s*.23,[b,a],.071);
     leaf(s*.252,-.098,.254,.03,.162,-s*.23,m);
     if(!magic||mask||f===11){
       k.ball(1,'#100f20',[s*.132,.002,.299],[.142,.071,.047],[0,s*.33,s*.25]);
       light.ball(1,l,[s*.127,.005,.331],[.093,.019,.022],[0,s*.33,s*.26]);
       bar([s*.139,.073,.322],.274,.039,.048,m,[0,s*.29,s*.249]);
     }
     if(mask){
       leaf(s*.11,-.135,.31,.108,.119,s*.44,[b,m],.049);
       for(let i=0;i<3;i++)horn([[s*(.033+i*.043),-.118,.361],[s*(.035+i*.046),-.162,.372],[s*(.04+i*.044),-.227+i*.019,.358]],.025,'#fff0cb');
     }
   }
   if(!mask&&!magic&&r!==3)for(let i=-2;i<=2;i++)bar([i*.052,-.119,.317-.006*i*i],.034,.193-.014*i*i,.047,i%2?b:m,[.19,0,0]);
   if(f===6){
     k.ball(1,b,[0,-.121,.302],[.199,.131,.084]);
     for(const s of sides){ring([s*.144,-.11,.372],.076,.021);gem(s*.144,-.11,.377,.036)}
   }
   if(f===8)horn([[0,.199,.254],[0,.361,.334],[0,.563,.24]],.094,m);
   if(f===4)for(const s of sides)hookFang(s);
   function hookFang(s){horn([[s*.122,-.071,.347],[s*.109,-.164,.406],[s*.067,-.264,.391]],.044,'#fff1d8')}
   if(mask||!magic)leaf(0,-.048,.344,.055,.112,0,m,.069);
   seal(0,hat?.243:.147,hat?.31:.326,.064);
 }else for(const s of [lado]){
   const x=0;
   if(slot===2){
     const h=.366+.061*r;
     if(!magic){
       for(let j=0;j<3;j++)bar([x,.152+.024*j,.302-.052*j],.247,.053,.081,j===0?m:a,[.28,0,0]);
       for(let i=-1;i<=1;i++)bar([x+i*.081,.042,.331],.067,.052,.055,b);
     }else{
       for(const q of sides)horn([[x+q*.098,.147,.117],[x+q*.069,.207,.248],[x,.142,.349]],.016,m);
       gem(x,.139,.352,.027);
     }
     shell(x,0,[[.066,.12,.146],[.192,.114,.117],[h-.08,.145,.146],[h,.164,.16],[h,.137,.127],[h-.124,.109,.098]],[b,a]);
     k.ball(1,[b,a],[x,.109,.103],[.139,.105,.229]);
     shell(x,.103,[[.012,.144,.234],[.05,.15,.244],[.069,.139,.23]],[b,m]);
     k.ball(1,[b,a],[x,.1,.22],[.143,.083,.134]);
     for(let j=0;j<3;j++)bar([x,.195+j*.055,.118],.218,.025,.035,j===1?b:m,[0,0,s*(j%2?.17:-.17)]);
     ring([x,h,0],.156,.016,m,flat);
     crest(x+s*.127,h-.046,.042,s,.834);
     leaf(x,h-.023,.158,.101,.154,0,[b,a],.051);
     seal(x,h-.028,.19,.049);
   }else{
     shell(x,0,[[0,.102,.097],[.131,.126,.119],[.274,.164,.146],[.298,.17,.155],[.298,.132,.119],[.211,.11,.098]],[b,a]);
     for(let i=0;i<3;i++)ring([x,.073+i*.101,0],.113+i*.023,.015,i===1?b:m,flat);
     if(!magic){
       for(let i=-1;i<=1;i++){
         bar([x+i*.071,-.079,.087],.062,.129,.052,m,[0,0,-i*.071]);
         leaf(x+i*.071,-.173,.125,.024,.08,0,f===6?l:a);
       }
     }else{
       ring([x,.005,.142],.079,.009,m);
       gem(x,.004,.145,.031,.049);
     }
     bar([x,-.076,0],.23,.213,.162,b);
     for(let i=0;i<4;i++){
       const dx=x+s*(i-1.5)*.056,len=.118-.016*Math.abs(i-1);
       bar([dx,-.154,.018],.052,len,.11,a);
       bar([dx,-.184,.026],.052,.023,.113,m);
       bar([dx,-.182-len*.39,.006],.048,.069,.087,b,[.32,0,0]);
       if(!magic)leaf(dx,-.237,.047,.021,.048,0,m);
     }
     bar([x-s*.122,-.095,0],.071,.151,.101,a,[0,0,-s*.47]);
     leaf(x,-.021,.083,.122,.128,0,[b,a],.048);
     crest(x+s*.107,.21,0,s,.85);
     seal(x,.134,.133,.068);
   }
 }
 return [k.geo(),light.geo()];
}
const memo=new Map(),uma=(k,f)=>{if(!memo.has(k))memo.set(k,f());return memo.get(k)};
// Fica só com os triângulos que a prova aceitar
function parte(g,ok){
 const p=g.attributes.position,I=g.index,n=I?I.count:p.count,ix=[];
 for(let i=0;i<n;i+=3){const v=[0,1,2].map(j=>I?I.getX(i+j):i+j);if(ok((p.getY(v[0])+p.getY(v[1])+p.getY(v[2]))/3))ix.push(...v)}
 if(!ix.length)return null;const o=g.clone();o.setIndex(ix);return o;
}
export const pecaA=(sk,lado=1)=>uma(sk+lado,()=>esculpe(reliquia(sk),lado));
// Bota em duas partes: o pé dobra no tornozelo, o cano acompanha a canela
export const botaA=(sk,lado)=>uma('b'+sk+lado,()=>{const G=pecaA(sk,lado);return [G.map(g=>parte(g,y=>y<.17)),G.map(g=>parte(g,y=>y>=.17))]});
