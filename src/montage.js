import { Mesh, PlaneGeometry, ShaderMaterial, Vector3, Vector4 } from 'three';
import { detail, field, gas, TAIL } from './space.js';
import { gravity } from './gravity.js';

// Camera in planet radii. Intersect the ring plane separately so its near
// edge can occlude the planet, and the planet can eclipse the far edge.
const giant = `
  varying vec2 uvRay;
  uniform float uTime, aspect, zoom;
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
    vec2 xy=uvRay*vec2(aspect,1.)/zoom;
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
    gl_FragColor=vec4(col,1.);
    ${TAIL}
  }
`;

// Cut points in soundtrack seconds. Each row maps one musical phrase to a
// camera move. The last column controls acceleration into or out of the cut.
const shots=[
  [0,     'umbra',0,1, 2],
  [3.2,   'survey',8.9,7.52,1],
  [4.8,   'rails',3.77,.36,2],
  [6.4,   'launch',.18,2.22,-2],
  [7,     'launch',2.4,4.34,2],
  [7.6,   'tower',4.55,6.53,-2],
  [8.2,   'tower',6.58,7.78,2],
  [8.8,   'survey',8.17,9.94,-2],
  [9.6,   'launch',10.21,14.35,1],
  [10.2,  'sky',15.14,17.9,-2],
  [10.6,  'sky',18.34,19.95,1],
  [11.2,  'sky',20.02,21.97,2],
  [11.9,  'limb',0,1,-3],
  [12.8,  'fleet',22.7,24.85,-3],
  [13.8,  'crane',24.32,25.18,2],
  [14.4,  'bow',24.94,25.78,-2],
  [15.4,  'dock',25.7,26.35,2],
  [16,    'berth',26.5,27.38,-2],
  [17,    'dock',27.1,28.18,2],
  [17.6,  'rings',0,1,-2],
  [18.6,  'skim',0,1,2],
  [19.2,  'transit',0,1,1],
  [20.2,  'sky',28.18,29.73,-2],
  [20.8,  'sky',29.95,30.91,2],
  [21.8,  'sky',31.03,31.49,-3],
  [22.4,  'hold',31.49,31.91,5],
  [24,    'fold',.024,.242,-2],
  [25.2,  'fold',.258,.42,2],
  [26.4,  'fold',.42,.5,-2],
  [26.8,  'echo',19.6,20.61,1],
  [27.2,  'fold',.547,.73,-2],
  [28.4,  'fold',.735,.878,2],
  [29.2,  'fold',.883,1,2],
  [29.6,  'arrival',0,1,-3],
  [32]
];
const accents=[0,3.2,4.8,6.4,7,7.6,8.2,8.8,9.2,9.6,10.2,10.6,11.2,11.6,11.9,
  12.8,13.2,13.8,14.4,14.8,15.4,16,16.4,17,17.6,18,18.6,19.2,19.6,20.2,20.8,
  21.2,21.8,22.2,24,24.8,25.2,25.6,26,26.4,26.8,27.2,27.6,28,28.4,28.8,29.2,29.6];
const clamp=x=>Math.min(1,Math.max(0,x));

