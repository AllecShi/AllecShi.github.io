import { planetLight } from './orbit.js';
import {
  Group, Mesh, ShaderMaterial, Vector2, PlaneGeometry, InstancedBufferGeometry,
  InstancedBufferAttribute, Data3DTexture, RedFormat, LinearFilter, RepeatWrapping, AdditiveBlending
} from 'three';
import { gravity } from './gravity.js';
import { TAIL, field } from './space.js';

// The density field is fixed in space. Neither the stars nor the gas are
// attached to a surface. Bake tileable fractal noise once for the ray march.
function clouds(){
  const size=64;
  const map=new Float32Array(size**3);
  let state=82142;
  const rand=()=>((state=Math.imul(1664525,state)+1013904223)>>>0)/4294967296;
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=x=>x*x*(3-2*x);
  for(let n=4,gain=.54;n<=size;n*=2,gain*=.49){
    const grid=Float32Array.from({length:n**3},rand);
    const sample=(x,y,z)=>grid[x%n+n*(y%n+n*(z%n))];
    for(let k=0;k<map.length;k++){
      const x=(k%size)*n/size, y=((k>>6)%size)*n/size,z=(k>>12)*n/size;
      const X=x|0,Y=y|0,Z=z|0,u=ease(x-X),v=ease(y-Y);
      const plane=i=>mix(mix(sample(X,Y,i),sample(X+1,Y,i),u),
                         mix(sample(X,Y+1,i),sample(X+1,Y+1,i),u),v);
      map[k]+=gain*(mix(plane(Z),plane(Z+1),ease(z-Z))-.5);
    }
  }
  const tex=new Data3DTexture(Uint8Array.from(map,a=>Math.min(255,Math.max(0,128+a*340))),size,size,size);
  tex.format=RedFormat;
  tex.minFilter=tex.magFilter=LinearFilter;
  tex.wrapS=tex.wrapT=tex.wrapR=RepeatWrapping;
  tex.needsUpdate=true;
  return tex;
}

const flight = `
  uniform float uZ,uBend,uBank,uRush,uK,uFlash,uHeat,uExit,uTime;
  uniform vec2 uCenter,uAim,uSize;
  vec2 rot(vec2 v,float a){
    float s=sin(a),c=cos(a);
    return mat2(c,s,-s,c)*v;
  }
  vec2 axis(float z){
    return vec2(8.8*sin(z*.039)+1.9*sin(z*.079),5.6*cos(.052*z+.51)+2.3*sin(.027*z));
  }
  vec3 viewPoint(vec2 xy,float d){
    vec2 here=axis(uZ);
    vec2 look=(axis(uZ+19.)-here)/19.;
    vec2 offset=axis(uZ+d)-here-d*look;
    vec2 drift=vec2(sin(uZ*.07),cos(uZ*.056))*.69;
    vec2 v=rot(xy+uBend*(offset-drift),uBank)+uAim*d;
    return vec3(v,-d);
  }
`;

