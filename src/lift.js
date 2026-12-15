import {
  Scene, Group, PerspectiveCamera, Vector3, Color, CanvasTexture, Object3D, InstancedMesh, Mesh, Points,
  BufferGeometry, Float32BufferAttribute, BoxGeometry, PlaneGeometry, CylinderGeometry,
  SphereGeometry, ShaderMaterial, DoubleSide, AdditiveBlending, CatmullRomCurve3
} from 'three';
import { field, TAIL } from './space.js';
import { orbitalSky } from './orbit.js';

export const LIFT_TIME = 32;
const haze = `
  uniform sampler2D uField;
  uniform float uTime;
  float n(vec2 p){return texture2D(uField,p).r;}
  vec3 fog(vec3 rgb,vec3 pt){
    vec3 d=pt-cameraPosition;
    float h=length(d);
    vec3 v=d/max(.001,h);
    float shaft=pow(max(0.,dot(v,normalize(vec3(-.53,.17,-1.)))),6.);
    float drift=n(v.xz*.14+d.xz*.0006-vec2(.015,.004)*uTime);
    float f=1.-exp(-h*(.0011+.002*drift*drift));
    f+=(1.-f)*.58*smoothstep(.39,.85,drift)*exp(-abs(pt.y)*.038)*smoothstep(0.,120.,h);
    vec3 air=mix(vec3(.087,.137,.225),vec3(.49,.50,.54),shaft);
    return mix(rgb,air,f);
  }`;
const metalVS = `
  varying vec3 w,norm,albedo,part;
  void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    w=p.xyz;
    mat3 m=mat3(modelMatrix*instanceMatrix);
    norm=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
    albedo=instanceColor;
    part=position;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`;
const metalFS = `${haze}
  varying vec3 w,norm,albedo,part;
  uniform sampler2D shadow;
  void main(){
    vec3 N=normalize(norm),V=normalize(cameraPosition-w);
    vec2 q=abs(N.y)>.64?w.xz:vec2(w.x+w.z,w.y);
    float grime=n(q*.032)+.45*n(q*vec2(.19,.004));
    vec2 cell=abs(fract(q*vec2(.41,.74))-.5);
    vec2 joint=smoothstep(vec2(.48)-fwidth(cell)*.5,vec2(.50),cell);
    float plate=1.-.37*max(joint.x,joint.y);
    float side=dot(N,normalize(vec3(-.66,.31,-.58)));
    float edge=pow(1.-abs(dot(V,N)),3.);
    vec3 base=albedo*(.52+.59*grime)*plate;
    #ifdef ORBIT
      vec3 col=base*(vec3(.052,.084,.15)+vec3(1.55,1.08,.71)*max(0.,dot(N,normalize(vec3(.83,.36,-.33)))));
      col+=vec3(.04,.09,.16)*edge;
    #else
      float snow=smoothstep(.61,1.25,N.y+grime*.19);
      float patches=n(w.xz*.039)+.38*n(w.xz*.34);
      if(w.y<.2)snow*=.35+.65*smoothstep(.35,.93,patches);
      base=mix(base,vec3(.44,.54,.63)*(.7+.37*grime),snow);
      vec3 col=base*(vec3(.21,.31,.51)*(.71+.54*N.y)+max(side,0.)*vec3(.83,.83,.79));
      col+=edge*vec3(.03,.06,.09);
      float occ=texture2D(shadow,w.xz/1536.+.5).r;
      if(w.y<-.42) {
        vec2 grid=abs(mod(w.xz+vec2(14.,0.),32.)-16.);
        float road=1.-smoothstep(1.4,3.1,min(grid.x,grid.y)+.85*patches);
        col*=mix(.72+.3*patches,.32,road);
        col*=.14+.86*occ;
      }
      col*=.31+.69*smoothstep(-3.,7.,w.y);
      col*=.65+.36*grime;
      float stamp=step(.85,fract(q.y*.85))*step(.35,fract(q.x*.82));
      col*=1.-.12*stamp*(1.-snow);
      col+=vec3(.05,.11,.23)*exp(-abs(abs(w.x)-8.4)-abs(w.y-5.)*.84);
      // A row of recessed amber work lamps in the ice channel.
      float pool=length(vec2(abs(w.x)-4.5,mod(w.z+8.,16.)-8.));
      col+=vec3(1.,.31,.065)*(.14+.74*grime)*exp(-pool*.84-abs(w.y)*.69);
    #endif
    if(max(albedo.r,albedo.b)>1.) col=albedo;
    #ifndef ORBIT
      col=fog(col,w);
    #endif
    gl_FragColor=vec4(col,1.);
    ${TAIL}
  }`;

