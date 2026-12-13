import { Group, BoxGeometry, InstancedMesh, Object3D, Color, MeshStandardMaterial, MeshBasicMaterial } from 'three';

// Tangential hull blocks, paired tracks and cross-braced trusses. Instance
// the parts of each rotating assembly together in the station's local XY plane.
export function habitat(radius, index) {
  const root = new Group(), hull = [], lights = [];
  const parts = [48,72,36][index];
  const step = 2*Math.PI/parts, span = 2*radius*Math.tan(step/2);
  const item = new Object3D();
  function block(a,r,z,w,h,d,tilt,color,lit=false) {
    item.position.set(Math.cos(a)*r,Math.sin(a)*r,z);
    item.rotation.set(tilt,0,a,'ZXY');
    item.scale.set(w,h,d);
    item.updateMatrix();
    (lit?lights:hull).push([item.matrix.clone(),new Color(color)]);
  }
  for(let j=0;j<parts;j++){
    const a = step*j;
    // A pair of open service docks between the two inhabited rotors.
    if (index===1 && Math.abs(Math.cos(a))<.72) continue;
    const height = index===0?12:index===1?6:22;
    for (const side of [-1,1]) {
      block(a,radius,side*height,3,span+.4,3,0,0x939798);
      block(a,radius+3,side*height,4,span*.82,5,0,0x444952);
      if (side===1 || j%4===0)
        block(a,radius-3,side*height,1.1,span*(j%3?.36:.68),1,0,j%6===0?0xff8742:0xc7edff,true);
      block(a,radius,0,1.5,Math.hypot(height*2,span),1.7,side*Math.atan2(height*2,span),0x969080);
    }
    if (j%4!==1) {
      block(a,radius+6,0,9,span*.94,height*1.8,0,j%3?0x838894:0x555866);
      for (let k=-2;k<=2;k++) block(a+k*step*.16,radius+11,0,1,span*.13,height*1.55,0,0x303944);
      block(a,radius-4,0,6,span*.74,height,0,0x75716c);
      for(let k=-1;k<=1;k++) block(a+k*step*.19,radius-7.1,0,.45,span*.12,.84,0,0xffce81,true);
    }
    if(j%6===0){
      block(a,radius+24,0,28,9,height*1.2,0,0x4e535c);
      for(const side of [-1,1]) block(a,radius+35,side*(height+15),2,span*2,29,0,0x2e3b5c);
    }
  }
  if (index===1) {
    for (const angle of [0,Math.PI]) {
      block(angle,108,0,65,12,22,0,0x77828b);
      block(angle,80,0,14,253,8,0,0x546374);
      for (let i=-6;i<=6;i++) {
        const offset = i*19;
        const a = angle + Math.atan2(offset,80);
        const r = Math.hypot(80,offset);
        block(a,r,0,20,15,16,0,0x89949d);
        block(a,r-11,0,2,7,3,0,0xffae54,true);
      }
    }
  }
  function assemble(list,material) {
    const mesh = new InstancedMesh(new BoxGeometry(),material,list.length);
    list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c);});
    root.add(mesh);
  }
  assemble(hull,new MeshStandardMaterial({roughness:.62,metalness:.18,emissive:0x242c38}));
  assemble(lights,new MeshBasicMaterial({color:new Color(1.6,1.6,1.6)}));
  return root;
}