const nebulaFS=`
  uniform highp sampler3D density;
  uniform sampler2D uField;
  uniform float phase,uFull,uZoom;
  ${flight}
  ${gravity}
  ${planetLight}
  float gas(vec3 p){return textureLod(density,p,0.).r;}

  // Deflect a bundle of view rays in two successive lens planes. Different
  // observer positions move the foreground caustic across the distant one.
  vec2 refractField(vec2 p,vec2 center,float mass,float shear){
    vec2 d=p-center;
    float r2=dot(d,d)+.012;
    return p-(d+shear*vec2(-d.y,d.x))*mass/r2;
  }

  // Sample the same planetary sphere visible on departure with the new ray.
  // Several separated rays can strike the very same patch of coastline.
  vec3 imageOfHome(vec3 ray,vec3 axis,float radius,vec3 sky){
    vec3 right=normalize(cross(vec3(0.,1.,0.),axis));
    vec3 up=cross(axis,right);
    vec2 plane=vec2(dot(ray,right),dot(ray,up))/radius;
    float r=length(plane);
    float mu=sqrt(max(.0,1.-r*r));
    float aa=clamp(fwidth(r),.001,.085);
    if(dot(ray,axis)<0. || r>1.24)return sky;
    vec3 sun=normalize(vec3(.62,.72,-.16));
    vec3 light=surface(vec3(plane,mu),sun,mu,3.);
    float edge=abs(r-1.);
    float scatter=.09+.91*smoothstep(-.63,.81,dot(plane,sun.xy));
    float air=.013/(edge+.006+aa*.42);
    vec3 atmosphere=vec3(.061,.39,1.21)*air+vec3(.45,.81,1.)*pow(air,2.);
    return mix(sky,light,1.-smoothstep(1.-aa,1.+aa,r))+
      atmosphere*scatter*(1.-smoothstep(.025,.23,edge));
  }

  // A grazing sheet of light behind the two lenses. Individual strands are
  // sampled in source coordinates and stretch with the projected derivatives.
  vec3 stream(vec2 p,float time,float lane,vec3 tint){
    float x=p.x;
    float y=p.y-lane-.046*sin(x*2.44+time)-.012*sin(5.6*x-time);
    float fine=dustMap(vec2(.13*x-.056*time,y*3.));
    float sand=dustMap(vec2(.63*x+.028*time,y*19.+fine*.17));
    float grain=dustMap(vec2(.64*x+.12*time,y*5.61+.12*fine));
    float a=abs(y+.019*(fine-.5)+.004*(grain-.5));
    float w=clamp(fwidth(y),.0004,.051);
    float core=.0023/(w*.52+.00094+a);
    float split=abs(a-.009-.025*fine);
    float threads=.00093/(split+.00037+w*.36);
    float heat=(.12+fine*.64+.64*sand)*(.24+.76*exp(-abs(x)*.74));
    float glow=exp(-a*12.)*.093+exp(-a*61.)*.32;
    float plume=.62*pow(grain,3.)*exp(-a*8.)*(.13+2.3*sand);
    return (tint*(plume+glow*.72+core*.72+threads*heat*.57)+vec3(.8,.92,1.)*core*core*.64)*heat*(.13+1.57*grain);
  }
  void main(){
    vec2 p=(gl_FragCoord.xy-uCenter*uSize)/(uSize.y*uZoom)-uAim*.48;
    float t=phase;
    float bank=.31*sin(t*7.9)-.26+.79*smoothstep(.25,.72,t);
    vec2 uv=spinRay(p,bank);
    // Keep course selections legible during the shorter 1.62 second jump.
    float pull=mix(.19,1.,uFull)*smoothstep(.0,.22,t)*(1.-smoothstep(.75,1.,t));
    float inversion=smoothstep(.36,.56,t);
    float fall=smoothstep(.67,.94,t);
    vec2 nearCenter=vec2(.72-.92*smoothstep(.03,.49,t),-.22+.42*sin(t*6.78));
    vec2 farCenter=vec2(-.79+1.13*smoothstep(.23,.83,t),.24-.45*sin(t*5.73));
    float m1=(.077+.135*inversion)*pull;
    float m2=(.041+.177*inversion)*pull;
    vec2 a=refractField(uv,nearCenter,m1,.036);
    vec2 b=refractField(mix(uv,a,.64),farCenter,m2,-.059);
    vec2 q=a+b-mix(uv,a,.64);
    float travel=t*6.283185;
    q.y+=pull*(.074*sin(5.3*q.x+travel)+.025*sin(3.3*q.y-2.*travel));
    vec3 dir=normalize(vec3(uv*1.68,1.));
    vec3 source=normalize(vec3(q*1.84,1.));
    source.xz=spinRay(source.xz,.25*sin(travel));
    vec3 sky=firmament(source,uTime)*.81;
    vec3 axis=normalize(vec3(.31-.45*inversion+.46*fall,.19*cos(travel)-.12,1.));
    float angle=.166+.164*smoothstep(.14,.39,t)+.24*fall;
    float home=uFull*smoothstep(.02,.15,t)*(1.-smoothstep(.64,.895,t));
    sky=mix(sky,imageOfHome(source,axis,angle,sky),home);
    float sweep=.49*cos(travel+.2);
    float curve=.21*sin(travel*1.7);
    vec3 blue=vec3(.16,.52,1.16), fire=vec3(1.58,.61,.17);
    vec2 belt=spinRay(q,-.34+.41*sin(travel+.43));
    vec3 arc=stream(belt,travel,sweep,mix(blue,fire,inversion*.8));
    arc+=.46*stream(spinRay(a,.71),-travel,.22+curve,blue);
    arc+=.85*stream(spinRay(b,-.47),travel+.32,-.41+.57*inversion,fire);
    float jac=abs(dFdx(q.x)*dFdy(q.y)-dFdy(q.x)*dFdx(q.y))*uSize.y*uSize.y;
    float cusp=exp(-jac*9.)*.22+exp(-jac*74.)*.36;
    float focus=1.-smoothstep(.7,1.6,length(q));
    vec3 caustic=arc*(.37+focus)+cusp*mix(blue,fire,inversion)*(.08+.9*length(arc));
    vec2 focusOffset=q-vec2(.28*cos(travel),sweep);
    caustic+=mix(blue,fire,inversion)*.0024/(.00085+dot(focusOffset,focusOffset));
    float scatter=grainAt(gl_FragCoord.xy);
    float z=uZ*.047;
    vec3 eye=vec3(1.2*sin(z*.34),.92*cos(z*.61),z);
    vec3 sum=vec3(0.);
    float trans=1.;
    float delta=8.5/float(COUNT);
    vec3 cold=vec3(.22,.47,.87);
    vec3 warm=vec3(1.,.61,.29);
    for(int i=0;i<COUNT;i++){
      float d=(float(i)+.46+.064*(scatter-.5))*delta;
      vec3 at=eye+dir*d;
      at.xy+=.51*d*(source.xy-dir.xy);
      vec3 v=at*.19;
      float a=gas(v);
      float b=gas(v*2.13+vec3(.131*a,.23,.091*a));
      float c=gas(v*5.6+a*.15-b*.076);
      float swirl=.51*a+.32*b+.17*c;
      // Sheets of interstellar dust inclined to the flight path.
      float h=at.y+.32*at.x+1.18*sin(at.z*.87)+1.24*(swirl-.5);
      float k=at.x-.46*at.y+1.63*cos(at.z*.69)+.93*(b-.5);
      float band=exp(-abs(h)*1.45)+.56*exp(-abs(k)*2.4);
      float fog=smoothstep(.436,.83,swirl)*(.019+band);
      float filaments=exp(-abs(swirl-.606)*24.)*pow(b,3.)*band;
      float pulse=pow(.5+.5*sin(at.z*1.83-2.4*swirl),5.);
      float light=.12+1.54*pulse+.33*pow(c,4.);
      vec3 col=mix(cold,warm,clamp(uHeat*.68+.74*smoothstep(.12,.88,a+.16*sin(at.z)),0.,1.));
      float alpha=1.-exp(-fog*delta*1.58);
      sum+=trans*col*(alpha*(.011+.27*light)*(.14+.86*c)+filaments*light*delta*1.69);
      trans*=1.-alpha;
    }
    vec3 rgb=sum*.57+sky*(.24+trans*.95)+caustic*pull*(.69+.31*trans);
    float dip=uFull*exp(-pow(abs(t-.477)*24.,2.));
    rgb*=1.-.63*dip;
    rgb=rgb*rgb/(rgb+.029);
    // A grazing light traverses the observer's field of view on departure.
    float leave=smoothstep(.69,.985,t);
    vec2 light=uv+vec2(.33,-.136)*(1.-leave);
    float deltaRay=length(light);
    float glare=.003/(.0029+dot(light,light));
    rgb+=mix(cold,warm,uHeat)*glare*(.093+leave*1.37);
    rgb+=vec3(1.,.82,.57)*leave*exp(-abs(light.y)*78.-abs(light.x)*3.4)*.52;
    float flare=(uExit>.5?1.6:.22)*uFlash;
    rgb+=mix(vec3(.58,.74,1.),vec3(1.,.81,.54),t)*flare*(.32+.31*trans);
    rgb*=1.+leave*.76;
    rgb+=vec3(1.,.88,.66)*smoothstep(.936,1.,t)*.65*exp(-deltaRay*2.3)*uK;
    // Fade by optical depth across the whole frame, with no circular mask.
    float fogEdge=uK+.24*(gas(vec3(uv*.54,z*.09))-.5);
    float cover=smoothstep(.07,.96,fogEdge);
    cover=mix(cover,1.,smoothstep(.89,1.,uK));
    gl_FragColor=vec4(rgb,cover);
    ${TAIL}
  }`;