const white=[2.2,3.4,5.4], amber=[6,1.87,.37], beacon=[7,.23,.03];
const steel=0x687482, trim=0xa4acb1, iron=0x343b47, black=0x1d2531, rust=0xa95329;
const up=new Vector3(0,1,0);
function kit(parent,uniforms,orbit) {
  const batches=new Map(), lights=[], obj=new Object3D();
  const mat=new ShaderMaterial({uniforms,vertexShader:metalVS,fragmentShader:metalFS,
    defines:orbit?{ORBIT:1}:{},side:DoubleSide});
  const box=new BoxGeometry(), drum=new CylinderGeometry(.5,.5,1,24);
  function add(shape,p,size,color,rotation){
    obj.position.fromArray(p);
    obj.scale.fromArray(size);
    if(rotation?.isQuaternion) obj.quaternion.copy(rotation);
    else obj.rotation.set(...(rotation||[0,0,0]));
    obj.updateMatrix();
    if(!batches.has(shape)) batches.set(shape,[]);
    const rgb=Array.isArray(color)?new Color(...color):new Color(color);
    batches.get(shape).push([obj.matrix.clone(),rgb]);
  }
  const block=(x,y,z,a,b,c,t=steel,rotation)=>add(box,[x,y,z],[a,b,c],t,rotation);
  const tube=(x,y,z,d,h,t=steel,rotation)=>add(drum,[x,y,z],[d,h,d],t,rotation);
  function beam(a,b,r,c=steel){
    const start=new Vector3(...a),dir=new Vector3(...b).sub(start);
    const center=start.addScaledVector(dir,.5);
    add(box,center.toArray(),[r,dir.length(),r],c,obj.quaternion.setFromUnitVectors(up,dir.normalize()));
  }
  function lamp(x,y,z,r,col=amber){
    block(x,y,z,r,r*.68,r,col);
    lights.push(x,y,z,r,...col);
  }
  function finish(){
    for(const [shape,list] of batches){
      const mesh=new InstancedMesh(shape,mat,list.length);
      list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
      parent.add(mesh);
    }
    const geo=new BufferGeometry();
    for(const [attr,offset,size] of [['position',0,3],['radius',3,1],['hue',4,3]])
      geo.setAttribute(attr,new Float32BufferAttribute(lights.filter((_,i)=>i%7>=offset&&i%7<offset+size),size));
    parent.add(new Points(geo,new ShaderMaterial({
      uniforms,transparent:true,blending:AdditiveBlending,depthWrite:false,
      vertexShader:`attribute float radius;attribute vec3 hue;varying vec3 c;uniform float pixels;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          p.z+=radius*.88;
          gl_Position=projectionMatrix*p;
          float k=pixels*radius/max(.01,-p.z);
          gl_PointSize=clamp(18.*k,4.,190.);
          c=hue*min(1.,k*2.)*${orbit?'1.':'exp(p.z*.0023)'};
        }`,
      fragmentShader:`varying vec3 c;
        void main(){vec2 uv=gl_PointCoord-.5;float r=length(uv);
          gl_FragColor=vec4(c*(.32*exp(-14.*r)+.12*exp(-abs(uv.y)*95.-abs(uv.x)*7.)),1.);
          ${TAIL}
        }`
    })));
  }
  return {block,tube,beam,lamp,finish,add};
}