export function createMontage(lift,passage){
  const {scene,camera,station,sky}=lift;
  const u={
    uTime:{value:0},aspect:{value:1},uField:{value:field},zoom:{value:1},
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
  function reset(){
    planet.visible=false;
    sky.visible=true;
    sky.material.uniforms.zoom.value=1;
    passage.uniforms.uZoom.value=1;
    camera.zoom=1;
    passage.group.visible=false;
  }
  function update(t,aspect,height){
    t=Math.min(31.9999,Math.max(0,t));
    const i=shots.findIndex(row=>row[0]>t)-1;
    const [start,shot,a,b,power]=shots[i];
    const x=(t-start)/(shots[i+1][0]-start);
    const ramp=power<0?1-(1-x)**(-power):x**power;
    const s=a+(b-a)*(.27*x+.73*ramp);
    let last=0;
    for(const v of accents){if(v>t)break;last=v;}
    const hit=(last===start?1:.39)*Math.exp(-16*(t-last));
    const portrait=Math.min(1,aspect);
    const fold=shot==='fold';
    const outer=['umbra','limb','rings','skim','transit','arrival'].includes(shot);
    reset();
    let blur=lift.update(outer?24:fold?32:s,aspect,height);
    if(outer){
      sky.visible=station.visible=false;
      planet.visible=true;
      u.uTime.value=t;
      u.aspect.value=aspect;
      let roll=.28, tilt=.19, light=.46, altitude=.7;
      const lens=u.lens.value;
      switch(shot){
        case 'umbra':
          lens.set(-.18+.18*s,-1.11+.64*s,.246+.104*s,3.25);
          light=.295+.042*s;altitude=1.24;roll=-.13+.22*s;tilt=.065;break;
        case 'limb':
          lens.set(.12,-.22,.52+.1*s,3.3);
          light=.304-.019*s;altitude=1.26;roll=-.33;tilt=.078;break;
        case 'rings':
          lens.set(.48-.26*s,.23-.15*s,.4+.14*s,3.62);
          light=.82;roll=.33+.26*s;tilt=.26;break;
        case 'skim':
          lens.set(-.76+.24*s,.37,.59-.12*s,1.84);
          light=.93;roll=-.45+.41*s;tilt=.077+.084*s;break;
        case 'transit':
          lens.set(-.35+.51*s,-.22+.26*s,.51+.044*s,3.67);
          light=.304+.106*s;altitude=.76;roll=.19-.4*s;tilt=.11;break;
        case 'arrival':
          lens.set(-.25+.24*s,-.21+.22*s,.36+.33*s,3.1+1.07*s);
          light=.985;roll=.42-.21*s;tilt=.21;break;
      }
      lens.z*=1+.52*(1-portrait);
      u.uAxis.value.set(Math.sin(roll),Math.cos(roll),tilt).normalize();
      u.sun.value.set(Math.cos(altitude)*light,Math.sin(altitude)*light,-Math.sqrt(1-light*light));
      blur=shot==='skim'?.14*x:.006;
    }else if(fold){
      // Absolute phase keeps the stars fixed to the score, even after a stall.
      passage.update(0,{k:1,rush:1,phase:s,exiting:false,twist:1,
        flash:.31*hit+.92*clamp((s-.93)/.07),aimX:0,aimY:0});
      passage.uniforms.uZ.value=28+s*(214+134*s);
      passage.uniforms.uTime.value=t;
      blur=.048+.43*clamp((s-.89)/.11);
    }else{
      if(shot==='rails'){camera.fov=39+21*x;camera.rotateZ(-.15+.16*x);}
      if(shot==='tower'){camera.fov=48+13*x;camera.rotateZ(.24-.32*x);}
      if(shot==='survey'){camera.fov=46+28*x;camera.rotateZ(.43-.67*x);}
      if(shot==='crane'){station.rotation.z+=.34;camera.fov=39;station.position.y-=13*x;}
      if(shot==='bow'){station.rotation.z-=.27;camera.fov=45+8*x;}
      if(shot==='berth'){station.rotation.z-=.54+.33*x;camera.fov=78-14*x;}
      if(shot==='hold')blur=.008+.34*x**6;
    }
    // Small recoil on the actual transients. Long rests remain still.
    const zoom=1+.073*hit;
    u.zoom.value=sky.material.uniforms.zoom.value=camera.zoom=zoom;
    passage.uniforms.uZoom.value=zoom*(1+.09*Math.sin(x*3.14));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const fade=t<12.8 ? .89*clamp((t-12.19)/.52) : clamp((t-31.48)/.52);
    return {blur:blur+.31*hit,fade};
  }
  return {reset,update};
}
