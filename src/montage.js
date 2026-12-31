import { createLift } from './lift.js';
import { CanvasTexture, Mesh, PlaneGeometry, ShaderMaterial, Vector3, Vector4 } from 'three';
import { detail, field, gas, TAIL } from './space.js';
import { gravity } from './gravity.js';

// Camera in planet radii. Intersect the ring plane separately so its near
// edge can occlude the planet, and the planet can eclipse the far edge.
const giant = `
  varying vec2 uvRay;
  uniform float uTime, aspect;
  uniform sampler2D title;
  uniform vec4 lens;
  uniform vec3 uAxis, sun;
  ${detail}
  ${gravity}
  vec3 cloudDeck(vec3 o) {
    vec3 surf;
    ${gas}
    return surf;
  }
  void main(){
    vec2 xy=uvRay*vec2(aspect,1.);
    vec2 center=lens.xy*vec2(min(1.,aspect),1.);
    float scale=lens.z;
    vec3 eye=vec3(0.,0.,lens.w);
    vec3 dir=normalize(vec3((xy-center)*scale,-1.));
    vec3 col=firmament(dir,uTime)*.46;
    float closest=-dot(eye,dir);
    float h=length(eye+dir*closest);
    float edge=clamp(fwidth(h),.0001,.02);
    float d=closest-sqrt(max(.0,1.-h*h));
    vec3 n=normalize(eye+d*dir);
    float nl=dot(n,sun);
    float face=smoothstep(-.13,.16,nl);
    float lit=max(.0,nl+.05);
    float shift=-dot(n,uAxis)/max(.001,dot(uAxis,sun));
    float shadow=density(length(n+sun*shift))*step(.0,shift);
    vec3 surface=cloudDeck(n)*(.007+lit*(1.11-.96*shadow));
    float cover=1.-smoothstep(1.-edge,1.+edge,h);
    col=mix(col,surface,cover);
    vec3 gold=vec3(1.,.56,.23), ice=vec3(.16,.48,1.);
    float rim=abs(h-1.);
    vec3 tint=mix(ice,gold,face);
    float limb=exp(-rim*58.)*.17+.48*exp(-rim*287.);
    col+=tint*limb*(.032+1.49*face);
    float denom=dot(dir,uAxis);
    float tr=-dot(eye,uAxis)/(abs(denom)<.0001?.0001:denom);
    vec3 at=eye+dir*tr;
    float radius=length(at);
    float depth=density(radius);
    float along=min(.0,dot(at,sun));
    float daylight=smoothstep(.972,1.025,length(at-along*sun));
    float dust=mist(vec2(radius*18.,.35));
    float fines=mist(vec2(radius*4.,.68));
    float frost=mist(at.xz*13.);
    float gaps=mist(vec2(radius*11.2,.71));
    depth*=.23+.96*fines+.48*gaps;
    vec3 sand=mix(vec3(.18,.125,.088),vec3(.84,.78,.69),dust);
    float glare=pow(max(.0,dot(sun,dir)),12.);
    vec3 ring=sand*(.12+.96*depth)*(.014+daylight*(.42+.38*glare));
    ring*=.46+.72*fines+.32*frost;
    ring+=daylight*vec3(.73,.56,.38)*.07*pow(frost,4.);
    float alpha=1.-exp(-depth*.91/(.047+abs(denom)));
    if(tr>0. && radius<2.84)col=mix(col,ring,alpha*(tr<d?1.:1.-cover));
    // Light is cut off by the limb, including the anamorphic streak.
    vec2 offset=xy-center-sun.xy/(max(.002,-sun.z)*scale);
    float rise=smoothstep(.982,1.02,length(sun.xy)*lens.w);
    float dist=length(offset);
    col+=rise*(gold+vec3(.17,.32,.45))*(.005/(.00048+dist*dist)+
      .82*exp(-abs(offset.y)*240.-abs(offset.x)*1.84)+.23*exp(-dist*4.8));
    // Fresh ice on the sunward edge. Project the grains on the moving
    // ring plane so that near fragments sweep past faster than distant ones.
    if(uTime>17. && uTime<21. && tr>0. && tr<d && radius<2.76){
      vec2 drift=spinRay(at.xz,.045*(uTime-17.6));
      float glints=pinpoints(drift,36.)+.53*pinpoints(drift,104.);
      col+=glints*daylight*depth*vec3(.81,.85,1.12)*.8;
    }
    if(uTime<3.2){
      vec2 st=(xy+vec2(0.,.31))/min(1.,aspect);
      float ink=texture2D(title,st*vec2(1.02,3.06)+.5).a;
      float show=smoothstep(.24,1.05,uTime)*(1.-smoothstep(2.32,3.12,uTime));
      col=mix(col,vec3(.815,.75,.635),ink*show);
    }
    gl_FragColor=vec4(col,1.);
    ${TAIL}
  }
`;