function iceport(parent,uniforms,rnd,mobile){
  const {block,tube,beam,lamp,finish,add}=kit(parent,uniforms,false);
  // Orthographic contact shadow atlas for the static structures on the ice.
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=mobile?768:1536;
  const ctx=canvas.getContext('2d');
  ctx.scale(canvas.width/1536,canvas.width/1536);
  ctx.translate(768,768);
  ctx.fillStyle='#fff';ctx.fillRect(-768,-768,1536,1536);
  ctx.fillStyle='#0005';
  const shade=(x,z,w,d,h)=>{
    for(let j=0;j<7;j++)ctx.fillRect(x-w/2+j*h*.085-2,z-d/2+j*h*.063-2,w+4,d+4);
  };
  const atlas=new CanvasTexture(canvas);
  atlas.flipY=false;
  uniforms.shadow={value:atlas};
  // The central induction rail, side channels, covered galleries and cable runs.
  block(0,-2,105,3400,3,3400,steel);
  block(0,-.35,120,15,.65,650,iron);
  for(const s of [-1,1]){
    for(const x of [1.55,2.2,4.8,5.7]){
      block(s*x,.05,120,.32,.33,650,black);
      block(s*x,.24,120,.18,.09,650,trim);
    }
    for(let i=-9;i<24;i++){
      const z=i*16;
      for(let j=0;j<8;j++) block(s*2.3,.035,z+j*2,2.62,.14,.45,steel);
      block(s*5.8,.64,z,1.5,1.58,15.9,steel);
      block(s*5.65,1.5,z,1.9,.23,15.94,trim);
      block(s*4.96,.8,z,.32,.58,1.1,iron);
      lamp(s*4.72,.85,z,.36);
      block(s*5,1.35,z+4,.08,.08,3,white);
      for(let j=0;j<4;j++) block(s*5.4,2,z+4*j,.085,1,.085,rust);
      block(s*5.4,2.5,z,.08,.1,16,rust);
      if(i%4===0) continue;
      const h=7+10*rnd();
      block(s*14,h*.5,z,10,h,15.7,iron);
      shade(s*14,z,10,16,h);
      // Service doors, lintels and insulated conduits on the end walls.
      for(const face of [-1,1]){
        const end=z+face*8;
        block(s*13.6,3.34,end,6.6,6.66,.45,black);
        for(let k=0;k<12;k++)
          block(s*13.6,.24+.5*k,end+face*.31,5.83,.44,.35,iron);
        block(s*13.6,6.35,end+face*.35,4.2,.081,.2,white);
        for(let k=0;k<3;k++){
          const x=s*(9.4+k*.48);
          tube(x,h/2,end+face*.24,.32,h+.85,k===0?rust:trim);
          for(let l=0;l<4;l++)tube(x,l*h/4+.1,end+face*.24,.39,.21,black);
        }
        for(let k=0;k<4;k++)
          block(s*(11.5+k*1.44),h*.81,end+face*.16,1.29,.64,.29,k===2?amber:iron);
      }
      for(let j=0;j<5;j++){
        const y=h*(j+.5)/5;
        block(s*8.96,y,z,.58,h*.155,15.8,j===3?black:steel);
        block(s*8.55,y+.1,z,.45,.23,16,trim);
        if(j===3)for(let k=-3;k<=3;k++)
          block(s*8.59,y-.44,z+2*k,.2,.49,1.5,rnd()>.48?white:iron);
      }
      for(let j=-1;j<=1;j++){
        block(s*8.41,h/2,z+6*j,.88,h+.82,.76,iron);
        beam([s*8.32,2,z+j*6],[s*6.3,6,z+j*6],.46,steel);
        const x=s*(11+rnd()*7);
        tube(x,h+1,z+5*j,2.4,3.5,steel);
        tube(x,h+2.66,z+5*j,2.68,.28,iron);
        tube(x,h+2.85,z+5*j,1.96,.14,black);
        block(s*14,h+.39,z+j*5,9,.36,.38,iron);
      }
      if(i%3===0) lamp(s*8.44,h+1,z,.37,beacon);
    }
  }
  for(const z of [-24,37,102,175]){
    for(const y of [7.4,10.1]) block(0,y,z,26,.73,1.5,iron);
    for(let x=-10;x<10;x+=2)
      beam([x,7.4,z],[x+2,10.1,z],.34,trim);
    for(const x of [-6,-3,3,6])lamp(x,7,z+.68,.43,white);
    block(0,9,z+1,4.2,2.5,.45,rust);
    block(0,9,z+1.25,3.5,.28,.15,amber);
  }
  // Pressure cylinders, service yards and dense outlying blocks.
  for(let i=0;i<(mobile?460:830);i++){
    const x=(rnd()>.5?1:-1)*(34+Math.floor(rnd()*24)*32),z=Math.floor(rnd()*47)*32-660;
    if(Math.abs(x)<77&&z>240&&z<470)continue;
    const h=4+Math.pow(rnd(),3)*74,w=11+rnd()*17;
    shade(x,z,w,23,h);
    block(x,h/2-1,z,w,h,23,rnd()>.6?steel:iron);
    block(x,h,z,w+1.3,2,24,trim);
    block(x,h+2,z,w*.68,3,14,iron);
    if(i%3===0)tube(x,h+5,z,6,10,steel);
    if(i%2===0)lamp(x,h+3,z+9,.94,i%4?white:amber);
    for(let j=1;j<4;j++){
      const color=rnd()>.53?[1.81,.61,.17]:steel;
      block(x,h*j/4,z+11.6,w*.69,.49,.6,color);
      block(x-w*.48,h*j/4,z,1.72,1.25,24,steel);
      if(i%3===0)block(x+w*.48,h*j/4,z,1.65,.66,18,color);
    }
    if(i%3===0){
      block(x-6,h*.67,z+7,5,h*.81,6,steel);
      block(x+4,h*.55,z-11,8,h*.93,4,iron);
      block(x,h*.4,z-13,w*.65,.45,1,white);
    }
  }
  // District heating mains on sleepers and illuminated intersections.
  for(let j=-8;j<=8;j++){
    for(const side of [-1,1]){
      const z=j*64+16;
      for(let k=0;k<3;k++)
        block(side*282,1.25,z+k*1.84,518,1.46,1.39,k===2?steel:iron);
      for(let i=0;i<17;i++){
        const x=side*(24+i*32);
        block(x,1,z+1.7,2,3,6,iron);
        if(i%2===0){
          block(x,4,z,.42,9,.42,steel);
          lamp(x,8.5,z,.76,(i+j)%3?amber:white);
        }
      }
    }
  }
  for(let s of [-1,1]){
    for(let k=1;k<6;k++){
      const x=s*(17+64*k);
      block(x,3,0,1.27,2.4,1024,iron);
      for(let i=-12;i<=12;i++){
        const z=i*36;
        block(x,1.6,z,2.9,5.5,2.9,steel);
        if(i%3===0)lamp(x,5,z,.91,white);
      }
    }
  }
  // Parabolic antennas pitched over the horizon.
  const dish=new SphereGeometry(.5,36,12,0,Math.PI*2,Math.PI-.98,.98);
  function receiver(x,z,r){
    shade(x,z,r,r,r);
    tube(x,r*.36,z,r*.87,r*.86,iron);
    for(let j=0;j<6;j++)tube(x,r*(.15+j*.1),z,r*.94,r*.036,j===4?rust:trim);
    const hub=new Vector3(x,1.72*r,z);
    const tilt=[.31,0,x>0?.59:-.56];
    add(dish,hub.toArray(),[2.36*r,1.43*r,2.36*r],trim,tilt);
    const objRotation=new Object3D().rotation.set(...tilt);
    const point=(a,b,c)=>new Vector3(a*r,b*r,c*r).applyEuler(objRotation).add(hub).toArray();
    function rim(a){return point(.98*Math.cos(a),-.397,.98*Math.sin(a))}
    for(let j=0;j<32;j++){
      let a=Math.PI*j/16;
      beam(rim(a),rim(a+Math.PI/16),r*.038,iron);
      beam(rim(a),point(0,-.74,0),r*.021,steel);
      if(j%8===0)beam(rim(a),point(0,.25,0),r*.024,black);
    }
    beam(point(0,.16,0),point(0,.32,0),r*.12,iron);
    lamp(...point(0,.34,0),r*.055,beacon);
    beam([x,r*.7,z],point(0,-.71,0),r*.39,steel);
  }
  receiver(-52,196,38);receiver(-95,330,43);receiver(105,104,56);
  for(let i=0;i<7;i++)receiver((i%2?1:-1)*(185+rnd()*200),i*120-450,46+rnd()*37);

  function pylon(x,z,h){
    shade(x,z,22,22,h);
    const levels=Math.floor(h/11), module=h/levels;
    for(let j=0;j<levels;j++){
      const y=j*module;
      const half=6+5*(1-y/h);
      block(x,y,z,half*2+2,1.2,half*2+2,j%4?iron:rust);
      block(x,y+module/2,z,half*1.26,module,half*1.28,black);
      for(const s of [-1,1]){
        for(const k of [-1,1]){
          block(x+s*half,y+module/2,z+k*half,1.9,module+1,1.9,trim);
          beam([x+s*half,y,z+k*half],[x-s*half,y+module,z+k*half],.74,steel);
          beam([x+s*half,y,z+k*half],[x+s*half,y+module,z-k*half],.71,steel);
          if(j%3===0)lamp(x+s*half,y+1,z+k*half,.66,amber);
        }
        for(let b=-2;b<=2;b++){
          block(x+s*(half+.7),y+module/2,z+b*1.32,.91,module,1,b%2?iron:steel);
          if(!b)block(x+s*(half+1.23),y+module/2,z,.1,module*.65,.3,white);
        }
      }
    }
    tube(x,h,z,25,8,steel);
    for(let j=0;j<20;j++){
      let a=j*Math.PI/10;
      block(x+12.45*Math.sin(a),h,z+12.45*Math.cos(a),3.4,1.55,.47,j%4?white:iron,[0,a,0]);
    }
    for(const y of [-4,2,5])tube(x,h+y,z,28,1.14,iron);
    for(const s of [-1,1]){
      beam([x,h-21,z],[x+s*24,h-9,z],1.9,steel);
      block(x+s*22,h-9,z,8,2.4,5,trim);
      lamp(x+s*24,h-7,z,1,beacon);
      for(let k=-1;k<=1;k++){
        const n=20+20*rnd();
        tube(x+s*6,h+n/2,z+k*4,.48,n,rust);
        lamp(x+s*6,h+n,z+k*4,.74,beacon);
      }
      for(let i=0;i<3;i++)beam([x,h-28,z+i*5],[x+s*104,0,z+20+i*5],.41,iron);
    }
  }
  pylon(76,313,214);pylon(-114,-146,177);pylon(214,-276,284);pylon(-273,157,156);
  finish();
}