// Each instance spans the two ends of a moving trail. Its speed across
// the screen, projected width and length are functions of its actual depth.
const trailVS = `
  ${flight}
  attribute vec4 seed;
  varying vec2 vStrip;
  varying vec3 vRadiance;
  void main(){
    float a=seed.x*6.2831853;
    float dust=step(.78,seed.w);
    float layer=seed.y;
    float r=mix(.8,8.4,sqrt(layer));
    float head=mod(96.*seed.z-uZ,96.)-5.;
    float len=(.065+1.4*seed.w*seed.w)*(.19+uRush*.61+.69*uFlash);
    vec2 transverse=vec2(cos(a),sin(a));
    vec2 xy=transverse*r;
    vec3 p=viewPoint(xy,head);
    vec3 q=viewPoint(xy,head+len);
    vec2 tangent=q.xy*p.z-p.xy*q.z;
    vec2 side=normalize(vec2(-tangent.y,tangent.x)+.000001);
    vec3 pt=mix(p,q,uv.y);
    float radius=.003+seed.w*.006+dust*.003;
    pt.xy+=side*(uv.x-.5)*max(radius*2.,-pt.z*3.1/uSize.y);
    float fade=(1.-smoothstep(22.,67.,head))*smoothstep(-4.,1.,head);
    float gain=(.036+pow(seed.w,7.)*1.54)*fade*uRush*(1.-.994*smoothstep(.0,.33,uBend));
    vec3 color=mix(vec3(.54,.76,1.),vec3(1.,.8,.56),step(.75,fract(seed.z*541.)));
    vRadiance=gain*color;
    vStrip=uv;
    gl_Position=projectionMatrix*vec4(pt,1.);
  }`;
