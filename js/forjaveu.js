// As chaves são os temas que já viajam em vesteDe. Comprimentos em metros.
const temas=['bosque','tempestade','ruinas','brasas','eclipse'];
const linhas={
 espada:['Sabre de Espinho','Florete do Trovão','Gládio do Obelisco','Talho de Caldeira','Gume Bifurcado','Amanhecer, a que Não Se Apaga','auberon'],
 arco:['Gavinha Real','Asas da Chuva','Compasso de Pedra','Costelas de Brasa','Maré Negra','Vento Sem Nome','geada'],
 mago:['Botão de Íris','Para-raios','Oráculo Suspenso','Pira de Vidro','Astrolábio','Cajado das Três Luas','auberon'],
 necro:['Raiz Fúnebre','Corvo da Chuva','Sino da Cripta','Incensário','Olho do Abismo','A Última Vela','auberon'],
 pist:['Beija-flor','Faísca','Bastião','Salamandra','Meia-Noite','Adeus, Xerife','forja'],
 malog:['Tronco de Ferro','Martelo Alado','Pilar Caído','Forno de Cerco','Martelo da Maré','Coração de Malog Hul','forja'],
 reaper:['Ceifa de Hera','Garra do Céu','Foice de Basalto','Lua de Escória','Dente da Noite','A Última Colheita','auberon'],
 eng:['Chave de Poda','Garra de Raio','Morsa Antiga','Tenaz da Forja','Chave Orbital','Chave do Meka Zero','forja']
};
export const MOSTRUARIO=Object.entries(linhas).flatMap(([cls,L])=>[...temas,L[6]].map((tm,i)=>({
 c:'forja',k:cls+'-'+tm,n:(i===5?'★ ':'')+L[i],cls,tm,r:i===5?4:2,wp:cls==='pist'?'pistola':cls==='malog'?'marreta':''
})));
export function forjar(k,g,cls,tm,r,wp,t){
 const L=linhas[cls];
 if(!L || (cls==='pist' && wp && wp!=='pistola') || (cls==='malog' && wp && wp!=='marreta'))return false;
 const i=r===4&&tm===L[6]?5:temas.indexOf(tm);
 if(i<0)return false;
 const u=i===5, A=[t.d,t.a], B=[t.a,t.b], O=[t.o,'#ffedb3'], D=t.d, C=u?({necro:'#ff964c',malog:'#ff401c',reaper:'#70ffc4',arco:'#89ffe8',mago:'#bd94ff'}[cls]||'#ffce65'):t.g||t.b;
 const sides=[-1,1],flat=[Math.PI/2,0,0],side=[0,-Math.PI/2,0];
 function plate(p,d,c,z=0,rot){k.ext(p,d,c,[0,0,z],rot,undefined,.004)}
 function jewel(x,y,z,s){g.gem(s,C,[x,y,z],[.83,1.25,.8])}
 function hoop(x,y,z,R,w=.009){k.tor(R,w,O,[x,y,z],undefined,24)}
 function handle(a,b,w=.029){
   k.cyl(w,w*1.07,b-a,A,[0,(a+b)/2,0],undefined,10);
   for(const y of [a+.02,-.09,.09,b-.02])k.cyl(w*1.32,w*1.32,.026,O,[0,y,0],undefined,10);
   for(let j=-2;j<=2;j++)k.tor(w,.004,D,[0,j*.029,0],[1.4,0,0],10);
   jewel(0,a,0,w*1.15);
   if(b>.5){
     const y=b-.21;
     k.cyl(w*1.48,w*.97,.19,B,[0,y,0],undefined,8);
     for(const h of [y+.09,y-.09,a+.11,a+.15])k.tor(w*1.22,.008,O,[0,h,0],flat,12);
     for(const f of sides){
       jewel(0,y+.03,f*w*1.34,w*.62);
       if(i===0||i===1||u)plate([[0,y],[f*.082,y+.078],[f*.107,y+.183],[f*.045,y+.102],[0,y+.14]],.027,i===1?B:O);
       if(i===2||i===3)k.box(.022,.17,.04,O,[f*w,y+.024,0],undefined,.005);
     }
     if(i===4||u)hoop(0,a+.035,0,w*2.4);
   }
 }
 // Seis ornamentos com contornos próprios, na frente e no verso.
 function seal(y,z,R){
   for(const s of sides){
     const Z=s*z;
     k.cyl(R,R,.018,D,[0,y,Z],flat,[6,3,4,8,12,10][i]);
     hoop(0,y,Z,R,.011);
     const n=[3,4,4,6,2,8][i];
     for(let j=0;j<n;j++){
       const a=j*2*Math.PI/n;
       k.gem(R*.32,O,[Math.sin(a)*R,y+Math.cos(a)*R,Z],[.55,1.65,.52],[0,0,-a]);
     }
     jewel(0,y,Z+s*.012,R*.68);
   }
 }
 if(cls==='espada'){
   handle(-.23,.15);
   const profiles=[
    [[-.05,.13],[-.07,.56],[-.04,.83],[.115,1.12],[.069,.83],[.097,.67],[.052,.71],[.064,.13]],
    [[-.04,.14],[-.043,.49],[-.09,.43],[.015,1.18],[.055,.63],[.092,.68],[.038,.14]],
    [[-.09,.13],[-.102,.87],[-.055,1.02],[.05,1.02],[.101,.88],[.09,.13]],
    [[-.065,.13],[-.08,.61],[-.144,.81],[-.117,1.11],[.104,.98],[.115,.56],[.067,.61],[.07,.13]],
    [[-.064,.13],[-.108,.91],[-.06,1.15],[0,.74],[.07,1.15],[.102,.94],[.065,.13]],
    [[-.055,.13],[-.107,.29],[-.053,.35],[-.075,.88],[0,1.21],[.075,.88],[.053,.35],[.107,.29],[.055,.13]]
   ];
   plate(profiles[i],.045,B);
   for(const s of sides){
     plate([[-.032,.15],[0,i===4?.65:.94],[.03,.15]],.009,A,s*.026);
     const h=[.28,.04,.16,.31,.02,.37][i];
     plate([[0,.09],[s*.19,h-.042],[s*.24,h],[s*.11,.164],[0,.18]],.056,O);
     if(u)hoop(0,.21,s*.032,.114);
   }
   if(u)for(const f of sides)for(let j=0;j<3;j++)plate([[0,.15],[f*(.235-.043*j),.222+.11*j],[f*.077,.2+.051*j]],.034,j===1?B:O);
   seal(.145,.048,.064);
 }else if(cls==='arco'){
   const path=[[.18,.23,.19,.05,.12],[.18,.25,.06,.16,.04],[.18,.21,.21,.04,.04],[.18,.13,.24,.12,.02],[.18,.29,.23,.09,.16],[.18,.25,.22,.11,.015]][i];
   const H=[.66,.71,.62,.68,.69,.74][i];
   k.cyl(.003,.003,H*2,D,[0,0,path[4]],undefined,6);
   k.cyl(.036,.036,.29,D,[0,0,.18]);
   for(const s of sides){
     const P=path.map((z,j)=>[z,s*j*H/4]);
     const strip=w=>P.map(([z,y])=>[z+w,y]).concat(P.slice().reverse().map(([z,y])=>[z-w,y]));
     plate(strip(i===2?.046:.028),.056,B,0,side);
     plate(strip(.009),.071,O,0,side);
     for(let a=0;a<[2,3,1,4,2,5][i];a++){
       const y=.18+a*.065,z=path[1]+.01;
       plate([[z-.065,s*y],[z+.05,s*(y+.085)],[z+.16-a*.016,s*(y+.183)],[z+.046,s*(y+.045)]],.032,a%2?O:A,0,side);
     }
     jewel(0,s*H,path[4],.034);jewel(0,s*.17,path[1],.048);
   }
 }else if(cls==='pist'){
   k.box(.063,.205,.08,A,[0,-.057,.024],[.26,0,0],.012);
   k.tor(.04,.007,O,[0,.056,.049],side,14);
   k.box(.089,.175,.115,A,[0,.102,-.032],undefined,.012);
   const R=[.029,.024,.046,.038,.033,.037][i];
   k.cyl(R,R*1.18,.29,B,[0,.313,-.052],undefined,10);
   for(const y of [.208,.438])k.cyl(R*1.25,R*1.25,.033,O,[0,y,-.052],undefined,10);
   k.cyl(R*.71,R*.71,.009,'#191322',[0,.459,-.052]);
   if(i===2)k.box(.101,.208,.11,A,[0,.311,-.052],undefined,.012);
   if(i===3||u)k.cyl(.066,.066,.114,O,[0,.119,-.032],undefined,8);
   if(i===4)k.tor(.081,.014,O,[0,.275,-.05],side,24);
   for(const s of sides){
     k.tor(.037,.008,O,[s*.05,.113,-.034],side,12);
     jewel(s*.056,.113,-.034,.027);
     if(u)for(let j=0;j<5;j++){const a=j*1.257;k.gem(.02,O,[s*.063,.113+.036*Math.cos(a),-.034+.036*Math.sin(a)],[.55,1.5,.6],[a,0,0])}
   }
   for(let j=0;j<[2,3,1,5,1,2][i];j++){
     const y=.16+j*.045;
     plate([[-.07,y],[-.11,y+.084],[-.15+i*.009,y-.025]],.054,j%2?O:A,0,side);
   }
 }else if(cls==='malog'){
   handle(-.44,.96,.04);
   const W=[.27,.245,.31,.26,.22,.285][i],H=[.125,.107,.159,.15,.118,.142][i];
   k.cyl(H,H,W*2,A,[0,.88,0],[0,0,1.571],[10,6,4,8,12,8][i]);
   for(const s of sides){
     for(const f of [.67,1])k.cyl(H*1.27,H*1.27,.058,f===1?B:O,[s*W*f,.88,0],[0,0,1.571],i===2?4:8);
     if(i===1||i===4||u)plate([[s*.05,.92],[s*.19,1.03],[s*.235,1.19],[s*.11,1.084]],.093,O);
     if(i===3)for(let j=-1;j<=1;j++)g.box(.014,.2,.27,C,[s*(.12+j*.033),.88,0]);
   }
   if(i===0)for(const f of sides)plate([[f*.09,.94],[f*.18,1.15],[f*.25,1.19],[f*.2,.92]],.085,B);
   if(i===2)for(const f of sides)k.box(.17,.35,.31,B,[f*.249,.88,0],undefined,.025);
   if(i===3)for(let j=-1;j<=1;j++){k.cyl(.041,.049,.22,A,[j*.102,1.048,0],undefined,8);g.cyl(.043,.043,.019,C,[j*.102,1.137,0]);}
   if(i===4)for(const f of sides)hoop(f*.177,.88,0,.164,.027);
   if(u)for(const f of sides){
     k.cyl(.07,.156,.18,B,[f*.385,.88,0],[0,0,-f*1.571],6);
     plate([[0,.63],[f*.195,.82],[0,1.11]],.29,A);
     jewel(0,.88,f*.152,.119);
   }
   seal(.88,u?.16:H,.11);
 }else if(cls==='reaper'){
   handle(-.59,1.035);
   const X=[.68,.76,.59,.65,.73,.78][i],Y=[.48,.67,.61,.39,.32,.43][i];
   const blade=[[-.12,.87],[0,1.014],[X*.48,.957],[X*.84,.822],[X,Y],[X*.69,.731],[X*.35,.81],[0,.797]];
   plate(blade,.048,B);
   for(const s of sides)plate([[0,.998],[X*.47,.944],[X*.83,.812],[X,Y],[X*.76,.789],[X*.42,.898],[0,.912]],.009,A,s*.026);
   for(let j=0;j<[2,3,1,4,2,5][i];j++){
     const x=.06+j*.069;
     plate([[x,.93],[x+.084,1.09-j*.03],[x+.09,.91]],.026,j%2?A:O);
   }
   if(u||i===4)hoop(0,.92,0,.163);
   if(u||i===1)plate([[0,.927],[-.23,1.014],[-.38,.905],[-.196,.936],[-.045,.837]],.035,B);
   if(u)plate([[0,.824],[.35,.742],[.59,.494],[.303,.663],[0,.752]],.03,O);
   seal(.915,.05,.085);
 }else if(cls==='eng'){
   handle(-.56,.7,.052);
   k.box(.135,.31,.09,A,[0,.55,0],undefined,.014);
   const gap=[.095,.082,.121,.11,.076,.102][i];
   for(const s of sides){
     const y=.68+s*gap;
     plate([[-.11,.68],[-.14,y+s*.046],[.095,y+s*.09],[.225,y+s*.034],[.187,y],[.012,y],[0,.68]],.096,B);
     for(let j=0;j<[3,2,1,4,2,5][i];j++)k.box(.023,.032,.1,O,[.052+.031*j,y,0]);
   }
   if(i===4||u)hoop(-.055,.68,0,.165,.023);
   if(i===1||i===3)k.cyl(.03,.03,.34,O,[-.094,.42,0]);
   if(i===0)plate([[-.11,.52],[-.24,.755],[-.211,.94],[-.105,.73]],.063,O);
   if(i===1)plate([[-.09,.58],[-.255,.694],[-.139,.691],[-.224,.854],[-.049,.74]],.05,B);
   if(i===2){k.box(.16,.46,.147,A,[-.124,.675,0],undefined,.018);for(let j=-2;j<=2;j++)k.box(.184,.025,.163,O,[-.124,.675+j*.083,0]);}
   if(i===3)for(const f of sides){k.box(.23,.091,.135,A,[.082,.68+f*.154,0],undefined,.014);g.box(.181,.022,.143,C,[.082,.68+f*.154,0]);}
   if(u)for(let j=0;j<9;j++){const a=j*.3927;k.box(.055,.071,.078,O,[-.055-.177*Math.sin(a),.68+.177*Math.cos(a),0],[0,0,a]);}
   seal(.655,.065,.087);
 }else{
   const dark=cls==='necro', y=dark?.865:.838;
   handle(-.51,y-.09);
   for(const s of sides){
     const w=[.156,.199,.145,.164,.191,.169][i],a=dark?-1:1;
     const shapes=[
       [[0,-.18],[.14,-.06],[.18,.166],[.071,.043]],
       [[0,-.18],[.21,.06],[.135,.03],[.186,.223],[.052,-.041]],
       [[0,-.194],[.184,0],[0,.201],[0,.146],[.125,0],[0,-.13]],
       [[0,-.184],[.158,-.055],[.124,.165],[.072,-.035]],
       [[0,-.213],[.16,-.123],[.195,.045],[.089,.208],[.121,.015],[.08,-.091]],
       [[0,-.172],[.131,-.08],[.151,.066],[.083,-.03]]
     ];
     plate(shapes[i].map(([x,v])=>[x*s,y+a*v]),.049,B);
     if(i===4||!dark&&u)hoop(s*(u?.116:.037),y+(u?.057:0),0,u?.078:.151);
     if(dark){k.cyl(.006,.006,.235,O,[s*w*.65,y-.108,0]);jewel(s*w*.65,y-.24,0,.03)}
   }
   if(dark){
     k.ball(.095,'#fff0c9',[0,y,0],[1,1,.82]);k.box(.103,.055,.088,B,[0,y-.075,0]);
     for(const s of sides)for(const z of sides)jewel(.039*s,y,z*.069,.028);
     if(u){k.cyl(.041,.046,.143,'#ffedbd',[0,y+.134,0]);jewel(0,y+.246,0,.048)}
   }else{
     if(u)hoop(0,y+.155,0,.068);
     if(u)for(const f of sides)jewel(f*.116,y+.057,0,.035);
     jewel(0,y,0,.086);seal(y-.15,.036,.049);
   }
 }
 return true;
}

