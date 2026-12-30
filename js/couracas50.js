import * as THREE from 'three';
import {KitP} from './kitleve.js';
// Identidade própria, cor principal, contraste, metal, gema, ombro, peito, cintura, gola.
const desenhos=[
['Voto do Grifo','f3e3bd 385587 eab052 59edff',1,0,2,1],
['Muralha Rubra','ac3042 381f37 ffb260 ff8051',2,1,1,2],
['Orquídea de Jade','2e9188 153a4d ffc96a b6ffcb',3,2,4,0],
['Manto do Eclipse','422768 1a1638 bca3ff ff69cf',4,3,3,3],
['Vanguarda de Cobre','ab5439 432938 ffc270 64ffff',5,4,0,2],
['Casca de Âmbar','c4852d 472e27 f7df94 a6ff75',6,5,5,0],
['Guarda da Vigília','334879 1b2644 b9e6ff 52aaff',0,6,1,1],
['Rosa dos Ventos','f0b9be 97345b fff2cf 83f9ff',7,7,2,3],
['Colosso de Ónix','414255 181826 da9458 f5572a',8,8,0,2],
['Véu da Garça','e4f6ff 367dab f6cd7d 59efe8',9,9,3,0],
['Lince Carmesim','992535 341633 eba34c ffda55',4,5,2,0],
['Brigantina do Corsário','375067 572d2e e4b556 55f6df',0,4,0,3],
['Coroa de Espinhos','4d7047 1e382f e9ca78 ffba59',8,2,4,1],
['Sol de Porcelana','fff2db 962a39 efb454 ff703a',3,7,3,2],
['Escamas de Safira','276bb8 153059 ccdcff 7bfbff',6,1,4,1],
['Trovão Partido','7157bc 322660 ffcb53 ffff77',1,8,5,0],
['Couraça do Astrônomo','222552 474293 ddb665 b893ff',7,3,0,1],
['Pacto do Gladiador','955235 3b2429 f9d078 ff5939',9,6,1,2],
['Ferro de Cerco','515e6f 242b39 d1d9db ff962c',2,4,5,3],
['Coração Mecânico','27787e 24394d f99849 9bffff',5,9,2,1],
['Falcão de Marfim','f9edd4 855c4c d8a258 ff6d61',1,6,0,3],
['Cota do Alquimista','604786 312451 d4b576 8aff92',5,3,3,0],
['Armadura do Abade','872f51 431b36 f8d17e ffe995',0,0,3,2],
['Dália de Aço','b34e88 432545 f4bddb fcf2a1',3,9,5,1],
['Mandíbula de Bronze','aa7045 482938 f9c566 ff7c30',8,5,1,0],
['Gelo Negro','344568 17182f 91d8ff 5ff5ff',4,8,4,2],
['Regente das Marés','32799b 132f54 f6d077 74ffcf',7,2,1,2],
['Farda da Sentinela','426461 243336 e0b86f b5ffd4',2,0,0,1],
['Dorso de Dragão','ae4434 4c202b fba356 ffe675',6,7,2,3],
['Ombro do Duelista','355995 26223e f2c070 f4885a',9,4,5,1],
['Carrilhão de Prata','c1dce1 46466e fff4df 87e6ff',7,9,4,0],
['Guardião de Basalto','584b55 281e2c c4835c fe7747',2,8,2,2],
['Traje da Raposa','eddbbc a63432 fab753 ff483e',4,2,5,3],
['Lótus de Quartzo','c793da 654881 ffddba ffe7fd',3,3,2,1],
['Juba do Campeão','d78d2d 722b28 ffd989 fff591',8,0,5,3],
['Sombra do Carrasco','393348 191622 a47794 ff3f56',9,5,3,2],
['Asas de Mercúrio','becbe3 34425e d7fff9 7dbaff',1,1,4,0],
['Dínamo de Latão','b98944 4a3d38 f3d48c 52ffb8',5,7,1,3],
['Couro da Patrulha','79453c 343d38 d39760 97ed7b',0,5,5,0],
['Carapaça Perolada','9bddcc 28576b f9f0cc ffa3b2',6,6,3,1],
['Vestígio da Fênix','cd402b 642538 ffb641 fff89a',1,9,1,2],
['Bastião do Rei','283da1 141a49 f6c13e 8affff',2,7,3,1],
['Flor da Meia-Noite','49366a 201839 e7a5ce ff85ef',3,5,0,3],
['Lâminas do Silêncio','293349 131e2f 8bafca c186ff',4,6,1,1],
['Forja Ambulante','983733 3b2527 ffd596 ff9446',5,1,5,2],
['Escamas do Basilisco','528047 19383c dab369 a3ff43',6,8,0,2],
['Relicário Solar','fff3ce aa5e36 f8ba3f ff944f',7,0,5,3],
['Presa do Titã','644558 352439 f3d6ac ff5162',8,4,4,1],
['Capa da Andorinha','308e9c 13304e e2e6ed 80ffff',9,2,2,0],
['Juramento Púrpura','673585 271c44 e3bd58 f784ff',0,3,4,2]
];
export const ARMADURAS=desenhos.map(([n],i)=>({c:'armadura',k:'couraca-'+String(i+1).padStart(2,'0'),n,i}));
// Para vestir: só as geometrias, na altura do peito do herói
export function couraca(it){
 const [,cores,o,p,h,c]=desenhos[it.i], [a,b,m,l]=cores.split(' ').map(v=>'#'+v);
 const k=new KitP,g=new KitP,sides=[-1,1],light=[b,a],metal=[m,'#fff4dd'];
 const plate=(pts,col,z=.15,d=.016)=>k.ext(pts,d,col,[0,0,z],undefined,undefined,.003);
 const jewel=(x,y,z,r)=>g.gem(r,l,[x,y,z],[.84,1.23,.68]);
 function shell(path,col,n=20){
   const geo=new THREE.LatheGeometry(path.map(q=>new THREE.Vector2(...q)),n);
   geo.scale(1,1,.73);k.add(geo,col);
 }
 const w=[.217,.224,.196,.201,.213,.207,.222,.21,.234,.19][p];
 shell([[.15,0],[.154,.088],[w,.25],[w-.005,.316],[.158,.376],[.09,.394],[.082,.37],[.14,.34],[.139,0],[.15,0]],light);
 shell([[.146,.003],[.17,.008],[.16,.065],[.147,.069]],b);
 for(const y of [.008,.063])shell([[.158,y-.004],[.171,y],[.17,y+.009],[.153,y+.01]],m);
 const H=[.414,.45,.48,.43][c],R=[.106,.121,.146,.179][c];
 shell([[.163,.367],[.115,.395],[R,H],[R-.018,H],[.081,.378]],c===3?a:b,c===2?10:24);
 shell([[R-.008,H-.018],[R+.005,H-.005],[R,H+.004],[R-.019,H+.004]],metal);
 if(c===3)shell([[.222,.289],[.215,.344],[.172,.402],[.129,.427]],a);
 // Borda dorsal e placas da cintura
 for(const s of sides){
   const panel=(q,col,z,d)=>plate(q.map(([x,y])=>[x*s,y]),col,z,d);

   panel([[0,.075],[.15,.248],[.189,.343],[.085,.301]],m,-.144);
   panel([[0,.088],[.124,.236],[.126,.3],[0,.354]],light,-.123,.054);
   if(o===1||o===9||o===3)for(let j=0;j<3;j++)panel([[.02,.282],[.13,.325-j*.044],[.199,.105-j*.061],[.068,.195-j*.051]],j===1?m:a,-.153-j*.012);
   if(o===2||o===5||o===8)for(let j=0;j<3;j++)k.box(.081,.018,.032,m,[s*.062,.26-j*.042,-.157],undefined,.004);
   if(o===0||o===4||o===6||o===7)panel([[0,.314],[.125,.359],[.087,.109],[0,-.074]],b,-.165);

   const B=[.052,.103,.164,.21,.128,.083][h];
   const X=[.18,.22,.19,.192,.222,.205][h];
   if(s===1)shell([[X,-B*.6],[.163,.019],[.151,.019],[X-.009,-B*.6]],light,12+h*2);
   panel([[.008,.018],[.153,.025],[X,-B*.67],[h%2?.066:.14,-B],[.018,-B*.58]],h===3?b:a,.133);
   panel([[.018,-B*.58],[h%2?.066:.14,-B],[X,-B*.67],[X-.01,-B*.67+.015],[h%2?.066:.14,-B+.017]],m,.145);
   if(h===2||h===3)panel([[0,.02],[.079,.02],[.06,-B],[0,-B-.057]],b,.155);
   if(h===1||h===4)for(let j=0;j<3;j++)k.box(.109,.019,.046,m,[s*(.155+j*.012),-.032*j,.098],[0,s*.47,0],.003);
   // Ombreiras
   const x=s*.228;
   k.ball(.099,light,[x,.307,0],[1.09,.925,1.15],undefined,12);
   if(o===0||o===6||o===9&&s<0){
     for(let j=0;j<(o===6?4:2);j++){
       const y=.341-j*.041;
       k.cyl(.076,.11,.065,j%2?b:a,[x+s*.016*j,y,0],[0,0,s*.31],10);
       k.cyl(.112,.112,.012,m,[x+s*(.016*j+.011),y-.031,0],[0,0,s*.31],10);
     }
   }
   if(o===1||o===3||o===9&&s>0){
     for(let j=0;j<(o===3?5:4);j++){
       const angle=s*(-.44-j*.33),u=.239+.029*j,v=.389-j*.032;
       if(o===3)k.ball(.082,j%2?b:a,[s*u,v,.03+j*.014],[.52,1.46,.56],[0,0,angle],10);
       else panel([[.179,.338-j*.014],[u,.338-j*.021],[.394+j*.008,.527-j*.065],[.31,.461-j*.057]],j%2?m:a,.04+j*.018,.044);
     }
   }
   if(o===2||o===5){
     k.box(.216,.164,.245,a,[x,.322,0],[0,0,-s*.22],.028);
     for(const y of [.261,.386])k.box(.233,.021,.252,m,[x,y,0],[0,0,-s*.22],.007);
     if(o===2)for(let j=0;j<3;j++)k.box(.022,.074,.014,b,[x+s*(j-1)*.041,.32,.124],[0,0,-s*.22],.003);
     else{
       k.tor(.062,.014,m,[x,.32,.136],undefined,16);
       jewel(x,.32,.14,.04);
       for(let j=0;j<2;j++)k.cyl(.031,.037,.154,b,[x+s*.034,.426,.04-j*.102],[0,0,-s*.38],8);
     }
   }
   if(o===4||o===8){
     for(let j=0;j<(o===8?4:2);j++)k.cyl(.002,.054,.161+j*.013,j%2?m:a,[s*(.219+j*.041),.427-j*.031,0],[0,0,-s*(.29+j*.39)],6);
     panel([[.159,.348],[.291,.377],[.35,.31],[.281,.194],[.191,.289]],light,.093,.035);
     jewel(x+s*.035,.303,.119,.031);
   }
   if(o===7){k.tor(.112,.016,m,[x,.34,0],[0,0,0],22);k.tor(.087,.006,m,[x,.34,.038]);jewel(x,.446,.022,.028)}
   // Frentes independentes
   if(p===0||p===9)for(let j=0;j<(p===0?3:5);j++){
     const y=.22-j*.026;
     panel([[0,y],[.105,y+.073],[.185,y+.122],[.136,y+.028],[0,y-.031]],j%2?m:a,.159+.009*j);
   }
   if(p===1||p===6)for(let j=0;j<4;j++){
     const y=.299-j*.054,X=.192-j*.014;
     panel([[0,y],[X,y+.018],[X-.013,y-.024],[p===1?0:.041,y-.066]],j%2?b:a,.166-j*.006);
     panel([[0,y-.053],[X-.013,y-.024],[X-.013,y-.014],[0,y-.04]],m,.178-j*.006);
   }
   if(p===2||p===5)for(let j=0;j<3;j++){
     k.gem(.089,j===1?m:a,[s*(.051+j*.038),.21+j*.024,.156-j*.009],[.53,1.37,.26],[0,0,-s*(p===2?.46:-.42)]);
   }
   if(p===4||p===8){
     k.box(.058,.318,.029,b,[s*.093,.226,.155],[0,0,s*(p===4?-.36:.25)],.006);
     for(let j=0;j<4;j++)k.ball(.01,m,[s*(.093+(j-1.5)*(p===4?.027:-.019)),.122+j*.071,.174],undefined,undefined,7);
   }
   if(p===3||p===7)for(let j=0;j<5;j++){
     const t=.45+j*.547;
     k.gem(.041,j%2?m:a,[s*.112*Math.sin(t),.242+.109*Math.cos(t),.161],[.58,1.31,.31],[0,0,-s*t]);
   }
 }
 const y=[.25,.287,.23,.242,.263,.213,.18,.242,.272,.26][p];

 k.gem(.053,m,[0,.264,-.184],[1,1.44,.47]);
 jewel(0,.264,-.206,.027);
 k.ball(.063,b,[0,y,.151],[.89,.86,.85],undefined,10);
 const mark=(o+p+h)%6;
 if(mark===0){
   for(const s of sides)plate([[0,y-.056],[s*.068,y+.034],[s*.026,y+.019],[0,y+.088]],metal,.214);
   jewel(0,y,.233,.023);
 }else if(mark===1){
   k.tor(.049,.012,m,[0,y,.215],undefined,16);
   for(let j=-1;j<=1;j++)k.box(.014,.094-.026*Math.abs(j),.015,l,[j*.026,y,.228],[0,0,-.25],.004);
 }else if(mark===2){
   for(let j=0;j<6;j++){const t=j*Math.PI/3;k.ball(.023,metal,[Math.sin(t)*.038,y+Math.cos(t)*.038,.208],[.78,1.35,.76],[0,0,-t],8)}
   jewel(0,y,.225,.029);
 }else if(mark===3){
   plate([[-.065,y+.061],[0,y+.034],[.065,y+.061],[.046,y-.024],[0,y-.079],[-.046,y-.024]],metal,.212);
   plate([[-.042,y+.034],[0,y+.014],[.042,y+.034],[0,y-.048]],b,.224);
 }else{
 k.cyl(.063,.063,.026,b,[0,y,.197],[1.571,0,0],p%2?12:4);
 if(p%2)k.tor(.059,.009,m,[0,y,.212],undefined,16);
 else k.gem(.064,metal,[0,y,.211],[1,1.2,.27]);
 jewel(0,y,.226,.039);
 }
 k.box(.094,.061,.028,m,[0,.036,.152],undefined,.009);
 k.box(.068,.037,.018,b,[0,.036,.168],undefined,.004);
 jewel(0,.036,.18,.014);
 return [k.geo(),g.geo()];
}
