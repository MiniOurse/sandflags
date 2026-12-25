(()=>{var zm=Object.defineProperty;var Om=(i,t)=>{for(var e in t)zm(i,e,{get:t[e],enumerable:!0})};var Ff=0,uh=1,kf=2;var Ma=1,Bf=2,Pr=3,Ri=0,Je=1,Cn=2,Xs=0,Ir=1,fh=2,dh=3,ph=4,ms=5;var Ks=100,Gf=101,Hf=102,Vf=103,Wf=104,qf=200,Ci=201,Xf=202,Kf=203,mh=204,Lr=205,jf=206,Yf=207,Jf=208,Zf=209,$f=210,Qf=211,td=212,ed=213,nd=214,Po=0,Io=1,Lo=2,Sr=3,Do=4,No=5,zo=6,Oo=7,gh=0,id=1,sd=2,Zn=0,xh=1,vh=2,bh=3,yh=4,_h=5,Mh=6,Sh=7;var Eh=300,Ji=301,gs=302,Sa=303,Ea=304,Er=1e3,jn=1001,Uo=1002,Le=1003,oc=1004;var wh=1005;var Fe=1006,rd=1007;var Zi=1008;var Sn=1009,Ah=1010,Th=1011,Dr=1012,cc=1013,Bn=1014,Pn=1015,Gn=1016,lc=1017,hc=1018,js=1020,Rh=35902,Ch=35899,Ph=1021,wa=1022,En=1023,Mi=1026,Pi=1027,Ih=1028,uc=1029,xs=1030,fc=1031;var dc=1033,Aa=33776,Ta=33777,Ra=33778,Ca=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,bc=37492,yc=37496,_c=37488,Mc=37489,Pa=37490,Sc=37491,Ec=37808,wc=37809,Ac=37810,Tc=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,zc=37819,Oc=37820,Uc=37821,Fc=36492,kc=36494,Bc=36495,Gc=36283,Hc=36284,Ia=36285,Vc=36286;var oa=2300,Fo=2301,Ro=2302,rh=2303,ah=2400,oh=2401,ch=2402;var ad=3200;var Lh=0,od=1,Hn="",Un="srgb",ks="srgb-linear",ca="linear",we="srgb";var Co=7680;var cd=519,ld=512,hd=513,ud=514,La=515,fd=516,dd=517,Dh=518,Nh=519,pd=35044,Da=35048;var hi="300 es",Yn=2e3,la=2001;function Um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fm.Float16Array=Float16Array);function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=ha("canvas");return i.style.display="block",i}var pf={},wr=null;function zh(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=gd(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=gd(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in pf||(pf[t]=!0,ne(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[Po]:Po,[Lo]:zo,[Do]:Do,[Sr]:No,[Io]:Io,[zo]:Lo,[Oo]:Oo,[No]:Sr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,ko=180/Math.PI;function Na(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Bm(i,t){return(i%t+t)%t}function Ul(i,t,e){return(1-e)*i+e*t}function Wc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gh=class Gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gh.prototype.isVector2=!0;var oe=Gh,Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==m||h!==v){let x=c*f+l*m+h*v+u*y;x<0&&(f=-f,m=-m,v=-v,y=-y,x=-x);let g=1-o;if(x<.9995){let b=Math.acos(x),S=Math.sin(b);g=Math.sin(g*b)/S,o=Math.sin(o*b)/S,c=c*g+f*o,l=l*g+m*o,h=h*g+v*o,u=u*g+y*o}else{c=c*g+f*o,l=l*g+m*o,h=h*g+v*o,u=u*g+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*u+c*m-l*f,t[e+1]=c*v+h*f+l*u-o*m,t[e+2]=l*v+h*m+o*f-c*u,t[e+3]=h*v-o*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u+f*m*v;break;case"YZX":this._x=f*h*u+l*m*v,this._y=l*m*u+f*h*v,this._z=l*h*v-f*m*u,this._w=l*h*u-f*m*v;break;case"XZY":this._x=f*h*u-l*m*v,this._y=l*m*u-f*h*v,this._z=l*h*v+f*m*u,this._w=l*h*u+f*m*v;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var Z=Hh,Fl=new Z,mf=new Ei,Vh=class Vh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],v=n[8],y=s[0],x=s[3],g=s[6],b=s[1],S=s[4],_=s[7],T=s[2],E=s[5],d=s[8];return r[0]=a*y+o*b+c*T,r[3]=a*x+o*S+c*E,r[6]=a*g+o*_+c*d,r[1]=l*y+h*b+u*T,r[4]=l*x+h*S+u*E,r[7]=l*g+h*_+u*d,r[2]=f*y+m*b+v*T,r[5]=f*x+m*S+v*E,r[8]=f*g+m*_+v*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,m=l*r-a*c,v=e*u+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var re=Vh,kl=new re,gf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:we,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var me=Vm();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=ha("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wm=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var qm=0,Gl=new Z,sn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=Fe,a=Zi,o=En,c=Sn,l=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Na(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Eh;sn.DEFAULT_ANISOTROPY=1;var Wh=class Wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],v=c[9],y=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(v+x)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(m+1)/2,T=(g+1)/2,E=(h+f)/4,d=(u+y)/4,w=(v+x)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=d/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-v)*(x-v)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;var Te=Wh,Go=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ac=class ac{constructor(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,m,v,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=m,g[7]=v,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*u,v=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+v*l,e[5]=f-y*l,e[9]=-o*c,e[2]=y-f*l,e[6]=v+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,v=l*h,y=l*u;e[0]=f+y*o,e[4]=v*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=y+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,v=l*h,y=l*u;e[0]=f-y*o,e[4]=-a*u,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,m=a*u,v=o*h,y=o*u;e[0]=c*h,e[4]=v*l-m,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=m*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,v=o*c,y=o*l;e[0]=c*h,e[4]=y-f*u,e[8]=v*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*u+v,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*c,m=a*l,v=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=a*h,e[9]=m*u-v,e[2]=v*u-m,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,Km)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),rs.crossVectors(n,zn),rs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),rs.crossVectors(n,zn)),rs.normalize(),no.crossVectors(zn,rs),s[0]=rs.x,s[4]=no.x,s[8]=zn.x,s[1]=rs.y,s[5]=no.y,s[9]=zn.y,s[2]=rs.z,s[6]=no.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],v=n[2],y=n[6],x=n[10],g=n[14],b=n[3],S=n[7],_=n[11],T=n[15],E=s[0],d=s[4],w=s[8],z=s[12],p=s[1],P=s[5],R=s[9],M=s[13],I=s[2],O=s[6],C=s[10],D=s[14],U=s[3],F=s[7],G=s[11],K=s[15];return r[0]=a*E+o*p+c*I+l*U,r[4]=a*d+o*P+c*O+l*F,r[8]=a*w+o*R+c*C+l*G,r[12]=a*z+o*M+c*D+l*K,r[1]=h*E+u*p+f*I+m*U,r[5]=h*d+u*P+f*O+m*F,r[9]=h*w+u*R+f*C+m*G,r[13]=h*z+u*M+f*D+m*K,r[2]=v*E+y*p+x*I+g*U,r[6]=v*d+y*P+x*O+g*F,r[10]=v*w+y*R+x*C+g*G,r[14]=v*z+y*M+x*D+g*K,r[3]=b*E+S*p+_*I+T*U,r[7]=b*d+S*P+_*O+T*F,r[11]=b*w+S*R+_*C+T*G,r[15]=b*z+S*M+_*D+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],v=t[3],y=t[7],x=t[11],g=t[15],b=c*m-l*f,S=o*m-l*u,_=o*f-c*u,T=a*m-l*h,E=a*f-c*h,d=a*u-o*h;return e*(y*b-x*S+g*_)-n*(v*b-x*T+g*E)+s*(v*S-y*T+g*d)-r*(v*_-y*E+x*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],v=t[12],y=t[13],x=t[14],g=t[15],b=e*o-n*a,S=e*c-s*a,_=e*l-r*a,T=n*c-s*o,E=n*l-r*o,d=s*l-r*c,w=h*y-u*v,z=h*x-f*v,p=h*g-m*v,P=u*x-f*y,R=u*g-m*y,M=f*g-m*x,I=b*M-S*R+_*P+T*p-E*z+d*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(o*M-c*R+l*P)*O,t[1]=(s*R-n*M-r*P)*O,t[2]=(y*d-x*E+g*T)*O,t[3]=(f*E-u*d-m*T)*O,t[4]=(c*p-a*M-l*z)*O,t[5]=(e*M-s*p+r*z)*O,t[6]=(x*_-v*d-g*S)*O,t[7]=(h*d-f*_+m*S)*O,t[8]=(a*R-o*p+l*w)*O,t[9]=(n*p-e*R-r*w)*O,t[10]=(v*E-y*_+g*b)*O,t[11]=(u*_-h*E-m*b)*O,t[12]=(o*z-a*P-c*w)*O,t[13]=(e*P-n*z+s*w)*O,t[14]=(y*S-v*T-x*b)*O,t[15]=(h*T-u*S+f*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,m=r*h,v=r*u,y=a*h,x=a*u,g=o*u,b=c*l,S=c*h,_=c*u,T=n.x,E=n.y,d=n.z;return s[0]=(1-(y+g))*T,s[1]=(m+_)*T,s[2]=(v-S)*T,s[3]=0,s[4]=(m-_)*E,s[5]=(1-(f+g))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(v+S)*d,s[9]=(x-b)*d,s[10]=(1-(f+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let l=1/a,h=1/o,u=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),v,y;if(c)v=r/(a-r),y=a*r/(a-r);else if(o===Yn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===la)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),v,y;if(c)v=1/(a-r),y=a/(a-r);else if(o===Yn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===la)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ac.prototype.isMatrix4=!0;var Ae=ac,hr=new Z,ii=new Ae,Xm=new Z(0,0,0),Km=new Z(1,1,1),rs=new Z,no=new Z,zn=new Z,vf=new Ae,bf=new Ei,ls=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,yf=new Z,ur=new Ei,Vi=new Ae,io=new Z,ia=new Z,Ym=new Z,Jm=new Ei,_f=new Z(1,0,0),Mf=new Z(0,1,0),Sf=new Z(0,0,1),Ef={type:"added"},Zm={type:"removed"},fr={type:"childadded",child:null},Hl={type:"childremoved",child:null},Vl=!0,Wl=!0,wi=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new ls,n=new Ei,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new re}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Vl,this.matrixWorldAutoUpdate=Wl,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(Sf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(Sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ia,io,this.up):Vi.lookAt(io,ia,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Vi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),fr.child=t,this.dispatchEvent(fr),fr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl=t}};wi.DEFAULT_UP=new Z(0,1,0);var ci=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(l,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;l.inputState.pinching&&f>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Bm(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ql(a,r,t+1/3),this.g=ql(a,r,t),this.b=ql(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return me.workingToColorSpace(pn.copy(this),t),Math.round(ge(pn.r*255,0,255))*65536+Math.round(ge(pn.g*255,0,255))*256+Math.round(ge(pn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Un){me.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ns),si.s===0&&(si.h=Ns.h),Ns.s===0&&(Ns.h=si.h);let n=Ul(si.h,Ns.h,e),s=Ul(si.s,Ns.s,e),r=Ul(si.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new be;be.NAMES=bd;var Bs=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new Z,Wi=new Z,Xl=new Z,qi=new Z,dr=new Z,pr=new Z,wf=new Z,Kl=new Z,jl=new Z,Yl=new Z,Jl=new Te,Zl=new Te,$l=new Te,da=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Wi.subVectors(n,e),Xl.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Wi),c=ri.dot(Xl),l=Wi.dot(Wi),h=Wi.dot(Xl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*h)*f,v=(a*h-o*c)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(a,qi.y),c.addScaledVector(o,qi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Jl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Wi.subVectors(t,e),ri.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ri.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),Kl.subVectors(t,n);let c=dr.dot(Kl),l=pr.dot(Kl);if(c<=0&&l<=0)return e.copy(n);jl.subVectors(t,s);let h=dr.dot(jl),u=pr.dot(jl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(dr,a);Yl.subVectors(t,r);let m=dr.dot(Yl),v=pr.dot(Yl);if(v>=0&&m<=v)return e.copy(r);let y=m*l-c*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(pr,o);let x=h*v-m*u;if(x<=0&&u-h>=0&&m-v>=0)return wf.subVectors(r,s),o=(u-h)/(u-h+(m-v)),e.copy(s).addScaledVector(wf,o);let g=1/(x+y+f);return a=y*g,o=f*g,e.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sa),ro.subVectors(this.max,sa),mr.subVectors(t.a,sa),gr.subVectors(t.b,sa),xr.subVectors(t.c,sa),!Ql(Qm,mr,gr,xr,ro)))return!1;as.subVectors(gr,mr),os.subVectors(xr,gr),zs.subVectors(mr,xr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-zs.z,zs.y,as.z,0,-as.x,os.z,0,-os.x,zs.z,0,-zs.x,-as.y,as.x,0,-os.y,os.x,0,-zs.y,zs.x,0];return Ql(e,mr,gr,xr,ro)?(ao.crossVectors(as,os),e=[ao.x,ao.y,ao.z],Ql(e,mr,gr,xr,ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ai=new Z,so=new hs,mr=new Z,gr=new Z,xr=new Z,as=new Z,os=new Z,zs=new Z,sa=new Z,ro=new Z,ao=new Z,Os=new Z,Qm=[1,0,0,0,1,0,0,0,1];function Ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xe=new Z,oo=new oe,t0=0,Ue=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hm(t,this.array)}};var pa=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ma=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mn=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=new hs,ra=new Z,th=new Z,Ai=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(th)),this.expandByPoint(ra.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,Kn=new Ae,eh=new wi,vr=new Z,On=new hs,aa=new hs,bi=new Z,co=new Z,lo=new Z,Fn=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,On.min),lo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(On.min,aa.min),lo.addVectors(On.max,aa.max),On.expandByPoint(co),On.expandByPoint(lo)):(On.expandByPoint(aa.min),On.expandByPoint(aa.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)bi.fromBufferAttribute(o,l),c&&(vr.fromBufferAttribute(t,l),bi.add(vr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new Z,c[z]=new Z;let h=new Z,u=new Z,f=new Z,m=new oe,v=new oe,y=new oe,x=new Z,g=new Z;function b(z,p,P){l[z]=l[p]=l[P]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,p),f.fromBufferAttribute(n,P),m.fromBufferAttribute(r,z),v.fromBufferAttribute(r,p),y.fromBufferAttribute(r,P),u.sub(h),f.sub(h),v.sub(m),y.sub(m);let R=1/(v.x*y.y-y.x*v.y);isFinite(R)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(R),g.copy(f).multiplyScalar(v.x).addScaledVector(u,-y.x).multiplyScalar(R),o[z].add(x),o[p].add(x),o[P].add(x),c[z].add(g),c[p].add(g),c[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let z=0,p=S.length;z<p;++z){let P=S[z],R=P.start,M=P.count;for(let I=R,O=Math.min(t.count,R+M);I<O;I+=3)b(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new Z,T=new Z,E=new Z,d=new Z;function w(z){E.fromBufferAttribute(s,z),d.copy(E);let p=o[z];_.copy(p),_.sub(E.multiplyScalar(E.dot(p))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,p);let R=T.dot(c[z])<0?-1:1;a.setXYZW(z,_.x,_.y,_.z,R)}for(let z=0,p=n.count;z<p;++z)l[z]&&w(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,h=new Z,u=new Z;if(t)for(let f=0,m=t.count;f<m;f+=3){let v=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),m=0,v=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*h;for(let g=0;g<h;g++)f[v++]=l[m++]}return new Ue(f,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new Z,i0=new Z,s0=new re,oi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nh.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,Gs=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Ir,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=Lr,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new Z,ih=new Z,ho=new Z,uo=new Z,Vo=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),c=-uo.dot(ho),l=uo.lengthSq(),h=Math.abs(1-a*a),u,f,m,v;if(h>0)if(u=a*c-o,f=a*o-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let y=1/h;u*=y,f*=y,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(ho,f),m}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,m=t.z-a.z,v=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,b=n.y-a.y,S=n.z-a.z,_=Math.abs(c),T=Math.abs(l),E=Math.abs(h),d,w,z,p,P,R,M,I,O,C,D,U;if(_>=T&&_>=E?(z=c,R=u,O=v,U=g,c>=0?(d=l,w=h,p=f,P=m,M=y,I=x,C=b,D=S):(d=h,w=l,p=m,P=f,M=x,I=y,C=S,D=b)):T>=E?(z=l,R=f,O=y,U=b,l>=0?(d=h,w=c,p=m,P=u,M=x,I=v,C=S,D=g):(d=c,w=h,p=u,P=m,M=v,I=x,C=g,D=S)):(z=h,R=m,O=x,U=S,h>=0?(d=c,w=l,p=u,P=f,M=v,I=y,C=g,D=b):(d=l,w=c,p=f,P=u,M=y,I=v,C=b,D=g)),z===0)return null;let F=d/z,G=w/z,K=1/z,V=p-F*R,B=P-G*R,H=M-F*O,j=I-G*O,Y=C-F*U,ct=D-G*U,at=Y*j-ct*H,_t=V*ct-B*Y,Tt=H*B-j*V;if(s){if(at<0||_t<0||Tt<0)return null}else if((at<0||_t<0||Tt<0)&&(at>0||_t>0||Tt>0))return null;let pt=at+_t+Tt;if(pt===0)return null;let zt=K*(at*R+_t*O+Tt*U);return(pt>0?zt<0:zt>0)?null:this.at(zt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wo=class extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Af=new Ae,Us=new Vo,fo=new Ai,Tf=new Z,po=new Z,mo=new Z,go=new Z,Rf=new Z,Cf=new Z,Pf=new Z,xo=new oe,vo=new oe,bo=new oe,sh=new Te,yo=new Te,If=new Z,_o=new Z,He=class extends wi{constructor(t=new Fn,e=new Wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){yo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(sh.fromBufferAttribute(a[l],e),o?yo.addScaledVector(sh,u):yo.addScaledVector(sh.sub(n),u))}n.add(yo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(fo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(fo,Tf)===null||Us.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Af.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],g=a[x.materialIndex],b=Math.max(x.start,m.start),S=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let _=b,T=S;_<T;_+=3){let E=o.getX(_),d=o.getX(_+1),w=o.getX(_+2);s=Mo(this,g,t,n,l,h,u,E,d,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=v,g=y;x<g;x+=3){let b=o.getX(x),S=o.getX(x+1),_=o.getX(x+2);s=Mo(this,a,t,n,l,h,u,b,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],g=a[x.materialIndex],b=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let _=b,T=S;_<T;_+=3){let E=_,d=_+1,w=_+2;s=Mo(this,g,t,n,l,h,u,E,d,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let x=v,g=y;x<g;x+=3){let b=x,S=x+1,_=x+2;s=Mo(this,a,t,n,l,h,u,b,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function a0(i,t,e,n,s,r,a,o){let c;if(t.side===Je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ri,o),c===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_o);return l<e.near||l>e.far?null:{distance:l,point:_o.clone(),object:i}}function Mo(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,po),i.getVertexAttribute("position",c,mo),i.getVertexAttribute("position",l,go);let h=a0(i,t,e,n,po,mo,go,If);if(h){let u=new Z;da.getBarycoord(If,po,mo,go,u),s&&(i.getVertexAttribute("uv",o,xo),i.getVertexAttribute("uv",c,vo),i.getVertexAttribute("uv",l,bo),h.uv=new oe().addScaledVector(xo,u.x).addScaledVector(vo,u.y).addScaledVector(bo,u.z)),r&&(i.getVertexAttribute("uv1",o,xo),i.getVertexAttribute("uv1",c,vo),i.getVertexAttribute("uv1",l,bo),h.uv1=new oe().addScaledVector(xo,u.x).addScaledVector(vo,u.y).addScaledVector(bo,u.z)),a&&(i.getVertexAttribute("normal",o,Rf),i.getVertexAttribute("normal",c,Cf),i.getVertexAttribute("normal",l,Pf),h.normal=new Z().addScaledVector(Rf,u.x).addScaledVector(Cf,u.y).addScaledVector(Pf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new Z,materialIndex:0};da.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var Rr=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Le,h=Le,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Fs=new Ai,o0=new oe(.5,.5),So=new Z,Yi=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],v=r[8],y=r[9],x=r[10],g=r[11],b=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-a,m-h,g-v,T-b).normalize(),s[1].setComponents(l+a,m+h,g+v,T+b).normalize(),s[2].setComponents(l+o,m+u,g+y,T+S).normalize(),s[3].setComponents(l-o,m-u,g-y,T-S).normalize(),n)s[4].setComponents(c,f,x,_).normalize(),s[5].setComponents(l-c,m-f,g-x,T-_).normalize();else if(s[4].setComponents(l-c,m-f,g-x,T-_).normalize(),e===Yn)s[5].setComponents(l+c,m+f,g+x,T+_).normalize();else if(e===la)s[5].setComponents(c,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=o0.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new Ae,qo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ga=class extends sn{constructor(t=[],e=Ji,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var li=class extends sn{constructor(t,e,n=Bn,s,r,a,o=Le,c=Le,l,h=Mi,u=1){if(h!==Mi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends li{constructor(t,e=Bn,n=Ji,s,r,a=Le,o=Le,c,l=Mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cr=class i extends Fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mn(l,3)),this.setAttribute("normal",new Mn(h,3)),this.setAttribute("uv",new Mn(u,2));function v(y,x,g,b,S,_,T,E,d,w,z){let p=_/d,P=T/w,R=_/2,M=T/2,I=E/2,O=d+1,C=w+1,D=0,U=0,F=new Z;for(let G=0;G<C;G++){let K=G*P-M;for(let V=0;V<O;V++){let B=V*p-R;F[y]=B*b,F[x]=K*S,F[g]=I,l.push(F.x,F.y,F.z),F[y]=0,F[x]=0,F[g]=E>0?1:-1,h.push(F.x,F.y,F.z),u.push(V/d),u.push(1-G/w),D+=1}}for(let G=0;G<w;G++)for(let K=0;K<d;K++){let V=f+K+O*G,B=f+K+O*(G+1),H=f+(K+1)+O*(G+1),j=f+(K+1)+O*G;c.push(V,B,j),c.push(B,H,j),U+=6}o.addGroup(m,U,z),m+=U,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xo=class i extends Fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Mn(r,3)),this.setAttribute("normal",new Mn(r.slice(),3)),this.setAttribute("uv",new Mn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new Z,_=new Z,T=new Z;for(let E=0;E<e.length;E+=3)m(e[E+0],S),m(e[E+1],_),m(e[E+2],T),c(S,_,T,b)}function c(b,S,_,T){let E=T+1,d=[];for(let w=0;w<=E;w++){d[w]=[];let z=b.clone().lerp(_,w/E),p=S.clone().lerp(_,w/E),P=E-w;for(let R=0;R<=P;R++)R===0&&w===E?d[w][R]=z:d[w][R]=z.clone().lerp(p,R/P)}for(let w=0;w<E;w++)for(let z=0;z<2*(E-w)-1;z++){let p=Math.floor(z/2);z%2===0?(f(d[w][p+1]),f(d[w+1][p]),f(d[w][p])):(f(d[w][p+1]),f(d[w+1][p+1]),f(d[w+1][p]))}}function l(b){let S=new Z;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(b),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let b=new Z;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let _=x(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;a.push(_,1-T)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let S=a[b+0],_=a[b+2],T=a[b+4],E=Math.max(S,_,T),d=Math.min(S,_,T);E>.9&&d<.1&&(S<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function m(b,S){let _=b*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function v(){let b=new Z,S=new Z,_=new Z,T=new Z,E=new oe,d=new oe,w=new oe;for(let z=0,p=0;z<r.length;z+=9,p+=6){b.set(r[z+0],r[z+1],r[z+2]),S.set(r[z+3],r[z+4],r[z+5]),_.set(r[z+6],r[z+7],r[z+8]),E.set(a[p+0],a[p+1]),d.set(a[p+2],a[p+3]),w.set(a[p+4],a[p+5]),T.copy(b).add(S).add(_).divideScalar(3);let P=x(T);y(E,p+0,b,P),y(d,p+2,S,P),y(w,p+4,_,P)}}function y(b,S,_,T){T<0&&b.x===1&&(a[S]=b.x-1),_.x===0&&_.z===0&&(a[S]=T/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ba=class i extends Xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ya=class i extends Fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,m=[],v=[],y=[],x=[];for(let g=0;g<h;g++){let b=g*f-a;for(let S=0;S<l;S++){let _=S*u-r;v.push(_,-b,0),y.push(0,0,1),x.push(S/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let S=b+l*g,_=b+l*(g+1),T=b+1+l*(g+1),E=b+1+l*g;m.push(S,_,E),m.push(_,T,E)}this.setIndex(m),this.setAttribute("position",new Mn(v,3)),this.setAttribute("normal",new Mn(y,3)),this.setAttribute("uv",new Mn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Df(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function c0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var yd={clone:Ys,merge:mn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jn=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ko=class extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-n;break;case ch:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,c=2*n-e;break;case ch:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),y=v*v,x=y*v,g=-f*x+2*f*y-f*v,b=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*v+1,S=(-1-m)*x+(1.5+m)*y+.5*v,_=m*x-m*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[l+T]+S*a[c+T]+_*a[u+T];return r}},Jo=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Zo=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(n-e)/(s-e),y=1-v;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*v;return r}let f=o*2,m=t-1;for(let v=0;v!==o;++v){let y=a[l+v],x=a[c+v],g=m*f+v*2,b=u[g],S=u[g+1],_=t*f+v*2,T=h[_],E=h[_+1],d=f0(n,e,b,T,s);r[v]=_d(d,y,S,E,x)}return r}};function _d(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function u0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function f0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_d(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=u0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&km(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let v=0;v!==n;++v){let y=e[u+v];if(y!==e[f+v]||y!==e[m+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Fo;var fs=class extends kn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=oa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var tc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ei.slerpFlat(r,0,a,l-o,a,l,c);return r}},_a=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends kn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=oa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],v=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=new Z,Ao=new Ei,yi=new Z,Vs=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,Ao,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wo,Ao,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new Z,Of=new oe,Uf=new oe,_n=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Uf),e.subVectors(Uf,Of)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ws=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var qs=class extends Fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,_r=1,ps=class extends wi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(yr,_r,t,e);s.layers=this.layers,this.add(s);let r=new _n(yr,_r,t,e);r.layers=this.layers,this.add(r);let a=new _n(yr,_r,t,e);a.layers=this.layers,this.add(a);let o=new _n(yr,_r,t,e);o.layers=this.layers,this.add(o);let c=new _n(yr,_r,t,e);c.layers=this.layers,this.add(c);let l=new _n(yr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},rc=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",d0=new RegExp("["+Fh+"]","g"),kh="[^"+Fh+"]",p0="[^"+Fh.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",kh),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),b0=new RegExp("^"+m0+g0+x0+v0+"$"),y0=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],lh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(e.objectIndex)||To.includes(s)||To.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=lh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var qh=class qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qh.prototype.isMatrix2=!0;var hh=qh;function Bh(i,t,e,n){let s=_0(n);switch(e){case Ph:return i*t;case Ih:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case wa:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case Aa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case bc:case _c:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yc:case Pa:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case kc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(i){switch(i){case Sn:case Ah:return{byteLength:1,components:1};case Dr:case Th:case Gn:return{byteLength:2,components:1};case lc:case hc:return{byteLength:2,components:4};case Bn:case cc:case Pn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,u),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let m=0;for(let v=1;v<f.length;v++){let y=f[m],x=f[v];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,f[m]=x)}f.length=m+1;for(let v=0,y=f.length;v<y;v++){let x=f[v];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:E0,alphahash_pars_fragment:w0,alphamap_fragment:A0,alphamap_pars_fragment:T0,alphatest_fragment:R0,alphatest_pars_fragment:C0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:N0,beginnormal_vertex:z0,bsdfs:O0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:W0,color_pars_vertex:q0,color_vertex:X0,common:K0,defaultnormal_vertex:j0,displacementmap_pars_vertex:Y0,displacementmap_vertex:J0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:Q0,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:bg,lights_physical_fragment:yg,lights_physical_pars_fragment:_g,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:Eg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Cg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:zg,morphinstance_vertex:Og,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:kg,morphtarget_vertex:Bg,normal_fragment_begin:Gg,normal_fragment_maps:Hg,normal_pars_fragment:Vg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Jg,opaque_fragment:Zg,packing:$g,premultiplied_alpha_fragment:Qg,project_vertex:tx,dithering_fragment:ex,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ax,shadowmap_vertex:ox,shadowmask_pars_fragment:cx,skinbase_vertex:lx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:vx,uv_pars_fragment:bx,uv_pars_vertex:yx,uv_vertex:_x,worldpos_vertex:Mx,background_vert:Sx,background_frag:Ex,backgroundCube_vert:wx,backgroundCube_frag:Ax,cube_vert:Tx,cube_frag:Rx,depth_vert:Cx,depth_frag:Px,distance_vert:Ix,distance_frag:Lx,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:zx,linedashed_frag:Ox,meshbasic_vert:Ux,meshbasic_frag:Fx,meshlambert_vert:kx,meshlambert_frag:Bx,meshmatcap_vert:Gx,meshmatcap_frag:Hx,meshnormal_vert:Vx,meshnormal_frag:Wx,meshphong_vert:qx,meshphong_frag:Xx,meshphysical_vert:Kx,meshphysical_frag:jx,meshtoon_vert:Yx,meshtoon_frag:Jx,points_vert:Zx,points_frag:$x,shadow_vert:Qx,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},Js=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Xs});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Fe),new ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ps(1,10,null),this._boxMesh=new He(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jc(i,t,e){return new Js(i,{minFilter:Zi,generateMipmaps:t,type:Gn,colorSpace:ks,depthBuffer:e})}function zr(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Je,blending:Xs,depthTest:!1,depthWrite:!1})}function Sd(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iv=256,wd=256,sv=512,jh=class{constructor(t){this._cubeMapGenerator=new Kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wc(6/r),16),iv),o=Math.min(2*a,wd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jc(a,!1,!1),n.texture.minFilter=Fe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wc(s),wd),sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rv(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Li={basic:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new be(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:mn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:mn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:mn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:mn([Ut.lights,Ut.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Li.physical={uniforms:mn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var qc={r:0,b:0,g:0},av=new Ae,qd=new re;qd.set(-1,0,0,0,1,0,0,0,1);function ov(i,t,e,n,s,r){let a=new be(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,m=new WeakMap,v=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let d=E.mapping;(d===Ji||d===gs||d===Sa||d===Ea)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(T):E=t.get(E)}return E}function x(T){let E=T.background,d=m.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(T,d));let w=T.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==w){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;v===null&&(v=new jh(i)),d.renderTarget=v.fromTexture(E,w,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=w}return d.renderTarget.texture}function g(T){let E=!1,d=y(T);d===null?S(a,o):d&&d.isColor&&(S(d,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,E){let d=y(E);d&&d.isCubeTexture?(l===void 0&&(l=new He(new Cr(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Ys(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,z,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qd),l.material.toneMapped=me.getTransfer(d.colorSpace)!==we,(h!==d||u!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new He(new ya(2,2),new Ti({name:"BackgroundMaterial",uniforms:Ys(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=me.getTransfer(d.colorSpace)!==we,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,E){T.getRGB(qc,Uh(i)),e.buffers.color.setClear(qc.r,qc.g,qc.b,E,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:g,addToRenderList:b,dispose:_}}function cv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,R,M,I,O){let C=!1,D=u(P,I,M,R);r!==D&&(r=D,l(r.object)),C=m(P,I,M,O),C&&v(P,I,M,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,_(P,R,M,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,R,M,I){let O=I.wireframe===!0,C=n[R.id];C===void 0&&(C={},n[R.id]=C);let D=P.isInstancedMesh===!0?P.id:0,U=C[D];U===void 0&&(U={},C[D]=U);let F=U[M.id];F===void 0&&(F={},U[M.id]=F);let G=F[O];return G===void 0&&(G=f(c()),F[O]=G),G}function f(P){let R=[],M=[],I=[];for(let O=0;O<e;O++)R[O]=0,M[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:M,attributeDivisors:I,object:P,attributes:{},index:null}}function m(P,R,M,I){let O=r.attributes,C=R.attributes,D=0,U=M.getAttributes();for(let F in U)if(U[F].location>=0){let K=O[F],V=C[F];if(V===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),K===void 0||K.attribute!==V||V&&K.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function v(P,R,M,I){let O={},C=R.attributes,D=0,U=M.getAttributes();for(let F in U)if(U[F].location>=0){let K=C[F];K===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let V={};V.attribute=K,K&&K.data&&(V.data=K.data),O[F]=V,D++}r.attributes=O,r.attributesNum=D,r.index=I}function y(){let P=r.newAttributes;for(let R=0,M=P.length;R<M;R++)P[R]=0}function x(P){g(P,0)}function g(P,R){let M=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;M[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),O[P]!==R&&(i.vertexAttribDivisor(P,R),O[P]=R)}function b(){let P=r.newAttributes,R=r.enabledAttributes;for(let M=0,I=R.length;M<I;M++)R[M]!==P[M]&&(i.disableVertexAttribArray(M),R[M]=0)}function S(P,R,M,I,O,C,D){D===!0?i.vertexAttribIPointer(P,R,M,O,C):i.vertexAttribPointer(P,R,M,I,O,C)}function _(P,R,M,I){y();let O=I.attributes,C=M.getAttributes(),D=R.defaultAttributeValues;for(let U in C){let F=C[U];if(F.location>=0){let G=O[U];if(G===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let K=G.normalized,V=G.itemSize,B=t.get(G);if(B===void 0)continue;let H=B.buffer,j=B.type,Y=B.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||G.gpuType===cc;if(G.isInterleavedBufferAttribute){let at=G.data,_t=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Tt=G.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let pt=0;pt<F.locationSize;pt++)g(F.location+pt,at.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<F.locationSize;pt++)x(F.location+pt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let pt=0;pt<F.locationSize;pt++)S(F.location+pt,V/F.locationSize,j,K,_t*Y,(Tt+V/F.locationSize*pt)*Y,ct)}else{if(G.isInstancedBufferAttribute){for(let at=0;at<F.locationSize;at++)g(F.location+at,G.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let at=0;at<F.locationSize;at++)x(F.location+at);i.bindBuffer(i.ARRAY_BUFFER,H);for(let at=0;at<F.locationSize;at++)S(F.location+at,V/F.locationSize,j,K,V*Y,V/F.locationSize*at*Y,ct)}}else if(D!==void 0){let K=D[U];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(F.location,K);break;case 3:i.vertexAttrib3fv(F.location,K);break;case 4:i.vertexAttrib4fv(F.location,K);break;default:i.vertexAttrib1fv(F.location,K)}}}}b()}function T(){z();for(let P in n){let R=n[P];for(let M in R){let I=R[M];for(let O in I){let C=I[O];for(let D in C)h(C[D].object),delete C[D];delete I[O]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let M in R){let I=R[M];for(let O in I){let C=I[O];for(let D in C)h(C[D].object),delete C[D];delete I[O]}}delete n[P.id]}function d(P){for(let R in n){let M=n[R];for(let I in M){let O=M[I];if(O[P.id]===void 0)continue;let C=O[P.id];for(let D in C)h(C[D].object),delete C[D];delete O[P.id]}}}function w(P){for(let R in n){let M=n[R],I=P.isInstancedMesh===!0?P.id:0,O=M[I];if(O!==void 0){for(let C in O){let D=O[C];for(let U in D)h(D[U].object),delete D[U];delete O[C]}delete M[I],Object.keys(M).length===0&&delete n[R]}}}function z(){p(),a=!0,r!==s&&(r=s,l(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:p,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:x,disableUnusedAttributes:b}}function lv(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==En&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let w=d===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Sn&&d!==Pn&&!w&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:E}}function uv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let v=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!x)r?h(null):l();else{let b=r?0:n,S=b*4,_=g.clippingState||null;c.value=_,_=h(v,f,S,m);for(let T=0;T!==S;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,v){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=c.value,v!==!0||x===null){let g=m+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,_=m;S!==y;++S,_+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(x,_),x[_+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Ad=256,fv=3,dv=20,Xd=256,Kd=16,pv=3,mv=new Z,gv=new be,Yc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(gv));let x=new ps(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=v,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ad,Wc(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===gs?this._setSize(t.image.length===0?Ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),n=Math.log2(t)-fv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=vv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xv(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function vv(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function bv(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function yv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Sa||m===Ea)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let y=new Js(v.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,v=m===Sa||m===Ea,y=m===Ji||m===gs;if(v||y){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Yc(i)),x=v?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return v&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Yc(i)),x=v?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,m){return m===Sa?f.mapping=Ji:m===Ea&&(f.mapping=gs),f}function c(f){let m=0,v=6;for(let y=0;y<v;y++)f[y]!==void 0&&m++;return m===v}function l(f){let m=f.target;m.removeEventListener("dispose",l);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function _v(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let x in v.attributes)t.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(t.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function l(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(v){let y=v.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(v){let y=v.index,x=v.attributes.position,g=0;if(x===void 0)return;let b=y!==null?y.count:x.count-1,S=x.count>=65535?ma:pa,_=new S(Math.ceil(b/3)*6,1),T=_.array;if(y!==null){let d=y.array;g=y.version;for(let w=0,z=0;w<b;w+=3){let p=d[w+0],P=d[w+1],R=d[w+2];T[z++]=p,T[z++]=P,T[z++]=P,T[z++]=R,T[z++]=R,T[z++]=p}}else{g=x.version;for(let d=0,w=0;d<b;d+=3){let z=d+0,p=d+1,P=d+2;T[w++]=z,T[w++]=p,T[w++]=p,T[w++]=P,T[w++]=P,T[w++]=z}}_.version=g;let E=r.get(v);E&&t.remove(E),r.set(v,_)}function f(v){let y=r.get(v);if(y){let x=v.index;x!==null&&y.version<x.version&&u(v)}else u(v);return r.get(v)}function m(){for(let v in s){let y=s[v].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:m}}function Sv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let y=0;for(let x=0;x<m;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ev(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let z=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),y===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*u),d=new ua(E,_,T,u);d.type=Pn,d.needsUpdate=!0;let w=S*4;for(let p=0;p<u;p++){let P=x[p],R=g[p],M=b[p],I=_*T*4*p;for(let O=0;O<P.count;O++){let C=O*w;m===!0&&(s.fromBufferAttribute(P,O),E[I+C+0]=s.x,E[I+C+1]=s.y,E[I+C+2]=s.z,E[I+C+3]=0),v===!0&&(s.fromBufferAttribute(R,O),E[I+C+4]=s.x,E[I+C+5]=s.y,E[I+C+6]=s.z,E[I+C+7]=0),y===!0&&(s.fromBufferAttribute(M,O),E[I+C+8]=s.x,E[I+C+9]=s.y,E[I+C+10]=s.z,E[I+C+11]=M.itemSize===4?s.w:1)}}f={count:u,texture:d,size:new oe(_,T)},n.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Av(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tv={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function Rv(i,t,e,n,s,r){let a=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Fn;h.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let u=new Jn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),m=new Ws(-1,1,1,-1,0,1),v=null,y=null,x=!1,g,b=null,S=[],_=!1,T=performance.now();this.setSize=function(E,d){a.setSize(E,d),o!==null&&o.setSize(E,d),c!==null&&c.setSize(E,d);for(let w=0;w<S.length;w++){let z=S[w];z.setSize&&z.setSize(E,d)}},this.setEffects=function(E){S=E,_=S.length>0&&S[0].isRenderPass===!0;let d=a.width,w=a.height;S.length>0&&o===null&&(o=new cn(d,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(d,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&S.some(p=>p.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&l===null&&(l=new li(d,w),r===!0&&(l.format=Pi,l.type=js)),a.dispose(),a.depthTexture=z?l:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let p=0;p<S.length;p++){let P=S[p];P.setSize&&P.setSize(d,w),z&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,d){if(x||E.toneMapping===Zn&&S.length===0)return!1;if(b=d,d!==null){let w=d.width,z=d.height;(a.width!==w||a.height!==z)&&this.setSize(w,z)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Zn,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=g,x=!0;let d=performance.now(),w=(d-T)/1e3;T=d;let z=a,p=o;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(E,p,z,w),R.needsSwap!==!1&&(z=p,p=p===o?c:o))}if(v!==E.outputColorSpace||y!==E.toneMapping){v=E.outputColorSpace,y=E.toneMapping,u.defines={},me.getTransfer(v)===we&&(u.defines.SRGB_TRANSFER="");let P=Tv[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(b),E.render(f,m),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jd=new sn,Yd=new li(1,1),Jd=new xa(1),Zd=new ua,$d=new Ho,Qd=new ga,Td=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),$e(e,n)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),$e(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),$e(e,n)}}function Ov(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(Yd):r=jd,e.setTexture2D(t||r,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$d,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(Jd):r=Qd,e.setTextureCube(t||r,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function jv(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return zv;case 5124:case 35670:return Ov;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return Gv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Kv}}function Yv(i,t){i.uniform1fv(this.addr,t)}function Jv(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function Zv(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function $v(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tb(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function eb(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nb(i,t){i.uniform1iv(this.addr,t)}function ib(i,t){i.uniform2iv(this.addr,t)}function sb(i,t){i.uniform3iv(this.addr,t)}function rb(i,t){i.uniform4iv(this.addr,t)}function ab(i,t){i.uniform1uiv(this.addr,t)}function ob(i,t){i.uniform2uiv(this.addr,t)}function cb(i,t){i.uniform3uiv(this.addr,t)}function lb(i,t){i.uniform4uiv(this.addr,t)}function hb(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$c(Yd):a=jd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ub(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$d,r[a])}function fb(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$c(Jd):a=Qd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function db(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function pb(i){switch(i){case 5126:return Yv;case 35664:return Jv;case 35665:return Zv;case 35666:return $v;case 35674:return Qv;case 35675:return tb;case 35676:return eb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return sb;case 35669:case 35673:return rb;case 5125:return ab;case 36294:return ob;case 36295:return cb;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return db}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jv(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pb(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Ld(i,t){i.seq.push(t),i.map[t.id]=t}function mb(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ld(e,l===void 0?new Yh(o,i,t):new Jh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Zh(o),Ld(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);mb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gb=37297,xb=0;function vb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nd=new re;function bb(i){me._getMatrix(Nd,me.workingColorSpace,i);let t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vb(i.getShaderSource(t),o)}else return r}function yb(i,t){let e=bb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _b={[xh]:"Linear",[vh]:"Reinhard",[bh]:"Cineon",[yh]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[_h]:"Custom"};function Mb(i,t){let e=_b[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new Z;function Sb(){me.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function wb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ab(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function Od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Tb,Rb)}function Rb(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(Cb,Pb)}function Pb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ib={[Ma]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Lb(i){return Ib[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Db={[gs]:"ENVMAP_MODE_REFRACTION"};function Nb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Db[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zb={[gh]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function Ob(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zb[i.combine]||"ENVMAP_BLENDING_NONE"}function Ub(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nb(e),u=Ob(e),f=Eb(e),m=wb(r),v=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),x.length>0&&(x+=`
`)):(y=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),x=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?he.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Mb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,yb("linearToOutputTexel",e.outputColorSpace),Sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=$h(a),a=Od(a,e),a=Ud(a,e),o=$h(o),o=Od(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===hi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=g+y+a,S=g+x+o,_=Dd(s,s.VERTEX_SHADER,b),T=Dd(s,s.FRAGMENT_SHADER,S);s.attachShader(v,_),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(p){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(_)||"",M=s.getShaderInfoLog(T)||"",I=P.trim(),O=R.trim(),C=M.trim(),D=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,T);else{let F=zd(s,_,"vertex"),G=zd(s,T,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+I+`
`+F+`
`+G)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(O===""||C==="")&&(U=!1);U&&(p.diagnostics={runnable:D,programLog:I,vertexShader:{log:O,prefix:y},fragmentShader:{log:C,prefix:x}})}s.deleteShader(_),s.deleteShader(T),d=new Nr(s,v),w=Ab(s,v)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(v,gb)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xb++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}var Fb=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=Fb++,this.code=t,this.usedTimes=0}};function kb(i){return i===xs||i===Pa||i===Ia}function Bb(i,t,e,n,s,r){let a=new fa,o=new Qh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,w,z,p,P,R){let M=p.fog,I=P.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?p.environment:null,C=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,D=t.get(d.envMap||O,C),U=f[d.type],F=n.precision;d.precision!==null&&(F=n.getMaxPrecision(d.precision),F!==d.precision&&ne("WebGLProgram.getParameters:",d.precision,"not supported, using",F,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=G!==void 0?G.length:0,V=0;I.morphAttributes.position!==void 0&&(V=1),I.morphAttributes.normal!==void 0&&(V=2),I.morphAttributes.color!==void 0&&(V=3);let B,H,j,Y;if(U){let Ot=Li[U];B=Ot.vertexShader,H=Ot.fragmentShader}else{B=d.vertexShader,H=d.fragmentShader;let Ot=o.getVertexShaderStage(d),le=o.getFragmentShaderStage(d);o.update(d,Ot,le),j=Ot.id,Y=le.id}let ct=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),_t=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,pt=!!d.map,zt=!!d.matcap,Ht=!!D,mt=Ht&&D.isPMREMTexture===!0,Bt=!!d.aoMap,wt=!!d.lightMap,Yt=!!d.bumpMap&&d.wireframe===!1,Dt=!!d.normalMap,jt=!!d.displacementMap,Et=!!d.emissiveMap,Jt=!!d.metalnessMap,Qt=!!d.roughnessMap,ue=d.anisotropy>0,W=d.clearcoat>0,lt=d.diffuseRoughness>0,gt=d.dispersion>0,ht=d.retroreflectivity>0,tt=d.iridescence>0,xt=d.sheen>0,ft=d.transmission>0,rt=ue&&!!d.anisotropyMap,N=W&&!!d.clearcoatMap,A=W&&!!d.clearcoatNormalMap,X=W&&!!d.clearcoatRoughnessMap,ot=lt&&!!d.diffuseRoughnessMap,st=tt&&!!d.iridescenceMap,bt=tt&&!!d.iridescenceThicknessMap,At=xt&&!!d.sheenColorMap,et=xt&&!!d.sheenRoughnessMap,Q=!!d.specularMap,vt=!!d.specularColorMap,Ct=!!d.specularIntensityMap,k=ft&&!!d.transmissionMap,it=ft&&!!d.thicknessMap,dt=!!d.gradientMap,Mt=!!d.alphaMap,Rt=d.alphaTest>0,St=!!d.alphaHash,Zt=!!d.extensions,yt=Zn;d.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ae=mt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Xt={shaderID:U,shaderType:d.type,shaderName:d.name,vertexShader:B,fragmentShader:H,defines:d.defines,customVertexShaderID:j,customFragmentShaderID:Y,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:F,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:pt,matcap:zt,envMap:Ht,envMapMode:Ht&&D.mapping,envMapPMREM:mt,envMapMaxLod:mt?ae.length-1:null,envMapSize:mt?ae[0].width:null,aoMap:Bt,lightMap:wt,bumpMap:Yt,normalMap:Dt,displacementMap:jt,emissiveMap:Et,normalMapObjectSpace:Dt&&d.normalMapType===od,normalMapTangentSpace:Dt&&d.normalMapType===Lh,packedNormalMap:Dt&&d.normalMapType===Lh&&kb(d.normalMap.format),metalnessMap:Jt,roughnessMap:Qt,anisotropy:ue,anisotropyMap:rt,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:lt,diffuseRoughnessMap:ot,dispersion:gt,retroreflection:ht,iridescence:tt,iridescenceMap:st,iridescenceThicknessMap:bt,sheen:xt,sheenColorMap:At,sheenRoughnessMap:et,specularMap:Q,specularColorMap:vt,specularIntensityMap:Ct,transmission:ft,transmissionMap:k,thicknessMap:it,gradientMap:dt,opaque:d.transparent===!1&&d.blending===Ir&&d.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Rt,alphaHash:St,combine:d.combine,mapUv:pt&&m(d.map.channel),aoMapUv:Bt&&m(d.aoMap.channel),lightMapUv:wt&&m(d.lightMap.channel),bumpMapUv:Yt&&m(d.bumpMap.channel),normalMapUv:Dt&&m(d.normalMap.channel),displacementMapUv:jt&&m(d.displacementMap.channel),emissiveMapUv:Et&&m(d.emissiveMap.channel),metalnessMapUv:Jt&&m(d.metalnessMap.channel),roughnessMapUv:Qt&&m(d.roughnessMap.channel),anisotropyMapUv:rt&&m(d.anisotropyMap.channel),clearcoatMapUv:N&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(d.sheenRoughnessMap.channel),specularMapUv:Q&&m(d.specularMap.channel),specularColorMapUv:vt&&m(d.specularColorMap.channel),specularIntensityMapUv:Ct&&m(d.specularIntensityMap.channel),transmissionMapUv:k&&m(d.transmissionMap.channel),thicknessMapUv:it&&m(d.thicknessMap.channel),alphaMapUv:Mt&&m(d.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Dt||ue),vertexNormals:!!I.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(pt||Mt),fog:!!M,useFog:d.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||I.attributes.normal===void 0&&Dt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:V,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:pt&&d.map.isVideoTexture===!0&&me.getTransfer(d.map.colorSpace)===we,decodeVideoTextureEmissive:Et&&d.emissiveMap.isVideoTexture===!0&&me.getTransfer(d.emissiveMap.colorSpace)===we,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Cn,flipSided:d.side===Je,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Zt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&d.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function y(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let z in d.defines)w.push(z),w.push(d.defines[z]);return d.isRawShaderMaterial===!1&&(x(w,d),g(w,d)),w.push(d.customProgramCacheKey),w.join()}function x(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function g(d,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let w=f[d.type],z;if(w){let p=Li[w];z=yd.clone(p.uniforms)}else z=d.uniforms;return z}function S(d,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new Ub(i,w,d,s),l.push(z),h.set(w,z)),z}function _(d){if(--d.usedTimes===0){let w=l.indexOf(d);l[w]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){o.remove(d)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:b,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:E}}function Gb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,v,y,x,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:m,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=m,b.material=v,b.materialVariant=a(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=x,b.group=g),t++,b}function c(f,m,v,y,x,g,b){b.reversedDepth===!0&&(x=-x);let S=o(f,m,v,y,x,g);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):e.push(S)}function l(f,m,v,y,x,g){let b=o(f,m,v,y,x,g);v.transmission>0?n.unshift(b):v.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,m){e.length>1&&e.sort(f||Hb),n.length>1&&n.sort(m||Bd),s.length>1&&s.sort(m||Bd)}function u(){for(let f=t,m=i.length;f<m;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Vb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gd,i.set(n,[a])):s>=r.length?(a=new Gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new be};break;case"SpotLight":e={position:new Z,direction:new Z,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function qb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xb=0;function Kb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jb(i){let t=new Wb,e=qb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ae,a=new Ae;function o(l){let h=0,u=0,f=0,m=0,v=0,y=0,x=0,g=0,b=0,S=0,_=0,T=0,E=0,d=0,w=0,z=0;l.sort(Kb);for(let P=0,R=l.length;P<R;P++){let M=l[P],I=M.color,O=M.intensity,C=M.distance,D=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===xs?D=M.shadow.map.texture:D=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)h+=I.r*O,u+=I.g*O,f+=I.b*O;else if(M.isSunLight){let U=t.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let F=M.shadow,G=e.get(M);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[v]=G,n.sunShadowMap[v]=D;let K=F.getViewportCount();for(let V=0;V<K;V++)n.sunShadowMatrix[y+V]=F.getMatrix(V),n.sunShadowCascade[y+V]=F._cascadeData[V];y+=K,v++}n.sun[m]=U,m++}else if(M.isDirectionalLight){let U=t.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let F=M.shadow,G=e.get(M);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=D,n.directionalShadowMatrix[x]=M.shadow.matrix,T++}n.directional[x]=U,x++}else if(M.isSpotLight){let U=t.get(M);U.position.setFromMatrixPosition(M.matrixWorld),U.color.copy(I).multiplyScalar(O),U.distance=C,U.coneCos=Math.cos(M.angle),U.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),U.decay=M.decay,n.spot[b]=U;let F=M.shadow;if(M.map&&(n.spotLightMap[w]=M.map,w++,F.updateMatrices(M),M.castShadow&&z++),n.spotLightMatrix[b]=F.matrix,M.castShadow){let G=e.get(M);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[b]=G,n.spotShadowMap[b]=D,d++}b++}else if(M.isRectAreaLight){let U=t.get(M);U.color.copy(I).multiplyScalar(O),U.halfWidth.set(M.width*.5,0,0),U.halfHeight.set(0,M.height*.5,0),n.rectArea[S]=U,S++}else if(M.isPointLight){let U=t.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),U.distance=M.distance,U.decay=M.decay,M.castShadow){let F=M.shadow,G=e.get(M);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=M.shadow.matrix,E++}n.point[g]=U,g++}else if(M.isHemisphereLight){let U=t.get(M);U.skyColor.copy(M.color).multiplyScalar(O),U.groundColor.copy(M.groundColor).multiplyScalar(O),n.hemi[_]=U,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let p=n.hash;(p.sunLength!==m||p.directionalLength!==x||p.pointLength!==g||p.spotLength!==b||p.rectAreaLength!==S||p.hemiLength!==_||p.numSunShadows!==v||p.numDirectionalShadows!==T||p.numPointShadows!==E||p.numSpotShadows!==d||p.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=x,n.spot.length=b,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,p.sunLength=m,p.directionalLength=x,p.pointLength=g,p.spotLength=b,p.rectAreaLength=S,p.hemiLength=_,p.numSunShadows=v,p.numDirectionalShadows=T,p.numPointShadows=E,p.numSpotShadows=d,p.numSpotMaps=w,n.version=Xb++)}function c(l,h){let u=0,f=0,m=0,v=0,y=0,x=0,g=h.matrixWorldInverse;for(let b=0,S=l.length;b<S;b++){let _=l[b];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),v++}else if(_.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Hd(i){let t=new jb(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Yb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hd(i),t.set(s,[o])):r>=a.length?(o=new Hd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,$b=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Qb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Vd=new Ae,za=new Z,Kh=new Z;function ty(i,t,e){let n=new Yi,s=new oe,r=new oe,a=new Te,o=new Ko,c=new jo,l={},h=e.maxTextureSize,u={[Ri]:Je,[Je]:Ri,[Cn]:Cn},f=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Jb,fragmentShader:Zb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new Fn;v.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(E,d,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Bf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let z=i.getRenderTarget(),p=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Xs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let M=g!==this.type;M&&d.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=E.length;I<O;I++){let C=E[I],D=C.shadow;if(D===void 0){ne("WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let U=D.getFrameExtents();s.multiply(U),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,D.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||M===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Pr){if(C.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new cn(s.x,s.y,{format:xs,type:Gn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),D.map.texture.name=C.name+".shadowMap",D.map.depthTexture=new li(s.x,s.y,Pn),D.map.depthTexture.name=C.name+".shadowMapDepth",D.map.depthTexture.format=Mi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Le,D.map.depthTexture.magFilter=Le}else C.isPointLight?(D.map=new Js(s.x),D.map.depthTexture=new xa(s.x,Bn)):(D.map=new cn(s.x,s.y),D.map.depthTexture=new li(s.x,s.y,Bn)),D.map.depthTexture.name=C.name+".shadowMap",D.map.depthTexture.format=Mi,this.type===Ma?(D.map.depthTexture.compareFunction=F?Dh:La,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Le,D.map.depthTexture.magFilter=Le);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let G=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();C.isPointLight!==!0&&D.updateMatrices(C,w);let K=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let V=0;V<G;V++){let B=D.getCamera(V);if(C.isPointLight){let H=D.camera,j=D.matrix,Y=C.distance||H.far;Y!==H.far&&(H.far=Y,H.updateProjectionMatrix()),za.setFromMatrixPosition(C.matrixWorld),H.position.copy(za),Kh.copy(H.position),Kh.add($b[V]),H.up.copy(Qb[V]),H.lookAt(Kh),H.updateMatrixWorld(),j.makeTranslation(-za.x,-za.y,-za.z),Vd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Vd,H.coordinateSystem,H.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,V),i.clear();else{V===0&&(i.setRenderTarget(D.map),i.clear());let H=D.getViewport(V);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(a)}n=D.getFrustum(V),_(d,w,B,C,K,this.type)}D.isPointLightShadow!==!0&&this.type===Pr&&b(D,w),D.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(z,p,P)};function b(E,d){let w=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new cn(s.x,s.y,{format:xs,type:Gn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,w,f,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,w,m,y,null)}function S(E,d,w,z){let p=null,P=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)p=P;else if(p=w.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let R=p.uuid,M=d.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let O=I[M];O===void 0&&(O=p.clone(),I[M]=O,d.addEventListener("dispose",T)),p=O}if(p.visible=d.visible,p.wireframe=d.wireframe,z===Pr?p.side=d.shadowSide!==null?d.shadowSide:d.side:p.side=d.shadowSide!==null?d.shadowSide:u[d.side],p.alphaMap=d.alphaMap,p.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,p.map=d.map,p.clipShadows=d.clipShadows,p.clippingPlanes=d.clippingPlanes,p.clipIntersection=d.clipIntersection,p.displacementMap=d.displacementMap,p.displacementScale=d.displacementScale,p.displacementBias=d.displacementBias,p.wireframeLinewidth=d.wireframeLinewidth,p.linewidth=d.linewidth,w.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let R=i.properties.get(p);R.light=w}return p}function _(E,d,w,z,p,P){if(E.visible===!1)return;if(E.layers.test(p)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Pr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let I=t.update(E),O=E.material;if(Array.isArray(O)){let C=I.groups;for(let D=0,U=C.length;D<U;D++){let F=C[D],G=O[F.materialIndex];if(G&&G.visible){let K=S(E,G,z,P);E.onBeforeShadow(i,E,d,w,I,K,F),i.renderBufferDirect(w,null,I,K,E,F),E.onAfterShadow(i,E,d,w,I,K,F)}}}else if(O.visible){let C=S(E,O,z,P);E.onBeforeShadow(i,E,d,w,I,C,null),i.renderBufferDirect(w,null,I,C,E,null),E.onAfterShadow(i,E,d,w,I,C,null)}}let M=E.children;for(let I=0,O=M.length;I<O;I++)_(M[I],d,w,z,p,P)}function T(E){E.target.removeEventListener("dispose",T);for(let w in l){let z=l[w],p=E.target.uuid;p in z&&(z[p].dispose(),delete z[p])}}}function ey(i,t){function e(){let k=!1,it=new Te,dt=null,Mt=new Te(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!k&&(i.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,St,Zt,yt,ae){ae===!0&&(Rt*=yt,St*=yt,Zt*=yt),it.set(Rt,St,Zt,yt),Mt.equals(it)===!1&&(i.clearColor(Rt,St,Zt,yt),Mt.copy(it))},reset:function(){k=!1,dt=null,Mt.set(-1,0,0,0)}}}function n(){let k=!1,it=!1,dt=null,Mt=null,Rt=null;return{setReversed:function(St){if(it!==St){let Zt=t.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),it=St;let yt=Rt;Rt=null,this.setClear(yt)}},getReversed:function(){return it},setTest:function(St){St?at(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(St){dt!==St&&!k&&(i.depthMask(St),dt=St)},setFunc:function(St){if(it&&(St=vd[St]),Mt!==St){switch(St){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=St}},setLocked:function(St){k=St},setClear:function(St){Rt!==St&&(Rt=St,it&&(St=1-St),i.clearDepth(St))},reset:function(){k=!1,dt=null,Mt=null,Rt=null,it=!1}}}function s(){let k=!1,it=null,dt=null,Mt=null,Rt=null,St=null,Zt=null,yt=null,ae=null;return{setTest:function(Xt){k||(Xt?at(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!k&&(i.stencilMask(Xt),it=Xt)},setFunc:function(Xt,Ot,le){(dt!==Xt||Mt!==Ot||Rt!==le)&&(i.stencilFunc(Xt,Ot,le),dt=Xt,Mt=Ot,Rt=le)},setOp:function(Xt,Ot,le){(St!==Xt||Zt!==Ot||yt!==le)&&(i.stencilOp(Xt,Ot,le),St=Xt,Zt=Ot,yt=le)},setLocked:function(Xt){k=Xt},setClear:function(Xt){ae!==Xt&&(i.clearStencil(Xt),ae=Xt)},reset:function(){k=!1,it=null,dt=null,Mt=null,Rt=null,St=null,Zt=null,yt=null,ae=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},m=new WeakMap,v=[],y=null,x=!1,g=null,b=null,S=null,_=null,T=null,E=null,d=null,w=new be(0,0,0),z=0,p=!1,P=null,R=null,M=null,I=null,O=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=U>=2);let G=null,K={},V=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),H=new Te().fromArray(V),j=new Te().fromArray(B);function Y(k,it,dt,Mt){let Rt=new Uint8Array(4),St=i.createTexture();i.bindTexture(k,St),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<dt;Zt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(it+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return St}let ct={};ct[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Sr),Dt(!1),jt(uh),at(i.CULL_FACE),wt(Xs);function at(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function _t(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Tt(k,it){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[k]===it?!1:(i.bindFramebuffer(k,it),f[k]=it,!0)}function pt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function zt(k,it){let dt=v,Mt=!1;if(k){dt=m.get(it),dt===void 0&&(dt=[],m.set(it,dt));let Rt=k.textures;if(dt.length!==Rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Zt=Rt.length;St<Zt;St++)dt[St]=i.COLOR_ATTACHMENT0+St;dt.length=Rt.length,Mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(dt)}function Ht(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let mt={[Ks]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};mt[Vf]=i.MIN,mt[Wf]=i.MAX;let Bt={[qf]:i.ZERO,[Ci]:i.ONE,[Xf]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Lr]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(k,it,dt,Mt,Rt,St,Zt,yt,ae,Xt){if(k===Xs){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),k!==ms){if(k!==g||Xt!==p){if((b!==Ks||T!==Ks)&&(i.blendEquation(i.FUNC_ADD),b=Ks,T=Ks),Xt)switch(k){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",k);break}else switch(k){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",k);break}S=null,_=null,E=null,d=null,w.set(0,0,0),z=0,g=k,p=Xt}return}Rt=Rt||it,St=St||dt,Zt=Zt||Mt,(it!==b||Rt!==T)&&(i.blendEquationSeparate(mt[it],mt[Rt]),b=it,T=Rt),(dt!==S||Mt!==_||St!==E||Zt!==d)&&(i.blendFuncSeparate(Bt[dt],Bt[Mt],Bt[St],Bt[Zt]),S=dt,_=Mt,E=St,d=Zt),(yt.equals(w)===!1||ae!==z)&&(i.blendColor(yt.r,yt.g,yt.b,ae),w.copy(yt),z=ae),g=k,p=!1}function Yt(k,it){k.side===Cn?_t(i.CULL_FACE):at(i.CULL_FACE);let dt=k.side===Je;it&&(dt=!dt),Dt(dt),k.blending===Ir&&k.transparent===!1?wt(Xs):wt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Mt=k.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Jt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function jt(k){k!==Ff?(at(i.CULL_FACE),k!==R&&(k===uh?i.cullFace(i.BACK):k===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),R=k}function Et(k){k!==M&&(D&&i.lineWidth(k),M=k)}function Jt(k,it,dt){k?(at(i.POLYGON_OFFSET_FILL),(I!==it||O!==dt)&&(I=it,O=dt,a.getReversed()&&(it=-it,dt=-dt),i.polygonOffset(it,dt))):_t(i.POLYGON_OFFSET_FILL)}function Qt(k){k?at(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function ue(k){k===void 0&&(k=i.TEXTURE0+C-1),G!==k&&(i.activeTexture(k),G=k)}function W(k,it,dt){dt===void 0&&(G===null?dt=i.TEXTURE0+C-1:dt=G);let Mt=K[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},K[dt]=Mt),(Mt.type!==k||Mt.texture!==it)&&(G!==dt&&(i.activeTexture(dt),G=dt),i.bindTexture(k,it||ct[k]),Mt.type=k,Mt.texture=it)}function lt(){let k=K[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function tt(){try{i.texSubImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function xt(){try{i.texSubImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function N(){try{i.texStorage2D(...arguments)}catch(k){te("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){te("WebGLState:",k)}}function X(){try{i.texImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function ot(){try{i.texImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function st(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function bt(k,it){u[k]!==it&&(i.pixelStorei(k,it),u[k]=it)}function At(k){H.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),H.copy(k))}function et(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Q(k,it){let dt=l.get(it);dt===void 0&&(dt=new WeakMap,l.set(it,dt));let Mt=dt.get(k);Mt===void 0&&(Mt=i.getUniformBlockIndex(it,k.name),i.uniformBlockBinding(it,Mt,Mt),dt.set(k,Mt))}function vt(k,it,dt){let Rt=l.get(it).get(k);c[Rt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,dt),c[Rt]=dt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,K={},f={},c={},m=new WeakMap,v=[],y=null,x=!1,g=null,b=null,S=null,_=null,T=null,E=null,d=null,w=new be(0,0,0),z=0,p=!1,P=null,R=null,M=null,I=null,O=null,H.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:_t,bindFramebuffer:Tt,getBoundFramebuffer:pt,drawBuffers:zt,useProgram:Ht,setBlending:wt,setMaterial:Yt,setFlipSided:Dt,setCullFace:jt,setLineWidth:Et,setPolygonOffset:Jt,setScissorTest:Qt,activeTexture:ue,bindTexture:W,unbindTexture:lt,compressedTexImage2D:gt,compressedTexImage3D:ht,texImage2D:X,texImage3D:ot,pixelStorei:bt,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:vt,texStorage2D:N,texStorage3D:A,texSubImage2D:tt,texSubImage3D:xt,compressedTexSubImage2D:ft,compressedTexSubImage3D:rt,scissor:At,viewport:et,reset:Ct}}function ny(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u=new Set,f,m=new WeakMap,v=new Set,y=new FinalizationRegistry(N=>v.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,A){return x?new OffscreenCanvas(N,A):ha("canvas")}function b(N,A,X){let ot=1,st=rt(N);if((st.width>X||st.height>X)&&(ot=X/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let bt=Math.floor(ot*st.width),At=Math.floor(ot*st.height);f===void 0&&(f=g(bt,At));let et=A?g(bt,At):f;return et.width=bt,et.height=At,et.getContext("2d").drawImage(N,0,0,bt,At),ne("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+bt+"x"+At+")."),et}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function S(N){return N.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function _(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,A,X,ot,st,bt=!1){if(N!==null){if(i[N]!==void 0)return i[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let At;ot&&(At=t.get("EXT_texture_norm16"),At||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8),X===i.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),X===i.SHORT&&At&&(et=At.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),A===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8),X===i.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),X===i.SHORT&&At&&(et=At.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),X===i.SHORT&&At&&(et=At.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),A===i.RGBA){let Q=bt?ca:me.getTransfer(st);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=Q===we?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),X===i.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function d(N,A){let X;return N?A===null||A===Bn||A===js?X=i.DEPTH24_STENCIL8:A===Pn?X=i.DEPTH32F_STENCIL8:A===Dr&&(X=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Bn||A===js?X=i.DEPTH_COMPONENT24:A===Pn?X=i.DEPTH_COMPONENT32F:A===Dr&&(X=i.DEPTH_COMPONENT16),X}function w(N,A){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Le&&N.minFilter!==Fe?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function z(N){let A=new WeakRef(N);n.get(N).__ref=A,v.add(A),y.register(N,A,A)}function p(N){let A=n.get(N).__ref;A!==void 0&&(v.delete(A),y.unregister(A))}function P(N){M(N.target)}function R(N){I(N.target)}function M(N){N.removeEventListener("dispose",P),p(N),C(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function I(N){N.removeEventListener("dispose",R),p(N),U(N)}function O(){for(let N of v){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):M(A))}v.clear(),u.clear()}function C(N){let A=n.get(N);if(A.__webglInit===void 0)return;let X=N.source,ot=m.get(X);if(ot){let st=ot[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&D(N),Object.keys(ot).length===0&&m.delete(X)}n.remove(N)}function D(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let X=N.source,ot=m.get(X);delete ot[A.__cacheKey],a.memory.textures--}function U(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&M(X),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let bt=0;bt<A.__webglFramebuffer[st].length;bt++)i.deleteFramebuffer(A.__webglFramebuffer[st][bt]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=N.textures;for(let st=0,bt=ot.length;st<bt;st++){let At=n.get(ot[st]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(N)}let F=0;function G(){F=0}function K(){return F}function V(N){F=N}function B(){let N=F;return N>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function H(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function j(N,A){let X=n.get(N);if(N.isVideoTexture&&xt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ot=N.image;if(ot===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(X,N,A);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function Y(N,A){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){wt(X,N,A);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function ct(N,A){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){wt(X,N,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function at(N,A){let X=n.get(N);if(N.version>0&&X.__version!==N.version){Yt(X,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let _t={[Er]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},Tt={[Le]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[wh]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[rd]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},pt={[ld]:i.NEVER,[Nh]:i.ALWAYS,[hd]:i.LESS,[La]:i.LEQUAL,[ud]:i.EQUAL,[Dh]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function zt(N,A){let X=A.magFilter,ot=A.minFilter;if(A.type===Pn&&A.format!==Mi&&A.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((X!==Le||ot!==Le&&ot!==oc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Le,ot=ot!==Le&&ot!==Fe&&A.mipmaps.length>0?oc:Le),i.texParameteri(N,i.TEXTURE_WRAP_S,_t[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,_t[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,_t[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Tt[X]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Tt[ot]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Le||A.minFilter!==wh&&A.minFilter!==Zi||A.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ht(N,A){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",P),z(A));let ot=A.source,st=m.get(ot);st===void 0&&(st={},m.set(ot,st));let bt=H(A);if(bt!==N.__cacheKey){st[bt]===void 0&&(st[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[bt].usedTimes++;let At=st[N.__cacheKey];At!==void 0&&(st[N.__cacheKey].usedTimes--,At.usedTimes===0&&D(A)),N.__cacheKey=bt,N.__webglTexture=st[bt].texture}return X}function mt(N,A,X){return Math.floor(Math.floor(N/X)/A)}function Bt(N,A,X,ot){let bt=N.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,ot,A.data);else{bt.sort((Ct,k)=>Ct.start-k.start);let At=0;for(let Ct=1;Ct<bt.length;Ct++){let k=bt[At],it=bt[Ct],dt=k.start+k.count,Mt=mt(it.start,A.width,4),Rt=mt(k.start,A.width,4);it.start<=dt+1&&Mt===Rt&&mt(it.start+it.count-1,A.width,4)===Mt?k.count=Math.max(k.count,it.start+it.count-k.start):(++At,bt[At]=it)}bt.length=At+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ct=0,k=bt.length;Ct<k;Ct++){let it=bt[Ct],dt=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),Rt=dt%A.width,St=Math.floor(dt/A.width),Zt=Mt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Rt,St,Zt,yt,X,ot,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function wt(N,A,X){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let st=Ht(N,A),bt=A.source;e.bindTexture(ot,N.__webglTexture,i.TEXTURE0+X);let At=n.get(bt);if(bt.version!==At.__version||st===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let yt=me.getPrimaries(me.workingColorSpace),ae=A.colorSpace===Hn?null:me.getPrimaries(A.colorSpace),Xt=A.colorSpace===Hn||yt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=b(A.image,!1,s.maxTextureSize);Q=ft(A,Q);let vt=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),k=E(A.internalFormat,vt,Ct,A.normalized,A.colorSpace,A.isVideoTexture);zt(ot,A);let it,dt=A.mipmaps,Mt=A.isVideoTexture!==!0,Rt=At.__version===void 0||st===!0,St=bt.dataReady,Zt=w(A,Q);if(A.isDepthTexture)k=d(A.format===Pi,A.type),Rt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,k,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,k,Q.width,Q.height,0,vt,Ct,null));else if(A.isDataTexture)if(dt.length>0){Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,k,dt[0].width,dt[0].height);for(let yt=0,ae=dt.length;yt<ae;yt++)it=dt[yt],Mt?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,it.width,it.height,vt,Ct,it.data):e.texImage2D(i.TEXTURE_2D,yt,k,it.width,it.height,0,vt,Ct,it.data);A.generateMipmaps=!1}else Mt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,k,Q.width,Q.height),St&&Bt(A,Q,vt,Ct)):e.texImage2D(i.TEXTURE_2D,0,k,Q.width,Q.height,0,vt,Ct,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Mt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,k,dt[0].width,dt[0].height,Q.depth);for(let yt=0,ae=dt.length;yt<ae;yt++)if(it=dt[yt],A.format!==En)if(vt!==null)if(Mt){if(St)if(A.layerUpdates.size>0){let Xt=Bh(it.width,it.height,A.format,A.type);for(let Ot of A.layerUpdates){let le=it.data.subarray(Ot*Xt/it.data.BYTES_PER_ELEMENT,(Ot+1)*Xt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Ot,it.width,it.height,1,vt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,Q.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,k,it.width,it.height,Q.depth,0,it.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,Q.depth,vt,Ct,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,k,it.width,it.height,Q.depth,0,vt,Ct,it.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,k,dt[0].width,dt[0].height);for(let yt=0,ae=dt.length;yt<ae;yt++)it=dt[yt],A.format!==En?vt!==null?Mt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,k,it.width,it.height,0,it.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,it.width,it.height,vt,Ct,it.data):e.texImage2D(i.TEXTURE_2D,yt,k,it.width,it.height,0,vt,Ct,it.data)}else if(A.isDataArrayTexture)if(Mt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,k,Q.width,Q.height,Q.depth),St)if(A.layerUpdates.size>0){let yt=Bh(Q.width,Q.height,A.format,A.type);for(let ae of A.layerUpdates){let Xt=Q.data.subarray(ae*yt/Q.data.BYTES_PER_ELEMENT,(ae+1)*yt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,Q.width,Q.height,1,vt,Ct,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,Ct,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,Q.width,Q.height,Q.depth,0,vt,Ct,Q.data);else if(A.isData3DTexture)Mt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Zt,k,Q.width,Q.height,Q.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,Ct,Q.data)):e.texImage3D(i.TEXTURE_3D,0,k,Q.width,Q.height,Q.depth,0,vt,Ct,Q.data);else if(A.isFramebufferTexture){if(Rt)if(Mt)e.texStorage2D(i.TEXTURE_2D,Zt,k,Q.width,Q.height);else{let yt=Q.width,ae=Q.height;for(let Xt=0;Xt<Zt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,k,yt,ae,0,vt,Ct,null),yt>>=1,ae>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==yt){yt.appendChild(Q),u.add(A),yt.onpaint=le=>{let qe=le.changedElements;for(let ei of u)qe.includes(ei.image)&&(ei.needsUpdate=!0)},yt.requestPaint();return}let ae;try{ae=yt.getElementImageDefaultSize(Q)}catch(le){if(le.name!=="InvalidStateError")throw le;yt.requestPaint();return}let Xt=Math.ceil(ae.width),Ot=Math.ceil(ae.height);if(Xt===0||Ot===0)return;(Rt||N.__width!==Xt||N.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Xt,N.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Xt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(Mt&&Rt){let yt=rt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,k,yt.width,yt.height)}for(let yt=0,ae=dt.length;yt<ae;yt++)it=dt[yt],Mt?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,vt,Ct,it):e.texImage2D(i.TEXTURE_2D,yt,k,vt,Ct,it);A.generateMipmaps=!1}else if(Mt){if(Rt){let yt=rt(Q);e.texStorage2D(i.TEXTURE_2D,Zt,k,yt.width,yt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ct,Q)}else e.texImage2D(i.TEXTURE_2D,0,k,vt,Ct,Q);S(A)&&A.mipmapsAutoUpdate===!0&&_(ot),At.__version=bt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Yt(N,A,X){if(A.image.length!==6)return;let ot=Ht(N,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let bt=n.get(st);if(st.version!==bt.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let At=me.getPrimaries(me.workingColorSpace),et=A.colorSpace===Hn?null:me.getPrimaries(A.colorSpace),Q=A.colorSpace===Hn||At===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ct=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Ot=0;Ot<6;Ot++)!vt&&!Ct?k[Ot]=b(A.image[Ot],!0,s.maxCubemapSize):k[Ot]=Ct?A.image[Ot].image:A.image[Ot],k[Ot]=ft(A,k[Ot]);let it=k[0],dt=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Rt=E(A.internalFormat,dt,Mt,A.normalized,A.colorSpace),St=A.isVideoTexture!==!0,Zt=bt.__version===void 0||ot===!0,yt=st.dataReady,ae=w(A,it);zt(i.TEXTURE_CUBE_MAP,A);let Xt;if(A.isDepthTexture){if(Rt=d(A.format===Pi,A.type),Zt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Rt,it.width,it.height,0,dt,Mt,null)}else if(vt){St&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Rt,it.width,it.height);for(let Ot=0;Ot<6;Ot++){Xt=k[Ot].mipmaps;for(let le=0;le<Xt.length;le++){let qe=Xt[le];A.format!==En?dt!==null?St?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le,0,0,qe.width,qe.height,dt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le,Rt,qe.width,qe.height,0,qe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le,0,0,qe.width,qe.height,dt,Mt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le,Rt,qe.width,qe.height,0,dt,Mt,qe.data)}}}else{if(Xt=A.mipmaps,St&&Zt){Xt.length>0&&ae++;let Ot=rt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Rt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Ct){St?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,k[Ot].width,k[Ot].height,dt,Mt,k[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Rt,k[Ot].width,k[Ot].height,0,dt,Mt,k[Ot].data);for(let le=0;le<Xt.length;le++){let ei=Xt[le].image[Ot].image;St?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le+1,0,0,ei.width,ei.height,dt,Mt,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le+1,Rt,ei.width,ei.height,0,dt,Mt,ei.data)}}else{St?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,dt,Mt,k[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Rt,dt,Mt,k[Ot]);for(let le=0;le<Xt.length;le++){let qe=Xt[le];St?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le+1,0,0,dt,Mt,qe.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,le+1,Rt,dt,Mt,qe.image[Ot])}}}S(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),bt.__version=st.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Dt(N,A,X,ot,st,bt){let At=r.convert(X.format,X.colorSpace),et=r.convert(X.type),Q=E(X.internalFormat,At,et,X.normalized,X.colorSpace),vt=n.get(A),Ct=n.get(X);if(Ct.__renderTarget=A,!vt.__hasExternalTextures){let k=Math.max(1,A.width>>bt),it=Math.max(1,A.height>>bt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,bt,Q,k,it,A.depth,0,At,et,null):e.texImage2D(st,bt,Q,k,it,0,At,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,Ct.__webglTexture,0,ht(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,Ct.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(N,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let ot=A.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,bt=d(A.stencilBuffer,st),At=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(A),bt,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(A),bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,N)}else{let ot=A.textures;for(let st=0;st<ot.length;st++){let bt=ot[st],At=r.convert(bt.format,bt.colorSpace),et=r.convert(bt.type),Q=E(bt.internalFormat,At,et,bt.normalized,bt.colorSpace);tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(A),Q,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(N,A,X){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let bt=ot?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||bt.width!==A.width||bt.height!==A.height)&&(bt.width=A.width,bt.height=A.height,A.depthTexture.needsUpdate=!0),ot?at(A.depthTexture,0):j(A.depthTexture,0);let At=st.__webglTexture,et=ht(A),Q=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,vt=A.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Mi)tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,At,0);else if(A.depthTexture.format===Pi)tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(N){let A=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ot}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Et(A.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Et(A.__webglFramebuffer[0],N,0):Et(A.__webglFramebuffer,N,0);else if(X){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),jt(A.__webglDepthbuffer[ot],N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,bt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),jt(A.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(N,A,X){let ot=n.get(N);A!==void 0&&Dt(ot.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Jt(N)}function ue(N){let A=N.texture,X=n.get(N),ot=n.get(A);N.addEventListener("dispose",R),z(N);let st=N.textures,bt=N.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,a.memory.textures++),bt){X.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){X.__webglFramebuffer[et]=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[et][Q]=i.createFramebuffer()}else X.__webglFramebuffer[et]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)X.__webglFramebuffer[et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(At)for(let et=0,Q=st.length;et<Q;et++){let vt=n.get(st[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&tt(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let Q=st[et];X.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[et]);let vt=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),k=E(Q.internalFormat,vt,Ct,Q.normalized,Q.colorSpace,N.isXRRenderTarget===!0),it=ht(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,k,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,X.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Dt(X.__webglFramebuffer[et][Q],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Q);else Dt(X.__webglFramebuffer[et],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,Q=st.length;et<Q;et++){let vt=st[et],Ct=n.get(vt),k=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Ct.__webglTexture),zt(k,vt),Dt(X.__webglFramebuffer,N,vt,i.COLOR_ATTACHMENT0+et,k,0),S(vt)&&_(k)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),zt(et,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Dt(X.__webglFramebuffer[Q],N,A,i.COLOR_ATTACHMENT0,et,Q);else Dt(X.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,et,0);S(A)?_(et):A.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Jt(N)}function W(N){let A=N.textures;for(let X=0,ot=A.length;X<ot;X++){let st=A[X];if(S(st)&&st.mipmapsAutoUpdate===!0){let bt=T(N),At=n.get(st).__webglTexture;e.bindTexture(bt,At),_(bt),e.unbindTexture()}}}let lt=[];function gt(N){if(N.samples>0){if(tt(N)===!1){let A=N.textures,X=N.width,ot=N.height,st=i.COLOR_BUFFER_BIT,bt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(N),et=A.length>1;if(et)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);let Ct=n.get(A[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,st,i.NEAREST),c===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+vt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&lt.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);let Ct=n.get(A[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ht(N){return Math.min(s.maxSamples,N.samples)}function tt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(N){let A=a.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function ft(N,A){let X=N.colorSpace,ot=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==ks&&X!==Hn&&(me.getTransfer(X)===we?(ot!==En||st!==Sn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),A}function rt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=ct,this.setTextureCube=at,this.rebindTextures=Qt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=tt,this.dispose=O}function iy(i,t){function e(n,s=Hn){let r,a=me.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Th)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===wa)return i.RGB;if(n===En)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ih)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===Aa||n===Ta||n===Ra||n===Ca)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===bc||n===yc||n===_c||n===Mc||n===Pa||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===bc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===wc||n===Ac||n===Tc||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===zc||n===Oc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===kc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Hc||n===Ia||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,v=null,y=typeof XRWebGLBinding<"u",x=new eu,g={},b=e.getContextAttributes(),S=null,_=null,T=[],E=[],d=new oe,w=null,z=null,p=new _n;p.viewport=new Te;let P=new _n;P.viewport=new Te;let R=[p,P],M=new rc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=T[H];return j===void 0&&(j=new Tr,T[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=T[H];return j===void 0&&(j=new Tr,T[H]=j),j.getGripSpace()},this.getHand=function(H){let j=T[H];return j===void 0&&(j=new Tr,T[H]=j),j.getHandSpace()};function C(H){let j=E.indexOf(H.inputSource);if(j===-1)return;let Y=T[j];Y!==void 0&&(Y.update(H.inputSource,H.frame,l||a),Y.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let H=0;H<T.length;H++){let j=E[H];j!==null&&(E[H]=null,T[H].disconnect(j))}I=null,O=null,x.reset();for(let H in g)delete g[H];if(t.setRenderTarget(S),m=null,f=null,u=null,s=null,_=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(d.width,d.height,!1),z!==null){let H=z.camera;H.fov=z.fov,H.zoom=z.zoom,H.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ct=null,at=null;b.depth&&(at=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=b.stencil?Pi:Mi,ct=b.stencil?js:Bn);let _t={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new cn(f.textureWidth,f.textureHeight,{format:En,type:Sn,depthTexture:new li(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new cn(m.framebufferWidth,m.framebufferHeight,{format:En,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(H){for(let j=0;j<H.removed.length;j++){let Y=H.removed[j],ct=E.indexOf(Y);ct>=0&&(E[ct]=null,T[ct].disconnect(Y))}for(let j=0;j<H.added.length;j++){let Y=H.added[j],ct=E.indexOf(Y);if(ct===-1){for(let _t=0;_t<T.length;_t++)if(_t>=E.length){E.push(Y),ct=_t;break}else if(E[_t]===null){E[_t]=Y,ct=_t;break}if(ct===-1)break}let at=T[ct];at&&at.connect(Y)}}function F(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,Y=H.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),M.near=P.near=p.near=j,M.far=P.far=p.far=Y,(I!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,O=M.far),M.layers.mask=H.layers.mask|6,p.layers.mask=M.layers.mask&-5,P.layers.mask=M.layers.mask&-3;let ct=H.parent,at=M.cameras;F(M,ct);for(let _t=0;_t<at.length;_t++)F(at[_t],ct);M.projectionMatrix.copy(p.projectionMatrix),M.projectionMatrixInverse.copy(p.projectionMatrixInverse),z===null&&H.isPerspectiveCamera&&(z={camera:H,fov:H.fov,zoom:H.zoom}),G(H,M,ct)};function G(H,j,Y){Y===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(Y.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ko*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)},this.getCameraTexture=function(H){return g[H]};let K=null;function V(H,j){if(h=j.getViewerPose(l||a),v=j,h!==null){let Y=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let ct=!1;Y.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let pt=0;pt<Y.length;pt++){let zt=Y[pt],Ht=null;if(m!==null)Ht=m.getViewport(zt);else{let Bt=u.getViewSubImage(f,zt);Ht=Bt.viewport,pt===0&&(t.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(_))}let mt=R[pt];mt===void 0&&(mt=new _n,mt.layers.enable(pt),mt.viewport=new Te,R[pt]=mt),mt.matrix.fromArray(zt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(zt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),pt===0&&(M.matrix.copy(mt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(mt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let pt=u.getDepthInformation(Y[0]);pt&&pt.isValid&&pt.texture&&x.init(pt,s.renderState)}if(at&&at.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<Y.length;pt++){let zt=Y[pt].camera;if(zt){let Ht=g[zt];Ht||(Ht=new va,g[zt]=Ht);let mt=u.getCameraImage(zt);Ht.sourceTexture=mt}}}}for(let Y=0;Y<T.length;Y++){let ct=E[Y],at=T[Y];ct!==null&&at!==void 0&&at.update(ct,j,l||a)}K&&K(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let B=new Wd;B.setAnimationLoop(V),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}},ay=new Ae,tp=new re;tp.set(-1,0,0,0,1,0,0,0,1);function oy(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Uh(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,b,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&m(x,g,_)):g.isMeshMatcapMaterial?(r(x,g),v(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,b,S):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Je&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Je&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let b=t.get(g),S=b.envMap,_=b.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(tp),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,b,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,b){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Je&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let b=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,t,e,n){let s={},r={};function a(b,S){let _=S.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,S){let _=s[b.id];_===void 0&&(v(b),_=c(b),s[b.id]=_,b.addEventListener("dispose",x));let T=S.program;n.updateUBOMapping(b,T);let E=t.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let S=i.createBuffer(),_=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(b){let S=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,d=_.length;E<d;E++){let w=_[E];if(Array.isArray(w))for(let z=0,p=w.length;z<p;z++)h(w[z],E,z,T);else h(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,_,T){if(f(b,S,_,T)===!0){let E=b.__offset,d=b.value;if(Array.isArray(d)){let w=0;for(let z=0;z<d.length;z++){let p=d[z],P=y(p,!0);u(p,b.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function u(b,S,_){typeof b=="number"||typeof b=="boolean"?S[_]=b:b.isMatrix3?(S[_]=b.elements[0],S[_+1]=b.elements[1],S[_+2]=b.elements[2],S[_+3]=0,S[_+4]=b.elements[3],S[_+5]=b.elements[4],S[_+6]=b.elements[5],S[_+7]=0,S[_+8]=b.elements[6],S[_+9]=b.elements[7],S[_+10]=b.elements[8],S[_+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-_),_):b.toArray(S,_)}function f(b,S,_,T){let E=b.value,d=S+"_"+_;if(Array.isArray(E)){T[d]===void 0&&(T[d]=[]);let w=T[d],z=!1;for(let p=0;p<E.length;p++)m(E[p],w,p)===!0&&(z=!0);return z}return m(E,T,d)}function m(b,S,_){if(S[_]===void 0)return typeof b=="number"||typeof b=="boolean"?S[_]=b:ArrayBuffer.isView(b)?S[_]=b.slice():S[_]=b.clone(),!0;{let T=S[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return S[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function v(b){let S=b.uniforms,_=0,T=16;for(let d=0,w=S.length;d<w;d++){let z=Array.isArray(S[d])?S[d]:[S[d]];for(let p=0,P=z.length;p<P;p++){let R=z[p],M=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(S[d])||Array.isArray(R.value),O=_;for(let D=0,U=M.length;D<U;D++){let F=M[D],G=y(F,I),K=_%T,V=K%G.boundary,B=K+V;_+=V,B!==0&&T-B<G.storage&&(_+=T-B),D===0&&(O=_),_+=G.storage}let C=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new C((_-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let E=_%T;return E>0&&(_+=T-E),b.__size=_,b.__cache={},this}function y(b,S){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(b){let S=b.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function hy(){return Ii===null&&(Ii=new Rr(ly,16,16,xs,Gn),Ii.name="DFG_LUT",Ii.minFilter=Fe,Ii.magFilter=Fe,Ii.wrapS=jn,Ii.wrapT=jn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Jc=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Sn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=m,x=new Set([dc,fc,uc]),g=new Set([Sn,Bn,Dr,js,lc,hc]),b=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,d=[],w=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,P=!1,R=null,M=null,I=null,O=null;this._outputColorSpace=Un;let C=0,D=0,U=null,F=-1,G=null,K=new Te,V=new Te,B=null,H=new be(0),j=0,Y=e.width,ct=e.height,at=1,_t=null,Tt=null,pt=new Te(0,0,Y,ct),zt=new Te(0,0,Y,ct),Ht=!1,mt=new Yi,Bt=new qo,wt=!1,Yt=!1,Dt=new Ae,jt=new Z,Et=new Te,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ue(){return U===null?at:1}let W=n;function lt(L,q){return e.getContext(L,q)}let gt,ht,tt,xt,ft,rt,N,A,X,ot,st,bt,At,et,Q,vt,Ct,k,it,dt,Mt,Rt,St;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),W===null){let q="webgl2";if(W=lt(q,L),W===null)throw lt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(L){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),te("WebGLRenderer: "+L.message),L}function Zt(){gt=new _v(W),gt.init(),Mt=new iy(W,gt),ht=new hv(W,gt,t,Mt),tt=new ey(W,gt),ht.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),M=W.createFramebuffer(),I=W.createFramebuffer(),O=W.createFramebuffer(),xt=new Ev(W),ft=new Gb,rt=new ny(W,gt,tt,ft,ht,Mt,xt),N=new yv(p),A=new S0(W),Rt=new cv(W,A),X=new Mv(W,A,xt,Rt),ot=new Av(W,X,A,Rt,xt),k=new wv(W,ht,rt),Q=new uv(ft),st=new Bb(p,N,gt,ht,Rt,Q),bt=new oy(p,ft),At=new Vb,et=new Yb(gt),Ct=new ov(p,N,tt,ot,v,c),vt=new ty(p,ot,ht),St=new cy(W,xt,ht,tt),it=new lv(W,gt,xt),dt=new Sv(W,gt,xt),xt.programs=st.programs,p.capabilities=ht,p.extensions=gt,p.properties=ft,p.renderLists=At,p.shadowMap=vt,p.state=tt,p.info=xt}y!==Sn&&(z=new Rv(y,e.width,e.height,o,s,r));let yt=new nu(p,W);this.xr=yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=gt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=gt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(L){L===void 0||L===at||(at=L,this.setSize(Y,ct,!1))},this.getSize=function(L){return L.set(Y,ct)},this.setSize=function(L,q,nt=!0){if(yt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=L,ct=q,e.width=Math.floor(L*at),e.height=Math.floor(q*at),nt===!0&&(e.style.width=L+"px",e.style.height=q+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(Y*at,ct*at).floor()},this.setDrawingBufferSize=function(L,q,nt){Y=L,ct=q,at=nt,e.width=Math.floor(L*nt),e.height=Math.floor(q*nt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(y===Sn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(K)},this.getViewport=function(L){return L.copy(pt)},this.setViewport=function(L,q,nt,J){L.isVector4?pt.set(L.x,L.y,L.z,L.w):pt.set(L,q,nt,J),tt.viewport(K.copy(pt).multiplyScalar(ue()).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,q,nt,J){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,q,nt,J),tt.scissor(V.copy(zt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(L){tt.setScissorTest(Ht=L)},this.setOpaqueSort=function(L){_t=L},this.setTransparentSort=function(L){Tt=L},this.getClearColor=function(L){return L.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,nt=!0){let J=0;if(L){let $=!1;if(U!==null){let Pt=U.texture.format;$=x.has(Pt)}if($){let Pt=U.texture.type,Vt=g.has(Pt),It=Ct.getClearColor(),Ft=Ct.getClearAlpha(),$t=It.r,ee=It.g,pe=It.b;Vt?(b[0]=$t,b[1]=ee,b[2]=pe,b[3]=Ft,W.clearBufferuiv(W.COLOR,0,b)):(S[0]=$t,S[1]=ee,S[2]=pe,S[3]=Ft,W.clearBufferiv(W.COLOR,0,S))}else J|=W.COLOR_BUFFER_BIT}q&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),z!==null&&z.dispose(),Ct.dispose(),At.dispose(),et.dispose(),rt.dispose(),ft.dispose(),N.dispose(),ot.dispose(),X.dispose(),Rt.dispose(),St.dispose(),st.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",sf),yt.removeEventListener("sessionend",rf),Is.stop()};function ae(L){L.preventDefault(),zh("WebGLRenderer: Context Lost."),P=!0}function Xt(){zh("WebGLRenderer: Context Restored."),P=!1;let L=xt.autoReset,q=vt.enabled,nt=vt.autoUpdate,J=vt.needsUpdate,$=vt.type;Zt(),xt.autoReset=L,vt.enabled=q,vt.autoUpdate=nt,vt.needsUpdate=J,vt.type=$}function Ot(L){te("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function le(L){let q=L.target;q.removeEventListener("dispose",le),qe(q)}function qe(L){ei(L),ft.remove(L)}function ei(L){let q=ft.get(L).programs;q!==void 0&&(q.forEach(function(nt){st.releaseProgram(nt)}),(L.isShaderMaterial||L.isNodeMaterial)&&st.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,nt,J,$,Pt){q===null&&(q=Jt);let Vt=$.isMesh&&$.matrixWorld.determinantAffine()<0,It=Lm(L,q,nt,J,$);tt.setMaterial(J,Vt);let Ft=nt.index,$t=1;if(J.wireframe===!0){if(Ft=X.getWireframeAttribute(nt),Ft===void 0)return;$t=2}let ee=nt.drawRange,pe=nt.attributes.position,qt=ee.start*$t,fe=(ee.start+ee.count)*$t;Pt!==null&&(qt=Math.max(qt,Pt.start*$t),fe=Math.min(fe,(Pt.start+Pt.count)*$t)),Ft!==null?(qt=Math.max(qt,0),fe=Math.min(fe,Ft.count)):pe!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,pe.count));let Ge=fe-qt;if(Ge<0||Ge===1/0)return;Rt.setup($,J,It,nt,Ft);let Ie,Pe=it;if(Ft!==null&&(Ie=A.get(Ft),Pe=dt,Pe.setIndex(Ie)),$.isMesh)J.wireframe===!0?(tt.setLineWidth(J.wireframeLinewidth*ue()),Pe.setMode(W.LINES)):Pe.setMode(W.TRIANGLES);else if($.isLine){let un=J.linewidth;un===void 0&&(un=1),tt.setLineWidth(un*ue()),$.isLineSegments?Pe.setMode(W.LINES):$.isLineLoop?Pe.setMode(W.LINE_LOOP):Pe.setMode(W.LINE_STRIP)}else $.isPoints?Pe.setMode(W.POINTS):$.isSprite&&Pe.setMode(W.TRIANGLES);if($.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Pe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let un=$._multiDrawStarts,Wt=$._multiDrawCounts,yn=$._multiDrawCount,Me=Ft?A.get(Ft).bytesPerElement:1,Ls=ft.get(J).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)Ls.setValue(W,"_gl_DrawID",fn),Pe.render(un[fn]/Me,Wt[fn])}else if($.isInstancedMesh)Pe.renderInstances(qt,Ge,$.count);else if(nt.isInstancedBufferGeometry){let un=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Wt=Math.min(nt.instanceCount,un);Pe.renderInstances(qt,Ge,Wt)}else Pe.render(qt,Ge)};function nf(L,q,nt,J){R!==null&&L.isNodeMaterial&&R.setObject(J,L),wt===!0&&Q.setState(L,nt,!1),L.transparent===!0&&L.side===Cn&&L.forceSinglePass===!1?(L.side=Je,L.needsUpdate=!0,na(L,q,J),L.side=Ri,L.needsUpdate=!0,na(L,q,J),L.side=Cn):na(L,q,J)}this.compile=function(L,q,nt=null){nt===null&&(nt=L),R!==null&&R.renderStart(L,q,nt),E=et.get(nt),E.init(q),w.push(E),nt.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),L!==nt&&L.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Yt=this.localClippingEnabled,wt=Q.init(this.clippingPlanes,Yt),wt===!0&&Q.setGlobalState(this.clippingPlanes,q),R!==null&&vt.render(E.state.shadowsArray,nt,q);let J=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let It=Pt[Vt];nf(It,nt,q,$),J.add(It)}else nf(Pt,nt,q,$),J.add(Pt)}),E=w.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(L,q,nt=null){let J=this.compile(L,q,nt);return new Promise($=>{function Pt(){if(J.forEach(function(Vt){let Ft=ft.get(Vt).currentProgram;(Ft===void 0||Ft.isReady())&&J.delete(Vt)}),J.size===0){$(L);return}setTimeout(Pt,10)}gt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Nl=null;function Pm(L){Nl&&Nl(L)}function sf(){Is.stop()}function rf(){Is.start()}let Is=new Wd;Is.setAnimationLoop(Pm),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(L){Nl=L,yt.setAnimationLoop(L),L===null?Is.stop():Is.start()},yt.addEventListener("sessionstart",sf),yt.addEventListener("sessionend",rf),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(L,q);let nt=yt.enabled===!0&&yt.isPresenting===!0,J=z!==null&&(U===null||nt)&&z.begin(p,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(q),q=yt.getCamera()),L.isScene===!0&&L.onBeforeRender(p,L,q,U),E=et.get(L,w.length),E.init(q),E.state.textureUnits=rt.getTextureUnits(),w.push(E),Dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Bt.setFromArrayCamera(q):mt.setFromProjectionMatrix(Dt,Yn,q.reversedDepth),Yt=this.localClippingEnabled,wt=Q.init(this.clippingPlanes,Yt),T=At.get(L,d.length),T.init(),d.push(T),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Vt=p.xr.getDepthSensingMesh();Vt!==null&&zl(Vt,q,-1/0,p.sortObjects)}zl(L,q,0,p.sortObjects),T.finish(),R!==null&&R.updateLights(E.state.lightsArray),p.sortObjects===!0&&T.sort(_t,Tt),Qt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Qt&&Ct.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),wt===!0&&Q.beginShadows();let $=E.state.shadowsArray;if(vt.render($,L,q),wt===!0&&Q.endShadows(),(J&&z.hasRenderPass())===!1){let Vt=T.opaque,It=T.transmissive;if(E.setupLights(),q.isArrayCamera){let Ft=q.cameras;if(It.length>0)for(let $t=0,ee=Ft.length;$t<ee;$t++){let pe=Ft[$t];of(Vt,It,L,pe)}Qt&&Ct.render(L);for(let $t=0,ee=Ft.length;$t<ee;$t++){let pe=Ft[$t];af(T,L,pe,pe.viewport)}}else It.length>0&&of(Vt,It,L,q),Qt&&Ct.render(L),af(T,L,q)}U!==null&&D===0&&(rt.updateMultisampleRenderTarget(U),rt.updateRenderTargetMipmap(U)),J&&z.end(p),L.isScene===!0&&L.onAfterRender(p,L,q),Rt.resetDefaultState(),F=-1,G=null,w.pop(),w.length>0?(E=w[w.length-1],rt.setTextureUnits(E.state.textureUnits),wt===!0&&Q.setGlobalState(p.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,R!==null&&R.renderEnd()};function zl(L,q,nt,J){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){let Vt=q.isArrayCamera?Bt:mt;if(!L.frustumCulled||L.intersectsFrustum(Vt)){J&&Et.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Dt);let It=ot.update(L),Ft=L.material;Ft.visible&&T.push(L,It,Ft,nt,Et.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Vt=q.isArrayCamera?Bt:mt;if(!L.frustumCulled||L.intersectsFrustum(Vt)){let It=ot.update(L),Ft=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Et.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Et.copy(It.boundingSphere.center)),Et.applyMatrix4(L.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ft)){let $t=It.groups;for(let ee=0,pe=$t.length;ee<pe;ee++){let qt=$t[ee],fe=Ft[qt.materialIndex];fe&&fe.visible&&T.push(L,It,fe,nt,Et.z,qt,q)}}else Ft.visible&&T.push(L,It,Ft,nt,Et.z,null,q)}}}let Pt=L.children;for(let Vt=0,It=Pt.length;Vt<It;Vt++)zl(Pt[Vt],q,nt,J)}function af(L,q,nt,J){let{opaque:$,transmissive:Pt,transparent:Vt}=L;E.setupLightsView(nt),wt===!0&&Q.setGlobalState(p.clippingPlanes,nt),J&&tt.viewport(K.copy(J)),$.length>0&&to($,q,nt),Pt.length>0&&to(Pt,q,nt),Vt.length>0&&to(Vt,q,nt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function of(L,q,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let qt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new cn(1,1,{generateMipmaps:!0,type:qt?Gn:Sn,minFilter:Zi,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[J.id],Vt=J.viewport||K;Pt.setSize(Vt.z*p.transmissionResolutionScale,Vt.w*p.transmissionResolutionScale);let It=p.getRenderTarget(),Ft=p.getActiveCubeFace(),$t=p.getActiveMipmapLevel();p.setRenderTarget(Pt),p.getClearColor(H),j=p.getClearAlpha(),j<1&&p.setClearColor(16777215,.5),p.clear(),Qt&&Ct.render(nt);let ee=p.toneMapping;p.toneMapping=Zn;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),wt===!0&&Q.setGlobalState(p.clippingPlanes,J),to(L,nt,J),rt.updateMultisampleRenderTarget(Pt),rt.updateRenderTargetMipmap(Pt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,Ge=q.length;fe<Ge;fe++){let Ie=q[fe],{object:Pe,geometry:un,material:Wt,group:yn}=Ie;if(Wt.side===Cn&&Pe.layers.test(J.layers)){let Me=Wt.side;Wt.side=Je,Wt.needsUpdate=!0,cf(Pe,nt,J,un,Wt,yn),Wt.side=Me,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(rt.updateMultisampleRenderTarget(Pt),rt.updateRenderTargetMipmap(Pt))}p.setRenderTarget(It,Ft,$t),p.setClearColor(H,j),pe!==void 0&&(J.viewport=pe),p.toneMapping=ee}function to(L,q,nt){let J=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Pt=L.length;$<Pt;$++){let Vt=L[$],{object:It,geometry:Ft,group:$t}=Vt,ee=Vt.material;ee.allowOverride===!0&&J!==null&&(ee=J),It.layers.test(nt.layers)&&cf(It,q,nt,Ft,ee,$t)}}function cf(L,q,nt,J,$,Pt){R!==null&&$.isNodeMaterial&&R.setObject(L,$),L.onBeforeRender(p,q,nt,J,$,Pt),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(p,q,nt,J,L,Pt),$.transparent===!0&&$.side===Cn&&$.forceSinglePass===!1?($.side=Je,$.needsUpdate=!0,p.renderBufferDirect(nt,q,J,$,L,Pt),$.side=Ri,$.needsUpdate=!0,p.renderBufferDirect(nt,q,J,$,L,Pt),$.side=Cn):p.renderBufferDirect(nt,q,J,$,L,Pt),L.onAfterRender(p,q,nt,J,$,Pt)}function lf(L){let q=0;for(let nt of L)nt.texture!==null&&q++;return q}function na(L,q,nt){q.isScene!==!0&&(q=Jt);let J=ft.get(L),$=E.state.lights,Pt=E.state.shadowsArray,Vt=$.state.version,It=st.getParameters(L,$.state,Pt,q,nt,E.state.lightProbeGridArray),Ft=st.getProgramCacheKey(It),$t=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let ee=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=N.get(L.envMap||J.environment,ee),J.envMapRotation=J.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",le),$t=new Map,J.programs=$t,J.programVariants=new Map);let pe=$t.get(Ft);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Vt)return uf(L,It),pe}else It.uniforms=st.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,nt,It),L.onBeforeCompile(It,p),pe=st.acquireProgram(It,Ft),$t.set(Ft,pe),J.uniforms=It.uniforms;let qt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qt.clippingPlanes=Q.uniform),uf(L,It),J.needsLights=Nm(L),J.lightsStateVersion=Vt,J.needsLights&&(qt.ambientLightColor.value=$.state.ambient,qt.sunLights.value=$.state.sun,qt.sunLightShadows.value=$.state.sunShadow,qt.directionalLights.value=$.state.directional,qt.directionalLightShadows.value=$.state.directionalShadow,qt.spotLights.value=$.state.spot,qt.spotLightShadows.value=$.state.spotShadow,qt.rectAreaLights.value=$.state.rectArea,qt.ltc_1.value=$.state.rectAreaLTC1,qt.ltc_2.value=$.state.rectAreaLTC2,qt.pointLights.value=$.state.point,qt.pointLightShadows.value=$.state.pointShadow,qt.hemisphereLights.value=$.state.hemi,qt.sunShadowMatrix.value=$.state.sunShadowMatrix,qt.sunShadowCascade.value=$.state.sunShadowCascade,qt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qt.spotLightMatrix.value=$.state.spotLightMatrix,qt.spotLightMap.value=$.state.spotLightMap,qt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=lf(E.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function Im(L,q,nt,J,$){let Pt=ft.get(L),Vt=Pt.currentProgram.id+","+J+","+$,It=Pt.programVariants.get(Vt);return It===void 0?(It=na(L,q,nt),Pt.programVariants.set(Vt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=J,Pt.toneMapping=$),It}function hf(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function uf(L,q){let nt=ft.get(L);nt.outputColorSpace=q.outputColorSpace,nt.batching=q.batching,nt.batchingColor=q.batchingColor,nt.instancing=q.instancing,nt.instancingColor=q.instancingColor,nt.instancingMorph=q.instancingMorph,nt.skinning=q.skinning,nt.morphTargets=q.morphTargets,nt.morphNormals=q.morphNormals,nt.morphColors=q.morphColors,nt.morphTargetsCount=q.morphTargetsCount,nt.numClippingPlanes=q.numClippingPlanes,nt.numIntersection=q.numClipIntersection,nt.vertexAlphas=q.vertexAlphas,nt.vertexTangents=q.vertexTangents,nt.toneMapping=q.toneMapping}function Lm(L,q,nt,J,$){q.isScene!==!0&&(q=Jt),rt.resetTextureUnits();let Pt=q.fog,Vt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,It=U===null?p.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:me.workingColorSpace,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=N.get(J.envMap||Vt,Ft),ee=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pe=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!nt.morphAttributes.position,fe=!!nt.morphAttributes.normal,Ge=!!nt.morphAttributes.color,Ie=Zn;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ie=p.toneMapping);let Pe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,un=Pe!==void 0?Pe.length:0,Wt=ft.get(J),yn=E.state.lights;if(wt===!0&&(Yt===!0||L!==G)){let Ne=L===G&&J.id===F;Q.setState(J,L,Ne)}let Me=!1,Ls=!1;J.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&Wt.batching===!1||!$.isBatchedMesh&&Wt.batching===!0||$.isBatchedMesh&&Wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Wt.instancing===!1||!$.isInstancedMesh&&Wt.instancing===!0||$.isSkinnedMesh&&Wt.skinning===!1||!$.isSkinnedMesh&&Wt.skinning===!0||$.isInstancedMesh&&Wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Wt.instancingMorph===!1&&$.morphTexture!==null||Wt.envMap!==$t||J.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Q.numPlanes||Wt.numIntersection!==Q.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==pe||Wt.morphTargets!==qt||Wt.morphNormals!==fe||Wt.morphColors!==Ge||Wt.morphTargetsCount!==un||Wt.numLightProbeGrids!==lf(E.state.lightProbeGridArray)?Me=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Ie)&&(Ls=!0):(Me=!0,Wt.__version=J.version);let fn=Wt.currentProgram;(Me===!0||Ls===!0)&&(fn=Ls===!0?Im(J,q,$,It,Ie):na(J,q,$),R&&J.isNodeMaterial&&R.onUpdateProgram(J,fn,Wt));let eo=!1,ss=!1,Ds=!1,ve=fn.getUniforms(),nn=Wt.uniforms;if(tt.useProgram(fn.program)&&(eo=!0,ss=!0,Ds=!0),J.id!==F&&(F=J.id,ss=!0),eo||G!==L){tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ve.setValue(W,"projectionMatrix",L.projectionMatrix),ve.setValue(W,"viewMatrix",L.matrixWorldInverse);let Ye=ve.map.cameraPosition;Ye!==void 0&&Ye.setValue(W,jt.setFromMatrixPosition(L.matrixWorld)),ht.logarithmicDepthBuffer&&ve.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,ss=!0,Ds=!0)}if(Wt.needsLights&&(yn.state.sunShadowMap.length>0&&ve.setValue(W,"sunShadowMap",yn.state.sunShadowMap,rt),yn.state.directionalShadowMap.length>0&&ve.setValue(W,"directionalShadowMap",yn.state.directionalShadowMap,rt),yn.state.spotShadowMap.length>0&&ve.setValue(W,"spotShadowMap",yn.state.spotShadowMap,rt),yn.state.pointShadowMap.length>0&&ve.setValue(W,"pointShadowMap",yn.state.pointShadowMap,rt)),$.isSkinnedMesh){ve.setOptional(W,$,"bindMatrix"),ve.setOptional(W,$,"bindMatrixInverse");let Ne=$.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(W,"boneTexture",Ne.boneTexture,rt))}$.isBatchedMesh&&(ve.setOptional(W,$,"batchingTexture"),ve.setValue(W,"batchingTexture",$._matricesTexture,rt),ve.setOptional(W,$,"batchingIdTexture"),ve.setValue(W,"batchingIdTexture",$._indirectTexture,rt),ve.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&ve.setValue(W,"batchingColorTexture",$._colorsTexture,rt));let ni=nt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&k.update($,nt,fn),(ss||Wt.receiveShadow!==$.receiveShadow)&&(Wt.receiveShadow=$.receiveShadow,ve.setValue(W,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=hy()),ss){if(ve.setValue(W,"toneMappingExposure",p.toneMappingExposure),Wt.needsLights&&Dm(nn,Ds),Pt&&J.fog===!0&&bt.refreshFogUniforms(nn,Pt),bt.refreshMaterialUniforms(nn,J,at,ct,E.state.transmissionRenderTarget[L.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ne=_,Ye=0;for(let vi of E.state.lightProbeGridArray)vi.texture!==null&&(Ne.textures[Ye]=vi.texture,Ne.min[Ye]=vi.boundingBox.min,Ne.max[Ye]=vi.boundingBox.max,Ne.resolution[Ye]=vi.resolution,Ne.intensity[Ye]=vi.intensity,Ye++);for(let vi in Ne)Ne[vi].length=Ye;nn.probesSH.value=Ne.textures,nn.probesMin.value=Ne.min,nn.probesMax.value=Ne.max,nn.probesResolution.value=Ne.resolution,nn.probesIntensity.value=Ne.intensity}Nr.upload(W,hf(Wt),nn,rt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Nr.upload(W,hf(Wt),nn,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(W,"center",$.center),ve.setValue(W,"modelViewMatrix",$.modelViewMatrix),ve.setValue(W,"normalMatrix",$.normalMatrix),ve.setValue(W,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ne=J.uniformsGroups;for(let Ye=0,vi=Ne.length;Ye<vi;Ye++){let df=Ne[Ye];St.update(df,fn),St.bind(df,fn)}}return fn}function Dm(L,q){L.ambientLightColor.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Nm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,q,nt){let J=ft.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ft.get(L.texture).__webglTexture=q,ft.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let nt=ft.get(L);nt.__webglFramebuffer=q,nt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,nt=0){U=L,C=q,D=nt;let J=null,$=!1,Pt=!1;if(L){let It=ft.get(L);if(It.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),K.copy(L.viewport),V.copy(L.scissor),B=L.scissorTest,tt.viewport(K),tt.scissor(V),tt.setScissorTest(B),F=-1;return}else if(It.__webglFramebuffer===void 0)rt.setupRenderTarget(L);else if(It.__hasExternalTextures)rt.rebindTextures(L,ft.get(L.texture).__webglTexture,ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ee=L.depthTexture;if(It.__boundDepthTexture!==ee){if(ee!==null&&ft.has(ee)&&(L.width!==ee.image.width||L.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(L)}}let Ft=L.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let $t=ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[q])?J=$t[q][nt]:J=$t[q],$=!0):L.samples>0&&rt.useMultisampledRTT(L)===!1?J=ft.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[nt]:J=$t,K.copy(L.viewport),V.copy(L.scissor),B=L.scissorTest}else K.copy(pt).multiplyScalar(at).round(),V.copy(zt).multiplyScalar(at).round(),B=Ht;if(nt!==0&&(J=M),tt.bindFramebuffer(W.FRAMEBUFFER,J)&&tt.drawBuffers(L,J),tt.viewport(K),tt.scissor(V),tt.setScissorTest(B),$){let It=ft.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,nt)}else if(Pt){let It=q;for(let Ft=0;Ft<L.textures.length;Ft++){let $t=ft.get(L.textures[Ft]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ft,$t.__webglTexture,nt,It)}}else if(L!==null&&nt!==0){let It=ft.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,nt)}F=-1};function ff(L){let q=ft.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=ht.textureFormatReadable(L.format),q.__typeReadable=ht.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,nt,J,$,Pt,Vt,It=0){if(!(L&&L.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let $t=tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ft);try{let ee=L.textures[It],pe=ee.format,qt=ee.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);let fe=ff(ee);if(fe.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-J&&nt>=0&&nt<=L.height-$&&W.readPixels(q,nt,J,$,Mt.convert(pe),Mt.convert(qt),Pt)}finally{tt.bindFramebuffer(W.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(L,q,nt,J,$,Pt,Vt,It=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(q>=0&&q<=L.width-J&&nt>=0&&nt<=L.height-$){let $t=tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ft);let ee=L.textures[It],pe=ee.format,qt=ee.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);let fe=ff(ee);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ge),W.bufferData(W.PIXEL_PACK_BUFFER,Pt.byteLength,W.STREAM_READ),W.readPixels(q,nt,J,$,Mt.convert(pe),Mt.convert(qt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),tt.bindFramebuffer(W.READ_FRAMEBUFFER,$t);let Ie=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xd(W,Ie,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ge),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ge),W.deleteSync(Ie),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,nt=0){let J=Math.pow(2,-nt),$=Math.floor(L.image.width*J),Pt=Math.floor(L.image.height*J),Vt=q!==null?q.x:0,It=q!==null?q.y:0;rt.setTexture2D(L,0),tt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,Vt,It,$,Pt),tt.unbindTexture()},this.copyTextureToTexture=function(L,q,nt=null,J=null,$=0,Pt=0){let Vt,It,Ft,$t,ee,pe,qt,fe,Ge,Ie=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(nt!==null)Vt=nt.max.x-nt.min.x,It=nt.max.y-nt.min.y,Ft=nt.isBox3?nt.max.z-nt.min.z:1,$t=nt.min.x,ee=nt.min.y,pe=nt.isBox3?nt.min.z:0;else{let ve=Math.pow(2,-$);Vt=Math.floor(L.width*ve),It=Math.floor(L.height*ve),L.isDataArrayTexture?Ft=Ie.depth:L.isData3DTexture?Ft=Math.floor(Ie.depth*ve):Ft=1,$t=0,ee=0,pe=0}J!==null?(qt=J.x,fe=J.y,Ge=J.z):(qt=0,fe=0,Ge=0);let Pe=Mt.convert(q.format),un=Mt.convert(q.type),Wt;q.isData3DTexture?(rt.setTexture3D(q,0),Wt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(rt.setTexture2DArray(q,0),Wt=W.TEXTURE_2D_ARRAY):(rt.setTexture2D(q,0),Wt=W.TEXTURE_2D),tt.activeTexture(W.TEXTURE0),tt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),tt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),tt.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let yn=tt.getParameter(W.UNPACK_ROW_LENGTH),Me=tt.getParameter(W.UNPACK_IMAGE_HEIGHT),Ls=tt.getParameter(W.UNPACK_SKIP_PIXELS),fn=tt.getParameter(W.UNPACK_SKIP_ROWS),eo=tt.getParameter(W.UNPACK_SKIP_IMAGES);tt.pixelStorei(W.UNPACK_ROW_LENGTH,Ie.width),tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ie.height),tt.pixelStorei(W.UNPACK_SKIP_PIXELS,$t),tt.pixelStorei(W.UNPACK_SKIP_ROWS,ee),tt.pixelStorei(W.UNPACK_SKIP_IMAGES,pe);let ss=L.isDataArrayTexture||L.isData3DTexture,Ds=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let ve=ft.get(L),nn=ft.get(q),ni=ft.get(ve.__renderTarget),Ne=ft.get(nn.__renderTarget);tt.bindFramebuffer(W.READ_FRAMEBUFFER,ni.__webglFramebuffer),tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<Ft;Ye++)ss&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(L).__webglTexture,$,pe+Ye),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(q).__webglTexture,Pt,Ge+Ye)),W.blitFramebuffer($t,ee,$t+Vt,ee+It,qt,fe,qt+Vt,fe+It,W.DEPTH_BUFFER_BIT,W.NEAREST);tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||ft.has(L)){let ve=ft.get(L),nn=ft.get(q);tt.bindFramebuffer(W.READ_FRAMEBUFFER,I),tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let ni=0;ni<Ft;ni++)ss?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ve.__webglTexture,$,pe+ni):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ve.__webglTexture,$),Ds?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nn.__webglTexture,Pt,Ge+ni):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nn.__webglTexture,Pt),$!==0?W.blitFramebuffer($t,ee,$t+Vt,ee+It,qt,fe,qt+Vt,fe+It,W.COLOR_BUFFER_BIT,W.NEAREST):Ds?W.copyTexSubImage3D(Wt,Pt,qt,fe,Ge+ni,$t,ee,Vt,It):W.copyTexSubImage2D(Wt,Pt,qt,fe,$t,ee,Vt,It);tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ds?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(Wt,Pt,qt,fe,Ge,Vt,It,Ft,Pe,un,Ie.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Pt,qt,fe,Ge,Ie.width,Ie.height,Ft,Pe,Ie.data):W.texSubImage3D(Wt,Pt,qt,fe,Ge,Vt,It,Ft,Pe,un,Ie):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pt,qt,fe,Vt,It,Pe,un,Ie.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pt,qt,fe,Ie.width,Ie.height,Pe,Ie.data):W.texSubImage2D(W.TEXTURE_2D,Pt,qt,fe,Vt,It,Pe,un,Ie);tt.pixelStorei(W.UNPACK_ROW_LENGTH,yn),tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Me),tt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ls),tt.pixelStorei(W.UNPACK_SKIP_ROWS,fn),tt.pixelStorei(W.UNPACK_SKIP_IMAGES,eo),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),tt.unbindTexture()},this.initRenderTarget=function(L){ft.get(L).__webglFramebuffer===void 0&&rt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?rt.setTextureCube(L,0):L.isData3DTexture?rt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?rt.setTexture2DArray(L,0):rt.setTexture2D(L,0),tt.unbindTexture()},this.resetState=function(){C=0,D=0,U=null,tt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Vn=Uint8Array,Ur=Uint16Array,uy=Int32Array,ep=new Vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),np=new Vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),fy=new Vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ip=function(i,t){for(var e=new Ur(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new uy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},sp=ip(ep,2),rp=sp.b,dy=sp.r;rp[28]=258,dy[258]=28;var ap=ip(np,0),py=ap.b,PE=ap.r,ru=new Ur(32768);for(Se=0;Se<32768;++Se)$i=(Se&43690)>>1|(Se&21845)<<1,$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,ru[Se]=(($i&65280)>>8|($i&255)<<8)>>1;var $i,Se,Fa=(function(i,t,e){for(var n=i.length,s=0,r=new Ur(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ur(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ur(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[ru[u]>>c]=l}else for(o=new Ur(n),s=0;s<n;++s)i[s]&&(o[s]=ru[a[i[s]-1]++]>>15-i[s]);return o}),ka=new Vn(288);for(Se=0;Se<144;++Se)ka[Se]=8;var Se;for(Se=144;Se<256;++Se)ka[Se]=9;var Se;for(Se=256;Se<280;++Se)ka[Se]=7;var Se;for(Se=280;Se<288;++Se)ka[Se]=8;var Se,op=new Vn(32);for(Se=0;Se<32;++Se)op[Se]=5;var Se;var my=Fa(ka,9,1);var gy=Fa(op,5,1),iu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ui=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},su=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},xy=function(i){return(i+7)/8|0},vy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Vn(i.subarray(t,e))};var by=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],fi=function(i,t,e){var n=new Error(t||by[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,fi),!e)throw n;return n},yy=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,m=t.l,v=t.d,y=t.m,x=t.n;if(!s||h&&!m)return o?new Vn(0):e.subarray(0,t.b||0);o&&(e=new Vn(s*3));var g=function(pt){var zt=e.length;if(pt>zt){var Ht=new Vn(Math.max(zt*2,pt));Ht.set(e),e=Ht}};do{if(!m){h=ui(i,u,1);var b=ui(i,u+1,3);if(u+=3,b)if(b==1)m=my,v=gy,y=9,x=5;else if(b==2){var E=ui(i,u,31)+257,d=ui(i,u+10,15)+4,w=E+ui(i,u+5,31)+1;u+=14;for(var z=new Vn(w),p=new Vn(19),P=0;P<d;++P)p[fy[P]]=ui(i,u+P*3,7);u+=d*3;for(var R=iu(p),M=(1<<R)-1,I=Fa(p,R,1),P=0;P<w;){var O=I[ui(i,u,M)];u+=O&15;var S=O>>4;if(S<16)z[P++]=S;else{var C=0,D=0;for(S==16?(D=3+ui(i,u,3),u+=2,C=z[P-1]):S==17?(D=3+ui(i,u,7),u+=3):S==18&&(D=11+ui(i,u,127),u+=7);D--;)z[P++]=C}}var U=z.subarray(0,E),F=z.subarray(E);y=iu(U),x=iu(F),m=Fa(U,y,1),v=Fa(F,x,1)}else fi(1);else{var S=xy(u)+4,_=i[S-4]|i[S-3]<<8,T=S+_;if(T>s){c&&fi(0);break}l&&g(f+_),e.set(i.subarray(S,Math.min(T,S+e.length-f)),f),t.b=f+=_,t.p=u=T*8,t.f=h;continue}if(u>a){c&&fi(0);break}}l&&g(f+131072);for(var G=(1<<y)-1,K=(1<<x)-1,V=u;;V=u){var C=m[su(i,u)&G],B=C>>4;if(u+=C&15,u>a){c&&fi(0);break}if(C||fi(2),B<256)e[f++]=B;else if(B==256){V=u,m=null;break}else{var H=B-254;if(B>264){var P=B-257,j=ep[P];H=ui(i,u,(1<<j)-1)+rp[P],u+=j}var Y=v[su(i,u)&K],ct=Y>>4;Y||fi(3),u+=Y&15;var F=py[ct];if(ct>3){var j=np[ct];F+=su(i,u)&(1<<j)-1,u+=j}if(u>a){c&&fi(0);break}l&&g(f+131072);var at=f+H;if(f<F){var _t=r-F,Tt=Math.min(F,at);for(_t+f<0&&fi(3);f<Tt;++f)e[f]=n[_t+f]}for(;f<at;++f)e[f]=e[f-F]}}t.l=m,t.p=V,t.b=f,t.f=h,m&&(h=1,t.m=y,t.d=v,t.n=x)}while(!h&&(l||f<e.length));return f!=e.length&&o?vy(e,0,f):e.subarray(0,f)};var _y=new Vn(0);var My=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&fi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Sy=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function cp(i,t){var e=My(i),n=i.length-e-8,s=Sy(i);return(n<0||s>n*1032)&&fi(6,"invalid gzip data"),yy(i.subarray(e,-8),{i:2},t&&t.out||new Vn(s),t&&t.dictionary)}var Ey=typeof TextDecoder<"u"&&new TextDecoder,wy=0;try{Ey.decode(_y,{stream:!0}),wy=1}catch{}var Gt=i=>document.querySelector(i),au=i=>[...document.querySelectorAll(i)],Di=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},Re=(i,t,e)=>Math.max(t,Math.min(e,i));var LE=Math.PI*2;var Ve=matchMedia("(pointer: coarse)").matches,DE=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;var ou=i=>String(Math.floor(i)).replace(/\B(?=(\d{3})+$)/g,"\u202F");var Ay=Date.now(),el,vs,up=!1,lp=!1,cu=0,Lt={},Ty={lang:"en"},hu=()=>null,Ba=()=>null,fp=()=>null,Ry=()=>null,Cy=()=>{try{return JSON.parse(localStorage.getItem(el.key))||{}}catch{return{}}},Py=()=>{if(cu){clearTimeout(cu),cu=0;try{hu().storage.set([el.key],[JSON.stringify(Lt)]).catch(()=>{})}catch{}}};function gn(){try{localStorage.setItem(el.key,JSON.stringify(Lt))}catch{}}var Qc=i=>{try{if(!up)return;i==="game_ready"&&(lp=!0),lp&&hu().platform.sendMessage(i)}catch{}},tl=!1,bs={start(){tl=!0;try{Ba()?.game.gameplayStart()}catch{}Qc("level_started")},stop(i){if(tl){tl=!1;try{Ba()?.game.gameplayStop()}catch{}Qc(i===void 0||i?"level_completed":"level_failed")}},pause(i){if(tl){try{Ba()?.game[i?"gameplayStop":"gameplayStart"]()}catch{}Qc(i?"level_paused":"level_resumed")}},happy(i="win"){try{Ba()?.game.happytime()}catch{}try{Ni.ready&&fp()?.happyMoment(i)}catch{}Qc("player_got_achievement")}},Fr=(i,t)=>{},Ni={on:["full","demo","bridge","gamepix"].includes("app"),ready:!1,busy:!1,stop:!1,wait:!0,last:0,get ok(){return this.on&&this.ready},get frozen(){return this.busy||this.stop||this.wait},show(i,t){if(!this.on||this.busy||!this.ready)return Promise.resolve(!1);this.busy=!0;let e=Gt("#adwait");return e.className="on",new Promise(n=>{let s=a=>{this.busy=!1,e.className="",e.innerHTML="<i></i>",vs.pause(!1,"pub"),a&&(this.last=Date.now()),n(a)},r=i==="rewarded";try{Ba().ad.requestAd(i,{adStarted:()=>vs.pause(!0,"pub"),adFinished:()=>s(!0),adError:a=>{a&&a.code==="adsDisabled"&&(this.on=!1),s(!1)}})}catch{s(!1)}})},async between(i){!this.ok||i<2||Date.now()-Ay<(i<12?17e4:9e4)||Date.now()-this.last<15e4||await this.show("midgame")}},hp=0,lu=i=>{i=Math.max(hp,i),hp=i;let t=Gt("#load u");t&&(t.style.width=i+"%");try{up&&hu().setGameLoadingProgress?.(i)}catch{}try{fp()?.lifecycle.loading(Math.round(i))}catch{}try{Ry()?.updateLoadProgressZeroToOne(i/100)}catch{}};async function dp(i){el=i,vs=i.audio,Object.assign(Lt,i.defaults,Cy());let t=navigator.language||"en";lu(3),Ty.lang=i.setLang(Lt.lang||t),vs.vol.sfx=Lt.sfx??1,vs.vol.mus=Lt.mus??1,await i.load(n=>lu(10+85*Re(n,0,1))),lu(100),i.ready();let e=()=>{Ni.wait=!1,Gt("#load").className="off",setTimeout(()=>Gt("#load")?.remove(),700),i.go&&i.go(),vs.late&&setTimeout(vs.late,700)};document.addEventListener("visibilitychange",()=>{vs.pause(document.hidden,"page"),document.hidden&&Py()}),e()}var wn={a:[],l:0,t0:0,slow:0};function pp(i,t,e,n){let s=i-wn.l;if(wn.l=i,!t||s<=0||s>1500)return;if(wn.a.length||(wn.t0=i),wn.a.push(s),wn.a.length%45===0){let h=wn.a.slice(-45).sort((u,f)=>u-f)[22];wn.slow=h>27?wn.slow+1:0,wn.slow>1&&(wn.slow=0,n&&n())}if(wn.a.length<1800)return;let r=wn.a.slice().sort((h,u)=>h-u),a=r.length,o=r.reduce((h,u)=>h+u,0),c=h=>+r[Math.min(a-1,Math.floor(a*h))].toFixed(1),l=h=>r.filter(u=>u>h).length;wn.a=[],Fr("performance_sample",{game_version:"4",target_fps:60,window_ms:Math.round(i-wn.t0),active_ms:Math.round(o),frame_count:a,fps_avg:+(a/o*1e3).toFixed(1),fps_p10:+(1e3/c(.9)).toFixed(1),frame_time_p50_ms:c(.5),frame_time_p95_ms:c(.95),frame_time_p99_ms:c(.99),frame_time_max_ms:c(1),frames_over_50ms:l(50),frames_over_100ms:l(100),frames_over_250ms:l(250),frames_over_500ms:l(500),frames_over_1000ms:l(1e3),quality:e})}var Ms={};Om(Ms,{apply:()=>Vr,couche:()=>Uy,duck:()=>Dy,engine:()=>ky,late:()=>Ly,layer:()=>Oy,loop:()=>Wr,music:()=>Zs,pause:()=>Ny,play:()=>ce,play3:()=>zy,preload:()=>du,racer:()=>By,setup:()=>fu,temps:()=>Fy,unlock:()=>In,vol:()=>Gr});var Kt=null,kr,_s,Br,xe=null,ys=null,ln={},zi=new Set,uu={};var Gr={sfx:1,mus:1},gp=[],Ga={},Hr={};function fu(i){gp=i.sfx,Ga=i.music,Hr=i.levels||{}}var Iy=async i=>{let t=window.__SND&&window.__SND[i];if(t){let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}let e=await fetch(`sounds/${i}.mp3`);if(!e.ok)throw 0;return e.arrayBuffer()};async function xp(i,t){let e=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),n=0;await Promise.all(i.map(async s=>{try{let r=await Iy(s);ln[s]=await new Promise((a,o)=>{let c=e.decodeAudioData(r,a,o);c&&c.catch&&c.catch(o)})}catch{}t&&t(++n/i.length)}))}var du=i=>xp(gp,i);async function Ly(){for(let i in Ga)ln[i]||await xp([i]),ys===i&&(xe=null,Zs(i))}function In(){if(Kt){Kt.state!=="running"&&!zi.size&&Kt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(i&&(Kt=new i,kr=Kt.createDynamicsCompressor(),kr.threshold.value=-10,kr.ratio.value=4,kr.connect(Kt.destination),_s=Kt.createGain(),Br=Kt.createGain(),_s.connect(kr),Br.connect(kr),Vr(),zi.size&&Kt.suspend(),ys)){let t=ys;ys=null,Zs(t)}}var nl=1;function Vr(){if(!Kt)return;let i=Kt.currentTime;_s.gain.setTargetAtTime(Gr.sfx*.85,i,.03),Br.gain.setTargetAtTime(Gr.mus*.42*nl,i,nl<1?.05:.16)}function Dy(i){i!==nl&&(nl=i,Vr())}function Ny(i,t="x"){i?zi.add(t):zi.delete(t),Kt&&(zi.size?Kt.suspend():Kt.resume())}function ce(i,t=1,e=1,n=.05){if(window.__son&&window.__son(i,(Hr[i]??.6)*t,e),!Kt||!ln[i]||zi.size)return;let s=Kt.currentTime;if(uu[i]&&s-uu[i]<.035)return;uu[i]=s;let r=Kt.createBufferSource(),a=Kt.createGain();r.buffer=ln[i],r.playbackRate.value=e*(1+(Math.random()-.5)*2*n),a.gain.value=(Hr[i]??.6)*t,r.connect(a),a.connect(_s),r.start()}function zy(i,t=1,e=0,n=1,s=0){if(window.__son&&t>.01&&window.__son(i,(Hr[i]??.6)*t*(s?.6:1),n),!Kt||!ln[i]||zi.size||t<.01)return;let r=Kt.currentTime,a=Kt.createBufferSource(),o=Kt.createGain();a.buffer=ln[i],a.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=(Hr[i]??.6)*t;let c=a;if(s){let l=Kt.createBiquadFilter();l.type="lowpass",l.frequency.value=s,a.connect(l),c=l}if(Kt.createStereoPanner){let l=Kt.createStereoPanner();l.pan.value=Math.max(-1,Math.min(1,e)),c.connect(l),c=l}c.connect(o),o.connect(_s),a.start()}var mp={};function Wr(i,t,e=1){if(!Kt||!ln[i])return;let n=mp[i];if(!n){if(t<.01)return;let s=Kt.createBufferSource(),r=Kt.createGain();s.buffer=ln[i],s.loop=!0,s.loopStart=.06,s.loopEnd=ln[i].duration-.08,r.gain.value=0,s.connect(r),r.connect(_s),s.start(0,.06),n=mp[i]={s,a:r}}n.a.gain.setTargetAtTime((Hr[i]??.6)*t,Kt.currentTime,.12),n.s.playbackRate.setTargetAtTime(e,Kt.currentTime,.1)}function Zs(i,t=1){if(ys===i&&xe){xe.playbackRate.setTargetAtTime(t,Kt.currentTime,.3);return}if(ys=i,!Kt)return;if(xe){let n=xe;n.g.gain.setTargetAtTime(0,Kt.currentTime,.15),n.g2&&n.g2.gain.setTargetAtTime(0,Kt.currentTime,.15);for(let s in n.m||{})n.m[s].g.gain.setTargetAtTime(0,Kt.currentTime,.15);setTimeout(()=>{try{n.stop(),n.s2&&n.s2.stop();for(let s in n.m||{})n.m[s].s.stop()}catch{}},700),xe=null}if(!i||!ln[i])return;let e=Ga[i];xe=Kt.createBufferSource(),xe.g=Kt.createGain(),xe.buffer=ln[i],xe.loop=!0,xe.loopStart=e.pad,xe.loopEnd=e.pad+e.len,xe.playbackRate.value=t,xe.connect(xe.g),xe.g.connect(Br),xe.start(0,e.pad),xe.t0=Kt.currentTime}function Oy(i,t){if(!Kt||!xe||!ln[i]||zi.size)return;let e=Ga[ys];if(xe.l!==i){if(t<.01)return;let n=Kt.createBufferSource(),s=Kt.createGain();n.buffer=ln[i],n.loop=!0,n.loopStart=e.pad,n.loopEnd=e.pad+e.len,s.gain.value=0,n.connect(s),s.connect(Br),n.start(0,e.pad+(Kt.currentTime-xe.t0)%e.len),xe.l=i,xe.s2=n,xe.g2=s}xe.g2.gain.setTargetAtTime(t,Kt.currentTime,.6)}function Uy(i,t,e=.35){if(!Kt||!xe||!ln[i]||zi.size)return;let n=Ga[ys];xe.m||(xe.m={});let s=xe.m[i];if(!s){if(t<.01)return;let r=Kt.createBufferSource(),a=Kt.createGain();r.buffer=ln[i],r.loop=!0,r.loopStart=n.pad,r.loopEnd=n.pad+n.len,a.gain.value=0,r.connect(a),a.connect(Br);let o=Kt.currentTime+.03;r.start(o,n.pad+(o-xe.t0)%n.len),s=xe.m[i]={s:r,g:a,v:-1}}s.v!==t&&(s.v=t,s.g.gain.setTargetAtTime(t,Kt.currentTime,e))}var Fy=()=>Kt&&xe&&Kt.state==="running"?Kt.currentTime-xe.t0:-1;function vp(i,t,e){let n=null;return(s,r,a,o,c)=>{if(!Kt||zi.size||!ln[i])return;if(!n){if(!a)return;let h=Kt.createBufferSource(),u=Kt.createBiquadFilter(),f=Kt.createGain(),m=Kt.createStereoPanner?Kt.createStereoPanner():null;h.buffer=ln[i],h.loop=!0,h.loopStart=2,h.loopEnd=4,u.type="lowpass",u.Q.value=e,f.gain.value=0,h.connect(u),u.connect(f),m?(f.connect(m),m.connect(_s)):f.connect(_s),h.start(0,2),n={s:h,f:u,g:f,p:m}}let l=Kt.currentTime;n.s.playbackRate.setTargetAtTime(s/t,l,c),n.f.frequency.setTargetAtTime(r,l,.05),n.g.gain.setTargetAtTime(a,l,.07),n.p&&n.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,o)),l,.08)}}function ky(i=1){let t=vp("eng",72,1.2);return{set(e,n,s){t(48+74*e,380+1300*e+900*n,s?(.16+.2*n+.09*e)*i:0,0,.06)}}}function By(i=1){let t=vp("rac",220,1);return{set(e,n,s,r=0,a=1){t((92+330*e)*a,700+4200*e*(.45+.55*n),s?(.15+.17*n+.07*e)*i*(typeof s=="number"?s:1):0,r,.035)}}}var qr=["en","fr","es","pt","de","it","nl","pl","tr","id"],$s=0,il={play:["PLAY","JOUER","JUGAR","JOGAR","SPIELEN","GIOCA","SPELEN","GRAJ","OYNA","MAIN"],again:["PLAY AGAIN","REJOUER","OTRA VEZ","DE NOVO","NOCHMAL","ANCORA","OPNIEUW","JESZCZE RAZ","TEKRAR","MAIN LAGI"],home:["HOME","ACCUEIL","INICIO","IN\xCDCIO","START","HOME","START","MENU","ANA MEN\xDC","BERANDA"],back:["BACK","RETOUR","VOLVER","VOLTAR","ZUR\xDCCK","INDIETRO","TERUG","WSTECZ","GER\u0130","KEMBALI"],pz:["PAUSED","PAUSE","PAUSA","PAUSA","PAUSE","PAUSA","PAUZE","PAUZA","DURAKLATILDI","JEDA"],pzR:["RESUME","REPRENDRE","CONTINUAR","CONTINUAR","WEITER","RIPRENDI","VERDER","WZN\xD3W","DEVAM ET","LANJUT"],pzQ:["QUIT","QUITTER","SALIR","SAIR","BEENDEN","ESCI","STOPPEN","WYJD\u0179","\xC7IK","KELUAR"],snd:["SOUND","SONS","SONIDO","SOM","TON","SUONI","GELUID","D\u0179WI\u0118K","SES","SUARA"],mus:["MUSIC","MUSIQUE","M\xDASICA","M\xDASICA","MUSIK","MUSICA","MUZIEK","MUZYKA","M\xDCZ\u0130K","MUSIK"],lng:["LANGUAGE","LANGUE","IDIOMA","IDIOMA","SPRACHE","LINGUA","TAAL","J\u0118ZYK","D\u0130L","BAHASA"],ctl:["CONTROLS","MANETTE","CONTROLES","CONTROLES","STEUERUNG","COMANDI","BESTURING","STEROWANIE","KONTROL","KONTROL"],senL:["GENTLE","DOUCE","SUAVE","SUAVE","SANFT","DOLCE","RUSTIG","\u0141AGODNA","YUMU\u015EAK","HALUS"],senH:["FAST","RAPIDE","R\xC1PIDA","R\xC1PIDA","SCHNELL","RAPIDA","SNEL","SZYBKA","HIZLI","CEPAT"],watch:["WATCH AN AD","REGARDER UNE PUB","VER UN ANUNCIO","VER UM AN\xDANCIO","WERBUNG ANSEHEN","GUARDA UN ANNUNCIO","BEKIJK EEN AD","OBEJRZYJ REKLAM\u0118","REKLAM \u0130ZLE","TONTON IKLAN"],noad:["No ad right now","Pas de pub pour le moment","No hay anuncio ahora","Sem an\xFAncio agora","Gerade keine Werbung","Nessun annuncio ora","Nu geen advertentie","Brak reklamy teraz","\u015Eu an reklam yok","Belum ada iklan"],lvl:["LEVEL","NIVEAU","NIVEL","N\xCDVEL","LEVEL","LIVELLO","LEVEL","POZIOM","SEV\u0130YE","LEVEL"],mis:["MISSIONS","MISSIONS","MISIONES","MISS\xD5ES","MISSIONEN","MISSIONI","MISSIES","MISJE","G\xD6REVLER","MISI"],gift:["DAILY GIFT","CADEAU DU JOUR","REGALO DIARIO","PRESENTE DO DIA","TAGES\xADGESCHENK","REGALO DEL GIORNO","DAGCADEAU","PREZENT DNIA","G\xDCN\xDCN HED\u0130YES\u0130","HADIAH HARIAN"],day:["DAY {n}","JOUR {n}","D\xCDA {n}","DIA {n}","TAG {n}","GIORNO {n}","DAG {n}","DZIE\u0143 {n}","{n}. G\xDCN","HARI {n}"],free:["FREE","GRATUIT","GRATIS","GR\xC1TIS","GRATIS","GRATIS","GRATIS","ZA DARMO","BEDAVA","GRATIS"],neu:["NEW!","NOUVEAU !","\xA1NUEVO!","NOVO!","NEU!","NOVIT\xC0!","NIEUW!","NOWE!","YEN\u0130!","BARU!"],ok:["OK","OK","OK","OK","OK","OK","OK","OK","TAMAM","OK"],you:["YOU","TOI","T\xDA","VOC\xCA","DU","TU","JIJ","TY","SEN","KAMU"],go:["GO!","PARTEZ !","\xA1YA!","J\xC1!","LOS!","VIA!","GO!","START!","BA\u015ELA!","MULAI!"],chest:["CHEST","COFFRE","COFRE","BA\xDA","TRUHE","FORZIERE","KIST","SKRZYNIA","SANDIK","PETI"],chestS:["3 keys open it. Next prize:","3 cl\xE9s pour l\u2019ouvrir. Prochain cadeau :","3 llaves para abrirlo. Pr\xF3ximo premio:","3 chaves para abrir. Pr\xF3ximo pr\xEAmio:","3 Schl\xFCssel \xF6ffnen sie. N\xE4chster Preis:","3 chiavi per aprirlo. Prossimo premio:","3 sleutels om te openen. Volgende prijs:","3 klucze j\u0105 otwieraj\u0105. Nast\u0119pna nagroda:","3 anahtar a\xE7ar. S\u0131radaki \xF6d\xFCl:","3 kunci membukanya. Hadiah berikutnya:"],open:["OPEN","OUVRIR","ABRIR","ABRIR","\xD6FFNEN","APRI","OPENEN","OTW\xD3RZ","A\xC7","BUKA"],need:["Level {n}","Niveau {n}","Nivel {n}","N\xEDvel {n}","Level {n}","Livello {n}","Level {n}","Poziom {n}","Seviye {n}","Level {n}"],poor:["Not enough coins yet","Pas encore assez de pi\xE8ces","A\xFAn te faltan monedas","Ainda faltam moedas","Noch nicht genug M\xFCnzen","Non hai ancora abbastanza monete","Nog niet genoeg munten","Jeszcze za ma\u0142o monet","Hen\xFCz yeterli para yok","Koin belum cukup"],up:["LEVEL {n}!","NIVEAU {n} !","\xA1NIVEL {n}!","N\xCDVEL {n}!","LEVEL {n}!","LIVELLO {n}!","LEVEL {n}!","POZIOM {n}!","SEV\u0130YE {n}!","LEVEL {n}!"],owned:["Yours!","\xC0 toi !","\xA1Tuyo!","\xC9 seu!","Geh\xF6rt dir!","\xC8 tuo!","Van jou!","Twoje!","Senin!","Milikmu!"],key2:["Pop the balloons to get keys","\xC9clate les ballons pour gagner des cl\xE9s","Explota globos para ganar llaves","Estoure bal\xF5es para ganhar chaves","Lass Ballons platzen und hol dir Schl\xFCssel","Scoppia i palloncini per avere chiavi","Prik ballonnen door voor sleutels","Przebijaj balony i zbieraj klucze","Balonlar\u0131 patlat, anahtar kazan","Letuskan balon untuk dapat kunci"],dbl:["COINS \xD7 2","PI\xC8CES \xD7 2","MONEDAS \xD7 2","MOEDAS \xD7 2","M\xDCNZEN \xD7 2","MONETE \xD7 2","MUNTEN \xD7 2","MONETY \xD7 2","PARA \xD7 2","KOIN \xD7 2"],take:["TAKE IT","PRENDRE","RECOGER","PEGAR","NEHMEN","PRENDI","PAKKEN","ODBIERZ","AL","AMBIL"],tmr:["COME BACK TOMORROW","REVIENS DEMAIN","VUELVE MA\xD1ANA","VOLTE AMANH\xC3","KOMM MORGEN WIEDER","TORNA DOMANI","KOM MORGEN TERUG","WR\xD3\u0106 JUTRO","YARIN Y\u0130NE GEL","KEMBALI BESOK"],you1:["Best: {n}","Record : {n}","R\xE9cord: {n}","Recorde: {n}","Rekord: {n}","Record: {n}","Record: {n}","Rekord: {n}","Rekor: {n}","Rekor: {n}"],newCar:["New car","Nouvelle voiture","Coche nuevo","Carro novo","Neues Auto","Nuova auto","Nieuwe auto","Nowe auto","Yeni araba","Mobil baru"],cam:["CAMERA","CAM\xC9RA","C\xC1MARA","C\xC2MERA","KAMERA","CAMERA","CAMERA","KAMERA","KAMERA","KAMERA"],red:["RED","ROUGES","ROJOS","VERMELHOS","ROT","ROSSI","ROOD","CZERWONI","KIRMIZI","MERAH"],blue:["BLUE","BLEUS","AZULES","AZUIS","BLAU","BLU","BLAUW","NIEBIESCY","MAV\u0130","BIRU"]};function bp(i){for(let t in i)il[t]=i[t]}function sl(i){let t=qr.indexOf(String(i).slice(0,2).toLowerCase());return $s=t<0?0:t,document.documentElement.lang=qr[$s],qr[$s]}var rl=()=>qr[$s],kt=(i,t)=>{let e=il[i]?il[i][$s]??il[i][0]:i;if(t)for(let n in t)e=e.replace(`{${n}}`,t[n]);return t&&t.n==1&&$s<4&&(e=e.replace(/(^|\s)1 (\p{L}+)( [\p{L}]+)?/u,(n,s,r,a)=>r==="fois"?n:/^ve[cz]es$/.test(r)?s+"1 vez"+(a||""):/s$/.test(r)?s+"1 "+(/(ches|xes|sses)$/.test(r)?r.slice(0,-2):r.slice(0,-1))+(a&&$s>0&&/s$/.test(a)?a.slice(0,-1):a||""):n)),e.replace(/ ([!?:»])/g,"\xA0$1")},yp=i=>{try{let t=new Intl.DisplayNames([i],{type:"language"}).of(i);return t[0].toLocaleUpperCase(i)+t.slice(1)}catch{return i.toUpperCase()}};var Gy={pause:'<path d="M30 20v60M70 20v60" stroke-width="20"/>',play:'<path d="M28 14v72l58-36z" fill="currentColor" stroke-width="10"/>',snd:'<path d="M12 38v24h18l24 20V18L30 38z" fill="currentColor"/><path d="M68 34a22 22 0 0 1 0 32M80 22a40 40 0 0 1 0 56"/>',mus:'<path d="M36 74V22l44-9v52"/><circle cx="25" cy="74" r="11" fill="currentColor"/><circle cx="69" cy="65" r="11" fill="currentColor"/>',lng:'<circle cx="50" cy="50" r="38"/><path d="M12 50h76M50 12c-22 22-22 54 0 76M50 12c22 22 22 54 0 76"/>',ctl:'<path d="M8 28h40M76 28h16M8 72h16M52 72h40"/><circle cx="62" cy="28" r="13"/><circle cx="38" cy="72" r="13"/>',home:'<path d="M10 50L50 14l40 36M22 44v42h56V44"/>',back:'<path d="M62 16L28 50l34 34" stroke-width="15"/>',x:'<path d="M22 22l56 56M78 22L22 78" stroke-width="15"/>',coin:'<circle cx="50" cy="50" r="42" fill="#ffc928" stroke="#c9780a" stroke-width="8"/><circle cx="50" cy="50" r="26" fill="none" stroke="#fff3b0" stroke-width="7"/>',gift:'<path d="M14 44h72v44H14z" fill="#ff4f7b" stroke="#a81d48"/><path d="M8 28h84v18H8z" fill="#ff7a9b" stroke="#a81d48"/><path d="M50 28v60" stroke="#ffe14a" stroke-width="13"/><path d="M50 26C40 4 14 8 24 24zM50 26C60 4 86 8 76 24z" fill="#ffe14a" stroke="#c9780a"/>',star:'<path d="M50 8l12 27 30 3-22 20 6 30-26-15-26 15 6-30L8 38l30-3z" fill="#ffd23c" stroke="#c9780a"/>',ad:'<rect x="8" y="20" width="84" height="60" rx="14" fill="currentColor" stroke="none"/><path d="M42 36v28l24-14z" fill="var(--adi,#fff)" stroke="none"/>',lock:'<path d="M30 46V32a20 20 0 0 1 40 0v14"/><rect x="20" y="46" width="60" height="42" rx="9" fill="currentColor"/>',check:'<path d="M16 54l24 24 44-52" stroke-width="16"/>',full:'<path d="M12 36V12h24M64 12h24v24M88 64v24H64M36 88H12V64"/>',bolt:'<path d="M58 6L18 56h26l-6 38 44-54H54z" fill="currentColor"/>',target:'<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="12" fill="currentColor"/>',user:'<circle cx="50" cy="32" r="18" fill="currentColor"/><path d="M14 90c0-24 16-34 36-34s36 10 36 34z" fill="currentColor"/>',users:'<circle cx="32" cy="34" r="15" fill="currentColor"/><path d="M4 86c0-20 12-30 28-30s28 10 28 30z" fill="currentColor"/><circle cx="70" cy="30" r="13" fill="currentColor"/><path d="M62 52c20-4 34 8 34 28H70" fill="currentColor"/>',crown:'<path d="M10 78V28l22 20L50 14l18 34 22-20v50z" fill="#ffd23c" stroke="#b86a00"/>',key:'<circle cx="50" cy="28" r="18" fill="none" stroke="#ffd23c" stroke-width="13"/><path d="M50 46v44M50 68h18M50 84h14" stroke="#ffd23c" stroke-width="13"/>',heart:'<path d="M50 88C10 58 8 34 24 22c12-8 22 0 26 10 4-10 14-18 26-10 16 12 14 36-26 66z" fill="#ff3d6e" stroke="#a81d48"/>',left:'<path d="M64 14L28 50l36 36" stroke-width="17"/>',right:'<path d="M36 14l36 36-36 36" stroke-width="17"/>',list:'<path d="M12 24l8 8 14-16M12 66l8 8 14-16M50 26h38M50 70h38" stroke-width="12"/>',chest:'<path d="M12 46q0-28 24-28h28q24 0 24 28z" fill="#e0862a" stroke="#7a3f10"/><path d="M12 46h76v38H12z" fill="#c96f1a" stroke="#7a3f10"/><path d="M40 40h20v20H40z" fill="#ffd23c" stroke="#7a3f10"/>',jump:'<path d="M50 84V26M22 50l28-30 28 30" stroke-width="17"/>',wing:'<path d="M12 82V52C12 26 34 12 62 12h28c0 12-8 20-20 21h12c-2 11-11 17-23 17h10c-3 10-12 15-23 15h7c-4 9-14 13-25 13-6 0-10 1-16 4z" fill="currentColor" stroke-width="6"/>',cam:'<path d="M10 30h18l8-12h28l8 12h18v52H10z" fill="currentColor"/><circle cx="50" cy="54" r="15" stroke="var(--ic,#fff)"/>'},Qi=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${Gy[i]}</svg>`;var al=null,ol=()=>Gt("#sheet").className!=="";function _p(i,t,e={}){let n=Gt("#sheet");return n.innerHTML=`<header><button class="x" aria-label="${kt("back")}">${Qi("back")}</button><h2>${i}</h2><div class="hr">${e.right||""}</div></header><div class="body">${t}</div>`,n.className="on "+(e.cls||""),al=e.close||null,n.querySelector(".x").onclick=()=>{ce("click"),Mp()},n}function Mp(){let i=al;al=null,Gt("#sheet").className="",i&&i()}var gu=[],pu=0;function Sp(i){gu.push(i),xu()}function xu(){if(pu>1||!gu.length)return;pu++;let i=Di("div","toast",gu.shift());Gt("#toasts").append(i),setTimeout(()=>{i.classList.add("bye"),setTimeout(()=>{i.remove(),pu--,xu()},260)},2600),setTimeout(xu,350)}var vu=5,Hy=()=>{let i=((Lt.sen||vu)-1)/8;return{r:96-60*i,e:1.6-.6*i,v:Math.min(1,.78+.44*i)}},Ep=()=>({on:!1,id:-1,x:0,z:0,bx:0,by:0,kx:0,ky:0,r:60});function bu(i,t,e){let n=Hy(),s=i.r=n.r,r=t-i.bx,a=e-i.by,o=Math.hypot(r,a);if(o>s*1.45){let h=(o-s*1.45)/o;i.bx+=r*h,i.by+=a*h,r=t-i.bx,a=e-i.by,o=Math.hypot(r,a)}let c=o<5?0:Math.min(1,o/s)**n.e*n.v,l=o?Math.min(o,s)/o:0;return i.kx=r*l,i.ky=a*l,i.x=o?r/o*c:0,i.z=o?a/o*c:0,c}var yu=i=>{i.on=!1,i.id=-1,i.x=i.z=0};function wp(i,t){i.className="joy"+(t.on?" on":""),t.on&&(i.style.transform=`translate(${t.bx}px,${t.by}px)`,i.style.setProperty("--r",t.r+"px"),i.firstElementChild.style.transform=`translate(${t.kx}px,${t.ky}px)`)}function cl(i){i.innerHTML=`<div class="sen"><button data-d="-1" aria-label="-">\u2212</button><div><input type="range" min="1" max="9" step="1" aria-label="${kt("ctl")}"><p><span>${kt("senL")}</span><b></b><span>${kt("senH")}</span></p></div><button data-d="1" aria-label="+">+</button></div>`;let t=i.querySelector("input"),e=i.querySelector(".sen b"),n=()=>{t.value=Lt.sen||vu,e.textContent=t.value,t.style.setProperty("--p",(t.value-1)/8*100+"%")},s=r=>{Lt.sen=Re(r,1,9),gn(),n()};t.oninput=()=>s(+t.value),i.querySelectorAll("button").forEach(r=>r.onclick=()=>{ce("click"),s((Lt.sen||vu)+ +r.dataset.d)}),n()}var mu=(i,t,e,n)=>`<button id="${i}" class="${n?"off":""}">${Qi(t)}<b>${kt(e)}</b></button>`;function Ap(i,t){let e=i.querySelector("#tS"),n=i.querySelector("#tM"),s=i.querySelector("#tL"),r=i.querySelector("#tF");e.onclick=()=>{Lt.sfx=Lt.sfx?0:1,Gr.sfx=Lt.sfx,Vr(),gn(),e.className=Lt.sfx?"":"off",ce("click")},n.onclick=()=>{Lt.mus=Lt.mus?0:1,Gr.mus=Lt.mus,Vr(),gn(),n.className=Lt.mus?"":"off",ce("click")},s.onclick=()=>{ce("click"),_p(kt("lng"),`<div class="langs">${qr.map(o=>`<button data-l="${o}" class="${o===rl()?"cur":""}">${yp(o)}</button>`).join("")}</div>`,{close:t}).querySelectorAll("[data-l]").forEach(o=>o.onclick=()=>{ce("click"),Lt.lang=sl(o.dataset.l),gn(),document.dispatchEvent(new Event("langue")),Mp()})},r&&(r.onclick=()=>{ce("click");try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}})}var Tp=()=>`<div class="tog">${mu("tS","snd","snd",!Lt.sfx)}${mu("tM","mus","mus",!Lt.mus)}${mu("tL","lng","lng")}</div>${Ve?'<div id="tC"></div>':""}`;function _u(i={}){let t=_p(kt("ctl"),`<div class="pzb">${Tp()}${i.extra||""}</div>`,{cls:"mid",close:i.close});return Ap(t,()=>_u(i)),Ve&&cl(t.querySelector("#tC")),i.wire&&i.wire(t),t}var Qs=null,Xr=()=>!!Qs;function Mu(i){let t=!Qs;Qs=i;let e=Gt("#sheet");t&&bs.pause(!0),e.innerHTML=`<div class="body"><div class="pzb"><h2>${kt("pz")}</h2>${i.info?`<p>${i.info}</p>`:""}<button id="pzR" class="go">${Qi("play")}${kt("pzR")}</button>${Tp()}${i.extra||""}<button id="pzQ">${kt("pzQ")}</button></div></div>`,e.className="on mid pz",al=null,Ap(e,()=>Mu(i)),Ve&&cl(e.querySelector("#tC")),Gt("#pzR").onclick=Rp,Gt("#pzQ").onclick=()=>{ce("click"),Qs=null,e.className="",i.quit()},Ve||Gt("#pzR").focus({preventScroll:!0}),i.wire&&i.wire(e)}function Rp(){if(!Qs)return;let i=Qs;Qs=null,In(),ce("click"),Gt("#sheet").className="",bs.pause(!1),i.resume&&i.resume()}function Cp(i){addEventListener("keydown",t=>{if(!(t.repeat||t.target&&t.target.tagName==="INPUT"&&t.target.type!=="range"||t.code!=="Escape"&&t.code!=="KeyP")){if(Gt("#sheet").classList.contains("pz"))return Rp();if(ol()){Gt("#sheet .x")?.click();return}i()}}),document.addEventListener("visibilitychange",()=>{document.hidden&&!Ni.busy&&!ol()&&i()})}bp({no3d:["Your browser can\u2019t show this 3D game. Turn on hardware acceleration in its settings, or try another browser.","Ton navigateur n\u2019arrive pas \xE0 afficher ce jeu en 3D. Active l\u2019acc\xE9l\xE9ration mat\xE9rielle dans ses r\xE9glages, ou essaie un autre navigateur.","Tu navegador no puede mostrar este juego en 3D. Activa la aceleraci\xF3n por hardware en los ajustes o prueba otro navegador.","Seu navegador n\xE3o consegue mostrar este jogo 3D. Ative a acelera\xE7\xE3o de hardware nas configura\xE7\xF5es ou tente outro navegador.","Dein Browser kann dieses 3D-Spiel nicht anzeigen. Schalte die Hardwarebeschleunigung in den Einstellungen ein oder nimm einen anderen Browser.","Il tuo browser non riesce a mostrare questo gioco 3D. Attiva l\u2019accelerazione hardware nelle impostazioni o prova un altro browser.","Je browser kan dit 3D-spel niet tonen. Zet hardwareversnelling aan in de instellingen of probeer een andere browser.","Twoja przegl\u0105darka nie mo\u017Ce wy\u015Bwietli\u0107 tej gry 3D. W\u0142\u0105cz akceleracj\u0119 sprz\u0119tow\u0105 w ustawieniach lub u\u017Cyj innej przegl\u0105darki.","Taray\u0131c\u0131n bu 3D oyunu g\xF6steremiyor. Ayarlardan donan\u0131m h\u0131zland\u0131rmay\u0131 a\xE7 veya ba\u015Fka bir taray\u0131c\u0131 dene.","Browser kamu tidak bisa menampilkan game 3D ini. Nyalakan akselerasi hardware di pengaturan atau coba browser lain."],keys:["KEYS","TOUCHES","TECLAS","TECLAS","TASTEN","TASTI","TOETSEN","KLAWISZE","TU\u015ELAR","TOMBOL"],btns:["BUTTONS","BOUTONS","BOTONES","BOT\xD5ES","KN\xD6PFE","PULSANTI","KNOPPEN","PRZYCISKI","D\xDC\u011EMELER","TOMBOL"],k_av:["Forward","Avancer","Avanzar","Avan\xE7ar","Vorw\xE4rts","Avanti","Vooruit","Naprz\xF3d","\u0130leri","Maju"],k_ar:["Back","Reculer","Retroceder","Recuar","Zur\xFCck","Indietro","Achteruit","W ty\u0142","Geri","Mundur"],k_ga:["Left","Gauche","Izquierda","Esquerda","Links","Sinistra","Links","W lewo","Sol","Kiri"],k_dr:["Right","Droite","Derecha","Direita","Rechts","Destra","Rechts","W prawo","Sa\u011F","Kanan"],k_heros:["Hero","H\xE9ros","H\xE9roe","Her\xF3i","Held","Eroe","Held","Bohater","Kahraman","Pahlawan"],k_press:["Press a key or a mouse button","Appuie sur une touche ou un bouton de souris","Pulsa una tecla o un bot\xF3n del rat\xF3n","Aperte uma tecla ou um bot\xE3o do mouse","Dr\xFCcke eine Taste oder Maustaste","Premi un tasto o un pulsante del mouse","Druk op een toets of muisknop","Naci\u015Bnij klawisz lub przycisk myszy","Bir tu\u015Fa veya fare d\xFC\u011Fmesine bas","Tekan tombol keyboard atau mouse"],k_choix:["Click a key to change it","Clique sur une touche pour la changer","Haz clic en una tecla para cambiarla","Clique em uma tecla para mud\xE1-la","Klicke auf eine Taste, um sie zu \xE4ndern","Clicca su un tasto per cambiarlo","Klik op een toets om die te wijzigen","Kliknij klawisz, aby go zmieni\u0107","De\u011Fi\u015Ftirmek i\xE7in bir tu\u015Fa t\u0131kla","Klik tombol untuk mengubahnya"],k_non:["This key can\u2019t be used","Cette touche n\u2019est pas utilisable","No se puede usar esta tecla","Esta tecla n\xE3o pode ser usada","Diese Taste geht nicht","Questo tasto non si pu\xF2 usare","Deze toets kan niet","Tego klawisza nie mo\u017Cna u\u017Cy\u0107","Bu tu\u015F kullan\u0131lamaz","Tombol ini tidak bisa dipakai"],k_reset:["RESET","PAR D\xC9FAUT","RESTABLECER","RESTAURAR","ZUR\xDCCKSETZEN","RIPRISTINA","HERSTELLEN","PRZYWR\xD3\u0106","SIFIRLA","ATUR ULANG"],k_drag:["Drag the buttons where you want them","D\xE9place les boutons o\xF9 tu veux","Arrastra los botones donde quieras","Arraste os bot\xF5es para onde quiser","Zieh die Kn\xF6pfe, wohin du willst","Trascina i pulsanti dove vuoi","Sleep de knoppen waar je wilt","Przeci\u0105gnij przyciski, gdzie chcesz","D\xFC\u011Fmeleri istedi\u011Fin yere s\xFCr\xFCkle","Geser tombol ke tempat yang kamu mau"],v_moto:["SPEEDER","MOTO","MOTO","MOTO","GLEITER","MOTO","ZWEEFFIETS","\u015ACIGACZ","MOTOR","MOTOR"],v_marcheur:["WALKER","MARCHEUR","CAMINANTE","ANDADOR","L\xC4UFER","CAMMINATORE","LOPER","KROCZ\u0104CY","Y\xDCR\xDCYEN","PEJALAN"],v_chasseur:["FIGHTER","CHASSEUR","CAZA","CA\xC7A","J\xC4GER","CACCIA","JAGER","MY\u015ALIWIEC","SAVA\u015E U\xC7A\u011EI","JET TEMPUR"],t_assaut:["ASSAULT","ASSAUT","ASALTO","ASSALTO","STURM","ASSALTO","AANVAL","SZTURM","H\xDCCUM","SERBU"],t_lourd:["HEAVY","LOURD","PESADO","PESADO","SCHWER","PESANTE","ZWAAR","CI\u0118\u017BKI","A\u011EIR","BERAT"],t_eclaireur:["SCOUT","\xC9CLAIREUR","EXPLORADOR","BATEDOR","SP\xC4HER","ESPLORATORE","VERKENNER","ZWIADOWCA","\u0130ZC\u0130","PENGINTAI"],t_tireur:["SNIPER","TIREUR","TIRADOR","ATIRADOR","SNIPER","CECCHINO","SNIPER","SNAJPER","N\u0130\u015EANCI","PENEMBAK"],d_assaut:["Blaster rifle, rocket","Fusil laser, roquette","Fusil l\xE1ser, cohete","Fuzil laser, foguete","Lasergewehr, Rakete","Fucile laser, razzo","Lasergeweer, raket","Karabin laserowy, rakieta","Lazer t\xFCfe\u011Fi, roket","Senapan laser, roket"],d_lourd:["Rotary gun, shield","Mitrailleuse, bouclier","Ametralladora, escudo","Metralhadora, escudo","Drehkanone, Schild","Mitragliatrice, scudo","Draaikanon, schild","Karabin obrotowy, tarcza","D\xF6ner top, kalkan","Senapan putar, perisai"],d_eclaireur:["Scatter gun, jet dash","Fusil \xE0 \xE9clats, propulseur","Escopeta, propulsor","Espingarda, propulsor","Streuwaffe, D\xFCsensprung","Fucile a pompa, propulsore","Hagelgeweer, jetsprong","Strzelba, dopalacz","Sa\xE7ma t\xFCfe\u011Fi, jet at\u0131l\u0131\u015F\u0131","Senapan sebar, lompat jet"],d_tireur:["Long rifle, scanner","Fusil de pr\xE9cision, balise","Rifle de precisi\xF3n, esc\xE1ner","Fuzil de precis\xE3o, scanner","Pr\xE4zisionsgewehr, Scanner","Fucile di precisione, scanner","Precisiegeweer, scanner","Karabin wyborowy, skaner","Keskin ni\u015Fanc\u0131, taray\u0131c\u0131","Senapan runduk, pemindai"],deploy:["DEPLOY","D\xC9PLOYER","DESPLEGAR","IMPLANTAR","EINSETZEN","SCHIERA","INZETTEN","DO BOJU","KONU\u015ELAN","TERJUNKAN"],out:["ELIMINATED","\xC9LIMIN\xC9","ELIMINADO","ELIMINADO","AUSGESCHALTET","ELIMINATO","UITGESCHAKELD","WYELIMINOWANY","ELEND\u0130N","TERELIMINASI"],by:["by {x}","par {x}","por {x}","por {x}","von {x}","da {x}","door {x}","przez {x}","{x} taraf\u0131ndan","oleh {x}"],base:["BASE","BASE","BASE","BASE","BASIS","BASE","BASIS","BAZA","\xDCS","MARKAS"],where:["WHERE?","O\xD9 ?","\xBFD\xD3NDE?","ONDE?","WO?","DOVE?","WAAR?","GDZIE?","NEREDE?","DI MANA?"],win:["VICTORY","VICTOIRE","VICTORIA","VIT\xD3RIA","SIEG","VITTORIA","OVERWINNING","ZWYCI\u0118STWO","ZAFER","MENANG"],lose:["DEFEAT","D\xC9FAITE","DERROTA","DERROTA","NIEDERLAGE","SCONFITTA","NEDERLAAG","PORA\u017BKA","YEN\u0130LG\u0130","KALAH"],took:["{x} CAPTURED","{x} CAPTUR\xC9","{x} CAPTURADO","{x} CAPTURADO","{x} EROBERT","{x} CATTURATO","{x} VEROVERD","{x} ZDOBYTY","{x} ALINDI","{x} DIREBUT"],lost:["{x} LOST","{x} PERDU","{x} PERDIDO","{x} PERDIDO","{x} VERLOREN","{x} PERSO","{x} VERLOREN","{x} STRACONY","{x} KAYBED\u0130LD\u0130","{x} HILANG"],colo:["THE COLOSSUS IS COMING","LE COLOSSE ARRIVE","LLEGA EL COLOSO","O COLOSSO EST\xC1 VINDO","DER KOLOSS KOMMT","ARRIVA IL COLOSSO","DE KOLOS KOMT ERAAN","NADCHODZI KOLOS","DEV GEL\u0130YOR","SANG KOLOSUS DATANG"],coloS:["Ride the light beams to capture its back","Monte par les colonnes de lumi\xE8re et prends son dos","Sube por los rayos de luz y captura su lomo","Suba pelos raios de luz e capture o topo","Fahre in den Lichts\xE4ulen hoch und erobere seinen R\xFCcken","Sali con i raggi di luce e conquista il dorso","Ga omhoog in de lichtstralen en verover zijn rug","Wjed\u017A s\u0142upem \u015Bwiat\u0142a i zdob\u0105d\u017A jego grzbiet","I\u015F\u0131k s\xFCtunlar\u0131yla s\u0131rt\u0131na \xE7\u0131k ve ele ge\xE7ir","Naik lewat pilar cahaya dan rebut punggungnya"],coloN:["COLOSSUS","COLOSSE","COLOSO","COLOSSO","KOLOSS","COLOSSO","KOLOS","KOLOS","DEV","KOLOSUS"],hero:["HERO READY","H\xC9ROS PR\xCAT","H\xC9ROE LISTO","HER\xD3I PRONTO","HELD BEREIT","EROE PRONTO","HELD KLAAR","BOHATER GOTOWY","KAHRAMAN HAZIR","PAHLAWAN SIAP"],heroB:["Another hero is already in the field","Un autre h\xE9ros est d\xE9j\xE0 sur le terrain","Ya hay otro h\xE9roe en combate","Outro her\xF3i j\xE1 est\xE1 em campo","Ein anderer Held ist schon im Einsatz","Un altro eroe \xE8 gi\xE0 in campo","Er is al een andere held in het veld","Inny bohater ju\u017C walczy","Sahada ba\u015Fka bir kahraman var","Pahlawan lain sudah di medan"],p_elim:["ELIMINATION","\xC9LIMINATION","ELIMINACI\xD3N","ELIMINA\xC7\xC3O","AUSGESCHALTET","ELIMINAZIONE","ELIMINATIE","ELIMINACJA","ELEME","ELIMINASI"],p_tete:["HEADSHOT","TIR \xC0 LA T\xCATE","A LA CABEZA","NA CABE\xC7A","KOPFTREFFER","COLPO ALLA TESTA","KOPSCHOT","W G\u0141OW\u0118","KAFADAN","TEMBAK KEPALA"],p_aide:["ASSIST","AIDE","ASISTENCIA","ASSIST\xCANCIA","BEIHILFE","ASSIST","ASSIST","ASYSTA","AS\u0130ST","BANTUAN"],p_prise:["POINT CAPTURED","POINT CAPTUR\xC9","PUNTO CAPTURADO","PONTO CAPTURADO","PUNKT EROBERT","PUNTO CATTURATO","PUNT VEROVERD","PUNKT ZDOBYTY","NOKTA ALINDI","TITIK DIREBUT"],p_neutre:["POINT NEUTRALIZED","POINT NEUTRALIS\xC9","PUNTO NEUTRALIZADO","PONTO NEUTRALIZADO","PUNKT NEUTRALISIERT","PUNTO NEUTRALIZZATO","PUNT GENEUTRALISEERD","PUNKT ZNEUTRALIZOWANY","NOKTA TARAFSIZ","TITIK DINETRALKAN"],p_def:["DEFENSE","D\xC9FENSE","DEFENSA","DEFESA","VERTEIDIGUNG","DIFESA","VERDEDIGING","OBRONA","SAVUNMA","BERTAHAN"],p_engin:["VEHICLE DESTROYED","ENGIN D\xC9TRUIT","VEH\xCDCULO DESTRUIDO","VE\xCDCULO DESTRU\xCDDO","FAHRZEUG ZERST\xD6RT","VEICOLO DISTRUTTO","VOERTUIG VERNIETIGD","POJAZD ZNISZCZONY","ARA\xC7 YOK ED\u0130LD\u0130","KENDARAAN HANCUR"],p_colosse:["COLOSSUS CAPTURED","COLOSSE CAPTUR\xC9","COLOSO CAPTURADO","COLOSSO CAPTURADO","KOLOSS EROBERT","COLOSSO CATTURATO","KOLOS VEROVERD","KOLOS ZDOBYTY","DEV ELE GE\xC7\u0130R\u0130LD\u0130","KOLOSUS DIREBUT"],p_reper:["ENEMIES SPOTTED","ENNEMIS REP\xC9R\xC9S","ENEMIGOS DETECTADOS","INIMIGOS DETECTADOS","FEINDE ENTDECKT","NEMICI INDIVIDUATI","VIJANDEN GESPOT","WROGOWIE WYKRYCI","D\xDC\u015EMANLAR G\xD6R\xDCLD\xDC","MUSUH TERLIHAT"],h_move:["Move","Bouger","Moverse","Mover","Bewegen","Muoviti","Bewegen","Ruch","Hareket","Gerak"],h_look:["Aim","Viser","Apuntar","Mirar","Zielen","Mira","Richten","Celuj","Ni\u015Fan al","Bidik"],h_fire:["Fire","Tirer","Disparar","Atirar","Feuern","Spara","Vuren","Strzelaj","Ate\u015F","Tembak"],h_go:["Hold points A, B and C","Tiens les points A, B et C","Mant\xE9n los puntos A, B y C","Segure os pontos A, B e C","Halte die Punkte A, B und C","Tieni i punti A, B e C","Houd de punten A, B en C","Utrzymuj punkty A, B i C","A, B ve C noktalar\u0131n\u0131 tut","Kuasai titik A, B, dan C"],h_enter:["Board","Monter","Subir","Entrar","Einsteigen","Sali","Instappen","Wsi\u0105d\u017A","Bin","Naik"],h_exit:["Leave","Descendre","Bajar","Sair","Aussteigen","Scendi","Uitstappen","Wysi\u0105d\u017A","\u0130n","Turun"],h_cool:["Cool down","Refroidir","Enfriar","Resfriar","K\xFChlen","Raffredda","Koelen","Sch\u0142od\u017A","So\u011Fut","Dinginkan"],h_run:["Run","Courir","Correr","Correr","Rennen","Corri","Rennen","Bieg","Ko\u015F","Lari"],h_jump:["Jump","Sauter","Saltar","Pular","Springen","Salta","Springen","Skok","Z\u0131pla","Lompat"],h_nade:["Grenade","Grenade","Granada","Granada","Granate","Granata","Granaat","Granat","El bombas\u0131","Granat"],h_pow:["Power","Pouvoir","Poder","Poder","F\xE4higkeit","Potere","Kracht","Moc","G\xFC\xE7","Kekuatan"],click:["Click to take control","Clique pour prendre le contr\xF4le","Haz clic para tomar el control","Clique para assumir o controle","Klicken zum Steuern","Clicca per prendere il controllo","Klik om te besturen","Kliknij, aby przej\u0105\u0107 kontrol\u0119","Kontrol\xFC almak i\xE7in t\u0131kla","Klik untuk mengendalikan"],elims:["Eliminations","\xC9liminations","Eliminaciones","Elimina\xE7\xF5es","Eliminierungen","Eliminazioni","Eliminaties","Eliminacje","Elemeler","Eliminasi"],deaths:["Deaths","Morts","Bajas","Baixas","Verluste","Morti","Verliezen","Straty","Kay\u0131plar","Gugur"],score:["Score","Score","Puntos","Pontos","Punkte","Punti","Score","Wynik","Puan","Skor"],caps:["Captures","Captures","Capturas","Capturas","Eroberungen","Catture","Veroveringen","Przej\u0119cia","Ele ge\xE7irme","Rebutan"],rank:["RANK {n}","RANG {n}","RANGO {n}","PATENTE {n}","RANG {n}","GRADO {n}","RANG {n}","RANGA {n}","R\xDCTBE {n}","PANGKAT {n}"],sens:["AIM SPEED","VITESSE DE VIS\xC9E","VELOCIDAD DE MIRA","VELOCIDADE DA MIRA","ZIELTEMPO","VELOCIT\xC0 MIRA","RICHTSNELHEID","CZU\u0141O\u015A\u0106","N\u0130\u015EAN HIZI","KECEPATAN BIDIK"],auto:["AUTO FIRE","TIR AUTO","DISPARO AUTO","TIRO AUTO","AUTO-FEUER","FUOCO AUTO","AUTO-VUUR","AUTO-OGIE\u0143","OTO ATE\u015E","TEMBAK OTOMATIS"],gfx:["GRAPHICS","IMAGE","GR\xC1FICOS","GR\xC1FICOS","GRAFIK","GRAFICA","BEELD","GRAFIKA","GRAF\u0130K","GRAFIS"],gA:["AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","AUTO","OTO","OTO"],gH:["HIGH","HAUTE","ALTA","ALTA","HOCH","ALTA","HOOG","WYSOKA","Y\xDCKSEK","TINGGI"],gM:["MEDIUM","MOYENNE","MEDIA","M\xC9DIA","MITTEL","MEDIA","MIDDEL","\u015AREDNIA","ORTA","SEDANG"],gL:["LOW","BASSE","BAJA","BAIXA","NIEDRIG","BASSA","LAAG","NISKA","D\xDC\u015E\xDCK","RENDAH"],turn:["Turn your phone sideways","Tourne ton t\xE9l\xE9phone","Gira el tel\xE9fono","Vire o celular","Dreh dein Handy quer","Ruota il telefono","Draai je telefoon","Obr\xF3\u0107 telefon","Telefonu yan \xE7evir","Putar ponselmu"]});var Pp=[{id:"A",x:-50,z:25,r:11},{id:"B",x:0,z:0,r:11},{id:"C",x:50,z:-25,r:11.5}],Ha=[{x:-108,z:0,yaw:Math.PI/2},{x:108,z:0,yaw:-Math.PI/2}],Ln={carabine:{deg:15,cad:7.6,v:190,ch:.042,fr:.42,disp:.016,dispV:.006,port:45,mini:.55,rec:.01,zoom:1.55,col:0},gatling:{deg:9.5,cad:14,v:170,ch:.021,fr:.34,disp:.036,dispV:.024,port:34,mini:.5,rec:.006,zoom:1.25,monte:.45,col:0},eclat:{deg:9,cad:1.5,n:9,v:150,ch:.2,fr:.42,disp:.055,dispV:.036,port:13,mini:.18,rec:.035,zoom:1.2,col:0},precision:{deg:62,cad:1.15,v:420,ch:.25,fr:.3,disp:.028,dispV:8e-4,port:200,mini:1,rec:.045,zoom:3.6,tete:2.2,semi:1,col:0},moto:{deg:13,cad:8,v:220,ch:.03,fr:.4,disp:.012,dispV:.008,port:70,mini:.6,rec:.003,zoom:1.2},canon:{deg:64,cad:1.35,v:130,ch:.17,fr:.22,disp:.008,dispV:.005,port:200,mini:1,rec:.02,zoom:1.5,souf:3.2,degS:46,gros:1},chasse:{deg:22,cad:9,v:300,ch:.035,fr:.36,disp:.006,dispV:.006,port:200,mini:1,rec:.002,zoom:1.2},arc:{deg:21,cad:6,v:120,ch:.03,fr:.5,disp:.02,dispV:.01,port:22,mini:.3,rec:.004,zoom:1.3,arc:1},tourelle:{deg:26,cad:1.6,v:140,ch:0,fr:1,disp:.02,dispV:.02,port:200,mini:1,rec:0,zoom:1,souf:3,degS:30,gros:1}},Oi={assaut:{arme:"carabine",pv:100,v:5.4,cap:"roquette",cd:11},lourd:{arme:"gatling",pv:145,v:4.5,cap:"bouclier",cd:15},eclaireur:{arme:"eclat",pv:90,v:6.3,cap:"propulseur",cd:6},tireur:{arme:"precision",pv:82,v:5.2,cap:"balise",cd:16}},ll=Object.keys(Oi),di=[{nom:"SOLENN",pv:620,v:7.4,melee:{deg:80,cad:1.9,r:3.5,arc:1.15},cd:5.5,cdG:8},{nom:"KHARR-9",pv:660,v:6.6,arme:"arc",cd:9,cdG:6}],Ip={moto:{pv:260,v:27,acc:26,arme:"moto",r:1.05,h:1.7,reapp:18},marcheur:{pv:1150,v:4.6,acc:9,arme:"canon",r:2.1,h:5.4,reapp:70,oeil:5.1},chasseur:{pv:380,v:46,acc:30,arme:"chasse",r:1.6,h:1.6,reapp:40}},Lp=[["moto",-98,-13],["moto",-96,12],["marcheur",-99,5],["chasseur",-110,-3]],We={duree:360,renforts:130,equipe:8,purge:4.2,capt:7.5,energie:1500},$n={mort:100,aide:50,prise:200,neutre:100,defense:50,engin:150,tete:25,colosse:300,heros:200};var hl=.6666666666666666,Vy=-512*hl/2,Wy=-384*hl/2,Ss=4,Ui=86,Kr=64,qy=(i,t=new Float64Array(9))=>{let[e,n,s,r]=i;return t[0]=1-2*(n*n+s*s),t[1]=2*(e*n-s*r),t[2]=2*(e*s+n*r),t[3]=2*(e*n+s*r),t[4]=1-2*(e*e+s*s),t[5]=2*(n*s-e*r),t[6]=2*(e*s-n*r),t[7]=2*(n*s+e*r),t[8]=1-2*(e*e+n*n),t},ul=class{constructor(t,e){this.h=new Float32Array(512*384);for(let n=0;n<this.h.length;n++)this.h[n]=t[n]/65535*64-4;this.sol=[],this.g=Array.from({length:Ui*Kr},()=>[]),this.mob=[],this.st=1;for(let n=0;n<e.length;n+=12)this.ajoute({k:e[n],x:e[n+1],y:e[n+2],z:e[n+3],m:qy([e[n+4],e[n+5],e[n+6],e[n+7]]),a:e[n+8],b:e[n+9],c:e[n+10],f:e[n+11]});this.R={t:0,x:0,y:1,z:0,s:null,sol:!1},this.nx=this.ny=this.nz=0}ajoute(t){let{a:e,b:n,c:s,m:r}=t;t.ex=t.k===1?e:Math.abs(r[0])*e+Math.abs(r[1])*n+Math.abs(r[2])*s,t.ey=t.k===1?n:Math.abs(r[3])*e+Math.abs(r[4])*n+Math.abs(r[5])*s,t.ez=t.k===1?e:Math.abs(r[6])*e+Math.abs(r[7])*n+Math.abs(r[8])*s,t.i=this.sol.length,t.q=0,this.sol.push(t);let a=1;for(let o=this.cz(t.z-t.ez-a);o<=this.cz(t.z+t.ez+a);o++)for(let c=this.cx(t.x-t.ex-a);c<=this.cx(t.x+t.ex+a);c++)this.g[o*Ui+c].push(t);return t}cx(t){return Math.max(0,Math.min(Ui-1,Math.floor(t/Ss+Ui/2)))}cz(t){return Math.max(0,Math.min(Kr-1,Math.floor(t/Ss+Kr/2)))}sol_(t,e){let n=Math.max(0,Math.min(510.999,(t-Vy)/hl-.5)),s=Math.max(0,Math.min(384-1.001,(e-Wy)/hl-.5)),r=n|0,a=s|0,o=n-r,c=s-a,l=a*512+r,h=this.h;return(h[l]*(1-o)+h[l+1]*o)*(1-c)+(h[l+512]*(1-o)+h[l+512+1]*o)*c}pente(t,e){let s=this.sol_(t-.5,e)-this.sol_(t+.5,e),r=this.sol_(t,e-.5)-this.sol_(t,e+.5),a=Math.hypot(s,2*.5,r);return this.nx=s/a,this.ny=2*.5/a,this.nz=r/a,this.ny}contact(t,e,n,s,r){let a=e-t.x,o=n-t.y,c=s-t.z;if(Math.abs(a)>t.ex+r||Math.abs(o)>t.ey+r||Math.abs(c)>t.ez+r)return 0;let l=t.m;if(t.k===1){let g=Math.hypot(a,c),b=Math.max(-t.b,Math.min(t.b,o));if(g<t.a&&Math.abs(o)<t.b){let w=t.a-g,z=t.b-Math.abs(o);return w<z?(this.nx=g>1e-5?a/g:1,this.ny=0,this.nz=g>1e-5?c/g:0,w+r):(this.nx=this.nz=0,this.ny=Math.sign(o)||1,z+r)}let S=g>t.a?t.a/g:1,_=a-a*S,T=o-b,E=c-c*S,d=Math.hypot(_,T,E);return d>=r||d<1e-9?0:(this.nx=_/d,this.ny=T/d,this.nz=E/d,r-d)}let h=l[0]*a+l[3]*o+l[6]*c,u=l[1]*a+l[4]*o+l[7]*c,f=l[2]*a+l[5]*o+l[8]*c,m,v,y,x;if(t.k===2){let g=Math.hypot(h/t.a,u/t.b,f/t.c);if(g<1e-6)return 0;m=h/(t.a*t.a),v=u/(t.b*t.b),y=f/(t.c*t.c);let b=Math.hypot(m,v,y),S=g*(g-1)/b;if(S>=r)return 0;x=r-S,m/=b,v/=b,y/=b}else{let g=Math.max(-t.a,Math.min(t.a,h)),b=Math.max(-t.b,Math.min(t.b,u)),S=Math.max(-t.c,Math.min(t.c,f));m=h-g,v=u-b,y=f-S;let _=Math.hypot(m,v,y);if(_>1e-7){if(_>=r)return 0;x=r-_,m/=_,v/=_,y/=_}else{let T=t.a-Math.abs(h),E=t.b-Math.abs(u),d=t.c-Math.abs(f);m=v=y=0,T<E&&T<d?(m=Math.sign(h)||1,x=T+r):E<d?(v=Math.sign(u)||1,x=E+r):(y=Math.sign(f)||1,x=d+r)}}return this.nx=l[0]*m+l[1]*v+l[2]*y,this.ny=l[3]*m+l[4]*v+l[5]*y,this.nz=l[6]*m+l[7]*v+l[8]*y,x}autour(t,e,n){for(let s of this.g[this.cz(e)*Ui+this.cx(t)])n(s);for(let s of this.mob)n(s)}libre(t,e,n,s,r=1.8,a=.06){let o=!0;for(let c=0;o&&c<3;c++){let l=e+s+.12+(r-2*s-.12)*c/2;this.autour(t,n,h=>{o&&this.contact(h,t,l,n,s)>a&&(o=!1)})}return o}bouge(t,e,n={}){let s=Math.hypot(t.vx,t.vy,t.vz)*e,r=Math.min(8,Math.max(1,Math.ceil(s/.22))),a=e/r,o=t.r,c=!1,l=0;t.pf=null;let h=t.au&&t.vy<=0;for(let m=0;m<r;m++){t.x+=t.vx*a,t.y+=t.vy*a,t.z+=t.vz*a;let v=0,y=0;for(let g=0;g<2;g++){let b=this.g[this.cz(t.z)*Ui+this.cx(t.x)],S=this.mob;for(let _=0;_<b.length+S.length;_++){let T=_<b.length?b[_]:S[_-b.length];for(let E=0;E<3;E++){let d=t.y+o+(t.haut-2*o)*E/2,w=this.contact(T,t.x,d,t.z,o);if(w>0){let z=this.nx,p=this.ny,P=this.nz;if(p>.62&&E===0)t.y+=w/Math.max(.62,p)*.999,c=!0,T.mob&&(t.pf=T),t.vx*z+t.vy*p+t.vz*P<0&&(t.vy=Math.max(t.vy,0));else{t.x+=z*w,t.z+=P*w,t.y+=E===0&&p>0&&h?0:p*w*(p<0?1:.5);let R=t.vx*z+t.vz*P+t.vy*p*(p<0?1:0);R<0&&(t.vx-=R*z,t.vz-=R*P,p<-.3&&t.vy>0&&(t.vy=0)),l=1,E===0?v=1:y=1,p>.2&&!c&&(t.gl=.1)}}}}}v&&!y&&(t.au||c)&&t.vy<=.1&&(t.y+=.16);let x=this.sol_(t.x,t.z);if(t.y<=x)if(t.y=x,this.pente(t.x,t.z)>.58)c=!0,t.vy<0&&(t.vy=0);else{let b=t.vx*this.nx+t.vy*this.ny+t.vz*this.nz;b<0&&(t.vx-=b*this.nx,t.vy-=b*this.ny,t.vz-=b*this.nz),t.vx+=this.nx*14*a,t.vz+=this.nz*14*a,t.x+=this.nx*.04,t.z+=this.nz*.04,l=1}}if(!c&&h){let m=this.sol_(t.x,t.z),v=this.dessous(t.x,t.y+.5,t.z,1.05),y=Math.max(m,v);t.y-y<.42&&this.pente(t.x,t.z)>.58&&(t.y=y,c=!0)}t.au=c,t.mur=l;let u=n.bx||137,f=n.bz||97;return n.libre||(Math.abs(t.x)>u&&(t.x=Math.sign(t.x)*u),Math.abs(t.z)>f&&(t.z=Math.sign(t.z)*f)),c}dessous(t,e,n,s){let r=this.rayon(t,e,n,0,-1,0,s,1);return r?e-r.t:-1e9}rayon(t,e,n,s,r,a,o,c=0){let l=o,h=null,u=0,f=1,m=0,v=!1,y=++this.st,x=P=>{if(P.q===y)return;P.q=y;let R=t-P.x,M=e-P.y,I=n-P.z,O=-(R*s+M*r+I*a),C=P.ex*P.ex+P.ey*P.ey+P.ez*P.ez;if(R*R+M*M+I*I-O*O>C)return;let U=P.m;if(P.k===1){let _t=s*s+a*a,Tt=-1e9,pt=1e9,zt=0;if(_t>1e-9){let Ht=R*s+I*a,mt=R*R+I*I-P.a*P.a,Bt=Ht*Ht-_t*mt;if(Bt<0)return;let wt=Math.sqrt(Bt);Tt=(-Ht-wt)/_t,pt=(-Ht+wt)/_t}else if(R*R+I*I>P.a*P.a)return;if(Math.abs(r)>1e-9){let Ht=(-P.b-M)/r,mt=(P.b-M)/r;Ht>mt&&([Ht,mt]=[mt,Ht]),Ht>Tt&&(Tt=Ht,zt=1),mt<pt&&(pt=mt)}else if(Math.abs(M)>P.b)return;if(Tt>pt||Tt<0||Tt>=l)return;l=Tt,h=P,zt?(u=m=0,f=-Math.sign(r)):(u=(R+s*Tt)/P.a,f=0,m=(I+a*Tt)/P.a);return}let F=U[0]*R+U[3]*M+U[6]*I,G=U[1]*R+U[4]*M+U[7]*I,K=U[2]*R+U[5]*M+U[8]*I,V=U[0]*s+U[3]*r+U[6]*a,B=U[1]*s+U[4]*r+U[7]*a,H=U[2]*s+U[5]*r+U[8]*a,j=0,Y=0,ct=0,at;if(P.k===2){let _t=F/P.a,Tt=G/P.b,pt=K/P.c,zt=V/P.a,Ht=B/P.b,mt=H/P.c,Bt=zt*zt+Ht*Ht+mt*mt,wt=_t*zt+Tt*Ht+pt*mt,Yt=_t*_t+Tt*Tt+pt*pt-1,Dt=wt*wt-Bt*Yt;if(Dt<0||(at=(-wt-Math.sqrt(Dt))/Bt,at<0||at>=l))return;j=(_t+zt*at)/P.a,Y=(Tt+Ht*at)/P.b,ct=(pt+mt*at)/P.c;let jt=Math.hypot(j,Y,ct);j/=jt,Y/=jt,ct/=jt}else{let _t=-1e9,Tt=1e9,pt=0,zt=[[F,V,P.a],[G,B,P.b],[K,H,P.c]];for(let mt=0;mt<3;mt++){let[Bt,wt,Yt]=zt[mt];if(Math.abs(wt)<1e-9){if(Math.abs(Bt)>Yt)return;continue}let Dt=(-Yt-Bt)/wt,jt=(Yt-Bt)/wt;if(Dt>jt){let Et=Dt;Dt=jt,jt=Et}if(Dt>_t&&(_t=Dt,pt=mt),jt<Tt&&(Tt=jt),_t>Tt)return}if(_t<0||_t>=l)return;at=_t;let Ht=-Math.sign(zt[pt][1]);pt===0?j=Ht:pt===1?Y=Ht:ct=Ht}l=at,h=P,u=U[0]*j+U[1]*Y+U[2]*ct,f=U[3]*j+U[4]*Y+U[5]*ct,m=U[6]*j+U[7]*Y+U[8]*ct};for(let P of this.mob)x(P);let g=Math.floor(t/Ss+Ui/2),b=Math.floor(n/Ss+Kr/2),S=s>0?1:-1,_=a>0?1:-1,T=Math.abs(s)>1e-9?Ss/Math.abs(s):1e9,E=Math.abs(a)>1e-9?Ss/Math.abs(a):1e9,d=Math.abs(s)>1e-9?((g+(s>0?1:0)-Ui/2)*Ss-t)/s:1e9,w=Math.abs(a)>1e-9?((b+(a>0?1:0)-Kr/2)*Ss-n)/a:1e9,z=0;for(let P=0;P<160&&z<l;P++){if(g>=0&&b>=0&&g<Ui&&b<Kr){let R=this.g[b*Ui+g];for(let M=0;M<R.length;M++)x(R[M])}d<w?(z=d,d+=T,g+=S):(z=w,w+=E,b+=_)}if(!(c&1)){let P=0,R=0,M=e-this.sol_(t,n);if(M>0)for(let I=0;I<400&&P<l;I++){R=P,P=Math.min(l,P+Math.max(.35,Math.min(6,M*.4)));let O=e+r*P-this.sol_(t+s*P,n+a*P);if(O<0){let C=R,D=P;for(let U=0;U<7;U++){let F=(C+D)/2;e+r*F-this.sol_(t+s*F,n+a*F)<0?D=F:C=F}l=C,h=null,v=!0,this.pente(t+s*C,n+a*C),u=this.nx,f=this.ny,m=this.nz;break}if(M=O,e+r*P>62&&r>0)break}}if(!h&&!v)return null;let p=this.R;return p.t=l,p.x=u,p.y=f,p.z=m,p.s=h,p.sol=v,p}voit(t,e,n,s,r,a){let o=s-t,c=r-e,l=a-n,h=Math.hypot(o,c,l);return h<.01||!this.rayon(t,e,n,o/h,c/h,l/h,h-.05)}};var pi=264,Es=184,fl=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Va=class{constructor(t,e={}){this.W=t;let n=e.r||.46,s=e.h||1.85,r=e.pente||.66;this.first=new Int32Array(pi*Es+1);let a=[],o=[],c=[],l=[];for(let y=0;y<Es;y++)for(let x=0;x<pi;x++){this.first[y*pi+x]=a.length;let g=x-pi/2+.5,b=y-Es/2+.5;l.length=0;let S=t.sol_(g,b);if(t.pente(g,b)>r&&t.libre(g,S,b,n,s)&&l.push(S),!e.sol){let _=24;for(let T=0;T<6;T++){let E=t.rayon(g,_,b,0,-1,0,_-S-.3,1);if(!E)break;let d=_-E.t;if(E.y>r&&t.libre(g,d,b,n,s)&&!l.some(w=>Math.abs(w-d)<.5)&&l.push(d),_=d-.25,_<S+.3)break}}for(let _ of l)a.push(g),o.push(_),c.push(b)}this.first[pi*Es]=a.length,this.n=a.length,this.x=Float32Array.from(a),this.y=Float32Array.from(o),this.z=Float32Array.from(c);let h=this.n,u=this.L=new Int32Array(h*8).fill(-1),f=this.C=new Float32Array(h*8);for(let y=0;y<h;y++){let x=Math.round(a[y]+pi/2-.5),g=Math.round(c[y]+Es/2-.5);for(let b=0;b<8;b++){let S=x+fl[b][0],_=g+fl[b][1];if(S<0||_<0||S>=pi||_>=Es)continue;let T=_*pi+S;for(let E=this.first[T];E<this.first[T+1];E++){let d=o[E]-o[y];if(d>(e.monte||.95)||d<-(e.descend||6))continue;let w=b<4?1:1.414;if(!(b>3&&!(this.case(a[y]+fl[b][0],c[y],o[y])>=0&&this.case(a[y],c[y]+fl[b][1],o[y])>=0))&&!(Math.abs(d)>.35&&!t.libre((a[y]+a[E])/2,Math.max(o[y],o[E]),(c[y]+c[E])/2,n*.8,s))){u[y*8+b]=E,f[y*8+b]=w+Math.max(0,d)*1.6+(d<-2?3:0);break}}}}let m=new Int32Array(h+1);for(let y=0;y<h*8;y++)u[y]>=0&&m[u[y]+1]++;for(let y=0;y<h;y++)m[y+1]+=m[y];this.rf=m.slice(),this.rs=new Int32Array(m[h]),this.rc=new Float32Array(m[h]);let v=m.slice();for(let y=0;y<h;y++)for(let x=0;x<8;x++){let g=u[y*8+x];g>=0&&(this.rs[v[g]]=y,this.rc[v[g]++]=f[y*8+x])}}case(t,e,n){let s=Math.floor(t+pi/2),r=Math.floor(e+Es/2);if(s<0||r<0||s>=pi||r>=Es)return-1;let a=r*pi+s,o=-1,c=2.2;for(let l=this.first[a];l<this.first[a+1];l++){let h=Math.abs(this.y[l]-n);h<c&&(c=h,o=l)}return o}proche(t,e,n,s=3){let r=this.case(t,n,e);if(r>=0)return r;let a=1e9;for(let o=1;o<=s;o++){for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;let h=this.case(t+c,n+l,e);if(h>=0){let u=c*c+l*l+(this.y[h]-e)**2;u<a&&(a=u,r=h)}}if(r>=0)return r}return-1}courant(t,e){let n=this.n,s=new Float32Array(n).fill(1e9),r=new Int32Array(n).fill(-1),a=[],o=Array.from({length:4096},()=>[]),c=0,l=2;for(let h of t)h>=0&&(s[h]=0,o[0].push(h),c++);for(let h=0;c>0&&h<1e6;h++){let u=o[h&4095];for(;u.length;){let f=u.pop();c--;let m=s[f];if(!(((m*l|0)<h-4095||(m*l|0)!==h)&&(m*l|0)<h))for(let v=this.rf[f];v<this.rf[f+1];v++){let y=this.rs[v],x=this.rc[v]*(e?1+e(this.x[y],this.z[y]):1),g=m+x;g<s[y]-1e-4&&(s[y]=g,r[y]=f,o[g*l&4095].push(y),c++)}}}return{D:s,S:r}}},Dp=[0,1,2].map(i=>(t,e)=>Math.max(0,Math.sin(t*.055+i*2.1)*Math.sin(e*.071+i*1.3+1)+Math.sin(t*.021-e*.033+i*2.6)*.8)*1.7);var Qn=[.447,.894],Fi={L:22,l:11.5,h:17.5},Su=[[8.6,12.4,0],[-8.6,12.4,.5],[8.6,-12.4,.5],[-8.6,-12.4,0]],Wa=9,Eu=[[6.5,7.6],[-6.5,-7.6]],Xy=[[7.6,0],[-7.6,0]],tr=2.7,Np=116,Ky=(i,t,e)=>i<t?t:i>e?e:i,dl=class{constructor(t){this.S=t,this.etat=0,this.passages=[78,232],this.n=0,this.camp=-1,this.k=0,this.qui=-1,this.cpt=[0,0],this.mob=[],this.yaw=Math.atan2(Qn[0],Qn[1]),this.x=this.z=0,this.y=-200,this.u=0,this.sens=1}loc(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),r=t-this.x,a=e-this.z;return[r*n+a*s,-r*s+a*n]}monde(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw);return[this.x+n*t-s*e,this.z+s*t+n*e]}pied(t){let[e,n,s]=Su[t],r=this.u/Wa+s,a=Math.floor(r),o=r-a,c=Ky((o-.62)/.38,0,1),l=c*c*(3-2*c),h=(a-s+l+.31)*Wa-this.u,[u,f]=this.monde(e+h,n),m=this.S.W,[v,y]=this.monde(e+(a-s+.31)*Wa-this.u,n),[x,g]=this.monde(e+(a-s+1.31)*Wa-this.u,n),b=(_,T)=>m.sol_(_,T),S=b(v,y)*(1-l)+b(x,g)*l+Math.sin(c*Math.PI)*4.6;return{x:u,y:S,z:f,w:c,n:a}}depart(){let t=this.S;this.etat=1,this.t0=t.t,this.sens=this.n%2?-1:1,this.n++,this.u=0,this.yaw=Math.atan2(Qn[0]*this.sens,Qn[1]*this.sens),this.camp=-1,this.k=0,this.qui=-1,this.np=Su.map((e,n)=>this.pied(n).n),this.tT=[0,.7],this.place(0),this.solides(),t.dis("colosse",{x:this.x,z:this.z})}place(t){let e=this.S,n=-Np+this.u,s=Qn[0]*this.sens*n,r=Qn[1]*this.sens*n,a=this.y;this.x=s,this.z=r;let o=0;for(let l=0;l<4;l++){let[h,u]=Su[l],[f,m]=this.monde(h,u);o+=Math.min(6,e.W.sol_(f,m))/4}let c=o+Fi.h+Math.sin(this.u/Wa*Math.PI*4)*.16;this.y=this.etat===1&&t?a+(c-a)*Math.min(1,t*1.6):c,this.vy=t?(this.y-a)/t:0}solides(){let t=this.S.W,e=Math.cos(this.yaw/1),n=Math.sin(this.yaw),s=Float64Array.from([-e,0,n,0,1,0,n,0,e]),r=(a,o,c,l,h,u)=>{let f={k:0,m:s,a:l/2,b:h/2,c:u/2,mob:1,la:c,lb:a,ly:o,q:0,i:-1};return f.ex=Math.abs(s[0])*f.a+Math.abs(s[2])*f.c,f.ey=f.b,f.ez=Math.abs(s[6])*f.a+Math.abs(s[8])*f.c,f};this.mob=[r(0,-.5,0,Fi.l,1,Fi.L),r(0,-2.2,0,8,2.6,19),r(Fi.l/2,.45,1.6,.4,.95,6),r(Fi.l/2,.45,-7.5,.4,.95,6),r(-Fi.l/2,.45,-1.6,.4,.95,6),r(-Fi.l/2,.45,7.5,.4,.95,6),r(0,.45,10.9,7,.95,.4),r(0,.45,-10.9,7,.95,.4),r(0,1.5,0,2.6,3,2.6),r(3.2,.6,5,2.4,1.2,.5),r(-3.2,.6,-5,2.4,1.2,.5),r(-2.8,.6,4.2,.5,1.2,2.2),r(2.8,.6,-4.2,.5,1.2,2.2),r(0,.9,7.6,1.7,1.8,1.7),r(0,.9,-7.6,1.7,1.8,1.7)],t.mob=this.mob,this.suit()}suit(){let t=Qn[0]*this.sens*tr,e=Qn[1]*this.sens*tr;for(let n of this.mob){let[s,r]=this.monde(n.la,n.lb);n.x=s,n.z=r,n.y=this.y+n.ly,n.vx=t,n.vz=e,n.vy=this.vy}}dessus(t){let[e,n]=this.loc(t.x,t.z);return this.etat===1&&Math.abs(e)<Fi.L/2+.3&&Math.abs(n)<Fi.l/2+.4&&t.y>this.y-.6&&t.y<this.y+5}pas(t){let e=this.S;if(this.etat!==1){this.n<this.passages.length&&e.t>this.passages[this.n]&&this.depart();return}if(this.u+=tr*t,this.place(t),this.suit(),this.u>Np*2){this.etat=0,this.camp=-1,e.W.mob=this.mob=[],this.y=-200,e.dis("colosseFin",{});return}for(let r=0;r<4;r++){let a=this.pied(r);if(a.n!==this.np[r]){this.np[r]=a.n,e.dis("pasGeant",{x:a.x,y:a.y,z:a.z});for(let o of e.E)o.pv>0&&Math.hypot(o.x-a.x,o.z-a.z)<2.9&&Math.abs(o.y-a.y)<3&&e.blesse(o,400,null,{arme:"colosse"});for(let o of e.eng.L)o.pv>0&&Math.hypot(o.x-a.x,o.z-a.z)<3.4&&Math.abs(o.y-a.y)<4&&e.eng.blesse(o,500,null,{arme:"colosse"})}}for(let r of e.E)if(!(r.pv<=0||r.dans))for(let[a,o]of Eu){let[c,l]=this.monde(a,o);if(Math.hypot(r.x-c,r.z-l)<1.9&&r.y<this.y+1.2&&r.y>this.y-Fi.h-3)r.vy=11.5,r.au=!1,r.vx=(c-r.x)*4+Qn[0]*this.sens*tr,r.vz=(l-r.z)*4+Qn[1]*this.sens*tr,r.porte=e.t;else if(e.t-(r.porte||-9)<.5&&r.y>=this.y+1){let[u,f]=this.monde(a,0),m=Math.hypot(u-r.x,f-r.z)||1;r.vx=(u-r.x)/m*9+Qn[0]*this.sens*tr,r.vz=(f-r.z)/m*9+Qn[1]*this.sens*tr,r.vy=Math.max(r.vy,1.5)}}let n=this.cpt;n[0]=n[1]=0;for(let r of e.E)r.pv>0&&this.dessus(r)?(n[r.camp]++,r.surC=!0):r.surC=!1;let s=n[0]-n[1];if(s&&!e.fini){let r=s>0?0:1,a=t/5*Math.min(3,Math.abs(s))**.6*(n[0]&&n[1]?.4:1);if(this.camp===r||this.camp<0&&this.qui===r){if(this.k<1&&(this.k=Math.min(1,this.k+a),this.k>=1&&this.camp<0)){this.camp=r,e.dis("prise",{p:"X",camp:r});for(let o of e.E)o.camp===r&&o.surC&&e.points_(o,$n.colosse,"colosse")}}else this.k-=a,this.k<=0&&(this.k=0,this.qui=r,this.camp=-1)}this.camp>=0&&!e.fini&&Xy.forEach(([r,a],o)=>{if(this.tT[o]-=t,this.tT[o]>0)return;this.tT[o]=1.5;let[c,l]=this.monde(r,a),h=this.y+2.6,u=null,f=95;for(let v of e.E){if(v.camp===this.camp||v.pv<=0||v.surC)continue;let y=Math.hypot(v.x-c,v.z-l);y<f&&y>14&&e.W.voit(c,h+.4,l,v.x,v.y+1.2,v.z)&&(f=y,u=v)}if(!u){this.tT[o]=.4;return}(this.vis||(this.vis=[]))[o]=Math.atan2(u.x-c,u.z-l);let m=e.E.find(v=>v.camp===this.camp&&v.surC)||e.E.find(v=>v.camp===this.camp);e.tire(m,"tourelle",c,h,l,u.x+u.vx*f/140,u.y+.6,u.z+u.vz*f/140,{col:o})})}};var pl=Math.PI*2,ki=(i,t,e)=>i<t?t:i>e?e:i,ts=(i,t)=>{let e=(t-i)%pl;return e>Math.PI&&(e-=pl),e<-Math.PI&&(e+=pl),e};function zp(i,t){let e=i.N,n=i.W,s={},r=(a,o,c,l)=>{let h=[];for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){let m=e.case(a+u,o+f,c);m>=0&&h.push(m)}return h};for(let a of i.points)s[a.id]=Dp.map(o=>e.courant(r(a.x,a.z,a.y,3),o));Ha.forEach((a,o)=>{s["b"+o]=[e.courant(r(a.x,a.z,n.sol_(a.x,a.z),3))]}),s.b=s.b0[0],s.pl={};for(let a of i.points){let o=[];for(let c=0;c<e.n;c++)Math.hypot(e.x[c]-a.x,e.z[c]-a.z)<a.r-1.5&&Math.abs(e.y[c]-a.y)<5&&s.b.D[c]<1e8&&o.push(c);s.pl[a.id]=o}if(t){s.m={};for(let a of i.points){let o=-1;for(let c=0;c<14&&o<0;c++)for(let l=0;l<16&&o<0;l++)o=t.case(a.x+Math.cos(l)*c,a.z+Math.sin(l)*c,n.sol_(a.x,a.z));s.m[a.id]=t.courant([o])}s.Nm=t}return i.F=s,s}function jy(i,t){i.plan||(i.plan=[{t:14},{t:24}]);let e=i.plan[t];if(i.t>e.t)if(e.id)e.id=null,e.t=i.t+9+i.r()*12;else{let n=i.points.filter(r=>r.camp!==t),s=n.length?n[i.r()*n.length|0]:i.points[i.r()*3|0];e.id=s.id,e.t=i.t+24+i.r()*14;for(let r of i.E)r.camp===t&&r.bot&&r.ai.but!=="X"&&i.r()<.75&&(r.ai.tB=0)}return e.id&&i.points.find(n=>n.id===e.id).camp===t&&(e.id=null,e.t=i.t+8+i.r()*10),e.id}function Op(i,t,e){let n=t.camp,s=i.points,r=null,a=-1e9,o={};for(let h of i.E)h.camp===n&&h.pv>0&&h.ai.but&&(o[h.ai.but]=(o[h.ai.but]||0)+1);let c=s.filter(h=>h.camp===n).length,l=jy(i,n);for(let h of s){let u=Math.hypot(h.x-t.x,h.z-t.z),f=o[h.id]||0,m=-u*.55-f*15+i.r()*34;h.camp!==n?m+=46:h.n[1-n]>0||h.k<1?m+=52:m+=f===0?14:-14,c===0&&(m+=h.camp!==n?10:0),l===h.id&&t.k%8!==5&&(m+=44+f*11),m>a&&(a=m,r=h.id)}if(i.col.etat===1&&!t.dans&&i.col.camp!==n){let h=Math.hypot(i.col.x-t.x,i.col.z-t.z),u=o.X||0;h<48&&u<3&&e.talent+i.r()*.5>.6&&(r="X")}e.but=r,e.var=i.r()*3|0,e.tB=i.t+9+i.r()*9,e.pl=-1}function Yy(i,t,e){let n=i.W,s=t.x,r=t.y+(t.dans?t.dans.type==="marcheur"?5.4:1.6:1.55),a=t.z,o=null,c=1e9,l=null,h=[];for(let u of i.E){if(u.camp===t.camp||u.pv<=0)continue;let f=Math.hypot(u.x-s,u.y-r,u.z-a);if(f>(t.dans&&t.dans.type==="chasseur"?150:t.cls==="tireur"||t.dans?120:82))continue;let m=Math.abs(ts(t.yaw,Math.atan2(u.x-s,u.z-a)));m>1.25&&f>12&&!(i.t-t.touche<1.5&&t.par===u.id)&&!(u.repere>i.t)||h.push([f+(e.cible===u.id?-14:0)+(t.par===u.id&&i.t-t.parT<3?-18:0)+(u.dans?t.dans||t.cls==="assaut"&&t.cd<=0?-10:30:0)+(u.heros?12:0)+m*6,u])}h.sort((u,f)=>u[0]-f[0]);for(let u=0;u<Math.min(5,h.length);u++){let f=h[u][1],m=f.dans?f.dans.type==="marcheur"?4.2:1:1.3;if(n.voit(s,r,a,f.x,f.y+m,f.z)){o=f;break}}o?(e.cible!==o.id&&(e.cible=o.id,e.vuT=i.t,e.err=1),e.der=i.t,e.cx=o.x,e.cy=o.y,e.cz=o.z,e.vis=!0):(e.vis=!1,i.t-(e.der||-9)>2.6&&(e.cible=-1))}function Up(i,t,e){let n=t.ai,s=t.i,r=i.W;n.tq=(n.tq||i.r()*.15)-e;let a=i.o.facile||0;n.t0===void 0&&(n.t0=n.talent),n.tq<=0&&(n.talent=ki(n.t0-(i.hum>=0&&t.camp!==i.hum?a*.24:0)+ki((i.renforts[1-t.camp]-i.renforts[t.camp])/170,-.22,.26),.1,1),n.tq=.11+i.r()*.08,(!n.but||i.t>n.tB||n.but==="X"&&(i.col.etat!==1||i.col.camp===t.camp&&i.r()<.02))&&Op(i,t,n),Yy(i,t,n),n.saute=!1,n.gren=!1,n.cap=!1,n.util=!1,n.hero=!1,t.dans?Zy(i,t,n):Jy(i,t,n));let o=n.cible>=0?i.E[n.cible]:null,c=!1,l=!1,h=t.heros;if(o&&o.pv>0&&i.t-n.der<1.2&&!(n.fuit&&!n.vis)&&!(t.dans&&n.deg>i.t)){let y=h&&t.camp===0?null:Ln[t.dans?t.dans.T.arme:t.arme],x=t.x,g=t.y+(t.dans?t.dans.type==="marcheur"?6.2:1.7:1.62),b=t.z,S=n.vis?o:{x:n.cx,y:n.cy,z:n.cz,vx:0,vy:0,vz:0,dans:null},_=Math.hypot(S.x-x,S.z-b),T=y?_/y.v:0,E=o.dans?o.dans.type==="marcheur"?4.3:.9:1.15,d=S.x+S.vx*T-x,w=S.z+S.vz*T-b,z=S.y+E+(S.vy||0)*T*.4-g,p=(.62-n.talent*.34)*(1+a*.8),P=i.t-n.vuT;n.err=Math.max(.12,(n.err??1)-e*(.55+n.talent*.8)*(1-a*.4));let R=(.012+.055*(1-n.talent)+a*.035)*(.35+n.err*1.9)*(o.bot?1:1+a*.6);n.nt=(n.nt||0)-e,n.nt<=0&&(n.nt=.22+i.r()*.3,n.nx=(i.r()-.5)*2,n.ny=(i.r()-.5)*2),n.ox=(n.ox||0)+((n.nx||0)-(n.ox||0))*Math.min(1,e*6),n.oy=(n.oy||0)+((n.ny||0)-(n.oy||0))*Math.min(1,e*6);let M=Math.atan2(d,w)+n.ox*R,I=Math.atan2(z,Math.hypot(d,w))+n.oy*R*.6,O=(6+n.talent*7)*e,C=ts(s.yaw,M);if(s.yaw+=ki(C*Math.min(1,e*14),-O,O),s.pitch+=ki((I-s.pitch)*Math.min(1,e*14),-O,O),_=Math.hypot(_,z),h&&t.camp===0)c=_<4.4;else{let D=t.dans?130:{carabine:72,gatling:50,eclat:20,precision:125,arc:26}[t.arme];c=n.vis&&P>p&&_<D&&Math.abs(ts(s.yaw,M))<.1+1.2/Math.max(4,_),y.monte&&n.vis&&_<D&&(c=!0),t.chaud>.86&&(n.pause=i.t+.7+i.r()*.5),i.t<(n.pause||0)?c=!1:c&&!y.monte&&t.arme!=="eclat"&&i.r()<e*.7&&(n.pause=i.t+.25+i.r()*.35),l=_>16&&n.vis&&t.arme!=="eclat"}n.vis&&(n.regard=0)}else if(!t.dans){let y=Math.atan2(n.mxw||Math.sin(t.yaw),n.mzw||Math.cos(t.yaw))+(n.regard||0),x=ts(s.yaw,y);s.yaw+=ki(x*Math.min(1,e*6),-5*e,5*e),s.pitch+=(-.02-s.pitch)*Math.min(1,e*4),n.rt=(n.rt||0)-e,n.rt<=0&&(n.rt=1.5+i.r()*3,n.regard=i.r()<.5?0:(i.r()-.5)*1.4)}if(t.dans){s.tir=c,s.vise=!1,s.util=n.util,n.util=!1,s.cap=n.cap;return}let u=Math.sin(s.yaw),f=Math.cos(s.yaw),m=n.mxw||0,v=n.mzw||0;s.mz=m*u+v*f,s.mx=-m*f+v*u,s.sprint=n.court&&s.mz>.7&&!c,s.tir=c,s.vise=h?n.pare:l,s.saut=n.saute,s.gren=n.gren,s.cap=n.cap,s.heros=n.hero,s.util=n.util}function Jy(i,t,e){let n=i.N,s=i.W,r=i.F,a=n.proche(t.x,t.y+.2,t.z,2),o=0,c=0,l=!0,h=e.cible>=0&&e.vis?i.E[e.cible]:null,u=h?Math.hypot(h.x-t.x,h.z-t.z):1e9,f=i.points.find(v=>v.id===e.but),m=f&&Math.hypot(f.x-t.x,f.z-t.z)<f.r-1.5&&Math.abs(t.y-f.y)<5;if(!t.heros&&i.t-t.ne<7&&e.engT!==t.ne){e.engT=t.ne;let v=i.eng.L.find(y=>y.pv>0&&y.camp===t.camp&&y.occ===null&&!y.res&&Math.hypot(y.x-t.x,y.z-t.z)<26);v&&i.r()<{moto:.45,marcheur:.75,chasseur:.55}[v.type]&&(e.eng=v.id,e.engF=i.t+9)}if(e.eng!==void 0&&e.eng>=0){let v=i.eng.L[e.eng];if(!v||v.pv<=0||v.occ!==null||i.t>e.engF)e.eng=-1;else{let y=Math.hypot(v.x-t.x,v.z-t.z);if(y<(v.type==="marcheur"?5:3.4)){e.util=!0,e.eng=-1;return}e.mxw=(v.x-t.x)/y,e.mzw=(v.z-t.z)/y,e.court=!0,wu(i,t,e);return}}if(!t.heros&&t.energie>=We.energie&&(h||m)&&i.r()<.06&&(e.hero=!0),e.but==="X"&&i.col.etat===1){let v=i.col;if(v.dessus(t)){let[g,b]=v.loc(t.x,t.z);i.t>(e.cT||0)&&(e.cT=i.t+1.5+i.r()*2,e.ca=(i.r()-.5)*17,e.cb=(i.r()-.5)*8);let[S,_]=v.monde(e.ca,e.cb);o=S-t.x,c=_-t.z;let T=Math.hypot(o,c);T<1.2?o=c=0:(o/=T,c/=T),e.mxw=o,e.mzw=c,e.court=!1,i.r()<.03&&(e.saute=!0),Au(i,t,e,h,u);return}let y=null,x=1e9;for(let[g,b]of Eu){let[S,_]=v.monde(g+1.5,b),T=Math.hypot(S-t.x,_-t.z);T<x&&(x=T,y=[S,_])}if(x>60){Op(i,t,e);return}e.mxw=(y[0]-t.x)/x,e.mzw=(y[1]-t.z)/x,e.court=!0,wu(i,t,e),Au(i,t,e,h,u);return}if(m){if(e.pl<0||i.t>e.plT){let y=r.pl[e.but],x=-1,g=-1e9;for(let b=0;b<6;b++){let S=y[i.r()*y.length|0],_=i.r()*6-Math.hypot(n.x[S]-t.x,n.z[S]-t.z)*.3;h&&(_+=s.voit(n.x[S],n.y[S]+.7,n.z[S],h.x,h.y+1.3,h.z)?0:5),_>g&&(g=_,x=S)}e.pl=x,e.plT=i.t+2.5+i.r()*3.5}o=n.x[e.pl]-t.x,c=n.z[e.pl]-t.z;let v=Math.hypot(o,c);v<.9?o=c=0:(o/=v,c/=v),l=v>6&&!h}else if(a>=0&&f){let v=r[e.but][e.var%3],y=a;for(let g=0;g<4;g++){let b=v.S[y];if(b<0||g&&(Math.abs(n.y[b]-t.y)>1.2||!s.libre((n.x[b]+t.x)/2,Math.max(n.y[b],t.y)+.1,(n.z[b]+t.z)/2,.36)))break;y=b}o=n.x[y]-t.x,c=n.z[y]-t.z;let x=Math.hypot(o,c);if(x<.05||v.S[a]<0){o=f.x-t.x,c=f.z-t.z;let g=Math.hypot(o,c)||1;o/=g,c/=g}else o/=x,c/=x}if(e.fuit=!1,h){let v=(h.x-t.x)/u,y=(h.z-t.z)/u,x=t.heros?t.camp?14:1:{carabine:24,gatling:18,eclat:7,precision:55}[t.arme];e.dt=(e.dt||0)-.15,e.dt<=0&&(e.dt=.5+i.r()*1.1,e.ds=i.r()<.5?-1:1,i.r()<.1+e.talent*.1&&u<25&&(e.saute=!0));let g=ki((u-x)/8,-1,1),b=m?.25:t.heros?1:.55;o=o*(1-b)+(v*g-y*e.ds*.8)*b,c=c*(1-b)+(y*g+v*e.ds*.8)*b,l=u>x*2.2&&!m,t.pv<t.pvM*.3&&!t.heros&&u<40&&(o=-v*.8-y*e.ds*.6,c=-y*.8+v*e.ds*.6,l=!0,e.fuit=!1);let S=Math.hypot(o,c)||1;S>1&&(o/=S,c/=S)}e.mxw=o,e.mzw=c,e.court=l,wu(i,t,e),Au(i,t,e,h,u)}function wu(i,t,e){if(e.px??(e.px=t.x),e.pz??(e.pz=t.z),e.bt=(e.bt||0)+.15,e.bt>.9&&(Math.hypot(t.x-e.px,t.z-e.pz)<.55&&Math.hypot(e.mxw,e.mzw)>.5?(e.saute=!0,e.dev=i.t+.6+i.r()*.6,e.da=i.r()<.5?1:-1,e.coince=(e.coince||0)+1,e.coince>5&&(e.tB=0,e.coince=0,e.pl=-1)):e.coince=0,e.bt=0,e.px=t.x,e.pz=t.z),i.t<(e.dev||0)){let n=e.mxw,s=e.mzw;e.mxw=n*.35-s*e.da,e.mzw=s*.35+n*e.da}}function Au(i,t,e,n,s){let r=e.talent,a=1-(i.o.facile||0)*.7;if(t.heros){e.pare=n&&s>6&&i.t-t.touche<.7&&i.r()<.7,n&&t.cd<=0&&(t.camp===0&&s>5&&s<17&&Math.abs(n.y-t.y)<3&&(e.cap=!0),t.camp===1&&s<8.5&&(e.cap=!0)),n&&t.cdG<=0&&s>9&&i.r()<.15&&(e.gren=!0);return}if(n&&e.vis){if(t.cdG<=0&&s>9&&s<26&&i.t-e.vuT>.8&&i.r()<(.02+.05*r)*a&&(e.gren=!0),t.cd<=0){let o=Oi[t.cls].cap;o==="roquette"&&s>8&&s<70&&(n.dans||i.r()<.05*a)&&(e.cap=!0),o==="bouclier"&&s<45&&(i.t-t.touche<.8||i.r()<.05)&&(e.cap=!0),o==="propulseur"&&(s>10&&s<24||t.pv<35)&&i.r()<.2&&(e.cap=!0),o==="balise"&&i.r()<.12&&(e.cap=!0)}}else t.cd<=0&&Oi[t.cls].cap==="propulseur"&&e.court&&i.r()<.012&&(e.cap=!0)}function Zy(i,t,e){let n=t.dans,s=t.i,r=i.W,a=i.F,o=e.cible>=0&&e.vis?i.E[e.cible]:null,c=o?Math.hypot(o.x-t.x,o.z-t.z):1e9,l=i.points.find(T=>T.id===e.but)||i.points[1],h=Math.hypot(l.x-n.x,l.z-n.z);if(s.sprint=!1,s.mx=0,n.type==="chasseur"){if(i.t-(n.vol||i.t)<1.6){s.mz=0,e.deg=i.t+1.4,s.pitch=.25;return}let T=Math.max(r.sol_(n.x,n.z),r.sol_(n.x+n.vx*.8,n.z+n.vz*.8),r.sol_(n.x+n.vx*1.5,n.z+n.vz*1.5)),E=n.y-T,d=E+n.vy*.75<11;if(n.pv<110&&(s.sprint=!0),(d||o&&c<34)&&(e.deg=i.t+(d?1.1:2.2)+i.r()*.6,e.fT=0,e.sy=n.yaw+(i.r()-.5)*1.1),e.deg>i.t){s.yaw=e.sy??n.yaw,s.pitch=n.y>58?0:d?.8:.42,s.mz=.6,s.tir=!1;return}if(o&&c<125){s.mz=c<60?-.6:.1,e.cap=n.cd<=0&&c<85&&Math.abs(ts(n.yaw,s.yaw))<.2&&i.r()<.3;return}if(i.t>(e.fT||0)||Math.hypot((e.fx||0)-n.x,(e.fz||0)-n.z)<28){e.fT=i.t+7;let w=i.points[i.r()*3|0],z=i.r()*pl;e.fx=w.x+Math.cos(z)*26,e.fz=w.z+Math.sin(z)*26}s.yaw+=ki(ts(s.yaw,Math.atan2(e.fx-n.x,e.fz-n.z)),-.35,.35),s.pitch=ki((T+34-n.y)*.03,-.35,.4),s.mz=.2;return}if(n.type==="moto"){let T=i.N,E=T.proche(n.x,n.y,n.z,3),d=a[l.id][e.var%3],w=E;if(E>=0)for(let R=0;R<9;R++){let M=d.S[w];if(M<0)break;w=M}let z=(E>=0?T.x[w]:l.x)-n.x,p=(E>=0?T.z[w]:l.z)-n.z,P=Math.atan2(z,p);o||(s.yaw+=ki(ts(s.yaw,P),-.8,.8),s.pitch=0),s.mz=Math.abs(ts(n.yaw,P))>1?.25:.8,e.bl=Math.hypot(n.vx,n.vz)<2?(e.bl||0)+1:0,(h<13||e.bl>14||n.pv<70)&&(e.util=!0,e.bl=0);return}let u=a.Nm,f=a.m[l.id],m=u.proche(n.x,n.y,n.z,5),v=m;if(m>=0)for(let T=0;T<5;T++){let E=f.S[v];if(E<0)break;v=E}let y=(m>=0?u.x[v]:l.x)-n.x,x=(m>=0?u.z[v]:l.z)-n.z,g=Math.hypot(y,x)||1;y/=g,x/=g,o||(s.yaw+=ki(ts(s.yaw,Math.atan2(y,x)),-.3,.3),s.pitch=-.05);let b=h<12||o&&c<38,S=Math.sin(s.yaw),_=Math.cos(s.yaw);s.mz=b?0:y*S+x*_,s.mx=b?0:-y*_+x*S,o&&n.cd<=0&&c<80&&i.r()<.1&&(e.cap=!0)}var Tu=Math.PI*2,rn=(i,t,e)=>i<t?t:i>e?e:i,jr=(i,t)=>{let e=(t-i)%Tu;return e>Math.PI&&(e-=Tu),e<-Math.PI&&(e+=Tu),e},$y={moto:[[0,.8,.9,.75],[0,.8,-.7,.8]],marcheur:[[0,4.4,0,1.75],[0,4.6,1.5,1.1],[0,4.3,-1.5,1.2]],chasseur:[[0,.9,2,.9],[0,.9,0,1.3],[0,.9,-2,1.1],[2.4,.8,-.6,.7],[-2.4,.8,-.6,.7]]},ml=class{constructor(t){this.S=t,this.L=[];for(let e of[0,1])for(let[n,s,r]of Lp){let a=e?-1:1,o=Ip[n];this.L.push({id:this.L.length,type:n,camp:e,T:o,x0:s*a,z0:r*a,yaw0:e?-Math.PI/2:Math.PI/2})}this.L.forEach(e=>this.pose(e))}pose(t){let e=this.S.W.sol_(t.x0,t.z0);Object.assign(t,{x:t.x0,z:t.z0,y:e+(t.type==="moto"?.5:0),vx:0,vy:0,vz:0,yaw:t.yaw0,pitch:0,roll:0,tete:t.yaw0,teteP:0,pv:t.T.pv,pvM:t.T.pv,occ:null,mort:0,chaud:0,surch:0,tT:0,s:0,vol:0,r:t.type==="moto"?.85:t.T.r,haut:t.T.h,au:!0,cd:0,dernier:this.S.t})}libre(t,e){return this.L.find(n=>n.camp===t&&n.type===e&&n.pv>0&&n.occ===null&&Math.hypot(n.x-n.x0,n.z-n.z0)<9)||null}pres(t,e,n,s,r){for(let a of this.L)if(a.pv>0&&a.camp!==r){for(let o of this.boules(a))if(Math.hypot(o[0]-t,o[1]-e,o[2]-n)<o[3]+s)return a}return null}boules(t){let e=Math.sin(t.yaw),n=Math.cos(t.yaw),s=t.type==="chasseur"?t.pitch:0,r=$y[t.type];return t.B||(t.B=r.map(()=>[0,0,0,0])),r.forEach((a,o)=>{let c=a[2]*Math.cos(s);t.B[o][0]=t.x+e*c-n*a[0],t.B[o][1]=t.y+a[1]+Math.sin(s)*a[2],t.B[o][2]=t.z+n*c+e*a[0],t.B[o][3]=a[3]}),t.B}rayon(t,e){let n=e,s=null;for(let r of this.L)if(!(r.pv<=0||r.camp===t.camp||!r.occ&&r.occ!==0)&&!(Math.abs(r.x-t.x)>e+8||Math.abs(r.z-t.z)>e+8))for(let a of this.boules(r)){let o=t.x-a[0],c=t.y-a[1],l=t.z-a[2],h=o*t.dx+c*t.dy+l*t.dz,u=o*o+c*c+l*l-a[3]*a[3],f=h*h-u;if(f<0)continue;let m=Math.max(0,-h-Math.sqrt(f));m<n&&(u<0||-h>0)&&(n=m,s=r)}return s?{t:n,e:s}:null}souffle(t,e,n,s,r,a,o,c,l){for(let h of this.L){if(h.pv<=0||h.camp===c)continue;let u=1e9;for(let f of this.boules(h))u=Math.min(u,Math.max(0,Math.hypot(f[0]-t,f[1]-e,f[2]-n)-f[3]));(u<s||h===o)&&this.blesse(h,r*(h===o?1:.8*(1-u/s)),a,{x:t,y:e,z:n,arme:l})}}blesse(t,e,n,s={}){if(t.pv<=0||this.S.fini||t.inv>this.S.t)return;t.pv-=e;let r=this.S;if(t.occ!==null){let a=r.E[t.occ];n&&n!==a&&(a.touches.set(n.id,(a.touches.get(n.id)||0)+e*.3),a.par=n.id,a.parT=r.t),a.touche=r.t}r.dis("touche",{v:t.id,e:t.occ??-1,src:n?n.id:-1,d:e,x:s.x??t.x,y:s.y??t.y+1,z:s.z??t.z,mort:t.pv<=0,arme:s.arme,eng:1}),t.pv<=0&&this.detruit(t,n,s)}detruit(t,e,n={}){let s=this.S;t.pv=0,t.mort=s.t;let r=t.occ!==null?s.E[t.occ]:null;r&&(r.dans=null,t.occ=null,r.inv=0,s.tue(r,e,{arme:n.arme||"engin",souf:1})),e&&e.camp!==t.camp&&s.points_(e,$n.engin,"engin"),s.dis("expl",{x:t.x,y:t.y+(t.type==="marcheur"?3.5:.8),z:t.z,r:t.type==="marcheur"?8:5,arme:"engin",camp:-1,gros:1}),s.dis("detruit",{v:t.id,type:t.type,x:t.x,y:t.y,z:t.z})}monte(t){let e=this.S;if(t.dans)return this.descend(t);if(t.heros)return;let n=null,s=1e9;for(let r of this.L){if(r.pv<=0||r.occ!==null||r.camp!==t.camp)continue;let a=Math.hypot(r.x-t.x,r.z-t.z)+Math.abs(r.y-t.y)*.3-(r.type==="marcheur"?1.6:0);a<4&&a<s&&(s=a,n=r)}if(n)return t.dans=n,n.occ=t.id,n.chaud=0,n.surch=0,n.tT=.4,n.vol=0,n.s=0,t.vise=0,t.bouc=0,t.boucPv=0,t.i.yaw=n.yaw,t.i.pitch=0,t.yaw=n.yaw,n.inv=e.t+.6,e.dis("monte",{e:t.id,v:n.id}),n}descend(t,e){let n=t.dans;if(!n)return;let s=this.S;t.dans=null,n.occ=null,n.dernier=s.t;let r=Math.sin(n.yaw),a=Math.cos(n.yaw),o=n.type==="marcheur"?2.8:1.9,c=!1;for(let[l,h]of[[a,-r],[-a,r],[-r,-a],[r,a]]){let u=n.x+l*o,f=n.z+h*o,m=Math.max(n.y+.1,s.W.sol_(u,f)+.05);if(s.W.libre(u,m,f,.4)){t.x=u,t.y=m,t.z=f,c=!0;break}}c||(t.x=n.x,t.y=n.y+(n.type==="marcheur"?6:1.8),t.z=n.z),t.vx=n.vx*.4,t.vz=n.vz*.4,t.vy=1,t.au=!1,n.type==="chasseur"&&n.vol&&(t.inv=3.5,t.para=s.t),s.dis("descend",{e:t.id,v:n.id,mort:!!e})}tire(t,e,n,s,r){let a=Ln[t.T.arme],o=this.S;if(t.tT-=n,t.surch>0){t.surch-=n,t.chaud=Math.max(0,t.surch/2.4);return}if(e.i.tir&&t.tT<=0&&!o.fini){t.tT=1/a.cad,t.tir_=o.t;let c=o.dir(e.i.yaw,e.i.pitch),l=o.mire(e,r.x,r.y,r.z,c,240),h=s[t.np=((t.np||0)+1)%s.length];o.tire(e,t.T.arme,h[0],h[1],h[2],r.x+c.x*l,r.y+c.y*l,r.z+c.z*l,{eng:t.id}),t.chaud+=a.ch,t.chaud>=1&&(t.chaud=1,t.surch=2.4,o.dis("surch",{e:e.id}))}else o.t-(t.tir_||0)>.35&&(t.chaud=Math.max(0,t.chaud-a.fr*n));e.chaud=t.chaud,e.surch=t.surch}conduit(t,e){let n=t.dans,s=t.i,r=this.S,a=r.W,o=n.T;if(s.util&&!t.utilP)return t.utilP=!0,this.descend(t);t.utilP=s.util,t.cd=Math.max(0,t.cd-e),t.cdG=Math.max(0,t.cdG-e);let c=Math.sin(n.yaw),l=Math.cos(n.yaw);if(t.pitch=s.pitch,t.yaw=s.yaw,n.type==="moto"){let h=jr(n.yaw,s.yaw),u=rn(h*5,-2.9,2.9);n.yaw+=u*e;let f=s.sprint&&s.mz>.3?1.28:1,m=n.vx*c+n.vz*l,v=rn(s.mz,-.45,1)*o.v*f,y=m+rn(v-m,-o.acc*e,o.acc*e),x=n.vx*-l+n.vz*c,g=x+(s.mx*7-x)*(1-Math.exp(-3.4*e));n.vx=c*y-l*g,n.vz=l*y+c*g;let b=Math.max(a.sol_(n.x,n.z),a.sol_(n.x+c*2.2,n.z+l*2.2)*.5+a.sol_(n.x,n.z)*.5,a.dessous(n.x,n.y+1,n.z,3)),S=n.y-b;n.vy+=((.62-S)*46*(S>.62?.32:1)-n.vy*7.5)*e,S>2.2&&(n.vy-=13*e),n.vy=rn(n.vy,-24,14);let _=Math.hypot(n.vx,n.vz);n.au=!1,a.bouge(n,e);let T=Math.hypot(n.vx,n.vz);if(_-T>13&&this.blesse(n,(_-T)*4,null,{arme:"choc"}),n.pv<=0)return;n.roll+=(rn(u*.28-s.mx*.2,-.6,.6)-n.roll)*(1-Math.exp(-7*e));let E=Math.atan2(a.sol_(n.x+c*1.4,n.z+l*1.4)-a.sol_(n.x-c*1.4,n.z-l*1.4),2.8);if(n.pitch+=(rn(E,-.6,.6)+rn((v-m)*.008,-.12,.12)-n.pitch)*(1-Math.exp(-6*e)),T>13)for(let d of r.E)d.camp!==t.camp&&d.pv>0&&!d.dans&&Math.hypot(d.x-n.x-c,d.z-n.z-l)<1.5&&Math.abs(d.y-n.y)<1.8&&(r.blesse(d,130,t,{arme:"choc",dx:c,dz:l,souf:1}),n.vx*=.82,n.vz*=.82);this.tire(n,t,e,[-1,1].map(d=>[n.x+c*1.9-l*d*.42,n.y+.6,n.z+l*1.9+c*d*.42]),{x:n.x,y:n.y+1.9,z:n.z})}else if(n.type==="marcheur"){n.tete+=rn(jr(n.tete,s.yaw)*6,-2.4,2.4)*e,n.teteP+=(rn(s.pitch,-.6,.5)-n.teteP)*(1-Math.exp(-7*e));let h=Math.hypot(s.mx,s.mz),u=Math.sin(s.yaw),f=Math.cos(s.yaw),m=0,v=0;if(h>.1){let d=o.v*(s.sprint?1.35:1)/Math.max(1,h);m=(u*s.mz-f*s.mx)*d,v=(f*s.mz+u*s.mx)*d;let w=Math.atan2(m,v),z=jr(n.yaw,w);Math.abs(z)>1.9&&(z=jr(n.yaw+Math.PI,w)),n.yaw+=rn(z*2,-.95,.95)*e}let y=1-Math.exp(-3.2*e);n.vx+=(m-n.vx)*y,n.vz+=(v-n.vz)*y;let x=n.x,g=n.z;n.x+=n.vx*e,n.z+=n.vz*e;for(let d=0;d<2;d++)for(let[w,z]of[[0,0],[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])for(let p of[2.7,4.4])a.autour(n.x+w,n.z+z,P=>{if(P.y+P.ey<n.y+2.1)return;let R=a.contact(P,n.x+w,n.y+p,n.z+z,1);if(R>0&&a.ny<.8){let M=Math.hypot(a.nx,a.nz)||1;n.x+=a.nx/M*R,n.z+=a.nz/M*R}});n.x=rn(n.x,-134,134),n.z=rn(n.z,-94,94);let b=(d,w)=>a.sol_(d,w),S=Math.max(b(n.x,n.z)*.4+(b(n.x+1.8,n.z+1.8)+b(n.x-1.8,n.z+1.8)+b(n.x+1.8,n.z-1.8)+b(n.x-1.8,n.z-1.8))*.15,b(n.x,n.z)-.4);if(S-n.y>1.2?(n.x=x,n.z=g,n.vx*=-.2,n.vz*=-.2):n.y+=(S-n.y)*(1-Math.exp(-5*e)),Math.hypot(n.vx,n.vz)>1)for(let d of r.E)d.camp!==t.camp&&d.pv>0&&!d.dans&&d.y<n.y+1.6&&Math.hypot(d.x-n.x,d.z-n.z)<1.9&&r.blesse(d,170*e,t,{arme:"ecrase"});let _=Math.sin(n.tete),T=Math.cos(n.tete),E=[-1,1].map(d=>[n.x+_*2.9-T*d*.75,n.y+4.1+n.teteP*2.4,n.z+T*2.9+_*d*.75]);if(this.tire(n,t,e,E,{x:n.x,y:n.y+6.2,z:n.z}),s.cap&&!t.capP&&n.cd<=0&&(n.cd=9,n.salve=6,n.salveT=0,r.dis("salve",{v:n.id,e:t.id})),t.capP=s.cap,n.salve>0&&(n.salveT-=e)<=0){n.salveT=.13,n.salve--;let d=r.dir(s.yaw,s.pitch),w=r.mire(t,n.x,n.y+6.2,n.z,d,160),z=n.salve%2?1:-1,p=n.x-T*z*1.5,P=n.y+5.6,R=n.z+_*z*1.5,M=n.x+d.x*w+(r.r()-.5)*5-p,I=n.y+6.2+d.y*w-P,O=n.z+d.z*w+(r.r()-.5)*5-R,C=Math.hypot(M,I,O);r.gren.push({x:p,y:P,z:R,vx:M/C*38,vy:I/C*38,vz:O/C*38,t:5,src:t.id,camp:t.camp,roq:1,id:r.nG=(r.nG||0)+1}),r.dis("roq",{x:p,y:P,z:R})}}else{n.vol||(n.vol=r.t,n.s=14,n.yv=n.y+13,n.p0=1);let h=r.t-n.vol<1.5;if(h)n.vy=11,n.y+=n.vy*e,n.s=10,n.x+=c*7*e,n.z+=l*7*e,n.pitch+=(.1-n.pitch)*.1,n.yaw+=rn(jr(n.yaw,s.yaw),-1,1)*e;else{let m=s.yaw,v=rn(s.pitch,-1.25,1.1);(Math.abs(n.x)>158||Math.abs(n.z)>116)&&(m=Math.atan2(-n.x,-n.z),t.i.yaw=n.yaw),n.y>72&&(v=Math.min(v,-.3));let y=jr(n.yaw,m),x=rn(y*3.4,-1.9,1.9);n.yaw+=x*e,n.pitch+=rn((v-n.pitch)*4,-1.7,1.7)*e,n.roll+=(rn(x*.75-s.mx*.5,-1.25,1.25)-n.roll)*(1-Math.exp(-5*e));let g=s.sprint?62:s.mz>.2?50:s.mz<-.2?24:37;n.s+=rn(g-n.s,-26*e,20*e);let b=r.dir(n.yaw,n.pitch),S=s.mx*7;n.vx=b.x*n.s-Math.cos(n.yaw)*S,n.vy=b.y*n.s,n.vz=b.z*n.s+Math.sin(n.yaw)*S,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e}let u=0,f=a.sol_(n.x,n.z);if(n.y<f+.5&&!h){let m=a.pente(n.x,n.z),v=-(n.vx*a.nx+n.vy*a.ny+n.vz*a.nz);u=Math.max(u,v),n.y=f+.55,n.pitch=Math.max(n.pitch,.12)}if(a.autour(n.x,n.z,m=>{let v=a.contact(m,n.x,n.y+.8,n.z,1.1);if(v>0){let y=-(n.vx*a.nx+n.vy*a.ny+n.vz*a.nz);u=Math.max(u,y+3),n.x+=a.nx*v,n.y+=a.ny*v,n.z+=a.nz*v}}),u>5&&(this.blesse(n,u>24?9999:u*7,null,{arme:"choc"}),n.pv<=0))return;if(this.tire(n,t,e,[-1,1].map(m=>[n.x+Math.sin(n.yaw)*2.5-Math.cos(n.yaw)*m*1.6,n.y+.8+n.pitch*2,n.z+Math.cos(n.yaw)*2.5+Math.sin(n.yaw)*m*1.6]),{x:n.x,y:n.y+1.6,z:n.z}),s.cap&&!t.capP&&n.cd<=0){n.cd=7;let m=r.dir(s.yaw,s.pitch);for(let v of[-1,1])r.gren.push({x:n.x-Math.cos(n.yaw)*v,y:n.y+.3,z:n.z+Math.sin(n.yaw)*v,vx:m.x*85,vy:m.y*85,vz:m.z*85,t:3.5,src:t.id,camp:t.camp,roq:1,id:r.nG=(r.nG||0)+1});r.dis("roq",{x:n.x,y:n.y,z:n.z})}t.capP=s.cap}n.cd=Math.max(0,n.cd-e),t.dans&&(t.x=n.x,t.y=n.y,t.z=n.z,t.vx=n.vx,t.vy=n.vy,t.vz=n.vz)}pas(t){let e=this.S,n=e.W;for(let s of this.L){if(s.pv<=0){e.t-s.mort>s.T.reapp&&(this.pose(s),e.dis("engin",{v:s.id}));continue}if(s.occ!==null)continue;let r=Math.max(n.sol_(s.x,s.z),s.type==="marcheur"?-99:n.dessous(s.x,s.y+1,s.z,60)),a=r+(s.type==="moto"?.5+Math.sin(e.t*1.6+s.id)*.05:0);if(s.type==="chasseur"&&s.vol){s.vy-=16*t,s.x+=s.vx*t,s.z+=s.vz*t,s.y+=s.vy*t,s.pitch=Math.max(-1,s.pitch-t*.5),s.roll+=t*2,s.y<a+.4&&this.detruit(s,null,{});continue}s.vx*=.95,s.vz*=.95,s.x+=s.vx*t,s.z+=s.vz*t,s.y+=(a-s.y)*Math.min(1,t*6),s.roll*=.95,s.type!=="marcheur"&&(s.pitch*=.95),Math.hypot(s.x-s.x0,s.z-s.z0)>6&&e.t-s.dernier>40&&(s.pv=0,s.mort=e.t-s.T.reapp)}}};var qa=Math.PI*2,Ke=(i,t,e)=>i<t?t:i>e?e:i,ws=(i,t)=>{let e=(t-i)%qa;return e>Math.PI&&(e-=qa),e<-Math.PI&&(e+=qa),e},Qy=22,t_=7.8,Ru=()=>({mx:0,mz:0,yaw:0,pitch:0,tir:!1,vise:!1,saut:!1,sprint:!1,gren:!1,cap:!1,util:!1,heros:!1,frais:!1}),Xa=class{constructor(t,e,n={}){this.W=t,this.N=e,this.o=n;let s=(n.graine||1)>>>0;if(this.r=()=>{s|=0,s=s+1831565813|0;let a=Math.imul(s^s>>>15,1|s);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},this.t=0,this.ev=[],this.tirs=[],this.gren=[],this.E=[],this.fini=null,this.renforts=[We.renforts,We.renforts],this.purge=[0,0],this.points=Pp.map(a=>({...a,y:t.sol_(a.x,a.z)+(a.id==="C"?1.45:.2),camp:-1,k:0,qui:-1,n:[0,0]})),n.depart)for(let[a,o]of[[0,0],[2,1]])Object.assign(this.points[a],{camp:o,k:1,qui:o});this.zones=[],this.dif=n.dif??.5,this.eng=new ml(this),this.col=new dl(this);let r=n.equipe||We.equipe;for(let a=0;a<2;a++)for(let o=0;o<r;o++){let c={id:this.E.length,camp:a,k:o,bot:!0,nom:"BOT",cls:ll[[0,1,2,3,0,2,1,0][o%8]],i:Ru(),x:0,y:-50,z:0,vx:0,vy:0,vz:0,r:.4,haut:1.8,yaw:0,pv:0,mort:0,pts:0,elim:0,morts:0,prises:0,serie:0,energie:0,touches:new Map,vu:0,ai:{talent:.25+this.r()*.75}};this.E.push(c)}this.E.forEach(a=>this.apparait(a,!0))}dis(t,e){this.ev.push({k:t,...e})}points_(t,e,n){!t||!e||(t.pts+=e,t.heros||(t.energie=Math.min(We.energie,t.energie+e)),this.dis("pts",{e:t.id,n:e,r:n}))}ou(t){let e=t.camp,n=[{...Ha[e],y:0,b:1}];for(let a of this.points)a.camp===e&&a.k>.98&&n.push(a);let s=n[0];if(t.ouPt!==void 0&&t.ouPt!==null){let a=n.find(o=>o.id===t.ouPt);if(a)return a;if(t.ouPt==="base"||t.ouPt[0]==="!")return n[0]}let r=-1e9;for(let a of n){let o=a.b?-70:0,c=this.points.filter(l=>l.camp!==e);for(let l of c)o=Math.max(o,(a.b?-40:0)-Math.hypot(a.x-l.x,a.z-l.z)*.5);!a.b&&a.n[1-e]>0&&(o-=60),o+=this.r()*26,o>r&&(r=o,s=a)}return s}degage(t,e,n,s){let r=this.W,a=Math.sin(s),o=Math.cos(s),c=t-o*.55-a*2.6,l=e+1.95,h=n+a*.55-o*2.6;if(!r.voit(t,e+1.7,n,c,l,h))return-50;let u=0;for(let[f,m]of[[0,.8],[.14,.5],[-.14,.5],[.4,.2],[-.4,.2]]){let v=r.rayon(c,l,h,Math.sin(s+f),0,Math.cos(s+f),40);u+=(v?v.t:40)*m}return u}apparait(t,e){let n=null;if(t.bot&&!e){if(t.ouPt=null,!this.fini){for(let u of this.eng.L)if(u.camp===t.camp&&u.pv>0&&u.occ===null&&this.t-u.dernier>7&&Math.hypot(u.x-u.x0,u.z-u.z0)<6&&this.r()<{marcheur:.5,chasseur:.4,moto:.12}[u.type]){n=u;break}}}else t.ouPt&&t.ouPt[0]==="!"&&(n=this.eng.libre(t.camp,t.ouPt.slice(1)),t.ouPt=null,n||(t.ouPt="base"));let s=n?{...Ha[t.camp],b:1}:e&&this.o.depart?(u=>({x:u.x*.62,z:u.z*.62}))(this.points[t.camp?2:0]):this.ou(t),r=t.camp,a=this.W;t.ouPt==="base"&&!t.bot&&(t.ouPt=null);let o=!1,c=null,l=-1e9;for(let u=0;u<30&&!o;u++){let f,m;if(s.b)f=s.x+(this.r()-.5)*15+(r?-4:4),m=s.z+(this.r()-.5)*17;else{let y=this.r()*qa,x=9+this.r()*8;f=s.x+Math.cos(y)*x,m=s.z+Math.sin(y)*x}let v=this.N.proche(f,a.sol_(f,m),m,2);if(!(v<0||this.N.y[v]-a.sol_(f,m)>.6||this.F&&this.F.b.D[v]>1e8)&&(t.x=this.N.x[v],t.y=this.N.y[v]+.02,t.z=this.N.z[v],!(u<22&&this.E.some(y=>y.pv>0&&y!==t&&Math.hypot(y.x-t.x,y.z-t.z)<(y.camp===r?1.4:15))))){if(!t.bot&&u<22){let y=s.b?s.yaw:this.versEnnemi(t),x=this.degage(t.x,t.y,t.z,y);if(x>l&&(l=x,c=[t.x,t.y,t.z]),x<82)continue}o=!0}}!o&&c&&([t.x,t.y,t.z]=c),t.cls=t.clsV||t.cls;let h=Oi[t.cls];Object.assign(t,{vx:0,vy:0,vz:0,pv:h.pv,pvM:h.pv,arme:h.arme,chaud:0,surch:0,tT:0,cd:0,cdM:h.cd,cdG:0,cdGM:12,mort:0,yaw:s.b?s.yaw:this.versEnnemi(t),pitch:0,au:!0,heros:!1,bouc:0,boucPv:0,dans:null,touche:-9,tir_:0,monte:0,roule:0,ruee:0,para:-9,prop:-9,inv:1.2,haut:1.8,r:.4,sprint:!1,vise:0,recul:0,etourdi:0,bloc:!1,mel:0}),t.i.yaw=t.yaw,t.i.pitch=0,t.touches.clear(),t.ne=this.t,t.ai.but=null,e?t.k%2===0&&(t.y+=.01):this.dis("nait",{e:t.id}),n&&(t.x=n.x,t.y=n.y,t.z=n.z,this.eng.monte(t))}versEnnemi(t){let e=null,n=1e9;for(let s of this.points){if(s.camp===t.camp)continue;let r=Math.hypot(s.x-t.x,s.z-t.z);r>6&&r<n&&(n=r,e=s)}return e?Math.atan2(e.x-t.x,e.z-t.z):Math.atan2(-t.x,-t.z)}oeil(t,e={}){let n=t.dans?0:t.heros?1.75:1.62,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=t.dans?0:t.ep??.46;return e.x=t.x-r*a,e.y=t.y+n,e.z=t.z+s*a,e}dir(t,e,n={}){let s=Math.cos(e);return n.x=Math.sin(t)*s,n.y=Math.sin(e),n.z=Math.cos(t)*s,n}bouche(t,e={}){let n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=.75,a=.24;return e.x=t.x+n*r-s*a,e.y=t.y+1.38+Math.sin(t.pitch)*.6,e.z=t.z+s*r+n*a,e}mire(t,e,n,s,r,a=220){let o=this.W.rayon(e,n,s,r.x,r.y,r.z,a),c=o?o.t:a;for(let l of this.E){if(l.pv<=0||l===t||l.camp===t.camp||l.dans)continue;let h=this.corps(l,e,n,s,r.x,r.y,r.z,c,.1);h>=0&&(c=Math.min(c,h))}return Math.max(c,2.5)}corps(t,e,n,s,r,a,o,c,l=0){let h=t.r+.06+l,u=e-t.x,f=s-t.z,m=r*r+o*o,v;if(m<1e-6)v=0;else{let x=u*r+f*o,g=u*u+f*f-h*h,b=x*x-m*g;if(b<0)return-1;if(v=(-x-Math.sqrt(b))/m,v<0){if(g>0)return-1;v=0}}let y=n+a*v-t.y;if(v>c)return-1;if(y<-.05||y>t.haut+.12){if(Math.abs(a)<1e-6)return-1;let x=((y>0?t.haut+.1:0)+t.y-n)/a,g=u+r*x,b=f+o*x;if(x<v||x>c||g*g+b*b>h*h)return-1;v=x}return this.yT=n+a*v-t.y,v}tire(t,e,n,s,r,a,o,c,l={}){let h=Ln[e],u=h.n||1,f=Math.hypot(a-n,o-s,c-r)||1;for(let m=0;m<u;m++){let v=l.disp??h.disp,y=this.r()*qa,x=Math.sqrt(this.r())*v,g=(a-n)/f,b=(o-s)/f,S=(c-r)/f,_=Math.hypot(g,S)||1,T=-S/_,E=g/_,d=_,w=Math.cos(y)*x,z=Math.sin(y)*x;g+=T*w+-g/_*b*z,b+=d*z,S+=E*w+-S/_*b*z;let p=Math.hypot(g,b,S);this.tirs.push({x:n,y:s,z:r,dx:g/p,dy:b/p,dz:S/p,v:h.v,A:h,arme:e,src:t.id,camp:t.camp,d:0,deg:h.deg*(l.k||1),id:this.nT=(this.nT||0)+1,eng:l.eng})}this.dis("tir",{e:t.id,arme:e,x:n,y:s,z:r,tx:a,ty:o,tz:c,eng:l.eng,col:l.col})}tirSoldat(t,e){let n=Ln[t.arme],s=t.i;if(t.tT-=e,t.surch>0){if(t.surch-=e,t.chaud=Math.max(0,t.surch/t.surchM),s.frais&&!t.fraisP&&t.surch>0){let a=1-t.surch/t.surchM;a>.38&&a<.56?(t.surch=0,t.chaud=0,this.dis("frais",{e:t.id,ok:1})):t.fraisR||(t.fraisR=1,t.surch+=.5,this.dis("frais",{e:t.id,ok:0}))}t.surch<=0&&(t.chaud=0),t.fraisP=s.frais,t.monte=0;return}if(s.frais&&!t.fraisP&&t.chaud>.25){t.surchM=t.surch=1.5,t.fraisR=0,this.dis("surch",{e:t.id,main:1}),t.fraisP=!0;return}t.fraisP=s.frais;let r=s.tir&&!t.sprint;if(n.monte&&(t.monte=Ke((t.monte||0)+(s.tir&&!t.sprint?e:-e*1.5)/n.monte,0,1)),r&&t.tT<=0&&(!n.monte||t.monte>=1)){t.tT=Math.max(t.tT+1/n.cad,1/n.cad*.5),t.tir_=this.t;let a=this.oeil(t),o=this.dir(t.yaw,t.pitch),c=this.mire(t,a.x,a.y,a.z,o),l=this.bouche(t),h=Math.hypot(t.vx,t.vz),u=(t.vise>.6?n.dispV:n.disp)*(1+(h>1?.35:0)+(t.au?0:.8))+(t.bot?0:t.recul*.35)+(t.dispB||0);this.W.voit(a.x,a.y,a.z,l.x,l.y,l.z)||(l.x=a.x,l.y=a.y-.1,l.z=a.z),this.tire(t,t.arme,l.x,l.y,l.z,a.x+o.x*c,a.y+o.y*c,a.z+o.z*c,{disp:u,k:t.kDeg||1}),t.chaud+=n.ch,t.recul=Math.min(.05,t.recul+n.rec),t.chaud>=1&&(t.chaud=1,t.surchM=t.surch=2.4,t.fraisR=0,this.dis("surch",{e:t.id}))}else this.t-t.tir_>.35&&(t.chaud=Math.max(0,t.chaud-n.fr*e));t.recul=Math.max(0,t.recul-e*.09)}avanceTirs(t){let e=this.tirs,n=0;for(let s of e){let r=s.v*t,a=r,o=null,c=this.W.rayon(s.x,s.y,s.z,s.dx,s.dy,s.dz,r);c&&(a=c.t,o={nx:c.x,ny:c.y,nz:c.z,sol:c.sol,roc:c.s&&c.s.k===2});let l=null,h=!1,u=null;for(let m of this.E){if(m.pv<=0||m.camp===s.camp||m.dans||m.id===s.src||Math.abs(m.x-s.x)>r+2||Math.abs(m.z-s.z)>r+2)continue;let v=this.corps(m,s.x,s.y,s.z,s.dx,s.dy,s.dz,a);v>=0&&(a=v,l=m,h=this.yT>m.haut*.82)}let f=this.eng.rayon(s,a);if(f&&(a=f.t,u=f.e,l=null),s.x+=s.dx*a,s.y+=s.dy*a,s.z+=s.dz*a,s.d+=a,l||o||u){let m=s.A,v=this.E[s.src];m.souf&&this.explose(s.x-s.dx*.15,s.y-s.dy*.15,s.z-s.dz*.15,m.souf,m.degS,v,s.arme,l||u,s.camp);let y=1;if(s.d>m.port&&(y=Math.max(m.mini,1-(s.d-m.port)/(m.port*1.2)*(1-m.mini))),l){let x=Math.sin(l.yaw),g=Math.cos(l.yaw),b=-(s.dx*x+s.dz*g);if(l.bloc&&b>.25){this.dis("devie",{x:s.x,y:s.y,z:s.z,e:l.id});let S=Math.hypot(s.dx,s.dz);if(v&&v.pv>0){let _=v.x-s.x,T=v.y+1.2-s.y,E=v.z-s.z,d=Math.hypot(_,T,E)||1;this.tirs2||(this.tirs2=[]),this.tirs2.push({...s,dx:_/d+(this.r()-.5)*.06,dy:T/d+(this.r()-.5)*.06,dz:E/d+(this.r()-.5)*.06,src:l.id,camp:l.camp,d:0,deg:s.deg*.8,id:this.nT=(this.nT||0)+1})}}else l.boucPv>0&&b>.1?(l.boucPv-=s.deg*y,this.dis("bouc",{x:s.x,y:s.y,z:s.z,e:l.id}),l.boucPv<=0&&(l.bouc=0,this.dis("boucFin",{e:l.id}))):this.blesse(l,s.deg*y*(h?m.tete||1.5:1),v,{arme:s.arme,tete:h,x:s.x,y:s.y,z:s.z,dx:s.dx,dz:s.dz})}else u&&this.eng.blesse(u,s.deg*y*(m.gros?1:.55),v,{x:s.x,y:s.y,z:s.z,arme:s.arme});this.dis("impact",{x:s.x,y:s.y,z:s.z,nx:o&&!l&&!u?o.nx:-s.dx,ny:o&&!l&&!u?o.ny:-s.dy,nz:o&&!l&&!u?o.nz:-s.dz,m:l?l.camp?"machine":"corps":u?"metal":o.sol?"sable":o.roc?"roche":"metal",camp:s.camp,gros:m.gros,src:s.src});continue}s.d<260&&(e[n++]=s)}e.length=n,this.tirs2&&(e.push(...this.tirs2),this.tirs2=null)}explose(t,e,n,s,r,a,o,c,l=a?a.camp:-1){this.dis("expl",{x:t,y:e,z:n,r:s,arme:o,camp:l});for(let h of this.E){if(h.pv<=0||h.dans||h.camp===l&&h!==a)continue;let u=Math.hypot(h.x-t,h.y+.9-e,h.z-n);if(u>s+.4||h!==c&&u>1&&!this.W.voit(t,e+.25,n,h.x,h.y+1,h.z))continue;let f=h===c?1:1-.75*Ke((u-.8)/s,0,1);this.blesse(h,r*f*(h===a?.45:1),a,{arme:o,x:t,y:e,z:n,dx:(h.x-t)/(u||1),dz:(h.z-n)/(u||1),souf:1}),h.pv>0&&!h.heros&&(h.vx+=(h.x-t)/(u||1)*5*f,h.vz+=(h.z-n)/(u||1)*5*f,h.vy=Math.max(h.vy,3.2*f),h.au=!1)}this.eng.souffle(t,e,n,s,r,a,c,l,o)}blesse(t,e,n,s={}){t.pv<=0||t.inv>0||this.fini||(n&&!n.bot&&n.camp!==t.camp&&(e*=1.06),!t.bot&&this.o.doux&&(e*=this.o.doux),t.bouc>0&&s.souf&&(e*=.5),t.heros&&(e*=.8),t.pv-=e,t.touche=this.t,n&&n!==t&&(t.touches.set(n.id,(t.touches.get(n.id)||0)+e),t.par=n.id,t.parT=this.t),this.dis("touche",{e:t.id,src:n?n.id:-1,d:e,tete:!!s.tete,x:s.x??t.x,y:s.y??t.y+1.2,z:s.z??t.z,mort:t.pv<=0,arme:s.arme}),t.pv<=0&&this.tue(t,n,s))}tue(t,e,n={}){if(t.pv=0,t.morts++,t.serie=0,t.mort=this.t,t.dans&&this.eng.descend(t,!0),t.heros&&(t.energie=0,this.dis("herosFin",{e:t.id})),t.heros=!1,t.bouc=0,this.renforts[t.camp]=Math.max(0,this.renforts[t.camp]-1),e&&e!==t&&e.camp!==t.camp){e.elim++,e.serie++,this.points_(e,$n.mort+(n.tete?$n.tete:0)+(t.herosP?$n.heros:0),n.tete?"tete":"elim");for(let s of this.points)if(s.camp===e.camp&&Math.hypot(s.x-e.x,s.z-e.z)<s.r+5){this.points_(e,$n.defense,"def");break}e.heros&&(e.pv=Math.min(e.pvM,e.pv+45))}for(let[s,r]of t.touches)(!e||s!==e.id)&&r>20&&this.E[s].camp!==t.camp&&(this.points_(this.E[s],$n.aide,"aide"),this.E[s].aides=(this.E[s].aides||0)+1);t.renait=this.t+(t.bot?4+this.r()*4:5),this.dis("mort",{e:t.id,src:e?e.id:-1,arme:n.arme||"chute",tete:!!n.tete,dx:n.dx||0,dz:n.dz||0,souf:!!n.souf,x:t.x,y:t.y,z:t.z})}capacites(t,e){let n=t.i;if(t.cd=Math.max(0,t.cd-e),t.cdG=Math.max(0,t.cdG-e),t.bouc>0&&(t.bouc-=e,t.bouc<=0&&(t.boucPv=0,this.dis("boucFin",{e:t.id}))),n.gren&&!t.grenP&&t.cdG<=0&&!t.heros){t.cdG=t.cdGM;let s=this.bouche(t),r=this.dir(t.yaw,Ke(t.pitch+.16,-1.2,1.2));this.gren.push({x:t.x-Math.cos(t.yaw)*.3,y:t.y+1.6,z:t.z+Math.sin(t.yaw)*.3,vx:r.x*17+t.vx*.5,vy:r.y*17+2,vz:r.z*17+t.vz*.5,t:1.9,src:t.id,camp:t.camp,id:this.nG=(this.nG||0)+1}),this.dis("lance",{e:t.id})}if(t.grenP=n.gren,t.heros)return this.herosCap(t,e);if(n.cap&&!t.capP&&t.cd<=0){let s=Oi[t.cls].cap;if(t.cd=t.cdM,s==="roquette"){let r=this.oeil(t),a=this.dir(t.yaw,t.pitch),o=this.mire(t,r.x,r.y,r.z,a),c=this.bouche(t);this.gren.push({x:c.x,y:c.y+.3,z:c.z,...(()=>{let l=r.x+a.x*o-c.x,h=r.y+a.y*o-c.y-.3,u=r.z+a.z*o-c.z,f=Math.hypot(l,h,u);return{vx:l/f*46,vy:h/f*46,vz:u/f*46}})(),t:4,src:t.id,camp:t.camp,roq:1,id:this.nG=(this.nG||0)+1})}else if(s==="bouclier")t.bouc=7,t.boucPv=260;else if(s==="propulseur"){let r=Math.sin(t.yaw),a=Math.cos(t.yaw),o=r*n.mz-a*n.mx,c=a*n.mz+r*n.mx,l=Math.hypot(o,c);l<.1?(o=r,c=a):(o/=l,c/=l),t.vx=o*13,t.vz=c*13,t.vy=9.5,t.au=!1,t.prop=this.t}else if(s==="balise"){this.zones.push({x:t.x,y:t.y,z:t.z,r:42,t:7,camp:t.camp,k:"balise"});let r=0;for(let a of this.E)a.camp!==t.camp&&a.pv>0&&Math.hypot(a.x-t.x,a.z-t.z)<42&&(a.repere=this.t+7,r++);r&&this.points_(t,Math.min(60,r*10),"reper")}this.dis("cap",{e:t.id,c:s})}t.capP=n.cap}devient(t){if(t.heros||t.dans||t.pv<=0||t.energie<We.energie)return!1;if(this.E.some(n=>n!==t&&n.camp===t.camp&&n.heros))return this.dis("occupe",{e:t.id}),!1;let e=di[t.camp];return Object.assign(t,{heros:!0,herosP:!0,pv:e.pv,pvM:e.pv,arme:e.arme||"carabine",chaud:0,surch:0,cd:0,cdM:e.cd,cdG:0,cdGM:e.cdG,r:.46,haut:2,energie:0,inv:1,mel:0}),this.dis("heros",{e:t.id}),!0}herosCap(t,e){let n=di[t.camp],s=t.i,r=Math.sin(t.yaw),a=Math.cos(t.yaw);if(t.pv-=e*7,t.pv<=0){t.pv=1,this.tue(t,null,{arme:"temps"});return}if(t.bloc=!!s.vise&&t.camp===0&&!(t.mel>.1),t.mel=Math.max(0,t.mel-e),n.melee&&s.tir&&t.mel<=0&&!t.bloc&&(t.mel=1/n.melee.cad,t.coup=((t.coup||0)+1)%3,t.coupT=.16,this.dis("melee",{e:t.id,n:t.coup}),t.au&&(t.vx+=r*5,t.vz+=a*5)),t.coupT>0&&(t.coupT-=e,t.coupT<=0)){let o=0;for(let l of this.E){if(l.camp===t.camp||l.pv<=0||l.dans)continue;let h=l.x-t.x,u=l.z-t.z,f=Math.hypot(h,u);f<n.melee.r+l.r&&Math.abs(l.y-t.y)<2.4&&(f<1.1||Math.acos(Ke((h*r+u*a)/f,-1,1))<n.melee.arc)&&(this.blesse(l,n.melee.deg,t,{arme:"heros0",dx:h/f,dz:u/f,x:l.x,y:l.y+1.2,z:l.z}),l.pv>0&&(l.vx+=h/f*6,l.vz+=u/f*6),o++)}let c=this.eng.pres(t.x+r*2,t.y+1,t.z+a*2,2.6,t.camp);c&&(this.eng.blesse(c,n.melee.deg*1.4,t,{x:t.x+r*2,y:t.y+1.4,z:t.z+a*2,arme:"heros0"}),o++),o&&this.dis("coupOk",{e:t.id,x:t.x+r*1.6,y:t.y+1.2,z:t.z+a*1.6})}if(s.cap&&!t.capP&&t.cd<=0){if(t.cd=t.cdM,t.camp===0){t.ruee=.34;let o=this.dir(t.yaw,Ke(t.pitch,-.3,.5));t.rx=o.x*34,t.ry=o.y*26+1,t.rz=o.z*34,t.rueeT=new Set}else{for(let c of this.E){if(c.camp===t.camp||c.pv<=0||c.dans)continue;let l=t.x-c.x,h=t.z-c.z;Math.hypot(l,h)<9.5&&Math.abs(c.y-t.y)<6&&(c.vx=l*1.5,c.vz=h*1.5,c.vy=7,c.au=!1,c.etourdi=1.6,this.blesse(c,48,t,{arme:"heros1",x:c.x,y:c.y+1,z:c.z}))}this.explSansDeg=1}this.dis("hcap",{e:t.id,camp:t.camp})}if(t.capP=s.cap,t.ruee>0){t.ruee-=e,t.vx=t.rx,t.vy=t.ry,t.vz=t.rz,t.au=!1;for(let o of this.E)o.camp!==t.camp&&o.pv>0&&!o.dans&&!t.rueeT.has(o.id)&&Math.hypot(o.x-t.x,o.z-t.z)<2&&Math.abs(o.y-t.y)<2.2&&(t.rueeT.add(o.id),this.blesse(o,85,t,{arme:"heros0",dx:t.rx/34,dz:t.rz/34,x:o.x,y:o.y+1,z:o.z}));t.ruee<=0&&(t.vx*=.25,t.vz*=.25,t.vy=0)}if(s.gren&&!t.grenH&&t.cdG<=0){t.cdG=t.cdGM;let o=this.dir(t.yaw,t.pitch);if(t.camp===0)this.gren.push({x:t.x+o.x,y:t.y+1.5,z:t.z+o.z,vx:o.x*40,vy:o.y*40,vz:o.z*40,t:1.6,src:t.id,camp:t.camp,roq:1,lame:1,id:this.nG=(this.nG||0)+1});else{let c=13,l=this.W.rayon(t.x,t.y+1.2,t.z,o.x,Math.max(o.y,-.1),o.z,14);l&&(c=Math.max(0,l.t-.8)),this.dis("saute",{x:t.x,y:t.y+1,z:t.z,e:t.id}),t.x+=o.x*c,t.y+=Math.max(o.y,-.1)*c+.2,t.z+=o.z*c,t.y=Math.max(t.y,this.W.sol_(t.x,t.z)+.05),t.vy=0}this.dis("hgren",{e:t.id,camp:t.camp})}t.grenH=s.gren}avanceGren(t){let e=0,n=this.gren;for(let s of n){s.t-=t;let r=this.E[s.src];s.roq||(s.vy-=17*t);let a=Math.hypot(s.vx,s.vy,s.vz),o=a*t,c=s.t<=0;if(a>.1){let h=this.W.rayon(s.x,s.y,s.z,s.vx/a,s.vy/a,s.vz/a,o+.12);if(h)if(s.roq)s.x+=s.vx/a*h.t,s.y+=s.vy/a*h.t,s.z+=s.vz/a*h.t,c=!0;else{let u=Math.max(0,h.t-.1);s.x+=s.vx/a*u,s.y+=s.vy/a*u,s.z+=s.vz/a*u;let f=s.vx*h.x+s.vy*h.y+s.vz*h.z;s.vx=(s.vx-1.5*f*h.x)*.62,s.vy=(s.vy-1.5*f*h.y)*.62,s.vz=(s.vz-1.5*f*h.z)*.62,Math.abs(f)>2.5&&this.dis("rebond",{x:s.x,y:s.y,z:s.z})}else s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t}let l=null;if(s.roq){for(let h of this.E)if(h.pv>0&&h.camp!==s.camp&&!h.dans&&Math.hypot(h.x-s.x,h.z-s.z)<h.r+.5&&s.y>h.y-.3&&s.y<h.y+h.haut+.3){l=h,c=!0;break}if(!l){let h=this.eng.pres(s.x,s.y,s.z,.6,s.camp);h&&(l=h,c=!0)}}if(c){s.lame?this.explose(s.x,s.y,s.z,3.2,95,r,"heros0",l,s.camp):s.roq?this.explose(s.x,s.y,s.z,4,l&&l.type?330:105,r,"roquette",l,s.camp):this.explose(s.x,s.y+.1,s.z,5.6,120,r,"grenade",null,s.camp);continue}n[e++]=s}n.length=e}pied(t,e){let n=t.i,s=t.heros?di[t.camp]:Oi[t.cls];t.yaw=n.yaw,t.pitch=Ke(n.pitch,-1.35,1.35);let r=n.mx,a=n.mz,o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let c=n.vise&&!t.heros&&t.surch<=0;t.vise=Ke(t.vise+(c?e:-e)/.16,0,1),t.sprint=!!n.sprint&&a>.5&&!c&&!(n.tir&&t.surch<=0)&&t.bouc<=0;let l=s.v*(t.sprint?1.5:c?.55:1)*(a<-.1?.82:1)*(t.bouc>0?.75:1);t.etourdi>0&&(t.etourdi-=e,r=a=0);let h=Math.sin(t.yaw),u=Math.cos(t.yaw),f=(h*a-u*r)*l,m=(u*a+h*r)*l,v=1-Math.exp(-(t.au?13:this.t-(t.prop||-9)<.9?1.2:2.6)*e);t.vx+=(f-t.vx)*v,t.vz+=(m-t.vz)*v,n.saut&&!t.sautP&&t.au&&(t.vy=t_*(t.heros?1.35:1),t.au=!1,this.dis("saut",{e:t.id})),t.sautP=n.saut,t.heros&&t.ruee>0||(t.ruee=0,t.vy-=Qy*e);let y=t.vy,x=t.au;this.W.bouge(t,e),t.pf&&t.pf.mob&&(t.x+=t.pf.vx*e,t.y+=(t.pf.vy||0)*e,t.z+=t.pf.vz*e),t.au&&!x&&y<-4&&(this.dis("chute",{e:t.id,v:-y}),y<-19&&this.blesse(t,(-y-19)*9,null,{arme:"chute"})),t.y<-8&&this.blesse(t,999,null,{arme:"chute"}),t.pv>0&&this.t-t.touche>5&&!t.heros&&(t.pv=Math.min(t.pvM,t.pv+26*e)),t.inv=Math.max(0,t.inv-e),n.util&&!t.utilP&&this.eng.monte(t),t.utilP=n.util,n.heros&&!t.herosK&&this.devient(t),t.herosK=n.heros}prises(t){for(let n of this.points){n.n[0]=n.n[1]=0;for(let o of this.E)o.pv>0&&(!o.dans||o.dans.type==="marcheur")&&Math.hypot(o.x-n.x,o.z-n.z)<n.r&&Math.abs(o.y-n.y)<7&&n.n[o.camp]++;let s=n.n[0]-n.n[1];if(n.conteste=n.n[0]>0&&n.n[1]>0,s===0){!n.n[0]&&n.k<1&&n.camp>=0&&(n.k=Math.min(1,n.k+t/14));continue}let r=s>0?0:1,a=t/We.capt*Math.min(3,Math.abs(s))**.6*(n.conteste?.5:1);if(n.camp===r||n.qui===r&&n.camp<0){if(n.k<1&&(n.k=Math.min(1,n.k+a),n.k>=1&&n.camp<0)){n.camp=r,this.dis("prise",{p:n.id,camp:r});for(let o of this.E)o.camp===r&&o.pv>0&&Math.hypot(o.x-n.x,o.z-n.z)<n.r+2&&(this.points_(o,$n.prise,"prise"),o.prises++)}}else if(n.k-=a,n.k<=0&&(n.k=0,n.qui=r,n.camp>=0)){n.camp=-1,this.dis("neutre",{p:n.id,camp:r});for(let o of this.E)o.camp===r&&o.pv>0&&Math.hypot(o.x-n.x,o.z-n.z)<n.r+2&&this.points_(o,$n.neutre,"neutre")}}let e=[0,1].map(n=>this.points.filter(s=>s.camp===n).length+(this.col.camp===n?1:0));for(let n of[0,1]){let s=e[1-n]-e[n];if(s>0)for(this.purge[n]+=t*s;this.purge[n]>=We.purge;)this.purge[n]-=We.purge,this.renforts[n]=Math.max(0,this.renforts[n]-1)}}pas(t){this.fini&&(this.apres=(this.apres||0)+t),this.t+=t,this.col.pas(t);for(let s of this.E){if(s.pv<=0){(s.bot?this.t>s.renait:s.pret&&this.t>s.renait-1.5)&&(s.pret=!1,s.herosP=!1,this.apparait(s));continue}if(s.bot&&Up(this,s,t),s.dans){this.eng.conduit(s,t);continue}this.pied(s,t),!(s.pv<=0)&&(this.fini||(this.capacites(s,t),s.pv>0&&!(s.heros&&di[s.camp].melee)&&this.tirSoldat(s,t)))}for(let s=0;s<this.E.length;s++){let r=this.E[s];if(!(r.pv<=0||r.dans))for(let a=s+1;a<this.E.length;a++){let o=this.E[a];if(o.pv<=0||o.dans||Math.abs(r.y-o.y)>1.7)continue;let c=o.x-r.x,l=o.z-r.z,h=c*c+l*l;if(h<.72&&h>1e-6){let u=Math.sqrt(h),f=(.85-u)*.25;r.x-=c/u*f,r.z-=l/u*f,o.x+=c/u*f,o.z+=l/u*f}}}this.avanceTirs(t),this.avanceGren(t),this.eng.pas(t);for(let s of this.zones)s.t-=t;if(this.zones=this.zones.filter(s=>s.t>0),this.fini)return;this.prises(t);let[e,n]=this.renforts;if(e<=0||n<=0||this.t>=We.duree){let s=e===n?this.points.filter(r=>r.camp===0).length>=this.points.filter(r=>r.camp===1).length?0:1:e>n?0:1;this.fini={camp:s},this.dis("fin",{camp:s})}}};var Pu="#5fd8ff",As="#ff5a45",e_="#f1e7d6",Cu="#ffc65c",es=Math.PI*2,mi=(i,t)=>i<0?e_:i===t?Pu:As,n_={gren:'<circle cx="50" cy="60" r="28"/><path d="M42 32V20h18v12M60 22l20 6v14"/>',roquette:'<path d="M20 80l14-30 36-36 16 0 0 16-36 36zM34 50l-18 4 14 16M50 66l-4 18-16-14"/>',bouclier:'<path d="M50 10l34 12v26c0 22-16 36-34 42-18-6-34-20-34-42V22z"/>',propulseur:'<path d="M50 10c16 14 18 34 14 52H36c-4-18-2-38 14-52zM36 44L20 62v12l16-8M64 44l16 18v12l-16-8M44 74l6 18 6-18"/>',balise:'<circle cx="50" cy="50" r="9" fill="currentColor"/><path d="M28 28a31 31 0 0 0 0 44M72 28a31 31 0 0 1 0 44M14 14a51 51 0 0 0 0 72M86 14a51 51 0 0 1 0 72"/>',ruee:'<path d="M10 70L88 18M30 84l58-40M14 40l34-22"/>',pulsion:'<circle cx="50" cy="50" r="12" fill="currentColor"/><path d="M50 6v18M50 76v18M6 50h18M76 50h18M19 19l13 13M68 68l13 13M81 19L68 32M32 68L19 81"/>',lame:'<path d="M14 86l20-20M26 58l16 16M36 62L82 12l6 6-48 50z"/>',saute:'<path d="M22 78V54c0-22 38-22 38-44M46 24l14-14 14 14" /><circle cx="22" cy="84" r="6"/>',saut:'<path d="M22 56l28-28 28 28M22 82l28-28 28 28"/>',vise:'<circle cx="50" cy="50" r="30"/><path d="M50 6v24M50 70v24M6 50h24M70 50h24"/>',feu:'<circle cx="50" cy="50" r="12" fill="currentColor"/><circle cx="50" cy="50" r="34"/>',entre:'<path d="M44 14h36v72H44M10 50h46M40 32l18 18-18 18"/>',sort:'<path d="M56 14H20v72h36M44 50h46M72 32l18 18-18 18"/>',froid:'<path d="M50 8v84M14 29l72 42M86 29L14 71M38 14l12 12 12-12M38 86l12-12 12 12"/>',heros:'<path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill="currentColor"/>',assaut:'<path d="M8 40h62l22 6v10H60l-6 22H40l4-22H22L8 66z" fill="currentColor"/>',lourd:'<path d="M10 34h34v32H10zM44 38h48M44 50h48M44 62h48M20 66v18M34 66v18"/>',eclaireur:'<path d="M54 6L20 54h24l-8 40 44-54H54z" fill="currentColor"/>',tireur:'<circle cx="50" cy="50" r="34"/><path d="M50 4v36M50 60v36M4 50h36M60 50h36"/>',moto:'<path d="M8 58h34l12-18h22l16 14v10H8zM20 74h20M56 74h22"/>',marcheur:'<path d="M30 22h40v22H30zM30 44L12 60v30M70 44l18 16v30M44 44l-6 46M56 44l6 46"/>',chasseur:'<path d="M50 6l10 34 32 24v8l-32-8-4 24H44l-4-24-32 8v-8l32-24z" fill="currentColor"/>'},gi=i=>`<svg class="i" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="square" stroke-linejoin="miter">${n_[i]}</svg>`;function Fp(i,t,e){let n=Gt("#hud"),s=Gt("#h"),r=s.getContext("2d"),a=1,o=1,c=1,l,h,u=null,f={touche:[],pops:[],degats:[],aim:null,som:0},m=()=>{c=Math.min(devicePixelRatio||1,2),a=innerWidth,o=innerHeight,s.width=a*c,s.height=o*c,s.style.width=a+"px",s.style.height=o+"px"};addEventListener("resize",()=>{m(),setTimeout(m,260)}),m();let v=()=>{let _=document.createElement("canvas");_.width=512,_.height=Math.round(512*192/272);let T=_.getContext("2d"),E=T.createImageData(_.width,_.height);for(let d=0;d<_.height;d++)for(let w=0;w<_.width;w++){let z=(w/_.width-.5)*272,p=(d/_.height-.5)*192,P=t.sol_(z,p),R=t.sol_(z+1.2,p-1.2),M=Re(.5+(R-P)*.28,.1,1),I=P>5?.5:1,O=(d*_.width+w)*4;E.data[O]=(120+60*M)*I,E.data[O+1]=(92+44*M)*I,E.data[O+2]=(66+32*M)*I,E.data[O+3]=235}T.putImageData(E,0,0),T.fillStyle="#2c2a28";for(let d of t.sol){if(d.k===2||d.ey<.5)continue;T.save(),T.translate((d.x/272+.5)*_.width,(d.z/192+.5)*_.height);let w=_.width/272;if(d.k===1)T.beginPath(),T.arc(0,0,d.a*w,0,es),T.fill();else{let z=d.m;T.transform(z[0],z[6],z[2],z[8],0,0),T.fillRect(-d.a*w,-d.c*w,d.a*2*w,d.c*2*w)}T.restore()}return _};f.carte=()=>u||(u=v());let y=(S,_,T,E,d)=>[T+(S/272+.5)*d,E+(_/192+.5)*d*192/272];f.dessineCarte=(S,_,T,E,d={})=>{let w=l;S.drawImage(f.carte(),_,T,E,E*192/272);for(let z of w.points){let[p,P]=y(z.x,z.z,_,T,E),R=d.r||9;S.fillStyle="#000a",S.beginPath(),S.arc(p,P,R+2,0,es),S.fill(),S.fillStyle=mi(z.camp,h.camp),S.beginPath(),S.arc(p,P,R,0,es),S.fill(),S.fillStyle="#15110e",S.font=`800 ${R*1.5}px S`,S.textAlign="center",S.textBaseline="middle",S.fillText(z.id,p,P+R*.1)}if(w.col.etat===1){let[z,p]=y(w.col.x,w.col.z,_,T,E),P=(d.r||9)*.9;S.save(),S.translate(z,p),S.rotate(-w.col.yaw),S.fillStyle=w.col.camp<0?Cu:mi(w.col.camp,h.camp),S.strokeStyle="#000",S.lineWidth=2,S.beginPath(),S.rect(-P*.6,-P,P*1.2,P*2),S.fill(),S.stroke(),S.restore()}for(let z of w.E){if(z.pv<=0)continue;let p=z.camp===h.camp;if(!p&&!(z.repere>w.t)&&!(w.t-z.tir_<1.2&&Math.hypot(z.x-h.x,z.z-h.z)<70))continue;let[P,R]=y(z.x,z.z,_,T,E),M=z===h?5.5:3.2;S.fillStyle=z===h?"#fff":p?Pu:As,z===h?(S.save(),S.translate(P,R),S.rotate(-z.yaw+Math.PI),S.beginPath(),S.moveTo(0,-M*1.5),S.lineTo(M,M),S.lineTo(0,M*.5),S.lineTo(-M,M),S.fill(),S.restore()):(S.beginPath(),S.arc(P,R,M,0,es),S.fill())}},f.debut=(S,_)=>{l=S,h=S.E[_],n.hidden=!1,n.innerHTML=`<div class="haut"><div class="cp a"><b></b><i><u></u></i></div><div class="mil"><span id="tps"></span><div class="pts">${S.points.map(T=>`<em data-p="${T.id}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="p" cx="22" cy="22" r="19"/></svg><b>${T.id}</b></em>`).join("")}<em data-p="X" class="x"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="p" cx="22" cy="22" r="19"/></svg>${gi("marcheur")}</em></div></div><div class="cp e"><i><u></u></i><b></b></div></div><div id="feed"></div><div id="ban"></div><div id="pop"></div><div class="vie"><div class="cl"></div><div><p><b></b><small></small></p><i><u></u><s></s></i></div></div><div class="cap"><div data-c="g"></div><div data-c="q"></div><div data-c="f"></div></div><div id="aide"></div>`,f.q={a:n.querySelector(".cp.a"),e:n.querySelector(".cp.e"),tps:Gt("#tps"),P:Object.fromEntries([...n.querySelectorAll("[data-p]")].map(T=>[T.dataset.p,T])),vie:n.querySelector(".vie"),C:Object.fromEntries([...n.querySelectorAll("[data-c]")].map(T=>[T.dataset.c,T])),aide:Gt("#aide")},f.mem={},f.touche=[],f.degats=[]};let x=(S,_,T)=>{f.mem[S]!==_&&(f.mem[S]=_,T(_))};f.banniere=(S,_,T="")=>{let E=Gt("#ban");E.innerHTML=`<div class="${T}"><b>${S}</b>${_?`<span>${_}</span>`:""}</div>`,clearTimeout(f.bt),f.bt=setTimeout(()=>{E.innerHTML=""},3400)},f.pop=(S,_)=>{let T=Gt("#pop");if(!T)return;let E=Di("div",_==="elim"||_==="tete"?"g":"",`<b>+${S}</b> ${kt("p_"+_)}`);for(T.prepend(E);T.children.length>4;)T.lastChild.remove();setTimeout(()=>E.classList.add("bye"),1700),setTimeout(()=>E.remove(),2050)},f.feed=(S,_,T,E)=>{let d=Gt("#feed");if(!d)return;let w=p=>p?`<b style="color:${p===h?"#fff":mi(p.camp,h.camp)}">${p.nom}</b>`:"",z=Di("div",S===h||_===h?"moi":"",`${w(S)}<i>${gi({carabine:"assaut",gatling:"lourd",eclat:"eclaireur",precision:"tireur",grenade:"gren",roquette:"roquette",canon:"marcheur",moto:"moto",chasse:"chasseur",heros0:"lame",heros1:"pulsion",arc:"pulsion",tourelle:"marcheur",colosse:"marcheur"}[T]||"feu")}</i>${E?"<s>\u25CE</s>":""}${w(_)}`);for(d.prepend(z);d.children.length>5;)d.lastChild.remove();setTimeout(()=>z.remove(),5200)};let g=(S,_,T,E,d)=>{x("i"+_,T+d,()=>{S.innerHTML=`${gi(T)}<svg class="r" viewBox="0 0 44 44"><rect x="3" y="3" width="38" height="38"/></svg>${d?`<kbd>${d}</kbd>`:""}`}),x("r"+_,Math.round(E*60),w=>{S.style.setProperty("--v",w/60),S.classList.toggle("ok",w>=60)})};f.page=(S,_)=>{let T=l,E=f.q,d=h,w=d.camp;if(!E)return;x("ra",T.renforts[w],R=>{E.a.querySelector("b").textContent=R,E.a.querySelector("u").style.width=R/We.renforts*100+"%",E.a.classList.toggle("bas",R<20)}),x("re",T.renforts[1-w],R=>{E.e.querySelector("b").textContent=R,E.e.querySelector("u").style.width=R/We.renforts*100+"%"}),x("t",Math.max(0,Math.ceil(We.duree-T.t)),R=>{E.tps.textContent=`${R/60|0}:${String(R%60).padStart(2,"0")}`});for(let R of[...T.points,{id:"X",camp:T.col.camp,k:T.col.k,qui:T.col.qui,conteste:T.col.cpt[0]&&T.col.cpt[1]}]){let M=E.P[R.id];R.id==="X"&&x("xv",T.col.etat===1,I=>{M.hidden=!I}),x("c"+R.id,R.camp+"|"+R.qui+"|"+!!R.conteste,()=>{M.style.color=mi(R.camp,w),M.style.setProperty("--q",mi(R.camp>=0?R.camp:R.qui,w)),M.classList.toggle("co",!!R.conteste),M.classList.toggle("pl",R.camp>=0)}),x("k"+R.id,Math.round(R.k*40),I=>{M.style.setProperty("--k",I/40)})}let z=d.dans,p=z?z.pv/z.pvM:d.pv/d.pvM;x("pv",Math.round(p*100),R=>{E.vie.querySelector("u").style.width=R+"%",E.vie.classList.toggle("bas",R<35)}),x("pvn",Math.max(0,Math.ceil(z?z.pv:d.pv)),R=>{E.vie.querySelector("b").textContent=R}),x("cl",(z?z.type:d.heros?"heros":d.cls)+d.heros,R=>{E.vie.querySelector(".cl").innerHTML=gi(z?z.type:d.heros?"heros":d.cls),E.vie.querySelector("small").textContent=d.heros?di[w].nom:z?"":kt("t_"+d.cls)}),x("bc",d.boucPv>0?Math.round(d.boucPv/2.6):0,R=>{E.vie.querySelector("s").style.width=R+"%"}),E.C.g.hidden=!!z,z||g(E.C.g,"g",d.heros?w?"saute":"lame":"gren",1-d.cdG/d.cdGM,_.gren);let P=z?1-(z.cd||0)/(z.type==="marcheur"?9:7):1-d.cd/d.cdM;E.C.q.hidden=z&&z.type==="moto",g(E.C.q,"q",z?"roquette":d.heros?w?"pulsion":"ruee":Oi[d.cls].cap,Re(P,0,1),_.cap),E.C.f.hidden=d.heros||!!z,g(E.C.f,"f","heros",d.energie/We.energie,_.heros),x("viv",d.pv>0,R=>{n.classList.toggle("mort",!R)}),x("aide",f.som,R=>{E.aide.innerHTML=R||""})};let b=(S,_,T,E,d,w,z)=>{r.strokeStyle=w,r.lineWidth=z,r.beginPath(),r.arc(S,_,T,E,d),r.stroke()};return f.dessine=(S,_)=>{if(r.setTransform(c,0,0,c,0,0),r.clearRect(0,0,a,o),!l||n.hidden)return;let T=l,E=h,d=a/2,w=o/2,z=E.pv>0,p=Math.min(a,o)<480,P=i.cam.position;r.lineCap="butt";let R=(M,I,O,C,D,U,F,G)=>{let[K,V,B]=i.projette(M,I,O),H=Math.hypot(M-E.x,O-E.z),j=46,Y=p?54:86,ct={x:M-P.x,z:O-P.z},at=i.cam.matrixWorld.elements,_t=-(ct.x*at[8]+ct.z*at[10]),Tt=!1;if(!B||_t<0||K<j||K>a-j||V<Y||V>o-90){Tt=!0;let mt=ct.x*at[0]+ct.z*at[2],Bt=Math.atan2(mt,_t);K=Re(d+Math.sin(Bt)*a*.5,j,a-j),V=Math.abs(Bt)>1.57?o-110:Re(B&&_t>0?V:w-40,Y,o-110)}let pt=(Tt?11:14)*(p?.85:1),zt=Math.hypot(K-d,V-w),Ht=H<9?.25:zt<70?.35:.92;if(r.globalAlpha=Ht,r.save(),r.translate(K,V),r.rotate(Math.PI/4),r.fillStyle="#0c0a08b0",r.fillRect(-pt-2.5,-pt-2.5,pt*2+5,pt*2+5),r.fillStyle=mi(D,E.camp),D<0&&(r.globalAlpha=Ht*.5),r.fillRect(-pt,-pt,pt*2,pt*2),r.globalAlpha=Ht,U<1&&F>=0){r.fillStyle=mi(F,E.camp);let mt=pt*2*U;r.fillRect(-pt,pt-mt,pt*2,mt)}r.restore(),r.fillStyle="#120e0b",r.font=`800 ${pt*1.35}px S`,r.textAlign="center",r.textBaseline="middle",r.fillText(C,K,V+1),Tt||(r.fillStyle="#fff",r.font=`600 ${p?11:13}px S`,r.shadowColor="#000",r.shadowBlur=4,r.fillText(Math.round(H)+" m",K,V+pt*1.42+10),r.shadowBlur=0),r.globalAlpha=1};for(let M of T.points)R(M.x,M.y+5.4,M.z,M.id,M.camp,M.k,M.camp>=0?M.camp:M.qui);T.col.etat===1&&R(T.col.x,T.col.y+11,T.col.z,"\u03A9",T.col.camp,T.col.k,T.col.camp>=0?T.col.camp:T.col.qui);for(let M of T.E){if(M===E||M.pv<=0)continue;let I=M.vx_??M.x,O=M.vy_??M.y,C=M.vz_??M.z,D=Math.hypot(I-P.x,C-P.z);if(M.camp===E.camp){if(D>75)continue;let[U,F,G]=i.projette(I,O+(M.dans?M.dans.type==="marcheur"?7.4:2.6:2.25),C);if(!G)continue;let K=Re(60/D,2.4,5);r.fillStyle=Pu,r.globalAlpha=.85,r.beginPath(),r.moveTo(U-K,F-K),r.lineTo(U+K,F-K),r.lineTo(U,F+K*.7),r.fill(),r.globalAlpha=1}else if(M.repere>T.t){let[U,F,G]=i.projette(I,O+1,C);if(!G)continue;let K=Re(320/D,7,30);r.strokeStyle=As,r.lineWidth=2,r.globalAlpha=.9,r.strokeRect(U-K*.5,F-K,K,K*2),r.globalAlpha=1}}if(z){let M=E,I=M.dans,O=Ln[I?I.T.arme:M.arme],C=M.vise>.6,D=M.arme==="precision"&&M.vise>.75&&!I&&!M.heros,U=f.aim?As:"#fff";if(D){let V=Math.min(a,o)*.4;r.fillStyle="#060505",r.beginPath(),r.rect(0,0,a,o),r.arc(d,w,V,0,es,!0),r.fill();let B=r.createRadialGradient(d,w,V*.82,d,w,V);B.addColorStop(0,"#0000"),B.addColorStop(1,"#000d"),r.fillStyle=B,r.beginPath(),r.arc(d,w,V,0,es),r.fill(),r.strokeStyle=f.aim?As:"#0009",r.lineWidth=1.5,r.beginPath();for(let[H,j]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(d+H*9,w+j*9),r.lineTo(d+H*V,w+j*V);r.stroke(),b(d,w,V,0,es,"#5fd8ff55",2),r.fillStyle=As,r.fillRect(d-1.5,w-1.5,3,3)}else if(M.heros&&!M.camp)r.fillStyle=U,r.beginPath(),r.arc(d,w,2.6,0,es),r.fill(),b(d,w,13,-.6,.6,U,2),b(d,w,13,Math.PI-.6,Math.PI+.6,U,2);else{let V=Math.hypot(M.vx,M.vz),B=(C?O.dispV:O.disp)*(1+(V>1&&!I?.35:0)+(M.au||I?0:.8))+M.recul*.35,H=Math.tan(B)/Math.tan(i.cam.fov*Math.PI/360)*o/2,j=Math.max(4,H);if(r.shadowColor="#000b",r.shadowBlur=3,r.strokeStyle=U,r.lineWidth=2,r.beginPath(),O.n)b(d,w,Math.max(12,j),0,es,U,1.6);else for(let[Y,ct]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(d+Y*j,w+ct*j),r.lineTo(d+Y*(j+8),w+ct*(j+8));r.stroke(),r.fillStyle=U,r.fillRect(d-1,w-1,2,2),r.shadowBlur=0}if(M.chaud>.02&&!(M.heros&&!M.camp)){let V=D?Math.min(a,o)*.4-10:34,B=.62,H=-.62,j=M.surch>0;if(b(d,w,V,H,B,"#0007",6),j&&M.surchM){let Y=1-M.surch/M.surchM;b(d,w,V,B+(H-B)*.56,B+(H-B)*.38,"#ffe08a",6);let ct=B+(H-B)*Y;b(d,w,V,ct-.03,ct+.03,"#fff",9)}else b(d,w,V,B+(H-B)*M.chaud,B,M.chaud>.75?"#ff6a3c":"#ffd9a0",4)}f.touche=f.touche.filter(V=>(V.t+=S)<.28);for(let V of f.touche){let B=1-V.t/.28,H=7+V.t*22+(V.m?5:0),j=H+(V.m?13:9);r.globalAlpha=B,r.strokeStyle=V.m?As:V.tete?Cu:"#fff",r.lineWidth=V.m?3.4:2.4,r.beginPath();for(let[Y,ct]of[[1,1],[-1,1],[1,-1],[-1,-1]])r.moveTo(d+Y*H,w+ct*H),r.lineTo(d+Y*j,w+ct*j);r.stroke(),r.globalAlpha=1}f.degats=f.degats.filter(V=>(V.t+=S)<1.1);for(let V of f.degats){let B=Math.atan2(V.x-E.x,V.z-E.z),H=ws(f.yaw,B),j=-H-Math.PI/2,Y=Math.min(a,o)*.2;r.globalAlpha=Math.min(1,(1.1-V.t)*1.6)*.85,b(d,w,Y,j-.24,j+.24,As,7),r.globalAlpha=1}let F=I?I.pv/I.pvM:M.pv/M.pvM,G=Re((.42-F)*1.1,0,.42)+Re(.35-(T.t-M.touche),0,.3)*.7;if(G>.02){let V=r.createRadialGradient(d,w,Math.min(a,o)*.38,d,w,Math.hypot(a,o)*.56);V.addColorStop(0,"#50060200"),V.addColorStop(1,`rgba(80,6,2,${Re(G*1.5,0,.75)})`),r.fillStyle=V,r.fillRect(0,0,a,o)}let K=T.points.find(V=>Math.hypot(V.x-E.x,V.z-E.z)<V.r&&Math.abs(E.y-V.y)<7)||(E.surC?{id:"\u03A9",camp:T.col.camp,k:T.col.k,qui:T.col.qui,conteste:T.col.cpt[0]&&T.col.cpt[1]}:null);if(K&&(K.camp!==E.camp||K.k<1)){let V=Math.min(230,a*.4),B=o*.7,H=K.camp>=0?K.camp:K.qui;r.fillStyle="#0c0a08a0",r.fillRect(d-V/2-3,B-3,V+6,14),r.fillStyle="#ffffff22",r.fillRect(d-V/2,B,V,8),r.fillStyle=mi(H,E.camp),r.fillRect(d-V/2,B,V*K.k,8),r.fillStyle=K.conteste?Cu:"#fff",r.font="800 18px S",r.textAlign="center",r.textBaseline="alphabetic",r.fillText(K.id,d,B-9)}}if(z){let M=p?128:Re(a*.17,170,250),I=p||Ve?12:18,O=p||Ve?12:18;r.save(),r.globalAlpha=.88,r.beginPath();let C=M*192/272;r.rect(I,O,M,C),r.clip(),f.dessineCarte(r,I,O,M,{r:p?6:8}),r.restore(),r.strokeStyle="#ffffff38",r.lineWidth=1,r.strokeRect(I+.5,O+.5,M,C)}},f.cache=()=>{n.hidden=!0,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height)},f}var se=Ru(),Nt={tac:Ve,pris:!1,libre:!1,zoom:1,actif:!1,mur:0},kp={},Yr=new Set;Nt.pas=0;var Du=(i,t)=>{t?(se[i]=!0,kp[i]=Nt.pas,Yr.delete(i)):se[i]&&kp[i]===Nt.pas?Yr.add(i):se[i]=!1},Hp=()=>{if(Nt.pas++,Yr.size){for(let i of Yr)se[i]=!1;Yr.clear()}},vl=new Set,Iu=null,Ka=null,Nu={};try{navigator.keyboard?.getLayoutMap?.().then(i=>i.forEach((t,e)=>{Nu[e]=t.toUpperCase()})).catch(()=>{})}catch{}var Jr={av:"KeyW",ar:"KeyS",ga:"KeyA",dr:"KeyD",tir:"Mouse0",vise:"Mouse2",saut:"Space",sprint:"ShiftLeft",gren:"KeyG",cap:"KeyQ",util:"KeyE",heros:"KeyF",frais:"KeyR"},i_={ArrowUp:"av",ArrowDown:"ar",ArrowLeft:"ga",ArrowRight:"dr",ShiftRight:"sprint"},ja=i=>Lt.tch&&Lt.tch[i]||Jr[i],Lu=i=>{for(let t in Jr)if(ja(t)===i)return t;return i_[i]||null},Bp={Mouse0:"\u25E7",Mouse1:"\u25EB",Mouse2:"\u25E8",Mouse3:"M4",Mouse4:"M5",Space:"\u2423",ShiftLeft:"\u21E7",ShiftRight:"\u21E7 R",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"\u21B5",Backspace:"\u232B",CapsLock:"\u21EA",Delete:"DEL",Insert:"INS",NumpadEnter:"N \u21B5",NumpadAdd:"N +",NumpadSubtract:"N \u2212",NumpadMultiply:"N \xD7",NumpadDivide:"N /",NumpadDecimal:"N ."},zu=i=>{if(Bp[i])return Bp[i];if(Nu[i])return Nu[i];let t=i.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"N ");return rl()==="fr"&&i.startsWith("Key")?{Q:"A",W:"Z",A:"Q",Z:"W",M:","}[t]||t:t.slice(0,7).toUpperCase()},an=i=>Nt.tac?"":zu(ja(i)),Gp=()=>42e-5*(2+(Lt.sen||5)*1.05)*Nt.zoom;function yl(i,t){se.yaw-=i*Gp(),se.pitch=Re(se.pitch-t*Gp(),-1.35,1.35),se.yaw>Math.PI&&(se.yaw-=Math.PI*2),se.yaw<-Math.PI&&(se.yaw+=Math.PI*2)}function Ts(){vl.clear(),Yr.clear();for(let i of["tir","vise","saut","sprint","gren","cap","util","heros","frais"])se[i]=!1;se.mx=se.mz=0,Nt.viseT=!1,Nt.tirT=0}var Rs=()=>{if(Nt.tac||Nt.libre)return Promise.resolve();let i=Gt("#c");Nt.essai=Date.now();try{let t=i.requestPointerLock?.({unadjustedMovement:!0});if(t&&t.catch)return t.catch(()=>{try{return i.requestPointerLock()?.catch?.(()=>{Nt.libre=!0})}catch{Nt.libre=!0}})}catch{Nt.libre=!0}return Promise.resolve()},_l=()=>{Nt.voulu=!0,document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>{Nt.voulu=!1},200)};function Vp(i){Iu=i.perdu,Ka=i.tab,document.addEventListener("pointerlockchange",()=>{let n=!!document.pointerLockElement;Nt.pris=n,n?Nt.libre=!1:Nt.voulu||(Ts(),Iu&&Iu())}),document.addEventListener("pointerlockerror",()=>{Nt.pris||(Nt.libre=!0)}),addEventListener("mousemove",n=>{if(!Nt.actif||!(Nt.pris||Nt.libre))return;let s=n.movementX||0,r=n.movementY||0;Math.abs(s)>260||Math.abs(r)>260||(yl(s,r),Nt.libre&&(Nt.mur=n.clientX<26?-1:n.clientX>innerWidth-26?1:0))});let t=()=>{let n=0,s=0,r={av:0,ar:0,ga:0,dr:0};for(let a of vl){let o=Lu(a);o in r&&(r[o]=1)}n=r.av-r.ar,s=r.dr-r.ga,se.mz=n,se.mx=s},e=(n,s)=>{s?vl.add(n):vl.delete(n);let r=Lu(n);r&&(r.length===2?t():Du(r,s))};addEventListener("mousedown",n=>{if(!(Nt.tac||!Nt.actif||n.target.closest?.("button,#sheet,#dep,#home,#res,#tou"))){if(n.button>2&&n.preventDefault(),In(),!Nt.pris){if(!Nt.libre){Rs();return}(Nt.nb=(Nt.nb||0)+1)<9&&(Nt.libre=!1,Rs(),Nt.libre=!0)}e("Mouse"+n.button,!0)}}),addEventListener("mouseup",n=>{Nt.tac||(n.button>2&&Nt.actif&&n.preventDefault(),e("Mouse"+n.button,!1))}),addEventListener("auxclick",n=>{Nt.actif&&n.preventDefault()}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&((["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"].includes(n.code)||Nt.actif&&Lu(n.code)&&!n.ctrlKey&&!n.metaKey)&&n.preventDefault(),!n.repeat&&(n.code==="Tab"&&Ka&&Ka(!0),Nt.actif&&e(n.code,!0)))}),addEventListener("keyup",n=>{n.code==="Tab"&&Ka&&Ka(!1),e(n.code,!1)}),addEventListener("blur",Ts),Ve&&s_(i)}var ke={},xn=Ep(),er=-1,gl=0,xl=0;function s_(){document.body.classList.add("tch");let i=Gt("#tac"),t=[["tir","feu",78],["vise","vise",54],["saut","saut",58],["gren","gren",52],["cap","roquette",58],["heros","heros",54],["util","entre",58],["frais","froid",46]];i.innerHTML=t.map(([s,r,a])=>`<button data-b="${s}" style="--d:${a}px">${gi(r)}<u></u></button>`).join(""),t.forEach(([s])=>{ke[s]=i.querySelector(`[data-b=${s}]`)}),nr(),addEventListener("resize",()=>setTimeout(nr,280));let e={};i.addEventListener("touchstart",s=>{if(!Nt.edit){s.preventDefault(),In();for(let r of s.changedTouches){let a=r.target.closest("button"),o=a?.dataset.b;o?(e[r.identifier]=o,o==="vise"?(Nt.viseT=!Nt.viseT,se.vise=Nt.viseT,a.classList.toggle("on",Nt.viseT)):o==="tir"?(Nt.tirT=1,se.tir=!0,a.classList.add("on"),er=r.identifier,gl=r.clientX,xl=r.clientY):(Du(o,!0),a.classList.add("on"))):r.clientX<innerWidth*.42&&!xn.on?(xn.on=!0,xn.id=r.identifier,xn.bx=r.clientX,xn.by=r.clientY,bu(xn,r.clientX,r.clientY)):er<0&&(er=r.identifier,gl=r.clientX,xl=r.clientY)}bl()}},{passive:!1}),i.addEventListener("touchmove",s=>{if(!Nt.edit){s.preventDefault();for(let r of s.changedTouches)if(r.identifier===xn.id)bu(xn,r.clientX,r.clientY);else if(r.identifier===er){let a=r.clientX-gl,o=r.clientY-xl;gl=r.clientX,xl=r.clientY;let c=Math.hypot(a,o),l=5.2*(1+Math.min(1.1,c*.045));yl(a*l,o*l*.85)}bl()}},{passive:!1});let n=s=>{if(!Nt.edit){for(let r of s.changedTouches){let a=e[r.identifier];a&&(delete e[r.identifier],a==="tir"?(Nt.tirT=0,se.tir=!1):a!=="vise"&&Du(a,!1),a!=="vise"&&ke[a].classList.remove("on")),r.identifier===xn.id&&yu(xn),r.identifier===er&&(er=-1)}bl()}};i.addEventListener("touchend",n),i.addEventListener("touchcancel",n)}function bl(){wp(Gt("#joy"),xn),se.mx=xn.x,se.mz=-xn.z,se.sprint=xn.on&&-xn.z>.86}var Wp={tir:[92,200],vise:[176,168],saut:[40,268],gren:[186,240],cap:[118,288],heros:[40,344],util:[176,340],frais:[40,130]},r_={tir:[104,108],vise:[196,74],saut:[36,62],gren:[200,144],cap:[128,196],heros:[36,212],util:[208,214],frais:[40,140]},Ou=()=>innerWidth<innerHeight?"p":"l",Uu=()=>Math.min(1,Math.max(.78,innerHeight/400)),Fu=()=>Lt.btn?.s||1,ku=i=>{let t=Ou();return Lt.btn?.[t]?.[i]||(t==="p"?Wp:r_)[i]},qp=()=>ke;function nr(){let i=Uu(),t=Fu();for(let e in Wp)if(ke[e]){let[n,s]=ku(e),r=parseFloat(ke[e].style.getPropertyValue("--d"))||58,a=Re(n*i-20,4,innerWidth-r-4),o=Re(s*i-32,4,innerHeight-r-4);ke[e].style.right=a+"px",ke[e].style.bottom=o+"px",ke[e].style.transform=`scale(${i*t})`}}function Xp(i,t,e){if(!Nt.tac||!ke.tir||Nt.edit)return;let n=i.dans,s=(c,l)=>{ke[c].hidden===l&&(ke[c].hidden=!l)},r=(c,l)=>ke[c].style.setProperty("--v",Math.max(0,Math.min(1,l)).toFixed(2));s("saut",!n),s("gren",!n),s("vise",!n&&!(i.heros&&i.camp)),s("cap",!n||n.type!=="moto"),s("util",!!n||!!t),s("heros",!n&&!i.heros&&i.energie>=1500),s("frais",!n&&!i.heros&&i.chaud>.45),r("gren",1-i.cdG/i.cdGM),r("cap",n?1-(n.cd||0)/8:1-i.cd/i.cdM),ke.util.classList.toggle("pr",!n&&!!t),ke.heros.classList.add("pr");let a=n?"roquette":i.heros?i.camp?"pulsion":"ruee":{assaut:"roquette",lourd:"bouclier",eclaireur:"propulseur",tireur:"balise"}[i.cls];ke.cap.dataset.i!==a&&(ke.cap.dataset.i=a,ke.cap.firstElementChild.outerHTML=gi(a));let o=n?"sort":"entre";ke.util.dataset.i!==o&&(ke.util.dataset.i=o,ke.util.firstElementChild.outerHTML=gi(o)),ke.vise.classList.toggle("on",!!se.vise)}var Ml=()=>{yu(xn),er=-1,bl();for(let i in ke)ke[i].classList.remove("on")};var a_=[["av","k_av"],["ar","k_ar"],["ga","k_ga"],["dr","k_dr"],["saut","h_jump"],["sprint","h_run"],["tir","h_fire"],["vise","h_look"],["gren","h_nade"],["cap","h_pow"],["heros","k_heros"],["util","h_enter"],["frais","h_cool"]],o_=/^(Escape|Tab|Meta|Control|Alt|F\d+$|KeyP$|ContextMenu|PrintScreen|Unidentified|$)/;function Kp(){let i=null,t=Di("div","","");t.id="tou";let e=l=>{t.innerHTML=`<div class="kt"><h2>${kt("keys")}</h2><p>${l||kt(i?"k_press":"k_choix")}</p><div class="kg">${a_.map(([h,u])=>`<label><span>${kt(u)}</span><button data-a="${h}" class="${i===h?"att":""}">${i===h?"\u2026":zu(ja(h))}</button></label>`).join("")}</div><div class="kb"><button id="ktR">${kt("k_reset")}</button><button class="go" id="ktO">OK</button></div></div>`,t.querySelectorAll("[data-a]").forEach(h=>{h.onclick=()=>{i||(ce("click"),i=h.dataset.a,e())}}),t.querySelector("#ktR").onclick=()=>{ce("click"),i=null,Lt.tch=null,gn(),e()},t.querySelector("#ktO").onclick=()=>{ce("click"),c()}},n=l=>{if(o_.test(l)){ce("frais_non"),e(kt("k_non"));return}let h={};for(let f in Jr)h[f]=ja(f);let u=Object.keys(h).find(f=>f!==i&&h[f]===l);u&&(h[u]=h[i]),h[i]=l,i=null,Lt.tch=Object.keys(Jr).some(f=>h[f]!==Jr[f])?h:null,gn(),ce("frais_ok"),e()},s=l=>{if(l.stopImmediatePropagation(),l.type==="keydown"&&!(!i&&(l.code==="Enter"||l.code==="Space"||l.code==="Tab"))&&(l.preventDefault(),!l.repeat)){if(l.code==="Escape"){i?(i=null,e()):c();return}i&&n(l.code)}},r=l=>{i&&(l.preventDefault(),l.stopImmediatePropagation(),l.type==="mousedown"&&(n("Mouse"+l.button),a=1,setTimeout(()=>{a=0},350)))},a=0,o=l=>{a&&(l.preventDefault(),l.stopImmediatePropagation())},c=()=>{for(let l of["keydown","keyup"])removeEventListener(l,s,!0);removeEventListener("mousedown",r,!0),removeEventListener("click",o,!0),removeEventListener("auxclick",o,!0),t.remove()};for(let l of["keydown","keyup"])addEventListener(l,s,!0);addEventListener("mousedown",r,!0),addEventListener("click",o,!0),addEventListener("auxclick",o,!0),e(),document.body.append(t)}function jp(){let i=Gt("#tac"),t=i.hidden,e=qp(),n={};if(!e.tir)return;Nt.edit=!0,i.hidden=!1,i.classList.add("edit");for(let h in e)n[h]=e[h].hidden,e[h].hidden=!1;nr();let s=()=>{var h,u,f;return(h=Lt).btn||(h.btn={}),(u=Lt.btn)[f=Ou()]||(u[f]={})},r=Di("div","",`<p>${kt("k_drag")}</p><div><button data-d="-1" aria-label="-">\u2212</button><button data-d="1" aria-label="+">+</button><button id="ktR">${kt("k_reset")}</button><button class="go" id="ktO">OK</button></div>`);r.id="toub",document.body.append(r);let a=null,o=h=>{let u=h.target.closest("#tac button");if(!u)return;h.preventDefault();let f=u.dataset.b,[m,v]=ku(f);a={k:f,x:h.clientX,y:h.clientY,r:m,q:v,id:h.pointerId},u.classList.add("on")},c=h=>{if(!a||h.pointerId!==a.id)return;let u=Uu();s()[a.k]=[Re(a.r-(h.clientX-a.x)/u,10,innerWidth/u),Re(a.q-(h.clientY-a.y)/u,10,innerHeight/u)].map(f=>+f.toFixed(1)),nr()},l=h=>{!a||h.pointerId!==a.id||(e[a.k].classList.remove("on"),a=null,gn())};i.addEventListener("pointerdown",o),addEventListener("pointermove",c),addEventListener("pointerup",l),addEventListener("pointercancel",l),r.querySelectorAll("[data-d]").forEach(h=>{h.onclick=()=>{var u;ce("click"),(u=Lt).btn||(u.btn={}),Lt.btn.s=+Re(Fu()+h.dataset.d*.1,.7,1.5).toFixed(2),gn(),nr()}}),r.querySelector("#ktR").onclick=()=>{ce("click"),Lt.btn=null,gn(),nr()},r.querySelector("#ktO").onclick=()=>{ce("click"),i.removeEventListener("pointerdown",o),removeEventListener("pointermove",c),removeEventListener("pointerup",l),removeEventListener("pointercancel",l),Nt.edit=!1,i.classList.remove("edit"),i.hidden=t;for(let h in e)e[h].hidden=n[h],e[h].classList.remove("on");r.remove()}}var Ya=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),S=0;S<g.length;++S){var _=g.charCodeAt(S);b[S]=_>96?_-97:_>64?_-39:_+4}for(var T=0,S=0;S<g.length;++S)b[T++]=b[S]<60?n[b[S]]:(b[S]-60)*64+b[++S];return b.buffer.slice(0,T)}function c(g,b,S,_,T,E,d){var w=g.exports.sbrk,z=_+3&-4,p=w(z*T),P=w(E.length),R=new Uint8Array(g.exports.memory.buffer);R.set(E,P);var M=b(p,_,T,P,E.length);if(M==0&&d&&d(p,z,T),S.set(R.subarray(p,p+_*T)),w(p-w(0)),M!=0)throw new Error("Malformed buffer data: "+M)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function m(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(S){var _=S.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function v(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),S=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(S),T=u.length;T<g;++T)u[T]=m(_);for(var T=g;T<u.length;++T)u[T].object.postMessage({});u.length=g,URL.revokeObjectURL(_)}function y(g,b,S,_,T){for(var E=u[0],d=1;d<u.length;++d)u[d].pending<E.pending&&(E=u[d]);return new Promise(function(w,z){var p=new Uint8Array(S),P=++f;E.pending+=g,E.requests[P]={resolve:w,reject:z},E.object.postMessage({id:P,count:g,size:b,source:p,mode:_,filter:T},[p.buffer])})}function x(g){var b=g.data;self.ready.then(function(S){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);c(S,S.exports[b.mode],_,b.count,b.size,b.source,S.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:b.id,count:b.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){v(g)},decodeVertexBuffer:function(g,b,S,_,T){c(r,r.exports.meshopt_decodeVertexBuffer,g,b,S,_,r.exports[l[T]])},decodeIndexBuffer:function(g,b,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,b,S,_)},decodeIndexSequence:function(g,b,S,_){c(r,r.exports.meshopt_decodeIndexSequence,g,b,S,_)},decodeGltfBuffer:function(g,b,S,_,T,E){c(r,r.exports[h[T]],g,b,S,_,r.exports[l[E]])},decodeGltfBufferAsync:function(g,b,S,_,T){return u.length>0?y(g,b,S,h[_],l[T]):a.then(function(){var E=new Uint8Array(g*b);return c(r,r.exports[h[_]],E,g,b,S,r.exports[l[T]]),E})}}})();var Bu=[-.42,.5,.76].map((i,t,e)=>i/Math.hypot(...e)),c_=[1.24,.84,.5],Yp=i=>`vec3(${i.map(t=>t.toFixed(5)).join(",")})`,xi=`
precision highp float;precision highp int;precision highp sampler2DShadow;
const vec3 SUN=${Yp(Bu)};const vec3 SUNC=${Yp(c_)};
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
`,Sl=`
uniform sampler2DShadow tOS,tOD;uniform mat4 uOS,uOD;uniform vec2 uOP;uniform float uOdk;
float pcf(sampler2DShadow t,vec3 c,float px){float s=0.;for(int i=0;i<PCF;i++){vec2 o=PC[i]*px;s+=texture(t,vec3(c.xy+o,c.z));}return s/float(PCF);}
float ombre(vec3 p,vec3 n){float k=max(0.,dot(n,SUN));vec3 q=p+n*(.05+.10*(1.-k));vec4 a=uOS*vec4(q,1.);float s=1.;if(all(lessThan(abs(a.xyz-.5),vec3(.499)))){a.z-=.0006;s=pcf(tOS,a.xyz,uOP.x);}
#ifdef ODYN
vec4 b=uOD*vec4(p+n*.03,1.);vec2 e=abs(b.xy-.5);if(max(e.x,e.y)<.49&&b.z<1.){b.z-=.0012;s=min(s,mix(1.,pcf(tOD,b.xyz,uOP.y),uOdk*smoothstep(.49,.42,max(e.x,e.y))));}
#endif
return s;}
`,El={1:`#define PCF 1
const vec2 PC[1]=vec2[1](vec2(0.));`,4:`#define PCF 4
const vec2 PC[4]=vec2[4](vec2(-.6,-.25),vec2(.25,-.6),vec2(.6,.25),vec2(-.25,.6));`,8:`#define PCF 8
const vec2 PC[8]=vec2[8](vec2(-.33,-.95),vec2(.95,-.33),vec2(.33,.95),vec2(-.95,.33),vec2(-.4,-.1),vec2(.1,-.4),vec2(.4,.1),vec2(-.1,.4));`},wl=`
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
`,Jp=`
void repere(vec3 n,out vec3 T,out vec3 B){if(abs(n.y)<.72){T=normalize(vec3(n.z,0.,-n.x));B=vec3(0.,1.,0.);B=normalize(B-n*dot(B,n));}else{T=normalize(vec3(1.,0.,0.)-n*n.x);B=cross(T,n);}}
`;function Zp(i,t){let e=new Jn({glslVersion:hi,side:Je,depthWrite:!1,depthTest:!0,uniforms:i,defines:t,vertexShader:"precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:xi+`uniform sampler2D tBr;in vec3 d;out vec4 o;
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
#ifdef CUBE8
 o=vec4(sqrt(min(c,vec3(4.))*.25),1.);
#else
 o=vec4(min(c,vec3(30.)),1.);
#endif
#endif
}`}),n=new He(new ba(1,5),e);return n.frustumCulled=!1,n.renderOrder=5,n}var l_=[{pr:1.6,aa:4,bl:1,sh:4096,dy:1536,pcf:8,nl:4,p:1},{pr:1,aa:4,bl:1,sh:4096,dy:1024,pcf:4,nl:2,p:.8},{pr:.85,aa:2,bl:1,sh:2048,dy:768,pcf:4,nl:1,p:.6},{pr:.75,aa:0,bl:0,sh:2048,dy:0,pcf:1,nl:0,p:.45},{pr:.55,aa:0,bl:0,sh:2048,dy:0,pcf:1,nl:0,p:.3}],h_=i=>i<0?0:i>.99?.99:i,vn=(i,t,e)=>new Z(i,t,e),Gu=128,Hu=96,tm=Ya.ready;function Vu(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n={},s=(a,o)=>new Uint8Array(i,4+t+e[a].o[o],e[a].l[o]),r=a=>n[a]||(n[a]=(()=>{let o=e[a],c=new Uint8Array(o.n*8),l=new Uint16Array(o.n*3),h=new Int8Array(o.n*2);Ya.decodeVertexBuffer(c,o.n,8,s(a,1));let u=new Uint16Array(c.buffer),f=new Int8Array(c.buffer);for(let m=0;m<o.n;m++)l[m*3]=u[m*4],l[m*3+1]=u[m*4+1],l[m*3+2]=u[m*4+2],h[m*2]=f[m*8+6],h[m*2+1]=f[m*8+7];return[l,h]})());return{H:e,at:(a,o,c,l)=>{let h=e[a];if(!h.l)return new c(i,4+t+h.o[o],l);if(o===1||o===2)return r(a)[o-1];if(o===0||o===5){let f=new c(l);return Ya.decodeIndexBuffer(new Uint8Array(f.buffer),l,c.BYTES_PER_ELEMENT,s(a,o===5?h.o.length-1:0)),f}let u=new Uint8Array(h.n*4);return Ya.decodeVertexBuffer(u,h.n,4,s(a,o-1)),u}}}var $p=(i,t,e,n)=>{let s=t.H[e];return i.setIndex(new Ue(t.at(e,0,s.big?Uint32Array:Uint16Array,s.i),1)),i.setAttribute("position",new Ue(t.at(e,1,Uint16Array,s.n*3),3,!0)),s},Qp=`uniform vec4 uPt[3];uniform vec3 uPc[3];vec3 zone(vec3 p,float ny){if(ny<.5)return vec3(0.);vec3 c=vec3(0.);for(int i=0;i<3;i++){vec2 d=p.xz-uPt[i].xy;if(abs(d.x)>uPt[i].z+1.||abs(d.y)>uPt[i].z+1.)continue;float l=length(d),q=l-uPt[i].z,w=max(.05,fwidth(l));float a=smoothstep(w,.0,abs(q))*.9+smoothstep(-1.1,0.,q)*step(q,0.)*.10;c+=uPc[i]*a*uPt[i].w;}return c;}
`;async function em(i){let t={alpha:!1,antialias:!1,stencil:!1,depth:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1};for(let e=0;e<3;e++){for(let n of["high-performance","default"]){let s=null;try{s=i.getContext("webgl2",{...t,powerPreference:n})}catch{}if(s&&!s.isContextLost())return s}await new Promise(n=>setTimeout(n,500+e*500))}return null}function nm(i,t={}){let e=new Jc({canvas:i,context:t.gl,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.autoClear=!1,e.info.autoReset=!1,e.outputColorSpace=ks,e.toneMapping=Zn;let n=(()=>{if(window.__HDR0)return null;let lt=e.getContext();lt.getExtension("EXT_color_buffer_float"),lt.getExtension("EXT_color_buffer_half_float");let gt=(ht,tt)=>{let xt=lt.createFramebuffer(),ft=lt.createRenderbuffer(),rt=!1;try{for(;lt.getError(););lt.bindFramebuffer(lt.FRAMEBUFFER,xt),lt.bindRenderbuffer(lt.RENDERBUFFER,ft),tt?lt.renderbufferStorageMultisample(lt.RENDERBUFFER,4,ht,8,8):lt.renderbufferStorage(lt.RENDERBUFFER,ht,8,8),lt.framebufferRenderbuffer(lt.FRAMEBUFFER,lt.COLOR_ATTACHMENT0,lt.RENDERBUFFER,ft),rt=lt.checkFramebufferStatus(lt.FRAMEBUFFER)===lt.FRAMEBUFFER_COMPLETE&&!lt.getError()}catch{}return lt.bindFramebuffer(lt.FRAMEBUFFER,null),lt.bindRenderbuffer(lt.RENDERBUFFER,null),lt.deleteFramebuffer(xt),lt.deleteRenderbuffer(ft),rt};for(let[ht,tt,xt]of[["R11F_G11F_B10F",lt.R11F_G11F_B10F,wa],["RGBA16F",lt.RGBA16F,En]])if(gt(tt,0))return{f:{type:Gn,format:xt,internalFormat:ht},ms:gt(tt,1)};return e.resetState(),null})();e.resetState();let s=new Bs,r=new _n(62,1,.12,1400),a={R:e,scene:s,cam:r,w:1,h:1,l:t.niveau||0,q:null,T:{},exposition:1,ech:1};s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!0;let o=(lt,gt)=>{let ht=new cn(lt,lt,{depthBuffer:!0,minFilter:Le,magFilter:Le,generateMipmaps:!1});return ht.depthTexture=new li(lt,lt,Bn),ht.depthTexture.compareFunction=La,ht.depthTexture.minFilter=ht.depthTexture.magFilter=Fe,ht},c=a.U={uPt:{value:Array.from({length:3},()=>new Te(0,0,1,0))},uPc:{value:Array.from({length:3},()=>vn(1,1,1))},uCam:{value:vn(0,0,0)},uT:{value:0},tOS:{value:null},tOD:{value:null},uOS:{value:new Ae},uOD:{value:new Ae},uOP:{value:new oe},uOdk:{value:.9},uLP:{value:Array.from({length:4},()=>new Te(0,-999,0,.1))},uLC:{value:Array.from({length:4},()=>vn(0,0,0))},tRel:{value:null},tLum:{value:null},tRoc:{value:null},tSab:{value:null},tCoq:{value:null},tBr:{value:null},tOs:{value:null}},l=a.def={},h=[];a.suit=lt=>h.push(lt);let u="uniform mat4 projectionMatrix,viewMatrix,modelMatrix;uniform vec3 uLo,uSc;",f=lt=>`#ifdef PCF8
${El[8]}
#elif defined(PCF4)
${El[4]}
#else
${El[1]}
#endif
`,m=`
#ifdef TM
 o=vec4(etal(c),1.);
#else
 o=vec4(min(c,vec3(24.)),1.);
#endif
`,v=(lt,gt,ht={},tt={})=>{let xt=new Jn({glslVersion:hi,uniforms:{...c,...ht},defines:{...l},vertexShader:lt,fragmentShader:gt,...tt});return xt._d=xt.defines,h.push(xt),xt},y=xi+Qp+f()+Sl+wl+`in vec3 vP;out vec4 o;uniform sampler2D tRel,tLum,tRoc,tSab,tBr;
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
 vec3 c=eclaire(vP,n,ng,a,0.,mix(.96,.86,k),ind,ombre(vP,ng),.35);c+=zone(vP,ng.y);c=brume(c,vP);`+m+"}",x=v(`precision highp float;in vec3 position;${u}out vec3 vP;void main(){vP=position*uSc+uLo;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,y,{uLo:{value:vn(0,0,0)},uSc:{value:vn(1,1,1)}}),g=Jp+`uniform sampler2D tCoq,tRoc,tBr;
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
`,b=xi+Qp+f()+Sl+wl+g+`in vec3 vP,vN,vL;in vec3 vC;flat in float vM;out vec4 o;
void main(){vec3 g=normalize(vN),n=g,a;float me,ru,em;int id=int(vM+.5);matiere(id,vC,vP,g,mat3(1.),.155,n,a,me,ru,em);a+=.016*(1.-a);vec3 ind=vL*vL*2.+vec3(.05,.043,.040);
 // le sable s'accumule sur le dessus
 if(id!=4&&id!=5&&id!=2){float p=smoothstep(.75,.97,g.y)*smoothstep(.42,.62,texture(tBr,vP.xz*.11).z+.10);a=mix(a,vec3(.56,.33,.19),p*.72);me*=1.-p;ru=mix(ru,.95,p);}
 vec3 c;if(em>.5)c=a*(6.5+1.5*sin(uT*3.+vP.x));else c=eclaire(vP,n,g,a,me,ru,ind,ombre(vP,g),clamp(dot(ind,vec3(2.2)),.08,1.));c+=zone(vP,g.y);c=brume(c,vP);`+m+"}",S=v(`precision highp float;in vec3 position;in vec2 aN;in vec4 aC,aL;${u}out vec3 vP,vN,vL,vC;flat out float vM;
vec3 octd(vec2 e){vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return normalize(n);}
void main(){vP=position*uSc+uLo;vN=octd(aN);vC=aC.rgb;vM=floor(aC.a*255.+.5);vL=aL.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,b,{uLo:{value:vn(0,0,0)},uSc:{value:vn(1,1,1)}}),_=new Float32Array(Gu*Hu*4),T=new Rr(_,Gu,Hu,En,Pn);T.needsUpdate=!0,c.tOs.value=T;let E=`precision highp float;precision highp int;in vec3 position;in vec4 aB;in float iR;uniform sampler2D tOs;${u}
mat4 os(int b,int r){vec4 x=texelFetch(tOs,ivec2(b*3,r),0),y=texelFetch(tOs,ivec2(b*3+1,r),0),z=texelFetch(tOs,ivec2(b*3+2,r),0);return mat4(x.x,y.x,z.x,0.,x.y,y.y,z.y,0.,x.z,y.z,z.z,0.,x.w,y.w,z.w,1.);}
mat4 peau(int r){int a=int(aB.x*255.+.5),b=int(aB.y*255.+.5);mat4 m=os(a,r);if(aB.z>.004)m=m*(1.-aB.z)+os(b,r)*aB.z;return m;}
`,d=`#define MOBILE
`+xi+f()+Sl+wl+g+`in vec3 vP,vQ,vO,vC,vRa,vRb;flat in vec2 vM;uniform sampler2D tOs;out vec4 o;
void main(){int ro=int(vM.y+.5);vec4 vE1=texelFetch(tOs,ivec2(124,ro),0),vE2=texelFetch(tOs,ivec2(125,ro),0),vE3=texelFetch(tOs,ivec2(126,ro),0);mat3 vR=mat3(vRa,vRb,cross(vRa,vRb)/max(.2,length(vRa)));vec3 g=normalize(vR*vO),n=g,a;
#ifdef CREUX
 if(vE1.w>0.){float d=vn(vQ.xz*26.+vQ.y*19.)*.6+vn(vQ.xy*61.)*.4;float e=d-vE1.w*1.12;if(e<0.)discard;if(e<.09){vec3 c=vE3.rgb*7.*(1.-e/.09);c=brume(c,vP);`+m+`return;}}
#endif
 float me,ru,em;int id=int(vM.x+.5);vec3 col=vC;if(id>=8){id-=8;col=vC.r*vE3.rgb;}matiere(id,col,vQ,normalize(vO),vR,vE2.w,n,a,me,ru,em);vec3 ind=vE1.rgb*(.62+.38*n.y);
 vec3 c;if(em>.5)c=a*(1.6+vE2.y*7.);else c=eclaire(vP,n,g,a,me,ru,ind,ombre(vP,g),clamp(dot(ind,vec3(1.8)),.15,1.));if(em<-.5)c+=a*(1.1+vE2.y*3.)*(.4+1.2*smoothstep(1.52,1.72,vQ.y));c+=vE2.x*vec3(2.4,1.5,.9)*(.35+.65*pow(1.-max(0.,dot(g,normalize(uCam-vP))),2.));c=brume(c,vP);`+m+"}",w=E+`in vec2 aN;in vec4 aC;out vec3 vP,vQ,vO,vC,vRa,vRb;flat out vec2 vM;
vec3 octd(vec2 e){vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return normalize(n);}
void main(){int r=int(iR+.5);mat4 m=peau(r);vQ=position*uSc+uLo;vO=octd(aN);vP=(m*vec4(vQ,1.)).xyz;vRa=m[0].xyz;vRb=m[1].xyz;vC=aC.rgb;vM=vec2(floor(aC.a*255.+.5),float(r));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,z=E+"void main(){vec3 p=(peau(int(iR+.5))*vec4(position*uSc+uLo,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",p="precision highp float;out vec4 o;void main(){o=vec4(1.);}",P={},R={n:0};a.osT=_;let M=[];a.fondus=(lt,gt=6)=>{for(let ht of M.splice(0))a.modele(ht+"F",lt,ht,gt)};let I=new ci;s.add(I),a.modele=(lt,gt,ht,tt=24)=>{let xt=new qs,ft=$p(xt,gt,ht);xt.setAttribute("aN",new Ue(gt.at(ht,2,Int8Array,ft.n*2),2,!0)),xt.setAttribute("aC",new Ue(gt.at(ht,3,Uint8Array,ft.n*4),4,!0)),xt.setAttribute("aB",new Ue(gt.at(ht,4,Uint8Array,ft.n*4),4,!0));let rt=new Hs(new Float32Array(tt),1);rt.setUsage(Da),xt.setAttribute("iR",rt),xt.instanceCount=0;let N={uLo:{value:vn(...ft.lo)},uSc:{value:vn(...ft.sc)}};!/^(moto|marcheur|chasseur|colosse)/.test(lt)&&!lt.endsWith("F")&&M.push(lt);let A=lt.endsWith("F"),X=new He(xt,v(w,d,N,A?{defines:{...l,CREUX:1}}:{}));A&&(X.material._creux=1),X.frustumCulled=!1,X.renderOrder=-1,X.matrixAutoUpdate=!1,X._om=v(z,p,N,{colorWrite:!1}),I.add(X),P[lt]={me:X,ir:rt,g:xt,n:0,max:tt,x:[],j:/_0$/.test(lt)?lt.slice(0,-1)+"1":null}},a.debut=()=>{R.n=0;for(let lt in P)P[lt].n=0,P[lt].x.length=0},a.objet=lt=>{let gt=P[lt];if(!gt||gt.n>=gt.max||R.n>=Hu)return-1;let ht=R.n++;return gt.ir.array[gt.n++]=ht,gt.j&&P[gt.j]&&P[gt.j].x.push(ht),ht*Gu*4},a.habille=(lt,gt,ht={})=>{let tt=a.sonde(gt.x,gt.y,gt.z),xt=lt+496;_[xt]=tt[0],_[xt+1]=tt[1],_[xt+2]=tt[2],_[xt+3]=ht.fond||0,_[xt+4]=ht.eclat||0,_[xt+5]=ht.lueur||0,_[xt+6]=0,_[xt+7]=ht.ech||.5;let ft=ht.col||[1,1,1];_[xt+8]=ft[0],_[xt+9]=ft[1],_[xt+10]=ft[2]};let O=new ci,C=new ci;s.add(O);let D=null,U=null,F=[],G=[0,0,0];a.carte=lt=>{for(let ht in lt.H){if(ht[0]!=="d"&&ht[0]!=="s"||!/_/.test(ht))continue;let tt=new Fn,xt=$p(tt,lt,ht),ft=ht[0]==="d"?S:x;ht[0]==="d"&&(tt.setAttribute("aN",new Ue(lt.at(ht,2,Int8Array,xt.n*2),2,!0)),tt.setAttribute("aC",new Ue(lt.at(ht,3,Uint8Array,xt.n*4),4,!0)),tt.setAttribute("aL",new Ue(lt.at(ht,4,Uint8Array,xt.n*4),4,!0)));let rt=ft.clone();rt.uniforms={...c,uLo:{value:vn(...xt.lo)},uSc:{value:vn(...xt.sc)}},h.push(rt);let N=new He(tt,rt);if(N.matrixAutoUpdate=!1,tt.boundingSphere=new Ai(vn(xt.lo[0]+xt.sc[0]/2,xt.lo[1]+xt.sc[1]/2,xt.lo[2]+xt.sc[2]/2),Math.hypot(...xt.sc)/2),N._sol=ht[0]==="s",N._om=new Jn({glslVersion:hi,colorWrite:!1,side:ht[0]==="d"?Cn:Ri,uniforms:{uLo:rt.uniforms.uLo,uSc:rt.uniforms.uSc},vertexShader:`precision highp float;in vec3 position;${u}void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position*uSc+uLo,1.);}`,fragmentShader:p}),O.add(N),xt.i2){let A=tt.clone();for(let ot in tt.attributes)A.setAttribute(ot,tt.attributes[ot]);A.boundingSphere=tt.boundingSphere,A.setIndex(new Ue(lt.at(ht,5,xt.big?Uint32Array:Uint16Array,xt.i2),1));let X=new He(A,rt);X.matrixAutoUpdate=!1,X.visible=!1,X._loin=1,F.push([N,X,tt.boundingSphere,xt]),s.add(X)}}h.splice(h.indexOf(S),1),h.splice(h.indexOf(x),1);let gt=lt.H.sondes;D={h:gt,d:lt.at("sondes",0,Uint8Array,gt.nx*gt.nz*gt.ny*4)}},a.hauteur=()=>0;let K=[0,0,0,1],V=Float32Array.from({length:256},(lt,gt)=>(gt/255)**2*2);a.sonde=(lt,gt,ht)=>{if(!D)return[.4,.35,.3,1];let{h:tt,d:xt}=D,ft=Math.max(0,Math.min(tt.nx-1.01,lt/2+tt.nx/2-.5)),rt=Math.max(0,Math.min(tt.nz-1.01,ht/2+tt.nz/2-.5)),N=ft|0,A=rt|0,X=ft-N,ot=rt-A,st=Math.max(0,gt-a.hauteur(lt,ht)),bt=st<4.2?Math.max(0,(st-1.1)/3.1):Math.min(1.99,1+(st-4.2)/5.8),At=Math.min(1,bt|0),et=Math.min(1,bt-At);for(let Q=0;Q<4;Q++){let vt=Ct=>{let k=((Ct*tt.nz+A)*tt.nx+N)*4+Q,it=Q<3?V:null,dt=Mt=>it?it[xt[Mt]]:xt[Mt]/255;return(dt(k)*(1-X)+dt(k+4)*X)*(1-ot)+(dt(k+tt.nx*4)*(1-X)+dt(k+tt.nx*4+4)*X)*ot};K[Q]=vt(At)*(1-et)+(et?vt(At+1)*et:0)}return K},a.textures=async(lt,gt)=>{let ht=[["tRel","relief",0],["tLum","lumsol",0],["tRoc","roche",1],["tSab","sable",1],["tCoq","coque",1],["tBr","bruit",1]];await Promise.all(ht.map(async([tt,xt,ft])=>{let rt=await new Promise((A,X)=>{let ot=new Image;ot.onload=()=>A(ot),ot.onerror=X,ot.src=window.__BIN&&window.__BIN[xt]?"data:image/webp;base64,"+window.__BIN[xt]:lt+xt+(xt==="bruit"?".png":".webp")}),N=new sn(rt);N.flipY=!1,N.colorSpace=Hn,N.wrapS=N.wrapT=ft?Er:jn,N.anisotropy=ft?4:2,N.minFilter=Zi,N.generateMipmaps=!0,N.needsUpdate=!0,c[tt].value=N,gt&&gt()}))};let B=Zp(c,l);h.push(B.material);let H=new Bs;H.add(B);let j=null;s.add(a.ciel=new He(B.geometry,v(B.material.vertexShader,xi+`in vec3 d;out vec4 o;uniform samplerCube tCi;void main(){vec3 n=normalize(d);vec3 c=texture(tCi,vec3(-n.x,n.y,n.z)).rgb;${n?"":"c*=c*4.;"}float s=max(0.,dot(n,SUN));c+=vec3(1.,.72,.42)*(smoothstep(.99955,.99985,s)*14.+pow(s,900.)*2.4)*smoothstep(.0,.03,n.y);`+m+"}",{tCi:{value:null}},{side:Je,depthWrite:!1}))),a.ciel.frustumCulled=!1,a.ciel.renderOrder=5,a.cuitCiel=()=>{j?.dispose(),j=new Js(a.l<2?1280:a.l<4?768:512,{...n?n.f:{type:Sn,format:En},generateMipmaps:!1,minFilter:Fe,magFilter:Fe,depthBuffer:!1});let lt=B.material.defines;B.material.defines={CUBE:1,...n?{}:{CUBE8:1}},B.material.needsUpdate=!0,new ps(.1,10,j).update(e,H),B.material.defines=lt,a.ciel.material.uniforms.tCi.value=j.texture,e.setRenderTarget(null)};let Y=new Ws(-150,150,110,-110,1,420),ct=new Ws(-26,26,26,-26,1,160),at=new Ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_t=null,Tt=null,pt=vn(...Bu),zt=(lt,gt,ht,tt)=>{ht===O&&ht.children.forEach(A=>{A.visible=!0});let xt=ht===O?I:O,ft=xt.visible,rt=a.ciel.visible,N=[];xt.visible=!1;for(let A of s.children)A!==ht&&A!==xt&&A.visible&&(A.visible=!1,N.push(A));ht.children.forEach(A=>{A._m=A.material,A.material=A._om}),e.setRenderTarget(lt),e.clear(!0,!0,!1),e.render(s,gt),ht.children.forEach(A=>{A.material=A._m}),xt.visible=ft,N.forEach(A=>{A.visible=!0}),tt.value.multiplyMatrices(at,gt.projectionMatrix).multiply(gt.matrixWorldInverse)};a.ombreFixe=()=>{_t?.dispose(),_t=o(a.q.sh),Y.position.copy(pt).multiplyScalar(200),Y.lookAt(0,0,0),Y.updateMatrixWorld(),Y.updateProjectionMatrix(),zt(_t,Y,O,c.uOS),c.tOS.value=_t.depthTexture,c.uOP.value.x=1.5/a.q.sh,e.setRenderTarget(null)};let Ht=lt=>{if(!Tt)return;let gt=52/a.q.dy,ht=vn(1,0,0).cross(pt).normalize(),tt=vn().crossVectors(pt,ht),xt=Math.round(lt.dot(ht)/gt)*gt-lt.dot(ht),ft=Math.round(lt.dot(tt)/gt)*gt-lt.dot(tt),rt=lt.clone().addScaledVector(ht,xt).addScaledVector(tt,ft);ct.up.copy(tt),ct.position.copy(rt).addScaledVector(pt,80),ct.lookAt(rt),ct.updateMatrixWorld(),ct.updateProjectionMatrix(),zt(Tt,ct,I,c.uOD)},mt=null,Bt=[],wt=new He(new Fn().setAttribute("position",new Ue(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),Yt=new Bs,Dt=new Vs;wt.frustumCulled=!1,Yt.add(wt);let jt="precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Et=(lt,gt)=>new Jn({glslVersion:hi,vertexShader:jt,fragmentShader:lt,uniforms:gt,depthTest:!1,depthWrite:!1}),Jt=Et("precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,u+px*vec2(-1,-1)).rgb+texture(t,u+px*vec2(1,-1)).rgb+texture(t,u+px*vec2(-1,1)).rgb+texture(t,u+px).rgb;c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k*.75,k*2.2,l);c=min(c,vec3(9.));}o=vec4(c,1.);}",{t:{value:null},px:{value:new oe},k:{value:0}}),Qt=Et("precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,u).rgb*4.;c+=(texture(t,u+px*vec2(1,0)).rgb+texture(t,u-px*vec2(1,0)).rgb+texture(t,u+px*vec2(0,1)).rgb+texture(t,u-px*vec2(0,1)).rgb)*2.;c+=texture(t,u+px).rgb+texture(t,u-px).rgb+texture(t,u+px*vec2(1,-1)).rgb+texture(t,u+px*vec2(-1,1)).rgb;o=vec4(c/16.*k,1.);}",{t:{value:null},px:{value:new oe},k:{value:1}});Qt.blending=ms,Qt.blendSrc=Ci,Qt.blendDst=Ci,Qt.transparent=!0;let ue=Et(xi+"in vec2 u;out vec4 o;uniform sampler2D t,b;uniform float bk,uV,uD,uX,uN;uniform vec2 px;void main(){vec2 q=u-.5;float r=dot(q,q);vec3 c=texture(t,u).rgb;{vec3 a=texture(t,u+vec2(px.x,0.)).rgb,b=texture(t,u-vec2(px.x,0.)).rgb,e=texture(t,u+vec2(0.,px.y)).rgb,f=texture(t,u-vec2(0.,px.y)).rgb;vec3 mi=min(c,min(min(a,b),min(e,f))),ma=max(c,max(max(a,b),max(e,f)));vec3 g=c+(c*4.-a-b-e-f)*uN*.5;c=clamp(g,mi*.9,ma*1.08);}if(uD>.001){vec2 k=q*uD*r*2.;c.r=texture(t,u-k).r;c.b=texture(t,u+k).b;}c+=texture(b,u).rgb*bk;c*=uX*(1.-r*uV);c=etal(c);c+=(h21(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;o=vec4(c,1.);}",{...c,t:{value:null},b:{value:null},bk:{value:.085},uV:{value:.85},uD:{value:0},uX:{value:1},uN:{value:0},px:{value:new oe}});a.fin=ue.uniforms;let W=(lt,gt)=>{wt.material=lt,e.setRenderTarget(gt),e.render(Yt,Dt)};return a.taille=()=>{a.w=innerWidth,a.h=innerHeight;let lt=Math.min(devicePixelRatio||1,2)*a.q.pr/1.6>0?Math.min(devicePixelRatio||1,a.q.pr):1;if(e.setPixelRatio(a.q.pr<1?a.q.pr*Math.min(1.5,devicePixelRatio||1):lt),e.setSize(a.w,a.h,!1),r.aspect=a.w/a.h,r.updateProjectionMatrix(),mt?.dispose(),mt=null,Bt.forEach(gt=>gt.dispose()),Bt=[],a.q.bl){let gt=Math.round(e.domElement.width*a.ech),ht=Math.round(e.domElement.height*a.ech);ue.uniforms.px.value.set(1/gt,1/ht),ue.uniforms.uN.value=a.ech<.99?.55:.18,mt=new cn(gt,ht,{...n.f,samples:n.ms?a.q.aa:0,minFilter:Fe,magFilter:Fe});let tt=gt,xt=ht;for(let ft=0;ft<5;ft++)tt=Math.max(2,tt>>1),xt=Math.max(2,xt>>1),Bt.push(new cn(tt,xt,{...n.f,depthBuffer:!1}))}},a.echelle=lt=>{a.ech=lt,a.taille()},a.niveau=lt=>{lt=Math.max(n?0:3,Math.min(4,lt));let gt=a.q;a.l=lt,a.q=l_[lt];for(let ht of["PCF8","PCF4","ODYN","TM","NL"])delete l[ht];a.q.pcf>1&&(l["PCF"+a.q.pcf]=1),a.q.dy&&(l.ODYN=1),a.q.bl||(l.TM=1),l.NL=a.q.nl,h.forEach(ht=>{ht.defines={...l,...ht._creux?{CREUX:1}:{}},ht.needsUpdate=!0}),Tt?.dispose(),Tt=a.q.dy?o(a.q.dy):null,c.tOD.value=Tt?Tt.depthTexture:null,Tt&&(c.uOP.value.y=1.3/a.q.dy),a.taille(),O.children.length&&(!gt||gt.sh!==a.q.sh||!_t)&&a.ombreFixe(),c.tBr.value&&a.cuitCiel()},a.vide=()=>{Tt||(c.tOD.value=_t?.depthTexture)},a.lampes=lt=>{for(let gt=0;gt<4;gt++){let ht=lt[gt];ht?(c.uLP.value[gt].set(ht.x,ht.y,ht.z,ht.r),c.uLC.value[gt].set(ht.c[0]*ht.k,ht.c[1]*ht.k,ht.c[2]*ht.k)):(c.uLP.value[gt].set(0,-999,0,.1),c.uLC.value[gt].set(0,0,0))}},a.projette=(lt,gt,ht)=>{let tt=vn(lt,gt,ht).project(r);return[(tt.x+1)/2*a.w,(1-tt.y)/2*a.h,tt.z<1&&tt.z>-1]},a.image=(lt,gt)=>{e.info.reset(),c.uT.value=lt%1e3,r.updateMatrixWorld(),c.uCam.value.copy(r.position);for(let ft in P){let rt=P[ft],N=Math.min(rt.x.length,rt.max-rt.n);for(let A=0;A<N;A++)rt.ir.array[rt.n+A]=rt.x[A];rt.g.instanceCount=rt.j?0:rt.n+N,rt.me.visible=rt.g.instanceCount>0,rt.ir.needsUpdate=!0}T.needsUpdate=!0,Tt&&gt&&Ht(gt);for(let ft in P){let rt=P[ft];rt.g.instanceCount=rt.n,rt.me.visible=rt.n>0}!Tt&&_t&&(c.tOD.value=_t.depthTexture);for(let[ft,rt,N,A]of F){let X=r.position,ot=Math.max(A.lo[0]-X.x,0,X.x-A.lo[0]-A.sc[0]),st=Math.max(A.lo[2]-X.z,0,X.z-A.lo[2]-A.sc[2]),bt=Math.hypot(ot,st)*r.fov/62>[44,27,21,15,11][a.l];ft.visible=!bt,rt.visible=bt}for(let ft of O.children){let rt=ft.geometry.boundingSphere,N=rt.center.distanceTo(r.position)-rt.radius*.5;ft.renderOrder=(ft._sol?1:0)+h_(N/900)}for(let[ft,rt]of F)rt.renderOrder=ft.renderOrder;if(e.setRenderTarget(mt),e.clear(!0,!0,!1),e.render(s,r),!mt)return;let ht=mt.texture,tt=mt.width,xt=mt.height;for(let ft=0;ft<Bt.length;ft++)Jt.uniforms.t.value=ht,Jt.uniforms.px.value.set(.5/tt,.5/xt),Jt.uniforms.k.value=ft?0:1.15,W(Jt,Bt[ft]),ht=Bt[ft].texture,tt=Bt[ft].width,xt=Bt[ft].height;for(let ft=Bt.length-1;ft>0;ft--)Qt.uniforms.t.value=Bt[ft].texture,Qt.uniforms.px.value.set(1/Bt[ft].width,1/Bt[ft].height),Qt.uniforms.k.value=1,W(Qt,Bt[ft-1]);ue.uniforms.t.value=mt.texture,ue.uniforms.b.value=Bt[0].texture,W(ue,null)},i.addEventListener("webglcontextrestored",()=>setTimeout(()=>{_t=null,a.niveau(a.l)},0)),addEventListener("resize",()=>{a.taille(),setTimeout(a.taille,250)}),a.niveau(a.l),a}var u_=Z,ye=(i,t)=>i+(t-i)*Math.random();function im(i){let t=(R,M)=>{let I=new qs;I.setAttribute("position",new Ue(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),I.setIndex([0,1,2,0,2,3]);let O={};for(let[C,D]of M){let U=new Hs(new Float32Array(R*D),D);U.setUsage(Da),I.setAttribute(C,U),O[C]=U}return I.instanceCount=0,{g:I,A:O}},e="uniform mat4 projectionMatrix,viewMatrix;",n=`
#ifdef TM
 o.rgb=1.-exp(-o.rgb*.9);
#endif
`,s=(R,M,I)=>{let O=new Jn({glslVersion:hi,uniforms:{...i.U,tFeu:r.tFeu},defines:{...i.def},vertexShader:R,fragmentShader:M,transparent:!0,depthWrite:!1,...I});return i.suit(O),O},r={tFeu:{value:null}},a=240,o=t(a,[["a",4],["b",4],["c",4]]),c=new He(o.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}out vec2 u;out vec3 vP;out float vH;flat out vec4 vB,vC;void main(){vec4 p=viewMatrix*vec4(a.xyz,1.);float s=sin(b.x),k=cos(b.x);vec2 q=position.xy,e=mat2(k,s,-s,k)*q*a.w;p.xy+=e;vH=(a.y+viewMatrix[1][0]*e.x+viewMatrix[1][1]*e.y-c.w)/(a.w*.55);u=q*.5+.5;vB=b;vB.z*=smoothstep(.15,1.1,-p.z/a.w);vC=c;vP=a.xyz;gl_Position=projectionMatrix*p;gl_Position.z-=.0;}`,xi+`in vec2 u;in vec3 vP;in float vH;flat in vec4 vB,vC;out vec4 o;uniform sampler2D tFeu;
void main(){float f=clamp(vB.y,0.,62.9),i=floor(f),w=f-i;vec2 q=vec2(u.x,1.-u.y);q=clamp(q,.01,.99);vec2 c0=vec2(mod(i,8.),floor(i/8.)),c1=vec2(mod(i+1.,8.),floor((i+1.)/8.));vec4 t=mix(texture(tFeu,(c0+q)/8.),texture(tFeu,(c1+q)/8.),w);float al=t.a*vB.z*smoothstep(0.,1.,vH);if(al<.004)discard;
 float h=t.g*1.34*vB.w;vec3 feu=vec3(1.9,.62,.16)*pow(h,1.7)*3.4+vec3(1.,.8,.5)*pow(h,4.)*3.;vec3 c=vC.rgb*(cielBas(vec3(0.,.5,0.))*.75+SUNC*1.25*t.r)+feu;c=brume(c,vP);
#ifdef TM
 c=etal(c);
#endif
 o=vec4(c*al,al);}`,{blending:ms,blendSrc:Ci,blendDst:Lr}));c.frustumCulled=!1,c.renderOrder=8,i.scene.add(c);let l=[],h=R=>{l.length>=a*i.q.p&&l.shift(),l.push({t:0,vx:0,vy:0,vz:0,gs:0,f0:0,f1:46,l:1.6,c:[.5,.42,.36],al:1,h:1,sol:i.hauteur(R.x,R.z),r:ye(0,6.28),w:ye(-.25,.25),fr:.6,en:0,...R})},u=420,f=t(u,[["a",4],["b",4],["c",4]]),m=new He(f.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}uniform vec3 uCam;out vec2 u;flat out vec4 vC;flat out float vT;out float vD;void main(){u=position.xy;vC=c;vT=b.w;vec3 p=a.xyz;if(b.w>.5&&b.w<2.5||b.w>4.5&&b.w<5.5){vec3 d=b.xyz;float l=length(d);d/=max(l,1e-4);vec3 v=normalize(p-uCam),s=normalize(cross(d,v));p+=d*l*position.y+s*a.w*position.x;}else if(b.w>5.5){p+=vec3(position.x,0.,position.y)*a.w;}else{vec4 q=viewMatrix*vec4(p,1.);float k=cos(b.x),s=sin(b.x);q.xy+=mat2(k,s,-s,k)*position.xy*a.w;vD=-q.z;gl_Position=projectionMatrix*q;return;}vec4 q=viewMatrix*vec4(p,1.);vD=-q.z;gl_Position=projectionMatrix*q;}`,`precision highp float;in vec2 u;flat in vec4 vC;flat in float vT;in float vD;out vec4 o;
void main(){float r=length(u),a=0.;vec3 c=vC.rgb;float co=0.;if(vT<.5){a=max(0.,1.-r);a=a*a*a;}else if(vT<1.5){float x=abs(u.x),y=smoothstep(1.,.75,abs(u.y));co=smoothstep(.34,.1,x)*y;a=pow(max(0.,1.-x),2.6)*y*.9;}else if(vT<2.5){float y=u.y*.5+.5;a=max(0.,1.-abs(u.x))*y*y*(1.-smoothstep(.9,1.,y));}else if(vT<3.5){float t=atan(u.y,u.x);float s=.45+.55*abs(sin(t*2.5+vC.a*9.))*abs(cos(t*3.5+vC.a*5.));a=smoothstep(s,s*.15,r);co=smoothstep(.4,.05,r);}else if(vT<4.5){a=smoothstep(.72,.95,r)*smoothstep(1.,.96,r);}else if(vT<5.5){float x=abs(u.x);a=(pow(1.-x,2.)*.35+smoothstep(.12,.0,abs(x-.86))*.35)*smoothstep(1.,.8,abs(u.y));a*=.8+.2*sin(u.y*40.+vC.a*30.);}else{a=smoothstep(.8,.96,r)*smoothstep(1.,.965,r)*.8;}
 a*=vT>.5&&vT<1.5?smoothstep(1.2,5.,vD):smoothstep(.2,.9,vD);co*=vT>.5&&vT<1.5?smoothstep(1.2,5.,vD):1.;float k=vT>4.5&&vT<5.5?1.:vC.a;if(vT>2.5&&vT<3.5)k=1.;o=vec4((c*a+vec3(1.,.96,.9)*co*max(c.r,max(c.g,c.b))*.8)*k,0.);`+n+"}",{blending:ms,blendSrc:Ci,blendDst:Ci,side:Cn}));m.frustumCulled=!1,m.renderOrder=9,i.scene.add(m);let v=[],y=[],x=R=>{v.length>=u*.7*i.q.p&&v.shift(),v.push({t:0,k:0,vx:0,vy:0,vz:0,g:0,l:.3,s:.3,gs:0,c:[1,.6,.3],i:1,r:ye(0,6),...R})},g=(R,M,I,O,C,D,U,F,G,K,V=1)=>{y.push(R,M,I,F,O*U,C*U,D*U,V,G[0]*K,G[1]*K,G[2]*K,1)},b=(R,M,I,O,C,D)=>y.push(R,M,I,O,0,0,0,0,C[0]*D,C[1]*D,C[2]*D,1),S=90,_=t(S,[["a",4],["b",4],["c",4]]),T=new He(_.g,s(`precision highp float;in vec3 position;in vec4 a,b,c;${e}out vec2 u;flat out vec4 vC;out vec3 vP;void main(){vec3 n=b.xyz,t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),s=cross(n,t);float k=cos(b.w),q=sin(b.w);vec2 e=mat2(k,q,-q,k)*position.xy;vec3 p=a.xyz+(t*e.x+s*e.y)*a.w+n*.025;u=position.xy;vC=c;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position.z-=.0004*gl_Position.w;}`,xi+`in vec2 u;in vec3 vP;flat in vec4 vC;out vec4 o;void main(){float r=length(u);if(r>1.)discard;float n=vn(u*3.+vC.a*17.)*.6+vn(u*9.+3.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.7)*vC.r;float e=smoothstep(.55,.0,r+(n-.5)*.6)*vC.g;float f=exp(-length(vP-uCam)*.012);vec3 q=vec3(1.7,.42,.09)*e*3.*f;
#ifdef TM
 q=1.-exp(-q);
#endif
 o=vec4(q,a*.86*f);}`,{blending:ms,blendSrc:Ci,blendDst:Lr}));T.frustumCulled=!1,T.renderOrder=6,i.scene.add(T);let E=[],d=0,z={vol:h,lum:x,trait:g,halo:b,marque:(R,M,I,O,C,D,U,F=1)=>{E[d=(d+1)%S]={x:R,y:M,z:I,nx:O,ny:C,nz:D,s:U,t:0,ch:F,r:ye(0,6),g:Math.random()}},lampes:[],U:r};z.charge=async R=>{let M=await new Promise((O,C)=>{let D=new Image;D.onload=()=>O(D),D.onerror=C,D.src=R}),I=new sn(M);I.flipY=!1,I.premultiplyAlpha=!1,I.generateMipmaps=!1,I.minFilter=Fe,I.colorSpace=Hn,I.needsUpdate=!0,r.tFeu.value=I,c.material.uniforms.tFeu=r.tFeu},z.lampe=(R,M,I,O,C,D,U)=>{z.lampes.push({x:R,y:M,z:I,c:O,k:C,k0:C,r:D,t:0,l:U}),z.lampes.length>12&&z.lampes.shift()},z.explosion=(R,M,I,O,C={})=>{let D=O/5,U=i.q.p;z.lampe(R,M+1,I,[1,.55,.22],26*D,10+O*2.4,.45),x({x:R,y:M+.3,z:I,s:O*1.5,l:.13,c:[1,.75,.4],i:7}),x({x:R,y:M+.3,z:I,k:3,s:O*1.15,l:.1,c:[1,.7,.35],i:9});let F=Math.round((C.gros?9:5)*(.5+.5*U));for(let G=0;G<F;G++){let K=ye(0,6.28),V=ye(0,.5)*O*(G?1:0);h({x:R+Math.cos(K)*V,y:M+ye(0,.35)*O+.3*O,z:I+Math.sin(K)*V,vx:Math.cos(K)*ye(.4,1.6),vz:Math.sin(K)*ye(.4,1.6),vy:ye(.4,1.8)*D,s:O*ye(.75,1.15)*(G?.8:1.2),gs:O*.12,l:ye(1.5,2.5)*(C.gros?1.5:1),f0:G?2:0,f1:ye(44,56),c:[.34,.27,.23],h:ye(.85,1.15)})}for(let G=0;G<9*U;G++){let K=G/(9*U)*6.28+ye(0,.5),V=ye(5,10)*D;h({x:R,y:M+.3,z:I,vx:Math.cos(K)*V,vz:Math.sin(K)*V,vy:ye(.2,1.2),fr:2.6,s:O*.26,gs:O*.42,l:ye(1,1.9),f0:24,f1:50,c:[.66,.44,.29],h:0,al:.75})}for(let G=0;G<26*U*(C.gros?1.6:1);G++){let K=ye(0,6.28),V=ye(.15,1.35),B=ye(7,22)*Math.sqrt(D);x({k:2,x:R,y:M+.3,z:I,vx:Math.cos(K)*Math.cos(V)*B,vz:Math.sin(K)*Math.cos(V)*B,vy:Math.sin(V)*B,g:14,l:ye(.5,1.2),s:ye(.03,.07),c:[1,.5,.16],i:9})}x({k:6,x:R,y:M+.15,z:I,s:O*.3,gs:O*5.5,l:.28,c:[1,.7,.45],i:.8})},z.impact=(R,M,I,O,C,D,U,F,G)=>{let K=i.q.p;x({x:R+O*.05,y:M+C*.05,z:I+D*.05,s:G?.9:.42,l:.09,c:F,i:6}),x({k:3,x:R,y:M,z:I,s:G?.8:.34,l:.06,c:[1,.85,.6],i:6});let V=(U==="metal"||U==="machine"?8:4)*K;for(let B=0;B<V;B++){let H=ye(3,9);x({k:2,x:R,y:M,z:I,vx:(O+ye(-.7,.7))*H,vy:(C+ye(-.3,.9))*H,vz:(D+ye(-.7,.7))*H,g:16,l:ye(.15,.45),s:.022,c:U==="metal"||U==="machine"?[1,.62,.25]:F,i:8})}U==="sable"||U==="roche"?h({x:R+O*.1,y:M+C*.15,z:I+D*.1,vx:O*1.2,vy:C*1.6+.3,vz:D*1.2,fr:2.5,s:.2,gs:.8,l:ye(.5,.9),f0:26,f1:50,c:[.7,.47,.31],h:0,al:.8}):K>.5&&h({x:R,y:M,z:I,vx:O*.5,vy:C*.5+.4,vz:D*.5,s:.12,gs:.4,l:.55,f0:28,f1:50,c:[.4,.37,.35],h:0,al:.45})},z.eclat=(R,M,I,O,C,D,U,F=1)=>{x({k:3,x:R+O*.1,y:M+C*.1,z:I+D*.1,s:.3*F,l:.05,c:U,i:7}),x({x:R+O*.2,y:M+C*.2,z:I+D*.2,s:.55*F,l:.06,c:U,i:2.6})},z.poussiere=(R,M,I,O=1,C=0,D=0)=>h({x:R,y:M+.1,z:I,vx:C+ye(-.4,.4),vz:D+ye(-.4,.4),vy:ye(.2,.7),fr:1.8,s:.22*O,gs:.75*O,l:ye(.6,1.2),f0:28,f1:50,c:[.7,.48,.32],h:0,al:.5});let p=new Ae,P=new u_;return z.pas=(R,M)=>{let I=0;for(let B of l){if(B.t+=R,B.t>=B.l)continue;let H=Math.exp(-B.fr*R);B.vx*=H,B.vy*=H,B.vz*=H,B.x+=B.vx*R,B.y+=B.vy*R,B.z+=B.vz*R,B.r+=B.w*R,B.d=(B.x-M.position.x)**2+(B.y-M.position.y)**2+(B.z-M.position.z)**2,l[I++]=B}l.length=I,l.sort((B,H)=>H.d-B.d);let O=o.A.a.array,C=o.A.b.array,D=o.A.c.array;l.forEach((B,H)=>{let j=B.t/B.l,Y=H*4,ct=Math.min(1,B.d/6);O[Y]=B.x,O[Y+1]=B.y,O[Y+2]=B.z,O[Y+3]=B.s+B.gs*(1-(1-j)**2)*B.l,C[Y]=B.r,C[Y+1]=B.f0+(B.f1-B.f0)*(B.f0<10?j**.8:j),C[Y+2]=B.al*Math.min(1,(1-j)*2.6)*(B.en?Math.min(1,j*B.en):1)*ct,C[Y+3]=B.h,D[Y]=B.c[0],D[Y+1]=B.c[1],D[Y+2]=B.c[2],D[Y+3]=B.sol}),o.g.instanceCount=I;for(let B in o.A){let H=o.A[B];H.clearUpdateRanges(),H.addUpdateRange(0,I*4),H.needsUpdate=!0}I=0;for(let B of v)B.t+=R,!(B.t>=B.l)&&(B.vy-=B.g*R,B.x+=B.vx*R,B.y+=B.vy*R,B.z+=B.vz*R,v[I++]=B);v.length=I;let U=f.A.a.array,F=f.A.b.array,G=f.A.c.array,K=0;for(let B of v){let H=B.t/B.l,j=K++*4,Y=B.i*(1-H)*(B.k===3,1);U[j]=B.x,U[j+1]=B.y,U[j+2]=B.z,U[j+3]=B.s+B.gs*B.t,B.k===2?(F[j]=B.vx*.035,F[j+1]=B.vy*.035,F[j+2]=B.vz*.035):(F[j]=B.k===5?B.vx:B.r,F[j+1]=0,F[j+2]=0),F[j+3]=B.k,G[j]=B.c[0]*Y,G[j+1]=B.c[1]*Y,G[j+2]=B.c[2]*Y,G[j+3]=B.k===3?B.r:1}for(let B=0;B<y.length&&K<u;B+=12,K++){let H=K*4;for(let j=0;j<4;j++)U[H+j]=y[B+j],F[H+j]=y[B+4+j],G[H+j]=y[B+8+j]}y.length=0,f.g.instanceCount=K;for(let B in f.A){let H=f.A[B];H.clearUpdateRanges(),H.addUpdateRange(0,K*4),H.needsUpdate=!0}K=0;{let B=_.A.a.array,H=_.A.b.array,j=_.A.c.array;for(let Y of E){if(!Y||(Y.t+=R,Y.t>26))continue;let ct=K++*4;B[ct]=Y.x,B[ct+1]=Y.y,B[ct+2]=Y.z,B[ct+3]=Y.s,H[ct]=Y.nx,H[ct+1]=Y.ny,H[ct+2]=Y.nz,H[ct+3]=Y.r,j[ct]=Math.min(1,(26-Y.t)/6),j[ct+1]=Y.ch*Math.max(0,1-Y.t/1.6),j[ct+2]=0,j[ct+3]=Y.g}_.g.instanceCount=K;for(let Y in _.A)_.A[Y].needsUpdate=!0}z.lampes=z.lampes.filter(B=>(B.t+=R)<B.l);for(let B of z.lampes)B.k=B.k0*(1-B.t/B.l)**1.5;let V=M.position;z.lampes.sort((B,H)=>H.k/(20+(H.x-V.x)**2+(H.z-V.z)**2)-B.k/(20+(B.x-V.x)**2+(B.z-V.z)**2)),i.lampes(z.lampes)},z.vide=()=>{l.length=v.length=E.length=0,z.lampes=[]},z}var f_=()=>new Float64Array(9),Qe=Math.sin,rr=Math.cos,sr=Math.PI,Al=sr*2,Wn=(i,t,e)=>i<t?t:i>e?e:i,d_=i=>i*i*(3-2*i),Cl=(i,t,e=f_())=>{let n=[0,0,0,0,0,0,0,0,0];for(let s=0;s<3;s++)for(let r=0;r<3;r++)n[s*3+r]=i[s*3]*t[r]+i[s*3+1]*t[3+r]+i[s*3+2]*t[6+r];for(let s=0;s<9;s++)e[s]=n[s];return e},De=i=>{let t=rr(i),e=Qe(i);return[1,0,0,0,t,-e,0,e,t]},je=i=>{let t=rr(i),e=Qe(i);return[t,0,e,0,1,0,-e,0,t]},Dn=i=>{let t=rr(i),e=Qe(i);return[t,-e,0,e,t,0,0,0,1]},Ce=(...i)=>i.reduce((t,e)=>Cl(t,e)),bn=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]],tn=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Oe=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],ar=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Wu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],cm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],or=i=>Math.hypot(i[0],i[1],i[2]),Zr=i=>{let t=or(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},sm=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),rm=(i,t)=>{let e=Zr(i),n=Oe(t,ar(e,Wu(t,e)));n=Zr(or(n)<1e-4?[e[1],-e[0],.1]:n);let s=cm(e,n);return[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]]},p_=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],Tl=(i,t,e,n)=>Cl(rm(e,n),p_(rm(i,t))),Rl=.0195,de={hips:[0,.95,0],spine:[0,1.06,0],chest:[0,1.2,0],head:[0,1.47,0],EP:[.185+Rl,1.425,-.01],CO:[.215+Rl,1.145,-.015],PO:[.23+Rl,.895,0],HA:[.095,.92,0],GE:[.105,.5,.01],CH:[.11,.095,-.015],pr:[.207+Rl,.803,.006]},ir=i=>[-i[0],i[1],i[2]],m_=or(Oe(de.CO,de.EP)),g_=or(Oe(de.PO,de.CO)),x_=or(Oe(de.GE,de.HA)),v_=or(Oe(de.CH,de.GE));function am(i,t,e,n,s){let r=Oe(t,i),a=or(r),o=(e+n)*.9985;a>o&&(r=ar(r,o/a),t=tn(i,r),a=o),a=Math.max(a,Math.abs(e-n)+.01);let c=Zr(r),l=Wn((e*e+a*a-n*n)/(2*e*a),-1,1),h=e*Math.sqrt(1-l*l),u=Oe(s,ar(c,Wu(s,c)));return u=Zr(u),[tn(i,tn(ar(c,e*l),ar(u,h))),t,u]}var lm=18,An=Array.from({length:lm},()=>({r:De(0),p:[0,0,0],b:[0,0,0]})),ti=(i,t,e,n)=>{An[i].r=t,An[i].p=e,An[i].b=n};function b_(i,t,e,n,s=1){for(let r=0;r<lm;r++){let a=An[r],o=Cl(e,a.r),c=bn(e,a.p),l=bn(o,a.b),h=t+r*12;for(let u=0;u<3;u++)i[h+u*4]=o[u*3]*s,i[h+u*4+1]=o[u*3+1]*s,i[h+u*4+2]=o[u*3+2]*s,i[h+u*4+3]=n[u]+(c[u]-l[u])*s}}var Pl=()=>({ph:0,v:[0,0],hy:0,hv:0,ty:0,vise:0,spr:0,rec:0,air:0,lx:0,lz:0,a:0,rt:0,tour:0,cad:0,yb:null}),om={carabine:[0,0,.33],gatling:[0,.15,.16],eclat:[0,-.01,.27],precision:[0,.015,.36],arc:[0,0,.3]};function hm(i,t,e,n,s,r=1){let a=rr(t.yaw),o=Qe(t.yaw),c=t.vx*o+t.vz*a,l=t.vx*a-t.vz*o,h=1-Math.exp(-e*11);i.v[0]+=(l-i.v[0])*h,i.v[1]+=(c-i.v[1])*h;let u=i.v[0],f=i.v[1],m=Math.hypot(u,f),v=Wn(m/1.4,0,1),y=Wn((m-2.2)/3,0,1),x=i.spr+=((t.sprint&&m>6?1:0)-i.spr)*(1-Math.exp(-e*9));i.vise+=((t.vise?1:0)-i.vise)*(1-Math.exp(-e*16)),i.air+=((t.au?0:1)-i.air)*(1-Math.exp(-e*10));let g=1.25+1.35*y+1.1*x,b=i.ph=(i.ph+e*m/g)%1,S=.62-.22*y-.06*x;t.au&&i.pau===!1&&(i.hv-=Wn(-(i.pvy||0)*.16,.3,2.2)),i.pau=t.au,i.pvy=t.vy,i.hv+=(-i.hy*170-i.hv*17)*e,i.hy=Wn(i.hy+i.hv*e,-.3,.08);let _=m>.4?Math.atan2(u,f):0,T=0;Math.abs(_)>1.75&&(_-=Math.sign(_)*sr,T=1),i.ty+=(_*.62*v-i.ty)*(1-Math.exp(-e*9));let E=(u-i.lx)/Math.max(e,.004),d=(f-i.lz)/Math.max(e,.004);i.lx=u,i.lz=f,i.px=(i.px||0)+(Wn(E*.012,-.2,.2)-(i.px||0))*(1-Math.exp(-e*7)),i.pz=(i.pz||0)+(Wn(d*.012,-.22,.22)-(i.pz||0))*(1-Math.exp(-e*7));let w=b*Al*2,z=-rr(w)*(.018+.022*y)*v,p=Qe((i.rt+=e)*1.7)*.004,P=.05+.1*y*(f>0?1:-.4)+.2*x+i.pz,R=.045+.03*i.vise+.02*v,M=de.hips[1]-R+z*1+i.hy+p-.07*i.air*0-.05*x,I=Qe(b*Al)*.045*v,O=Ce(je(i.ty),De(P*.45),Dn(-u*.012-i.px+I*.5)),C=[u*.004,M,-.01+P*.02];ti(0,O,C,de.hips);let D=Wn(t.pitch,-1.2,1.2),U=Qe(b*Al)*(.07+.09*y+.07*x)*v*(T?-1:1)*(1-i.vise*.7),F=t.heros?0:-.42*(1-x)+.05,G=Ce(je(i.ty*.45+U*.4+F*.4),De(P*.75-D*.22),Dn(-u*.008-i.px*.6)),K=tn(C,bn(O,Oe(de.spine,de.hips)));ti(1,G,K,de.spine);let V=Ce(je(U*.7+F),De(P*(1-.3*i.vise)-D*.48),Dn(-i.px*.4-I*.4)),B=tn(K,bn(G,Oe(de.chest,de.spine)));ti(2,V,B,de.chest);let H=tn(B,bn(V,Oe(de.head,de.chest))),j=Ce(je(U*.1),De(-D*.85+.04+x*.02),Dn((t.vise?-.12:0)*i.vise));ti(3,j,H,de.head),ti(17,Ce(V,De(Wn(.12+m*.055+(i.air>.3?.35:0),0,.8)+Qe(i.rt*7+1)*.03*(1+m*.3))),tn(B,bn(V,[0,.1,-.16])),[0,1.3,-.16]);let Y=m>.05?u/m:0,ct=m>.05?f/m:1,at=g*S,_t=(.1+.16*y+.1*x)*v;for(let rt of[1,-1]){let N=rt>0?de.HA:ir(de.HA),A=tn(C,bn(O,Oe(N,de.hips))),X=(b+(rt>0?0:.5))%1,ot,st=0,bt=0;if(X<S){let St=X/S;ot=.5-St,bt=St>.62?(St-.62)/.38*(.55+.35*y):St<.16?-(1-St/.16)*.22*(T?-1:1):0,st=St>.62?(St-.62)/.38*.05:0}else{let St=(X-S)/(1-S);ot=-.5+d_(St),st=Qe(St*sr)**.85*_t+(1-St)*.05,bt=(1-St)*(.9*y+.55)*.9-Qe(St*sr)*.1-(St>.8?(St-.8)*1.1:0)}let At=.115+.02*i.vise,et=i.ty*.55,Q=rt*At*rr(et)*(1-.35*x)+Y*ot*at*v,vt=-rt*At*Qe(et)+ct*ot*at*v+(1-v)*rt*-.13*-1*(t.heros?.7:1)-.02;v<1&&(st*=v);let Ct=st+de.CH[1];if(i.air>.02){let St=i.air,Zt=rt*.13,yt=rt>0?.16+Wn(f*.02,-.1,.16):-.14,ae=de.CH[1]+(rt>0?.34:.16)+Wn((t.vy||0)*.012,-.1,.1);Q+=(Zt-Q)*St,vt+=(yt-vt)*St,Ct+=(ae-Ct)*St,bt+=((rt>0?.25:.7)-bt)*St}if(t.sol&&i.air<.5){let St=Q*a+vt*o,Zt=-Q*o+vt*a;Ct+=Wn(t.sol(St,Zt),-.32,.4)*(1-i.air)}t.monture&&(Q=rt*.27,vt=-.12,Ct=.42,bt=.35);let[k,it,dt]=am(A,[Q,Ct,vt],x_,v_,[rt*.16+Qe(et)*.4+Y*.1,0,1]),Mt=rt>0?de.GE:ir(de.GE),Rt=rt>0?de.CH:ir(de.CH);ti(rt>0?13:10,Tl(Oe(Mt,N),[0,0,1],Oe(k,A),dt),A,N),ti(rt>0?14:11,Tl(Oe(Rt,Mt),[0,0,1],Oe(it,k),dt),k,Mt),ti(rt>0?15:12,Ce(je(et+rt*.1),De(bt)),it,Rt)}let Tt=Math.max(0,1-t.tir/.13),pt=Tt*Tt*(t.gros?1.8:1),zt=i.vise,Ht=t.surch?1:0;i.eq=(i.eq||0)+(Ht-(i.eq||0))*(1-Math.exp(-e*8));let mt=Ce(De(-D)),Bt=[Qe(w)*.006*v,z*.5+p*.5,0],wt=t.arme==="gatling",Yt=sm([-.155,wt?1.12:1.255,.27],[-.105,wt?1.24:1.385,.25],zt);Yt=tn(Yt,Bt);let Dt=Ce(mt,De(pt*-.05),je(-0*(1-zt)),Dn((1-zt)*.06-i.px)),jt=[-.12,1.38,0],Et=tn(tn(jt,[0,M-de.hips[1]+R*.6,P*.22]),bn(mt,tn(Oe(Yt,jt),[0,0,-pt*.05])));if(x>.01){let rt=Ce(V,je(1),De(.42),Dn(-.25)),N=tn(B,bn(V,[-.17+Qe(b*Al)*.04,.02+Qe(w)*.02,.3]));Dt=__(Dt,rt,x),Et=sm(Et,N,x)}i.eq>.01&&(Dt=Ce(Dt,De(.35*i.eq),Dn(.5*i.eq)),Et=tn(Et,[0,-.05*i.eq,-.02*i.eq]));let Jt=tn(Et,bn(Dt,om[t.arme]||om.carabine)),Qt=Ce(Dt,De(-sr/2+.15),je(0)),ue=t.arme==="gatling"?Ce(Dt,Dn(-1.15),De(-.4)):Ce(Dt,Dn(-1.25),De(-.25)),W=[-.75,-.9,-.35],lt=[.8,-.75,.05];t.monture&&(Et=[-.33,.78,.52],Jt=[.33,.78,.52],Dt=Ce(De(.2)),Qt=Ce(De(-1.35)),ue=Ce(De(-1.35))),t.geste&&t.geste(i,{Rg:Dt,Pg:Et,prG:Jt,RhR:Qt,RhL:ue,Pc:B,Rc:V},An);let gt=t.mains?t.mains({Pc:B,Rc:V,Pg:Et,Rg:Dt,pha:b,bouge:v,a:i,M:Ce,RX:De,RY:je,RZ:Dn,add:tn,app:bn,tors:U}):null;gt&&({Pg:Et,Rg:Dt,prG:Jt,RhR:Qt,RhL:ue}={Pg:Et,Rg:Dt,prG:Jt,RhR:Qt,RhL:ue,...gt}),ti(16,Dt,Et,[0,0,0]);for(let rt of[-1,1]){let N=rt>0?ue:Qt,A=rt>0?Jt:Et,X=rt>0?de.PO:ir(de.PO),ot=rt>0?de.pr:ir(de.pr),st=rt>0?de.EP:ir(de.EP),bt=rt>0?de.CO:ir(de.CO),At=Oe(A,bn(N,Oe(ot,X))),et=tn(B,bn(V,Oe(st,de.chest))),[Q,vt,Ct]=am(et,At,m_,g_,rt>0?lt:W),k=ar(Ct,-1);ti(rt>0?7:4,Tl(Oe(bt,st),[0,0,1],Oe(Q,et),k),et,st),ti(rt>0?8:5,Tl(Oe(X,bt),[0,0,1],Oe(vt,Q),k),Q,bt),ti(rt>0?9:6,N,vt,X)}let ht=je(t.yaw),tt=[t.x,t.y,t.z];if(t.mort>=0){let rt=t.mort,N=Wn(rt/.62,0,1),A=N<1?N*N*(1.6-.6*N):1,X=rt>.62?Math.max(0,Qe((rt-.62)*14))*Math.exp(-(rt-.62)*9)*.06:0,ot=Math.hypot(t.mdx,t.mdz)||1,st=[t.mdz/ot,0,-t.mdx/ot],bt=(A-X)*(sr/2-.06),At=rr(bt),et=Qe(bt),Q=1-At,[vt,Ct,k]=st,it=[At+vt*vt*Q,vt*Ct*Q-k*et,vt*k*Q+Ct*et,Ct*vt*Q+k*et,At+Ct*Ct*Q,Ct*k*Q-vt*et,k*vt*Q-Ct*et,k*Ct*Q+vt*et,At+k*k*Q];for(let[dt,Mt,Rt]of[[10,.5,9],[13,-.4,8],[11,.7,7],[14,.5,8],[4,.9,9],[7,-1.1,8],[5,.6,7],[8,.5,9],[3,.3,10]])An[dt].r=Ce(An[dt].r,De(Mt*A*(.7+.3*Qe(rt*Rt))*Math.exp(-Math.max(0,rt-.7)*.5)),Dn(Mt*.5*A));y_(),ht=Cl(it,ht),tt=[t.x+t.mdx/ot*A*.25,t.y+.1*A+Qe(N*sr)*.12,t.z+t.mdz/ot*A*.25]}b_(n,s,ht,tt,r),i.canon=null;let xt=An[16],ft=bn(ht,tn(xt.p,bn(xt.r,[0,.045,t.bout||.6])));i.bx=tt[0]+ft[0]*r,i.by=tt[1]+ft[1]*r,i.bz=tt[2]+ft[2]*r,i.pieds=[An[15].p,An[12].p]}function y_(){for(let[i,t]of[[13,14],[14,15],[10,11],[11,12],[7,8],[8,9],[4,5],[5,6]])An[t].p=tn(An[i].p,bn(An[i].r,Oe(An[t].b,An[i].b)))}function __(i,t,e){let n=i.map((o,c)=>o+(t[c]-o)*e),s=Zr([n[0],n[3],n[6]]),r=[n[1],n[4],n[7]];r=Zr(Oe(r,ar(s,Wu(s,r))));let a=cm(s,r);return[s[0],r[0],a[0],s[1],r[1],a[1],s[2],r[2],a[2]]}var M_=Z,Ja=Math.PI,cr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Tn=[[.3,.86,1],[1,.2,.1]],um=[[.1,.4,.42],[.46,.085,.06]],Bi=[[.25,.85,1],[1,.16,.08]],qn=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]],Gi=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Ll=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],pm=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],hn=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],fm=(i,t)=>{let e=Gi(i),n=hn(t,e.map(r=>r*Ll(t,e)));n=Gi(n);let s=pm(e,n);return[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]]},S_=i=>[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]],Il=(i,t,e,n)=>Ce(fm(e,n),S_(fm(i,t))),dm=(i,t,e,n,s)=>{let r=hn(t,i),a=Math.hypot(...r);if(a>(e+n)*.999){let u=(e+n)*.999/a;t=i.map((f,m)=>f+r[m]*u),a*=u}a=Math.max(a,Math.abs(e-n)+.02);let o=Gi(r),c=Ke((e*e+a*a-n*n)/(2*e*a),-1,1),l=e*Math.sqrt(1-c*c),h=Gi(hn(s,o.map(u=>u*Ll(s,o))));return[i.map((u,f)=>u+o[f]*e*c+h[f]*l),t,h]},Xn={H:[.95,3.65,1.15],K:[2.2,4.75,1.95],F:[2.45,0,2.45]},ns={H:[5.2,-1.6,8.6],K:[11.4,3.4,9.6],F:[12.4,-17.5,8.6]};function mm(i,t,e,n){let s=i.cam,r={cy:0,cp:0,dist:3,fov:62,sec:0,kick:0,ky:0,px:0,py:0,pz:0,foc:new M_,mode:"jeu",mortT:0},a=null,o=[],c=-1,l=[],h=[],u=[];i.hauteur=(p,P)=>n.sol_(p,P);let f=new Yi,m=new Ae,v=new Ai,y=(p,P,R,M)=>(v.center.set(p,P,R),v.radius=M,f.intersectsSphere(v)),x={},g=(p,P,R,M,I=1,O=40,C=1)=>{let D=P-s.position.x,U=R-s.position.y,F=M-s.position.z,G=Math.hypot(D,U,F);if(G>O*5)return;let K=performance.now(),V=x[p]||0;if(p.startsWith("tir_")&&K-V<(G<3?25:60)&&!r.essai)return;x[p]=K;let B=I/(1+(G/O)**1.6*3),H=s.matrixWorld.elements,j=Ke((D*H[0]+F*H[2])/Math.max(4,G),-1,1)*.8;B>.012&&e.play3(p,B,j,C,G>O*1.4?2600:0)};r.son=g;let b=(p,P,R,M,I)=>{let O=qn(R,I),C=i.osT,D=p+P*12;C[D]=R[0],C[D+1]=R[1],C[D+2]=R[2],C[D+3]=M[0]-O[0],C[D+4]=R[3],C[D+5]=R[4],C[D+6]=R[5],C[D+7]=M[1]-O[1],C[D+8]=R[6],C[D+9]=R[7],C[D+10]=R[8],C[D+11]=M[2]-O[2]};r.debut=(p,P)=>{a=p,c=P,o=p.E.map(()=>({a:Pl(),pas:0,mort:null,fond:0,ecl:0})),l=p.eng.L.map(()=>({f:null,ech:0})),t.vide(),h.length=0,p.E.forEach(R=>h.push([R.x,R.y,R.z,R.x,R.y,R.z])),r.epos=p.eng.L.map(R=>[R.x,R.y,R.z,R.yaw,R.pitch,R.roll,R.x,R.y,R.z,R.yaw,R.pitch,R.roll]),r.cpos=[0,0,0,0,0,0],r.mortT=0},r.avant=()=>{a.E.forEach((p,P)=>{let R=h[P];R[0]=R[3],R[1]=R[4],R[2]=R[5]}),a.eng.L.forEach((p,P)=>{let R=r.epos[P];for(let M=0;M<6;M++)R[M]=R[M+6]}),r.cpos[0]=r.cpos[3],r.cpos[1]=r.cpos[4],r.cpos[2]=r.cpos[5]},r.apres=()=>{a.E.forEach((R,M)=>{let I=h[M];Math.hypot(R.x-I[3],R.y-I[4],R.z-I[5])>6&&(I[0]=R.x,I[1]=R.y,I[2]=R.z),I[3]=R.x,I[4]=R.y,I[5]=R.z}),a.eng.L.forEach((R,M)=>{let I=r.epos[M];Math.hypot(R.x-I[6],R.z-I[8])>8&&(I[0]=R.x,I[1]=R.y,I[2]=R.z,I[3]=R.yaw),I[6]=R.x,I[7]=R.y,I[8]=R.z,I[9]=I[3]+ws(I[3],R.yaw),I[10]=R.pitch,I[11]=R.roll,I[3]=I[3]});let p=a.col,P=r.cpos;(Math.abs(p.x-P[3])>20||Math.abs(p.y-P[4])>50)&&(P[0]=p.x,P[1]=p.y,P[2]=p.z),P[3]=p.x,P[4]=p.y,P[5]=p.z},r.secousse=(p,P,R,M,I=30)=>{let O=p;if(P!==void 0){let C=Math.hypot(P-s.position.x,R-s.position.y,M-s.position.z);O*=Ke(1-C/I,0,1)**1.5}r.sec=Math.min(1.4,r.sec+O)},r.evenement=p=>{let P=a,R=P.E[c];switch(p.k){case"tir":{let M=P.E[p.e],I=Tn[M.camp],O=Gi([p.tx-p.x,p.ty-p.y,p.tz-p.z]),C=p.x,D=p.y,U=p.z;if(p.eng===void 0&&p.col===void 0&&o[p.e].a.bx!==void 0&&!M.dans){let G=o[p.e].a;Math.hypot(G.bx-p.x,G.bz-p.z)<2.5&&(C=G.bx,D=G.by,U=G.bz)}let F=Ln[p.arme].gros;t.eclat(C,D,U,...O,I,F?3:p.arme==="precision"?1.6:1),(Math.random()<.5||F)&&t.lampe(C,D,U,I,F?9:3.2,F?13:6.5,.07),p.e===c&&!M.dans&&(r.kick=Math.min(1,r.kick+({precision:1,eclat:.9,carabine:.28,gatling:.18,arc:.15}[p.arme]||.2)),r.sec=Math.min(1,r.sec+(p.arme==="precision"||p.arme==="eclat"?.12:.025))),g("tir_"+p.arme,C,D,U,p.e===c?.85:.8,F?60:p.arme==="precision"?55:34);break}case"impact":{let M=Tn[p.camp];if(p.gros)break;t.impact(p.x,p.y,p.z,p.nx,p.ny,p.nz,p.m,M),p.m!=="corps"&&p.m!=="machine"&&(Math.random()<.6&&t.marque(p.x,p.y,p.z,p.nx,p.ny,p.nz,.13,1.6),Math.random()<.45&&g(p.m==="metal"?"imp_metal":"imp_sable",p.x,p.y,p.z,.5,12));break}case"touche":p.e>=0&&o[p.e]&&(o[p.e].ecl=1),p.eng&&l[p.v]&&(l[p.v].ecl=1);break;case"expl":{let M=p.gros||p.r>7;if(p.arme==="heros0"){t.lampe(p.x,p.y+.5,p.z,Tn[0],16,14,.3),t.lum({k:6,x:p.x,y:p.y+.2,z:p.z,s:.5,gs:16,l:.3,c:Tn[0],i:2});for(let O=0;O<18;O++)t.lum({k:2,x:p.x,y:p.y+.3,z:p.z,vx:(Math.random()-.5)*16,vy:Math.random()*11,vz:(Math.random()-.5)*16,g:14,l:.6,s:.05,c:Tn[0],i:8})}else t.explosion(p.x,p.y,p.z,p.r,{gros:M});let I=n.sol_(p.x,p.z);p.y-I<1.6&&(n.pente(p.x,p.z),t.marque(p.x,I,p.z,n.nx,n.ny,n.nz,p.r*.55,1)),g(M?"expl_gros":p.arme==="canon"||p.arme==="tourelle"?"expl_moy":"expl",p.x,p.y,p.z,1,M?90:55,.9+Math.random()*.2),r.secousse(M?1.1:.7,p.x,p.y,p.z,M?60:30);break}case"mort":{let M=o[p.e];M.mort={t:0,dx:p.dx||.01,dz:p.dz||.01,souf:p.souf};let I=P.E[p.e];if(g(I.camp?"mort_m":"mort_h",p.x,p.y+1,p.z,.8,26),I.camp){for(let O=0;O<14*i.q.p;O++)t.lum({k:2,x:p.x,y:p.y+1.2,z:p.z,vx:(Math.random()-.5)*9,vy:Math.random()*7,vz:(Math.random()-.5)*9,g:16,l:.7,s:.03,c:[1,.6,.25],i:9});t.vol({x:p.x,y:p.y+1.2,z:p.z,vy:1,s:.3,gs:.8,l:1.3,f0:24,f1:52,c:[.12,.11,.11],h:0,al:.8})}break}case"nait":{let M=P.E[p.e],I=o[p.e];I.mort=null,I.fond=1,I.a=Pl();let O=h[p.e];O[0]=O[3]=M.x,O[1]=O[4]=M.y,O[2]=O[5]=M.z;break}case"saut":g("saut",...S(p.e),.4,9);break;case"chute":g("pose",...S(p.e),Ke(p.v/14,.2,1)*.6,12);{let M=P.E[p.e];for(let I=0;I<3;I++)t.poussiere(M.x,M.y,M.z,1);p.e===c&&r.secousse(Ke(p.v/40,0,.5))}break;case"lance":g("lance",...S(p.e),.5,10);break;case"rebond":g("rebond",p.x,p.y,p.z,.4,10);break;case"cap":{let M=S(p.e);if(p.c==="roquette"&&g("roquette",...M,.9,40),p.c==="bouclier"&&g("bouclier",...M,.8,20),p.c==="balise"&&(g("balise",...M,.7,30),t.lum({k:6,x:M[0],y:M[1]+.2,z:M[2],s:1,gs:42,l:1,c:Tn[P.E[p.e].camp],i:1.4})),p.c==="propulseur"){g("propulseur",...M,.8,24);for(let I=0;I<8;I++)t.poussiere(M[0],M[1],M[2],2.2);t.lampe(M[0],M[1]+.8,M[2],[1,.6,.25],8,8,.4)}break}case"bouc":t.lum({x:p.x,y:p.y,z:p.z,s:.5,l:.15,c:Tn[P.E[p.e].camp],i:4}),g("bouc_t",p.x,p.y,p.z,.4,14);break;case"boucFin":g("bouc_fin",...S(p.e),.5,14);break;case"devie":t.lum({k:3,x:p.x,y:p.y,z:p.z,s:.6,l:.09,c:Tn[0],i:8}),g("devie",p.x,p.y,p.z,.6,18);break;case"melee":g("lame",...S(p.e),.7,18,.92+p.n*.08),o[p.e].coup={n:p.n,t:0};break;case"coupOk":g("lame_t",p.x,p.y,p.z,.9,22),t.lum({k:3,x:p.x,y:p.y,z:p.z,s:1.1,l:.1,c:Tn[0],i:8}),r.secousse(.3,p.x,p.y,p.z,12);break;case"hcap":{let M=S(p.e);p.camp?(g("pulsion",...M,1,40),t.lum({k:6,x:M[0],y:M[1]+.3,z:M[2],s:10,gs:-28,l:.33,c:[1,.1,.3],i:3}),t.lampe(M[0],M[1]+1,M[2],[1,.1,.3],22,16,.4)):(g("ruee",...M,1,30),o[p.e].ruee=.4);break}case"saute":t.lum({x:p.x,y:p.y,z:p.z,s:2.6,l:.3,c:[1,.1,.3],i:5}),g("pulsion",p.x,p.y,p.z,.5,24,1.5);break;case"hgren":p.camp||g("lame",...S(p.e),.9,24,.7);break;case"heros":{let M=S(p.e),I=P.E[p.e];g("heros",...M,1,90),t.lampe(M[0],M[1]+1.5,M[2],Bi[I.camp],40,22,.8),t.lum({k:5,x:M[0],y:M[1]+14,z:M[2],vx:0,s:1.6,l:.9,c:Bi[I.camp],i:3}),t.lum({k:6,x:M[0],y:M[1]+.2,z:M[2],s:1,gs:22,l:.5,c:Bi[I.camp],i:3}),o[p.e].a=Pl(),r.secousse(.5,...M,25);break}case"roq":g("roquette",p.x,p.y,p.z,.8,45);break;case"monte":g("monte",...S(p.e),.7,16);break;case"surch":g(p.main?"frais":"surch",...S(p.e),p.e===c?.7:.2,8);break;case"pasGeant":t.explosion(p.x,p.y-.4,p.z,.01);for(let M=0;M<16*i.q.p;M++){let I=M/16*6.28+Math.random(),O=5+Math.random()*6;t.vol({x:p.x+Math.cos(I)*1.6,y:p.y+.3,z:p.z+Math.sin(I)*1.6,vx:Math.cos(I)*O,vz:Math.sin(I)*O,vy:.6+Math.random()*1.6,fr:1.9,s:1,gs:1.5,l:2+Math.random()*1.2,f0:24,f1:52,c:[.7,.47,.31],h:0,al:.8})}g("pas_geant",p.x,p.y,p.z,1.1,120,.95+Math.random()*.1),r.secousse(1,p.x,p.y,p.z,70);break;case"colosse":g("corne",s.position.x+20,10,s.position.z,1,300);break}};let S=p=>{let P=h[p];return[P[3],P[4],P[5]]},_=p=>(P,R)=>{let M=n.sol_(p.x+P,p.z+R)-p.y;return Math.abs(M)<.5?M:0},T={mains:p=>{let{M:P,RX:R,RY:M,RZ:I,Pc:O,Rc:C,a:D,app:U,add:F}=p,G=p.co,K=p.bloc,V,B,H=P(C,M(-.95),R(.35));if(V=H,B=[-.1,-.02,.36],K>0&&(V=P(C,M(-1.45),R(-.25+Math.sin(D.rt*22)*.5),I(D.rt*14)),B=[0,.1,.5]),G){let Y=Math.min(1,G.t/.34),ct=Y<.3?-Y/.3*.5:-.5+(Y-.3)/.7*2.6,at=Math.min(1,(1-Y)*4),_t=G.n===0?P(C,M(-1.5+ct*1.25),I(.25),R(.05)):G.n===1?P(C,M(1.5-ct*1.25),I(-.3),R(-.05)):P(C,R(-1.5+ct*1.35),M(-.2));V=G.k=E(H,_t,at),B=[B[0]*(1-at),.05*at,.36+.16*at]}let j=F(O,U(C,B));return{Rg:V,Pg:j,prG:F(j,U(V,[0,0,.36])),RhR:P(V,R(-Ja/2+.3),I(.3)),RhL:P(V,I(-1.3))}}},E=(p,P,R)=>{let M=p.map((D,U)=>D+(P[U]-D)*R),I=Gi([M[0],M[3],M[6]]),O=[M[1],M[4],M[7]];O=Gi(hn(O,I.map(D=>D*Ll(I,O))));let C=pm(I,O);return[I[0],O[0],C[0],I[1],O[1],C[1],I[2],O[2],C[2]]},d={mains:p=>{let{M:P,RX:R,RY:M,RZ:I,Pc:O,Rc:C,a:D,app:U,add:F}=p,G=Math.sin(D.rt*1.8)*.03,K=p.tir2,V=F(O,U(C,[-.3+K*.12,.02+G+K*.14,.3+K*.2])),B=F(O,U(C,[.32-K*.12,.05-G+K*.12,.28+K*.22]));return{Rg:C,Pg:V,prG:B,RhR:P(C,R(-1.2-K*.4),I(-.3)),RhL:P(C,R(-1.2-K*.4),I(.3))}}};r.dessine=(p,P,R,M)=>{a.points.forEach((C,D)=>{let U=C.camp<0?[.9,.82,.7]:Bi[C.camp];i.U.uPt.value[D].set(C.x,C.z,C.r,1.1),i.U.uPc.value[D].set(...U)});let I=a,O=s.position;m.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.setFromProjectionMatrix(m),i.debut();for(let C of I.E){let D=o[C.id],U=h[C.id],F=U[0]+(U[3]-U[0])*P,G=U[1]+(U[4]-U[1])*P,K=U[2]+(U[5]-U[2])*P;if(C.vx_=F,C.vy_=G,C.vz_=K,D.mort&&(D.mort.t+=p),C.dans&&C.dans.type!=="moto"||C.pv<=0&&!D.mort||D.mort&&D.mort.t>2.6)continue;D.fond=Math.max(0,D.fond-p*1.6),D.ecl=Math.max(0,D.ecl-p*7);let V=Math.hypot(F-O.x,G+1-O.y,K-O.z),B=C.id===c;if(B&&r.dist<.55&&!D.mort)continue;if(!y(F,G+1,K,2.2)){D.a.bx=void 0;continue}let H=C.herosP&&(C.heros||D.mort),j=(C.camp?"m_":"h_")+(H?C.camp?"kharr":"solenn":C.cls),Y=V<[18,10,8,6,4][i.l]?0:1,ct=D.mort?Ke((D.mort.t-1.25)/1.1,0,1):D.fond,at=i.objet(j+"_"+Y+(ct>0?"F":""));if(at<0)continue;let _t=C.dans?{x:r.epos[C.dans.id][0]+(r.epos[C.dans.id][6]-r.epos[C.dans.id][0])*P}:null,Tt={x:F,y:G,z:K,vx:C.vx,vz:C.vz,vy:C.vy,yaw:B&&M&&!D.mort?M.yaw:C.yaw,pitch:B&&M?M.pitch:C.pitch,au:C.au,vise:C.vise>.5,sprint:C.sprint,tir:I.t-C.tir_,arme:C.arme,mort:D.mort?D.mort.t:-1,mdx:D.mort?.dx,mdz:D.mort?.dz,surch:C.surch>0,heros:C.heros,sol:V<26?_(C):null,gros:C.arme==="eclat"||C.arme==="precision",bout:{carabine:.62,gatling:.64,eclat:.5,precision:.9}[C.arme]};if(C.dans&&C.dans.type==="moto"){let mt=C.dans,Bt=r.epos[mt.id],wt=jt=>Bt[jt]+(Bt[jt+6]-Bt[jt])*P,Yt=Ce(je(wt(3)),De(-wt(4)),Dn(-wt(5))),Dt=qn(Yt,[0,-.06,-.36]);Tt={...Tt,x:wt(0)+Dt[0],y:wt(1)+Dt[1],z:wt(2)+Dt[2],vx:0,vz:0,yaw:wt(3),pitch:-.1,monture:1,au:!0,vise:!1,sprint:!1,sol:null,tir:9,surch:!1}}D.coup&&(D.coup.t+=p,D.coup.t>.36&&(D.coup=null)),C.heros&&C.camp===0?Tt.mains=mt=>T.mains({...mt,co:D.coup,bloc:C.bloc?1:0}):C.heros&&(Tt.mains=mt=>d.mains({...mt,tir2:Ke(1-Tt.tir/.4,0,1)}));let pt=C.herosP&&H?C.camp?1.2:1.1:1;hm(D.a,Tt,p,i.osT,at,pt),!C.heros&&D.a.bx!==void 0&&(D.vu=R);let zt=D.mort?Ke((D.mort.t-1.25)/1.1,0,1):D.fond;i.habille(at,{x:F,y:G+1,z:K},{fond:zt,eclat:D.ecl*.55,lueur:C.heros?.9:.5,ech:1.3,col:Bi[C.camp]}),D.mort&&D.mort.t>1.3&&D.mort.t<2.1&&Math.random()<.5*i.q.p&&t.lum({x:F+(Math.random()-.5)*1.4,y:G+.2+Math.random()*.4,z:K+(Math.random()-.5)*1.4,vy:1.4+Math.random(),l:.7,s:.06,c:Bi[C.camp],i:5});let Ht=Math.floor(D.a.ph*2);if(Ht!==D.pas&&C.au&&!C.dans&&!D.mort&&Math.hypot(C.vx,C.vz)>1.5){D.pas=Ht;let mt=C.y-n.sol_(C.x,C.z)>.25;V<34&&(mt||t.poussiere(F-C.vx*.04,G,K-C.vz*.04,C.sprint?1.25:.8,C.vx*.12,C.vz*.12),g((mt?"pas_m":"pas_s")+(1+(Math.random()*3|0)),F,G,K,(C.sprint?.42:.26)*(B?.8:1),7))}if(C.heros){let mt=Bi[C.camp],Bt=D.a;C.camp===0?(t.halo(F,G+1.2,K,1.6,mt,.22),(D.coup||C.ruee>0)&&t.lum({x:Bt.bx,y:Bt.by,z:Bt.bz,s:.35,l:.16,c:mt,i:4})):(t.halo(F,G+1.6,K,2,mt,.3),Math.random()<.3&&t.lum({x:F+(Math.random()-.5),y:G+Math.random()*1.8,z:K+(Math.random()-.5),vy:1.2,l:.6,s:.05,c:mt,i:6}))}if(C.bouc>0){let mt=Tn[C.camp],Bt=Math.min(1,C.boucPv/260),wt=Math.sin(Tt.yaw),Yt=Math.cos(Tt.yaw),Dt=.1+.13*Bt;for(let jt=-3;jt<=3;jt++){let Et=1.05-jt*jt*.035;t.trait(F+wt*Et+Yt*jt*.27,G+1.05,K+Yt*Et-wt*jt*.27,0,1,0,1.02-Math.abs(jt)*.09,.19,mt,Dt+Math.sin(R*7+jt*1.3)*.03,5)}t.trait(F+wt*1.05,G+.12,K+Yt*1.05,Yt,0,-wt,.8,.05,mt,.8*Bt),t.trait(F+wt*1.05,G+2,K+Yt*1.05,Yt,0,-wt,.75,.05,mt,.8*Bt)}if(C.cls==="eclaireur"&&I.t-(C.prop||-9)<.5)for(let mt of[-1,1])t.lum({x:F-Math.sin(C.yaw)*.28+Math.cos(C.yaw)*mt*.12,y:G+1.1,z:K-Math.cos(C.yaw)*.28-Math.sin(C.yaw)*mt*.12,vy:-6,l:.16,s:.22,c:[1,.55,.2],i:5});I.t-(C.porte||-9)<.2&&Math.random()<.4&&t.lum({x:F,y:G,z:K,vy:-2,l:.5,s:.1,c:Bi[0],i:4})}I.eng.L.forEach((C,D)=>w(C,D,p,P,R)),z(p,P,R);for(let C of I.tirs){let D=Tn[C.camp],U=C.A.gros,F=U?1.5:Math.min(1.7,C.v*.007)*(C.arme==="eclat"?.5:1),G=C.v/60*(1-P),K=Math.max(0,F*.6-C.d);C.d<.4||(t.trait(C.x-C.dx*(G+F-K),C.y-C.dy*(G+F-K),C.z-C.dz*(G+F-K),C.dx,C.dy,C.dz,F,U?.2:C.arme==="eclat"?.045:C.arme==="gatling"?.06:.075,D,U?6:4.6),U&&t.halo(C.x-C.dx*G,C.y-C.dy*G,C.z-C.dz*G,1.3,D,.8))}for(let C of I.gren)if(C.roq)if(t.halo(C.x,C.y,C.z,C.lame?1.4:.8,C.lame?Tn[0]:[1,.6,.25],2.4),C.lame){let D=Math.hypot(C.vx,C.vz);t.trait(C.x,C.y,C.z,-C.vz/D,0,C.vx/D,1.3,.16,Tn[0],5)}else Math.random()<.8&&t.vol({x:C.x,y:C.y,z:C.z,vx:(Math.random()-.5)*.6,vy:.3,vz:(Math.random()-.5)*.6,s:.16,gs:.6,l:.9,f0:20,f1:50,c:[.55,.5,.47],h:.25,al:.7});else{let D=.6+.4*Math.sin(R*(C.t<.7?50:22));t.halo(C.x,C.y,C.z,.42,C.camp?Tn[1]:Tn[0],1.6*D),t.halo(C.x,C.y,C.z,.1,[1,1,1],3)}};function w(p,P,R,M,I){let O=r.epos[P],C=Y=>O[Y]+(O[Y+6]-O[Y])*M,D=C(0),U=C(1),F=C(2),G=l[P];if(p.X=D,p.Y=U,p.Z=F,p.pv<=0){G.f=null,a.t-p.mort<14&&Math.random()<.12*i.q.p&&t.vol({x:p.x,y:n.sol_(p.x,p.z)+.5,z:p.z,vy:1.7,vx:.5,s:.8,gs:.7,l:2.6,f0:16,f1:54,c:[.1,.09,.09],h:.8,al:.8,fr:.1});return}let K=p.type==="marcheur"?6:4;if(!y(D,U+2,F,K))return;let V=i.objet(p.type);if(V<0)return;G.ecl=Math.max(0,(G.ecl||0)-R*7);let B=Bi[p.camp],H=Math.sin(C(3)),j=Math.cos(C(3));if(p.type==="marcheur"){let Y=Ce(je(C(3)),De(-(p.incl||0))),ct=(wt,Yt)=>n.sol_(wt,Yt),at=[D,U+Math.sin(I*1.3+P)*.03,F],_t=Math.hypot(p.vx,p.vz),Tt=(wt,Yt)=>{let Dt=[1,-1,1,-1][wt],jt=[1,1,-1,-1][wt],Et=D+j*Dt*Xn.F[0]+H*jt*Xn.F[2]+p.vx*Yt,Jt=F-H*Dt*Xn.F[0]+j*jt*Xn.F[2]+p.vz*Yt;return[Et,ct(Et,Jt),Jt]};G.f||(G.f=[0,1,2,3].map(wt=>({p:Tt(wt,0),a:null,t:1})));let pt=wt=>G.f[wt].t>=1;G.f.forEach((wt,Yt)=>{if(wt.t<1){wt.t=Math.min(1,wt.t+R/Ke(.42-_t*.035,.24,.42));let Dt=Tt(Yt,.2),jt=wt.t,Et=jt*jt*(3-2*jt);if(wt.p=wt.a.map((Jt,Qt)=>Jt+(Dt[Qt]-Jt)*Et),wt.p[1]+=Math.sin(jt*Ja)*.95,wt.t>=1){wt.p=Dt,g("pas_engin",...Dt,.7,30,.95+Math.random()*.1),r.secousse(.16,...Dt,16);for(let Jt=0;Jt<4;Jt++)t.poussiere(Dt[0],Dt[1],Dt[2],2.6)}}else{let Dt=Tt(Yt,.16),jt=Math.hypot(Dt[0]-wt.p[0],Dt[2]-wt.p[2]),Et=Yt===0||Yt===3?[1,2]:[0,3];jt>(_t>.5?.95:.55)&&Et.every(pt)&&(wt.t=0,wt.a=wt.p.slice())}}),G.bob=cr(G.bob||0,G.f.reduce((wt,Yt)=>wt+(Yt.t<1?.06:0),0),8,R),at[1]+=G.bob,b(V,0,Y,at,[0,0,0]);let zt=Ce(je(p.tete)),Ht=Ce(zt,De(-p.teteP)),mt=Ke(1-(a.t-(p.tir_||-9))/.18,0,1),Bt=qn(Y,[0,4.35,0]);b(V,1,Ht,[at[0]+Bt[0]-Math.sin(p.tete)*mt*.12,at[1]+Bt[1],at[2]+Bt[2]-Math.cos(p.tete)*mt*.12],[0,4.35,0]);for(let wt=0;wt<4;wt++){let Yt=[1,-1,1,-1][wt],Dt=[1,1,-1,-1][wt],jt=[Yt*Xn.H[0],Xn.H[1],Dt*Xn.H[2]],Et=[Yt*Xn.K[0],Xn.K[1],Dt*Xn.K[2]],Jt=[Yt*Xn.F[0],Xn.F[1],Dt*Xn.F[2]],Qt=qn(Y,jt).map((xt,ft)=>xt+at[ft]),ue=qn(Y,[Yt*.9,1.5,Dt*.8]),W=[Yt*.9,1.5,Dt*.8],[lt,gt,ht]=dm(Qt,G.f[wt].p,Math.hypot(...hn(Et,jt)),Math.hypot(...hn(Jt,Et)),ue),tt=(xt,ft)=>Gi(hn(ft,Gi(xt).map(rt=>rt*Ll(ft,Gi(xt)))));b(V,2+wt*3,Il(hn(Et,jt),W,hn(lt,Qt),ht),Qt,jt),b(V,3+wt*3,Il(hn(Jt,Et),W,hn(gt,lt),ht),lt,Et),b(V,4+wt*3,je(C(3)),gt,Jt)}p.occ!==null&&t.halo(D+Math.sin(p.tete)*2.1,U+4.95,F+Math.cos(p.tete)*2.1,.9,B,.5)}else{let Y=Ce(je(C(3)),De(-C(4)),Dn(-C(5))),ct=[D,U,F];b(V,0,Y,ct,[0,0,0]);let at=p.type==="moto"?Math.hypot(p.vx,p.vz)/27:p.vol?Ke(p.s/50,.3,1.3):0;if(p.occ!==null)for(let _t of[-1,1]){let Tt=qn(Y,p.type==="moto"?[_t*.43,.52,-1.25]:[_t*.82,.92,-2.95]).map((Ht,mt)=>Ht+ct[mt]),pt=qn(Y,[0,0,-1]),zt=(p.type==="moto"?.45:1.3)*(.35+at)*(.85+Math.random()*.3);t.trait(Tt[0]+pt[0]*zt,Tt[1]+pt[1]*zt,Tt[2]+pt[2]*zt,...pt,zt,p.type==="moto"?.11:.26,p.camp?[1,.35,.12]:[.3,.62,1],1.3+at*.9),t.halo(...Tt,p.type==="moto"?.32:.8,p.camp?[1,.35,.12]:[.3,.62,1],.7+at*.5)}p.type==="moto"&&p.occ!==null&&Math.random()<at*.8*i.q.p&&U-n.sol_(D,F)<2&&t.poussiere(D-H*1.2,n.sol_(D,F),F-j*1.2,2.4,p.vx*.2,p.vz*.2),p.type==="chasseur"&&p.vol&&U-n.sol_(D,F)<7&&Math.random()<.5&&t.poussiere(D,n.sol_(D,F),F,4)}i.habille(V,{x:D,y:U+1.5,z:F},{ech:.45,col:um[p.camp],eclat:G.ecl*.5,lueur:p.occ!==null?1.2:.25}),p.pv<p.pvM*.45&&Math.random()<.3*i.q.p&&t.vol({x:D,y:U+(p.type==="marcheur"?5:1),z:F,vx:p.vx*.3,vz:p.vz*.3,vy:1.4,s:.35,gs:.8,l:1.5,f0:20,f1:52,c:[.11,.1,.1],h:.3,al:.75})}function z(p,P,R){let M=a.col;if(M.etat!==1)return;let I=r.cpos,O=[0,1,2].map(V=>I[V]+(I[V+3]-I[V])*P),C=i.objet("colosse");if(C<0)return;let D=je(M.yaw),U=M.camp,F=U<0?[1,.62,.2]:Bi[U];b(C,0,D,O,[0,0,0]),[0,2,1,3].forEach((V,B)=>{let H=[-1,1,-1,1][B],j=[1,1,-1,-1][B],Y=M.pied(V),ct=[H*ns.H[0],ns.H[1],j*ns.H[2]],at=[H*ns.K[0],ns.K[1],j*ns.K[2]],_t=[H*ns.F[0],ns.F[1],j*ns.F[2]],Tt=[H*.8,1.6,j*.15],pt=qn(D,ct).map((Bt,wt)=>Bt+O[wt]),[zt,Ht,mt]=dm(pt,[Y.x,Y.y,Y.z],Math.hypot(...hn(at,ct)),Math.hypot(...hn(_t,at)),qn(D,Tt));b(C,1+B*3,Il(hn(at,ct),Tt,hn(zt,pt),mt),pt,ct),b(C,2+B*3,Il(hn(_t,at),Tt,hn(Ht,zt),mt),zt,at),b(C,3+B*3,Ce(D,De(Y.w>0&&Y.w<1?Math.sin(Y.w*Ja)*.22:0)),Ht,_t)});for(let V of[0,1]){let B=V?-1:1,H=[0,2.4,B*7.6],j=(M.vis||[])[V]??M.yaw+(V?Ja:0);r["tc"+V]=(r["tc"+V]??j)+ws(r["tc"+V]??j,j)*(1-Math.exp(-p*5)),b(C,13+V,je(r["tc"+V]),qn(D,H).map((Y,ct)=>Y+O[ct]),H)}b(C,15,Ce(D,je(Math.sin(R*.4)*.22),De(Math.sin(R*.53)*.08)),qn(D,[0,-1.6,11]).map((V,B)=>V+O[B]),[0,-1.6,11]),i.habille(C,{x:O[0],y:O[1],z:O[2]},{ech:.28,col:U<0?[.45,.27,.09]:um[U],lueur:1.5});for(let[V,B]of[[6.5,7.6],[-6.5,-7.6]]){let[H,j]=M.monde(V,B),Y=O[0]-M.x,ct=O[2]-M.z,at=n.sol_(H,j),_t=O[1]-.3-at;if(t.trait(H+Y,at+_t/2,j+ct,0,1,0,_t/2,1.75,F,.42,5),Math.random()<.5){let Tt=Math.random()*6.28;t.lum({x:H+Math.cos(Tt)*1.4,y:at+Math.random()*_t,z:j+Math.sin(Tt)*1.4,vy:9,l:.5,s:.07,c:F,i:5})}}let G=qn(Ce(D,je(Math.sin(R*.4)*.22)),[0,-.75,4.9]),K=qn(D,[0,-1.6,11]);t.halo(O[0]+K[0]+G[0],O[1]+K[1]+G[1],O[2]+K[2]+G[2],3.4,F,.9)}return r.camera=(p,P,R,M)=>{let I=a.E[c],O=R.yaw,C=R.pitch,D,U,F,G,K=62;if(r.sec=Math.max(0,r.sec-p*1.9),r.kick=cr(r.kick,0,12,p),r.mode==="fin"||r.mode==="menu"){s.updateMatrixWorld();return}if(I.pv<=0||r.mortT>0&&!I.pv){r.mortT+=p;let Et=h[c],Jt=I.par!==void 0&&a.E[I.par]&&a.E[I.par].pv>0&&r.mortT>.9&&a.t-(I.parT||0)<9?a.E[I.par]:null,Qt=Et[3],ue=Et[4]+.8,W=Et[5];if(Jt){let xt=h[Jt.id];Qt=xt[3],ue=xt[4]+(Jt.dans?3:1.4),W=xt[5]}let lt=1-Math.exp(-p*4);r.lx=(r.lx??Qt)+(Qt-(r.lx??Qt))*lt,r.ly=(r.ly??ue)+(ue-(r.ly??ue))*lt,r.lz=(r.lz??W)+(W-(r.lz??W))*lt;let gt=O+Ja+r.mortT*.08;G=5.2,D=Et[3]+Math.sin(gt)*G,F=Et[5]+Math.cos(gt)*G,U=Math.max(Et[4]+2.6,n.sol_(D,F)+1);let ht=n.rayon(Et[3],Et[4]+1.4,Et[5],(D-Et[3])/G,(U-Et[4]-1.4)/G,(F-Et[5])/G,G);if(ht){let xt=Math.max(.6,ht.t-.3)/G;D=Et[3]+(D-Et[3])*xt,U=Et[4]+1.4+(U-Et[4]-1.4)*xt,F=Et[5]+(F-Et[5])*xt}let tt=1-Math.exp(-p*5);s.position.set(s.position.x+(D-s.position.x)*tt,s.position.y+(U-s.position.y)*tt,s.position.z+(F-s.position.z)*tt),s.up.set(0,1,0),s.lookAt(r.lx,r.ly,r.lz),r.fov=cr(r.fov,58,5,p),s.fov=r.fov,s.updateProjectionMatrix(),r.foc.set(Et[3],Et[4],Et[5]);return}r.mortT=0,r.lx=void 0;let V=I.dans,B=Math.sin(O),H=Math.cos(O),j=0;if(V){let Et=r.epos[V.id],Jt=ue=>Et[ue]+(Et[ue+6]-Et[ue])*P;D=Jt(0),U=Jt(1)+{moto:1.9,marcheur:6.2,chasseur:1.6}[V.type],F=Jt(2),G={moto:5.4,marcheur:11,chasseur:11.5}[V.type];let Qt=Math.hypot(V.vx,V.vy,V.vz);K={moto:66+Qt*.45,marcheur:60,chasseur:64+Qt*.28}[V.type],i.w<i.h&&(G*=1.45,U+=V.type==="marcheur"?1.1:.3),V.type==="chasseur"&&(j=Jt(5)*.28),V.type==="moto"&&(j=Jt(5)*.15),I.i.vise&&(K*=.72,G*=.8)}else{let Et=h[c];D=Et[0]+(Et[3]-Et[0])*P,U=Et[1]+(Et[4]-Et[1])*P,F=Et[2]+(Et[5]-Et[2])*P,r.ys=r.ys===void 0||Math.abs(r.ys-U)>1.5||!I.au?U:cr(r.ys,U,18,p),U=r.ys;let Jt=I.vise,Qt=i.w<i.h;I.ep=Qt?.25:.46,D-=H*I.ep,F+=B*I.ep,U+=I.heros?1.75:1.62,G=I.heros?4.2:2.75+(I.sprint?.45:0)-Jt*(Qt?.55:1.35),K=(I.sprint?70:64)/(1+(Ln[I.arme].zoom-1)*(I.heros?0:Jt)),I.arme==="precision"&&Jt>.75&&!I.heros&&(G=.02),a.t-(I.prop||-9)<.5&&(K+=8),I.ruee>0&&(K+=12)}let Y=r.kick*(I.arme==="precision"?.035:.016)*(V?0:1),ct=Ke(C+Y,-1.4,1.4),at=Math.cos(ct),_t=B*at,Tt=Math.sin(ct),pt=H*at;r.D=cr(r.D??G,G,11,p);let zt=r.D;if(!V){let Et=a.E[c],Jt=h[c][3],Qt=h[c][5],ue=n.rayon(Jt,U,Qt,(D-Jt)/Et.ep,0,(F-Qt)/Et.ep,Et.ep+.2);if(ue){let W=Math.max(0,ue.t-.2)/Et.ep;D=Jt+(D-Jt)*W,F=Qt+(F-Qt)*W}}let Ht=n.rayon(D,U,F,-_t,-Tt,-pt,zt+.3);Ht&&(zt=Math.max(.02,Math.min(zt,Ht.t-.25))),r.dist=r.dist<zt?cr(r.dist,zt,9,p):zt,zt=r.dist;let mt=r.sec*r.sec,Bt=Et=>Math.sin(M*47+Et*13.7)*.6+Math.sin(M*83+Et*5.1)*.4,wt=D-_t*zt,Yt=U-Tt*zt,Dt=F-pt*zt,jt=n.sol_(wt,Dt)+.25;Yt<jt&&(Yt=jt),s.position.set(wt+Bt(1)*mt*.07,Yt+Bt(2)*mt*.07,Dt+Bt(3)*mt*.07),s.up.set(0,1,0),s.lookAt(s.position.x+_t,s.position.y+Tt,s.position.z+pt),s.rotateX(Bt(4)*mt*.02),s.rotateZ(Bt(5)*mt*.02+j),r.fov=cr(r.fov,K,I.arme==="precision"?16:11,p),s.fov=r.fov*(i.w<i.h?1.12:1),s.near=V?.4:.12,s.updateProjectionMatrix(),r.foc.set(D+B*9,U-1,F+H*9),s.updateMatrixWorld()},r}var gm=["tir_carabine","tir_gatling","tir_eclat","tir_precision","tir_moto","tir_chasse","tir_canon","tir_tourelle","tir_arc","imp_sable","imp_metal","touche","tete","elim","mal","expl","expl_moy","expl_gros","pas_s1","pas_m1","pas_s2","pas_m2","pas_s3","pas_m3","saut","pose","lance","rebond","mort_h","mort_m","roquette","bouclier","bouc_t","bouc_fin","propulseur","balise","surch","frais","frais_ok","frais_non","devie","lame","lame_t","ruee","pulsion","pas_geant","corne","pas_engin","monte","vent","m_moto","m_chasse","colosse","depart","prise","perdu","heros_pret","heros","victoire","defaite","rang","click"],xm={bataille:{len:34.28571,pad:.05},menu:{len:26.66667,pad:.05}},vm={tir_carabine:.42,tir_gatling:.34,tir_eclat:.62,tir_precision:.75,tir_moto:.4,tir_chasse:.38,tir_canon:.72,tir_tourelle:.6,tir_arc:.4,imp_sable:.45,imp_metal:.38,touche:.55,tete:.6,elim:.6,mal:.6,expl:.85,expl_moy:.7,expl_gros:1,pas_s1:.5,pas_m1:.45,pas_s2:.5,pas_m2:.45,pas_s3:.5,pas_m3:.45,saut:.4,pose:.55,lance:.4,rebond:.4,mort_h:.45,mort_m:.5,roquette:.6,bouclier:.55,bouc_t:.4,bouc_fin:.5,propulseur:.65,balise:.5,surch:.5,frais:.35,frais_ok:.5,frais_non:.4,devie:.45,lame:.55,lame_t:.7,ruee:.7,pulsion:.8,pas_geant:1,corne:.75,pas_engin:.55,monte:.5,vent:.5,m_moto:.5,m_chasse:.55,colosse:.8,depart:.8,prise:.55,perdu:.5,heros_pret:.55,heros:.8,victoire:.9,defaite:.8,rang:.6,click:.35};var _e,Rn,Ju,Mm,Ps,on,Be,ie,ut,Ee="menu",Cs=0,Za=0,Zu=0,$a=1,Dl=0,qu=0,Xu=0,Qa=null,is=null;var E_=["Vega","Kestrel","Orson","Maro","Tycho","Ines","Rook","Halden","Sorel","Juno","Brask","Lior"],w_=["K-17","KX-04","V-9","K-31","RZ-2","K-88","X-12","KV-6","T-40","K-05","ZN-7","K-63"],ta=i=>900+350*(i-1),Qu=()=>window.__BASE||"./",bm=async i=>{if(window.DecompressionStream)try{return await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{}return cp(new Uint8Array(i)).buffer},A_=i=>{let t=new Uint8Array(i),e=t.length/2,n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=(t[s]|t[s+e]<<8)+(s%512?n[s-1]:0);return n},Ku=async(i,t)=>{let e=window.__BIN&&window.__BIN[i];if(e){let r=atob(e),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return bm(a.buffer)}let n=await fetch(Qu()+i+".bin"+(window.__V?"?"+__V:""));if(!n.ok)throw new Error(i);let s=await n.arrayBuffer();return t&&t(),bm(s)},T_=i=>window.__BIN&&window.__BIN[i]?"data:image/webp;base64,"+window.__BIN[i]:Qu()+i+".webp",$r=()=>new Promise(i=>setTimeout(i,0));async function R_(i){let t=0,e=(f=1)=>{t+=f,i(Math.min(1,t/26))},n=await em(Gt("#c"));if(!n){let f=Gt("#load p");return f.className="sans3d",f.textContent=kt("no3d"),Fr("sans_3d"),new Promise(()=>{})}_e=nm(Gt("#c"),{gl:n,niveau:Lt.gfx>=0?Lt.gfx:Ve?2:1});let s=du(f=>{e(0)}).catch(()=>{}),[r,a,o]=await Promise.all([Ku("carte",()=>e(3)),Ku("persos",()=>e(3)),Ku("sol",()=>e(1)),_e.textures(Qu(),()=>e(1)),document.fonts.load("800 20px S"),document.fonts.load("600 20px S")]);await tm;let c=Vu(r),l=Vu(a);await $r(),Rn=new ul(A_(o),c.at("solides",0,Float32Array,c.H.solides.n*12)),_e.carte(c),_e.ombreFixe(),e(2),await $r();for(let f in l.H)_e.modele(f,l,f,/^(moto|marcheur|chasseur|colosse)/.test(f)?6:20);_e.fondus(l),_e.cuitCiel(),e(1),Ps=im(_e),await Ps.charge(T_("feu")),e(1),await $r(),Ju=new Va(Rn),e(2),await $r();let h=new Va(Rn,{r:2.1,h:4,sol:1,pente:.8});e(1),await $r(),on=mm(_e,Ps,Ms,Rn),Be=Fp(_e,Rn,on);let u=new Xa(Rn,Ju,{depart:1});Mm=zp(u,h),e(3),await $r(),await s}function ea(i){Rn.mob=[];let t=Lt.parties||0,e=Lt.suite||0,n=i?t<1?0:t%2:0;ie=new Xa(Rn,Ju,{graine:Math.random()*1e9|0,depart:1,facile:i?Re(1-t*.16-e*.08,0,1):0,doux:i?Re(.5+t*.06+e*.05,.5,.95):1}),ie.F=Mm,ie.hum=i?n:-1;let s=E_.slice().sort(()=>Math.random()-.5),r=w_.slice().sort(()=>Math.random()-.5);ie.E.forEach(a=>{a.nom=(a.camp?r:s)[a.k]}),ut=ie.E[n*We.equipe],i&&(ut.bot=!1,ut.nom=kt("you"),ut.cls=ut.clsV=Lt.cls||"assaut",ut.ouPt=null,ie.apparait(ut,!0),se.yaw=ut.yaw,se.pitch=0),ie.ev.length=0,on.debut(ie,ut.id),Cs=0,Dl=0,$a=1,Qa=null}function tf(){Ee="menu",Nt.actif=!1,Be.cache(),Gt("#tac").hidden=!0,Gt("#joy").className="joy",Gt("#dep").hidden=Gt("#res").hidden=Gt("#clic").hidden=!0,(!ie||ie.fini||ut&&!ut.bot)&&ea(!1),on.mode="menu",Zs("menu"),wm()}var Sm=(i,t)=>`<div class="cls">${ll.map((e,n)=>`<button data-k="${e}" class="${e===i?"cur":""}">${gi(e)}<b>${kt("t_"+e)}</b><small>${kt("d_"+e)}</small></button>`).join("")}</div>`,Em=(i,t)=>i.querySelectorAll(".cls button").forEach(e=>e.onclick=()=>{ce("click"),Lt.cls=e.dataset.k,gn(),i.querySelectorAll(".cls button").forEach(n=>n.classList.toggle("cur",n===e)),t&&t(e.dataset.k)});function wm(){let i=Gt("#home");i.hidden=!1;let t=Lt.lvl||1;i.innerHTML=`<div class="hd"><div class="logo"><b>COLOSSUS</b><i>FRONT</i></div><button class="ib" id="reg" aria-label="${kt("ctl")}">${Qi("ctl")}</button></div><div class="bas_"><div class="rg"><b>${kt("rank",{n:t})}</b><i><u style="width:${(Lt.xp||0)/ta(t)*100}%"></u></i></div>${Sm(Lt.cls||"assaut")}<button class="go" id="jouer">${Qi("play")}${kt("play")}</button></div>`,Em(i),Gt("#jouer").onclick=()=>{In(),ce("click"),ef()},Gt("#reg").onclick=()=>{In(),ce("click"),C_()}}function ef(){Gt("#home").hidden=!0,Gt("#res").hidden=!0,ea(!0),Be.debut(ie,ut.id),Ee="jeu",on.mode="jeu",Ts(),Nt.actif=!0,Gt("#tac").hidden=!Ve,Zs("bataille"),bs.start(),Fr("game_start",{n:Lt.parties||0,cls:ut.cls,q:_e.l}),is=(Lt.parties||0)<1?{k:0,t:0}:null,Rs(),Be.banniere(ut.camp?"KHARR":"MERIDIAN",kt("h_go"),"ami"),ce("depart",.8)}var Am=()=>`<div class="seg"><button id="kt">${kt(Ve?"btns":"keys")}</button></div><p class="lb">${kt("sens")}</p><div id="sens"></div><p class="lb">${kt("gfx")}</p><div class="seg" id="gfx">${[["gA",-1],["gH",0],["gM",2],["gL",3]].map(([i,t])=>`<button data-v="${t}" class="${(Lt.gfx??-1)===t?"cur":""}">${kt(i)}</button>`).join("")}</div>${Ve?`<div class="seg"><button id="aut" class="${Lt.auto?"cur":""}">${kt("auto")}</button></div>`:""}`,Tm=i=>{let t=i.querySelector("#kt");t&&(t.onclick=()=>{ce("click"),Ve?jp():Kp()});let e=i.querySelector("#sens");e&&!Ve?cl(e):e&&(e.previousElementSibling.remove(),e.remove()),i.querySelectorAll("#gfx button").forEach(s=>s.onclick=()=>{ce("click"),Lt.gfx=+s.dataset.v,gn(),i.querySelectorAll("#gfx button").forEach(r=>r.classList.toggle("cur",r===s)),Lt.gfx>=0&&_e.niveau(Lt.gfx)});let n=i.querySelector("#aut");n&&(n.onclick=()=>{Lt.auto=Lt.auto?0:1,gn(),n.classList.toggle("cur",!!Lt.auto),ce("click")})},C_=()=>_u({extra:Am(),wire:Tm,close:()=>{Ee==="menu"&&wm()}});function ym(){Ee!=="jeu"&&Ee!=="mort"||Xr()||ol()||(Ts(),Ml(),Nt.actif=!1,_l(),Gt("#clic").hidden=!0,Mu({info:"",extra:Am(),wire:Tm,quit:()=>{bs.stop(!1),Fr("game_quit",{t:Math.round(ie.t)}),ea(!1),tf()},resume:()=>{Nt.actif=Ee==="jeu",Ee==="jeu"&&Rs()}}))}function P_(i){Ee="mort",Nt.actif=!1,Ts(),Ml(),Gt("#tac").hidden=!0;let t=i.src>=0&&i.src!==ut.id?ie.E[i.src]:null;on.mortEv=t,setTimeout(()=>{Ee==="mort"&&!ie.fini&&(_l(),I_(t))},900)}function I_(i){let t=Gt("#dep");t.hidden=!1,Gt("#ban").innerHTML="";let e=()=>[["base",kt("base")],...ie.points.filter(o=>o.camp===ut.camp&&o.k>.98).map(o=>[o.id,o.id])];t.innerHTML=`<h2>${kt("out")}${i?`<small>${kt("by",{x:i.nom})}</small>`:""}</h2><div class="bs"><div class="ou"></div>${Sm(ut.clsV||ut.cls)}<div class="gx"><button class="go" id="go"></button>${Ni.ok&&!ut.pubH&&ie.t>40&&!ie.E.some(o=>o.camp===ut.camp&&o.heros)?`<button class="ph" id="ph">${Qi("ad")}<span>${di[ut.camp].nom}</span></button>`:""}</div></div>`;let n=Gt("#ph");n&&(n.onclick=async()=>{In(),ce("click"),n.disabled=Gt("#go").disabled=!0,await Ni.show("rewarded","bonus")?(ut.pubH=1,ut.heroPub=!0,n.remove(),ut.ouPt=null,Gt("#go").disabled=!1,$u()):(n.remove(),Gt("#go").disabled=!1)});let s=t.querySelector(".ou"),r="",a=()=>{if(t.hidden||Ee!=="mort")return;let o=e(),c=["moto","marcheur","chasseur"].map(u=>["!"+u,!!ie.eng.libre(ut.camp,u)]),l=o.map(u=>u[0]).join()+c.join()+ut.ouPt;l!==r&&(r=l,ut.ouPt&&!o.some(u=>u[0]===ut.ouPt)&&!c.some(u=>u[1]&&u[0]===ut.ouPt)&&(ut.ouPt=null),s.innerHTML=`<span>${kt("where")}</span><button data-o="" class="${ut.ouPt?"":"cur"}">${kt("gA")}</button>`+o.map(([u,f])=>`<button data-o="${u}" class="${ut.ouPt===u?"cur":""}">${f}</button>`).join("")+"<em></em>"+c.map(([u,f])=>`<button class="eg ${ut.ouPt===u?"cur":""}" data-o="${u}" ${f?"":"disabled"}>${gi(u.slice(1))}<small>${kt("v_"+u.slice(1))}</small></button>`).join(""),s.querySelectorAll("button").forEach(u=>u.onclick=()=>{ce("click"),ut.ouPt=u.dataset.o||null,r="",a()}));let h=Math.max(0,Math.ceil(ut.renait-1.5-ie.t));Gt("#go").innerHTML=kt("deploy")+(h?` <u>${h}</u>`:""),!(ut.pret&&!h)&&(t.raf=setTimeout(a,150))};Em(t,o=>{ut.clsV=o}),Gt("#go").onclick=()=>$u(),a()}function $u(){Ee!=="mort"||ut.pret||(In(),ce("click"),ut.pret=!0,Rs())}function L_(){ut.heroPub&&(ut.heroPub=!1,ut.energie=We.energie,ut.annonce=!0,ie.devient(ut)),Gt("#dep").hidden=!0,clearTimeout(Gt("#dep").raf),Ee="jeu",Ts(),Nt.actif=!0,se.yaw=ut.yaw,se.pitch=0,Gt("#tac").hidden=!Ve,!Nt.pris&&!Nt.tac&&!Nt.libre&&Rs()}function D_(i){let t=i.camp===ut.camp;$a=.22,Dl=0,Nt.actif=!1,Ts(),Ml(),Gt("#tac").hidden=Gt("#dep").hidden=!0,Be.banniere(kt(t?"win":"lose"),"",t?"ami":"enn"),Zs(null),ce(t?"victoire":"defaite",1),Ee="fin",on.fin={v:t},bs.stop(t),t&&bs.happy()}function N_(){let{v:i}=on.fin;_l(),Be.cache(),Lt.parties=(Lt.parties||0)+1,Lt.suite=i?(Lt.suite||0)+1:0;let t=ut.pts+(i?500:200),e=Lt.lvl||1,n=(Lt.xp||0)/ta(e);Lt.lvl=e,Lt.xp=(Lt.xp||0)+t;let s=0;for(;Lt.xp>=ta(Lt.lvl);)Lt.xp-=ta(Lt.lvl),Lt.lvl++,s++;Lt.best=Math.max(Lt.best||0,ut.elim),gn(),Fr("game_end",{win:i,elim:ut.elim,deaths:ut.morts,pts:ut.pts,t:Math.round(ie.t),n:Lt.parties,q:_e.l});let r=Gt("#res"),a=[0,1].map(c=>ie.E.filter(l=>l.camp===c).sort((l,h)=>h.pts-l.pts));r.className=i?"v":"d",r.hidden=!1,r.innerHTML=`<h1>${kt(i?"win":"lose")}</h1><div class="st"><div><b>${ut.elim}</b>${kt("elims")}</div><div><b>${ut.morts}</b>${kt("deaths")}</div><div><b>${ut.prises}</b>${kt("caps")}</div><div><b>${ou(ut.pts)}</b>${kt("score")}</div></div><div class="xp_"><span>${kt("rank",{n:e})} \xB7 +${ou(t)} XP</span><i><u style="width:${n*100}%"></u></i></div><div class="tb">${a.map((c,l)=>`<section>${c.map(h=>`<div class="${h===ut?"moi":""}"><b style="color:${mi(l,ut.camp)}">${h.nom}</b><span>${h.elim}</span><span>${h.morts}</span><span>${h.pts}</span></div>`).join("")}</section>`).join("")}</div><div class="bt"><button class="go" id="enc">${Qi("play")}${kt("again")}</button><button class="ib" id="acc" aria-label="${kt("home")}">${Qi("home")}</button></div>`,setTimeout(()=>{let c=r.querySelector(".xp_ u");c&&(c.style.width=s?"100%":Lt.xp/ta(Lt.lvl)*100+"%",s&&setTimeout(()=>{c.isConnected&&(ce("rang",.8),r.querySelector(".xp_ span").textContent=kt("rank",{n:Lt.lvl}),c.style.transition="none",c.style.width=0,c.offsetWidth,c.style.transition="",c.style.width=Lt.xp/ta(Lt.lvl)*100+"%")},1500))},80);let o=async c=>{au("#res button").forEach(l=>{l.disabled=!0}),await Ni.between(Lt.parties),c()};Gt("#enc").onclick=()=>{In(),ce("click"),o(ef)},Gt("#acc").onclick=()=>{ce("click"),o(()=>{ea(!1),tf()})},Ee="bilan"}function z_(i){if(on.evenement(i),Ee==="menu"||!ut||ut.bot)return;let t=ut.id,e=n=>ie.E[n];switch(i.k){case"touche":if(i.src===t&&i.e!==t&&(i.e<0||e(i.e).camp!==ut.camp))Be.touche.push({t:0,m:i.mort,tete:i.tete}),ce(i.mort?"elim":i.tete?"tete":"touche",i.mort?.8:.5,1,.02);else if(i.e===t){let n=e(i.src);n&&n!==ut&&Be.degats.push({t:0,x:n.x,z:n.z}),on.secousse(Re(i.d/60,.08,.5)),ce("mal",Re(i.d/40,.25,.8))}break;case"pts":i.e===t&&(Be.pop(i.n,i.r),ut.energie>=We.energie&&!ut.annonce&&(ut.annonce=!0,Be.banniere(kt("hero"),`<kbd>${an("heros")}</kbd> ${di[ut.camp].nom}`,"or"),ce("heros_pret",.8)));break;case"mort":{let n=i.src>=0?e(i.src):null;Be.feed(n&&n.id!==i.e?n:null,e(i.e),i.arme,i.tete),i.e===t&&P_(i);break}case"heros":i.e===t&&(ut.annonce=!1,Be.banniere(di[ut.camp].nom,"","or"));break;case"occupe":i.e===t&&Sp(kt("heroB"));break;case"nait":i.e===t&&L_();break;case"prise":{let n=i.camp===ut.camp,s=i.p==="X"?kt("coloN"):i.p;Be.banniere(kt("took",{x:s}),"",n?"ami":"enn"),ce(n?"prise":"perdu",.8);break}case"neutre":i.camp!==ut.camp&&(Be.banniere(kt("lost",{x:i.p}),"","enn"),ce("perdu",.7));break;case"colosse":Be.banniere(kt("colo"),kt("coloS"),"or");break;case"frais":i.e===t&&ce(i.ok?"frais_ok":"frais_non",.7);break;case"bouc":i.e===t&&on.secousse(.1);break;case"pasGeant":break;case"fin":D_(i);break;case"monte":i.e===t&&(se.yaw=ut.i.yaw,se.pitch=0);break}}var en={},Hi={};function O_(i){if(Ee!=="jeu"||ut.pv<=0){Be.aim=null;return}let t=ut.dans,e=ut.yaw;ut.yaw=se.yaw,t?(en.x=t.x,en.y=t.y+{moto:1.9,marcheur:6.2,chasseur:1.6}[t.type],en.z=t.z):ie.oeil(ut,en),ut.yaw=e,ie.dir(se.yaw,se.pitch,Hi);let n=Rn.rayon(en.x,en.y,en.z,Hi.x,Hi.y,Hi.z,160),s=n?n.t:160,r=null;for(let l of ie.E){if(l.camp===ut.camp||l.pv<=0||l.dans)continue;let h=ie.corps(l,en.x,en.y,en.z,Hi.x,Hi.y,Hi.z,s,.05);h>=0&&(s=h,r=l)}let a=ie.eng.rayon({x:en.x,y:en.y,z:en.z,dx:Hi.x,dy:Hi.y,dz:Hi.z,camp:ut.camp},s);if(a&&(r=a.e),Be.aim=r,Nt.zoom=1/(1+(Ln[ut.arme].zoom-1)*ut.vise*(ut.heros?0:.85))*(Nt.tac&&r?.55:1),!Nt.tac)return;if(Lt.auto&&!t&&!(ut.heros&&!ut.camp)){let l={eclat:17,gatling:48,carabine:75,precision:150,arc:24}[ut.arme];se.tir=!!Nt.tirT||!!(r&&s<l&&ut.surch<=0)}if(se.sprint&&!se.tir)return;let o=null,c=.16;for(let l of ie.E){if(l.camp===ut.camp||l.pv<=0)continue;let h=l.x-en.x,u=l.y+(l.dans?2:1.15)-en.y,f=l.z-en.z,m=Math.hypot(h,u,f);if(m>70||m<1.5)continue;let v=ws(se.yaw,Math.atan2(h,f)),y=Math.atan2(u,Math.hypot(h,f))-se.pitch,x=Math.hypot(v,y);x<c&&Rn.voit(en.x,en.y,en.z,l.x,l.y+1.2,l.z)&&(c=x,o=[v,y,x])}if(o&&o[2]>.006){let l=Math.min(1,i*(se.tir?4.6:2.2));se.yaw+=o[0]*l,se.pitch+=o[1]*l}}function U_(){if(Ee!=="jeu"){Be.som=0;return}let i=(e,n)=>`<span><kbd>${e}</kbd>${n}</span>`;if(Qa=null,!ut.dans&&!ut.heros){for(let e of ie.eng.L)if(e.pv>0&&e.occ===null&&e.camp===ut.camp&&Math.hypot(e.x-ut.x,e.z-ut.z)-(e.type==="marcheur"?1.6:0)<4){Qa=e;break}}let t="";if(Ve||(Qa?t=i(an("util"),kt("h_enter")):ut.dans&&ie.t-(ut.montT||0)<6?t=i(an("util"),kt("h_exit")):ut.surch<=0&&ut.chaud>.7&&(t=i(an("frais"),kt("h_cool")))),is&&!t){is.t+=.2;let e=Ve?[`<span class="tg">${kt("h_move")}</span><span class="td">${kt("h_look")}</span>`]:[i(`${an("av")} ${an("ga")} ${an("ar")} ${an("dr")}`,kt("h_move"))+i(an("sprint"),kt("h_run"))+i(an("saut"),kt("h_jump")),i(an("tir"),kt("h_fire"))+i(an("vise"),kt("h_look")),i(an("gren"),kt("h_nade"))+i(an("cap"),kt("h_pow"))];is.t>6.5&&(is.t=0,is.k++),is.k<e.length?t=e[is.k]:is=null}Be.som=t}var Qr=null,F_=i=>{Qr&&(Qr.remove(),Qr=null),!(!i||Ee!=="jeu"&&Ee!=="mort")&&(Qr=Di("div","",`<div class="tb">${[0,1].map(t=>`<section>${ie.E.filter(e=>e.camp===t).sort((e,n)=>n.pts-e.pts).map(e=>`<div class="${e===ut?"moi":""}"><b style="color:${mi(t,ut.camp)}">${e.nom}</b><span>${e.elim}</span><span>${e.morts}</span><span>${e.pts}</span></div>`).join("")}</section>`).join("")}</div>`),Qr.id="tab",document.body.append(Qr))},_m=[[-30,7,40,10,6,-8,60,3,0,-12],[70,13,20,34,10,34,40,3,-20,8],[-70,4,-8,-40,4,6,-50,3,26,0],[22,3,20,10,5,26,0,6,0,-30]];function k_(i){qu+=i;let t=11,e=Math.floor(qu/t)%_m.length,n=qu%t/t,s=_m[e],r=n,a=_e.cam,o=s[0]+(s[3]-s[0])*r,c=s[2]+(s[5]-s[2])*r,l=s[1]+(s[4]-s[1])*r;if(ie.col.etat===1&&e%2){let[h,u]=ie.col.monde(26-n*16,40);o=h,c=u,l=4+n*4,a.position.set(o,Math.max(l,Rn.sol_(o,c)+1.6),c),a.lookAt(ie.col.x,ie.col.y-3,ie.col.z)}else a.position.set(o,Math.max(l,Rn.sol_(o,c)+1.6),c),a.lookAt(s[6]+(s[8]-s[6])*r*.3,s[7],s[9]);a.near=.3,a.fov=innerWidth<innerHeight?72:52,a.updateProjectionMatrix(),on.foc.copy(a.position).add(a.getWorldDirection(new Z).multiplyScalar(18)),a.updateMatrixWorld()}var Nn={a:[],ok:0,max:0},ju=[1,.86,.74,.64];function B_(i){if(i<=0||i>.09||Lt.gfx>=0||(Nn.a.push(i*1e3),Nn.a.length<50))return;let t=Nn.a.sort((e,n)=>e-n).slice(4,46).reduce((e,n)=>e+n,0)/42;if(Nn.a=[],Nn.saute){Nn.saute=0;return}if(t>18.4){Nn.ok=0;let e=ju.indexOf(_e.ech);if(Nn.n=(Nn.n||0)+1,Nn.n<2)return;Nn.n=0,Nn.saute=1,Nn.bas=Za,_e.q.bl&&e<ju.length-1?_e.echelle(ju[e+1]):_e.l<4&&(_e.ech=1,_e.niveau(_e.l+1))}else Nn.n=0}function Rm(i){if(requestAnimationFrame(Rm),!ie)return;let t=Math.max(0,Math.min(.1,(i-Zu)/1e3||0));Zu=i;let e=Xr()||Ni.frozen||document.hidden;pp(i,!e,_e.l),e||B_(t),!(e&&(Xr()||(t=0,Ni.frozen&&Ee!=="menu")))&&Cm(t)}function Cm(i){Za+=i,Nt.libre&&Nt.mur&&Nt.actif&&yl(Nt.mur*i*900,0),O_(i),ut&&!ut.bot&&ut.pv>0&&Ee==="jeu"?Object.assign(ut.i,se):ut&&!ut.bot&&Object.assign(ut.i,{mx:0,mz:0,tir:!1,vise:!1,saut:!1,sprint:!1,gren:!1,cap:!1,util:!1,heros:!1}),Cs=Math.min(Cs+i*$a,.1);let t=1/60,e=Cs>=t;for(;Cs>=t;){Cs-=t,on.avant(),ie.pas(t),on.apres();let n=ie.ev;ie.ev=[];for(let s of n)s.k==="monte"&&s.e===ut?.id&&(ut.montT=ie.t),z_(s)}e&&Hp(),Ee==="jeu"&&ut.dans&&ut.dans.type==="chasseur"&&Math.abs(ws(se.yaw,ut.i.yaw))>.01&&(Math.abs(ut.dans.x)>158||Math.abs(ut.dans.z)>116)&&(se.yaw=ut.i.yaw),Ee==="menu"?(k_(i),ie.fini&&ie.apres>3&&ea(!1)):on.camera(i,Cs/t,se,Za),Ee==="fin"&&(Dl+=i,Dl>4.2&&N_()),on.dessine(i*$a,Cs/t,Za,Ee==="jeu"&&!ut.bot?se:null),H_(i),Ps.pas(i*$a,_e.cam),_e.image(Za,on.foc),Ee!=="menu"&&Ee!=="bilan"&&(Be.yaw=Math.atan2(-_e.cam.matrixWorld.elements[8],-_e.cam.matrixWorld.elements[10]),Be.dessine(i,Nt),Xu-=i,Xu<=0&&(Xu=.1,Be.page(Nt,{gren:an("gren"),cap:an("cap"),heros:an("heros")}),U_(),Xp(ut,Qa),Gt("#clic").hidden=!(Ee==="jeu"&&!Nt.tac&&!Nt.pris&&!Nt.libre&&!Xr()))),V_()}var G_=[[36,5,-17],[-9.5,1.2,-8.5],[100,.5,-28]],Yu=0;function H_(i){if(Yu+=i,Yu<.13)return;Yu=0;let t=_e.cam.position;for(let[e,n,s]of G_)Math.random()<.3*_e.q.p+.1&&Ps.vol({x:e+Math.random(),y:Rn.sol_(e,s)+n,z:s,vx:1.3,vz:-.5,vy:2.6,fr:.06,s:.7,gs:.62,l:6.5,f0:14,f1:56,c:[.21,.18,.16],h:Math.random()<.3?.6:.15,al:.42,en:9});if(_e.q.p>.5){let e=Math.random()*6.28,n=6+Math.random()*22,s=t.x+Math.cos(e)*n,r=t.z+Math.sin(e)*n;Ps.vol({x:s,y:Rn.sol_(s,r)+.3,z:r,vx:3.4,vz:-1.4,fr:.1,s:1.8,gs:.9,l:3,f0:30,f1:48,c:[.72,.5,.34],h:0,al:.13,en:4}),Ps.lum({x:t.x+Math.cos(e)*n*.5,y:t.y+Math.random()*3-1,z:t.z+Math.sin(e)*n*.5,vx:1.6,vz:-.7,vy:.1,l:3,s:.018,c:[1,.75,.5],i:1.5})}}function V_(){Wr("vent",.22);let i=ut&&!ut.bot&&ut.pv>0&&ut.dans,t=i?Math.hypot(i.vx,i.vy,i.vz):0;Wr("m_moto",i&&i.type==="moto"?.5+t*.012:0,.7+t*.026),Wr("m_chasse",i&&i.type==="chasseur"?.7:0,.75+t*.011);let e=1e9;ie.col.etat===1&&(e=Math.hypot(ie.col.x-_e.cam.position.x,ie.col.z-_e.cam.position.z)),Wr("colosse",e<110?.7*(1-e/110):0)}fu({sfx:gm,music:xm,levels:vm});dp({key:"colossusfront",defaults:{sfx:1,mus:1,sen:5,gfx:-1,auto:1,cls:"assaut",lvl:1,xp:0,parties:0},audio:Ms,setLang:sl,load:R_,ready:()=>{Vp({perdu:()=>{Ee==="jeu"&&!Xr()&&ym()},tab:F_}),Cp(ym),Gt("#clic").textContent="",Gt("#clic").onclick=()=>{In(),Rs()},document.addEventListener("langue",()=>{}),addEventListener("keydown",i=>{if(Ee==="mort"&&!Gt("#dep").hidden){(i.code==="Space"||i.code==="Enter")&&$u();let t=+i.key;t>=1&&t<=4&&au("#dep .cls button")[t-1]?.click()}}),addEventListener("pointerdown",()=>In()),ea(!1),tf(),Gt("#clic").innerHTML=`<span>${kt("click")}</span>`,Zu=performance.now(),window.__ARRET||requestAnimationFrame(Rm),/[?&]j=1/.test(location.search)&&(window.J={S:_e,W:Rn,get sim(){return ie},get moi(){return ut},get etat(){return Ee},U:on,E:Ps,H:Be,en:se,T:Nt,trame:Cm,lance:ef,A:Ms})}});})();
