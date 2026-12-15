import { gravity } from './gravity.js';
import { DataTexture, RedFormat, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping } from 'three';

// Tileable, mipmapped density field. Reuse it at different frequencies for gas,
// interstellar dust and plasma. The seed is independent of the flight scripts.
function densityMap() {
  const size = 512, data = new Float32Array(size * size);
  let seed = 9171;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const ease = x => x * x * (3 - 2 * x);
  for (let n = 8, a = .49; n <= size; n *= 2, a *= .61) {
    const grid = Float32Array.from({length: n*n}, rnd);
    for (let y = 0; y < size; y++) {
      const v = y*n/size, t = ease(v%1), row = Math.floor(v)*n, next = (row+n)%(n*n);
      for (let x = 0; x < size; x++) {
        const u = x*n/size, s = ease(u%1), l = Math.floor(u), r = (l+1)%n;
        data[y*size+x] += a * ((grid[row+l]*(1-s)+grid[row+r]*s)*(1-t)
                            + (grid[next+l]*(1-s)+grid[next+r]*s)*t);
      }
    }
  }
  const tex = new DataTexture(Uint8Array.from(data, v => Math.max(0, Math.min(255, 128+(v-.61)*320))), size, size, RedFormat);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.magFilter = LinearFilter;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.generateMipmaps = tex.needsUpdate = true;
  return tex;
}
export const TAIL = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

export const field = densityMap();

export const detail = `
  uniform sampler2D uField;
  float mist(vec2 p){return texture2D(uField,p).r;}
  float cloud(vec3 p){
    vec3 w=abs(normalize(p)); w*=w;
    return dot(w,vec3(mist(p.yz),mist(p.zx+0.31),mist(p.xy-0.27)));
  }
  float band(float r,float a,float b,float w){
    return smoothstep(a-w,a+w,r)*(1.-smoothstep(b-w,b+w,r));
  }
  // All distances here are in units of the planet radius, including the shadow.
  float density(float r) {
    float w=max(fwidth(r)*.65,.0006);
    float x=mist(vec2(r*1.3,.21)), y=mist(vec2(r*7.2,.33)), z=mist(vec2(r*19.,.7));
    float envelope=.22*band(r,1.29,1.53,.027+w)+.94*band(r,1.54,2.04,w+.003)
      +.65*band(r,2.102,2.49,w+.006)+.16*band(r,2.49,2.64,.08+w)
      +.54*band(r,2.62,2.627,w)+.24*band(r,2.05,2.084,w);
    envelope*=1.-.82*band(r,2.366,2.38,w)-.59*band(r,1.68,1.692,w);
    return envelope*clamp(.19+.58*x+.54*y+.35*z,0.,1.);
  }`;

export const gas = `
    float lat=dot(o,uAxis);
    vec3 p=o+cross(uAxis,o)*(.015*uTime);
    float vortex=cloud(p*1.3+vec3(.1,.3,.5));
    float turbulence=cloud(p*3.5+vortex*.33);
    float y=lat+.055*(vortex-.5)+.022*(turbulence-.5)+.004*(cloud(p*12.)-.5);
    float b=mist(vec2(y*1.7,.3+vortex*.046));
    float fine=mist(vec2(y*9.+turbulence*.09,.4+vortex*.2));
    float belts=mist(vec2(.21,y*.83))*.54+.23*b+.23*fine;
    float haze=smoothstep(.44,.67,belts+sin(24.*y)*.04);
    vec3 base=mix(vec3(.12,.19,.27),vec3(.54,.39,.25),smoothstep(.27,.51,belts));
    surf=mix(base,vec3(.99,.855,.642),haze);
    surf*=.60+.40*b+.33*fine+.14*cloud(p*26.);
    surf=mix(surf,vec3(.115,.17,.23),smoothstep(.63,1.,abs(lat))*.72);
  `;

export const atmosphere = `
  uniform vec3 uC,uSun;
  varying vec3 vN,vV;
  void main(){
    vec3 n=normalize(vN),v=normalize(vV);
    float mu=abs(dot(n,v)), lit=smoothstep(-.18,.55,dot(n,uSun));
    float haze=exp(-abs(mu-.235)*15.)*smoothstep(.0,.18,mu);
    gl_FragColor=vec4(mix(uC,vec3(1.,.84,.6),lit*.8)*haze*(.08+.32*lit),1.);
    ${TAIL}
  }`;

export const rings = `
  uniform vec3 uSun,uCtr,uAxis;
  uniform float uR;
  varying vec2 vL;
  varying vec3 vW;
  ${detail}
  void main(){
    float r=length(vL)/uR;
    float dust=density(r);
    vec3 p=(vW-uCtr)/uR, view=normalize(cameraPosition-vW);
    float along=dot(p,uSun);
    float light=along>0.?1.:smoothstep(.965,1.035,length(p-uSun*along));
    float phase=pow(max(0.,dot(-view,uSun)),5.);
    float facing=dot(view,uAxis)*dot(uAxis,uSun);
    float salt=mist(vec2(r*2.7,.43));
    float grit=mist(vL/uR*8.);
    vec3 c=mix(vec3(.28,.215,.17),vec3(.88,.81,.68),salt);
    c*=.43+.52*dust+.30*grit;
    c*=mix(.27,1.,smoothstep(-.03,.035,facing))*(.27+.73*abs(dot(uAxis,uSun)))+phase*.65;
    c=c*light+vec3(.013,.018,.026);
    float opacity=1.-exp(-dust*1.04/(.19+abs(dot(view,uAxis))));
    float d=distance(vW,cameraPosition);
    gl_FragColor=vec4(c,opacity*smoothstep(4.,85.,d));
    ${TAIL}
  }`;

