// Cor do céu num lugar só: o céu desenha com ela, a água reflete com ela e a névoa se ilumina com o mesmo sol
import * as THREE from 'three';
export const CEU = { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, clouds: { value: null } };
// top, bot: cores da hora; s: luz do sol; lightDir: direção dele; n: noite; rain: chuva
export const CEU_GL = `uniform vec3 top,bot,s,lightDir;uniform float n,rain;uniform sampler2D clouds;
float poente(){return smoothstep(.55,.82,(s.r-s.b)/max(s.r,.05))*(1.-n)*(1.-rain*.8);}
vec3 ceuBase(vec3 d,float claro){float y=max(d.y,0.),dia=(1.-n)*claro;vec3 c=mix(bot,top,pow(y,.52));
c=mix(c,mix(vec3(.012,.38,1.),vec3(.006,.048,.62),smoothstep(.04,.52,y)),dia*smoothstep(.0,.135,y)*smoothstep(.26,.57,s.b));
float k=poente(),m=dot(normalize(d.xz+1e-5),normalize(lightDir.xz));
c=mix(c,vec3(1.02,.34,.1),k*pow(max(m,0.),1.6)*exp(-y*3.6)*.72);c=mix(c,vec3(.62,.25,.5),k*pow(max(-m,0.),1.2)*exp(-pow((y-.17)*5.,2.))*.55);c=mix(c,vec3(.16,.13,.46),k*smoothstep(.25,.95,y)*.5);return c;}
vec3 halo(vec3 d){float e=length(d-lightDir),l=smoothstep(.42,.78,n);return mix(vec3(1.,.65,.21),vec3(.27,.48,1.),l)*(.36*exp(-e*7.)+.9*exp(-e*34.)+(1.-l)*1.5*exp(-e*70.));}`;
