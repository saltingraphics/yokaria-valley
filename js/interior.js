// Chão que reflete dentro das dungeons, desafios e salas: cada lugar tem o seu tanto de polimento e de poça, e a névoa baixa dele.
// O espelho é o mesmo do mar (reflexo.js), só que na altura do piso. Quem desenha é o material do chão (mats.js, opção chao).
import * as THREE from 'three';
import { AR, area } from './areas.js'; import { REF } from './reflexo.js';
// [polimento, poças, ondinha na poça, veios de gelo, névoa]
const N = [.12, .3, 0, 0, .7], P = {
  dfund: [.10, 1, 1, 0, .9], dgelo: [.62, .25, 0, 1, .9], dbibl: [.30, 0, 0, 0, .7], dcate: [.55, 0, 0, 0, .8], dcrip: [.12, .55, .5, 0, 1], draiz: [.04, .75, .7, 0, 1], ddrag: [.42, .8, 1, 0, .7], dobse: [.55, 0, 0, 0, .6], dcolm: [.42, .5, 0, 0, .7], dcirc: [.26, 0, 0, 0, .7],
  neve: [.5, .3, 0, .8, .7], cinzas: [.16, .35, 0, 0, .8], veu: [.42, .3, .4, 0, .8], engenho: [.22, .6, .4, 0, .7], ycasa: [.42, 0, 0, 0, .6], ynoite: [.3, .4, .5, 0, .8], yoka: [.05, .3, .5, 0, .6], dunas: [.14, 0, 0, 0, .6], abismo: [.12, .55, .5, 0, 1], tomada: [.12, .5, .5, 0, .9], brejo: [.03, .8, 1, 0, 1] };
export const CHAO = { uRef: REF.t, uRefM: REF.m, uEsp: { value: new THREE.Vector4() }, uEspF: { value: 0 }, uEspC: { value: new THREE.Color() } };
const ABERTA = { ilha: 1, vale: 1, horta: 1 };
export const interior = x => { const k = area(x), A = k && AR[k]; return !A || ABERTA[k] ? null : P[A.tm] || P[k] || (A.sn ? [.46, .25, .3, 0, .8] : N); };
// Todo quadro: acerta o chão para o lugar. Devolve a altura do piso, ou null fora
export function regula(x, forca, neb) { const q = interior(x); CHAO.uEspF.value = 0; if (!q) return null; CHAO.uEsp.value.set(q[0], q[1], q[2], q[3]); CHAO.uEspC.value.copy(neb); return forca > .01 ? 1 : null; }
export const CHAO_PARS = `uniform sampler2D uRef;uniform mat4 uRefM;uniform vec4 uEsp;uniform float uEspF;uniform vec3 uEspC;
float cr(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float cn(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(cr(i),cr(i+vec2(1,0)),f.x),mix(cr(i+vec2(0,1)),cr(i+vec2(1,1)),f.x),f.y);}
float cpo=0.;`;
// Antes do relevo: onde há poça, e terra ou gelo com altura
export const CHAO_NORMAL = `{vec2 q=vSf.yz+200.;cpo=smoothstep(.45,.57,cn(q*.11)*.62+cn(q*.31)*.26+cn(q*1.7)*.12)*uEsp.y*smoothstep(.93,.985,(vec4(normal,0.)*viewMatrix).y);
if(vSf.x<.5){float a=cn(q*1.3),b=cn(q*4.7),g=cn(q*13.);diffuseColor.rgb*=mix(.80+.26*a+.14*b,1.,uEsp.w*.6);sH+=(.05*a+.022*b+.006*g)*(1.-uEsp.w*.8);}
if(uEsp.w>0.){float e=abs(cn(q*.42+cn(q*1.1)*.8)-.5),v=abs(cn(q*1.25+7.+cn(q*2.7)*.5)-.5);float l=smoothstep(.022,.0,e)+smoothstep(.02,.0,v)*.45;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.25+vec3(.10,.15,.18),clamp(l,0.,1.)*uEsp.w*.7);sH-=l*.006*uEsp.w;}
sR=min(sR<0.?.80:sR,.92)*(1.-uEsp.x*.55);sH*=1.-cpo*.9;sR=mix(sR,.1,cpo);diffuseColor.rgb*=1.-.34*cpo;}`;
export const CHAO_LUZ = `if(uEspF>0.){vec3 V=normalize(cameraPosition-wP),nw=normalize((vec4(normal,0.)*viewMatrix).xyz);vec2 q=mod(wP.xz,500.);
vec2 on=(vec2(cn(q*3.1+uTime*.5),cn(q*3.1+9.-uTime*.45))-.5)*.05*uEsp.z*cpo+nw.xz*.05*(1.-cpo*.8);vec4 r=uRefM*vec4(wP,1.);vec2 u=r.xy/r.w+on;float D=length(cameraPosition-wP),bl=(1.-cpo)*(.010-.004*uEsp.x);
vec4 c=texture2D(uRef,u)*.28+texture2D(uRef,u+vec2(bl,bl*.6))*.18+texture2D(uRef,u+vec2(-bl,bl*.5))*.18+texture2D(uRef,u+vec2(bl*.4,-bl*1.3))*.18+texture2D(uRef,u+vec2(-bl*.6,bl*1.7))*.18;
c.rgb=min(c.rgb+uEspC*(1.-c.a),vec3(2.2));float f=pow(1.-saturate(V.y),3.),F=max((.26+.80*f)*uEsp.x*smoothstep(.35,.95,nw.y),(.20+.70*f)*cpo)*uEspF;
outgoingLight=mix(outgoingLight,c.rgb*mix(vec3(1.),.55+.75*diffuseColor.rgb,1.-cpo),F);}`;