// Directional sky shared by the scene and the deflected ray at the throat.
export const sky = `
  ${detail}
  vec3 galaxy(vec3 ray){
    vec3 d=normalize(ray);
    float k=dot(d,normalize(vec3(.43,1.,.16)));
    float a=cloud(d*.69);
    float b=cloud(d*1.72+a*.27), f=cloud(d*6.8+b*.23);
    float h=k+(b-.5)*.19+(f-.5)*.043;
    float lane=exp(-abs(h)*8.);
    float dust=smoothstep(.28,.69,.58*b+.33*f+.09*cloud(d*24.));
    vec3 c=mix(vec3(.024,.07,.138),vec3(.25,.149,.079),smoothstep(.31,.73,a));
    c*= (.08+lane*1.35)*(.08+dust*dust)*(.17+.83*smoothstep(.002,.083,abs(h)));
    c+=vec3(.019,.05,.092)*pow(max(0.,a+.38*b-.29),3.);
    return c+vec3(.0009,.0017,.0044);
  }`;

// Back of a sphere bounds the effect. The ray's closest approach defines
// the lens. Inside the critical radius the outgoing direction samples a
// different sky. Outside it we bend the local sky towards the throat.
export const lens = `
  uniform vec3 uCamL;
  uniform float uTime,uTwist,uHole,uFade;
  varying vec3 vP;
  ${sky}
  ${gravity}
  float stars(vec3 p,float scale){
    vec2 uv=p.xy*scale+p.z*scale*.37;
    vec2 cell=floor(uv);
    float key=fract(sin(dot(cell,vec2(57.13,17.89)))*3437.27);
    vec2 local=fract(uv)-.18-.64*fract(vec2(key*17.,key*31.));
    float size=clamp(length(fwidth(uv))*.36,.052,.35);
    return smoothstep(.91,1.,key)*exp(-dot(local,local)/(size*size))*.075/size;
  }
  void main(){
    vec3 rd=normalize(vP-uCamL);
    float t=-dot(uCamL,rd);
    vec3 p=uCamL+rd*max(t,0.);
    float r=length(p);
    float rc=mix(.335,.19,uHole);
    float x=r/rc;
    vec3 outward=p/max(r,.0001);
    if(uHole<.5){
      vec3 arch=beyond(outward.xy*x,uTime,uTwist);
      float bend=-.51/max(.34,x);
      vec3 local=galaxy(rd*cos(bend)+outward*sin(bend));
      vec3 c=mix(arch,local,smoothstep(1.07,1.96,x));
      gl_FragColor=vec4(c,uFade*(1.-smoothstep(.45,.975,r)));
      ${TAIL}
      return;
    }
    float phi=atan(p.y,p.x);
    float bend=min(4.,.26/max(abs(x-1.),.05))*(1.-smoothstep(.48,1.,r));
    vec3 ray=rd*cos(bend)-outward*sin(bend);
    if(x<1.) {
      float a=x*(2.05-log(max(.01,1.-x))*.51);
      ray=rd*cos(a)+outward*sin(a);
      ray=vec3(ray.z,ray.y,-ray.x);
    }
    vec3 color=galaxy(ray);
    color+=vec3(.66,.8,1.)*(stars(ray,52.)+stars(ray,110.)*.35);
    if(x<1.) color=(color*vec3(.68,.97,1.29)+vec3(.002,.01,.025))*(1.-uHole);
    float width=max(.002,min(.045,fwidth(x)*.5));
    float edge=abs(x-1.);
    float a=phi-uTwist*(uTime*.18+.32*log(max(.02,edge)));
    vec2 flow=vec2(cos(a),sin(a));
    float n=mist(flow*.35+x*.26), m=mist(flow*.88+x*1.6+n*.22);
    float g=mist(flow*2.1+x*4.+m*.36);
    float heat=pow(max(0.,.56*n+.27*m+.17*g),3.);
    float halo=.47*exp(-edge*6.)*(.27+heat*6.)+exp(-edge*1.55)*heat*.52;
    vec3 fire=mix(vec3(.19,.49,1.),vec3(1.,.5,.154),smoothstep(-.72,.41,outward.x+.59*outward.y)+uHole*.7);
    fire=clamp(fire,0.,1.);
    color+=fire*halo*(.8+outward.y*.32);
    color+=mix(vec3(.86,.94,1.),vec3(1.,.78,.45),uHole)*(.14+heat*2.6)*(.013/(edge+width)+1.35*exp(-edge*110.));
    // Hot, sheared filaments and a cold shadow around the throat.
    float sheath=smoothstep(.74,1.13,x)*(1.-smoothstep(1.2,2.65,x));
    float shear=phi+uTwist*(2.2/(x+.18)+uTime*.25);
    vec2 jets=vec2(cos(shear),sin(shear));
    float wisps=mist(jets*.32+vec2(x*2.31+n*.33,x*.12));
    float dust=mist(jets*.88+vec2(x*6.2+wisps*.4,x*.62));
    float plume=pow(.52*wisps+.26*n+.22*dust,4.);
    color+=fire*sheath*plume*3.85;
    color*=mix(.37,1.,smoothstep(.19,1.,x));
    gl_FragColor=vec4(color,uFade*(1.-smoothstep(.52,.98,r)));
    ${TAIL}
  }`;
