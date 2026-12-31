(()=>{var od=0,gu=1,ld=2;var Fa=1,cd=2,zr=3,Ns=0,mn=1,gn=2,os=0,kr=1,Ht=2,vu=3,xu=4,ud=5;var tr=100,hd=101,dd=102,fd=103,pd=104,md=200,gd=201,vd=202,xd=203,_u=204,yu=205,_d=206,yd=207,Sd=208,Md=209,bd=210,wd=211,Td=212,Ad=213,Ed=214,Yo=0,Zo=1,Jo=2,Rr=3,$o=4,Ko=5,jo=6,Qo=7,Al=0,Cd=1,Rd=2,Gi=0,Oa=1,Ba=2,za=3,ka=4,Va=5,Ga=6,Ha=7;var Su=300,nr=301,Vr=302,El=303,Cl=304,Ui=1e3,Ni=1001,el=1002,pn=1003,Pd=1004;var Wa=1005;var hn=1006,Rl=1007;var si=1008;var Zn=1009,Mu=1010,bu=1011,Gr=1012,Pl=1013,Ci=1014,pi=1015,vn=1016,Il=1017,Ll=1018,ir=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,Ri=1023,is=1026,ls=1027,Hi=1028,Dl=1029,Us=1030,Nl=1031;var Ul=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Vl=37492,Gl=37496,Hl=37488,Wl=37489,Ja=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,uc=36284,$a=36285,hc=36286;var ma=2300,tl=2301,Xo=2302,lu=2303,cu=2400,uu=2401,hu=2402;var Id=3200;var dc=0,Ld=1,cs="",ei="srgb",ga="srgb-linear",va="linear",Rt="srgb";var qo=7680;var Dd=519,Nd=512,Ud=513,Fd=514,Cu=515,Od=516,Bd=517,Ru=518,Pu=519,Iu=35044;var Lu="300 es",hi=2e3,Pr=2001;function Zf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=xa("canvas");return i.style.display="block",i}var wh={},Ir=null;function _a(...i){let e="THREE."+i.shift();Ir?Ir("log",e,...i):console.log(e,...i)}function kd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=kd(i);let e="THREE."+i.shift();if(Ir)Ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=kd(i);let e="THREE."+i.shift();if(Ir)Ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function da(...i){let e=i.join(" ");e in wh||(wh[e]=!0,Qe(...i))}function Vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gd={[Yo]:Yo,[Jo]:jo,[$o]:$o,[Rr]:Ko,[Zo]:Zo,[jo]:Jo,[Qo]:Qo,[Ko]:Rr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,fa=Math.PI/180,Lr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function $f(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kf(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function jf(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function Qf(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ip(i,e){return i+Math.random()*(e-i)}function sp(i){return i*(.5-Math.random())}function rp(i){i!==void 0&&(Th=i);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(i){return i*fa}function op(i){return i*Lr}function lp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),g=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*g,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*g,o*c);break;case"ZXZ":i.set(l*g,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*f,o*h,o*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var En={DEG2RAD:fa,RAD2DEG:Lr,generateUUID:Fs,clamp:_t,euclideanModulo:Du,mapLinear:$f,inverseLerp:Kf,lerp:pa,damp:jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:ap,radToDeg:op,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:up,normalize:Fu,denormalize:Uu},Gu=class Gu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var Fe=Gu,Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(g!==y||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+g*y;m<0&&(d=-d,f=-f,x=-x,y=-y,m=-m);let u=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);u=Math.sin(u*v)/_,o=Math.sin(o*v)/_,l=l*u+d*o,c=c*u+f*o,h=h*u+x*o,g=g*u+y*o}else{l=l*u+d*o,c=c*u+f*o,h=h*u+x*o,g=g*u+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=v,c*=v,h*=v,g*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*g+l*f-c*d,e[t+1]=l*x+h*d+c*g-o*f,e[t+2]=c*x+h*f+o*d-l*g,e[t+3]=h*x-o*g-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*g+c*f*x,this._y=c*f*g-d*h*x,this._z=c*h*x+d*f*g,this._w=c*h*g-d*f*x;break;case"YXZ":this._x=d*h*g+c*f*x,this._y=c*f*g-d*h*x,this._z=c*h*x-d*f*g,this._w=c*h*g+d*f*x;break;case"ZXY":this._x=d*h*g-c*f*x,this._y=c*f*g+d*h*x,this._z=c*h*x+d*f*g,this._w=c*h*g-d*f*x;break;case"ZYX":this._x=d*h*g-c*f*x,this._y=c*f*g+d*h*x,this._z=c*h*x-d*f*g,this._w=c*h*g+d*f*x;break;case"YZX":this._x=d*h*g+c*f*x,this._y=c*f*g+d*h*x,this._z=c*h*x-d*f*g,this._w=c*h*g-d*f*x;break;case"XZY":this._x=d*h*g-c*f*x,this._y=c*f*g-d*h*x,this._z=c*h*x+d*f*g,this._w=c*h*g+d*f*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],d=n+o+g;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>g){let f=2*Math.sqrt(1+n-o-g);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>g){let f=2*Math.sqrt(1+o-n-g);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+g-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var N=Hu,Oc=new N,Ah=new Yn,Wu=class Wu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],f=n[5],x=n[8],y=s[0],m=s[3],u=s[6],v=s[1],_=s[4],S=s[7],b=s[2],w=s[5],p=s[8];return r[0]=a*y+o*v+l*b,r[3]=a*m+o*_+l*w,r[6]=a*u+o*S+l*p,r[1]=c*y+h*v+g*b,r[4]=c*m+h*_+g*w,r[7]=c*u+h*S+g*p,r[2]=d*y+f*v+x*b,r[5]=d*m+f*_+x*w,r[8]=d*u+f*S+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=t*g+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=g*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var rt=Wu,Bc=new rt,Eh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ga]:{primaries:e,whitePoint:n,transfer:va,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),i}var xt=hp();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=xa("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dp=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var fp=0,kc=new N,kn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=hn,a=si,o=Ri,l=Zn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Fs(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Su;kn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],d=l[1],f=l[5],x=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(f+1)/2,b=(u+1)/2,w=(h+d)/4,p=(g+y)/4,M=(x+m)/4;return _>S&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=p/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-x)*(m-x)+(g-y)*(g-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(g-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var Kt=Xu,il=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Es=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tl=class Tl{constructor(e,t,n,s,r,a,o,l,c,h,g,d,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,d,f,x,y,m)}set(e,t,n,s,r,a,o,l,c,h,g,d,f,x,y,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=g,u[14]=d,u[3]=f,u[7]=x,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*g,x=o*h,y=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=f+x*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*g,x=c*h,y=c*g;t[0]=d+y*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*g,x=c*h,y=c*g;t[0]=d-y*o,t[4]=-a*g,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*g,x=o*h,y=o*g;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+y,t[1]=l*g,t[5]=y*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,y=o*c;t[0]=l*h,t[4]=y-d*g,t[8]=x*g+f,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*g+x,t[10]=d-y*g}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,y=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=d*g+y,t[5]=a*h,t[9]=f*g-x,t[2]=x*g-f,t[6]=o*h,t[10]=y*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,mp)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ms.crossVectors(n,jn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ms.crossVectors(n,jn)),Ms.normalize(),vo.crossVectors(jn,Ms),s[0]=Ms.x,s[4]=vo.x,s[8]=jn.x,s[1]=Ms.y,s[5]=vo.y,s[9]=jn.y,s[2]=Ms.z,s[6]=vo.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],f=n[13],x=n[2],y=n[6],m=n[10],u=n[14],v=n[3],_=n[7],S=n[11],b=n[15],w=s[0],p=s[4],M=s[8],F=s[12],I=s[1],A=s[5],R=s[9],O=s[13],C=s[2],L=s[6],U=s[10],D=s[14],G=s[3],k=s[7],W=s[11],K=s[15];return r[0]=a*w+o*I+l*C+c*G,r[4]=a*p+o*A+l*L+c*k,r[8]=a*M+o*R+l*U+c*W,r[12]=a*F+o*O+l*D+c*K,r[1]=h*w+g*I+d*C+f*G,r[5]=h*p+g*A+d*L+f*k,r[9]=h*M+g*R+d*U+f*W,r[13]=h*F+g*O+d*D+f*K,r[2]=x*w+y*I+m*C+u*G,r[6]=x*p+y*A+m*L+u*k,r[10]=x*M+y*R+m*U+u*W,r[14]=x*F+y*O+m*D+u*K,r[3]=v*w+_*I+S*C+b*G,r[7]=v*p+_*A+S*L+b*k,r[11]=v*M+_*R+S*U+b*W,r[15]=v*F+_*O+S*D+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],d=e[10],f=e[14],x=e[3],y=e[7],m=e[11],u=e[15],v=l*f-c*d,_=o*f-c*g,S=o*d-l*g,b=a*f-c*h,w=a*d-l*h,p=a*g-o*h;return t*(y*v-m*_+u*S)-n*(x*v-m*b+u*w)+s*(x*_-y*b+u*p)-r*(x*S-y*w+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],d=e[10],f=e[11],x=e[12],y=e[13],m=e[14],u=e[15],v=t*o-n*a,_=t*l-s*a,S=t*c-r*a,b=n*l-s*o,w=n*c-r*o,p=s*c-r*l,M=h*y-g*x,F=h*m-d*x,I=h*u-f*x,A=g*m-d*y,R=g*u-f*y,O=d*u-f*m,C=v*O-_*R+S*A+b*I-w*F+p*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=(o*O-l*R+c*A)*L,e[1]=(s*R-n*O-r*A)*L,e[2]=(y*p-m*w+u*b)*L,e[3]=(d*w-g*p-f*b)*L,e[4]=(l*I-a*O-c*F)*L,e[5]=(t*O-s*I+r*F)*L,e[6]=(m*S-x*p-u*_)*L,e[7]=(h*p-d*S+f*_)*L,e[8]=(a*R-o*I+c*M)*L,e[9]=(n*I-t*R-r*M)*L,e[10]=(x*w-y*S+u*v)*L,e[11]=(g*S-h*w-f*v)*L,e[12]=(o*F-a*A-l*M)*L,e[13]=(t*A-n*F+s*M)*L,e[14]=(y*_-x*b-m*v)*L,e[15]=(h*b-g*_+d*v)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,d=r*c,f=r*h,x=r*g,y=a*h,m=a*g,u=o*g,v=l*c,_=l*h,S=l*g,b=n.x,w=n.y,p=n.z;return s[0]=(1-(y+u))*b,s[1]=(f+S)*b,s[2]=(x-_)*b,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+u))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(x+_)*p,s[9]=(m-v)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,g=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=g,Si.elements[9]*=g,Si.elements[10]*=g,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===hi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Pr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===hi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Pr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tl.prototype.isMatrix4=!0;var yt=Tl,hr=new N,Si=new yt,pp=new N(0,0,0),mp=new N(1,1,1),Ms=new N,vo=new N,jn=new N,Rh=new yt,Ph=new Yn,ss=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gp=0,Ih=new N,dr=new Yn,$i=new yt,xo=new N,na=new N,vp=new N,xp=new Yn,Lh=new N(1,0,0),Dh=new N(0,1,0),Nh=new N(0,0,1),Uh={type:"added"},_p={type:"removed"},fr={type:"childadded",child:null},Vc={type:"childremoved",child:null},en=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ss,n=new Yn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new rt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(na,xo,this.up):$i.lookAt(xo,na,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),dr.setFromRotationMatrix($i),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),fr.child=e,this.dispatchEvent(fr),fr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new N(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},yp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Du(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gc(a,r,e+1/3),this.g=Gc(a,r,e),this.b=Gc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=ei){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return xt.workingToColorSpace(Nn.copy(this),e),Math.round(_t(Nn.r*255,0,255))*65536+Math.round(_t(Nn.g*255,0,255))*256+Math.round(_t(Nn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ei){xt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(_o);let n=pa(bs.h,_o.h,t),s=pa(bs.s,_o.s,t),r=pa(bs.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ae;Ae.NAMES=Hd;var Oi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new N,Ki=new N,Hc=new N,ji=new N,pr=new N,mr=new N,Fh=new N,Wc=new N,Xc=new N,qc=new N,Yc=new Kt,Zc=new Kt,Jc=new Kt,ts=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Ki.subVectors(n,t),Hc.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(Ki),l=Mi.dot(Hc),c=Ki.dot(Ki),h=Ki.dot(Hc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Ki.subVectors(e,t),Mi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),Wc.subVectors(e,n);let l=pr.dot(Wc),c=mr.dot(Wc);if(l<=0&&c<=0)return t.copy(n);Xc.subVectors(e,s);let h=pr.dot(Xc),g=mr.dot(Xc);if(h>=0&&g<=h)return t.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(pr,a);qc.subVectors(e,r);let f=pr.dot(qc),x=mr.dot(qc);if(x>=0&&f<=x)return t.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(mr,o);let m=h*x-f*g;if(m<=0&&g-h>=0&&f-x>=0)return Fh.subVectors(r,s),o=(g-h)/(g-h+(f-x)),t.copy(s).addScaledVector(Fh,o);let u=1/(m+y+d);return a=y*u,o=d*u,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),So.subVectors(this.max,ia),gr.subVectors(e.a,ia),vr.subVectors(e.b,ia),xr.subVectors(e.c,ia),ws.subVectors(vr,gr),Ts.subVectors(xr,vr),qs.subVectors(gr,xr);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-qs.z,qs.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,qs.z,0,-qs.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-qs.y,qs.x,0];return!$c(t,gr,vr,xr,So)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,gr,vr,xr,So))?!1:(Mo.crossVectors(ws,Ts),t=[Mo.x,Mo.y,Mo.z],$c(t,gr,vr,xr,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,yo=new Bi,gr=new N,vr=new N,xr=new N,ws=new N,Ts=new N,qs=new N,ia=new N,So=new N,Mo=new N,Ys=new N;function $c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new N,bo=new Fe,Sp=0,Gt=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var Ma=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=new Bi,sa=new N,Kc=new N,zi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Kc)),this.expandByPoint(sa.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bp=0,ui=new yt,jc=new en,_r=new N,Qn=new Bi,ra=new Bi,Mn=new N,Dt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?ba:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(Qn.min,ra.min),Qn.expandByPoint(Mn),Mn.addVectors(Qn.max,ra.max),Qn.expandByPoint(Mn)):(Qn.expandByPoint(ra.min),Qn.expandByPoint(ra.max))}Qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(e,c),Mn.add(_r)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new N,l[F]=new N;let h=new N,g=new N,d=new N,f=new Fe,x=new Fe,y=new Fe,m=new N,u=new N;function v(F,I,A){c[F]=c[I]=c[A]=1,h.fromBufferAttribute(n,F),g.fromBufferAttribute(n,I),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,F),x.fromBufferAttribute(r,I),y.fromBufferAttribute(r,A),g.sub(h),d.sub(h),x.sub(f),y.sub(f);let R=1/(x.x*y.y-y.x*x.y);isFinite(R)&&(m.copy(g).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(R),u.copy(d).multiplyScalar(x.x).addScaledVector(g,-y.x).multiplyScalar(R),o[F].add(m),o[I].add(m),o[A].add(m),l[F].add(u),l[I].add(u),l[A].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let F=0,I=_.length;F<I;++F){let A=_[F],R=A.start,O=A.count;for(let C=R,L=R+O;C<L;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new N,b=new N,w=new N,p=new N;function M(F){w.fromBufferAttribute(s,F),p.copy(w);let I=o[F];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),b.crossVectors(p,I);let R=b.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,R)}for(let F=0,I=n.count;F<I;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,g=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let u=0;u<h;u++)d[x++]=c[f++]}return new Gt(d,h,g)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let f=c[g];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,f=g.length;d<f;d++)h.push(g[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new N,wa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},Qc=new N,wp=new N,Tp=new rt,wi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tp.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,Ti=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=kr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=yu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends Ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yr,aa=new N,Sr=new N,Mr=new N,br=new Fe,oa=new Fe,Wd=new yt,wo=new N,la=new N,To=new N,Bh=new Fe,eu=new Fe,zh=new Fe,di=class extends en{constructor(e=new ti){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sl(t,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new wa(n,3,0,!1)),yr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=yr,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ao(wo.set(-.5,-.5,0),Mr,a,Sr,s,r),Ao(la.set(.5,-.5,0),Mr,a,Sr,s,r),Ao(To.set(.5,.5,0),Mr,a,Sr,s,r),Bh.set(0,0),eu.set(1,0),zh.set(1,1);let o=e.ray.intersectTriangle(wo,la,To,!1,aa);if(o===null&&(Ao(la.set(-.5,.5,0),Mr,a,Sr,s,r),eu.set(0,1),o=e.ray.intersectTriangle(wo,To,la,!1,aa),o===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:ts.getInterpolation(aa,wo,la,To,Bh,eu,zh,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ao(i,e,t,n,s,r){br.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oa.x=r*br.x-s*br.y,oa.y=s*br.x+r*br.y):oa.copy(br),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(Wd)}var es=new N,tu=new N,Eo=new N,Co=new N,Ur=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tu.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=Co.dot(this.direction),l=-Co.dot(Eo),c=Co.lengthSq(),h=Math.abs(1-a*a),g,d,f,x;if(h>0)if(g=a*l-o,d=a*o-l,x=r*h,g>=0)if(d>=-x)if(d<=x){let y=1/h;g*=y,d*=y,f=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),f=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),f=-g*g+d*(d+2*l)+c;else d<=-x?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),f=-g*g+d*(d+2*l)+c):d<=x?(g=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),f=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),f=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(tu).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(o=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,y=t.y-a.y,m=t.z-a.z,u=n.x-a.x,v=n.y-a.y,_=n.z-a.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(h),p,M,F,I,A,R,O,C,L,U,D,G;if(S>=b&&S>=w?(F=l,R=g,L=x,G=u,l>=0?(p=c,M=h,I=d,A=f,O=y,C=m,U=v,D=_):(p=h,M=c,I=f,A=d,O=m,C=y,U=_,D=v)):b>=w?(F=c,R=d,L=y,G=v,c>=0?(p=h,M=l,I=f,A=g,O=m,C=x,U=_,D=u):(p=l,M=h,I=g,A=f,O=x,C=m,U=u,D=_)):(F=h,R=f,L=m,G=_,h>=0?(p=l,M=c,I=g,A=d,O=x,C=y,U=u,D=v):(p=c,M=l,I=d,A=g,O=y,C=x,U=v,D=u)),F===0)return null;let k=p/F,W=M/F,K=1/F,Ce=I-k*R,Xe=A-W*R,Q=O-k*L,ye=C-W*L,ve=U-k*G,Re=D-W*G,_e=ve*ye-Re*Q,Ke=Ce*Re-Xe*ve,jt=Q*Xe-ye*Ce;if(s){if(_e<0||Ke<0||jt<0)return null}else if((_e<0||Ke<0||jt<0)&&(_e>0||Ke>0||jt>0))return null;let Oe=_e+Ke+jt;if(Oe===0)return null;let Mt=K*(_e*R+Ke*L+jt*G);return(Oe>0?Mt<0:Mt>0)?null:this.at(Mt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new yt,Zs=new Ur,Ro=new zi,Vh=new N,Po=new N,Io=new N,Lo=new N,nu=new N,Do=new N,Gh=new N,No=new N,mt=class extends en{constructor(e=new Dt,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Do.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],g=r[l];h!==0&&(nu.fromBufferAttribute(g,e),a?Do.addScaledVector(nu,h):Do.addScaledVector(nu.sub(t),h))}t.add(Do)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(Ro.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Ro,Vh)===null||Zs.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],u=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,b=_;S<b;S+=3){let w=o.getX(S),p=o.getX(S+1),M=o.getX(S+2);s=Uo(this,u,e,n,c,h,g,w,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=x,u=y;m<u;m+=3){let v=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);s=Uo(this,a,e,n,c,h,g,v,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],u=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,b=_;S<b;S+=3){let w=S,p=S+1,M=S+2;s=Uo(this,u,e,n,c,h,g,w,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=x,u=y;m<u;m+=3){let v=m,_=m+1,S=m+2;s=Uo(this,a,e,n,c,h,g,v,_,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ep(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ns,o),l===null)return null;No.copy(o),No.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:i}}function Uo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Po),i.getVertexPosition(l,Io),i.getVertexPosition(c,Lo);let h=Ep(i,e,t,n,Po,Io,Lo,Gh);if(h){let g=new N;ts.getBarycoord(Gh,Po,Io,Lo,g),s&&(h.uv=ts.getInterpolatedAttribute(s,o,l,c,g,new Fe)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,g,new Fe)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,g,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ts.getNormal(Po,Io,Lo,d.normal),h.face=d,h.barycoord=g}return h}var $s=class extends kn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=pn,h=pn,g,d){super(null,a,o,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new yt,Hh=new yt,Fo=[],Wh=new Bi,Cp=new yt,ca=new mt,ua=new zi,ki=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Wh.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),ua.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Hh.multiplyMatrices(n,wr),ca.matrixWorld=Hh,ca.raycast(e,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,Hi,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new zi,Rp=new Fe(.5,.5),Oo=new N,Cs=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],f=r[7],x=r[8],y=r[9],m=r[10],u=r[11],v=r[12],_=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,u-x,b-v).normalize(),s[1].setComponents(c+a,f+h,u+x,b+v).normalize(),s[2].setComponents(c+o,f+g,u+y,b+_).normalize(),s[3].setComponents(c-o,f-g,u-y,b-_).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,u-m,b-S).normalize();else if(s[4].setComponents(c-l,f-d,u-m,b-S).normalize(),t===hi)s[5].setComponents(c+l,f+d,u+m,b+S).normalize();else if(t===Pr)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=Rp.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new yt,rl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var js=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new N,ol=new N,qh=new yt,ha=new Ur,Bo=new zi,iu=new N,Yh=new N,Qs=class extends en{constructor(e=new Dt,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)al.fromBufferAttribute(t,s-1),ol.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=al.distanceTo(ol);e.setAttribute("lineDistance",new St(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;qh.copy(s).invert(),ha.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let y=f,m=x-1;y<m;y+=c){let u=h.getX(y),v=h.getX(y+1),_=zo(this,e,ha,l,u,v,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(x-1),m=h.getX(f),u=zo(this,e,ha,l,y,m,x-1);u&&t.push(u)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=f,m=x-1;y<m;y+=c){let u=zo(this,e,ha,l,y,y+1,y);u&&t.push(u)}if(this.isLineLoop){let y=zo(this,e,ha,l,x-1,f,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(al.fromBufferAttribute(o,s),ol.fromBufferAttribute(o,r),t.distanceSqToSegment(al,ol,iu,Yh)>n)return;iu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(iu);if(!(c<e.near||c>e.far))return{distance:c,point:Yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new N,Jh=new N,rs=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zh.fromBufferAttribute(t,s),Jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new St(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ll=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$h=new yt,du=new Ur,ko=new zi,Vo=new N,fi=class extends en{constructor(e=new Dt,t=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;$h.copy(s).invert(),du.copy(e.ray).applyMatrix4($h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,y=f;x<y;x++){let m=c.getX(x);Vo.fromBufferAttribute(g,m),Kh(Vo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(g.count,a.start+a.count);for(let x=d,y=f;x<y;x++)Vo.fromBufferAttribute(g,x),Kh(Vo,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kh(i,e,t,n,s,r,a){let o=du.distanceSqToPoint(i);if(o<t){let l=new N;du.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ta=class extends kn{constructor(e=[],t=nr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends kn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends kn{constructor(e,t,n=Ci,s,r,a,o=pn,l=pn,c,h=is,g=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends Ei{constructor(e,t=Ci,n=nr,s,r,a=pn,o=pn,l,c=is){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(g,2));function x(y,m,u,v,_,S,b,w,p,M,F){let I=S/p,A=b/M,R=S/2,O=b/2,C=w/2,L=p+1,U=M+1,D=0,G=0,k=new N;for(let W=0;W<U;W++){let K=W*A-O;for(let Ce=0;Ce<L;Ce++){let Xe=Ce*I-R;k[y]=Xe*v,k[m]=K*_,k[u]=C,c.push(k.x,k.y,k.z),k[y]=0,k[m]=0,k[u]=w>0?1:-1,h.push(k.x,k.y,k.z),g.push(Ce/p),g.push(1-W/M),D+=1}}for(let W=0;W<M;W++)for(let K=0;K<p;K++){let Ce=d+K+L*W,Xe=d+K+L*(W+1),Q=d+(K+1)+L*(W+1),ye=d+(K+1)+L*W;l.push(Ce,Xe,ye),l.push(Xe,Q,ye),G+=6}o.addGroup(f,G,F),f+=G,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rs=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],d=[],f=[],x=0,y=[],m=n/2,u=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function v(){let S=new N,b=new N,w=0,p=(t-e)/n;for(let M=0;M<=r;M++){let F=[],I=M/r,A=I*(t-e)+e;for(let R=0;R<=s;R++){let O=R/s,C=O*l+o,L=Math.sin(C),U=Math.cos(C);b.x=A*L,b.y=-I*n+m,b.z=A*U,g.push(b.x,b.y,b.z),S.set(L,p,U).normalize(),d.push(S.x,S.y,S.z),f.push(O,1-I),F.push(x++)}y.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let I=y[F][M],A=y[F+1][M],R=y[F+1][M+1],O=y[F][M+1];(e>0||F!==0)&&(h.push(I,A,O),w+=3),(t>0||F!==r-1)&&(h.push(A,R,O),w+=3)}c.addGroup(u,w,0),u+=w}function _(S){let b=x,w=new Fe,p=new N,M=0,F=S===!0?e:t,I=S===!0?1:-1;for(let R=1;R<=s;R++)g.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),x++;let A=x;for(let R=0;R<=s;R++){let C=R/s*l+o,L=Math.cos(C),U=Math.sin(C);p.x=F*U,p.y=m*I,p.z=F*L,g.push(p.x,p.y,p.z),d.push(0,I,0),w.x=L*.5+.5,w.y=U*.5*I+.5,f.push(w.x,w.y),x++}for(let R=0;R<s;R++){let O=b+R,C=A+R;S===!0?h.push(C,C+1,O):h.push(C+1,C,O),M+=3}c.addGroup(u,M,S===!0?1:2),u+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cl=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new N,S=new N,b=new N;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],S),f(t[w+2],b),l(_,S,b,v)}function l(v,_,S,b){let w=b+1,p=[];for(let M=0;M<=w;M++){p[M]=[];let F=v.clone().lerp(S,M/w),I=_.clone().lerp(S,M/w),A=w-M;for(let R=0;R<=A;R++)R===0&&M===w?p[M][R]=F:p[M][R]=F.clone().lerp(I,R/A)}for(let M=0;M<w;M++)for(let F=0;F<2*(w-M)-1;F++){let I=Math.floor(F/2);F%2===0?(d(p[M][I+1]),d(p[M+1][I]),d(p[M][I])):(d(p[M][I+1]),d(p[M+1][I+1]),d(p[M+1][I]))}}function c(v){let _=new N;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let v=new N;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let S=m(v)/2/Math.PI+.5,b=u(v)/Math.PI+.5;a.push(S,1-b)}x(),g()}function g(){for(let v=0;v<a.length;v+=6){let _=a[v+0],S=a[v+2],b=a[v+4],w=Math.max(_,S,b),p=Math.min(_,S,b);w>.9&&p<.1&&(_<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let S=v*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function x(){let v=new N,_=new N,S=new N,b=new N,w=new Fe,p=new Fe,M=new Fe;for(let F=0,I=0;F<r.length;F+=9,I+=6){v.set(r[F+0],r[F+1],r[F+2]),_.set(r[F+3],r[F+4],r[F+5]),S.set(r[F+6],r[F+7],r[F+8]),w.set(a[I+0],a[I+1]),p.set(a[I+2],a[I+3]),M.set(a[I+4],a[I+5]),b.copy(v).add(_).add(S).divideScalar(3);let A=m(b);y(w,I+0,v,A),y(p,I+2,_,A),y(M,I+4,S,A)}}function y(v,_,S,b){b<0&&v.x===1&&(a[_]=v.x-1),S.x===0&&S.z===0&&(a[_]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ul=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Fe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new yt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(_t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(_t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ou(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+g)+(l-o)/g;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jh=new N,Qh=new N,su=new Ou,ru=new Ou,au=new Ou,Ps=class extends ul{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);let g=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(g),f),y=Math.pow(g.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),su.initNonuniformCatmullRom(c.x,g.x,d.x,h.x,x,y,m),ru.initNonuniformCatmullRom(c.y,g.y,d.y,h.y,x,y,m),au.initNonuniformCatmullRom(c.z,g.z,d.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,g.x,d.x,h.x,this.tension),ru.initCatmullRom(c.y,g.y,d.y,h.y,this.tension),au.initCatmullRom(c.z,g.z,d.z,h.z,this.tension));return n.set(su.calc(l),ru.calc(l),au.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ca=class i extends cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var An=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,d=t/l,f=[],x=[],y=[],m=[];for(let u=0;u<h;u++){let v=u*d-a;for(let _=0;_<c;_++){let S=_*g-r;x.push(S,-v,0),y.push(0,0,1),m.push(_/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let _=v+c*u,S=v+c*(u+1),b=v+1+c*(u+1),w=v+1+c*u;f.push(_,S,w),f.push(S,b,w)}this.setIndex(f),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fr=class i extends Dt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],g=e,d=(t-e)/s,f=new N,x=new Fe;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let u=r+m/n*a;f.x=g*Math.cos(u),f.y=g*Math.sin(u),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}g+=d}for(let y=0;y<s;y++){let m=y*(n+1);for(let u=0;u<n;u++){let v=u+m,_=v,S=v+n+1,b=v+n+2,w=v+1;o.push(_,S,w),o.push(S,b,w)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vn=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],g=new N,d=new N,f=[],x=[],y=[],m=[];for(let u=0;u<=n;u++){let v=[],_=u/n,S=a+_*o,b=e*Math.cos(S),w=Math.sqrt(e*e-b*b),p=0;u===0&&a===0?p=.5/t:u===n&&l===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let F=M/t,I=s+F*r;g.x=-w*Math.cos(I),g.y=b,g.z=w*Math.sin(I),x.push(g.x,g.y,g.z),d.copy(g).normalize(),y.push(d.x,d.y,d.z),m.push(F+p,1-_),v.push(c++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let _=h[u][v+1],S=h[u][v],b=h[u+1][v],w=h[u+1][v+1];(u!==0||a>0)&&f.push(_,S,w),(u!==n-1||l<Math.PI)&&f.push(S,b,w)}this.setIndex(f),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ed(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var us={clone:sr,merge:Un},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Or=class extends at{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=e,o=2*t-n;break;case hu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:a=e,l=2*n-t;break;case hu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,u=-d*m+2*d*y-d*x,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,_=(-1-f)*m+(1.5+f)*y+.5*x,S=f*m-f*y;for(let b=0;b!==o;++b)r[b]=u*a[h+b]+v*a[c+b]+_*a[l+b]+S*a[g+b];return r}},pl=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*h;return r}},ml=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends Is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let x=(n-t)/(s-t),y=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let y=a[c+x],m=a[l+x],u=f*d+x*2,v=g[u],_=g[u+1],S=e*d+x*2,b=h[S],w=h[S+1],p=Np(n,t,v,b,s);r[x]=Xd(p,y,_,w,m)}return r}};function Xd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Np(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,d=g-n,f=g+n;for(let x=0;x!==n;++x){let y=t[g+x];if(y!==t[d+x]||y!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[g+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=tl;var Ls=class extends ii{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ma;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="color";var xl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="number";var _l=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ii{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ma;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let f=c[g],x=c[g+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new Sl,Ml=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ou=new yt,id=new N,sd=new N,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new N,Wo=new Yn,Di=new N,La=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Wo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ho,Wo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new N,rd=new Fe,ad=new Fe,Tn=class extends La{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,rd,ad),t.subVectors(ad,rd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var as=class extends La{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends bl{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Na=class extends Ia{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ua=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ar=-90,Er=1,Br=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Ar,Er,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Ar,Er,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Ar,Er,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Ar,Er,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Ar,Er,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Ar,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},wl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},er=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Up.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Up(){this._document.hidden===!1&&this.reset()}var zu="\\[\\]\\.:\\/",Fp=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",Op="[^"+zu.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",ku),zp=/(WCOD+)?/.source.replace("WCOD",Op),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Gp=new RegExp("^"+Bp+zp+kp+Vp+"$"),Hp=["material","materials","bones","map"],pu=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=pu;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var qu=class qu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var mu=qu;function Vu(i,e,t,n){let s=Wp(n);switch(t){case Au:return i*e;case Hi:return i*e/s.components*s.byteLength;case Dl:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Vl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Ja:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(i){switch(i){case Zn:case Mu:return{byteLength:1,components:1};case Gr:case bu:case vn:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Ci:case Pl:case pi:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,g=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let h=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,h);else{g.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<g.length;f++){let x=g[d],y=g[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,g[d]=y)}g.length=d+1;for(let f=0,x=g.length;f<x;f++){let y=g[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,am=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,n0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,I0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,V0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,eg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ag=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:Jp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:em,batching_pars_vertex:tm,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:um,clipping_planes_vertex:hm,color_fragment:dm,color_pars_fragment:fm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:vm,displacementmap_pars_vertex:xm,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:Sm,colorspace_fragment:Mm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:e0,map_particle_fragment:t0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:u0,normal_fragment_maps:h0,normal_pars_fragment:d0,normal_pars_vertex:f0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:y0,packing:S0,premultiplied_alpha_fragment:M0,project_vertex:b0,dithering_fragment:w0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:R0,shadowmap_vertex:P0,shadowmask_pars_fragment:I0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:k0,transmission_pars_fragment:V0,uv_pars_fragment:G0,uv_pars_vertex:H0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:$0,cube_frag:K0,depth_vert:j0,depth_frag:Q0,distance_vert:eg,distance_frag:tg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:ug,meshmatcap_frag:hg,meshnormal_vert:dg,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:vg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:yg,points_frag:Sg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:wg,sprite_frag:Tg},Pe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Xi={basic:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Un([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Un([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Un([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Un([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Un([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Un([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Un([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Un([Pe.lights,Pe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Xi.physical={uniforms:Un([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var pc={r:0,b:0,g:0},Ag=new yt,gf=new rt;gf.set(-1,0,0,0,1,0,0,0,1);function Eg(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,g=0,d=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let S=v.backgroundBlurriness>0;_=e.get(_,S)}return _}function x(v){let _=!1,S=f(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,_){let S=f(_);S&&S.isCubeTexture?(c===void 0&&(c=new mt(new ni(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:sr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,(h!==S||g!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,g=S.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new mt(new An(2,2),new at({name:"BackgroundMaterial",uniforms:sr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||g!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,g=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(pc,Bu(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,_,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:x,addToRenderList:y,dispose:u}}function Cg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,R,O,C,L){let U=!1,D=g(A,C,O,R);r!==D&&(r=D,c(r.object)),U=f(A,C,O,L),U&&x(A,C,O,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(A,R,O,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function g(A,R,O,C){let L=C.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let D=A.isInstancedMesh===!0?A.id:0,G=U[D];G===void 0&&(G={},U[D]=G);let k=G[O.id];k===void 0&&(k={},G[O.id]=k);let W=k[L];return W===void 0&&(W=d(l()),k[L]=W),W}function d(A){let R=[],O=[],C=[];for(let L=0;L<t;L++)R[L]=0,O[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,R,O,C){let L=r.attributes,U=R.attributes,D=0,G=O.getAttributes();for(let k in G)if(G[k].location>=0){let K=L[k],Ce=U[k];if(Ce===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(Ce=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(Ce=A.instanceColor)),K===void 0||K.attribute!==Ce||Ce&&K.data!==Ce.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function x(A,R,O,C){let L={},U=R.attributes,D=0,G=O.getAttributes();for(let k in G)if(G[k].location>=0){let K=U[k];K===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let Ce={};Ce.attribute=K,K&&K.data&&(Ce.data=K.data),L[k]=Ce,D++}r.attributes=L,r.attributesNum=D,r.index=C}function y(){let A=r.newAttributes;for(let R=0,O=A.length;R<O;R++)A[R]=0}function m(A){u(A,0)}function u(A,R){let O=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;O[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),L[A]!==R&&(i.vertexAttribDivisor(A,R),L[A]=R)}function v(){let A=r.newAttributes,R=r.enabledAttributes;for(let O=0,C=R.length;O<C;O++)R[O]!==A[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function _(A,R,O,C,L,U,D){D===!0?i.vertexAttribIPointer(A,R,O,L,U):i.vertexAttribPointer(A,R,O,C,L,U)}function S(A,R,O,C){y();let L=C.attributes,U=O.getAttributes(),D=R.defaultAttributeValues;for(let G in U){let k=U[G];if(k.location>=0){let W=L[G];if(W===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let K=W.normalized,Ce=W.itemSize,Xe=e.get(W);if(Xe===void 0)continue;let Q=Xe.buffer,ye=Xe.type,ve=Xe.bytesPerElement,Re=ye===i.INT||ye===i.UNSIGNED_INT||W.gpuType===Pl;if(W.isInterleavedBufferAttribute){let _e=W.data,Ke=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,jt=W.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<k.locationSize;Oe++)u(k.location+Oe,_e.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<k.locationSize;Oe++)m(k.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Oe=0;Oe<k.locationSize;Oe++)_(k.location+Oe,Ce/k.locationSize,ye,K,Ke*ve,(jt+Ce/k.locationSize*Oe)*ve,Re)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<k.locationSize;_e++)u(k.location+_e,W.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let _e=0;_e<k.locationSize;_e++)m(k.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let _e=0;_e<k.locationSize;_e++)_(k.location+_e,Ce/k.locationSize,ye,K,Ce*ve,Ce/k.locationSize*_e*ve,Re)}}else if(D!==void 0){let K=D[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}v()}function b(){F();for(let A in n){let R=n[A];for(let O in R){let C=R[O];for(let L in C){let U=C[L];for(let D in U)h(U[D].object),delete U[D];delete C[L]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let O in R){let C=R[O];for(let L in C){let U=C[L];for(let D in U)h(U[D].object),delete U[D];delete C[L]}}delete n[A.id]}function p(A){for(let R in n){let O=n[R];for(let C in O){let L=O[C];if(L[A.id]===void 0)continue;let U=L[A.id];for(let D in U)h(U[D].object),delete U[D];delete L[A.id]}}}function M(A){for(let R in n){let O=n[R],C=A.isInstancedMesh===!0?A.id:0,L=O[C];if(L!==void 0){for(let U in L){let D=L[U];for(let G in D)h(D[G].object),delete D[G];delete L[U]}delete O[C],Object.keys(O).length===0&&delete n[R]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Rg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ri&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Zn&&p!==pi&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:S,maxSamples:b,samples:w}}function Ig(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wi,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let f=g.length!==0||d||n!==0||s;return s=d,n=g.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=h(g,d,0)},this.setState=function(g,d,f){let x=g.clippingPlanes,y=g.clipIntersection,m=g.clipShadows,u=i.get(g);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,S=u.clippingState||null;l.value=S,S=h(x,d,_,f);for(let b=0;b!==_;++b)S[b]=t[b];u.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,d,f,x){let y=g!==null?g.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let u=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,S=f;_!==y;++_,S+=4)a.copy(g[_]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Qa=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ni(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:os});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===si&&(t.minFilter=hn),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yd=256,Lg=3,Dg=20,vf=256,xf=16,Ng=3,Ug=new N,Fg=new Ae,gc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new mt(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Fg));let m=new Br(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yd,Nu(e))}_fromTexture(e,t){e.mapping===nr||e.mapping===Vr?this._setSize(e.image.length===0?Yd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zd(e,!1,!1),n=Math.log2(e)-Lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===nr||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Zd(i,e,t){return new Qa(i,{minFilter:si,generateMipmaps:e,type:vn,colorSpace:ga,depthBuffer:t})}function eo(i,e,t){return new at({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:mn,blending:os,depthTest:!1,depthWrite:!1})}function Og(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bg(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zg(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jd(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $d(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===El||f===Cl)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new Qa(x.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===El||f===Cl,y=f===nr||f===Vr;if(x||y){let m=t.get(d),u=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new gc(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new gc(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===El?d.mapping=nr:f===Cl&&(d.mapping=Vr),d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Vg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(x){let y=x.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function g(x){let y=x.index,m=x.attributes.position,u=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,_=m.count>=65535?ba:Ma,S=new _(Math.ceil(v/3)*6,1),b=S.array;if(y!==null){let p=y.array;u=y.version;for(let M=0,F=0;M<v;M+=3){let I=p[M+0],A=p[M+1],R=p[M+2];b[F++]=I,b[F++]=A,b[F++]=A,b[F++]=R,b[F++]=R,b[F++]=I}}else{u=m.version;for(let p=0,M=0;p<v;p+=3){let F=p+0,I=p+1,A=p+2;b[M++]=F,b[M++]=I,b[M++]=I,b[M++]=A,b[M++]=A,b[M++]=F}}S.version=u;let w=r.get(x);w&&e.remove(w),r.set(x,S)}function d(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&g(x)}else g(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Hg(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),t.update(d,n,1)}function c(g,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,g*a,f),t.update(d,n,f))}function h(g,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,e,t){let n=new WeakMap,s=new Kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==g){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),y===!0&&(_=3);let S=o.attributes.position.count*_,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*g),p=new ya(w,S,b,g);p.type=pi,p.needsUpdate=!0;let M=_*4;for(let I=0;I<g;I++){let A=m[I],R=u[I],O=v[I],C=S*b*4*I;for(let L=0;L<A.count;L++){let U=L*M;f===!0&&(s.fromBufferAttribute(A,L),w[C+U+0]=s.x,w[C+U+1]=s.y,w[C+U+2]=s.z,w[C+U+3]=0),x===!0&&(s.fromBufferAttribute(R,L),w[C+U+4]=s.x,w[C+U+5]=s.y,w[C+U+6]=s.z,w[C+U+7]=0),y===!0&&(s.fromBufferAttribute(O,L),w[C+U+8]=s.x,w[C+U+9]=s.y,w[C+U+10]=s.z,w[C+U+11]=O.itemSize===4?s.w:1)}}d={count:g,texture:p,size:new Fe(S,b)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function qg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,d=e.get(c,g);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Yg={[Oa]:"LINEAR_TONE_MAPPING",[Ba]:"REINHARD_TONE_MAPPING",[za]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[Ga]:"AGX_TONE_MAPPING",[Ha]:"NEUTRAL_TONE_MAPPING",[Va]:"CUSTOM_TONE_MAPPING"};function Zg(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let g=new Or({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,g),f=new as(-1,1,1,-1,0,1),x=null,y=null,m=!1,u,v=null,_=[],S=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let p=0;p<_.length;p++){let M=_[p];M.setSize&&M.setSize(b,w)}},this.setEffects=function(b){_=b,S=_.length>0&&_[0].isRenderPass===!0;let w=a.width,p=a.height;_.length>0&&o===null&&(o=new sn(w,p,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(w,p,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ei(w,p),r===!0&&(c.format=ls,c.type=ir)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<_.length;F++){let I=_[F];I.setSize&&I.setSize(w,p),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Gi&&_.length===0)return!1;if(v=w,w!==null){let p=w.width,M=w.height;(a.width!==p||a.height!==M)&&this.setSize(p,M)}return S===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=Gi,!0},this.hasRenderPass=function(){return S},this.end=function(b,w){b.toneMapping=u,m=!0;let p=a,M=o;for(let F=0;F<_.length;F++){let I=_[F];I.enabled!==!1&&(I.render(b,M,p,w),I.needsSwap!==!1&&(p=M,M=M===o?l:o))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,g.defines={},xt.getTransfer(x)===Rt&&(g.defines.SRGB_TRANSFER="");let F=Yg[y];F&&(g.defines[F]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=p.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var _f=new kn,yf=new Ei(1,1),Sf=new Aa(1),Mf=new ya,bf=new Es,wf=new Ta,Kd=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),_n(t,n)}}function ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),_n(t,n)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),_n(t,n)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(yf):r=_f,t.setTexture2D(e||r,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bf,s)}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Sf):r=wf,t.setTextureCube(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mf,s)}function pv(i){switch(i){case 5126:return Jg;case 35664:return $g;case 35665:return Kg;case 35666:return jg;case 35674:return Qg;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function xv(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function _v(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yv(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sv(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mv(i,e){i.uniform1iv(this.addr,e)}function bv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Tv(i,e){i.uniform4iv(this.addr,e)}function Av(i,e){i.uniform1uiv(this.addr,e)}function Ev(i,e){i.uniform2uiv(this.addr,e)}function Cv(i,e){i.uniform3uiv(this.addr,e)}function Rv(i,e){i.uniform4uiv(this.addr,e)}function Pv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(yf):a=_f;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Iv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bf,r[a])}function Lv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(Sf):a=wf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mf,r[a])}function Nv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return _v;case 35675:return yv;case 35676:return Sv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Ev;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},$u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function Uv(i,e,t){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nf(t,c===void 0?new Ju(o,i,e):new $u(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Ku(o),nf(t,g)),t=g}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Uv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fv=37297,Ov=0;function Bv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rf=new rt;function zv(i){xt._getMatrix(rf,xt.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(e),o)}else return r}function kv(i,e){let t=zv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[Oa]:"Linear",[Ba]:"Reinhard",[za]:"Cineon",[ka]:"ACESFilmic",[Ga]:"AgX",[Ha]:"Neutral",[Va]:"Custom"};function Gv(i,e){let t=Vv[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new N;function Hv(){xt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Xv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ja(i){return i!==""}function of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(Yv,Zv)}function Zv(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(Jv,$v)}function $v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Kv={[Fa]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function jv(i){return Kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qv={[Vr]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[Al]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tx[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(t),g=nx(t),d=Wv(t),f=Xv(r),x=s.createProgram(),y,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(y=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,kv("linearToOutputTexel",t.outputColorSpace),Hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=ju(a),a=of(a,t),a=lf(a,t),o=ju(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=u+y+a,_=u+m+o,S=sf(s,s.VERTEX_SHADER,v),b=sf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(b)||"",C=A.trim(),L=R.trim(),U=O.trim(),D=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let k=af(s,S,"vertex"),W=af(s,b,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+k+`
`+W)}else C!==""?Qe("WebGLProgram: Program Info Log:",C):(L===""||U==="")&&(G=!1);G&&(I.diagnostics={runnable:D,programLog:C,vertexShader:{log:L,prefix:y},fragmentShader:{log:U,prefix:m}})}s.deleteShader(S),s.deleteShader(b),p=new Hr(s,x),M=qv(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,Fv)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var sx=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function rx(i){return i===Us||i===Ja||i===$a}function ax(i,e,t,n,s,r){let a=new Sa,o=new Qu,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,M,F,I,A,R){let O=I.fog,C=A.geometry,L=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=e.get(p.envMap||L,U),G=d[p.type],k=n.precision;p.precision!==null&&(k=n.getMaxPrecision(p.precision),k!==p.precision&&Qe("WebGLProgram.getParameters:",p.precision,"not supported, using",k,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,K=W!==void 0?W.length:0,Ce=0;C.morphAttributes.position!==void 0&&(Ce=1),C.morphAttributes.normal!==void 0&&(Ce=2),C.morphAttributes.color!==void 0&&(Ce=3);let Xe,Q,ye,ve;if(G){let oe=Xi[G];Xe=oe.vertexShader,Q=oe.fragmentShader}else{Xe=p.vertexShader,Q=p.fragmentShader;let oe=o.getVertexShaderStage(p),Ze=o.getFragmentShaderStage(p);o.update(p,oe,Ze),ye=oe.id,ve=Ze.id}let Re=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ke=A.isInstancedMesh===!0,jt=A.isBatchedMesh===!0,Oe=!!p.map,Mt=!!p.matcap,Ft=!!D,lt=Ft&&D.isPMREMTexture===!0,Vt=!!p.aoMap,rn=!!p.lightMap,Rn=!!p.bumpMap&&p.wireframe===!1,Wt=!!p.normalMap,Pn=!!p.displacementMap,ft=!!p.emissiveMap,In=!!p.metalnessMap,Gn=!!p.roughnessMap,Hn=p.anisotropy>0,H=p.clearcoat>0,an=p.diffuseRoughness>0,Xt=p.dispersion>0,qt=p.retroreflectivity>0,Te=p.iridescence>0,bt=p.sheen>0,De=p.transmission>0,tt=Hn&&!!p.anisotropyMap,P=H&&!!p.clearcoatMap,T=H&&!!p.clearcoatNormalMap,Z=H&&!!p.clearcoatRoughnessMap,le=an&&!!p.diffuseRoughnessMap,se=Te&&!!p.iridescenceMap,de=Te&&!!p.iridescenceThicknessMap,fe=bt&&!!p.sheenColorMap,j=bt&&!!p.sheenRoughnessMap,ie=!!p.specularMap,he=!!p.specularColorMap,B=!!p.specularIntensityMap,te=De&&!!p.transmissionMap,ee=De&&!!p.thicknessMap,Se=!!p.gradientMap,pe=!!p.alphaMap,me=p.alphaTest>0,He=!!p.alphaHash,ct=!!p.extensions,ue=Gi;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Be=lt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ie={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:Xe,fragmentShader:Q,defines:p.defines,customVertexShaderID:ye,customFragmentShaderID:ve,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:k,batching:jt,batchingColor:jt&&A._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&A.instanceColor!==null,instancingMorph:Ke&&A.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Oe,matcap:Mt,envMap:Ft,envMapMode:Ft&&D.mapping,envMapPMREM:lt,envMapMaxLod:lt?Be.length-1:null,envMapSize:lt?Be[0].width:null,aoMap:Vt,lightMap:rn,bumpMap:Rn,normalMap:Wt,displacementMap:Pn,emissiveMap:ft,normalMapObjectSpace:Wt&&p.normalMapType===Ld,normalMapTangentSpace:Wt&&p.normalMapType===dc,packedNormalMap:Wt&&p.normalMapType===dc&&rx(p.normalMap.format),metalnessMap:In,roughnessMap:Gn,anisotropy:Hn,anisotropyMap:tt,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:an,diffuseRoughnessMap:le,dispersion:Xt,retroreflection:qt,iridescence:Te,iridescenceMap:se,iridescenceThicknessMap:de,sheen:bt,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:ie,specularColorMap:he,specularIntensityMap:B,transmission:De,transmissionMap:te,thicknessMap:ee,gradientMap:Se,opaque:p.transparent===!1&&p.blending===kr&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:me,alphaHash:He,combine:p.combine,mapUv:Oe&&f(p.map.channel),aoMapUv:Vt&&f(p.aoMap.channel),lightMapUv:rn&&f(p.lightMap.channel),bumpMapUv:Rn&&f(p.bumpMap.channel),normalMapUv:Wt&&f(p.normalMap.channel),displacementMapUv:Pn&&f(p.displacementMap.channel),emissiveMapUv:ft&&f(p.emissiveMap.channel),metalnessMapUv:In&&f(p.metalnessMap.channel),roughnessMapUv:Gn&&f(p.roughnessMap.channel),anisotropyMapUv:tt&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(p.sheenRoughnessMap.channel),specularMapUv:ie&&f(p.specularMap.channel),specularColorMapUv:he&&f(p.specularColorMap.channel),specularIntensityMapUv:B&&f(p.specularIntensityMap.channel),transmissionMapUv:te&&f(p.transmissionMap.channel),thicknessMapUv:ee&&f(p.thicknessMap.channel),alphaMapUv:pe&&f(p.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Wt||Hn),vertexNormals:!!C.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Oe||pe),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||C.attributes.normal===void 0&&Wt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:_e,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Oe&&p.map.isVideoTexture===!0&&xt.getTransfer(p.map.colorSpace)===Rt,decodeVideoTextureEmissive:ft&&p.emissiveMap.isVideoTexture===!0&&xt.getTransfer(p.emissiveMap.colorSpace)===Rt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===gn,flipSided:p.side===mn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ct&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&p.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)M.push(F),M.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(m(M,p),u(M,p),M.push(i.outputColorSpace)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbes),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function u(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let M=d[p.type],F;if(M){let I=Xi[M];F=us.clone(I.uniforms)}else F=p.uniforms;return F}function _(p,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new ix(i,M,p,s),c.push(F),h.set(M,F)),F}function S(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,m,u){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:u},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=u),e++,v}function l(d,f,x,y,m,u,v){v.reversedDepth===!0&&(m=-m);let _=o(d,f,x,y,m,u);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):t.push(_)}function c(d,f,x,y,m,u){let v=o(d,f,x,y,m,u);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||lx),n.length>1&&n.sort(f||hf),s.length>1&&s.sort(f||hf)}function g(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new df,i.set(n,[a])):s>=r.length?(a=new df,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ae};break;case"SpotLight":t={position:new N,direction:new N,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new ux,t=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new yt,a=new yt;function o(c){let h=0,g=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,x=0,y=0,m=0,u=0,v=0,_=0,S=0,b=0,w=0,p=0,M=0,F=0,I=0;c.sort(fx);for(let R=0,O=c.length;R<O;R++){let C=c[R],L=C.color,U=C.intensity,D=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Us?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*U,g+=L.g*U,d+=L.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);I++}else if(C.isSunLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,K=t.get(C);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=G;let Ce=W.getViewportCount();for(let Xe=0;Xe<Ce;Xe++)n.sunShadowMatrix[y+Xe]=W.getMatrix(Xe),n.sunShadowCascade[y+Xe]=W._cascadeData[Xe];y+=Ce,x++}n.sun[f]=k,f++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,K=t.get(C);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=k,m++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(U),k.distance=D,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let W=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,W.updateMatrices(C),C.castShadow&&F++),n.spotLightMatrix[v]=W.matrix,C.castShadow){let K=t.get(C);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=G,p++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(L).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[_]=k,_++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let W=C.shadow,K=t.get(C);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[u]=K,n.pointShadowMap[u]=G,n.pointShadowMatrix[u]=C.shadow.matrix,w++}n.point[u]=k,u++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[S]=k,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==u||A.spotLength!==v||A.rectAreaLength!==_||A.hemiLength!==S||A.numSunShadows!==x||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==M||A.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=u,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,A.sunLength=f,A.directionalLength=m,A.pointLength=u,A.spotLength=v,A.rectAreaLength=_,A.hemiLength=S,A.numSunShadows=x,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=M,A.numLightProbes=I,n.version=dx++)}function l(c,h){let g=0,d=0,f=0,x=0,y=0,m=0,u=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let S=c[v];if(S.isSunLight){let b=n.sun[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(u),g++}else if(S.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),d++}else if(S.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),x++}else if(S.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(u),f++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(u),m++}}}return{setup:o,setupView:l,state:n}}function ff(i){let e=new px(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ff(i),e.set(s,[o])):r>=a.length?(o=new ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],_x=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],pf=new yt,Ka=new N,Zu=new N;function yx(i,e,t){let n=new Cs,s=new Fe,r=new Fe,a=new Kt,o=new hl,l=new dl,c={},h=t.maxTextureSize,g={[Ns]:mn,[mn]:Ns,[gn]:gn},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let u=this.type;this.render=function(w,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===cd&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(os),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=u!==this.type;O&&p.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=w.length;C<L;C++){let U=w[C],D=U.shadow;if(D===void 0){Qe("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let G=D.getFrameExtents();s.multiply(G),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,D.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||O===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===zr){if(U.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new sn(s.x,s.y,{format:Us,type:vn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Ei(s.x,s.y,pi),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=is,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn}else U.isPointLight?(D.map=new Qa(s.x),D.map.depthTexture=new Aa(s.x,Ci)):(D.map=new sn(s.x,s.y),D.map.depthTexture=new Ei(s.x,s.y,Ci)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=is,this.type===Fa?(D.map.depthTexture.compareFunction=k?Ru:Cu,D.map.depthTexture.minFilter=hn,D.map.depthTexture.magFilter=hn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let W=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,M);let K=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let Ce=0;Ce<W;Ce++){let Xe=D.getCamera(Ce);if(U.isPointLight){let Q=D.camera,ye=D.matrix,ve=U.distance||Q.far;ve!==Q.far&&(Q.far=ve,Q.updateProjectionMatrix()),Ka.setFromMatrixPosition(U.matrixWorld),Q.position.copy(Ka),Zu.copy(Q.position),Zu.add(xx[Ce]),Q.up.copy(_x[Ce]),Q.lookAt(Zu),Q.updateMatrixWorld(),ye.makeTranslation(-Ka.x,-Ka.y,-Ka.z),pf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(pf,Q.coordinateSystem,Q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(D.map),i.clear());let Q=D.getViewport(Ce);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),R.viewport(a)}n=D.getFrustum(Ce),S(p,M,Xe,U,K,this.type)}D.isPointLightShadow!==!0&&this.type===zr&&v(D,M),D.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,A)};function v(w,p){let M=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new sn(s.x,s.y,{format:Us,type:vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,M,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,M,f,y,null)}function _(w,p,M,F){let I=null,A=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)I=A;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=I.uuid,O=p.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let L=C[O];L===void 0&&(L=I.clone(),C[O]=L,p.addEventListener("dispose",b)),I=L}if(I.visible=p.visible,I.wireframe=p.wireframe,F===zr?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:g[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=i.properties.get(I);R.light=M}return I}function S(w,p,M,F,I,A){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===zr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=e.update(w),L=w.material;if(Array.isArray(L)){let U=C.groups;for(let D=0,G=U.length;D<G;D++){let k=U[D],W=L[k.materialIndex];if(W&&W.visible){let K=_(w,W,F,A);w.onBeforeShadow(i,w,p,M,C,K,k),i.renderBufferDirect(M,null,C,K,w,k),w.onAfterShadow(i,w,p,M,C,K,k)}}}else if(L.visible){let U=_(w,L,F,A);w.onBeforeShadow(i,w,p,M,C,U,null),i.renderBufferDirect(M,null,C,U,w,null),w.onAfterShadow(i,w,p,M,C,U,null)}}let O=w.children;for(let C=0,L=O.length;C<L;C++)S(O[C],p,M,F,I,A)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let F=c[M],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Sx(i,e){function t(){let B=!1,te=new Kt,ee=null,Se=new Kt(0,0,0,0);return{setMask:function(pe){ee!==pe&&!B&&(i.colorMask(pe,pe,pe,pe),ee=pe)},setLocked:function(pe){B=pe},setClear:function(pe,me,He,ct,ue){ue===!0&&(pe*=ct,me*=ct,He*=ct),te.set(pe,me,He,ct),Se.equals(te)===!1&&(i.clearColor(pe,me,He,ct),Se.copy(te))},reset:function(){B=!1,ee=null,Se.set(-1,0,0,0)}}}function n(){let B=!1,te=!1,ee=null,Se=null,pe=null;return{setReversed:function(me){if(te!==me){let He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),te=me;let ct=pe;pe=null,this.setClear(ct)}},getReversed:function(){return te},setTest:function(me){me?_e(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!B&&(i.depthMask(me),ee=me)},setFunc:function(me){if(te&&(me=Gd[me]),Se!==me){switch(me){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=me}},setLocked:function(me){B=me},setClear:function(me){pe!==me&&(pe=me,te&&(me=1-me),i.clearDepth(me))},reset:function(){B=!1,ee=null,Se=null,pe=null,te=!1}}}function s(){let B=!1,te=null,ee=null,Se=null,pe=null,me=null,He=null,ct=null,ue=null;return{setTest:function(Be){B||(Be?_e(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Be){te!==Be&&!B&&(i.stencilMask(Be),te=Be)},setFunc:function(Be,Ie,oe){(ee!==Be||Se!==Ie||pe!==oe)&&(i.stencilFunc(Be,Ie,oe),ee=Be,Se=Ie,pe=oe)},setOp:function(Be,Ie,oe){(me!==Be||He!==Ie||ct!==oe)&&(i.stencilOp(Be,Ie,oe),me=Be,He=Ie,ct=oe)},setLocked:function(Be){B=Be},setClear:function(Be){ue!==Be&&(i.clearStencil(Be),ue=Be)},reset:function(){B=!1,te=null,ee=null,Se=null,pe=null,me=null,He=null,ct=null,ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},d={},f=new WeakMap,x=[],y=null,m=!1,u=null,v=null,_=null,S=null,b=null,w=null,p=null,M=new Ae(0,0,0),F=0,I=!1,A=null,R=null,O=null,C=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=G>=2);let W=null,K={},Ce=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Q=new Kt().fromArray(Ce),ye=new Kt().fromArray(Xe);function ve(B,te,ee,Se){let pe=new Uint8Array(4),me=i.createTexture();i.bindTexture(B,me),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ee;He++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(te+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return me}let Re={};Re[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Rr),Rn(!1),Wt(gu),_e(i.CULL_FACE),Vt(os);function _e(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ke(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function jt(B,te){return d[B]!==te?(i.bindFramebuffer(B,te),d[B]=te,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Oe(B,te){let ee=x,Se=!1;if(B){ee=f.get(te),ee===void 0&&(ee=[],f.set(te,ee));let pe=B.textures;if(ee.length!==pe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,He=pe.length;me<He;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=pe.length,Se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ee)}function Mt(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let Ft={[tr]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Ft[fd]=i.MIN,Ft[pd]=i.MAX;let lt={[md]:i.ZERO,[gd]:i.ONE,[vd]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[yu]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(B,te,ee,Se,pe,me,He,ct,ue,Be){if(B===os){m===!0&&(Ke(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),B!==ud){if(B!==u||Be!==I){if((v!==tr||b!==tr)&&(i.blendEquation(i.FUNC_ADD),v=tr,b=tr),Be)switch(B){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ht:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",B);break}else switch(B){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ht:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",B);break}_=null,S=null,w=null,p=null,M.set(0,0,0),F=0,u=B,I=Be}return}pe=pe||te,me=me||ee,He=He||Se,(te!==v||pe!==b)&&(i.blendEquationSeparate(Ft[te],Ft[pe]),v=te,b=pe),(ee!==_||Se!==S||me!==w||He!==p)&&(i.blendFuncSeparate(lt[ee],lt[Se],lt[me],lt[He]),_=ee,S=Se,w=me,p=He),(ct.equals(M)===!1||ue!==F)&&(i.blendColor(ct.r,ct.g,ct.b,ue),M.copy(ct),F=ue),u=B,I=!1}function rn(B,te){B.side===gn?Ke(i.CULL_FACE):_e(i.CULL_FACE);let ee=B.side===mn;te&&(ee=!ee),Rn(ee),B.blending===kr&&B.transparent===!1?Vt(os):Vt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Se=B.stencilWrite;o.setTest(Se),Se&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rn(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function Wt(B){B!==od?(_e(i.CULL_FACE),B!==R&&(B===gu?i.cullFace(i.BACK):B===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),R=B}function Pn(B){B!==O&&(D&&i.lineWidth(B),O=B)}function ft(B,te,ee){B?(_e(i.POLYGON_OFFSET_FILL),(C!==te||L!==ee)&&(C=te,L=ee,a.getReversed()&&(te=-te,ee=-ee),i.polygonOffset(te,ee))):Ke(i.POLYGON_OFFSET_FILL)}function In(B){B?_e(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function Gn(B){B===void 0&&(B=i.TEXTURE0+U-1),W!==B&&(i.activeTexture(B),W=B)}function Hn(B,te,ee){ee===void 0&&(W===null?ee=i.TEXTURE0+U-1:ee=W);let Se=K[ee];Se===void 0&&(Se={type:void 0,texture:void 0},K[ee]=Se),(Se.type!==B||Se.texture!==te)&&(W!==ee&&(i.activeTexture(ee),W=ee),i.bindTexture(B,te||Re[B]),Se.type=B,Se.texture=te)}function H(){let B=K[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function qt(){try{i.texSubImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function Te(){try{i.texSubImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function tt(){try{i.texStorage2D(...arguments)}catch(B){st("WebGLState:",B)}}function P(){try{i.texStorage3D(...arguments)}catch(B){st("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){st("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){st("WebGLState:",B)}}function le(B){return g[B]!==void 0?g[B]:i.getParameter(B)}function se(B,te){g[B]!==te&&(i.pixelStorei(B,te),g[B]=te)}function de(B){Q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function fe(B){ye.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ye.copy(B))}function j(B,te){let ee=c.get(te);ee===void 0&&(ee=new WeakMap,c.set(te,ee));let Se=ee.get(B);Se===void 0&&(Se=i.getUniformBlockIndex(te,B.name),i.uniformBlockBinding(te,Se,Se),ee.set(B,Se))}function ie(B,te,ee){let pe=c.get(te).get(B);l[pe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ee),l[pe]=ee)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},W=null,K={},d={},l={},f=new WeakMap,x=[],y=null,m=!1,u=null,v=null,_=null,S=null,b=null,w=null,p=null,M=new Ae(0,0,0),F=0,I=!1,A=null,R=null,O=null,C=null,L=null,Q.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ke,bindFramebuffer:jt,drawBuffers:Oe,useProgram:Mt,setBlending:Vt,setMaterial:rn,setFlipSided:Rn,setCullFace:Wt,setLineWidth:Pn,setPolygonOffset:ft,setScissorTest:In,activeTexture:Gn,bindTexture:Hn,unbindTexture:H,compressedTexImage2D:an,compressedTexImage3D:Xt,texImage2D:T,texImage3D:Z,pixelStorei:se,getParameter:le,updateUBOMapping:j,uniformBlockBinding:ie,texStorage2D:tt,texStorage3D:P,texSubImage2D:qt,texSubImage3D:Te,compressedTexSubImage2D:bt,compressedTexSubImage3D:De,scissor:de,viewport:fe,reset:he}}function Mx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,g=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(P=>x.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,T){return m?new OffscreenCanvas(P,T):xa("canvas")}function v(P,T,Z){let le=1,se=tt(P);if((se.width>Z||se.height>Z)&&(le=Z/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let de=Math.floor(le*se.width),fe=Math.floor(le*se.height);d===void 0&&(d=u(de,fe));let j=T?u(de,fe):d;return j.width=de,j.height=fe,j.getContext("2d").drawImage(P,0,0,de,fe),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+fe+")."),j}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function _(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,T,Z,le,se,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe;le&&(fe=e.get("EXT_texture_norm16"),fe||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(Z===i.FLOAT&&(j=i.R32F),Z===i.HALF_FLOAT&&(j=i.R16F),Z===i.UNSIGNED_BYTE&&(j=i.R8),Z===i.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),Z===i.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.R8UI),Z===i.UNSIGNED_SHORT&&(j=i.R16UI),Z===i.UNSIGNED_INT&&(j=i.R32UI),Z===i.BYTE&&(j=i.R8I),Z===i.SHORT&&(j=i.R16I),Z===i.INT&&(j=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(j=i.RG32F),Z===i.HALF_FLOAT&&(j=i.RG16F),Z===i.UNSIGNED_BYTE&&(j=i.RG8),Z===i.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),Z===i.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RG8UI),Z===i.UNSIGNED_SHORT&&(j=i.RG16UI),Z===i.UNSIGNED_INT&&(j=i.RG32UI),Z===i.BYTE&&(j=i.RG8I),Z===i.SHORT&&(j=i.RG16I),Z===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Z===i.UNSIGNED_INT&&(j=i.RGB32UI),Z===i.BYTE&&(j=i.RGB8I),Z===i.SHORT&&(j=i.RGB16I),Z===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Z===i.UNSIGNED_INT&&(j=i.RGBA32UI),Z===i.BYTE&&(j=i.RGBA8I),Z===i.SHORT&&(j=i.RGBA16I),Z===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),Z===i.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let ie=de?va:xt.getTransfer(se);Z===i.FLOAT&&(j=i.RGBA32F),Z===i.HALF_FLOAT&&(j=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(j=ie===Rt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),Z===i.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(P,T){let Z;return P?T===null||T===Ci||T===ir?Z=i.DEPTH24_STENCIL8:T===pi?Z=i.DEPTH32F_STENCIL8:T===Gr&&(Z=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===ir?Z=i.DEPTH_COMPONENT24:T===pi?Z=i.DEPTH_COMPONENT32F:T===Gr&&(Z=i.DEPTH_COMPONENT16),Z}function M(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function F(P){let T=new WeakRef(P);n.get(P).__ref=T,x.add(T),y.register(P,T,T)}function I(P){let T=n.get(P).__ref;T!==void 0&&(x.delete(T),y.unregister(T))}function A(P){O(P.target)}function R(P){C(P.target)}function O(P){P.removeEventListener("dispose",A),I(P),U(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&g.delete(P)}function C(P){P.removeEventListener("dispose",R),I(P),G(P)}function L(){for(let P of x){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):O(T))}x.clear(),g.clear()}function U(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Z=P.source,le=f.get(Z);if(le){let se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&D(P),Object.keys(le).length===0&&f.delete(Z)}n.remove(P)}function D(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Z=P.source,le=f.get(Z);delete le[T.__cacheKey],a.memory.textures--}function G(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&O(Z),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let de=0;de<T.__webglFramebuffer[se].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[se][de]);else i.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)i.deleteFramebuffer(T.__webglFramebuffer[se]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=P.textures;for(let se=0,de=le.length;se<de;se++){let fe=n.get(le[se]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(le[se])}n.remove(P)}let k=0;function W(){k=0}function K(){return k}function Ce(P){k=P}function Xe(){let P=k;return P>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function Q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ye(P,T){let Z=n.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let le=P.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(Z,P,T);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function ve(P,T){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){rn(Z,P,T);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function Re(P,T){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){rn(Z,P,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function _e(P,T){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){Rn(Z,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let Ke={[Ui]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},jt={[pn]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[Wa]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Oe={[Nd]:i.NEVER,[Pu]:i.ALWAYS,[Ud]:i.LESS,[Cu]:i.LEQUAL,[Fd]:i.EQUAL,[Ru]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function Mt(P,T){if(T.type===pi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===Rl||T.magFilter===Wa||T.magFilter===si||T.minFilter===hn||T.minFilter===Rl||T.minFilter===Wa||T.minFilter===si)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ke[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ke[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ke[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,jt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,jt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==Wa&&T.minFilter!==si||T.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ft(P,T){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A),F(T));let le=T.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let de=Q(T);if(de!==P.__cacheKey){se[de]===void 0&&(se[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),se[de].usedTimes++;let fe=se[P.__cacheKey];fe!==void 0&&(se[P.__cacheKey].usedTimes--,fe.usedTimes===0&&D(T)),P.__cacheKey=de,P.__webglTexture=se[de].texture}return Z}function lt(P,T,Z){return Math.floor(Math.floor(P/Z)/T)}function Vt(P,T,Z,le){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,le,T.data);else{de.sort((B,te)=>B.start-te.start);let fe=0;for(let B=1;B<de.length;B++){let te=de[fe],ee=de[B],Se=te.start+te.count,pe=lt(ee.start,T.width,4),me=lt(te.start,T.width,4);ee.start<=Se+1&&pe===me&&lt(ee.start+ee.count-1,T.width,4)===pe?te.count=Math.max(te.count,ee.start+ee.count-te.start):(++fe,de[fe]=ee)}de.length=fe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,te=de.length;B<te;B++){let ee=de[B],Se=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),me=Se%T.width,He=Math.floor(Se/T.width),ct=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,me,He,ct,ue,Z,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function rn(P,T,Z){let le=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=i.TEXTURE_3D);let se=Ft(P,T),de=T.source;t.bindTexture(le,P.__webglTexture,i.TEXTURE0+Z);let fe=n.get(de);if(de.version!==fe.__version||se===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let ue=xt.getPrimaries(xt.workingColorSpace),Be=T.colorSpace===cs?null:xt.getPrimaries(T.colorSpace),Ie=T.colorSpace===cs||ue===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=v(T.image,!1,s.maxTextureSize);ie=De(T,ie);let he=r.convert(T.format,T.colorSpace),B=r.convert(T.type),te=w(T.internalFormat,he,B,T.normalized,T.colorSpace,T.isVideoTexture);Mt(le,T);let ee,Se=T.mipmaps,pe=T.isVideoTexture!==!0,me=fe.__version===void 0||se===!0,He=de.dataReady,ct=M(T,ie);if(T.isDepthTexture)te=p(T.format===ls,T.type),me&&(pe?t.texStorage2D(i.TEXTURE_2D,1,te,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,te,ie.width,ie.height,0,he,B,null));else if(T.isDataTexture)if(Se.length>0){pe&&me&&t.texStorage2D(i.TEXTURE_2D,ct,te,Se[0].width,Se[0].height);for(let ue=0,Be=Se.length;ue<Be;ue++)ee=Se[ue],pe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,he,B,ee.data):t.texImage2D(i.TEXTURE_2D,ue,te,ee.width,ee.height,0,he,B,ee.data);T.generateMipmaps=!1}else pe?(me&&t.texStorage2D(i.TEXTURE_2D,ct,te,ie.width,ie.height),He&&Vt(T,ie,he,B)):t.texImage2D(i.TEXTURE_2D,0,te,ie.width,ie.height,0,he,B,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,te,Se[0].width,Se[0].height,ie.depth);for(let ue=0,Be=Se.length;ue<Be;ue++)if(ee=Se[ue],T.format!==Ri)if(he!==null)if(pe){if(He)if(T.layerUpdates.size>0){let Ie=Vu(ee.width,ee.height,T.format,T.type);for(let oe of T.layerUpdates){let Ze=ee.data.subarray(oe*Ie/ee.data.BYTES_PER_ELEMENT,(oe+1)*Ie/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,oe,ee.width,ee.height,1,he,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,he,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,te,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,he,B,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,te,ee.width,ee.height,ie.depth,0,he,B,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&me&&t.texStorage2D(i.TEXTURE_2D,ct,te,Se[0].width,Se[0].height);for(let ue=0,Be=Se.length;ue<Be;ue++)ee=Se[ue],T.format!==Ri?he!==null?pe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,he,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,te,ee.width,ee.height,0,ee.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,he,B,ee.data):t.texImage2D(i.TEXTURE_2D,ue,te,ee.width,ee.height,0,he,B,ee.data)}else if(T.isDataArrayTexture)if(pe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,te,ie.width,ie.height,ie.depth),He)if(T.layerUpdates.size>0){let ue=Vu(ie.width,ie.height,T.format,T.type);for(let Be of T.layerUpdates){let Ie=ie.data.subarray(Be*ue/ie.data.BYTES_PER_ELEMENT,(Be+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,ie.width,ie.height,1,he,B,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,he,B,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ie.width,ie.height,ie.depth,0,he,B,ie.data);else if(T.isData3DTexture)pe?(me&&t.texStorage3D(i.TEXTURE_3D,ct,te,ie.width,ie.height,ie.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,he,B,ie.data)):t.texImage3D(i.TEXTURE_3D,0,te,ie.width,ie.height,ie.depth,0,he,B,ie.data);else if(T.isFramebufferTexture){if(me)if(pe)t.texStorage2D(i.TEXTURE_2D,ct,te,ie.width,ie.height);else{let ue=ie.width,Be=ie.height;for(let Ie=0;Ie<ct;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,te,ue,Be,0,he,B,null),ue>>=1,Be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),g.add(T),ue.onpaint=Be=>{let Ie=Be.changedElements;for(let oe of g)Ie.includes(oe.image)&&(oe.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let Ie=i.RGBA,oe=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,oe,Ze,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(pe&&me){let ue=tt(Se[0]);t.texStorage2D(i.TEXTURE_2D,ct,te,ue.width,ue.height)}for(let ue=0,Be=Se.length;ue<Be;ue++)ee=Se[ue],pe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,he,B,ee):t.texImage2D(i.TEXTURE_2D,ue,te,he,B,ee);T.generateMipmaps=!1}else if(pe){if(me){let ue=tt(ie);t.texStorage2D(i.TEXTURE_2D,ct,te,ue.width,ue.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,B,ie)}else t.texImage2D(i.TEXTURE_2D,0,te,he,B,ie);_(T)&&T.mipmapsAutoUpdate===!0&&S(le),fe.__version=de.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rn(P,T,Z){if(T.image.length!==6)return;let le=Ft(P,T),se=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let de=n.get(se);if(se.version!==de.__version||le===!0){t.activeTexture(i.TEXTURE0+Z);let fe=xt.getPrimaries(xt.workingColorSpace),j=T.colorSpace===cs?null:xt.getPrimaries(T.colorSpace),ie=T.colorSpace===cs||fe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,te=[];for(let oe=0;oe<6;oe++)!he&&!B?te[oe]=v(T.image[oe],!0,s.maxCubemapSize):te[oe]=B?T.image[oe].image:T.image[oe],te[oe]=De(T,te[oe]);let ee=te[0],Se=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),me=w(T.internalFormat,Se,pe,T.normalized,T.colorSpace),He=T.isVideoTexture!==!0,ct=de.__version===void 0||le===!0,ue=se.dataReady,Be=M(T,ee);Mt(i.TEXTURE_CUBE_MAP,T);let Ie;if(T.isDepthTexture){if(me=p(T.format===ls,T.type),ct)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,ee.width,ee.height);else for(let oe=0;oe<6;oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,me,ee.width,ee.height,0,Se,pe,null)}else if(he){He&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,me,ee.width,ee.height);for(let oe=0;oe<6;oe++){Ie=te[oe].mipmaps;for(let Ze=0;Ze<Ie.length;Ze++){let At=Ie[Ze];T.format!==Ri?Se!==null?He?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,0,0,At.width,At.height,Se,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,me,At.width,At.height,0,At.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,0,0,At.width,At.height,Se,pe,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,me,At.width,At.height,0,Se,pe,At.data)}}}else{if(Ie=T.mipmaps,He&&ct){Ie.length>0&&Be++;let oe=tt(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,me,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(B){He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,te[oe].width,te[oe].height,Se,pe,te[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,me,te[oe].width,te[oe].height,0,Se,pe,te[oe].data);for(let Ze=0;Ze<Ie.length;Ze++){let Ln=Ie[Ze].image[oe].image;He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,0,0,Ln.width,Ln.height,Se,pe,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,me,Ln.width,Ln.height,0,Se,pe,Ln.data)}}else{He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se,pe,te[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,me,Se,pe,te[oe]);for(let Ze=0;Ze<Ie.length;Ze++){let At=Ie[Ze];He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,0,0,Se,pe,At.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,me,Se,pe,At.image[oe])}}}_(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),de.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Wt(P,T,Z,le,se,de){let fe=r.convert(Z.format,Z.colorSpace),j=r.convert(Z.type),ie=w(Z.internalFormat,fe,j,Z.normalized,Z.colorSpace),he=n.get(T),B=n.get(Z);if(B.__renderTarget=T,!he.__hasExternalTextures){let te=Math.max(1,T.width>>de),ee=Math.max(1,T.height>>de);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,de,ie,te,ee,T.depth,0,fe,j,null):t.texImage2D(se,de,ie,te,ee,0,fe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,se,B.__webglTexture,0,qt(T)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,se,B.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(P,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,de=p(T.stencilBuffer,se),fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),de,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,P)}else{let le=T.textures;for(let se=0;se<le.length;se++){let de=le[se],fe=r.convert(de.format,de.colorSpace),j=r.convert(de.type),ie=w(de.internalFormat,fe,j,de.normalized,de.colorSpace);Te(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),ie,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ie,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(P,T,Z){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(T.depthTexture);se.__renderTarget=T;let de=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),le?_e(T.depthTexture,0):ye(T.depthTexture,0);let fe=se.__webglTexture,j=qt(T),ie=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,he=T.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===is)Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ie,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,ie,fe,0);else if(T.depthTexture.format===ls)Te(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ie,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,ie,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(P){let T=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let le=0;le<6;le++)ft(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?ft(T.__webglFramebuffer[0],P,0):ft(T.__webglFramebuffer,P,0);else if(Z){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=i.createRenderbuffer(),Pn(T.__webglDepthbuffer[le],P,!1);else{let se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pn(T.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(P,T,Z){let le=n.get(P);T!==void 0&&Wt(le.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&In(P)}function Hn(P){let T=P.texture,Z=n.get(P),le=n.get(T);P.addEventListener("dispose",R),F(P);let se=P.textures,de=P.isWebGLCubeRenderTarget===!0,fe=se.length>1;if(fe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=T.version,a.memory.textures++),de){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let ie=0;ie<T.mipmaps.length;ie++)Z.__webglFramebuffer[j][ie]=i.createFramebuffer()}else Z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Z.__webglFramebuffer[j]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(fe)for(let j=0,ie=se.length;j<ie;j++){let he=n.get(se[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<se.length;j++){let ie=se[j];Z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let he=r.convert(ie.format,ie.colorSpace),B=r.convert(ie.type),te=w(ie.internalFormat,he,B,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),ee=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Wt(Z.__webglFramebuffer[j][ie],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Wt(Z.__webglFramebuffer[j],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,ie=se.length;j<ie;j++){let he=se[j],B=n.get(he),te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,B.__webglTexture),Mt(te,he),Wt(Z.__webglFramebuffer,P,he,i.COLOR_ATTACHMENT0+j,te,0),_(he)&&S(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),Mt(j,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Wt(Z.__webglFramebuffer[ie],P,T,i.COLOR_ATTACHMENT0,j,ie);else Wt(Z.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,j,0);_(T)?S(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&In(P)}function H(P){let T=P.textures;for(let Z=0,le=T.length;Z<le;Z++){let se=T[Z];if(_(se)&&se.mipmapsAutoUpdate===!0){let de=b(P),fe=n.get(se).__webglTexture;t.bindTexture(de,fe),S(de),t.unbindTexture()}}}let an=[];function Xt(P){if(P.samples>0){if(Te(P)===!1){let T=P.textures,Z=P.width,le=P.height,se=i.COLOR_BUFFER_BIT,de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(P),j=T.length>1;if(j)for(let he=0;he<T.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let B=n.get(T[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,le,0,0,Z,le,se,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&an.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<T.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let B=n.get(T[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Te(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function bt(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function De(P,T){let Z=P.colorSpace,le=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ga&&Z!==cs&&(xt.getTransfer(Z)===Rt?(le!==Ri||se!==Zn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",Z)),T}function tt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=Ce,this.setTexture2D=ye,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=Gn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=Te,this.dispose=L}function bx(i,e){function t(n,s=cs){let r,a=xt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Ri)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Hi)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===Za)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Ja||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Vl)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===uc||n===$a||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,d=null,f=null,x=null,y=typeof XRWebGLBinding!="undefined",m=new th,u={},v=t.getContextAttributes(),_=null,S=null,b=[],w=[],p=new Fe,M=null,F=null,I=new Tn;I.viewport=new Kt;let A=new Tn;A.viewport=new Kt;let R=[I,A],O=new wl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=b[Q];return ye===void 0&&(ye=new Nr,b[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=b[Q];return ye===void 0&&(ye=new Nr,b[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=b[Q];return ye===void 0&&(ye=new Nr,b[Q]=ye),ye.getHandSpace()};function U(Q){let ye=w.indexOf(Q.inputSource);if(ye===-1)return;let ve=b[ye];ve!==void 0&&(ve.update(Q.inputSource,Q.frame,c||a),ve.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Q=0;Q<b.length;Q++){let ye=w[Q];ye!==null&&(w[Q]=null,b[Q].disconnect(ye))}C=null,L=null,m.reset();for(let Q in u)delete u[Q];if(e.setRenderTarget(_),f=null,d=null,g=null,s=null,S=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),F!==null){let Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?ls:is,Re=v.stencil?ir:Ci);let Ke={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new sn(d.textureWidth,d.textureHeight,{format:Ri,type:Zn,depthTexture:new Ei(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Q){for(let ye=0;ye<Q.removed.length;ye++){let ve=Q.removed[ye],Re=w.indexOf(ve);Re>=0&&(w[Re]=null,b[Re].disconnect(ve))}for(let ye=0;ye<Q.added.length;ye++){let ve=Q.added[ye],Re=w.indexOf(ve);if(Re===-1){for(let Ke=0;Ke<b.length;Ke++)if(Ke>=w.length){w.push(ve),Re=Ke;break}else if(w[Ke]===null){w[Ke]=ve,Re=Ke;break}if(Re===-1)break}let _e=b[Re];_e&&_e.connect(ve)}}function k(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,ve=Q.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),O.near=A.near=I.near=ye,O.far=A.far=I.far=ve,(C!==O.near||L!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,L=O.far),O.layers.mask=Q.layers.mask|6,I.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let Re=Q.parent,_e=O.cameras;k(O,Re);for(let Ke=0;Ke<_e.length;Ke++)k(_e[Ke],Re);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),W(Q,O,Re)};function W(Q,ye,ve){ve===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(ve.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Lr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Q){return u[Q]};let K=null;function Ce(Q,ye){if(h=ye.getViewerPose(c||a),x=ye,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Re=!1;ve.length!==O.cameras.length&&(O.cameras.length=0,Re=!0);for(let Oe=0;Oe<ve.length;Oe++){let Mt=ve[Oe],Ft=null;if(f!==null)Ft=f.getViewport(Mt);else{let Vt=g.getViewSubImage(d,Mt);Ft=Vt.viewport,Oe===0&&(e.setRenderTargetTextures(S,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(S))}let lt=R[Oe];lt===void 0&&(lt=new Tn,lt.layers.enable(Oe),lt.viewport=new Kt,R[Oe]=lt),lt.matrix.fromArray(Mt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Mt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Oe===0&&(O.matrix.copy(lt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Re===!0&&O.cameras.push(lt)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let Oe=g.getDepthInformation(ve[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),g=n.getBinding();for(let Oe=0;Oe<ve.length;Oe++){let Mt=ve[Oe].camera;if(Mt){let Ft=u[Mt];Ft||(Ft=new Ea,u[Mt]=Ft);let lt=g.getCameraImage(Mt);Ft.sourceTexture=lt}}}}for(let ve=0;ve<b.length;ve++){let Re=w[ve],_e=b[ve];Re!==null&&_e!==void 0&&_e.update(Re,ye,c||a)}K&&K(Q,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),x=null}let Xe=new mf;Xe.setAnimationLoop(Ce),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}},Ax=new yt,Tf=new rt;Tf.set(-1,0,0,0,1,0,0,0,1);function Ex(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Bu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,_,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),g(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&f(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,v,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=e.get(u),_=v.envMap,S=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tf),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function g(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,v){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={};function a(v,_){let S=_.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,_){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let _=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,p=S.length;w<p;w++){let M=S[w];if(Array.isArray(M))for(let F=0,I=M.length;F<I;F++)h(M[F],w,F,b);else h(M,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,S,b){if(d(v,_,S,b)===!0){let w=v.__offset,p=v.value;if(Array.isArray(p)){let M=0;for(let F=0;F<p.length;F++){let I=p[F],A=y(I,!0);g(I,v.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else g(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function g(v,_,S){typeof v=="number"||typeof v=="boolean"?_[S]=v:v.isMatrix3?(_[S]=v.elements[0],_[S+1]=v.elements[1],_[S+2]=v.elements[2],_[S+3]=0,_[S+4]=v.elements[3],_[S+5]=v.elements[4],_[S+6]=v.elements[5],_[S+7]=0,_[S+8]=v.elements[6],_[S+9]=v.elements[7],_[S+10]=v.elements[8],_[S+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-S),S):v.toArray(_,S)}function d(v,_,S,b){let w=v.value,p=_+"_"+S;if(Array.isArray(w)){b[p]===void 0&&(b[p]=[]);let M=b[p],F=!1;for(let I=0;I<w.length;I++)f(w[I],M,I)===!0&&(F=!0);return F}return f(w,b,p)}function f(v,_,S){if(_[S]===void 0)return typeof v=="number"||typeof v=="boolean"?_[S]=v:ArrayBuffer.isView(v)?_[S]=v.slice():_[S]=v.clone(),!0;{let b=_[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return _[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function x(v){let _=v.uniforms,S=0,b=16;for(let p=0,M=_.length;p<M;p++){let F=Array.isArray(_[p])?_[p]:[_[p]];for(let I=0,A=F.length;I<A;I++){let R=F[I],O=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(_[p])||Array.isArray(R.value),L=S;for(let D=0,G=O.length;D<G;D++){let k=O[D],W=y(k,C),K=S%b,Ce=K%W.boundary,Xe=K+Ce;S+=Ce,Xe!==0&&b-Xe<W.storage&&(S+=b-Xe),D===0&&(L=S),S+=W.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((S-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let w=S%b;return w>0&&(S+=b-w),v.__size=S,v.__cache={},this}function y(v,_){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let _=v.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:u}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function Px(){return Wi===null&&(Wi=new $s(Rx,16,16,Us,vn),Wi.name="DFG_LUT",Wi.minFilter=hn,Wi.magFilter=hn,Wi.wrapS=Ni,Wi.wrapT=Ni,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var vc=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,m=new Set([Ul,Nl,Dl]),u=new Set([Zn,Ci,Gr,ir,Il,Ll]),v=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},b=null,w=null,p=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,A=!1,R=null,O=null,C=null,L=null;this._outputColorSpace=ei;let U=0,D=0,G=null,k=-1,W=null,K=new Kt,Ce=new Kt,Xe=null,Q=new Ae(0),ye=0,ve=t.width,Re=t.height,_e=1,Ke=null,jt=null,Oe=new Kt(0,0,ve,Re),Mt=new Kt(0,0,ve,Re),Ft=!1,lt=new Cs,Vt=new rl,rn=!1,Rn=!1,Wt=new yt,Pn=new N,ft=new Kt,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function Hn(){return G===null?_e:1}let H=n;function an(E,V){return t.getContext(E,V)}let Xt,qt,Te,bt,De,tt,P,T,Z,le,se,de,fe,j,ie,he,B,te,ee,Se,pe,me,He;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",oe,!1),H===null){let V="webgl2";if(H=an(V,E),H===null)throw an(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),st("WebGLRenderer: "+E.message),E}function ct(){Xt=new Vg(H),Xt.init(),pe=new bx(H,Xt),qt=new Pg(H,Xt,e,pe),Te=new Sx(H,Xt),qt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),O=H.createFramebuffer(),C=H.createFramebuffer(),L=H.createFramebuffer(),bt=new Wg(H),De=new ox,tt=new Mx(H,Xt,Te,De,qt,pe,bt),P=new kg(I),T=new qp(H),me=new Cg(H,T),Z=new Gg(H,T,bt,me),le=new qg(H,Z,T,me,bt),te=new Xg(H,qt,tt),ie=new Ig(De),se=new ax(I,P,Xt,qt,me,ie),de=new Ex(I,De),fe=new cx,j=new mx(Xt),B=new Eg(I,P,Te,le,x,l),he=new yx(I,le,qt),He=new Cx(H,bt,qt,Te),ee=new Rg(H,Xt,bt),Se=new Hg(H,Xt,bt),bt.programs=se.programs,I.capabilities=qt,I.extensions=Xt,I.properties=De,I.renderLists=fe,I.shadowMap=he,I.state=Te,I.info=bt}y!==Zn&&(F=new Zg(y,t.width,t.height,o,s,r));let ue=new nh(I,H);this.xr=ue,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(E){E!==void 0&&(_e=E,this.setSize(ve,Re,!1))},this.getSize=function(E){return E.set(ve,Re)},this.setSize=function(E,V,$=!0){if(ue.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,Re=V,t.width=Math.floor(E*_e),t.height=Math.floor(V*_e),$===!0&&(t.style.width=E+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ve*_e,Re*_e).floor()},this.setDrawingBufferSize=function(E,V,$){ve=E,Re=V,_e=$,t.width=Math.floor(E*$),t.height=Math.floor(V*$),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(y===Zn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,V,$,Y){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,V,$,Y),Te.viewport(K.copy(Oe).multiplyScalar(Hn()).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,V,$,Y){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,V,$,Y),Te.scissor(Ce.copy(Mt).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){Te.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){Ke=E},this.setTransparentSort=function(E){jt=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,$=!0){let Y=0;if(E){let J=!1;if(G!==null){let be=G.texture.format;J=m.has(be)}if(J){let be=G.texture.type,ze=u.has(be),Me=B.getClearColor(),Ee=B.getClearAlpha(),Ge=Me.r,We=Me.g,ot=Me.b;ze?(v[0]=Ge,v[1]=We,v[2]=ot,v[3]=Ee,H.clearBufferuiv(H.COLOR,0,v)):(_[0]=Ge,_[1]=We,_[2]=ot,_[3]=Ee,H.clearBufferiv(H.COLOR,0,_))}else Y|=H.COLOR_BUFFER_BIT}V&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),B.dispose(),fe.dispose(),j.dispose(),tt.dispose(),De.dispose(),P.dispose(),le.dispose(),Z.dispose(),me.dispose(),He.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Vs),ue.removeEventListener("sessionend",Gs),_i.stop()};function Be(E){E.preventDefault(),_a("WebGLRenderer: Context Lost."),A=!0}function Ie(){_a("WebGLRenderer: Context Restored."),A=!1;let E=bt.autoReset,V=he.enabled,$=he.autoUpdate,Y=he.needsUpdate,J=he.type;ct(),bt.autoReset=E,he.enabled=V,he.autoUpdate=$,he.needsUpdate=Y,he.type=J}function oe(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let V=E.target;V.removeEventListener("dispose",Ze),At(V)}function At(E){Ln(E),De.remove(E)}function Ln(E){let V=De.get(E).programs;V!==void 0&&(V.forEach(function($){se.releaseProgram($)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,Y,J,be){V===null&&(V=In);let ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Me=Li(E,V,$,Y,J);Te.setMaterial(Y,ze);let Ee=$.index,Ge=1;if(Y.wireframe===!0){if(Ee=Z.getWireframeAttribute($),Ee===void 0)return;Ge=2}let We=$.drawRange,ot=$.attributes.position,Ve=We.start*Ge,ht=(We.start+We.count)*Ge;be!==null&&(Ve=Math.max(Ve,be.start*Ge),ht=Math.min(ht,(be.start+be.count)*Ge)),Ee!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Ee.count)):ot!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,ot.count));let Jt=ht-Ve;if(Jt<0||Jt===1/0)return;me.setup(J,Y,Me,$,Ee);let Pt,Ot=ee;if(Ee!==null&&(Pt=T.get(Ee),Ot=Se,Ot.setIndex(Pt)),J.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*Hn()),Ot.setMode(H.LINES)):Ot.setMode(H.TRIANGLES);else if(J.isLine){let on=Y.linewidth;on===void 0&&(on=1),Te.setLineWidth(on*Hn()),J.isLineSegments?Ot.setMode(H.LINES):J.isLineLoop?Ot.setMode(H.LINE_LOOP):Ot.setMode(H.LINE_STRIP)}else J.isPoints?Ot.setMode(H.POINTS):J.isSprite&&Ot.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let on=J._multiDrawStarts,ke=J._multiDrawCounts,yn=J._multiDrawCount,wt=Ee?T.get(Ee).bytesPerElement:1,ai=De.get(Y).currentProgram.getUniforms();for(let Et=0;Et<yn;Et++)ai.setValue(H,"_gl_DrawID",Et),Ot.render(on[Et]/wt,ke[Et])}else if(J.isInstancedMesh)Ot.renderInstances(Ve,Jt,J.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,on);Ot.renderInstances(Ve,Jt,ke)}else Ot.render(Ve,Jt)};function Zt(E,V,$,Y){R!==null&&E.isNodeMaterial&&R.setObject(Y,E),rn===!0&&ie.setState(E,$,!1),E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,yi(E,V,Y),E.side=Ns,E.needsUpdate=!0,yi(E,V,Y),E.side=gn):yi(E,V,Y)}this.compile=function(E,V,$=null){$===null&&($=E),R!==null&&R.renderStart(E,V,$),w=j.get($),w.init(V),M.push(w),$.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),E!==$&&E.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),Rn=this.localClippingEnabled,rn=ie.init(this.clippingPlanes,Rn),rn===!0&&ie.setGlobalState(this.clippingPlanes,V),R!==null&&he.render(w.state.shadowsArray,$,V);let Y=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let be=J.material;if(be)if(Array.isArray(be))for(let ze=0;ze<be.length;ze++){let Me=be[ze];Zt(Me,$,V,J),Y.add(Me)}else Zt(be,$,V,J),Y.add(be)}),w=M.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(E,V,$=null){let Y=this.compile(E,V,$);return new Promise(J=>{function be(){if(Y.forEach(function(ze){let Ee=De.get(ze).currentProgram;(Ee===void 0||Ee.isReady())&&Y.delete(ze)}),Y.size===0){J(E);return}setTimeout(be,10)}Xt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Pi=null;function Ii(E){Pi&&Pi(E)}function Vs(){_i.stop()}function Gs(){_i.start()}let _i=new mf;_i.setAnimationLoop(Ii),typeof self!="undefined"&&_i.setContext(self),this.setAnimationLoop=function(E){Pi=E,ue.setAnimationLoop(E),E===null?_i.stop():_i.start()},ue.addEventListener("sessionstart",Vs),ue.addEventListener("sessionend",Gs),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(E,V);let $=ue.enabled===!0&&ue.isPresenting===!0,Y=F!==null&&(G===null||$)&&F.begin(I,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,V,G),w=j.get(E,M.length),w.init(V),w.state.textureUnits=tt.getTextureUnits(),M.push(w),Wt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Vt.setFromArrayCamera(V):lt.setFromProjectionMatrix(Wt,hi,V.reversedDepth),Rn=this.localClippingEnabled,rn=ie.init(this.clippingPlanes,Rn),b=fe.get(E,p.length),b.init(),p.push(b),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let ze=I.xr.getDepthSensingMesh();ze!==null&&ms(ze,V,-1/0,I.sortObjects)}ms(E,V,0,I.sortObjects),b.finish(),R!==null&&R.updateLights(w.state.lightsArray),I.sortObjects===!0&&b.sort(Ke,jt),Gn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Gn&&B.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),rn===!0&&ie.beginShadows();let J=w.state.shadowsArray;if(he.render(J,E,V),rn===!0&&ie.endShadows(),(Y&&F.hasRenderPass())===!1){let ze=b.opaque,Me=b.transmissive;if(w.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(Me.length>0)for(let Ge=0,We=Ee.length;Ge<We;Ge++){let ot=Ee[Ge];Hs(ze,Me,E,ot)}Gn&&B.render(E);for(let Ge=0,We=Ee.length;Ge<We;Ge++){let ot=Ee[Ge];jr(b,E,ot,ot.viewport)}}else Me.length>0&&Hs(ze,Me,E,V),Gn&&B.render(E),jr(b,E,V)}G!==null&&D===0&&(tt.updateMultisampleRenderTarget(G),tt.updateRenderTargetMipmap(G)),Y&&F.end(I),E.isScene===!0&&E.onAfterRender(I,E,V),me.resetDefaultState(),k=-1,W=null,M.pop(),M.length>0?(w=M[M.length-1],tt.setTextureUnits(w.state.textureUnits),rn===!0&&ie.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,R!==null&&R.renderEnd()};function ms(E,V,$,Y){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ze=V.isArrayCamera?Vt:lt;if(!E.frustumCulled||E.intersectsFrustum(ze)){Y&&ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Wt);let Me=le.update(E),Ee=E.material;Ee.visible&&b.push(E,Me,Ee,$,ft.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=V.isArrayCamera?Vt:lt;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Me=le.update(E),Ee=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ft.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ft.copy(Me.boundingSphere.center)),ft.applyMatrix4(E.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ee)){let Ge=Me.groups;for(let We=0,ot=Ge.length;We<ot;We++){let Ve=Ge[We],ht=Ee[Ve.materialIndex];ht&&ht.visible&&b.push(E,Me,ht,$,ft.z,Ve,V)}}else Ee.visible&&b.push(E,Me,Ee,$,ft.z,null,V)}}}let be=E.children;for(let ze=0,Me=be.length;ze<Me;ze++)ms(be[ze],V,$,Y)}function jr(E,V,$,Y){let{opaque:J,transmissive:be,transparent:ze}=E;w.setupLightsView($),rn===!0&&ie.setGlobalState(I.clippingPlanes,$),Y&&Te.viewport(K.copy(Y)),J.length>0&&Ws(J,V,$),be.length>0&&Ws(be,V,$),ze.length>0&&Ws(ze,V,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Hs(E,V,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ve=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new sn(1,1,{generateMipmaps:!0,type:Ve?vn:Zn,minFilter:si,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let be=w.state.transmissionRenderTarget[Y.id],ze=Y.viewport||K;be.setSize(ze.z*I.transmissionResolutionScale,ze.w*I.transmissionResolutionScale);let Me=I.getRenderTarget(),Ee=I.getActiveCubeFace(),Ge=I.getActiveMipmapLevel();I.setRenderTarget(be),I.getClearColor(Q),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),Gn&&B.render($);let We=I.toneMapping;I.toneMapping=Gi;let ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),rn===!0&&ie.setGlobalState(I.clippingPlanes,Y),Ws(E,$,Y),tt.updateMultisampleRenderTarget(be),tt.updateRenderTargetMipmap(be),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Jt=V.length;ht<Jt;ht++){let Pt=V[ht],{object:Ot,geometry:on,material:ke,group:yn}=Pt;if(ke.side===gn&&Ot.layers.test(Y.layers)){let wt=ke.side;ke.side=mn,ke.needsUpdate=!0,lr(Ot,$,Y,on,ke,yn),ke.side=wt,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(tt.updateMultisampleRenderTarget(be),tt.updateRenderTargetMipmap(be))}I.setRenderTarget(Me,Ee,Ge),I.setClearColor(Q,ye),ot!==void 0&&(Y.viewport=ot),I.toneMapping=We}function Ws(E,V,$){let Y=V.isScene===!0?V.overrideMaterial:null;for(let J=0,be=E.length;J<be;J++){let ze=E[J],{object:Me,geometry:Ee,group:Ge}=ze,We=ze.material;We.allowOverride===!0&&Y!==null&&(We=Y),Me.layers.test($.layers)&&lr(Me,V,$,Ee,We,Ge)}}function lr(E,V,$,Y,J,be){R!==null&&J.isNodeMaterial&&R.setObject(E,J),E.onBeforeRender(I,V,$,Y,J,be),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(I,V,$,Y,E,be),J.transparent===!0&&J.side===gn&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,I.renderBufferDirect($,V,Y,J,E,be),J.side=Ns,J.needsUpdate=!0,I.renderBufferDirect($,V,Y,J,E,be),J.side=gn):I.renderBufferDirect($,V,Y,J,E,be),E.onAfterRender(I,V,$,Y,J,be)}function bn(E){let V=0;for(let $ of E)$.texture!==null&&V++;return V}function yi(E,V,$){V.isScene!==!0&&(V=In);let Y=De.get(E),J=w.state.lights,be=w.state.shadowsArray,ze=J.state.version,Me=se.getParameters(E,J.state,be,V,$,w.state.lightProbeGridArray),Ee=se.getProgramCacheKey(Me),Ge=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=P.get(E.envMap||Y.environment,We),Y.envMapRotation=Y.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Ze),Ge=new Map,Y.programs=Ge,Y.programVariants=new Map);let ot=Ge.get(Ee);if(ot!==void 0){if(Y.currentProgram===ot&&Y.lightsStateVersion===ze)return Xs(E,Me),ot}else Me.uniforms=se.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,$,Me),E.onBeforeCompile(Me,I),ot=se.acquireProgram(Me,Ee),Ge.set(Ee,ot),Y.uniforms=Me.uniforms;let Ve=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),Xs(E,Me),Y.needsLights=xs(E),Y.lightsStateVersion=ze,Y.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.lightProbe.value=J.state.probe,Ve.sunLights.value=J.state.sun,Ve.sunLightShadows.value=J.state.sunShadow,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.sunShadowMatrix.value=J.state.sunShadowMatrix,Ve.sunShadowCascade.value=J.state.sunShadowCascade,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=bn(w.state.lightProbeGridArray),Y.currentProgram=ot,Y.uniformsList=null,ot}function cr(E,V,$,Y,J){let be=De.get(E),ze=be.currentProgram.id+","+Y+","+J,Me=be.programVariants.get(ze);return Me===void 0?(Me=yi(E,V,$),be.programVariants.set(ze,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=Y,be.toneMapping=J),Me}function gs(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Hr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Xs(E,V){let $=De.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Li(E,V,$,Y,J){V.isScene!==!0&&(V=In),tt.resetTextureUnits();let be=V.fog,ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Me=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xt.workingColorSpace,Ee=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ge=P.get(Y.envMap||ze,Ee),We=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ot=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Jt=!!$.morphAttributes.color,Pt=Gi;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pt=I.toneMapping);let Ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=Ot!==void 0?Ot.length:0,ke=De.get(Y),yn=w.state.lights;if(rn===!0&&(Rn===!0||E!==W)){let Lt=E===W&&Y.id===k;ie.setState(Y,E,Lt)}let wt=!1,ai=!1;Y.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==yn.state.version||J.isBatchedMesh&&ke.batching===!1||!J.isBatchedMesh&&ke.batching===!0||J.isBatchedMesh&&ke.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ke.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ke.instancing===!1||!J.isInstancedMesh&&ke.instancing===!0||J.isSkinnedMesh&&ke.skinning===!1||!J.isSkinnedMesh&&ke.skinning===!0||J.isInstancedMesh&&ke.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ke.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ke.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ke.instancingMorph===!1&&J.morphTexture!==null||ke.envMap!==Ge||Y.fog===!0&&ke.fog!==be||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==We||ke.vertexTangents!==ot||ke.morphTargets!==Ve||ke.morphNormals!==ht||ke.morphColors!==Jt||ke.morphTargetsCount!==on||ke.numLightProbeGrids!==bn(w.state.lightProbeGridArray)?wt=!0:(ke.outputColorSpace!==Me||ke.toneMapping!==Pt)&&(ai=!0):(wt=!0,ke.__version=Y.version);let Et=ke.currentProgram;(wt===!0||ai===!0)&&(Et=ai===!0?cr(Y,V,J,Me,Pt):yi(Y,V,J),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Et,ke));let Ji=!1,oi=!1,wn=!1,it=Et.getUniforms(),It=ke.uniforms;if(Te.useProgram(Et.program)&&(Ji=!0,oi=!0,wn=!0),Y.id!==k&&(k=Y.id,oi=!0),Ji||W!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),it.setValue(H,"projectionMatrix",E.projectionMatrix),it.setValue(H,"viewMatrix",E.matrixWorldInverse);let $t=it.map.cameraPosition;$t!==void 0&&$t.setValue(H,Pn.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&it.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&it.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,oi=!0,wn=!0)}if(ke.needsLights&&(yn.state.sunShadowMap.length>0&&it.setValue(H,"sunShadowMap",yn.state.sunShadowMap,tt),yn.state.directionalShadowMap.length>0&&it.setValue(H,"directionalShadowMap",yn.state.directionalShadowMap,tt),yn.state.spotShadowMap.length>0&&it.setValue(H,"spotShadowMap",yn.state.spotShadowMap,tt),yn.state.pointShadowMap.length>0&&it.setValue(H,"pointShadowMap",yn.state.pointShadowMap,tt)),J.isSkinnedMesh){it.setOptional(H,J,"bindMatrix"),it.setOptional(H,J,"bindMatrixInverse");let Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),it.setValue(H,"boneTexture",Lt.boneTexture,tt))}J.isBatchedMesh&&(it.setOptional(H,J,"batchingTexture"),it.setValue(H,"batchingTexture",J._matricesTexture,tt),it.setOptional(H,J,"batchingIdTexture"),it.setValue(H,"batchingIdTexture",J._indirectTexture,tt),it.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&it.setValue(H,"batchingColorTexture",J._colorsTexture,tt));let ln=$.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&te.update(J,$,Et),(oi||ke.receiveShadow!==J.receiveShadow)&&(ke.receiveShadow=J.receiveShadow,it.setValue(H,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(It.envMapIntensity.value=V.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=Px()),oi){if(it.setValue(H,"toneMappingExposure",I.toneMappingExposure),ke.needsLights&&vs(It,wn),be&&Y.fog===!0&&de.refreshFogUniforms(It,be),de.refreshMaterialUniforms(It,Y,_e,Re,w.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Lt=S,$t=0;for(let Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(Lt.textures[$t]=Fn.texture,Lt.min[$t]=Fn.boundingBox.min,Lt.max[$t]=Fn.boundingBox.max,Lt.resolution[$t]=Fn.resolution,$t++);for(let Fn in Lt)Lt[Fn].length=$t;It.probesSH.value=Lt.textures,It.probesMin.value=Lt.min,It.probesMax.value=Lt.max,It.probesResolution.value=Lt.resolution}Hr.upload(H,gs(ke),It,tt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hr.upload(H,gs(ke),It,tt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&it.setValue(H,"center",J.center),it.setValue(H,"modelViewMatrix",J.modelViewMatrix),it.setValue(H,"normalMatrix",J.normalMatrix),it.setValue(H,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Lt=Y.uniformsGroups;for(let $t=0,Fn=Lt.length;$t<Fn;$t++){let ys=Lt[$t];He.update(ys,Et),He.bind(ys,Et)}}return Et}function vs(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function xs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,V,$){let Y=De.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),De.get(E.texture).__webglTexture=V,De.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let $=De.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,$=0){G=E,U=V,D=$;let Y=null,J=!1,be=!1;if(E){let Me=De.get(E);if(Me.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,Me.__webglFramebuffer),K.copy(E.viewport),Ce.copy(E.scissor),Xe=E.scissorTest,Te.viewport(K),Te.scissor(Ce),Te.setScissorTest(Xe),k=-1;return}else if(Me.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Me.__hasExternalTextures)tt.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(Me.__boundDepthTexture!==We){if(We!==null&&De.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}let Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let Ge=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Y=Ge[V][$]:Y=Ge[V],J=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?Y=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[$]:Y=Ge,K.copy(E.viewport),Ce.copy(E.scissor),Xe=E.scissorTest}else K.copy(Oe).multiplyScalar(_e).floor(),Ce.copy(Mt).multiplyScalar(_e).floor(),Xe=Ft;if($!==0&&(Y=O),Te.bindFramebuffer(H.FRAMEBUFFER,Y)&&Te.drawBuffers(E,Y),Te.viewport(K),Te.scissor(Ce),Te.setScissorTest(Xe),J){let Me=De.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Me.__webglTexture,$)}else if(be){let Me=V;for(let Ee=0;Ee<E.textures.length;Ee++){let Ge=De.get(E.textures[Ee]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ee,Ge.__webglTexture,$,Me)}}else if(E!==null&&$!==0){let Me=De.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,$)}k=-1};function _s(E){let V=De.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=qt.textureFormatReadable(E.format),V.__typeReadable=qt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,$,Y,J,be,ze,Me=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ee=Ee[ze],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Te.bindFramebuffer(H.FRAMEBUFFER,Ee);try{let Ge=E.textures[Me],We=Ge.format,ot=Ge.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let Ve=_s(Ge);if(Ve.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Y&&$>=0&&$<=E.height-J&&H.readPixels(V,$,Y,J,pe.convert(We),pe.convert(ot),be)}finally{let Ge=G!==null?De.get(G).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,V,$,Y,J,be,ze,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ee=Ee[ze],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(V>=0&&V<=E.width-Y&&$>=0&&$<=E.height-J){Te.bindFramebuffer(H.FRAMEBUFFER,Ee);let Ge=E.textures[Me],We=Ge.format,ot=Ge.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let Ve=_s(Ge);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ht),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(V,$,Y,J,pe.convert(We),pe.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Jt=G!==null?De.get(G).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,Jt);let Pt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Vd(H,Pt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ht),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ht),H.deleteSync(Pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,$=0){let Y=Math.pow(2,-$),J=Math.floor(E.image.width*Y),be=Math.floor(E.image.height*Y),ze=V!==null?V.x:0,Me=V!==null?V.y:0;tt.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,ze,Me,J,be),Te.unbindTexture()},this.copyTextureToTexture=function(E,V,$=null,Y=null,J=0,be=0){let ze,Me,Ee,Ge,We,ot,Ve,ht,Jt,Pt=E.isCompressedTexture?E.mipmaps[be]:E.image;if($!==null)ze=$.max.x-$.min.x,Me=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,We=$.min.y,ot=$.isBox3?$.min.z:0;else{let it=Math.pow(2,-J);ze=Math.floor(Pt.width*it),Me=Math.floor(Pt.height*it),E.isDataArrayTexture?Ee=Pt.depth:E.isData3DTexture?Ee=Math.floor(Pt.depth*it):Ee=1,Ge=0,We=0,ot=0}Y!==null?(Ve=Y.x,ht=Y.y,Jt=Y.z):(Ve=0,ht=0,Jt=0);let Ot=pe.convert(V.format),on=pe.convert(V.type),ke;V.isData3DTexture?(tt.setTexture3D(V,0),ke=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(tt.setTexture2DArray(V,0),ke=H.TEXTURE_2D_ARRAY):(tt.setTexture2D(V,0),ke=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let yn=Te.getParameter(H.UNPACK_ROW_LENGTH),wt=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),ai=Te.getParameter(H.UNPACK_SKIP_PIXELS),Et=Te.getParameter(H.UNPACK_SKIP_ROWS),Ji=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Pt.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pt.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,Ge),Te.pixelStorei(H.UNPACK_SKIP_ROWS,We),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let oi=E.isDataArrayTexture||E.isData3DTexture,wn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let it=De.get(E),It=De.get(V),ln=De.get(it.__renderTarget),Lt=De.get(It.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,ln.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let $t=0;$t<Ee;$t++)oi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(E).__webglTexture,J,ot+$t),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(V).__webglTexture,be,Jt+$t)),H.blitFramebuffer(Ge,We,Ge+ze,We+Me,Ve,ht,Ve+ze,ht+Me,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||De.has(E)){let it=De.get(E),It=De.get(V);Te.bindFramebuffer(H.READ_FRAMEBUFFER,C),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let ln=0;ln<Ee;ln++)oi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.__webglTexture,J,ot+ln):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,it.__webglTexture,J),wn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,be,Jt+ln):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,be),J!==0?H.blitFramebuffer(Ge,We,Ge+ze,We+Me,Ve,ht,Ve+ze,ht+Me,H.COLOR_BUFFER_BIT,H.NEAREST):wn?H.copyTexSubImage3D(ke,be,Ve,ht,Jt+ln,Ge,We,ze,Me):H.copyTexSubImage2D(ke,be,Ve,ht,Ge,We,ze,Me);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else wn?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(ke,be,Ve,ht,Jt,ze,Me,Ee,Ot,on,Pt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,be,Ve,ht,Jt,ze,Me,Ee,Ot,Pt.data):H.texSubImage3D(ke,be,Ve,ht,Jt,ze,Me,Ee,Ot,on,Pt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,Ve,ht,ze,Me,Ot,on,Pt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,Ve,ht,Pt.width,Pt.height,Ot,Pt.data):H.texSubImage2D(H.TEXTURE_2D,be,Ve,ht,ze,Me,Ot,on,Pt);Te.pixelStorei(H.UNPACK_ROW_LENGTH,yn),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ai),Te.pixelStorei(H.UNPACK_SKIP_ROWS,Et),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,Ji),be===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),Te.unbindTexture()},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){U=0,D=0,G=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Os=`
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
  }`;function Ix(){let e=new Float32Array(262144),t=9171,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=a=>a*a*(3-2*a);for(let a=8,o=.49;a<=512;a*=2,o*=.61){let l=Float32Array.from({length:a*a},n);for(let c=0;c<512;c++){let h=c*a/512,g=s(h%1),d=Math.floor(h)*a,f=(d+a)%(a*a);for(let x=0;x<512;x++){let y=x*a/512,m=s(y%1),u=Math.floor(y),v=(u+1)%a;e[c*512+x]+=o*((l[d+u]*(1-m)+l[d+v]*m)*(1-g)+(l[f+u]*(1-m)+l[f+v]*m)*g)}}}let r=new $s(Uint8Array.from(e,a=>Math.max(0,Math.min(255,128+(a-.61)*320))),512,512,Hi);return r.wrapS=r.wrapT=Ui,r.magFilter=hn,r.minFilter=si,r.generateMipmaps=r.needsUpdate=!0,r}var Yt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,Jn=Ix(),rr=`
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
  }`,yc=`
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
  `,Af=`
  uniform vec3 uC,uSun;
  varying vec3 vN,vV;
  void main(){
    vec3 n=normalize(vN),v=normalize(vV);
    float mu=abs(dot(n,v)), lit=smoothstep(-.18,.55,dot(n,uSun));
    float haze=exp(-abs(mu-.235)*15.)*smoothstep(.0,.18,mu);
    gl_FragColor=vec4(mix(uC,vec3(1.,.84,.6),lit*.8)*haze*(.08+.32*lit),1.);
    ${Yt}
  }`,Ef=`
  uniform vec3 uSun,uCtr,uAxis;
  uniform float uR;
  varying vec2 vL;
  varying vec3 vW;
  ${rr}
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
    ${Yt}
  }`,ih=`
  ${rr}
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
  }`,Cf=`
  uniform vec3 uCamL;
  uniform float uTime,uTwist,uHole,uFade;
  varying vec3 vP;
  ${ih}
  ${Os}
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
      ${Yt}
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
    ${Yt}
  }`;var Lx=`
  varying vec2 uvRay;
  uniform float uTime, aspect, zoom;
  uniform vec4 lens;
  uniform vec3 uAxis, sun;
  ${rr}
  ${Os}
  vec3 cloudDeck(vec3 o) {
    vec3 surf;
    ${yc}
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
    ${Yt}
  }