// A local coordinate frame keeps metre-size structures precise in orbit.
function shipyard(parent,uniforms,rnd){
  const {block,tube,lamp,beam,finish}=kit(parent,uniforms,true);
  for(let i=-10;i<=10;i++){
    const y=i*13;
    block(0,y,0,13,12.7,13,iron);
    tube(0,y,0,17,10,i%4?steel:rust);
    for(let j=0;j<16;j++){
      let a=j*Math.PI/8,x=Math.cos(a),z=Math.sin(a);
      let c=rnd();
      block(x*8.6,y,z*8.6,1,11,3, c<.3?iron:trim,[0,-a,0]);
      for(let k=0;k<4;k++)block(x*9.3,y+2.45*k-4,z*9.3,.7,1+rnd(),2.45,c>.87&&k===2?white:steel,[0,-a,0]);
      if(j%4===0)lamp(9.7*x,y,9.7*z,.34,j%8?amber:white);
    }
    for(let s of [-1,1]){
      for(let k of [-1,1]){
        block(s*11,y,k*11,.92,13,.92,steel);
        beam([s*11,y-6.5,k*11],[s*11,y+6.5,-k*11],.55,trim);
        beam([s*11,y-6.5,k*11],[-s*11,y+6.5,k*11],.46,iron);
      }
      // The port-side service bay is open along the flight path.
      if(i%4!==0||(i===0&&s===-1))continue;
      block(s*59,y,0,104,2,3,trim);
      for(let j=0;j<11;j++){
        let x=s*(15+j*9);
        beam([x,y-2,-1],[x+9*s,y+2,-1],.57,steel);
        block(x,y+2,0,9,.8,1,iron);
        if(j===10)lamp(x,y+3,1,.86,beacon);
        for(let k of [-1,1]){
          block(x,y+k*13,0,8.6,20,.7,0x253961);
          for(let l=-2;l<=2;l++)block(x,y+k*(13+l*4),.43,8.6,.19,.32,steel);
          block(x+s*4.21,y+k*13,0,.24,20,1.2,trim);
        }
      }
    }
  }
  for(let i=-3;i<=3;i++){
    const x=-14-3*rnd(),y=i*34;
    tube(x,y,12,9,29,trim);
    for(let j=-2;j<=2;j++)tube(x,y+5*j,12,9.7,1.62,iron);
    block(x,y,6,6,7,13,steel);
    lamp(x,y,17,.87,amber);
  }
  finish();
}

