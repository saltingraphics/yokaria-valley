// Luz de verdade nos materiais: cada superfície tem aspereza, quanto é metal, relevo e desgaste, e devolve o sol e o céu conforme isso.
// Fica por cima da pintura do jogo: a cor e os degraus de sombra continuam os mesmos (mats.js). No modo leve nada disto entra.
// sH: altura em metros; sR: aspereza (0 espelho, 1 giz); sM: metal. Quem preenche é surf(), em mats.js
export const GGX = `float gD(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
float gV(float nl,float nv,float a){return .5/max(nl*(nv*(1.-a)+a)+nv*(nl*(1.-a)+a),1e-4);}
vec3 gF(vec3 f,float c){return f+(1.-f)*pow(1.-c,5.);}
vec3 gE(vec3 f,float r,float nv){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 k=vec2(-1.04,1.04)*a+q.zw;return f*k.x+k.y;}
vec3 bump(vec3 N,vec3 P,float h,float s){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,N),b=cross(N,x);float d=dot(x,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b)*s;float l=length(g)/(abs(d)+1e-9);g*=.75/max(.75,l);return normalize(abs(d)*N-g);}`;
export const PBR_PARS = GGX + `
// riscos finos em três direções, cada um com começo e fim
float risco(vec2 u){float s=0.;for(int i=0;i<3;i++){float a=float(i)*1.9+.5;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*u*vec2(1.6,9.)+float(i)*7.3;q.y+=n1(q*.4)*1.4;vec2 c=floor(q),f=fract(q);float h=h1(c+3.);s=max(s,step(.66,h)*smoothstep(.055,.0,abs(f.y-.2-.6*h1(c+9.)))*smoothstep(.0,.25,f.x)*smoothstep(1.,.5+.4*h,f.x));}return s;}
float pRo,pMe;vec3 pSp=vec3(0.);`;
export const PBR_NORMAL = o => {
  const ro = (o.ro ?? (o.rock ? .86 : .80)).toFixed(3), me = (o.me ?? 0).toFixed(3);
  return `vec3 gN=normal;{vec3 P=-vViewPosition;float ty=floor(vSf.x+.5),px=length(fwidth(vO)),pt=1.-smoothstep(.012,.06,px);pRo=sR<0.?${ro}:sR;pMe=max(sM,${me});
${o.map ? '' : `if(ty>.5||${me}>.1||${o.chao ? 'true' : 'false'}){vec2 u=${o.chao ? 'true' : 'ty>.5'}?vSf.yz:vec2(vO.x+vO.z*.8,vO.y+vO.z*.3)*2.2;
vec3 Px=dFdx(P),Py=dFdy(P);float cv=(dot(dFdx(gN),Px)+dot(dFdy(gN),Py))/(dot(Px,Px)+dot(Py,Py)+1e-7),us=0.;
if(ty<1.5||(ty>2.5&&ty<3.5)||ty>7.5||ty>1.5&&ty<2.5)us=smoothstep(8.,22.,cv)*smoothstep(.34,.62,n1(u*3.1+4.)*.7+n1(u*11.)*.3)*pt;
float rs=(ty<.5||ty>7.5||ty>1.5&&ty<2.5||ty>4.5&&ty<5.5)?risco(u)*pt:0.;
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.42,1.30,1.12)+.03,us*.62);diffuseColor.rgb*=1.+rs*(pMe>.3?.42:-.24);sH-=rs*.0022;pRo+=rs*.22-us*(pMe>.3?.12:-.06);
float sj=n1(u*1.9+3.)*.6+n1(u*6.3)*.4;pRo+=(sj-.5)*(pMe>.3?.34:.12);
normal=bump(normal,P,sH,pt*${o.rock ? '1.1' : '.9'});}`}
${o.rock ? 'if(vSf.x<.5){vec2 a=vO.xz*1.6+vO.y*.7;normal=bump(normal,P,.05*n1(a*2.3)+.02*n1(a*7.+vO.y),pt);}' : ''}
if(ty>.5&&ty<3.5||${o.rock ? 'true' : 'false'}){float up=(vec4(normal,0.)*viewMatrix).y,mo=uWet*smoothstep(-.1,.7,up);pRo=mix(pRo,.16,mo*.85);diffuseColor.rgb*=1.-.26*mo;}
pRo=clamp(pRo,.09,1.);}`;
};
// Entra logo depois das luzes: lt diz quanto do sol chega (sombra incluída)
export const PBR_LUZ = `{vec3 V=normalize(vViewPosition),F0=mix(vec3(.04),diffuseColor.rgb,pMe);float nv=saturate(dot(normal,V))+1e-3,a=pRo*pRo;
#if NUM_DIR_LIGHTS>0
{vec3 L=directionalLights[0].direction,Hh=normalize(L+V);float nl=saturate(dot(normal,L));vec3 F=gF(F0,saturate(dot(V,Hh)));pSp+=directionalLights[0].color*nl*min(gD(saturate(dot(normal,Hh)),max(a,.03))*gV(nl,nv,a),9.)*F*lt;
reflectedLight.directDiffuse*=mix(1.,clamp((dot(normal,L)+.3)/(max(dot(gN,L),0.)+.3),.5,1.45),.85)*(1.-F*.8);}
#endif
#if NUM_HEMI_LIGHTS>0
{vec3 R=reflect(-V,normal);float y=dot(R,hemisphereLights[0].direction),q=.12+pRo*.9;vec3 e=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,smoothstep(-q,q,y));e+=hemisphereLights[0].skyColor*pow(1.-abs(y),5.)*(1.-pRo)*.9;
#if NUM_DIR_LIGHTS>0
e+=directionalLights[0].color*.10*(1.-pRo)*smoothstep(-.1,.8,dot(R,directionalLights[0].direction));
#endif
pSp+=e*.42*gE(F0,pRo,nv)*mix(.5,1.,lt);}
#endif
// tochas e lanternas também brilham no que é liso
#if NUM_POINT_LIGHTS>0
for(int i=0;i<NUM_POINT_LIGHTS;i++){vec3 pc=pointLights[i].color;if(pc.r+pc.g+pc.b>.01){vec3 Lp=pointLights[i].position+vViewPosition;float dl=length(Lp);vec3 L=Lp/dl,Hh=normalize(L+V);float nl=saturate(dot(normal,L));pSp+=pc*getDistanceAttenuation(dl,pointLights[i].distance,pointLights[i].decay)*nl*min(gD(saturate(dot(normal,Hh)),max(a,.05))*gV(nl,nv,a),4.)*gF(F0,saturate(dot(V,Hh)));}}
#endif
float bv=pow(1.-nv,3.);if(vSf.x>5.5&&vSf.x<6.5)pSp+=diffuseColor.rgb*reflectedLight.indirectDiffuse*bv*1.6;
reflectedLight.directDiffuse*=1.-pMe*.62;reflectedLight.indirectDiffuse*=1.-pMe*.5;}`;
