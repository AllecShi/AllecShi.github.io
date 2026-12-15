import {
  Scene, Group, Object3D, Vector3, Matrix4, Color, BoxGeometry, CylinderGeometry,
  SphereGeometry, InstancedMesh, CanvasTexture, RepeatWrapping, MeshBasicMaterial,
  DepthTexture, WebGLRenderTarget, OrthographicCamera, ShaderMaterial, AdditiveBlending,
  BufferGeometry, Float32BufferAttribute, Points, DoubleSide, NearestFilter,
  Data3DTexture, LinearFilter, RedFormat, LinearMipmapLinearFilter
} from 'three';
import { TAIL, field } from './space.js';

// Grayscale panel relief, stencil paint and thermal vents, mipmapped to keep
// the thin lines stable as the entire dock recedes to a few hundred pixels.
function surfaceMap(random){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d');
  function rect(x,y,w,h,c){
    ctx.fillStyle='rgb('+c+','+c+','+c+')';
    ctx.fillRect(x,y,w,h);
  }
  function sheet(x,y,w,h,depth){
    if(depth && Math.max(w,h)>48 && (depth>4||random()<.77)){
      const f=.27+random()*.45;
      if(w>h){
        const a=Math.round(w*f);
        sheet(x,y,a,h,depth-1);
        sheet(x+a,y,w-a,h,depth-1);
      }else{
        const a=Math.round(h*f);
        sheet(x,y,w,a,depth-1);
        sheet(x,y+a,w,h-a,depth-1);
      }
      return;
    }
    const tone=99+Math.floor(random()*103);
    rect(x,y,w,h,38);
    rect(x+2,y+2,w-2,h-2,222);
    rect(x+3,y+3,w-3,h-3,tone);
    const r=random();
    if(r<.18 && w>25){
      for(let i=8;i<h-7;i+=5)rect(x+7,y+i,w-14,3,43);
    }else if(r<.5){
      rect(x+6,y+5,w*.39,4,62);
      for(let i=9;i<h-4;i+=6)rect(x+7,y+i,2+random()*(w*.37),1,75);
    }
    for(const a of [5,w-4])for(const b of [5,h-4])rect(x+a,y+b,2,2,65);
  }
  sheet(0,0,1024,1024,10);
  const tex=new CanvasTexture(canvas);
  tex.wrapS=tex.wrapT=RepeatWrapping;
  tex.anisotropy=4;
  return tex;
}

function markings(){
  const canvas=document.createElement('canvas');
  canvas.width=2048;
  canvas.height=1024;
  const ctx=canvas.getContext('2d');
  for(let i=0;i<8;i++){
    ctx.save();
    ctx.translate(0,i>=4?512:0);
    const x=i%4*512;
    ctx.fillStyle=i>=4?'#d3cbb7':'#a54c21';
    ctx.fillRect(x,0,512,512);
    ctx.fillStyle=i>=4?'#141719':'#f3e6cd';
    ctx.font='bold 46px Arial';
    ctx.fillText('ORBITAL  /  DOCK',x+36,82);
    ctx.fillRect(x+38,112,436,6);
    ctx.font='900 269px Arial';
    ctx.fillText(String(i+1).padStart(2,'0'),x+23,349);
    ctx.font='bold 22px Arial';
    ctx.fillText('MAGNETIC CLAMP   //   KEEP CLEAR',x+39,402);
    for(let j=0;j<11;j++){
      const a=x+55+39*j;
      ctx.beginPath();ctx.moveTo(a,434);ctx.lineTo(a+22,434);
      ctx.lineTo(a+3,475);ctx.lineTo(a-19,475);ctx.fill();
    }
    ctx.restore();
  }
  const tex=new CanvasTexture(canvas);
  tex.anisotropy=8;
  return tex;
}

