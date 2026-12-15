import { gravity } from './gravity.js';
import { TAIL } from './space.js';

// The planet and atmosphere share a ray/sphere intersection. Measure distances
// in radii so the limb stays stable from the lower stratosphere to deep space.
export const planetLight=`
  float n(vec2 p){return texture2D(uField,p).r;}
  float hash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  vec2 spin(vec2 p,float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c)*p;}
  float stars(vec2 p,float scale){
    vec2 id=floor(p*scale);
    float h=hash(id);
    vec2 delta=fract(p*scale)-.15-.7*vec2(hash(id+.3),hash(id+.8));
    return step(.963,h)*exp(-length(delta)*22.)*pow(h,54.);
  }
  vec3 space(vec2 p){
    float gas=n(p*.19+.12)*.76+n(p*.68)*.34+n(p*2.2)*.13;
    float band=exp(-abs(p.y-.38*p.x-.24+.29*gas)*3.1);
    vec3 c=vec3(.0015,.003,.007)+vec3(.065,.083,.13)*pow(gas,3.)*band;
    c+=vec3(1.,.94,.88)*(.52*stars(p,80.)+.93*stars(p,39.)+.22*stars(p,132.));
    return c;
  }
  vec3 surface(vec3 P,vec3 sun,float mu,float elev){
    vec2 p=P.xy+P.z*vec2(.27,-.16);
    p=spin(p,.24);
    float sub=n(p*1.23+.63);
    vec2 v=p+vec2(sub,n(p*1.56))*.096;
    float relief=.68*n(v*.65)+.28*n(v*3.3)+.13*n(v*14.)+.05*n(v*68.);
    float land=smoothstep(.54,.56,relief);
    float ndl=dot(P,sun);
    float dawn=smoothstep(-.06,.29,ndl);
    float sparkle=pow(max(0.,dot(reflect(-sun,P),normalize(vec3(-P.xy,1.+elev-P.z)))),38.);
    vec3 sea=vec3(.005,.031,.065)+sparkle*vec3(.91,.62,.38);
    vec3 snow=mix(vec3(.037,.063,.079),vec3(.55,.68,.8),smoothstep(.6,.91,relief+.09*sub));
    vec3 c=mix(sea,snow,land);
    // Ice streams, cyclones and cloud shadows at three length scales.
    vec2 f=p-vec2(.15,.4);
    f=spin(f,-1.7*exp(-6.*dot(f,f)));
    vec2 r=f*vec2(.97,1.66)+vec2(n(f*1.26),n(f*1.47+.6))*.119;
    float clouds=.53*n(r*.73)+.31*n(r*3.5)+.14*n(r*11.)+.07*n(r*40.);
    float vapor=smoothstep(.464,.74,clouds);
    c=mix(c,vec3(.69,.77,.85)*(.36+.74*vapor),vapor);
    c*=vec3(.016,.038,.08)+max(ndl,0.)*vec3(1.42,1.36,1.23);
    c+=vec3(.027,.11,.24)*dawn*(1.-mu);
    float coast=exp(-abs(relief-.564)*29.);
    float population=coast*smoothstep(.4,.76,n(v*5.)+.24*n(v*23.));
    float blocks=n(p*72.)+.21*n(p*343.);
    blocks=clamp((blocks-.38)*1.53,0.,1.);
    vec2 cell=p*2080.;
    float lamps=hash(floor(cell))*exp(-4.*length(fract(cell)-.5));
    float lit=pow(blocks,4.)*.91+.036+lamps*lamps*1.58;
    c+=vec3(1.,.377,.086)*population*lit*(1.-vapor*.88)*(1.-dawn);
    float glow=exp(-abs(ndl)*14.);
    c+=vec3(.13,.057,.023)*glow*(1.-mu);
    return c;
  }
`;

