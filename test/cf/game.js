(()=>{var xm=Object.defineProperty;var vm=(i,t)=>{for(var e in t)xm(i,e,{get:t[e],enumerable:!0})};var Af=0,oh=1,Tf=2;var ya=1,Rf=2,Ir=3,Ti=0,Ye=1,An=2,Ws=0,Lr=1,ch=2,lh=3,hh=4,ds=5;var qs=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,Ri=201,Nf=202,zf=203,uh=204,Dr=205,Of=206,Uf=207,Ff=208,kf=209,Bf=210,Gf=211,Hf=212,Vf=213,Wf=214,To=0,Ro=1,Co=2,Er=3,Po=4,Io=5,Lo=6,Do=7,fh=0,qf=1,Xf=2,Jn=0,dh=1,ph=2,mh=3,gh=4,xh=5,vh=6,bh=7;var yh=300,Yi=301,ps=302,_a=303,Ma=304,wr=1e3,Kn=1001,No=1002,Ie=1003,sc=1004;var _h=1005;var Ue=1006,Kf=1007;var Ji=1008;var Un=1009,Mh=1010,Sh=1011,Nr=1012,rc=1013,Fn=1014,Tn=1015,_n=1016,ac=1017,oc=1018,Xs=1020,Eh=35902,wh=35899,Ah=1021,Ks=1022,kn=1023,_i=1026,Ci=1027,Th=1028,cc=1029,ms=1030,lc=1031;var hc=1033,Sa=33776,Ea=33777,wa=33778,Aa=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37488,bc=37489,Ta=37490,yc=37491,_c=37808,Mc=37809,Sc=37810,Ec=37811,wc=37812,Ac=37813,Tc=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,zc=36492,Oc=36494,Uc=36495,Fc=36283,kc=36284,Ra=36285,Bc=36286;var ra=2300,zo=2301,wo=2302,eh=2303,nh=2400,ih=2401,sh=2402;var jf=3200;var Rh=0,Yf=1,Bn="",Nn="srgb",Us="srgb-linear",aa="linear",Ee="srgb";var Ao=7680;var Jf=519,Zf=512,$f=513,Qf=514,Ca=515,td=516,ed=517,Ch=518,Ph=519,nd=35044,Pa=35048;var li="300 es",jn=2e3,oa=2001;function bm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ym.Float16Array=Float16Array);function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=ca("canvas");return i.style.display="block",i}var ef={},Ar=null;function Ih(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=sd(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=sd(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in ef||(ef[t]=!0,ne(...i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[To]:To,[Co]:Lo,[Po]:Po,[Er]:Io,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Io]:Er},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,Oo=180/Math.PI;function Ia(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Mm(i,t){return(i%t+t)%t}function Dl(i,t,e){return(1-e)*i+e*t}function Gc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Em(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uh=class Uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var oe=Uh,Si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==m||h!==v){let x=c*f+l*m+h*v+u*y;x<0&&(f=-f,m=-m,v=-v,y=-y,x=-x);let g=1-o;if(x<.9995){let b=Math.acos(x),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,c=c*g+f*o,l=l*g+m*o,h=h*g+v*o,u=u*g+y*o}else{c=c*g+f*o,l=l*g+m*o,h=h*g+v*o,u=u*g+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*u+c*m-l*f,t[e+1]=c*v+h*f+l*u-o*m,t[e+2]=l*v+h*m+o*f-c*u,t[e+3]=h*v-o*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"YZX":this._x=f*h*u+l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u-f*m*v;break;case"XZY":this._x=f*h*u-l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u+f*m*v;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fh=class Fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fh.prototype.isVector3=!0;var Z=Fh,Nl=new Z,nf=new Si,kh=class kh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],v=n[8],y=s[0],x=s[3],g=s[6],b=s[1],M=s[4],S=s[7],A=s[2],E=s[5],d=s[8];return r[0]=a*y+o*b+c*A,r[3]=a*x+o*M+c*E,r[6]=a*g+o*S+c*d,r[1]=l*y+h*b+u*A,r[4]=l*x+h*M+u*E,r[7]=l*g+h*S+u*d,r[2]=f*y+m*b+v*A,r[5]=f*x+m*M+v*E,r[8]=f*g+m*S+v*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,m=l*r-a*c,v=e*u+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var ie=kh,zl=new ie,sf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var pe=wm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=ca("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ol(s[a].image)):r.push(Ol(s[a]))}else r=Ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Tm=0,Ul=new Z,sn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ue,a=Ji,o=kn,c=Un,l=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ia(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=yh;sn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],v=c[9],y=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(v+x)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(m+1)/2,A=(g+1)/2,E=(h+f)/4,d=(u+y)/4,w=(v+x)/4;return M>S&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=d/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-v)*(x-v)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Te=Bh,Fo=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ic=class ic{constructor(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=m,g[7]=v,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*u,v=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+v*l,e[5]=f-y*l,e[9]=-o*c,e[2]=y-f*l,e[6]=v+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,v=l*h,y=l*u;e[0]=f+y*o,e[4]=v*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=y+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,v=l*h,y=l*u;e[0]=f-y*o,e[4]=-a*u,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,m=a*u,v=o*h,y=o*u;e[0]=c*h,e[4]=v*l-m,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=m*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,v=o*c,y=o*l;e[0]=c*h,e[4]=y-f*u,e[8]=v*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*u+v,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*c,m=a*l,v=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=a*h,e[9]=m*u-v,e[2]=v*u-m,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),is.crossVectors(n,Ln),is.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),is.crossVectors(n,Ln)),is.normalize(),Qa.crossVectors(Ln,is),s[0]=is.x,s[4]=Qa.x,s[8]=Ln.x,s[1]=is.y,s[5]=Qa.y,s[9]=Ln.y,s[2]=is.z,s[6]=Qa.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],v=n[2],y=n[6],x=n[10],g=n[14],b=n[3],M=n[7],S=n[11],A=n[15],E=s[0],d=s[4],w=s[8],z=s[12],p=s[1],I=s[5],R=s[9],_=s[13],P=s[2],O=s[6],C=s[10],N=s[14],F=s[3],k=s[7],H=s[11],X=s[15];return r[0]=a*E+o*p+c*P+l*F,r[4]=a*d+o*I+c*O+l*k,r[8]=a*w+o*R+c*C+l*H,r[12]=a*z+o*_+c*N+l*X,r[1]=h*E+u*p+f*P+m*F,r[5]=h*d+u*I+f*O+m*k,r[9]=h*w+u*R+f*C+m*H,r[13]=h*z+u*_+f*N+m*X,r[2]=v*E+y*p+x*P+g*F,r[6]=v*d+y*I+x*O+g*k,r[10]=v*w+y*R+x*C+g*H,r[14]=v*z+y*_+x*N+g*X,r[3]=b*E+M*p+S*P+A*F,r[7]=b*d+M*I+S*O+A*k,r[11]=b*w+M*R+S*C+A*H,r[15]=b*z+M*_+S*N+A*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],v=t[3],y=t[7],x=t[11],g=t[15],b=c*m-l*f,M=o*m-l*u,S=o*f-c*u,A=a*m-l*h,E=a*f-c*h,d=a*u-o*h;return e*(y*b-x*M+g*S)-n*(v*b-x*A+g*E)+s*(v*M-y*A+g*d)-r*(v*S-y*E+x*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],v=t[12],y=t[13],x=t[14],g=t[15],b=e*o-n*a,M=e*c-s*a,S=e*l-r*a,A=n*c-s*o,E=n*l-r*o,d=s*l-r*c,w=h*y-u*v,z=h*x-f*v,p=h*g-m*v,I=u*x-f*y,R=u*g-m*y,_=f*g-m*x,P=b*_-M*R+S*I+A*p-E*z+d*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(o*_-c*R+l*I)*O,t[1]=(s*R-n*_-r*I)*O,t[2]=(y*d-x*E+g*A)*O,t[3]=(f*E-u*d-m*A)*O,t[4]=(c*p-a*_-l*z)*O,t[5]=(e*_-s*p+r*z)*O,t[6]=(x*S-v*d-g*M)*O,t[7]=(h*d-f*S+m*M)*O,t[8]=(a*R-o*p+l*w)*O,t[9]=(n*p-e*R-r*w)*O,t[10]=(v*E-y*S+g*b)*O,t[11]=(u*S-h*E-m*b)*O,t[12]=(o*z-a*I-c*w)*O,t[13]=(e*I-n*z+s*w)*O,t[14]=(y*M-v*A-x*b)*O,t[15]=(h*A-u*M+f*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,m=r*h,v=r*u,y=a*h,x=a*u,g=o*u,b=c*l,M=c*h,S=c*u,A=n.x,E=n.y,d=n.z;return s[0]=(1-(y+g))*A,s[1]=(m+S)*A,s[2]=(v-M)*A,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(f+g))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(v+M)*d,s[9]=(x-b)*d,s[10]=(1-(f+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let l=1/a,h=1/o,u=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),v,y;if(c)v=r/(a-r),y=a*r/(a-r);else if(o===jn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===oa)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),v,y;if(c)v=1/(a-r),y=a/(a-r);else if(o===jn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===oa)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ic.prototype.isMatrix4=!0;var we=ic,ur=new Z,ni=new we,Rm=new Z(0,0,0),Cm=new Z(1,1,1),is=new Z,Qa=new Z,Ln=new Z,af=new we,of=new Si,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,cf=new Z,fr=new Si,Hi=new we,to=new Z,ea=new Z,Im=new Z,Lm=new Si,lf=new Z(1,0,0),hf=new Z(0,1,0),uf=new Z(0,0,1),ff={type:"added"},Dm={type:"removed"},dr={type:"childadded",child:null},Fl={type:"childremoved",child:null},kl=!0,Bl=!0,Ei=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new os,n=new Si,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ie}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ea,to,this.up):Hi.lookAt(to,ea,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Hi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),dr.child=t,this.dispatchEvent(dr),dr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=t}};Ei.DEFAULT_UP=new Z(0,1,0);var oi=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(l,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;l.inputState.pinching&&f>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Mm(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return pe.workingToColorSpace(dn.copy(this),t),Math.round(me(dn.r*255,0,255))*65536+Math.round(me(dn.g*255,0,255))*256+Math.round(me(dn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Nn){pe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ls),ii.s===0&&(ii.h=Ls.h),Ls.s===0&&(Ls.h=ii.h);let n=Dl(ii.h,Ls.h,e),s=Dl(ii.s,Ls.s,e),r=Dl(ii.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ve;ve.NAMES=od;var Fs=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new Z,Vi=new Z,Hl=new Z,Wi=new Z,pr=new Z,mr=new Z,df=new Z,Vl=new Z,Wl=new Z,ql=new Z,Xl=new Te,Kl=new Te,jl=new Te,ua=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Vi.subVectors(n,e),Hl.subVectors(t,e);let a=si.dot(si),o=si.dot(Vi),c=si.dot(Hl),l=Vi.dot(Vi),h=Vi.dot(Hl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*h)*f,v=(a*h-o*c)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(a,Wi.y),c.addScaledVector(o,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Xl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(Kl,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Vi.subVectors(t,e),si.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),si.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),Vl.subVectors(t,n);let c=pr.dot(Vl),l=mr.dot(Vl);if(c<=0&&l<=0)return e.copy(n);Wl.subVectors(t,s);let h=pr.dot(Wl),u=mr.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(pr,a);ql.subVectors(t,r);let m=pr.dot(ql),v=mr.dot(ql);if(v>=0&&m<=v)return e.copy(r);let y=m*l-c*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(mr,o);let x=h*v-m*u;if(x<=0&&u-h>=0&&m-v>=0)return df.subVectors(r,s),o=(u-h)/(u-h+(m-v)),e.copy(s).addScaledVector(df,o);let g=1/(x+y+f);return a=y*g,o=f*g,e.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),no.subVectors(this.max,na),gr.subVectors(t.a,na),xr.subVectors(t.b,na),vr.subVectors(t.c,na),!Yl(zm,gr,xr,vr,no)))return!1;ss.subVectors(xr,gr),rs.subVectors(vr,xr),Ds.subVectors(gr,vr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ds.z,Ds.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ds.z,0,-Ds.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ds.y,Ds.x,0];return Yl(e,gr,xr,vr,no)?(io.crossVectors(ss,rs),e=[io.x,io.y,io.z],Yl(e,gr,xr,vr,no)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ri=new Z,eo=new cs,gr=new Z,xr=new Z,vr=new Z,ss=new Z,rs=new Z,Ds=new Z,na=new Z,no=new Z,io=new Z,Ns=new Z,zm=[1,0,0,0,1,0,0,0,1];function Yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=t.dot(Ns),l=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var We=new Z,so=new oe,Om=0,Oe=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Em(t,this.array)}};var fa=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Um=new cs,ia=new Z,Jl=new Z,wi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Jl)),this.expandByPoint(ia.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fm=0,Xn=new we,Zl=new Ei,br=new Z,Dn=new cs,sa=new cs,vi=new Z,ro=new Z,ao=new Z,zn=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,Dn.min),ao.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(Dn.min,sa.min),ao.addVectors(Dn.max,sa.max),Dn.expandByPoint(ro),Dn.expandByPoint(ao)):(Dn.expandByPoint(sa.min),Dn.expandByPoint(sa.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vi.fromBufferAttribute(o,l),c&&(br.fromBufferAttribute(t,l),vi.add(br)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new Z,c[z]=new Z;let h=new Z,u=new Z,f=new Z,m=new oe,v=new oe,y=new oe,x=new Z,g=new Z;function b(z,p,I){l[z]=l[p]=l[I]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,p),f.fromBufferAttribute(n,I),m.fromBufferAttribute(r,z),v.fromBufferAttribute(r,p),y.fromBufferAttribute(r,I),u.sub(h),f.sub(h),v.sub(m),y.sub(m);let R=1/(v.x*y.y-y.x*v.y);isFinite(R)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(R),g.copy(f).multiplyScalar(v.x).addScaledVector(u,-y.x).multiplyScalar(R),o[z].add(x),o[p].add(x),o[I].add(x),c[z].add(g),c[p].add(g),c[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,p=M.length;z<p;++z){let I=M[z],R=I.start,_=I.count;for(let P=R,O=Math.min(t.count,R+_);P<O;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new Z,A=new Z,E=new Z,d=new Z;function w(z){E.fromBufferAttribute(s,z),d.copy(E);let p=o[z];S.copy(p),S.sub(E.multiplyScalar(E.dot(p))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),A.crossVectors(d,p);let R=A.dot(c[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,R)}for(let z=0,p=n.count;z<p;++z)l[z]&&w(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,h=new Z,u=new Z;if(t)for(let f=0,m=t.count;f<m;f+=3){let v=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),m=0,v=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*h;for(let g=0;g<h;g++)f[v++]=l[m++]}return new Oe(f,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new Z,km=new Z,Bm=new ie,ai=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bm.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gm=0,ks=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=Lr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=Dr,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new Z,Ql=new Z,oo=new Z,co=new Z,Bo=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(oo),o=co.dot(this.direction),c=-co.dot(oo),l=co.lengthSq(),h=Math.abs(1-a*a),u,f,m,v;if(h>0)if(u=a*c-o,f=a*o-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let y=1/h;u*=y,f*=y,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(oo,f),m}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,m=t.z-a.z,v=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,S=Math.abs(c),A=Math.abs(l),E=Math.abs(h),d,w,z,p,I,R,_,P,O,C,N,F;if(S>=A&&S>=E?(z=c,R=u,O=v,F=g,c>=0?(d=l,w=h,p=f,I=m,_=y,P=x,C=b,N=M):(d=h,w=l,p=m,I=f,_=x,P=y,C=M,N=b)):A>=E?(z=l,R=f,O=y,F=b,l>=0?(d=h,w=c,p=m,I=u,_=x,P=v,C=M,N=g):(d=c,w=h,p=u,I=m,_=v,P=x,C=g,N=M)):(z=h,R=m,O=x,F=M,h>=0?(d=c,w=l,p=u,I=f,_=v,P=y,C=g,N=b):(d=l,w=c,p=f,I=u,_=y,P=v,C=b,N=g)),z===0)return null;let k=d/z,H=w/z,X=1/z,V=p-k*R,G=I-H*R,W=_-k*O,j=P-H*O,Y=C-k*F,ot=N-H*F,st=Y*j-ot*W,vt=V*ot-G*Y,Ct=W*G-j*V;if(s){if(st<0||vt<0||Ct<0)return null}else if((st<0||vt<0||Ct<0)&&(st>0||vt>0||Ct>0))return null;let dt=st+vt+Ct;if(dt===0)return null;let zt=X*(st*R+vt*O+Ct*F);return(dt>0?zt<0:zt>0)?null:this.at(zt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Go=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new we,zs=new Bo,lo=new wi,mf=new Z,ho=new Z,uo=new Z,fo=new Z,gf=new Z,xf=new Z,vf=new Z,po=new oe,mo=new oe,go=new oe,th=new Te,xo=new Te,bf=new Z,vo=new Z,Be=class extends Ei{constructor(t=new zn,e=new Go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){xo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(th.fromBufferAttribute(a[l],e),o?xo.addScaledVector(th,u):xo.addScaledVector(th.sub(n),u))}n.add(xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(lo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(lo,mf)===null||zs.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],g=a[x.materialIndex],b=Math.max(x.start,m.start),M=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let S=b,A=M;S<A;S+=3){let E=o.getX(S),d=o.getX(S+1),w=o.getX(S+2);s=bo(this,g,t,n,l,h,u,E,d,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=v,g=y;x<g;x+=3){let b=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=bo(this,a,t,n,l,h,u,b,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],g=a[x.materialIndex],b=Math.max(x.start,m.start),M=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let S=b,A=M;S<A;S+=3){let E=S,d=S+1,w=S+2;s=bo(this,g,t,n,l,h,u,E,d,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let x=v,g=y;x<g;x+=3){let b=x,M=x+1,S=x+2;s=bo(this,a,t,n,l,h,u,b,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Hm(i,t,e,n,s,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ti,o),c===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function bo(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",c,uo),i.getVertexAttribute("position",l,fo);let h=Hm(i,t,e,n,ho,uo,fo,bf);if(h){let u=new Z;ua.getBarycoord(bf,ho,uo,fo,u),s&&(i.getVertexAttribute("uv",o,po),i.getVertexAttribute("uv",c,mo),i.getVertexAttribute("uv",l,go),h.uv=new oe().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),r&&(i.getVertexAttribute("uv1",o,po),i.getVertexAttribute("uv1",c,mo),i.getVertexAttribute("uv1",l,go),h.uv1=new oe().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),a&&(i.getVertexAttribute("normal",o,gf),i.getVertexAttribute("normal",c,xf),i.getVertexAttribute("normal",l,vf),h.normal=new Z().addScaledVector(gf,u.x).addScaledVector(xf,u.y).addScaledVector(vf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new Z,materialIndex:0};ua.getNormal(ho,uo,fo,f.normal),h.face=f,h.barycoord=u}return h}var Cr=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ie,h=Ie,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Os=new wi,Vm=new oe(.5,.5),yo=new Z,ji=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],v=r[8],y=r[9],x=r[10],g=r[11],b=r[12],M=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-a,m-h,g-v,A-b).normalize(),s[1].setComponents(l+a,m+h,g+v,A+b).normalize(),s[2].setComponents(l+o,m+u,g+y,A+M).normalize(),s[3].setComponents(l-o,m-u,g-y,A-M).normalize(),n)s[4].setComponents(c,f,x,S).normalize(),s[5].setComponents(l-c,m-f,g-x,A-S).normalize();else if(s[4].setComponents(l-c,m-f,g-x,A-S).normalize(),e===jn)s[5].setComponents(l+c,m+f,g+x,A+S).normalize();else if(e===oa)s[5].setComponents(c,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Vm.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new we,Ho=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pa=class extends sn{constructor(t=[],e=Yi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends sn{constructor(t,e,n=Fn,s,r,a,o=Ie,c=Ie,l,h=_i,u=1){if(h!==_i&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends ci{constructor(t,e=Fn,n=Yi,s,r,a=Ie,o=Ie,c,l=_i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pr=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function v(y,x,g,b,M,S,A,E,d,w,z){let p=S/d,I=A/w,R=S/2,_=A/2,P=E/2,O=d+1,C=w+1,N=0,F=0,k=new Z;for(let H=0;H<C;H++){let X=H*I-_;for(let V=0;V<O;V++){let G=V*p-R;k[y]=G*b,k[x]=X*M,k[g]=P,l.push(k.x,k.y,k.z),k[y]=0,k[x]=0,k[g]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(V/d),u.push(1-H/w),N+=1}}for(let H=0;H<w;H++)for(let X=0;X<d;X++){let V=f+X+O*H,G=f+X+O*(H+1),W=f+(X+1)+O*(H+1),j=f+(X+1)+O*H;c.push(V,G,j),c.push(G,W,j),F+=6}o.addGroup(m,F,z),m+=F,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vo=class i extends zn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new yn(r,3)),this.setAttribute("normal",new yn(r.slice(),3)),this.setAttribute("uv",new yn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new Z,S=new Z,A=new Z;for(let E=0;E<e.length;E+=3)m(e[E+0],M),m(e[E+1],S),m(e[E+2],A),c(M,S,A,b)}function c(b,M,S,A){let E=A+1,d=[];for(let w=0;w<=E;w++){d[w]=[];let z=b.clone().lerp(S,w/E),p=M.clone().lerp(S,w/E),I=E-w;for(let R=0;R<=I;R++)R===0&&w===E?d[w][R]=z:d[w][R]=z.clone().lerp(p,R/I)}for(let w=0;w<E;w++)for(let z=0;z<2*(E-w)-1;z++){let p=Math.floor(z/2);z%2===0?(f(d[w][p+1]),f(d[w+1][p]),f(d[w][p])):(f(d[w][p+1]),f(d[w+1][p+1]),f(d[w+1][p]))}}function l(b){let M=new Z;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(b),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let b=new Z;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let S=x(b)/2/Math.PI+.5,A=g(b)/Math.PI+.5;a.push(S,1-A)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let M=a[b+0],S=a[b+2],A=a[b+4],E=Math.max(M,S,A),d=Math.min(M,S,A);E>.9&&d<.1&&(M<.2&&(a[b+0]+=1),S<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function m(b,M){let S=b*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function v(){let b=new Z,M=new Z,S=new Z,A=new Z,E=new oe,d=new oe,w=new oe;for(let z=0,p=0;z<r.length;z+=9,p+=6){b.set(r[z+0],r[z+1],r[z+2]),M.set(r[z+3],r[z+4],r[z+5]),S.set(r[z+6],r[z+7],r[z+8]),E.set(a[p+0],a[p+1]),d.set(a[p+2],a[p+3]),w.set(a[p+4],a[p+5]),A.copy(b).add(M).add(S).divideScalar(3);let I=x(A);y(E,p+0,b,I),y(d,p+2,M,I),y(w,p+4,S,I)}}function y(b,M,S,A){A<0&&b.x===1&&(a[M]=b.x-1),S.x===0&&S.z===0&&(a[M]=A/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var xa=class i extends Vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var va=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,m=[],v=[],y=[],x=[];for(let g=0;g<h;g++){let b=g*f-a;for(let M=0;M<l;M++){let S=M*u-r;v.push(S,-b,0),y.push(0,0,1),x.push(M/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let M=b+l*g,S=b+l*(g+1),A=b+1+l*(g+1),E=b+1+l*g;m.push(M,S,E),m.push(S,A,E)}this.setIndex(m),this.setAttribute("position",new yn(v,3)),this.setAttribute("normal",new yn(y,3)),this.setAttribute("uv",new yn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_f(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var cd={clone:js,merge:pn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yn=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wo=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,c=2*n-e;break;case sh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),y=v*v,x=y*v,g=-f*x+2*f*y-f*v,b=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*v+1,M=(-1-m)*x+(1.5+m)*y+.5*v,S=m*x-m*y;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+b*a[l+A]+M*a[c+A]+S*a[u+A];return r}},Ko=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},jo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(n-e)/(s-e),y=1-v;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*v;return r}let f=o*2,m=t-1;for(let v=0;v!==o;++v){let y=a[l+v],x=a[c+v],g=m*f+v*2,b=u[g],M=u[g+1],S=t*f+v*2,A=h[S],E=h[S+1],d=jm(n,e,b,A,s);r[v]=ld(d,y,M,E,x)}return r}};function ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Km(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ld(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Km(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&_m(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let v=0;v!==n;++v){let y=e[u+v];if(y!==e[f+v]||y!==e[m+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=zo;var hs=class extends On{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ra;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var Zo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var $o=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Si.slerpFlat(r,0,a,l-o,a,l,c);return r}},ba=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends On{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ra;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],v=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=new Z,So=new Si,bi=new Z,Gs=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,So,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mo,So,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new Z,Ef=new oe,wf=new oe,bn=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,wf),e.subVectors(wf,Ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vs=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _r=-90,Mr=1,fs=class extends Ei{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(_r,Mr,t,e);s.layers=this.layers,this.add(s);let r=new bn(_r,Mr,t,e);r.layers=this.layers,this.add(r);let a=new bn(_r,Mr,t,e);a.layers=this.layers,this.add(a);let o=new bn(_r,Mr,t,e);o.layers=this.layers,this.add(o);let c=new bn(_r,Mr,t,e);c.layers=this.layers,this.add(c);let l=new bn(_r,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},nc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nh="\\[\\]\\.:\\/",Ym=new RegExp("["+Nh+"]","g"),zh="[^"+Nh+"]",Jm="[^"+Nh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",zh),$m=/(WCOD+)?/.source.replace("WCOD",Jm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),e0=new RegExp("^"+Zm+$m+Qm+t0+"$"),n0=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],rh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(e.objectIndex)||Eo.includes(s)||Eo.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=rh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Gh=class Gh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var ah=Gh;function Oh(i,t,e,n){let s=i0(n);switch(e){case Ah:return i*t;case Th:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Ks:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case vc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case Ta:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zc:case Oc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case Un:case Mh:return{byteLength:1,components:1};case Nr:case Sh:case _n:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Fn:case rc:case Tn:return{byteLength:4,components:1};case Eh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,u),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let m=0;for(let v=1;v<f.length;v++){let y=f[m],x=f[v];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,f[m]=x)}f.length=m+1;for(let v=0,y=f.length;v<y;v++){let x=f[v];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,sg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:c0,alphamap_pars_fragment:l0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:b0,bumpmap_pars_fragment:y0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:E0,color_fragment:w0,color_pars_fragment:A0,color_pars_vertex:T0,color_vertex:R0,common:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:z0,colorspace_pars_fragment:O0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:k0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:q0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Y0,lights_pars_begin:J0,lights_toon_fragment:$0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:bg,morphnormal_vertex:yg,morphtarget_pars_vertex:_g,morphtarget_vertex:Mg,normal_fragment_begin:Sg,normal_fragment_maps:Eg,normal_pars_fragment:wg,normal_pars_vertex:Ag,normal_vertex:Tg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:zg,project_vertex:Og,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:qg,skinning_pars_vertex:Xg,skinning_vertex:Kg,skinnormal_vertex:jg,specularmap_fragment:Yg,specularmap_pars_fragment:Jg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Qg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:cx,cube_vert:lx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distance_vert:dx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:vx,meshbasic_vert:bx,meshbasic_frag:yx,meshlambert_vert:_x,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:Ex,meshnormal_vert:wx,meshnormal_frag:Ax,meshphong_vert:Tx,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:zx,shadow_frag:Ox,sprite_vert:Ux,sprite_frag:Fx},Ys=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ws});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Ue),new fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fs(1,10,null),this._boxMesh=new Be(new Pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(i,t,e){return new Ys(i,{minFilter:Ji,generateMipmaps:t,type:_n,colorSpace:Us,depthBuffer:e})}function Or(i,t,e){return new Ai({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Ye,blending:Ws,depthTest:!1,depthWrite:!1})}function ud(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kx=256,dd=256,Bx=512,Wh=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gc(6/r),16),kx),o=Math.min(2*a,dd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qc(a,!1,!1),n.texture.minFilter=Ue);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gc(s),dd),Bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ot={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ii={basic:{uniforms:pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:pn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:pn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:pn([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:pn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:pn([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:pn([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:pn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:pn([Ot.lights,Ot.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ii.physical={uniforms:pn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Hc={r:0,b:0,g:0},Hx=new we,Dd=new ie;Dd.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t,e,n,s,r){let a=new ve(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,m=new WeakMap,v=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let d=E.mapping;(d===Yi||d===ps||d===_a||d===Ma)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(A):E=t.get(E)}return E}function x(A){let E=A.background,d=m.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(A,d));let w=A.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==w){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;v===null&&(v=new Wh(i)),d.renderTarget=v.fromTexture(E,w,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=w}return d.renderTarget.texture}function g(A){let E=!1,d=y(A);d===null?M(a,o):d&&d.isColor&&(M(d,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,E){let d=y(E);d&&d.isCubeTexture?(l===void 0&&(l=new Be(new Pr(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:js(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,z,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dd),l.material.toneMapped=pe.getTransfer(d.colorSpace)!==Ee,(h!==d||u!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Be(new va(2,2),new Ai({name:"BackgroundMaterial",uniforms:js(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=pe.getTransfer(d.colorSpace)!==Ee,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function M(A,E){A.getRGB(Hc,Dh(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,E,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:b,dispose:S}}function Wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,R,_,P,O){let C=!1,N=u(I,P,_,R);r!==N&&(r=N,l(r.object)),C=m(I,P,_,O),C&&v(I,P,_,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,S(I,R,_,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,R,_,P){let O=P.wireframe===!0,C=n[R.id];C===void 0&&(C={},n[R.id]=C);let N=I.isInstancedMesh===!0?I.id:0,F=C[N];F===void 0&&(F={},C[N]=F);let k=F[_.id];k===void 0&&(k={},F[_.id]=k);let H=k[O];return H===void 0&&(H=f(c()),k[O]=H),H}function f(I){let R=[],_=[],P=[];for(let O=0;O<e;O++)R[O]=0,_[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:_,attributeDivisors:P,object:I,attributes:{},index:null}}function m(I,R,_,P){let O=r.attributes,C=R.attributes,N=0,F=_.getAttributes();for(let k in F)if(F[k].location>=0){let X=O[k],V=C[k];if(V===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),X===void 0||X.attribute!==V||V&&X.data!==V.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function v(I,R,_,P){let O={},C=R.attributes,N=0,F=_.getAttributes();for(let k in F)if(F[k].location>=0){let X=C[k];X===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));let V={};V.attribute=X,X&&X.data&&(V.data=X.data),O[k]=V,N++}r.attributes=O,r.attributesNum=N,r.index=P}function y(){let I=r.newAttributes;for(let R=0,_=I.length;R<_;R++)I[R]=0}function x(I){g(I,0)}function g(I,R){let _=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;_[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),O[I]!==R&&(i.vertexAttribDivisor(I,R),O[I]=R)}function b(){let I=r.newAttributes,R=r.enabledAttributes;for(let _=0,P=R.length;_<P;_++)R[_]!==I[_]&&(i.disableVertexAttribArray(_),R[_]=0)}function M(I,R,_,P,O,C,N){N===!0?i.vertexAttribIPointer(I,R,_,O,C):i.vertexAttribPointer(I,R,_,P,O,C)}function S(I,R,_,P){y();let O=P.attributes,C=_.getAttributes(),N=R.defaultAttributeValues;for(let F in C){let k=C[F];if(k.location>=0){let H=O[F];if(H===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let X=H.normalized,V=H.itemSize,G=t.get(H);if(G===void 0)continue;let W=G.buffer,j=G.type,Y=G.bytesPerElement,ot=j===i.INT||j===i.UNSIGNED_INT||H.gpuType===rc;if(H.isInterleavedBufferAttribute){let st=H.data,vt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Ct=H.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,st.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<k.locationSize;dt++)x(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let dt=0;dt<k.locationSize;dt++)M(k.location+dt,V/k.locationSize,j,X,vt*Y,(Ct+V/k.locationSize*dt)*Y,ot)}else{if(H.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)g(k.location+st,H.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let st=0;st<k.locationSize;st++)x(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,W);for(let st=0;st<k.locationSize;st++)M(k.location+st,V/k.locationSize,j,X,V*Y,V/k.locationSize*st*Y,ot)}}else if(N!==void 0){let X=N[F];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(k.location,X);break;case 3:i.vertexAttrib3fv(k.location,X);break;case 4:i.vertexAttrib4fv(k.location,X);break;default:i.vertexAttrib1fv(k.location,X)}}}}b()}function A(){z();for(let I in n){let R=n[I];for(let _ in R){let P=R[_];for(let O in P){let C=P[O];for(let N in C)h(C[N].object),delete C[N];delete P[O]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let _ in R){let P=R[_];for(let O in P){let C=P[O];for(let N in C)h(C[N].object),delete C[N];delete P[O]}}delete n[I.id]}function d(I){for(let R in n){let _=n[R];for(let P in _){let O=_[P];if(O[I.id]===void 0)continue;let C=O[I.id];for(let N in C)h(C[N].object),delete C[N];delete O[I.id]}}}function w(I){for(let R in n){let _=n[R],P=I.isInstancedMesh===!0?I.id:0,O=_[P];if(O!==void 0){for(let C in O){let N=O[C];for(let F in N)h(N[F].object),delete N[F];delete O[C]}delete _[P],Object.keys(_).length===0&&delete n[R]}}}function z(){p(),a=!0,r!==s&&(r=s,l(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:p,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:x,disableUnusedAttributes:b}}function qx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==kn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let w=d===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Un&&d!==Tn&&!w&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:E}}function Kx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ai,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let v=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!x)r?h(null):l();else{let b=r?0:n,M=b*4,S=g.clippingState||null;c.value=S,S=h(v,f,M,m);for(let A=0;A!==M;++A)S[A]=e[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,v){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=c.value,v!==!0||x===null){let g=m+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,S=m;M!==y;++M,S+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(x,S),x[S+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var pd=256,jx=3,Yx=20,Nd=256,zd=16,Jx=3,Zx=new Z,$x=new ve,Xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor($x));let x=new fs(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=v,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pd,Gc(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ps?this._setSize(t.image.length===0?pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),n=Math.log2(t)-jx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Nd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qx(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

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
	`)}function tv(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function ev(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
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
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===_a||m===Ma)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let y=new Ys(v.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,v=m===_a||m===Ma,y=m===Yi||m===ps;if(v||y){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Xc(i)),x=v?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return v&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Xc(i)),x=v?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,m){return m===_a?f.mapping=Yi:m===Ma&&(f.mapping=ps),f}function c(f){let m=0,v=6;for(let y=0;y<v;y++)f[y]!==void 0&&m++;return m===v}function l(f){let m=f.target;m.removeEventListener("dispose",l);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let x in v.attributes)t.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(t.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function l(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(v){let y=v.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(v){let y=v.index,x=v.attributes.position,g=0;if(x===void 0)return;let b=y!==null?y.count:x.count-1,M=x.count>=65535?da:fa,S=new M(Math.ceil(b/3)*6,1),A=S.array;if(y!==null){let d=y.array;g=y.version;for(let w=0,z=0;w<b;w+=3){let p=d[w+0],I=d[w+1],R=d[w+2];A[z++]=p,A[z++]=I,A[z++]=I,A[z++]=R,A[z++]=R,A[z++]=p}}else{g=x.version;for(let d=0,w=0;d<b;d+=3){let z=d+0,p=d+1,I=d+2;A[w++]=z,A[w++]=p,A[w++]=p,A[w++]=I,A[w++]=I,A[w++]=z}}S.version=g;let E=r.get(v);E&&t.remove(E),r.set(v,S)}function f(v){let y=r.get(v);if(y){let x=v.index;x!==null&&y.version<x.version&&u(v)}else u(v);return r.get(v)}function m(){for(let v in s){let y=s[v].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:m}}function rv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let y=0;for(let x=0;x<m;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function av(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ov(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let z=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;m===!0&&(M=1),v===!0&&(M=2),y===!0&&(M=3);let S=o.attributes.position.count*M,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*A*4*u),d=new la(E,S,A,u);d.type=Tn,d.needsUpdate=!0;let w=M*4;for(let p=0;p<u;p++){let I=x[p],R=g[p],_=b[p],P=S*A*4*p;for(let O=0;O<I.count;O++){let C=O*w;m===!0&&(s.fromBufferAttribute(I,O),E[P+C+0]=s.x,E[P+C+1]=s.y,E[P+C+2]=s.z,E[P+C+3]=0),v===!0&&(s.fromBufferAttribute(R,O),E[P+C+4]=s.x,E[P+C+5]=s.y,E[P+C+6]=s.z,E[P+C+7]=0),y===!0&&(s.fromBufferAttribute(_,O),E[P+C+8]=s.x,E[P+C+9]=s.y,E[P+C+10]=s.z,E[P+C+11]=_.itemSize===4?s.w:1)}}f={count:u,texture:d,size:new oe(S,A)},n.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cv(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var lv={[dh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let a=new on(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new zn;h.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yn([0,2,0,0,2,0],2));let u=new Yn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),m=new Hs(-1,1,1,-1,0,1),v=null,y=null,x=!1,g,b=null,M=[],S=!1,A=performance.now();this.setSize=function(E,d){a.setSize(E,d),o!==null&&o.setSize(E,d),c!==null&&c.setSize(E,d);for(let w=0;w<M.length;w++){let z=M[w];z.setSize&&z.setSize(E,d)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let d=a.width,w=a.height;M.length>0&&o===null&&(o=new on(d,w,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new on(d,w,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&M.some(p=>p.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&l===null&&(l=new ci(d,w),r===!0&&(l.format=Ci,l.type=Xs)),a.dispose(),a.depthTexture=z?l:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let p=0;p<M.length;p++){let I=M[p];I.setSize&&I.setSize(d,w),z&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(E,d){if(x||E.toneMapping===Jn&&M.length===0)return!1;if(b=d,d!==null){let w=d.width,z=d.height;(a.width!==w||a.height!==z)&&this.setSize(w,z)}return S===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,x=!0;let d=performance.now(),w=(d-A)/1e3;A=d;let z=a,p=o;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(E,p,z,w),R.needsSwap!==!1&&(z=p,p=p===o?c:o))}if(v!==E.outputColorSpace||y!==E.toneMapping){v=E.outputColorSpace,y=E.toneMapping,u.defines={},pe.getTransfer(v)===Ee&&(u.defines.SRGB_TRANSFER="");let I=lv[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(b),E.render(f,m),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Od=new sn,Ud=new ci(1,1),Fd=new ma(1),kd=new la,Bd=new ko,Gd=new pa,md=[],gd=[],xd=new Float32Array(16),vd=new Float32Array(9),bd=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),Ze(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),Ze(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Je(e,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),Ze(e,n)}}function vv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(Ud):r=Od,e.setTexture2D(t||r,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Fd):r=Gd,e.setTextureCube(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return vv;case 35667:case 35671:return bv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return Mv;case 36294:return Sv;case 36295:return Ev;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ov(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uv(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fv(i,t){i.uniform1iv(this.addr,t)}function kv(i,t){i.uniform2iv(this.addr,t)}function Bv(i,t){i.uniform3iv(this.addr,t)}function Gv(i,t){i.uniform4iv(this.addr,t)}function Hv(i,t){i.uniform1uiv(this.addr,t)}function Vv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function Xv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(Ud):a=Od;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bd,r[a])}function jv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(Fd):a=Gd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kd,r[a])}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return zv;case 35675:return Ov;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return kv;case 35668:case 35672:return Bv;case 35669:case 35673:return Gv;case 5125:return Hv;case 36294:return Vv;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Yv}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function Zv(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yd(e,l===void 0?new qh(o,i,t):new Xh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Kh(o),yd(e,u)),e=u}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Zv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $v=37297,Qv=0;function tb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Md=new ie;function eb(i){pe._getMatrix(Md,pe.workingColorSpace,i);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tb(i.getShaderSource(t),o)}else return r}function nb(i,t){let e=eb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ib={[dh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[bh]:"Neutral",[xh]:"Custom"};function sb(i,t){let e=ib[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new Z;function rb(){pe.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function ob(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Da(i){return i!==""}function Ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(lb,hb)}function hb(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(ub,fb)}function fb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Td(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var db={[ya]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function pb(i){return db[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[ps]:"ENVMAP_MODE_REFRACTION"};function gb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xb={[fh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xb[i.combine]||"ENVMAP_BLENDING_NONE"}function bb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=pb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gb(e),u=vb(e),f=ab(e),m=ob(r),v=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),x.length>0&&(x+=`
`)):(y=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),x=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?le.tonemapping_pars_fragment:"",e.toneMapping!==Jn?sb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,nb("linearToOutputTexel",e.outputColorSpace),rb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=jh(a),a=Ed(a,e),a=wd(a,e),o=jh(o),o=Ed(o,e),o=wd(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===li?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===li?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=g+y+a,M=g+x+o,S=_d(s,s.VERTEX_SHADER,b),A=_d(s,s.FRAGMENT_SHADER,M);s.attachShader(v,S),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(p){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(S)||"",_=s.getShaderInfoLog(A)||"",P=I.trim(),O=R.trim(),C=_.trim(),N=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,A);else{let k=Sd(s,S,"vertex"),H=Sd(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+P+`
`+k+`
`+H)}else P!==""?ne("WebGLProgram: Program Info Log:",P):(O===""||C==="")&&(F=!1);F&&(p.diagnostics={runnable:N,programLog:P,vertexShader:{log:O,prefix:y},fragmentShader:{log:C,prefix:x}})}s.deleteShader(S),s.deleteShader(A),d=new zr(s,v),w=cb(s,v)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(v,$v)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var yb=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=yb++,this.code=t,this.usedTimes=0}};function _b(i){return i===ms||i===Ta||i===Ra}function Mb(i,t,e,n,s,r){let a=new ha,o=new Yh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,w,z,p,I,R){let _=p.fog,P=I.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?p.environment:null,C=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=t.get(d.envMap||O,C),F=f[d.type],k=n.precision;d.precision!==null&&(k=n.getMaxPrecision(d.precision),k!==d.precision&&ne("WebGLProgram.getParameters:",d.precision,"not supported, using",k,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=H!==void 0?H.length:0,V=0;P.morphAttributes.position!==void 0&&(V=1),P.morphAttributes.normal!==void 0&&(V=2),P.morphAttributes.color!==void 0&&(V=3);let G,W,j,Y;if(F){let Nt=Ii[F];G=Nt.vertexShader,W=Nt.fragmentShader}else{G=d.vertexShader,W=d.fragmentShader;let Nt=o.getVertexShaderStage(d),ce=o.getFragmentShaderStage(d);o.update(d,Nt,ce),j=Nt.id,Y=ce.id}let ot=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),vt=I.isInstancedMesh===!0,Ct=I.isBatchedMesh===!0,dt=!!d.map,zt=!!d.matcap,Dt=!!N,ht=Dt&&N.isPMREMTexture===!0,Wt=!!d.aoMap,Mt=!!d.lightMap,Jt=!!d.bumpMap&&d.wireframe===!1,Lt=!!d.normalMap,Kt=!!d.displacementMap,St=!!d.emissiveMap,qt=!!d.metalnessMap,re=!!d.roughnessMap,fe=d.anisotropy>0,U=d.clearcoat>0,Et=d.diffuseRoughness>0,ct=d.dispersion>0,At=d.retroreflectivity>0,Q=d.iridescence>0,wt=d.sheen>0,gt=d.transmission>0,lt=fe&&!!d.anisotropyMap,D=U&&!!d.clearcoatMap,T=U&&!!d.clearcoatNormalMap,K=U&&!!d.clearcoatRoughnessMap,at=Et&&!!d.diffuseRoughnessMap,rt=Q&&!!d.iridescenceMap,xt=Q&&!!d.iridescenceThicknessMap,_t=wt&&!!d.sheenColorMap,et=wt&&!!d.sheenRoughnessMap,tt=!!d.specularMap,pt=!!d.specularColorMap,Tt=!!d.specularIntensityMap,B=gt&&!!d.transmissionMap,it=gt&&!!d.thicknessMap,ut=!!d.gradientMap,yt=!!d.alphaMap,Rt=d.alphaTest>0,bt=!!d.alphaHash,Zt=!!d.extensions,mt=Jn;d.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(mt=i.toneMapping);let ae=ht?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,jt={shaderID:F,shaderType:d.type,shaderName:d.name,vertexShader:G,fragmentShader:W,defines:d.defines,customVertexShaderID:j,customFragmentShaderID:Y,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:k,batching:Ct,batchingColor:Ct&&I._colorsTexture!==null,instancing:vt,instancingColor:vt&&I.instanceColor!==null,instancingMorph:vt&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:dt,matcap:zt,envMap:Dt,envMapMode:Dt&&N.mapping,envMapPMREM:ht,envMapMaxLod:ht?ae.length-1:null,envMapSize:ht?ae[0].width:null,aoMap:Wt,lightMap:Mt,bumpMap:Jt,normalMap:Lt,displacementMap:Kt,emissiveMap:St,normalMapObjectSpace:Lt&&d.normalMapType===Yf,normalMapTangentSpace:Lt&&d.normalMapType===Rh,packedNormalMap:Lt&&d.normalMapType===Rh&&_b(d.normalMap.format),metalnessMap:qt,roughnessMap:re,anisotropy:fe,anisotropyMap:lt,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Et,diffuseRoughnessMap:at,dispersion:ct,retroreflection:At,iridescence:Q,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:wt,sheenColorMap:_t,sheenRoughnessMap:et,specularMap:tt,specularColorMap:pt,specularIntensityMap:Tt,transmission:gt,transmissionMap:B,thicknessMap:it,gradientMap:ut,opaque:d.transparent===!1&&d.blending===Lr&&d.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:bt,combine:d.combine,mapUv:dt&&m(d.map.channel),aoMapUv:Wt&&m(d.aoMap.channel),lightMapUv:Mt&&m(d.lightMap.channel),bumpMapUv:Jt&&m(d.bumpMap.channel),normalMapUv:Lt&&m(d.normalMap.channel),displacementMapUv:Kt&&m(d.displacementMap.channel),emissiveMapUv:St&&m(d.emissiveMap.channel),metalnessMapUv:qt&&m(d.metalnessMap.channel),roughnessMapUv:re&&m(d.roughnessMap.channel),anisotropyMapUv:lt&&m(d.anisotropyMap.channel),clearcoatMapUv:D&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(d.sheenRoughnessMap.channel),specularMapUv:tt&&m(d.specularMap.channel),specularColorMapUv:pt&&m(d.specularColorMap.channel),specularIntensityMapUv:Tt&&m(d.specularIntensityMap.channel),transmissionMapUv:B&&m(d.transmissionMap.channel),thicknessMapUv:it&&m(d.thicknessMap.channel),alphaMapUv:yt&&m(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Lt||fe),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(dt||yt),fog:!!_,useFog:d.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&Lt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:V,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:dt&&d.map.isVideoTexture===!0&&pe.getTransfer(d.map.colorSpace)===Ee,decodeVideoTextureEmissive:St&&d.emissiveMap.isVideoTexture===!0&&pe.getTransfer(d.emissiveMap.colorSpace)===Ee,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===An,flipSided:d.side===Ye,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Zt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&d.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function y(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let z in d.defines)w.push(z),w.push(d.defines[z]);return d.isRawShaderMaterial===!1&&(x(w,d),g(w,d)),w.push(d.customProgramCacheKey),w.join()}function x(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function g(d,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let w=f[d.type],z;if(w){let p=Ii[w];z=cd.clone(p.uniforms)}else z=d.uniforms;return z}function M(d,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new bb(i,w,d,s),l.push(z),h.set(w,z)),z}function S(d){if(--d.usedTimes===0){let w=l.indexOf(d);l[w]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:b,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:E}}function Sb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,v,y,x,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:m,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=m,b.material=v,b.materialVariant=a(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=x,b.group=g),t++,b}function c(f,m,v,y,x,g,b){b.reversedDepth===!0&&(x=-x);let M=o(f,m,v,y,x,g);v.transmission>0?n.push(M):v.transparent===!0?s.push(M):e.push(M)}function l(f,m,v,y,x,g){let b=o(f,m,v,y,x,g);v.transmission>0?n.unshift(b):v.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,m){e.length>1&&e.sort(f||Eb),n.length>1&&n.sort(m||Rd),s.length>1&&s.sort(m||Rd)}function u(){for(let f=t,m=i.length;f<m;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function wb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ab(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new ve};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Tb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rb=0;function Cb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pb(i){let t=new Ab,e=Tb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new we,a=new we;function o(l){let h=0,u=0,f=0,m=0,v=0,y=0,x=0,g=0,b=0,M=0,S=0,A=0,E=0,d=0,w=0,z=0;l.sort(Cb);for(let I=0,R=l.length;I<R;I++){let _=l[I],P=_.color,O=_.intensity,C=_.distance,N=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===ms?N=_.shadow.map.texture:N=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)h+=P.r*O,u+=P.g*O,f+=P.b*O;else if(_.isSunLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[v]=H,n.sunShadowMap[v]=N;let X=k.getViewportCount();for(let V=0;V<X;V++)n.sunShadowMatrix[y+V]=k.getMatrix(V),n.sunShadowCascade[y+V]=k._cascadeData[V];y+=X,v++}n.sun[m]=F,m++}else if(_.isDirectionalLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[x]=H,n.directionalShadowMap[x]=N,n.directionalShadowMatrix[x]=_.shadow.matrix,A++}n.directional[x]=F,x++}else if(_.isSpotLight){let F=t.get(_);F.position.setFromMatrixPosition(_.matrixWorld),F.color.copy(P).multiplyScalar(O),F.distance=C,F.coneCos=Math.cos(_.angle),F.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),F.decay=_.decay,n.spot[b]=F;let k=_.shadow;if(_.map&&(n.spotLightMap[w]=_.map,w++,k.updateMatrices(_),_.castShadow&&z++),n.spotLightMatrix[b]=k.matrix,_.castShadow){let H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=N,d++}b++}else if(_.isRectAreaLight){let F=t.get(_);F.color.copy(P).multiplyScalar(O),F.halfWidth.set(_.width*.5,0,0),F.halfHeight.set(0,_.height*.5,0),n.rectArea[M]=F,M++}else if(_.isPointLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),F.distance=_.distance,F.decay=_.decay,_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=_.shadow.matrix,E++}n.point[g]=F,g++}else if(_.isHemisphereLight){let F=t.get(_);F.skyColor.copy(_.color).multiplyScalar(O),F.groundColor.copy(_.groundColor).multiplyScalar(O),n.hemi[S]=F,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let p=n.hash;(p.sunLength!==m||p.directionalLength!==x||p.pointLength!==g||p.spotLength!==b||p.rectAreaLength!==M||p.hemiLength!==S||p.numSunShadows!==v||p.numDirectionalShadows!==A||p.numPointShadows!==E||p.numSpotShadows!==d||p.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=x,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,p.sunLength=m,p.directionalLength=x,p.pointLength=g,p.spotLength=b,p.rectAreaLength=M,p.hemiLength=S,p.numSunShadows=v,p.numDirectionalShadows=A,p.numPointShadows=E,p.numSpotShadows=d,p.numSpotMaps=w,n.version=Rb++)}function c(l,h){let u=0,f=0,m=0,v=0,y=0,x=0,g=h.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let S=l[b];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(S.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),v++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Pd(i){let t=new Pb(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ib(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pd(i),t.set(s,[o])):r>=a.length?(o=new Pd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nb=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],zb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Id=new we,La=new Z,Vh=new Z;function Ob(i,t,e){let n=new ji,s=new oe,r=new oe,a=new Te,o=new Wo,c=new qo,l={},h=e.maxTextureSize,u={[Ti]:Ye,[Ye]:Ti,[An]:An},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Lb,fragmentShader:Db}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new zn;v.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let g=this.type;this.render=function(E,d,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Rf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let z=i.getRenderTarget(),p=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ws),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let _=g!==this.type;_&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=E.length;P<O;P++){let C=E[P],N=C.shadow;if(N===void 0){ne("WebGLShadowMap:",C,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let F=N.getFrameExtents();s.multiply(F),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,N.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=k,N.map===null||_===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ir){if(C.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new on(s.x,s.y,{format:ms,type:_n,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),N.map.texture.name=C.name+".shadowMap",N.map.depthTexture=new ci(s.x,s.y,Tn),N.map.depthTexture.name=C.name+".shadowMapDepth",N.map.depthTexture.format=_i,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ie,N.map.depthTexture.magFilter=Ie}else C.isPointLight?(N.map=new Ys(s.x),N.map.depthTexture=new ma(s.x,Fn)):(N.map=new on(s.x,s.y),N.map.depthTexture=new ci(s.x,s.y,Fn)),N.map.depthTexture.name=C.name+".shadowMap",N.map.depthTexture.format=_i,this.type===ya?(N.map.depthTexture.compareFunction=k?Ch:Ca,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ie,N.map.depthTexture.magFilter=Ie);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let H=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();C.isPointLight!==!0&&N.updateMatrices(C,w);let X=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let V=0;V<H;V++){let G=N.getCamera(V);if(C.isPointLight){let W=N.camera,j=N.matrix,Y=C.distance||W.far;Y!==W.far&&(W.far=Y,W.updateProjectionMatrix()),La.setFromMatrixPosition(C.matrixWorld),W.position.copy(La),Vh.copy(W.position),Vh.add(Nb[V]),W.up.copy(zb[V]),W.lookAt(Vh),W.updateMatrixWorld(),j.makeTranslation(-La.x,-La.y,-La.z),Id.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Id,W.coordinateSystem,W.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,V),i.clear();else{V===0&&(i.setRenderTarget(N.map),i.clear());let W=N.getViewport(V);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(a)}n=N.getFrustum(V),S(d,w,G,C,X,this.type)}N.isPointLightShadow!==!0&&this.type===Ir&&b(N,w),N.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(z,p,I)};function b(E,d){let w=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new on(s.x,s.y,{format:ms,type:_n}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,w,f,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,w,m,y,null)}function M(E,d,w,z){let p=null,I=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)p=I;else if(p=w.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let R=p.uuid,_=d.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let O=P[_];O===void 0&&(O=p.clone(),P[_]=O,d.addEventListener("dispose",A)),p=O}if(p.visible=d.visible,p.wireframe=d.wireframe,z===Ir?p.side=d.shadowSide!==null?d.shadowSide:d.side:p.side=d.shadowSide!==null?d.shadowSide:u[d.side],p.alphaMap=d.alphaMap,p.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,p.map=d.map,p.clipShadows=d.clipShadows,p.clippingPlanes=d.clippingPlanes,p.clipIntersection=d.clipIntersection,p.displacementMap=d.displacementMap,p.displacementScale=d.displacementScale,p.displacementBias=d.displacementBias,p.wireframeLinewidth=d.wireframeLinewidth,p.linewidth=d.linewidth,w.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let R=i.properties.get(p);R.light=w}return p}function S(E,d,w,z,p,I){if(E.visible===!1)return;if(E.layers.test(p)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ir)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let P=t.update(E),O=E.material;if(Array.isArray(O)){let C=P.groups;for(let N=0,F=C.length;N<F;N++){let k=C[N],H=O[k.materialIndex];if(H&&H.visible){let X=M(E,H,z,I);E.onBeforeShadow(i,E,d,w,P,X,k),i.renderBufferDirect(w,null,P,X,E,k),E.onAfterShadow(i,E,d,w,P,X,k)}}}else if(O.visible){let C=M(E,O,z,I);E.onBeforeShadow(i,E,d,w,P,C,null),i.renderBufferDirect(w,null,P,C,E,null),E.onAfterShadow(i,E,d,w,P,C,null)}}let _=E.children;for(let P=0,O=_.length;P<O;P++)S(_[P],d,w,z,p,I)}function A(E){E.target.removeEventListener("dispose",A);for(let w in l){let z=l[w],p=E.target.uuid;p in z&&(z[p].dispose(),delete z[p])}}}function Ub(i,t){function e(){let B=!1,it=new Te,ut=null,yt=new Te(0,0,0,0);return{setMask:function(Rt){ut!==Rt&&!B&&(i.colorMask(Rt,Rt,Rt,Rt),ut=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,bt,Zt,mt,ae){ae===!0&&(Rt*=mt,bt*=mt,Zt*=mt),it.set(Rt,bt,Zt,mt),yt.equals(it)===!1&&(i.clearColor(Rt,bt,Zt,mt),yt.copy(it))},reset:function(){B=!1,ut=null,yt.set(-1,0,0,0)}}}function n(){let B=!1,it=!1,ut=null,yt=null,Rt=null;return{setReversed:function(bt){if(it!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),it=bt;let mt=Rt;Rt=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(bt){bt?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(bt){ut!==bt&&!B&&(i.depthMask(bt),ut=bt)},setFunc:function(bt){if(it&&(bt=ad[bt]),yt!==bt){switch(bt){case To:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=bt}},setLocked:function(bt){B=bt},setClear:function(bt){Rt!==bt&&(Rt=bt,it&&(bt=1-bt),i.clearDepth(bt))},reset:function(){B=!1,ut=null,yt=null,Rt=null,it=!1}}}function s(){let B=!1,it=null,ut=null,yt=null,Rt=null,bt=null,Zt=null,mt=null,ae=null;return{setTest:function(jt){B||(jt?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(jt){it!==jt&&!B&&(i.stencilMask(jt),it=jt)},setFunc:function(jt,Nt,ce){(ut!==jt||yt!==Nt||Rt!==ce)&&(i.stencilFunc(jt,Nt,ce),ut=jt,yt=Nt,Rt=ce)},setOp:function(jt,Nt,ce){(bt!==jt||Zt!==Nt||mt!==ce)&&(i.stencilOp(jt,Nt,ce),bt=jt,Zt=Nt,mt=ce)},setLocked:function(jt){B=jt},setClear:function(jt){ae!==jt&&(i.clearStencil(jt),ae=jt)},reset:function(){B=!1,it=null,ut=null,yt=null,Rt=null,bt=null,Zt=null,mt=null,ae=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},m=new WeakMap,v=[],y=null,x=!1,g=null,b=null,M=null,S=null,A=null,E=null,d=null,w=new ve(0,0,0),z=0,p=!1,I=null,R=null,_=null,P=null,O=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=F>=2);let H=null,X={},V=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),W=new Te().fromArray(V),j=new Te().fromArray(G);function Y(B,it,ut,yt){let Rt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(B,bt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ut;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(it+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return bt}let ot={};ot[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Er),Lt(!1),Kt(oh),st(i.CULL_FACE),Mt(Ws);function st(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function vt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ct(B,it){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[B]===it?!1:(i.bindFramebuffer(B,it),f[B]=it,!0)}function dt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function zt(B,it){let ut=v,yt=!1;if(B){ut=m.get(it),ut===void 0&&(ut=[],m.set(it,ut));let Rt=B.textures;if(ut.length!==Rt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=Rt.length;bt<Zt;bt++)ut[bt]=i.COLOR_ATTACHMENT0+bt;ut.length=Rt.length,yt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ut)}function Dt(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let ht={[qs]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};ht[If]=i.MIN,ht[Lf]=i.MAX;let Wt={[Df]:i.ZERO,[Ri]:i.ONE,[Nf]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Of]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(B,it,ut,yt,Rt,bt,Zt,mt,ae,jt){if(B===Ws){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),B!==ds){if(B!==g||jt!==p){if((b!==qs||A!==qs)&&(i.blendEquation(i.FUNC_ADD),b=qs,A=qs),jt)switch(B){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",B);break}else switch(B){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",B);break}M=null,S=null,E=null,d=null,w.set(0,0,0),z=0,g=B,p=jt}return}Rt=Rt||it,bt=bt||ut,Zt=Zt||yt,(it!==b||Rt!==A)&&(i.blendEquationSeparate(ht[it],ht[Rt]),b=it,A=Rt),(ut!==M||yt!==S||bt!==E||Zt!==d)&&(i.blendFuncSeparate(Wt[ut],Wt[yt],Wt[bt],Wt[Zt]),M=ut,S=yt,E=bt,d=Zt),(mt.equals(w)===!1||ae!==z)&&(i.blendColor(mt.r,mt.g,mt.b,ae),w.copy(mt),z=ae),g=B,p=!1}function Jt(B,it){B.side===An?vt(i.CULL_FACE):st(i.CULL_FACE);let ut=B.side===Ye;it&&(ut=!ut),Lt(ut),B.blending===Lr&&B.transparent===!1?Mt(Ws):Mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let yt=B.stencilWrite;o.setTest(yt),yt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Kt(B){B!==Af?(st(i.CULL_FACE),B!==R&&(B===oh?i.cullFace(i.BACK):B===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=B}function St(B){B!==_&&(N&&i.lineWidth(B),_=B)}function qt(B,it,ut){B?(st(i.POLYGON_OFFSET_FILL),(P!==it||O!==ut)&&(P=it,O=ut,a.getReversed()&&(it=-it,ut=-ut),i.polygonOffset(it,ut))):vt(i.POLYGON_OFFSET_FILL)}function re(B){B?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function fe(B){B===void 0&&(B=i.TEXTURE0+C-1),H!==B&&(i.activeTexture(B),H=B)}function U(B,it,ut){ut===void 0&&(H===null?ut=i.TEXTURE0+C-1:ut=H);let yt=X[ut];yt===void 0&&(yt={type:void 0,texture:void 0},X[ut]=yt),(yt.type!==B||yt.texture!==it)&&(H!==ut&&(i.activeTexture(ut),H=ut),i.bindTexture(B,it||ot[B]),yt.type=B,yt.texture=it)}function Et(){let B=X[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function Q(){try{i.texSubImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function wt(){try{i.texSubImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){te("WebGLState:",B)}}function T(){try{i.texStorage3D(...arguments)}catch(B){te("WebGLState:",B)}}function K(){try{i.texImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function rt(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function xt(B,it){u[B]!==it&&(i.pixelStorei(B,it),u[B]=it)}function _t(B){W.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function et(B){j.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function tt(B,it){let ut=l.get(it);ut===void 0&&(ut=new WeakMap,l.set(it,ut));let yt=ut.get(B);yt===void 0&&(yt=i.getUniformBlockIndex(it,B.name),i.uniformBlockBinding(it,yt,yt),ut.set(B,yt))}function pt(B,it,ut){let Rt=l.get(it).get(B);c[Rt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ut),c[Rt]=ut)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,X={},f={},c={},m=new WeakMap,v=[],y=null,x=!1,g=null,b=null,M=null,S=null,A=null,E=null,d=null,w=new ve(0,0,0),z=0,p=!1,I=null,R=null,_=null,P=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:vt,bindFramebuffer:Ct,getBoundFramebuffer:dt,drawBuffers:zt,useProgram:Dt,setBlending:Mt,setMaterial:Jt,setFlipSided:Lt,setCullFace:Kt,setLineWidth:St,setPolygonOffset:qt,setScissorTest:re,activeTexture:fe,bindTexture:U,unbindTexture:Et,compressedTexImage2D:ct,compressedTexImage3D:At,texImage2D:K,texImage3D:at,pixelStorei:xt,getParameter:rt,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:D,texStorage3D:T,texSubImage2D:Q,texSubImage3D:wt,compressedTexSubImage2D:gt,compressedTexSubImage3D:lt,scissor:_t,viewport:et,reset:Tt}}function Fb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u=new Set,f,m=new WeakMap,v=new Set,y=new FinalizationRegistry(D=>v.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return x?new OffscreenCanvas(D,T):ca("canvas")}function b(D,T,K){let at=1,rt=lt(D);if((rt.width>K||rt.height>K)&&(at=K/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(at*rt.width),_t=Math.floor(at*rt.height);f===void 0&&(f=g(xt,_t));let et=T?g(xt,_t):f;return et.width=xt,et.height=_t,et.getContext("2d").drawImage(D,0,0,xt,_t),ne("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+_t+")."),et}else return"data"in D&&ne("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function M(D){return D.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,T,K,at,rt,xt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t;at&&(_t=t.get("EXT_texture_norm16"),_t||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(K===i.FLOAT&&(et=i.R32F),K===i.HALF_FLOAT&&(et=i.R16F),K===i.UNSIGNED_BYTE&&(et=i.R8),K===i.UNSIGNED_SHORT&&_t&&(et=_t.R16_EXT),K===i.SHORT&&_t&&(et=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.R8UI),K===i.UNSIGNED_SHORT&&(et=i.R16UI),K===i.UNSIGNED_INT&&(et=i.R32UI),K===i.BYTE&&(et=i.R8I),K===i.SHORT&&(et=i.R16I),K===i.INT&&(et=i.R32I)),T===i.RG&&(K===i.FLOAT&&(et=i.RG32F),K===i.HALF_FLOAT&&(et=i.RG16F),K===i.UNSIGNED_BYTE&&(et=i.RG8),K===i.UNSIGNED_SHORT&&_t&&(et=_t.RG16_EXT),K===i.SHORT&&_t&&(et=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RG8UI),K===i.UNSIGNED_SHORT&&(et=i.RG16UI),K===i.UNSIGNED_INT&&(et=i.RG32UI),K===i.BYTE&&(et=i.RG8I),K===i.SHORT&&(et=i.RG16I),K===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGB8UI),K===i.UNSIGNED_SHORT&&(et=i.RGB16UI),K===i.UNSIGNED_INT&&(et=i.RGB32UI),K===i.BYTE&&(et=i.RGB8I),K===i.SHORT&&(et=i.RGB16I),K===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),K===i.UNSIGNED_INT&&(et=i.RGBA32UI),K===i.BYTE&&(et=i.RGBA8I),K===i.SHORT&&(et=i.RGBA16I),K===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&_t&&(et=_t.RGB16_EXT),K===i.SHORT&&_t&&(et=_t.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let tt=xt?aa:pe.getTransfer(rt);K===i.FLOAT&&(et=i.RGBA32F),K===i.HALF_FLOAT&&(et=i.RGBA16F),K===i.UNSIGNED_BYTE&&(et=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&_t&&(et=_t.RGBA16_EXT),K===i.SHORT&&_t&&(et=_t.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function d(D,T){let K;return D?T===null||T===Fn||T===Xs?K=i.DEPTH24_STENCIL8:T===Tn?K=i.DEPTH32F_STENCIL8:T===Nr&&(K=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fn||T===Xs?K=i.DEPTH_COMPONENT24:T===Tn?K=i.DEPTH_COMPONENT32F:T===Nr&&(K=i.DEPTH_COMPONENT16),K}function w(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ie&&D.minFilter!==Ue?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function z(D){let T=new WeakRef(D);n.get(D).__ref=T,v.add(T),y.register(D,T,T)}function p(D){let T=n.get(D).__ref;T!==void 0&&(v.delete(T),y.unregister(T))}function I(D){_(D.target)}function R(D){P(D.target)}function _(D){D.removeEventListener("dispose",I),p(D),C(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function P(D){D.removeEventListener("dispose",R),p(D),F(D)}function O(){for(let D of v){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):_(T))}v.clear(),u.clear()}function C(D){let T=n.get(D);if(T.__webglInit===void 0)return;let K=D.source,at=m.get(K);if(at){let rt=at[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&N(D),Object.keys(at).length===0&&m.delete(K)}n.remove(D)}function N(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let K=D.source,at=m.get(K);delete at[T.__cacheKey],a.memory.textures--}function F(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&_(K),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let xt=0;xt<T.__webglFramebuffer[rt].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=D.textures;for(let rt=0,xt=at.length;rt<xt;rt++){let _t=n.get(at[rt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(at[rt])}n.remove(D)}let k=0;function H(){k=0}function X(){return k}function V(D){k=D}function G(){let D=k;return D>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function W(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function j(D,T){let K=n.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let at=D.image;if(at===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(K,D,T);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function Y(D,T){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Mt(K,D,T);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function ot(D,T){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Mt(K,D,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function st(D,T){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Jt(K,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let vt={[wr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Ct={[Ie]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[_h]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[Kf]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},dt={[Zf]:i.NEVER,[Ph]:i.ALWAYS,[$f]:i.LESS,[Ca]:i.LEQUAL,[Qf]:i.EQUAL,[Ch]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function zt(D,T){let K=T.magFilter,at=T.minFilter;if(T.type===Tn&&T.format!==_i&&T.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((K!==Ie||at!==Ie&&at!==sc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ie,at=at!==Ie&&at!==Ue&&T.mipmaps.length>0?sc:Ie),i.texParameteri(D,i.TEXTURE_WRAP_S,vt[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,vt[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,vt[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ct[K]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ct[at]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ie||T.minFilter!==_h&&T.minFilter!==Ji||T.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(D,T){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",I),z(T));let at=T.source,rt=m.get(at);rt===void 0&&(rt={},m.set(at,rt));let xt=W(T);if(xt!==D.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),rt[xt].usedTimes++;let _t=rt[D.__cacheKey];_t!==void 0&&(rt[D.__cacheKey].usedTimes--,_t.usedTimes===0&&N(T)),D.__cacheKey=xt,D.__webglTexture=rt[xt].texture}return K}function ht(D,T,K){return Math.floor(Math.floor(D/K)/T)}function Wt(D,T,K,at){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,at,T.data);else{xt.sort((Tt,B)=>Tt.start-B.start);let _t=0;for(let Tt=1;Tt<xt.length;Tt++){let B=xt[_t],it=xt[Tt],ut=B.start+B.count,yt=ht(it.start,T.width,4),Rt=ht(B.start,T.width,4);it.start<=ut+1&&yt===Rt&&ht(it.start+it.count-1,T.width,4)===yt?B.count=Math.max(B.count,it.start+it.count-B.start):(++_t,xt[_t]=it)}xt.length=_t+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,B=xt.length;Tt<B;Tt++){let it=xt[Tt],ut=Math.floor(it.start/4),yt=Math.ceil(it.count/4),Rt=ut%T.width,bt=Math.floor(ut/T.width),Zt=yt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,bt,Zt,mt,K,at,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Mt(D,T,K){let at=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=i.TEXTURE_3D);let rt=Dt(D,T),xt=T.source;e.bindTexture(at,D.__webglTexture,i.TEXTURE0+K);let _t=n.get(xt);if(xt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let mt=pe.getPrimaries(pe.workingColorSpace),ae=T.colorSpace===Bn?null:pe.getPrimaries(T.colorSpace),jt=T.colorSpace===Bn||mt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=b(T.image,!1,s.maxTextureSize);tt=gt(T,tt);let pt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),B=E(T.internalFormat,pt,Tt,T.normalized,T.colorSpace,T.isVideoTexture);zt(at,T);let it,ut=T.mipmaps,yt=T.isVideoTexture!==!0,Rt=_t.__version===void 0||rt===!0,bt=xt.dataReady,Zt=w(T,tt);if(T.isDepthTexture)B=d(T.format===Ci,T.type),Rt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,B,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,B,tt.width,tt.height,0,pt,Tt,null));else if(T.isDataTexture)if(ut.length>0){yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ut[0].width,ut[0].height);for(let mt=0,ae=ut.length;mt<ae;mt++)it=ut[mt],yt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,pt,Tt,it.data):e.texImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,pt,Tt,it.data);T.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,tt.width,tt.height),bt&&Wt(T,tt,pt,Tt)):e.texImage2D(i.TEXTURE_2D,0,B,tt.width,tt.height,0,pt,Tt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,ut[0].width,ut[0].height,tt.depth);for(let mt=0,ae=ut.length;mt<ae;mt++)if(it=ut[mt],T.format!==kn)if(pt!==null)if(yt){if(bt)if(T.layerUpdates.size>0){let jt=Oh(it.width,it.height,T.format,T.type);for(let Nt of T.layerUpdates){let ce=it.data.subarray(Nt*jt/it.data.BYTES_PER_ELEMENT,(Nt+1)*jt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Nt,it.width,it.height,1,pt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,tt.depth,pt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,B,it.width,it.height,tt.depth,0,it.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,tt.depth,pt,Tt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,B,it.width,it.height,tt.depth,0,pt,Tt,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ut[0].width,ut[0].height);for(let mt=0,ae=ut.length;mt<ae;mt++)it=ut[mt],T.format!==kn?pt!==null?yt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,pt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,it.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,pt,Tt,it.data):e.texImage2D(i.TEXTURE_2D,mt,B,it.width,it.height,0,pt,Tt,it.data)}else if(T.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,tt.width,tt.height,tt.depth),bt)if(T.layerUpdates.size>0){let mt=Oh(tt.width,tt.height,T.format,T.type);for(let ae of T.layerUpdates){let jt=tt.data.subarray(ae*mt/tt.data.BYTES_PER_ELEMENT,(ae+1)*mt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,tt.width,tt.height,1,pt,Tt,jt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,tt.width,tt.height,tt.depth,0,pt,Tt,tt.data);else if(T.isData3DTexture)yt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Zt,B,tt.width,tt.height,tt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,B,tt.width,tt.height,tt.depth,0,pt,Tt,tt.data);else if(T.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(i.TEXTURE_2D,Zt,B,tt.width,tt.height);else{let mt=tt.width,ae=tt.height;for(let jt=0;jt<Zt;jt++)e.texImage2D(i.TEXTURE_2D,jt,B,mt,ae,0,pt,Tt,null),mt>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==mt){mt.appendChild(tt),u.add(T),mt.onpaint=ce=>{let Ve=ce.changedElements;for(let ti of u)Ve.includes(ti.image)&&(ti.needsUpdate=!0)},mt.requestPaint();return}let ae;try{ae=mt.getElementImageDefaultSize(tt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;mt.requestPaint();return}let jt=Math.ceil(ae.width),Nt=Math.ceil(ae.height);if(jt===0||Nt===0)return;(Rt||D.__width!==jt||D.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=jt,D.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:jt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(yt&&Rt){let mt=lt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Zt,B,mt.width,mt.height)}for(let mt=0,ae=ut.length;mt<ae;mt++)it=ut[mt],yt?bt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,pt,Tt,it):e.texImage2D(i.TEXTURE_2D,mt,B,pt,Tt,it);T.generateMipmaps=!1}else if(yt){if(Rt){let mt=lt(tt);e.texStorage2D(i.TEXTURE_2D,Zt,B,mt.width,mt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,Tt,tt);M(T)&&T.mipmapsAutoUpdate===!0&&S(at),_t.__version=xt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Jt(D,T,K){if(T.image.length!==6)return;let at=Dt(D,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let xt=n.get(rt);if(rt.version!==xt.__version||at===!0){e.activeTexture(i.TEXTURE0+K);let _t=pe.getPrimaries(pe.workingColorSpace),et=T.colorSpace===Bn?null:pe.getPrimaries(T.colorSpace),tt=T.colorSpace===Bn||_t===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,B=[];for(let Nt=0;Nt<6;Nt++)!pt&&!Tt?B[Nt]=b(T.image[Nt],!0,s.maxCubemapSize):B[Nt]=Tt?T.image[Nt].image:T.image[Nt],B[Nt]=gt(T,B[Nt]);let it=B[0],ut=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Rt=E(T.internalFormat,ut,yt,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Zt=xt.__version===void 0||at===!0,mt=rt.dataReady,ae=w(T,it);zt(i.TEXTURE_CUBE_MAP,T);let jt;if(T.isDepthTexture){if(Rt=d(T.format===Ci,T.type),Zt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,it.width,it.height,0,ut,yt,null)}else if(pt){bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Rt,it.width,it.height);for(let Nt=0;Nt<6;Nt++){jt=B[Nt].mipmaps;for(let ce=0;ce<jt.length;ce++){let Ve=jt[ce];T.format!==kn?ut!==null?bt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Ve.width,Ve.height,ut,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Rt,Ve.width,Ve.height,0,Ve.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Ve.width,Ve.height,ut,yt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Rt,Ve.width,Ve.height,0,ut,yt,Ve.data)}}}else{if(jt=T.mipmaps,bt&&Zt){jt.length>0&&ae++;let Nt=lt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Rt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Tt){bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,B[Nt].width,B[Nt].height,ut,yt,B[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,B[Nt].width,B[Nt].height,0,ut,yt,B[Nt].data);for(let ce=0;ce<jt.length;ce++){let ti=jt[ce].image[Nt].image;bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,ti.width,ti.height,ut,yt,ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Rt,ti.width,ti.height,0,ut,yt,ti.data)}}else{bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ut,yt,B[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,ut,yt,B[Nt]);for(let ce=0;ce<jt.length;ce++){let Ve=jt[ce];bt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,ut,yt,Ve.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Rt,ut,yt,Ve.image[Nt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Lt(D,T,K,at,rt,xt){let _t=r.convert(K.format,K.colorSpace),et=r.convert(K.type),tt=E(K.internalFormat,_t,et,K.normalized,K.colorSpace),pt=n.get(T),Tt=n.get(K);if(Tt.__renderTarget=T,!pt.__hasExternalTextures){let B=Math.max(1,T.width>>xt),it=Math.max(1,T.height>>xt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,tt,B,it,T.depth,0,_t,et,null):e.texImage2D(rt,xt,tt,B,it,0,_t,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,rt,Tt.__webglTexture,0,At(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,rt,Tt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(D,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let at=T.depthTexture,rt=at&&at.isDepthTexture?at.type:null,xt=d(T.stencilBuffer,rt),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Q(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),xt,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,D)}else{let at=T.textures;for(let rt=0;rt<at.length;rt++){let xt=at[rt],_t=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),tt=E(xt.internalFormat,_t,et,xt.normalized,xt.colorSpace);Q(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),tt,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,T,K){let at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let xt=at?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),at?st(T.depthTexture,0):j(T.depthTexture,0);let _t=rt.__webglTexture,et=At(T),tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,pt=T.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)Q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,tt,_t,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,tt,_t,0);else if(T.depthTexture.format===Ci)Q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,tt,_t,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,tt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(D){let T=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=at}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let at=0;at<6;at++)St(T.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],D,0):St(T.__webglFramebuffer,D,0);else if(K){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=i.createRenderbuffer(),Kt(T.__webglDepthbuffer[at],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Kt(T.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(D,T,K){let at=n.get(D);T!==void 0&&Lt(at.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&qt(D)}function fe(D){let T=D.texture,K=n.get(D),at=n.get(T);D.addEventListener("dispose",R),z(D);let rt=D.textures,xt=D.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=T.version,a.memory.textures++),xt){K.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){K.__webglFramebuffer[et]=[];for(let tt=0;tt<T.mipmaps.length;tt++)K.__webglFramebuffer[et][tt]=i.createFramebuffer()}else K.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)K.__webglFramebuffer[et]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(_t)for(let et=0,tt=rt.length;et<tt;et++){let pt=n.get(rt[et]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Q(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let tt=rt[et];K.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[et]);let pt=r.convert(tt.format,tt.colorSpace),Tt=r.convert(tt.type),B=E(tt.internalFormat,pt,Tt,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),it=At(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,K.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),zt(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Lt(K.__webglFramebuffer[et][tt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,tt);else Lt(K.__webglFramebuffer[et],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let et=0,tt=rt.length;et<tt;et++){let pt=rt[et],Tt=n.get(pt),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Tt.__webglTexture),zt(B,pt),Lt(K.__webglFramebuffer,D,pt,i.COLOR_ATTACHMENT0+et,B,0),M(pt)&&S(B)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,at.__webglTexture),zt(et,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Lt(K.__webglFramebuffer[tt],D,T,i.COLOR_ATTACHMENT0,et,tt);else Lt(K.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,et,0);M(T)?S(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&qt(D)}function U(D){let T=D.textures;for(let K=0,at=T.length;K<at;K++){let rt=T[K];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let xt=A(D),_t=n.get(rt).__webglTexture;e.bindTexture(xt,_t),S(xt),e.unbindTexture()}}}let Et=[];function ct(D){if(D.samples>0){if(Q(D)===!1){let T=D.textures,K=D.width,at=D.height,rt=i.COLOR_BUFFER_BIT,xt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(D),et=T.length>1;if(et)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Tt=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,K,at,0,0,K,at,rt,i.NEAREST),c===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Et.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Tt=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function At(D){return Math.min(s.maxSamples,D.samples)}function Q(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(D){let T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function gt(D,T){let K=D.colorSpace,at=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Us&&K!==Bn&&(pe.getTransfer(K)===Ee?(at!==kn||rt!==Un)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",K)),T}function lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=st,this.rebindTextures=re,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Q,this.dispose=O}function kb(i,t){function e(n,s=Bn){let r,a=pe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Ks)return i.RGB;if(n===kn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===Sa||n===Ea||n===wa||n===Aa)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===vc||n===bc||n===Ta||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===Mc||n===Sc||n===Ec||n===wc||n===Ac||n===Tc||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Oc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===kc||n===Ra||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gb=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:Bb,fragmentShader:Gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,v=null,y=typeof XRWebGLBinding<"u",x=new Zh,g={},b=e.getContextAttributes(),M=null,S=null,A=[],E=[],d=new oe,w=null,z=null,p=new bn;p.viewport=new Te;let I=new bn;I.viewport=new Te;let R=[p,I],_=new nc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=A[W];return j===void 0&&(j=new Rr,A[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=A[W];return j===void 0&&(j=new Rr,A[W]=j),j.getGripSpace()},this.getHand=function(W){let j=A[W];return j===void 0&&(j=new Rr,A[W]=j),j.getHandSpace()};function C(W){let j=E.indexOf(W.inputSource);if(j===-1)return;let Y=A[j];Y!==void 0&&(Y.update(W.inputSource,W.frame,l||a),Y.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let W=0;W<A.length;W++){let j=E[W];j!==null&&(E[W]=null,A[W].disconnect(j))}P=null,O=null,x.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),m=null,f=null,u=null,s=null,S=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(d.width,d.height,!1),z!==null){let W=z.camera;W.fov=z.fov,W.zoom=z.zoom,W.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ot=null,st=null;b.depth&&(st=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=b.stencil?Ci:_i,ot=b.stencil?Xs:Fn);let vt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new on(f.textureWidth,f.textureHeight,{format:kn,type:Un,depthTexture:new ci(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new on(m.framebufferWidth,m.framebufferHeight,{format:kn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(W){for(let j=0;j<W.removed.length;j++){let Y=W.removed[j],ot=E.indexOf(Y);ot>=0&&(E[ot]=null,A[ot].disconnect(Y))}for(let j=0;j<W.added.length;j++){let Y=W.added[j],ot=E.indexOf(Y);if(ot===-1){for(let vt=0;vt<A.length;vt++)if(vt>=E.length){E.push(Y),ot=vt;break}else if(E[vt]===null){E[vt]=Y,ot=vt;break}if(ot===-1)break}let st=A[ot];st&&st.connect(Y)}}function k(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,Y=W.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),_.near=I.near=p.near=j,_.far=I.far=p.far=Y,(P!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,O=_.far),_.layers.mask=W.layers.mask|6,p.layers.mask=_.layers.mask&-5,I.layers.mask=_.layers.mask&-3;let ot=W.parent,st=_.cameras;k(_,ot);for(let vt=0;vt<st.length;vt++)k(st[vt],ot);_.projectionMatrix.copy(p.projectionMatrix),_.projectionMatrixInverse.copy(p.projectionMatrixInverse),z===null&&W.isPerspectiveCamera&&(z={camera:W,fov:W.fov,zoom:W.zoom}),H(W,_,ot)};function H(W,j,Y){Y===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(Y.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Oo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)},this.getCameraTexture=function(W){return g[W]};let X=null;function V(W,j){if(h=j.getViewerPose(l||a),v=j,h!==null){let Y=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let ot=!1;Y.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let dt=0;dt<Y.length;dt++){let zt=Y[dt],Dt=null;if(m!==null)Dt=m.getViewport(zt);else{let Wt=u.getViewSubImage(f,zt);Dt=Wt.viewport,dt===0&&(t.setRenderTargetTextures(S,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(S))}let ht=R[dt];ht===void 0&&(ht=new bn,ht.layers.enable(dt),ht.viewport=new Te,R[dt]=ht),ht.matrix.fromArray(zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),dt===0&&(_.matrix.copy(ht.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(ht)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let dt=u.getDepthInformation(Y[0]);dt&&dt.isValid&&dt.texture&&x.init(dt,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let dt=0;dt<Y.length;dt++){let zt=Y[dt].camera;if(zt){let Dt=g[zt];Dt||(Dt=new ga,g[zt]=Dt);let ht=u.getCameraImage(zt);Dt.sourceTexture=ht}}}}for(let Y=0;Y<A.length;Y++){let ot=E[Y],st=A[Y];ot!==null&&st!==void 0&&st.update(ot,j,l||a)}X&&X(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let G=new Ld;G.setAnimationLoop(V),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},Hb=new we,Hd=new ie;Hd.set(-1,0,0,0,1,0,0,0,1);function Vb(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Dh(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,b,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&m(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),v(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,b,M):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Ye&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Ye&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,S=b.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,b,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=M*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,b){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let b=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wb(i,t,e,n){let s={},r={};function a(b,M){let S=M.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,M){let S=s[b.id];S===void 0&&(v(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",x));let A=M.program;n.updateUBOMapping(b,A);let E=t.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let M=i.createBuffer(),S=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(b){let M=s[b.id],S=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,d=S.length;E<d;E++){let w=S[E];if(Array.isArray(w))for(let z=0,p=w.length;z<p;z++)h(w[z],E,z,A);else h(w,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,S,A){if(f(b,M,S,A)===!0){let E=b.__offset,d=b.value;if(Array.isArray(d)){let w=0;for(let z=0;z<d.length;z++){let p=d[z],I=y(p,!0);u(p,b.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function u(b,M,S){typeof b=="number"||typeof b=="boolean"?M[S]=b:b.isMatrix3?(M[S]=b.elements[0],M[S+1]=b.elements[1],M[S+2]=b.elements[2],M[S+3]=0,M[S+4]=b.elements[3],M[S+5]=b.elements[4],M[S+6]=b.elements[5],M[S+7]=0,M[S+8]=b.elements[6],M[S+9]=b.elements[7],M[S+10]=b.elements[8],M[S+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-S),S):b.toArray(M,S)}function f(b,M,S,A){let E=b.value,d=M+"_"+S;if(Array.isArray(E)){A[d]===void 0&&(A[d]=[]);let w=A[d],z=!1;for(let p=0;p<E.length;p++)m(E[p],w,p)===!0&&(z=!0);return z}return m(E,A,d)}function m(b,M,S){if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:ArrayBuffer.isView(b)?M[S]=b.slice():M[S]=b.clone(),!0;{let A=M[S];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function v(b){let M=b.uniforms,S=0,A=16;for(let d=0,w=M.length;d<w;d++){let z=Array.isArray(M[d])?M[d]:[M[d]];for(let p=0,I=z.length;p<I;p++){let R=z[p],_=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(M[d])||Array.isArray(R.value),O=S;for(let N=0,F=_.length;N<F;N++){let k=_[N],H=y(k,P),X=S%A,V=X%H.boundary,G=X+V;S+=V,G!==0&&A-G<H.storage&&(S+=A-G),N===0&&(O=S),S+=H.storage}let C=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new C((S-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let E=S%A;return E>0&&(S+=A-E),b.__size=S,b.__cache={},this}function y(b,M){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let M=b.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Xb(){return Pi===null&&(Pi=new Cr(qb,16,16,ms,_n),Pi.name="DFG_LUT",Pi.minFilter=Ue,Pi.magFilter=Ue,Pi.wrapS=Kn,Pi.wrapT=Kn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Kc=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Un}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=m,x=new Set([hc,lc,cc]),g=new Set([Un,Fn,Nr,Xs,ac,oc]),b=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,d=[],w=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,I=!1,R=null,_=null,P=null,O=null;this._outputColorSpace=Nn;let C=0,N=0,F=null,k=-1,H=null,X=new Te,V=new Te,G=null,W=new ve(0),j=0,Y=e.width,ot=e.height,st=1,vt=null,Ct=null,dt=new Te(0,0,Y,ot),zt=new Te(0,0,Y,ot),Dt=!1,ht=new ji,Wt=new Ho,Mt=!1,Jt=!1,Lt=new we,Kt=new Z,St=new Te,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function fe(){return F===null?st:1}let U=n;function Et(L,q){return e.getContext(L,q)}let ct,At,Q,wt,gt,lt,D,T,K,at,rt,xt,_t,et,tt,pt,Tt,B,it,ut,yt,Rt,bt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),U===null){let q="webgl2";if(U=Et(q,L),U===null)throw Et(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(L){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),te("WebGLRenderer: "+L.message),L}function Zt(){ct=new iv(U),ct.init(),yt=new kb(U,ct),At=new Xx(U,ct,t,yt),Q=new Ub(U,ct),At.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),_=U.createFramebuffer(),P=U.createFramebuffer(),O=U.createFramebuffer(),wt=new av(U),gt=new Sb,lt=new Fb(U,ct,Q,gt,At,yt,wt),D=new nv(p),T=new r0(U),Rt=new Wx(U,T),K=new sv(U,T,wt,Rt),at=new cv(U,K,T,Rt,wt),B=new ov(U,At,lt),tt=new Kx(gt),rt=new Mb(p,D,ct,At,Rt,tt),xt=new Vb(p,gt),_t=new wb,et=new Ib(ct),Tt=new Vx(p,D,Q,at,v,c),pt=new Ob(p,at,At),bt=new Wb(U,wt,At,Q),it=new qx(U,ct,wt),ut=new rv(U,ct,wt),wt.programs=rt.programs,p.capabilities=At,p.extensions=ct,p.properties=gt,p.renderLists=_t,p.shadowMap=pt,p.state=Q,p.info=wt}y!==Un&&(z=new hv(y,e.width,e.height,o,s,r));let mt=new $h(p,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(L){L===void 0||L===st||(st=L,this.setSize(Y,ot,!1))},this.getSize=function(L){return L.set(Y,ot)},this.setSize=function(L,q,nt=!0){if(mt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=L,ot=q,e.width=Math.floor(L*st),e.height=Math.floor(q*st),nt===!0&&(e.style.width=L+"px",e.style.height=q+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(Y*st,ot*st).floor()},this.setDrawingBufferSize=function(L,q,nt){Y=L,ot=q,st=nt,e.width=Math.floor(L*nt),e.height=Math.floor(q*nt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(y===Un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(X)},this.getViewport=function(L){return L.copy(dt)},this.setViewport=function(L,q,nt,J){L.isVector4?dt.set(L.x,L.y,L.z,L.w):dt.set(L,q,nt,J),Q.viewport(X.copy(dt).multiplyScalar(fe()).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,q,nt,J){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,q,nt,J),Q.scissor(V.copy(zt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(L){Q.setScissorTest(Dt=L)},this.setOpaqueSort=function(L){vt=L},this.setTransparentSort=function(L){Ct=L},this.getClearColor=function(L){return L.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,nt=!0){let J=0;if(L){let $=!1;if(F!==null){let Pt=F.texture.format;$=x.has(Pt)}if($){let Pt=F.texture.type,Bt=g.has(Pt),It=Tt.getClearColor(),Ut=Tt.getClearAlpha(),$t=It.r,ee=It.g,de=It.b;Bt?(b[0]=$t,b[1]=ee,b[2]=de,b[3]=Ut,U.clearBufferuiv(U.COLOR,0,b)):(M[0]=$t,M[1]=ee,M[2]=de,M[3]=Ut,U.clearBufferiv(U.COLOR,0,M))}else J|=U.COLOR_BUFFER_BIT}q&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),z!==null&&z.dispose(),Tt.dispose(),_t.dispose(),et.dispose(),lt.dispose(),gt.dispose(),D.dispose(),at.dispose(),K.dispose(),Rt.dispose(),bt.dispose(),rt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",qu),mt.removeEventListener("sessionend",Xu),Cs.stop()};function ae(L){L.preventDefault(),Ih("WebGLRenderer: Context Lost."),I=!0}function jt(){Ih("WebGLRenderer: Context Restored."),I=!1;let L=wt.autoReset,q=pt.enabled,nt=pt.autoUpdate,J=pt.needsUpdate,$=pt.type;Zt(),wt.autoReset=L,pt.enabled=q,pt.autoUpdate=nt,pt.needsUpdate=J,pt.type=$}function Nt(L){te("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ce(L){let q=L.target;q.removeEventListener("dispose",ce),Ve(q)}function Ve(L){ti(L),gt.remove(L)}function ti(L){let q=gt.get(L).programs;q!==void 0&&(q.forEach(function(nt){rt.releaseProgram(nt)}),(L.isShaderMaterial||L.isNodeMaterial)&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,nt,J,$,Pt){q===null&&(q=qt);let Bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,It=pm(L,q,nt,J,$);Q.setMaterial(J,Bt);let Ut=nt.index,$t=1;if(J.wireframe===!0){if(Ut=K.getWireframeAttribute(nt),Ut===void 0)return;$t=2}let ee=nt.drawRange,de=nt.attributes.position,Xt=ee.start*$t,he=(ee.start+ee.count)*$t;Pt!==null&&(Xt=Math.max(Xt,Pt.start*$t),he=Math.min(he,(Pt.start+Pt.count)*$t)),Ut!==null?(Xt=Math.max(Xt,0),he=Math.min(he,Ut.count)):de!=null&&(Xt=Math.max(Xt,0),he=Math.min(he,de.count));let ke=he-Xt;if(ke<0||ke===1/0)return;Rt.setup($,J,It,nt,Ut);let Pe,Ce=it;if(Ut!==null&&(Pe=T.get(Ut),Ce=ut,Ce.setIndex(Pe)),$.isMesh)J.wireframe===!0?(Q.setLineWidth(J.wireframeLinewidth*fe()),Ce.setMode(U.LINES)):Ce.setMode(U.TRIANGLES);else if($.isLine){let hn=J.linewidth;hn===void 0&&(hn=1),Q.setLineWidth(hn*fe()),$.isLineSegments?Ce.setMode(U.LINES):$.isLineLoop?Ce.setMode(U.LINE_LOOP):Ce.setMode(U.LINE_STRIP)}else $.isPoints?Ce.setMode(U.POINTS):$.isSprite&&Ce.setMode(U.TRIANGLES);if($.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let hn=$._multiDrawStarts,Gt=$._multiDrawCounts,vn=$._multiDrawCount,_e=Ut?T.get(Ut).bytesPerElement:1,Ps=gt.get(J).currentProgram.getUniforms();for(let un=0;un<vn;un++)Ps.setValue(U,"_gl_DrawID",un),Ce.render(hn[un]/_e,Gt[un])}else if($.isInstancedMesh)Ce.renderInstances(Xt,ke,$.count);else if(nt.isInstancedBufferGeometry){let hn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Gt=Math.min(nt.instanceCount,hn);Ce.renderInstances(Xt,ke,Gt)}else Ce.render(Xt,ke)};function Wu(L,q,nt,J){R!==null&&L.isNodeMaterial&&R.setObject(J,L),Mt===!0&&tt.setState(L,nt,!1),L.transparent===!0&&L.side===An&&L.forceSinglePass===!1?(L.side=Ye,L.needsUpdate=!0,ta(L,q,J),L.side=Ti,L.needsUpdate=!0,ta(L,q,J),L.side=An):ta(L,q,J)}this.compile=function(L,q,nt=null){nt===null&&(nt=L),R!==null&&R.renderStart(L,q,nt),E=et.get(nt),E.init(q),w.push(E),nt.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),L!==nt&&L.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Jt=this.localClippingEnabled,Mt=tt.init(this.clippingPlanes,Jt),Mt===!0&&tt.setGlobalState(this.clippingPlanes,q),R!==null&&pt.render(E.state.shadowsArray,nt,q);let J=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){let It=Pt[Bt];Wu(It,nt,q,$),J.add(It)}else Wu(Pt,nt,q,$),J.add(Pt)}),E=w.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(L,q,nt=null){let J=this.compile(L,q,nt);return new Promise($=>{function Pt(){if(J.forEach(function(Bt){let Ut=gt.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Bt)}),J.size===0){$(L);return}setTimeout(Pt,10)}ct.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Pl=null;function fm(L){Pl&&Pl(L)}function qu(){Cs.stop()}function Xu(){Cs.start()}let Cs=new Ld;Cs.setAnimationLoop(fm),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(L){Pl=L,mt.setAnimationLoop(L),L===null?Cs.stop():Cs.start()},mt.addEventListener("sessionstart",qu),mt.addEventListener("sessionend",Xu),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(L,q);let nt=mt.enabled===!0&&mt.isPresenting===!0,J=z!==null&&(F===null||nt)&&z.begin(p,F);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(q),q=mt.getCamera()),L.isScene===!0&&L.onBeforeRender(p,L,q,F),E=et.get(L,w.length),E.init(q),E.state.textureUnits=lt.getTextureUnits(),w.push(E),Lt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Wt.setFromArrayCamera(q):ht.setFromProjectionMatrix(Lt,jn,q.reversedDepth),Jt=this.localClippingEnabled,Mt=tt.init(this.clippingPlanes,Jt),A=_t.get(L,d.length),A.init(),d.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Bt=p.xr.getDepthSensingMesh();Bt!==null&&Il(Bt,q,-1/0,p.sortObjects)}Il(L,q,0,p.sortObjects),A.finish(),R!==null&&R.updateLights(E.state.lightsArray),p.sortObjects===!0&&A.sort(vt,Ct),re=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,re&&Tt.addToRenderList(A,L),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&tt.beginShadows();let $=E.state.shadowsArray;if(pt.render($,L,q),Mt===!0&&tt.endShadows(),(J&&z.hasRenderPass())===!1){let Bt=A.opaque,It=A.transmissive;if(E.setupLights(),q.isArrayCamera){let Ut=q.cameras;if(It.length>0)for(let $t=0,ee=Ut.length;$t<ee;$t++){let de=Ut[$t];ju(Bt,It,L,de)}re&&Tt.render(L);for(let $t=0,ee=Ut.length;$t<ee;$t++){let de=Ut[$t];Ku(A,L,de,de.viewport)}}else It.length>0&&ju(Bt,It,L,q),re&&Tt.render(L),Ku(A,L,q)}F!==null&&N===0&&(lt.updateMultisampleRenderTarget(F),lt.updateRenderTargetMipmap(F)),J&&z.end(p),L.isScene===!0&&L.onAfterRender(p,L,q),Rt.resetDefaultState(),k=-1,H=null,w.pop(),w.length>0?(E=w[w.length-1],lt.setTextureUnits(E.state.textureUnits),Mt===!0&&tt.setGlobalState(p.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,R!==null&&R.renderEnd()};function Il(L,q,nt,J){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){let Bt=q.isArrayCamera?Wt:ht;if(!L.frustumCulled||L.intersectsFrustum(Bt)){J&&St.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Lt);let It=at.update(L),Ut=L.material;Ut.visible&&A.push(L,It,Ut,nt,St.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Bt=q.isArrayCamera?Wt:ht;if(!L.frustumCulled||L.intersectsFrustum(Bt)){let It=at.update(L),Ut=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),St.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),St.copy(It.boundingSphere.center)),St.applyMatrix4(L.matrixWorld).applyMatrix4(Lt)),Array.isArray(Ut)){let $t=It.groups;for(let ee=0,de=$t.length;ee<de;ee++){let Xt=$t[ee],he=Ut[Xt.materialIndex];he&&he.visible&&A.push(L,It,he,nt,St.z,Xt,q)}}else Ut.visible&&A.push(L,It,Ut,nt,St.z,null,q)}}}let Pt=L.children;for(let Bt=0,It=Pt.length;Bt<It;Bt++)Il(Pt[Bt],q,nt,J)}function Ku(L,q,nt,J){let{opaque:$,transmissive:Pt,transparent:Bt}=L;E.setupLightsView(nt),Mt===!0&&tt.setGlobalState(p.clippingPlanes,nt),J&&Q.viewport(X.copy(J)),$.length>0&&Za($,q,nt),Pt.length>0&&Za(Pt,q,nt),Bt.length>0&&Za(Bt,q,nt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function ju(L,q,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let Xt=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new on(1,1,{generateMipmaps:!0,type:Xt?_n:Un,minFilter:Ji,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[J.id],Bt=J.viewport||X;Pt.setSize(Bt.z*p.transmissionResolutionScale,Bt.w*p.transmissionResolutionScale);let It=p.getRenderTarget(),Ut=p.getActiveCubeFace(),$t=p.getActiveMipmapLevel();p.setRenderTarget(Pt),p.getClearColor(W),j=p.getClearAlpha(),j<1&&p.setClearColor(16777215,.5),p.clear(),re&&Tt.render(nt);let ee=p.toneMapping;p.toneMapping=Jn;let de=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),Mt===!0&&tt.setGlobalState(p.clippingPlanes,J),Za(L,nt,J),lt.updateMultisampleRenderTarget(Pt),lt.updateRenderTargetMipmap(Pt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let he=0,ke=q.length;he<ke;he++){let Pe=q[he],{object:Ce,geometry:hn,material:Gt,group:vn}=Pe;if(Gt.side===An&&Ce.layers.test(J.layers)){let _e=Gt.side;Gt.side=Ye,Gt.needsUpdate=!0,Yu(Ce,nt,J,hn,Gt,vn),Gt.side=_e,Gt.needsUpdate=!0,Xt=!0}}Xt===!0&&(lt.updateMultisampleRenderTarget(Pt),lt.updateRenderTargetMipmap(Pt))}p.setRenderTarget(It,Ut,$t),p.setClearColor(W,j),de!==void 0&&(J.viewport=de),p.toneMapping=ee}function Za(L,q,nt){let J=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Pt=L.length;$<Pt;$++){let Bt=L[$],{object:It,geometry:Ut,group:$t}=Bt,ee=Bt.material;ee.allowOverride===!0&&J!==null&&(ee=J),It.layers.test(nt.layers)&&Yu(It,q,nt,Ut,ee,$t)}}function Yu(L,q,nt,J,$,Pt){R!==null&&$.isNodeMaterial&&R.setObject(L,$),L.onBeforeRender(p,q,nt,J,$,Pt),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(p,q,nt,J,L,Pt),$.transparent===!0&&$.side===An&&$.forceSinglePass===!1?($.side=Ye,$.needsUpdate=!0,p.renderBufferDirect(nt,q,J,$,L,Pt),$.side=Ti,$.needsUpdate=!0,p.renderBufferDirect(nt,q,J,$,L,Pt),$.side=An):p.renderBufferDirect(nt,q,J,$,L,Pt),L.onAfterRender(p,q,nt,J,$,Pt)}function Ju(L){let q=0;for(let nt of L)nt.texture!==null&&q++;return q}function ta(L,q,nt){q.isScene!==!0&&(q=qt);let J=gt.get(L),$=E.state.lights,Pt=E.state.shadowsArray,Bt=$.state.version,It=rt.getParameters(L,$.state,Pt,q,nt,E.state.lightProbeGridArray),Ut=rt.getProgramCacheKey(It),$t=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let ee=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=D.get(L.envMap||J.environment,ee),J.envMapRotation=J.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",ce),$t=new Map,J.programs=$t,J.programVariants=new Map);let de=$t.get(Ut);if(de!==void 0){if(J.currentProgram===de&&J.lightsStateVersion===Bt)return $u(L,It),de}else It.uniforms=rt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,nt,It),L.onBeforeCompile(It,p),de=rt.acquireProgram(It,Ut),$t.set(Ut,de),J.uniforms=It.uniforms;let Xt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xt.clippingPlanes=tt.uniform),$u(L,It),J.needsLights=gm(L),J.lightsStateVersion=Bt,J.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.sunLights.value=$.state.sun,Xt.sunLightShadows.value=$.state.sunShadow,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.sunShadowMatrix.value=$.state.sunShadowMatrix,Xt.sunShadowCascade.value=$.state.sunShadowCascade,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Ju(E.state.lightProbeGridArray),J.currentProgram=de,J.uniformsList=null,de}function dm(L,q,nt,J,$){let Pt=gt.get(L),Bt=Pt.currentProgram.id+","+J+","+$,It=Pt.programVariants.get(Bt);return It===void 0?(It=ta(L,q,nt),Pt.programVariants.set(Bt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=J,Pt.toneMapping=$),It}function Zu(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=zr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function $u(L,q){let nt=gt.get(L);nt.outputColorSpace=q.outputColorSpace,nt.batching=q.batching,nt.batchingColor=q.batchingColor,nt.instancing=q.instancing,nt.instancingColor=q.instancingColor,nt.instancingMorph=q.instancingMorph,nt.skinning=q.skinning,nt.morphTargets=q.morphTargets,nt.morphNormals=q.morphNormals,nt.morphColors=q.morphColors,nt.morphTargetsCount=q.morphTargetsCount,nt.numClippingPlanes=q.numClippingPlanes,nt.numIntersection=q.numClipIntersection,nt.vertexAlphas=q.vertexAlphas,nt.vertexTangents=q.vertexTangents,nt.toneMapping=q.toneMapping}function pm(L,q,nt,J,$){q.isScene!==!0&&(q=qt),lt.resetTextureUnits();let Pt=q.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,It=F===null?p.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:pe.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=D.get(J.envMap||Bt,Ut),ee=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,de=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xt=!!nt.morphAttributes.position,he=!!nt.morphAttributes.normal,ke=!!nt.morphAttributes.color,Pe=Jn;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Pe=p.toneMapping);let Ce=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,hn=Ce!==void 0?Ce.length:0,Gt=gt.get(J),vn=E.state.lights;if(Mt===!0&&(Jt===!0||L!==H)){let De=L===H&&J.id===k;tt.setState(J,L,De)}let _e=!1,Ps=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==vn.state.version||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==$t||J.fog===!0&&Gt.fog!==Pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==tt.numPlanes||Gt.numIntersection!==tt.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==de||Gt.morphTargets!==Xt||Gt.morphNormals!==he||Gt.morphColors!==ke||Gt.morphTargetsCount!==hn||Gt.numLightProbeGrids!==Ju(E.state.lightProbeGridArray)?_e=!0:(Gt.outputColorSpace!==It||Gt.toneMapping!==Pe)&&(Ps=!0):(_e=!0,Gt.__version=J.version);let un=Gt.currentProgram;(_e===!0||Ps===!0)&&(un=Ps===!0?dm(J,q,$,It,Pe):ta(J,q,$),R&&J.isNodeMaterial&&R.onUpdateProgram(J,un,Gt));let $a=!1,ns=!1,Is=!1,xe=un.getUniforms(),nn=Gt.uniforms;if(Q.useProgram(un.program)&&($a=!0,ns=!0,Is=!0),J.id!==k&&(k=J.id,ns=!0),$a||H!==L){Q.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(U,"projectionMatrix",L.projectionMatrix),xe.setValue(U,"viewMatrix",L.matrixWorldInverse);let je=xe.map.cameraPosition;je!==void 0&&je.setValue(U,Kt.setFromMatrixPosition(L.matrixWorld)),At.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xe.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,ns=!0,Is=!0)}if(Gt.needsLights&&(vn.state.sunShadowMap.length>0&&xe.setValue(U,"sunShadowMap",vn.state.sunShadowMap,lt),vn.state.directionalShadowMap.length>0&&xe.setValue(U,"directionalShadowMap",vn.state.directionalShadowMap,lt),vn.state.spotShadowMap.length>0&&xe.setValue(U,"spotShadowMap",vn.state.spotShadowMap,lt),vn.state.pointShadowMap.length>0&&xe.setValue(U,"pointShadowMap",vn.state.pointShadowMap,lt)),$.isSkinnedMesh){xe.setOptional(U,$,"bindMatrix"),xe.setOptional(U,$,"bindMatrixInverse");let De=$.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),xe.setValue(U,"boneTexture",De.boneTexture,lt))}$.isBatchedMesh&&(xe.setOptional(U,$,"batchingTexture"),xe.setValue(U,"batchingTexture",$._matricesTexture,lt),xe.setOptional(U,$,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",$._indirectTexture,lt),xe.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",$._colorsTexture,lt));let ei=nt.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&B.update($,nt,un),(ns||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,xe.setValue(U,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Xb()),ns){if(xe.setValue(U,"toneMappingExposure",p.toneMappingExposure),Gt.needsLights&&mm(nn,Is),Pt&&J.fog===!0&&xt.refreshFogUniforms(nn,Pt),xt.refreshMaterialUniforms(nn,J,st,ot,E.state.transmissionRenderTarget[L.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let De=S,je=0;for(let xi of E.state.lightProbeGridArray)xi.texture!==null&&(De.textures[je]=xi.texture,De.min[je]=xi.boundingBox.min,De.max[je]=xi.boundingBox.max,De.resolution[je]=xi.resolution,De.intensity[je]=xi.intensity,je++);for(let xi in De)De[xi].length=je;nn.probesSH.value=De.textures,nn.probesMin.value=De.min,nn.probesMax.value=De.max,nn.probesResolution.value=De.resolution,nn.probesIntensity.value=De.intensity}zr.upload(U,Zu(Gt),nn,lt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(zr.upload(U,Zu(Gt),nn,lt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xe.setValue(U,"center",$.center),xe.setValue(U,"modelViewMatrix",$.modelViewMatrix),xe.setValue(U,"normalMatrix",$.normalMatrix),xe.setValue(U,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let De=J.uniformsGroups;for(let je=0,xi=De.length;je<xi;je++){let tf=De[je];bt.update(tf,un),bt.bind(tf,un)}}return un}function mm(L,q){L.ambientLightColor.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function gm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,q,nt){let J=gt.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),gt.get(L.texture).__webglTexture=q,gt.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let nt=gt.get(L);nt.__webglFramebuffer=q,nt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,nt=0){F=L,C=q,N=nt;let J=null,$=!1,Pt=!1;if(L){let It=gt.get(L);if(It.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(U.FRAMEBUFFER,It.__webglFramebuffer),X.copy(L.viewport),V.copy(L.scissor),G=L.scissorTest,Q.viewport(X),Q.scissor(V),Q.setScissorTest(G),k=-1;return}else if(It.__webglFramebuffer===void 0)lt.setupRenderTarget(L);else if(It.__hasExternalTextures)lt.rebindTextures(L,gt.get(L.texture).__webglTexture,gt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ee=L.depthTexture;if(It.__boundDepthTexture!==ee){if(ee!==null&&gt.has(ee)&&(L.width!==ee.image.width||L.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let $t=gt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[q])?J=$t[q][nt]:J=$t[q],$=!0):L.samples>0&&lt.useMultisampledRTT(L)===!1?J=gt.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[nt]:J=$t,X.copy(L.viewport),V.copy(L.scissor),G=L.scissorTest}else X.copy(dt).multiplyScalar(st).round(),V.copy(zt).multiplyScalar(st).round(),G=Dt;if(nt!==0&&(J=_),Q.bindFramebuffer(U.FRAMEBUFFER,J)&&Q.drawBuffers(L,J),Q.viewport(X),Q.scissor(V),Q.setScissorTest(G),$){let It=gt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,nt)}else if(Pt){let It=q;for(let Ut=0;Ut<L.textures.length;Ut++){let $t=gt.get(L.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,nt,It)}}else if(L!==null&&nt!==0){let It=gt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,nt)}k=-1};function Qu(L){let q=gt.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=At.textureFormatReadable(L.format),q.__typeReadable=At.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,nt,J,$,Pt,Bt,It=0){if(!(L&&L.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=Q.getBoundFramebuffer(U.READ_FRAMEBUFFER);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);try{let ee=L.textures[It],de=ee.format,Xt=ee.type;L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let he=Qu(ee);if(he.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-J&&nt>=0&&nt<=L.height-$&&U.readPixels(q,nt,J,$,yt.convert(de),yt.convert(Xt),Pt)}finally{Q.bindFramebuffer(U.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(L,q,nt,J,$,Pt,Bt,It=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(q>=0&&q<=L.width-J&&nt>=0&&nt<=L.height-$){let $t=Q.getBoundFramebuffer(U.READ_FRAMEBUFFER);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let ee=L.textures[It],de=ee.format,Xt=ee.type;L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let he=Qu(ee);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,Pt.byteLength,U.STREAM_READ),U.readPixels(q,nt,J,$,yt.convert(de),yt.convert(Xt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(U.READ_FRAMEBUFFER,$t);let Pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rd(U,Pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ke),U.deleteSync(Pe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,nt=0){let J=Math.pow(2,-nt),$=Math.floor(L.image.width*J),Pt=Math.floor(L.image.height*J),Bt=q!==null?q.x:0,It=q!==null?q.y:0;lt.setTexture2D(L,0),Q.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,Bt,It,$,Pt),Q.unbindTexture()},this.copyTextureToTexture=function(L,q,nt=null,J=null,$=0,Pt=0){let Bt,It,Ut,$t,ee,de,Xt,he,ke,Pe=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(nt!==null)Bt=nt.max.x-nt.min.x,It=nt.max.y-nt.min.y,Ut=nt.isBox3?nt.max.z-nt.min.z:1,$t=nt.min.x,ee=nt.min.y,de=nt.isBox3?nt.min.z:0;else{let xe=Math.pow(2,-$);Bt=Math.floor(L.width*xe),It=Math.floor(L.height*xe),L.isDataArrayTexture?Ut=Pe.depth:L.isData3DTexture?Ut=Math.floor(Pe.depth*xe):Ut=1,$t=0,ee=0,de=0}J!==null?(Xt=J.x,he=J.y,ke=J.z):(Xt=0,he=0,ke=0);let Ce=yt.convert(q.format),hn=yt.convert(q.type),Gt;q.isData3DTexture?(lt.setTexture3D(q,0),Gt=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(lt.setTexture2DArray(q,0),Gt=U.TEXTURE_2D_ARRAY):(lt.setTexture2D(q,0),Gt=U.TEXTURE_2D),Q.activeTexture(U.TEXTURE0),Q.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),Q.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Q.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let vn=Q.getParameter(U.UNPACK_ROW_LENGTH),_e=Q.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=Q.getParameter(U.UNPACK_SKIP_PIXELS),un=Q.getParameter(U.UNPACK_SKIP_ROWS),$a=Q.getParameter(U.UNPACK_SKIP_IMAGES);Q.pixelStorei(U.UNPACK_ROW_LENGTH,Pe.width),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe.height),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,$t),Q.pixelStorei(U.UNPACK_SKIP_ROWS,ee),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,de);let ns=L.isDataArrayTexture||L.isData3DTexture,Is=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let xe=gt.get(L),nn=gt.get(q),ei=gt.get(xe.__renderTarget),De=gt.get(nn.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let je=0;je<Ut;je++)ns&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(L).__webglTexture,$,de+je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(q).__webglTexture,Pt,ke+je)),U.blitFramebuffer($t,ee,$t+Bt,ee+It,Xt,he,Xt+Bt,he+It,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||gt.has(L)){let xe=gt.get(L),nn=gt.get(q);Q.bindFramebuffer(U.READ_FRAMEBUFFER,P),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let ei=0;ei<Ut;ei++)ns?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.__webglTexture,$,de+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,$),Is?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,Pt,ke+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,Pt),$!==0?U.blitFramebuffer($t,ee,$t+Bt,ee+It,Xt,he,Xt+Bt,he+It,U.COLOR_BUFFER_BIT,U.NEAREST):Is?U.copyTexSubImage3D(Gt,Pt,Xt,he,ke+ei,$t,ee,Bt,It):U.copyTexSubImage2D(Gt,Pt,Xt,he,$t,ee,Bt,It);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Is?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Gt,Pt,Xt,he,ke,Bt,It,Ut,Ce,hn,Pe.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,Pt,Xt,he,ke,Pe.width,Pe.height,Ut,Ce,Pe.data):U.texSubImage3D(Gt,Pt,Xt,he,ke,Bt,It,Ut,Ce,hn,Pe):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pt,Xt,he,Bt,It,Ce,hn,Pe.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pt,Xt,he,Pe.width,Pe.height,Ce,Pe.data):U.texSubImage2D(U.TEXTURE_2D,Pt,Xt,he,Bt,It,Ce,hn,Pe);Q.pixelStorei(U.UNPACK_ROW_LENGTH,vn),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),Q.pixelStorei(U.UNPACK_SKIP_ROWS,un),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,$a),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&U.generateMipmap(Gt),Q.unbindTexture()},this.initRenderTarget=function(L){gt.get(L).__webglFramebuffer===void 0&&lt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?lt.setTextureCube(L,0):L.isData3DTexture?lt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?lt.setTexture2DArray(L,0):lt.setTexture2D(L,0),Q.unbindTexture()},this.resetState=function(){C=0,N=0,F=null,Q.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Gn=Uint8Array,Fr=Uint16Array,Kb=Int32Array,Vd=new Gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wd=new Gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),jb=new Gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qd=function(i,t){for(var e=new Fr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Kb(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Xd=qd(Vd,2),Kd=Xd.b,Yb=Xd.r;Kd[28]=258,Yb[258]=28;var jd=qd(Wd,0),Jb=jd.b,cE=jd.r,eu=new Fr(32768);for(Me=0;Me<32768;++Me)Zi=(Me&43690)>>1|(Me&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,eu[Me]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,Me,za=(function(i,t,e){for(var n=i.length,s=0,r=new Fr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Fr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Fr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[eu[u]>>c]=l}else for(o=new Fr(n),s=0;s<n;++s)i[s]&&(o[s]=eu[a[i[s]-1]++]>>15-i[s]);return o}),Oa=new Gn(288);for(Me=0;Me<144;++Me)Oa[Me]=8;var Me;for(Me=144;Me<256;++Me)Oa[Me]=9;var Me;for(Me=256;Me<280;++Me)Oa[Me]=7;var Me;for(Me=280;Me<288;++Me)Oa[Me]=8;var Me,Yd=new Gn(32);for(Me=0;Me<32;++Me)Yd[Me]=5;var Me;var Zb=za(Oa,9,1);var $b=za(Yd,5,1),Qh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},hi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},tu=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Qb=function(i){return(i+7)/8|0},ty=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Gn(i.subarray(t,e))};var ey=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ui=function(i,t,e){var n=new Error(t||ey[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ui),!e)throw n;return n},ny=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,m=t.l,v=t.d,y=t.m,x=t.n;if(!s||h&&!m)return o?new Gn(0):e.subarray(0,t.b||0);o&&(e=new Gn(s*3));var g=function(dt){var zt=e.length;if(dt>zt){var Dt=new Gn(Math.max(zt*2,dt));Dt.set(e),e=Dt}};do{if(!m){h=hi(i,u,1);var b=hi(i,u+1,3);if(u+=3,b)if(b==1)m=Zb,v=$b,y=9,x=5;else if(b==2){var E=hi(i,u,31)+257,d=hi(i,u+10,15)+4,w=E+hi(i,u+5,31)+1;u+=14;for(var z=new Gn(w),p=new Gn(19),I=0;I<d;++I)p[jb[I]]=hi(i,u+I*3,7);u+=d*3;for(var R=Qh(p),_=(1<<R)-1,P=za(p,R,1),I=0;I<w;){var O=P[hi(i,u,_)];u+=O&15;var M=O>>4;if(M<16)z[I++]=M;else{var C=0,N=0;for(M==16?(N=3+hi(i,u,3),u+=2,C=z[I-1]):M==17?(N=3+hi(i,u,7),u+=3):M==18&&(N=11+hi(i,u,127),u+=7);N--;)z[I++]=C}}var F=z.subarray(0,E),k=z.subarray(E);y=Qh(F),x=Qh(k),m=za(F,y,1),v=za(k,x,1)}else ui(1);else{var M=Qb(u)+4,S=i[M-4]|i[M-3]<<8,A=M+S;if(A>s){c&&ui(0);break}l&&g(f+S),e.set(i.subarray(M,Math.min(A,M+e.length-f)),f),t.b=f+=S,t.p=u=A*8,t.f=h;continue}if(u>a){c&&ui(0);break}}l&&g(f+131072);for(var H=(1<<y)-1,X=(1<<x)-1,V=u;;V=u){var C=m[tu(i,u)&H],G=C>>4;if(u+=C&15,u>a){c&&ui(0);break}if(C||ui(2),G<256)e[f++]=G;else if(G==256){V=u,m=null;break}else{var W=G-254;if(G>264){var I=G-257,j=Vd[I];W=hi(i,u,(1<<j)-1)+Kd[I],u+=j}var Y=v[tu(i,u)&X],ot=Y>>4;Y||ui(3),u+=Y&15;var k=Jb[ot];if(ot>3){var j=Wd[ot];k+=tu(i,u)&(1<<j)-1,u+=j}if(u>a){c&&ui(0);break}l&&g(f+131072);var st=f+W;if(f<k){var vt=r-k,Ct=Math.min(k,st);for(vt+f<0&&ui(3);f<Ct;++f)e[f]=n[vt+f]}for(;f<st;++f)e[f]=e[f-k]}}t.l=m,t.p=V,t.b=f,t.f=h,m&&(h=1,t.m=y,t.d=v,t.n=x)}while(!h&&(l||f<e.length));return f!=e.length&&o?ty(e,0,f):e.subarray(0,f)};var iy=new Gn(0);var sy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ui(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},ry=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Jd(i,t){var e=sy(i),n=i.length-e-8,s=ry(i);return(n<0||s>n*1032)&&ui(6,"invalid gzip data"),ny(i.subarray(e,-8),{i:2},t&&t.out||new Gn(s),t&&t.dictionary)}var ay=typeof TextDecoder<"u"&&new TextDecoder,oy=0;try{ay.decode(iy,{stream:!0}),oy=1}catch{}var Vt=i=>document.querySelector(i),nu=i=>[...document.querySelectorAll(i)],Js=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},Ge=(i,t,e)=>Math.max(t,Math.min(e,i));var hE=Math.PI*2;var $e=matchMedia("(pointer: coarse)").matches,uE=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;var iu=i=>String(Math.floor(i)).replace(/\B(?=(\d{3})+$)/g,"\u202F");var cy=Date.now(),$c,gs,Qd=!1,Zd=!1,su=0,Ft={},ly={lang:"en"},au=()=>null,Ua=()=>null,tp=()=>null,hy=()=>null,uy=()=>{try{return JSON.parse(localStorage.getItem($c.key))||{}}catch{return{}}},fy=()=>{if(su){clearTimeout(su),su=0;try{au().storage.set([$c.key],[JSON.stringify(Ft)]).catch(()=>{})}catch{}}};function Li(){try{localStorage.setItem($c.key,JSON.stringify(Ft))}catch{}}var Jc=i=>{try{if(!Qd)return;i==="game_ready"&&(Zd=!0),Zd&&au().platform.sendMessage(i)}catch{}},Zc=!1,xs={start(){Zc=!0;try{Ua()?.game.gameplayStart()}catch{}Jc("level_started")},stop(i){if(Zc){Zc=!1;try{Ua()?.game.gameplayStop()}catch{}Jc(i===void 0||i?"level_completed":"level_failed")}},pause(i){if(Zc){try{Ua()?.game[i?"gameplayStop":"gameplayStart"]()}catch{}Jc(i?"level_paused":"level_resumed")}},happy(i="win"){try{Ua()?.game.happytime()}catch{}try{vs.ready&&tp()?.happyMoment(i)}catch{}Jc("player_got_achievement")}},Fa=(i,t)=>{},vs={on:["full","demo","bridge","gamepix"].includes("app"),ready:!1,busy:!1,stop:!1,wait:!0,last:0,get ok(){return this.on&&this.ready},get frozen(){return this.busy||this.stop||this.wait},show(i,t){if(!this.on||this.busy||!this.ready)return Promise.resolve(!1);this.busy=!0;let e=Vt("#adwait");return e.className="on",new Promise(n=>{let s=a=>{this.busy=!1,e.className="",e.innerHTML="<i></i>",gs.pause(!1,"pub"),a&&(this.last=Date.now()),n(a)},r=i==="rewarded";try{Ua().ad.requestAd(i,{adStarted:()=>gs.pause(!0,"pub"),adFinished:()=>s(!0),adError:a=>{a&&a.code==="adsDisabled"&&(this.on=!1),s(!1)}})}catch{s(!1)}})},async between(i){!this.ok||i<2||Date.now()-cy<(i<12?17e4:9e4)||Date.now()-this.last<15e4||await this.show("midgame")}},$d=0,ru=i=>{i=Math.max($d,i),$d=i;let t=Vt("#load u");t&&(t.style.width=i+"%");try{Qd&&au().setGameLoadingProgress?.(i)}catch{}try{tp()?.lifecycle.loading(Math.round(i))}catch{}try{hy()?.updateLoadProgressZeroToOne(i/100)}catch{}};async function ep(i){$c=i,gs=i.audio,Object.assign(Ft,i.defaults,uy());let t=navigator.language||"en";ru(3),ly.lang=i.setLang(Ft.lang||t),gs.vol.sfx=Ft.sfx??1,gs.vol.mus=Ft.mus??1,await i.load(n=>ru(10+85*Ge(n,0,1))),ru(100),i.ready();let e=()=>{vs.wait=!1,Vt("#load").className="off",setTimeout(()=>Vt("#load")?.remove(),700),i.go&&i.go(),gs.late&&setTimeout(gs.late,700)};document.addEventListener("visibilitychange",()=>{gs.pause(document.hidden,"page"),document.hidden&&fy()}),e()}var Mn={a:[],l:0,t0:0,slow:0};function np(i,t,e,n){let s=i-Mn.l;if(Mn.l=i,!t||s<=0||s>1500)return;if(Mn.a.length||(Mn.t0=i),Mn.a.push(s),Mn.a.length%45===0){let h=Mn.a.slice(-45).sort((u,f)=>u-f)[22];Mn.slow=h>27?Mn.slow+1:0,Mn.slow>1&&(Mn.slow=0,n&&n())}if(Mn.a.length<1800)return;let r=Mn.a.slice().sort((h,u)=>h-u),a=r.length,o=r.reduce((h,u)=>h+u,0),c=h=>+r[Math.min(a-1,Math.floor(a*h))].toFixed(1),l=h=>r.filter(u=>u>h).length;Mn.a=[],Fa("performance_sample",{game_version:"1",target_fps:60,window_ms:Math.round(i-Mn.t0),active_ms:Math.round(o),frame_count:a,fps_avg:+(a/o*1e3).toFixed(1),fps_p10:+(1e3/c(.9)).toFixed(1),frame_time_p50_ms:c(.5),frame_time_p95_ms:c(.95),frame_time_p99_ms:c(.99),frame_time_max_ms:c(1),frames_over_50ms:l(50),frames_over_100ms:l(100),frames_over_250ms:l(250),frames_over_500ms:l(500),frames_over_1000ms:l(1e3),quality:e})}var $s={};vm($s,{apply:()=>Vr,couche:()=>by,duck:()=>my,engine:()=>_y,late:()=>py,layer:()=>vy,loop:()=>Wr,music:()=>Zs,pause:()=>gy,play:()=>Ae,play3:()=>xy,preload:()=>lu,racer:()=>My,setup:()=>cu,temps:()=>yy,unlock:()=>Hn,vol:()=>Gr});var Yt=null,kr,ys,Br,ge=null,bs=null,cn={},Di=new Set,ou={};var Gr={sfx:1,mus:1},sp=[],ka={},Hr={};function cu(i){sp=i.sfx,ka=i.music,Hr=i.levels||{}}var dy=async i=>{let t=window.__SND&&window.__SND[i];if(t){let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}let e=await fetch(`sounds/${i}.mp3`);if(!e.ok)throw 0;return e.arrayBuffer()};async function rp(i,t){let e=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),n=0;await Promise.all(i.map(async s=>{try{let r=await dy(s);cn[s]=await new Promise((a,o)=>{let c=e.decodeAudioData(r,a,o);c&&c.catch&&c.catch(o)})}catch{}t&&t(++n/i.length)}))}var lu=i=>rp(sp,i);async function py(){for(let i in ka)cn[i]||await rp([i]),bs===i&&(ge=null,Zs(i))}function Hn(){if(Yt){Yt.state!=="running"&&!Di.size&&Yt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(i&&(Yt=new i,kr=Yt.createDynamicsCompressor(),kr.threshold.value=-10,kr.ratio.value=4,kr.connect(Yt.destination),ys=Yt.createGain(),Br=Yt.createGain(),ys.connect(kr),Br.connect(kr),Vr(),Di.size&&Yt.suspend(),bs)){let t=bs;bs=null,Zs(t)}}var Qc=1;function Vr(){if(!Yt)return;let i=Yt.currentTime;ys.gain.setTargetAtTime(Gr.sfx*.85,i,.03),Br.gain.setTargetAtTime(Gr.mus*.42*Qc,i,Qc<1?.05:.16)}function my(i){i!==Qc&&(Qc=i,Vr())}function gy(i,t="x"){i?Di.add(t):Di.delete(t),Yt&&(Di.size?Yt.suspend():Yt.resume())}function Ae(i,t=1,e=1,n=.05){if(window.__son&&window.__son(i,(Hr[i]??.6)*t,e),!Yt||!cn[i]||Di.size)return;let s=Yt.currentTime;if(ou[i]&&s-ou[i]<.035)return;ou[i]=s;let r=Yt.createBufferSource(),a=Yt.createGain();r.buffer=cn[i],r.playbackRate.value=e*(1+(Math.random()-.5)*2*n),a.gain.value=(Hr[i]??.6)*t,r.connect(a),a.connect(ys),r.start()}function xy(i,t=1,e=0,n=1,s=0){if(window.__son&&t>.01&&window.__son(i,(Hr[i]??.6)*t*(s?.6:1),n),!Yt||!cn[i]||Di.size||t<.01)return;let r=Yt.currentTime,a=Yt.createBufferSource(),o=Yt.createGain();a.buffer=cn[i],a.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=(Hr[i]??.6)*t;let c=a;if(s){let l=Yt.createBiquadFilter();l.type="lowpass",l.frequency.value=s,a.connect(l),c=l}if(Yt.createStereoPanner){let l=Yt.createStereoPanner();l.pan.value=Math.max(-1,Math.min(1,e)),c.connect(l),c=l}c.connect(o),o.connect(ys),a.start()}var ip={};function Wr(i,t,e=1){if(!Yt||!cn[i])return;let n=ip[i];if(!n){if(t<.01)return;let s=Yt.createBufferSource(),r=Yt.createGain();s.buffer=cn[i],s.loop=!0,s.loopStart=.06,s.loopEnd=cn[i].duration-.08,r.gain.value=0,s.connect(r),r.connect(ys),s.start(0,.06),n=ip[i]={s,a:r}}n.a.gain.setTargetAtTime((Hr[i]??.6)*t,Yt.currentTime,.12),n.s.playbackRate.setTargetAtTime(e,Yt.currentTime,.1)}function Zs(i,t=1){if(bs===i&&ge){ge.playbackRate.setTargetAtTime(t,Yt.currentTime,.3);return}if(bs=i,!Yt)return;if(ge){let n=ge;n.g.gain.setTargetAtTime(0,Yt.currentTime,.15),n.g2&&n.g2.gain.setTargetAtTime(0,Yt.currentTime,.15);for(let s in n.m||{})n.m[s].g.gain.setTargetAtTime(0,Yt.currentTime,.15);setTimeout(()=>{try{n.stop(),n.s2&&n.s2.stop();for(let s in n.m||{})n.m[s].s.stop()}catch{}},700),ge=null}if(!i||!cn[i])return;let e=ka[i];ge=Yt.createBufferSource(),ge.g=Yt.createGain(),ge.buffer=cn[i],ge.loop=!0,ge.loopStart=e.pad,ge.loopEnd=e.pad+e.len,ge.playbackRate.value=t,ge.connect(ge.g),ge.g.connect(Br),ge.start(0,e.pad),ge.t0=Yt.currentTime}function vy(i,t){if(!Yt||!ge||!cn[i]||Di.size)return;let e=ka[bs];if(ge.l!==i){if(t<.01)return;let n=Yt.createBufferSource(),s=Yt.createGain();n.buffer=cn[i],n.loop=!0,n.loopStart=e.pad,n.loopEnd=e.pad+e.len,s.gain.value=0,n.connect(s),s.connect(Br),n.start(0,e.pad+(Yt.currentTime-ge.t0)%e.len),ge.l=i,ge.s2=n,ge.g2=s}ge.g2.gain.setTargetAtTime(t,Yt.currentTime,.6)}function by(i,t,e=.35){if(!Yt||!ge||!cn[i]||Di.size)return;let n=ka[bs];ge.m||(ge.m={});let s=ge.m[i];if(!s){if(t<.01)return;let r=Yt.createBufferSource(),a=Yt.createGain();r.buffer=cn[i],r.loop=!0,r.loopStart=n.pad,r.loopEnd=n.pad+n.len,a.gain.value=0,r.connect(a),a.connect(Br);let o=Yt.currentTime+.03;r.start(o,n.pad+(o-ge.t0)%n.len),s=ge.m[i]={s:r,g:a,v:-1}}s.v!==t&&(s.v=t,s.g.gain.setTargetAtTime(t,Yt.currentTime,e))}var yy=()=>Yt&&ge&&Yt.state==="running"?Yt.currentTime-ge.t0:-1;function ap(i,t,e){let n=null;return(s,r,a,o,c)=>{if(!Yt||Di.size||!cn[i])return;if(!n){if(!a)return;let h=Yt.createBufferSource(),u=Yt.createBiquadFilter(),f=Yt.createGain(),m=Yt.createStereoPanner?Yt.createStereoPanner():null;h.buffer=cn[i],h.loop=!0,h.loopStart=2,h.loopEnd=4,u.type="lowpass",u.Q.value=e,f.gain.value=0,h.connect(u),u.connect(f),m?(f.connect(m),m.connect(ys)):f.connect(ys),h.start(0,2),n={s:h,f:u,g:f,p:m}}let l=Yt.currentTime;n.s.playbackRate.setTargetAtTime(s/t,l,c),n.f.frequency.setTargetAtTime(r,l,.05),n.g.gain.setTargetAtTime(a,l,.07),n.p&&n.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,o)),l,.08)}}function _y(i=1){let t=ap("eng",72,1.2);return{set(e,n,s){t(48+74*e,380+1300*e+900*n,s?(.16+.2*n+.09*e)*i:0,0,.06)}}}function My(i=1){let t=ap("rac",220,1);return{set(e,n,s,r=0,a=1){t((92+330*e)*a,700+4200*e*(.45+.55*n),s?(.15+.17*n+.07*e)*i*(typeof s=="number"?s:1):0,r,.035)}}}var qr=["en","fr","es","pt","de","it","nl","pl","tr","id"],Qs=0,tl={play:["PLAY","JOUER","JUGAR","JOGAR","SPIELEN","GIOCA","SPELEN","GRAJ","OYNA","MAIN"],again:["PLAY AGAIN","REJOUER","OTRA VEZ","DE NOVO","NOCHMAL","ANCORA","OPNIEUW","JESZCZE RAZ","TEKRAR","MAIN LAGI"],home:["HOME","ACCUEIL","INICIO","IN\xCDCIO","START","HOME","START","MENU","ANA MEN\xDC","BERANDA"],back:["BACK","RETOUR","VOLVER","VOLTAR","ZUR\xDCCK","INDIETRO","TERUG","WSTECZ","GER\u0130","KEMBALI"],pz:["PAUSED","PAUSE","PAUSA","PAUSA","PAUSE","PAUSA","PAUZE","PAUZA","DURAKLATILDI","JEDA"],pzR:["RESUME","REPRENDRE","CONTINUAR","CONTINUAR","WEITER","RIPRENDI","VERDER","WZN\xD3W","DEVAM ET","LANJUT"],pzQ:["QUIT","QUITTER","SALIR","SAIR","BEENDEN","ESCI","STOPPEN","WYJD\u0179","\xC7IK","KELUAR"],snd:["SOUND","SONS","SONIDO","SOM","TON","SUONI","GELUID","D\u0179WI\u0118K","SES","SUARA"],mus:["MUSIC","MUSIQUE","M\xDASICA","M\xDASICA","MUSIK","MUSICA","MUZIEK","MUZYKA","M\xDCZ\u0130K","MUSIK"],lng:["LANGUAGE","LANGUE","IDIOMA","IDIOMA","SPRACHE","LINGUA","TAAL","J\u0118ZYK","D\u0130L","BAHASA"],ctl:["CONTROLS","MANETTE","CONTROLES","CONTROLES","STEUERUNG","COMANDI","BESTURING","STEROWANIE","KONTROL","KONTROL"],senL:["GENTLE","DOUCE","SUAVE","SUAVE","SANFT","DOLCE","RUSTIG","\u0141AGODNA","YUMU\u015EAK","HALUS"],senH:["FAST","RAPIDE","R\xC1PIDA","R\xC1PIDA","SCHNELL","RAPIDA","SNEL","SZYBKA","HIZLI","CEPAT"],watch:["WATCH AN AD","REGARDER UNE PUB","VER UN ANUNCIO","VER UM AN\xDANCIO","WERBUNG ANSEHEN","GUARDA UN ANNUNCIO","BEKIJK EEN AD","OBEJRZYJ REKLAM\u0118","REKLAM \u0130ZLE","TONTON IKLAN"],noad:["No ad right now","Pas de pub pour le moment","No hay anuncio ahora","Sem an\xFAncio agora","Gerade keine Werbung","Nessun annuncio ora","Nu geen advertentie","Brak reklamy teraz","\u015Eu an reklam yok","Belum ada iklan"],lvl:["LEVEL","NIVEAU","NIVEL","N\xCDVEL","LEVEL","LIVELLO","LEVEL","POZIOM","SEV\u0130YE","LEVEL"],mis:["MISSIONS","MISSIONS","MISIONES","MISS\xD5ES","MISSIONEN","MISSIONI","MISSIES","MISJE","G\xD6REVLER","MISI"],gift:["DAILY GIFT","CADEAU DU JOUR","REGALO DIARIO","PRESENTE DO DIA","TAGES\xADGESCHENK","REGALO DEL GIORNO","DAGCADEAU","PREZENT DNIA","G\xDCN\xDCN HED\u0130YES\u0130","HADIAH HARIAN"],day:["DAY {n}","JOUR {n}","D\xCDA {n}","DIA {n}","TAG {n}","GIORNO {n}","DAG {n}","DZIE\u0143 {n}","{n}. G\xDCN","HARI {n}"],free:["FREE","GRATUIT","GRATIS","GR\xC1TIS","GRATIS","GRATIS","GRATIS","ZA DARMO","BEDAVA","GRATIS"],neu:["NEW!","NOUVEAU !","\xA1NUEVO!","NOVO!","NEU!","NOVIT\xC0!","NIEUW!","NOWE!","YEN\u0130!","BARU!"],ok:["OK","OK","OK","OK","OK","OK","OK","OK","TAMAM","OK"],you:["YOU","TOI","T\xDA","VOC\xCA","DU","TU","JIJ","TY","SEN","KAMU"],go:["GO!","PARTEZ !","\xA1YA!","J\xC1!","LOS!","VIA!","GO!","START!","BA\u015ELA!","MULAI!"],chest:["CHEST","COFFRE","COFRE","BA\xDA","TRUHE","FORZIERE","KIST","SKRZYNIA","SANDIK","PETI"],chestS:["3 keys open it. Next prize:","3 cl\xE9s pour l\u2019ouvrir. Prochain cadeau :","3 llaves para abrirlo. Pr\xF3ximo premio:","3 chaves para abrir. Pr\xF3ximo pr\xEAmio:","3 Schl\xFCssel \xF6ffnen sie. N\xE4chster Preis:","3 chiavi per aprirlo. Prossimo premio:","3 sleutels om te openen. Volgende prijs:","3 klucze j\u0105 otwieraj\u0105. Nast\u0119pna nagroda:","3 anahtar a\xE7ar. S\u0131radaki \xF6d\xFCl:","3 kunci membukanya. Hadiah berikutnya:"],open:["OPEN","OUVRIR","ABRIR","ABRIR","\xD6FFNEN","APRI","OPENEN","OTW\xD3RZ","A\xC7","BUKA"],need:["Level {n}","Niveau {n}","Nivel {n}","N\xEDvel {n}","Level {n}","Livello {n}","Level {n}","Poziom {n}","Seviye {n}","Level {n}"],poor:["Not enough coins yet","Pas encore assez de pi\xE8ces","A\xFAn te faltan monedas","Ainda faltam moedas","Noch nicht genug M\xFCnzen","Non hai ancora abbastanza monete","Nog niet genoeg munten","Jeszcze za ma\u0142o monet","Hen\xFCz yeterli para yok","Koin belum cukup"],up:["LEVEL {n}!","NIVEAU {n} !","\xA1NIVEL {n}!","N\xCDVEL {n}!","LEVEL {n}!","LIVELLO {n}!","LEVEL {n}!","POZIOM {n}!","SEV\u0130YE {n}!","LEVEL {n}!"],owned:["Yours!","\xC0 toi !","\xA1Tuyo!","\xC9 seu!","Geh\xF6rt dir!","\xC8 tuo!","Van jou!","Twoje!","Senin!","Milikmu!"],key2:["Pop the balloons to get keys","\xC9clate les ballons pour gagner des cl\xE9s","Explota globos para ganar llaves","Estoure bal\xF5es para ganhar chaves","Lass Ballons platzen und hol dir Schl\xFCssel","Scoppia i palloncini per avere chiavi","Prik ballonnen door voor sleutels","Przebijaj balony i zbieraj klucze","Balonlar\u0131 patlat, anahtar kazan","Letuskan balon untuk dapat kunci"],dbl:["COINS \xD7 2","PI\xC8CES \xD7 2","MONEDAS \xD7 2","MOEDAS \xD7 2","M\xDCNZEN \xD7 2","MONETE \xD7 2","MUNTEN \xD7 2","MONETY \xD7 2","PARA \xD7 2","KOIN \xD7 2"],take:["TAKE IT","PRENDRE","RECOGER","PEGAR","NEHMEN","PRENDI","PAKKEN","ODBIERZ","AL","AMBIL"],tmr:["COME BACK TOMORROW","REVIENS DEMAIN","VUELVE MA\xD1ANA","VOLTE AMANH\xC3","KOMM MORGEN WIEDER","TORNA DOMANI","KOM MORGEN TERUG","WR\xD3\u0106 JUTRO","YARIN Y\u0130NE GEL","KEMBALI BESOK"],you1:["Best: {n}","Record : {n}","R\xE9cord: {n}","Recorde: {n}","Rekord: {n}","Record: {n}","Record: {n}","Rekord: {n}","Rekor: {n}","Rekor: {n}"],newCar:["New car","Nouvelle voiture","Coche nuevo","Carro novo","Neues Auto","Nuova auto","Nieuwe auto","Nowe auto","Yeni araba","Mobil baru"],cam:["CAMERA","CAM\xC9RA","C\xC1MARA","C\xC2MERA","KAMERA","CAMERA","CAMERA","KAMERA","KAMERA","KAMERA"],red:["RED","ROUGES","ROJOS","VERMELHOS","ROT","ROSSI","ROOD","CZERWONI","KIRMIZI","MERAH"],blue:["BLUE","BLEUS","AZULES","AZUIS","BLAU","BLU","BLAUW","NIEBIESCY","MAV\u0130","BIRU"]};function op(i){for(let t in i)tl[t]=i[t]}function el(i){let t=qr.indexOf(String(i).slice(0,2).toLowerCase());return Qs=t<0?0:t,document.documentElement.lang=qr[Qs],qr[Qs]}var nl=()=>qr[Qs],Ht=(i,t)=>{let e=tl[i]?tl[i][Qs]??tl[i][0]:i;if(t)for(let n in t)e=e.replace(`{${n}}`,t[n]);return t&&t.n==1&&Qs<4&&(e=e.replace(/(^|\s)1 (\p{L}+)( [\p{L}]+)?/u,(n,s,r,a)=>r==="fois"?n:/^ve[cz]es$/.test(r)?s+"1 vez"+(a||""):/s$/.test(r)?s+"1 "+(/(ches|xes|sses)$/.test(r)?r.slice(0,-2):r.slice(0,-1))+(a&&Qs>0&&/s$/.test(a)?a.slice(0,-1):a||""):n)),e.replace(/ ([!?:»])/g,"\xA0$1")},cp=i=>{try{let t=new Intl.DisplayNames([i],{type:"language"}).of(i);return t[0].toLocaleUpperCase(i)+t.slice(1)}catch{return i.toUpperCase()}};var Sy={pause:'<path d="M30 20v60M70 20v60" stroke-width="20"/>',play:'<path d="M28 14v72l58-36z" fill="currentColor" stroke-width="10"/>',snd:'<path d="M12 38v24h18l24 20V18L30 38z" fill="currentColor"/><path d="M68 34a22 22 0 0 1 0 32M80 22a40 40 0 0 1 0 56"/>',mus:'<path d="M36 74V22l44-9v52"/><circle cx="25" cy="74" r="11" fill="currentColor"/><circle cx="69" cy="65" r="11" fill="currentColor"/>',lng:'<circle cx="50" cy="50" r="38"/><path d="M12 50h76M50 12c-22 22-22 54 0 76M50 12c22 22 22 54 0 76"/>',ctl:'<path d="M8 28h40M76 28h16M8 72h16M52 72h40"/><circle cx="62" cy="28" r="13"/><circle cx="38" cy="72" r="13"/>',home:'<path d="M10 50L50 14l40 36M22 44v42h56V44"/>',back:'<path d="M62 16L28 50l34 34" stroke-width="15"/>',x:'<path d="M22 22l56 56M78 22L22 78" stroke-width="15"/>',coin:'<circle cx="50" cy="50" r="42" fill="#ffc928" stroke="#c9780a" stroke-width="8"/><circle cx="50" cy="50" r="26" fill="none" stroke="#fff3b0" stroke-width="7"/>',gift:'<path d="M14 44h72v44H14z" fill="#ff4f7b" stroke="#a81d48"/><path d="M8 28h84v18H8z" fill="#ff7a9b" stroke="#a81d48"/><path d="M50 28v60" stroke="#ffe14a" stroke-width="13"/><path d="M50 26C40 4 14 8 24 24zM50 26C60 4 86 8 76 24z" fill="#ffe14a" stroke="#c9780a"/>',star:'<path d="M50 8l12 27 30 3-22 20 6 30-26-15-26 15 6-30L8 38l30-3z" fill="#ffd23c" stroke="#c9780a"/>',ad:'<rect x="8" y="20" width="84" height="60" rx="14" fill="currentColor" stroke="none"/><path d="M42 36v28l24-14z" fill="var(--adi,#fff)" stroke="none"/>',lock:'<path d="M30 46V32a20 20 0 0 1 40 0v14"/><rect x="20" y="46" width="60" height="42" rx="9" fill="currentColor"/>',check:'<path d="M16 54l24 24 44-52" stroke-width="16"/>',full:'<path d="M12 36V12h24M64 12h24v24M88 64v24H64M36 88H12V64"/>',bolt:'<path d="M58 6L18 56h26l-6 38 44-54H54z" fill="currentColor"/>',target:'<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="12" fill="currentColor"/>',user:'<circle cx="50" cy="32" r="18" fill="currentColor"/><path d="M14 90c0-24 16-34 36-34s36 10 36 34z" fill="currentColor"/>',users:'<circle cx="32" cy="34" r="15" fill="currentColor"/><path d="M4 86c0-20 12-30 28-30s28 10 28 30z" fill="currentColor"/><circle cx="70" cy="30" r="13" fill="currentColor"/><path d="M62 52c20-4 34 8 34 28H70" fill="currentColor"/>',crown:'<path d="M10 78V28l22 20L50 14l18 34 22-20v50z" fill="#ffd23c" stroke="#b86a00"/>',key:'<circle cx="50" cy="28" r="18" fill="none" stroke="#ffd23c" stroke-width="13"/><path d="M50 46v44M50 68h18M50 84h14" stroke="#ffd23c" stroke-width="13"/>',heart:'<path d="M50 88C10 58 8 34 24 22c12-8 22 0 26 10 4-10 14-18 26-10 16 12 14 36-26 66z" fill="#ff3d6e" stroke="#a81d48"/>',left:'<path d="M64 14L28 50l36 36" stroke-width="17"/>',right:'<path d="M36 14l36 36-36 36" stroke-width="17"/>',list:'<path d="M12 24l8 8 14-16M12 66l8 8 14-16M50 26h38M50 70h38" stroke-width="12"/>',chest:'<path d="M12 46q0-28 24-28h28q24 0 24 28z" fill="#e0862a" stroke="#7a3f10"/><path d="M12 46h76v38H12z" fill="#c96f1a" stroke="#7a3f10"/><path d="M40 40h20v20H40z" fill="#ffd23c" stroke="#7a3f10"/>',jump:'<path d="M50 84V26M22 50l28-30 28 30" stroke-width="17"/>',wing:'<path d="M12 82V52C12 26 34 12 62 12h28c0 12-8 20-20 21h12c-2 11-11 17-23 17h10c-3 10-12 15-23 15h7c-4 9-14 13-25 13-6 0-10 1-16 4z" fill="currentColor" stroke-width="6"/>',cam:'<path d="M10 30h18l8-12h28l8 12h18v52H10z" fill="currentColor"/><circle cx="50" cy="54" r="15" stroke="var(--ic,#fff)"/>'},_s=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${Sy[i]}</svg>`;var il=null,sl=()=>Vt("#sheet").className!=="";function lp(i,t,e={}){let n=Vt("#sheet");return n.innerHTML=`<header><button class="x" aria-label="${Ht("back")}">${_s("back")}</button><h2>${i}</h2><div class="hr">${e.right||""}</div></header><div class="body">${t}</div>`,n.className="on "+(e.cls||""),il=e.close||null,n.querySelector(".x").onclick=()=>{Ae("click"),hp()},n}function hp(){let i=il;il=null,Vt("#sheet").className="",i&&i()}var fu=[],hu=0;function up(i){fu.push(i),du()}function du(){if(hu>1||!fu.length)return;hu++;let i=Js("div","toast",fu.shift());Vt("#toasts").append(i),setTimeout(()=>{i.classList.add("bye"),setTimeout(()=>{i.remove(),hu--,du()},260)},2600),setTimeout(du,350)}var pu=5,Ey=()=>{let i=((Ft.sen||pu)-1)/8;return{r:96-60*i,e:1.6-.6*i,v:Math.min(1,.78+.44*i)}},fp=()=>({on:!1,id:-1,x:0,z:0,bx:0,by:0,kx:0,ky:0,r:60});function mu(i,t,e){let n=Ey(),s=i.r=n.r,r=t-i.bx,a=e-i.by,o=Math.hypot(r,a);if(o>s*1.45){let h=(o-s*1.45)/o;i.bx+=r*h,i.by+=a*h,r=t-i.bx,a=e-i.by,o=Math.hypot(r,a)}let c=o<5?0:Math.min(1,o/s)**n.e*n.v,l=o?Math.min(o,s)/o:0;return i.kx=r*l,i.ky=a*l,i.x=o?r/o*c:0,i.z=o?a/o*c:0,c}var gu=i=>{i.on=!1,i.id=-1,i.x=i.z=0};function dp(i,t){i.className="joy"+(t.on?" on":""),t.on&&(i.style.transform=`translate(${t.bx}px,${t.by}px)`,i.style.setProperty("--r",t.r+"px"),i.firstElementChild.style.transform=`translate(${t.kx}px,${t.ky}px)`)}function rl(i){i.innerHTML=`<div class="sen"><button data-d="-1" aria-label="-">\u2212</button><div><input type="range" min="1" max="9" step="1" aria-label="${Ht("ctl")}"><p><span>${Ht("senL")}</span><b></b><span>${Ht("senH")}</span></p></div><button data-d="1" aria-label="+">+</button></div>`;let t=i.querySelector("input"),e=i.querySelector(".sen b"),n=()=>{t.value=Ft.sen||pu,e.textContent=t.value,t.style.setProperty("--p",(t.value-1)/8*100+"%")},s=r=>{Ft.sen=Ge(r,1,9),Li(),n()};t.oninput=()=>s(+t.value),i.querySelectorAll("button").forEach(r=>r.onclick=()=>{Ae("click"),s((Ft.sen||pu)+ +r.dataset.d)}),n()}var uu=(i,t,e,n)=>`<button id="${i}" class="${n?"off":""}">${_s(t)}<b>${Ht(e)}</b></button>`;function pp(i,t){let e=i.querySelector("#tS"),n=i.querySelector("#tM"),s=i.querySelector("#tL"),r=i.querySelector("#tF");e.onclick=()=>{Ft.sfx=Ft.sfx?0:1,Gr.sfx=Ft.sfx,Vr(),Li(),e.className=Ft.sfx?"":"off",Ae("click")},n.onclick=()=>{Ft.mus=Ft.mus?0:1,Gr.mus=Ft.mus,Vr(),Li(),n.className=Ft.mus?"":"off",Ae("click")},s.onclick=()=>{Ae("click"),lp(Ht("lng"),`<div class="langs">${qr.map(o=>`<button data-l="${o}" class="${o===nl()?"cur":""}">${cp(o)}</button>`).join("")}</div>`,{close:t}).querySelectorAll("[data-l]").forEach(o=>o.onclick=()=>{Ae("click"),Ft.lang=el(o.dataset.l),Li(),document.dispatchEvent(new Event("langue")),hp()})},r&&(r.onclick=()=>{Ae("click");try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}})}var mp=()=>`<div class="tog">${uu("tS","snd","snd",!Ft.sfx)}${uu("tM","mus","mus",!Ft.mus)}${uu("tL","lng","lng")}</div>${$e?'<div id="tC"></div>':""}`;function xu(i={}){let t=lp(Ht("ctl"),`<div class="pzb">${mp()}${i.extra||""}</div>`,{cls:"mid",close:i.close});return pp(t,()=>xu(i)),$e&&rl(t.querySelector("#tC")),i.wire&&i.wire(t),t}var tr=null,Xr=()=>!!tr;function vu(i){let t=!tr;tr=i;let e=Vt("#sheet");t&&xs.pause(!0),e.innerHTML=`<div class="body"><div class="pzb"><h2>${Ht("pz")}</h2>${i.info?`<p>${i.info}</p>`:""}<button id="pzR" class="go">${_s("play")}${Ht("pzR")}</button>${mp()}${i.extra||""}<button id="pzQ">${Ht("pzQ")}</button></div></div>`,e.className="on mid pz",il=null,pp(e,()=>vu(i)),$e&&rl(e.querySelector("#tC")),Vt("#pzR").onclick=gp,Vt("#pzQ").onclick=()=>{Ae("click"),tr=null,e.className="",i.quit()},$e||Vt("#pzR").focus({preventScroll:!0}),i.wire&&i.wire(e)}function gp(){if(!tr)return;let i=tr;tr=null,Hn(),Ae("click"),Vt("#sheet").className="",xs.pause(!1),i.resume&&i.resume()}function xp(i){addEventListener("keydown",t=>{if(!(t.repeat||t.target&&t.target.tagName==="INPUT"&&t.target.type!=="range"||t.code!=="Escape"&&t.code!=="KeyP")){if(Vt("#sheet").classList.contains("pz"))return gp();if(sl()){Vt("#sheet .x")?.click();return}i()}}),document.addEventListener("visibilitychange",()=>{document.hidden&&!vs.busy&&!sl()&&i()})}op({v_moto:["SPEEDER","MOTO","MOTO","MOTO","GLEITER","MOTO","ZWEEFFIETS","\u015ACIGACZ","MOTOR","MOTOR"],v_marcheur:["WALKER","MARCHEUR","CAMINANTE","ANDADOR","L\xC4UFER","CAMMINATORE","LOPER","KROCZ\u0104CY","Y\xDCR\xDCYEN","PEJALAN"],v_chasseur:["FIGHTER","CHASSEUR","CAZA","CA\xC7A","J\xC4GER","CACCIA","JAGER","MY\u015ALIWIEC","SAVA\u015E U\xC7A\u011EI","JET TEMPUR"],t_assaut:["ASSAULT","ASSAUT","ASALTO","ASSALTO","STURM","ASSALTO","AANVAL","SZTURM","H\xDCCUM","SERBU"],t_lourd:["HEAVY","LOURD","PESADO","PESADO","SCHWER","PESANTE","ZWAAR","CI\u0118\u017BKI","A\u011EIR","BERAT"],t_eclaireur:["SCOUT","\xC9CLAIREUR","EXPLORADOR","BATEDOR","SP\xC4HER","ESPLORATORE","VERKENNER","ZWIADOWCA","\u0130ZC\u0130","PENGINTAI"],t_tireur:["SNIPER","TIREUR","TIRADOR","ATIRADOR","SCHARFSCH\xDCTZE","CECCHINO","SCHERPSCHUTTER","SNAJPER","N\u0130\u015EANCI","PENEMBAK"],d_assaut:["Blaster rifle, rocket","Fusil laser, roquette","Fusil l\xE1ser, cohete","Fuzil laser, foguete","Lasergewehr, Rakete","Fucile laser, razzo","Lasergeweer, raket","Karabin laserowy, rakieta","Lazer t\xFCfe\u011Fi, roket","Senapan laser, roket"],d_lourd:["Rotary gun, shield","Mitrailleuse, bouclier","Ametralladora, escudo","Metralhadora, escudo","Drehkanone, Schild","Mitragliatrice, scudo","Draaikanon, schild","Karabin obrotowy, tarcza","D\xF6ner top, kalkan","Senapan putar, perisai"],d_eclaireur:["Scatter gun, jet dash","Fusil \xE0 \xE9clats, propulseur","Escopeta, propulsor","Espingarda, propulsor","Streuwaffe, D\xFCsensprung","Fucile a pompa, propulsore","Hagelgeweer, jetsprong","Strzelba, dopalacz","Sa\xE7ma t\xFCfe\u011Fi, jet at\u0131l\u0131\u015F\u0131","Senapan sebar, lompat jet"],d_tireur:["Long rifle, scanner","Fusil de pr\xE9cision, balise","Rifle de precisi\xF3n, esc\xE1ner","Fuzil de precis\xE3o, scanner","Pr\xE4zisionsgewehr, Scanner","Fucile di precisione, scanner","Precisiegeweer, scanner","Karabin wyborowy, skaner","Keskin ni\u015Fanc\u0131, taray\u0131c\u0131","Senapan runduk, pemindai"],deploy:["DEPLOY","D\xC9PLOYER","DESPLEGAR","IMPLANTAR","EINSETZEN","SCHIERA","INZETTEN","DO BOJU","KONU\u015ELAN","TERJUNKAN"],out:["ELIMINATED","\xC9LIMIN\xC9","ELIMINADO","ELIMINADO","AUSGESCHALTET","ELIMINATO","UITGESCHAKELD","WYELIMINOWANY","ELEND\u0130N","TERELIMINASI"],by:["by {x}","par {x}","por {x}","por {x}","von {x}","da {x}","door {x}","przez {x}","{x} taraf\u0131ndan","oleh {x}"],base:["BASE","BASE","BASE","BASE","BASIS","BASE","BASIS","BAZA","\xDCS","MARKAS"],where:["WHERE?","O\xD9 ?","\xBFD\xD3NDE?","ONDE?","WO?","DOVE?","WAAR?","GDZIE?","NEREDE?","DI MANA?"],win:["VICTORY","VICTOIRE","VICTORIA","VIT\xD3RIA","SIEG","VITTORIA","OVERWINNING","ZWYCI\u0118STWO","ZAFER","MENANG"],lose:["DEFEAT","D\xC9FAITE","DERROTA","DERROTA","NIEDERLAGE","SCONFITTA","NEDERLAAG","PORA\u017BKA","YEN\u0130LG\u0130","KALAH"],took:["{x} CAPTURED","{x} CAPTUR\xC9","{x} CAPTURADO","{x} CAPTURADO","{x} EROBERT","{x} CATTURATO","{x} VEROVERD","{x} ZDOBYTY","{x} ALINDI","{x} DIREBUT"],lost:["{x} LOST","{x} PERDU","{x} PERDIDO","{x} PERDIDO","{x} VERLOREN","{x} PERSO","{x} VERLOREN","{x} STRACONY","{x} KAYBED\u0130LD\u0130","{x} HILANG"],colo:["THE COLOSSUS IS COMING","LE COLOSSE ARRIVE","LLEGA EL COLOSO","O COLOSSO EST\xC1 VINDO","DER KOLOSS KOMMT","ARRIVA IL COLOSSO","DE KOLOS KOMT ERAAN","NADCHODZI KOLOS","DEV GEL\u0130YOR","SANG KOLOSUS DATANG"],coloS:["Ride the light beams to capture its back","Monte par les colonnes de lumi\xE8re et prends son dos","Sube por los rayos de luz y captura su lomo","Suba pelos raios de luz e capture o topo","Fahre in den Lichts\xE4ulen hoch und erobere seinen R\xFCcken","Sali con i raggi di luce e conquista il dorso","Ga omhoog in de lichtstralen en verover zijn rug","Wjed\u017A s\u0142upem \u015Bwiat\u0142a i zdob\u0105d\u017A jego grzbiet","I\u015F\u0131k s\xFCtunlar\u0131yla s\u0131rt\u0131na \xE7\u0131k ve ele ge\xE7ir","Naik lewat pilar cahaya dan rebut punggungnya"],coloN:["COLOSSUS","COLOSSE","COLOSO","COLOSSO","KOLOSS","COLOSSO","KOLOS","KOLOS","DEV","KOLOSUS"],hero:["HERO READY","H\xC9ROS PR\xCAT","H\xC9ROE LISTO","HER\xD3I PRONTO","HELD BEREIT","EROE PRONTO","HELD KLAAR","BOHATER GOTOWY","KAHRAMAN HAZIR","PAHLAWAN SIAP"],heroB:["Another hero is already in the field","Un autre h\xE9ros est d\xE9j\xE0 sur le terrain","Ya hay otro h\xE9roe en combate","Outro her\xF3i j\xE1 est\xE1 em campo","Ein anderer Held ist schon im Einsatz","Un altro eroe \xE8 gi\xE0 in campo","Er is al een andere held in het veld","Inny bohater ju\u017C walczy","Sahada ba\u015Fka bir kahraman var","Pahlawan lain sudah di medan"],p_elim:["ELIMINATION","\xC9LIMINATION","ELIMINACI\xD3N","ELIMINA\xC7\xC3O","AUSGESCHALTET","ELIMINAZIONE","ELIMINATIE","ELIMINACJA","ELEME","ELIMINASI"],p_tete:["HEADSHOT","TIR \xC0 LA T\xCATE","A LA CABEZA","NA CABE\xC7A","KOPFTREFFER","COLPO ALLA TESTA","KOPSCHOT","W G\u0141OW\u0118","KAFADAN","TEMBAK KEPALA"],p_aide:["ASSIST","AIDE","ASISTENCIA","ASSIST\xCANCIA","BEIHILFE","ASSIST","ASSIST","ASYSTA","AS\u0130ST","BANTUAN"],p_prise:["POINT CAPTURED","POINT CAPTUR\xC9","PUNTO CAPTURADO","PONTO CAPTURADO","PUNKT EROBERT","PUNTO CATTURATO","PUNT VEROVERD","PUNKT ZDOBYTY","NOKTA ALINDI","TITIK DIREBUT"],p_neutre:["POINT NEUTRALIZED","POINT NEUTRALIS\xC9","PUNTO NEUTRALIZADO","PONTO NEUTRALIZADO","PUNKT NEUTRALISIERT","PUNTO NEUTRALIZZATO","PUNT GENEUTRALISEERD","PUNKT ZNEUTRALIZOWANY","NOKTA TARAFSIZ","TITIK DINETRALKAN"],p_def:["DEFENSE","D\xC9FENSE","DEFENSA","DEFESA","VERTEIDIGUNG","DIFESA","VERDEDIGING","OBRONA","SAVUNMA","BERTAHAN"],p_engin:["VEHICLE DESTROYED","ENGIN D\xC9TRUIT","VEH\xCDCULO DESTRUIDO","VE\xCDCULO DESTRU\xCDDO","FAHRZEUG ZERST\xD6RT","VEICOLO DISTRUTTO","VOERTUIG VERNIETIGD","POJAZD ZNISZCZONY","ARA\xC7 YOK ED\u0130LD\u0130","KENDARAAN HANCUR"],p_colosse:["COLOSSUS CAPTURED","COLOSSE CAPTUR\xC9","COLOSO CAPTURADO","COLOSSO CAPTURADO","KOLOSS EROBERT","COLOSSO CATTURATO","KOLOS VEROVERD","KOLOS ZDOBYTY","DEV ELE GE\xC7\u0130R\u0130LD\u0130","KOLOSUS DIREBUT"],p_reper:["ENEMIES SPOTTED","ENNEMIS REP\xC9R\xC9S","ENEMIGOS DETECTADOS","INIMIGOS DETECTADOS","FEINDE ENTDECKT","NEMICI INDIVIDUATI","VIJANDEN GESPOT","WROGOWIE WYKRYCI","D\xDC\u015EMANLAR G\xD6R\xDCLD\xDC","MUSUH TERLIHAT"],h_move:["Move","Bouger","Moverse","Mover","Bewegen","Muoviti","Bewegen","Ruch","Hareket","Gerak"],h_look:["Aim","Viser","Apuntar","Mirar","Zielen","Mira","Richten","Celuj","Ni\u015Fan al","Bidik"],h_fire:["Fire","Tirer","Disparar","Atirar","Feuern","Spara","Vuren","Strzelaj","Ate\u015F","Tembak"],h_go:["Hold points A, B and C","Tiens les points A, B et C","Mant\xE9n los puntos A, B y C","Segure os pontos A, B e C","Halte die Punkte A, B und C","Tieni i punti A, B e C","Houd de punten A, B en C","Utrzymuj punkty A, B i C","A, B ve C noktalar\u0131n\u0131 tut","Kuasai titik A, B, dan C"],h_enter:["Board","Monter","Subir","Entrar","Einsteigen","Sali","Instappen","Wsi\u0105d\u017A","Bin","Naik"],h_exit:["Leave","Descendre","Bajar","Sair","Aussteigen","Scendi","Uitstappen","Wysi\u0105d\u017A","\u0130n","Turun"],h_cool:["Cool down","Refroidir","Enfriar","Resfriar","K\xFChlen","Raffredda","Koelen","Sch\u0142od\u017A","So\u011Fut","Dinginkan"],h_run:["Run","Courir","Correr","Correr","Rennen","Corri","Rennen","Bieg","Ko\u015F","Lari"],h_jump:["Jump","Sauter","Saltar","Pular","Springen","Salta","Springen","Skok","Z\u0131pla","Lompat"],h_nade:["Grenade","Grenade","Granada","Granada","Granate","Granata","Granaat","Granat","El bombas\u0131","Granat"],h_pow:["Power","Pouvoir","Poder","Poder","F\xE4higkeit","Potere","Kracht","Moc","G\xFC\xE7","Kekuatan"],click:["Click to take control","Clique pour prendre le contr\xF4le","Haz clic para tomar el control","Clique para assumir o controle","Klicken zum Steuern","Clicca per prendere il controllo","Klik om te besturen","Kliknij, aby przej\u0105\u0107 kontrol\u0119","Kontrol\xFC almak i\xE7in t\u0131kla","Klik untuk mengendalikan"],elims:["Eliminations","\xC9liminations","Eliminaciones","Elimina\xE7\xF5es","Eliminierungen","Eliminazioni","Eliminaties","Eliminacje","Elemeler","Eliminasi"],deaths:["Deaths","Morts","Bajas","Baixas","Verluste","Morti","Verliezen","Straty","Kay\u0131plar","Gugur"],score:["Score","Score","Puntos","Pontos","Punkte","Punti","Score","Wynik","Puan","Skor"],caps:["Captures","Captures","Capturas","Capturas","Eroberungen","Catture","Veroveringen","Przej\u0119cia","Ele ge\xE7irme","Rebutan"],rank:["RANK {n}","RANG {n}","RANGO {n}","PATENTE {n}","RANG {n}","GRADO {n}","RANG {n}","RANGA {n}","R\xDCTBE {n}","PANGKAT {n}"],sens:["AIM SPEED","VITESSE DE VIS\xC9E","VELOCIDAD DE MIRA","VELOCIDADE DA MIRA","ZIELTEMPO","VELOCIT\xC0 MIRA","RICHTSNELHEID","CZU\u0141O\u015A\u0106","N\u0130\u015EAN HIZI","KECEPATAN BIDIK"],auto:["AUTO FIRE","TIR AUTO","DISPARO AUTO","TIRO AUTO","AUTO-FEUER","FUOCO AUTO","AUTO-VUUR","AUTO-OGIE\u0143","OTO ATE\u015E","TEMBAK OTOMATIS"],gfx:["GRAPHICS","IMAGE","GR\xC1FICOS","GR\xC1FICOS","GRAFIK","GRAFICA","BEELD","GRAFIKA","GRAF\u0130K","GRAFIS"],gA:["AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","OTO","OTO"],gH:["HIGH","HAUTE","ALTA","ALTA","HOCH","ALTA","HOOG","WYSOKA","Y\xDCKSEK","TINGGI"],gM:["MEDIUM","MOYENNE","MEDIA","M\xC9DIA","MITTEL","MEDIA","MIDDEL","\u015AREDNIA","ORTA","SEDANG"],gL:["LOW","BASSE","BAJA","BAIXA","NIEDRIG","BASSA","LAAG","NISKA","D\xDC\u015E\xDCK","RENDAH"],turn:["Turn your phone sideways","Tourne ton t\xE9l\xE9phone","Gira el tel\xE9fono","Vire o celular","Dreh dein Handy quer","Ruota il telefono","Draai je telefoon","Obr\xF3\u0107 telefon","Telefonu yan \xE7evir","Putar ponselmu"]});var Ba=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),M=0;M<g.length;++M){var S=g.charCodeAt(M);b[M]=S>96?S-97:S>64?S-39:S+4}for(var A=0,M=0;M<g.length;++M)b[A++]=b[M]<60?n[b[M]]:(b[M]-60)*64+b[++M];return b.buffer.slice(0,A)}function c(g,b,M,S,A,E,d){var w=g.exports.sbrk,z=S+3&-4,p=w(z*A),I=w(E.length),R=new Uint8Array(g.exports.memory.buffer);R.set(E,I);var _=b(p,S,A,I,E.length);if(_==0&&d&&d(p,z,A),M.set(R.subarray(p,p+S*A)),w(p-w(0)),_!=0)throw new Error("Malformed buffer data: "+_)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function m(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(M){var S=M.data;b.pending-=S.count,b.requests[S.id][S.action](S.value),delete b.requests[S.id]},b}function v(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),M=new Blob([b],{type:"text/javascript"}),S=URL.createObjectURL(M),A=u.length;A<g;++A)u[A]=m(S);for(var A=g;A<u.length;++A)u[A].object.postMessage({});u.length=g,URL.revokeObjectURL(S)}function y(g,b,M,S,A){for(var E=u[0],d=1;d<u.length;++d)u[d].pending<E.pending&&(E=u[d]);return new Promise(function(w,z){var p=new Uint8Array(M),I=++f;E.pending+=g,E.requests[I]={resolve:w,reject:z},E.object.postMessage({id:I,count:g,size:b,source:p,mode:S,filter:A},[p.buffer])})}function x(g){var b=g.data;self.ready.then(function(M){if(!b.id)return self.close();try{var S=new Uint8Array(b.count*b.size);c(M,M.exports[b.mode],S,b.count,b.size,b.source,M.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:S},[S.buffer])}catch(A){self.postMessage({id:b.id,count:b.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(g){v(g)},decodeVertexBuffer:function(g,b,M,S,A){c(r,r.exports.meshopt_decodeVertexBuffer,g,b,M,S,r.exports[l[A]])},decodeIndexBuffer:function(g,b,M,S){c(r,r.exports.meshopt_decodeIndexBuffer,g,b,M,S)},decodeIndexSequence:function(g,b,M,S){c(r,r.exports.meshopt_decodeIndexSequence,g,b,M,S)},decodeGltfBuffer:function(g,b,M,S,A,E){c(r,r.exports[h[A]],g,b,M,S,r.exports[l[E]])},decodeGltfBufferAsync:function(g,b,M,S,A){return u.length>0?y(g,b,M,h[S],l[A]):a.then(function(){var E=new Uint8Array(g*b);return c(r,r.exports[h[S]],E,g,b,M,r.exports[l[A]]),E})}}})();var bu=[-.42,.5,.76].map((i,t,e)=>i/Math.hypot(...e)),wy=[1.24,.84,.5],vp=i=>`vec3(${i.map(t=>t.toFixed(5)).join(",")})`,fi=`
precision highp float;precision highp int;precision highp sampler2DShadow;
const vec3 SUN=${vp(bu)};const vec3 SUNC=${vp(wy)};
uniform vec3 uCam;uniform float uT;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
// ciel bas d\xE9tail : reflets et brouillard
vec3 cielBas(vec3 d){float y=max(-.05,d.y),k=pow(1.-clamp(y,0.,1.),3.),s=max(0.,dot(d,SUN));vec3 c=mix(vec3(.13,.21,.36),vec3(.62,.40,.30),k);return c+vec3(1.,.62,.32)*(pow(s,7.)*.42+pow(s,48.)*1.1);}
vec3 brume(vec3 c,vec3 p){vec3 v=p-uCam;float l=length(v);v/=l;float a=.0042,b=.055;float f=a*exp(-max(0.,uCam.y+2.)*b*.5);float hy=v.y*b;float od=f*l*(abs(hy*l)>1e-3?(1.-exp(-hy*l))/(hy*l):1.);od+=max(0.,l-60.)*.0011;float t=exp(-od);vec3 fc=cielBas(normalize(vec3(v.x,max(.02,v.y*.5+.03),v.z)));fc=mix(fc,fc*vec3(1.02,.94,.88),.6)*.92;return c*t+fc*(1.-t);}
vec3 aces(vec3 x){x*=.92;x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;x=a/b;x=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x;return clamp(x,0.,1.);}
vec3 etal(vec3 c){c=aces(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*vec3(.93,1.,1.07),(1.-smoothstep(0.,.45,l))*.55);c=mix(c,c*vec3(1.05,1.005,.94),smoothstep(.35,1.,l)*.6);return pow(max(c,0.),vec3(1./2.2));}
vec3 lin(vec3 c){return c*c*(c*.31+.69);}
vec3 octd(vec2 e){vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return normalize(n);}
`,al=`
uniform sampler2DShadow tOS,tOD;uniform mat4 uOS,uOD;uniform vec2 uOP;uniform float uOdk;
float pcf(sampler2DShadow t,vec3 c,float px){float s=0.;for(int i=0;i<PCF;i++){vec2 o=PC[i]*px;s+=texture(t,vec3(c.xy+o,c.z));}return s/float(PCF);}
float ombre(vec3 p,vec3 n){float k=max(0.,dot(n,SUN));vec3 q=p+n*(.05+.10*(1.-k));vec4 a=uOS*vec4(q,1.);float s=1.;if(all(lessThan(abs(a.xyz-.5),vec3(.499)))){a.z-=.0006;s=pcf(tOS,a.xyz,uOP.x);}
#ifdef ODYN
vec4 b=uOD*vec4(p+n*.03,1.);vec2 e=abs(b.xy-.5);if(max(e.x,e.y)<.49&&b.z<1.){b.z-=.0012;s=min(s,mix(1.,pcf(tOD,b.xyz,uOP.y),uOdk*smoothstep(.49,.42,max(e.x,e.y))));}
#endif
return s;}
`,ol={1:`#define PCF 1
const vec2 PC[1]=vec2[1](vec2(0.));`,4:`#define PCF 4
const vec2 PC[4]=vec2[4](vec2(-.6,-.25),vec2(.25,-.6),vec2(.6,.25),vec2(-.25,.6));`,8:`#define PCF 8
const vec2 PC[8]=vec2[8](vec2(-.33,-.95),vec2(.95,-.33),vec2(.33,.95),vec2(-.95,.33),vec2(-.4,-.1),vec2(.1,-.4),vec2(.4,.1),vec2(-.1,.4));`},cl=`
#if NL>0
uniform vec4 uLP[NL];uniform vec3 uLC[NL];
#endif
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.14159*d*d+1e-5);}
// alb : couleur, f0/m\xE9tal, rug : rugosit\xE9, ind : lumi\xE8re indirecte, oc : occlusion des reflets
vec3 eclaire(vec3 p,vec3 n,vec3 g,vec3 alb,float met,float rug,vec3 ind,float vis,float oc){
 vec3 v=normalize(uCam-p),h=normalize(v+SUN);float nl=max(0.,dot(n,SUN)),nv=max(.04,dot(n,v)),nh=max(0.,dot(n,h)),vh=max(0.,dot(v,h));vec3 f0=mix(vec3(.04),alb,met),dif=alb*(1.-met);
 float vs=vis*smoothstep(-.08,.12,dot(g,SUN));vec3 F=f0+(1.-f0)*pow(1.-vh,5.);float k=(rug+1.);k=k*k*.125;float G=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));vec3 c=dif*(ind+SUNC*nl*vs)+SUNC*3.0*nl*vs*F*G*min(ggx(nh,rug),12.);
 vec3 r=reflect(-v,n);vec3 fe=f0+(max(vec3(1.-rug),f0)-f0)*pow(1.-nv,5.);float ho=clamp(1.+r.y*1.4,.12,1.);c+=mix(cielBas(r)*ho,ind*1.05,rug*rug*.8+.1)*fe*oc*(1.-.4*rug);
#if NL>0
 for(int i=0;i<NL;i++){vec3 d=uLP[i].xyz-p;float q=dot(d,d),R=uLP[i].w;if(q<R*R){float l=sqrt(q);d/=l;float a=1.-l/R;a=a*a/(q*.12+.35);float w=max(0.,dot(n,d));vec3 hh=normalize(v+d);c+=uLC[i]*a*(dif*w+f0*ggx(max(0.,dot(n,hh)),max(.25,rug))*.22*w);}}
#endif
 return c;}
`,bp=`
void repere(vec3 n,out vec3 T,out vec3 B){if(abs(n.y)<.72){T=normalize(vec3(n.z,0.,-n.x));B=vec3(0.,1.,0.);B=normalize(B-n*dot(B,n));}else{T=normalize(vec3(1.,0.,0.)-n*n.x);B=cross(T,n);}}
`;function yp(i,t){let e=new Yn({glslVersion:li,side:Ye,depthWrite:!1,depthTest:!0,uniforms:i,defines:t,vertexShader:"precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:fi+`uniform sampler2D tBr;in vec3 d;out vec4 o;
float buttes(float a,float s,float t){float b=vn(vec2(a*s,t)),c=vn(vec2(a*s*3.3,t+7.)),e=vn(vec2(a*s*13.,t+3.));float h=smoothstep(.42,.56,b)*(.6+.4*step(.5,c))+smoothstep(.62,.7,c)*.25;return h+e*.06+.12;}
void main(){vec3 n=normalize(d);float s=max(0.,dot(n,SUN));vec3 c=cielBas(vec3(n.x,max(0.,n.y),n.z));

 // \xE9toiles p\xE2les tout en haut
 vec3 q=floor(n*210.);float st=step(.9975,h21(q.xy+q.z*7.));c+=st*smoothstep(.35,.9,n.y)*.28;
 // grande plan\xE8te \xE0 anneau
 vec3 P=normalize(vec3(.42,.27,-.88)),X=normalize(cross(vec3(0.,1.,0.),P)),Y=cross(P,X);vec2 u=vec2(dot(n,X),dot(n,Y))/max(.1,dot(n,P));if(dot(n,P)>0.){float R=.235,r=length(u)/R;float hz=1.-smoothstep(.02,.30,n.y)*.55;vec3 cb=cielBas(n);
  float lit=0.;if(r<1.){vec3 N=vec3(u/R,sqrt(max(0.,1.-r*r)));vec3 L=normalize(vec3(-.62,.42,.45));lit=smoothstep(-.12,.75,dot(N,L));vec2 w=mat2(.94,-.34,.34,.94)*N.xy;float b=textureLod(tBr,vec2(w.y*.33+textureLod(tBr,vec2(w.x*.1,w.y*.4),0.).x*.05,.17),0.).x;vec3 a=mix(vec3(.72,.50,.38),vec3(.93,.80,.64),b);a=mix(a,vec3(.55,.38,.34),smoothstep(.55,.75,vn(vec2(w.y*15.,4.)))*.5);a*=lit*1.15;float ed=smoothstep(1.,.985,r);c=mix(c,mix(a,cb,hz),ed*(.35+.65*lit+.0));}
  vec2 v=mat2(.94,-.34,.34,.94)*u/R;float e=length(vec2(v.x,v.y*5.2));float ri=smoothstep(1.32,1.38,e)*smoothstep(2.3,2.2,e)*(.45+.55*vn(vec2(e*17.,2.)))*(1.-.75*smoothstep(.02,.05,abs(e-1.86))*smoothstep(.09,.06,abs(e-1.86)));if(r<1.&&v.y>0.)ri=0.;float so=smoothstep(.0,.35,length(v-vec2(1.,-.35)*max(0.,dot(v,vec2(.8,-.6))))-.0);c=mix(c,mix(vec3(.95,.78,.6),cb,hz*.95),ri*.62*mix(.25,1.,so));}
 vec3 M=normalize(vec3(-.55,.42,-.72));float mr=length(n-M)/.026;if(mr<1.){float l=smoothstep(-.3,.8,dot(normalize(vec3(-.6,.5,.4)),vec3(dot(n-M,normalize(cross(vec3(0,1,0),M)))/.026,(n-M).y/.026,sqrt(1.-mr*mr))));c=mix(c,vec3(.8,.72,.66)*l+c*.55,smoothstep(1.,.93,mr)*.8);}
 // nuages hauts, \xE9tir\xE9s, dor\xE9s du c\xF4t\xE9 du soleil
 if(n.y>.015){vec2 p=n.xz/(n.y+.12);float w0=textureLod(tBr,p*.045,0.).x;float a=textureLod(tBr,vec2(p.x*.026+uT*.0001,p.y*.075)+w0*.045,0.).x,b=textureLod(tBr,p*vec2(.08,.19)+.4,0.).z;float k=smoothstep(.50,.80,a*.80+b*.30)*smoothstep(.015,.14,n.y);vec3 cc=mix(vec3(.82,.52,.46),vec3(1.7,1.02,.55),pow(s,2.)*.8+.12);cc*=.8+.5*b;c=mix(c,cc,k*.62);}
 // buttes au loin, noy\xE9es dans la brume
 float az=atan(n.x,n.z)*3.;for(int i=0;i<3;i++){float f=float(i),h=buttes(az+f*5.7,2.1-f*.4,f*11.)*(.115-f*.030);float yy=n.y+.01;float k=smoothstep(h+.0016,h-.0016,yy);vec3 r=mix(vec3(.36,.19,.13)*(.55+.45*vn(vec2(az*40.,yy*160.)))*(.6+.7*max(0.,dot(normalize(vec3(n.x,0.,n.z)),-normalize(vec3(SUN.x,0.,SUN.z)))*.5+.5)),cielBas(vec3(n.x,.03,n.z))*.92,.86-f*.15+.10*smoothstep(.06,0.,yy));c=mix(c,r,k);if(i==2)break;}
 c=mix(c,cielBas(vec3(n.x,.02,n.z))*.90,smoothstep(.012,-.02,n.y));
#ifdef TM
 o=vec4(etal(c),1.);
#else
 o=vec4(min(c,vec3(30.)),1.);
#endif
}`}),n=new Be(new xa(1,5),e);return n.frustumCulled=!1,n.renderOrder=5,n}var Ay=[{pr:1.6,aa:4,bl:1,sh:4096,dy:1536,pcf:8,nl:4,p:1},{pr:1,aa:4,bl:1,sh:4096,dy:1024,pcf:4,nl:2,p:.8},{pr:.85,aa:2,bl:1,sh:2048,dy:768,pcf:4,nl:1,p:.6},{pr:.75,aa:0,bl:0,sh:2048,dy:0,pcf:1,nl:0,p:.45},{pr:.55,aa:0,bl:0,sh:2048,dy:0,pcf:1,nl:0,p:.3}],Ty=i=>i<0?0:i>.99?.99:i,mn=(i,t,e)=>new Z(i,t,e),yu=128,_u=96,Sp=Ba.ready;function Mu(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n={},s=(a,o)=>new Uint8Array(i,4+t+e[a].o[o],e[a].l[o]),r=a=>n[a]||(n[a]=(()=>{let o=e[a],c=new Uint8Array(o.n*8),l=new Uint16Array(o.n*3),h=new Int8Array(o.n*2);Ba.decodeVertexBuffer(c,o.n,8,s(a,1));let u=new Uint16Array(c.buffer),f=new Int8Array(c.buffer);for(let m=0;m<o.n;m++)l[m*3]=u[m*4],l[m*3+1]=u[m*4+1],l[m*3+2]=u[m*4+2],h[m*2]=f[m*8+6],h[m*2+1]=f[m*8+7];return[l,h]})());return{H:e,at:(a,o,c,l)=>{let h=e[a];if(!h.l)return new c(i,4+t+h.o[o],l);if(o===1||o===2)return r(a)[o-1];if(o===0||o===5){let f=new c(l);return Ba.decodeIndexBuffer(new Uint8Array(f.buffer),l,c.BYTES_PER_ELEMENT,s(a,o===5?h.o.length-1:0)),f}let u=new Uint8Array(h.n*4);return Ba.decodeVertexBuffer(u,h.n,4,s(a,o-1)),u}}}var _p=(i,t,e,n)=>{let s=t.H[e];return i.setIndex(new Oe(t.at(e,0,s.big?Uint32Array:Uint16Array,s.i),1)),i.setAttribute("position",new Oe(t.at(e,1,Uint16Array,s.n*3),3,!0)),s},Mp=`uniform vec4 uPt[3];uniform vec3 uPc[3];vec3 zone(vec3 p,float ny){if(ny<.5)return vec3(0.);vec3 c=vec3(0.);for(int i=0;i<3;i++){vec2 d=p.xz-uPt[i].xy;if(abs(d.x)>uPt[i].z+1.||abs(d.y)>uPt[i].z+1.)continue;float l=length(d),q=l-uPt[i].z,w=max(.05,fwidth(l));float a=smoothstep(w,.0,abs(q))*.9+smoothstep(-1.1,0.,q)*step(q,0.)*.10;c+=uPc[i]*a*uPt[i].w;}return c;}
`;function Ep(i,t={}){let e=new Kc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.autoClear=!1,e.info.autoReset=!1,e.outputColorSpace=Us,e.toneMapping=Jn;let n=new Fs,s=new bn(62,1,.12,1400),r={R:e,scene:n,cam:s,w:1,h:1,l:t.niveau||0,q:null,T:{},exposition:1,ech:1};n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!0;let a=(U,Et)=>{let ct=new on(U,U,{depthBuffer:!0,minFilter:Ie,magFilter:Ie,generateMipmaps:!1});return ct.depthTexture=new ci(U,U,Fn),ct.depthTexture.compareFunction=Ca,ct.depthTexture.minFilter=ct.depthTexture.magFilter=Ue,ct},o=r.U={uPt:{value:Array.from({length:3},()=>new Te(0,0,1,0))},uPc:{value:Array.from({length:3},()=>mn(1,1,1))},uCam:{value:mn(0,0,0)},uT:{value:0},tOS:{value:null},tOD:{value:null},uOS:{value:new we},uOD:{value:new we},uOP:{value:new oe},uOdk:{value:.9},uLP:{value:Array.from({length:4},()=>new Te(0,-999,0,.1))},uLC:{value:Array.from({length:4},()=>mn(0,0,0))},tRel:{value:null},tLum:{value:null},tRoc:{value:null},tSab:{value:null},tCoq:{value:null},tBr:{value:null},tOs:{value:null}},c=r.def={},l=[];r.suit=U=>l.push(U);let h="uniform mat4 projectionMatrix,viewMatrix,modelMatrix;uniform vec3 uLo,uSc;",u=U=>`#ifdef PCF8
${ol[8]}
#elif defined(PCF4)
${ol[4]}
#else
${ol[1]}
#endif
`,f=`
#ifdef TM
 o=vec4(etal(c),1.);
#else
 o=vec4(min(c,vec3(24.)),1.);
#endif
`,m=(U,Et,ct={},At={})=>{let Q=new Yn({glslVersion:li,uniforms:{...o,...ct},defines:{...c},vertexShader:U,fragmentShader:Et,...At});return Q._d=Q.defines,l.push(Q),Q},v=fi+Mp+u()+al+cl+`in vec3 vP;out vec4 o;uniform sampler2D tRel,tLum,tRoc,tSab,tBr;
const vec2 DIM=vec2(341.3333,256.);
void main(){vec2 uv=vP.xz/DIM+.5;vec3 rl=texture(tRel,uv).xyz;float rk=rl.x;vec2 g=(rl.yz*2.-1.);vec3 n=normalize(vec3(g.x,sqrt(max(.02,1.-dot(g,g))),g.y));vec3 ng=n;float dist=length(uCam-vP);
 vec3 br=texture(tBr,vP.xz*.0061).xyz;float m=br.x,m2=texture(tBr,vP.xz*.047+.3).y;
 // sable
 vec2 pr=mat2(.83,-.56,.56,.83)*vP.xz;vec3 s1=texture(tSab,vP.xz*.21).xyz,s2=texture(tSab,pr*.052+.3).xyz;float s3=texture(tBr,pr*.043).x;float ds=smoothstep(60.,8.,dist);vec2 sg=(s1.yz*2.-1.)*(.15+.75*ds)+(s2.yz*2.-1.)*.38;vec3 sab=mix(vec3(.50,.285,.165),vec3(.66,.43,.27),clamp(m*1.5-.25,0.,1.));sab=mix(sab,vec3(.40,.21,.12),smoothstep(.5,.85,m2)*.28);float gr=mix(.5,s1.x,.25+.75*ds);sab*=(.74+.52*gr)*(.84+.32*s2.x)*(.74+.52*s3);
 // roche : trois plans, strates en hauteur
 float k=0.;vec3 a=sab;float rb=.5;vec3 gx=dFdx(vP),gy=dFdy(vP);if(rk>.03){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;
#define RQ(u,q) textureGrad(tRoc,(u)*q,dFdx(u)*q,dFdy(u)*q).xyz
 vec2 gz1=vec2(gx.z,gx.y),gz2=vec2(gy.z,gy.y);vec3 rx=w.x>.02?textureGrad(tRoc,vP.zy*.115,gx.zy*.115,gy.zy*.115).xyz:vec3(.5),ry=w.y>.02?textureGrad(tRoc,vP.xz*.115,gx.xz*.115,gy.xz*.115).xyz:vec3(.5),rz=w.z>.02?textureGrad(tRoc,vP.xy*.115,gx.xy*.115,gy.xy*.115).xyz:vec3(.5);vec2 q2=vec2(vP.x+vP.z,vP.y),q3=vec2(gx.x+gx.z,gx.y),q4=vec2(gy.x+gy.z,gy.y);vec3 r2=textureGrad(tRoc,q2*.027,q3*.027,q4*.027).xyz;float hb=vP.y+m*3.+textureLod(tBr,vP.xz*.016,1.).x*1.2;float st=textureLod(tBr,vec2(hb*.052,.31),0.).y,st2=textureGrad(tBr,vec2(hb*.21,.77),vec2(gx.y*.21,0.),vec2(gy.y*.21,0.)).y;vec3 roc=mix(vec3(.40,.185,.105),vec3(.60,.33,.20),st);roc=mix(roc,vec3(.70,.47,.33),smoothstep(.68,.85,st2)*.55);roc=mix(roc,vec3(.27,.125,.085),smoothstep(.30,.12,st2)*.6);rb=rx.x*w.x+ry.x*w.y+rz.x*w.z;roc*=(.35+1.3*rb)*(.55+.9*r2.x);
 vec3 rn=vec3(0.,(rx.z*2.-1.),(rx.y*2.-1.))*w.x+vec3((ry.y*2.-1.),0.,(ry.z*2.-1.))*w.y+vec3((rz.y*2.-1.),(rz.z*2.-1.),0.)*w.z;vec3 rn2=vec3((r2.y*2.-1.)*n.z,(r2.z*2.-1.),(r2.y*2.-1.)*n.x);
 k=clamp(rk*1.25-.12+(rb-.5)*.9,0.,1.);k=smoothstep(.25,.62,k);a=mix(sab,roc,k);n=normalize(n+mix(vec3(sg.x,0.,sg.y),rn*1.5+rn2*.9,k));}else n=normalize(n+vec3(sg.x,0.,sg.y));
 vec3 ind=texture(tLum,uv).xyz;ind=ind*ind*2.;float cav=mix(1.,.45+1.1*rb,k*.8);ind*=cav*(.72+.28*clamp(dot(n,ng),0.,1.));
 vec3 c=eclaire(vP,n,ng,a,0.,mix(.96,.86,k),ind,ombre(vP,ng),.35);c+=zone(vP,ng.y);c=brume(c,vP);`+f+"}",y=m(`precision highp float;in vec3 position;${h}out vec3 vP;void main(){vP=position*uSc+uLo;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,v,{uLo:{value:mn(0,0,0)},uSc:{value:mn(1,1,1)}}),x=bp+`uniform sampler2D tCoq,tRoc,tBr;
// q,m : point et normale dans le rep\xE8re de l'objet ; R : passage vers le monde
void matiere(int id,vec3 col,vec3 q,vec3 m,mat3 Rr,float ech,inout vec3 n,out vec3 alb,out float met,out float rug,out float em){alb=lin(col);met=0.;rug=.7;em=0.;vec3 T,B;
#ifdef MOBILE
 vec3 am3=abs(m);if(am3.y>max(am3.x,am3.z)*1.25){T=vec3(1,0,0);B=vec3(0,0,1);}else if(am3.z>am3.x){T=vec3(1,0,0);B=vec3(0,1,0);}else{T=vec3(0,0,1);B=vec3(0,1,0);}
#else
 repere(m,T,B);
#endif
 if(id==2){vec3 w=pow(abs(m),vec3(4.));w/=w.x+w.y+w.z;vec3 rx=texture(tRoc,q.zy*.16).xyz,ry=texture(tRoc,q.xz*.16).xyz,rz=texture(tRoc,q.xy*.16).xyz;float b=rx.x*w.x+ry.x*w.y+rz.x*w.z;alb=mix(alb,vec3(.34,.20,.13),.35);alb*=.35+1.35*b;alb=mix(alb,vec3(.50,.31,.19),smoothstep(.45,.95,m.y+(b-.5)*.5)*.6);n=normalize(n+Rr*(vec3(0.,rx.z*2.-1.,rx.y*2.-1.)*w.x+vec3(ry.y*2.-1.,0.,ry.z*2.-1.)*w.y+vec3(rz.y*2.-1.,rz.z*2.-1.,0.)*w.z)*1.5);rug=.9;return;}
 if(id==4){em=1.;rug=.4;return;}
 if(id==5){rug=.06;met=.62;em=-1.;return;}
 vec2 uv=vec2(dot(q,T),dot(q,B))*ech;vec3 t=texture(tCoq,uv).xyz;float u=(t.x-.5);
 if(id==3){float f=vn(uv*vec2(260.,30.))*.5+vn(uv*vec2(30.,260.))*.5;alb*=.72+.5*f;rug=.95;n=normalize(n+Rr*(T*(vn(uv*90.)-.5)+B*(vn(uv*90.+9.)-.5))*.35);return;}
 float am=id==6?.45:1.;n=normalize(n+Rr*(T*(t.y*2.-1.)+B*(t.z*2.-1.))*1.15*am);alb*=1.+u*1.7*am;float sal=texture(tBr,uv*.29+.3).z;
 if(id==0){rug=clamp(.50-u*.9+sal*.22,.22,.9);met=.12;float ec=smoothstep(.70,.80,sal+max(0.,u)*1.2);alb=mix(alb,vec3(.20,.17,.15),ec*.75);met=mix(met,.75,ec*.8);}
 else if(id==1){met=.88;rug=clamp(.40-u*.6+sal*.25,.2,.8);alb=mix(alb,vec3(.24,.115,.055),smoothstep(.62,.88,sal)*.5);}
 else if(id==6){rug=.93;alb*=.8+.4*sal;}else{rug=.62;alb*=.9;}
}
`,g=fi+Mp+u()+al+cl+x+`in vec3 vP,vN,vL;in vec3 vC;flat in float vM;out vec4 o;
void main(){vec3 g=normalize(vN),n=g,a;float me,ru,em;int id=int(vM+.5);matiere(id,vC,vP,g,mat3(1.),.155,n,a,me,ru,em);a+=.016*(1.-a);vec3 ind=vL*vL*2.+vec3(.05,.043,.040);
 // le sable s'accumule sur le dessus
 if(id!=4&&id!=5&&id!=2){float p=smoothstep(.75,.97,g.y)*smoothstep(.42,.62,texture(tBr,vP.xz*.11).z+.10);a=mix(a,vec3(.56,.33,.19),p*.72);me*=1.-p;ru=mix(ru,.95,p);}
 vec3 c;if(em>.5)c=a*(6.5+1.5*sin(uT*3.+vP.x));else c=eclaire(vP,n,g,a,me,ru,ind,ombre(vP,g),clamp(dot(ind,vec3(2.2)),.08,1.));c+=zone(vP,g.y);c=brume(c,vP);`+f+"}",b=m(`precision highp float;in vec3 position;in vec2 aN;in vec4 aC,aL;${h}out vec3 vP,vN,vL,vC;flat out float vM;
vec3 octd(vec2 e){vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return normalize(n);}
void main(){vP=position*uSc+uLo;vN=octd(aN);vC=aC.rgb;vM=floor(aC.a*255.+.5);vL=aL.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,g,{uLo:{value:mn(0,0,0)},uSc:{value:mn(1,1,1)}}),M=new Float32Array(yu*_u*4),S=new Cr(M,yu,_u,kn,Tn);S.needsUpdate=!0,o.tOs.value=S;let A=`precision highp float;precision highp int;in vec3 position;in vec4 aB;in float iR;uniform sampler2D tOs;${h}
mat4 os(int b,int r){vec4 x=texelFetch(tOs,ivec2(b*3,r),0),y=texelFetch(tOs,ivec2(b*3+1,r),0),z=texelFetch(tOs,ivec2(b*3+2,r),0);return mat4(x.x,y.x,z.x,0.,x.y,y.y,z.y,0.,x.z,y.z,z.z,0.,x.w,y.w,z.w,1.);}
mat4 peau(int r){int a=int(aB.x*255.+.5),b=int(aB.y*255.+.5);mat4 m=os(a,r);if(aB.z>.004)m=m*(1.-aB.z)+os(b,r)*aB.z;return m;}
`,E=`#define MOBILE
`+fi+u()+al+cl+x+`in vec3 vP,vQ,vO,vC,vRa,vRb;flat in vec2 vM;uniform sampler2D tOs;out vec4 o;
void main(){int ro=int(vM.y+.5);vec4 vE1=texelFetch(tOs,ivec2(124,ro),0),vE2=texelFetch(tOs,ivec2(125,ro),0),vE3=texelFetch(tOs,ivec2(126,ro),0);mat3 vR=mat3(vRa,vRb,cross(vRa,vRb)/max(.2,length(vRa)));vec3 g=normalize(vR*vO),n=g,a;
#ifdef CREUX
 if(vE1.w>0.){float d=vn(vQ.xz*26.+vQ.y*19.)*.6+vn(vQ.xy*61.)*.4;float e=d-vE1.w*1.12;if(e<0.)discard;if(e<.09){vec3 c=vE3.rgb*7.*(1.-e/.09);c=brume(c,vP);`+f+`return;}}
#endif
 float me,ru,em;int id=int(vM.x+.5);vec3 col=vC;if(id>=8){id-=8;col=vC.r*vE3.rgb;}matiere(id,col,vQ,normalize(vO),vR,vE2.w,n,a,me,ru,em);vec3 ind=vE1.rgb*(.62+.38*n.y);
 vec3 c;if(em>.5)c=a*(1.6+vE2.y*7.);else c=eclaire(vP,n,g,a,me,ru,ind,ombre(vP,g),clamp(dot(ind,vec3(1.8)),.15,1.));if(em<-.5)c+=a*(1.1+vE2.y*3.)*(.4+1.2*smoothstep(1.52,1.72,vQ.y));c+=vE2.x*vec3(2.4,1.5,.9)*(.35+.65*pow(1.-max(0.,dot(g,normalize(uCam-vP))),2.));c=brume(c,vP);`+f+"}",d=A+`in vec2 aN;in vec4 aC;out vec3 vP,vQ,vO,vC,vRa,vRb;flat out vec2 vM;
vec3 octd(vec2 e){vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return normalize(n);}
void main(){int r=int(iR+.5);mat4 m=peau(r);vQ=position*uSc+uLo;vO=octd(aN);vP=(m*vec4(vQ,1.)).xyz;vRa=m[0].xyz;vRb=m[1].xyz;vC=aC.rgb;vM=vec2(floor(aC.a*255.+.5),float(r));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,w=A+"void main(){vec3 p=(peau(int(iR+.5))*vec4(position*uSc+uLo,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",z="precision highp float;out vec4 o;void main(){o=vec4(1.);}",p={},I={n:0};r.osT=M;let R=[];r.fondus=(U,Et=6)=>{for(let ct of R.splice(0))r.modele(ct+"F",U,ct,Et)};let _=new oi;n.add(_),r.modele=(U,Et,ct,At=24)=>{let Q=new Vs,wt=_p(Q,Et,ct);Q.setAttribute("aN",new Oe(Et.at(ct,2,Int8Array,wt.n*2),2,!0)),Q.setAttribute("aC",new Oe(Et.at(ct,3,Uint8Array,wt.n*4),4,!0)),Q.setAttribute("aB",new Oe(Et.at(ct,4,Uint8Array,wt.n*4),4,!0));let gt=new Bs(new Float32Array(At),1);gt.setUsage(Pa),Q.setAttribute("iR",gt),Q.instanceCount=0;let lt={uLo:{value:mn(...wt.lo)},uSc:{value:mn(...wt.sc)}};!/^(moto|marcheur|chasseur|colosse)/.test(U)&&!U.endsWith("F")&&R.push(U);let D=U.endsWith("F"),T=new Be(Q,m(d,E,lt,D?{defines:{...c,CREUX:1}}:{}));D&&(T.material._creux=1),T.frustumCulled=!1,T.renderOrder=-1,T.matrixAutoUpdate=!1,T._om=m(w,z,lt,{colorWrite:!1}),_.add(T),p[U]={me:T,ir:gt,g:Q,n:0,max:At,x:[],j:/_0$/.test(U)?U.slice(0,-1)+"1":null}},r.debut=()=>{I.n=0;for(let U in p)p[U].n=0,p[U].x.length=0},r.objet=U=>{let Et=p[U];if(!Et||Et.n>=Et.max||I.n>=_u)return-1;let ct=I.n++;return Et.ir.array[Et.n++]=ct,Et.j&&p[Et.j]&&p[Et.j].x.push(ct),ct*yu*4},r.habille=(U,Et,ct={})=>{let At=r.sonde(Et.x,Et.y,Et.z),Q=U+496;M[Q]=At[0],M[Q+1]=At[1],M[Q+2]=At[2],M[Q+3]=ct.fond||0,M[Q+4]=ct.eclat||0,M[Q+5]=ct.lueur||0,M[Q+6]=0,M[Q+7]=ct.ech||.5;let wt=ct.col||[1,1,1];M[Q+8]=wt[0],M[Q+9]=wt[1],M[Q+10]=wt[2]};let P=new oi,O=new oi;n.add(P);let C=null,N=null,F=[],k=[0,0,0];r.carte=U=>{for(let ct in U.H){if(ct[0]!=="d"&&ct[0]!=="s"||!/_/.test(ct))continue;let At=new zn,Q=_p(At,U,ct),wt=ct[0]==="d"?b:y;ct[0]==="d"&&(At.setAttribute("aN",new Oe(U.at(ct,2,Int8Array,Q.n*2),2,!0)),At.setAttribute("aC",new Oe(U.at(ct,3,Uint8Array,Q.n*4),4,!0)),At.setAttribute("aL",new Oe(U.at(ct,4,Uint8Array,Q.n*4),4,!0)));let gt=wt.clone();gt.uniforms={...o,uLo:{value:mn(...Q.lo)},uSc:{value:mn(...Q.sc)}},l.push(gt);let lt=new Be(At,gt);if(lt.matrixAutoUpdate=!1,At.boundingSphere=new wi(mn(Q.lo[0]+Q.sc[0]/2,Q.lo[1]+Q.sc[1]/2,Q.lo[2]+Q.sc[2]/2),Math.hypot(...Q.sc)/2),lt._sol=ct[0]==="s",lt._om=new Yn({glslVersion:li,colorWrite:!1,side:ct[0]==="d"?An:Ti,uniforms:{uLo:gt.uniforms.uLo,uSc:gt.uniforms.uSc},vertexShader:`precision highp float;in vec3 position;${h}void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position*uSc+uLo,1.);}`,fragmentShader:z}),P.add(lt),Q.i2){let D=At.clone();for(let K in At.attributes)D.setAttribute(K,At.attributes[K]);D.boundingSphere=At.boundingSphere,D.setIndex(new Oe(U.at(ct,5,Q.big?Uint32Array:Uint16Array,Q.i2),1));let T=new Be(D,gt);T.matrixAutoUpdate=!1,T.visible=!1,T._loin=1,F.push([lt,T,At.boundingSphere,Q]),n.add(T)}}l.splice(l.indexOf(b),1),l.splice(l.indexOf(y),1);let Et=U.H.sondes;C={h:Et,d:U.at("sondes",0,Uint8Array,Et.nx*Et.nz*Et.ny*4)}},r.hauteur=()=>0;let H=[0,0,0,1],X=Float32Array.from({length:256},(U,Et)=>(Et/255)**2*2);r.sonde=(U,Et,ct)=>{if(!C)return[.4,.35,.3,1];let{h:At,d:Q}=C,wt=Math.max(0,Math.min(At.nx-1.01,U/2+At.nx/2-.5)),gt=Math.max(0,Math.min(At.nz-1.01,ct/2+At.nz/2-.5)),lt=wt|0,D=gt|0,T=wt-lt,K=gt-D,at=Math.max(0,Et-r.hauteur(U,ct)),rt=at<4.2?Math.max(0,(at-1.1)/3.1):Math.min(1.99,1+(at-4.2)/5.8),xt=Math.min(1,rt|0),_t=Math.min(1,rt-xt);for(let et=0;et<4;et++){let tt=pt=>{let Tt=((pt*At.nz+D)*At.nx+lt)*4+et,B=et<3?X:null,it=ut=>B?B[Q[ut]]:Q[ut]/255;return(it(Tt)*(1-T)+it(Tt+4)*T)*(1-K)+(it(Tt+At.nx*4)*(1-T)+it(Tt+At.nx*4+4)*T)*K};H[et]=tt(xt)*(1-_t)+(_t?tt(xt+1)*_t:0)}return H},r.textures=async(U,Et)=>{let ct=[["tRel","relief",0],["tLum","lumsol",0],["tRoc","roche",1],["tSab","sable",1],["tCoq","coque",1],["tBr","bruit",1]];await Promise.all(ct.map(async([At,Q,wt])=>{let gt=await new Promise((D,T)=>{let K=new Image;K.onload=()=>D(K),K.onerror=T,K.src=window.__BIN&&window.__BIN[Q]?"data:image/webp;base64,"+window.__BIN[Q]:U+Q+(Q==="bruit"?".png":".webp")}),lt=new sn(gt);lt.flipY=!1,lt.colorSpace=Bn,lt.wrapS=lt.wrapT=wt?wr:Kn,lt.anisotropy=wt?4:2,lt.minFilter=Ji,lt.generateMipmaps=!0,lt.needsUpdate=!0,o[At].value=lt,Et&&Et()}))};let V=yp(o,c);l.push(V.material);let G=new Fs;G.add(V);let W=null;n.add(r.ciel=new Be(V.geometry,m(V.material.vertexShader,fi+"in vec3 d;out vec4 o;uniform samplerCube tCi;void main(){vec3 n=normalize(d);vec3 c=texture(tCi,vec3(-n.x,n.y,n.z)).rgb;float s=max(0.,dot(n,SUN));c+=vec3(1.,.72,.42)*(smoothstep(.99955,.99985,s)*14.+pow(s,900.)*2.4)*smoothstep(.0,.03,n.y);"+f+"}",{tCi:{value:null}},{side:Ye,depthWrite:!1}))),r.ciel.frustumCulled=!1,r.ciel.renderOrder=5,r.cuitCiel=()=>{W?.dispose(),W=new Ys(r.l<2?1280:r.l<4?768:512,{type:_n,format:Ks,internalFormat:"R11F_G11F_B10F",generateMipmaps:!1,minFilter:Ue,magFilter:Ue,depthBuffer:!1});let U=V.material.defines;V.material.defines={CUBE:1},V.material.needsUpdate=!0,new fs(.1,10,W).update(e,G),V.material.defines=U,r.ciel.material.uniforms.tCi.value=W.texture,e.setRenderTarget(null)};let j=new Hs(-150,150,110,-110,1,420),Y=new Hs(-26,26,26,-26,1,160),ot=new we().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),st=null,vt=null,Ct=mn(...bu),dt=(U,Et,ct,At)=>{ct===P&&ct.children.forEach(D=>{D.visible=!0});let Q=ct===P?_:P,wt=Q.visible,gt=r.ciel.visible,lt=[];Q.visible=!1;for(let D of n.children)D!==ct&&D!==Q&&D.visible&&(D.visible=!1,lt.push(D));ct.children.forEach(D=>{D._m=D.material,D.material=D._om}),e.setRenderTarget(U),e.clear(!0,!0,!1),e.render(n,Et),ct.children.forEach(D=>{D.material=D._m}),Q.visible=wt,lt.forEach(D=>{D.visible=!0}),At.value.multiplyMatrices(ot,Et.projectionMatrix).multiply(Et.matrixWorldInverse)};r.ombreFixe=()=>{st?.dispose(),st=a(r.q.sh),j.position.copy(Ct).multiplyScalar(200),j.lookAt(0,0,0),j.updateMatrixWorld(),j.updateProjectionMatrix(),dt(st,j,P,o.uOS),o.tOS.value=st.depthTexture,o.uOP.value.x=1.5/r.q.sh,e.setRenderTarget(null)};let zt=U=>{if(!vt)return;let Et=52/r.q.dy,ct=mn(1,0,0).cross(Ct).normalize(),At=mn().crossVectors(Ct,ct),Q=Math.round(U.dot(ct)/Et)*Et-U.dot(ct),wt=Math.round(U.dot(At)/Et)*Et-U.dot(At),gt=U.clone().addScaledVector(ct,Q).addScaledVector(At,wt);Y.up.copy(At),Y.position.copy(gt).addScaledVector(Ct,80),Y.lookAt(gt),Y.updateMatrixWorld(),Y.updateProjectionMatrix(),dt(vt,Y,_,o.uOD)},Dt=null,ht=[],Wt=new Be(new zn().setAttribute("position",new Oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),Mt=new Fs,Jt=new Gs;Wt.frustumCulled=!1,Mt.add(Wt);let Lt="precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Kt=(U,Et)=>new Yn({glslVersion:li,vertexShader:Lt,fragmentShader:U,uniforms:Et,depthTest:!1,depthWrite:!1}),St=Kt("precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,u+px*vec2(-1,-1)).rgb+texture(t,u+px*vec2(1,-1)).rgb+texture(t,u+px*vec2(-1,1)).rgb+texture(t,u+px).rgb;c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k*.75,k*2.2,l);c=min(c,vec3(9.));}o=vec4(c,1.);}",{t:{value:null},px:{value:new oe},k:{value:0}}),qt=Kt("precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,u).rgb*4.;c+=(texture(t,u+px*vec2(1,0)).rgb+texture(t,u-px*vec2(1,0)).rgb+texture(t,u+px*vec2(0,1)).rgb+texture(t,u-px*vec2(0,1)).rgb)*2.;c+=texture(t,u+px).rgb+texture(t,u-px).rgb+texture(t,u+px*vec2(1,-1)).rgb+texture(t,u+px*vec2(-1,1)).rgb;o=vec4(c/16.*k,1.);}",{t:{value:null},px:{value:new oe},k:{value:1}});qt.blending=ds,qt.blendSrc=Ri,qt.blendDst=Ri,qt.transparent=!0;let re=Kt(fi+"in vec2 u;out vec4 o;uniform sampler2D t,b;uniform float bk,uV,uD,uX,uN;uniform vec2 px;void main(){vec2 q=u-.5;float r=dot(q,q);vec3 c=texture(t,u).rgb;{vec3 a=texture(t,u+vec2(px.x,0.)).rgb,b=texture(t,u-vec2(px.x,0.)).rgb,e=texture(t,u+vec2(0.,px.y)).rgb,f=texture(t,u-vec2(0.,px.y)).rgb;vec3 mi=min(c,min(min(a,b),min(e,f))),ma=max(c,max(max(a,b),max(e,f)));vec3 g=c+(c*4.-a-b-e-f)*uN*.5;c=clamp(g,mi*.9,ma*1.08);}if(uD>.001){vec2 k=q*uD*r*2.;c.r=texture(t,u-k).r;c.b=texture(t,u+k).b;}c+=texture(b,u).rgb*bk;c*=uX*(1.-r*uV);c=etal(c);c+=(h21(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;o=vec4(c,1.);}",{...o,t:{value:null},b:{value:null},bk:{value:.085},uV:{value:.85},uD:{value:0},uX:{value:1},uN:{value:0},px:{value:new oe}});r.fin=re.uniforms;let fe=(U,Et)=>{Wt.material=U,e.setRenderTarget(Et),e.render(Mt,Jt)};return r.taille=()=>{r.w=innerWidth,r.h=innerHeight;let U=Math.min(devicePixelRatio||1,2)*r.q.pr/1.6>0?Math.min(devicePixelRatio||1,r.q.pr):1;if(e.setPixelRatio(r.q.pr<1?r.q.pr*Math.min(1.5,devicePixelRatio||1):U),e.setSize(r.w,r.h,!1),s.aspect=r.w/r.h,s.updateProjectionMatrix(),Dt?.dispose(),Dt=null,ht.forEach(Et=>Et.dispose()),ht=[],r.q.bl){let Et=Math.round(e.domElement.width*r.ech),ct=Math.round(e.domElement.height*r.ech);re.uniforms.px.value.set(1/Et,1/ct),re.uniforms.uN.value=r.ech<.99?.55:.18,Dt=new on(Et,ct,{type:_n,format:Ks,internalFormat:"R11F_G11F_B10F",samples:r.q.aa,minFilter:Ue,magFilter:Ue});let At=Et,Q=ct;for(let wt=0;wt<5;wt++)At=Math.max(2,At>>1),Q=Math.max(2,Q>>1),ht.push(new on(At,Q,{type:_n,format:Ks,internalFormat:"R11F_G11F_B10F",depthBuffer:!1}))}},r.echelle=U=>{r.ech=U,r.taille()},r.niveau=U=>{U=Math.max(0,Math.min(4,U));let Et=r.q;r.l=U,r.q=Ay[U];for(let ct of["PCF8","PCF4","ODYN","TM","NL"])delete c[ct];r.q.pcf>1&&(c["PCF"+r.q.pcf]=1),r.q.dy&&(c.ODYN=1),r.q.bl||(c.TM=1),c.NL=r.q.nl,l.forEach(ct=>{ct.defines={...c,...ct._creux?{CREUX:1}:{}},ct.needsUpdate=!0}),vt?.dispose(),vt=r.q.dy?a(r.q.dy):null,o.tOD.value=vt?vt.depthTexture:null,vt&&(o.uOP.value.y=1.3/r.q.dy),r.taille(),P.children.length&&(!Et||Et.sh!==r.q.sh||!st)&&r.ombreFixe(),o.tBr.value&&r.cuitCiel()},r.vide=()=>{vt||(o.tOD.value=st?.depthTexture)},r.lampes=U=>{for(let Et=0;Et<4;Et++){let ct=U[Et];ct?(o.uLP.value[Et].set(ct.x,ct.y,ct.z,ct.r),o.uLC.value[Et].set(ct.c[0]*ct.k,ct.c[1]*ct.k,ct.c[2]*ct.k)):(o.uLP.value[Et].set(0,-999,0,.1),o.uLC.value[Et].set(0,0,0))}},r.projette=(U,Et,ct)=>{let At=mn(U,Et,ct).project(s);return[(At.x+1)/2*r.w,(1-At.y)/2*r.h,At.z<1&&At.z>-1]},r.image=(U,Et)=>{e.info.reset(),o.uT.value=U%1e3,s.updateMatrixWorld(),o.uCam.value.copy(s.position);for(let wt in p){let gt=p[wt],lt=Math.min(gt.x.length,gt.max-gt.n);for(let D=0;D<lt;D++)gt.ir.array[gt.n+D]=gt.x[D];gt.g.instanceCount=gt.j?0:gt.n+lt,gt.me.visible=gt.g.instanceCount>0,gt.ir.needsUpdate=!0}S.needsUpdate=!0,vt&&Et&&zt(Et);for(let wt in p){let gt=p[wt];gt.g.instanceCount=gt.n,gt.me.visible=gt.n>0}!vt&&st&&(o.tOD.value=st.depthTexture);for(let[wt,gt,lt,D]of F){let T=s.position,K=Math.max(D.lo[0]-T.x,0,T.x-D.lo[0]-D.sc[0]),at=Math.max(D.lo[2]-T.z,0,T.z-D.lo[2]-D.sc[2]),rt=Math.hypot(K,at)*s.fov/62>[44,27,21,15,11][r.l];wt.visible=!rt,gt.visible=rt}for(let wt of P.children){let gt=wt.geometry.boundingSphere,lt=gt.center.distanceTo(s.position)-gt.radius*.5;wt.renderOrder=(wt._sol?1:0)+Ty(lt/900)}for(let[wt,gt]of F)gt.renderOrder=wt.renderOrder;if(e.setRenderTarget(Dt),e.clear(!0,!0,!1),e.render(n,s),!Dt)return;let ct=Dt.texture,At=Dt.width,Q=Dt.height;for(let wt=0;wt<ht.length;wt++)St.uniforms.t.value=ct,St.uniforms.px.value.set(.5/At,.5/Q),St.uniforms.k.value=wt?0:1.15,fe(St,ht[wt]),ct=ht[wt].texture,At=ht[wt].width,Q=ht[wt].height;for(let wt=ht.length-1;wt>0;wt--)qt.uniforms.t.value=ht[wt].texture,qt.uniforms.px.value.set(1/ht[wt].width,1/ht[wt].height),qt.uniforms.k.value=1,fe(qt,ht[wt-1]);re.uniforms.t.value=Dt.texture,re.uniforms.b.value=ht[0].texture,fe(re,null)},addEventListener("resize",()=>{r.taille(),setTimeout(r.taille,250)}),r.niveau(r.l),r}var ll=.6666666666666666,Ry=-512*ll/2,Cy=-384*ll/2,Ms=4,Ni=86,Kr=64,Py=(i,t=new Float64Array(9))=>{let[e,n,s,r]=i;return t[0]=1-2*(n*n+s*s),t[1]=2*(e*n-s*r),t[2]=2*(e*s+n*r),t[3]=2*(e*n+s*r),t[4]=1-2*(e*e+s*s),t[5]=2*(n*s-e*r),t[6]=2*(e*s-n*r),t[7]=2*(n*s+e*r),t[8]=1-2*(e*e+n*n),t},hl=class{constructor(t,e){this.h=new Float32Array(512*384);for(let n=0;n<this.h.length;n++)this.h[n]=t[n]/65535*64-4;this.sol=[],this.g=Array.from({length:Ni*Kr},()=>[]),this.mob=[],this.st=1;for(let n=0;n<e.length;n+=12)this.ajoute({k:e[n],x:e[n+1],y:e[n+2],z:e[n+3],m:Py([e[n+4],e[n+5],e[n+6],e[n+7]]),a:e[n+8],b:e[n+9],c:e[n+10],f:e[n+11]});this.R={t:0,x:0,y:1,z:0,s:null,sol:!1},this.nx=this.ny=this.nz=0}ajoute(t){let{a:e,b:n,c:s,m:r}=t;t.ex=t.k===1?e:Math.abs(r[0])*e+Math.abs(r[1])*n+Math.abs(r[2])*s,t.ey=t.k===1?n:Math.abs(r[3])*e+Math.abs(r[4])*n+Math.abs(r[5])*s,t.ez=t.k===1?e:Math.abs(r[6])*e+Math.abs(r[7])*n+Math.abs(r[8])*s,t.i=this.sol.length,t.q=0,this.sol.push(t);let a=1;for(let o=this.cz(t.z-t.ez-a);o<=this.cz(t.z+t.ez+a);o++)for(let c=this.cx(t.x-t.ex-a);c<=this.cx(t.x+t.ex+a);c++)this.g[o*Ni+c].push(t);return t}cx(t){return Math.max(0,Math.min(Ni-1,Math.floor(t/Ms+Ni/2)))}cz(t){return Math.max(0,Math.min(Kr-1,Math.floor(t/Ms+Kr/2)))}sol_(t,e){let n=Math.max(0,Math.min(510.999,(t-Ry)/ll-.5)),s=Math.max(0,Math.min(384-1.001,(e-Cy)/ll-.5)),r=n|0,a=s|0,o=n-r,c=s-a,l=a*512+r,h=this.h;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+512]*(1-o)+h[l+512+1]*o)*c}pente(t,e){let s=this.sol_(t-.5,e)-this.sol_(t+.5,e),r=this.sol_(t,e-.5)-this.sol_(t,e+.5),a=Math.hypot(s,2*.5,r);return this.nx=s/a,this.ny=2*.5/a,this.nz=r/a,this.ny}contact(t,e,n,s,r){let a=e-t.x,o=n-t.y,c=s-t.z;if(Math.abs(a)>t.ex+r||Math.abs(o)>t.ey+r||Math.abs(c)>t.ez+r)return 0;let l=t.m;if(t.k===1){let g=Math.hypot(a,c),b=Math.max(-t.b,Math.min(t.b,o));if(g<t.a&&Math.abs(o)<t.b){let w=t.a-g,z=t.b-Math.abs(o);return w<z?(this.nx=g>1e-5?a/g:1,this.ny=0,this.nz=g>1e-5?c/g:0,w+r):(this.nx=this.nz=0,this.ny=Math.sign(o)||1,z+r)}let M=g>t.a?t.a/g:1,S=a-a*M,A=o-b,E=c-c*M,d=Math.hypot(S,A,E);return d>=r||d<1e-9?0:(this.nx=S/d,this.ny=A/d,this.nz=E/d,r-d)}let h=l[0]*a+l[3]*o+l[6]*c,u=l[1]*a+l[4]*o+l[7]*c,f=l[2]*a+l[5]*o+l[8]*c,m,v,y,x;if(t.k===2){let g=Math.hypot(h/t.a,u/t.b,f/t.c);if(g<1e-6)return 0;m=h/(t.a*t.a),v=u/(t.b*t.b),y=f/(t.c*t.c);let b=Math.hypot(m,v,y),M=g*(g-1)/b;if(M>=r)return 0;x=r-M,m/=b,v/=b,y/=b}else{let g=Math.max(-t.a,Math.min(t.a,h)),b=Math.max(-t.b,Math.min(t.b,u)),M=Math.max(-t.c,Math.min(t.c,f));m=h-g,v=u-b,y=f-M;let S=Math.hypot(m,v,y);if(S>1e-7){if(S>=r)return 0;x=r-S,m/=S,v/=S,y/=S}else{let A=t.a-Math.abs(h),E=t.b-Math.abs(u),d=t.c-Math.abs(f);m=v=y=0,A<E&&A<d?(m=Math.sign(h)||1,x=A+r):E<d?(v=Math.sign(u)||1,x=E+r):(y=Math.sign(f)||1,x=d+r)}}return this.nx=l[0]*m+l[1]*v+l[2]*y,this.ny=l[3]*m+l[4]*v+l[5]*y,this.nz=l[6]*m+l[7]*v+l[8]*y,x}autour(t,e,n){for(let s of this.g[this.cz(e)*Ni+this.cx(t)])n(s);for(let s of this.mob)n(s)}libre(t,e,n,s,r=1.8,a=.06){let o=!0;for(let c=0;o&&c<3;c++){let l=e+s+.12+(r-2*s-.12)*c/2;this.autour(t,n,h=>{o&&this.contact(h,t,l,n,s)>a&&(o=!1)})}return o}bouge(t,e,n={}){let s=Math.hypot(t.vx,t.vy,t.vz)*e,r=Math.min(8,Math.max(1,Math.ceil(s/.22))),a=e/r,o=t.r,c=!1,l=0;t.pf=null;let h=t.au&&t.vy<=0;for(let m=0;m<r;m++){t.x+=t.vx*a,t.y+=t.vy*a,t.z+=t.vz*a;let v=0,y=0;for(let g=0;g<2;g++){let b=this.g[this.cz(t.z)*Ni+this.cx(t.x)],M=this.mob;for(let S=0;S<b.length+M.length;S++){let A=S<b.length?b[S]:M[S-b.length];for(let E=0;E<3;E++){let d=t.y+o+(t.haut-2*o)*E/2,w=this.contact(A,t.x,d,t.z,o);if(w>0){let z=this.nx,p=this.ny,I=this.nz;if(p>.62&&E===0)t.y+=w/Math.max(.62,p)*.999,c=!0,A.mob&&(t.pf=A),t.vx*z+t.vy*p+t.vz*I<0&&(t.vy=Math.max(t.vy,0));else{t.x+=z*w,t.z+=I*w,t.y+=E===0&&p>0&&h?0:p*w*(p<0?1:.5);let R=t.vx*z+t.vz*I+t.vy*p*(p<0?1:0);R<0&&(t.vx-=R*z,t.vz-=R*I,p<-.3&&t.vy>0&&(t.vy=0)),l=1,E===0?v=1:y=1,p>.2&&!c&&(t.gl=.1)}}}}}v&&!y&&(t.au||c)&&t.vy<=.1&&(t.y+=.16);let x=this.sol_(t.x,t.z);if(t.y<=x)if(t.y=x,this.pente(t.x,t.z)>.58)c=!0,t.vy<0&&(t.vy=0);else{let b=t.vx*this.nx+t.vy*this.ny+t.vz*this.nz;b<0&&(t.vx-=b*this.nx,t.vy-=b*this.ny,t.vz-=b*this.nz),t.vx+=this.nx*14*a,t.vz+=this.nz*14*a,t.x+=this.nx*.04,t.z+=this.nz*.04,l=1}}if(!c&&h){let m=this.sol_(t.x,t.z),v=this.dessous(t.x,t.y+.5,t.z,1.05),y=Math.max(m,v);t.y-y<.42&&this.pente(t.x,t.z)>.58&&(t.y=y,c=!0)}t.au=c,t.mur=l;let u=n.bx||137,f=n.bz||97;return n.libre||(Math.abs(t.x)>u&&(t.x=Math.sign(t.x)*u),Math.abs(t.z)>f&&(t.z=Math.sign(t.z)*f)),c}dessous(t,e,n,s){let r=this.rayon(t,e,n,0,-1,0,s,1);return r?e-r.t:-1e9}rayon(t,e,n,s,r,a,o,c=0){let l=o,h=null,u=0,f=1,m=0,v=!1,y=++this.st,x=I=>{if(I.q===y)return;I.q=y;let R=t-I.x,_=e-I.y,P=n-I.z,O=-(R*s+_*r+P*a),C=I.ex*I.ex+I.ey*I.ey+I.ez*I.ez;if(R*R+_*_+P*P-O*O>C)return;let F=I.m;if(I.k===1){let vt=s*s+a*a,Ct=-1e9,dt=1e9,zt=0;if(vt>1e-9){let Dt=R*s+P*a,ht=R*R+P*P-I.a*I.a,Wt=Dt*Dt-vt*ht;if(Wt<0)return;let Mt=Math.sqrt(Wt);Ct=(-Dt-Mt)/vt,dt=(-Dt+Mt)/vt}else if(R*R+P*P>I.a*I.a)return;if(Math.abs(r)>1e-9){let Dt=(-I.b-_)/r,ht=(I.b-_)/r;Dt>ht&&([Dt,ht]=[ht,Dt]),Dt>Ct&&(Ct=Dt,zt=1),ht<dt&&(dt=ht)}else if(Math.abs(_)>I.b)return;if(Ct>dt||Ct<0||Ct>=l)return;l=Ct,h=I,zt?(u=m=0,f=-Math.sign(r)):(u=(R+s*Ct)/I.a,f=0,m=(P+a*Ct)/I.a);return}let k=F[0]*R+F[3]*_+F[6]*P,H=F[1]*R+F[4]*_+F[7]*P,X=F[2]*R+F[5]*_+F[8]*P,V=F[0]*s+F[3]*r+F[6]*a,G=F[1]*s+F[4]*r+F[7]*a,W=F[2]*s+F[5]*r+F[8]*a,j=0,Y=0,ot=0,st;if(I.k===2){let vt=k/I.a,Ct=H/I.b,dt=X/I.c,zt=V/I.a,Dt=G/I.b,ht=W/I.c,Wt=zt*zt+Dt*Dt+ht*ht,Mt=vt*zt+Ct*Dt+dt*ht,Jt=vt*vt+Ct*Ct+dt*dt-1,Lt=Mt*Mt-Wt*Jt;if(Lt<0||(st=(-Mt-Math.sqrt(Lt))/Wt,st<0||st>=l))return;j=(vt+zt*st)/I.a,Y=(Ct+Dt*st)/I.b,ot=(dt+ht*st)/I.c;let Kt=Math.hypot(j,Y,ot);j/=Kt,Y/=Kt,ot/=Kt}else{let vt=-1e9,Ct=1e9,dt=0,zt=[[k,V,I.a],[H,G,I.b],[X,W,I.c]];for(let ht=0;ht<3;ht++){let[Wt,Mt,Jt]=zt[ht];if(Math.abs(Mt)<1e-9){if(Math.abs(Wt)>Jt)return;continue}let Lt=(-Jt-Wt)/Mt,Kt=(Jt-Wt)/Mt;if(Lt>Kt){let St=Lt;Lt=Kt,Kt=St}if(Lt>vt&&(vt=Lt,dt=ht),Kt<Ct&&(Ct=Kt),vt>Ct)return}if(vt<0||vt>=l)return;st=vt;let Dt=-Math.sign(zt[dt][1]);dt===0?j=Dt:dt===1?Y=Dt:ot=Dt}l=st,h=I,u=F[0]*j+F[1]*Y+F[2]*ot,f=F[3]*j+F[4]*Y+F[5]*ot,m=F[6]*j+F[7]*Y+F[8]*ot};for(let I of this.mob)x(I);let g=Math.floor(t/Ms+Ni/2),b=Math.floor(n/Ms+Kr/2),M=s>0?1:-1,S=a>0?1:-1,A=Math.abs(s)>1e-9?Ms/Math.abs(s):1e9,E=Math.abs(a)>1e-9?Ms/Math.abs(a):1e9,d=Math.abs(s)>1e-9?((g+(s>0?1:0)-Ni/2)*Ms-t)/s:1e9,w=Math.abs(a)>1e-9?((b+(a>0?1:0)-Kr/2)*Ms-n)/a:1e9,z=0;for(let I=0;I<160&&z<l;I++){if(g>=0&&b>=0&&g<Ni&&b<Kr){let R=this.g[b*Ni+g];for(let _=0;_<R.length;_++)x(R[_])}d<w?(z=d,d+=A,g+=M):(z=w,w+=E,b+=S)}if(!(c&1)){let I=0,R=0,_=e-this.sol_(t,n);if(_>0)for(let P=0;P<400&&I<l;P++){R=I,I=Math.min(l,I+Math.max(.35,Math.min(6,_*.4)));let O=e+r*I-this.sol_(t+s*I,n+a*I);if(O<0){let C=R,N=I;for(let F=0;F<7;F++){let k=(C+N)/2;e+r*k-this.sol_(t+s*k,n+a*k)<0?N=k:C=k}l=C,h=null,v=!0,this.pente(t+s*C,n+a*C),u=this.nx,f=this.ny,m=this.nz;break}if(_=O,e+r*I>62&&r>0)break}}if(!h&&!v)return null;let p=this.R;return p.t=l,p.x=u,p.y=f,p.z=m,p.s=h,p.sol=v,p}voit(t,e,n,s,r,a){let o=s-t,c=r-e,l=a-n,h=Math.hypot(o,c,l);return h<.01||!this.rayon(t,e,n,o/h,c/h,l/h,h-.05)}};var di=264,Ss=184,ul=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Ga=class{constructor(t,e={}){this.W=t;let n=e.r||.46,s=e.h||1.85,r=e.pente||.66;this.first=new Int32Array(di*Ss+1);let a=[],o=[],c=[],l=[];for(let y=0;y<Ss;y++)for(let x=0;x<di;x++){this.first[y*di+x]=a.length;let g=x-di/2+.5,b=y-Ss/2+.5;l.length=0;let M=t.sol_(g,b);if(t.pente(g,b)>r&&t.libre(g,M,b,n,s)&&l.push(M),!e.sol){let S=24;for(let A=0;A<6;A++){let E=t.rayon(g,S,b,0,-1,0,S-M-.3,1);if(!E)break;let d=S-E.t;if(E.y>r&&t.libre(g,d,b,n,s)&&!l.some(w=>Math.abs(w-d)<.5)&&l.push(d),S=d-.25,S<M+.3)break}}for(let S of l)a.push(g),o.push(S),c.push(b)}this.first[di*Ss]=a.length,this.n=a.length,this.x=Float32Array.from(a),this.y=Float32Array.from(o),this.z=Float32Array.from(c);let h=this.n,u=this.L=new Int32Array(h*8).fill(-1),f=this.C=new Float32Array(h*8);for(let y=0;y<h;y++){let x=Math.round(a[y]+di/2-.5),g=Math.round(c[y]+Ss/2-.5);for(let b=0;b<8;b++){let M=x+ul[b][0],S=g+ul[b][1];if(M<0||S<0||M>=di||S>=Ss)continue;let A=S*di+M;for(let E=this.first[A];E<this.first[A+1];E++){let d=o[E]-o[y];if(d>(e.monte||.95)||d<-(e.descend||6))continue;let w=b<4?1:1.414;if(!(b>3&&!(this.case(a[y]+ul[b][0],c[y],o[y])>=0&&this.case(a[y],c[y]+ul[b][1],o[y])>=0))&&!(Math.abs(d)>.35&&!t.libre((a[y]+a[E])/2,Math.max(o[y],o[E]),(c[y]+c[E])/2,n*.8,s))){u[y*8+b]=E,f[y*8+b]=w+Math.max(0,d)*1.6+(d<-2?3:0);break}}}}let m=new Int32Array(h+1);for(let y=0;y<h*8;y++)u[y]>=0&&m[u[y]+1]++;for(let y=0;y<h;y++)m[y+1]+=m[y];this.rf=m.slice(),this.rs=new Int32Array(m[h]),this.rc=new Float32Array(m[h]);let v=m.slice();for(let y=0;y<h;y++)for(let x=0;x<8;x++){let g=u[y*8+x];g>=0&&(this.rs[v[g]]=y,this.rc[v[g]++]=f[y*8+x])}}case(t,e,n){let s=Math.floor(t+di/2),r=Math.floor(e+Ss/2);if(s<0||r<0||s>=di||r>=Ss)return-1;let a=r*di+s,o=-1,c=2.2;for(let l=this.first[a];l<this.first[a+1];l++){let h=Math.abs(this.y[l]-n);h<c&&(c=h,o=l)}return o}proche(t,e,n,s=3){let r=this.case(t,n,e);if(r>=0)return r;let a=1e9;for(let o=1;o<=s;o++){for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;let h=this.case(t+c,n+l,e);if(h>=0){let u=c*c+l*l+(this.y[h]-e)**2;u<a&&(a=u,r=h)}}if(r>=0)return r}return-1}courant(t,e){let n=this.n,s=new Float32Array(n).fill(1e9),r=new Int32Array(n).fill(-1),a=[],o=Array.from({length:4096},()=>[]),c=0,l=2;for(let h of t)h>=0&&(s[h]=0,o[0].push(h),c++);for(let h=0;c>0&&h<1e6;h++){let u=o[h&4095];for(;u.length;){let f=u.pop();c--;let m=s[f];if(!(((m*l|0)<h-4095||(m*l|0)!==h)&&(m*l|0)<h))for(let v=this.rf[f];v<this.rf[f+1];v++){let y=this.rs[v],x=this.rc[v]*(e?1+e(this.x[y],this.z[y]):1),g=m+x;g<s[y]-1e-4&&(s[y]=g,r[y]=f,o[g*l&4095].push(y),c++)}}}return{D:s,S:r}}},wp=[0,1,2].map(i=>(t,e)=>Math.max(0,Math.sin(t*.055+i*2.1)*Math.sin(e*.071+i*1.3+1)+Math.sin(t*.021-e*.033+i*2.6)*.8)*1.7);var Ap=[{id:"A",x:-50,z:25,r:11},{id:"B",x:0,z:0,r:11},{id:"C",x:50,z:-25,r:11.5}],Ha=[{x:-108,z:0,yaw:Math.PI/2},{x:108,z:0,yaw:-Math.PI/2}],Rn={carabine:{deg:15,cad:7.6,v:190,ch:.042,fr:.42,disp:.016,dispV:.006,port:45,mini:.55,rec:.01,zoom:1.55,col:0},gatling:{deg:9.5,cad:14,v:170,ch:.021,fr:.34,disp:.036,dispV:.024,port:34,mini:.5,rec:.006,zoom:1.25,monte:.45,col:0},eclat:{deg:9,cad:1.5,n:9,v:150,ch:.2,fr:.42,disp:.055,dispV:.036,port:13,mini:.18,rec:.035,zoom:1.2,col:0},precision:{deg:62,cad:1.15,v:420,ch:.25,fr:.3,disp:.028,dispV:8e-4,port:200,mini:1,rec:.045,zoom:3.6,tete:2.2,semi:1,col:0},moto:{deg:13,cad:8,v:220,ch:.03,fr:.4,disp:.012,dispV:.008,port:70,mini:.6,rec:.003,zoom:1.2},canon:{deg:64,cad:1.35,v:130,ch:.17,fr:.22,disp:.008,dispV:.005,port:200,mini:1,rec:.02,zoom:1.5,souf:3.2,degS:46,gros:1},chasse:{deg:22,cad:9,v:300,ch:.035,fr:.36,disp:.006,dispV:.006,port:200,mini:1,rec:.002,zoom:1.2},arc:{deg:21,cad:6,v:120,ch:.03,fr:.5,disp:.02,dispV:.01,port:22,mini:.3,rec:.004,zoom:1.3,arc:1},tourelle:{deg:26,cad:1.6,v:140,ch:0,fr:1,disp:.02,dispV:.02,port:200,mini:1,rec:0,zoom:1,souf:3,degS:30,gros:1}},zi={assaut:{arme:"carabine",pv:100,v:5.4,cap:"roquette",cd:11},lourd:{arme:"gatling",pv:145,v:4.5,cap:"bouclier",cd:15},eclaireur:{arme:"eclat",pv:90,v:6.3,cap:"propulseur",cd:6},tireur:{arme:"precision",pv:82,v:5.2,cap:"balise",cd:16}},fl=Object.keys(zi),Oi=[{nom:"SOLENN",pv:620,v:7.4,melee:{deg:80,cad:1.9,r:3.5,arc:1.15},cd:5.5,cdG:8},{nom:"KHARR-9",pv:660,v:6.6,arme:"arc",cd:9,cdG:6}],Tp={moto:{pv:260,v:27,acc:26,arme:"moto",r:1.05,h:1.7,reapp:18},marcheur:{pv:1150,v:4.6,acc:9,arme:"canon",r:2.1,h:5.4,reapp:70,oeil:5.1},chasseur:{pv:380,v:46,acc:30,arme:"chasse",r:1.6,h:1.6,reapp:40}},Rp=[["moto",-98,-13],["moto",-96,12],["marcheur",-99,5],["chasseur",-110,-3]],qe={duree:360,renforts:130,equipe:8,purge:4.2,capt:7.5,energie:1500},Zn={mort:100,aide:50,prise:200,neutre:100,defense:50,engin:150,tete:25,colosse:300,heros:200};var $n=[.447,.894],Ui={L:22,l:11.5,h:17.5},Su=[[8.6,12.4,0],[-8.6,12.4,.5],[8.6,-12.4,.5],[-8.6,-12.4,0]],Va=9,Eu=[[6.5,7.6],[-6.5,-7.6]],Iy=[[7.6,0],[-7.6,0]],er=2.7,Cp=116,Ly=(i,t,e)=>i<t?t:i>e?e:i,dl=class{constructor(t){this.S=t,this.etat=0,this.passages=[78,232],this.n=0,this.camp=-1,this.k=0,this.qui=-1,this.cpt=[0,0],this.mob=[],this.yaw=Math.atan2($n[0],$n[1]),this.x=this.z=0,this.y=-200,this.u=0,this.sens=1}loc(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t-this.x,a=e-this.z;return[r*n+a*s,-r*s+a*n]}monde(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw);return[this.x+n*t-s*e,this.z+s*t+n*e]}pied(t){let[e,n,s]=Su[t],r=this.u/Va+s,a=Math.floor(r),o=r-a,c=Ly((o-.62)/.38,0,1),l=c*c*(3-2*c),h=(a-s+l+.31)*Va-this.u,[u,f]=this.monde(e+h,n),m=this.S.W,[v,y]=this.monde(e+(a-s+.31)*Va-this.u,n),[x,g]=this.monde(e+(a-s+1.31)*Va-this.u,n),b=(S,A)=>m.sol_(S,A),M=b(v,y)*(1-l)+b(x,g)*l+Math.sin(c*Math.PI)*4.6;return{x:u,y:M,z:f,w:c,n:a}}depart(){let t=this.S;this.etat=1,this.t0=t.t,this.sens=this.n%2?-1:1,this.n++,this.u=0,this.yaw=Math.atan2($n[0]*this.sens,$n[1]*this.sens),this.camp=-1,this.k=0,this.qui=-1,this.np=Su.map((e,n)=>this.pied(n).n),this.tT=[0,.7],this.place(0),this.solides(),t.dis("colosse",{x:this.x,z:this.z})}place(t){let e=this.S,n=-Cp+this.u,s=$n[0]*this.sens*n,r=$n[1]*this.sens*n,a=this.y;this.x=s,this.z=r;let o=0;for(let l=0;l<4;l++){let[h,u]=Su[l],[f,m]=this.monde(h,u);o+=Math.min(6,e.W.sol_(f,m))/4}let c=o+Ui.h+Math.sin(this.u/Va*Math.PI*4)*.16;this.y=this.etat===1&&t?a+(c-a)*Math.min(1,t*1.6):c,this.vy=t?(this.y-a)/t:0}solides(){let t=this.S.W,e=Math.cos(this.yaw/1),n=Math.sin(this.yaw),s=Float64Array.from([-e,0,n,0,1,0,n,0,e]),r=(a,o,c,l,h,u)=>{let f={k:0,m:s,a:l/2,b:h/2,c:u/2,mob:1,la:c,lb:a,ly:o,q:0,i:-1};return f.ex=Math.abs(s[0])*f.a+Math.abs(s[2])*f.c,f.ey=f.b,f.ez=Math.abs(s[6])*f.a+Math.abs(s[8])*f.c,f};this.mob=[r(0,-.5,0,Ui.l,1,Ui.L),r(0,-2.2,0,8,2.6,19),r(Ui.l/2,.45,1.6,.4,.95,6),r(Ui.l/2,.45,-7.5,.4,.95,6),r(-Ui.l/2,.45,-1.6,.4,.95,6),r(-Ui.l/2,.45,7.5,.4,.95,6),r(0,.45,10.9,7,.95,.4),r(0,.45,-10.9,7,.95,.4),r(0,1.5,0,2.6,3,2.6),r(3.2,.6,5,2.4,1.2,.5),r(-3.2,.6,-5,2.4,1.2,.5),r(-2.8,.6,4.2,.5,1.2,2.2),r(2.8,.6,-4.2,.5,1.2,2.2),r(0,.9,7.6,1.7,1.8,1.7),r(0,.9,-7.6,1.7,1.8,1.7)],t.mob=this.mob,this.suit()}suit(){let t=$n[0]*this.sens*er,e=$n[1]*this.sens*er;for(let n of this.mob){let[s,r]=this.monde(n.la,n.lb);n.x=s,n.z=r,n.y=this.y+n.ly,n.vx=t,n.vz=e,n.vy=this.vy}}dessus(t){let[e,n]=this.loc(t.x,t.z);return this.etat===1&&Math.abs(e)<Ui.L/2+.3&&Math.abs(n)<Ui.l/2+.4&&t.y>this.y-.6&&t.y<this.y+5}pas(t){let e=this.S;if(this.etat!==1){this.n<this.passages.length&&e.t>this.passages[this.n]&&this.depart();return}if(this.u+=er*t,this.place(t),this.suit(),this.u>Cp*2){this.etat=0,this.camp=-1,e.W.mob=this.mob=[],this.y=-200,e.dis("colosseFin",{});return}for(let r=0;r<4;r++){let a=this.pied(r);if(a.n!==this.np[r]){this.np[r]=a.n,e.dis("pasGeant",{x:a.x,y:a.y,z:a.z});for(let o of e.E)o.pv>0&&Math.hypot(o.x-a.x,o.z-a.z)<2.9&&Math.abs(o.y-a.y)<3&&e.blesse(o,400,null,{arme:"colosse"});for(let o of e.eng.L)o.pv>0&&Math.hypot(o.x-a.x,o.z-a.z)<3.4&&Math.abs(o.y-a.y)<4&&e.eng.blesse(o,500,null,{arme:"colosse"})}}for(let r of e.E)if(!(r.pv<=0||r.dans))for(let[a,o]of Eu){let[c,l]=this.monde(a,o);if(Math.hypot(r.x-c,r.z-l)<1.9&&r.y<this.y+1.2&&r.y>this.y-Ui.h-3)r.vy=11.5,r.au=!1,r.vx=(c-r.x)*4+$n[0]*this.sens*er,r.vz=(l-r.z)*4+$n[1]*this.sens*er,r.porte=e.t;else if(e.t-(r.porte||-9)<.5&&r.y>=this.y+1){let[u,f]=this.monde(a,0),m=Math.hypot(u-r.x,f-r.z)||1;r.vx=(u-r.x)/m*9+$n[0]*this.sens*er,r.vz=(f-r.z)/m*9+$n[1]*this.sens*er,r.vy=Math.max(r.vy,1.5)}}let n=this.cpt;n[0]=n[1]=0;for(let r of e.E)r.pv>0&&this.dessus(r)?(n[r.camp]++,r.surC=!0):r.surC=!1;let s=n[0]-n[1];if(s&&!e.fini){let r=s>0?0:1,a=t/5*Math.min(3,Math.abs(s))**.6*(n[0]&&n[1]?.4:1);if(this.camp===r||this.camp<0&&this.qui===r){if(this.k<1&&(this.k=Math.min(1,this.k+a),this.k>=1&&this.camp<0)){this.camp=r,e.dis("prise",{p:"X",camp:r});for(let o of e.E)o.camp===r&&o.surC&&e.points_(o,Zn.colosse,"colosse")}}else this.k-=a,this.k<=0&&(this.k=0,this.qui=r,this.camp=-1)}this.camp>=0&&!e.fini&&Iy.forEach(([r,a],o)=>{if(this.tT[o]-=t,this.tT[o]>0)return;this.tT[o]=1.5;let[c,l]=this.monde(r,a),h=this.y+2.6,u=null,f=95;for(let v of e.E){if(v.camp===this.camp||v.pv<=0||v.surC)continue;let y=Math.hypot(v.x-c,v.z-l);y<f&&y>14&&e.W.voit(c,h+.4,l,v.x,v.y+1.2,v.z)&&(f=y,u=v)}if(!u){this.tT[o]=.4;return}(this.vis||(this.vis=[]))[o]=Math.atan2(u.x-c,u.z-l);let m=e.E.find(v=>v.camp===this.camp&&v.surC)||e.E.find(v=>v.camp===this.camp);e.tire(m,"tourelle",c,h,l,u.x+u.vx*f/140,u.y+.6,u.z+u.vz*f/140,{col:o})})}};var pl=Math.PI*2,Fi=(i,t,e)=>i<t?t:i>e?e:i,$i=(i,t)=>{let e=(t-i)%pl;return e>Math.PI&&(e-=pl),e<-Math.PI&&(e+=pl),e};function Pp(i,t){let e=i.N,n=i.W,s={},r=(a,o,c,l)=>{let h=[];for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){let m=e.case(a+u,o+f,c);m>=0&&h.push(m)}return h};for(let a of i.points)s[a.id]=wp.map(o=>e.courant(r(a.x,a.z,a.y,3),o));Ha.forEach((a,o)=>{s["b"+o]=[e.courant(r(a.x,a.z,n.sol_(a.x,a.z),3))]}),s.b=s.b0[0],s.pl={};for(let a of i.points){let o=[];for(let c=0;c<e.n;c++)Math.hypot(e.x[c]-a.x,e.z[c]-a.z)<a.r-1.5&&Math.abs(e.y[c]-a.y)<5&&s.b.D[c]<1e8&&o.push(c);s.pl[a.id]=o}if(t){s.m={};for(let a of i.points){let o=-1;for(let c=0;c<14&&o<0;c++)for(let l=0;l<16&&o<0;l++)o=t.case(a.x+Math.cos(l)*c,a.z+Math.sin(l)*c,n.sol_(a.x,a.z));s.m[a.id]=t.courant([o])}s.Nm=t}return i.F=s,s}function Dy(i,t){i.plan||(i.plan=[{t:14},{t:24}]);let e=i.plan[t];if(i.t>e.t)if(e.id)e.id=null,e.t=i.t+9+i.r()*12;else{let n=i.points.filter(r=>r.camp!==t),s=n.length?n[i.r()*n.length|0]:i.points[i.r()*3|0];e.id=s.id,e.t=i.t+24+i.r()*14;for(let r of i.E)r.camp===t&&r.bot&&r.ai.but!=="X"&&i.r()<.75&&(r.ai.tB=0)}return e.id&&i.points.find(n=>n.id===e.id).camp===t&&(e.id=null,e.t=i.t+8+i.r()*10),e.id}function Ip(i,t,e){let n=t.camp,s=i.points,r=null,a=-1e9,o={};for(let h of i.E)h.camp===n&&h.pv>0&&h.ai.but&&(o[h.ai.but]=(o[h.ai.but]||0)+1);let c=s.filter(h=>h.camp===n).length,l=Dy(i,n);for(let h of s){let u=Math.hypot(h.x-t.x,h.z-t.z),f=o[h.id]||0,m=-u*.55-f*15+i.r()*34;h.camp!==n?m+=46:h.n[1-n]>0||h.k<1?m+=52:m+=f===0?14:-14,c===0&&(m+=h.camp!==n?10:0),l===h.id&&t.k%8!==5&&(m+=44+f*11),m>a&&(a=m,r=h.id)}if(i.col.etat===1&&!t.dans&&i.col.camp!==n){let h=Math.hypot(i.col.x-t.x,i.col.z-t.z),u=o.X||0;h<48&&u<3&&e.talent+i.r()*.5>.6&&(r="X")}e.but=r,e.var=i.r()*3|0,e.tB=i.t+9+i.r()*9,e.pl=-1}function Ny(i,t,e){let n=i.W,s=t.x,r=t.y+(t.dans?t.dans.type==="marcheur"?5.4:1.6:1.55),a=t.z,o=null,c=1e9,l=null,h=[];for(let u of i.E){if(u.camp===t.camp||u.pv<=0)continue;let f=Math.hypot(u.x-s,u.y-r,u.z-a);if(f>(t.dans&&t.dans.type==="chasseur"?150:t.cls==="tireur"||t.dans?120:82))continue;let m=Math.abs($i(t.yaw,Math.atan2(u.x-s,u.z-a)));m>1.25&&f>12&&!(i.t-t.touche<1.5&&t.par===u.id)&&!(u.repere>i.t)||h.push([f+(e.cible===u.id?-14:0)+(t.par===u.id&&i.t-t.parT<3?-18:0)+(u.dans?t.dans||t.cls==="assaut"&&t.cd<=0?-10:30:0)+(u.heros?12:0)+m*6,u])}h.sort((u,f)=>u[0]-f[0]);for(let u=0;u<Math.min(5,h.length);u++){let f=h[u][1],m=f.dans?f.dans.type==="marcheur"?4.2:1:1.3;if(n.voit(s,r,a,f.x,f.y+m,f.z)){o=f;break}}o?(e.cible!==o.id&&(e.cible=o.id,e.vuT=i.t,e.err=1),e.der=i.t,e.cx=o.x,e.cy=o.y,e.cz=o.z,e.vis=!0):(e.vis=!1,i.t-(e.der||-9)>2.6&&(e.cible=-1))}function Lp(i,t,e){let n=t.ai,s=t.i,r=i.W;n.tq=(n.tq||i.r()*.15)-e;let a=i.o.facile||0;n.t0===void 0&&(n.t0=n.talent),n.tq<=0&&(n.talent=Fi(n.t0-(i.hum>=0&&t.camp!==i.hum?a*.24:0)+Fi((i.renforts[1-t.camp]-i.renforts[t.camp])/170,-.22,.26),.1,1),n.tq=.11+i.r()*.08,(!n.but||i.t>n.tB||n.but==="X"&&(i.col.etat!==1||i.col.camp===t.camp&&i.r()<.02))&&Ip(i,t,n),Ny(i,t,n),n.saute=!1,n.gren=!1,n.cap=!1,n.util=!1,n.hero=!1,t.dans?Oy(i,t,n):zy(i,t,n));let o=n.cible>=0?i.E[n.cible]:null,c=!1,l=!1,h=t.heros;if(o&&o.pv>0&&i.t-n.der<1.2&&!(n.fuit&&!n.vis)&&!(t.dans&&n.deg>i.t)){let y=h&&t.camp===0?null:Rn[t.dans?t.dans.T.arme:t.arme],x=t.x,g=t.y+(t.dans?t.dans.type==="marcheur"?6.2:1.7:1.62),b=t.z,M=n.vis?o:{x:n.cx,y:n.cy,z:n.cz,vx:0,vy:0,vz:0,dans:null},S=Math.hypot(M.x-x,M.z-b),A=y?S/y.v:0,E=o.dans?o.dans.type==="marcheur"?4.3:.9:1.15,d=M.x+M.vx*A-x,w=M.z+M.vz*A-b,z=M.y+E+(M.vy||0)*A*.4-g,p=(.62-n.talent*.34)*(1+a*.8),I=i.t-n.vuT;n.err=Math.max(.12,(n.err??1)-e*(.55+n.talent*.8)*(1-a*.4));let R=(.012+.055*(1-n.talent)+a*.035)*(.35+n.err*1.9)*(o.bot?1:1+a*.6);n.nt=(n.nt||0)-e,n.nt<=0&&(n.nt=.22+i.r()*.3,n.nx=(i.r()-.5)*2,n.ny=(i.r()-.5)*2),n.ox=(n.ox||0)+((n.nx||0)-(n.ox||0))*Math.min(1,e*6),n.oy=(n.oy||0)+((n.ny||0)-(n.oy||0))*Math.min(1,e*6);let _=Math.atan2(d,w)+n.ox*R,P=Math.atan2(z,Math.hypot(d,w))+n.oy*R*.6,O=(6+n.talent*7)*e,C=$i(s.yaw,_);if(s.yaw+=Fi(C*Math.min(1,e*14),-O,O),s.pitch+=Fi((P-s.pitch)*Math.min(1,e*14),-O,O),S=Math.hypot(S,z),h&&t.camp===0)c=S<4.4;else{let N=t.dans?130:{carabine:72,gatling:50,eclat:20,precision:125,arc:26}[t.arme];c=n.vis&&I>p&&S<N&&Math.abs($i(s.yaw,_))<.1+1.2/Math.max(4,S),y.monte&&n.vis&&S<N&&(c=!0),t.chaud>.86&&(n.pause=i.t+.7+i.r()*.5),i.t<(n.pause||0)?c=!1:c&&!y.monte&&t.arme!=="eclat"&&i.r()<e*.7&&(n.pause=i.t+.25+i.r()*.35),l=S>16&&n.vis&&t.arme!=="eclat"}n.vis&&(n.regard=0)}else if(!t.dans){let y=Math.atan2(n.mxw||Math.sin(t.yaw),n.mzw||Math.cos(t.yaw))+(n.regard||0),x=$i(s.yaw,y);s.yaw+=Fi(x*Math.min(1,e*6),-5*e,5*e),s.pitch+=(-.02-s.pitch)*Math.min(1,e*4),n.rt=(n.rt||0)-e,n.rt<=0&&(n.rt=1.5+i.r()*3,n.regard=i.r()<.5?0:(i.r()-.5)*1.4)}if(t.dans){s.tir=c,s.vise=!1,s.util=n.util,n.util=!1,s.cap=n.cap;return}let u=Math.sin(s.yaw),f=Math.cos(s.yaw),m=n.mxw||0,v=n.mzw||0;s.mz=m*u+v*f,s.mx=-m*f+v*u,s.sprint=n.court&&s.mz>.7&&!c,s.tir=c,s.vise=h?n.pare:l,s.saut=n.saute,s.gren=n.gren,s.cap=n.cap,s.heros=n.hero,s.util=n.util}function zy(i,t,e){let n=i.N,s=i.W,r=i.F,a=n.proche(t.x,t.y+.2,t.z,2),o=0,c=0,l=!0,h=e.cible>=0&&e.vis?i.E[e.cible]:null,u=h?Math.hypot(h.x-t.x,h.z-t.z):1e9,f=i.points.find(v=>v.id===e.but),m=f&&Math.hypot(f.x-t.x,f.z-t.z)<f.r-1.5&&Math.abs(t.y-f.y)<5;if(!t.heros&&i.t-t.ne<7&&e.engT!==t.ne){e.engT=t.ne;let v=i.eng.L.find(y=>y.pv>0&&y.camp===t.camp&&y.occ===null&&!y.res&&Math.hypot(y.x-t.x,y.z-t.z)<26);v&&i.r()<{moto:.45,marcheur:.75,chasseur:.55}[v.type]&&(e.eng=v.id,e.engF=i.t+9)}if(e.eng!==void 0&&e.eng>=0){let v=i.eng.L[e.eng];if(!v||v.pv<=0||v.occ!==null||i.t>e.engF)e.eng=-1;else{let y=Math.hypot(v.x-t.x,v.z-t.z);if(y<(v.type==="marcheur"?5:3.4)){e.util=!0,e.eng=-1;return}e.mxw=(v.x-t.x)/y,e.mzw=(v.z-t.z)/y,e.court=!0,wu(i,t,e);return}}if(!t.heros&&t.energie>=qe.energie&&(h||m)&&i.r()<.06&&(e.hero=!0),e.but==="X"&&i.col.etat===1){let v=i.col;if(v.dessus(t)){let[g,b]=v.loc(t.x,t.z);i.t>(e.cT||0)&&(e.cT=i.t+1.5+i.r()*2,e.ca=(i.r()-.5)*17,e.cb=(i.r()-.5)*8);let[M,S]=v.monde(e.ca,e.cb);o=M-t.x,c=S-t.z;let A=Math.hypot(o,c);A<1.2?o=c=0:(o/=A,c/=A),e.mxw=o,e.mzw=c,e.court=!1,i.r()<.03&&(e.saute=!0),Au(i,t,e,h,u);return}let y=null,x=1e9;for(let[g,b]of Eu){let[M,S]=v.monde(g+1.5,b),A=Math.hypot(M-t.x,S-t.z);A<x&&(x=A,y=[M,S])}if(x>60){Ip(i,t,e);return}e.mxw=(y[0]-t.x)/x,e.mzw=(y[1]-t.z)/x,e.court=!0,wu(i,t,e),Au(i,t,e,h,u);return}if(m){if(e.pl<0||i.t>e.plT){let y=r.pl[e.but],x=-1,g=-1e9;for(let b=0;b<6;b++){let M=y[i.r()*y.length|0],S=i.r()*6-Math.hypot(n.x[M]-t.x,n.z[M]-t.z)*.3;h&&(S+=s.voit(n.x[M],n.y[M]+.7,n.z[M],h.x,h.y+1.3,h.z)?0:5),S>g&&(g=S,x=M)}e.pl=x,e.plT=i.t+2.5+i.r()*3.5}o=n.x[e.pl]-t.x,c=n.z[e.pl]-t.z;let v=Math.hypot(o,c);v<.9?o=c=0:(o/=v,c/=v),l=v>6&&!h}else if(a>=0&&f){let v=r[e.but][e.var%3],y=a;for(let g=0;g<4;g++){let b=v.S[y];if(b<0||g&&(Math.abs(n.y[b]-t.y)>1.2||!s.libre((n.x[b]+t.x)/2,Math.max(n.y[b],t.y)+.1,(n.z[b]+t.z)/2,.36)))break;y=b}o=n.x[y]-t.x,c=n.z[y]-t.z;let x=Math.hypot(o,c);if(x<.05||v.S[a]<0){o=f.x-t.x,c=f.z-t.z;let g=Math.hypot(o,c)||1;o/=g,c/=g}else o/=x,c/=x}if(e.fuit=!1,h){let v=(h.x-t.x)/u,y=(h.z-t.z)/u,x=t.heros?t.camp?14:1:{carabine:24,gatling:18,eclat:7,precision:55}[t.arme];e.dt=(e.dt||0)-.15,e.dt<=0&&(e.dt=.5+i.r()*1.1,e.ds=i.r()<.5?-1:1,i.r()<.1+e.talent*.1&&u<25&&(e.saute=!0));let g=Fi((u-x)/8,-1,1),b=m?.25:t.heros?1:.55;o=o*(1-b)+(v*g-y*e.ds*.8)*b,c=c*(1-b)+(y*g+v*e.ds*.8)*b,l=u>x*2.2&&!m,t.pv<t.pvM*.3&&!t.heros&&u<40&&(o=-v*.8-y*e.ds*.6,c=-y*.8+v*e.ds*.6,l=!0,e.fuit=!1);let M=Math.hypot(o,c)||1;M>1&&(o/=M,c/=M)}e.mxw=o,e.mzw=c,e.court=l,wu(i,t,e),Au(i,t,e,h,u)}function wu(i,t,e){if(e.px??(e.px=t.x),e.pz??(e.pz=t.z),e.bt=(e.bt||0)+.15,e.bt>.9&&(Math.hypot(t.x-e.px,t.z-e.pz)<.55&&Math.hypot(e.mxw,e.mzw)>.5?(e.saute=!0,e.dev=i.t+.6+i.r()*.6,e.da=i.r()<.5?1:-1,e.coince=(e.coince||0)+1,e.coince>5&&(e.tB=0,e.coince=0,e.pl=-1)):e.coince=0,e.bt=0,e.px=t.x,e.pz=t.z),i.t<(e.dev||0)){let n=e.mxw,s=e.mzw;e.mxw=n*.35-s*e.da,e.mzw=s*.35+n*e.da}}function Au(i,t,e,n,s){let r=e.talent,a=1-(i.o.facile||0)*.7;if(t.heros){e.pare=n&&s>6&&i.t-t.touche<.7&&i.r()<.7,n&&t.cd<=0&&(t.camp===0&&s>5&&s<17&&Math.abs(n.y-t.y)<3&&(e.cap=!0),t.camp===1&&s<8.5&&(e.cap=!0)),n&&t.cdG<=0&&s>9&&i.r()<.15&&(e.gren=!0);return}if(n&&e.vis){if(t.cdG<=0&&s>9&&s<26&&i.t-e.vuT>.8&&i.r()<(.02+.05*r)*a&&(e.gren=!0),t.cd<=0){let o=zi[t.cls].cap;o==="roquette"&&s>8&&s<70&&(n.dans||i.r()<.05*a)&&(e.cap=!0),o==="bouclier"&&s<45&&(i.t-t.touche<.8||i.r()<.05)&&(e.cap=!0),o==="propulseur"&&(s>10&&s<24||t.pv<35)&&i.r()<.2&&(e.cap=!0),o==="balise"&&i.r()<.12&&(e.cap=!0)}}else t.cd<=0&&zi[t.cls].cap==="propulseur"&&e.court&&i.r()<.012&&(e.cap=!0)}function Oy(i,t,e){let n=t.dans,s=t.i,r=i.W,a=i.F,o=e.cible>=0&&e.vis?i.E[e.cible]:null,c=o?Math.hypot(o.x-t.x,o.z-t.z):1e9,l=i.points.find(A=>A.id===e.but)||i.points[1],h=Math.hypot(l.x-n.x,l.z-n.z);if(s.sprint=!1,s.mx=0,n.type==="chasseur"){if(i.t-(n.vol||i.t)<1.6){s.mz=0,e.deg=i.t+1.4,s.pitch=.25;return}let A=Math.max(r.sol_(n.x,n.z),r.sol_(n.x+n.vx*.8,n.z+n.vz*.8),r.sol_(n.x+n.vx*1.5,n.z+n.vz*1.5)),E=n.y-A,d=E+n.vy*.75<11;if(n.pv<110&&(s.sprint=!0),(d||o&&c<34)&&(e.deg=i.t+(d?1.1:2.2)+i.r()*.6,e.fT=0,e.sy=n.yaw+(i.r()-.5)*1.1),e.deg>i.t){s.yaw=e.sy??n.yaw,s.pitch=n.y>58?0:d?.8:.42,s.mz=.6,s.tir=!1;return}if(o&&c<125){s.mz=c<60?-.6:.1,e.cap=n.cd<=0&&c<85&&Math.abs($i(n.yaw,s.yaw))<.2&&i.r()<.3;return}if(i.t>(e.fT||0)||Math.hypot((e.fx||0)-n.x,(e.fz||0)-n.z)<28){e.fT=i.t+7;let w=i.points[i.r()*3|0],z=i.r()*pl;e.fx=w.x+Math.cos(z)*26,e.fz=w.z+Math.sin(z)*26}s.yaw+=Fi($i(s.yaw,Math.atan2(e.fx-n.x,e.fz-n.z)),-.35,.35),s.pitch=Fi((A+34-n.y)*.03,-.35,.4),s.mz=.2;return}if(n.type==="moto"){let A=i.N,E=A.proche(n.x,n.y,n.z,3),d=a[l.id][e.var%3],w=E;if(E>=0)for(let R=0;R<9;R++){let _=d.S[w];if(_<0)break;w=_}let z=(E>=0?A.x[w]:l.x)-n.x,p=(E>=0?A.z[w]:l.z)-n.z,I=Math.atan2(z,p);o||(s.yaw+=Fi($i(s.yaw,I),-.8,.8),s.pitch=0),s.mz=Math.abs($i(n.yaw,I))>1?.25:.8,e.bl=Math.hypot(n.vx,n.vz)<2?(e.bl||0)+1:0,(h<13||e.bl>14||n.pv<70)&&(e.util=!0,e.bl=0);return}let u=a.Nm,f=a.m[l.id],m=u.proche(n.x,n.y,n.z,5),v=m;if(m>=0)for(let A=0;A<5;A++){let E=f.S[v];if(E<0)break;v=E}let y=(m>=0?u.x[v]:l.x)-n.x,x=(m>=0?u.z[v]:l.z)-n.z,g=Math.hypot(y,x)||1;y/=g,x/=g,o||(s.yaw+=Fi($i(s.yaw,Math.atan2(y,x)),-.3,.3),s.pitch=-.05);let b=h<12||o&&c<38,M=Math.sin(s.yaw),S=Math.cos(s.yaw);s.mz=b?0:y*M+x*S,s.mx=b?0:-y*S+x*M,o&&n.cd<=0&&c<80&&i.r()<.1&&(e.cap=!0)}var Tu=Math.PI*2,rn=(i,t,e)=>i<t?t:i>e?e:i,jr=(i,t)=>{let e=(t-i)%Tu;return e>Math.PI&&(e-=Tu),e<-Math.PI&&(e+=Tu),e},Uy={moto:[[0,.8,.9,.75],[0,.8,-.7,.8]],marcheur:[[0,4.4,0,1.75],[0,4.6,1.5,1.1],[0,4.3,-1.5,1.2]],chasseur:[[0,.9,2,.9],[0,.9,0,1.3],[0,.9,-2,1.1],[2.4,.8,-.6,.7],[-2.4,.8,-.6,.7]]},ml=class{constructor(t){this.S=t,this.L=[];for(let e of[0,1])for(let[n,s,r]of Rp){let a=e?-1:1,o=Tp[n];this.L.push({id:this.L.length,type:n,camp:e,T:o,x0:s*a,z0:r*a,yaw0:e?-Math.PI/2:Math.PI/2})}this.L.forEach(e=>this.pose(e))}pose(t){let e=this.S.W.sol_(t.x0,t.z0);Object.assign(t,{x:t.x0,z:t.z0,y:e+(t.type==="moto"?.5:0),vx:0,vy:0,vz:0,yaw:t.yaw0,pitch:0,roll:0,tete:t.yaw0,teteP:0,pv:t.T.pv,pvM:t.T.pv,occ:null,mort:0,chaud:0,surch:0,tT:0,s:0,vol:0,r:t.type==="moto"?.85:t.T.r,haut:t.T.h,au:!0,cd:0,dernier:this.S.t})}libre(t,e){return this.L.find(n=>n.camp===t&&n.type===e&&n.pv>0&&n.occ===null&&Math.hypot(n.x-n.x0,n.z-n.z0)<9)||null}pres(t,e,n,s,r){for(let a of this.L)if(a.pv>0&&a.camp!==r){for(let o of this.boules(a))if(Math.hypot(o[0]-t,o[1]-e,o[2]-n)<o[3]+s)return a}return null}boules(t){let e=Math.sin(t.yaw),n=Math.cos(t.yaw),s=t.type==="chasseur"?t.pitch:0,r=Uy[t.type];return t.B||(t.B=r.map(()=>[0,0,0,0])),r.forEach((a,o)=>{let c=a[2]*Math.cos(s);t.B[o][0]=t.x+e*c-n*a[0],t.B[o][1]=t.y+a[1]+Math.sin(s)*a[2],t.B[o][2]=t.z+n*c+e*a[0],t.B[o][3]=a[3]}),t.B}rayon(t,e){let n=e,s=null;for(let r of this.L)if(!(r.pv<=0||r.camp===t.camp||!r.occ&&r.occ!==0)&&!(Math.abs(r.x-t.x)>e+8||Math.abs(r.z-t.z)>e+8))for(let a of this.boules(r)){let o=t.x-a[0],c=t.y-a[1],l=t.z-a[2],h=o*t.dx+c*t.dy+l*t.dz,u=o*o+c*c+l*l-a[3]*a[3],f=h*h-u;if(f<0)continue;let m=Math.max(0,-h-Math.sqrt(f));m<n&&(u<0||-h>0)&&(n=m,s=r)}return s?{t:n,e:s}:null}souffle(t,e,n,s,r,a,o,c,l){for(let h of this.L){if(h.pv<=0||h.camp===c)continue;let u=1e9;for(let f of this.boules(h))u=Math.min(u,Math.max(0,Math.hypot(f[0]-t,f[1]-e,f[2]-n)-f[3]));(u<s||h===o)&&this.blesse(h,r*(h===o?1:.8*(1-u/s)),a,{x:t,y:e,z:n,arme:l})}}blesse(t,e,n,s={}){if(t.pv<=0||this.S.fini||t.inv>this.S.t)return;t.pv-=e;let r=this.S;if(t.occ!==null){let a=r.E[t.occ];n&&n!==a&&(a.touches.set(n.id,(a.touches.get(n.id)||0)+e*.3),a.par=n.id,a.parT=r.t),a.touche=r.t}r.dis("touche",{v:t.id,e:t.occ??-1,src:n?n.id:-1,d:e,x:s.x??t.x,y:s.y??t.y+1,z:s.z??t.z,mort:t.pv<=0,arme:s.arme,eng:1}),t.pv<=0&&this.detruit(t,n,s)}detruit(t,e,n={}){let s=this.S;t.pv=0,t.mort=s.t;let r=t.occ!==null?s.E[t.occ]:null;r&&(r.dans=null,t.occ=null,r.inv=0,s.tue(r,e,{arme:n.arme||"engin",souf:1})),e&&e.camp!==t.camp&&s.points_(e,Zn.engin,"engin"),s.dis("expl",{x:t.x,y:t.y+(t.type==="marcheur"?3.5:.8),z:t.z,r:t.type==="marcheur"?8:5,arme:"engin",camp:-1,gros:1}),s.dis("detruit",{v:t.id,type:t.type,x:t.x,y:t.y,z:t.z})}monte(t){let e=this.S;if(t.dans)return this.descend(t);if(t.heros)return;let n=null,s=1e9;for(let r of this.L){if(r.pv<=0||r.occ!==null||r.camp!==t.camp)continue;let a=Math.hypot(r.x-t.x,r.z-t.z)+Math.abs(r.y-t.y)*.3-(r.type==="marcheur"?1.6:0);a<4&&a<s&&(s=a,n=r)}if(n)return t.dans=n,n.occ=t.id,n.chaud=0,n.surch=0,n.tT=.4,n.vol=0,n.s=0,t.vise=0,t.bouc=0,t.boucPv=0,t.i.yaw=n.yaw,t.i.pitch=0,t.yaw=n.yaw,n.inv=e.t+.6,e.dis("monte",{e:t.id,v:n.id}),n}descend(t,e){let n=t.dans;if(!n)return;let s=this.S;t.dans=null,n.occ=null,n.dernier=s.t;let r=Math.sin(n.yaw),a=Math.cos(n.yaw),o=n.type==="marcheur"?2.8:1.9,c=!1;for(let[l,h]of[[a,-r],[-a,r],[-r,-a],[r,a]]){let u=n.x+l*o,f=n.z+h*o,m=Math.max(n.y+.1,s.W.sol_(u,f)+.05);if(s.W.libre(u,m,f,.4)){t.x=u,t.y=m,t.z=f,c=!0;break}}c||(t.x=n.x,t.y=n.y+(n.type==="marcheur"?6:1.8),t.z=n.z),t.vx=n.vx*.4,t.vz=n.vz*.4,t.vy=1,t.au=!1,n.type==="chasseur"&&n.vol&&(t.inv=3.5,t.para=s.t),s.dis("descend",{e:t.id,v:n.id,mort:!!e})}tire(t,e,n,s,r){let a=Rn[t.T.arme],o=this.S;if(t.tT-=n,t.surch>0){t.surch-=n,t.chaud=Math.max(0,t.surch/2.4);return}if(e.i.tir&&t.tT<=0&&!o.fini){t.tT=1/a.cad,t.tir_=o.t;let c=o.dir(e.i.yaw,e.i.pitch),l=o.mire(e,r.x,r.y,r.z,c,240),h=s[t.np=((t.np||0)+1)%s.length];o.tire(e,t.T.arme,h[0],h[1],h[2],r.x+c.x*l,r.y+c.y*l,r.z+c.z*l,{eng:t.id}),t.chaud+=a.ch,t.chaud>=1&&(t.chaud=1,t.surch=2.4,o.dis("surch",{e:e.id}))}else o.t-(t.tir_||0)>.35&&(t.chaud=Math.max(0,t.chaud-a.fr*n));e.chaud=t.chaud,e.surch=t.surch}conduit(t,e){let n=t.dans,s=t.i,r=this.S,a=r.W,o=n.T;if(s.util&&!t.utilP)return t.utilP=!0,this.descend(t);t.utilP=s.util,t.cd=Math.max(0,t.cd-e),t.cdG=Math.max(0,t.cdG-e);let c=Math.sin(n.yaw),l=Math.cos(n.yaw);if(t.pitch=s.pitch,t.yaw=s.yaw,n.type==="moto"){let h=jr(n.yaw,s.yaw),u=rn(h*5,-2.9,2.9);n.yaw+=u*e;let f=s.sprint&&s.mz>.3?1.28:1,m=n.vx*c+n.vz*l,v=rn(s.mz,-.45,1)*o.v*f,y=m+rn(v-m,-o.acc*e,o.acc*e),x=n.vx*-l+n.vz*c,g=x+(s.mx*7-x)*(1-Math.exp(-3.4*e));n.vx=c*y-l*g,n.vz=l*y+c*g;let b=Math.max(a.sol_(n.x,n.z),a.sol_(n.x+c*2.2,n.z+l*2.2)*.5+a.sol_(n.x,n.z)*.5,a.dessous(n.x,n.y+1,n.z,3)),M=n.y-b;n.vy+=((.62-M)*46*(M>.62?.32:1)-n.vy*7.5)*e,M>2.2&&(n.vy-=13*e),n.vy=rn(n.vy,-24,14);let S=Math.hypot(n.vx,n.vz);n.au=!1,a.bouge(n,e);let A=Math.hypot(n.vx,n.vz);if(S-A>13&&this.blesse(n,(S-A)*4,null,{arme:"choc"}),n.pv<=0)return;n.roll+=(rn(u*.28-s.mx*.2,-.6,.6)-n.roll)*(1-Math.exp(-7*e));let E=Math.atan2(a.sol_(n.x+c*1.4,n.z+l*1.4)-a.sol_(n.x-c*1.4,n.z-l*1.4),2.8);if(n.pitch+=(rn(E,-.6,.6)+rn((v-m)*.008,-.12,.12)-n.pitch)*(1-Math.exp(-6*e)),A>13)for(let d of r.E)d.camp!==t.camp&&d.pv>0&&!d.dans&&Math.hypot(d.x-n.x-c,d.z-n.z-l)<1.5&&Math.abs(d.y-n.y)<1.8&&(r.blesse(d,130,t,{arme:"choc",dx:c,dz:l,souf:1}),n.vx*=.82,n.vz*=.82);this.tire(n,t,e,[-1,1].map(d=>[n.x+c*1.9-l*d*.42,n.y+.6,n.z+l*1.9+c*d*.42]),{x:n.x,y:n.y+1.9,z:n.z})}else if(n.type==="marcheur"){n.tete+=rn(jr(n.tete,s.yaw)*6,-2.4,2.4)*e,n.teteP+=(rn(s.pitch,-.6,.5)-n.teteP)*(1-Math.exp(-7*e));let h=Math.hypot(s.mx,s.mz),u=Math.sin(s.yaw),f=Math.cos(s.yaw),m=0,v=0;if(h>.1){let d=o.v*(s.sprint?1.35:1)/Math.max(1,h);m=(u*s.mz-f*s.mx)*d,v=(f*s.mz+u*s.mx)*d;let w=Math.atan2(m,v),z=jr(n.yaw,w);Math.abs(z)>1.9&&(z=jr(n.yaw+Math.PI,w)),n.yaw+=rn(z*2,-.95,.95)*e}let y=1-Math.exp(-3.2*e);n.vx+=(m-n.vx)*y,n.vz+=(v-n.vz)*y;let x=n.x,g=n.z;n.x+=n.vx*e,n.z+=n.vz*e;for(let d=0;d<2;d++)for(let[w,z]of[[0,0],[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])for(let p of[2.7,4.4])a.autour(n.x+w,n.z+z,I=>{if(I.y+I.ey<n.y+2.1)return;let R=a.contact(I,n.x+w,n.y+p,n.z+z,1);if(R>0&&a.ny<.8){let _=Math.hypot(a.nx,a.nz)||1;n.x+=a.nx/_*R,n.z+=a.nz/_*R}});n.x=rn(n.x,-134,134),n.z=rn(n.z,-94,94);let b=(d,w)=>a.sol_(d,w),M=Math.max(b(n.x,n.z)*.4+(b(n.x+1.8,n.z+1.8)+b(n.x-1.8,n.z+1.8)+b(n.x+1.8,n.z-1.8)+b(n.x-1.8,n.z-1.8))*.15,b(n.x,n.z)-.4);if(M-n.y>1.2?(n.x=x,n.z=g,n.vx*=-.2,n.vz*=-.2):n.y+=(M-n.y)*(1-Math.exp(-5*e)),Math.hypot(n.vx,n.vz)>1)for(let d of r.E)d.camp!==t.camp&&d.pv>0&&!d.dans&&d.y<n.y+1.6&&Math.hypot(d.x-n.x,d.z-n.z)<1.9&&r.blesse(d,170*e,t,{arme:"ecrase"});let S=Math.sin(n.tete),A=Math.cos(n.tete),E=[-1,1].map(d=>[n.x+S*2.9-A*d*.75,n.y+4.1+n.teteP*2.4,n.z+A*2.9+S*d*.75]);if(this.tire(n,t,e,E,{x:n.x,y:n.y+6.2,z:n.z}),s.cap&&!t.capP&&n.cd<=0&&(n.cd=9,n.salve=6,n.salveT=0,r.dis("salve",{v:n.id,e:t.id})),t.capP=s.cap,n.salve>0&&(n.salveT-=e)<=0){n.salveT=.13,n.salve--;let d=r.dir(s.yaw,s.pitch),w=r.mire(t,n.x,n.y+6.2,n.z,d,160),z=n.salve%2?1:-1,p=n.x-A*z*1.5,I=n.y+5.6,R=n.z+S*z*1.5,_=n.x+d.x*w+(r.r()-.5)*5-p,P=n.y+6.2+d.y*w-I,O=n.z+d.z*w+(r.r()-.5)*5-R,C=Math.hypot(_,P,O);r.gren.push({x:p,y:I,z:R,vx:_/C*38,vy:P/C*38,vz:O/C*38,t:5,src:t.id,camp:t.camp,roq:1,id:r.nG=(r.nG||0)+1}),r.dis("roq",{x:p,y:I,z:R})}}else{n.vol||(n.vol=r.t,n.s=14,n.yv=n.y+13,n.p0=1);let h=r.t-n.vol<1.5;if(h)n.vy=11,n.y+=n.vy*e,n.s=10,n.x+=c*7*e,n.z+=l*7*e,n.pitch+=(.1-n.pitch)*.1,n.yaw+=rn(jr(n.yaw,s.yaw),-1,1)*e;else{let m=s.yaw,v=rn(s.pitch,-1.25,1.1);(Math.abs(n.x)>158||Math.abs(n.z)>116)&&(m=Math.atan2(-n.x,-n.z),t.i.yaw=n.yaw),n.y>72&&(v=Math.min(v,-.3));let y=jr(n.yaw,m),x=rn(y*3.4,-1.9,1.9);n.yaw+=x*e,n.pitch+=rn((v-n.pitch)*4,-1.7,1.7)*e,n.roll+=(rn(x*.75-s.mx*.5,-1.25,1.25)-n.roll)*(1-Math.exp(-5*e));let g=s.sprint?62:s.mz>.2?50:s.mz<-.2?24:37;n.s+=rn(g-n.s,-26*e,20*e);let b=r.dir(n.yaw,n.pitch),M=s.mx*7;n.vx=b.x*n.s-Math.cos(n.yaw)*M,n.vy=b.y*n.s,n.vz=b.z*n.s+Math.sin(n.yaw)*M,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e}let u=0,f=a.sol_(n.x,n.z);if(n.y<f+.5&&!h){let m=a.pente(n.x,n.z),v=-(n.vx*a.nx+n.vy*a.ny+n.vz*a.nz);u=Math.max(u,v),n.y=f+.55,n.pitch=Math.max(n.pitch,.12)}if(a.autour(n.x,n.z,m=>{let v=a.contact(m,n.x,n.y+.8,n.z,1.1);if(v>0){let y=-(n.vx*a.nx+n.vy*a.ny+n.vz*a.nz);u=Math.max(u,y+3),n.x+=a.nx*v,n.y+=a.ny*v,n.z+=a.nz*v}}),u>5&&(this.blesse(n,u>24?9999:u*7,null,{arme:"choc"}),n.pv<=0))return;if(this.tire(n,t,e,[-1,1].map(m=>[n.x+Math.sin(n.yaw)*2.5-Math.cos(n.yaw)*m*1.6,n.y+.8+n.pitch*2,n.z+Math.cos(n.yaw)*2.5+Math.sin(n.yaw)*m*1.6]),{x:n.x,y:n.y+1.6,z:n.z}),s.cap&&!t.capP&&n.cd<=0){n.cd=7;let m=r.dir(s.yaw,s.pitch);for(let v of[-1,1])r.gren.push({x:n.x-Math.cos(n.yaw)*v,y:n.y+.3,z:n.z+Math.sin(n.yaw)*v,vx:m.x*85,vy:m.y*85,vz:m.z*85,t:3.5,src:t.id,camp:t.camp,roq:1,id:r.nG=(r.nG||0)+1});r.dis("roq",{x:n.x,y:n.y,z:n.z})}t.capP=s.cap}n.cd=Math.max(0,n.cd-e),t.dans&&(t.x=n.x,t.y=n.y,t.z=n.z,t.vx=n.vx,t.vy=n.vy,t.vz=n.vz)}pas(t){let e=this.S,n=e.W;for(let s of this.L){if(s.pv<=0){e.t-s.mort>s.T.reapp&&(this.pose(s),e.dis("engin",{v:s.id}));continue}if(s.occ!==null)continue;let r=Math.max(n.sol_(s.x,s.z),s.type==="marcheur"?-99:n.dessous(s.x,s.y+1,s.z,60)),a=r+(s.type==="moto"?.5+Math.sin(e.t*1.6+s.id)*.05:0);if(s.type==="chasseur"&&s.vol){s.vy-=16*t,s.x+=s.vx*t,s.z+=s.vz*t,s.y+=s.vy*t,s.pitch=Math.max(-1,s.pitch-t*.5),s.roll+=t*2,s.y<a+.4&&this.detruit(s,null,{});continue}s.vx*=.95,s.vz*=.95,s.x+=s.vx*t,s.z+=s.vz*t,s.y+=(a-s.y)*Math.min(1,t*6),s.roll*=.95,s.type!=="marcheur"&&(s.pitch*=.95),Math.hypot(s.x-s.x0,s.z-s.z0)>6&&e.t-s.dernier>40&&(s.pv=0,s.mort=e.t-s.T.reapp)}}};var Wa=Math.PI*2,Xe=(i,t,e)=>i<t?t:i>e?e:i,Es=(i,t)=>{let e=(t-i)%Wa;return e>Math.PI&&(e-=Wa),e<-Math.PI&&(e+=Wa),e},Fy=22,ky=7.8,Ru=()=>({mx:0,mz:0,yaw:0,pitch:0,tir:!1,vise:!1,saut:!1,sprint:!1,gren:!1,cap:!1,util:!1,heros:!1,frais:!1}),qa=class{constructor(t,e,n={}){this.W=t,this.N=e,this.o=n;let s=(n.graine||1)>>>0;if(this.r=()=>{s|=0,s=s+1831565813|0;let a=Math.imul(s^s>>>15,1|s);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},this.t=0,this.ev=[],this.tirs=[],this.gren=[],this.E=[],this.fini=null,this.renforts=[qe.renforts,qe.renforts],this.purge=[0,0],this.points=Ap.map(a=>({...a,y:t.sol_(a.x,a.z)+(a.id==="C"?1.45:.2),camp:-1,k:0,qui:-1,n:[0,0]})),n.depart)for(let[a,o]of[[0,0],[2,1]])Object.assign(this.points[a],{camp:o,k:1,qui:o});this.zones=[],this.dif=n.dif??.5,this.eng=new ml(this),this.col=new dl(this);let r=n.equipe||qe.equipe;for(let a=0;a<2;a++)for(let o=0;o<r;o++){let c={id:this.E.length,camp:a,k:o,bot:!0,nom:"BOT",cls:fl[[0,1,2,3,0,2,1,0][o%8]],i:Ru(),x:0,y:-50,z:0,vx:0,vy:0,vz:0,r:.4,haut:1.8,yaw:0,pv:0,mort:0,pts:0,elim:0,morts:0,prises:0,serie:0,energie:0,touches:new Map,vu:0,ai:{talent:.25+this.r()*.75}};this.E.push(c)}this.E.forEach(a=>this.apparait(a,!0))}dis(t,e){this.ev.push({k:t,...e})}points_(t,e,n){!t||!e||(t.pts+=e,t.heros||(t.energie=Math.min(qe.energie,t.energie+e)),this.dis("pts",{e:t.id,n:e,r:n}))}ou(t){let e=t.camp,n=[{...Ha[e],y:0,b:1}];for(let a of this.points)a.camp===e&&a.k>.98&&n.push(a);let s=n[0];if(t.ouPt!==void 0&&t.ouPt!==null){let a=n.find(o=>o.id===t.ouPt);if(a)return a;if(t.ouPt==="base"||t.ouPt[0]==="!")return n[0]}let r=-1e9;for(let a of n){let o=a.b?-70:0,c=this.points.filter(l=>l.camp!==e);for(let l of c)o=Math.max(o,(a.b?-40:0)-Math.hypot(a.x-l.x,a.z-l.z)*.5);!a.b&&a.n[1-e]>0&&(o-=60),o+=this.r()*26,o>r&&(r=o,s=a)}return s}degage(t,e,n,s){let r=this.W,a=Math.sin(s),o=Math.cos(s),c=t-o*.55-a*2.6,l=e+1.95,h=n+a*.55-o*2.6;if(!r.voit(t,e+1.7,n,c,l,h))return-50;let u=0;for(let[f,m]of[[0,.8],[.14,.5],[-.14,.5],[.4,.2],[-.4,.2]]){let v=r.rayon(c,l,h,Math.sin(s+f),0,Math.cos(s+f),40);u+=(v?v.t:40)*m}return u}apparait(t,e){let n=null;if(t.bot&&!e){if(t.ouPt=null,!this.fini){for(let u of this.eng.L)if(u.camp===t.camp&&u.pv>0&&u.occ===null&&this.t-u.dernier>7&&Math.hypot(u.x-u.x0,u.z-u.z0)<6&&this.r()<{marcheur:.5,chasseur:.4,moto:.12}[u.type]){n=u;break}}}else t.ouPt&&t.ouPt[0]==="!"&&(n=this.eng.libre(t.camp,t.ouPt.slice(1)),t.ouPt=null,n||(t.ouPt="base"));let s=n?{...Ha[t.camp],b:1}:e&&this.o.depart?(u=>({x:u.x*.62,z:u.z*.62}))(this.points[t.camp?2:0]):this.ou(t),r=t.camp,a=this.W;t.ouPt==="base"&&!t.bot&&(t.ouPt=null);let o=!1,c=null,l=-1e9;for(let u=0;u<30&&!o;u++){let f,m;if(s.b)f=s.x+(this.r()-.5)*15+(r?-4:4),m=s.z+(this.r()-.5)*17;else{let y=this.r()*Wa,x=9+this.r()*8;f=s.x+Math.cos(y)*x,m=s.z+Math.sin(y)*x}let v=this.N.proche(f,a.sol_(f,m),m,2);if(!(v<0||this.N.y[v]-a.sol_(f,m)>.6||this.F&&this.F.b.D[v]>1e8)&&(t.x=this.N.x[v],t.y=this.N.y[v]+.02,t.z=this.N.z[v],!(u<22&&this.E.some(y=>y.pv>0&&y!==t&&Math.hypot(y.x-t.x,y.z-t.z)<(y.camp===r?1.4:15))))){if(!t.bot&&u<22){let y=s.b?s.yaw:this.versEnnemi(t),x=this.degage(t.x,t.y,t.z,y);if(x>l&&(l=x,c=[t.x,t.y,t.z]),x<82)continue}o=!0}}!o&&c&&([t.x,t.y,t.z]=c),t.cls=t.clsV||t.cls;let h=zi[t.cls];Object.assign(t,{vx:0,vy:0,vz:0,pv:h.pv,pvM:h.pv,arme:h.arme,chaud:0,surch:0,tT:0,cd:0,cdM:h.cd,cdG:0,cdGM:12,mort:0,yaw:s.b?s.yaw:this.versEnnemi(t),pitch:0,au:!0,heros:!1,bouc:0,boucPv:0,dans:null,touche:-9,tir_:0,monte:0,roule:0,inv:1.2,haut:1.8,r:.4,sprint:!1,vise:0,recul:0,etourdi:0,bloc:!1,mel:0}),t.i.yaw=t.yaw,t.i.pitch=0,t.touches.clear(),t.ne=this.t,t.ai.but=null,e?t.k%2===0&&(t.y+=.01):this.dis("nait",{e:t.id}),n&&(t.x=n.x,t.y=n.y,t.z=n.z,this.eng.monte(t))}versEnnemi(t){let e=null,n=1e9;for(let s of this.points){if(s.camp===t.camp)continue;let r=Math.hypot(s.x-t.x,s.z-t.z);r>6&&r<n&&(n=r,e=s)}return e?Math.atan2(e.x-t.x,e.z-t.z):Math.atan2(-t.x,-t.z)}oeil(t,e={}){let n=t.dans?0:t.heros?1.75:1.62,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=t.dans?0:.46;return e.x=t.x-r*a,e.y=t.y+n,e.z=t.z+s*a,e}dir(t,e,n={}){let s=Math.cos(e);return n.x=Math.sin(t)*s,n.y=Math.sin(e),n.z=Math.cos(t)*s,n}bouche(t,e={}){let n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=.75,a=.24;return e.x=t.x+n*r-s*a,e.y=t.y+1.38+Math.sin(t.pitch)*.6,e.z=t.z+s*r+n*a,e}mire(t,e,n,s,r,a=220){let o=this.W.rayon(e,n,s,r.x,r.y,r.z,a),c=o?o.t:a;for(let l of this.E){if(l.pv<=0||l===t||l.camp===t.camp||l.dans)continue;let h=this.corps(l,e,n,s,r.x,r.y,r.z,c,.1);h>=0&&(c=Math.min(c,h))}return Math.max(c,2.5)}corps(t,e,n,s,r,a,o,c,l=0){let h=t.r+.06+l,u=e-t.x,f=s-t.z,m=r*r+o*o,v;if(m<1e-6)v=0;else{let x=u*r+f*o,g=u*u+f*f-h*h,b=x*x-m*g;if(b<0)return-1;if(v=(-x-Math.sqrt(b))/m,v<0){if(g>0)return-1;v=0}}let y=n+a*v-t.y;if(v>c)return-1;if(y<-.05||y>t.haut+.12){if(Math.abs(a)<1e-6)return-1;let x=((y>0?t.haut+.1:0)+t.y-n)/a,g=u+r*x,b=f+o*x;if(x<v||x>c||g*g+b*b>h*h)return-1;v=x}return this.yT=n+a*v-t.y,v}tire(t,e,n,s,r,a,o,c,l={}){let h=Rn[e],u=h.n||1,f=Math.hypot(a-n,o-s,c-r)||1;for(let m=0;m<u;m++){let v=l.disp??h.disp,y=this.r()*Wa,x=Math.sqrt(this.r())*v,g=(a-n)/f,b=(o-s)/f,M=(c-r)/f,S=Math.hypot(g,M)||1,A=-M/S,E=g/S,d=S,w=Math.cos(y)*x,z=Math.sin(y)*x;g+=A*w+-g/S*b*z,b+=d*z,M+=E*w+-M/S*b*z;let p=Math.hypot(g,b,M);this.tirs.push({x:n,y:s,z:r,dx:g/p,dy:b/p,dz:M/p,v:h.v,A:h,arme:e,src:t.id,camp:t.camp,d:0,deg:h.deg*(l.k||1),id:this.nT=(this.nT||0)+1,eng:l.eng})}this.dis("tir",{e:t.id,arme:e,x:n,y:s,z:r,tx:a,ty:o,tz:c,eng:l.eng,col:l.col})}tirSoldat(t,e){let n=Rn[t.arme],s=t.i;if(t.tT-=e,t.surch>0){if(t.surch-=e,t.chaud=Math.max(0,t.surch/t.surchM),s.frais&&!t.fraisP&&t.surch>0){let a=1-t.surch/t.surchM;a>.38&&a<.56?(t.surch=0,t.chaud=0,this.dis("frais",{e:t.id,ok:1})):t.fraisR||(t.fraisR=1,t.surch+=.5,this.dis("frais",{e:t.id,ok:0}))}t.surch<=0&&(t.chaud=0),t.fraisP=s.frais,t.monte=0;return}if(s.frais&&!t.fraisP&&t.chaud>.25){t.surchM=t.surch=1.5,t.fraisR=0,this.dis("surch",{e:t.id,main:1}),t.fraisP=!0;return}t.fraisP=s.frais;let r=s.tir&&!t.sprint;if(n.monte&&(t.monte=Xe((t.monte||0)+(s.tir&&!t.sprint?e:-e*1.5)/n.monte,0,1)),r&&t.tT<=0&&(!n.monte||t.monte>=1)){t.tT=Math.max(t.tT+1/n.cad,1/n.cad*.5),t.tir_=this.t;let a=this.oeil(t),o=this.dir(t.yaw,t.pitch),c=this.mire(t,a.x,a.y,a.z,o),l=this.bouche(t),h=Math.hypot(t.vx,t.vz),u=(t.vise>.6?n.dispV:n.disp)*(1+(h>1?.35:0)+(t.au?0:.8))+(t.bot?0:t.recul*.35)+(t.dispB||0);this.W.voit(a.x,a.y,a.z,l.x,l.y,l.z)||(l.x=a.x,l.y=a.y-.1,l.z=a.z),this.tire(t,t.arme,l.x,l.y,l.z,a.x+o.x*c,a.y+o.y*c,a.z+o.z*c,{disp:u,k:t.kDeg||1}),t.chaud+=n.ch,t.recul=Math.min(.05,t.recul+n.rec),t.chaud>=1&&(t.chaud=1,t.surchM=t.surch=2.4,t.fraisR=0,this.dis("surch",{e:t.id}))}else this.t-t.tir_>.35&&(t.chaud=Math.max(0,t.chaud-n.fr*e));t.recul=Math.max(0,t.recul-e*.09)}avanceTirs(t){let e=this.tirs,n=0;for(let s of e){let r=s.v*t,a=r,o=null,c=this.W.rayon(s.x,s.y,s.z,s.dx,s.dy,s.dz,r);c&&(a=c.t,o={nx:c.x,ny:c.y,nz:c.z,sol:c.sol,roc:c.s&&c.s.k===2});let l=null,h=!1,u=null;for(let m of this.E){if(m.pv<=0||m.camp===s.camp||m.dans||m.id===s.src||Math.abs(m.x-s.x)>r+2||Math.abs(m.z-s.z)>r+2)continue;let v=this.corps(m,s.x,s.y,s.z,s.dx,s.dy,s.dz,a);v>=0&&(a=v,l=m,h=this.yT>m.haut*.82)}let f=this.eng.rayon(s,a);if(f&&(a=f.t,u=f.e,l=null),s.x+=s.dx*a,s.y+=s.dy*a,s.z+=s.dz*a,s.d+=a,l||o||u){let m=s.A,v=this.E[s.src];m.souf&&this.explose(s.x-s.dx*.15,s.y-s.dy*.15,s.z-s.dz*.15,m.souf,m.degS,v,s.arme,l||u,s.camp);let y=1;if(s.d>m.port&&(y=Math.max(m.mini,1-(s.d-m.port)/(m.port*1.2)*(1-m.mini))),l){let x=Math.sin(l.yaw),g=Math.cos(l.yaw),b=-(s.dx*x+s.dz*g);if(l.bloc&&b>.25){this.dis("devie",{x:s.x,y:s.y,z:s.z,e:l.id});let M=Math.hypot(s.dx,s.dz);if(v&&v.pv>0){let S=v.x-s.x,A=v.y+1.2-s.y,E=v.z-s.z,d=Math.hypot(S,A,E)||1;this.tirs2||(this.tirs2=[]),this.tirs2.push({...s,dx:S/d+(this.r()-.5)*.06,dy:A/d+(this.r()-.5)*.06,dz:E/d+(this.r()-.5)*.06,src:l.id,camp:l.camp,d:0,deg:s.deg*.8,id:this.nT=(this.nT||0)+1})}}else l.boucPv>0&&b>.1?(l.boucPv-=s.deg*y,this.dis("bouc",{x:s.x,y:s.y,z:s.z,e:l.id}),l.boucPv<=0&&(l.bouc=0,this.dis("boucFin",{e:l.id}))):this.blesse(l,s.deg*y*(h?m.tete||1.5:1),v,{arme:s.arme,tete:h,x:s.x,y:s.y,z:s.z,dx:s.dx,dz:s.dz})}else u&&this.eng.blesse(u,s.deg*y*(m.gros?1:.55),v,{x:s.x,y:s.y,z:s.z,arme:s.arme});this.dis("impact",{x:s.x,y:s.y,z:s.z,nx:o&&!l&&!u?o.nx:-s.dx,ny:o&&!l&&!u?o.ny:-s.dy,nz:o&&!l&&!u?o.nz:-s.dz,m:l?l.camp?"machine":"corps":u?"metal":o.sol?"sable":o.roc?"roche":"metal",camp:s.camp,gros:m.gros,src:s.src});continue}s.d<260&&(e[n++]=s)}e.length=n,this.tirs2&&(e.push(...this.tirs2),this.tirs2=null)}explose(t,e,n,s,r,a,o,c,l=a?a.camp:-1){this.dis("expl",{x:t,y:e,z:n,r:s,arme:o,camp:l});for(let h of this.E){if(h.pv<=0||h.dans||h.camp===l&&h!==a)continue;let u=Math.hypot(h.x-t,h.y+.9-e,h.z-n);if(u>s+.4||h!==c&&u>1&&!this.W.voit(t,e+.25,n,h.x,h.y+1,h.z))continue;let f=h===c?1:1-.75*Xe((u-.8)/s,0,1);this.blesse(h,r*f*(h===a?.45:1),a,{arme:o,x:t,y:e,z:n,dx:(h.x-t)/(u||1),dz:(h.z-n)/(u||1),souf:1}),h.pv>0&&!h.heros&&(h.vx+=(h.x-t)/(u||1)*5*f,h.vz+=(h.z-n)/(u||1)*5*f,h.vy=Math.max(h.vy,3.2*f),h.au=!1)}this.eng.souffle(t,e,n,s,r,a,c,l,o)}blesse(t,e,n,s={}){t.pv<=0||t.inv>0||this.fini||(n&&!n.bot&&n.camp!==t.camp&&(e*=1.06),!t.bot&&this.o.doux&&(e*=this.o.doux),t.bouc>0&&s.souf&&(e*=.5),t.heros&&(e*=.8),t.pv-=e,t.touche=this.t,n&&n!==t&&(t.touches.set(n.id,(t.touches.get(n.id)||0)+e),t.par=n.id,t.parT=this.t),this.dis("touche",{e:t.id,src:n?n.id:-1,d:e,tete:!!s.tete,x:s.x??t.x,y:s.y??t.y+1.2,z:s.z??t.z,mort:t.pv<=0,arme:s.arme}),t.pv<=0&&this.tue(t,n,s))}tue(t,e,n={}){if(t.pv=0,t.morts++,t.serie=0,t.mort=this.t,t.dans&&this.eng.descend(t,!0),t.heros&&(t.energie=0,this.dis("herosFin",{e:t.id})),t.heros=!1,t.bouc=0,this.renforts[t.camp]=Math.max(0,this.renforts[t.camp]-1),e&&e!==t&&e.camp!==t.camp){e.elim++,e.serie++,this.points_(e,Zn.mort+(n.tete?Zn.tete:0)+(t.herosP?Zn.heros:0),n.tete?"tete":"elim");for(let s of this.points)if(s.camp===e.camp&&Math.hypot(s.x-e.x,s.z-e.z)<s.r+5){this.points_(e,Zn.defense,"def");break}e.heros&&(e.pv=Math.min(e.pvM,e.pv+45))}for(let[s,r]of t.touches)(!e||s!==e.id)&&r>20&&this.E[s].camp!==t.camp&&(this.points_(this.E[s],Zn.aide,"aide"),this.E[s].aides=(this.E[s].aides||0)+1);t.renait=this.t+(t.bot?4+this.r()*4:5),this.dis("mort",{e:t.id,src:e?e.id:-1,arme:n.arme||"chute",tete:!!n.tete,dx:n.dx||0,dz:n.dz||0,souf:!!n.souf,x:t.x,y:t.y,z:t.z})}capacites(t,e){let n=t.i;if(t.cd=Math.max(0,t.cd-e),t.cdG=Math.max(0,t.cdG-e),t.bouc>0&&(t.bouc-=e,t.bouc<=0&&(t.boucPv=0,this.dis("boucFin",{e:t.id}))),n.gren&&!t.grenP&&t.cdG<=0&&!t.heros){t.cdG=t.cdGM;let s=this.bouche(t),r=this.dir(t.yaw,Xe(t.pitch+.16,-1.2,1.2));this.gren.push({x:t.x-Math.cos(t.yaw)*.3,y:t.y+1.6,z:t.z+Math.sin(t.yaw)*.3,vx:r.x*17+t.vx*.5,vy:r.y*17+2,vz:r.z*17+t.vz*.5,t:1.9,src:t.id,camp:t.camp,id:this.nG=(this.nG||0)+1}),this.dis("lance",{e:t.id})}if(t.grenP=n.gren,t.heros)return this.herosCap(t,e);if(n.cap&&!t.capP&&t.cd<=0){let s=zi[t.cls].cap;if(t.cd=t.cdM,s==="roquette"){let r=this.oeil(t),a=this.dir(t.yaw,t.pitch),o=this.mire(t,r.x,r.y,r.z,a),c=this.bouche(t);this.gren.push({x:c.x,y:c.y+.3,z:c.z,...(()=>{let l=r.x+a.x*o-c.x,h=r.y+a.y*o-c.y-.3,u=r.z+a.z*o-c.z,f=Math.hypot(l,h,u);return{vx:l/f*46,vy:h/f*46,vz:u/f*46}})(),t:4,src:t.id,camp:t.camp,roq:1,id:this.nG=(this.nG||0)+1})}else if(s==="bouclier")t.bouc=7,t.boucPv=260;else if(s==="propulseur"){let r=Math.sin(t.yaw),a=Math.cos(t.yaw),o=r*n.mz-a*n.mx,c=a*n.mz+r*n.mx,l=Math.hypot(o,c);l<.1?(o=r,c=a):(o/=l,c/=l),t.vx=o*13,t.vz=c*13,t.vy=9.5,t.au=!1,t.prop=this.t}else if(s==="balise"){this.zones.push({x:t.x,y:t.y,z:t.z,r:42,t:7,camp:t.camp,k:"balise"});let r=0;for(let a of this.E)a.camp!==t.camp&&a.pv>0&&Math.hypot(a.x-t.x,a.z-t.z)<42&&(a.repere=this.t+7,r++);r&&this.points_(t,Math.min(60,r*10),"reper")}this.dis("cap",{e:t.id,c:s})}t.capP=n.cap}devient(t){if(t.heros||t.dans||t.pv<=0||t.energie<qe.energie)return!1;if(this.E.some(n=>n!==t&&n.camp===t.camp&&n.heros))return this.dis("occupe",{e:t.id}),!1;let e=Oi[t.camp];return Object.assign(t,{heros:!0,herosP:!0,pv:e.pv,pvM:e.pv,arme:e.arme||"carabine",chaud:0,surch:0,cd:0,cdM:e.cd,cdG:0,cdGM:e.cdG,r:.46,haut:2,energie:0,inv:1,mel:0}),this.dis("heros",{e:t.id}),!0}herosCap(t,e){let n=Oi[t.camp],s=t.i,r=Math.sin(t.yaw),a=Math.cos(t.yaw);if(t.pv-=e*7,t.pv<=0){t.pv=1,this.tue(t,null,{arme:"temps"});return}if(t.bloc=!!s.vise&&t.camp===0&&!(t.mel>.1),t.mel=Math.max(0,t.mel-e),n.melee&&s.tir&&t.mel<=0&&!t.bloc&&(t.mel=1/n.melee.cad,t.coup=((t.coup||0)+1)%3,t.coupT=.16,this.dis("melee",{e:t.id,n:t.coup}),t.au&&(t.vx+=r*5,t.vz+=a*5)),t.coupT>0&&(t.coupT-=e,t.coupT<=0)){let o=0;for(let l of this.E){if(l.camp===t.camp||l.pv<=0||l.dans)continue;let h=l.x-t.x,u=l.z-t.z,f=Math.hypot(h,u);f<n.melee.r+l.r&&Math.abs(l.y-t.y)<2.4&&(f<1.1||Math.acos(Xe((h*r+u*a)/f,-1,1))<n.melee.arc)&&(this.blesse(l,n.melee.deg,t,{arme:"heros0",dx:h/f,dz:u/f,x:l.x,y:l.y+1.2,z:l.z}),l.pv>0&&(l.vx+=h/f*6,l.vz+=u/f*6),o++)}let c=this.eng.pres(t.x+r*2,t.y+1,t.z+a*2,2.6,t.camp);c&&(this.eng.blesse(c,n.melee.deg*1.4,t,{x:t.x+r*2,y:t.y+1.4,z:t.z+a*2,arme:"heros0"}),o++),o&&this.dis("coupOk",{e:t.id,x:t.x+r*1.6,y:t.y+1.2,z:t.z+a*1.6})}if(s.cap&&!t.capP&&t.cd<=0){if(t.cd=t.cdM,t.camp===0){t.ruee=.34;let o=this.dir(t.yaw,Xe(t.pitch,-.3,.5));t.rx=o.x*34,t.ry=o.y*26+1,t.rz=o.z*34,t.rueeT=new Set}else{for(let c of this.E){if(c.camp===t.camp||c.pv<=0||c.dans)continue;let l=t.x-c.x,h=t.z-c.z;Math.hypot(l,h)<9.5&&Math.abs(c.y-t.y)<6&&(c.vx=l*1.5,c.vz=h*1.5,c.vy=7,c.au=!1,c.etourdi=1.6,this.blesse(c,48,t,{arme:"heros1",x:c.x,y:c.y+1,z:c.z}))}this.explSansDeg=1}this.dis("hcap",{e:t.id,camp:t.camp})}if(t.capP=s.cap,t.ruee>0){t.ruee-=e,t.vx=t.rx,t.vy=t.ry,t.vz=t.rz,t.au=!1;for(let o of this.E)o.camp!==t.camp&&o.pv>0&&!o.dans&&!t.rueeT.has(o.id)&&Math.hypot(o.x-t.x,o.z-t.z)<2&&Math.abs(o.y-t.y)<2.2&&(t.rueeT.add(o.id),this.blesse(o,85,t,{arme:"heros0",dx:t.rx/34,dz:t.rz/34,x:o.x,y:o.y+1,z:o.z}));t.ruee<=0&&(t.vx*=.25,t.vz*=.25,t.vy=0)}if(s.gren&&!t.grenH&&t.cdG<=0){t.cdG=t.cdGM;let o=this.dir(t.yaw,t.pitch);if(t.camp===0)this.gren.push({x:t.x+o.x,y:t.y+1.5,z:t.z+o.z,vx:o.x*40,vy:o.y*40,vz:o.z*40,t:1.6,src:t.id,camp:t.camp,roq:1,lame:1,id:this.nG=(this.nG||0)+1});else{let c=13,l=this.W.rayon(t.x,t.y+1.2,t.z,o.x,Math.max(o.y,-.1),o.z,14);l&&(c=Math.max(0,l.t-.8)),this.dis("saute",{x:t.x,y:t.y+1,z:t.z,e:t.id}),t.x+=o.x*c,t.y+=Math.max(o.y,-.1)*c+.2,t.z+=o.z*c,t.vy=0}this.dis("hgren",{e:t.id,camp:t.camp})}t.grenH=s.gren}avanceGren(t){let e=0,n=this.gren;for(let s of n){s.t-=t;let r=this.E[s.src];s.roq||(s.vy-=17*t);let a=Math.hypot(s.vx,s.vy,s.vz),o=a*t,c=s.t<=0;if(a>.1){let h=this.W.rayon(s.x,s.y,s.z,s.vx/a,s.vy/a,s.vz/a,o+.12);if(h)if(s.roq)s.x+=s.vx/a*h.t,s.y+=s.vy/a*h.t,s.z+=s.vz/a*h.t,c=!0;else{let u=Math.max(0,h.t-.1);s.x+=s.vx/a*u,s.y+=s.vy/a*u,s.z+=s.vz/a*u;let f=s.vx*h.x+s.vy*h.y+s.vz*h.z;s.vx=(s.vx-1.5*f*h.x)*.62,s.vy=(s.vy-1.5*f*h.y)*.62,s.vz=(s.vz-1.5*f*h.z)*.62,Math.abs(f)>2.5&&this.dis("rebond",{x:s.x,y:s.y,z:s.z})}else s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t}let l=null;if(s.roq){for(let h of this.E)if(h.pv>0&&h.camp!==s.camp&&!h.dans&&Math.hypot(h.x-s.x,h.z-s.z)<h.r+.5&&s.y>h.y-.3&&s.y<h.y+h.haut+.3){l=h,c=!0;break}if(!l){let h=this.eng.pres(s.x,s.y,s.z,.6,s.camp);h&&(l=h,c=!0)}}if(c){s.lame?this.explose(s.x,s.y,s.z,3.2,95,r,"heros0",l,s.camp):s.roq?this.explose(s.x,s.y,s.z,4,l&&l.type?330:105,r,"roquette",l,s.camp):this.explose(s.x,s.y+.1,s.z,5.6,120,r,"grenade",null,s.camp);continue}n[e++]=s}n.length=e}pied(t,e){let n=t.i,s=t.heros?Oi[t.camp]:zi[t.cls];t.yaw=n.yaw,t.pitch=Xe(n.pitch,-1.35,1.35);let r=n.mx,a=n.mz,o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=n.vise&&!t.heros&&t.surch<=0;t.vise=Xe(t.vise+(c?e:-e)/.16,0,1),t.sprint=!!n.sprint&&a>.5&&!c&&!(n.tir&&t.surch<=0)&&t.bouc<=0;let l=s.v*(t.sprint?1.5:c?.55:1)*(a<-.1?.82:1)*(t.bouc>0?.75:1);t.etourdi>0&&(t.etourdi-=e,r=a=0);let h=Math.sin(t.yaw),u=Math.cos(t.yaw),f=(h*a-u*r)*l,m=(u*a+h*r)*l,v=1-Math.exp(-(t.au?13:this.t-(t.prop||-9)<.9?1.2:2.6)*e);t.vx+=(f-t.vx)*v,t.vz+=(m-t.vz)*v,n.saut&&!t.sautP&&t.au&&(t.vy=ky*(t.heros?1.35:1),t.au=!1,this.dis("saut",{e:t.id})),t.sautP=n.saut,t.ruee>0||(t.vy-=Fy*e);let y=t.vy,x=t.au;this.W.bouge(t,e),t.pf&&t.pf.mob&&(t.x+=t.pf.vx*e,t.y+=(t.pf.vy||0)*e,t.z+=t.pf.vz*e),t.au&&!x&&y<-4&&(this.dis("chute",{e:t.id,v:-y}),y<-19&&this.blesse(t,(-y-19)*9,null,{arme:"chute"})),t.y<-8&&this.blesse(t,999,null,{arme:"chute"}),t.pv>0&&this.t-t.touche>5&&!t.heros&&(t.pv=Math.min(t.pvM,t.pv+26*e)),t.inv=Math.max(0,t.inv-e),n.util&&!t.utilP&&this.eng.monte(t),t.utilP=n.util,n.heros&&!t.herosK&&this.devient(t),t.herosK=n.heros}prises(t){for(let n of this.points){n.n[0]=n.n[1]=0;for(let o of this.E)o.pv>0&&(!o.dans||o.dans.type==="marcheur")&&Math.hypot(o.x-n.x,o.z-n.z)<n.r&&Math.abs(o.y-n.y)<7&&n.n[o.camp]++;let s=n.n[0]-n.n[1];if(n.conteste=n.n[0]>0&&n.n[1]>0,s===0){!n.n[0]&&n.k<1&&n.camp>=0&&(n.k=Math.min(1,n.k+t/14));continue}let r=s>0?0:1,a=t/qe.capt*Math.min(3,Math.abs(s))**.6*(n.conteste?.5:1);if(n.camp===r||n.qui===r&&n.camp<0){if(n.k<1&&(n.k=Math.min(1,n.k+a),n.k>=1&&n.camp<0)){n.camp=r,this.dis("prise",{p:n.id,camp:r});for(let o of this.E)o.camp===r&&o.pv>0&&Math.hypot(o.x-n.x,o.z-n.z)<n.r+2&&(this.points_(o,Zn.prise,"prise"),o.prises++)}}else if(n.k-=a,n.k<=0&&(n.k=0,n.qui=r,n.camp>=0)){n.camp=-1,this.dis("neutre",{p:n.id,camp:r});for(let o of this.E)o.camp===r&&o.pv>0&&Math.hypot(o.x-n.x,o.z-n.z)<n.r+2&&this.points_(o,Zn.neutre,"neutre")}}let e=[0,1].map(n=>this.points.filter(s=>s.camp===n).length+(this.col.camp===n?1:0));for(let n of[0,1]){let s=e[1-n]-e[n];if(s>0)for(this.purge[n]+=t*s;this.purge[n]>=qe.purge;)this.purge[n]-=qe.purge,this.renforts[n]=Math.max(0,this.renforts[n]-1)}}pas(t){this.fini&&(this.apres=(this.apres||0)+t),this.t+=t,this.col.pas(t);for(let s of this.E){if(s.pv<=0){(s.bot?this.t>s.renait:s.pret&&this.t>s.renait-1.5)&&(s.pret=!1,s.herosP=!1,this.apparait(s));continue}if(s.bot&&Lp(this,s,t),s.dans){this.eng.conduit(s,t);continue}this.pied(s,t),!(s.pv<=0)&&(this.fini||(this.capacites(s,t),s.pv>0&&!(s.heros&&Oi[s.camp].melee)&&this.tirSoldat(s,t)))}for(let s=0;s<this.E.length;s++){let r=this.E[s];if(!(r.pv<=0||r.dans))for(let a=s+1;a<this.E.length;a++){let o=this.E[a];if(o.pv<=0||o.dans||Math.abs(r.y-o.y)>1.7)continue;let c=o.x-r.x,l=o.z-r.z,h=c*c+l*l;if(h<.72&&h>1e-6){let u=Math.sqrt(h),f=(.85-u)*.25;r.x-=c/u*f,r.z-=l/u*f,o.x+=c/u*f,o.z+=l/u*f}}}this.avanceTirs(t),this.avanceGren(t),this.eng.pas(t);for(let s of this.zones)s.t-=t;if(this.zones=this.zones.filter(s=>s.t>0),this.fini)return;this.prises(t);let[e,n]=this.renforts;if(e<=0||n<=0||this.t>=qe.duree){let s=e===n?this.points.filter(r=>r.camp===0).length>=this.points.filter(r=>r.camp===1).length?0:1:e>n?0:1;this.fini={camp:s},this.dis("fin",{camp:s})}}};var By=Z,be=(i,t)=>i+(t-i)*Math.random();function Dp(i){let t=(R,_)=>{let P=new Vs;P.setAttribute("position",new Oe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),P.setIndex([0,1,2,0,2,3]);let O={};for(let[C,N]of _){let F=new Bs(new Float32Array(R*N),N);F.setUsage(Pa),P.setAttribute(C,F),O[C]=F}return P.instanceCount=0,{g:P,A:O}},e="uniform mat4 projectionMatrix,viewMatrix;",n=`
#ifdef TM
 o.rgb=1.-exp(-o.rgb*.9);
#endif
`,s=(R,_,P)=>{let O=new Yn({glslVersion:li,uniforms:{...i.U,tFeu:r.tFeu},defines:{...i.def},vertexShader:R,fragmentShader:_,transparent:!0,depthWrite:!1,...P});return i.suit(O),O},r={tFeu:{value:null}},a=240,o=t(a,[["a",4],["b",4],["c",4]]),c=new Be(o.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}out vec2 u;out vec3 vP;out float vH;flat out vec4 vB,vC;void main(){vec4 p=viewMatrix*vec4(a.xyz,1.);float s=sin(b.x),k=cos(b.x);vec2 q=position.xy,e=mat2(k,s,-s,k)*q*a.w;p.xy+=e;vH=(a.y+viewMatrix[1][0]*e.x+viewMatrix[1][1]*e.y-c.w)/(a.w*.55);u=q*.5+.5;vB=b;vB.z*=smoothstep(.15,1.1,-p.z/a.w);vC=c;vP=a.xyz;gl_Position=projectionMatrix*p;gl_Position.z-=.0;}`,fi+`in vec2 u;in vec3 vP;in float vH;flat in vec4 vB,vC;out vec4 o;uniform sampler2D tFeu;
void main(){float f=clamp(vB.y,0.,62.9),i=floor(f),w=f-i;vec2 q=vec2(u.x,1.-u.y);q=clamp(q,.01,.99);vec2 c0=vec2(mod(i,8.),floor(i/8.)),c1=vec2(mod(i+1.,8.),floor((i+1.)/8.));vec4 t=mix(texture(tFeu,(c0+q)/8.),texture(tFeu,(c1+q)/8.),w);float al=t.a*vB.z*smoothstep(0.,1.,vH);if(al<.004)discard;
 float h=t.g*1.34*vB.w;vec3 feu=vec3(1.9,.62,.16)*pow(h,1.7)*3.4+vec3(1.,.8,.5)*pow(h,4.)*3.;vec3 c=vC.rgb*(cielBas(vec3(0.,.5,0.))*.75+SUNC*1.25*t.r)+feu;c=brume(c,vP);
#ifdef TM
 c=etal(c);
#endif
 o=vec4(c*al,al);}`,{blending:ds,blendSrc:Ri,blendDst:Dr}));c.frustumCulled=!1,c.renderOrder=8,i.scene.add(c);let l=[],h=R=>{l.length>=a*i.q.p&&l.shift(),l.push({t:0,vx:0,vy:0,vz:0,gs:0,f0:0,f1:46,l:1.6,c:[.5,.42,.36],al:1,h:1,sol:i.hauteur(R.x,R.z),r:be(0,6.28),w:be(-.25,.25),fr:.6,en:0,...R})},u=420,f=t(u,[["a",4],["b",4],["c",4]]),m=new Be(f.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}uniform vec3 uCam;out vec2 u;flat out vec4 vC;flat out float vT;out float vD;void main(){u=position.xy;vC=c;vT=b.w;vec3 p=a.xyz;if(b.w>.5&&b.w<2.5||b.w>4.5&&b.w<5.5){vec3 d=b.xyz;float l=length(d);d/=max(l,1e-4);vec3 v=normalize(p-uCam),s=normalize(cross(d,v));p+=d*l*position.y+s*a.w*position.x;}else if(b.w>5.5){p+=vec3(position.x,0.,position.y)*a.w;}else{vec4 q=viewMatrix*vec4(p,1.);float k=cos(b.x),s=sin(b.x);q.xy+=mat2(k,s,-s,k)*position.xy*a.w;vD=-q.z;gl_Position=projectionMatrix*q;return;}vec4 q=viewMatrix*vec4(p,1.);vD=-q.z;gl_Position=projectionMatrix*q;}`,`precision highp float;in vec2 u;flat in vec4 vC;flat in float vT;in float vD;out vec4 o;
void main(){float r=length(u),a=0.;vec3 c=vC.rgb;float co=0.;if(vT<.5){a=max(0.,1.-r);a=a*a*a;}else if(vT<1.5){float x=abs(u.x),y=smoothstep(1.,.75,abs(u.y));co=smoothstep(.34,.1,x)*y;a=pow(max(0.,1.-x),2.6)*y*.9;}else if(vT<2.5){float y=u.y*.5+.5;a=max(0.,1.-abs(u.x))*y*y*(1.-smoothstep(.9,1.,y));}else if(vT<3.5){float t=atan(u.y,u.x);float s=.45+.55*abs(sin(t*2.5+vC.a*9.))*abs(cos(t*3.5+vC.a*5.));a=smoothstep(s,s*.15,r);co=smoothstep(.4,.05,r);}else if(vT<4.5){a=smoothstep(.72,.95,r)*smoothstep(1.,.96,r);}else if(vT<5.5){float x=abs(u.x);a=(pow(1.-x,2.)*.35+smoothstep(.12,.0,abs(x-.86))*.35)*smoothstep(1.,.8,abs(u.y));a*=.8+.2*sin(u.y*40.+vC.a*30.);}else{a=smoothstep(.8,.96,r)*smoothstep(1.,.965,r)*.8;}
 a*=vT>.5&&vT<1.5?smoothstep(1.2,5.,vD):smoothstep(.2,.9,vD);co*=vT>.5&&vT<1.5?smoothstep(1.2,5.,vD):1.;float k=vT>4.5&&vT<5.5?1.:vC.a;if(vT>2.5&&vT<3.5)k=1.;o=vec4((c*a+vec3(1.,.96,.9)*co*max(c.r,max(c.g,c.b))*.8)*k,0.);`+n+"}",{blending:ds,blendSrc:Ri,blendDst:Ri,side:An}));m.frustumCulled=!1,m.renderOrder=9,i.scene.add(m);let v=[],y=[],x=R=>{v.length>=u*.7*i.q.p&&v.shift(),v.push({t:0,k:0,vx:0,vy:0,vz:0,g:0,l:.3,s:.3,gs:0,c:[1,.6,.3],i:1,r:be(0,6),...R})},g=(R,_,P,O,C,N,F,k,H,X,V=1)=>{y.push(R,_,P,k,O*F,C*F,N*F,V,H[0]*X,H[1]*X,H[2]*X,1)},b=(R,_,P,O,C,N)=>y.push(R,_,P,O,0,0,0,0,C[0]*N,C[1]*N,C[2]*N,1),M=90,S=t(M,[["a",4],["b",4],["c",4]]),A=new Be(S.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}out vec2 u;flat out vec4 vC;out vec3 vP;void main(){vec3 n=b.xyz,t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),s=cross(n,t);float k=cos(b.w),q=sin(b.w);vec2 e=mat2(k,q,-q,k)*position.xy;vec3 p=a.xyz+(t*e.x+s*e.y)*a.w+n*.025;u=position.xy;vC=c;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position.z-=.0004*gl_Position.w;}`,fi+`in vec2 u;in vec3 vP;flat in vec4 vC;out vec4 o;void main(){float r=length(u);if(r>1.)discard;float n=vn(u*3.+vC.a*17.)*.6+vn(u*9.+3.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.7)*vC.r;float e=smoothstep(.55,.0,r+(n-.5)*.6)*vC.g;float f=exp(-length(vP-uCam)*.012);vec3 q=vec3(1.7,.42,.09)*e*3.*f;
#ifdef TM
 q=1.-exp(-q);
#endif
 o=vec4(q,a*.86*f);}`,{blending:ds,blendSrc:Ri,blendDst:Dr}));A.frustumCulled=!1,A.renderOrder=6,i.scene.add(A);let E=[],d=0,z={vol:h,lum:x,trait:g,halo:b,marque:(R,_,P,O,C,N,F,k=1)=>{E[d=(d+1)%M]={x:R,y:_,z:P,nx:O,ny:C,nz:N,s:F,t:0,ch:k,r:be(0,6),g:Math.random()}},lampes:[],U:r};z.charge=async R=>{let _=await new Promise((O,C)=>{let N=new Image;N.onload=()=>O(N),N.onerror=C,N.src=R}),P=new sn(_);P.flipY=!1,P.premultiplyAlpha=!1,P.generateMipmaps=!1,P.minFilter=Ue,P.colorSpace=Bn,P.needsUpdate=!0,r.tFeu.value=P,c.material.uniforms.tFeu=r.tFeu},z.lampe=(R,_,P,O,C,N,F)=>{z.lampes.push({x:R,y:_,z:P,c:O,k:C,k0:C,r:N,t:0,l:F}),z.lampes.length>12&&z.lampes.shift()},z.explosion=(R,_,P,O,C={})=>{let N=O/5,F=i.q.p;z.lampe(R,_+1,P,[1,.55,.22],26*N,10+O*2.4,.45),x({x:R,y:_+.3,z:P,s:O*1.5,l:.13,c:[1,.75,.4],i:7}),x({x:R,y:_+.3,z:P,k:3,s:O*1.15,l:.1,c:[1,.7,.35],i:9});let k=Math.round((C.gros?9:5)*(.5+.5*F));for(let H=0;H<k;H++){let X=be(0,6.28),V=be(0,.5)*O*(H?1:0);h({x:R+Math.cos(X)*V,y:_+be(0,.35)*O+.3*O,z:P+Math.sin(X)*V,vx:Math.cos(X)*be(.4,1.6),vz:Math.sin(X)*be(.4,1.6),vy:be(.4,1.8)*N,s:O*be(.75,1.15)*(H?.8:1.2),gs:O*.12,l:be(1.5,2.5)*(C.gros?1.5:1),f0:H?2:0,f1:be(44,56),c:[.34,.27,.23],h:be(.85,1.15)})}for(let H=0;H<9*F;H++){let X=H/(9*F)*6.28+be(0,.5),V=be(5,10)*N;h({x:R,y:_+.3,z:P,vx:Math.cos(X)*V,vz:Math.sin(X)*V,vy:be(.2,1.2),fr:2.6,s:O*.26,gs:O*.42,l:be(1,1.9),f0:24,f1:50,c:[.66,.44,.29],h:0,al:.75})}for(let H=0;H<26*F*(C.gros?1.6:1);H++){let X=be(0,6.28),V=be(.15,1.35),G=be(7,22)*Math.sqrt(N);x({k:2,x:R,y:_+.3,z:P,vx:Math.cos(X)*Math.cos(V)*G,vz:Math.sin(X)*Math.cos(V)*G,vy:Math.sin(V)*G,g:14,l:be(.5,1.2),s:be(.03,.07),c:[1,.5,.16],i:9})}x({k:6,x:R,y:_+.15,z:P,s:O*.3,gs:O*5.5,l:.28,c:[1,.7,.45],i:.8})},z.impact=(R,_,P,O,C,N,F,k,H)=>{let X=i.q.p;x({x:R+O*.05,y:_+C*.05,z:P+N*.05,s:H?.9:.42,l:.09,c:k,i:6}),x({k:3,x:R,y:_,z:P,s:H?.8:.34,l:.06,c:[1,.85,.6],i:6});let V=(F==="metal"||F==="machine"?8:4)*X;for(let G=0;G<V;G++){let W=be(3,9);x({k:2,x:R,y:_,z:P,vx:(O+be(-.7,.7))*W,vy:(C+be(-.3,.9))*W,vz:(N+be(-.7,.7))*W,g:16,l:be(.15,.45),s:.022,c:F==="metal"||F==="machine"?[1,.62,.25]:k,i:8})}F==="sable"||F==="roche"?h({x:R+O*.1,y:_+C*.15,z:P+N*.1,vx:O*1.2,vy:C*1.6+.3,vz:N*1.2,fr:2.5,s:.2,gs:.8,l:be(.5,.9),f0:26,f1:50,c:[.7,.47,.31],h:0,al:.8}):X>.5&&h({x:R,y:_,z:P,vx:O*.5,vy:C*.5+.4,vz:N*.5,s:.12,gs:.4,l:.55,f0:28,f1:50,c:[.4,.37,.35],h:0,al:.45})},z.eclat=(R,_,P,O,C,N,F,k=1)=>{x({k:3,x:R+O*.1,y:_+C*.1,z:P+N*.1,s:.3*k,l:.05,c:F,i:7}),x({x:R+O*.2,y:_+C*.2,z:P+N*.2,s:.55*k,l:.06,c:F,i:2.6})},z.poussiere=(R,_,P,O=1,C=0,N=0)=>h({x:R,y:_+.1,z:P,vx:C+be(-.4,.4),vz:N+be(-.4,.4),vy:be(.2,.7),fr:1.8,s:.22*O,gs:.75*O,l:be(.6,1.2),f0:28,f1:50,c:[.7,.48,.32],h:0,al:.5});let p=new we,I=new By;return z.pas=(R,_)=>{let P=0;for(let G of l){if(G.t+=R,G.t>=G.l)continue;let W=Math.exp(-G.fr*R);G.vx*=W,G.vy*=W,G.vz*=W,G.x+=G.vx*R,G.y+=G.vy*R,G.z+=G.vz*R,G.r+=G.w*R,G.d=(G.x-_.position.x)**2+(G.y-_.position.y)**2+(G.z-_.position.z)**2,l[P++]=G}l.length=P,l.sort((G,W)=>W.d-G.d);let O=o.A.a.array,C=o.A.b.array,N=o.A.c.array;l.forEach((G,W)=>{let j=G.t/G.l,Y=W*4,ot=Math.min(1,G.d/6);O[Y]=G.x,O[Y+1]=G.y,O[Y+2]=G.z,O[Y+3]=G.s+G.gs*(1-(1-j)**2)*G.l,C[Y]=G.r,C[Y+1]=G.f0+(G.f1-G.f0)*(G.f0<10?j**.8:j),C[Y+2]=G.al*Math.min(1,(1-j)*2.6)*(G.en?Math.min(1,j*G.en):1)*ot,C[Y+3]=G.h,N[Y]=G.c[0],N[Y+1]=G.c[1],N[Y+2]=G.c[2],N[Y+3]=G.sol}),o.g.instanceCount=P;for(let G in o.A){let W=o.A[G];W.clearUpdateRanges(),W.addUpdateRange(0,P*4),W.needsUpdate=!0}P=0;for(let G of v)G.t+=R,!(G.t>=G.l)&&(G.vy-=G.g*R,G.x+=G.vx*R,G.y+=G.vy*R,G.z+=G.vz*R,v[P++]=G);v.length=P;let F=f.A.a.array,k=f.A.b.array,H=f.A.c.array,X=0;for(let G of v){let W=G.t/G.l,j=X++*4,Y=G.i*(1-W)*(G.k===3,1);F[j]=G.x,F[j+1]=G.y,F[j+2]=G.z,F[j+3]=G.s+G.gs*G.t,G.k===2?(k[j]=G.vx*.035,k[j+1]=G.vy*.035,k[j+2]=G.vz*.035):(k[j]=G.k===5?G.vx:G.r,k[j+1]=0,k[j+2]=0),k[j+3]=G.k,H[j]=G.c[0]*Y,H[j+1]=G.c[1]*Y,H[j+2]=G.c[2]*Y,H[j+3]=G.k===3?G.r:1}for(let G=0;G<y.length&&X<u;G+=12,X++){let W=X*4;for(let j=0;j<4;j++)F[W+j]=y[G+j],k[W+j]=y[G+4+j],H[W+j]=y[G+8+j]}y.length=0,f.g.instanceCount=X;for(let G in f.A){let W=f.A[G];W.clearUpdateRanges(),W.addUpdateRange(0,X*4),W.needsUpdate=!0}X=0;{let G=S.A.a.array,W=S.A.b.array,j=S.A.c.array;for(let Y of E){if(!Y||(Y.t+=R,Y.t>26))continue;let ot=X++*4;G[ot]=Y.x,G[ot+1]=Y.y,G[ot+2]=Y.z,G[ot+3]=Y.s,W[ot]=Y.nx,W[ot+1]=Y.ny,W[ot+2]=Y.nz,W[ot+3]=Y.r,j[ot]=Math.min(1,(26-Y.t)/6),j[ot+1]=Y.ch*Math.max(0,1-Y.t/1.6),j[ot+2]=0,j[ot+3]=Y.g}S.g.instanceCount=X;for(let Y in S.A)S.A[Y].needsUpdate=!0}z.lampes=z.lampes.filter(G=>(G.t+=R)<G.l);for(let G of z.lampes)G.k=G.k0*(1-G.t/G.l)**1.5;let V=_.position;z.lampes.sort((G,W)=>W.k/(20+(W.x-V.x)**2+(W.z-V.z)**2)-G.k/(20+(G.x-V.x)**2+(G.z-V.z)**2)),i.lampes(z.lampes)},z.vide=()=>{l.length=v.length=E.length=0,z.lampes=[]},z}var Gy=()=>new Float64Array(9),Qe=Math.sin,sr=Math.cos,ir=Math.PI,gl=ir*2,Vn=(i,t,e)=>i<t?t:i>e?e:i,Hy=i=>i*i*(3-2*i),bl=(i,t,e=Gy())=>{let n=[0,0,0,0,0,0,0,0,0];for(let s=0;s<3;s++)for(let r=0;r<3;r++)n[s*3+r]=i[s*3]*t[r]+i[s*3+1]*t[3+r]+i[s*3+2]*t[6+r];for(let s=0;s<9;s++)e[s]=n[s];return e},Le=i=>{let t=sr(i),e=Qe(i);return[1,0,0,0,t,-e,0,e,t]},Ke=i=>{let t=sr(i),e=Qe(i);return[t,0,e,0,1,0,-e,0,t]},Cn=i=>{let t=sr(i),e=Qe(i);return[t,-e,0,e,t,0,0,0,1]},Re=(...i)=>i.reduce((t,e)=>bl(t,e)),gn=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]],tn=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],ze=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],rr=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Cu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Fp=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ar=i=>Math.hypot(i[0],i[1],i[2]),Yr=i=>{let t=ar(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Np=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),zp=(i,t)=>{let e=Yr(i),n=ze(t,rr(e,Cu(t,e)));n=Yr(ar(n)<1e-4?[e[1],-e[0],.1]:n);let s=Fp(e,n);return[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]]},Vy=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],xl=(i,t,e,n)=>bl(zp(e,n),Vy(zp(i,t))),vl=.0195,ue={hips:[0,.95,0],spine:[0,1.06,0],chest:[0,1.2,0],head:[0,1.47,0],EP:[.185+vl,1.425,-.01],CO:[.215+vl,1.145,-.015],PO:[.23+vl,.895,0],HA:[.095,.92,0],GE:[.105,.5,.01],CH:[.11,.095,-.015],pr:[.207+vl,.803,.006]},nr=i=>[-i[0],i[1],i[2]],Wy=ar(ze(ue.CO,ue.EP)),qy=ar(ze(ue.PO,ue.CO)),Xy=ar(ze(ue.GE,ue.HA)),Ky=ar(ze(ue.CH,ue.GE));function Op(i,t,e,n,s){let r=ze(t,i),a=ar(r),o=(e+n)*.9985;a>o&&(r=rr(r,o/a),t=tn(i,r),a=o),a=Math.max(a,Math.abs(e-n)+.01);let c=Yr(r),l=Vn((e*e+a*a-n*n)/(2*e*a),-1,1),h=e*Math.sqrt(1-l*l),u=ze(s,rr(c,Cu(s,c)));return u=Yr(u),[tn(i,tn(rr(c,e*l),rr(u,h))),t,u]}var kp=18,Sn=Array.from({length:kp},()=>({r:Le(0),p:[0,0,0],b:[0,0,0]})),Qn=(i,t,e,n)=>{Sn[i].r=t,Sn[i].p=e,Sn[i].b=n};function jy(i,t,e,n,s=1){for(let r=0;r<kp;r++){let a=Sn[r],o=bl(e,a.r),c=gn(e,a.p),l=gn(o,a.b),h=t+r*12;for(let u=0;u<3;u++)i[h+u*4]=o[u*3]*s,i[h+u*4+1]=o[u*3+1]*s,i[h+u*4+2]=o[u*3+2]*s,i[h+u*4+3]=n[u]+(c[u]-l[u])*s}}var yl=()=>({ph:0,v:[0,0],hy:0,hv:0,ty:0,vise:0,spr:0,rec:0,air:0,lx:0,lz:0,a:0,rt:0,tour:0,cad:0,yb:null}),Up={carabine:[0,0,.33],gatling:[0,.15,.16],eclat:[0,-.01,.27],precision:[0,.015,.36],arc:[0,0,.3]};function Bp(i,t,e,n,s,r=1){let a=sr(t.yaw),o=Qe(t.yaw),c=t.vx*o+t.vz*a,l=t.vx*a-t.vz*o,h=1-Math.exp(-e*11);i.v[0]+=(l-i.v[0])*h,i.v[1]+=(c-i.v[1])*h;let u=i.v[0],f=i.v[1],m=Math.hypot(u,f),v=Vn(m/1.4,0,1),y=Vn((m-2.2)/3,0,1),x=i.spr+=((t.sprint&&m>6?1:0)-i.spr)*(1-Math.exp(-e*9));i.vise+=((t.vise?1:0)-i.vise)*(1-Math.exp(-e*16)),i.air+=((t.au?0:1)-i.air)*(1-Math.exp(-e*10));let g=1.25+1.35*y+1.1*x,b=i.ph=(i.ph+e*m/g)%1,M=.62-.22*y-.06*x;t.au&&i.pau===!1&&(i.hv-=Vn(-(i.pvy||0)*.16,.3,2.2)),i.pau=t.au,i.pvy=t.vy,i.hv+=(-i.hy*170-i.hv*17)*e,i.hy=Vn(i.hy+i.hv*e,-.3,.08);let S=m>.4?Math.atan2(u,f):0,A=0;Math.abs(S)>1.75&&(S-=Math.sign(S)*ir,A=1),i.ty+=(S*.62*v-i.ty)*(1-Math.exp(-e*9));let E=(u-i.lx)/Math.max(e,.004),d=(f-i.lz)/Math.max(e,.004);i.lx=u,i.lz=f,i.px=(i.px||0)+(Vn(E*.012,-.2,.2)-(i.px||0))*(1-Math.exp(-e*7)),i.pz=(i.pz||0)+(Vn(d*.012,-.22,.22)-(i.pz||0))*(1-Math.exp(-e*7));let w=b*gl*2,z=-sr(w)*(.018+.022*y)*v,p=Qe((i.rt+=e)*1.7)*.004,I=.05+.1*y*(f>0?1:-.4)+.2*x+i.pz,R=.045+.03*i.vise+.02*v,_=ue.hips[1]-R+z*1+i.hy+p-.07*i.air*0-.05*x,P=Qe(b*gl)*.045*v,O=Re(Ke(i.ty),Le(I*.45),Cn(-u*.012-i.px+P*.5)),C=[u*.004,_,-.01+I*.02];Qn(0,O,C,ue.hips);let N=Vn(t.pitch,-1.2,1.2),F=Qe(b*gl)*(.07+.09*y+.07*x)*v*(A?-1:1)*(1-i.vise*.7),k=t.heros?0:-.42*(1-x)+.05,H=Re(Ke(i.ty*.45+F*.4+k*.4),Le(I*.75-N*.22),Cn(-u*.008-i.px*.6)),X=tn(C,gn(O,ze(ue.spine,ue.hips)));Qn(1,H,X,ue.spine);let V=Re(Ke(F*.7+k),Le(I*(1-.3*i.vise)-N*.48),Cn(-i.px*.4-P*.4)),G=tn(X,gn(H,ze(ue.chest,ue.spine)));Qn(2,V,G,ue.chest);let W=tn(G,gn(V,ze(ue.head,ue.chest))),j=Re(Ke(F*.1),Le(-N*.85+.04+x*.02),Cn((t.vise?-.12:0)*i.vise));Qn(3,j,W,ue.head),Qn(17,Re(V,Le(Vn(.12+m*.055+(i.air>.3?.35:0),0,.8)+Qe(i.rt*7+1)*.03*(1+m*.3))),tn(G,gn(V,[0,.1,-.16])),[0,1.3,-.16]);let Y=m>.05?u/m:0,ot=m>.05?f/m:1,st=g*M,vt=(.1+.16*y+.1*x)*v;for(let lt of[1,-1]){let D=lt>0?ue.HA:nr(ue.HA),T=tn(C,gn(O,ze(D,ue.hips))),K=(b+(lt>0?0:.5))%1,at,rt=0,xt=0;if(K<M){let bt=K/M;at=.5-bt,xt=bt>.62?(bt-.62)/.38*(.55+.35*y):bt<.16?-(1-bt/.16)*.22*(A?-1:1):0,rt=bt>.62?(bt-.62)/.38*.05:0}else{let bt=(K-M)/(1-M);at=-.5+Hy(bt),rt=Qe(bt*ir)**.85*vt+(1-bt)*.05,xt=(1-bt)*(.9*y+.55)*.9-Qe(bt*ir)*.1-(bt>.8?(bt-.8)*1.1:0)}let _t=.115+.02*i.vise,et=i.ty*.55,tt=lt*_t*sr(et)*(1-.35*x)+Y*at*st*v,pt=-lt*_t*Qe(et)+ot*at*st*v+(1-v)*lt*-.13*-1*(t.heros?.7:1)-.02;v<1&&(rt*=v);let Tt=rt+ue.CH[1];if(i.air>.02){let bt=i.air,Zt=lt*.13,mt=lt>0?.16+Vn(f*.02,-.1,.16):-.14,ae=ue.CH[1]+(lt>0?.34:.16)+Vn((t.vy||0)*.012,-.1,.1);tt+=(Zt-tt)*bt,pt+=(mt-pt)*bt,Tt+=(ae-Tt)*bt,xt+=((lt>0?.25:.7)-xt)*bt}if(t.sol&&i.air<.5){let bt=tt*a+pt*o,Zt=-tt*o+pt*a;Tt+=Vn(t.sol(bt,Zt),-.32,.4)*(1-i.air)}t.monture&&(tt=lt*.27,pt=-.12,Tt=.42,xt=.35);let[B,it,ut]=Op(T,[tt,Tt,pt],Xy,Ky,[lt*.16+Qe(et)*.4+Y*.1,0,1]),yt=lt>0?ue.GE:nr(ue.GE),Rt=lt>0?ue.CH:nr(ue.CH);Qn(lt>0?13:10,xl(ze(yt,D),[0,0,1],ze(B,T),ut),T,D),Qn(lt>0?14:11,xl(ze(Rt,yt),[0,0,1],ze(it,B),ut),B,yt),Qn(lt>0?15:12,Re(Ke(et+lt*.1),Le(xt)),it,Rt)}let Ct=Math.max(0,1-t.tir/.13),dt=Ct*Ct*(t.gros?1.8:1),zt=i.vise,Dt=t.surch?1:0;i.eq=(i.eq||0)+(Dt-(i.eq||0))*(1-Math.exp(-e*8));let ht=Re(Le(-N)),Wt=[Qe(w)*.006*v,z*.5+p*.5,0],Mt=t.arme==="gatling",Jt=Np([-.155,Mt?1.12:1.255,.27],[-.105,Mt?1.24:1.385,.25],zt);Jt=tn(Jt,Wt);let Lt=Re(ht,Le(dt*-.05),Ke(-0*(1-zt)),Cn((1-zt)*.06-i.px)),Kt=[-.12,1.38,0],St=tn(tn(Kt,[0,_-ue.hips[1]+R*.6,I*.22]),gn(ht,tn(ze(Jt,Kt),[0,0,-dt*.05])));if(x>.01){let lt=Re(V,Ke(1),Le(.42),Cn(-.25)),D=tn(G,gn(V,[-.17+Qe(b*gl)*.04,.02+Qe(w)*.02,.3]));Lt=Jy(Lt,lt,x),St=Np(St,D,x)}i.eq>.01&&(Lt=Re(Lt,Le(.35*i.eq),Cn(.5*i.eq)),St=tn(St,[0,-.05*i.eq,-.02*i.eq]));let qt=tn(St,gn(Lt,Up[t.arme]||Up.carabine)),re=Re(Lt,Le(-ir/2+.15),Ke(0)),fe=t.arme==="gatling"?Re(Lt,Cn(-1.15),Le(-.4)):Re(Lt,Cn(-1.25),Le(-.25)),U=[-.75,-.9,-.35],Et=[.8,-.75,.05];t.monture&&(St=[-.33,.78,.52],qt=[.33,.78,.52],Lt=Re(Le(.2)),re=Re(Le(-1.35)),fe=Re(Le(-1.35))),t.geste&&t.geste(i,{Rg:Lt,Pg:St,prG:qt,RhR:re,RhL:fe,Pc:G,Rc:V},Sn);let ct=t.mains?t.mains({Pc:G,Rc:V,Pg:St,Rg:Lt,pha:b,bouge:v,a:i,M:Re,RX:Le,RY:Ke,RZ:Cn,add:tn,app:gn,tors:F}):null;ct&&({Pg:St,Rg:Lt,prG:qt,RhR:re,RhL:fe}={Pg:St,Rg:Lt,prG:qt,RhR:re,RhL:fe,...ct}),Qn(16,Lt,St,[0,0,0]);for(let lt of[-1,1]){let D=lt>0?fe:re,T=lt>0?qt:St,K=lt>0?ue.PO:nr(ue.PO),at=lt>0?ue.pr:nr(ue.pr),rt=lt>0?ue.EP:nr(ue.EP),xt=lt>0?ue.CO:nr(ue.CO),_t=ze(T,gn(D,ze(at,K))),et=tn(G,gn(V,ze(rt,ue.chest))),[tt,pt,Tt]=Op(et,_t,Wy,qy,lt>0?Et:U),B=rr(Tt,-1);Qn(lt>0?7:4,xl(ze(xt,rt),[0,0,1],ze(tt,et),B),et,rt),Qn(lt>0?8:5,xl(ze(K,xt),[0,0,1],ze(pt,tt),B),tt,xt),Qn(lt>0?9:6,D,pt,K)}let At=Ke(t.yaw),Q=[t.x,t.y,t.z];if(t.mort>=0){let lt=t.mort,D=Vn(lt/.62,0,1),T=D<1?D*D*(1.6-.6*D):1,K=lt>.62?Math.max(0,Qe((lt-.62)*14))*Math.exp(-(lt-.62)*9)*.06:0,at=Math.hypot(t.mdx,t.mdz)||1,rt=[t.mdz/at,0,-t.mdx/at],xt=(T-K)*(ir/2-.06),_t=sr(xt),et=Qe(xt),tt=1-_t,[pt,Tt,B]=rt,it=[_t+pt*pt*tt,pt*Tt*tt-B*et,pt*B*tt+Tt*et,Tt*pt*tt+B*et,_t+Tt*Tt*tt,Tt*B*tt-pt*et,B*pt*tt-Tt*et,B*Tt*tt+pt*et,_t+B*B*tt];for(let[ut,yt,Rt]of[[10,.5,9],[13,-.4,8],[11,.7,7],[14,.5,8],[4,.9,9],[7,-1.1,8],[5,.6,7],[8,.5,9],[3,.3,10]])Sn[ut].r=Re(Sn[ut].r,Le(yt*T*(.7+.3*Qe(lt*Rt))*Math.exp(-Math.max(0,lt-.7)*.5)),Cn(yt*.5*T));Yy(),At=bl(it,At),Q=[t.x+t.mdx/at*T*.25,t.y+.1*T+Qe(D*ir)*.12,t.z+t.mdz/at*T*.25]}jy(n,s,At,Q,r),i.canon=null;let wt=Sn[16],gt=gn(At,tn(wt.p,gn(wt.r,[0,.045,t.bout||.6])));i.bx=Q[0]+gt[0]*r,i.by=Q[1]+gt[1]*r,i.bz=Q[2]+gt[2]*r,i.pieds=[Sn[15].p,Sn[12].p]}function Yy(){for(let[i,t]of[[13,14],[14,15],[10,11],[11,12],[7,8],[8,9],[4,5],[5,6]])Sn[t].p=tn(Sn[i].p,gn(Sn[i].r,ze(Sn[t].b,Sn[i].b)))}function Jy(i,t,e){let n=i.map((o,c)=>o+(t[c]-o)*e),s=Yr([n[0],n[3],n[6]]),r=[n[1],n[4],n[7]];r=Yr(ze(r,rr(s,Cu(s,r))));let a=Fp(s,r);return[s[0],r[0],a[0],s[1],r[1],a[1],s[2],r[2],a[2]]}var Zy=Z,Xa=Math.PI,or=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),En=[[.3,.86,1],[1,.2,.1]],Gp=[[.1,.4,.42],[.46,.085,.06]],ki=[[.25,.85,1],[1,.16,.08]],Wn=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]],Bi=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Ml=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Wp=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ln=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Hp=(i,t)=>{let e=Bi(i),n=ln(t,e.map(r=>r*Ml(t,e)));n=Bi(n);let s=Wp(e,n);return[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]]},$y=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],_l=(i,t,e,n)=>Re(Hp(e,n),$y(Hp(i,t))),Vp=(i,t,e,n,s)=>{let r=ln(t,i),a=Math.hypot(...r);if(a>(e+n)*.999){let u=(e+n)*.999/a;t=i.map((f,m)=>f+r[m]*u),a*=u}a=Math.max(a,Math.abs(e-n)+.02);let o=Bi(r),c=Xe((e*e+a*a-n*n)/(2*e*a),-1,1),l=e*Math.sqrt(1-c*c),h=Bi(ln(s,o.map(u=>u*Ml(s,o))));return[i.map((u,f)=>u+o[f]*e*c+h[f]*l),t,h]},qn={H:[.95,3.65,1.15],K:[2.2,4.75,1.95],F:[2.45,0,2.45]},Qi={H:[5.2,-1.6,8.6],K:[11.4,3.4,9.6],F:[12.4,-17.5,8.6]};function qp(i,t,e,n){let s=i.cam,r={cy:0,cp:0,dist:3,fov:62,sec:0,kick:0,ky:0,px:0,py:0,pz:0,foc:new Zy,mode:"jeu",mortT:0},a=null,o=[],c=-1,l=[],h=[],u=[];i.hauteur=(p,I)=>n.sol_(p,I);let f=new ji,m=new we,v=new wi,y=(p,I,R,_)=>(v.center.set(p,I,R),v.radius=_,f.intersectsSphere(v)),x={},g=(p,I,R,_,P=1,O=40,C=1)=>{let N=I-s.position.x,F=R-s.position.y,k=_-s.position.z,H=Math.hypot(N,F,k);if(H>O*5)return;let X=performance.now(),V=x[p]||0;if(p.startsWith("tir_")&&X-V<(H<3?25:60)&&!r.essai)return;x[p]=X;let G=P/(1+(H/O)**1.6*3),W=s.matrixWorld.elements,j=Xe((N*W[0]+k*W[2])/Math.max(4,H),-1,1)*.8;G>.012&&e.play3(p,G,j,C,H>O*1.4?2600:0)};r.son=g;let b=(p,I,R,_,P)=>{let O=Wn(R,P),C=i.osT,N=p+I*12;C[N]=R[0],C[N+1]=R[1],C[N+2]=R[2],C[N+3]=_[0]-O[0],C[N+4]=R[3],C[N+5]=R[4],C[N+6]=R[5],C[N+7]=_[1]-O[1],C[N+8]=R[6],C[N+9]=R[7],C[N+10]=R[8],C[N+11]=_[2]-O[2]};r.debut=(p,I)=>{a=p,c=I,o=p.E.map(()=>({a:yl(),pas:0,mort:null,fond:0,ecl:0})),l=p.eng.L.map(()=>({f:null,ech:0})),t.vide(),h.length=0,p.E.forEach(R=>h.push([R.x,R.y,R.z,R.x,R.y,R.z])),r.epos=p.eng.L.map(R=>[R.x,R.y,R.z,R.yaw,R.pitch,R.roll,R.x,R.y,R.z,R.yaw,R.pitch,R.roll]),r.cpos=[0,0,0,0,0,0],r.mortT=0},r.avant=()=>{a.E.forEach((p,I)=>{let R=h[I];R[0]=R[3],R[1]=R[4],R[2]=R[5]}),a.eng.L.forEach((p,I)=>{let R=r.epos[I];for(let _=0;_<6;_++)R[_]=R[_+6]}),r.cpos[0]=r.cpos[3],r.cpos[1]=r.cpos[4],r.cpos[2]=r.cpos[5]},r.apres=()=>{a.E.forEach((R,_)=>{let P=h[_];Math.hypot(R.x-P[3],R.y-P[4],R.z-P[5])>6&&(P[0]=R.x,P[1]=R.y,P[2]=R.z),P[3]=R.x,P[4]=R.y,P[5]=R.z}),a.eng.L.forEach((R,_)=>{let P=r.epos[_];Math.hypot(R.x-P[6],R.z-P[8])>8&&(P[0]=R.x,P[1]=R.y,P[2]=R.z,P[3]=R.yaw),P[6]=R.x,P[7]=R.y,P[8]=R.z,P[9]=P[3]+Es(P[3],R.yaw),P[10]=R.pitch,P[11]=R.roll,P[3]=P[3]});let p=a.col,I=r.cpos;(Math.abs(p.x-I[3])>20||Math.abs(p.y-I[4])>50)&&(I[0]=p.x,I[1]=p.y,I[2]=p.z),I[3]=p.x,I[4]=p.y,I[5]=p.z},r.secousse=(p,I,R,_,P=30)=>{let O=p;if(I!==void 0){let C=Math.hypot(I-s.position.x,R-s.position.y,_-s.position.z);O*=Xe(1-C/P,0,1)**1.5}r.sec=Math.min(1.4,r.sec+O)},r.evenement=p=>{let I=a,R=I.E[c];switch(p.k){case"tir":{let _=I.E[p.e],P=En[_.camp],O=Bi([p.tx-p.x,p.ty-p.y,p.tz-p.z]),C=p.x,N=p.y,F=p.z;if(p.eng===void 0&&p.col===void 0&&o[p.e].a.bx!==void 0&&!_.dans){let H=o[p.e].a;Math.hypot(H.bx-p.x,H.bz-p.z)<2.5&&(C=H.bx,N=H.by,F=H.bz)}let k=Rn[p.arme].gros;t.eclat(C,N,F,...O,P,k?3:p.arme==="precision"?1.6:1),(Math.random()<.5||k)&&t.lampe(C,N,F,P,k?9:3.2,k?13:6.5,.07),p.e===c&&!_.dans&&(r.kick=Math.min(1,r.kick+({precision:1,eclat:.9,carabine:.28,gatling:.18,arc:.15}[p.arme]||.2)),r.sec=Math.min(1,r.sec+(p.arme==="precision"||p.arme==="eclat"?.12:.025))),g("tir_"+p.arme,C,N,F,p.e===c?.85:.8,k?60:p.arme==="precision"?55:34);break}case"impact":{let _=En[p.camp];if(p.gros)break;t.impact(p.x,p.y,p.z,p.nx,p.ny,p.nz,p.m,_),p.m!=="corps"&&p.m!=="machine"&&(Math.random()<.6&&t.marque(p.x,p.y,p.z,p.nx,p.ny,p.nz,.13,1.6),Math.random()<.45&&g(p.m==="metal"?"imp_metal":"imp_sable",p.x,p.y,p.z,.5,12));break}case"touche":p.e>=0&&o[p.e]&&(o[p.e].ecl=1),p.eng&&l[p.v]&&(l[p.v].ecl=1);break;case"expl":{let _=p.gros||p.r>7;if(p.arme==="heros0"){t.lampe(p.x,p.y+.5,p.z,En[0],16,14,.3),t.lum({k:6,x:p.x,y:p.y+.2,z:p.z,s:.5,gs:16,l:.3,c:En[0],i:2});for(let O=0;O<18;O++)t.lum({k:2,x:p.x,y:p.y+.3,z:p.z,vx:(Math.random()-.5)*16,vy:Math.random()*11,vz:(Math.random()-.5)*16,g:14,l:.6,s:.05,c:En[0],i:8})}else t.explosion(p.x,p.y,p.z,p.r,{gros:_});let P=n.sol_(p.x,p.z);p.y-P<1.6&&(n.pente(p.x,p.z),t.marque(p.x,P,p.z,n.nx,n.ny,n.nz,p.r*.55,1)),g(_?"expl_gros":p.arme==="canon"||p.arme==="tourelle"?"expl_moy":"expl",p.x,p.y,p.z,1,_?90:55,.9+Math.random()*.2),r.secousse(_?1.1:.7,p.x,p.y,p.z,_?60:30);break}case"mort":{let _=o[p.e];_.mort={t:0,dx:p.dx||.01,dz:p.dz||.01,souf:p.souf};let P=I.E[p.e];if(g(P.camp?"mort_m":"mort_h",p.x,p.y+1,p.z,.8,26),P.camp){for(let O=0;O<14*i.q.p;O++)t.lum({k:2,x:p.x,y:p.y+1.2,z:p.z,vx:(Math.random()-.5)*9,vy:Math.random()*7,vz:(Math.random()-.5)*9,g:16,l:.7,s:.03,c:[1,.6,.25],i:9});t.vol({x:p.x,y:p.y+1.2,z:p.z,vy:1,s:.3,gs:.8,l:1.3,f0:24,f1:52,c:[.12,.11,.11],h:0,al:.8})}break}case"nait":{let _=I.E[p.e],P=o[p.e];P.mort=null,P.fond=1,P.a=yl();let O=h[p.e];O[0]=O[3]=_.x,O[1]=O[4]=_.y,O[2]=O[5]=_.z;break}case"saut":g("saut",...M(p.e),.4,9);break;case"chute":g("pose",...M(p.e),Xe(p.v/14,.2,1)*.6,12);{let _=I.E[p.e];for(let P=0;P<3;P++)t.poussiere(_.x,_.y,_.z,1);p.e===c&&r.secousse(Xe(p.v/40,0,.5))}break;case"lance":g("lance",...M(p.e),.5,10);break;case"rebond":g("rebond",p.x,p.y,p.z,.4,10);break;case"cap":{let _=M(p.e);if(p.c==="roquette"&&g("roquette",..._,.9,40),p.c==="bouclier"&&g("bouclier",..._,.8,20),p.c==="balise"&&(g("balise",..._,.7,30),t.lum({k:6,x:_[0],y:_[1]+.2,z:_[2],s:1,gs:42,l:1,c:En[I.E[p.e].camp],i:1.4})),p.c==="propulseur"){g("propulseur",..._,.8,24);for(let P=0;P<8;P++)t.poussiere(_[0],_[1],_[2],2.2);t.lampe(_[0],_[1]+.8,_[2],[1,.6,.25],8,8,.4)}break}case"bouc":t.lum({x:p.x,y:p.y,z:p.z,s:.5,l:.15,c:En[I.E[p.e].camp],i:4}),g("bouc_t",p.x,p.y,p.z,.4,14);break;case"boucFin":g("bouc_fin",...M(p.e),.5,14);break;case"devie":t.lum({k:3,x:p.x,y:p.y,z:p.z,s:.6,l:.09,c:En[0],i:8}),g("devie",p.x,p.y,p.z,.6,18);break;case"melee":g("lame",...M(p.e),.7,18,.92+p.n*.08),o[p.e].coup={n:p.n,t:0};break;case"coupOk":g("lame_t",p.x,p.y,p.z,.9,22),t.lum({k:3,x:p.x,y:p.y,z:p.z,s:1.1,l:.1,c:En[0],i:8}),r.secousse(.3,p.x,p.y,p.z,12);break;case"hcap":{let _=M(p.e);p.camp?(g("pulsion",..._,1,40),t.lum({k:6,x:_[0],y:_[1]+.3,z:_[2],s:10,gs:-28,l:.33,c:[1,.1,.3],i:3}),t.lampe(_[0],_[1]+1,_[2],[1,.1,.3],22,16,.4)):(g("ruee",..._,1,30),o[p.e].ruee=.4);break}case"saute":t.lum({x:p.x,y:p.y,z:p.z,s:2.6,l:.3,c:[1,.1,.3],i:5}),g("pulsion",p.x,p.y,p.z,.5,24,1.5);break;case"hgren":p.camp||g("lame",...M(p.e),.9,24,.7);break;case"heros":{let _=M(p.e),P=I.E[p.e];g("heros",..._,1,90),t.lampe(_[0],_[1]+1.5,_[2],ki[P.camp],40,22,.8),t.lum({k:5,x:_[0],y:_[1]+14,z:_[2],vx:0,s:1.6,l:.9,c:ki[P.camp],i:3}),t.lum({k:6,x:_[0],y:_[1]+.2,z:_[2],s:1,gs:22,l:.5,c:ki[P.camp],i:3}),o[p.e].a=yl(),r.secousse(.5,..._,25);break}case"roq":g("roquette",p.x,p.y,p.z,.8,45);break;case"monte":g("monte",...M(p.e),.7,16);break;case"surch":g(p.main?"frais":"surch",...M(p.e),p.e===c?.7:.2,8);break;case"pasGeant":t.explosion(p.x,p.y-.4,p.z,.01);for(let _=0;_<16*i.q.p;_++){let P=_/16*6.28+Math.random(),O=5+Math.random()*6;t.vol({x:p.x+Math.cos(P)*1.6,y:p.y+.3,z:p.z+Math.sin(P)*1.6,vx:Math.cos(P)*O,vz:Math.sin(P)*O,vy:.6+Math.random()*1.6,fr:1.9,s:1,gs:1.5,l:2+Math.random()*1.2,f0:24,f1:52,c:[.7,.47,.31],h:0,al:.8})}g("pas_geant",p.x,p.y,p.z,1.1,120,.95+Math.random()*.1),r.secousse(1,p.x,p.y,p.z,70);break;case"colosse":g("corne",s.position.x+20,10,s.position.z,1,300);break}};let M=p=>{let I=h[p];return[I[3],I[4],I[5]]},S=p=>(I,R)=>{let _=n.sol_(p.x+I,p.z+R)-p.y;return Math.abs(_)<.5?_:0},A={mains:p=>{let{M:I,RX:R,RY:_,RZ:P,Pc:O,Rc:C,a:N,app:F,add:k}=p,H=p.co,X=p.bloc,V,G,W=I(C,_(-.95),R(.35));if(V=W,G=[-.1,-.02,.36],X>0&&(V=I(C,_(-1.45),R(-.25+Math.sin(N.rt*22)*.5),P(N.rt*14)),G=[0,.1,.5]),H){let Y=Math.min(1,H.t/.34),ot=Y<.3?-Y/.3*.5:-.5+(Y-.3)/.7*2.6,st=Math.min(1,(1-Y)*4),vt=H.n===0?I(C,_(-1.5+ot*1.25),P(.25),R(.05)):H.n===1?I(C,_(1.5-ot*1.25),P(-.3),R(-.05)):I(C,R(-1.5+ot*1.35),_(-.2));V=H.k=E(W,vt,st),G=[G[0]*(1-st),.05*st,.36+.16*st]}let j=k(O,F(C,G));return{Rg:V,Pg:j,prG:k(j,F(V,[0,0,.36])),RhR:I(V,R(-Xa/2+.3),P(.3)),RhL:I(V,P(-1.3))}}},E=(p,I,R)=>{let _=p.map((N,F)=>N+(I[F]-N)*R),P=Bi([_[0],_[3],_[6]]),O=[_[1],_[4],_[7]];O=Bi(ln(O,P.map(N=>N*Ml(P,O))));let C=Wp(P,O);return[P[0],O[0],C[0],P[1],O[1],C[1],P[2],O[2],C[2]]},d={mains:p=>{let{M:I,RX:R,RY:_,RZ:P,Pc:O,Rc:C,a:N,app:F,add:k}=p,H=Math.sin(N.rt*1.8)*.03,X=p.tir2,V=k(O,F(C,[-.3+X*.12,.02+H+X*.14,.3+X*.2])),G=k(O,F(C,[.32-X*.12,.05-H+X*.12,.28+X*.22]));return{Rg:C,Pg:V,prG:G,RhR:I(C,R(-1.2-X*.4),P(-.3)),RhL:I(C,R(-1.2-X*.4),P(.3))}}};r.dessine=(p,I,R,_)=>{a.points.forEach((C,N)=>{let F=C.camp<0?[.9,.82,.7]:ki[C.camp];i.U.uPt.value[N].set(C.x,C.z,C.r,1.1),i.U.uPc.value[N].set(...F)});let P=a,O=s.position;m.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.setFromProjectionMatrix(m),i.debut();for(let C of P.E){let N=o[C.id],F=h[C.id],k=F[0]+(F[3]-F[0])*I,H=F[1]+(F[4]-F[1])*I,X=F[2]+(F[5]-F[2])*I;if(C.vx_=k,C.vy_=H,C.vz_=X,N.mort&&(N.mort.t+=p),C.dans&&C.dans.type!=="moto"||C.pv<=0&&!N.mort||N.mort&&N.mort.t>2.6)continue;N.fond=Math.max(0,N.fond-p*1.6),N.ecl=Math.max(0,N.ecl-p*7);let V=Math.hypot(k-O.x,H+1-O.y,X-O.z),G=C.id===c;if(G&&r.dist<.55&&!N.mort)continue;if(!y(k,H+1,X,2.2)){N.a.bx=void 0;continue}let W=C.herosP&&(C.heros||N.mort),j=(C.camp?"m_":"h_")+(W?C.camp?"kharr":"solenn":C.cls),Y=V<[18,10,8,6,4][i.l]?0:1,ot=N.mort?Xe((N.mort.t-1.25)/1.1,0,1):N.fond,st=i.objet(j+"_"+Y+(ot>0?"F":""));if(st<0)continue;let vt=C.dans?{x:r.epos[C.dans.id][0]+(r.epos[C.dans.id][6]-r.epos[C.dans.id][0])*I}:null,Ct={x:k,y:H,z:X,vx:C.vx,vz:C.vz,vy:C.vy,yaw:G&&_&&!N.mort?_.yaw:C.yaw,pitch:G&&_?_.pitch:C.pitch,au:C.au,vise:C.vise>.5,sprint:C.sprint,tir:P.t-C.tir_,arme:C.arme,mort:N.mort?N.mort.t:-1,mdx:N.mort?.dx,mdz:N.mort?.dz,surch:C.surch>0,heros:C.heros,sol:V<26?S(C):null,gros:C.arme==="eclat"||C.arme==="precision",bout:{carabine:.62,gatling:.64,eclat:.5,precision:.9}[C.arme]};if(C.dans&&C.dans.type==="moto"){let ht=C.dans,Wt=r.epos[ht.id],Mt=Kt=>Wt[Kt]+(Wt[Kt+6]-Wt[Kt])*I,Jt=Re(Ke(Mt(3)),Le(-Mt(4)),Cn(-Mt(5))),Lt=Wn(Jt,[0,-.06,-.36]);Ct={...Ct,x:Mt(0)+Lt[0],y:Mt(1)+Lt[1],z:Mt(2)+Lt[2],vx:0,vz:0,yaw:Mt(3),pitch:-.1,monture:1,au:!0,vise:!1,sprint:!1,sol:null,tir:9,surch:!1}}N.coup&&(N.coup.t+=p,N.coup.t>.36&&(N.coup=null)),C.heros&&C.camp===0?Ct.mains=ht=>A.mains({...ht,co:N.coup,bloc:C.bloc?1:0}):C.heros&&(Ct.mains=ht=>d.mains({...ht,tir2:Xe(1-Ct.tir/.4,0,1)}));let dt=C.herosP&&W?C.camp?1.2:1.1:1;Bp(N.a,Ct,p,i.osT,st,dt),!C.heros&&N.a.bx!==void 0&&(N.vu=R);let zt=N.mort?Xe((N.mort.t-1.25)/1.1,0,1):N.fond;i.habille(st,{x:k,y:H+1,z:X},{fond:zt,eclat:N.ecl*.55,lueur:C.heros?.9:.5,ech:1.3,col:ki[C.camp]}),N.mort&&N.mort.t>1.3&&N.mort.t<2.1&&Math.random()<.5*i.q.p&&t.lum({x:k+(Math.random()-.5)*1.4,y:H+.2+Math.random()*.4,z:X+(Math.random()-.5)*1.4,vy:1.4+Math.random(),l:.7,s:.06,c:ki[C.camp],i:5});let Dt=Math.floor(N.a.ph*2);if(Dt!==N.pas&&C.au&&!C.dans&&!N.mort&&Math.hypot(C.vx,C.vz)>1.5){N.pas=Dt;let ht=C.y-n.sol_(C.x,C.z)>.25;V<34&&(ht||t.poussiere(k-C.vx*.04,H,X-C.vz*.04,C.sprint?1.25:.8,C.vx*.12,C.vz*.12),g((ht?"pas_m":"pas_s")+(1+(Math.random()*3|0)),k,H,X,(C.sprint?.42:.26)*(G?.8:1),7))}if(C.heros){let ht=ki[C.camp],Wt=N.a;C.camp===0?(t.halo(k,H+1.2,X,1.6,ht,.22),(N.coup||C.ruee>0)&&t.lum({x:Wt.bx,y:Wt.by,z:Wt.bz,s:.35,l:.16,c:ht,i:4})):(t.halo(k,H+1.6,X,2,ht,.3),Math.random()<.3&&t.lum({x:k+(Math.random()-.5),y:H+Math.random()*1.8,z:X+(Math.random()-.5),vy:1.2,l:.6,s:.05,c:ht,i:6}))}if(C.bouc>0){let ht=En[C.camp],Wt=Math.min(1,C.boucPv/260),Mt=Math.sin(Ct.yaw),Jt=Math.cos(Ct.yaw),Lt=.1+.13*Wt;for(let Kt=-3;Kt<=3;Kt++){let St=1.05-Kt*Kt*.035;t.trait(k+Mt*St+Jt*Kt*.27,H+1.05,X+Jt*St-Mt*Kt*.27,0,1,0,1.02-Math.abs(Kt)*.09,.19,ht,Lt+Math.sin(R*7+Kt*1.3)*.03,5)}t.trait(k+Mt*1.05,H+.12,X+Jt*1.05,Jt,0,-Mt,.8,.05,ht,.8*Wt),t.trait(k+Mt*1.05,H+2,X+Jt*1.05,Jt,0,-Mt,.75,.05,ht,.8*Wt)}if(C.cls==="eclaireur"&&P.t-(C.prop||-9)<.5)for(let ht of[-1,1])t.lum({x:k-Math.sin(C.yaw)*.28+Math.cos(C.yaw)*ht*.12,y:H+1.1,z:X-Math.cos(C.yaw)*.28-Math.sin(C.yaw)*ht*.12,vy:-6,l:.16,s:.22,c:[1,.55,.2],i:5});P.t-(C.porte||-9)<.2&&Math.random()<.4&&t.lum({x:k,y:H,z:X,vy:-2,l:.5,s:.1,c:ki[0],i:4})}P.eng.L.forEach((C,N)=>w(C,N,p,I,R)),z(p,I,R);for(let C of P.tirs){let N=En[C.camp],F=C.A.gros,k=F?1.5:Math.min(1.7,C.v*.007)*(C.arme==="eclat"?.5:1),H=C.v/60*(1-I),X=Math.max(0,k*.6-C.d);C.d<.4||(t.trait(C.x-C.dx*(H+k-X),C.y-C.dy*(H+k-X),C.z-C.dz*(H+k-X),C.dx,C.dy,C.dz,k,F?.2:C.arme==="eclat"?.045:C.arme==="gatling"?.06:.075,N,F?6:4.6),F&&t.halo(C.x-C.dx*H,C.y-C.dy*H,C.z-C.dz*H,1.3,N,.8))}for(let C of P.gren)if(C.roq)if(t.halo(C.x,C.y,C.z,C.lame?1.4:.8,C.lame?En[0]:[1,.6,.25],2.4),C.lame){let N=Math.hypot(C.vx,C.vz);t.trait(C.x,C.y,C.z,-C.vz/N,0,C.vx/N,1.3,.16,En[0],5)}else Math.random()<.8&&t.vol({x:C.x,y:C.y,z:C.z,vx:(Math.random()-.5)*.6,vy:.3,vz:(Math.random()-.5)*.6,s:.16,gs:.6,l:.9,f0:20,f1:50,c:[.55,.5,.47],h:.25,al:.7});else{let N=.6+.4*Math.sin(R*(C.t<.7?50:22));t.halo(C.x,C.y,C.z,.42,C.camp?En[1]:En[0],1.6*N),t.halo(C.x,C.y,C.z,.1,[1,1,1],3)}};function w(p,I,R,_,P){let O=r.epos[I],C=Y=>O[Y]+(O[Y+6]-O[Y])*_,N=C(0),F=C(1),k=C(2),H=l[I];if(p.X=N,p.Y=F,p.Z=k,p.pv<=0){H.f=null,a.t-p.mort<14&&Math.random()<.12*i.q.p&&t.vol({x:p.x,y:n.sol_(p.x,p.z)+.5,z:p.z,vy:1.7,vx:.5,s:.8,gs:.7,l:2.6,f0:16,f1:54,c:[.1,.09,.09],h:.8,al:.8,fr:.1});return}let X=p.type==="marcheur"?6:4;if(!y(N,F+2,k,X))return;let V=i.objet(p.type);if(V<0)return;H.ecl=Math.max(0,(H.ecl||0)-R*7);let G=ki[p.camp],W=Math.sin(C(3)),j=Math.cos(C(3));if(p.type==="marcheur"){let Y=Re(Ke(C(3)),Le(-(p.incl||0))),ot=(Mt,Jt)=>n.sol_(Mt,Jt),st=[N,F+Math.sin(P*1.3+I)*.03,k],vt=Math.hypot(p.vx,p.vz),Ct=(Mt,Jt)=>{let Lt=[1,-1,1,-1][Mt],Kt=[1,1,-1,-1][Mt],St=N+j*Lt*qn.F[0]+W*Kt*qn.F[2]+p.vx*Jt,qt=k-W*Lt*qn.F[0]+j*Kt*qn.F[2]+p.vz*Jt;return[St,ot(St,qt),qt]};H.f||(H.f=[0,1,2,3].map(Mt=>({p:Ct(Mt,0),a:null,t:1})));let dt=Mt=>H.f[Mt].t>=1;H.f.forEach((Mt,Jt)=>{if(Mt.t<1){Mt.t=Math.min(1,Mt.t+R/Xe(.42-vt*.035,.24,.42));let Lt=Ct(Jt,.2),Kt=Mt.t,St=Kt*Kt*(3-2*Kt);if(Mt.p=Mt.a.map((qt,re)=>qt+(Lt[re]-qt)*St),Mt.p[1]+=Math.sin(Kt*Xa)*.95,Mt.t>=1){Mt.p=Lt,g("pas_engin",...Lt,.7,30,.95+Math.random()*.1),r.secousse(.16,...Lt,16);for(let qt=0;qt<4;qt++)t.poussiere(Lt[0],Lt[1],Lt[2],2.6)}}else{let Lt=Ct(Jt,.16),Kt=Math.hypot(Lt[0]-Mt.p[0],Lt[2]-Mt.p[2]),St=Jt===0||Jt===3?[1,2]:[0,3];Kt>(vt>.5?.95:.55)&&St.every(dt)&&(Mt.t=0,Mt.a=Mt.p.slice())}}),H.bob=or(H.bob||0,H.f.reduce((Mt,Jt)=>Mt+(Jt.t<1?.06:0),0),8,R),st[1]+=H.bob,b(V,0,Y,st,[0,0,0]);let zt=Re(Ke(p.tete)),Dt=Re(zt,Le(-p.teteP)),ht=Xe(1-(a.t-(p.tir_||-9))/.18,0,1),Wt=Wn(Y,[0,4.35,0]);b(V,1,Dt,[st[0]+Wt[0]-Math.sin(p.tete)*ht*.12,st[1]+Wt[1],st[2]+Wt[2]-Math.cos(p.tete)*ht*.12],[0,4.35,0]);for(let Mt=0;Mt<4;Mt++){let Jt=[1,-1,1,-1][Mt],Lt=[1,1,-1,-1][Mt],Kt=[Jt*qn.H[0],qn.H[1],Lt*qn.H[2]],St=[Jt*qn.K[0],qn.K[1],Lt*qn.K[2]],qt=[Jt*qn.F[0],qn.F[1],Lt*qn.F[2]],re=Wn(Y,Kt).map((wt,gt)=>wt+st[gt]),fe=Wn(Y,[Jt*.9,1.5,Lt*.8]),U=[Jt*.9,1.5,Lt*.8],[Et,ct,At]=Vp(re,H.f[Mt].p,Math.hypot(...ln(St,Kt)),Math.hypot(...ln(qt,St)),fe),Q=(wt,gt)=>Bi(ln(gt,Bi(wt).map(lt=>lt*Ml(gt,Bi(wt)))));b(V,2+Mt*3,_l(ln(St,Kt),U,ln(Et,re),At),re,Kt),b(V,3+Mt*3,_l(ln(qt,St),U,ln(ct,Et),At),Et,St),b(V,4+Mt*3,Ke(C(3)),ct,qt)}p.occ!==null&&t.halo(N+Math.sin(p.tete)*2.1,F+4.95,k+Math.cos(p.tete)*2.1,.9,G,.5)}else{let Y=Re(Ke(C(3)),Le(-C(4)),Cn(-C(5))),ot=[N,F,k];b(V,0,Y,ot,[0,0,0]);let st=p.type==="moto"?Math.hypot(p.vx,p.vz)/27:p.vol?Xe(p.s/50,.3,1.3):0;if(p.occ!==null)for(let vt of[-1,1]){let Ct=Wn(Y,p.type==="moto"?[vt*.43,.52,-1.25]:[vt*.82,.92,-2.95]).map((Dt,ht)=>Dt+ot[ht]),dt=Wn(Y,[0,0,-1]),zt=(p.type==="moto"?.45:1.3)*(.35+st)*(.85+Math.random()*.3);t.trait(Ct[0]+dt[0]*zt,Ct[1]+dt[1]*zt,Ct[2]+dt[2]*zt,...dt,zt,p.type==="moto"?.11:.26,p.camp?[1,.35,.12]:[.3,.62,1],1.3+st*.9),t.halo(...Ct,p.type==="moto"?.32:.8,p.camp?[1,.35,.12]:[.3,.62,1],.7+st*.5)}p.type==="moto"&&p.occ!==null&&Math.random()<st*.8*i.q.p&&F-n.sol_(N,k)<2&&t.poussiere(N-W*1.2,n.sol_(N,k),k-j*1.2,2.4,p.vx*.2,p.vz*.2),p.type==="chasseur"&&p.vol&&F-n.sol_(N,k)<7&&Math.random()<.5&&t.poussiere(N,n.sol_(N,k),k,4)}i.habille(V,{x:N,y:F+1.5,z:k},{ech:.45,col:Gp[p.camp],eclat:H.ecl*.5,lueur:p.occ!==null?1.2:.25}),p.pv<p.pvM*.45&&Math.random()<.3*i.q.p&&t.vol({x:N,y:F+(p.type==="marcheur"?5:1),z:k,vx:p.vx*.3,vz:p.vz*.3,vy:1.4,s:.35,gs:.8,l:1.5,f0:20,f1:52,c:[.11,.1,.1],h:.3,al:.75})}function z(p,I,R){let _=a.col;if(_.etat!==1)return;let P=r.cpos,O=[0,1,2].map(V=>P[V]+(P[V+3]-P[V])*I),C=i.objet("colosse");if(C<0)return;let N=Ke(_.yaw),F=_.camp,k=F<0?[1,.62,.2]:ki[F];b(C,0,N,O,[0,0,0]),[0,2,1,3].forEach((V,G)=>{let W=[-1,1,-1,1][G],j=[1,1,-1,-1][G],Y=_.pied(V),ot=[W*Qi.H[0],Qi.H[1],j*Qi.H[2]],st=[W*Qi.K[0],Qi.K[1],j*Qi.K[2]],vt=[W*Qi.F[0],Qi.F[1],j*Qi.F[2]],Ct=[W*.8,1.6,j*.15],dt=Wn(N,ot).map((Wt,Mt)=>Wt+O[Mt]),[zt,Dt,ht]=Vp(dt,[Y.x,Y.y,Y.z],Math.hypot(...ln(st,ot)),Math.hypot(...ln(vt,st)),Wn(N,Ct));b(C,1+G*3,_l(ln(st,ot),Ct,ln(zt,dt),ht),dt,ot),b(C,2+G*3,_l(ln(vt,st),Ct,ln(Dt,zt),ht),zt,st),b(C,3+G*3,Re(N,Le(Y.w>0&&Y.w<1?Math.sin(Y.w*Xa)*.22:0)),Dt,vt)});for(let V of[0,1]){let G=V?-1:1,W=[0,2.4,G*7.6],j=(_.vis||[])[V]??_.yaw+(V?Xa:0);r["tc"+V]=(r["tc"+V]??j)+Es(r["tc"+V]??j,j)*(1-Math.exp(-p*5)),b(C,13+V,Ke(r["tc"+V]),Wn(N,W).map((Y,ot)=>Y+O[ot]),W)}b(C,15,Re(N,Ke(Math.sin(R*.4)*.22),Le(Math.sin(R*.53)*.08)),Wn(N,[0,-1.6,11]).map((V,G)=>V+O[G]),[0,-1.6,11]),i.habille(C,{x:O[0],y:O[1],z:O[2]},{ech:.28,col:F<0?[.45,.27,.09]:Gp[F],lueur:1.5});for(let[V,G]of[[6.5,7.6],[-6.5,-7.6]]){let[W,j]=_.monde(V,G),Y=O[0]-_.x,ot=O[2]-_.z,st=n.sol_(W,j),vt=O[1]-.3-st;if(t.trait(W+Y,st+vt/2,j+ot,0,1,0,vt/2,1.75,k,.42,5),Math.random()<.5){let Ct=Math.random()*6.28;t.lum({x:W+Math.cos(Ct)*1.4,y:st+Math.random()*vt,z:j+Math.sin(Ct)*1.4,vy:9,l:.5,s:.07,c:k,i:5})}}let H=Wn(Re(N,Ke(Math.sin(R*.4)*.22)),[0,-.75,4.9]),X=Wn(N,[0,-1.6,11]);t.halo(O[0]+X[0]+H[0],O[1]+X[1]+H[1],O[2]+X[2]+H[2],3.4,k,.9)}return r.camera=(p,I,R,_)=>{let P=a.E[c],O=R.yaw,C=R.pitch,N,F,k,H,X=62;if(r.sec=Math.max(0,r.sec-p*1.9),r.kick=or(r.kick,0,12,p),r.mode==="fin"||r.mode==="menu"){s.updateMatrixWorld();return}if(P.pv<=0||r.mortT>0&&!P.pv){r.mortT+=p;let St=h[c],qt=P.par!==void 0&&a.E[P.par]&&a.E[P.par].pv>0&&r.mortT>.9&&a.t-(P.parT||0)<9?a.E[P.par]:null,re=St[3],fe=St[4]+.8,U=St[5];if(qt){let wt=h[qt.id];re=wt[3],fe=wt[4]+(qt.dans?3:1.4),U=wt[5]}let Et=1-Math.exp(-p*4);r.lx=(r.lx??re)+(re-(r.lx??re))*Et,r.ly=(r.ly??fe)+(fe-(r.ly??fe))*Et,r.lz=(r.lz??U)+(U-(r.lz??U))*Et;let ct=O+Xa+r.mortT*.08;H=5.2,N=St[3]+Math.sin(ct)*H,k=St[5]+Math.cos(ct)*H,F=Math.max(St[4]+2.6,n.sol_(N,k)+1);let At=n.rayon(St[3],St[4]+1.4,St[5],(N-St[3])/H,(F-St[4]-1.4)/H,(k-St[5])/H,H);if(At){let wt=Math.max(.6,At.t-.3)/H;N=St[3]+(N-St[3])*wt,F=St[4]+1.4+(F-St[4]-1.4)*wt,k=St[5]+(k-St[5])*wt}let Q=1-Math.exp(-p*5);s.position.set(s.position.x+(N-s.position.x)*Q,s.position.y+(F-s.position.y)*Q,s.position.z+(k-s.position.z)*Q),s.up.set(0,1,0),s.lookAt(r.lx,r.ly,r.lz),r.fov=or(r.fov,58,5,p),s.fov=r.fov,s.updateProjectionMatrix(),r.foc.set(St[3],St[4],St[5]);return}r.mortT=0,r.lx=void 0;let V=P.dans,G=Math.sin(O),W=Math.cos(O),j=0;if(V){let St=r.epos[V.id],qt=fe=>St[fe]+(St[fe+6]-St[fe])*I;N=qt(0),F=qt(1)+{moto:1.9,marcheur:6.2,chasseur:1.6}[V.type],k=qt(2),H={moto:5.4,marcheur:11,chasseur:11.5}[V.type];let re=Math.hypot(V.vx,V.vy,V.vz);X={moto:66+re*.45,marcheur:60,chasseur:64+re*.28}[V.type],i.w<i.h&&(H*=1.45,F+=V.type==="marcheur"?1.1:.3),V.type==="chasseur"&&(j=qt(5)*.28),V.type==="moto"&&(j=qt(5)*.15),P.i.vise&&(X*=.72,H*=.8)}else{let St=h[c];N=St[0]+(St[3]-St[0])*I,F=St[1]+(St[4]-St[1])*I,k=St[2]+(St[5]-St[2])*I,r.ys=r.ys===void 0||Math.abs(r.ys-F)>1.5||!P.au?F:or(r.ys,F,18,p),F=r.ys;let qt=P.vise;N-=W*.46,k+=G*.46,F+=P.heros?1.75:1.62,H=P.heros?4.2:2.75+(P.sprint?.45:0)-qt*1.35,X=(P.sprint?70:64)/(1+(Rn[P.arme].zoom-1)*(P.heros?0:qt)),P.arme==="precision"&&qt>.75&&!P.heros&&(H=.02),a.t-(P.prop||-9)<.5&&(X+=8),P.ruee>0&&(X+=12)}let Y=r.kick*(P.arme==="precision"?.035:.016)*(V?0:1),ot=Xe(C+Y,-1.4,1.4),st=Math.cos(ot),vt=G*st,Ct=Math.sin(ot),dt=W*st;r.D=or(r.D??H,H,11,p);let zt=r.D;if(!V){let St=a.E[c],qt=h[c][3],re=h[c][5],fe=n.rayon(qt,F,re,(N-qt)/.46,0,(k-re)/.46,.66);if(fe){let U=Math.max(0,fe.t-.2)/.46;N=qt+(N-qt)*U,k=re+(k-re)*U}}let Dt=n.rayon(N,F,k,-vt,-Ct,-dt,zt+.3);Dt&&(zt=Math.max(.02,Math.min(zt,Dt.t-.25))),r.dist=r.dist<zt?or(r.dist,zt,9,p):zt,zt=r.dist;let ht=r.sec*r.sec,Wt=St=>Math.sin(_*47+St*13.7)*.6+Math.sin(_*83+St*5.1)*.4,Mt=N-vt*zt,Jt=F-Ct*zt,Lt=k-dt*zt,Kt=n.sol_(Mt,Lt)+.25;Jt<Kt&&(Jt=Kt),s.position.set(Mt+Wt(1)*ht*.07,Jt+Wt(2)*ht*.07,Lt+Wt(3)*ht*.07),s.up.set(0,1,0),s.lookAt(s.position.x+vt,s.position.y+Ct,s.position.z+dt),s.rotateX(Wt(4)*ht*.02),s.rotateZ(Wt(5)*ht*.02+j),r.fov=or(r.fov,X,P.arme==="precision"?16:11,p),s.fov=r.fov*(i.w<i.h?1.12:1),s.near=V?.4:.12,s.updateProjectionMatrix(),r.foc.set(N+G*9,F-1,k+W*9),s.updateMatrixWorld()},r}var Iu="#5fd8ff",ws="#ff5a45",Qy="#f1e7d6",Pu="#ffc65c",ts=Math.PI*2,pi=(i,t)=>i<0?Qy:i===t?Iu:ws,t_={gren:'<circle cx="50" cy="60" r="28"/><path d="M42 32V20h18v12M60 22l20 6v14"/>',roquette:'<path d="M20 80l14-30 36-36 16 0 0 16-36 36zM34 50l-18 4 14 16M50 66l-4 18-16-14"/>',bouclier:'<path d="M50 10l34 12v26c0 22-16 36-34 42-18-6-34-20-34-42V22z"/>',propulseur:'<path d="M50 10c16 14 18 34 14 52H36c-4-18-2-38 14-52zM36 44L20 62v12l16-8M64 44l16 18v12l-16-8M44 74l6 18 6-18"/>',balise:'<circle cx="50" cy="50" r="9" fill="currentColor"/><path d="M28 28a31 31 0 0 0 0 44M72 28a31 31 0 0 1 0 44M14 14a51 51 0 0 0 0 72M86 14a51 51 0 0 1 0 72"/>',ruee:'<path d="M10 70L88 18M30 84l58-40M14 40l34-22"/>',pulsion:'<circle cx="50" cy="50" r="12" fill="currentColor"/><path d="M50 6v18M50 76v18M6 50h18M76 50h18M19 19l13 13M68 68l13 13M81 19L68 32M32 68L19 81"/>',lame:'<path d="M14 86l20-20M26 58l16 16M36 62L82 12l6 6-48 50z"/>',saute:'<path d="M22 78V54c0-22 38-22 38-44M46 24l14-14 14 14" /><circle cx="22" cy="84" r="6"/>',saut:'<path d="M22 56l28-28 28 28M22 82l28-28 28 28"/>',vise:'<circle cx="50" cy="50" r="30"/><path d="M50 6v24M50 70v24M6 50h24M70 50h24"/>',feu:'<circle cx="50" cy="50" r="12" fill="currentColor"/><circle cx="50" cy="50" r="34"/>',entre:'<path d="M44 14h36v72H44M10 50h46M40 32l18 18-18 18"/>',sort:'<path d="M56 14H20v72h36M44 50h46M72 32l18 18-18 18"/>',froid:'<path d="M50 8v84M14 29l72 42M86 29L14 71M38 14l12 12 12-12M38 86l12-12 12 12"/>',heros:'<path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill="currentColor"/>',assaut:'<path d="M8 40h62l22 6v10H60l-6 22H40l4-22H22L8 66z" fill="currentColor"/>',lourd:'<path d="M10 34h34v32H10zM44 38h48M44 50h48M44 62h48M20 66v18M34 66v18"/>',eclaireur:'<path d="M54 6L20 54h24l-8 40 44-54H54z" fill="currentColor"/>',tireur:'<circle cx="50" cy="50" r="34"/><path d="M50 4v36M50 60v36M4 50h36M60 50h36"/>',moto:'<path d="M8 58h34l12-18h22l16 14v10H8zM20 74h20M56 74h22"/>',marcheur:'<path d="M30 22h40v22H30zM30 44L12 60v30M70 44l18 16v30M44 44l-6 46M56 44l6 46"/>',chasseur:'<path d="M50 6l10 34 32 24v8l-32-8-4 24H44l-4-24-32 8v-8l32-24z" fill="currentColor"/>'},mi=i=>`<svg class="i" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="square" stroke-linejoin="miter">${t_[i]}</svg>`;function Xp(i,t,e){let n=Vt("#hud"),s=Vt("#h"),r=s.getContext("2d"),a=1,o=1,c=1,l,h,u=null,f={touche:[],pops:[],degats:[],aim:null,som:0},m=()=>{c=Math.min(devicePixelRatio||1,2),a=innerWidth,o=innerHeight,s.width=a*c,s.height=o*c,s.style.width=a+"px",s.style.height=o+"px"};addEventListener("resize",()=>{m(),setTimeout(m,260)}),m();let v=()=>{let S=document.createElement("canvas");S.width=512,S.height=Math.round(512*192/272);let A=S.getContext("2d"),E=A.createImageData(S.width,S.height);for(let d=0;d<S.height;d++)for(let w=0;w<S.width;w++){let z=(w/S.width-.5)*272,p=(d/S.height-.5)*192,I=t.sol_(z,p),R=t.sol_(z+1.2,p-1.2),_=Ge(.5+(R-I)*.28,.1,1),P=I>5?.5:1,O=(d*S.width+w)*4;E.data[O]=(120+60*_)*P,E.data[O+1]=(92+44*_)*P,E.data[O+2]=(66+32*_)*P,E.data[O+3]=235}A.putImageData(E,0,0),A.fillStyle="#2c2a28";for(let d of t.sol){if(d.k===2||d.ey<.5)continue;A.save(),A.translate((d.x/272+.5)*S.width,(d.z/192+.5)*S.height);let w=S.width/272;if(d.k===1)A.beginPath(),A.arc(0,0,d.a*w,0,ts),A.fill();else{let z=d.m;A.transform(z[0],z[6],z[2],z[8],0,0),A.fillRect(-d.a*w,-d.c*w,d.a*2*w,d.c*2*w)}A.restore()}return S};f.carte=()=>u||(u=v());let y=(M,S,A,E,d)=>[A+(M/272+.5)*d,E+(S/192+.5)*d*192/272];f.dessineCarte=(M,S,A,E,d={})=>{let w=l;M.drawImage(f.carte(),S,A,E,E*192/272);for(let z of w.points){let[p,I]=y(z.x,z.z,S,A,E),R=d.r||9;M.fillStyle="#000a",M.beginPath(),M.arc(p,I,R+2,0,ts),M.fill(),M.fillStyle=pi(z.camp,h.camp),M.beginPath(),M.arc(p,I,R,0,ts),M.fill(),M.fillStyle="#15110e",M.font=`800 ${R*1.5}px S`,M.textAlign="center",M.textBaseline="middle",M.fillText(z.id,p,I+R*.1)}if(w.col.etat===1){let[z,p]=y(w.col.x,w.col.z,S,A,E),I=(d.r||9)*.9;M.save(),M.translate(z,p),M.rotate(-w.col.yaw),M.fillStyle=w.col.camp<0?Pu:pi(w.col.camp,h.camp),M.strokeStyle="#000",M.lineWidth=2,M.beginPath(),M.rect(-I*.6,-I,I*1.2,I*2),M.fill(),M.stroke(),M.restore()}for(let z of w.E){if(z.pv<=0)continue;let p=z.camp===h.camp;if(!p&&!(z.repere>w.t)&&!(w.t-z.tir_<1.2&&Math.hypot(z.x-h.x,z.z-h.z)<70))continue;let[I,R]=y(z.x,z.z,S,A,E),_=z===h?5.5:3.2;M.fillStyle=z===h?"#fff":p?Iu:ws,z===h?(M.save(),M.translate(I,R),M.rotate(-z.yaw+Math.PI),M.beginPath(),M.moveTo(0,-_*1.5),M.lineTo(_,_),M.lineTo(0,_*.5),M.lineTo(-_,_),M.fill(),M.restore()):(M.beginPath(),M.arc(I,R,_,0,ts),M.fill())}},f.debut=(M,S)=>{l=M,h=M.E[S],n.hidden=!1,n.innerHTML=`<div class="haut"><div class="cp a"><b></b><i><u></u></i></div><div class="mil"><span id="tps"></span><div class="pts">${M.points.map(A=>`<em data-p="${A.id}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="p" cx="22" cy="22" r="19"/></svg><b>${A.id}</b></em>`).join("")}<em data-p="X" class="x"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="p" cx="22" cy="22" r="19"/></svg>${mi("marcheur")}</em></div></div><div class="cp e"><i><u></u></i><b></b></div></div><div id="feed"></div><div id="ban"></div><div id="pop"></div><div class="vie"><div class="cl"></div><div><p><b></b><small></small></p><i><u></u><s></s></i></div></div><div class="cap"><div data-c="g"></div><div data-c="q"></div><div data-c="f"></div></div><div id="aide"></div>`,f.q={a:n.querySelector(".cp.a"),e:n.querySelector(".cp.e"),tps:Vt("#tps"),P:Object.fromEntries([...n.querySelectorAll("[data-p]")].map(A=>[A.dataset.p,A])),vie:n.querySelector(".vie"),C:Object.fromEntries([...n.querySelectorAll("[data-c]")].map(A=>[A.dataset.c,A])),aide:Vt("#aide")},f.mem={},f.touche=[],f.degats=[]};let x=(M,S,A)=>{f.mem[M]!==S&&(f.mem[M]=S,A(S))};f.banniere=(M,S,A="")=>{let E=Vt("#ban");E.innerHTML=`<div class="${A}"><b>${M}</b>${S?`<span>${S}</span>`:""}</div>`,clearTimeout(f.bt),f.bt=setTimeout(()=>{E.innerHTML=""},3400)},f.pop=(M,S)=>{let A=Vt("#pop");if(!A)return;let E=Js("div",S==="elim"||S==="tete"?"g":"",`<b>+${M}</b> ${Ht("p_"+S)}`);for(A.prepend(E);A.children.length>4;)A.lastChild.remove();setTimeout(()=>E.classList.add("bye"),1700),setTimeout(()=>E.remove(),2050)},f.feed=(M,S,A,E)=>{let d=Vt("#feed");if(!d)return;let w=p=>p?`<b style="color:${p===h?"#fff":pi(p.camp,h.camp)}">${p.nom}</b>`:"",z=Js("div",M===h||S===h?"moi":"",`${w(M)}<i>${mi({carabine:"assaut",gatling:"lourd",eclat:"eclaireur",precision:"tireur",grenade:"gren",roquette:"roquette",canon:"marcheur",moto:"moto",chasse:"chasseur",heros0:"lame",heros1:"pulsion",arc:"pulsion",tourelle:"marcheur",colosse:"marcheur"}[A]||"feu")}</i>${E?"<s>\u25CE</s>":""}${w(S)}`);for(d.prepend(z);d.children.length>5;)d.lastChild.remove();setTimeout(()=>z.remove(),5200)};let g=(M,S,A,E,d)=>{x("i"+S,A+d,()=>{M.innerHTML=`${mi(A)}<svg class="r" viewBox="0 0 44 44"><rect x="3" y="3" width="38" height="38"/></svg>${d?`<kbd>${d}</kbd>`:""}`}),x("r"+S,Math.round(E*60),w=>{M.style.setProperty("--v",w/60),M.classList.toggle("ok",w>=60)})};f.page=(M,S)=>{let A=l,E=f.q,d=h,w=d.camp;if(!E)return;x("ra",A.renforts[w],R=>{E.a.querySelector("b").textContent=R,E.a.querySelector("u").style.width=R/qe.renforts*100+"%",E.a.classList.toggle("bas",R<20)}),x("re",A.renforts[1-w],R=>{E.e.querySelector("b").textContent=R,E.e.querySelector("u").style.width=R/qe.renforts*100+"%"}),x("t",Math.max(0,Math.ceil(qe.duree-A.t)),R=>{E.tps.textContent=`${R/60|0}:${String(R%60).padStart(2,"0")}`});for(let R of[...A.points,{id:"X",camp:A.col.camp,k:A.col.k,qui:A.col.qui,conteste:A.col.cpt[0]&&A.col.cpt[1]}]){let _=E.P[R.id];R.id==="X"&&x("xv",A.col.etat===1,P=>{_.hidden=!P}),x("c"+R.id,R.camp+"|"+R.qui+"|"+!!R.conteste,()=>{_.style.color=pi(R.camp,w),_.style.setProperty("--q",pi(R.camp>=0?R.camp:R.qui,w)),_.classList.toggle("co",!!R.conteste),_.classList.toggle("pl",R.camp>=0)}),x("k"+R.id,Math.round(R.k*40),P=>{_.style.setProperty("--k",P/40)})}let z=d.dans,p=z?z.pv/z.pvM:d.pv/d.pvM;x("pv",Math.round(p*100),R=>{E.vie.querySelector("u").style.width=R+"%",E.vie.classList.toggle("bas",R<35)}),x("pvn",Math.max(0,Math.ceil(z?z.pv:d.pv)),R=>{E.vie.querySelector("b").textContent=R}),x("cl",(z?z.type:d.heros?"heros":d.cls)+d.heros,R=>{E.vie.querySelector(".cl").innerHTML=mi(z?z.type:d.heros?"heros":d.cls),E.vie.querySelector("small").textContent=d.heros?Oi[w].nom:z?"":Ht("t_"+d.cls)}),x("bc",d.boucPv>0?Math.round(d.boucPv/2.6):0,R=>{E.vie.querySelector("s").style.width=R+"%"}),E.C.g.hidden=!!z,z||g(E.C.g,"g",d.heros?w?"saute":"lame":"gren",1-d.cdG/d.cdGM,S.gren);let I=z?1-(z.cd||0)/(z.type==="marcheur"?9:7):1-d.cd/d.cdM;E.C.q.hidden=z&&z.type==="moto",g(E.C.q,"q",z?"roquette":d.heros?w?"pulsion":"ruee":zi[d.cls].cap,Ge(I,0,1),S.cap),E.C.f.hidden=d.heros||!!z,g(E.C.f,"f","heros",d.energie/qe.energie,S.heros),x("viv",d.pv>0,R=>{n.classList.toggle("mort",!R)}),x("aide",f.som,R=>{E.aide.innerHTML=R||""})};let b=(M,S,A,E,d,w,z)=>{r.strokeStyle=w,r.lineWidth=z,r.beginPath(),r.arc(M,S,A,E,d),r.stroke()};return f.dessine=(M,S)=>{if(r.setTransform(c,0,0,c,0,0),r.clearRect(0,0,a,o),!l||n.hidden)return;let A=l,E=h,d=a/2,w=o/2,z=E.pv>0,p=Math.min(a,o)<480,I=i.cam.position;r.lineCap="butt";let R=(_,P,O,C,N,F,k,H)=>{let[X,V,G]=i.projette(_,P,O),W=Math.hypot(_-E.x,O-E.z),j=46,Y=p?54:86,ot={x:_-I.x,z:O-I.z},st=i.cam.matrixWorld.elements,vt=-(ot.x*st[8]+ot.z*st[10]),Ct=!1;if(!G||vt<0||X<j||X>a-j||V<Y||V>o-90){Ct=!0;let ht=ot.x*st[0]+ot.z*st[2],Wt=Math.atan2(ht,vt);X=Ge(d+Math.sin(Wt)*a*.5,j,a-j),V=Math.abs(Wt)>1.57?o-110:Ge(G&&vt>0?V:w-40,Y,o-110)}let dt=(Ct?11:14)*(p?.85:1),zt=Math.hypot(X-d,V-w),Dt=W<9?.25:zt<70?.35:.92;if(r.globalAlpha=Dt,r.save(),r.translate(X,V),r.rotate(Math.PI/4),r.fillStyle="#0c0a08b0",r.fillRect(-dt-2.5,-dt-2.5,dt*2+5,dt*2+5),r.fillStyle=pi(N,E.camp),N<0&&(r.globalAlpha=Dt*.5),r.fillRect(-dt,-dt,dt*2,dt*2),r.globalAlpha=Dt,F<1&&k>=0){r.fillStyle=pi(k,E.camp);let ht=dt*2*F;r.fillRect(-dt,dt-ht,dt*2,ht)}r.restore(),r.fillStyle="#120e0b",r.font=`800 ${dt*1.35}px S`,r.textAlign="center",r.textBaseline="middle",r.fillText(C,X,V+1),Ct||(r.fillStyle="#fff",r.font=`600 ${p?11:13}px S`,r.shadowColor="#000",r.shadowBlur=4,r.fillText(Math.round(W)+" m",X,V+dt*1.42+10),r.shadowBlur=0),r.globalAlpha=1};for(let _ of A.points)R(_.x,_.y+5.4,_.z,_.id,_.camp,_.k,_.camp>=0?_.camp:_.qui);A.col.etat===1&&R(A.col.x,A.col.y+11,A.col.z,"\u03A9",A.col.camp,A.col.k,A.col.camp>=0?A.col.camp:A.col.qui);for(let _ of A.E){if(_===E||_.pv<=0)continue;let P=_.vx_??_.x,O=_.vy_??_.y,C=_.vz_??_.z,N=Math.hypot(P-I.x,C-I.z);if(_.camp===E.camp){if(N>75)continue;let[F,k,H]=i.projette(P,O+(_.dans?_.dans.type==="marcheur"?7.4:2.6:2.25),C);if(!H)continue;let X=Ge(60/N,2.4,5);r.fillStyle=Iu,r.globalAlpha=.85,r.beginPath(),r.moveTo(F-X,k-X),r.lineTo(F+X,k-X),r.lineTo(F,k+X*.7),r.fill(),r.globalAlpha=1}else if(_.repere>A.t){let[F,k,H]=i.projette(P,O+1,C);if(!H)continue;let X=Ge(320/N,7,30);r.strokeStyle=ws,r.lineWidth=2,r.globalAlpha=.9,r.strokeRect(F-X*.5,k-X,X,X*2),r.globalAlpha=1}}if(z){let _=E,P=_.dans,O=Rn[P?P.T.arme:_.arme],C=_.vise>.6,N=_.arme==="precision"&&_.vise>.75&&!P&&!_.heros,F=f.aim?ws:"#fff";if(N){let V=Math.min(a,o)*.4;r.fillStyle="#060505",r.beginPath(),r.rect(0,0,a,o),r.arc(d,w,V,0,ts,!0),r.fill();let G=r.createRadialGradient(d,w,V*.82,d,w,V);G.addColorStop(0,"#0000"),G.addColorStop(1,"#000d"),r.fillStyle=G,r.beginPath(),r.arc(d,w,V,0,ts),r.fill(),r.strokeStyle=f.aim?ws:"#0009",r.lineWidth=1.5,r.beginPath();for(let[W,j]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(d+W*9,w+j*9),r.lineTo(d+W*V,w+j*V);r.stroke(),b(d,w,V,0,ts,"#5fd8ff55",2),r.fillStyle=ws,r.fillRect(d-1.5,w-1.5,3,3)}else if(_.heros&&!_.camp)r.fillStyle=F,r.beginPath(),r.arc(d,w,2.6,0,ts),r.fill(),b(d,w,13,-.6,.6,F,2),b(d,w,13,Math.PI-.6,Math.PI+.6,F,2);else{let V=Math.hypot(_.vx,_.vz),G=(C?O.dispV:O.disp)*(1+(V>1&&!P?.35:0)+(_.au||P?0:.8))+_.recul*.35,W=Math.tan(G)/Math.tan(i.cam.fov*Math.PI/360)*o/2,j=Math.max(4,W);if(r.shadowColor="#000b",r.shadowBlur=3,r.strokeStyle=F,r.lineWidth=2,r.beginPath(),O.n)b(d,w,Math.max(12,j),0,ts,F,1.6);else for(let[Y,ot]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(d+Y*j,w+ot*j),r.lineTo(d+Y*(j+8),w+ot*(j+8));r.stroke(),r.fillStyle=F,r.fillRect(d-1,w-1,2,2),r.shadowBlur=0}if(_.chaud>.02&&!(_.heros&&!_.camp)){let V=N?Math.min(a,o)*.4-10:34,G=.62,W=-.62,j=_.surch>0;if(b(d,w,V,W,G,"#0007",6),j&&_.surchM){let Y=1-_.surch/_.surchM;b(d,w,V,G+(W-G)*.56,G+(W-G)*.38,"#ffe08a",6);let ot=G+(W-G)*Y;b(d,w,V,ot-.03,ot+.03,"#fff",9)}else b(d,w,V,G+(W-G)*_.chaud,G,_.chaud>.75?"#ff6a3c":"#ffd9a0",4)}f.touche=f.touche.filter(V=>(V.t+=M)<.28);for(let V of f.touche){let G=1-V.t/.28,W=7+V.t*22+(V.m?5:0),j=W+(V.m?13:9);r.globalAlpha=G,r.strokeStyle=V.m?ws:V.tete?Pu:"#fff",r.lineWidth=V.m?3.4:2.4,r.beginPath();for(let[Y,ot]of[[1,1],[-1,1],[1,-1],[-1,-1]])r.moveTo(d+Y*W,w+ot*W),r.lineTo(d+Y*j,w+ot*j);r.stroke(),r.globalAlpha=1}f.degats=f.degats.filter(V=>(V.t+=M)<1.1);for(let V of f.degats){let G=Math.atan2(V.x-E.x,V.z-E.z),W=Es(f.yaw,G),j=-W-Math.PI/2,Y=Math.min(a,o)*.2;r.globalAlpha=Math.min(1,(1.1-V.t)*1.6)*.85,b(d,w,Y,j-.24,j+.24,ws,7),r.globalAlpha=1}let k=P?P.pv/P.pvM:_.pv/_.pvM,H=Ge((.42-k)*1.1,0,.42)+Ge(.35-(A.t-_.touche),0,.3)*.7;if(H>.02){let V=r.createRadialGradient(d,w,Math.min(a,o)*.38,d,w,Math.hypot(a,o)*.56);V.addColorStop(0,"#50060200"),V.addColorStop(1,`rgba(80,6,2,${Ge(H*1.5,0,.75)})`),r.fillStyle=V,r.fillRect(0,0,a,o)}let X=A.points.find(V=>Math.hypot(V.x-E.x,V.z-E.z)<V.r&&Math.abs(E.y-V.y)<7)||(E.surC?{id:"\u03A9",camp:A.col.camp,k:A.col.k,qui:A.col.qui,conteste:A.col.cpt[0]&&A.col.cpt[1]}:null);if(X&&(X.camp!==E.camp||X.k<1)){let V=Math.min(230,a*.4),G=o*.7,W=X.camp>=0?X.camp:X.qui;r.fillStyle="#0c0a08a0",r.fillRect(d-V/2-3,G-3,V+6,14),r.fillStyle="#ffffff22",r.fillRect(d-V/2,G,V,8),r.fillStyle=pi(W,E.camp),r.fillRect(d-V/2,G,V*X.k,8),r.fillStyle=X.conteste?Pu:"#fff",r.font="800 18px S",r.textAlign="center",r.textBaseline="alphabetic",r.fillText(X.id,d,G-9)}}if(z){let _=p?128:Ge(a*.17,170,250),P=p||$e?12:18,O=p||$e?12:18;r.save(),r.globalAlpha=.88,r.beginPath();let C=_*192/272;r.rect(P,O,_,C),r.clip(),f.dessineCarte(r,P,O,_,{r:p?6:8}),r.restore(),r.strokeStyle="#ffffff38",r.lineWidth=1,r.strokeRect(P+.5,O+.5,_,C)}},f.cache=()=>{n.hidden=!0,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height)},f}var Qt=Ru(),kt={tac:$e,pris:!1,libre:!1,zoom:1,actif:!1,mur:0},gi=new Set,Lu=null,Ka=null,Du={};try{navigator.keyboard?.getLayoutMap?.().then(i=>i.forEach((t,e)=>{Du[e]=t.toUpperCase()}))}catch{}var Pn=i=>{if(kt.tac)return"";let t=i.replace("Key","");return Du[i]?Du[i]:nl()==="fr"&&{Q:"A",W:"Z",A:"Q",Z:"W"}[t]||t},Kp=()=>42e-5*(2+(Ft.sen||5)*1.05)*kt.zoom;function Al(i,t){Qt.yaw-=i*Kp(),Qt.pitch=Ge(Qt.pitch-t*Kp(),-1.35,1.35),Qt.yaw>Math.PI&&(Qt.yaw-=Math.PI*2),Qt.yaw<-Math.PI&&(Qt.yaw+=Math.PI*2)}function As(){gi.clear();for(let i of["tir","vise","saut","sprint","gren","cap","util","heros","frais"])Qt[i]=!1;Qt.mx=Qt.mz=0,kt.viseT=!1,kt.tirT=0}var Ts=()=>{if(kt.tac||kt.libre)return Promise.resolve();let i=Vt("#c");kt.essai=Date.now();try{let t=i.requestPointerLock?.({unadjustedMovement:!0});if(t&&t.catch)return t.catch(()=>{try{return i.requestPointerLock()?.catch?.(()=>{kt.libre=!0})}catch{kt.libre=!0}})}catch{kt.libre=!0}return Promise.resolve()},Tl=()=>{kt.voulu=!0,document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>{kt.voulu=!1},200)};function Yp(i){Lu=i.perdu,Ka=i.tab,document.addEventListener("pointerlockchange",()=>{let n=!!document.pointerLockElement;kt.pris=n,n?kt.libre=!1:kt.voulu||(As(),Lu&&Lu())}),document.addEventListener("pointerlockerror",()=>{kt.pris||(kt.libre=!0)}),addEventListener("mousemove",n=>{if(!kt.actif||!(kt.pris||kt.libre))return;let s=n.movementX||0,r=n.movementY||0;Math.abs(s)>260||Math.abs(r)>260||(Al(s,r),kt.libre&&(kt.mur=n.clientX<26?-1:n.clientX>innerWidth-26?1:0))}),addEventListener("mousedown",n=>{if(!(kt.tac||!kt.actif||n.target.closest?.("button,#sheet,#dep,#home,#res"))){if(Hn(),!kt.pris){if(!kt.libre){Ts();return}(kt.nb=(kt.nb||0)+1)<9&&(kt.libre=!1,Ts(),kt.libre=!0)}n.button===0&&(Qt.tir=!0),n.button===2&&(Qt.vise=!0)}}),addEventListener("mouseup",n=>{kt.tac||(n.button===0&&(Qt.tir=!1),n.button===2&&(Qt.vise=!1))}),addEventListener("contextmenu",n=>n.preventDefault());let t={Space:"saut",ShiftLeft:"sprint",ShiftRight:"sprint",KeyG:"gren",KeyQ:"cap",KeyE:"util",KeyF:"heros",KeyR:"frais"},e=()=>{Qt.mz=(gi.has("KeyW")||gi.has("ArrowUp")?1:0)-(gi.has("KeyS")||gi.has("ArrowDown")?1:0),Qt.mx=(gi.has("KeyD")||gi.has("ArrowRight")?1:0)-(gi.has("KeyA")||gi.has("ArrowLeft")?1:0)};addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(n.code==="Tab"&&Ka&&Ka(!0),kt.actif&&(gi.add(n.code),e(),t[n.code]&&(Qt[t[n.code]]=!0))))}),addEventListener("keyup",n=>{n.code==="Tab"&&Ka&&Ka(!1),gi.delete(n.code),e(),t[n.code]&&(Qt[t[n.code]]=!1)}),addEventListener("blur",As),$e&&e_(i)}var He={},xn=fp(),cr=-1,Sl=0,El=0;function e_(){document.body.classList.add("tch");let i=Vt("#tac"),t=[["tir","feu",78],["vise","vise",54],["saut","saut",58],["gren","gren",52],["cap","roquette",58],["heros","heros",54],["util","entre",58],["frais","froid",46]];i.innerHTML=t.map(([s,r,a])=>`<button data-b="${s}" style="--d:${a}px">${mi(r)}<u></u></button>`).join(""),t.forEach(([s])=>{He[s]=i.querySelector(`[data-b=${s}]`)}),jp(),addEventListener("resize",()=>setTimeout(jp,280));let e={};i.addEventListener("touchstart",s=>{s.preventDefault(),Hn();for(let r of s.changedTouches){let a=r.target.closest("button"),o=a?.dataset.b;o?(e[r.identifier]=o,o==="vise"?(kt.viseT=!kt.viseT,Qt.vise=kt.viseT,a.classList.toggle("on",kt.viseT)):o==="tir"?(kt.tirT=1,Qt.tir=!0,a.classList.add("on"),cr=r.identifier,Sl=r.clientX,El=r.clientY):(Qt[o]=!0,a.classList.add("on"))):r.clientX<innerWidth*.42&&!xn.on?(xn.on=!0,xn.id=r.identifier,xn.bx=r.clientX,xn.by=r.clientY,mu(xn,r.clientX,r.clientY)):cr<0&&(cr=r.identifier,Sl=r.clientX,El=r.clientY)}wl()},{passive:!1}),i.addEventListener("touchmove",s=>{s.preventDefault();for(let r of s.changedTouches)if(r.identifier===xn.id)mu(xn,r.clientX,r.clientY);else if(r.identifier===cr){let a=r.clientX-Sl,o=r.clientY-El;Sl=r.clientX,El=r.clientY;let c=Math.hypot(a,o),l=5.2*(1+Math.min(1.1,c*.045));Al(a*l,o*l*.85)}wl()},{passive:!1});let n=s=>{for(let r of s.changedTouches){let a=e[r.identifier];a&&(delete e[r.identifier],a==="tir"?(kt.tirT=0,Qt.tir=!1):a!=="vise"&&(Qt[a]=!1),a!=="vise"&&He[a].classList.remove("on")),r.identifier===xn.id&&gu(xn),r.identifier===cr&&(cr=-1)}wl()};i.addEventListener("touchend",n),i.addEventListener("touchcancel",n)}function wl(){dp(Vt("#joy"),xn),Qt.mx=xn.x,Qt.mz=-xn.z,Qt.sprint=xn.on&&-xn.z>.86}function jp(){let i=innerWidth,t=innerHeight,e=i<t,n=Math.min(1,Math.max(.78,t/400)),s=e?{tir:[92,200],vise:[176,168],saut:[40,268],gren:[186,240],cap:[118,288],heros:[40,344],util:[176,340],frais:[40,130]}:{tir:[104,108],vise:[196,74],saut:[36,62],gren:[200,144],cap:[128,196],heros:[36,212],util:[208,214],frais:[40,140]};for(let r in s)He[r]&&(He[r].style.right=s[r][0]*n-20+"px",He[r].style.bottom=s[r][1]*n-32+"px",He[r].style.transform=`scale(${n})`)}function Jp(i,t,e){if(!kt.tac||!He.tir)return;let n=i.dans,s=(c,l)=>{He[c].hidden===l&&(He[c].hidden=!l)},r=(c,l)=>He[c].style.setProperty("--v",Math.max(0,Math.min(1,l)).toFixed(2));s("saut",!n),s("gren",!n),s("vise",!n&&!(i.heros&&i.camp)),s("cap",!n||n.type!=="moto"),s("util",!!n||!!t),s("heros",!n&&!i.heros&&i.energie>=1500),s("frais",!n&&!i.heros&&i.chaud>.45),r("gren",1-i.cdG/i.cdGM),r("cap",n?1-(n.cd||0)/8:1-i.cd/i.cdM),He.util.classList.toggle("pr",!n&&!!t),He.heros.classList.add("pr");let a=n?"roquette":i.heros?i.camp?"pulsion":"ruee":{assaut:"roquette",lourd:"bouclier",eclaireur:"propulseur",tireur:"balise"}[i.cls];He.cap.dataset.i!==a&&(He.cap.dataset.i=a,He.cap.firstElementChild.outerHTML=mi(a));let o=n?"sort":"entre";He.util.dataset.i!==o&&(He.util.dataset.i=o,He.util.firstElementChild.outerHTML=mi(o)),He.vise.classList.toggle("on",!!Qt.vise)}var Rl=()=>{gu(xn),cr=-1,wl();for(let i in He)He[i].classList.remove("on")};var Zp=["tir_carabine","tir_gatling","tir_eclat","tir_precision","tir_moto","tir_chasse","tir_canon","tir_tourelle","tir_arc","imp_sable","imp_metal","touche","tete","elim","mal","expl","expl_moy","expl_gros","pas_s1","pas_m1","pas_s2","pas_m2","pas_s3","pas_m3","saut","pose","lance","rebond","mort_h","mort_m","roquette","bouclier","bouc_t","bouc_fin","propulseur","balise","surch","frais","frais_ok","frais_non","devie","lame","lame_t","ruee","pulsion","pas_geant","corne","pas_engin","monte","vent","m_moto","m_chasse","colosse","depart","prise","perdu","heros_pret","heros","victoire","defaite","rang","click"],$p={bataille:{len:34.28571,pad:.05},menu:{len:26.66667,pad:.05}},Qp={tir_carabine:.42,tir_gatling:.34,tir_eclat:.62,tir_precision:.75,tir_moto:.4,tir_chasse:.38,tir_canon:.72,tir_tourelle:.6,tir_arc:.4,imp_sable:.45,imp_metal:.38,touche:.55,tete:.6,elim:.6,mal:.6,expl:.85,expl_moy:.7,expl_gros:1,pas_s1:.5,pas_m1:.45,pas_s2:.5,pas_m2:.45,pas_s3:.5,pas_m3:.45,saut:.4,pose:.55,lance:.4,rebond:.4,mort_h:.45,mort_m:.5,roquette:.6,bouclier:.55,bouc_t:.4,bouc_fin:.5,propulseur:.65,balise:.5,surch:.5,frais:.35,frais_ok:.5,frais_non:.4,devie:.45,lame:.55,lame_t:.7,ruee:.7,pulsion:.8,pas_geant:1,corne:.75,pas_engin:.55,monte:.5,vent:.5,m_moto:.5,m_chasse:.55,colosse:.8,depart:.8,prise:.55,perdu:.5,heros_pret:.55,heros:.8,victoire:.9,defaite:.8,rang:.6,click:.35};var ye,wn,ku,im,Rs,an,Fe,se,ft,Se="menu",lr=0,ja=0,Bu=0,Ya=1,Cl=0,Nu=0,zu=0,Ja=null,es=null;var n_=["Vega","Kestrel","Orson","Maro","Tycho","Ines","Rook","Halden","Sorel","Juno","Brask","Lior"],i_=["K-17","KX-04","V-9","K-31","RZ-2","K-88","X-12","KV-6","T-40","K-05","ZN-7","K-63"],$r=i=>900+350*(i-1),Gu=()=>window.__BASE||"./",tm=async i=>{if(window.DecompressionStream)try{return await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{}return Jd(new Uint8Array(i)).buffer},s_=i=>{let t=new Uint8Array(i),e=t.length/2,n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=(t[s]|t[s+e]<<8)+(s%512?n[s-1]:0);return n},Ou=async(i,t)=>{let e=window.__BIN&&window.__BIN[i];if(e){let r=atob(e),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return tm(a.buffer)}let n=await fetch(Gu()+i+".bin"+(window.__V?"?"+__V:""));if(!n.ok)throw new Error(i);let s=await n.arrayBuffer();return t&&t(),tm(s)},r_=i=>window.__BIN&&window.__BIN[i]?"data:image/webp;base64,"+window.__BIN[i]:Gu()+i+".webp",Jr=()=>new Promise(i=>setTimeout(i,0));async function a_(i){let t=0,e=(u=1)=>{t+=u,i(Math.min(1,t/26))};ye=Ep(Vt("#c"),{niveau:Ft.gfx>=0?Ft.gfx:$e?2:1});let n=lu(u=>{e(0)}).catch(()=>{}),[s,r,a]=await Promise.all([Ou("carte",()=>e(3)),Ou("persos",()=>e(3)),Ou("sol",()=>e(1)),ye.textures(Gu(),()=>e(1)),document.fonts.load("800 20px S"),document.fonts.load("600 20px S")]);await Sp;let o=Mu(s),c=Mu(r);await Jr(),wn=new hl(s_(a),o.at("solides",0,Float32Array,o.H.solides.n*12)),ye.carte(o),ye.ombreFixe(),e(2),await Jr();for(let u in c.H)ye.modele(u,c,u,/^(moto|marcheur|chasseur|colosse)/.test(u)?6:20);ye.fondus(c),ye.cuitCiel(),e(1),Rs=Dp(ye),await Rs.charge(r_("feu")),e(1),await Jr(),ku=new Ga(wn),e(2),await Jr();let l=new Ga(wn,{r:2.1,h:4,sol:1,pente:.8});e(1),await Jr(),an=qp(ye,Rs,$s,wn),Fe=Xp(ye,wn,an);let h=new qa(wn,ku,{depart:1});im=Pp(h,l),e(3),await Jr(),await n}function Qr(i){wn.mob=[];let t=Ft.parties||0,e=Ft.suite||0,n=i?t<1?0:t%2:0;se=new qa(wn,ku,{graine:Math.random()*1e9|0,depart:1,facile:i?Ge(1-t*.16-e*.08,0,1):0,doux:i?Ge(.5+t*.06+e*.05,.5,.95):1}),se.F=im,se.hum=i?n:-1;let s=n_.slice().sort(()=>Math.random()-.5),r=i_.slice().sort(()=>Math.random()-.5);se.E.forEach(a=>{a.nom=(a.camp?r:s)[a.k]}),ft=se.E[n*qe.equipe],i&&(ft.bot=!1,ft.nom=Ht("you"),ft.cls=ft.clsV=Ft.cls||"assaut",ft.ouPt=null,se.apparait(ft,!0),Qt.yaw=ft.yaw,Qt.pitch=0),se.ev.length=0,an.debut(se,ft.id),lr=0,Cl=0,Ya=1,Ja=null}function Hu(){Se="menu",kt.actif=!1,Fe.cache(),Vt("#tac").hidden=!0,Vt("#joy").className="joy",Vt("#dep").hidden=Vt("#res").hidden=Vt("#clic").hidden=!0,(!se||se.fini||ft&&!ft.bot)&&Qr(!1),an.mode="menu",Zs("menu"),am()}var sm=(i,t)=>`<div class="cls">${fl.map((e,n)=>`<button data-k="${e}" class="${e===i?"cur":""}">${mi(e)}<b>${Ht("t_"+e)}</b><small>${Ht("d_"+e)}</small></button>`).join("")}</div>`,rm=(i,t)=>i.querySelectorAll(".cls button").forEach(e=>e.onclick=()=>{Ae("click"),Ft.cls=e.dataset.k,Li(),i.querySelectorAll(".cls button").forEach(n=>n.classList.toggle("cur",n===e)),t&&t(e.dataset.k)});function am(){let i=Vt("#home");i.hidden=!1;let t=Ft.lvl||1;i.innerHTML=`<div class="hd"><div class="logo"><b>COLOSSUS</b><i>FRONT</i></div><button class="ib" id="reg" aria-label="${Ht("ctl")}">${_s("ctl")}</button></div><div class="bas_"><div class="rg"><b>${Ht("rank",{n:t})}</b><i><u style="width:${(Ft.xp||0)/$r(t)*100}%"></u></i></div>${sm(Ft.cls||"assaut")}<button class="go" id="jouer">${_s("play")}${Ht("play")}</button></div>`,rm(i),Vt("#jouer").onclick=()=>{Hn(),Ae("click"),Vu()},Vt("#reg").onclick=()=>{Hn(),Ae("click"),o_()}}function Vu(){Vt("#home").hidden=!0,Vt("#res").hidden=!0,Qr(!0),Fe.debut(se,ft.id),Se="jeu",an.mode="jeu",As(),kt.actif=!0,Vt("#tac").hidden=!$e,Zs("bataille"),xs.start(),Fa("game_start",{n:Ft.parties||0,cls:ft.cls,q:ye.l}),es=(Ft.parties||0)<1?{k:0,t:0}:null,Ts(),Fe.banniere(ft.camp?"KHARR":"MERIDIAN",Ht("h_go"),"ami"),Ae("depart",.8)}var om=()=>`<p class="lb">${Ht("sens")}</p><div id="sens"></div><p class="lb">${Ht("gfx")}</p><div class="seg" id="gfx">${[["gA",-1],["gH",0],["gM",2],["gL",3]].map(([i,t])=>`<button data-v="${t}" class="${(Ft.gfx??-1)===t?"cur":""}">${Ht(i)}</button>`).join("")}</div>${$e?`<div class="seg"><button id="aut" class="${Ft.auto?"cur":""}">${Ht("auto")}</button></div>`:""}`,cm=i=>{let t=i.querySelector("#sens");t&&!$e?rl(t):t&&(t.previousElementSibling.remove(),t.remove()),i.querySelectorAll("#gfx button").forEach(n=>n.onclick=()=>{Ae("click"),Ft.gfx=+n.dataset.v,Li(),i.querySelectorAll("#gfx button").forEach(s=>s.classList.toggle("cur",s===n)),Ft.gfx>=0&&ye.niveau(Ft.gfx)});let e=i.querySelector("#aut");e&&(e.onclick=()=>{Ft.auto=Ft.auto?0:1,Li(),e.classList.toggle("cur",!!Ft.auto),Ae("click")})},o_=()=>xu({extra:om(),wire:cm,close:()=>{Se==="menu"&&am()}});function em(){Se!=="jeu"&&Se!=="mort"||Xr()||sl()||(As(),Rl(),kt.actif=!1,Tl(),Vt("#clic").hidden=!0,vu({info:"",extra:om(),wire:cm,quit:()=>{xs.stop(!1),Fa("game_quit",{t:Math.round(se.t)}),Qr(!1),Hu()},resume:()=>{kt.actif=Se==="jeu",Se==="jeu"&&Ts()}}))}function c_(i){Se="mort",kt.actif=!1,As(),Rl(),Vt("#tac").hidden=!0;let t=i.src>=0&&i.src!==ft.id?se.E[i.src]:null;an.mortEv=t,setTimeout(()=>{Se==="mort"&&!se.fini&&(Tl(),l_(t))},900)}function l_(i){let t=Vt("#dep");t.hidden=!1,Vt("#ban").innerHTML="";let e=()=>[["base",Ht("base")],...se.points.filter(a=>a.camp===ft.camp&&a.k>.98).map(a=>[a.id,a.id])];t.innerHTML=`<h2>${Ht("out")}${i?`<small>${Ht("by",{x:i.nom})}</small>`:""}</h2><div class="bs"><div class="ou"></div>${sm(ft.clsV||ft.cls)}<button class="go" id="go"></button></div>`;let n=t.querySelector(".ou"),s="",r=()=>{if(t.hidden||Se!=="mort")return;let a=e(),o=["moto","marcheur","chasseur"].map(h=>["!"+h,!!se.eng.libre(ft.camp,h)]),c=a.map(h=>h[0]).join()+o.join()+ft.ouPt;c!==s&&(s=c,ft.ouPt&&!a.some(h=>h[0]===ft.ouPt)&&!o.some(h=>h[1]&&h[0]===ft.ouPt)&&(ft.ouPt=null),n.innerHTML=`<span>${Ht("where")}</span><button data-o="" class="${ft.ouPt?"":"cur"}">${Ht("gA")}</button>`+a.map(([h,u])=>`<button data-o="${h}" class="${ft.ouPt===h?"cur":""}">${u}</button>`).join("")+"<em></em>"+o.map(([h,u])=>`<button class="eg ${ft.ouPt===h?"cur":""}" data-o="${h}" ${u?"":"disabled"}>${mi(h.slice(1))}<small>${Ht("v_"+h.slice(1))}</small></button>`).join(""),n.querySelectorAll("button").forEach(h=>h.onclick=()=>{Ae("click"),ft.ouPt=h.dataset.o||null,s="",r()}));let l=Math.max(0,Math.ceil(ft.renait-1.5-se.t));Vt("#go").innerHTML=Ht("deploy")+(l?` <u>${l}</u>`:""),!(ft.pret&&!l)&&(t.raf=setTimeout(r,150))};rm(t,a=>{ft.clsV=a}),Vt("#go").onclick=()=>lm(),r()}function lm(){Se!=="mort"||ft.pret||(Hn(),Ae("click"),ft.pret=!0,Ts())}function h_(){Vt("#dep").hidden=!0,clearTimeout(Vt("#dep").raf),Se="jeu",As(),kt.actif=!0,Qt.yaw=ft.yaw,Qt.pitch=0,Vt("#tac").hidden=!$e,!kt.pris&&!kt.tac&&!kt.libre&&Ts()}function u_(i){let t=i.camp===ft.camp;Ya=.22,Cl=0,kt.actif=!1,As(),Rl(),Vt("#tac").hidden=Vt("#dep").hidden=!0,Fe.banniere(Ht(t?"win":"lose"),"",t?"ami":"enn"),Zs(null),Ae(t?"victoire":"defaite",1),Se="fin",an.fin={v:t},xs.stop(t),t&&xs.happy()}function f_(){let{v:i}=an.fin;Tl(),Fe.cache(),Ft.parties=(Ft.parties||0)+1,Ft.suite=i?(Ft.suite||0)+1:0;let t=ft.pts+(i?500:200),e=Ft.lvl||1,n=(Ft.xp||0)/$r(e);Ft.lvl=e,Ft.xp=(Ft.xp||0)+t;let s=0;for(;Ft.xp>=$r(Ft.lvl);)Ft.xp-=$r(Ft.lvl),Ft.lvl++,s++;Ft.best=Math.max(Ft.best||0,ft.elim),Li(),Fa("game_end",{win:i,elim:ft.elim,deaths:ft.morts,pts:ft.pts,t:Math.round(se.t),n:Ft.parties,q:ye.l});let r=Vt("#res"),a=[0,1].map(c=>se.E.filter(l=>l.camp===c).sort((l,h)=>h.pts-l.pts));r.className=i?"v":"d",r.hidden=!1,r.innerHTML=`<h1>${Ht(i?"win":"lose")}</h1><div class="st"><div><b>${ft.elim}</b>${Ht("elims")}</div><div><b>${ft.morts}</b>${Ht("deaths")}</div><div><b>${ft.prises}</b>${Ht("caps")}</div><div><b>${iu(ft.pts)}</b>${Ht("score")}</div></div><div class="xp_"><span>${Ht("rank",{n:e})} \xB7 +${iu(t)} XP</span><i><u style="width:${n*100}%"></u></i></div><div class="tb">${a.map((c,l)=>`<section>${c.map(h=>`<div class="${h===ft?"moi":""}"><b style="color:${pi(l,ft.camp)}">${h.nom}</b><span>${h.elim}</span><span>${h.morts}</span><span>${h.pts}</span></div>`).join("")}</section>`).join("")}</div><div class="bt"><button class="go" id="enc">${_s("play")}${Ht("again")}</button><button class="ib" id="acc" aria-label="${Ht("home")}">${_s("home")}</button></div>`,setTimeout(()=>{let c=r.querySelector(".xp_ u");c&&(c.style.width=s?"100%":Ft.xp/$r(Ft.lvl)*100+"%",s&&setTimeout(()=>{c.isConnected&&(Ae("rang",.8),r.querySelector(".xp_ span").textContent=Ht("rank",{n:Ft.lvl}),c.style.transition="none",c.style.width=0,c.offsetWidth,c.style.transition="",c.style.width=Ft.xp/$r(Ft.lvl)*100+"%")},1500))},80);let o=async c=>{nu("#res button").forEach(l=>{l.disabled=!0}),await vs.between(Ft.parties),c()};Vt("#enc").onclick=()=>{Hn(),Ae("click"),o(Vu)},Vt("#acc").onclick=()=>{Ae("click"),o(()=>{Qr(!1),Hu()})},Se="bilan"}function d_(i){if(an.evenement(i),Se==="menu"||!ft||ft.bot)return;let t=ft.id,e=n=>se.E[n];switch(i.k){case"touche":if(i.src===t&&i.e!==t&&(i.e<0||e(i.e).camp!==ft.camp))Fe.touche.push({t:0,m:i.mort,tete:i.tete}),Ae(i.mort?"elim":i.tete?"tete":"touche",i.mort?.8:.5,1,.02);else if(i.e===t){let n=e(i.src);n&&n!==ft&&Fe.degats.push({t:0,x:n.x,z:n.z}),an.secousse(Ge(i.d/60,.08,.5)),Ae("mal",Ge(i.d/40,.25,.8))}break;case"pts":i.e===t&&(Fe.pop(i.n,i.r),ft.energie>=qe.energie&&!ft.annonce&&(ft.annonce=!0,Fe.banniere(Ht("hero"),`<kbd>${Pn("KeyF")}</kbd> ${Oi[ft.camp].nom}`,"or"),Ae("heros_pret",.8)));break;case"mort":{let n=i.src>=0?e(i.src):null;Fe.feed(n&&n.id!==i.e?n:null,e(i.e),i.arme,i.tete),i.e===t&&c_(i);break}case"heros":i.e===t&&(ft.annonce=!1,Fe.banniere(Oi[ft.camp].nom,"","or"));break;case"occupe":i.e===t&&up(Ht("heroB"));break;case"nait":i.e===t&&h_();break;case"prise":{let n=i.camp===ft.camp,s=i.p==="X"?Ht("coloN"):i.p;Fe.banniere(Ht("took",{x:s}),"",n?"ami":"enn"),Ae(n?"prise":"perdu",.8);break}case"neutre":i.camp!==ft.camp&&(Fe.banniere(Ht("lost",{x:i.p}),"","enn"),Ae("perdu",.7));break;case"colosse":Fe.banniere(Ht("colo"),Ht("coloS"),"or");break;case"frais":i.e===t&&Ae(i.ok?"frais_ok":"frais_non",.7);break;case"bouc":i.e===t&&an.secousse(.1);break;case"pasGeant":break;case"fin":u_(i);break;case"monte":i.e===t&&(Qt.yaw=ft.i.yaw,Qt.pitch=0);break}}var en={},Gi={};function p_(i){if(Se!=="jeu"||ft.pv<=0){Fe.aim=null;return}let t=ft.dans,e=ft.yaw;ft.yaw=Qt.yaw,t?(en.x=t.x,en.y=t.y+{moto:1.9,marcheur:6.2,chasseur:1.6}[t.type],en.z=t.z):se.oeil(ft,en),ft.yaw=e,se.dir(Qt.yaw,Qt.pitch,Gi);let n=wn.rayon(en.x,en.y,en.z,Gi.x,Gi.y,Gi.z,160),s=n?n.t:160,r=null;for(let l of se.E){if(l.camp===ft.camp||l.pv<=0||l.dans)continue;let h=se.corps(l,en.x,en.y,en.z,Gi.x,Gi.y,Gi.z,s,.05);h>=0&&(s=h,r=l)}let a=se.eng.rayon({x:en.x,y:en.y,z:en.z,dx:Gi.x,dy:Gi.y,dz:Gi.z,camp:ft.camp},s);if(a&&(r=a.e),Fe.aim=r,kt.zoom=1/(1+(Rn[ft.arme].zoom-1)*ft.vise*(ft.heros?0:.85))*(kt.tac&&r?.55:1),!kt.tac)return;if(Ft.auto&&!t&&!(ft.heros&&!ft.camp)){let l={eclat:17,gatling:48,carabine:75,precision:150,arc:24}[ft.arme];Qt.tir=!!kt.tirT||!!(r&&s<l&&ft.surch<=0)}if(Qt.sprint&&!Qt.tir)return;let o=null,c=.16;for(let l of se.E){if(l.camp===ft.camp||l.pv<=0)continue;let h=l.x-en.x,u=l.y+(l.dans?2:1.15)-en.y,f=l.z-en.z,m=Math.hypot(h,u,f);if(m>70||m<1.5)continue;let v=Es(Qt.yaw,Math.atan2(h,f)),y=Math.atan2(u,Math.hypot(h,f))-Qt.pitch,x=Math.hypot(v,y);x<c&&wn.voit(en.x,en.y,en.z,l.x,l.y+1.2,l.z)&&(c=x,o=[v,y,x])}if(o&&o[2]>.006){let l=Math.min(1,i*(Qt.tir?4.6:2.2));Qt.yaw+=o[0]*l,Qt.pitch+=o[1]*l}}function m_(){if(Se!=="jeu"){Fe.som=0;return}let i=(e,n)=>`<span><kbd>${e}</kbd>${n}</span>`;if(Ja=null,!ft.dans&&!ft.heros){for(let e of se.eng.L)if(e.pv>0&&e.occ===null&&e.camp===ft.camp&&Math.hypot(e.x-ft.x,e.z-ft.z)-(e.type==="marcheur"?1.6:0)<4){Ja=e;break}}let t="";if($e||(Ja?t=i(Pn("KeyE"),Ht("h_enter")):ft.dans&&se.t-(ft.montT||0)<6?t=i(Pn("KeyE"),Ht("h_exit")):ft.surch<=0&&ft.chaud>.7&&(t=i(Pn("KeyR"),Ht("h_cool")))),es&&!t){es.t+=.2;let e=$e?[`<span class="tg">${Ht("h_move")}</span><span class="td">${Ht("h_look")}</span>`]:[i(`${Pn("KeyW")} ${Pn("KeyA")} ${Pn("KeyS")} ${Pn("KeyD")}`,Ht("h_move"))+i("\u21E7",Ht("h_run"))+i("\u2423",Ht("h_jump")),i("\u25E7",Ht("h_fire"))+i("\u25E8",Ht("h_look")),i(Pn("KeyG"),Ht("h_nade"))+i(Pn("KeyQ"),Ht("h_pow"))];es.t>6.5&&(es.t=0,es.k++),es.k<e.length?t=e[es.k]:es=null}Fe.som=t}var Zr=null,g_=i=>{Zr&&(Zr.remove(),Zr=null),!(!i||Se!=="jeu"&&Se!=="mort")&&(Zr=Js("div","",`<div class="tb">${[0,1].map(t=>`<section>${se.E.filter(e=>e.camp===t).sort((e,n)=>n.pts-e.pts).map(e=>`<div class="${e===ft?"moi":""}"><b style="color:${pi(t,ft.camp)}">${e.nom}</b><span>${e.elim}</span><span>${e.morts}</span><span>${e.pts}</span></div>`).join("")}</section>`).join("")}</div>`),Zr.id="tab",document.body.append(Zr))},nm=[[-30,7,40,10,6,-8,60,3,0,-12],[70,13,20,34,10,34,40,3,-20,8],[-70,4,-8,-40,4,6,-50,3,26,0],[22,3,20,10,5,26,0,6,0,-30]];function x_(i){Nu+=i;let t=11,e=Math.floor(Nu/t)%nm.length,n=Nu%t/t,s=nm[e],r=n,a=ye.cam,o=s[0]+(s[3]-s[0])*r,c=s[2]+(s[5]-s[2])*r,l=s[1]+(s[4]-s[1])*r;if(se.col.etat===1&&e%2){let[h,u]=se.col.monde(26-n*16,40);o=h,c=u,l=4+n*4,a.position.set(o,Math.max(l,wn.sol_(o,c)+1.6),c),a.lookAt(se.col.x,se.col.y-3,se.col.z)}else a.position.set(o,Math.max(l,wn.sol_(o,c)+1.6),c),a.lookAt(s[6]+(s[8]-s[6])*r*.3,s[7],s[9]);a.near=.3,a.fov=innerWidth<innerHeight?72:52,a.updateProjectionMatrix(),an.foc.copy(a.position).add(a.getWorldDirection(new Z).multiplyScalar(18)),a.updateMatrixWorld()}var In={a:[],ok:0,max:0},Uu=[1,.86,.74,.64];function v_(i){if(i<=0||i>.09||Ft.gfx>=0||(In.a.push(i*1e3),In.a.length<50))return;let t=In.a.sort((e,n)=>e-n).slice(4,46).reduce((e,n)=>e+n,0)/42;if(In.a=[],In.saute){In.saute=0;return}if(t>18.4){In.ok=0;let e=Uu.indexOf(ye.ech);if(In.n=(In.n||0)+1,In.n<2)return;In.n=0,In.saute=1,In.bas=ja,ye.q.bl&&e<Uu.length-1?ye.echelle(Uu[e+1]):ye.l<4&&(ye.ech=1,ye.niveau(ye.l+1))}else In.n=0}function hm(i){if(requestAnimationFrame(hm),!se)return;let t=Math.max(0,Math.min(.1,(i-Bu)/1e3||0));Bu=i;let e=Xr()||vs.frozen||document.hidden;np(i,!e,ye.l),e||v_(t),!(e&&(Xr()||(t=0,vs.frozen&&Se!=="menu")))&&um(t)}function um(i){ja+=i,kt.libre&&kt.mur&&kt.actif&&Al(kt.mur*i*900,0),p_(i),ft&&!ft.bot&&ft.pv>0&&Se==="jeu"?Object.assign(ft.i,Qt):ft&&!ft.bot&&Object.assign(ft.i,{mx:0,mz:0,tir:!1,vise:!1,saut:!1,sprint:!1,gren:!1,cap:!1,util:!1,heros:!1}),lr=Math.min(lr+i*Ya,.1);let t=1/60;for(;lr>=t;){lr-=t,an.avant(),se.pas(t),an.apres();let e=se.ev;se.ev=[];for(let n of e)n.k==="monte"&&n.e===ft?.id&&(ft.montT=se.t),d_(n)}Se==="jeu"&&ft.dans&&ft.dans.type==="chasseur"&&Math.abs(Es(Qt.yaw,ft.i.yaw))>.01&&(Math.abs(ft.dans.x)>158||Math.abs(ft.dans.z)>116)&&(Qt.yaw=ft.i.yaw),Se==="menu"?(x_(i),se.fini&&se.apres>3&&Qr(!1)):an.camera(i,lr/t,Qt,ja),Se==="fin"&&(Cl+=i,Cl>4.2&&f_()),an.dessine(i*Ya,lr/t,ja,Se==="jeu"&&!ft.bot?Qt:null),y_(i),Rs.pas(i*Ya,ye.cam),ye.image(ja,an.foc),Se!=="menu"&&Se!=="bilan"&&(Fe.yaw=Math.atan2(-ye.cam.matrixWorld.elements[8],-ye.cam.matrixWorld.elements[10]),Fe.dessine(i,kt),zu-=i,zu<=0&&(zu=.1,Fe.page(kt,{gren:Pn("KeyG"),cap:Pn("KeyQ"),heros:Pn("KeyF")}),m_(),Jp(ft,Ja),Vt("#clic").hidden=!(Se==="jeu"&&!kt.tac&&!kt.pris&&!kt.libre&&!Xr()))),__()}var b_=[[36,5,-17],[-9.5,1.2,-8.5],[100,.5,-28]],Fu=0;function y_(i){if(Fu+=i,Fu<.13)return;Fu=0;let t=ye.cam.position;for(let[e,n,s]of b_)Math.random()<.3*ye.q.p+.1&&Rs.vol({x:e+Math.random(),y:wn.sol_(e,s)+n,z:s,vx:1.3,vz:-.5,vy:2.6,fr:.06,s:.7,gs:.62,l:6.5,f0:14,f1:56,c:[.21,.18,.16],h:Math.random()<.3?.6:.15,al:.42,en:9});if(ye.q.p>.5){let e=Math.random()*6.28,n=6+Math.random()*22,s=t.x+Math.cos(e)*n,r=t.z+Math.sin(e)*n;Rs.vol({x:s,y:wn.sol_(s,r)+.3,z:r,vx:3.4,vz:-1.4,fr:.1,s:1.8,gs:.9,l:3,f0:30,f1:48,c:[.72,.5,.34],h:0,al:.13,en:4}),Rs.lum({x:t.x+Math.cos(e)*n*.5,y:t.y+Math.random()*3-1,z:t.z+Math.sin(e)*n*.5,vx:1.6,vz:-.7,vy:.1,l:3,s:.018,c:[1,.75,.5],i:1.5})}}function __(){Wr("vent",.22);let i=ft&&!ft.bot&&ft.pv>0&&ft.dans,t=i?Math.hypot(i.vx,i.vy,i.vz):0;Wr("m_moto",i&&i.type==="moto"?.5+t*.012:0,.7+t*.026),Wr("m_chasse",i&&i.type==="chasseur"?.7:0,.75+t*.011);let e=1e9;se.col.etat===1&&(e=Math.hypot(se.col.x-ye.cam.position.x,se.col.z-ye.cam.position.z)),Wr("colosse",e<110?.7*(1-e/110):0)}cu({sfx:Zp,music:$p,levels:Qp});ep({key:"colossusfront",defaults:{sfx:1,mus:1,sen:5,gfx:-1,auto:1,cls:"assaut",lvl:1,xp:0,parties:0},audio:$s,setLang:el,load:a_,ready:()=>{Yp({perdu:()=>{Se==="jeu"&&!Xr()&&em()},tab:g_}),xp(em),Vt("#clic").textContent="",Vt("#clic").onclick=()=>{Hn(),Ts()},document.addEventListener("langue",()=>{}),addEventListener("keydown",i=>{if(Se==="mort"&&!Vt("#dep").hidden){(i.code==="Space"||i.code==="Enter")&&lm();let t=+i.key;t>=1&&t<=4&&nu("#dep .cls button")[t-1]?.click()}}),addEventListener("pointerdown",()=>Hn()),Qr(!1),Hu(),Vt("#clic").innerHTML=`<span>${Ht("click")}</span>`,Bu=performance.now(),window.__ARRET||requestAnimationFrame(hm),/[?&]j=1/.test(location.search)&&(window.J={S:ye,W:wn,get sim(){return se},get moi(){return ft},get etat(){return Se},U:an,E:Rs,H:Fe,en:Qt,T:kt,trame:um,lance:Vu,A:$s})}});})();
