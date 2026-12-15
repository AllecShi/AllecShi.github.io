// A second celestial sphere. Map image-plane impact parameter to the direction
// at infinity. The logarithmic turn close to the critical ray produces multiple
// images of the same star field without drawing luminous circles.
export const gravity = `
  vec2 spinRay(vec2 u,float a){
    float s=sin(a),c=cos(a);
    return vec2(c*u.x-s*u.y,s*u.x+c*u.y);
  }
  float grainAt(vec2 v){
    vec3 p=fract(v.xyx*vec3(.1077,.1093,.1133));
    p+=dot(p,p.yzx+19.57);
    return fract((p.x+p.z)*p.y);
  }
  float pinpoints(vec2 p,float scale) {
    vec2 cell=p*scale;
    vec2 key=floor(cell);
    float seed=grainAt(key);
    vec2 q=fract(cell)-.5-.62*(vec2(grainAt(key+.43),grainAt(key+.8))-.5);
    float radius=clamp(length(fwidth(cell))*.37,.041,.29);
    float d=length(q)/radius;
    return smoothstep(.875,1.,seed)*(.25*exp(-d*1.35)+1.6*exp(-d*d))*.084/radius;
  }
  float dustMap(vec2 uv){return texture2D(uField,uv).r;}
  vec3 firmament(vec3 ray,float clock){
    vec3 d=normalize(ray);
    vec2 p=d.xy+.32*d.z;
    float a=dustMap(p*.79);
    float b=dustMap(p*2.15+.18*a);
    float c=dustMap(p*6.9+.07*b);
    float e=dustMap(p*24.9+.048*c);
    float h=dot(d,normalize(vec3(-.27,.96,.103)))+.032*(b-.5)+.014*(c-.5);
    float coal=.51*a+.26*b+.16*c+.07*e;
    float g=exp(-abs(h)*10.);
    float split=abs(h+.061*(a-.46)+.012*(e-.55));
    float dust=smoothstep(.006,.063,split)*.8+.2;
    float nebula=pow(max(.0,coal+.14*c),4.);
    vec3 cool=vec3(.18,.41,.86);
    vec3 warm=vec3(1.,.69,.37);
    vec3 tint=mix(cool,warm,smoothstep(-.62,.37,d.x-.35*d.y));
    float stars=pinpoints(p,61.)+pinpoints(p*1.21,132.)*.54+pinpoints(p*.61,37.)*1.43;
    vec3 color=tint*(.024+g*2.6)*nebula*dust;
    color+=vec3(.66,.8,1.)*stars*(.39+1.48*g)*dust;
    vec3 source=normalize(vec3(.82,-.36+.035*sin(clock*.53),.15));
    float r=length(d-source);
    color+=warm*.013/(.0012+r*r)*(.13+nebula);
    return color+vec3(.00054,.0012,.0031);
  }
  vec3 beyond(vec2 b,float clock,float handed){
    float x=max(.00001,length(b));
    vec2 outwards=b/x;
    float gap=abs(x-1.);
    float theta=x<1.?x*(1.61-.49*log(max(.002,gap))):-.71*log(1.+.78/max(.002,gap));
    vec2 axis=spinRay(outwards,handed*(.17*theta+.012*clock));
    vec3 ray=vec3(axis*sin(theta),cos(theta));
    if(x>1.)ray.xz=spinRay(ray.xz,1.97);
    vec3 c=firmament(ray,clock);
    float width=clamp(fwidth(x),.0005,.11);
    // Tangentially sheared starlight and an asymmetric dust arc.
    vec2 v=spinRay(outwards,.15*handed*log(gap+.002)+.012*clock);
    float w=dustMap(v*.52+vec2(.23,x*.51));
    float strand=dustMap(v*.68+vec2(x*6.,.13*w));
    float filament=pow(w*.52+.48*strand,4.);
    float light=pow(max(.0,dot(outwards,normalize(vec2(-.83,.38)))),8.);
    vec3 tint=mix(vec3(.29,.59,1.),vec3(1.,.76,.46),smoothstep(-.63,.34,-outwards.x));
    c+=tint*(.034+.72*filament+.54*light)*.012/(gap+width*.62);
    c+=tint*filament*exp(-gap*6.)*(.85+light*6.);
    return c;
  }`;
