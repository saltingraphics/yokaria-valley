import * as T from 'three';
import {MV} from './golpes.js';
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const V=()=>new T.Vector3(), delta=V(),elbow=V(),pole=V(),dir=V(),goal=V(),unit=V(),temp=V(),q=new T.Quaternion(),z=new T.Vector3(0,0,1);
// IK analítica em coordenadas do tórax. O cotovelo abre para fora do corpo.
function arm(b,n,target){
 const a=b[n+'a'],e=b[n+'e'],h=b[n+'h'],A=e.o.length(),B=h.o.length();
 delta.subVectors(target,a.position);
 const d=Math.min(delta.length(),A+B-.001);
 delta.normalize();
 const along=(A*A-B*B+d*d)/(2*d);
 pole.set(n==='r'?-1:1,-.91,-.49);
 pole.addScaledVector(delta,-pole.dot(delta)).normalize();
 elbow.copy(delta).multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,A*A-along*along)));
 a.quaternion.setFromUnitVectors(temp.copy(e.o).normalize(),unit.copy(elbow).normalize());
 e.quaternion.setFromUnitVectors(temp.copy(h.o).normalize(),delta.multiplyScalar(d).sub(elbow).normalize().applyQuaternion(q.copy(a.quaternion).invert()));
 h.quaternion.copy(a.quaternion).multiply(e.quaternion).invert().multiply(q.setFromUnitVectors(z,dir));
}
export function oniPose(m,dt,st,mv){
 const b=m.b,t=m.tt,M=MV[mv],combo=mv==='kanabo',hit=combo||mv==='clava';
 const w=hit?(st===2?ease(t/(M.w*.52)):st===3?1:st===4?1-ease(t/(M.r*.82)):0):0;
 const blend=m.grip=(m.grip||0)+(w-(m.grip||0))*(1-Math.exp(-18*dt));
 if(blend<.001)return;
 // Passe pelo centro no impacto. A segunda varrida volta pelo lado oposto.
 const arc=st===2?-1+ease((t/M.w-.73)/.27):st===3?ease(t/.15)-(combo?2*ease((t-M.volta+.16)/.32):0):combo?-1:1;
 const swing=arc*blend;
 b.chest.rotation.y= b.chest.rotation.y*(1-blend)+swing*.69;
 b.spine.rotation.y+=swing*.22;
 b.head.rotation.y-=swing*.62;
 b.jaw.rotation.x+=.18*blend;
 const saves=m.rest||(m.rest=Array.from({length:6},()=>new T.Quaternion()));
 const list=['ra','re','rh','la','le','lh'];
 list.forEach((n,i)=>saves[i].copy(b[n].quaternion));
 dir.set(.39+.35*arc,.19-.26*arc,1).normalize();
 goal.set(-.115+.13*arc,.128+.112*arc*arc,.431);
 arm(b,'r',goal);arm(b,'l',goal.addScaledVector(dir,.234));
 list.forEach((n,i)=>b[n].quaternion.slerp(saves[i],1-blend));
}
export function silkPose(m,dt,st,mv){
 const b=m.b,t=m.tt,M=MV[mv]||{},jump=mv==='pulo',air=jump&&st===3?4*clamp(t/M.s)*(1-clamp(t/M.s)):0;
 const load=st===2?ease(t/(M.w||.6)):st===3?1:st===4?1-ease(t/.42):0;
 const lift=air*1.12;
 b.root.position.y+=lift;
 if(jump&&st===4)b.root.position.y-=.156*Math.sin(Math.PI*clamp(t/.26));
 b.n2.rotation.x+=.094*Math.sin(2*m.t)+load*.36;
 b.head.rotation.x-=load*.31;
 for(let j=0;j<4;j++){
   const s=j<2?-1:1,k='silk'+j,cycle=m.ph*6.283+(j===0||j===3?0:Math.PI);
   const step=Math.max(0,Math.sin(cycle))*m.run;
   b[k].rotation.z=s*(.26*step+.31*air+.041*Math.sin(m.t*2+j));
   b[k].rotation.y=s*.27*Math.cos(cycle)*m.run;
   b[k+'k'].rotation.z=-s*(.24*step+.54*air);
 }
 for(const s of [-1,1]){
   const n=s<0?'sr':'sl';
   b[n].rotation.z=s*(.082*Math.sin(m.t*2+s)+load*.58);
   b[n].rotation.x=.075*Math.sin(m.t*2.3+s)-load*.51;
   b[n+'e'].rotation.x=-.13+.12*Math.cos(m.t*2.3+s)-load*.48;
 }
}