// Voxelise the rigid parts in station space once. Coarser mip levels
// approximate the fraction of the visible sky blocked by neighbouring decks.
function shielding(parts,mobile) {
  const n=mobile?64:128, cell=320/n;
  const data=new Uint8Array(n*n*n);
  const inv=new Matrix4(),pt=new Vector3();
  const clamp=x=>Math.min(n-1,Math.max(0,Math.floor(n*.5+x/cell)));
  for(const [shape,list] of parts){
    const box=shape instanceof BoxGeometry, sphere=shape instanceof SphereGeometry;
    for(const [mat,col] of list){
      if(col.r>1||col.b>1||col.g>1)continue;
      const m=mat.elements;
      const extent=i=>(Math.abs(m[i])+Math.abs(m[i+4])+Math.abs(m[i+8]))*.5;
      const a=extent(0),b=extent(1),c=extent(2);
      if(Math.min(a,b,c)<.28)continue;
      inv.copy(mat).invert();
      const lo=[clamp(m[12]-a),clamp(m[13]-b),clamp(m[14]-c)];
      const hi=[clamp(m[12]+a),clamp(m[13]+b),clamp(m[14]+c)];
      for(let z=lo[2];z<=hi[2];z++)for(let y=lo[1];y<=hi[1];y++)for(let x=lo[0];x<=hi[0];x++){
        pt.set(x+.5,y+.5,z+.5).multiplyScalar(cell).addScalar(-160).applyMatrix4(inv);
        if(Math.abs(pt.y)>.5)continue;
        if(box){
          if(Math.max(Math.abs(pt.x),Math.abs(pt.z))>.5)continue;
        }else if((sphere?pt.lengthSq():pt.x**2+pt.z**2)>.25)continue;
        data[x+n*(y+n*z)]=255;
      }
    }
  }
  const tex=new Data3DTexture(data,n,n,n);
  tex.format=RedFormat;
  tex.generateMipmaps=true;
  tex.minFilter=LinearMipmapLinearFilter;
  tex.magFilter=LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

const hullVS=`
  varying vec3 P,N,V,tint;
  varying vec2 st,signUV,faceSize;
  void main(){
    mat3 m=mat3(instanceMatrix);
    vec3 size=vec3(length(m[0]),length(m[1]),length(m[2]));
    N=normalize(m*(normal/(size*size)));
    P=(instanceMatrix*vec4(position,1.)).xyz;
    vec4 world=modelMatrix*vec4(P,1.);
    V=transpose(mat3(modelMatrix))*(cameraPosition-world.xyz);
    tint=instanceColor;
    signUV=uv;
    vec3 a=abs(normal);
    vec2 face=a.x>.8?size.zy:a.y>.8?size.xz:size.xy;
    faceSize=face;
    st=uv*face*.129+fract(instanceMatrix[3].xz*.143);
    gl_Position=projectionMatrix*viewMatrix*world;
  }`;
const hullFS=`
  uniform highp sampler3D shield;
  uniform sampler2D labels,plating,depthMap,noiseMap;
  uniform mat4 shadowProjection;
  uniform vec3 sun;
  uniform float texel;
  varying vec3 P,N,V,tint;
  varying vec2 st,signUV,faceSize;

  float illumination(vec3 p,vec3 n){
    vec3 s=(shadowProjection*vec4(p+n*.121,1.)).xyz*.5+.5;
    float visibility=0.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      float raw=texture2D(depthMap,s.xy+vec2(float(i),float(j))*texel).r;
      visibility+=step(s.z-.00024,raw);
    }
    return visibility/9.;
  }
  // Direct light and broad reflected light are occluded separately.
  float access(vec3 p,vec3 n){
    vec3 uv=.5+p/320.;
    float contact=textureLod(shield,uv+n*.006,0.).r;
    float bay=textureLod(shield,uv+n*.017,1.6).r;
    float dock=textureLod(shield,uv+n*.05,3.).r;
    return exp(-1.52*contact-2.2*bay-1.6*dock);
  }
  float distribution(float nh,float r){
    float a=r*r;
    float d=1.+nh*nh*(a*a-1.);
    return a*a/max(.0001,3.14159*d*d);
  }
  vec3 bump(vec3 n,float relief){
    vec3 U=dFdx(P),W=dFdy(P);
    vec3 a=cross(W,n),b=cross(n,U);
    float det=dot(U,a);
    vec3 gradient=(a*dFdx(relief)+b*dFdy(relief))*sign(det);
    return normalize(n-gradient/max(.0000001,abs(det)));
  }
  void main(){
    vec3 N0=normalize(N),v=normalize(V);
    float plate=texture2D(plating,st).r;
    float micro=texture2D(plating,st*5.81+.122).r;
    float grit=texture2D(noiseMap,st*5.8).r;
    float grime=texture2D(noiseMap,st*vec2(1.78,.24)).r;
    vec2 edgeDistance=min(signUV,1.-signUV)*faceSize;
    float bevel=1.-smoothstep(.0,.046,min(edgeDistance.x,edgeDistance.y));
    float fade=1.-smoothstep(.025,.46,length(fwidth(P)));
    float height=.032*plate+.011*micro+.0026*grit-.026*bevel;
    vec3 n=normalize(mix(N0,bump(N0,height),fade));
    vec3 h=normalize(sun+v);
    float nl=max(0.,dot(n,sun)),nv=max(.001,dot(n,v));
    float nh=max(.0,dot(n,h)),vh=max(.0,dot(v,h));
    float rough=clamp(.145+.25*grit+.14*grime+.18*(1.-plate)-.11*bevel,.138,.7);
    vec3 base=tint*(.16+1.19*plate)*(.34+.56*grime+.54*micro);
    // A fine, brushed reflection along the edge of exposed sheet metal.
    float metal=.47+.4*bevel;
    vec3 f0=mix(vec3(.054),base,metal);
    vec3 fresnel=f0+(1.-f0)*pow(max(.0,1.-vh),5.);
    float k=pow(rough+1.,2.)*.125;
    float g=1./max(.001,4.*mix(nv,1.,k)*mix(nl,1.,k));
    vec3 spec=fresnel*distribution(nh,rough)*g;
    float ao=access(P,N0)*smoothstep(.025,.36,plate);
    float shadow=illumination(P,N0);
    vec3 key=vec3(2.65,2.21,1.63)*shadow*nl;
    vec3 c=(base*(1.-.58*metal)+min(spec,vec3(2.6)))*key;
    vec3 ref=reflect(-v,n);
    vec3 planetDir=normalize(vec3(-.78,-.43,.36));
    float facing=max(0.,dot(n,planetDir));
    float reflection=smoothstep(.56,1.,dot(ref,planetDir));
    float grazing=pow(1.-min(1.,nv),4.);
    vec3 fill=vec3(.008,.014,.025)+vec3(.064,.118,.193)*facing;
    c+=ao*(base*fill+vec3(.073,.144,.24)*(.21+reflection)*(grazing+.13*plate));
    c+=vec3(.003,.005,.008)*plate;
    // Irregular pools cast by the recessed service lighting.
    vec3 lamp=vec3(P.x>0.?18.6:-24.4,P.x>0.?12.6:6.6,P.x>0.?10.:-15.);
    vec3 d=lamp-P;
    d.z=mod(d.z+9.,18.)-9.;
    float decay=max(.21,dot(d,d));
    c+=vec3(.63,.81,1.)*(base*.65+.039)*max(0.,dot(n,normalize(d)))*3.2/decay;
    float bounce=max(0.,dot(ref,normalize(d)));
    c+=vec3(.39,.65,1.)*pow(bounce,54.)*ao/(1.+.08*decay);
    c+=vec3(.35,.17,.051)*max(0.,n.y)*exp(-abs(P.y+16.)*.71-abs(P.x)*.062)*plate;
    if(max(tint.r,tint.b)>1.)c=tint*.72;
    if(tint.g>7.){
      vec3 ink=texture2D(labels,vec2((signUV.x+mod(tint.r,4.))*.25,(signUV.y+1.-step(4.,tint.r))*.5)).rgb;
      c=ink*ink*(.32+.62*plate)*(.072+.15*ao+.8*nl*shadow);
    }
    gl_FragColor=vec4(c,1.);
    ${TAIL}
  }`;


// Static sunlight is baked once in dock space. Every module can cast shadows
// on the modules behind it without another shadow pass during flight.
function bake(renderer,root,mobile,uniforms){
  const width=mobile?1024:2048;
  const map=new WebGLRenderTarget(width,width);
  map.depthTexture=new DepthTexture(width,width);
  map.depthTexture.minFilter=map.depthTexture.magFilter=NearestFilter;
  const light=new OrthographicCamera(-199,199,199,-199,1,640);
  light.position.copy(uniforms.sun.value).multiplyScalar(311);
  light.lookAt(0,0,0);
  light.updateMatrixWorld();
  const scene=new Scene();
  scene.add(root);
  const depth=new MeshBasicMaterial({side:DoubleSide});
  scene.overrideMaterial=depth;
  const old=renderer.getRenderTarget();
  renderer.setRenderTarget(map);
  renderer.render(scene,light);
  renderer.setRenderTarget(old);
  scene.remove(root);
  depth.dispose();
  uniforms.shadowProjection.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse);
  uniforms.depthMap.value=map.depthTexture;
  uniforms.texel.value=1/width;
  return map;
}

