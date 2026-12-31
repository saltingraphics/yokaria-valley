// As 10 katanas do Yoka Studio, no acabamento do jogo. Desenho e movimento são os de lá; aqui tudo vira uma malha só.
import * as T from 'three'
import {oficinaU} from './malhauna.js'
export const katanas=[
 ['Junco de Prata','234239','81c08a','93b6be',.073,.036,.94],
 ['Grou da Geada','274073','cbefff','668ec9',.119,.039,1.01],
 ['Rosa do Poente','761b4f','ff90ad','a06188',.088,.044,.89],
 ['Dente da Caldeira','372537','ff622e','603443',.148,.058,.99],
 ['Crescente de Jade','0d4143','61f3c7','149897',.187,.043,.97],
 ['Trilho de Cobre','503426','ffb340','95705a',.044,.052,1.02],
 ['Chuva de Penas','343154','b19bfc','635da0',.111,.037,1.076],
 ['Maré de Safira','132865','39d9ff','2870ba',.167,.048,1.035],
 ['Sol Partido • Única','3d1129','ff414a','6b1732',.151,.054,1.04],
 ['Órbita do Vazio • Única','211646','70ffff','613dba',.106,.049,1.063]
].map(([n,...cfg],i)=>({c:'katana',k:'katana-'+(i+10),n,i,cfg,unica:i>=8}))
const {sin,cos,PI}=Math,tau=PI*2
export function forjar(i,brilho){
 const {n,cfg:[base,acento,aco,cur,d,len],unica}=katanas[i]
 const a='#'+base,c='#'+acento,L='!'+c,S='#edf4ff',K='#161329',G=i===1||i===6||i===9?S:'#ffcd72'
 const g=new T.Group(),F=oficinaU('katana'+i,new Set(['#ffcd72','#edf4ff','#'+aco])),{oval:o,anel:r,bloco:b,gema:m,ponta:p,haste:h,folha:f}=F
 g.name=n
 const aro=(q,col,y,R,t)=>r(q,col,0,y,0,R,t,PI/2)
 const duplo=fn=>[-1,1].forEach(fn)
 p(g,a,[0,-.212,0],[0,.134,0],.026,.026,16)
 for(let j=0;j<11;j++){
  const y=-.193+j*.029
  duplo(s=>{
   m(g,c,0,y,s*.026,.011,.014,.002)
   for(const k of [-1,1])p(g,j%3?K:G,[.024*k,y,s*.013],[0,y+.017,s*.028],.004,.004,6)
  })
 }
 for(const y of [-.217,-.189,.107,.13,.164]){p(g,G,[0,y-.008,0],[0,y+.008,0],.032,.032,14);aro(g,a,y,.032,.003)}
 m(g,c,0,-.235,0,.023,.035,.023)
 const guarda=new T.Group();g.add(guarda);guarda.position.y=.141
 const q=guarda
 p(q,a,[0,-.014,0],[0,.014,0],.067,.067,20)
 aro(q,G,0,.066,.007)
 switch(i){
  case 0:duplo(s=>{f(q,c,0,0,0,.134*s,.045,0,.034,0);r(q,G,.079*s,0,0,.037,.008,1.57)});break
  case 1:duplo(s=>{for(let j=0;j<4;j++)f(q,j%2?G:c,0,0,0,s*(.185-j*.027),.101-j*.053,.018*j,.028,0)});break
  case 2:for(let j=0;j<6;j++){const u=tau*j/6;o(q,c,.074*sin(u),0,.074*cos(u),.039,.015,.055,0,0,u);m(q,G,.109*sin(u),.011,.109*cos(u),.018)}break
  case 3:duplo(s=>{h(q,K,[[0,0,0,.035],[s*.123,.016,0,.038],[s*.15,.147,0,.001]],6,true);m(q,L,s*.117,.043,.028,.017,.066,.014,-s*.298)});break
  case 4:r(q,c,.026,0,0,.112,.019,1.57);r(q,G,-.032,0,0,.103,.009,1.57);duplo(s=>m(q,G,s*.146,0,0,.049,.023,.027));break
  case 5:aro(q,G,0,.1,.022);for(let j=0;j<12;j++){let u=j*tau/12;b(q,j%2?a:G,.119*sin(u),0,.119*cos(u),.031,.031,.047,0,0,u)}break
  case 6:duplo(s=>{for(let j=0;j<5;j++)m(q,j%2?G:c,s*(.075+j*.022),.048*j-.068,0,.029,.079,.021,-s*.543)});break
  case 7:duplo(s=>{h(q,c,[[0,0,0,.034],[s*.11,.01,0,.021],[s*.141,s*.064,0,.031],[s*.094,s*.071,0,.004]]);r(q,G,.121*s,s*.047,0,.045,.007)});break
  case 8:r(q,G,0,.034,0,.127,.016);r(q,L,0,.034,0,.147,.005);for(let j=0;j<14;j++){let u=j*tau/14;m(q,j%2?G:c,.15*sin(u),.034+.15*cos(u),0,.029,j%2?.089:.042,.018,-u)}break
  case 9:duplo(s=>{r(q,G,0,.063,0,.14,.008,0,s*.65);m(q,L,s*.119,.055,0,.03,.084,.035);f(q,'#995bff',0,0,0,.23*s,.26,0,.06,0)});break
 }
 // Seções da lâmina, filete de têmpera e relevo de cada face acompanham a curvatura.
 const point=(t,f=0,z=0)=>[cur*t*t+d*f*(1-t*.25)*Math.min(1,(1-t)*14),.162+len*t,z]
 function faixa(col,x,z,w,t0=0,t1=1,onda=0){
  const pts=[]
  for(let j=0;j<=40;j++){
   const t=t0+(t1-t0)*j/40,F=Math.min(1,(1-t)*14)
   pts.push([...point(t,x+onda*sin(t*(30+i)),z*F),w*F,(x===0?.014:.006)*F])
  }
  h(g,col,pts,6,true)
 }
 faixa('#'+aco,0,0,d);faixa(S,.786,0,d*.255);faixa(G,-.874,0,d*.092)
 duplo(s=>{
  faixa(unica?L:c,.234,.011*s,.0037,.035,.976,.093)
  for(let k=0;k<(unica?11:4);k++)m(g,k%2?G:unica?L:K,...point(.061+k*(unica?.081:.037),-.25,.013*s),d*.219,.015,.004,-.153)
 })
 b(g,G,0,.187,0,d*2.13,.053,.038);duplo(s=>m(g,c,0,.189,.022*s,.018,.028,.009))
 const pend=new T.Group();g.add(pend);pend.position.y=-.223
 if(i%2||i===8){
  r(pend,G,0,-.02,0,.024,.006)
  for(let k=0;k<3;k++)o(pend,k%2?G:c,0,-.058-k*.021,0,.013)
  for(let k=-2;k<=2;k++)p(pend,k%2?a:c,[0,-.11,0],[k*.018,-.192-.016*cos(k),0],.008,.006)
 }
 const sat=[]
 if(unica)for(let j=0;j<11;j++){
  const u=new T.Group();g.add(u);sat.push(u)
  if(i===8){f(u,j%2?L:'#ff9c37',0,0,0,-.042,.132,.01,.033,.005);m(u,'!#ffe597',0,.038,.022,.009,.047,.007)}
  else{m(u,j%2?L:'#c594ff',0,0,0,.021,.058,.021);if(j%3===0)r(u,G,0,0,0,.044,.005,1.57)}
 }
 const M=F.fim(g,brilho)
 // a mão do herói mede a arma pela primeira peça dela: a lâmina vem na frente
 {const x=M.L.find(o=>o.material.metalness>.5)||M.L[0],c=g.children;c.splice(c.indexOf(x),1);c.unshift(x)}
 let t=0
 return {g,tick(dt){
  t+=dt;pend.rotation.z=.316*sin(t*3.14)+.284
  if(unica)guarda.rotation.y=t*(i===8?1.26:-1.56)
  sat.forEach((u,k)=>{
   const v=(k/11+t*.31)%1,ang=13*v-t*3
   u.position.set(...point(.042+v*.918,0));u.position.x+=i===8?-.046:.092*cos(ang);u.position.z=i===8?.021*sin(ang):.092*sin(ang)
   u.rotation.set(.18*sin(ang),ang,.25*cos(ang));u.scale.setScalar(sin(v*PI)**.58)
  })
 },solta:M.solta,assa:M.assa}
}
