import * as T from 'three';
// Unidades do Lumiar. Origem no centro da pega, cabo em +Y, lado de trabalho em +X.
const nomes=[
 ['Machado do Bosque','Machado de Cobre','Machado da Geada','Machado do Sol Partido'],
 ['Picareta de Galeria','Picareta do Engenho','Picareta de Safira','Picareta Estelar'],
 ['Vara de Bambu','Vara do Porto','Vara da Maré','Vara do Dragão Lunar']
];
export const coleta=nomes.flatMap((l,f)=>l.map((nome,i)=>({c:'coleta',k:['machado','picareta','vara'][f]+'-'+(i+1),f,nivel:i+1,n:'Nv. '+(i+1)+' • '+nome})));
const cores=[
 [0x945031,0x492a28,0x697686,0xe0b77c,0xe2edee,0xfecc72],
 [0x6f3524,0x272638,0x34435a,0xe0803e,0xffdfa7,0x7afac4],
 [0x203c61,0x10192f,0x23758c,0xeac46a,0xbdfcff,0x29ebff],
 [0x432454,0x211632,0x6e3f9a,0xffb942,0xffefba,0xff69cf]
];
export function criarFerramenta(it){
 const i=it.nivel-1,f=it.f,g=new T.Group(),mats=new Map(),[madeira,couro,aco,ouro,fio,gema]=cores[i];
 g.name=it.k;g.userData={nivel:it.nivel,tipo:it.k.split('-')[0],encaixe:'pega'};
 function mesh(geo,c,x=0,y=0,z=0,parent=g){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,metalness:c===ouro||c===aco ? .32:.04,roughness:c===madeira ? .84:.43,emissive:c===gema?c:0,emissiveIntensity:.44}));
  const o=new T.Mesh(geo,mats.get(c));o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;
 }
 const vec=p=>new T.Vector3(...p);
 function tubo(a,b,r,c,top=r,n=12){
  const A=vec(a),B=vec(b),d=B.clone().sub(A),m=mesh(new T.CylinderGeometry(top,r,d.length(),n),c);
  m.position.lerpVectors(A,B,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;
 }
 const aro=(x,y,z,r,w,c)=>mesh(new T.TorusGeometry(r,w,7,28),c,x,y,z);
 const faixa=(y,r,h,c)=>tubo([0,y-h/2,0],[0,y+h/2,0],r,c);
 const linha=(pts,r,c)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(vec)),Math.max(15,pts.length*2),r,7,false),c);
 function chapa(pts,c,d,z=0){
  const forma=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));
  const b=Math.min(.012,d*.19);
  return mesh(new T.ExtrudeGeometry(forma,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2}),c,0,0,z-d/2);
 }
 function joia(x,y,z,r,c= gema){const m=mesh(new T.OctahedronGeometry(r),c,x,y,z);m.scale.y=1.46;return m}
 const H=f===2?1.48+i*.19:.6+i*.092;
 tubo([0,-.255,0],[0,f===2 ? .36:H+.1,0],.048,madeira,.036);
 faixa(-.22,.061,.062,ouro);faixa(-.256,.05,.024,couro);faixa(.144,.059,.036,ouro);
 faixa(-.036,.051,.305,couro);
 for(let j=0;j<9;j++)faixa(-.177+j*.034,.053,.011,j%3===0?ouro:madeira).rotation.z=.17;
 if(i>0){faixa(.19,.047,.022,aco);joia(0,-.3,0,.045);for(let j=0;j<i;j++)faixa(.245+j*.045,.045,.018,ouro)}
 if(f!==2){
  const y=H;
  if(f===0){
   const perfiles=[
    [[-.14,.072],[.11,.067],[.31,.122],[.348,.04],[.37,-.08],[.35,-.19],[.153,-.09],[-.14,-.058]],
    [[-.15,.096],[.11,.086],[.38,.19],[.45,.08],[.449,-.08],[.394,-.222],[.26,-.327],[.267,-.16],[.114,-.06],[-.15,-.075]],
    [[-.075,.074],[.12,.097],[.384,.24],[.485,.083],[.491,-.105],[.402,-.265],[.27,-.35],[.311,-.17],[.193,-.071],[-.075,-.065]],
    [[-.03,.089],[.18,.124],[.258,.234],[.45,.304],[.39,.172],[.536,.08],[.542,-.126],[.415,-.291],[.204,-.432],[.29,-.232],[.16,-.093],[-.03,-.082]]
   ];
   for(const side of i===3?[1,-1]:[1]){
    const map=pts=>pts.map(([x,h])=>[x*side,y+h]);
    const pts=perfiles[i];chapa(map(pts),fio,.063);
    chapa(map(pts.map(([x,h])=>[x*.84,h*.84])),aco,.096);
    for(const z of [-.058,.058]){
     const p=map([[.06,.033],[.195,.04],[.285,.082],[.227,.005],[.31,-.075],[.143,-.026],[.058,-.04]]);
     chapa(p,i?ouro:couro,.008,z);
     if(i>=2)joia(.288*side,y+.005,z*1.12,.035);
    }
   }
   if(i===2){chapa([[-.02,y+.083],[-.28,y+.192],[-.18,y+.01],[-.25,y-.151],[0,y-.06]],ouro,.073);joia(-.17,y,.048,.063)}
  }else{
   for(const side of [1,-1]){
    const comprimento=(.47+.069*i)*(side<0&&i===1 ? .71:1);
    const curva=(t,l=0)=>[side*t*comprimento,y+.074*Math.sin(t*Math.PI)-(.12+i*.043)*t*t+l];
    const borda=(esc)=>{const pts=[];for(const s of [1,-1])for(let j=0;j<=12;j++){
     const t=s===1?j/12:1-j/12,w=side<0&&i===1 ? .058+.036*t:.082*(1-t*.88);
     pts.push(curva(t*esc,s*w*esc));
    }return pts};
    chapa(borda(1),i===2?gema:fio,.052);chapa(borda(.78),aco,.084);
    for(const z of [-.052,.052])linha([.06,.24,.45,.64].map(t=>[...curva(t),z]),.009,i?ouro:couro);
    if(i>=2)for(let j=0;j<i;j++){const [x,h]=curva(.28+.129*j,.06);joia(x,h,0,.052-j*.007,j%2?ouro:gema)}
    if(i===1){const [x,h]=curva(.38);aro(x,h,.06,.039,.011,ouro);joia(x,h,.066,.019)}
   }
  }
  faixa(y,.094,.208,couro);for(const off of [-.109,.103])faixa(y+off,.104,.032,ouro);
  for(const side of [-1,1]){
   if(!i)tubo([0,y,0],[0,y,.104*side],.029,ouro);
   else{aro(0,y,.098*side,.079,.016,ouro);joia(0,y,.111*side,.066)}
  }
  if(i===3){joia(0,y+.216,0,.088);faixa(y-.2,.065,.043,ouro)}
 }else{
  const pt=t=>[.34*t*t*t,.32+(H-.32)*t,0];
  const count=5+i;
  for(let j=0;j<count;j++){
   const t=j/count,a=pt(t),b=pt((j+1)/count),r=.034-.022*t;
   tubo(a,b,r,i&&j%2?aco:madeira,r-.022/count);
   tubo(a,pt(t+.017),r+.006,ouro);
   if(i||j%2===0)aro(a[0]+r+.025,a[1],0,.027,.007,ouro);
  }
  const tip=pt(1);aro(.35,H,0,.026,.006,ouro);
  if(i){
   tubo([0,.248,0],[.134,.212,0],.016,ouro);
   tubo([.155,.202,-.055],[.155,.202,.055],.083,couro);
   for(const z of [-.059,.059]){aro(.155,.202,z,.081,.012,ouro);joia(.155,.202,z,.035)}
   tubo([.155,.202,.078],[.218,.14,.08],.011,ouro);tubo([.218,.14,.07],[.218,.14,.135],.022,madeira);
   if(i>=2)for(const side of [-1,1])chapa([[-.01,.29],[-.15,.21],[-.083,.353],[-.146,.497],[-.035,.433],[.01,.52]],side===1?aco:ouro,.028,side*.026);
   if(i===3){linha([[-.09,.35,.05],[.013,.51,.048],[-.123,.67,.031],[-.04,.8,0],[.041,.87,0]],.023,ouro);joia(-.1,.68,.036,.068)}
  }
  linha([[i ? .17:.061,.3,0],...Array.from({length:count},(_,j)=>{const t=j/count,[x,y]=pt(t);return [x+.059-.022*t,y,0]}),tip],.004,fio);
  const x=.51+i*.025,y=.32+i*.045;
  linha([tip,[x-.039,H-.175,0],[x,(H+y)/2,0],[x,y,0]],.005,i===3?gema:0xf6efd5);
  tubo([x,y-.11,0],[x,y+.15,0],.009,couro);
  tubo([x,y-.071,0],[x,y,0],.011,fio,.053);
  tubo([x,y,0],[x,y+.086,0],.053,i>=2?gema:0xf74936,.01);
  linha([[x,y-.1,0],[x,y-.2,0],[x+.042,y-.22,0],[x+.067,y-.162,0]],.008,ouro);
  if(i===3)for(const side of [-1,1])joia(x+side*.065,y,.012,.037,ouro);
 }
 const pega=new T.Object3D();pega.name='pega';g.add(pega);
 return {g,solta(){g.traverse(o=>o.geometry?.dispose());mats.forEach(m=>m.dispose())}};
}
export function mostraColeta(it){
 const item=criarFerramenta(it),g=new T.Group();
 item.g.rotation.z=it.f===2 ? .24:-.23;g.add(item.g);
 const b=new T.Box3().setFromObject(g);
 item.g.position.set(-(b.max.x+b.min.x)/2,.06-b.min.y,0);
 return {g,tipo:'oficina',solta:item.solta,tick(){},painel({h3,bts,bt}){return [h3(['Lenha','Mineração','Pesca'][it.f]+' • Nível '+it.nivel),bts(coleta.filter(a=>a.f===it.f).map(a=>bt('Nv. '+a.nivel,()=>location.hash='modelos/coleta/'+a.k,{class:a.k===it.k?'on':''})))]}};
}