export const orbitalSky=`
  uniform sampler2D uField;
  uniform float uTime,aspect;
  varying vec2 coord;
  ${gravity}
  ${planetLight}
  void main(){
    vec2 uv=coord*vec2(aspect,1.);
    float t=uTime;
    if(t<13.5){
      vec3 dir=normalize(transpose(mat3(viewMatrix))*vec3(uv*.63,-1.));
      float g=n(dir.xy*.27)+.26*n(dir.xy*.91);
      float light=pow(max(0.,dot(dir,normalize(vec3(-.53,.17,-1.)))),9.);
      vec3 sky=mix(vec3(.115,.18,.27),vec3(.024,.052,.105),smoothstep(.0,.63,dir.y));
      sky+=vec3(.12,.14,.17)*(g-.52)+vec3(.89,.74,.59)*light*g;
      gl_FragColor=vec4(sky,1.);
    }else{
      float farOut=smoothstep(17.,24.6,t);
      float bank=.38-.62*smoothstep(14.,21.,t)+.33*smoothstep(21.,29.,t);
      float portrait=max(1.,1./aspect);
      float elev=.005*exp(.681*(min(t,23.)-13.5))+(t-23.)*smoothstep(22.,24.,t)*.56;
      elev*=mix(1.,portrait,smoothstep(20.,24.,t));
      float D=1.+elev;
      float angular=asin(1./D);
      float pitch=(angular-.173)*smoothstep(13.4,17.6,t)*(1.-farOut)+.055*farOut;
      vec2 plane=spin(uv,bank)*.463;
      // Trace the local sky, sun AND planet through the same deflection.
      float onset=smoothstep(27.14,28.4,t);
      float push=clamp((t-27.2)/4.8,0.,1.);
      float radius=.014+.11*push+.052*pow(push,3.)/(1.037-push);
      vec2 center=vec2(-.33,.122)*(1.-smoothstep(27.,31.7,t))*min(1.,aspect);
      vec2 impact=(plane-center)/radius;
      float x=length(impact);
      plane-=onset*(plane-center)*1.03/max(.64,x*x);
      vec3 ray=normalize(vec3(plane,-1.));
      ray.yz=spin(ray.yz,pitch);
      vec2 background=plane+vec2(.02*t,.6*pitch);
      float reach=-ray.z*D;
      float rho=length(ray.xy)*D;
      float disc=1.-rho*rho;
      float lightRise=smoothstep(17.,23.8,t);
      vec2 source=normalize(vec2(.67,1.))*mix(.22,.377,lightRise);
      source*=min(1.,aspect);
      vec3 sun=normalize(vec3(.65,.75,-.32+.12*lightRise));
      float lightDir=dot(normalize(ray.xy+.00001),normalize(sun.xy));
      float lit=.062+.938*smoothstep(-.68,.92,lightDir);
      vec3 c=space(background);
      if(disc>0.&&reach>0.){
        float mu=sqrt(disc);
        vec3 P=vec3(.0,.0,D)+ray*(reach-mu);
        vec3 terrain=surface(P,sun,mu,elev);
        float rim=exp(-mu*6.8);
        terrain+=vec3(.12,.37,.84)*lit*rim;
        terrain+=vec3(.024,.071,.156)*exp(-elev*13.)*(.46+.54*lit);
        c=mix(c,terrain,smoothstep(0.,max(.0008,fwidth(rho)),1.-rho));
      }
      // Sample the auroral curtain above the terminator. Project each layer
      // back along the viewing ray to give the filaments vertical parallax.
      if(reach>0. && rho<1.033 && elev>.012 && elev<2.){
        vec3 curtain=vec3(0.);
        for(int i=0;i<8;i++){
          float j=float(i)/7.;
          float radius=1.008+.025*j;
          vec3 point=vec3(0.,0.,D)+ray*(reach-sqrt(max(0.,radius*radius-rho*rho)));
          vec2 p=point.xy/radius;
          float bend=.13*textureLod(uField,vec2(p.x*.84,.043*t),0.).r;
          float arc=p.y-.091-.21*p.x-.087*sin(p.x*12.+.44*t)-bend;
          float strands=textureLod(uField,vec2(p.x*7.,.025*t),.8).r;
          float light=exp(-abs(arc)*58.)*(.21+strands*strands);
          curtain+=mix(vec3(.006,.4,.26),vec3(.13,.02,.31),j)*light*(1.-j)*step(rho,radius);
        }
        c+=curtain*smoothstep(.012,.033,elev)*(1.-smoothstep(.25,1.95,elev));
      }
      if(reach>0.){
        float h=max(0.,rho-1.);
        float a=abs(rho-1.);
        vec3 limb=vec3(.026,.22,.91)*exp(-a*59.)+vec3(.51,.87,1.)*exp(-a*252.);
        c+=lit*(limb*.88+vec3(.027,.089,.25)*exp(-h*27.)*smoothstep(.94,1.,rho));
      }
      vec2 delta=plane-source;
      float vis=(1.-.81*smoothstep(24.1,24.46,t)*(1.-smoothstep(24.77,25.6,t)))*smoothstep(21.52,22.36,t)*smoothstep(-.015,.02,length(source)-tan(angular-pitch*.84));
      float r=length(delta);
      vec3 glint=vec3(1.,.768,.54)*(.0061/(r+.003)+.39*exp(-r*11.)+4.*exp(-r*202.));
      glint+=vec3(1.,.86,.72)*(.52*exp(-abs(spinRay(delta,-bank).y)*394.-2.3*r)+5.*exp(-r*r*14500.));
      c+=vis*glint;
      if(onset>0. && x<2.46){
        vec3 remote=beyond(impact,t,1.);
        float edge=1.-smoothstep(1.,1.72,x);
        c=mix(c,remote,onset*edge);
      }
      gl_FragColor=vec4(c,1.);
    }
    ${TAIL}
  }`;