// Shot clocks. Interpolate distance, with velocity continuous through each
// beat. The harmonic mean of adjacent slopes prevents overshoot on the slow
// approach to the throat. All knots within a move advance in the same direction.
function path(keys){
  const slopes=keys.slice(1).map(([t,s],i)=>(s-keys[i][1])/(t-keys[i][0]));
  const speed=keys.map((_,i)=>{
    if(!i)return slopes[0];
    if(i===slopes.length)return slopes[i-1];
    const a=slopes[i-1],b=slopes[i];
    return 2*a*b/(a+b);
  });
  return t=>{
    let i=0;
    while(i<keys.length-2 && t>keys[i+1][0])i++;
    const [start,a]=keys[i],[end,b]=keys[i+1];
    const dt=end-start, x=clamp((t-start)/dt), y=1-x;
    return a+(b-a)*x*x*(3-2*x)+dt*x*y*(speed[i]*y-speed[i+1]*x);
  };
}
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const ascent=path([[3.2,.16],[4.8,1.78],[5.6,3.11],[6.4,5.05],[7.6,7.26],[8.2,8.48],[8.8,9.74],
  [9.6,13.5],[10.2,16.46],[11.2,19.67],[11.9,21.26],[12.8,22.02]]);
const dock=path([[12.8,22.32],[13.8,24.3],[14.4,25.12],[15.4,26.22],
  [16,26.87],[17,27.7],[17.6,28.68]]);
const approach=path([[20.2,30.03],[20.8,30.58],[21.8,31.15],[22.4,31.45],
  [23.44,31.56],[23.82,31.8],[24,32]]);
const crossing=path([[24,0],[24.8,.175],[25.6,.311],[26.4,.452],
  [26.8,.482],[27.2,.57],[28.4,.771],[29.2,.916],[29.6,1]]);

function wordmark(){
  const canvas=document.createElement('canvas');
  canvas.width=1200;canvas.height=400;
  const ctx=canvas.getContext('2d');
  ctx.textAlign='center';
  ctx.fillStyle='#fff';
  ctx.font='204px "Microsoft YaHei", SimHei, SimSun';
  ctx.fillText('起',451,239);
  ctx.fillText('源',749,239);
  ctx.font='42px Arial';
  Array.from('ORIGIN').forEach((c,i)=>ctx.fillText(c,600+(i-2.5)*84,346));
  return new CanvasTexture(canvas);
}

export function createMontage(mobile,renderer,passage){
  const lift=createLift(mobile,renderer);
  const {scene,camera,station,sky}=lift;
  const u={
    uTime:{value:0},aspect:{value:1},uField:{value:field},title:{value:wordmark()},
    lens:{value:new Vector4()},sun:{value:new Vector3()},uAxis:{value:new Vector3()}
  };
  const planet=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms:u,depthWrite:false,depthTest:false,
    vertexShader:'varying vec2 uvRay; void main(){uvRay=position.xy;gl_Position=vec4(position.xy,.9999,1.);}',
    fragmentShader:giant
  }));
  planet.frustumCulled=false;
  planet.renderOrder=-9;
  scene.add(planet);

  function giantShot(t,aspect){
    u.uTime.value=t;
    u.aspect.value=aspect;
    const lens=u.lens.value;
    let roll,tilt,light,altitude;
    if(t<3.2){
      const s=t/3.2;
      lens.set(-.13+.12*s,-.91+.45*s,.265+.076*s,3.25);
      light=.271+.059*s;altitude=1.17;roll=-.14+.15*s;tilt=.062;
    }else if(t<20.2){
      // One inclined pass, from the outer edge to just above the ice.
      const s=(t-17.6)/2.6;
      lens.set(.48-1.02*s,.15+.35*s,.56,3.86-1.93*s);
      light=.94;altitude=.55;roll=.44-.68*s;tilt=.28-.21*s;
    }else{
      const x=clamp((t-29.6)/2.4),s=1-(1-x)**2;
      lens.set(-.14+.21*s,-.09+.13*s,.47+.23*s,3.18+1.02*s);
      light=.99;altitude=.66;roll=.34-.14*s;tilt=.21;
    }
    lens.z*=1+.52*(1-Math.min(1,aspect));
    u.uAxis.value.set(Math.sin(roll),Math.cos(roll),tilt).normalize();
    u.sun.value.set(Math.cos(altitude)*light,Math.sin(altitude)*light,-Math.sqrt(1-light*light));
  }

  function update(t,aspect,height){
    // Cut between subjects. Cross the cloud layer and the gravity boundary
    // in-camera, and keep the exit light alive over the final planet.
    const outer=t<3.2 || (t>=17.6 && t<20.2) || t>=29.6;
    const pos=outer ? 24 : t<12.8 ? ascent(t) :
      t<17.6 ? dock(t) : approach(t);
    let blur=lift.update(pos,aspect,height);
    sky.visible=!outer && t<24;
    planet.visible=outer;
    if(outer){
      station.visible=false;
      giantShot(t,aspect);
      blur=.012;
    }
    const phase=crossing(t);
    const k=ease((t-23.66)/.34)*(1-ease((t-29.6)/.49));
    if(k>0){
      const leave=ease((t-29.14)/.46);
      const flash=.63*Math.exp(-Math.abs(t-24)*7)+.74*leave*k;
      passage.update(0,{k,rush:k,phase,exiting:false,twist:1,flash,aimX:0,aimY:0});
      passage.uniforms.uZ.value=25+phase*(216+127*phase)+(t-24)*4;
      passage.uniforms.uTime.value=t;
      blur=.055+.27*leave*k;
    }else passage.group.visible=false;
    const fade=t<12.8 ? ease((t-11.94)/.72) : ease((t-31.43)/.57);
    return {blur,fade};
  }
  return {scene,camera,update};
}