const trailFS = `
  varying vec2 vStrip;
  varying vec3 vRadiance;
  void main(){
    float glow=exp(-abs(vStrip.x-.5)*6.)*smoothstep(.0,.08,vStrip.y)*(1.-vStrip.y);
    gl_FragColor=vec4(vRadiance*glow,1.);
    ${TAIL}
  }`;

export function createPassage(camera,mobile,uTime) {
  const group=new Group();
  const uniforms={
    uTime,uField:{value:field},density:{value:clouds()},phase:{value:0},uFull:{value:1},uZoom:{value:1},uCenter:{value:new Vector2(.5,.5)},
    uSize:{value:new Vector2(1,1)},uAim:{value:new Vector2()},
    uZ:{value:0},uK:{value:0},uRush:{value:0},uExit:{value:0},
    uBend:{value:0},uBank:{value:0},uFlash:{value:0},uHeat:{value:0}
  };
  function add(geometry,vertexShader,fragmentShader,order,extra={}) {
    const mesh=new Mesh(geometry,new ShaderMaterial({
      uniforms,vertexShader,fragmentShader,transparent:true,depthTest:false,depthWrite:false,...extra
    }));
    mesh.frustumCulled=false;
    mesh.renderOrder=order;
    group.add(mesh);
    return mesh;
  }
  add(new PlaneGeometry(2,2),
    'void main(){gl_Position=vec4(position.xy,.999,1.);}',
    nebulaFS,1000,{defines:{COUNT:mobile?15:27}});
  const count=mobile?1500:4400;
  const strip=new InstancedBufferGeometry();
  const plane=new PlaneGeometry(1,1);
  strip.setIndex(plane.index);
  strip.setAttribute('position',plane.attributes.position);
  strip.setAttribute('uv',plane.attributes.uv);
  let state=647234;
  const seeds=Float32Array.from({length:count*4},()=>(state=Math.imul(state,16807)>>>0)/4294967296);
  strip.setAttribute('seed',new InstancedBufferAttribute(seeds,4));
  strip.instanceCount=count;
  const trails=add(strip,trailVS,trailFS,1001,{blending:AdditiveBlending,depthTest:true});
  camera.add(group);
  let distance=0;
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  return {
    uniforms,group,
    update(dt,{k,rush,phase,exiting,twist,flash,aimX,aimY,manual=false}) {
      group.visible=k>0 || rush>.002;
      if(!group.visible){distance=0;return;}
      const bend=Math.sin(Math.PI*phase);
      const velocity=13+31*rush+14*bend+58*smooth((phase-.67)/.33);
      distance+=dt*velocity;
      uniforms.uZ.value=distance;
      uniforms.phase.value=phase;
      uniforms.uFull.value=manual?0:1;
      uniforms.uK.value=k;
      uniforms.uExit.value=exiting?1:0;
      uniforms.uBend.value=bend;
      uniforms.uRush.value=rush;
      uniforms.uBank.value=twist*bend*(.56*Math.sin(phase*8.4)-.12);

      uniforms.uHeat.value=smooth((phase-.55)*2.3);
      uniforms.uFlash.value=flash;
      uniforms.uAim.value.set(aimX,aimY);
      for(const mesh of group.children) mesh.visible=mesh===trails?rush>.002:k>.002;
    }
  };
}
