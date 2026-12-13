import {
  Group, Mesh, ShaderMaterial, Vector2, PlaneGeometry, InstancedBufferGeometry,
  InstancedBufferAttribute, DoubleSide, AdditiveBlending
} from 'three';
import { TAIL, detail, field } from './space.js';

// The camera moves along z in passage coordinates. Transform the tunnel and
// the particles into its moving frame before projection, so the flight can
// cross either world origin without reparenting the main camera.
const flight = `
  uniform float uZ,uBend,uBank,uRush,uK,uRoll,uFlash,uHeat,uExit,uTime;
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
    vec2 drift=vec2(sin(uZ*.07),cos(uZ*.056))*.94;
    vec2 v=rot(xy+uBend*(offset-drift),uBank)+uAim*d;
    return vec3(v,-d);
  }
`;

const exposure = `
  vec4 expose(vec3 col,float fog){
    vec2 uv=(gl_FragCoord.xy-uCenter*uSize)/uSize.y;
    float r=length(uv);
    float opening=1.-uK;
    float noise=mist(uv*2.3+uTime*.27);
    float span=mix(uK,opening,uExit);
    float radius=span*(.08+1.72*span);
    float edge=r-radius*(.86+.23*noise);
    float eclipse=mix(1.-smoothstep(-.12,.10,edge),smoothstep(-.09,.06,edge),uExit);
    float alpha=mix(1.,eclipse,smoothstep(.015,.2,opening))*smoothstep(0.,.16,uK);
    float rim=exp(-abs(edge)*23.)*smoothstep(.025,.28,opening)*smoothstep(.0,.26,uK);
    vec3 white=mix(vec3(.42,.77,1.),vec3(1.,.71,.38),uExit);
    col+=white*(rim*(1.1+noise)+uFlash*(.33+fog));
    return vec4(col,alpha);
  }`;

// Near and far caustics live at different scales on the same continuous
// surface. The material is fixed in world coordinates, independent of speed.
const wallVS = `
  ${flight}
  varying vec3 vWorld;
  varying float vDistance;
  void main(){
    float a=uv.x*6.2831853;
    float d=.15+uv.y*112.;
    float z=uZ+d;
    float r=10.+.83*sin(.17*z+2.*a)+.44*cos(.22*z-5.*a)
      +1.14*sin(.095*z)+.38*sin(.19*z+8.*a);
    vec2 xy=vec2(cos(a),sin(a))*r;
    vWorld=vec3(xy,z);
    vDistance=d;
    gl_Position=projectionMatrix*vec4(viewPoint(xy,d),1.);
  }`;
const wallFS = `
  ${flight}
  ${detail}
  ${exposure}
  varying vec3 vWorld;
  varying float vDistance;
  void main(){
    float z=vWorld.z;
    vec2 radial=normalize(vWorld.xy);
    vec2 v=rot(radial,.024*z+.4*sin(z*.046)+uRoll);
    vec2 p=v*.44+vec2(z*.0046,-z*.0023);
    float cloud1=mist(p+uTime*.007);
    float cloud2=mist(p*2.16+.18*cloud1-vec2(.006*z,.05));
    float curl=cloud1*.56+cloud2*.44;
    vec2 uv=rot(v,.55*curl)*1.42+vec2(.009*z,.002*z);
    float f=mist(uv+cloud1*.11), fine=mist(uv*3.8+f*.21);
    float lane=abs(f*.62+.33*curl+.05*fine-.48);
    float folds=exp(-lane*46.)+.35*exp(-lane*11.);
    float bands=mist(v*2.34+vec2(.0014*z,.009*z)+curl*.31);
    float gas=smoothstep(.16,.88,curl*.5+f*.23+fine*.12+bands*.15);
    float ridge=pow(gas,3.)+folds*pow(bands,2.)*.67;
    float current=pow(max(0.,mist(uv*7.+f*.13)),6.);
    float wave=pow(.5+.5*sin(.16*z+2.7*curl),6.);
    float hot=smoothstep(.54,.86,cloud2+.17*v.y+.13*wave);
    vec3 ice=mix(vec3(.012,.045,.19),vec3(.05,.66,1.45),gas);
    vec3 ember=mix(vec3(.30,.028,.018),vec3(1.4,.48,.105),gas);
    vec3 color=mix(ice,ember,clamp(hot+.68*uHeat,0.,1.));
    // Dense clouds drift between long sheared filaments. Leave dark
    // pockets so that individual filaments read at flight speed.
    vec2 cell=vec2(.032*z,v.x*.61+v.y*.39);
    float turbulence=mist(cell+vec2(.22*f,.18*cloud1));
    float grain=mist(cell*3.54+uv*.74+turbulence*.25);
    float occlusion=.22+.78*smoothstep(8.,11.8,length(vWorld.xy));
    occlusion*=.18+1.15*smoothstep(.31,.78,turbulence*.69+grain*.31);
    float stream=abs(bands+.11*grain-.56);
    float filament=exp(-stream*150.)*pow(f,3.)*(.2+wave);

    vec3 radiance=color*(ridge*2.12+gas*.085+current*.4)*occlusion;
    radiance+=vec3(.61,.88,1.)*pow(ridge,3.)*(.42+wave*1.55)*occlusion;
    radiance+=color*filament*5.;
    radiance+=color*pow(grain,5.)*.26;
    float fog=smoothstep(9.,84.,vDistance);
    vec3 farLight=mix(vec3(.012,.084,.26),vec3(.78,.235,.048),uHeat);
    radiance=mix(radiance,farLight,fog*.77);
    radiance+=farLight*(.034+fog*fog*.6+wave*.15)*gas;
    float horizon=smoothstep(36.,104.,vDistance);
    vec2 screen=(gl_FragCoord.xy-uCenter*uSize)/uSize.y;
    float beacon=.035/(length(screen)+.008);
    vec3 endColor=mix(vec3(.07,.31,.69),vec3(1.,.45,.13),uHeat);
    radiance=mix(radiance,endColor+beacon,horizon);
    gl_FragColor=expose(radiance,fog);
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
    float len=(.26+2.2*seed.w*seed.w)*(.32+uRush*1.47);
    vec2 transverse=vec2(cos(a),sin(a));
    vec2 xy=transverse*r;
    vec3 p=viewPoint(xy,head);
    vec3 q=viewPoint(xy,head+len);
    vec2 tangent=q.xy*p.z-p.xy*q.z;
    vec2 side=normalize(vec2(-tangent.y,tangent.x)+.000001);
    vec3 pt=mix(p,q,uv.y);
    float radius=.007+seed.w*.009+dust*.009;
    pt.xy+=side*(uv.x-.5)*max(radius*2.,-pt.z*3.1/uSize.y);
    float fade=(1.-smoothstep(22.,67.,head))*smoothstep(-4.,1.,head);
    float gain=(.075+pow(seed.w,7.)*4.2)*fade*uRush;
    vec3 color=mix(vec3(.29,.64,1.),vec3(1.,.57,.21),step(.75,fract(seed.z*541.)));
    vRadiance=gain*color;
    vStrip=uv;
    gl_Position=projectionMatrix*vec4(pt,1.);
  }`;