const graphite=0x39414d, carbon=0x171d26, nickel=0xa9acb0, porcelain=0xd7d4c9;
const gold=0xbb813d, copper=0xbb4b23, slate=0x67717b;
const ice=[1.68,2.21,3.08], cabin=[1.61,.94,.38], caution=[2.31,.17,.054];
const up=new Vector3(0,1,0);
const TAU=Math.PI*2;

// All shapes use local metres, with the clear flight path along -Z.
function buildDock(renderer,mobile) {
  const root=new Group();
  let seed=47746;
  const rnd=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const uniforms={
    labels:{value:markings()},plating:{value:surfaceMap(rnd)},depthMap:{value:null},noiseMap:{value:field},texel:{value:0},
    shadowProjection:{value:new Matrix4()},sun:{value:new Vector3(.63,.62,-.33).normalize()}
  };
  const mat=new ShaderMaterial({uniforms,vertexShader:hullVS,fragmentShader:hullFS});
  const box=new BoxGeometry(), pipe=new CylinderGeometry(.5,.5,1,10);
  const drum=new CylinderGeometry(.5,.5,1,36), cap=new SphereGeometry(.5,22,12);
  const obj=new Object3D(),batches=new Map(), bulbs=[], colors=[], radii=[];
  function piece(geometry,x,y,z,w,h,d,t,angle){
    obj.position.set(x,y,z);
    obj.scale.set(w,h,d);
    if(angle?.isQuaternion)obj.quaternion.copy(angle);
    else obj.rotation.set(...(angle||[0,0,0]));
    obj.updateMatrix();
    if(!batches.has(geometry))batches.set(geometry,[]);
    batches.get(geometry).push([obj.matrix.clone(),Array.isArray(t)?new Color(...t):new Color(t)]);
  }
  const panel=(x,y,z,w,h,d,t=slate,angle)=>piece(box,x,y,z,w,h,d,t,angle);
  const tank=(x,y,z,d,h,t=slate,angle)=>piece(d>3?drum:pipe,x,y,z,d,h,d,t,angle);
  function beam(a,b,w,t=slate,round=false){
    const p=new Vector3(...a),v=new Vector3(...b).sub(p);
    p.addScaledVector(v,.5);
    piece(round?pipe:box,p.x,p.y,p.z,w,v.length(),w,t,obj.quaternion.setFromUnitVectors(up,v.normalize()));
  }
  function lamp(x,y,z,r,c=ice){
    panel(x,y,z,r*.55,r*.31,r*.55,c);
    bulbs.push(x,y,z);
    colors.push(...c);
    radii.push(r*.63);
  }
  // Ribbed pressure vessels with individual armour panels, coolant lines,
  // window belts and external airlocks. Y is the vessel's long axis.
  function module(x,y,z,r,len,index){
    const steps=r>8?28:16;
    const slots=TAU/steps, span=r*slots;
    tank(x,y,z,2*r,len,graphite);
    for(const side of [-1,1]){
      const h=y+side*.5*len;
      piece(cap,x,h,z,1.96*r,.88*r,1.96*r,nickel);
      tank(x,h,z,r*2.14,1.28,carbon);
      tank(x,h+side*.82,z,r*2.08,.36,nickel);
      tank(x,h+side*r*.31,z,r*1.51,1.25,graphite);
      tank(x,h+side*r*.4,z,r*1.24,.92,gold);
    }
    for(let j=0;j<steps;j++){
      const a=j*slots,X=Math.sin(a),Z=Math.cos(a),rot=[0,a,0];
      const attach=(radius,height,w,h,d,c)=>panel(x+X*radius,y+height,z+Z*radius,w,h,d,c,rot);
      const metal=j%7===2?copper:rnd()>.42?porcelain:slate;
      attach(r+.16,0,span*.89,len*.86,.5,metal);
      for(const side of [-1,1]){
        attach(r+.45,len*.29*side,span*.77,len*.23,.58,rnd()>.48?nickel:graphite);
        attach(r+.96,len*.38*side,span*.68,.23,.18,carbon);
      }
      if(j%4===1){
        tank(x+X*(r+.93),y,z+Z*(r+.93),span*.57,len*.71,iron(index));
        for(let k=-2;k<=2;k++)attach(r+1.1,k*len*.153,span*.82,.31,1.43,slate);
      }else{
        attach(r+.49,.4,span*.92,2.2,.72,carbon);
        for(let k=-1;k<=1;k++){
          const b=a+k*slots*.26;
          panel(x+Math.sin(b)*(r+.91),y+.47,z+Math.cos(b)*(r+.91),span*.167,.49,.24,
            rnd()>.46?(index%2?cabin:ice):graphite,[0,b,0]);
        }
      }
      if(j%6===0)lamp(x+X*(r+1.5),y-1.12,z+Z*(r+1.5),.32,cabin);
    }
  }
  function iron(i){return i%2?gold:slate;}
  function truss(x,y,z,len,width,height){
    const count=Math.ceil(len/6.5);
    for(const s of [-1,1])for(const k of [-1,1]){
      const Y=y+s*height/2,Z=z+k*width/2;
      panel(x,Y,Z,len,.58,.72,nickel);
      panel(x,Y-s*.72,Z,len,.22,.32,k<0?copper:graphite);
      for(let i=0;i<count;i++){
        const a=x-len/2+i*len/count,b=a+len/count;
        beam([a,Y,Z],[b,y-s*height/2,Z],.34,slate);
        beam([a,Y,Z],[b,Y,z-k*width/2],.26,slate);
        if(k>0)panel(a,Y,z,.45,.72,width+.4,iron(i));
      }
    }
    for(const k of [-1,0,1])tank(x,y+k*height*.2,z,1.22,len,k===1?gold:graphite,[0,0,Math.PI/2]);
  }
  // Primary stack and the offset service mast.
  for(let i=-3;i<=3;i++){
    module(38,i*34,0,i===0?12.6:10.4,27.1,i);
    const y=i*34;
    panel(52,y,-4,11,33.9,15,graphite);
    for(let j=0;j<9;j++){
      const x=27+j*2.94;
      panel(x,y,-14,2.1,34,3,j%3?slate:nickel);
      if(i%2)panel(x,y,14,2,17+rnd()*13,5,graphite);
    }
    for(let j=-3;j<=3;j++)panel(55,y+j*4.6,3,12,3.2,4.2,j%2?graphite:nickel);
    if(i!==0){
      const x=-37;
      panel(x,y,-16,10,34.2,13,carbon);
      module(x,y,-8,i%2?5.8:4.4,23,i);
      for(let k=-2;k<=2;k++){
        tank(x+k*2.4,y,-21,1.26,34.1,k%2?slate:gold);
        panel(x+5.2,y+k*6,-16,2.8,4.8,9,nickel);
      }
    }
  }
  tank(-37,0,-14,8.3,59,graphite);
  for(let i=-6;i<=6;i++){
    tank(-37,3*i,-14,9.8,1.3,i%3?nickel:gold);
    panel(-32,3*i,-14,2,2.6,5,slate);
  }
  for(let s of [-1,1]){
    truss(3,30*s,-6,78,12,8);
    truss(4,82*s,-9,81,8,5);
    for(let j=0;j<15;j++){
      const x=-32+j*5;
      if(j%3!==1)panel(x,s*30,1,4.71,6.35,2.2,rnd()>.34?nickel:graphite);
      panel(x,s*25.6,-.7,4.95,1.09,5,carbon);
      if(j%4===0)lamp(x,s*25,1.6,.51,s<0?cabin:ice);
    }
    beam([-31,32*s,-9],[25,79*s,-7],1.78,slate);
    beam([28,34*s,-9],[-31,78*s,-7],1.32,graphite);
  }
  // The dry dock projects well beyond the silhouette of the main stack.
  // Each deck has a recessed utility trench, exposed pipes and signals.
  for(const s of [-1,1]){
    const x=s>0?23:-29;
    const z0=s>0?10:-15;
    const y=s>0?1:-5;
    panel(x+s*8,y,z0,12,16,110,graphite);
    for(let j=-3;j<=3;j++){
      tank(x+s*(1.4+Math.abs(j)*.32),y+j*2.74,z0,1.27,108,j%2?slate:gold,[Math.PI/2,0,0]);
    }
    for(let j=-8;j<=8;j++){
      const z=z0+j*6;
      panel(x+s*5.6,y,z,10,19.2,1.44,slate);
      for(let k of [-1,1]){
        const Y=y+k*7.1;
        const style=Math.floor(rnd()*4);
        panel(x,Y,z,3.3,4.81,5.7,style===3?copper:graphite);
        panel(x-s*1.8,Y,z,1.35,3.92,4.9,graphite);
        if(style===0){
          for(let b=-3;b<=3;b++)
            panel(x-s*2.45,Y+b*.52,z,.36,.27,4.2,slate);
        }else if(style===1){
          for(let b=-1;b<=1;b++){
            tank(x-s*2.61,Y,z+1.31*b,.96,3.68,b?slate:gold);
            for(const side of [-1,1])tank(x-s*2.61,Y+side*1.1,z+1.31*b,1.16,.32,nickel);
          }
        }else if(style===2){
          panel(x-s*2.43,Y,z,1,3.61,4.73,porcelain);
          panel(x-s*3.05,Y+1.14,z,.3,.26,4.02,carbon);
          panel(x-s*3.05,Y+.55,z,.3,.26,3.67,copper);
        }else{
          for(const side of [-1,1]){
            beam([x-s*2.9,Y+side*1.9,z-2.6],[x-s*2.9,Y-side*1.9,z+2.6],.41,nickel);
          }
        }
        beam([x,Y,z],[x-s*3.9,Y+k*4.9,z+3],.48,porcelain);
        panel(x-s*3.8,Y+k*5.2,z,.62,.74,6.1,nickel);
        for(let l=0;l<4;l++)panel(x-s*3,Y+k*(3.33+l*.47),z,.18,.19,6.1,l===0?gold:graphite);
        if(j%3===0)lamp(x-s*3.8,Y+k*4.61,z,.34,k===1?ice:cabin);
      }
      panel(x-s*1.3,y,z,2,6.8,5.29,carbon);
      const marked=(j+7)%5===0;
      if(marked){
        panel(x-s*3.28,y,z,.37,5.91,5.91,graphite);
        panel(x-s*3.51,y,z,2.77,2.77,.15,[(s>0?0:4)+(j+7)/5,8,0],[0,-s*Math.PI/2,0]);
        panel(x-s*3.97,y+3,z,1.33,.3,4.5,slate);
        panel(x-s*4.11,y+2.8,z,.14,.12,3.4,ice);
      }else{
        for(let b=-3;b<=3;b++){
          const q=z+b*.72;
          panel(x-s*2.48,y-1.14,q,.4+1.42*rnd(),1.2+2.38*rnd(),.46,rnd()>.87?gold:graphite);
          if(j%3===0)panel(x-s*2.56,y+1.59,q,.22,.44,.48,rnd()>.5?cabin:slate);
        }
        for(let k=0;k<4;k++){
          const p=x-s*(3.13+k*.24),h=y+1.16+.4*k;
          beam([p,h,z-3],[p,h,z+1.7],.26,k===1?copper:slate,true);
          beam([p,h,z+1.7],[x,h,z+3],.26,nickel,true);
        }
      }
      if(!marked && j%4===0){
        panel(x-s*3.1,y,z,1.6,10,1.26,slate);
        lamp(x-s*4.2,y+3.5,z,.37,caution);
      }
    }
    // Outboard access gantries. Narrow rails and hydraulic actuators supply
    // human-scale detail in the foreground as the camera banks past them.
    for(let i=-2;i<=2;i++){
      const z=z0+21*i;
      const h=y+(i%2?1:-1)*(8+4*rnd());
      const end=x-s*(6+5*rnd());
      for(const k of [-1,1]){
        const Z=z+k*1.19;
        beam([x,h,Z],[end,h,Z],.65,copper);
        beam([x,h+4.8,Z],[end,h,Z],.32,nickel,true);
        beam([x,h-4.8,Z],[end,h,Z],.41,graphite);
        beam([x,h+.93,Z],[end,h+.93,Z],.11,porcelain);
        for(let j=0;j<7;j++)panel(x+(end-x)*j/6,h+.45,Z,.11,1.26,.11,slate);
      }
      tank(end,h,z,2.12,3.52,graphite,[Math.PI/2,0,0]);
      lamp(end,h,z+1.92,.24,ice);
    }
    // Forward mooring    // Forward mooring forks, lateral struts and recessed docking sockets.
    for(let k of [-1,1]){
      const z=z0+k*52;
      tank(x+s*6,y,z,14.7,10,slate,[Math.PI/2,0,0]);
      for(let j=0;j<5;j++)
        tank(x+s*6,y,z+k*(5+j*.63),14-j*1.6,.67,j%2?carbon:nickel,[Math.PI/2,0,0]);
      for(let j=0;j<24;j++){
        const a=j*TAU/24,X=x+s*6+Math.sin(a)*2.54,Y=y+Math.cos(a)*2.54;
        panel(X,Y,z+k*8.09,.48,1.3,.48,j%3?slate:carbon,[0,0,-a]);
        panel(X,Y,z+k*8.42,.12,.43,.14,j%3?carbon:nickel,[0,0,-a]);
      }
      panel(x+s*6,y,z+k*8.07,1.62,1.62,.2,[(s>0?0:4)+(k>0?3:0),8,0]);
      for(let j=0;j<12;j++){
        const a=j*TAU/12;
        const X=x+s*6+Math.sin(a)*5.6,Y=y+Math.cos(a)*5.6;
        panel(X,Y,z+k*6.4,1.55,.81,1.7,iron(j),[0,0,-a]);
        if(j%3===0)lamp(X,Y,z+k*7.6,.36,ice);
      }
      for(let side of [-1,1]){
        beam([x+s*5,y+side*6,z],[x+s*8,y+side*43,0],2.34,slate);
        beam([x+s*5,y+side*9,z],[x+s*8,y+side*48,0],1.34,nickel);
      }
    }
  }
  // A crane and a small docked tug break up the silhouette of the cargo arm.
  truss(-62,19,-17,59,4.5,5);
  beam([-40,42,-17],[-87,19,-17],.87,nickel);
  beam([-41,-12,-17],[-88,19,-17],1.06,slate);
  for(let i=0;i<5;i++){
    const x=-49-i*9;
    panel(x,13,-17,8.2,6.2,6.8,i%2?nickel:copper);
    for(let j=-2;j<=2;j++)panel(x+j*1.5,13,-13.41,.24,5.7,.42,graphite);
  }
  module(-82,30,-17,5.8,19,3);
  for(let i=0;i<5;i++){
    let x=-78-i*2;
    tank(x,45,-17,.41,20+6*rnd(),nickel);
    lamp(x,55,-17,.27,caution);
  }
  // Staggered radiator fields. Leave the central approach clear.
  for(let [x,y,z,s,count] of [[62,62,-4,1,8],[62,89,-4,1,8],[-43,-71,-16,-1,6],[-43,-41,-16,-1,6],[59,-57,2,1,5]]){
    truss(x+s*(count*5-3),y,z,count*10+4,4.3,3.5);
    for(let j=0;j<count;j++){
      const X=x+s*j*10;
      for(let k of [-1,1]){
        panel(X,y+k*7.42,z,9.55,10.82,.78,0x243451);
        panel(X-4.65,y+k*7.45,z,.17,11.1,1.27,slate);
        for(let b=-2;b<=2;b++)panel(X,y+k*7.4+b*2.17,z+.46,9.6,.09,.16,nickel);
      }
      if(j===count-1)lamp(X+s*5.1,y,z,.84,caution);
    }
  }
  // Clusters of propellant tanks, docking cranes and telemetry whiskers.
  for(let side of [-1,1]){
    for(let j=-1;j<=1;j++){
      const x=53+j*5.4,y=side*18;
      tank(x,y,16,4.96,27,gold);
      for(let k of [-1,1]){
        piece(cap,x,y+13.5*k,16,4.92,5.87,4.92,nickel);
        tank(x,y+8.97*k,16,5.33,1.33,carbon);
      }
    }
    for(let i=0;i<17;i++){
      const x=38+rnd()*18-9,z=rnd()*16-8;
      const h=6+rnd()**2*45;
      tank(x,side*(114+h*.5),z,.36,h,slate);
      tank(x,side*(114+h*.31),z,.86,h*.62,nickel);
      if(i%3===0)lamp(x,side*(114+h),z,.57,caution);
    }
    const pivot=[-36,side*62,1],joint=[-61,side*53,36],tip=[-47,side*35,65];
    beam(pivot,joint,3.42,copper);
    beam(joint,tip,2.61,nickel);
    for(const pt of [pivot,joint,tip]){
      tank(...pt,7.1,5.6,graphite,[0,0,Math.PI/2]);
      lamp(pt[0],pt[1],pt[2]+3.57,.51,caution);
    }
  }
  // Pressure locks, cable galleries and service rails give the passing
  // structures a second and third scale beyond the main structural bays.
  for(const s of [-1,1]){
    const X=s>0?23:-29,Y=s>0?1:-5,Z=s>0?10:-15;
    for(const side of [-1,1]){
      const y=Y+side*5;
      for(let j=0;j<6;j++){
        const x=X-s*(3.3+.22*j),h=y+side*(j%3)*.18;
        panel(x,h,Z,.16,.14,102,j===3?gold:graphite);
        panel(x,h+.071,Z,.09,.052,102,j===2?copper:nickel);
      }
      for(let j=-17;j<=17;j++){
        const z=Z+2.92*j;
        const x=X-s*4.41;
        panel(x,y,z,1.32,.82,.18,slate);
        panel(x,y+side*1.13,z,.12,2.26,.12,nickel);
        if(j%3===0)panel(x,y+side*.9,z,.24,.17,.21,carbon);
      }
      for(let h of [.57,1.86])panel(X-s*4.41,y+side*h,Z,.09,.09,100,slate);
    }
    for(let j=0;j<13;j++){
      const z=Z+(j-6)*7.52;
      const deck=Y+((j%4)<2?1:-1)*(10+rnd()*2.6);
      const x=X-s*2;
      panel(x,deck,z,4.3,3.27,6.81,graphite);
      for(let b=0;b<14;b++){
        const w=.21+rnd()*1.84,h=.21+rnd();
        const a=x-s*2.03, f=deck+(rnd()-.5)*2.62, g=z+(rnd()-.5)*5.5;
        panel(a,f,g,w,h,.61+rnd()*1.19,[slate,nickel,graphite,carbon][b%4]);
        if(b%4===0)panel(a-s*(w*.5),f,g,.05,h*.23,.31,b===4?ice:carbon);
      }
      if(j%2){
        const h=deck+(deck>Y?3.7:-3.7);
        tank(x,h,z,3.1,6.08,nickel,[Math.PI/2,0,0]);
        for(const k of [-1,1]){
          piece(cap,x,h,z+k*3,3,3,2,slate);
          tank(x,h,z+k*2.17,3.35,.38,graphite,[Math.PI/2,0,0]);
          panel(x,deck+(h-deck)*.5,z+k*1.7,2.87,2.16,.49,iron(k));
        }
      }
    }
    for(let j=-4;j<=4;j++){
      const z=Z+j*11.6;
      const y=Y+(j%2?3.86:-4.22);
      for(let k=0;k<6;k++){
        const a=X-s*(4.42+.12*k),r=1.3+.25*k;
        beam([X,y,z-r],[a,y,z-r],.098,slate,true);
        beam([a,y,z-r],[a,y,z+r],.098,k===2?copper:nickel,true);
        beam([a,y,z+r],[X,y,z+r],.098,slate,true);
      }
    }
  }

  // A long, off-axis assembly line, only partly clad. The foreground
  // brackets and overhead worklights obscure the sunrise in succession.
  for(const [y,z,span] of [[19,28,60],[-25,-44,54],[45,-21,113]]){
    truss(2,y,z,span,6,3.25);
    for(const side of [-1,1]){
      const x=side*(span*.5-4);
      beam([x,y,z],[side*32,y*1.5,-9],1.52,slate);
      beam([x,y+2,z],[side*32,y*1.5+2,-9],.76,nickel);
      for(let i=0;i<6;i++)
        panel(2,y+2.4,z+(i-3)*.31,span,.12,.17,i%3?slate:gold);
    }
    for(let i=0;i<span/3-1;i++){
      const x=4-span/2+i*3;
      const h=1.63+3.14*rnd();
      panel(x,y+h*.5,z,2.92,h,5.61,i%4===0?slate:graphite);
      for(let k=0;k<7;k++){
        const H=.37+1.42*rnd();
        panel(x+(rnd()-.5)*1.79,y+h*.41,z+2.9,.21+1.27*rnd(),H,.17+rnd(),k%2?nickel:graphite);
      }
      if(i%3===0){
        panel(x,y-2,z+2.6,1.44,.58,.85,graphite);
        lamp(x,y-2.21,z+3.11,.23,ice);
      }
    }
  }
  // Communications boom and separate antenna clusters.
  truss(94,-11,-14,92,5,6);
  beam([51,36,-12],[113,-11,-14],1.15,slate);
  for(let j=0;j<13;j++){
    const x=62+j*5.86;
    const h=6+Math.pow(rnd(),3)*25;
    panel(x,-10,-13,3.34,h,5.71,graphite);
    panel(x,-8+h*.32,-10,2.93,2.61,2.26,nickel);
    tank(x,-5+h*.5,-14,.62,12.2+h,slate);
    if(j%3===0)lamp(x,1.1+h,-14,.37,caution);
  }
  for(const [x,y,z] of [[79,-24,-14],[-68,26,-17],[45,100,9],[-33,-35,4]]){
    panel(x,y,z,11,5,6.4,graphite);
    for(let i=0;i<7;i++){
      const h=3+12*rnd();
      tank(x+i*1.41-4,y+h*.5,z,.46,h,slate);
      tank(x+i*1.41-4,y+h*.77,z,.7,.6,nickel);
    }
  }

  uniforms.shield={value:shielding(batches,mobile)};
  for(const [g,list] of batches){
    const mesh=new InstancedMesh(g,mat,list.length);
    list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
    root.add(mesh);
  }
  const map=bake(renderer,root,mobile,uniforms);
  const lights=new BufferGeometry();
  lights.setAttribute('position',new Float32BufferAttribute(bulbs,3));
  lights.setAttribute('rgb',new Float32BufferAttribute(colors,3));
  lights.setAttribute('size',new Float32BufferAttribute(radii,1));
  const glow=new ShaderMaterial({
    depthWrite:false,transparent:true,blending:AdditiveBlending,
    vertexShader:`attribute float size;attribute vec3 rgb;varying vec3 hue;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float r=size*length(modelMatrix[0].xyz);
        p.z+=r*.89;
        float scale=r/max(.1,-p.z);
        gl_PointSize=clamp(11300.*scale,4.,158.);
        hue=rgb*min(1.,scale*1230.);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying vec3 hue;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float halo=.38*exp(-length(p)*16.)+.22*exp(-abs(p.y)*97.-abs(p.x)*6.);
        gl_FragColor=vec4(hue*halo,1.);
        ${TAIL}
      }`
  });
  root.add(new Points(lights,glow));
  root.children.forEach(part=>{part.userData.dockPart=true;});
  // Keep the depth attachment alive with the shared template.
  return {root,map};
}

// Instances share the static geometry, material and baked depth texture.
let dock;
export function shipyard(renderer,mobile){
  dock??=buildDock(renderer,mobile);
  return dock.root.clone();
}