`,sh=[[0,"umbra",0,1,2],[3.2,"survey",8.9,7.52,1],[4.8,"rails",3.77,.36,2],[6.4,"launch",.18,2.22,-2],[7,"launch",2.4,4.34,2],[7.6,"tower",4.55,6.53,-2],[8.2,"tower",6.58,7.78,2],[8.8,"survey",8.17,9.94,-2],[9.6,"launch",10.21,14.35,1],[10.2,"sky",15.14,17.9,-2],[10.6,"sky",18.34,19.95,1],[11.2,"sky",20.02,21.97,2],[11.9,"limb",0,1,-3],[12.8,"fleet",22.7,24.85,-3],[13.8,"crane",24.32,25.18,2],[14.4,"bow",24.94,25.78,-2],[15.4,"dock",25.7,26.35,2],[16,"berth",26.5,27.38,-2],[17,"dock",27.1,28.18,2],[17.6,"rings",0,1,-2],[18.6,"skim",0,1,2],[19.2,"transit",0,1,1],[20.2,"sky",28.18,29.73,-2],[20.8,"sky",29.95,30.91,2],[21.8,"sky",31.03,31.49,-3],[22.4,"hold",31.49,31.91,5],[24,"fold",.024,.242,-2],[25.2,"fold",.258,.42,2],[26.4,"fold",.42,.5,-2],[26.8,"echo",19.6,20.61,1],[27.2,"fold",.547,.73,-2],[28.4,"fold",.735,.878,2],[29.2,"fold",.883,1,2],[29.6,"arrival",0,1,-3],[32]],Dx=[0,3.2,4.8,6.4,7,7.6,8.2,8.8,9.2,9.6,10.2,10.6,11.2,11.6,11.9,12.8,13.2,13.8,14.4,14.8,15.4,16,16.4,17,17.6,18,18.6,19.2,19.6,20.2,20.8,21.2,21.8,22.2,24,24.8,25.2,25.6,26,26.4,26.8,27.2,27.6,28,28.4,28.8,29.2,29.6],Sc=i=>Math.min(1,Math.max(0,i));function Rf(i,e){let{scene:t,camera:n,station:s,sky:r}=i,a={uTime:{value:0},aspect:{value:1},uField:{value:Jn},zoom:{value:1},lens:{value:new Kt},sun:{value:new N},uAxis:{value:new N}},o=new mt(new An(2,2),new at({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 uvRay; void main(){uvRay=position.xy;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:Lx}));o.frustumCulled=!1,o.renderOrder=-9,t.add(o);function l(){o.visible=!1,r.visible=!0,r.material.uniforms.zoom.value=1,e.uniforms.uZoom.value=1,n.zoom=1,e.group.visible=!1}function c(h,g,d){h=Math.min(31.9999,Math.max(0,h));let f=sh.findIndex(C=>C[0]>h)-1,[x,y,m,u,v]=sh[f],_=(h-x)/(sh[f+1][0]-x),S=v<0?1-(1-_)**-v:_**v,b=m+(u-m)*(.27*_+.73*S),w=0;for(let C of Dx){if(C>h)break;w=C}let p=(w===x?1:.39)*Math.exp(-16*(h-w)),M=Math.min(1,g),F=y==="fold",I=["umbra","limb","rings","skim","transit","arrival"].includes(y);l();let A=i.update(I?24:F?32:b,g,d);if(I){r.visible=s.visible=!1,o.visible=!0,a.uTime.value=h,a.aspect.value=g;let C=.28,L=.19,U=.46,D=.7,G=a.lens.value;switch(y){case"umbra":G.set(-.18+.18*b,-1.11+.64*b,.246+.104*b,3.25),U=.295+.042*b,D=1.24,C=-.13+.22*b,L=.065;break;case"limb":G.set(.12,-.22,.52+.1*b,3.3),U=.304-.019*b,D=1.26,C=-.33,L=.078;break;case"rings":G.set(.48-.26*b,.23-.15*b,.4+.14*b,3.62),U=.82,C=.33+.26*b,L=.26;break;case"skim":G.set(-.76+.24*b,.37,.59-.12*b,1.84),U=.93,C=-.45+.41*b,L=.077+.084*b;break;case"transit":G.set(-.35+.51*b,-.22+.26*b,.51+.044*b,3.67),U=.304+.106*b,D=.76,C=.19-.4*b,L=.11;break;case"arrival":G.set(-.25+.24*b,-.21+.22*b,.36+.33*b,3.1+1.07*b),U=.985,C=.42-.21*b,L=.21;break}G.z*=1+.52*(1-M),a.uAxis.value.set(Math.sin(C),Math.cos(C),L).normalize(),a.sun.value.set(Math.cos(D)*U,Math.sin(D)*U,-Math.sqrt(1-U*U)),A=y==="skim"?.14*_:.006}else F?(e.update(0,{k:1,rush:1,phase:b,exiting:!1,twist:1,flash:.31*p+.92*Sc((b-.93)/.07),aimX:0,aimY:0}),e.uniforms.uZ.value=28+b*(214+134*b),e.uniforms.uTime.value=h,A=.048+.43*Sc((b-.89)/.11)):(y==="rails"&&(n.fov=39+21*_,n.rotateZ(-.15+.16*_)),y==="tower"&&(n.fov=48+13*_,n.rotateZ(.24-.32*_)),y==="survey"&&(n.fov=46+28*_,n.rotateZ(.43-.67*_)),y==="crane"&&(s.rotation.z+=.34,n.fov=39,s.position.y-=13*_),y==="bow"&&(s.rotation.z-=.27,n.fov=45+8*_),y==="berth"&&(s.rotation.z-=.54+.33*_,n.fov=78-14*_),y==="hold"&&(A=.008+.34*_**6));let R=1+.073*p;a.zoom.value=r.material.uniforms.zoom.value=n.zoom=R,e.uniforms.uZoom.value=R*(1+.09*Math.sin(_*3.14)),n.updateProjectionMatrix(),n.updateMatrixWorld();let O=h<12.8?.89*Sc((h-12.19)/.52):Sc((h-31.48)/.52);return{blur:A+.31*p,fade:O}}return{reset:l,update:c}}function Nx(i){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");function n(a,o,l,c,h){t.fillStyle="rgb("+h+","+h+","+h+")",t.fillRect(a,o,l,c)}function s(a,o,l,c,h){if(h&&Math.max(l,c)>48&&(h>4||i()<.77)){let f=.27+i()*.45;if(l>c){let x=Math.round(l*f);s(a,o,x,c,h-1),s(a+x,o,l-x,c,h-1)}else{let x=Math.round(c*f);s(a,o,l,x,h-1),s(a,o+x,l,c-x,h-1)}return}let g=99+Math.floor(i()*103);n(a,o,l,c,38),n(a+2,o+2,l-2,c-2,222),n(a+3,o+3,l-3,c-3,g);let d=i();if(d<.18&&l>25)for(let f=8;f<c-7;f+=5)n(a+7,o+f,l-14,3,43);else if(d<.5){n(a+6,o+5,l*.39,4,62);for(let f=9;f<c-4;f+=6)n(a+7,o+f,2+i()*(l*.37),1,75)}for(let f of[5,l-4])for(let x of[5,c-4])n(a+f,o+x,2,2,65)}s(0,0,1024,1024,10);let r=new Vi(e);return r.wrapS=r.wrapT=Ui,r.anisotropy=4,r}function Ux(){let i=document.createElement("canvas");i.width=2048,i.height=1024;let e=i.getContext("2d");for(let n=0;n<8;n++){e.save(),e.translate(0,n>=4?512:0);let s=n%4*512;e.fillStyle=n>=4?"#d3cbb7":"#a54c21",e.fillRect(s,0,512,512),e.fillStyle=n>=4?"#141719":"#f3e6cd",e.font="bold 46px Arial",e.fillText("ORBITAL  /  DOCK",s+36,82),e.fillRect(s+38,112,436,6),e.font="900 269px Arial",e.fillText(String(n+1).padStart(2,"0"),s+23,349),e.font="bold 22px Arial",e.fillText("MAGNETIC CLAMP   //   KEEP CLEAR",s+39,402);for(let r=0;r<11;r++){let a=s+55+39*r;e.beginPath(),e.moveTo(a,434),e.lineTo(a+22,434),e.lineTo(a+3,475),e.lineTo(a-19,475),e.fill()}e.restore()}let t=new Vi(i);return t.anisotropy=8,t}function Fx(i,e){let t=e?64:128,n=320/t,s=new Uint8Array(t*t*t),r=new yt,a=new N,o=c=>Math.min(t-1,Math.max(0,Math.floor(t*.5+c/n)));for(let[c,h]of i){let g=c instanceof ni,d=c instanceof Vn;for(let[f,x]of h){if(x.r>1||x.b>1||x.g>1)continue;let y=f.elements,m=w=>(Math.abs(y[w])+Math.abs(y[w+4])+Math.abs(y[w+8]))*.5,u=m(0),v=m(1),_=m(2);if(Math.min(u,v,_)<.28)continue;r.copy(f).invert();let S=[o(y[12]-u),o(y[13]-v),o(y[14]-_)],b=[o(y[12]+u),o(y[13]+v),o(y[14]+_)];for(let w=S[2];w<=b[2];w++)for(let p=S[1];p<=b[1];p++)for(let M=S[0];M<=b[0];M++)if(a.set(M+.5,p+.5,w+.5).multiplyScalar(n).addScalar(-160).applyMatrix4(r),!(Math.abs(a.y)>.5)){if(g){if(Math.max(Math.abs(a.x),Math.abs(a.z))>.5)continue}else if((d?a.lengthSq():a.x**2+a.z**2)>.25)continue;s[M+t*(p+t*w)]=255}}}let l=new Es(s,t,t,t);return l.format=Hi,l.generateMipmaps=!0,l.minFilter=si,l.magFilter=hn,l.needsUpdate=!0,l}var Ox=`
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
  }`,Bx=`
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
    ${Yt}
  }`;function zx(i,e,t,n){let s=t?1024:2048,r=new sn(s,s);r.depthTexture=new Ei(s,s),r.depthTexture.minFilter=r.depthTexture.magFilter=pn;let a=new as(-199,199,199,-199,1,640);a.position.copy(n.sun.value).multiplyScalar(311),a.lookAt(0,0,0),a.updateMatrixWorld();let o=new Oi;o.add(e);let l=new Ai({side:gn});o.overrideMaterial=l;let c=i.getRenderTarget();return i.setRenderTarget(r),i.render(o,a),i.setRenderTarget(c),o.remove(e),l.dispose(),n.shadowProjection.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n.depthMap.value=r.depthTexture,n.texel.value=1/s,r}var Nt=3752269,$n=1514790,Tt=11119792,Mc=14144713,mi=12288317,qi=12274467,gt=6779259,hs=[1.68,2.21,3.08],to=[1.61,.94,.38],Xr=[2.31,.17,.054],kx=new N(0,1,0),rh=Math.PI*2;function Vx(i,e){let t=new un,n=47746,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r={labels:{value:Ux()},plating:{value:Nx(s)},depthMap:{value:null},noiseMap:{value:Jn},texel:{value:0},shadowProjection:{value:new yt},sun:{value:new N(.63,.62,-.33).normalize()}},a=new at({uniforms:r,vertexShader:Ox,fragmentShader:Bx}),o=new ni,l=new Rs(.5,.5,1,10),c=new Rs(.5,.5,1,36),h=new Vn(.5,22,12),g=new en,d=new Map,f=[],x=[],y=[];function m(A,R,O,C,L,U,D,G,k){g.position.set(R,O,C),g.scale.set(L,U,D),k!=null&&k.isQuaternion?g.quaternion.copy(k):g.rotation.set(...k||[0,0,0]),g.updateMatrix(),d.has(A)||d.set(A,[]),d.get(A).push([g.matrix.clone(),Array.isArray(G)?new Ae(...G):new Ae(G)])}let u=(A,R,O,C,L,U,D=gt,G)=>m(o,A,R,O,C,L,U,D,G),v=(A,R,O,C,L,U=gt,D)=>m(C>3?c:l,A,R,O,C,L,C,U,D);function _(A,R,O,C=gt,L=!1){let U=new N(...A),D=new N(...R).sub(U);U.addScaledVector(D,.5),m(L?l:o,U.x,U.y,U.z,O,D.length(),O,C,g.quaternion.setFromUnitVectors(kx,D.normalize()))}function S(A,R,O,C,L=hs){u(A,R,O,C*.55,C*.31,C*.55,L),f.push(A,R,O),x.push(...L),y.push(C*.63)}function b(A,R,O,C,L,U){let D=C>8?28:16,G=rh/D,k=C*G;v(A,R,O,2*C,L,Nt);for(let W of[-1,1]){let K=R+W*.5*L;m(h,A,K,O,1.96*C,.88*C,1.96*C,Tt),v(A,K,O,C*2.14,1.28,$n),v(A,K+W*.82,O,C*2.08,.36,Tt),v(A,K+W*C*.31,O,C*1.51,1.25,Nt),v(A,K+W*C*.4,O,C*1.24,.92,mi)}for(let W=0;W<D;W++){let K=W*G,Ce=Math.sin(K),Xe=Math.cos(K),Q=[0,K,0],ye=(Re,_e,Ke,jt,Oe,Mt)=>u(A+Ce*Re,R+_e,O+Xe*Re,Ke,jt,Oe,Mt,Q),ve=W%7===2?qi:s()>.42?Mc:gt;ye(C+.16,0,k*.89,L*.86,.5,ve);for(let Re of[-1,1])ye(C+.45,L*.29*Re,k*.77,L*.23,.58,s()>.48?Tt:Nt),ye(C+.96,L*.38*Re,k*.68,.23,.18,$n);if(W%4===1){v(A+Ce*(C+.93),R,O+Xe*(C+.93),k*.57,L*.71,w(U));for(let Re=-2;Re<=2;Re++)ye(C+1.1,Re*L*.153,k*.82,.31,1.43,gt)}else{ye(C+.49,.4,k*.92,2.2,.72,$n);for(let Re=-1;Re<=1;Re++){let _e=K+Re*G*.26;u(A+Math.sin(_e)*(C+.91),R+.47,O+Math.cos(_e)*(C+.91),k*.167,.49,.24,s()>.46?U%2?to:hs:Nt,[0,_e,0])}}W%6===0&&S(A+Ce*(C+1.5),R-1.12,O+Xe*(C+1.5),.32,to)}}function w(A){return A%2?mi:gt}function p(A,R,O,C,L,U){let D=Math.ceil(C/6.5);for(let G of[-1,1])for(let k of[-1,1]){let W=R+G*U/2,K=O+k*L/2;u(A,W,K,C,.58,.72,Tt),u(A,W-G*.72,K,C,.22,.32,k<0?qi:Nt);for(let Ce=0;Ce<D;Ce++){let Xe=A-C/2+Ce*C/D,Q=Xe+C/D;_([Xe,W,K],[Q,R-G*U/2,K],.34,gt),_([Xe,W,K],[Q,W,O-k*L/2],.26,gt),k>0&&u(Xe,W,O,.45,.72,L+.4,w(Ce))}}for(let G of[-1,0,1])v(A,R+G*U*.2,O,1.22,C,G===1?mi:Nt,[0,0,Math.PI/2])}for(let A=-3;A<=3;A++){b(38,A*34,0,A===0?12.6:10.4,27.1,A);let R=A*34;u(52,R,-4,11,33.9,15,Nt);for(let O=0;O<9;O++){let C=27+O*2.94;u(C,R,-14,2.1,34,3,O%3?gt:Tt),A%2&&u(C,R,14,2,17+s()*13,5,Nt)}for(let O=-3;O<=3;O++)u(55,R+O*4.6,3,12,3.2,4.2,O%2?Nt:Tt);if(A!==0){u(-37,R,-16,10,34.2,13,$n),b(-37,R,-8,A%2?5.8:4.4,23,A);for(let C=-2;C<=2;C++)v(-37+C*2.4,R,-21,1.26,34.1,C%2?gt:mi),u(-37+5.2,R+C*6,-16,2.8,4.8,9,Tt)}}v(-37,0,-14,8.3,59,Nt);for(let A=-6;A<=6;A++)v(-37,3*A,-14,9.8,1.3,A%3?Tt:mi),u(-32,3*A,-14,2,2.6,5,gt);for(let A of[-1,1]){p(3,30*A,-6,78,12,8),p(4,82*A,-9,81,8,5);for(let R=0;R<15;R++){let O=-32+R*5;R%3!==1&&u(O,A*30,1,4.71,6.35,2.2,s()>.34?Tt:Nt),u(O,A*25.6,-.7,4.95,1.09,5,$n),R%4===0&&S(O,A*25,1.6,.51,A<0?to:hs)}_([-31,32*A,-9],[25,79*A,-7],1.78,gt),_([28,34*A,-9],[-31,78*A,-7],1.32,Nt)}for(let A of[-1,1]){let R=A>0?23:-29,O=A>0?10:-15,C=A>0?1:-5;u(R+A*8,C,O,12,16,110,Nt);for(let L=-3;L<=3;L++)v(R+A*(1.4+Math.abs(L)*.32),C+L*2.74,O,1.27,108,L%2?gt:mi,[Math.PI/2,0,0]);for(let L=-8;L<=8;L++){let U=O+L*6;u(R+A*5.6,C,U,10,19.2,1.44,gt);for(let G of[-1,1]){let k=C+G*7.1,W=Math.floor(s()*4);if(u(R,k,U,3.3,4.81,5.7,W===3?qi:Nt),u(R-A*1.8,k,U,1.35,3.92,4.9,Nt),W===0)for(let K=-3;K<=3;K++)u(R-A*2.45,k+K*.52,U,.36,.27,4.2,gt);else if(W===1)for(let K=-1;K<=1;K++){v(R-A*2.61,k,U+1.31*K,.96,3.68,K?gt:mi);for(let Ce of[-1,1])v(R-A*2.61,k+Ce*1.1,U+1.31*K,1.16,.32,Tt)}else if(W===2)u(R-A*2.43,k,U,1,3.61,4.73,Mc),u(R-A*3.05,k+1.14,U,.3,.26,4.02,$n),u(R-A*3.05,k+.55,U,.3,.26,3.67,qi);else for(let K of[-1,1])_([R-A*2.9,k+K*1.9,U-2.6],[R-A*2.9,k-K*1.9,U+2.6],.41,Tt);_([R,k,U],[R-A*3.9,k+G*4.9,U+3],.48,Mc),u(R-A*3.8,k+G*5.2,U,.62,.74,6.1,Tt);for(let K=0;K<4;K++)u(R-A*3,k+G*(3.33+K*.47),U,.18,.19,6.1,K===0?mi:Nt);L%3===0&&S(R-A*3.8,k+G*4.61,U,.34,G===1?hs:to)}u(R-A*1.3,C,U,2,6.8,5.29,$n);let D=(L+7)%5===0;if(D)u(R-A*3.28,C,U,.37,5.91,5.91,Nt),u(R-A*3.51,C,U,2.77,2.77,.15,[(A>0?0:4)+(L+7)/5,8,0],[0,-A*Math.PI/2,0]),u(R-A*3.97,C+3,U,1.33,.3,4.5,gt),u(R-A*4.11,C+2.8,U,.14,.12,3.4,hs);else{for(let G=-3;G<=3;G++){let k=U+G*.72;u(R-A*2.48,C-1.14,k,.4+1.42*s(),1.2+2.38*s(),.46,s()>.87?mi:Nt),L%3===0&&u(R-A*2.56,C+1.59,k,.22,.44,.48,s()>.5?to:gt)}for(let G=0;G<4;G++){let k=R-A*(3.13+G*.24),W=C+1.16+.4*G;_([k,W,U-3],[k,W,U+1.7],.26,G===1?qi:gt,!0),_([k,W,U+1.7],[R,W,U+3],.26,Tt,!0)}}!D&&L%4===0&&(u(R-A*3.1,C,U,1.6,10,1.26,gt),S(R-A*4.2,C+3.5,U,.37,Xr))}for(let L=-2;L<=2;L++){let U=O+21*L,D=C+(L%2?1:-1)*(8+4*s()),G=R-A*(6+5*s());for(let k of[-1,1]){let W=U+k*1.19;_([R,D,W],[G,D,W],.65,qi),_([R,D+4.8,W],[G,D,W],.32,Tt,!0),_([R,D-4.8,W],[G,D,W],.41,Nt),_([R,D+.93,W],[G,D+.93,W],.11,Mc);for(let K=0;K<7;K++)u(R+(G-R)*K/6,D+.45,W,.11,1.26,.11,gt)}v(G,D,U,2.12,3.52,Nt,[Math.PI/2,0,0]),S(G,D,U+1.92,.24,hs)}for(let L of[-1,1]){let U=O+L*52;v(R+A*6,C,U,14.7,10,gt,[Math.PI/2,0,0]);for(let D=0;D<5;D++)v(R+A*6,C,U+L*(5+D*.63),14-D*1.6,.67,D%2?$n:Tt,[Math.PI/2,0,0]);for(let D=0;D<24;D++){let G=D*rh/24,k=R+A*6+Math.sin(G)*2.54,W=C+Math.cos(G)*2.54;u(k,W,U+L*8.09,.48,1.3,.48,D%3?gt:$n,[0,0,-G]),u(k,W,U+L*8.42,.12,.43,.14,D%3?$n:Tt,[0,0,-G])}u(R+A*6,C,U+L*8.07,1.62,1.62,.2,[(A>0?0:4)+(L>0?3:0),8,0]);for(let D=0;D<12;D++){let G=D*rh/12,k=R+A*6+Math.sin(G)*5.6,W=C+Math.cos(G)*5.6;u(k,W,U+L*6.4,1.55,.81,1.7,w(D),[0,0,-G]),D%3===0&&S(k,W,U+L*7.6,.36,hs)}for(let D of[-1,1])_([R+A*5,C+D*6,U],[R+A*8,C+D*43,0],2.34,gt),_([R+A*5,C+D*9,U],[R+A*8,C+D*48,0],1.34,Tt)}}p(-62,19,-17,59,4.5,5),_([-40,42,-17],[-87,19,-17],.87,Tt),_([-41,-12,-17],[-88,19,-17],1.06,gt);for(let A=0;A<5;A++){let R=-49-A*9;u(R,13,-17,8.2,6.2,6.8,A%2?Tt:qi);for(let O=-2;O<=2;O++)u(R+O*1.5,13,-13.41,.24,5.7,.42,Nt)}b(-82,30,-17,5.8,19,3);for(let A=0;A<5;A++){let R=-78-A*2;v(R,45,-17,.41,20+6*s(),Tt),S(R,55,-17,.27,Xr)}for(let[A,R,O,C,L]of[[62,62,-4,1,8],[62,89,-4,1,8],[-43,-71,-16,-1,6],[-43,-41,-16,-1,6],[59,-57,2,1,5]]){p(A+C*(L*5-3),R,O,L*10+4,4.3,3.5);for(let U=0;U<L;U++){let D=A+C*U*10;for(let G of[-1,1]){u(D,R+G*7.42,O,9.55,10.82,.78,2372689),u(D-4.65,R+G*7.45,O,.17,11.1,1.27,gt);for(let k=-2;k<=2;k++)u(D,R+G*7.4+k*2.17,O+.46,9.6,.09,.16,Tt)}U===L-1&&S(D+C*5.1,R,O,.84,Xr)}}for(let A of[-1,1]){for(let L=-1;L<=1;L++){let U=53+L*5.4,D=A*18;v(U,D,16,4.96,27,mi);for(let G of[-1,1])m(h,U,D+13.5*G,16,4.92,5.87,4.92,Tt),v(U,D+8.97*G,16,5.33,1.33,$n)}for(let L=0;L<17;L++){let U=38+s()*18-9,D=s()*16-8,G=6+s()**2*45;v(U,A*(114+G*.5),D,.36,G,gt),v(U,A*(114+G*.31),D,.86,G*.62,Tt),L%3===0&&S(U,A*(114+G),D,.57,Xr)}let R=[-36,A*62,1],O=[-61,A*53,36],C=[-47,A*35,65];_(R,O,3.42,qi),_(O,C,2.61,Tt);for(let L of[R,O,C])v(...L,7.1,5.6,Nt,[0,0,Math.PI/2]),S(L[0],L[1],L[2]+3.57,.51,Xr)}for(let A of[-1,1]){let R=A>0?23:-29,O=A>0?1:-5,C=A>0?10:-15;for(let L of[-1,1]){let U=O+L*5;for(let D=0;D<6;D++){let G=R-A*(3.3+.22*D),k=U+L*(D%3)*.18;u(G,k,C,.16,.14,102,D===3?mi:Nt),u(G,k+.071,C,.09,.052,102,D===2?qi:Tt)}for(let D=-17;D<=17;D++){let G=C+2.92*D,k=R-A*4.41;u(k,U,G,1.32,.82,.18,gt),u(k,U+L*1.13,G,.12,2.26,.12,Tt),D%3===0&&u(k,U+L*.9,G,.24,.17,.21,$n)}for(let D of[.57,1.86])u(R-A*4.41,U+L*D,C,.09,.09,100,gt)}for(let L=0;L<13;L++){let U=C+(L-6)*7.52,D=O+(L%4<2?1:-1)*(10+s()*2.6),G=R-A*2;u(G,D,U,4.3,3.27,6.81,Nt);for(let k=0;k<14;k++){let W=.21+s()*1.84,K=.21+s(),Ce=G-A*2.03,Xe=D+(s()-.5)*2.62,Q=U+(s()-.5)*5.5;u(Ce,Xe,Q,W,K,.61+s()*1.19,[gt,Tt,Nt,$n][k%4]),k%4===0&&u(Ce-A*(W*.5),Xe,Q,.05,K*.23,.31,k===4?hs:$n)}if(L%2){let k=D+(D>O?3.7:-3.7);v(G,k,U,3.1,6.08,Tt,[Math.PI/2,0,0]);for(let W of[-1,1])m(h,G,k,U+W*3,3,3,2,gt),v(G,k,U+W*2.17,3.35,.38,Nt,[Math.PI/2,0,0]),u(G,D+(k-D)*.5,U+W*1.7,2.87,2.16,.49,w(W))}}for(let L=-4;L<=4;L++){let U=C+L*11.6,D=O+(L%2?3.86:-4.22);for(let G=0;G<6;G++){let k=R-A*(4.42+.12*G),W=1.3+.25*G;_([R,D,U-W],[k,D,U-W],.098,gt,!0),_([k,D,U-W],[k,D,U+W],.098,G===2?qi:Tt,!0),_([k,D,U+W],[R,D,U+W],.098,gt,!0)}}}for(let[A,R,O]of[[19,28,60],[-25,-44,54],[45,-21,113]]){p(2,A,R,O,6,3.25);for(let C of[-1,1]){let L=C*(O*.5-4);_([L,A,R],[C*32,A*1.5,-9],1.52,gt),_([L,A+2,R],[C*32,A*1.5+2,-9],.76,Tt);for(let U=0;U<6;U++)u(2,A+2.4,R+(U-3)*.31,O,.12,.17,U%3?gt:mi)}for(let C=0;C<O/3-1;C++){let L=4-O/2+C*3,U=1.63+3.14*s();u(L,A+U*.5,R,2.92,U,5.61,C%4===0?gt:Nt);for(let D=0;D<7;D++){let G=.37+1.42*s();u(L+(s()-.5)*1.79,A+U*.41,R+2.9,.21+1.27*s(),G,.17+s(),D%2?Tt:Nt)}C%3===0&&(u(L,A-2,R+2.6,1.44,.58,.85,Nt),S(L,A-2.21,R+3.11,.23,hs))}}p(94,-11,-14,92,5,6),_([51,36,-12],[113,-11,-14],1.15,gt);for(let A=0;A<13;A++){let R=62+A*5.86,O=6+Math.pow(s(),3)*25;u(R,-10,-13,3.34,O,5.71,Nt),u(R,-8+O*.32,-10,2.93,2.61,2.26,Tt),v(R,-5+O*.5,-14,.62,12.2+O,gt),A%3===0&&S(R,1.1+O,-14,.37,Xr)}for(let[A,R,O]of[[79,-24,-14],[-68,26,-17],[45,100,9],[-33,-35,4]]){u(A,R,O,11,5,6.4,Nt);for(let C=0;C<7;C++){let L=3+12*s();v(A+C*1.41-4,R+L*.5,O,.46,L,gt),v(A+C*1.41-4,R+L*.77,O,.7,.6,Tt)}}r.shield={value:Fx(d,e)};for(let[A,R]of d){let O=new ki(A,a,R.length);R.forEach(([C,L],U)=>{O.setMatrixAt(U,C),O.setColorAt(U,L)}),t.add(O)}let M=zx(i,t,e,r),F=new Dt;F.setAttribute("position",new St(f,3)),F.setAttribute("rgb",new St(x,3)),F.setAttribute("size",new St(y,1));let I=new at({depthWrite:!1,transparent:!0,blending:Ht,vertexShader:`attribute float size;attribute vec3 rgb;varying vec3 hue;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float r=size*length(modelMatrix[0].xyz);
        p.z+=r*.89;
        float scale=r/max(.1,-p.z);
        gl_PointSize=clamp(11300.*scale,4.,158.);
        hue=rgb*min(1.,scale*1230.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec3 hue;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float halo=.38*exp(-length(p)*16.)+.22*exp(-abs(p.y)*97.-abs(p.x)*6.);
        gl_FragColor=vec4(hue*halo,1.);
        ${Yt}
      }`});return t.add(new fi(F,I)),t.children.forEach(A=>{A.userData.dockPart=!0}),{root:t,map:M}}var no;function bc(i,e){return no!=null||(no=Vx(i,e)),no.root.clone()}var ah=`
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
`,Pf=`
  uniform sampler2D uField;
  uniform float uTime,aspect;
  varying vec2 coord;
  ${Os}
  ${ah}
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
    ${Yt}
  }`;var Tc=32,oh=`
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
  }`,Gx=`
  varying vec3 w,norm,albedo,part;
  void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    w=p.xyz;
    mat3 m=mat3(modelMatrix*instanceMatrix);
    norm=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
    albedo=instanceColor;
    part=position;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,Hx=`${oh}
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
    if(max(albedo.r,albedo.b)>1.) col=albedo;
    col=fog(col,w);
    gl_FragColor=vec4(col,1.);
    ${Yt}
  }`,Yi=[2.2,3.4,5.4],qr=[6,1.87,.37],wc=[7,.23,.03],nn=6845570,Zi=10792113,tn=3423047,ar=1910065,or=11096873,Wx=new N(0,1,0);function Xx(i,e){let t=new Map,n=[],s=new en,r=new at({uniforms:e,vertexShader:Gx,fragmentShader:Hx,side:gn}),a=new ni,o=new Rs(.5,.5,1,24);function l(x,y,m,u,v){s.position.fromArray(y),s.scale.fromArray(m),v!=null&&v.isQuaternion?s.quaternion.copy(v):s.rotation.set(...v||[0,0,0]),s.updateMatrix(),t.has(x)||t.set(x,[]);let _=Array.isArray(u)?new Ae(...u):new Ae(u);t.get(x).push([s.matrix.clone(),_])}let c=(x,y,m,u,v,_,S=nn,b)=>l(a,[x,y,m],[u,v,_],S,b),h=(x,y,m,u,v,_=nn,S)=>l(o,[x,y,m],[u,v,u],_,S);function g(x,y,m,u=nn){let v=new N(...x),_=new N(...y).sub(v),S=v.addScaledVector(_,.5);l(a,S.toArray(),[m,_.length(),m],u,s.quaternion.setFromUnitVectors(Wx,_.normalize()))}function d(x,y,m,u,v=qr){c(x,y,m,u,u*.68,u,v),n.push(x,y,m,u,...v)}function f(){for(let[y,m]of t){let u=new ki(y,r,m.length);m.forEach(([v,_],S)=>{u.setMatrixAt(S,v),u.setColorAt(S,_)}),i.add(u)}let x=new Dt;for(let[y,m,u]of[["position",0,3],["radius",3,1],["hue",4,3]])x.setAttribute(y,new St(n.filter((v,_)=>_%7>=m&&_%7<m+u),u));i.add(new fi(x,new at({uniforms:e,transparent:!0,blending:Ht,depthWrite:!1,vertexShader:`attribute float radius;attribute vec3 hue;varying vec3 c;uniform float pixels;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          p.z+=radius*.88;
          gl_Position=projectionMatrix*p;
          float k=pixels*radius/max(.01,-p.z);
          gl_PointSize=clamp(18.*k,4.,190.);
          c=hue*min(1.,k*2.)*exp(p.z*.0023);
        }`,fragmentShader:`varying vec3 c;
        void main(){vec2 uv=gl_PointCoord-.5;float r=length(uv);
          gl_FragColor=vec4(c*(.32*exp(-14.*r)+.12*exp(-abs(uv.y)*95.-abs(uv.x)*7.)),1.);
          ${Yt}
        }`})))}return{block:c,tube:h,beam:g,lamp:d,finish:f,add:l}}function qx(i,e,t,n){let{block:s,tube:r,beam:a,lamp:o,finish:l,add:c}=Xx(i,e),h=document.createElement("canvas");h.width=h.height=n?768:1536;let g=h.getContext("2d");g.scale(h.width/1536,h.width/1536),g.translate(768,768),g.fillStyle="#fff",g.fillRect(-768,-768,1536,1536),g.fillStyle="#0005";let d=(u,v,_,S,b)=>{for(let w=0;w<7;w++)g.fillRect(u-_/2+w*b*.085-2,v-S/2+w*b*.063-2,_+4,S+4)},f=new Vi(h);f.flipY=!1,e.shadow={value:f},s(0,-2,105,3400,3,3400,nn),s(0,-.35,120,15,.65,650,tn);for(let u of[-1,1]){for(let v of[1.55,2.2,4.8,5.7])s(u*v,.05,120,.32,.33,650,ar),s(u*v,.24,120,.18,.09,650,Zi);for(let v=-9;v<24;v++){let _=v*16;for(let b=0;b<8;b++)s(u*2.3,.035,_+b*2,2.62,.14,.45,nn);s(u*5.8,.64,_,1.5,1.58,15.9,nn),s(u*5.65,1.5,_,1.9,.23,15.94,Zi),s(u*4.96,.8,_,.32,.58,1.1,tn),o(u*4.72,.85,_,.36),s(u*5,1.35,_+4,.08,.08,3,Yi);for(let b=0;b<4;b++)s(u*5.4,2,_+4*b,.085,1,.085,or);if(s(u*5.4,2.5,_,.08,.1,16,or),v%4===0)continue;let S=7+10*t();s(u*14,S*.5,_,10,S,15.7,tn),d(u*14,_,10,16,S);for(let b of[-1,1]){let w=_+b*8;s(u*13.6,3.34,w,6.6,6.66,.45,ar);for(let p=0;p<12;p++)s(u*13.6,.24+.5*p,w+b*.31,5.83,.44,.35,tn);s(u*13.6,6.35,w+b*.35,4.2,.081,.2,Yi);for(let p=0;p<3;p++){let M=u*(9.4+p*.48);r(M,S/2,w+b*.24,.32,S+.85,p===0?or:Zi);for(let F=0;F<4;F++)r(M,F*S/4+.1,w+b*.24,.39,.21,ar)}for(let p=0;p<4;p++)s(u*(11.5+p*1.44),S*.81,w+b*.16,1.29,.64,.29,p===2?qr:tn)}for(let b=0;b<5;b++){let w=S*(b+.5)/5;if(s(u*8.96,w,_,.58,S*.155,15.8,b===3?ar:nn),s(u*8.55,w+.1,_,.45,.23,16,Zi),b===3)for(let p=-3;p<=3;p++)s(u*8.59,w-.44,_+2*p,.2,.49,1.5,t()>.48?Yi:tn)}for(let b=-1;b<=1;b++){s(u*8.41,S/2,_+6*b,.88,S+.82,.76,tn),a([u*8.32,2,_+b*6],[u*6.3,6,_+b*6],.46,nn);let w=u*(11+t()*7);r(w,S+1,_+5*b,2.4,3.5,nn),r(w,S+2.66,_+5*b,2.68,.28,tn),r(w,S+2.85,_+5*b,1.96,.14,ar),s(u*14,S+.39,_+b*5,9,.36,.38,tn)}v%3===0&&o(u*8.44,S+1,_,.37,wc)}}for(let u of[-24,37,102,175]){for(let v of[7.4,10.1])s(0,v,u,26,.73,1.5,tn);for(let v=-10;v<10;v+=2)a([v,7.4,u],[v+2,10.1,u],.34,Zi);for(let v of[-6,-3,3,6])o(v,7,u+.68,.43,Yi);s(0,9,u+1,4.2,2.5,.45,or),s(0,9,u+1.25,3.5,.28,.15,qr)}for(let u=0;u<(n?460:830);u++){let v=(t()>.5?1:-1)*(34+Math.floor(t()*24)*32),_=Math.floor(t()*47)*32-660;if(Math.abs(v)<77&&_>240&&_<470)continue;let S=4+Math.pow(t(),3)*74,b=11+t()*17;d(v,_,b,23,S),s(v,S/2-1,_,b,S,23,t()>.6?nn:tn),s(v,S,_,b+1.3,2,24,Zi),s(v,S+2,_,b*.68,3,14,tn),u%3===0&&r(v,S+5,_,6,10,nn),u%2===0&&o(v,S+3,_+9,.94,u%4?Yi:qr);for(let w=1;w<4;w++){let p=t()>.53?[1.81,.61,.17]:nn;s(v,S*w/4,_+11.6,b*.69,.49,.6,p),s(v-b*.48,S*w/4,_,1.72,1.25,24,nn),u%3===0&&s(v+b*.48,S*w/4,_,1.65,.66,18,p)}u%3===0&&(s(v-6,S*.67,_+7,5,S*.81,6,nn),s(v+4,S*.55,_-11,8,S*.93,4,tn),s(v,S*.4,_-13,b*.65,.45,1,Yi))}for(let u=-8;u<=8;u++)for(let v of[-1,1]){let _=u*64+16;for(let S=0;S<3;S++)s(v*282,1.25,_+S*1.84,518,1.46,1.39,S===2?nn:tn);for(let S=0;S<17;S++){let b=v*(24+S*32);s(b,1,_+1.7,2,3,6,tn),S%2===0&&(s(b,4,_,.42,9,.42,nn),o(b,8.5,_,.76,(S+u)%3?qr:Yi))}}for(let u of[-1,1])for(let v=1;v<6;v++){let _=u*(17+64*v);s(_,3,0,1.27,2.4,1024,tn);for(let S=-12;S<=12;S++){let b=S*36;s(_,1.6,b,2.9,5.5,2.9,nn),S%3===0&&o(_,5,b,.91,Yi)}}let x=new Vn(.5,36,12,0,Math.PI*2,Math.PI-.98,.98);function y(u,v,_){d(u,v,_,_,_),r(u,_*.36,v,_*.87,_*.86,tn);for(let F=0;F<6;F++)r(u,_*(.15+F*.1),v,_*.94,_*.036,F===4?or:Zi);let S=new N(u,1.72*_,v),b=[.31,0,u>0?.59:-.56];c(x,S.toArray(),[2.36*_,1.43*_,2.36*_],Zi,b);let w=new en().rotation.set(...b),p=(F,I,A)=>new N(F*_,I*_,A*_).applyEuler(w).add(S).toArray();function M(F){return p(.98*Math.cos(F),-.397,.98*Math.sin(F))}for(let F=0;F<32;F++){let I=Math.PI*F/16;a(M(I),M(I+Math.PI/16),_*.038,tn),a(M(I),p(0,-.74,0),_*.021,nn),F%8===0&&a(M(I),p(0,.25,0),_*.024,ar)}a(p(0,.16,0),p(0,.32,0),_*.12,tn),o(...p(0,.34,0),_*.055,wc),a([u,_*.7,v],p(0,-.71,0),_*.39,nn)}y(-52,196,38),y(-95,330,43),y(105,104,56);for(let u=0;u<7;u++)y((u%2?1:-1)*(185+t()*200),u*120-450,46+t()*37);function m(u,v,_){d(u,v,22,22,_);let S=Math.floor(_/11),b=_/S;for(let w=0;w<S;w++){let p=w*b,M=6+5*(1-p/_);s(u,p,v,M*2+2,1.2,M*2+2,w%4?tn:or),s(u,p+b/2,v,M*1.26,b,M*1.28,ar);for(let F of[-1,1]){for(let I of[-1,1])s(u+F*M,p+b/2,v+I*M,1.9,b+1,1.9,Zi),a([u+F*M,p,v+I*M],[u-F*M,p+b,v+I*M],.74,nn),a([u+F*M,p,v+I*M],[u+F*M,p+b,v-I*M],.71,nn),w%3===0&&o(u+F*M,p+1,v+I*M,.66,qr);for(let I=-2;I<=2;I++)s(u+F*(M+.7),p+b/2,v+I*1.32,.91,b,1,I%2?tn:nn),I||s(u+F*(M+1.23),p+b/2,v,.1,b*.65,.3,Yi)}}r(u,_,v,25,8,nn);for(let w=0;w<20;w++){let p=w*Math.PI/10;s(u+12.45*Math.sin(p),_,v+12.45*Math.cos(p),3.4,1.55,.47,w%4?Yi:tn,[0,p,0])}for(let w of[-4,2,5])r(u,_+w,v,28,1.14,tn);for(let w of[-1,1]){a([u,_-21,v],[u+w*24,_-9,v],1.9,nn),s(u+w*22,_-9,v,8,2.4,5,Zi),o(u+w*24,_-7,v,1,wc);for(let p=-1;p<=1;p++){let M=20+20*t();r(u+w*6,_+M/2,v+p*4,.48,M,or),o(u+w*6,_+M,v+p*4,.74,wc)}for(let p=0;p<3;p++)a([u,_-28,v+p*5],[u+w*104,0,v+20+p*5],.41,tn)}}m(76,313,214),m(-114,-146,177),m(214,-276,284),m(-273,157,156),l()}function Yx(i,e,t,n){let s=new An(6400,6400,t?160:320,t?160:320);s.rotateX(-Math.PI/2);let r=s.attributes.position,a=Float32Array.from({length:65536},n),o=(c,h)=>a[(c&255)+((h&255)<<8)];function l(c,h){let g=Math.floor(c),d=Math.floor(h),f=c-g,x=h-d;return(o(g,d)*(1-f)+o(g+1,d)*f)*(1-x)+(o(g,d+1)*(1-f)+o(g+1,d+1)*f)*x}for(let c=0;c<r.count;c++){let h=r.getX(c),g=r.getZ(c),d=Math.hypot(h,g),f=0;for(let x=1;x<90;x*=2)f+=Math.abs(l(h*x/710,g*x/630)-.5)*1370/Math.pow(x,.91);r.setY(c,-9+Math.min(1,Math.max(0,(d-460)/615))*f)}s.computeVertexNormals(),i.add(new mt(s,new at({uniforms:e,vertexShader:`varying vec3 w;varying vec3 N;
      void main(){w=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`${oh}
      varying vec3 w;varying vec3 N;
      void main(){
        float g=n(w.xz*.004)+.37*n(w.xz*.022);
        float snow=smoothstep(.84,1.17,N.y+g*.46);
        vec3 c=mix(vec3(.035,.052,.073),vec3(.48,.59,.71),snow);
        c*=.35+.9*max(dot(N,normalize(vec3(-.75,.46,-.4))),0.);
        gl_FragColor=vec4(fog(c,w),1.);
        ${Yt}
      }`})))}function Zx(i,e,t,n){let s=new Dt;s.setAttribute("position",new St(Float32Array.from({length:3*(n?2700:7150)},t),3));let r=new fi(s,new at({transparent:!0,uniforms:e,depthWrite:!1,vertexShader:`uniform float pixels,uTime; varying float v;
      void main(){
        vec3 p=mod(position*90.+vec3(7.,-3.6,1.)*uTime-cameraPosition,90.)-45.;
        vec4 q=viewMatrix*vec4(p+cameraPosition,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(pixels*.086/max(.2,-q.z),1.,20.);
        v=(1.-smoothstep(19.,44.,length(p)))*(.26+.62*position.x)*(1.-smoothstep(6.,10.,uTime));
      }`,fragmentShader:`varying float v;
      void main(){gl_FragColor=vec4(.72,.87,1.,v*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));
        ${Yt}
      }`}));r.frustumCulled=!1,i.add(r)}function If(i,e,t,n){let s=new mt(new An(2,2),new at({uniforms:e,depthTest:!1,depthWrite:!1,transparent:n>0,vertexShader:"uniform float zoom;varying vec2 coord;void main(){coord=position.xy/zoom;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:t}));return s.renderOrder=n,s.frustumCulled=!1,i.add(s),s}function Lf(i,e){let t=new Oi,n=new Tn(60,1,.24,8700),s=new un,r=bc(e,i);t.add(n,s,r);let a=37615,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l={zoom:{value:1},uField:{value:Jn},uTime:{value:0},pixels:{value:720},aspect:{value:1}};qx(s,l,o,i),Yx(s,l,i,o),Zx(s,l,o,i);let c=If(t,l,Pf,-10),h=If(t,l,`${oh}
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
      ${Yt}
    }`,50),g=new Ps([[0,2.3,22],[.44,2.24,34],[.79,2.14,50],[.83,2.05,69],[.33,2.08,89],[-.42,2.32,110],[-.91,2.6,132],[-.68,3.44,154],[.37,5,178],[2,10,206],[6,18,233],[12,30,257],[21,45,278],[34,63,294],[46,86,307],[54,116,322],[57,154,338],[56,196,354],[46,248,373],[26,315,398],[-5,396,423],[-39,500,451],[-71,639,476],[-92,807,500],[-104,1008,526],[-104,1240,557],[-103,1555,586],[-95,1910,628],[-81,2390,680]].map(y=>new N(...y))),d=(y,m,u)=>{let v=Math.max(0,Math.min(1,(u-y)/(m-y)));return v*v*(3-2*v)},f=new N;function x(y,m,u){if(l.uTime.value=y,l.aspect.value=n.aspect=m,l.pixels.value=u,s.visible=y<13.5,r.visible=y>18&&y<29.5,h.visible=y>9.2&&y<17.8,n.fov=58+13*d(2,7,y)-17*d(9,14,y)+9*d(24,29,y),s.visible){g.getPoint(y/14,n.position);let v=d(4,7.9,y)*(1-d(8,11,y));f.set(60*v,2.5+25*v,200*v+Math.max(0,n.position.z-95)*(1-v)),n.lookAt(f),n.rotateZ(.037*Math.sin(y*1.41)-.41*d(4,7.6,y)+.82*d(7.6,12.6,y))}else{n.position.set(0,0,0),n.rotation.set(0,0,0);let v=27.18-y,_=Math.max(0,v),S=-.44+.71*d(22,26.95,y)-.64*d(26.95,29.22,y);r.rotation.set(.14-.16*d(24,27,y),-.43+.48*d(23,27,y),S);let b=(_**2*10.5+Math.max(0,v-3.4)**3*11)*Math.min(1,m*.66+.18);r.position.set(b-7.1*Math.exp(-v*v)+7*Math.exp(-2*(v-1.24)**2),v*5.3-3.22*Math.exp(-v*v),-v*(37+12*Math.abs(v)))}return n.updateProjectionMatrix(),n.updateMatrixWorld(),.13*(1-d(7,10,y))+.32*d(9,13,y)*(1-d(13,16,y))+.21*Math.exp(-Math.abs(27.65-y)*2.2)+.75*d(30,32,y)}return{camera:n,scene:t,update:x,station:r,sky:c}}function Jx(){let e=new Float32Array(262144),t=82142,n=()=>((t=Math.imul(1664525,t)+1013904223)>>>0)/4294967296,s=(o,l,c)=>o+(l-o)*c,r=o=>o*o*(3-2*o);for(let o=4,l=.54;o<=64;o*=2,l*=.49){let c=Float32Array.from({length:o**3},n),h=(g,d,f)=>c[g%o+o*(d%o+o*(f%o))];for(let g=0;g<e.length;g++){let d=g%64*o/64,f=(g>>6)%64*o/64,x=(g>>12)*o/64,y=d|0,m=f|0,u=x|0,v=r(d-y),_=r(f-m),S=b=>s(s(h(y,m,b),h(y+1,m,b),v),s(h(y,m+1,b),h(y+1,m+1,b),v),_);e[g]+=l*(s(S(u),S(u+1),r(x-u))-.5)}}let a=new Es(Uint8Array.from(e,o=>Math.min(255,Math.max(0,128+o*340))),64,64,64);return a.format=Hi,a.minFilter=a.magFilter=hn,a.wrapS=a.wrapT=a.wrapR=Ui,a.needsUpdate=!0,a}var Df=`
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
`,$x=`
  uniform highp sampler3D density;
  uniform sampler2D uField;
  uniform float phase,uFull,uZoom;
  ${Df}
  ${Os}
  ${ah}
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
    ${Yt}
  }`,Kx=`
  ${Df}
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
  }`,jx=`
  varying vec2 vStrip;
  varying vec3 vRadiance;
  void main(){
    float glow=exp(-abs(vStrip.x-.5)*6.)*smoothstep(.0,.08,vStrip.y)*(1.-vStrip.y);
    gl_FragColor=vec4(vRadiance*glow,1.);
    ${Yt}
  }`;function Nf(i,e,t){let n=new un,s={uTime:t,uField:{value:Jn},density:{value:Jx()},phase:{value:0},uFull:{value:1},uZoom:{value:1},uCenter:{value:new Fe(.5,.5)},uSize:{value:new Fe(1,1)},uAim:{value:new Fe},uZ:{value:0},uK:{value:0},uRush:{value:0},uExit:{value:0},uBend:{value:0},uBank:{value:0},uFlash:{value:0},uHeat:{value:0}};function r(x,y,m,u,v={}){let _=new mt(x,new at({uniforms:s,vertexShader:y,fragmentShader:m,transparent:!0,depthTest:!1,depthWrite:!1,...v}));return _.frustumCulled=!1,_.renderOrder=u,n.add(_),_}r(new An(2,2),"void main(){gl_Position=vec4(position.xy,.999,1.);}",$x,1e3,{defines:{COUNT:e?15:27}});let a=e?1500:4400,o=new Ua,l=new An(1,1);o.setIndex(l.index),o.setAttribute("position",l.attributes.position),o.setAttribute("uv",l.attributes.uv);let c=647234,h=Float32Array.from({length:a*4},()=>(c=Math.imul(c,16807)>>>0)/4294967296);o.setAttribute("seed",new Ks(h,4)),o.instanceCount=a;let g=r(o,Kx,jx,1001,{blending:Ht,depthTest:!0});i.add(n);let d=0,f=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));return{uniforms:s,group:n,update(x,{k:y,rush:m,phase:u,exiting:v,twist:_,flash:S,aimX:b,aimY:w,manual:p=!1}){if(n.visible=y>0||m>.002,!n.visible){d=0;return}let M=Math.sin(Math.PI*u),F=13+31*m+14*M+58*f((u-.67)/.33);d+=x*F,s.uZ.value=d,s.phase.value=u,s.uFull.value=p?0:1,s.uK.value=y,s.uExit.value=v?1:0,s.uBend.value=M,s.uRush.value=m,s.uBank.value=_*M*(.56*Math.sin(u*8.4)-.12),s.uHeat.value=f((u-.55)*2.3),s.uFlash.value=S,s.uAim.value.set(b,w);for(let I of n.children)I.visible=I===g?m>.002:y>.002}}}function Uf(i){let e=document.getElementById("sound"),t=document.getElementById("mix"),n=null,s,r=document.getElementById("reelStatus");function a(w){t.setAttribute("aria-pressed",String(w)),t.textContent=w?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3"}t.addEventListener("click",()=>{if(!n)return e.click();n.muted=!n.muted,a(!n.muted)});let o=new Map,l=!1,c=!1,h,g="",d=-1,f=-1,x=!1,y=.25,m=0;function u(){let w;location.protocol!=="file:"&&window.AudioContext&&(h=new AudioContext,w=h.createDynamicsCompressor(),w.threshold.value=-9,w.ratio.value=6,w.connect(h.destination));for(let p of["orbit","wind","pass","rise","impact","arrival","charge","crossing","breakout","polar"]){let M=new Audio("assets/audio/"+p+".mp3?v=3");M.preload="auto",M.loop=p==="orbit"||p==="wind";let F=h==null?void 0:h.createGain();F&&h.createMediaElementSource(M).connect(F).connect(w);let I={clip:M,live:M.loop,level(A){F?F.gain.setTargetAtTime(A,h.currentTime,.04):M.volume=A}};I.level(p==="orbit"?y:0),M.onended=()=>{I.live=!1},o.set(p,I)}}function v(w){w.clip.play().catch(p=>{p.name!=="AbortError"&&(w===o.get("orbit")&&(l=!1,_(),e.querySelector("span").textContent="\u58F0\u97F3\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u8BD5"),console.warn("Audio playback:",p.message))})}function _(){if(n){c?n.play().catch(s):n.pause();return}for(let w of o.values())l&&c&&w.live?v(w):w.clip.pause();e.setAttribute("aria-pressed",String(l)),a(l),e.querySelector("span").textContent=l?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3"}function S(w){let p=o.get(w);p.clip.pause(),p.live=!1}function b(w,p,M=0,F=1){let I=o.get(w);I.level(p),I.live=!0,I.clip.currentTime=M,I.clip.playbackRate=F,v(I)}return e.hidden=!1,e.addEventListener("click",()=>{if(o.size||u(),l=!l,document.querySelector("#skip span").textContent="\u7A7F\u8D8A\u866B\u6D1E",l)h==null||h.resume(),i(),g="";else{for(let w of o.values())w.live=w.clip.loop;x=!1}_()}),{startReel(w){for(let M of o.values())M.clip.pause();let p=n=new Audio("assets/audio/overdrive.mp3?v=1");s=M=>{n!==p||(M==null?void 0:M.name)==="AbortError"||(w(),r.textContent="\u6DF7\u526A\u97F3\u8F68\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},p.onended=w,p.onerror=s,p.onwaiting=()=>{r.textContent="\u6B63\u5728\u7F13\u51B2\u6DF7\u526A\u2026"},p.onplaying=()=>{r.textContent=""},r.textContent="\u6B63\u5728\u52A0\u8F7D\u6DF7\u526A\u2026",a(!0),_()},endReel(){n.onended=n.onerror=n.onwaiting=n.onplaying=null,n.pause(),n=s=null,r.textContent="",_()},reelTime(){return n.currentTime},preview(){r.textContent="",o.size||e.click();for(let w of o.values())w.clip.loop||(w.clip.pause(),w.live=!1);g="",x=!1},lift(w){if(!l||!c)return;let p=o.get("polar");p.live?p.clip.readyState>=2&&Math.abs(p.clip.currentTime-w)>.28&&(p.clip.currentTime=w):(y=m=0,o.get("orbit").level(0),o.get("wind").level(0),b("polar",.6,w))},endLift(){o.has("polar")&&S("polar"),g=""},run(w){c=w,_()},frame(w,p,M,F,I,A,R,O,C,L){if(!c||!l)return;if(d!==p.k&&(g==="WARP"&&(b(L?"arrival":"breakout",L?.49:.75),S("crossing")),d=p.k,f=-1,x=!1),M!==g&&(M==="WARP"||M==="MAP"?(S("rise"),S("charge"),M==="MAP"?b("arrival",.36):L?b("impact",.66):b("crossing",.83,C*5.6)):["ASTEROIDS","MOON","LOW"].includes(M)&&b("pass",.41,0,.85),g=M),M==="RING"&&f<0&&A<55&&A>0&&(b("pass",.63),f=0),M==="STATION"&&f<2&&F<p.stationPasses[f+1]+110&&(f++,b("pass",.44,0,1.14-.09*f)),!x&&(M==="VORTEX"&&!R)){let W=10.2/Math.sqrt(6)*(Math.atan(Math.sqrt(6))-Math.atan(Math.sqrt(6)*(1-F/1020)));W<3.58&&(x=!0,W>.24&&b("charge",.59,Math.max(0,3.57-W)))}!x&&(R||F<615&&(M==="HOLE"||M==="JUMP"))&&(x=!0,b("rise",.53,R?2.6:0));let D=M!=="WARP"&&M!=="MAP"&&O>.28&&x,G=M==="WARP"&&!L&&C>.409&&C<.516,k=G?0:D?.012:M==="MAP"?.16:M==="WARP"?.13:.255+Math.min(.1,I*47e-5);y+=(k-y)*Math.min(1,w*(G||D?18:2)),m+=((G||D?0:Math.min(.28,I*56e-5))-m)*Math.min(1,w*(G||D?19:5)),o.get("orbit").level(y),o.get("wind").level(m)}}}var Yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qx=new as(-1,1,1,-1,0,1),lh=class extends Dt{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},e_=new lh,Bs=class{constructor(e){this._mesh=new mt(e_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zs=class extends ri{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof at?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=us.clone(e.uniforms),this.material=new at({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ac=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zs(Yr),this.copyPass.material.blending=os,this.timer=new er}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof Ac&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cc=class extends ri{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ff={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zr=class i extends ri{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let g=new sn(r,a,{type:vn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+h,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let d=new sn(r,a,{type:vn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Ff;this.highPassUniforms=us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new at({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=us.clone(Yr.uniforms),this.blendMaterial=new at({uniforms:this.copyUniforms,vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,premultipliedAlpha:!0,blending:Ht,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Ai,this._fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new at({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new at({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Zr.BlurDirectionX=new Fe(1,0);Zr.BlurDirectionY=new Fe(0,1);var so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Rc=class extends ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=us.clone(so.uniforms),this.material=new Or({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Of={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Fe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Pc=class extends zs{constructor(){super(Of)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};function zf(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],g=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),x=Math.pow(10,f),y=d*x;for(let u=0;u<r;u++){let v=n?n.getX(u):u,_="";for(let S=0,b=o.length;S<b;S++){let w=o[S],p=i.getAttribute(w),M=p.itemSize;for(let F=0;F<M;F++)_+=`${Math.trunc(p[g[F]](v)*x+y)},`}_ in t?h.push(t[_]):(l.push(v),t[_]=a,h.push(a),a++)}let m=i.clone();for(let u in i.attributes)m.setAttribute(u,Bf(i.attributes[u],l,c));for(let u in i.morphAttributes)m.morphAttributes[u]=i.morphAttributes[u].map(v=>Bf(v,l,c));return m.setIndex(h),m}function Bf(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Cn=window.SITES||[],ks=window.SITE_COLORS||["#38e8ff"],ds=document.querySelector(".hero"),Jr=document.getElementById("gl"),kf=document.getElementById("labels"),Vf=document.getElementById("readout"),$r=document.getElementById("chip"),ch=document.getElementById("stations"),gi=document.getElementById("pause"),fs=document.getElementById("mapBtn"),dn=matchMedia("(max-width: 899px), (pointer: coarse)").matches,vi=matchMedia("(prefers-reduced-motion: reduce)").matches,Kr=`
  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float h1(float n){ return fract(sin(n) * 43758.5453); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++){ s += a * vn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`,ro={OCT:dn?3:4},ps=Math.PI*2,ao=new N(0,1,0),Ic=2654435769,Ut=()=>(Ic=Ic*1664525+1013904223>>>0,Ic/4294967296),Gf=i=>i[Ut()*i.length|0],qe=(i,e)=>i+(e-i)*Ut(),xi=i=>En.clamp(i,0,1),Hf=[{name:"GAS GIANT",type:0,ring:.7,alt:7},{name:"ICE WORLD",type:1,ring:.5,alt:5.5},{name:"CITY WORLD",type:2,ring:.4,alt:9.5},{name:"CANYON WORLD",type:3,ring:.5,alt:9.2}],t_={MAP:"\u8BFE\u7A0B\u661F\u56FE",EMERGE:"\u62B5\u8FBE\u661F\u7CFB",JUMP:"\u52A0\u901F\u8DC3\u8FC1",WARP:"\u8D85\u7A7A\u95F4\u822A\u884C",LIMB:"\u63A0\u8FC7\u884C\u661F",ORBIT:"\u73AF\u7ED5\u884C\u661F",ASTEROIDS:"\u5C0F\u884C\u661F\u5E26",MOON:"\u63A0\u8FC7\u536B\u661F",NEBULA:"\u7A7F\u8D8A\u661F\u4E91",STATION:"\u7A7A\u95F4\u7AD9",VORTEX:"\u63A5\u8FD1\u866B\u6D1E",RING:"\u661F\u73AF\u5DE1\u822A",ENTRY:"\u8FDB\u5165\u5927\u6C14\u5C42",LOW:"\u4F4E\u7A7A\u98DE\u884C",CLIMB:"\u722C\u5347",HOLE:"\u9ED1\u6D1E\u89C6\u754C"},Wf={cet6:"\u82F1\u8BED\u516D\u7EA7",complex:"\u590D\u53D8\u51FD\u6570",physics:"\u5927\u5B66\u7269\u7406",analog:"\u6A21\u62DF\u7535\u5B50","marxism-notes":"\u9A6C\u539F","isar-notes":"ISAR",probability:"\u6982\u7387\u7EDF\u8BA1"};function qf(i,e=128){let t=document.createElement("canvas");return t.width=t.height=e,i(t.getContext("2d"),e),new Vi(t)}var n_=()=>qf((i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,255,255,.5)"),t.addColorStop(.55,"rgba(255,255,255,.08)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),i_=()=>qf((i,e)=>{let t=i.createRadialGradient(e/2,e/2,e*.3,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,1)"),t.addColorStop(.7,"rgba(255,255,255,.25)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)},256),s_=`${rr} uniform vec3 uAxis; uniform float uRing; uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uSun; uniform float uType; uniform float uSeed; uniform float uDim;
  varying vec3 vN; varying vec3 vO; varying vec3 vV; ${Kr}
  void main(){
    vec3 o = normalize(vO), N = normalize(vN);
    float lit = dot(N, uSun), day = smoothstep(-0.12, 0.35, lit);
    vec3 surf; vec3 night = vec3(0.0);
    if (uType < 0.5) {
      ${yc}
    } else if (uType < 1.5) {
      vec3 ice=o*1.08+uSeed*.08;
      float mass=cloud(ice);
      float ridge=cloud(ice*4.+mass*.48);
      float fractures=1.-smoothstep(.002,.023,abs(ridge+.18*mass-.62));
      vec3 snow=mix(vec3(.046,.113,.19),vec3(.85,.95,1.),smoothstep(.18,.74,mass+.18*(ridge-.5)));
      surf=snow*(.52+.5*ridge+.24*cloud(ice*21.))*(1.-.44*fractures);
      night=vec3(.002,.012,.019)*fractures;
    } else if (uType < 2.5) {
      vec3 pt=o+uSeed*.01;
      float mass=cloud(pt*1.12), ridges=cloud(pt*4.1);
      float land=smoothstep(.445,.47,mass+ridges*.15);
      float urban=cloud(pt*13.)*.72+.28*cloud(pt*47.);
      float city=smoothstep(.61,.81,urban)*land;
      float clouds=smoothstep(.53,.82,cloud(o*2.1+ridges*.34)+.12*cloud(o*7.));
      surf=mix(vec3(.014,.067,.14),vec3(.25,.24,.17)*ridges,land);
      surf=mix(surf,vec3(.87,.9,.94),clouds);
      night=vec3(1.,.50,.126)*city*(.24+1.24*vn(o*460.))*(1.-clouds);
    } else {
      float hills=cloud(o*1.4+uSeed*.025);
      float ridges=cloud(o*4.7+hills*.4), grit=cloud(o*19.);
      float crack=abs(ridges+.28*hills-.68);
      surf=mix(vec3(.093,.035,.02),vec3(.73,.36,.168),smoothstep(.04,.72,hills+.49*crack));
      surf*=.29+.95*grit+.15*ridges;
      surf*=.48+.52*smoothstep(.0,.055,crack);
    }
    float ndv=clamp(dot(N,normalize(vV)),0.,1.);
    float ds=dot(uAxis,uSun);
    float dist=-dot(N,uAxis)/(abs(ds)<.001?.001:ds);
    float tau=density(length(N+uSun*dist));
    float shadow=(dist>0. && uRing>0.)?exp(-1.9*tau/(abs(ds)+.16)):1.;
    float direct=pow(max(0.,lit+.12)/1.12,1.21);
    vec3 col=surf*(.007+direct*shadow*1.24)+night*(1.-day);
    col+=vec3(.009,.017,.032)*(.45+.55*dot(uAxis,N));
    float rim=pow(1.-ndv,3.5);
    col+=mix(vec3(.028,.062,.112),vec3(.88,.73,.52),day)*rim*(.37+direct*.68)*shadow;
    gl_FragColor = vec4(col * (0.3 + 0.7 * uDim), 1.0); ${Yt} }`,r_=`varying vec3 vN; varying vec3 vO; varying vec3 vV;
  void main(){ vO = position; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w; }`,Yf=`
  uniform float uR; uniform float uType; uniform float uSeed; uniform float uTime;
  float hgt(vec3 d){
    vec3 q = d * uR + uSeed;
    if (uType < 0.5) return fbm(q * 0.05 + vec3(0.0, uTime * 0.04, 0.0)) * 5.0;
    if (uType < 1.5) { float cr = 1.0 - smoothstep(0.0, 0.05, abs(vn(q * 0.03 + 3.0) - 0.5)); return fbm(q * 0.04) * 3.6 - cr * 2.4; }
    if (uType < 2.5) { float hh = h3(floor(q * 0.28)); float dist = smoothstep(0.35, 0.6, fbm(q * 0.02)); return 0.3 + step(0.5, hh) * (1.2 + hh * hh * 5.5) * dist; }
    float r = 1.0 - abs(fbm(q * 0.025) * 2.0 - 1.0);
    return pow(r, 3.0) * 5.0 + smoothstep(0.55, 0.62, fbm(q * 0.03 + 7.0)) * 2.4 + fbm(q * 0.15) * 0.7;
  }`,a_=`attribute float aEdge; varying float vEd; varying vec3 vD; varying float vH; varying vec3 vNw; varying float vDepth; varying vec3 vWp; ${Kr} ${Yf}
  void main(){
    vec3 d = normalize(position);
    vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), t2 = cross(d, t1);
    float e = 0.7 / uR;
    float h0 = hgt(d) * aEdge;
    vec3 d1 = normalize(d + t1 * e), d2 = normalize(d + t2 * e);
    vec3 p0 = d * (uR + 0.4 + h0), p1 = d1 * (uR + 0.4 + hgt(d1) * aEdge), p2 = d2 * (uR + 0.4 + hgt(d2) * aEdge);
    vec3 n = normalize(cross(p1 - p0, p2 - p0)); if (dot(n, d) < 0.0) n = -n;
    vEd = aEdge; vD = d; vH = h0; vNw = normalize(mat3(modelMatrix) * n);
    vec4 w = modelMatrix * vec4(p0, 1.0); vWp = w.xyz;
    vec4 mv = viewMatrix * w; vDepth = -mv.z; gl_Position = projectionMatrix * mv;
  }`,o_=`${rr} uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uSun; uniform vec3 uFog;
  varying float vEd; varying vec3 vD; varying float vH; varying vec3 vNw; varying float vDepth; varying vec3 vWp; ${Kr} ${Yf}
  void main(){
    vec3 N = normalize(vNw); float lit = max(dot(N, uSun), 0.0), day = smoothstep(-0.1, 0.3, dot(normalize(vD), uSun));
    vec3 q = vD * uR + uSeed; vec3 col; vec3 em = vec3(0.0);
    if (uType < 0.5) { col = mix(uC2, uC1, smoothstep(0.5, 4.5, vH)) * (0.8 + 0.3 * fbm(q * 0.2)); }
    else if (uType < 1.5) { col = mix(vec3(0.38, 0.48, 0.6), vec3(0.68, 0.74, 0.8), smoothstep(-1.0, 3.0, vH)); em = uC2 * smoothstep(-0.8, -1.8, vH) * 0.9; }
    else if (uType < 2.5) {
      col = mix(vec3(0.08, 0.085, 0.1), vec3(0.16, 0.17, 0.2), smoothstep(0.5, 3.0, vH));
      float win = step(0.5, fract(vH * 2.2)) * step(0.55, fract(dot(q, vec3(0.9, 0.3, 0.6)) * 1.3)) * smoothstep(0.8, 1.5, vH);
      float street = 1.0 - smoothstep(0.0, 0.06, min(abs(fract(q.x * 0.28) - 0.5), abs(fract(q.z * 0.28) - 0.5)));
      em = uC2 * win * 0.9 + uC1 * street * step(vH, 0.5) * 0.8;
    } else {
      float strata=cloud(q*.046);
      float sandstone=cloud(q*.27+strata*.24);
      float grit=cloud(q*1.3);
      float detailHeight=.79*strata+.28*sandstone+.083*grit;
      vec3 dx=dFdx(vWp),dy=dFdy(vWp);
      vec3 a=cross(dy,N),b=cross(N,dx);
      float det=dot(dx,a);
      vec3 slope=a*dFdx(detailHeight)+b*dFdy(detailHeight);
      vec3 normal=normalize(max(.000001,abs(det))*N-sign(det)*slope*.95);
      lit=max(dot(normal,uSun),0.)*smoothstep(-.16,.63,dot(N,uSun));
      float deposit=clamp(.17+vH*.09+.66*(strata-.5)+.21*sandstone,0.,1.);
      col=mix(vec3(.093,.034,.019),vec3(.73,.34,.134),deposit)*(.33+.75*sandstone+.43*grit);
    }
    vec3 c = col * (0.07 + 0.85 * lit * day) + em * (0.35 + 0.65 * (1.0 - day));
    float f = 1.0 - exp(-vDepth * 0.013);
    c = mix(c, uFog * (0.25 + 0.75 * day), f * 0.84);
    // fade out at the patch edge and with distance so the planet sphere underneath takes over seamlessly
    float a = smoothstep(0.0, 0.6, vEd) * (1.0 - smoothstep(160.0, 320.0, vDepth));
    gl_FragColor = vec4(c, a); ${Yt} }`,l_=`uniform vec3 uTint; uniform vec3 uSun; uniform float uR; uniform float uTime; uniform float uSeed; varying vec3 vD; varying float vEdge; ${Kr}
  void main(){ vec3 q = vD * uR + uSeed;
    float n = fbm(q * 0.012 + vec3(uTime * 0.01, 0.0, 0.0) + fbm(q * 0.03) * 0.6);
    float a = smoothstep(0.49, 0.79, n) * vEdge * 0.34;
    float lit = smoothstep(-0.2, 0.5, dot(normalize(vD), uSun));
    vec3 c = mix(uTint * 0.15, mix(uTint, vec3(1.0), 0.65), lit);
    gl_FragColor = vec4(c, a); ${Yt} }`,c_="attribute float aEdge; varying vec3 vD; varying float vEdge; void main(){ vD = normalize(position); vEdge = aEdge; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";function u_(){let i;try{i=new vc({canvas:Jr,antialias:!1,alpha:!1})}catch{return}if(!i.getContext())return;i.setClearColor(131849,1);let e=dn?Math.min(window.devicePixelRatio||1,1.25):Math.min(window.devicePixelRatio||1,1.5);i.setPixelRatio(e);let t=new Oi,n=new Tn(60,1,.5,4e4);t.add(n);let s={value:0},r=Cn.map((z,q)=>new Ae(ks[q%ks.length]));r.length||r.push(new Ae("#38e8ff"));let a=(z,q,X,ne)=>{let ce={};return z.getHSL(ce),new Ae().setHSL((ce.h+q+1)%1,X!=null?X:ce.s,ne!=null?ne:ce.l)},o=n_(),l=i_(),c=new Da(16777215,2.2);t.add(c),t.add(c.target),t.add(new Na(4213350,.5));let h=new mt(new Vn(3e4,48,24),new at({side:mn,depthWrite:!1,uniforms:{uField:{value:Jn},uAir:{value:0},uUp:{value:new N}},vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform vec3 uUp; uniform float uAir; ${ih}
      void main(){
        vec3 c=galaxy(vD);
        float h=clamp(dot(normalize(vD),uUp),0.,1.);
        vec3 air=mix(vec3(.55,.345,.221),vec3(.056,.107,.18),sqrt(h));
        gl_FragColor=vec4(mix(c,air,uAir),1.); ${Yt}
      }`}));h.renderOrder=-10,t.add(h);function g(z,q,X,ne){let ce=new Float32Array(z*(ne?6:3)),re=new Float32Array(z*(ne?2:1)),xe=new Float32Array(z*(ne?2:1));for(let et=0;et<z;et++){let Ye=Ut()*q,we=Ut()*q,Ue=Ut()*q,ge=.35+Math.pow(Ut(),3)*1.6;ne?(ce.set([Ye,we,Ue,Ye,we,Ue],et*6),re.set([0,1],et*2),xe.set([ge,ge],et*2)):(ce.set([Ye,we,Ue],et*3),xe[et]=ge)}let ae=new Dt;ae.setAttribute("position",new Gt(ce,3)),ae.setAttribute("aEnd",new Gt(re,1)),ae.setAttribute("aB",new Gt(xe,1));let Ne=new at({uniforms:{uCam:{value:new N},uBox:{value:q},uDir:{value:new N(0,0,-1)},uLen:{value:0},uPR:{value:e},uSize:{value:X},uFade:{value:q*.5},uA:{value:1}},transparent:!0,depthWrite:!1,blending:Ht,vertexShader:`attribute float aEnd; attribute float aB; uniform vec3 uCam; uniform float uBox; uniform vec3 uDir; uniform float uLen; uniform float uPR; uniform float uSize; uniform float uFade; uniform float uA;
        varying float vB;
        void main(){ vec3 p = mod(position - uCam + uBox * 0.5, uBox) - uBox * 0.5; if(uBox>1000.) p=position-uBox*.5; float d=length(p); if(uBox>1000.) p=normalize(p)*24000.;
          vB = aB * uA * (1.-smoothstep(uFade*.6,uFade,d)); p -= uDir * uLen * aEnd;
          vec4 mv = viewMatrix * vec4(p + uCam, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * uSize * aB; }`,fragmentShader:ne?"varying float vB; void main(){ gl_FragColor = vec4(vec3(0.75, 0.88, 1.0) * vB, 1.0); }":"varying float vB; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * a * vB, 1.0); }"}),Je=ne?new rs(ae,Ne):new fi(ae,Ne);return Je.frustumCulled=!1,t.add(Je),Ne}let d=g(dn?18e3:42e3,12e3,1.92,!1),f=g(dn?160:450,500,1,!0);f.uniforms.uFade.value=240;let x=new di(new ti({map:o,color:"#fff2d6",transparent:!0,blending:Ht,depthWrite:!1}));x.scale.setScalar(4e3),t.add(x);let y=new di(new ti({map:o,color:"#ffffff",transparent:!0,blending:Ht,depthWrite:!1}));y.scale.setScalar(700),t.add(y);let m=new at({defines:ro,uniforms:{uField:{value:Jn},uRing:{value:0},uAxis:{value:ao},uTime:s,uC1:{value:new Ae},uC2:{value:new Ae},uC3:{value:new Ae},uSun:{value:new N},uType:{value:0},uSeed:{value:0},uDim:{value:1}},vertexShader:r_,fragmentShader:s_}),u=new at({transparent:!0,defines:ro,uniforms:{uField:{value:Jn},uTime:s,uR:{value:300},uType:{value:0},uSeed:{value:0},uC1:{value:new Ae},uC2:{value:new Ae},uC3:{value:new Ae},uSun:{value:new N},uFog:{value:new Ae}},vertexShader:a_,fragmentShader:o_}),v=new at({defines:ro,uniforms:{uTime:s,uR:{value:300},uSeed:{value:0},uTint:{value:new Ae},uSun:{value:new N}},vertexShader:c_,fragmentShader:l_,transparent:!0,depthWrite:!1,side:gn}),_=new at({uniforms:{uC:{value:new Ae},uSun:{value:new N}},transparent:!0,depthWrite:!1,blending:Ht,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Af}),S=new at({uniforms:{uField:{value:Jn},uAxis:{value:ao},uSun:{value:new N},uR:{value:300},uCtr:{value:new N}},transparent:!0,depthWrite:!1,side:gn,forceSinglePass:!0,vertexShader:"varying vec2 vL; varying vec3 vW; void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ef}),b=new at({defines:ro,uniforms:{uTime:s},transparent:!0,depthWrite:!1,side:gn,blending:Ht,vertexShader:`varying vec2 vL; varying vec3 vT; varying vec3 vV;
      void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0);
        vT = normalize(mat3(modelMatrix) * normalize(vec3(-position.y, position.x, 0.0))); vV = normalize(w.xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; varying vec2 vL; varying vec3 vT; varying vec3 vV; ${Kr}
      void main(){ float r = length(vL), a = atan(vL.y, vL.x);
        float x = (r - 1.5) / 5.5;
        float ak = a - uTime * 1.2 * pow(1.5 / r, 1.5);
        float dens = 0.4 + 0.9 * fbm(vec3(cos(ak) * r * 1.6, sin(ak) * r * 1.6, r * 2.4));
        float temp = 1.0 - clamp(x, 0.0, 1.0);
        vec3 col = mix(vec3(0.7, 0.15, 0.05), mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.95, 0.85), smoothstep(0.55, 1.0, temp)), smoothstep(0.0, 0.6, temp));
        float dop = 1.0 + 0.8 * dot(vT, -vV);
        float edge = smoothstep(0.0, 0.05, x) * (1.-smoothstep(.55,1.,x));
        gl_FragColor = vec4(col * dens * dop * edge * 0.55, 1.0); ${Yt} }`}),w=new Vn(1,64,40),p=new at({uniforms:{uTime:s,uField:{value:Jn},uTwist:{value:1},uHole:{value:0},uFade:{value:1},uCamL:{value:new N}},transparent:!0,depthWrite:!1,side:mn,vertexShader:"varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Cf}),M=new at({defines:Object.assign({STEPS:dn?18:32},ro),uniforms:{uTime:s,uC1:{value:new Ae},uC2:{value:new Ae},uCamL:{value:new N},uGain:{value:1},uSeed:{value:0}},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:mn,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uCamL; uniform float uGain; uniform float uSeed; varying vec3 vP; ${Kr}
      vec4 field(vec3 p){
        vec3 q = p * 2.2 + uSeed;
        float n = fbm(q + fbm(q * 0.7 + 3.0) * 1.2 + vec3(0.0, 0.0, uTime * 0.03));
        float dens = smoothstep(0.42, 0.8, n) * smoothstep(1.0, 0.55, length(p)) * smoothstep(0.06, 0.3, length(p.xy));
        float hi = smoothstep(0.5, 0.85, n);
        vec3 c = mix(uC1, uC2, smoothstep(0.4, 0.8, n + p.z * 0.25)) * (0.2 + 2.2 * hi * hi) + vec3(1.0, 0.95, 0.9) * pow(hi, 6.0) * 0.6;
        return vec4(c * dens, dens);
      }
      void main(){
        vec3 ro = uCamL, rd = normalize(vP - ro);
        float b = dot(ro, rd), c = dot(ro, ro) - 1.0, h = b * b - c;
        if (h <= 0.0) discard;
        h = sqrt(h); float t0 = max(-b - h, 0.0), t1 = -b + h;
        if (t1 <= t0) discard;
        float dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        vec3 acc = vec3(0.0); float T = 1.0;
        for (int i = 0; i < STEPS; i++) { vec4 f = field(ro + rd * t); acc += T * f.rgb * dt * uGain; T *= exp(-f.a * dt * 3.5); t += dt; }
        gl_FragColor = vec4(acc, 1.0); ${Yt}
        gl_FragColor.a = 1.0 - T; }`}),F=new Ra({color:16777215,emissive:329484}),I=[0,1,2].map(z=>{let q=new Ca(1,2);q.deleteAttribute("uv"),q.deleteAttribute("normal"),q=zf(q);let X=q.attributes.position,ne=z*17.3+2.1;for(let ce=0;ce<X.count;ce++){let re=X.getX(ce),xe=X.getY(ce),ae=X.getZ(ce),Ne=1+.3*Math.sin(re*3.1+ne)*Math.sin(xe*2.7+ne*1.3)*Math.sin(ae*3.7+ne*.7)+.12*Math.sin((re+xe*1.7-ae)*5.3+ne)+.05*Math.sin(re*11+ne)*Math.sin(xe*9-ae*7)-.18*Math.max(0,Math.sin(re*2-xe*1.3+ae*1.7+ne*2))**6;X.setXYZ(ce,re*Ne*(z===1?1.35:1),xe*Ne*(z===2?.7:1),ae*Ne)}return q.computeVertexNormals(),q}),A=(z,q)=>{let X=z.clone();for(let ne in X.uniforms)(ne==="uTime"||ne==="uField")&&(X.uniforms[ne]=z.uniforms[ne]);if(q)for(let ne in q){let ce=X.uniforms[ne].value;ce&&ce.copy?ce.copy(q[ne]):X.uniforms[ne].value=q[ne]}return X},R=Nf(n,dn,s),O=R.uniforms,C={value:0},L=new mt(new An(2,2),new at({uniforms:{uO:C},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uO; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, uO); }"}));L.frustumCulled=!1,L.renderOrder=1002,L.visible=!1,n.add(L);let U={uSun:{value:new Fe},uAspect:{value:1},uI:{value:0},uCenter:{value:new Fe(.5,.5)},uTint:{value:new Ae("#ffe2b8")}},D=new mt(new An(2,2),new at({uniforms:U,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ht,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform vec2 uSun; uniform float uAspect; uniform float uI; uniform vec2 uCenter; uniform vec3 uTint; varying vec2 vUv;
      void main(){ vec2 asp = vec2(uAspect, 1.0); vec2 p = (vUv - uCenter) * asp, s = (uSun - uCenter) * asp, d = p - s;
        vec3 col = vec3(0.55, 0.75, 1.0) * exp(-abs(d.y) * 120.0) * exp(-abs(d.x) * 1.8) * 0.5 + uTint * exp(-length(d) * 7.0) * 0.35;
        for (int i = 0; i < 6; i++) { float f = float(i);
          float k = -0.25 - f * 0.32 + (f > 3.5 ? 1.4 : 0.0);
          float r = 0.025 + 0.045 * fract(f * 0.618 + 0.3), dd = length(p - s * k);
          float disc = (1.0 - smoothstep(r * 0.8, r, dd)) * 0.25 + (1.0 - smoothstep(0.0, r * 0.08, abs(dd - r * 0.9))) * 0.6;
          col += mix(vec3(0.4, 0.8, 1.0), vec3(1.0, 0.55, 0.3), fract(f * 0.37)) * disc * 0.09; }
        gl_FragColor = vec4(col * uI, 1.0); }`}));D.frustumCulled=!1,D.renderOrder=998,D.visible=!1,n.add(D);let G=-1,k=null,W=z=>!k||Cn[z]&&k.indexOf(Cn[z].id)>=0;function K(){let z=Math.max(1,Cn.length);for(let q=1;q<=z;q++){let X=(G+q+z)%z;if(W(X))return G=X}return G=(G+1+z)%z}function Ce(z,q,X){let ne=new Ps(z,!1,"centripetal"),ce=z.length,re=(ce-1)*60+1,xe=[],ae=new Float32Array(re),Ne={},Je=["spd","wP","wB","wF","wG","rad"];Je.forEach(Ye=>{Ne[Ye]=new Float32Array(re)});let et=[];for(let Ye=0;Ye<re;Ye++){let we=Ye/(re-1),Ue=ne.getPoint(we);xe.push(Ue),Ye&&(ae[Ye]=ae[Ye-1]+Ue.distanceTo(xe[Ye-1]));let ge=we*(ce-1),Le=Math.min(ce-2,Math.floor(ge)),$e=ge-Le;Je.forEach(nt=>{var Xn,qn;let je=(Xn=q[Le][nt])!=null?Xn:0,Ct=(qn=q[Le+1][nt])!=null?qn:0;Ne[nt][Ye]=je+(Ct-je)*($e*$e*(3-2*$e))}),et.push(q[$e<.5?Le:Le+1].lab||q[Le].lab)}return Object.assign({curve:ne,P:xe,S:ae,PR:Ne,LAB:et,M:re,len:ae[re-1]},X||{})}function Xe(z,q){q=En.clamp(q,0,z.len);let X=0,ne=z.M-1;for(;ne-X>1;){let re=X+ne>>1;z.S[re]<=q?X=re:ne=re}let ce=z.S[ne]>z.S[X]?(q-z.S[X])/(z.S[ne]-z.S[X]):0;return{lo:X,hi:ne,f:ce}}function Q(z,q,X){let ne=Xe(z,q);return X.copy(z.P[ne.lo]).lerp(z.P[ne.hi],ne.f),z.offset&&z.offset(q,X),X}let ye=(z,q,X)=>{let ne=Xe(z,q),ce=z.PR[X];return ce[ne.lo]+(ce[ne.hi]-ce[ne.lo])*ne.f},ve=new N,Re=new N,_e=new N,Ke=(z,q,X)=>z.clone().applyAxisAngle(q,X);function jt(z,q,X,ne,ce,re,xe){let ae=new N().crossVectors(z,q).normalize(),Ne=new Float32Array((ce+1)*(re+1)*3),Je=new Float32Array((ce+1)*(re+1)),et=0;for(let ge=0;ge<=ce;ge++)for(let Le=0;Le<=re;Le++){let $e=ge/ce*2-1,nt=Le/re*2-1,je=z.clone().addScaledVector(q,$e*X).addScaledVector(ae,nt*ne).normalize();Ne.set([je.x*xe,je.y*xe,je.z*xe],et*3),Je[et]=1-Oe(Math.max(Math.abs($e),Math.abs(nt)),.72,1),et++}let Ye=new Uint32Array(ce*re*6),we=0;for(let ge=0;ge<ce;ge++)for(let Le=0;Le<re;Le++){let $e=ge*(re+1)+Le,nt=$e+re+1;Ye[we++]=$e,Ye[we++]=nt,Ye[we++]=$e+1,Ye[we++]=nt,Ye[we++]=nt+1,Ye[we++]=$e+1}let Ue=new Dt;return Ue.setAttribute("position",new Gt(Ne,3)),Ue.setAttribute("aEdge",new Gt(Je,1)),Ue.setIndex(new Gt(Ye,1)),Ue.computeBoundingSphere(),Ue}function Oe(z,q,X){let ne=xi((z-q)/(X-q));return ne*ne*(3-2*ne)}let Mt=485;function Ft(z,q,X,ne,ce=!1){let re=new mt(w,A(p,{uTwist:z.twist,uHole:ce?1:0}));return re.position.copy(q),re.lookAt(ve.copy(q).add(X)),re.scale.setScalar(ne),re.renderOrder=3,z.lens=re,z.grp.add(re),z.vols.push(re),re}let lt=[{pt:0,beats:["RING"],entry:"VORTEX",style:"CURVE"},{pt:3,beats:["SKIM"],entry:"HYPER"},{pt:2,beats:["STATION","ORBIT"],entry:"HOLE"},{pt:1,beats:["LIMB","MOON"],entry:"VORTEX",style:"CURVE"},{pt:0,beats:["NEBULA","LIMB"],entry:"HYPER"},{pt:3,beats:["MOON","RING"],entry:"VORTEX",style:"DIRECT"},{pt:1,beats:["ASTEROIDS","ORBIT"],entry:"VORTEX",style:"DIRECT"}],Vt=z=>{let q=new N().crossVectors(z,ao);return q.lengthSq()<1e-4&&q.set(1,0,0),q.normalize(),{side:q,u:new N().crossVectors(q,z).normalize()}},rn=0;function Rn(z,q,X){let ne=rn++;Ic=(Math.imul(X+1,2654435761)^1540483477)>>>0,Ut(),Ut();let ce=lt[X%lt.length],re=new un;t.add(re);let xe=Hf[ce.pt],ae=r[X]||r[0],Ne=a(ae,0,.75,.55),Je=a(ae,qe(.06,.14),.6,.35),et=a(ae,qe(-.5,-.35),.5,.7),Ye=new N(qe(-1,1),qe(.1,.7),qe(-1,1)).normalize(),we=[],Ue=[],ge={p:q.clone(),d:z.clone()},Le=(vt,zt)=>{we.push(vt.clone()),Ue.push(zt)},$e=(vt,zt,Bn,Sn)=>{let ut=Vt(ge.d);Le(ge.p.clone().addScaledVector(ge.d,vt).addScaledVector(ut.side,zt).addScaledVector(ut.u,Bn),Sn)},nt=()=>{let vt=we[we.length-1],zt=we[we.length-2];ge.d.subVectors(vt,zt).normalize(),ge.d.y=En.clamp(ge.d.y,-.45,.45),ge.d.normalize(),ge.p.copy(vt)},je={k:ne,grp:re,course:X,pt:xe,col:ae,sun:Ye,c1:Ne,c2:Je,entry:ce.entry,twist:Ut()<.5?1:-1,vols:[]};ce.beats[0]==="RING"?(Le(q,{spd:24,wP:1,lab:"RING"}),$e(175,-48,12,{spd:38,wP:1,lab:"RING"}),$e(405,-184,20,{spd:108,wP:.76,lab:"RING"}),ge.p.copy(we[2])):(Le(q,{spd:420,lab:"EMERGE"}),$e(380,0,0,{spd:190,lab:"EMERGE"}),$e(760,qe(-50,50),qe(-20,30),{spd:95,lab:"EMERGE"}),nt());for(let vt of ce.beats)Gn[vt](je,ge,$e,Le,nt,{pt:xe,col:ae,c1:Ne,c2:Je,c3:et,sun:Ye,route:we});let Ct=ce.entry,Xn=Vt(ge.d),qn=Ut()<.5?1:-1;if(Ct==="VORTEX"){let vt=ge.p.clone().addScaledVector(ge.d,qe(950,1100)).addScaledVector(Xn.side,qn*qe(80,260)).addScaledVector(Xn.u,qe(-120,120)),zt=new N().subVectors(vt,ge.p.clone().addScaledVector(ge.d,250)).normalize(),Bn=Vt(zt),Sn=ce.style||"DIRECT";Ft(je,vt,zt,Mt),Sn==="CURVE"?(Le(vt.clone().addScaledVector(zt,-660).addScaledVector(Bn.side,qn*128),{spd:118,wG:.85,lab:"VORTEX"}),Le(vt.clone().addScaledVector(zt,-330).addScaledVector(Bn.side,qn*44),{spd:134,wG:.85,lab:"VORTEX"})):Le(vt.clone().addScaledVector(zt,-480),{spd:125,wG:.25,lab:"VORTEX"}),Le(vt.clone().addScaledVector(zt,-120),{spd:230,lab:"VORTEX"}),Le(vt.clone().addScaledVector(zt,0),{spd:430,lab:"VORTEX"}),je.G1=vt,je.endDir=zt.clone()}else if(Ct==="HYPER")$e(320,0,0,{spd:110,wP:.3,rad:.4,lab:"JUMP"}),$e(760,0,0,{spd:230,wP:.15,lab:"JUMP"}),$e(1350,0,0,{spd:560,lab:"JUMP"}),$e(1900,0,0,{spd:720,lab:"JUMP"}),je.G1=we[we.length-1].clone(),je.endDir=ge.d.clone();else{let vt=qe(48,60),zt=ge.p.clone().addScaledVector(ge.d,qe(1100,1300)).addScaledVector(Xn.side,qn*qe(100,260)),Bn=new un;Bn.position.copy(zt),re.add(Bn),Ft(je,zt,ge.d,vt/.19,!0);let Sn=Ke(Xn.u,ge.d,qe(-.5,.5)).normalize(),ut=new mt(new Fr(1.5,7,256,8),A(b,{}));ut.scale.setScalar(vt),ut.renderOrder=4,ut.quaternion.setFromUnitVectors(new N(0,0,1),Sn),Bn.add(ut);let pt=new N().subVectors(ge.p,zt);pt.addScaledVector(Sn,-pt.dot(Sn)).normalize();let kt=Math.sign(new N().subVectors(ge.p,zt).dot(Sn))||1,cn=new N().crossVectors(Sn,pt).normalize().multiplyScalar(qn);Le(zt.clone().addScaledVector(pt,vt*10).addScaledVector(Sn,kt*vt*1.8),{spd:130,wG:.4,lab:"HOLE"}),Le(zt.clone().addScaledVector(pt,vt*6).addScaledVector(cn,vt*2.2).addScaledVector(Sn,kt*8),{spd:105,wG:.25,lab:"HOLE"}),Le(zt.clone().addScaledVector(pt,vt*3.2).addScaledVector(cn,vt*1.6).addScaledVector(Sn,kt*4),{spd:150,wG:.4,lab:"HOLE"}),Le(zt.clone().addScaledVector(pt,vt*1.1).addScaledVector(Sn,kt*2),{spd:230,lab:"HOLE"}),Le(zt.clone(),{spd:260,lab:"HOLE"}),je.G1=zt,je.endDir=new N().subVectors(we[we.length-1],we[we.length-2]).normalize()}let ea=je.endDir;if(we.push(we[we.length-1].clone().addScaledVector(ea,30)),Ue.push(Ue[Ue.length-1]),je.space=Ce(we,Ue,{kind:"space"}),je.space.len-=30*.98,Ct==="VORTEX"){let vt=new un;je.grp.add(vt),je.debris=vt;let zt=Vt(je.endDir),Bn=(pt,kt,cn,Kn)=>{Q(je.space,je.space.len-kt,pt),pt.addScaledVector(zt.side,Math.cos(cn)*Kn).addScaledVector(zt.u,Math.sin(cn)*Kn)};Pn(vt,dn?140:360,pt=>{let kt=qe(35,300),cn=qe(210,840);return Bn(pt,cn,cn*.007*qn+ft()*.45+(Ut()<.5?0:Math.PI),kt),qe(.18,1.3)},new Ae(8947848));let Sn=[[717,.15,25],[608,3.61,45],[460,2.87,29],[338,5.4,36],[248,1.48,51],[564,.4,79]],ut=0;Pn(vt,Sn.length,pt=>{let[kt,cn,Kn]=Sn[ut++];return Bn(pt,kt,cn,Kn),2.15},new Ae(7629925))}return je.stationIndices&&(je.stationPasses=je.stationIndices.map(vt=>je.space.len-je.space.S[vt*60])),je.C||(je.C=ge.p.clone().addScaledVector(ge.d,1e5)),je.label=Cn[X]?Cn[X].title:"",je}function Wt(z,q,X,ne,ce,re){let xe=new un;if(xe.position.copy(q),z.grp.add(xe),xe.add(new mt(new Vn(X,dn?96:160,dn?64:100),A(m,{uC1:ne.c1,uC2:ne.c2,uC3:ne.c3,uSun:ne.sun,uType:ne.pt.type,uAxis:re,uRing:ce?1:0,uSeed:qe(0,90)}))),xe.add(new mt(new Vn(X*1.029,96,64),A(_,{uC:new Ae(8894708),uSun:ne.sun}))),ce){let ae=new mt(new Fr(X*1.24,X*2.75,512,2),A(S,{uAxis:re,uSun:ne.sun,uR:X,uCtr:q}));z.ringN=re,ae.renderOrder=2,ae.position.copy(q),ae.quaternion.setFromUnitVectors(new N(0,0,1),re),z.grp.add(ae)}z.C=q,z.R=X}function Pn(z,q,X,ne){let ce=Math.ceil(q/I.length),re=new en,xe=new Ae;I.forEach(ae=>{var Je;let Ne=new ki(ae,F,ce);for(let et=0;et<ce;et++){let Ye=(Je=X(re.position))!=null?Je:1;re.rotation.set(qe(0,ps),qe(0,ps),qe(0,ps));let we=(.3+Math.pow(Ut(),4)*5)*Ye;re.scale.set(we,we*qe(.6,1.2),we*qe(.6,1.2)),re.updateMatrix(),Ne.setMatrixAt(et,re.matrix),Ne.setColorAt(et,xe.copy(ne).multiplyScalar(qe(.45,1)))}Ne.frustumCulled=!1,z.add(Ne)})}let ft=()=>(Ut()+Ut()+Ut()+Ut()-2)*1.732,In=(z,q,X)=>{for(let ne=1;ne<q.length;ne++){let ce=q[ne-1],re=q[ne],xe=Re.subVectors(re,ce),ae=xi(_e.subVectors(z,ce).dot(xe)/xe.lengthSq());if(_e.copy(ce).addScaledVector(xe,ae).distanceTo(z)<X)return!1}return!0},Gn={LIMB(z,q,X,ne,ce,re){let xe=qe(250,330),ae=Vt(q.d),Ne=Ut()<.5?1:-1,Je=q.p.clone().addScaledVector(q.d,950).addScaledVector(ae.side,Ne*(xe+qe(55,90))).addScaledVector(ae.u,qe(-.25,.25)*xe);re.sun.copy(q.d).addScaledVector(ae.side,Ne*.42).addScaledVector(ae.u,qe(.02,.12)).normalize(),Wt(z,Je,xe,re,Ut()<re.pt.ring,Ke(ae.u,q.d,qe(-.5,.5))),X(380,0,0,{spd:150,wP:.45,lab:"LIMB"}),X(760,Ne*15,0,{spd:125,wP:.35,lab:"LIMB"}),X(980,0,0,{spd:115,wP:.15,lab:"LIMB"}),X(1250,-Ne*50,qe(-30,30),{spd:140,lab:"LIMB"}),X(1550,-Ne*90,0,{spd:160,lab:"LIMB"}),ce()},RING(z,q,X,ne,ce,re){let xe=z.course%lt.length===0,ae=xe?336:265,Ne=Vt(q.d),Je=Ne.u.clone().addScaledVector(Ne.side,xe?-.38:.39).addScaledVector(q.d,-.31).normalize(),et=new N().crossVectors(Je,q.d).normalize(),Ye=xe?re.route[0].clone().addScaledVector(q.d,1560):q.p.clone().addScaledVector(q.d,850).addScaledVector(et,-ae*1.95),we=Ye.clone().addScaledVector(et,ae*1.95);re.sun.copy(Ne.side).multiplyScalar(-.91).addScaledVector(Ne.u,.64).addScaledVector(q.d,.09).normalize(),Wt(z,Ye,ae,re,!0,Je);let Ue=(nt,je,Ct,Xn,qn)=>ne(we.clone().addScaledVector(q.d,nt).addScaledVector(Ne.side,je).addScaledVector(Ne.u,Ct),{spd:Xn,wP:qn,lab:"RING"});Ue(-570,216,203,162,.43),Ue(-215,38,71,136,.15),Ue(0,0,0,122,0),Ue(220,-36,-24,135,0),Ue(495,-57,8,159,0);let ge=new N().subVectors(we,Ye);ge.addScaledVector(Je,-ge.dot(Je)).normalize();let Le=new N().crossVectors(Je,ge).normalize(),$e=re.route.slice(-6);Pn(z.grp,dn?1e3:2800,nt=>{for(let je=0;je<6;je++){let Ct=ae*(1.95+ft()*.2),Xn=ft()*.3;if(nt.copy(Ye).addScaledVector(ge,Math.cos(Xn)*Ct).addScaledVector(Le,Math.sin(Xn)*Ct).addScaledVector(Je,ft()*(Ut()<.8?2.5:8)),In(nt,$e,6))break}return .17+.45*Math.exp(-Math.abs(ft()))},new Ae(11774357)),ce()},SKIM(z,q,X,ne,ce,re){let xe=qe(250,320),ae=Vt(q.d),Ne=re.pt.alt,Je=.41*(xe+90)+260,et=q.p.clone().addScaledVector(q.d,Je).addScaledVector(ae.u,-(xe+90));re.sun.copy(ae.u).multiplyScalar(.48).addScaledVector(q.d,.38).addScaledVector(ae.side,qe(-.94,-.75)).normalize(),Wt(z,et,xe,re,Ut()<re.pt.ring*.6,Ke(ae.u,q.d,qe(-.4,.4)));let Ye=ae.side.clone().negate(),we=ae.u.clone(),Ue=($e,nt)=>et.clone().addScaledVector(Ke(we,Ye,$e),xe+nt);ne(Ue(-.42,90),{spd:115,rad:.6,lab:"ENTRY"}),ne(Ue(-.3,30),{spd:95,rad:1,lab:"ENTRY"}),[-.2,-.12,-.04,.04,.12,.2].forEach(($e,nt)=>ne(Ue($e,Ne+(nt===0?4:0)+Math.sin(nt*1.7)*1.2),{spd:95,rad:1,lab:"LOW"})),ne(Ue(.3,26),{spd:120,rad:1,lab:"CLIMB"}),ne(Ue(.46,140),{spd:155,rad:.5,lab:"CLIMB"});let ge=new N().crossVectors(Ye,we).normalize(),Le=new mt(jt(we,ge,.44,.34,dn?140:300,dn?110:240,xe),A(u,{uR:xe,uType:re.pt.type,uSeed:qe(0,90),uC1:re.c1,uC2:re.c2,uC3:re.c3,uSun:re.sun,uFog:new Ae(.55,.345,.221)}));Le.position.copy(et),Le.frustumCulled=!1,Le.visible=!1,z.grp.add(Le),z.terrain=Le,z.clouds=[],[Ne+14,Ne+26].forEach(($e,nt)=>{let je=new mt(jt(we,ge,.55,.48,dn?60:100,dn?50:90,xe+$e),A(v,{uR:xe+$e,uSeed:qe(0,90)+nt*17,uTint:a(re.col,0,.3,.8),uSun:re.sun}));je.position.copy(et),je.frustumCulled=!1,je.visible=!1,z.grp.add(je),z.clouds.push(je)}),ce()},ORBIT(z,q,X,ne,ce,re){let xe=qe(240,300),ae=Vt(q.d),Ne=Ut()<.5?1:-1,Je=xe*qe(1.45,1.65),et=q.p.clone().addScaledVector(q.d,520),Ye=et.clone().addScaledVector(ae.side,Ne*Je);Wt(z,Ye,xe,re,Ut()<re.pt.ring,Ke(ae.u,q.d,qe(-.5,.5)));let we=new N().subVectors(et,Ye),Ue=Math.sign(new N().crossVectors(ae.u,we).dot(q.d))||1;X(260,0,0,{spd:140,wP:.4,lab:"ORBIT"});for(let ge=0;ge<=4;ge++)ne(Ye.clone().add(Ke(we,ae.u,Ue*ge*.38)).addScaledVector(ae.u,Math.sin(ge*.9)*25),{spd:135,wP:.3,lab:"ORBIT"});ce(),X(320,0,0,{spd:160,lab:"ORBIT"}),ce()},ASTEROIDS(z,q,X,ne,ce,re){let xe=Ut()<.5?1:-1;[[250,0,0],[480,45*xe,12],[700,-40*xe,-10],[920,35*xe,8],[1140,0,0]].forEach(([ge,Le,$e],nt)=>{X(ge,Le,$e,{spd:nt?105:125,lab:"ASTEROIDS"})});let ae=q.p.clone(),Ne=q.d.clone(),Je=Vt(Ne),et=re.route.slice(-6),Ye=[];for(let ge=0;ge<34;ge++)Ye.push([ae.clone().addScaledVector(Ne,qe(80,1350)).addScaledVector(Je.side,ft()*110).addScaledVector(Je.u,ft()*70),qe(20,70)]);let we=ge=>(_e.subVectors(ge,ae),_e.addScaledVector(Ne,-_e.dot(Ne)).length()),Ue=a(re.col,.1,.15,.36);Pn(z.grp,dn?900:2400,ge=>{for(let Le=0;Le<8;Le++){if(Ut()<.82){let[$e,nt]=Gf(Ye);ge.copy($e).addScaledVector(Je.side,ft()*nt).addScaledVector(Je.u,ft()*nt*.8).addScaledVector(Ne,ft()*nt)}else ge.copy(ae).addScaledVector(Ne,qe(-100,1500)).addScaledVector(Je.side,ft()*260).addScaledVector(Je.u,ft()*170);if(In(ge,et,9))return 1/(1+we(ge)/260)}return ge.addScaledVector(Je.u,60),.4},Ue),Pn(z.grp,18,ge=>{for(let Le=0;Le<10&&(ge.copy(ae).addScaledVector(Ne,qe(100,1300)).addScaledVector(Je.side,ft()*160).addScaledVector(Je.u,ft()*100),!In(ge,et,130));Le++);return qe(3,5.5)},Ue),ce()},MOON(z,q,X,ne,ce,re){let xe=qe(70,105),ae=Vt(q.d),Ne=Ut()<.5?1:-1,Je=xe*1.5,et=q.p.clone().addScaledVector(q.d,480),Ye=et.clone().addScaledVector(ae.side,Ne*Je),we=new mt(new Vn(xe,96,64),A(m,{uC1:a(re.col,.2,.2,.6),uC2:a(re.col,.4,.3,.45),uC3:a(re.col,-.3,.2,.6),uSun:re.sun,uType:Gf([1,3]),uSeed:qe(0,90)}));we.position.copy(Ye),z.grp.add(we);let Ue=new N().subVectors(et,Ye),ge=Math.sign(new N().crossVectors(ae.u,Ue).dot(q.d))||1;X(230,0,0,{spd:140,lab:"MOON"});for(let Le=0;Le<=4;Le++)ne(Ye.clone().add(Ke(Ue,ae.u,ge*Le*.42)),{spd:125,lab:"MOON"});ce(),X(300,0,0,{spd:170,lab:"MOON"}),ce()},NEBULA(z,q,X,ne,ce,re){let xe=q.d.clone(),ae=Vt(xe),Ne=q.p.clone().addScaledVector(xe,780),Je=new mt(w,A(M,{uC1:a(re.col,qe(-.08,.08),.85,.45),uC2:a(re.col,qe(.08,.16),.9,.62),uSeed:qe(0,50),uGain:2.6}));Je.position.copy(Ne),Je.lookAt(ve.copy(Ne).add(xe)),Je.scale.set(420,300,760),Je.updateMatrixWorld(!0),z.grp.add(Je),z.vols.push(Je);for(let et=0;et<7;et++){let Ye=new di(new ti({map:o,color:a(re.col,qe(-.1,.1),.3,.85),transparent:!0,blending:Ht,depthWrite:!1,opacity:qe(.25,.5)}));Ye.position.copy(Ne).addScaledVector(xe,qe(-600,600)).addScaledVector(ae.side,(Ut()<.5?-1:1)*qe(90,300)).addScaledVector(ae.u,qe(-180,180)),Ye.scale.setScalar(qe(18,40)),z.grp.add(Ye)}X(400,qe(-30,30),qe(-15,15),{spd:120,lab:"NEBULA"}),X(800,qe(-30,30),qe(-20,20),{spd:120,lab:"NEBULA"}),X(1250,0,0,{spd:140,lab:"NEBULA"}),ce()},STATION(z,q,X,ne,ce,re){let xe=q.d.clone(),ae=bc(i,dn);ae.position.copy(q.p).addScaledVector(xe,560),ae.lookAt(ve.copy(ae.position).sub(xe)),ae.rotateZ(.28),ae.scale.setScalar(4.5),z.grp.add(ae),X(120,0,0,{spd:146,lab:"STATION"}),z.stationIndices=[re.route.length,re.route.length+1,re.route.length+2],X(320,7,9,{spd:126,lab:"STATION"}),X(560,14,2,{spd:86,lab:"STATION"}),X(800,-14,-4,{spd:103,lab:"STATION"}),X(1200,0,0,{spd:155,lab:"STATION"}),ce()}},Hn=new Set([w,...I]);function H(z){t.remove(z),z.traverse(q=>{q.isInstancedMesh&&q.dispose(),!q.userData.dockPart&&(q.geometry&&!Hn.has(q.geometry)&&q.geometry.dispose(),q.material&&q.material!==F&&q.material.dispose())})}let an=document.getElementById("clean"),Xt=document.getElementById("skip"),qt=document.getElementById("launch"),Te=document.getElementById("reel"),bt,De=-1,tt=!1,P,T=!1;function Z(){De=-1,T||te.endLift(),n.add(R.group),Bt&&(Bt.passes[0].scene=t,Bt.passes[0].camera=n),Lt=$t=0}function le(){De>=0&&Z();let z=T;T&&(T=!1,P.reset(),document.body.classList.remove("in-reel"),te.endReel()),Be=!1,an.querySelector("span").textContent="\u6C89\u6D78\u6A21\u5F0F",document.body.classList.remove("crossing"),z&&Te.focus({preventScroll:!0}),Ss()}function se(z){if(Be){le(),!j&&he&&ci(0);return}document.body.classList.toggle("cinema",z),an.querySelector("span").textContent=z?"\u9000\u51FA\u6C89\u6D78":"\u6C89\u6D78\u6A21\u5F0F",an.setAttribute("aria-pressed",String(z)),Ss(),!j&&he&&ci(0)}an.hidden=!1,an.addEventListener("click",()=>se(!document.body.classList.contains("cinema"))),document.addEventListener("keydown",z=>{z.key==="Escape"&&(Be||document.body.classList.contains("cinema"))&&se(!1)}),window.addEventListener("scroll",()=>{scrollY>80&&(Be||document.body.classList.contains("cinema"))&&se(!1)},{passive:!0});let de=[];ch&&(Cn.forEach((z,q)=>{let X=document.createElement("button");X.type="button",X.style.setProperty("--c",ks[q%ks.length]),X.innerHTML="<span>"+String(q+1).padStart(2,"0")+"</span><b></b>",X.querySelector("b").textContent=Wf[z.id]||z.title,X.setAttribute("aria-label",z.title),X.title="\u8DC3\u8FC1\u5230\uFF1A"+z.title,X.addEventListener("click",()=>vi?ee(q):Hs(q)),ch.appendChild(X),de.push(X)}),ch.hidden=!1);let fe=!1,j=!1,ie=!0,he=!1;function B(){fe&&gi.click()}let te=Uf(B);if(vi)document.querySelector("#sound").hidden=!0,an.hidden=!0;else{let z=function(q){!he||oe==="map"||Be||(bt!=null||(bt=Lf(dn,i)),q&&(P!=null||(P=Rf(bt,R))),T=q,Be=!0,an.querySelector("span").textContent="\u8FD4\u56DE\u9996\u9875",document.body.classList.add("crossing"),document.body.classList.toggle("in-reel",q),Ss(),De=0,bt.camera.add(R.group),Bt&&(Bt.passes[0].scene=bt.scene,Bt.passes[0].camera=bt.camera),q?te.startReel(le):te.preview(),B(),ci(0),uo.reset())};qt.addEventListener("click",()=>z(!1)),Te.addEventListener("click",()=>z(!0)),Xt.hidden=!1,Xt.addEventListener("click",()=>{if(oe!=="map"){if(te.preview(),B(),Be=!document.body.classList.contains("cinema"),Be&&(an.querySelector("span").textContent="\u8FD4\u56DE\u9996\u9875"),document.body.classList.toggle("crossing",Be),Ss(),Lt=$t=0,Ii=-1,Pi="leg",xs=!1,oe!=="space"||Ie[0].entry!=="VORTEX"){let q=Cn.findIndex((X,ne)=>W(ne)&&lt[ne%lt.length].entry==="VORTEX");Ie.forEach(X=>X&&H(X.grp)),G=Math.max(0,q),Ie=[Gs(new N(0,0,-1),0,G)],oe="space",Vs=!1}Zt=-1,_i(),Ws("VORTEX")}})}gi&&!vi&&(gi.hidden=!1,gi.addEventListener("click",()=>{fe=!fe,gi.classList.toggle("on",fe),gi.title=fe?"\u7EE7\u7EED\u98DE\u884C":"\u6682\u505C\u98DE\u884C",gi.setAttribute("aria-label",gi.title),fe?Uc():ie&&!document.hidden&&fo()}));let ee=z=>{Cn[z]&&window.dispatchEvent(new CustomEvent("scene:pick",{detail:{id:Cn[z].id}}))},Se=[new N(0,0,0),new N(9e4,0,0)],pe=5.6,me=1.12,He=1.18,ct=pe,ue=!1,Be=!1,Ie=[],oe="space",Ze=0,At=He,Ln=0,Zt=-1,Pi="leg",Ii=-1,Vs=!1;function Gs(z,q,X){let ne=Rn(z,Se[q],X);return ne.slot=q,ne}Ie=[Gs(new N(0,0,-1),0,K())];function _i(){Ie[1]||(Ie[1]=Gs(Ie[0].endDir,1-Ie[0].slot,Ii>=0?G=Ii:K()))}function ms(){ue=Zt>=0||oe==="map",ct=ue?1.62:pe,oe="warp",Ln=0,Zt=-1,_i()}function jr(){tt=!1,H(Ie[0].grp),Ie.shift(),oe="space",Ze=0,At=0,wn=!0,oo=!0,Vs=!0,Ii===Ie[0].course&&(Ii=-1),xs&&(xs=!1,Pi="map",Zt=0)}function Hs(z){if(De>=0&&le(),!!Cn[z]){if(B(),Ii=z,Ie[1]&&Ie[1].course!==z&&(H(Ie[1].grp),Ie[1]=null),Ie[1]||(G=z,Ie[1]=Gs(Ie[0].endDir,1-Ie[0].slot,z)),oe==="map"){Ee();return}oe==="space"&&(Pi="leg",Zt<0&&(Zt=0)),xs=!1}}function Ws(z){if(z==="MAP")return oe!=="map"&&Me(),Xs=3,!j&&he&&ci(0),!0;for(let q=0;q<8;q++){if(oe==="space"){let X=Ie[0].space,ne=z==="WARP"?-1:X.LAB.indexOf(z);if(ne>=0)return Ze=X.S[ne],At=9,Zt=-1,wn=!0,!j&&he&&ci(0),!0;ms()}if(z==="WARP")return Ln=.8,!j&&he&&ci(0),!0;jr()}return!1}let lr=new N(0,0,-26e4),bn=null,yi=null,cr=.6,gs=.62,Xs=0,Li=-1,vs=0,xs=!1,_s=[],E=z=>{let q=z%2?2420:1510,X=.82+z*ps/Cn.length;return new N(Math.cos(X)*q,0,Math.sin(X)*q)},V=new at({vertexColors:!0,uniforms:{uPR:{value:e}},transparent:!0,depthWrite:!1,blending:Ht,vertexShader:"attribute float aS; uniform float uPR; varying vec3 vC; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * aS * clamp(9000.0 / -mv.z, 0.8, 6.0); }",fragmentShader:"varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d) * 0.85, 1.0); }"}),$=new js({color:"#38e8ff",transparent:!0,opacity:.13,blending:Ht,depthWrite:!1}),Y=new at({uniforms:{uTime:s},transparent:!0,depthWrite:!1,blending:Ht,vertexShader:"attribute float aU; varying float vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uTime; varying float vU; void main(){ float d = fract(vU * 36.0 - uTime * 0.5); gl_FragColor = vec4(vec3(0.22, 0.9, 1.0) * (0.18 + 0.8 * smoothstep(0.0, 0.08, d) * smoothstep(0.55, 0.1, d)), 1.0); }"}),J=new js({color:"#ffffff",transparent:!0,opacity:.45,blending:Ht,depthWrite:!1});function be(){bn=new un,bn.position.copy(lr),t.add(bn);let z=dn?7e3:2e4,q=new Float32Array(z*3),X=new Float32Array(z*3),ne=new Float32Array(z),ce=new Ae("#ffd9a8"),re=new Ae("#8fb8ff"),xe=new Ae("#ff7cc8"),ae=new Ae;for(let we=0;we<z;we++){let Ue,ge,Le;if(Ut()<.22){let $e=Math.abs(ft())*420,nt=qe(0,ps);Ue=Math.cos(nt)*$e,Le=Math.sin(nt)*$e,ge=ft()*150*Math.exp(-$e/600),ae.copy(ce).lerp(re,Math.min(1,$e/1400))}else{let $e=Math.pow(Ut(),.75),nt=300+$e*3e3,je=(Ut()<.5?0:Math.PI)+2.1*Math.log(nt/300)+ft()*.22,Ct=40+nt*.06;Ue=Math.cos(je)*nt+ft()*Ct,Le=Math.sin(je)*nt+ft()*Ct,ge=ft()*(55-$e*30),ae.copy(ce).lerp(re,Math.min(1,$e*1.6)),Ut()<.04&&ae.copy(xe)}q.set([Ue,ge,Le],we*3),X.set([ae.r,ae.g,ae.b],we*3),ne[we]=.6+Math.pow(Ut(),6)*3.5}let Ne=new Dt;Ne.setAttribute("position",new Gt(q,3)),Ne.setAttribute("color",new Gt(X,3)),Ne.setAttribute("aS",new Gt(ne,1));let Je=new fi(Ne,V);Je.frustumCulled=!1,bn.add(Je);let et=[];[1e3,2e3,3e3].forEach(we=>{for(let Ue=0;Ue<128;Ue++){let ge=Ue/128*ps,Le=(Ue+1)/128*ps;et.push(Math.cos(ge)*we,0,Math.sin(ge)*we,Math.cos(Le)*we,0,Math.sin(Le)*we)}});for(let we=0;we<12;we++){let Ue=we/12*ps;et.push(Math.cos(Ue)*300,0,Math.sin(Ue)*300,Math.cos(Ue)*3300,0,Math.sin(Ue)*3300)}for(let we=0;we<120;we++){let Ue=we/120*ps,ge=we%10?3300:3220;et.push(Math.cos(Ue)*ge,0,Math.sin(Ue)*ge,Math.cos(Ue)*3360,0,Math.sin(Ue)*3360)}let Ye=new Dt;if(Ye.setAttribute("position",new Gt(new Float32Array(et),3)),bn.add(new rs(Ye,$)),Cn.length>1){let we=Cn.map(($e,nt)=>E(nt).setY(6)),Ue=new Ps(we,!0,"centripetal"),ge=Ue.getSpacedPoints(600),Le=new Dt().setFromPoints(ge);Le.setAttribute("aU",new Gt(new Float32Array(ge.map(($e,nt)=>nt/600)),1)),bn.add(new Qs(Le,Y))}Cn.forEach((we,Ue)=>{let ge=new Ae(ks[Ue%ks.length]),Le=new un;Le.position.copy(E(Ue)),bn.add(Le);let $e=new di(new ti({map:o,color:ge,transparent:!0,blending:Ht,depthWrite:!1}));$e.scale.setScalar(300),Le.add($e);let nt=new di(new ti({map:l,color:ge,transparent:!0,blending:Ht,depthWrite:!1,opacity:.8}));nt.scale.setScalar(380),Le.add(nt);let je=new Dt;je.setAttribute("position",new Gt(new Float32Array([0,0,0,0,340,0]),3)),Le.add(new rs(je,J));let Ct=document.createElement("button");Ct.type="button",Ct.className="mlabel",Ct.style.setProperty("--c",ks[Ue%ks.length]),Ct.innerHTML="<i></i><b></b><em></em>",Ct.querySelector("i").textContent=String(Ue+1).padStart(2,"0")+" \xB7 "+Hf[lt[Ue%lt.length].pt].name,Ct.querySelector("b").textContent=Wf[we.id]||we.title,Ct.querySelector("em").textContent=(we.chapters.length?we.chapters.length+" \u9875 \xB7 ":"")+"\u8DC3\u8FC1\u524D\u5F80",Ct.title="\u8DC3\u8FC1\u5230\uFF1A"+we.title,Ct.addEventListener("click",()=>{vs=0,Hs(Ue)}),kf.appendChild(Ct),_s.push({node:Le,glow:$e,lab:Ct,top:new N(0,340,0),dim:!1})}),yi=new di(new ti({map:l,color:"#ffffff",transparent:!0,blending:Ht,depthWrite:!1})),bn.add(yi),ze()}function ze(){_s.forEach((z,q)=>{let X=W(q);z.lab.classList.toggle("dim",!X),z.glow.material.opacity=X?1:.25})}function Me(){bn||be(),oe="map",Xs=0,Li=-1,vs=0,Zt=-1,wn=!0,oo=!0,ds.classList.add("map-on"),Ss(),fs&&(fs.querySelector("span").textContent="\u8FD4\u56DE\u5DE1\u822A",fs.classList.add("on"))}function Ee(){oe==="map"&&Li<0&&(Li=0)}function Ge(){if(Be&&le(),B(),oe==="map"){Ee();return}oe==="space"?(Pi="map",Zt<0&&(Zt=0)):xs=!0}fs&&!vi&&(fs.hidden=!1,fs.addEventListener("click",Ge)),document.addEventListener("keydown",z=>{z.key==="Escape"&&oe==="map"&&!(document.activeElement&&document.activeElement.tagName==="INPUT")&&Ee()});let We=new N,ot=new N,Ve=new N,ht=new N,Jt=new N,Pt=new N,Ot=new yt,on=new Yn,ke=new Yn,yn=new Yn,wt=new N(0,0,1),ai=60,Et=120,Ji=0,oi=0,wn=!0,it=1,It=1,ln=!1,Lt=0,$t=0,Fn=!1,ys=0,Qr=0;Jr.addEventListener("pointerdown",z=>{Fn=!0,ys=z.clientX,Qr=z.clientY,z.pointerType==="mouse"&&Jr.setPointerCapture(z.pointerId)}),Jr.addEventListener("pointermove",z=>{if(Fn){if(oe==="map"){cr+=(z.clientX-ys)*.005,gs=En.clamp(gs+(z.clientY-Qr)*.004,.36,1.3),vs=0,ys=z.clientX,Qr=z.clientY;return}Lt=En.clamp(Lt+(z.clientX-ys)*.004,-1,1),$t=En.clamp($t+(z.clientY-Qr)*.003,-.6,.6),ys=z.clientX,Qr=z.clientY}});let uh=()=>{Fn=!1};Jr.addEventListener("pointerup",uh),Jr.addEventListener("pointercancel",uh);let Bt=null,Wn=null;!dn&&i.extensions.has("EXT_color_buffer_float")&&(Bt=new Ec(i,new sn(1,1,{type:vn})),Bt.addPass(new Cc(t,n)),Bt.addPass(new Zr(new Fe(256,256),.42,.51,.8)),Wn=new zs({uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uCenter:{value:new Fe(.5,.5)},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; uniform float uT; varying vec2 vUv;
        void main(){ vec2 d = vUv - uCenter; float kz = uSpeed * 0.07;
          float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 12; i++) { float s = 1.0 - kz * (float(i) + jit) / 12.0;
            acc.r += texture2D(tDiffuse, clamp(uCenter + d * (s - 0.005 * uSpeed), 0.001, 0.999)).r;
            acc.g += texture2D(tDiffuse, clamp(uCenter + d * s, 0.001, 0.999)).g;
            acc.b += texture2D(tDiffuse, clamp(uCenter + d * (s + 0.005 * uSpeed), 0.001, 0.999)).b; }
          vec3 c = acc / 12.0; c *= smoothstep(1.35, 0.35, length((vUv - 0.5) * vec2(1.25, 1.0)));
          c += (jit - 0.5) / 160.0;   // dither: hides banding in dark gradients
          float gr = fract(sin(dot(gl_FragCoord.xy + fract(uT * 7.13) * 91.7, vec2(12.9898, 78.233))) * 43758.5453);
          c += (gr - 0.5) * 0.003 * (0.35 + dot(c, vec3(0.3, 0.5, 0.2)));   // film grain
          gl_FragColor = vec4(c, 1.0); }`}),Bt.addPass(Wn),Bt.addPass(new Rc),Bt.addPass(new Pc));function hh(z,q){it=Math.max(1,Math.round(z)),It=Math.max(1,Math.round(q)),i.setSize(it,It,!1),Bt&&(Bt.setPixelRatio(e),Bt.setSize(it,It)),Ss(),!j&&he&&ci(0)}function Ss(z=0){ln=it>=900&&it/It>1.15;let X=Be||ds.classList.contains("map-on")||document.body.classList.contains("cinema")?z:1,ne=.5+(ln?.19:0)*X,ce=.5+(ln?.044:.19)*X;n.setViewOffset(it,It,it*(.5-ne),It*(ce-.5),it,It),U.uAspect.value=it/It,i.getDrawingBufferSize(O.uSize.value),O.uCenter.value.set(ne,ce),U.uCenter.value.copy(O.uCenter.value),Wn&&Wn.uniforms.uCenter.value.copy(O.uCenter.value)}window.__scene={setMatch(z){k=z!=null&&z.length?z:null,de.forEach((q,X)=>q.classList.toggle("dim",!W(X))),bn&&ze(),oe==="space"&&Ii<0&&Ie[1]&&!W(Ie[1].course)&&(H(Ie.pop().grp),G=Ie[0].course)},openMap:Ge,focus(z){let q=Cn.findIndex(X=>X.id===z);q>=0&&Hs(q)},jump:Hs,camera:n,goto:Ws,advance(z){for(let q=0;q<z*60;q++)ci(1/60,!0);ci(0)},info(){if(T)return{seg:"reel",lab:"REEL",time:De};if(De>=0)return{seg:"lift",lab:"LIFT",time:De};let z=Ie[0].space,q=Xe(z,Ze);return{seg:oe,lab:oe==="warp"?"WARP":oe==="map"?"MAP":z.LAB[q.lo],course:Ie[0].course,planet:Ie[0].pt.name,entry:Ie[0].entry,s:Math.round(Ze),len:Math.round(z.len),k:+dh.toFixed(3)}},tick(z){ci(z,!0)},pause(){!fe&&gi&&gi.click()},play(){fe&&gi&&gi.click()}};let oo=!1,dh=0,lo=Math.cos(50*Math.PI/180),li=0,fh=!0,ph=0,mh="",co=-1,Lc=1;function ci(z,q){if(T){if(q)return;De=te.reelTime();let ut=P.update(De,it/It,O.uSize.value.y);ds.style.setProperty("--fade",ut.fade),ds.style.setProperty("--elapsed",Math.min(1,De/32)),Wn&&(Wn.uniforms.uSpeed.value=ut.blur,Wn.uniforms.uT.value=De),Bt?Bt.render():i.render(bt.scene,bt.camera);return}if(li+=z,s.value=li,De>=0){if(De+=z,De<Tc){let ut=Oe(De,29.6,Tc),pt=Oe(De,31,Tc);if(R.update(z,{k:pt,rush:ut,phase:0,exiting:!1,twist:1,flash:.85*Oe(pt,.69,1),aimX:0,aimY:0}),q)return;let kt=bt.update(De,it/It,O.uSize.value.y);Wn&&(Wn.uniforms.uSpeed.value=kt,Wn.uniforms.uT.value=li),Bt?Bt.render():i.render(bt.scene,bt.camera),te.lift(De);return}Z(),Zt=-1,xs=!1,tt=!0,Lc=1,ms()}oe==="warp"&&(Ln+=z,Ln>=ct&&Ie[1]&&jr()),oe==="map"&&(Xs+=z,vs+=z,Li>=0&&(Li+=z),vs>45&&Ee(),Li>=.7&&(ds.classList.remove("map-on"),Ss(),fs&&(fs.querySelector("span").textContent="\u661F\u56FE",fs.classList.remove("on")),ms()));let X=Ie[0],ne=X.space,ce=0,re=0;if(oe==="space"){At+=z,Vs&&At>He+.8&&(Vs=!1,_i());let ut=Zt>=0?1+2.5*Oe(Zt,0,me):1,pt=ye(ne,Ze,"spd")*ut,kt=X.entry==="VORTEX"&&ne.len-Ze<1020&&Zt<0;kt&&(pt=100+600*(1-(ne.len-Ze)/1020)**2),Et+=(pt-Et)*Math.min(1,z*1.8),(wn||kt)&&(Et=pt),vi||(Ze+=Et*z),Zt>=0&&(Zt+=z);let cn=(ne.len-Ze)/Math.max(Et,1),Kn=X.entry==="HYPER"?1.9:X.entry==="VORTEX"?1.08:0;Kn&&(ce=xi(kt?1-(ne.len-Ze)/350:1-cn/Kn)),Zt>=0&&(ce=Math.max(ce,xi(Zt/me))),re=1-Oe(At,0,He),ce>.001&&(Lc=X.twist),(Ze>=ne.len||Zt>=me)&&(Ze=Math.min(Ze,ne.len),Zt>=me&&Pi==="map"?Me():ms())}else oe==="warp"?Et+=(720-Et)*Math.min(1,z*2):Et+=(0-Et)*Math.min(1,z*3);let xe=oe==="warp",ae=oe==="map",Ne=vi?0:xe?1:ae?Math.max(1-Oe(Xs,0,.9),xi(Li/.7)):Math.max(Oe(ce,0,1),re);bn&&(bn.visible=ae);let Je=Math.max(0,ne.len-Ze),et=!vi&&!ae&&!xe&&X.entry==="VORTEX"&&Zt<0,Ye=et?1-Oe(Je,60,935):0,we=re>0||ae&&Li<0,Ue=xe?xi(Ln/ct):we?1:0,ge=vi?0:ae?Ne*.25:xe?1:Math.max(Ye**2,ce,At<He?1-Oe(At,.18,He):0),Le=xe?.85*Math.exp(-Ln*6)+.44*Oe(Ue,.91,1):ae?0:we?.44*Math.exp(-At*3):.85*Oe(ce,.69,1);Be&&!xe&&(ae||At>3.3&&At<4.5)?le():Be&&!xe&&At>2.25&&At<3.4&&Ss(Oe(At,2.25,3.3)),X.grp.visible=!xe&&!ae,h.visible=!xe;let $e=0;if(ae)!Fn&&vs>4&&!kf.matches(":hover, :focus-within")&&(cr+=z*.03,bn.rotation.y+=z*.008),We.set(Math.cos(cr)*Math.cos(gs),Math.sin(gs),Math.sin(cr)*Math.cos(gs)).multiplyScalar(dn?9200:6e3).add(lr),ot.copy(lr),Pt.copy(ao);else if(!xe){Q(ne,Ze,We);let ut=En.clamp(Et*.35,18,90);Q(ne,Ze+ut,ot);let pt=ye(ne,Ze,"wP"),kt=ye(ne,Ze,"wG");pt>.001&&ot.lerp(ve.subVectors(X.C,We).setLength(ut).add(We),pt),kt>.001&&ot.lerp(X.G1,kt),Re.subVectors(ve.copy(Q(ne,Ze+ut,_e)),We).normalize(),ve.subVectors(ot,We);let cn=ve.length(),Kn=ve.normalize().dot(Re);Kn<lo&&(ve.addScaledVector(Re,-Kn).normalize(),ot.copy(We).addScaledVector(Re,lo*cn).addScaledVector(ve,Math.sqrt(1-lo*lo)*cn));let ta=ye(ne,Ze,"rad");Pt.copy(ao).lerp(ve.subVectors(We,X.C).normalize(),ta).normalize(),Q(ne,Ze+25,Re),Jt.subVectors(ot,We).normalize();let po=ve.crossVectors(Jt,Pt).normalize();$e=En.clamp(-Re.sub(We).normalize().dot(po)*.26,-.19,.19)}if(Ot.lookAt(We,ot,Pt),on.setFromRotationMatrix(Ot),Ji+=($e-Ji)*Math.min(1,z*2.5),wn&&(Ji=$e),yn.setFromAxisAngle(wt,Ji),on.multiply(yn),wn?ke.copy(on):z&&ke.slerp(on,1-Math.exp(-z*3.2)),n.position.copy(We),n.quaternion.copy(ke),!Fn){let ut=Math.pow(.1,z);Lt*=ut,$t*=ut}et&&n.rotateZ(X.twist*.32*Ye);let nt=vi||ae?0:xe?.004:.0025*xi((Et-140)/260);n.rotateY(-Lt+(Math.sin(li*17.3)+Math.sin(li*9.1))*nt),n.rotateX(-$t+(Math.sin(li*13.7+1.1)+Math.sin(li*6.3))*nt);let je=ln?44:69,Ct=ae?dn?62:50:je+xi((Et-65)/340)*29;if(et&&Je<1020){let ut=Oe(1020-Je,0,570);Ct=En.lerp(Ct,je-8+10*Ye,ut)}let Xn=(ln?87:100)+9*Math.sin(Ue*Math.PI*2)+8*Le;if(Ct=En.lerp(Ct,Xn,Ne),ai+=(Ct-ai)*(1-Math.exp(-z*(3+9*ge))),wn&&!oo&&(ai=Ct),oo=!1,dh=Ne,n.fov=ai,n.updateProjectionMatrix(),n.updateMatrixWorld(),wn||!z?ht.set(0,0,0):ht.subVectors(We,Ve).divideScalar(z),ht.length()>3e3&&ht.set(0,0,0),Ve.copy(We),n.getWorldDirection(Jt),wn=!1,X.terrain){let ut=!xe&&!ae&&We.distanceTo(X.C)-X.R<210;X.terrain.visible=ut,X.clouds.forEach(pt=>{pt.visible=ut})}if(X.lens){let ut=1-Oe(ne.len-Ze,1050,1700);X.lens.visible=ut>0,X.debris&&(X.debris.visible=ut>0&&Je>120),X.lens.material.uniforms.uFade.value=ut}for(let ut of X.vols)ut.worldToLocal(ut.material.uniforms.uCamL.value.copy(n.position));h.position.copy(n.position),c.position.copy(n.position).addScaledVector(X.sun,1e3),c.target.position.copy(n.position),x.position.copy(n.position).addScaledVector(X.sun,15e3),y.position.copy(x.position),x.visible=y.visible=Ne<.98&&!ae;let qn=X.terrain&&!ae&&!xe?1-Oe(We.distanceTo(X.C)-X.R,14,124):0;h.material.uniforms.uAir.value=qn,h.material.uniforms.uUp.value.subVectors(n.position,X.C).normalize(),d.uniforms.uCam.value.copy(n.position),d.uniforms.uA.value=(1-Ne)*(1-qn),f.uniforms.uCam.value.copy(n.position);let ea=ht.length();f.uniforms.uDir.value.copy(ea>1?ve.copy(ht).normalize():Jt),f.uniforms.uLen.value=En.clamp(ea*.06,0,120),f.uniforms.uA.value=xi((ea-74)/300)*.55,R.update(z,{k:Ne,rush:ge,phase:Ue,exiting:we,twist:Lc,flash:Le,manual:ue,aimX:Lt*.18+Math.sin(31*li)*.007*Le,aimY:-$t*.22+Math.sin(22*li)*.009*Le}),C.value=xe&&!ue&&!tt&&X.entry==="HOLE"?xi(1-Ln/.46):0,L.visible=C.value>.01;let vt=0;if(Ne<.99&&!ae&&Jt.dot(X.sun)>.1){ve.copy(n.position).addScaledVector(X.sun,1e4).project(n);let ut=Math.max(Math.abs(ve.x),Math.abs(ve.y));if(ut<1.3){Re.subVectors(n.position,X.C);let pt=Re.dot(X.sun),kt=Math.sqrt(Math.max(0,Re.lengthSq()-pt*pt));vt=(pt<0?Oe(kt,X.R,X.R*1.08):1)*(1-Ne)*(1-Oe(ut,.9,1.3)),U.uSun.value.set(ve.x*.5+.5,ve.y*.5+.5)}}if(U.uI.value=vt,D.visible=vt>.01,Wn){let ut=xe?.082+.51*Le:.42*xi((Et-140)/480)+.8*Le;oi+=(ut-oi)*Math.min(1,(z||1)*9),Wn.uniforms.uSpeed.value=vi?0:oi,Wn.uniforms.uT.value=li}let zt=Xe(ne,Ze),Bn=xe?"WARP":ae?"MAP":ne.LAB[zt.lo],Sn=X.ringN?ve.subVectors(We,X.C).dot(X.ringN):1/0;if(q||te.frame(z,X,Bn,ne.len-Ze,Et,Sn,Zt>=0&&Pi==="leg",Ne,Ue,ue),(ph+=z)>.1||!z){ph=0;let pt=(xe||Zt>=0||["VORTEX","HOLE","JUMP"].includes(Bn))&&Ie[1]?Ie[1].course:X.course,kt=Cn[pt],cn=Ii>=0&&!xe?"\u51C6\u5907\u8DC3\u8FC1":t_[Bn];$r&&kt&&mh!==cn+pt&&(mh=cn+pt,$r.hidden=!1,$r.innerHTML='<span class="k"></span><b></b>',$r.querySelector(".k").textContent=ae?"\u661F\u56FE":String(pt+1).padStart(2,"0")+"  /  "+cn,$r.querySelector("b").textContent=ae?"\u8FD4\u56DE\u5DE1\u822A":kt.title,$r.onclick=ae?Ge:()=>ee(pt)),co!==X.course&&(de[co]&&de[co].classList.remove("on"),de[X.course]&&de[X.course].classList.add("on"),co=X.course),Vf&&(Vf.textContent=String(Math.round(Et*10)).padStart(4,"0")+" KM/S")}if(!q){if(ae){bn.updateMatrixWorld();let ut=_s[X.course];ut&&(yi.position.copy(ut.node.position),yi.scale.setScalar(520+90*Math.sin(li*3)),yi.material.opacity=.5+.3*Math.sin(li*3));let pt=[];_s.forEach((kt,cn)=>{ve.copy(kt.top).applyMatrix4(kt.node.matrixWorld).project(n);let Kn=Ne<.6;if(kt.lab.style.visibility=Kn?"visible":"hidden",Kn){let ta=ln?144:78,po=ln?76:35,Fc=En.clamp((ve.x*.5+.5)*it,ta/2+5,it-ta/2-5),yh=ln?158:120,Sh=It-(ln?158:170),Mh=En.clamp((.5-ve.y*.5)*It,yh,Sh),mo=Mh;for(let go=1;go<2*_s.length&&pt.some(bh=>Math.abs(bh.x-Fc)<ta&&Math.abs(bh.y-mo)<po);go++)mo=En.clamp(Mh+(go%2?-1:1)*Math.ceil(go/2)*po,yh,Sh);pt.push({x:Fc,y:mo}),kt.lab.style.transform="translate("+Fc.toFixed(1)+"px,"+mo.toFixed(1)+"px) translate(-50%,-100%)"}kt.lab.classList.toggle("here",cn===X.course)})}Bt?Bt.render():i.render(t,n),fh&&(fh=!1,window.__sceneOK=!0,document.documentElement.classList.add("gl-on"))}}let uo=new er,Dc=0,ho=0,gh=0,Nc=performance.now();function vh(z){Dc=requestAnimationFrame(vh),uo.update(z);let q=En.clamp(uo.getDelta(),0,De>=0?.18:.05);if(ho<90){ho++;let X=z-Nc;Nc=z,ho>10&&(gh+=X),ho===90&&gh/80>30&&(Bt&&(Bt.passes.forEach(ne=>ne.dispose()),Bt.dispose(),Bt=Wn=null),e=1,i.setPixelRatio(1),i.setSize(it,It,!1),d.uniforms.uPR.value=V.uniforms.uPR.value=1,i.getDrawingBufferSize(O.uSize.value))}ci(q)}function fo(){j||vi||fe||!he||(j=!0,te.run(!0),uo.reset(),Nc=performance.now(),Dc=requestAnimationFrame(vh))}function Uc(){j=!1,te.run(!1),cancelAnimationFrame(Dc)}new IntersectionObserver(z=>{ie=z[0].isIntersecting,ie&&!document.hidden?fo():Uc()}).observe(ds),document.addEventListener("visibilitychange",()=>{ie&&!document.hidden?fo():Uc()}),new ResizeObserver(z=>{let q=z[0].contentRect;hh(q.width,q.height)}).observe(ds),R.group.visible=!0,D.visible=!0;let On=new un;t.add(On);{let z=new Dt;z.setAttribute("position",new Gt(new Float32Array(9),3)),z.setAttribute("aEdge",new Gt(new Float32Array(3),1)),z.setAttribute("aPh",new Gt(new Float32Array(3),1)),z.setAttribute("color",new Gt(new Float32Array(9),3));let q=new ni(1,1,1),X=new Vn(1,8,6);[m,_,S,b,p,M].forEach(ce=>On.add(new mt(q,ce))),On.add(new fi(z,V)),On.add(new rs(z,$)),On.add(new Qs(z,Y)),On.add(new rs(z,J)),On.add(new di(new ti({map:o,transparent:!0,blending:Ht,depthWrite:!1}))),[u,v].forEach(ce=>On.add(new mt(z,ce)));let ne=new ki(I[0],F,1);ne.setMatrixAt(0,new yt),ne.setColorAt(0,new Ae),On.add(ne),On.add(new mt(X,new Ai({color:0,side:gn}))),On.add(new mt(X,new Ai({color:16777215,transparent:!0,blending:Ht,depthWrite:!1}))),On.add(new di(new ti({map:l,transparent:!0,blending:Ht,depthWrite:!1}))),On.position.copy(n.position).add(new N(0,0,-50)),On.traverse(ce=>{ce.frustumCulled=!1})}let xh=()=>{t.remove(On),hh(ds.clientWidth,ds.clientHeight),he=!0,qt.hidden=Te.hidden=vi,ci(0),ie&&!document.hidden&&fo()};Bt&&i.setRenderTarget(Bt.renderTarget1);let _h=[i.compileAsync?i.compileAsync(t,n):Promise.resolve()];if(Bt&&i.setRenderTarget(null),Bt&&i.compileAsync){let z=new Oi,q=new An(2,2),X=new Set,ne=ce=>{if(ce&&ce.isMaterial&&!X.has(ce)){X.add(ce);let re=new mt(q,ce);re.frustumCulled=!1,z.add(re)}};Bt.passes.forEach(ce=>Object.values(ce).forEach(re=>{Array.isArray(re)?re.forEach(ne):ne(re),re&&re.material&&ne(re.material)})),_h.push(i.compileAsync(z,n))}Promise.all(_h).then(xh,xh)}var Xf=()=>{try{u_()}catch(i){console.warn("3D scene disabled: "+(i&&(i.stack||i.message)||i))}};"requestIdleCallback"in window?requestIdleCallback(Xf,{timeout:600}):setTimeout(Xf,60);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