const trailFS = `
  varying vec2 vStrip;
  varying vec3 vRadiance;
  void main(){
    float glow=exp(-abs(vStrip.x-.5)*9.)*smoothstep(.0,.08,vStrip.y)*(1.-vStrip.y);
    gl_FragColor=vec4(vRadiance*glow,1.);
    ${TAIL}
  }`;

export function createPassage(camera,mobile,uTime) {
  const group=new Group();
  const uniforms={
    uTime,uField:{value:field},uCenter:{value:new Vector2(.5,.5)},
    uSize:{value:new Vector2(1,1)},uAim:{value:new Vector2()},
    uZ:{value:0},uK:{value:0},uRush:{value:0},uExit:{value:0},
    uBend:{value:0},uBank:{value:0},uRoll:{value:0},uFlash:{value:0},uHeat:{value:0}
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
  // The end cap is only visible on straight runs between bends.
  add(new PlaneGeometry(2,2),
    'void main(){gl_Position=vec4(position.xy,.999,1.);}',
    `${flight}${detail}${exposure}
      void main(){
        vec2 p=(gl_FragCoord.xy-uCenter*uSize)/uSize.y;
        float core=.035/(length(p)+.008);
        gl_FragColor=expose(mix(vec3(.07,.31,.69),vec3(1.,.45,.13),uHeat)+core,1.);
        ${TAIL}
      }`,999);
  add(new PlaneGeometry(1,1,mobile?72:128,mobile?96:152),wallVS,wallFS,1000,
    {side:DoubleSide,forceSinglePass:true,depthTest:true,depthWrite:true});
  const count=mobile?1100:2900;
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
    update(dt,{k,rush,phase,exiting,twist,flash,aimX,aimY}) {
      group.visible=k>0 || rush>.002;
      if(!group.visible){distance=0;return;}
      const bend=Math.sin(Math.PI*phase);
      const velocity=13+31*rush+14*bend+58*smooth((phase-.67)/.33);
      distance+=dt*velocity;
      uniforms.uZ.value=distance;
      uniforms.uK.value=k;
      uniforms.uExit.value=exiting?1:0;
      uniforms.uBend.value=bend;
      uniforms.uRush.value=rush;
      uniforms.uBank.value=twist*bend*(.56*Math.sin(phase*8.4)-.12);
      uniforms.uRoll.value=twist*distance*.001;
      uniforms.uHeat.value=smooth((phase-.55)*2.3);
      uniforms.uFlash.value=flash;
      uniforms.uAim.value.set(aimX,aimY);
      for(const mesh of group.children) mesh.visible=mesh===trails?rush>.002:k>.002;
    }
  };
}
