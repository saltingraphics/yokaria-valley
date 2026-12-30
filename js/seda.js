export const fios = `void main(){
          vec2 p=2.0*v-1.0;
          float r=length(p),a=atan(p.y,p.x+0.00001);
          float spoke=abs(sin(6.0*a))*r;
          float ring=abs(fract(5.0*r*(1.0-.05*cos(12.0*a)))-.5);
          float web=max(1.0-smoothstep(.015,.064,spoke),1.0-smoothstep(.025,.082,ring));
          float fade=(1.0-smoothstep(.71,1.,u))*(1.0-smoothstep(.89,1.,r));
          gl_FragColor=vec4(c*(web+.085)*fade,1.);
        }`;