function mountains(parent,uniforms,mobile,rnd){
  const grid=new PlaneGeometry(6400,6400,mobile?160:320,mobile?160:320);
  grid.rotateX(-Math.PI/2);
  const pos=grid.attributes.position;
  const values=Float32Array.from({length:65536},rnd);
  const val=(x,y)=>values[(x&255)+((y&255)<<8)];
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
    return (val(i,j)*(1-a)+val(i+1,j)*a)*(1-b)+(val(i,j+1)*(1-a)+val(i+1,j+1)*a)*b;
  }
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),r=Math.hypot(x,z);
    let h=0;
    for(let k=1;k<90;k*=2)h+=Math.abs(noise(x*k/710,z*k/630)-.5)*1370/Math.pow(k,.91);
    pos.setY(i,-9+Math.min(1,Math.max(0,(r-460)/615))*h);
  }
  grid.computeVertexNormals();
  parent.add(new Mesh(grid,new ShaderMaterial({
    uniforms,vertexShader:`varying vec3 w;varying vec3 N;
      void main(){w=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`${haze}
      varying vec3 w;varying vec3 N;
      void main(){
        float g=n(w.xz*.004)+.37*n(w.xz*.022);
        float snow=smoothstep(.84,1.17,N.y+g*.46);
        vec3 c=mix(vec3(.035,.052,.073),vec3(.48,.59,.71),snow);
        c*=.35+.9*max(dot(N,normalize(vec3(-.75,.46,-.4))),0.);
        gl_FragColor=vec4(fog(c,w),1.);
        ${TAIL}
      }`
  })));
}

function squall(parent,u,rnd,mobile){
  const flakes=new BufferGeometry();
  flakes.setAttribute('position',new Float32BufferAttribute(Float32Array.from({length:3*(mobile?2700:7150)},rnd),3));
  const snow=new Points(flakes,new ShaderMaterial({
    transparent:true,uniforms:u,depthWrite:false,
    vertexShader:`uniform float pixels,uTime; varying float v;
      void main(){
        vec3 p=mod(position*90.+vec3(7.,-3.6,1.)*uTime-cameraPosition,90.)-45.;
        vec4 q=viewMatrix*vec4(p+cameraPosition,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(pixels*.086/max(.2,-q.z),1.,20.);
        v=(1.-smoothstep(19.,44.,length(p)))*(.26+.62*position.x)*(1.-smoothstep(6.,10.,uTime));
      }`,
    fragmentShader:`varying float v;
      void main(){gl_FragColor=vec4(.72,.87,1.,v*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));
        ${TAIL}
      }`
  }));
  snow.frustumCulled=false;
  parent.add(snow);
}

function screen(scene,u,frag,order){
  const mesh=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms:u,depthTest:false,depthWrite:false,transparent:order>0,
    vertexShader:`varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,.9999,1.);}`,
    fragmentShader:frag
  }));
  mesh.renderOrder=order;
  mesh.frustumCulled=false;
  scene.add(mesh);
  return mesh;
}

export function createLift(mobile){
  const scene=new Scene(),camera=new PerspectiveCamera(60,1,.24,8700);
  const port=new Group(),station=new Group();
  scene.add(camera,port,station);
  let seed=37615;
  const rnd=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const u={uField:{value:field},uTime:{value:0},pixels:{value:720},aspect:{value:1}};
  iceport(port,u,rnd,mobile);
  mountains(port,u,mobile,rnd);
  squall(port,u,rnd,mobile);
  shipyard(station,u,rnd);
  screen(scene,u,orbitalSky,-10);
  // Finite cloud bank between the local and orbital frames. The camera
  // crosses the opaque core before changing the origin and length unit.
  const veil=screen(scene,u,`${haze}
    varying vec2 coord;uniform float aspect;
    void main(){
      vec2 uv=coord*vec2(aspect,1.);
      float s=uTime-13.5;
      float g=0.;
      for(int j=0;j<6;j++){
        float i=float(j);
        vec2 p=uv*(.072+.027*i)*exp(-.23*s)+vec2(i*.249,s*.049+i*.188);
        g+=n(p+g*.032)*.165;
      }
      float streak=n(uv*(.44+.18*sin(s*2.))+vec2(s*.14,-s*.21)+.17*g);
      g+=.43*(streak-.52);
      float a=1.-smoothstep(.47,3.26,abs(s)+(g-.49)*4.6);
      vec3 c=mix(vec3(.023,.036,.076),vec3(.53,.69,.91),smoothstep(.32,.79,g+.08*uv.y-.04*uv.x));
      gl_FragColor=vec4(c,max(a,1.-smoothstep(.18,.79,abs(s))));
      ${TAIL}
    }`,50);
  // Half-second knots give a continuous dolly with non-uniform speed.
  const rail=new CatmullRomCurve3([
    [0,2.3,22],[.44,2.24,34],[.79,2.14,50],[.83,2.05,69],[.33,2.08,89],
    [-.42,2.32,110],[-.91,2.6,132],[-.68,3.44,154],[.37,5,178],[2,10,206],
    [6,18,233],[12,30,257],[21,45,278],[34,63,294],[46,86,307],
    [54,116,322],[57,154,338],[56,196,354],[46,248,373],[26,315,398],
    [-5,396,423],[-39,500,451],[-71,639,476],[-92,807,500],[-104,1008,526],
    [-104,1240,557],[-103,1555,586],[-95,1910,628],[-81,2390,680]
  ].map(p=>new Vector3(...p)));
  const smooth=(a,b,t)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
  const target=new Vector3();
  function update(t,aspect,pixels){
    u.uTime.value=t;u.aspect.value=camera.aspect=aspect;
    u.pixels.value=pixels;
    port.visible=t<13.5;station.visible=t>18&&t<30;
    veil.visible=t>9.2&&t<17.8;
    camera.fov=58+13*smooth(2,7,t)-17*smooth(9,14,t)+9*smooth(24,29,t);
    if(port.visible){
      rail.getPoint(t/14,camera.position);
      const focus=smooth(4,7.9,t)*(1-smooth(8,11,t));
      target.set(60*focus,2.5+25*focus,200*focus+Math.max(0,camera.position.z-95)*(1-focus));
      camera.lookAt(target);
      camera.rotateZ(.037*Math.sin(t*1.41)-.41*smooth(4,7.6,t)+.82*smooth(7.6,12.6,t));
    }else{
      camera.position.set(0,0,0);camera.rotation.set(0,0,0);
      const d=27.85-t;
      station.position.set(31+(Math.max(d,0)**2*11+Math.max(d-4,0)**3*9)*Math.min(1,.38+aspect*.44),-9+d*13,-d*(62+12*Math.abs(d)));
      station.rotation.set(.17,-.43,-.37+.14*Math.sin(.9*t));
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    return .13*(1-smooth(7,10,t))+.32*smooth(9,13,t)*(1-smooth(13,16,t))
      +.21*Math.exp(-Math.abs(27.65-t)*2.2)+.75*smooth(30,32,t);
  }
  return {camera,scene,update};
}
