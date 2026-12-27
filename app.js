var Ed=0,dh=1,wd=2;var sa=1,Td=2,ir=3,ki=0,De=1,on=2,os=0,sr=1,rr=2,fh=3,ph=4,Ad=5;var ls=100,Rd=101,Cd=102,Id=103,Pd=104,Ld=200,Dd=201,Nd=202,Ud=203,mh=204,gh=205,Fd=206,Od=207,Bd=208,zd=209,kd=210,Gd=211,Hd=212,Vd=213,Wd=214,Co=0,Io=1,Po=2,Bs=3,Lo=4,Do=5,No=6,Uo=7,al=0,Xd=1,qd=2,ei=0,xh=1,_h=2,vh=3,yh=4,Mh=5,Sh=6,bh=7,ih="attached",Yd="detached",Eh=300,xi=301,Gi=302,ra=303,aa=304,Fo=1e3,Kn=1001,Oo=1002,xe=1003,ol=1004;var wh=1005;var en=1006,$d=1007;var cs=1008;var ln=1009,Th=1010,Ah=1011,ar=1012,ll=1013,Vn=1014,Ke=1015,Wn=1016,cl=1017,hl=1018,hs=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,Cn=1023,Qn=1026,ni=1027,ul=1028,dl=1029,Hi=1030,fl=1031;var pl=1033,oa=33776,la=33777,ca=33778,ha=33779,ml=35840,gl=35841,xl=35842,_l=35843,vl=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,ua=37490,El=37491,wl=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Gl=36495,Hl=36283,Vl=36284,da=36285,Wl=36286;var Ur=2300,Bo=2301,Ao=2302,sh=2303,rh=2400,ah=2401,oh=2402;var Zd=3200;var fa=0,Jd=1,_i="",ze="srgb",Fr="srgb-linear",Or="linear",he="srgb";var Ro=7680;var Kd=519,jd=512,Qd=513,tf=514,Lh=515,ef=516,nf=517,Dh=518,Nh=519,Uh=35044;var Fh="300 es",Tn=2e3,zs=2001;function Kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jp.Float16Array=Float16Array);function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){let i=Br("canvas");return i.style.display="block",i}var ku={},ks=null;function zr(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=rf(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=rf(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in ku||(ku[t]=!0,Ft(...i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var of={[Co]:Co,[Po]:No,[Lo]:Lo,[Bs]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:Bs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,zo=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function tm(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function Xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==p||h!==m){let f=l*u+c*p+h*m+d*v;f<0&&(u=-u,p=-p,m=-m,v=-v,f=-f);let g=1-o;if(f<.9995){let _=Math.acos(f),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-o*p,t[e+2]=c*m+h*p+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new F,Gu=new He,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],v=s[0],f=s[3],g=s[6],_=s[1],w=s[4],b=s[7],T=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*f+o*w+l*S,r[6]=a*g+o*b+l*x,r[1]=c*v+h*_+d*T,r[4]=c*f+h*w+d*S,r[7]=c*g+h*b+d*x,r[2]=u*v+p*_+m*T,r[5]=u*f+p*w+m*S,r[8]=u*g+p*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Wt,Hu=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ne=em();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Br("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var im=0,Uc=new F,nn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=en,a=cs,o=Cn,l=ln,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Vi(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Eh;nn.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,T=(g+1)/2,S=(h+u)/4,x=(d+v)/4,E=(m+f)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=x/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-m)*(f-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ht=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,m,v,f)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,m,v,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,m=c*h,v=c*d;e[0]=u+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,m=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),$a.crossVectors(mn,Ri),s[0]=Ri.x,s[4]=$a.x,s[8]=mn.x,s[1]=Ri.y,s[5]=$a.y,s[9]=mn.y,s[2]=Ri.z,s[6]=$a.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],v=n[6],f=n[10],g=n[14],_=n[3],w=n[7],b=n[11],T=n[15],S=s[0],x=s[4],E=s[8],I=s[12],R=s[1],N=s[5],O=s[9],D=s[13],z=s[2],X=s[6],J=s[10],B=s[14],j=s[3],W=s[7],Q=s[11],mt=s[15];return r[0]=a*S+o*R+l*z+c*j,r[4]=a*x+o*N+l*X+c*W,r[8]=a*E+o*O+l*J+c*Q,r[12]=a*I+o*D+l*B+c*mt,r[1]=h*S+d*R+u*z+p*j,r[5]=h*x+d*N+u*X+p*W,r[9]=h*E+d*O+u*J+p*Q,r[13]=h*I+d*D+u*B+p*mt,r[2]=m*S+v*R+f*z+g*j,r[6]=m*x+v*N+f*X+g*W,r[10]=m*E+v*O+f*J+g*Q,r[14]=m*I+v*D+f*B+g*mt,r[3]=_*S+w*R+b*z+T*j,r[7]=_*x+w*N+b*X+T*W,r[11]=_*E+w*O+b*J+T*Q,r[15]=_*I+w*D+b*B+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],v=t[7],f=t[11],g=t[15],_=l*p-c*u,w=o*p-c*d,b=o*u-l*d,T=a*p-c*h,S=a*u-l*h,x=a*d-o*h;return e*(v*_-f*w+g*b)-n*(m*_-f*T+g*S)+s*(m*w-v*T+g*x)-r*(m*b-v*S+f*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],v=t[13],f=t[14],g=t[15],_=e*o-n*a,w=e*l-s*a,b=e*c-r*a,T=n*l-s*o,S=n*c-r*o,x=s*c-r*l,E=h*v-d*m,I=h*f-u*m,R=h*g-p*m,N=d*f-u*v,O=d*g-p*v,D=u*g-p*f,z=_*D-w*O+b*N+T*R-S*I+x*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/z;return t[0]=(o*D-l*O+c*N)*X,t[1]=(s*O-n*D-r*N)*X,t[2]=(v*x-f*S+g*T)*X,t[3]=(u*S-d*x-p*T)*X,t[4]=(l*R-a*D-c*I)*X,t[5]=(e*D-s*R+r*I)*X,t[6]=(f*b-m*x-g*w)*X,t[7]=(h*x-u*b+p*w)*X,t[8]=(a*O-o*R+c*E)*X,t[9]=(n*R-e*O-r*E)*X,t[10]=(m*S-v*b+g*_)*X,t[11]=(d*b-h*S-p*_)*X,t[12]=(o*I-a*N-l*E)*X,t[13]=(e*N-n*I+s*E)*X,t[14]=(v*w-m*T-f*_)*X,t[15]=(h*T-d*w+u*_)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,m=r*d,v=a*h,f=a*d,g=o*d,_=l*c,w=l*h,b=l*d,T=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(p+b)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+g))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(m+w)*x,s[9]=(f-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Tn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new F,Un=new Ht,sm=new F(0,0,0),rm=new F(1,1,1),Ri=new F,$a=new F,mn=new F,Wu=new Ht,Xu=new He,Je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,qu=new F,Ms=new He,oi=new Ht,Za=new F,Er=new F,om=new F,lm=new He,Yu=new F(1,0,0),$u=new F(0,1,0),Zu=new F(0,0,1),Ju={type:"added"},cm={type:"removed"},Ss={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,Ve=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Je,n=new He,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Wt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Er,Za,this.up):oi.lookAt(Za,Er,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(oi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};Ve.DEFAULT_UP=new F(0,1,0);var An=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=tm(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ne.workingToColorSpace($e.copy(this),t),Math.round(ie($e.r*255,0,255))*65536+Math.round(ie($e.g*255,0,255))*256+Math.round(ie($e.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=ze){ne.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(ts),Fn.s===0&&(Fn.h=ts.h),ts.s===0&&(ts.h=Fn.h);let n=Pc(Fn.h,ts.h,e),s=Pc(Fn.s,ts.s,e),r=Pc(Fn.l,ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Tt;Tt.NAMES=hf;var Hr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new F,li=new F,kc=new F,ci=new F,bs=new F,Es=new F,Ku=new F,Gc=new F,Hc=new F,Vc=new F,Wc=new re,Xc=new re,qc=new re,Ws=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),li.subVectors(n,e),kc.subVectors(t,e);let a=On.dot(On),o=On.dot(li),l=On.dot(kc),c=li.dot(li),h=li.dot(kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Es.subVectors(r,n),Gc.subVectors(t,n);let l=bs.dot(Gc),c=Es.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let h=bs.dot(Hc),d=Es.dot(Hc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(bs,a);Vc.subVectors(t,r);let p=bs.dot(Vc),m=Es.dot(Vc);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Es,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Ku.subVectors(r,s),o=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Ku,o);let g=1/(f+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(bs,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wr),Ka.subVectors(this.max,wr),ws.subVectors(t.a,wr),Ts.subVectors(t.b,wr),As.subVectors(t.c,wr),!Yc(um,ws,Ts,As,Ka)))return!1;Ci.subVectors(Ts,ws),Ii.subVectors(As,Ts),es.subVectors(ws,As);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return Yc(e,ws,Ts,As,Ka)?(ja.crossVectors(Ci,Ii),e=[ja.x,ja.y,ja.z],Yc(e,ws,Ts,As,Ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new F,new F,new F,new F,new F,new F,new F,new F],Bn=new F,Ja=new kn,ws=new F,Ts=new F,As=new F,Ci=new F,Ii=new F,es=new F,wr=new F,Ka=new F,ja=new F,ns=new F,um=[1,0,0,0,1,0,0,0,1];function Yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new F,Qa=new Nt,dm=0,we=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.array)}};var Xs=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},fm=new kn,Tr=new F,$c=new F,Gn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add($c)),this.expandByPoint(Tr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,wn=new Ht,Zc=new Ve,Rs=new F,gn=new kn,Ar=new kn,Zn=new F,to=new F,eo=new F,Ce=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?qs:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,gn.min),eo.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(gn.min,Ar.min),eo.addVectors(gn.max,Ar.max),gn.expandByPoint(to),gn.expandByPoint(eo)):(gn.expandByPoint(Ar.min),gn.expandByPoint(Ar.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Zn.add(Rs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let h=new F,d=new F,u=new F,p=new Nt,m=new Nt,v=new Nt,f=new F,g=new F;function _(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(h),u.sub(h),m.sub(p),v.sub(p);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(O),o[I].add(f),o[R].add(f),o[N].add(f),l[I].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],O=N.start,D=N.count;for(let z=O,X=Math.min(t.count,O+D);z<X;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new F,T=new F,S=new F,x=new F;function E(I){S.fromBufferAttribute(s,I),x.copy(S);let R=o[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),T.crossVectors(x,R);let O=T.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new we(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new F,Ys=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.data.array)}},Jc=new F,mm=new F,gm=new Wt,zn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,Hn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=sr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$s=class extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cs,Rr=new F,Is=new F,Ps=new F,Ls=new Nt,Cr=new Nt,uf=new Ht,no=new F,Ir=new F,io=new F,Qu=new Nt,Kc=new Nt,td=new Nt,Wr=class extends Ve{constructor(t=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ys(n,3,0,!1)),Cs.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;so(no.set(-.5,-.5,0),Ps,a,Is,s,r),so(Ir.set(.5,-.5,0),Ps,a,Is,s,r),so(io.set(.5,.5,0),Ps,a,Is,s,r),Qu.set(0,0),Kc.set(1,0),td.set(1,1);let o=t.ray.intersectTriangle(no,Ir,io,!1,Rr);if(o===null&&(so(Ir.set(-.5,.5,0),Ps,a,Is,s,r),Kc.set(0,1),o=t.ray.intersectTriangle(no,io,Ir,!1,Rr),o===null))return;let l=t.ray.origin.distanceTo(Rr);l<t.near||l>t.far||e.push({distance:l,point:Rr.clone(),uv:Ws.getInterpolation(Rr,no,Ir,io,Qu,Kc,td,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function so(i,t,e,n,s,r){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*Ls.x-s*Ls.y,Cr.y=s*Ls.x+r*Ls.y):Cr.copy(Ls),i.copy(t),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(uf)}var ui=new F,jc=new F,ro=new F,ao=new F,Zs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(ro,u),p}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,f=e.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,E,I,R,N,O,D,z,X,J,B,j;if(b>=T&&b>=S?(I=l,O=d,X=m,j=g,l>=0?(x=c,E=h,R=u,N=p,D=v,z=f,J=_,B=w):(x=h,E=c,R=p,N=u,D=f,z=v,J=w,B=_)):T>=S?(I=c,O=u,X=v,j=_,c>=0?(x=h,E=l,R=p,N=d,D=f,z=m,J=w,B=g):(x=l,E=h,R=d,N=p,D=m,z=f,J=g,B=w)):(I=h,O=p,X=f,j=w,h>=0?(x=l,E=c,R=d,N=u,D=m,z=v,J=g,B=_):(x=c,E=l,R=u,N=d,D=v,z=m,J=_,B=g)),I===0)return null;let W=x/I,Q=E/I,mt=1/I,bt=R-W*O,pt=N-Q*O,q=D-W*X,ut=z-Q*X,Et=J-W*j,Ut=B-Q*j,vt=Et*ut-Ut*q,qt=bt*Ut-pt*Et,Te=q*pt-ut*bt;if(s){if(vt<0||qt<0||Te<0)return null}else if((vt<0||qt<0||Te<0)&&(vt>0||qt>0||Te>0))return null;let Bt=vt+qt+Te;if(Bt===0)return null;let de=mt*(vt*O+qt*X+Te*j);return(Bt>0?de<0:de>0)?null:this.at(de/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new Ht,is=new Zs,oo=new Gn,nd=new F,lo=new F,co=new F,ho=new F,id=new F,sd=new F,rd=new F,uo=new Nt,fo=new Nt,po=new Nt,Qc=new re,mo=new re,ad=new F,go=new F,ue=class extends Ve{constructor(t=new Ce,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Qc.fromBufferAttribute(a[c],e),o?mo.addScaledVector(Qc,d):mo.addScaledVector(Qc.sub(n),d))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(oo.containsPoint(is.origin)===!1&&(is.intersectSphere(oo,nd)===null||is.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),is.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=_,T=w;b<T;b+=3){let S=o.getX(b),x=o.getX(b+1),E=o.getX(b+2);s=xo(this,g,t,n,c,h,d,S,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=o.getX(f),w=o.getX(f+1),b=o.getX(f+2);s=xo(this,a,t,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=_,T=w;b<T;b+=3){let S=b,x=b+1,E=b+2;s=xo(this,g,t,n,c,h,d,S,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=f,w=f+1,b=f+2;s=xo(this,a,t,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function _m(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",l,co),i.getVertexAttribute("position",c,ho);let h=_m(i,t,e,n,lo,co,ho,ad);if(h){let d=new F;Ws.getBarycoord(ad,lo,co,ho,d),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",l,fo),i.getVertexAttribute("uv",c,po),h.uv=new Nt().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",l,fo),i.getVertexAttribute("uv1",c,po),h.uv1=new Nt().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),a&&(i.getVertexAttribute("normal",o,id),i.getVertexAttribute("normal",l,sd),i.getVertexAttribute("normal",c,rd),h.normal=new F().addScaledVector(id,d.x).addScaledVector(sd,d.y).addScaledVector(rd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ws.getNormal(lo,co,ho,u.normal),h.face=u,h.barycoord=d}return h}var Pr=new re,od=new re,ld=new re,cd=new re,Lr=new re,_o=new F,th=new Gn,hd=new Ht,eh=new Zs,Js=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(s),t.ray.intersectsSphere(th)!==!1&&(hd.copy(s).invert(),eh.copy(t.ray).applyMatrix4(hd),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,eh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Lr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Lr),n.x=Lr.x,n.y=Lr.y,n.z=Lr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ft("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,t),ld.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Pr.copy(e),e.set(0,0,0,0)):(Pr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ld.getComponent(r);if(a!==0){let o=od.getComponent(r);cd.copy(Pr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(cd,a)}}return e.isVector4&&(e.w=Pr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ks=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Li=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=xe,h=xe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new Ht,vm=new Ht,Xr=class i{constructor(t=[],e=[]){this.uuid=Vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ft("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:vm;ud.multiplyMatrices(o,e[r]),ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Li(e,t,t,Cn,Ke);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ft("Skeleton: No bone found with UUID:",r),a=new Ks),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},js=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Ht,dd=new Ht,vo=[],fd=new kn,ym=new Ht,Dr=new ue,Nr=new Gn,fi=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),fd.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Nr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),dd.multiplyMatrices(n,Ds),Dr.matrixWorld=dd,Dr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,ul,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ss=new Gn,Mm=new Nt(.5,.5),yo=new F,Di=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],v=r[9],f=r[10],g=r[11],_=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,g-m,T-_).normalize(),s[1].setComponents(c+a,p+h,g+m,T+_).normalize(),s[2].setComponents(c+o,p+d,g+v,T+w).normalize(),s[3].setComponents(c-o,p-d,g-v,T-w).normalize(),n)s[4].setComponents(l,u,f,b).normalize(),s[5].setComponents(c-l,p-u,g-f,T-b).normalize();else if(s[4].setComponents(c-l,p-u,g-f,T-b).normalize(),e===Tn)s[5].setComponents(c+l,p+u,g+f,T+b).normalize();else if(e===zs)s[5].setComponents(l,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Mm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new Ht,Vo=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qs=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new Ht,lh=new Zs,Mo=new Gn,So=new F,qr=class extends Ve{constructor(t=new Ce,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;md.copy(s).invert(),lh.copy(t.ray).applyMatrix4(md);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,v=p;m<v;m++){let f=c.getX(m);So.fromBufferAttribute(d,f),gd(So,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,v=p;m<v;m++)So.fromBufferAttribute(d,m),gd(So,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gd(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let l=new F;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends nn{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends nn{constructor(t,e,n=Vn,s,r,a,o=xe,l=xe,c,h=Qn,d=1){if(h!==Qn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends mi{constructor(t,e=Vn,n=xi,s,r,a=xe,o=xe,l,c=Qn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ni=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function m(v,f,g,_,w,b,T,S,x,E,I){let R=b/x,N=T/E,O=b/2,D=T/2,z=S/2,X=x+1,J=E+1,B=0,j=0,W=new F;for(let Q=0;Q<J;Q++){let mt=Q*N-D;for(let bt=0;bt<X;bt++){let pt=bt*R-O;W[v]=pt*_,W[f]=mt*w,W[g]=z,c.push(W.x,W.y,W.z),W[v]=0,W[f]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(bt/x),d.push(1-Q/E),B+=1}}for(let Q=0;Q<E;Q++)for(let mt=0;mt<x;mt++){let bt=u+mt+X*Q,pt=u+mt+X*(Q+1),q=u+(mt+1)+X*(Q+1),ut=u+(mt+1)+X*Q;l.push(bt,pt,ut),l.push(pt,q,ut),j+=6}o.addGroup(p,j,I),p+=j,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rs=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ui=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,v=[],f=n/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(p,2));function _(){let b=new F,T=new F,S=0,x=(e-t)/n;for(let E=0;E<=r;E++){let I=[],R=E/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,z=D*l+o,X=Math.sin(z),J=Math.cos(z);T.x=N*X,T.y=-R*n+f,T.z=N*J,d.push(T.x,T.y,T.z),b.set(X,x,J).normalize(),u.push(b.x,b.y,b.z),p.push(D,1-R),I.push(m++)}v.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let R=v[I][E],N=v[I+1][E],O=v[I+1][E+1],D=v[I][E+1];(t>0||I!==0)&&(h.push(R,N,D),S+=3),(e>0||I!==r-1)&&(h.push(N,O,D),S+=3)}c.addGroup(g,S,0),g+=S}function w(b){let T=m,S=new Nt,x=new F,E=0,I=b===!0?t:e,R=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,f*R,0),u.push(0,R,0),p.push(.5,.5),m++;let N=m;for(let O=0;O<=s;O++){let z=O/s*l+o,X=Math.cos(z),J=Math.sin(z);x.x=I*J,x.y=f*R,x.z=I*X,d.push(x.x,x.y,x.z),u.push(0,R,0),S.x=X*.5+.5,S.y=J*.5*R+.5,p.push(S.x,S.y),m++}for(let O=0;O<s;O++){let D=T+O,z=N+O;b===!0?h.push(z,z+1,D):h.push(z+1,z,D),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class i extends Ui{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new F,b=new F,T=new F;for(let S=0;S<e.length;S+=3)p(e[S+0],w),p(e[S+1],b),p(e[S+2],T),l(w,b,T,_)}function l(_,w,b,T){let S=T+1,x=[];for(let E=0;E<=S;E++){x[E]=[];let I=_.clone().lerp(b,E/S),R=w.clone().lerp(b,E/S),N=S-E;for(let O=0;O<=N;O++)O===0&&E===S?x[E][O]=I:x[E][O]=I.clone().lerp(R,O/N)}for(let E=0;E<S;E++)for(let I=0;I<2*(S-E)-1;I++){let R=Math.floor(I/2);I%2===0?(u(x[E][R+1]),u(x[E+1][R]),u(x[E][R])):(u(x[E][R+1]),u(x[E+1][R+1]),u(x[E+1][R]))}}function c(_){let w=new F;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let _=new F;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=f(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(b,1-T)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],b=a[_+2],T=a[_+4],S=Math.max(w,b,T),x=Math.min(w,b,T);S>.9&&x<.1&&(w<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function p(_,w){let b=_*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let _=new F,w=new F,b=new F,T=new F,S=new Nt,x=new Nt,E=new Nt;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(_).add(w).add(b).divideScalar(3);let N=f(T);v(S,R+0,_,N),v(x,R+2,w,N),v(E,R+4,b,N)}}function v(_,w,b,T){T<0&&_.x===1&&(a[w]=_.x-1),b.x===0&&b.z===0&&(a[w]=T/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jr=class i extends Wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var sn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<c;w++){let b=w*d-r;m.push(b,-_,0),v.push(0,0,1),f.push(w/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,b=_+c*(g+1),T=_+1+c*(g+1),S=_+1+c*g;p.push(w,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kr=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new F,m=new Nt;for(let v=0;v<=s;v++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){let f=v*(n+1);for(let g=0;g<n;g++){let _=g+f,w=_,b=_+n+1,T=_+n+2,S=_+1;o.push(w,b,S),o.push(b,T,S)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gi=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,p=[],m=[],v=[],f=[];for(let g=0;g<=n;g++){let _=[],w=g/n,b=a+w*o,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let I=E/e,R=s+I*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(I+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let w=h[g][_+1],b=h[g][_],T=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&p.push(w,b,S),(g!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,p=new F,m=new F;for(let v=0;v<=n;v++){let f=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(_),p.y=(t+e*Math.cos(f))*Math.sin(_),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let f=1;f<=s;f++){let g=(s+1)*v+f-1,_=(s+1)*(v-1)+f-1,w=(s+1)*(v-1)+f,b=(s+1)*v+f;l.push(g,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xd(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var df={clone:us,merge:je},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xo=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qr=class extends Hn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Tt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fi=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qo=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-n;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*n-e;break;case oh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,f=v*m,g=-u*f+2*u*v-u*m,_=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+w*a[l+T]+b*a[d+T];return r}},Zo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),v=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let v=a[c+m],f=a[l+m],g=p*u+m*2,_=d[g],w=d[g+1],b=t*u+m*2,T=h[b],S=h[b+1],x=Tm(n,e,_,T,s);r[m]=ff(x,v,w,S,f)}return r}};function ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ff(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let v=e[d+m];if(v!==e[u+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Bo;var Bi=class extends _n{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var tl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends _n{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ur;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new nl,il=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nh=new Ht,yd=new F,Md=new F,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new F,wo=new He,Jn=new F,na=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,wo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eo,wo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,Sd=new Nt,bd=new Nt,Ze=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,bd),e.subVectors(bd,Sd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ia=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends sl{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,nr=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",Am=new RegExp("["+Bh+"]","g"),zh="[^"+Bh+"]",Rm="[^"+Bh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",zh),Im=/(WCOD+)?/.source.replace("WCOD",Rm),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Dm=new RegExp("^"+Cm+Im+Pm+Lm+"$"),Nm=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],hh=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=Dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(e.objectIndex)||To.includes(s)||To.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=hh;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function kh(i,t,e,n){let s=Um(n);switch(e){case Ih:return i*t;case ul:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case _l:return Math.max(i,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(t,8)/2;case vl:case yl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case ua:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case ln:case Th:return{byteLength:1,components:1};case ar:case Ah:case Wn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Vn:case ll:case Ke:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ff(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let v=u[p],f=u[m];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++p,u[p]=f)}u.length=p+1;for(let m=0,v=u.length;m<v;m++){let f=u[m];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ANISOTROPY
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Hm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:$m,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:a0,color_fragment:o0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:E0,fog_pars_vertex:w0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:G0,lights_fragment_end:H0,lightprobes_pars_fragment:V0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:$0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Eg,shadowmap_vertex:wg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:kg,background_vert:Gg,background_frag:Hg,backgroundCube_vert:Vg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:$g,distance_vert:Zg,distance_frag:Jg,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ax,meshnormal_vert:ox,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:_x,sprite_vert:vx,sprite_frag:yx},ga=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:os});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=en),new nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new nr(1,10,null),this._boxMesh=new ue(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,t,e){return new ga(i,{minFilter:cs,generateMipmaps:t,type:Wn,colorSpace:Fr,depthBuffer:e})}function lr(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:De,blending:os,depthTest:!1,depthWrite:!1})}function mf(i){return lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(i){return lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mx=256,xf=256,Sx=512,Vh=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xl(6/r),16),Mx),o=Math.min(2*a,xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=en);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(s),xf),Sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bx(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},si={basic:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:je([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:je([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:je([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:je([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:je([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:je([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:je([_t.common,_t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:je([_t.lights,_t.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};si.physical={uniforms:je([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Yl={r:0,b:0,g:0},Ex=new Ht,Of=new Wt;Of.set(-1,0,0,0,1,0,0,0,1);function wx(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,m=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===xi||x===Gi||x===ra||x===aa)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=t.get(S)}return S}function f(T){let S=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let E=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Vh(i)),x.renderTarget=m.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(T){let S=!1,x=v(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ue(new Ni(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:us(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new sn(2,2),new Rn({name:"BackgroundMaterial",uniforms:us(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(Yl,Oh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:g,addToRenderList:_,dispose:b}}function Tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,O,D,z,X){let J=!1,B=d(N,z,D,O);r!==B&&(r=B,c(r.object)),J=p(N,z,D,X),J&&m(N,z,D,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(N,O,D,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,O,D,z){let X=z.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let B=N.isInstancedMesh===!0?N.id:0,j=J[B];j===void 0&&(j={},J[B]=j);let W=j[D.id];W===void 0&&(W={},j[D.id]=W);let Q=W[X];return Q===void 0&&(Q=u(l()),W[X]=Q),Q}function u(N){let O=[],D=[],z=[];for(let X=0;X<e;X++)O[X]=0,D[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:z,object:N,attributes:{},index:null}}function p(N,O,D,z){let X=r.attributes,J=O.attributes,B=0,j=D.getAttributes();for(let W in j)if(j[W].location>=0){let mt=X[W],bt=J[W];if(bt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),mt===void 0||mt.attribute!==bt||bt&&mt.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function m(N,O,D,z){let X={},J=O.attributes,B=0,j=D.getAttributes();for(let W in j)if(j[W].location>=0){let mt=J[W];mt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(mt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(mt=N.instanceColor));let bt={};bt.attribute=mt,mt&&mt.data&&(bt.data=mt.data),X[W]=bt,B++}r.attributes=X,r.attributesNum=B,r.index=z}function v(){let N=r.newAttributes;for(let O=0,D=N.length;O<D;O++)N[O]=0}function f(N){g(N,0)}function g(N,O){let D=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;D[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),X[N]!==O&&(i.vertexAttribDivisor(N,O),X[N]=O)}function _(){let N=r.newAttributes,O=r.enabledAttributes;for(let D=0,z=O.length;D<z;D++)O[D]!==N[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function w(N,O,D,z,X,J,B){B===!0?i.vertexAttribIPointer(N,O,D,X,J):i.vertexAttribPointer(N,O,D,z,X,J)}function b(N,O,D,z){v();let X=z.attributes,J=D.getAttributes(),B=O.defaultAttributeValues;for(let j in J){let W=J[j];if(W.location>=0){let Q=X[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let mt=Q.normalized,bt=Q.itemSize,pt=t.get(Q);if(pt===void 0)continue;let q=pt.buffer,ut=pt.type,Et=pt.bytesPerElement,Ut=ut===i.INT||ut===i.UNSIGNED_INT||Q.gpuType===ll;if(Q.isInterleavedBufferAttribute){let vt=Q.data,qt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Te=Q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt,vt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)f(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Bt=0;Bt<W.locationSize;Bt++)w(W.location+Bt,bt/W.locationSize,ut,mt,qt*Et,(Te+bt/W.locationSize*Bt)*Et,Ut)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<W.locationSize;vt++)f(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let vt=0;vt<W.locationSize;vt++)w(W.location+vt,bt/W.locationSize,ut,mt,bt*Et,bt/W.locationSize*vt*Et,Ut)}}else if(B!==void 0){let mt=B[j];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(W.location,mt);break;case 3:i.vertexAttrib3fv(W.location,mt);break;case 4:i.vertexAttrib4fv(W.location,mt);break;default:i.vertexAttrib1fv(W.location,mt)}}}}_()}function T(){I();for(let N in n){let O=n[N];for(let D in O){let z=O[D];for(let X in z){let J=z[X];for(let B in J)h(J[B].object),delete J[B];delete z[X]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let D in O){let z=O[D];for(let X in z){let J=z[X];for(let B in J)h(J[B].object),delete J[B];delete z[X]}}delete n[N.id]}function x(N){for(let O in n){let D=n[O];for(let z in D){let X=D[z];if(X[N.id]===void 0)continue;let J=X[N.id];for(let B in J)h(J[B].object),delete J[B];delete X[N.id]}}}function E(N){for(let O in n){let D=n[O],z=N.isInstancedMesh===!0?N.id:0,X=D[z];if(X!==void 0){for(let J in X){let B=X[J];for(let j in B)h(B[j].object),delete B[j];delete X[J]}delete D[z],Object.keys(D).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function Ax(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ln&&x!==Ke&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function Cx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let _=r?0:n,w=_*4,b=g.clippingState||null;l.value=b,b=h(m,u,w,p);for(let T=0;T!==w;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,m){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,m!==!0||f===null){let g=p+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,b=p;w!==v;++w,b+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var _f=256,Ix=3,Px=20,Bf=256,zf=16,Lx=3,Dx=new F,Nx=new Tt,Kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Nx));let f=new nr(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,Xl(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Gi?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jl(t,!1,!1),n=Math.log2(t)-Ix;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ux(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function Fx(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function Ox(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function Bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ra||p===aa)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ga(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===ra||p===aa,v=p===xi||p===Gi;if(m||v){let f=e.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Kl(i)),f=m?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Kl(i)),f=m?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===ra?u.mapping=xi:p===aa&&(u.mapping=Gi),u}function l(u){let p=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let f in v)t.update(v[f],i.ARRAY_BUFFER)}function d(m){let v=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let _=v!==null?v.count:f.count-1,w=f.count>=65535?qs:Xs,b=new w(Math.ceil(_/3)*6,1),T=b.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,I=0;E<_;E+=3){let R=x[E+0],N=x[E+1],O=x[E+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=O,T[I++]=O,T[I++]=R}}else{g=f.version;for(let x=0,E=0;x<_;x+=3){let I=x+0,R=x+1,N=x+2;T[E++]=I,T[E++]=R,T[E++]=R,T[E++]=N,T[E++]=N,T[E++]=I}}b.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,b)}function u(m){let v=r.get(m);if(v){let f=m.index;f!==null&&v.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Gx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let v=0;for(let f=0;f<p;f++)v+=u[f];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*d),x=new kr(S,b,T,d);x.type=Ke,x.needsUpdate=!0;let E=w*4;for(let R=0;R<d;R++){let N=f[R],O=g[R],D=_[R],z=b*T*4*R;for(let X=0;X<N.count;X++){let J=X*E;p===!0&&(s.fromBufferAttribute(N,X),S[z+J+0]=s.x,S[z+J+1]=s.y,S[z+J+2]=s.z,S[z+J+3]=0),m===!0&&(s.fromBufferAttribute(O,X),S[z+J+4]=s.x,S[z+J+5]=s.y,S[z+J+6]=s.z,S[z+J+7]=0),v===!0&&(s.fromBufferAttribute(D,X),S[z+J+8]=s.x,S[z+J+9]=s.y,S[z+J+10]=s.z,S[z+J+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Nt(b,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xx={[xh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function qx(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,d),p=new ia(-1,1,1,-1,0,1),m=null,v=null,f=!1,g,_=null,w=[],b=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let x=a.width,E=a.height;w.length>0&&o===null&&(o=new xn(x,E,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,E,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new mi(x,E),r===!0&&(c.format=ni,c.type=hs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(x,E),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(f||S.toneMapping===ei&&w.length===0)return!1;if(_=x,x!==null){let E=x.width,I=x.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,f=!0;let x=performance.now(),E=(x-T)/1e3;T=x;let I=a,R=o;for(let N=0;N<w.length;N++){let O=w[N];O.enabled!==!1&&(O.render(S,R,I,E),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,d.defines={},ne.getTransfer(m)===he&&(d.defines.SRGB_TRANSFER="");let N=Xx[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(u,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var kf=new nn,Gf=new mi(1,1),Hf=new $r(1),Vf=new kr,Wf=new Ho,Xf=new Yr,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Ue(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Ue(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),Ue(e,n)}}function t_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(Gf):r=kf,e.setTexture2D(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wf,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Hf):r=Xf,e.setTextureCube(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function d_(i){switch(i){case 5126:return Yx;case 35664:return $x;case 35665:return Zx;case 35666:return Jx;case 35674:return Kx;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(i,t){i.uniform1fv(this.addr,t)}function p_(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function m_(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function x_(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function __(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function b_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function w_(i,t){i.uniform2uiv(this.addr,t)}function T_(i,t){i.uniform3uiv(this.addr,t)}function A_(i,t){i.uniform4uiv(this.addr,t)}function R_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(Gf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function C_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(Hf):a=Xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return w_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}var Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function D_(i,t,e){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ef(e,c===void 0?new Wh(o,i,t):new Xh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new qh(o),Ef(e,d)),e=d}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);D_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,U_=0;function F_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new Wt;function O_(i){ne._getMatrix(Tf,ne.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(t),o)}else return r}function B_(i,t){let e=O_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[xh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[yh]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function k_(i,t){let e=z_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new F;function G_(){ne.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function V_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ma(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(X_,q_)}function q_(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(Y_,$_)}function $_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Z_={[sa]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function J_(i){return Z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[Gi]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[al]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=J_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j_(e),d=tv(e),u=H_(e),p=V_(r),m=s.createProgram(),v,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(v=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ei?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Yh(a),a=Rf(a,e),a=Cf(a,e),o=Yh(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+v+a,w=g+f+o,b=wf(s,s.VERTEX_SHADER,_),T=wf(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(T)||"",z=N.trim(),X=O.trim(),J=D.trim(),B=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{let W=Af(s,b,"vertex"),Q=Af(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?Ft("WebGLProgram: Program Info Log:",z):(X===""||J==="")&&(j=!1);j&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:X,prefix:v},fragmentShader:{log:J,prefix:f}})}s.deleteShader(b),s.deleteShader(T),x=new or(s,m),E=W_(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,N_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var nv=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i){return i===Hi||i===ua||i===da}function sv(i,t,e,n,s,r){let a=new Gr,o=new $h,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,I,R,N,O){let D=R.fog,z=N.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||X,J),j=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=Q!==void 0?Q.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let pt,q,ut,Et;if(j){let xt=si[j];pt=xt.vertexShader,q=xt.fragmentShader}else{pt=x.vertexShader,q=x.fragmentShader;let xt=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,xt,Jt),ut=xt.id,Et=Jt.id}let Ut=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),qt=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,Bt=!!x.map,de=!!x.matcap,_e=!!B,te=_e&&B.isPMREMTexture===!0,ke=!!x.aoMap,be=!!x.lightMap,Mn=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Ln=!!x.displacementMap,Ge=!!x.emissiveMap,pn=!!x.metalnessMap,Sn=!!x.roughnessMap,bn=x.anisotropy>0,U=x.clearcoat>0,En=x.diffuseRoughness>0,ye=x.dispersion>0,Me=x.retroreflectivity>0,ot=x.iridescence>0,Pe=x.sheen>0,zt=x.transmission>0,Xt=bn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,tt=En&&!!x.diffuseRoughnessMap,K=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,lt=Pe&&!!x.sheenColorMap,$=Pe&&!!x.sheenRoughnessMap,Z=!!x.specularMap,at=!!x.specularColorMap,wt=!!x.specularIntensityMap,C=zt&&!!x.transmissionMap,Y=zt&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,dt=x.alphaTest>0,gt=!!x.alphaHash,kt=!!x.extensions,nt=ei;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(nt=i.toneMapping);let $t=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,It={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:pt,fragmentShader:q,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:qt,instancingColor:qt&&N.instanceColor!==null,instancingMorph:qt&&N.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:de,envMap:_e,envMapMode:_e&&B.mapping,envMapPMREM:te,envMapMaxLod:te?$t.length-1:null,envMapSize:te?$t[0].width:null,aoMap:ke,lightMap:be,bumpMap:Mn,normalMap:ve,displacementMap:Ln,emissiveMap:Ge,normalMapObjectSpace:ve&&x.normalMapType===Jd,normalMapTangentSpace:ve&&x.normalMapType===fa,packedNormalMap:ve&&x.normalMapType===fa&&iv(x.normalMap.format),metalnessMap:pn,roughnessMap:Sn,anisotropy:bn,anisotropyMap:Xt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:En,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:Me,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:Pe,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:Z,specularColorMap:at,specularIntensityMap:wt,transmission:zt,transmissionMap:C,thicknessMap:Y,gradientMap:et,opaque:x.transparent===!1&&x.blending===sr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:gt,combine:x.combine,mapUv:Bt&&p(x.map.channel),aoMapUv:ke&&p(x.aoMap.channel),lightMapUv:be&&p(x.lightMap.channel),bumpMapUv:Mn&&p(x.bumpMap.channel),normalMapUv:ve&&p(x.normalMap.channel),displacementMapUv:Ln&&p(x.displacementMap.channel),emissiveMapUv:Ge&&p(x.emissiveMap.channel),metalnessMapUv:pn&&p(x.metalnessMap.channel),roughnessMapUv:Sn&&p(x.roughnessMap.channel),anisotropyMapUv:Xt&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:at&&p(x.specularColorMap.channel),specularIntensityMapUv:wt&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:st&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||bn),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Bt||st),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===De,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(f(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function f(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=u[x.type],I;if(E){let R=si[E];I=df.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new ev(i,E,x,s),c.push(I),h.set(E,I)),I}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,v,f,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=f,_.group=g),t++,_}function l(u,p,m,v,f,g,_){_.reversedDepth===!0&&(f=-f);let w=o(u,p,m,v,f,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(u,p,m,v,f,g){let _=o(u,p,m,v,f,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||av),n.length>1&&n.sort(p||Lf),s.length>1&&s.sort(p||Lf)}function d(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ov(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Df,i.set(n,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Tt};break;case"SpotLight":e={position:new F,direction:new F,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){let t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ht,a=new Ht;function o(c){let h=0,d=0,u=0,p=0,m=0,v=0,f=0,g=0,_=0,w=0,b=0,T=0,S=0,x=0,E=0,I=0;c.sort(uv);for(let N=0,O=c.length;N<O;N++){let D=c[N],z=D.color,X=D.intensity,J=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hi?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*X,d+=z.g*X,u+=z.b*X;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=B;let mt=W.getViewportCount();for(let bt=0;bt<mt;bt++)n.sunShadowMatrix[v+bt]=W.getMatrix(bt),n.sunShadowCascade[v+bt]=W._cascadeData[bt];v+=mt,m++}n.sun[p]=j,p++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=j,f++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(z).multiplyScalar(X),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[_]=j;let W=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,W.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=B,x++}_++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(z).multiplyScalar(X),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(X),j.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[b]=j,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=f,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=E,n.version=hv++)}function l(c,h){let d=0,u=0,p=0,m=0,v=0,f=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Nf(i){let t=new dv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nf(i),t.set(s,[o])):r>=a.length?(o=new Nf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],xv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Uf=new Ht,pa=new F,Hh=new F;function _v(i,t,e){let n=new Di,s=new Nt,r=new Nt,a=new re,o=new qo,l=new Yo,c={},h=e.maxTextureSize,d={[ki]:De,[De]:ki,[on]:on},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let g=this.type;this.render=function(S,x,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Td&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(X=>X.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,X=S.length;z<X;z++){let J=S[z],B=J.shadow;if(B===void 0){Ft("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ir){if(J.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new xn(s.x,s.y,{format:Hi,type:Wn,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new mi(s.x,s.y,Ke),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=Qn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe}else J.isPointLight?(B.map=new ga(s.x),B.map.depthTexture=new $r(s.x,Vn)):(B.map=new xn(s.x,s.y),B.map.depthTexture=new mi(s.x,s.y,Vn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=Qn,this.type===sa?(B.map.depthTexture.compareFunction=W?Dh:Lh,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,E);let mt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let bt=0;bt<Q;bt++){let pt=B.getCamera(bt);if(J.isPointLight){let q=B.camera,ut=B.matrix,Et=J.distance||q.far;Et!==q.far&&(q.far=Et,q.updateProjectionMatrix()),pa.setFromMatrixPosition(J.matrixWorld),q.position.copy(pa),Hh.copy(q.position),Hh.add(gv[bt]),q.up.copy(xv[bt]),q.lookAt(Hh),q.updateMatrixWorld(),ut.makeTranslation(-pa.x,-pa.y,-pa.z),Uf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Uf,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(bt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(a)}n=B.getFrustum(bt),b(x,E,pt,J,mt,this.type)}B.isPointLightShadow!==!0&&this.type===ir&&_(B,E),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(I,R,N)};function _(S,x){let E=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:Hi,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,p,v,null)}function w(S,x,E,I){let R=null,N=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,D=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let X=z[D];X===void 0&&(X=R.clone(),z[D]=X,x.addEventListener("dispose",T)),R=X}if(R.visible=x.visible,R.wireframe=x.wireframe,I===ir?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=E}return R}function b(S,x,E,I,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ir)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let z=t.update(S),X=S.material;if(Array.isArray(X)){let J=z.groups;for(let B=0,j=J.length;B<j;B++){let W=J[B],Q=X[W.materialIndex];if(Q&&Q.visible){let mt=w(S,Q,I,N);S.onBeforeShadow(i,S,x,E,z,mt,W),i.renderBufferDirect(E,null,z,mt,S,W),S.onAfterShadow(i,S,x,E,z,mt,W)}}}else if(X.visible){let J=w(S,X,I,N);S.onBeforeShadow(i,S,x,E,z,J,null),i.renderBufferDirect(E,null,z,J,S,null),S.onAfterShadow(i,S,x,E,z,J,null)}}let D=S.children;for(let z=0,X=D.length;z<X;z++)b(D[z],x,E,I,R,N)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let I=c[E],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function vv(i,t){function e(){let C=!1,Y=new re,et=null,st=new re(0,0,0,0);return{setMask:function(dt){et!==dt&&!C&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){C=dt},setClear:function(dt,gt,kt,nt,$t){$t===!0&&(dt*=nt,gt*=nt,kt*=nt),Y.set(dt,gt,kt,nt),st.equals(Y)===!1&&(i.clearColor(dt,gt,kt,nt),st.copy(Y))},reset:function(){C=!1,et=null,st.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,et=null,st=null,dt=null;return{setReversed:function(gt){if(Y!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Y=gt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(gt){gt?vt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!C&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if(Y&&(gt=of[gt]),st!==gt){switch(gt){case Co:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=gt}},setLocked:function(gt){C=gt},setClear:function(gt){dt!==gt&&(dt=gt,Y&&(gt=1-gt),i.clearDepth(gt))},reset:function(){C=!1,et=null,st=null,dt=null,Y=!1}}}function s(){let C=!1,Y=null,et=null,st=null,dt=null,gt=null,kt=null,nt=null,$t=null;return{setTest:function(It){C||(It?vt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(It){Y!==It&&!C&&(i.stencilMask(It),Y=It)},setFunc:function(It,xt,Jt){(et!==It||st!==xt||dt!==Jt)&&(i.stencilFunc(It,xt,Jt),et=It,st=xt,dt=Jt)},setOp:function(It,xt,Jt){(gt!==It||kt!==xt||nt!==Jt)&&(i.stencilOp(It,xt,Jt),gt=It,kt=xt,nt=Jt)},setLocked:function(It){C=It},setClear:function(It){$t!==It&&(i.clearStencil(It),$t=It)},reset:function(){C=!1,Y=null,et=null,st=null,dt=null,gt=null,kt=null,nt=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,w=null,b=null,T=null,S=null,x=null,E=new Tt(0,0,0),I=0,R=!1,N=null,O=null,D=null,z=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let Q=null,mt={},bt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),q=new re().fromArray(bt),ut=new re().fromArray(pt);function Et(C,Y,et,st){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(C,gt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<et;kt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Y+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Bs),ve(!1),Ln(dh),vt(i.CULL_FACE),be(os);function vt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function qt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Te(C,Y){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(i.bindFramebuffer(C,Y),u[C]=Y,!0)}function Bt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function de(C,Y){let et=m,st=!1;if(C){et=p.get(Y),et===void 0&&(et=[],p.set(Y,et));let dt=C.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,kt=dt.length;gt<kt;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=dt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function _e(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let te={[ls]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};te[Id]=i.MIN,te[Pd]=i.MAX;let ke={[Ld]:i.ZERO,[Dd]:i.ONE,[Nd]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Ud]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function be(C,Y,et,st,dt,gt,kt,nt,$t,It){if(C===os){f===!0&&(qt(i.BLEND),f=!1);return}if(f===!1&&(vt(i.BLEND),f=!0),C!==Ad){if(C!==g||It!==R){if((_!==ls||T!==ls)&&(i.blendEquation(i.FUNC_ADD),_=ls,T=ls),It)switch(C){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",C);break}else switch(C){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",C);break}w=null,b=null,S=null,x=null,E.set(0,0,0),I=0,g=C,R=It}return}dt=dt||Y,gt=gt||et,kt=kt||st,(Y!==_||dt!==T)&&(i.blendEquationSeparate(te[Y],te[dt]),_=Y,T=dt),(et!==w||st!==b||gt!==S||kt!==x)&&(i.blendFuncSeparate(ke[et],ke[st],ke[gt],ke[kt]),w=et,b=st,S=gt,x=kt),(nt.equals(E)===!1||$t!==I)&&(i.blendColor(nt.r,nt.g,nt.b,$t),E.copy(nt),I=$t),g=C,R=!1}function Mn(C,Y){C.side===on?qt(i.CULL_FACE):vt(i.CULL_FACE);let et=C.side===De;Y&&(et=!et),ve(et),C.blending===sr&&C.transparent===!1?be(os):be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),pn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Ln(C){C!==Ed?(vt(i.CULL_FACE),C!==O&&(C===dh?i.cullFace(i.BACK):C===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),O=C}function Ge(C){C!==D&&(B&&i.lineWidth(C),D=C)}function pn(C,Y,et){C?(vt(i.POLYGON_OFFSET_FILL),(z!==Y||X!==et)&&(z=Y,X=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):qt(i.POLYGON_OFFSET_FILL)}function Sn(C){C?vt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function bn(C){C===void 0&&(C=i.TEXTURE0+J-1),Q!==C&&(i.activeTexture(C),Q=C)}function U(C,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+J-1:et=Q);let st=mt[et];st===void 0&&(st={type:void 0,texture:void 0},mt[et]=st),(st.type!==C||st.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(C,Y||Ut[C]),st.type=C,st.texture=Y)}function En(){let C=mt[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function ot(){try{i.texSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function k(){try{i.texImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function rt(C,Y){d[C]!==Y&&(i.pixelStorei(C,Y),d[C]=Y)}function lt(C){q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function $(C){ut.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ut.copy(C))}function Z(C,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let st=et.get(C);st===void 0&&(st=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,st,st),et.set(C,st))}function at(C,Y,et){let dt=c.get(Y).get(C);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,mt={},u={},l={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,w=null,b=null,T=null,S=null,x=null,E=new Tt(0,0,0),I=0,R=!1,N=null,O=null,D=null,z=null,X=null,q.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:qt,bindFramebuffer:Te,getBoundFramebuffer:Bt,drawBuffers:de,useProgram:_e,setBlending:be,setMaterial:Mn,setFlipSided:ve,setCullFace:Ln,setLineWidth:Ge,setPolygonOffset:pn,setScissorTest:Sn,activeTexture:bn,bindTexture:U,unbindTexture:En,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:k,texImage3D:tt,pixelStorei:rt,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:A,texStorage3D:y,texSubImage2D:ot,texSubImage3D:Pe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Xt,scissor:lt,viewport:$,reset:wt}}function yv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):Br("canvas")}function _(A,y,k){let tt=1,K=Xt(A);if((K.width>k||K.height>k)&&(tt=k/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*K.width),lt=Math.floor(tt*K.height);u===void 0&&(u=g(rt,lt));let $=y?g(rt,lt):u;return $.width=rt,$.height=lt,$.getContext("2d").drawImage(A,0,0,rt,lt),Ft("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+lt+")."),$}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function w(A){return A.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,k,tt,K,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),k===i.SHORT&&lt&&($=lt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),y===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),k===i.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),k===i.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let Z=rt?Or:ne.getTransfer(K);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Z===he?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),k===i.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,y){let k;return A?y===null||y===Vn||y===hs?k=i.DEPTH24_STENCIL8:y===Ke?k=i.DEPTH32F_STENCIL8:y===ar&&(k=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vn||y===hs?k=i.DEPTH_COMPONENT24:y===Ke?k=i.DEPTH_COMPONENT32F:y===ar&&(k=i.DEPTH_COMPONENT16),k}function E(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==xe&&A.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,m.add(y),v.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function N(A){D(A.target)}function O(A){z(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function z(A){A.removeEventListener("dispose",O),R(A),j(A)}function X(){for(let A of m){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):D(y))}m.clear(),d.clear()}function J(A){let y=n.get(A);if(y.__webglInit===void 0)return;let k=A.source,tt=p.get(k);if(tt){let K=tt[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(A),Object.keys(tt).length===0&&p.delete(k)}n.remove(A)}function B(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let k=A.source,tt=p.get(k);delete tt[y.__cacheKey],a.memory.textures--}function j(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&D(k),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let rt=0;rt<y.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=A.textures;for(let K=0,rt=tt.length;K<rt;K++){let lt=n.get(tt[K]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(A)}let W=0;function Q(){W=0}function mt(){return W}function bt(A){W=A}function pt(){let A=W;return A>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ut(A,y){let k=n.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let tt=A.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function Et(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){be(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Ut(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){be(k,A,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function vt(A,y){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Mn(k,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let qt={[Fo]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Te={[xe]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[wh]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[$d]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Bt={[jd]:i.NEVER,[Nh]:i.ALWAYS,[Qd]:i.LESS,[Lh]:i.LEQUAL,[tf]:i.EQUAL,[Dh]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function de(A,y){let k=y.magFilter,tt=y.minFilter;if(y.type===Ke&&y.format!==Qn&&y.format!==ni&&t.has("OES_texture_float_linear")===!1&&((k!==xe||tt!==xe&&tt!==ol)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xe,tt=tt!==xe&&tt!==en&&y.mipmaps.length>0?ol:xe),i.texParameteri(A,i.TEXTURE_WRAP_S,qt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Te[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Te[tt]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xe||y.minFilter!==wh&&y.minFilter!==cs||y.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),I(y));let tt=y.source,K=p.get(tt);K===void 0&&(K={},p.set(tt,K));let rt=q(y);if(rt!==A.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[rt].usedTimes++;let lt=K[A.__cacheKey];lt!==void 0&&(K[A.__cacheKey].usedTimes--,lt.usedTimes===0&&B(y)),A.__cacheKey=rt,A.__webglTexture=K[rt].texture}return k}function te(A,y,k){return Math.floor(Math.floor(A/k)/y)}function ke(A,y,k,tt){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,tt,y.data);else{rt.sort((wt,C)=>wt.start-C.start);let lt=0;for(let wt=1;wt<rt.length;wt++){let C=rt[lt],Y=rt[wt],et=C.start+C.count,st=te(Y.start,y.width,4),dt=te(C.start,y.width,4);Y.start<=et+1&&st===dt&&te(Y.start+Y.count-1,y.width,4)===st?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++lt,rt[lt]=Y)}rt.length=lt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let wt=0,C=rt.length;wt<C;wt++){let Y=rt[wt],et=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),dt=et%y.width,gt=Math.floor(et/y.width),kt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,dt,gt,kt,nt,k,tt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function be(A,y,k){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let K=_e(A,y),rt=y.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+k);let lt=n.get(rt);if(rt.version!==lt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=ne.getPrimaries(ne.workingColorSpace),$t=y.colorSpace===_i?null:ne.getPrimaries(y.colorSpace),It=y.colorSpace===_i||nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=_(y.image,!1,s.maxTextureSize);Z=zt(y,Z);let at=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),C=S(y.internalFormat,at,wt,y.normalized,y.colorSpace,y.isVideoTexture);de(tt,y);let Y,et=y.mipmaps,st=y.isVideoTexture!==!0,dt=lt.__version===void 0||K===!0,gt=rt.dataReady,kt=E(y,Z);if(y.isDepthTexture)C=x(y.format===ni,y.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,at,wt,null));else if(y.isDataTexture)if(et.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,C,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],st?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,wt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,at,wt,Y.data);y.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,kt,C,Z.width,Z.height),gt&&ke(y,Z,at,wt)):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,at,wt,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,et[0].width,et[0].height,Z.depth);for(let nt=0,$t=et.length;nt<$t;nt++)if(Y=et[nt],y.format!==Cn)if(at!==null)if(st){if(gt)if(y.layerUpdates.size>0){let It=kh(Y.width,Y.height,y.format,y.type);for(let xt of y.layerUpdates){let Jt=Y.data.subarray(xt*It/Y.data.BYTES_PER_ELEMENT,(xt+1)*It/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,xt,Y.width,Y.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,wt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,Z.depth,0,at,wt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,C,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],y.format!==Cn?at!==null?st?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,wt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,at,wt,Y.data)}else if(y.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,Z.width,Z.height,Z.depth),gt)if(y.layerUpdates.size>0){let nt=kh(Z.width,Z.height,y.format,y.type);for(let $t of y.layerUpdates){let It=Z.data.subarray($t*nt/Z.data.BYTES_PER_ELEMENT,($t+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Z.width,Z.height,1,at,wt,It)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,wt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,at,wt,Z.data);else if(y.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,kt,C,Z.width,Z.height,Z.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,wt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,at,wt,Z.data);else if(y.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,kt,C,Z.width,Z.height);else{let nt=Z.width,$t=Z.height;for(let It=0;It<kt;It++)e.texImage2D(i.TEXTURE_2D,It,C,nt,$t,0,at,wt,null),nt>>=1,$t>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),d.add(y),nt.onpaint=Jt=>{let Ae=Jt.changedElements;for(let Dn of d)Ae.includes(Dn.image)&&(Dn.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(Z)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;nt.requestPaint();return}let It=Math.ceil($t.width),xt=Math.ceil($t.height);if(It===0||xt===0)return;(dt||A.__width!==It||A.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=It,A.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:It,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&dt){let nt=Xt(et[0]);e.texStorage2D(i.TEXTURE_2D,kt,C,nt.width,nt.height)}for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],st?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,wt,Y):e.texImage2D(i.TEXTURE_2D,nt,C,at,wt,Y);y.generateMipmaps=!1}else if(st){if(dt){let nt=Xt(Z);e.texStorage2D(i.TEXTURE_2D,kt,C,nt.width,nt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,wt,Z)}else e.texImage2D(i.TEXTURE_2D,0,C,at,wt,Z);w(y)&&y.mipmapsAutoUpdate===!0&&b(tt),lt.__version=rt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Mn(A,y,k){if(y.image.length!==6)return;let tt=_e(A,y),K=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let rt=n.get(K);if(K.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let lt=ne.getPrimaries(ne.workingColorSpace),$=y.colorSpace===_i?null:ne.getPrimaries(y.colorSpace),Z=y.colorSpace===_i||lt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let xt=0;xt<6;xt++)!at&&!wt?C[xt]=_(y.image[xt],!0,s.maxCubemapSize):C[xt]=wt?y.image[xt].image:y.image[xt],C[xt]=zt(y,C[xt]);let Y=C[0],et=r.convert(y.format,y.colorSpace),st=r.convert(y.type),dt=S(y.internalFormat,et,st,y.normalized,y.colorSpace),gt=y.isVideoTexture!==!0,kt=rt.__version===void 0||tt===!0,nt=K.dataReady,$t=E(y,Y);de(i.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(dt=x(y.format===ni,y.type),kt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,Y.width,Y.height,0,et,st,null)}else if(at){gt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,dt,Y.width,Y.height);for(let xt=0;xt<6;xt++){It=C[xt].mipmaps;for(let Jt=0;Jt<It.length;Jt++){let Ae=It[Jt];y.format!==Cn?et!==null?gt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,dt,Ae.width,Ae.height,0,Ae.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Ae.width,Ae.height,et,st,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,dt,Ae.width,Ae.height,0,et,st,Ae.data)}}}else{if(It=y.mipmaps,gt&&kt){It.length>0&&$t++;let xt=Xt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,dt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,C[xt].width,C[xt].height,et,st,C[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,C[xt].width,C[xt].height,0,et,st,C[xt].data);for(let Jt=0;Jt<It.length;Jt++){let Dn=It[Jt].image[xt].image;gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,Dn.width,Dn.height,et,st,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,dt,Dn.width,Dn.height,0,et,st,Dn.data)}}else{gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et,st,C[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,et,st,C[xt]);for(let Jt=0;Jt<It.length;Jt++){let Ae=It[Jt];gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,et,st,Ae.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,dt,et,st,Ae.image[xt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),rt.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ve(A,y,k,tt,K,rt){let lt=r.convert(k.format,k.colorSpace),$=r.convert(k.type),Z=S(k.internalFormat,lt,$,k.normalized,k.colorSpace),at=n.get(y),wt=n.get(k);if(wt.__renderTarget=y,!at.__hasExternalTextures){let C=Math.max(1,y.width>>rt),Y=Math.max(1,y.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,Z,C,Y,y.depth,0,lt,$,null):e.texImage2D(K,rt,Z,C,Y,0,lt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,wt.__webglTexture,0,Me(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,wt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let tt=y.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,rt=x(y.stencilBuffer,K),lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(y),rt,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(y),rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,rt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,A)}else{let tt=y.textures;for(let K=0;K<tt.length;K++){let rt=tt[K],lt=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),Z=S(rt.internalFormat,lt,$,rt.normalized,rt.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(y),Z,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(y),Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,y,k){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let rt=tt?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||rt.width!==y.width||rt.height!==y.height)&&(rt.width=y.width,rt.height=y.height,y.depthTexture.needsUpdate=!0),tt?vt(y.depthTexture,0):ut(y.depthTexture,0);let lt=K.__webglTexture,$=Me(y),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,at=y.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qn)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else if(y.depthTexture.format===ni)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(A){let y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Ge(y.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Ge(y.__webglFramebuffer[0],A,0):Ge(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ln(y.__webglDepthbuffer[tt],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ln(y.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(A,y,k){let tt=n.get(A);y!==void 0&&ve(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pn(A)}function bn(A){let y=A.texture,k=n.get(A),tt=n.get(y);A.addEventListener("dispose",O),I(A);let K=A.textures,rt=A.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,a.memory.textures++),rt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[$][Z]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(lt)for(let $=0,Z=K.length;$<Z;$++){let at=n.get(K[$]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let Z=K[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let at=r.convert(Z.format,Z.colorSpace),wt=r.convert(Z.type),C=S(Z.internalFormat,at,wt,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=Me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),de(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ve(k.__webglFramebuffer[$][Z],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else ve(k.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,Z=K.length;$<Z;$++){let at=K[$],wt=n.get(at),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,wt.__webglTexture),de(C,at),ve(k.__webglFramebuffer,A,at,i.COLOR_ATTACHMENT0+$,C,0),w(at)&&b(C)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),de($,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ve(k.__webglFramebuffer[Z],A,y,i.COLOR_ATTACHMENT0,$,Z);else ve(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,$,0);w(y)?b($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&pn(A)}function U(A){let y=A.textures;for(let k=0,tt=y.length;k<tt;k++){let K=y[k];if(w(K)&&K.mipmapsAutoUpdate===!0){let rt=T(A),lt=n.get(K).__webglTexture;e.bindTexture(rt,lt),b(rt),e.unbindTexture()}}}let En=[];function ye(A){if(A.samples>0){if(ot(A)===!1){let y=A.textures,k=A.width,tt=A.height,K=i.COLOR_BUFFER_BIT,rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(A),$=y.length>1;if($)for(let at=0;at<y.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<y.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let wt=n.get(y[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,K,i.NEAREST),l===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&En.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<y.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let wt=n.get(y[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Me(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function zt(A,y){let k=A.colorSpace,tt=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Fr&&k!==_i&&(ne.getTransfer(k)===he?(tt!==Cn||K!==ln)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",k)),y}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=Q,this.getTextureUnits=mt,this.setTextureUnits=bt,this.setTexture2D=ut,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=vt,this.rebindTextures=Sn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ot,this.dispose=X}function Mv(i,t){function e(n,s=_i){let r,a=ne.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===Cn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===bl||n===ua||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===yl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Vl||n===da||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,v=typeof XRWebGLBinding<"u",f=new Jh,g={},_=e.getContextAttributes(),w=null,b=null,T=[],S=[],x=new Nt,E=null,I=null,R=new Ze;R.viewport=new re;let N=new Ze;N.viewport=new re;let O=[R,N],D=new rl,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getGripSpace()},this.getHand=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getHandSpace()};function J(q){let ut=S.indexOf(q.inputSource);if(ut===-1)return;let Et=T[ut];Et!==void 0&&(Et.update(q.inputSource,q.frame,c||a),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let q=0;q<T.length;q++){let ut=S[q];ut!==null&&(S[q]=null,T[q].disconnect(ut))}z=null,X=null,f.reset();for(let q in g)delete g[q];if(t.setRenderTarget(w),p=null,u=null,d=null,s=null,b=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?ni:Qn,Ut=_.stencil?hs:Vn);let qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new xn(u.textureWidth,u.textureHeight,{format:Cn,type:ln,depthTexture:new mi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new xn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(q){for(let ut=0;ut<q.removed.length;ut++){let Et=q.removed[ut],Ut=S.indexOf(Et);Ut>=0&&(S[Ut]=null,T[Ut].disconnect(Et))}for(let ut=0;ut<q.added.length;ut++){let Et=q.added[ut],Ut=S.indexOf(Et);if(Ut===-1){for(let qt=0;qt<T.length;qt++)if(qt>=S.length){S.push(Et),Ut=qt;break}else if(S[qt]===null){S[qt]=Et,Ut=qt;break}if(Ut===-1)break}let vt=T[Ut];vt&&vt.connect(Et)}}function W(q,ut){ut===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ut.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ut=q.near,Et=q.far;f.texture!==null&&(f.depthNear>0&&(ut=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),D.near=N.near=R.near=ut,D.far=N.far=R.far=Et,(z!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,X=D.far),D.layers.mask=q.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Ut=q.parent,vt=D.cameras;W(D,Ut);for(let qt=0;qt<vt.length;qt++)W(vt[qt],Ut);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,D,Ut)};function Q(q,ut,Et){Et===null?q.matrix.copy(ut.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(ut.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ut.projectionMatrix),q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(q){return g[q]};let mt=null;function bt(q,ut){if(h=ut.getViewerPose(c||a),m=ut,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ut=!1;Et.length!==D.cameras.length&&(D.cameras.length=0,Ut=!0);for(let Bt=0;Bt<Et.length;Bt++){let de=Et[Bt],_e=null;if(p!==null)_e=p.getViewport(de);else{let ke=d.getViewSubImage(u,de);_e=ke.viewport,Bt===0&&(t.setRenderTargetTextures(b,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(b))}let te=O[Bt];te===void 0&&(te=new Ze,te.layers.enable(Bt),te.viewport=new re,O[Bt]=te),te.matrix.fromArray(de.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(de.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),Bt===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ut===!0&&D.cameras.push(te)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Bt=d.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&f.init(Bt,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let de=Et[Bt].camera;if(de){let _e=g[de];_e||(_e=new Zr,g[de]=_e);let te=d.getCameraImage(de);_e.sourceTexture=te}}}}for(let Et=0;Et<T.length;Et++){let Ut=S[Et],vt=T[Et];Ut!==null&&vt!==void 0&&vt.update(Ut,ut,c||a)}mt&&mt(q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let pt=new Ff;pt.setAnimationLoop(bt),this.setAnimationLoop=function(q){mt=q},this.dispose=function(){}}},Ev=new Ht,qf=new Wt;qf.set(-1,0,0,0,1,0,0,0,1);function wv(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Oh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,b)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),v(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,_,w):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===De&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===De&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,b=_.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(qf),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,_,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=w*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===De&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){let _=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={};function a(_,w){let b=w.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,w){let b=s[_.id];b===void 0&&(m(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",f));let T=w.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let w=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,x=b.length;S<x;S++){let E=b[S];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)h(E[I],S,I,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,b,T){if(u(_,w,b,T)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){let R=x[I],N=v(R,!0);d(R,_.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,T){let S=_.value,x=w+"_"+b;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let E=T[x],I=!1;for(let R=0;R<S.length;R++)p(S[R],E,R)===!0&&(I=!0);return I}return p(S,T,x)}function p(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let T=w[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let w=_.uniforms,b=0,T=16;for(let x=0,E=w.length;x<E;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=I.length;R<N;R++){let O=I[R],D=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(w[x])||Array.isArray(O.value),X=b;for(let B=0,j=D.length;B<j;B++){let W=D[B],Q=v(W,z),mt=b%T,bt=mt%Q.boundary,pt=mt+bt;b+=bt,pt!==0&&T-pt<Q.storage&&(b+=T-pt),B===0&&(X=b),b+=Q.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((b-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let S=b%T;return S>0&&(b+=T-S),_.__size=b,_.__cache={},this}function v(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(_){let w=_.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Rv(){return ii===null&&(ii=new Li(Av,16,16,Hi,Wn),ii.name="DFG_LUT",ii.minFilter=en,ii.magFilter=en,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var xa=class{constructor(t={}){let{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,f=new Set([pl,fl,dl]),g=new Set([ln,Vn,ar,hs,cl,hl]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,D=null,z=null,X=null;this._outputColorSpace=ze;let J=0,B=0,j=null,W=-1,Q=null,mt=new re,bt=new re,pt=null,q=new Tt(0),ut=0,Et=e.width,Ut=e.height,vt=1,qt=null,Te=null,Bt=new re(0,0,Et,Ut),de=new re(0,0,Et,Ut),_e=!1,te=new Di,ke=new Vo,be=!1,Mn=!1,ve=new Ht,Ln=new F,Ge=new re,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function bn(){return j===null?vt:1}let U=n;function En(M,L){return e.getContext(M,L)}let ye,Me,ot,Pe,zt,Xt,A,y,k,tt,K,rt,lt,$,Z,at,wt,C,Y,et,st,dt,gt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let L="webgl2";if(U=En(L,M),U===null)throw En(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(M){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+M.message),M}function kt(){ye=new zx(U),ye.init(),st=new Mv(U,ye),Me=new Rx(U,ye,t,st),ot=new vv(U,ye),Me.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),D=U.createFramebuffer(),z=U.createFramebuffer(),X=U.createFramebuffer(),Pe=new Hx(U),zt=new rv,Xt=new yv(U,ye,ot,zt,Me,st,Pe),A=new Bx(R),y=new Gm(U),dt=new Tx(U,y),k=new kx(U,y,Pe,dt),tt=new Wx(U,k,y,dt,Pe),C=new Vx(U,Me,Xt),Z=new Cx(zt),K=new sv(R,A,ye,Me,dt,Z),rt=new wv(R,zt),lt=new ov,$=new fv(ye),wt=new wx(R,A,ot,tt,m,l),at=new _v(R,tt,Me),gt=new Tv(U,Pe,Me,ot),Y=new Ax(U,ye,Pe),et=new Gx(U,ye,Pe),Pe.programs=K.programs,R.capabilities=Me,R.extensions=ye,R.properties=zt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Pe}v!==ln&&(I=new qx(v,e.width,e.height,o,s,r));let nt=new Kh(R,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(M){M===void 0||M===vt||(vt=M,this.setSize(Et,Ut,!1))},this.getSize=function(M){return M.set(Et,Ut)},this.setSize=function(M,L,V=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=M,Ut=L,e.width=Math.floor(M*vt),e.height=Math.floor(L*vt),V===!0&&(e.style.width=M+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Et*vt,Ut*vt).floor()},this.setDrawingBufferSize=function(M,L,V){Et=M,Ut=L,vt=V,e.width=Math.floor(M*V),e.height=Math.floor(L*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(v===ln){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(mt)},this.getViewport=function(M){return M.copy(Bt)},this.setViewport=function(M,L,V,G){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,L,V,G),ot.viewport(mt.copy(Bt).multiplyScalar(bn()).round())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,L,V,G){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,L,V,G),ot.scissor(bt.copy(de).multiplyScalar(bn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(M){ot.setScissorTest(_e=M)},this.setOpaqueSort=function(M){qt=M},this.setTransparentSort=function(M){Te=M},this.getClearColor=function(M){return M.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let G=0;if(M){let H=!1;if(j!==null){let ct=j.texture.format;H=f.has(ct)}if(H){let ct=j.texture.type,At=g.has(ct),ht=wt.getClearColor(),yt=wt.getClearAlpha(),Lt=ht.r,Gt=ht.g,ee=ht.b;At?(_[0]=Lt,_[1]=Gt,_[2]=ee,_[3]=yt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Lt,w[1]=Gt,w[2]=ee,w[3]=yt,U.clearBufferiv(U.COLOR,0,w))}else G|=U.COLOR_BUFFER_BIT}L&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),wt.dispose(),lt.dispose(),$.dispose(),Xt.dispose(),zt.dispose(),A.dispose(),tt.dispose(),k.dispose(),dt.dispose(),gt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Iu),nt.removeEventListener("sessionend",Pu),Ki.stop()};function $t(M){M.preventDefault(),zr("WebGLRenderer: Context Lost."),N=!0}function It(){zr("WebGLRenderer: Context Restored."),N=!1;let M=Pe.autoReset,L=at.enabled,V=at.autoUpdate,G=at.needsUpdate,H=at.type;kt(),Pe.autoReset=M,at.enabled=L,at.autoUpdate=V,at.needsUpdate=G,at.type=H}function xt(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){let L=M.target;L.removeEventListener("dispose",Jt),Ae(L)}function Ae(M){Dn(M),zt.remove(M)}function Dn(M){let L=zt.get(M).programs;L!==void 0&&(L.forEach(function(V){K.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,G,H,ct){L===null&&(L=pn);let At=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=$p(M,L,V,G,H);ot.setMaterial(G,At);let yt=V.index,Lt=1;if(G.wireframe===!0){if(yt=k.getWireframeAttribute(V),yt===void 0)return;Lt=2}let Gt=V.drawRange,ee=V.attributes.position,Ct=Gt.start*Lt,jt=(Gt.start+Gt.count)*Lt;ct!==null&&(Ct=Math.max(Ct,ct.start*Lt),jt=Math.min(jt,(ct.start+ct.count)*Lt)),yt!==null?(Ct=Math.max(Ct,0),jt=Math.min(jt,yt.count)):ee!=null&&(Ct=Math.max(Ct,0),jt=Math.min(jt,ee.count));let Ee=jt-Ct;if(Ee<0||Ee===1/0)return;dt.setup(H,G,ht,V,yt);let pe,fe=Y;if(yt!==null&&(pe=y.get(yt),fe=et,fe.setIndex(pe)),H.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*bn()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(H.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),ot.setLineWidth(Xe*bn()),H.isLineSegments?fe.setMode(U.LINES):H.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else H.isPoints?fe.setMode(U.POINTS):H.isSprite&&fe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xe=H._multiDrawStarts,Rt=H._multiDrawCounts,Qe=H._multiDrawCount,ae=yt?y.get(yt).bytesPerElement:1,ji=zt.get(G).currentProgram.getUniforms();for(let qe=0;qe<Qe;qe++)ji.setValue(U,"_gl_DrawID",qe),fe.render(Xe[qe]/ae,Rt[qe])}else if(H.isInstancedMesh)fe.renderInstances(Ct,Ee,H.count);else if(V.isInstancedBufferGeometry){let Xe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,Xe);fe.renderInstances(Ct,Ee,Rt)}else fe.render(Ct,Ee)};function Cu(M,L,V,G){O!==null&&M.isNodeMaterial&&O.setObject(G,M),be===!0&&Z.setState(M,V,!1),M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=De,M.needsUpdate=!0,br(M,L,G),M.side=ki,M.needsUpdate=!0,br(M,L,G),M.side=on):br(M,L,G)}this.compile=function(M,L,V=null){V===null&&(V=M),O!==null&&O.renderStart(M,L,V),S=$.get(V),S.init(L),E.push(S),V.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),M!==V&&M.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Mn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Mn),be===!0&&Z.setGlobalState(this.clippingPlanes,L),O!==null&&at.render(S.state.shadowsArray,V,L);let G=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let At=0;At<ct.length;At++){let ht=ct[At];Cu(ht,V,L,H),G.add(ht)}else Cu(ct,V,L,H),G.add(ct)}),S=E.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(M,L,V=null){let G=this.compile(M,L,V);return new Promise(H=>{function ct(){if(G.forEach(function(At){let yt=zt.get(At).currentProgram;(yt===void 0||yt.isReady())&&G.delete(At)}),G.size===0){H(M);return}setTimeout(ct,10)}ye.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Rc=null;function qp(M){Rc&&Rc(M)}function Iu(){Ki.stop()}function Pu(){Ki.start()}let Ki=new Ff;Ki.setAnimationLoop(qp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(M){Rc=M,nt.setAnimationLoop(M),M===null?Ki.stop():Ki.start()},nt.addEventListener("sessionstart",Iu),nt.addEventListener("sessionend",Pu),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(M,L);let V=nt.enabled===!0&&nt.isPresenting===!0,G=I!==null&&(j===null||V)&&I.begin(R,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,j),S=$.get(M,E.length),S.init(L),S.state.textureUnits=Xt.getTextureUnits(),E.push(S),ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ke.setFromArrayCamera(L):te.setFromProjectionMatrix(ve,Tn,L.reversedDepth),Mn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Mn),T=lt.get(M,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Cc(At,L,-1/0,R.sortObjects)}Cc(M,L,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(qt,Te),Sn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Sn&&wt.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&Z.beginShadows();let H=S.state.shadowsArray;if(at.render(H,M,L),be===!0&&Z.endShadows(),(G&&I.hasRenderPass())===!1){let At=T.opaque,ht=T.transmissive;if(S.setupLights(),L.isArrayCamera){let yt=L.cameras;if(ht.length>0)for(let Lt=0,Gt=yt.length;Lt<Gt;Lt++){let ee=yt[Lt];Du(At,ht,M,ee)}Sn&&wt.render(M);for(let Lt=0,Gt=yt.length;Lt<Gt;Lt++){let ee=yt[Lt];Lu(T,M,ee,ee.viewport)}}else ht.length>0&&Du(At,ht,M,L),Sn&&wt.render(M),Lu(T,M,L)}j!==null&&B===0&&(Xt.updateMultisampleRenderTarget(j),Xt.updateRenderTargetMipmap(j)),G&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),dt.resetDefaultState(),W=-1,Q=null,E.pop(),E.length>0?(S=E[E.length-1],Xt.setTextureUnits(S.state.textureUnits),be===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Cc(M,L,V,G){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let At=L.isArrayCamera?ke:te;if(!M.frustumCulled||M.intersectsFrustum(At)){G&&Ge.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ve);let ht=tt.update(M),yt=M.material;yt.visible&&T.push(M,ht,yt,V,Ge.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let At=L.isArrayCamera?ke:te;if(!M.frustumCulled||M.intersectsFrustum(At)){let ht=tt.update(M),yt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ge.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ge.copy(ht.boundingSphere.center)),Ge.applyMatrix4(M.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let Lt=ht.groups;for(let Gt=0,ee=Lt.length;Gt<ee;Gt++){let Ct=Lt[Gt],jt=yt[Ct.materialIndex];jt&&jt.visible&&T.push(M,ht,jt,V,Ge.z,Ct,L)}}else yt.visible&&T.push(M,ht,yt,V,Ge.z,null,L)}}}let ct=M.children;for(let At=0,ht=ct.length;At<ht;At++)Cc(ct[At],L,V,G)}function Lu(M,L,V,G){let{opaque:H,transmissive:ct,transparent:At}=M;S.setupLightsView(V),be===!0&&Z.setGlobalState(R.clippingPlanes,V),G&&ot.viewport(mt.copy(G)),H.length>0&&qa(H,L,V),ct.length>0&&qa(ct,L,V),At.length>0&&qa(At,L,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Du(M,L,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Ct=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new xn(1,1,{generateMipmaps:!0,type:Ct?Wn:ln,minFilter:cs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ct=S.state.transmissionRenderTarget[G.id],At=G.viewport||mt;ct.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),yt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(q),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),Sn&&wt.render(V);let Gt=R.toneMapping;R.toneMapping=ei;let ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),be===!0&&Z.setGlobalState(R.clippingPlanes,G),qa(M,V,G),Xt.updateMultisampleRenderTarget(ct),Xt.updateRenderTargetMipmap(ct),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let jt=0,Ee=L.length;jt<Ee;jt++){let pe=L[jt],{object:fe,geometry:Xe,material:Rt,group:Qe}=pe;if(Rt.side===on&&fe.layers.test(G.layers)){let ae=Rt.side;Rt.side=De,Rt.needsUpdate=!0,Nu(fe,V,G,Xe,Rt,Qe),Rt.side=ae,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(ct),Xt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,yt,Lt),R.setClearColor(q,ut),ee!==void 0&&(G.viewport=ee),R.toneMapping=Gt}function qa(M,L,V){let G=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ct=M.length;H<ct;H++){let At=M[H],{object:ht,geometry:yt,group:Lt}=At,Gt=At.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),ht.layers.test(V.layers)&&Nu(ht,L,V,yt,Gt,Lt)}}function Nu(M,L,V,G,H,ct){O!==null&&H.isNodeMaterial&&O.setObject(M,H),M.onBeforeRender(R,L,V,G,H,ct),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,L,V,G,M,ct),H.transparent===!0&&H.side===on&&H.forceSinglePass===!1?(H.side=De,H.needsUpdate=!0,R.renderBufferDirect(V,L,G,H,M,ct),H.side=ki,H.needsUpdate=!0,R.renderBufferDirect(V,L,G,H,M,ct),H.side=on):R.renderBufferDirect(V,L,G,H,M,ct),M.onAfterRender(R,L,V,G,H,ct)}function Uu(M){let L=0;for(let V of M)V.texture!==null&&L++;return L}function br(M,L,V){L.isScene!==!0&&(L=pn);let G=zt.get(M),H=S.state.lights,ct=S.state.shadowsArray,At=H.state.version,ht=K.getParameters(M,H.state,ct,L,V,S.state.lightProbeGridArray),yt=K.getProgramCacheKey(ht),Lt=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let Gt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=A.get(M.envMap||G.environment,Gt),G.envMapRotation=G.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Lt===void 0&&(M.addEventListener("dispose",Jt),Lt=new Map,G.programs=Lt,G.programVariants=new Map);let ee=Lt.get(yt);if(ee!==void 0){if(G.currentProgram===ee&&G.lightsStateVersion===At)return Ou(M,ht),ee}else ht.uniforms=K.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,V,ht),M.onBeforeCompile(ht,R),ee=K.acquireProgram(ht,yt),Lt.set(yt,ee),G.uniforms=ht.uniforms;let Ct=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=Z.uniform),Ou(M,ht),G.needsLights=Jp(M),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Uu(S.state.lightProbeGridArray),G.currentProgram=ee,G.uniformsList=null,ee}function Yp(M,L,V,G,H){let ct=zt.get(M),At=ct.currentProgram.id+","+G+","+H,ht=ct.programVariants.get(At);return ht===void 0?(ht=br(M,L,V),ct.programVariants.set(At,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=G,ct.toneMapping=H),ht}function Fu(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Ou(M,L){let V=zt.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function $p(M,L,V,G,H){L.isScene!==!0&&(L=pn),Xt.resetTextureUnits();let ct=L.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,ht=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Lt=A.get(G.envMap||At,yt),Gt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ee=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,pe=ei;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=R.toneMapping);let fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Xe=fe!==void 0?fe.length:0,Rt=zt.get(G),Qe=S.state.lights;if(be===!0&&(Mn===!0||M!==Q)){let me=M===Q&&G.id===W;Z.setState(G,M,me)}let ae=!1,ji=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Qe.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Lt||G.fog===!0&&Rt.fog!==ct||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Z.numPlanes||Rt.numIntersection!==Z.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==ee||Rt.morphTargets!==Ct||Rt.morphNormals!==jt||Rt.morphColors!==Ee||Rt.morphTargetsCount!==Xe||Rt.numLightProbeGrids!==Uu(S.state.lightProbeGridArray)?ae=!0:(Rt.outputColorSpace!==ht||Rt.toneMapping!==pe)&&(ji=!0):(ae=!0,Rt.__version=G.version);let qe=Rt.currentProgram;(ae===!0||ji===!0)&&(qe=ji===!0?Yp(G,L,H,ht,pe):br(G,L,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,qe,Rt));let Ya=!1,Ai=!1,Qi=!1,se=qe.getUniforms(),Be=Rt.uniforms;if(ot.useProgram(qe.program)&&(Ya=!0,Ai=!0,Qi=!0),G.id!==W&&(W=G.id,Ai=!0),Ya||Q!==M){ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",M.projectionMatrix),se.setValue(U,"viewMatrix",M.matrixWorldInverse);let Le=se.map.cameraPosition;Le!==void 0&&Le.setValue(U,Ln.setFromMatrixPosition(M.matrixWorld)),Me.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,Ai=!0,Qi=!0)}if(Rt.needsLights&&(Qe.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",Qe.state.sunShadowMap,Xt),Qe.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",Qe.state.directionalShadowMap,Xt),Qe.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",Qe.state.spotShadowMap,Xt),Qe.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",Qe.state.pointShadowMap,Xt)),H.isSkinnedMesh){se.setOptional(U,H,"bindMatrix"),se.setOptional(U,H,"bindMatrixInverse");let me=H.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),se.setValue(U,"boneTexture",me.boneTexture,Xt))}H.isBatchedMesh&&(se.setOptional(U,H,"batchingTexture"),se.setValue(U,"batchingTexture",H._matricesTexture,Xt),se.setOptional(U,H,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",H._indirectTexture,Xt),se.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",H._colorsTexture,Xt));let Nn=V.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&C.update(H,V,qe),(Ai||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,se.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(Be.envMapIntensity.value=L.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Rv()),Ai){if(se.setValue(U,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Zp(Be,Qi),ct&&G.fog===!0&&rt.refreshFogUniforms(Be,ct),rt.refreshMaterialUniforms(Be,G,vt,Ut,S.state.transmissionRenderTarget[M.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let me=b,Le=0;for(let $n of S.state.lightProbeGridArray)$n.texture!==null&&(me.textures[Le]=$n.texture,me.min[Le]=$n.boundingBox.min,me.max[Le]=$n.boundingBox.max,me.resolution[Le]=$n.resolution,me.intensity[Le]=$n.intensity,Le++);for(let $n in me)me[$n].length=Le;Be.probesSH.value=me.textures,Be.probesMin.value=me.min,Be.probesMax.value=me.max,Be.probesResolution.value=me.resolution,Be.probesIntensity.value=me.intensity}or.upload(U,Fu(Rt),Be,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(or.upload(U,Fu(Rt),Be,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&se.setValue(U,"center",H.center),se.setValue(U,"modelViewMatrix",H.modelViewMatrix),se.setValue(U,"normalMatrix",H.normalMatrix),se.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let me=G.uniformsGroups;for(let Le=0,$n=me.length;Le<$n;Le++){let zu=me[Le];gt.update(zu,qe),gt.bind(zu,qe)}}return qe}function Zp(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Jp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,L,V){let G=zt.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),zt.get(M.texture).__webglTexture=L,zt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=zt.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){j=M,J=L,B=V;let G=null,H=!1,ct=!1;if(M){let ht=zt.get(M);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),mt.copy(M.viewport),bt.copy(M.scissor),pt=M.scissorTest,ot.viewport(mt),ot.scissor(bt),ot.setScissorTest(pt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Xt.setupRenderTarget(M);else if(ht.__hasExternalTextures)Xt.rebindTextures(M,zt.get(M.texture).__webglTexture,zt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Gt=M.depthTexture;if(ht.__boundDepthTexture!==Gt){if(Gt!==null&&zt.has(Gt)&&(M.width!==Gt.image.width||M.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(M)}}let yt=M.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Lt=zt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Lt[L])?G=Lt[L][V]:G=Lt[L],H=!0):M.samples>0&&Xt.useMultisampledRTT(M)===!1?G=zt.get(M).__webglMultisampledFramebuffer:Array.isArray(Lt)?G=Lt[V]:G=Lt,mt.copy(M.viewport),bt.copy(M.scissor),pt=M.scissorTest}else mt.copy(Bt).multiplyScalar(vt).round(),bt.copy(de).multiplyScalar(vt).round(),pt=_e;if(V!==0&&(G=D),ot.bindFramebuffer(U.FRAMEBUFFER,G)&&ot.drawBuffers(M,G),ot.viewport(mt),ot.scissor(bt),ot.setScissorTest(pt),H){let ht=zt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ht.__webglTexture,V)}else if(ct){let ht=L;for(let yt=0;yt<M.textures.length;yt++){let Lt=zt.get(M.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,V,ht)}}else if(M!==null&&V!==0){let ht=zt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,V)}W=-1};function Bu(M){let L=zt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Me.textureFormatReadable(M.format),L.__typeReadable=Me.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,G,H,ct,At,ht=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt){let Lt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,yt);try{let Gt=M.textures[ht],ee=Gt.format,Ct=Gt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let jt=Bu(Gt);if(jt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-G&&V>=0&&V<=M.height-H&&U.readPixels(L,V,G,H,st.convert(ee),st.convert(Ct),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,G,H,ct,At,ht=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=M.width-G&&V>=0&&V<=M.height-H){let Lt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,yt);let Gt=M.textures[ht],ee=Gt.format,Ct=Gt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let jt=Bu(Gt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(L,V,G,H,st.convert(ee),st.convert(Ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await af(U,pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ee),U.deleteSync(pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let G=Math.pow(2,-V),H=Math.floor(M.image.width*G),ct=Math.floor(M.image.height*G),At=L!==null?L.x:0,ht=L!==null?L.y:0;Xt.setTexture2D(M,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,At,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,G=null,H=0,ct=0){let At,ht,yt,Lt,Gt,ee,Ct,jt,Ee,pe=M.isCompressedTexture?M.mipmaps[ct]:M.image;if(V!==null)At=V.max.x-V.min.x,ht=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Gt=V.min.y,ee=V.isBox3?V.min.z:0;else{let se=Math.pow(2,-H);At=Math.floor(M.width*se),ht=Math.floor(M.height*se),M.isDataArrayTexture?yt=pe.depth:M.isData3DTexture?yt=Math.floor(pe.depth*se):yt=1,Lt=0,Gt=0,ee=0}G!==null?(Ct=G.x,jt=G.y,Ee=G.z):(Ct=0,jt=0,Ee=0);let fe=st.convert(L.format),Xe=st.convert(L.type),Rt;L.isData3DTexture?(Xt.setTexture3D(L,0),Rt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xt.setTexture2DArray(L,0),Rt=U.TEXTURE_2D_ARRAY):(Xt.setTexture2D(L,0),Rt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Qe=ot.getParameter(U.UNPACK_ROW_LENGTH),ae=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),ji=ot.getParameter(U.UNPACK_SKIP_PIXELS),qe=ot.getParameter(U.UNPACK_SKIP_ROWS),Ya=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);let Ai=M.isDataArrayTexture||M.isData3DTexture,Qi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let se=zt.get(M),Be=zt.get(L),Nn=zt.get(se.__renderTarget),me=zt.get(Be.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Le=0;Le<yt;Le++)Ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(M).__webglTexture,H,ee+Le),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(L).__webglTexture,ct,Ee+Le)),U.blitFramebuffer(Lt,Gt,Lt+At,Gt+ht,Ct,jt,Ct+At,jt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||zt.has(M)){let se=zt.get(M),Be=zt.get(L);ot.bindFramebuffer(U.READ_FRAMEBUFFER,z),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let Nn=0;Nn<yt;Nn++)Ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,H,ee+Nn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,H),Qi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,ct,Ee+Nn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,ct),H!==0?U.blitFramebuffer(Lt,Gt,Lt+At,Gt+ht,Ct,jt,Ct+At,jt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Qi?U.copyTexSubImage3D(Rt,ct,Ct,jt,Ee+Nn,Lt,Gt,At,ht):U.copyTexSubImage2D(Rt,ct,Ct,jt,Lt,Gt,At,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Rt,ct,Ct,jt,Ee,At,ht,yt,fe,Xe,pe.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,ct,Ct,jt,Ee,pe.width,pe.height,yt,fe,pe.data):U.texSubImage3D(Rt,ct,Ct,jt,Ee,At,ht,yt,fe,Xe,pe):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,Ct,jt,At,ht,fe,Xe,pe.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,Ct,jt,pe.width,pe.height,fe,pe.data):U.texSubImage2D(U.TEXTURE_2D,ct,Ct,jt,At,ht,fe,Xe,pe);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Qe),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,ji),ot.pixelStorei(U.UNPACK_SKIP_ROWS,qe),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Ya),ct===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ot.unbindTexture()},this.initRenderTarget=function(M){zt.get(M).__webglFramebuffer===void 0&&Xt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xt.setTextureCube(M,0):M.isData3DTexture?Xt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xt.setTexture2DArray(M,0):Xt.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){J=0,B=0,j=null,ot.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function $f(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Yf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let m=Yf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Yf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new we(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Cv=new Float64Array(1),DS=new Int32Array(Cv.buffer);var nc=new Li(new Uint8Array([120,120,120,255,190,190,190,255,236,236,236,255,255,255,255,255]),4,1);nc.minFilter=nc.magFilter=xe;nc.needsUpdate=!0;var Kf=(i={})=>new Qr({vertexColors:!0,gradientMap:nc,...i}),Wi=Kf(),Qh=Kf({side:on}),Zf=new Ht,Jf=new He,FS=new Je,tc=new F,ec=new F,Iv=new F(0,1,0),P=(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,l=a)=>new Ht().compose(new F(i,t,e),new He().setFromEuler(new Je(n,s,r)),new F(a,o,l)),jh=new Map,vi=(i,t)=>{if(!jh.has(i)){let e=t();e.deleteAttribute("uv"),jh.set(i,e)}return jh.get(i)},ft={ball:(i=12,t=9)=>vi(`s${i},${t}`,()=>new gi(1,i,t)),dome:(i=12,t=6)=>vi(`d${i},${t}`,()=>new gi(1,i,t,0,Math.PI*2,0,Math.PI/2)),cyl:(i=1,t=10)=>vi(`c${i},${t}`,()=>new Ui(i,1,1,t)),cone:(i=10)=>vi(`k${i}`,()=>new as(1,1,i)),box:()=>vi("b",()=>new Ni(1,1,1)),ring:(i=.1,t=14,e=6.2832)=>vi(`t${i},${t},${e}`,()=>new jr(1,i,6,t,e)),blob:(i=1)=>vi(`i${i}`,()=>{let t=new Jr(1,i);return Pv(t)}),plane:()=>vi("p",()=>new sn(1,1)),prism:()=>vi("r",()=>new Ui(1,1,1,3))};function Pv(i){let t=i.attributes.position.count;return i.setIndex(Array.from({length:t},(e,n)=>n)),i}var Fe=class{constructor(t){this.list=[],this.base=t??new Ht}add(t,e,n,s=-1){let r=t.clone();r.attributes.uv&&r.deleteAttribute("uv"),n&&r.applyMatrix4(n),r.applyMatrix4(this.base);let a=r.attributes.position.count,o=new Tt(e),l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=o.r,l[c*3+1]=o.g,l[c*3+2]=o.b;if(r.setAttribute("color",new we(l,3)),s>=0){let c=new Uint16Array(a*4),h=new Float32Array(a*4);for(let d=0;d<a;d++)c[d*4]=s,h[d*4]=1;r.setAttribute("skinIndex",new we(c,4)),r.setAttribute("skinWeight",new we(h,4))}return this.list.push(r),this}limb(t,e,n,s,r,a=-1,o=9){tc.set(...t),ec.set(...e);let l=tc.distanceTo(ec);Jf.setFromUnitVectors(Iv,ec.clone().sub(tc).normalize()),Zf.compose(tc.clone().add(ec).multiplyScalar(.5),Jf,new F(1,1,1));let c=new Ui(s,n,l,o,1);return this.add(c,r,Zf.clone(),a)}at(t,e){let n=this.base;return this.base=n.clone().multiply(t),e(this),this.base=n,this}geometry(){let t=$f(this.list);return this.list=[],t}mesh(t=Wi){let e=new ue(this.geometry(),t);return e.matrixAutoUpdate=!0,e}},tu=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var ya=Math.PI*2,va=ft.ball(10,8),cn=ft.ball(7,5),Dt=ft.box();function ic(i,t,e,n=6,s=.8,r=0,a=1){i.at(P(t,0,e,0,r,0,a),()=>{let o=[0,0,0];for(let l=1;l<=7;l++){let c=l/7,h=[s*c*c,n*c,0];i.limb(o,h,.2-.09*((l-1)/7),.21-.09*c,l%2?"#8a6a4a":"#7a5b3e",-1,7),o=h}for(let l=0;l<10;l++){let c=l/10*ya,h=l%2?"#2f8f3a":"#47a83f";i.at(P(o[0],o[1],o[2],0,c,0),()=>{i.add(cn,h,P(0,.12,.7,.05,0,0,.24,.05,.8)),i.add(cn,h,P(0,-.22,1.75,.62,0,0,.27,.045,.8))})}for(let l=0;l<4;l++)i.add(cn,"#6b8f2a",P(o[0]+Math.cos(l*1.6)*.2,o[1]-.18,Math.sin(l*1.6)*.2,0,0,0,.15))})}function jf(i,t,e,n=1,s=0){i.at(P(t,0,e,0,s,0,n),()=>{i.limb([0,0,0],[0,1.5,0],.17,.12,"#a9b665",-1,7);for(let r=0;r<7;r++)i.at(P(0,1.45,0,0,r*.9,0),()=>{let a=.95-r%3*.3;i.add(cn,r%2?"#5cb338":"#7ac943",P(0,a*.75,.62,-a,0,0,.27,.035,.9))});i.add(cn,"#7b2d43",P(.24,1.15,.12,0,0,.3,.1,.2,.1))})}function hr(i,t,e,n=1,s=["#2f7d32","#3d9440","#58ad4a"],r=Math.random){i.at(P(t,0,e,0,r()*ya,0,n),()=>{i.limb([0,0,0],[.1,1.9,0],.28,.17,"#6b4a30",-1,7),i.limb([.05,1.3,0],[.8,2.3,.2],.12,.07,"#6b4a30",-1,6),i.limb([.05,1.4,0],[-.7,2.4,-.2],.12,.07,"#6b4a30",-1,6),[[0,3.1,0,1.25],[.95,2.6,.3,.85],[-.95,2.7,-.2,.9],[.2,2.6,.9,.8],[-.1,2.7,-.9,.8],[.3,3.8,.1,.8]].forEach(([o,l,c,h],d)=>i.add(ft.blob(1),s[d%s.length],P(o,l,c,d,d*2,0,h,h*.8,h)))})}function sc(i,t,e,n=0,s=1,r="#c58b57"){i.at(P(t,0,e,0,n,0,s),()=>{i.add(Dt,"#9c6b42",P(0,.14,0,0,0,0,4,.28,3.1)),i.add(Dt,r,P(0,1.05,0,0,0,0,3.4,1.7,2.5)),i.add(Dt,"#4a2c1a",P(0,.92,1.26,0,0,0,.75,1.3,.06));for(let o of[1,-1])i.add(Dt,"#5b3820",P(o*1.1,1.15,1.26,0,0,0,.55,.5,.06)),i.add(Dt,"#e8c79a",P(o*1.1,.62,1.265,0,0,0,.7,.12,.05));for(let o=-5;o<=5;o++)i.add(cn,"#fff4d6",P(o*.31,.38,1.27,0,0,0,.06,.06,.02));let a=ft.cone(4);i.add(a,"#d1a24c",P(0,2.62,0,0,Math.PI/4,0,3.05,1.55,2.5)),i.add(a,"#b98a3a",P(0,2.08,0,0,Math.PI/4,0,3.2,.5,2.65)),i.add(Dt,"#a87a30",P(0,3.3,0,0,0,0,.9,.16,.2))})}function Qf(i,t,e,n,s,r="#5aa9c9",a="#c2503a"){i.at(P(t,0,e,0,n,0,s),()=>{i.add(Dt,"#a7a29a",P(0,.15,0,0,0,0,7.6,.3,3.4)),i.add(Dt,r,P(0,1.2,0,0,0,0,7,1.9,2.6));for(let o=-14;o<=14;o++)i.add(Dt,"#ffffff",P(o*.24,1.2,1.31,0,0,0,.03,1.86,.02));for(let o of[-2.4,0,2.4])i.add(Dt,"#3b2a20",P(o,1,1.33,0,0,0,.7,1.45,.05)),i.add(Dt,"#ffe9a8",P(o+1.2,1.35,1.33,0,0,0,.6,.6,.05));for(let o of[1,-1])i.add(Dt,a,P(0,2.62,o*.86,o*.5,0,0,7.7,.08,2.05));for(let o=-10;o<=10;o++)i.add(Dt,"#9c3d2b",P(o*.37,2.67,.88,.5,0,0,.05,.07,2.05))})}function eu(i,t,e,n=1){i.at(P(t,0,e,0,0,0,n),()=>{i.add(ft.dome(12,6),"#e0b04a",P(0,0,0,0,0,0,1.25,1.5,1.25)),i.add(ft.cone(12),"#d19d35",P(0,1.75,0,0,0,0,1,1.1,1)),i.add(ft.ring(.05,14),"#b9852a",P(0,.8,0,Math.PI/2,0,0,1.1)),i.limb([0,1.8,0],[0,2.7,0],.05,.04,"#6b4a30")})}function nu(i,t,e,n=0,s="#f2ede4",r="#5a3622"){i.at(P(t,0,e,0,n,0),()=>{i.add(va,s,P(0,.92,0,0,0,0,.4,.4,.78)),i.add(va,r,P(.2,1.05,-.2,0,0,0,.24,.26,.32)),i.add(va,r,P(-.2,1,.3,0,0,0,.23,.24,.24));for(let[a,o]of[[.2,.5],[-.2,.5],[.2,-.5],[-.2,-.5]])i.limb([a,.75,o],[a,0,o],.09,.07,s,-1,6);i.limb([0,1.05,.6],[0,1.4,.98],.2,.17,s,-1,8),i.add(va,s,P(0,1.42,1.12,.3,0,0,.19,.19,.3)),i.add(cn,"#e7a99a",P(0,1.34,1.38,0,0,0,.14,.12,.09));for(let a of[1,-1])i.limb([a*.12,1.55,1.02],[a*.27,1.8,1.02],.04,.015,"#e8dcc0",-1,5),i.add(cn,s,P(a*.27,1.48,1,0,0,0,.12,.05,.05)),i.add(cn,"#1a1210",P(a*.15,1.48,1.26,0,0,0,.035));i.limb([0,1.15,-.74],[0,.55,-.86],.03,.02,s,-1,5),i.add(cn,r,P(0,.5,-.86,0,0,0,.06,.11,.06))})}function ds(i,t,e,n,s=0,r=1,a="#4a2f20",o="#e8263c",l=!0){i.at(P(t,e,n,0,s,0,r),()=>{if(i.add(ft.ring(.2,18,Math.PI),a,P(0,1.15,0,0,0,Math.PI,2.3,1.2,3.1)),i.add(ft.ring(.06,18,Math.PI),o,P(0,1.18,0,0,0,Math.PI,2.15,.98,11)),i.add(Dt,"#8a6240",P(0,.42,0,0,0,0,2.6,.06,.95)),l){i.add(ft.cyl(1,14),"#c9a25a",P(-.1,.55,0,0,0,Math.PI/2,.62,1.4,.56));for(let c of[-.6,0,.6])i.add(ft.ring(.05,14),"#8f6a2c",P(-.1+c,.55,0,0,Math.PI/2,0,.57,.63,.6))}})}function fs(i,t,e,n=0,s=["#f0287a","#ffb800","#0a9aa5"],r=1){i.at(P(t,0,e,0,n,0,r),()=>{let a=(o,l)=>{i.add(ft.ring(.07,20),"#1a1a1a",P(o,.48,l,0,Math.PI/2,0,.45)),i.add(ft.ring(.04,20),"#d8dde2",P(o,.48,l,0,Math.PI/2,0,.4));for(let c=0;c<4;c++)i.add(Dt,"#c9ced4",P(o,.48,l,c*.785,0,0,.012,.8,.015))};a(.52,-.45),a(-.52,-.45),a(0,1.35),i.limb([0,.48,1.35],[0,1.12,1.08],.03,.03,s[2],-1,6),i.limb([0,.95,1.12],[0,.55,.1],.035,.035,s[2],-1,6),i.limb([0,.9,.55],[0,.55,.1],.03,.03,s[2],-1,6),i.limb([-.28,1.15,1.02],[.28,1.15,1.02],.025,.025,"#c9ced4",-1,6),i.add(Dt,"#2a1a14",P(0,1,.55,0,0,0,.16,.06,.26)),i.add(Dt,s[0],P(0,.62,-.4,0,0,0,.92,.22,.8)),i.add(Dt,"#fff4d6",P(0,.74,-.4,0,0,0,.96,.03,.84)),i.add(Dt,s[2],P(0,.84,-.32,0,0,0,.84,.16,.52)),i.add(Dt,s[1],P(0,1.12,-.66,-.15,0,0,.86,.5,.1)),i.add(ft.dome(14,7),s[0],P(0,1.18,-.55,-.35,0,0,.55,.78,.62));for(let o of[-.75,-.35,.05])i.add(ft.ring(.05,14,Math.PI),s[1],P(0,1.2,-.52,o,0,0,.55,.78,.6));i.add(Dt,s[1],P(0,.6,-.86,0,0,0,.92,.44,.04)),i.add(Dt,s[2],P(0,.6,-.88,0,0,0,.8,.34,.03));for(let o=0;o<6;o++)i.add(cn,"#ff5d8f",P(Math.cos(o*1.047)*.1,.6+Math.sin(o*1.047)*.1,-.9,0,0,0,.065,.065,.02));i.add(cn,"#ffe066",P(0,.6,-.91,0,0,0,.055,.055,.02))})}function iu(i,t,e,n,s,r,a,o=Math.random){i.at(P(t,0,e),()=>{i.add(Dt,a,P(0,s/2,0,0,0,0,n,s,r));let l="#"+new Tt(a).multiplyScalar(.72).getHexString();i.add(Dt,l,P(0,s+.08,0,0,0,0,n+.2,.16,r+.2));let c=Math.floor(s/1.7),h=Math.max(2,Math.floor(n/1.25)),d=Math.max(2,Math.floor(r/1.3));for(let u=1;u<c;u++){let p=u*1.7+.6;i.add(Dt,l,P(0,p-.75,0,0,0,0,n+.1,.08,r+.1));let m=(v,f,g)=>i.at(P(v,p,f,0,g,0),()=>{if(i.add(Dt,"#fff4d6",P(0,0,0,0,0,0,.72,.96,.05)),i.add(Dt,o()<.35?"#ffd76a":"#2d5d6e",P(0,0,.02,0,0,0,.56,.8,.05)),i.add(Dt,o()<.5?"#2f7d5b":"#8a3d2a",P(-.42,0,.1,0,.9,0,.3,.84,.03)),o()<.3){i.add(Dt,l,P(0,-.52,.28,0,0,0,.95,.07,.55));for(let _=-4;_<=4;_++)i.add(Dt,"#3a3a44",P(_*.11,-.25,.53,0,0,0,.02,.5,.02))}});for(let v=0;v<h;v++)m((v-(h-1)/2)*(n/h),r/2+.01,0);for(let v of[1,-1])for(let f=0;f<d;f++)m(v*(n/2+.01),(f-(d-1)/2)*(r/d),v*Math.PI/2)}o()<.6&&i.add(ft.cyl(1,12),"#1d1d22",P(n*.2,s+.65,0,0,0,0,.5,1,.5))})}function tp(i,t,e,n=1){let s="#ef6f8f",r="#c94a6d",a="#ffe7d1";i.at(P(t,0,e,0,0,0,n),()=>{i.add(Dt,a,P(0,.3,0,0,0,0,19,.6,6)),i.add(Dt,s,P(0,3,-.4,0,0,0,18,5,4.6)),i.add(Dt,s,P(0,3.6,.8,0,0,0,5.4,6.2,4)),i.add(Dt,a,P(0,5.6,-.4,0,0,0,18.4,.25,5)),i.add(Dt,a,P(0,3,-.4,0,0,0,18.3,.18,4.9)),i.add(Dt,a,P(0,6.8,.8,0,0,0,5.8,.25,4.4));for(let o=0;o<2;o++)for(let l=-7;l<=7;l++){if(Math.abs(l)<2)continue;let c=l*1.18,h=1.75+o*2.5;i.add(Dt,"#6b2740",P(c,h,1.93,0,0,0,.62,1.3,.06)),i.add(ft.cyl(1,12),"#6b2740",P(c,h+.65,1.93,Math.PI/2,0,0,.31,.06,.31)),i.add(Dt,a,P(c+.59,h+.1,1.97,0,0,0,.12,2,.1))}for(let o of[-1.5,0,1.5])for(let l of[2.4,5])i.add(Dt,"#6b2740",P(o,l,2.83,0,0,0,.8,1.5,.06)),i.add(ft.cyl(1,12),"#6b2740",P(o,l+.75,2.83,Math.PI/2,0,0,.4,.06,.4));i.add(ft.cyl(1,16),r,P(0,7.5,.8,0,0,0,1.9,1.3,1.9)),i.add(ft.cyl(1,16),a,P(0,8.2,.8,0,0,0,2.05,.18,2.05)),i.add(ft.dome(18,9),s,P(0,8.25,.8,0,0,0,1.95,2.3,1.95)),i.limb([0,10.5,.8],[0,11.6,.8],.09,.03,"#ffd166");for(let o=0;o<7;o++)i.add(Dt,a,P(0,.55-o*.08,3+o*.42,0,0,0,4+o*.5,.1,.45))})}function ep(i,t,e,n="#e8263c",s="#fff4d6"){i.at(P(t,0,e),()=>{i.limb([0,0,0],[.15,2.5,0],.05,.04,"#e9dcc0",-1,6);for(let r=0;r<8;r++){let a=new as(1.5,.6,3,1,!1,r*Math.PI/4,Math.PI/4);i.add(a,r%2?n:s,P(.15,2.5,0,0,0,-.08))}for(let r of[-.75,.75])i.add(Dt,"#9a6b3f",P(r,.34,.5,0,0,0,.62,.07,1.1)),i.add(Dt,"#9a6b3f",P(r,.62,-.28,-.75,0,0,.62,.07,.85)),i.add(Dt,n,P(r,.4,.5,0,0,0,.5,.07,1.05)),i.add(Dt,n,P(r,.68,-.26,-.75,0,0,.5,.07,.8))})}function rc(i,t,e,n=0){i.at(P(t,0,e,0,n,0),()=>{for(let s of[1.3,-1.3])for(let r of[.8,-.8])i.limb([s,0,r],[s,2.3,r],.06,.05,"#c9a25a",-1,6);i.add(Dt,"#8d9aa5",P(0,2.42,0,.12,0,0,3.1,.07,2.2));for(let s=-7;s<=7;s++)i.add(Dt,"#a9b5bf",P(s*.21,2.46,0,.12,0,0,.07,.06,2.2));i.add(Dt,"#a4703f",P(0,.85,.75,0,0,0,2.6,.08,.6)),i.add(Dt,"#c78f55",P(0,.42,.85,0,0,0,2.55,.8,.06)),i.add(va,"#8a939c",P(-.7,1.05,.75,0,0,0,.2,.17,.2)),i.limb([-.55,1.08,.75],[-.35,1.24,.75],.04,.02,"#8a939c",-1,5);for(let s=0;s<4;s++)i.add(ft.cyl(.8,8),"#c8641e",P(-.2+s*.17,.96,.8,0,0,0,.055,.13,.055));for(let s=0;s<9;s++)i.add(Dt,["#e8263c","#ffb800","#1f9e4b","#2e6fd0"][s%4],P(-1.1+s*.27,1.95-s%2*.12,.85,0,0,.06,.18,.28,.05));i.add(ft.cyl(1,10),"#e8b84a",P(.9,1.05,.75,0,0,0,.13,.32,.13)),i.add(Dt,"#8a5a33",P(0,.38,1.75,0,0,0,2.2,.07,.32));for(let s of[.9,-.9])i.add(Dt,"#6b4527",P(s,.18,1.75,0,0,0,.07,.36,.28))})}function np(i,t,e){i.add(Dt,"#9a6b3f",P(t,.36,e,0,0,0,.42,.07,4.3));for(let n of[1.8,0,-1.8])i.add(Dt,"#734c2b",P(t,.17,e+n,0,0,0,.36,.34,.08))}function su(i,t,e,n=1,s=Math.random){i.at(P(t,0,e,0,s()*ya,0,n),()=>{i.limb([0,.8,0],[.15,3.1,.1],.17,.11,"#5d4a3a",-1,6);for(let r=0;r<7;r++){let a=r*.9;i.limb([Math.cos(a)*.95,0,Math.sin(a)*.95],[Math.cos(a)*.45,.75,Math.sin(a)*.45],.05,.06,"#6a5443",-1,5),i.limb([Math.cos(a)*.45,.75,Math.sin(a)*.45],[0,1.15,0],.06,.08,"#6a5443",-1,5)}[[0,3.5,0,1.2],[.9,3.1,.2,.8],[-.8,3.2,-.3,.85],[.1,4.1,.2,.75]].forEach(([r,a,o,l],c)=>i.add(ft.blob(1),c%2?"#2f6b4a":"#24573d",P(r,a,o,c,c,0,l,l*.62,l)))})}function ru(i,t,e,n=1,s=Math.random){i.at(P(t,0,e,0,s()*ya,0,n),()=>{for(let r=0;r<8;r++)i.at(P(0,0,0,0,r*.785,0),()=>{i.add(cn,r%2?"#3f8a4d":"#2f7241",P(0,.95,.35,.3,0,0,.13,1.05,.04)),i.add(cn,r%2?"#3f8a4d":"#2f7241",P(0,1.9,1,.95,0,0,.15,.75,.04))})})}function Ma(i,t,e,n=2.4,s=.6,r="#fff4d6"){let a=document.createElement("canvas");a.width=512,a.height=Math.round(512*s/n);let o=a.getContext("2d");o.fillStyle=t,o.fillRect(0,0,a.width,a.height),o.strokeStyle=r,o.lineWidth=9,o.strokeRect(12,12,a.width-24,a.height-24),o.fillStyle=e,o.textAlign="center",o.textBaseline="middle";let l=a.height*.56;do o.font=`700 ${l}px "Baloo Da 2"`,l*=.94;while(o.measureText(i).width>a.width-60);o.fillText(i,a.width/2,a.height*.54);let c=new pi(a);return c.colorSpace=ze,c.anisotropy=4,new ue(new sn(n,s),new Ie({map:c}))}function ip(i=2){let t=document.createElement("canvas");t.width=200,t.height=120;let e=t.getContext("2d");e.fillStyle="#006a4e",e.fillRect(0,0,200,120),e.fillStyle="#f42a41",e.beginPath(),e.arc(90,60,40,0,ya),e.fill();let n=new pi(t);n.colorSpace=ze;let s=new sn(i,i*.6,12,1);s.translate(i/2,0,0);let r=new ue(s,new Fi({map:n,side:on})),a=s.attributes.position.array.slice();return r.userData.tick=o=>{let l=s.attributes.position;for(let c=0;c<l.count;c++){let h=a[c*3];l.setZ(c,Math.sin(o*5-h*3.2)*.13*h)}l.needsUpdate=!0},r}var Qt=.03333333333333333,le=4,Se=6,Xi=15,Sa=16,sp=4,rp=8,ba={intro:3.4,ready:1.5,result:2.5},yi={raider:4.35,defender:3.85,idle:3.2,tired:3.7},Mi=[{id:0,name:"পদ্মা",color:"#e8263c"},{id:1,name:"মেঘনা",color:"#0aa5b5"}],Dv=["free","lunge","dodge","dive","hold","held","stun","out"],it=Object.fromEntries(Dv.map((i,t)=>[i,t])),au={low:.1,medium:.5,high:1},ac=["😂","😎","😡","😭","👏"],ur=8,Si=[{id:"gram",name:"গ্রামের মাঠ",sub:"ধান কাটা শেষ, খেলা শুরু"},{id:"cox",name:"কক্সবাজার",sub:"ঢেউয়ের পাশে হাডুডু"},{id:"dhaka",name:"পুরান ঢাকা",sub:"গলির ভিতর মহারণ"},{id:"cha",name:"সিলেটের চা বাগান",sub:"চায়ের আগে এক দান"},{id:"sundarban",name:"সুন্দরবন",sub:"মামা কিন্তু দেখতেছে"}],Nv=[2,5],Uv=["বল্টু","মন্টু মিয়া","কুদ্দুস","টাইগার সুমন","মোখলেস","গেদু","নান্টু","জব্বার","হাশেম","রকি ভাই","শাকিল","বাবু ভাই","লাল মিয়া","পল্টু","সোহাগ","মফিজ","রাসেল","ঝন্টু","কাশেম","মতিন"],Fv=["জরিনা","টুনি","মর্জিনা","ফুলি","ময়না","শেফালি"];function ap(i,t=Math.random){let e=c=>c.map(h=>[t(),h]).sort((h,d)=>h[0]-d[0]).map(h=>h[1]),n=i.filter(Boolean),s=c=>e(c.filter(h=>!n.some(d=>d.name===h))),r=s(Uv),a=s(Fv),o=Array.from({length:ur},(c,h)=>h),l=e(o.filter(c=>!n.some(h=>h.look===c)));return i.map(c=>{if(c)return{name:c.name,look:c.look,bot:!1};let h=l.pop()??Math.floor(t()*ur);return{name:(Nv.includes(h)?a:r).pop(),look:h,bot:!0}})}var op=i=>i&1,hn=i=>i===0?1:-1,un=(i,t,e)=>i<t?t:i>e?e:i;function Ea(i){let e=[...String(i??"").normalize("NFC").replace(/[\p{Cc}\p{Co}\p{Cn}\u2028\u2029\u202a-\u202e\u2066-\u2069<>]/gu,"").replace(/\s+/g," ").trim()].slice(0,14).join("").trim();return/[\p{L}\p{N}\p{S}\p{P}]/u.test(e)?e:""}var dr=ft.box(),vn=ft.ball(7,5);function Ov(i,t="#fff8e6"){let n=(le*2+1.6)*80,s=(Se*2+1.6)*80,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=tu(7),l=new Tt(i);a.clearRect(0,0,n,s);let c=_=>"#"+l.clone().multiplyScalar(_).getHexString();a.fillStyle=c(1),a.beginPath(),a.roundRect(18,18,n-36,s-36,60),a.fill(),a.globalCompositeOperation="source-atop";for(let _=0;_<520;_++)a.globalAlpha=.1+o()*.12,a.fillStyle=c(o()<.5?.86:1.1),a.beginPath(),a.ellipse(o()*n,o()*s,8+o()*46,4+o()*20,o()*3,0,7),a.fill();a.globalAlpha=1;let h=_=>(_+le+.8)*80,d=_=>(_+Se+.8)*80;a.strokeStyle=t,a.lineCap="round",a.lineJoin="round";let u=(_,w)=>{for(let[b,T]of[[1.35,.35],[1,.95]])a.globalAlpha=T,a.lineWidth=w*b,a.beginPath(),_.forEach(([S,x],E)=>E?a.lineTo(h(S)+(o()-.5)*3,d(x)+(o()-.5)*3):a.moveTo(h(S),d(x))),a.stroke()},p=(_,w,b,T,S=14)=>Array.from({length:S+1},(x,E)=>[_+(b-_)*E/S,w+(T-w)*E/S]);u([...p(-le,-Se,le,-Se),...p(le,-Se,le,Se),...p(le,Se,-le,Se),...p(-le,Se,-le,-Se)],9),u(p(-le,0,le,0),13),a.save(),a.translate(h(0),d(0)),a.globalAlpha=.9,a.fillStyle=t,a.lineWidth=5;let m=(_,w,b,T,S=0)=>{for(let x=0;x<_;x++)a.save(),a.rotate((x+S)/_*Math.PI*2),a.beginPath(),a.moveTo(w,0),a.quadraticCurveTo((w+b)/2,-T,b,0),a.quadraticCurveTo((w+b)/2,T,w,0),a.stroke(),a.restore()},v=(_,w,b)=>{for(let T=0;T<_;T++){let S=T/_*Math.PI*2;a.beginPath(),a.arc(Math.cos(S)*w,Math.sin(S)*w,b,0,7),a.fill()}};a.beginPath(),a.arc(0,0,13,0,7),a.fill(),m(8,18,56,20),m(12,60,98,20,.5),v(12,72,4),v(24,108,4.5),a.restore(),a.globalAlpha=1;let f=new pi(r);f.colorSpace=ze,f.anisotropy=8;let g=new ue(new sn(le*2+1.6,Se*2+1.6).rotateX(-Math.PI/2),new Fi({map:f,transparent:!0}));return g.position.y=.012,g.receiveShadow=!0,g.renderOrder=1,g}function Bv(i,t,e){let n=new gi(140,24,16),s=n.attributes.position,r=new Float32Array(s.count*3),a=new Tt(i),o=new Tt(t),l=new Tt(e),c=new Tt;for(let d=0;d<s.count;d++){let u=s.getY(d)/140;u>.28?c.lerpColors(o,a,Math.min(1,(u-.28)/.5)):c.lerpColors(l,o,Math.max(0,u)/.28),r.set([c.r,c.g,c.b],d*3)}n.setAttribute("color",new we(r,3));let h=new ue(n,new Ie({vertexColors:!0,side:De,fog:!1,depthWrite:!1}));return h.renderOrder=-10,h}function zv(i,t=120){let e=new ue(new rs(t,40).rotateX(-Math.PI/2),new Fi({color:i}));return e.receiveShadow=!0,e}function lp(i,t,e,n,s){let r=new Rn({uniforms:{t:{value:0},a:{value:new Tt(e)},b:{value:new Tt(n)},f:{value:new Tt(s)},fogc:{value:new Tt},len:{value:t}},vertexShader:"varying vec2 p; varying float dz; uniform float t; void main(){ vec3 q=position; p=q.xz; q.y+=sin(q.x*.35+t*1.3)*.08+sin(q.z*.6-t*1.7)*.1; vec4 m=modelViewMatrix*vec4(q,1.); dz=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 p; varying float dz; uniform float t,len; uniform vec3 a,b,f,fogc;
      void main(){ float e=(len*.5-p.y); float w=sin(p.y*1.6+t*1.6+sin(p.x*.5+t*.6)*1.3+sin(p.x*1.3)*.4);
      vec3 c=mix(a,b,smoothstep(-.2,.9,w)*.55+exp(-e*.12)*.5); c=mix(c,f,step(.93,w)*.75);
      float shore=e-(1.1+sin(t*.8)*.9+sin(p.x*.7+t*.5)*.35); c=mix(c,f,smoothstep(.5,0.,abs(shore))*.9); if(shore<-.45) discard;
      c=mix(c,fogc,smoothstep(38.,120.,dz)); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}),a=new ue(new sn(i,t,60,40).rotateX(-Math.PI/2),r);return a.userData.tick=o=>{r.uniforms.t.value=o},a}var cp=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new pi(i)},Ra,ou=(i,t,e=1)=>{Ra??=cp();let n=new Wr(new $s({map:Ra,color:i,blending:rr,transparent:!0,opacity:e,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n};function oc(i,t,e=7,n=24){let s=new Fe;for(let a=0;a<e;a++){let o=(t()-.5)*130,l=-40-t()*50,c=2+t()*3;for(let h=0;h<5;h++)s.add(ft.blob(1),i,P(o+(h-2)*c*.9,n+t()*9+h%2*c*.35,l,0,h,0,c*(1-Math.abs(h-2)*.2),c*.55,c*.7))}let r=s.mesh(new Ie({vertexColors:!0,fog:!1}));return r.userData.tick=a=>{r.position.x=Math.sin(a*.02)*14},r}function wa(i,t,e){let n=[[-6.1,5.6],[-6.4,1.9],[-6.4,-2],[-6.4,-6],[-5.2,-7.8],[-1.8,-8],[1.8,-8],[5.2,-7.8],[6.4,-6],[6.4,-2],[6.4,1.9],[6.1,5.6]],s=2.5,r=0;n.forEach(([a,o],l)=>{if(i.limb([a,0,o],[a,s+.15,o],.05,.04,"#cfae62",-1,6),!l)return;let[c,h]=n[l-1],d=7,u=null;for(let p=0;p<=d;p++){let m=p/d,v=s-Math.sin(m*Math.PI)*.42,f=[c+(a-c)*m,v,h+(o-h)*m];if(u&&i.limb(u,f,.012,.012,"#6b4a30",-1,4),p&&p<d){let g=Math.atan2(a-c,o-h)+Math.PI/2,_=t[r++%t.length];e?i.add(vn,_,P(f[0],f[1]-.08,f[2],0,0,0,.07)):i.add(ft.cone(3),_,P(f[0],f[1]-.19,f[2],Math.PI,g,0,.17,.36,.02))}u=f}})}function Ta(i,t,e=()=>!1){let n=[];for(let _=0;_<3;_++)for(let w=0;w<17;w++)n.push([(w-8)*.86+(i()-.5)*.4,-8.9-_*.95+(i()-.5)*.3,_*.16]);for(let _ of[1,-1])for(let w=0;w<2;w++)for(let b=0;b<12;b++)n.push([_*(7.5+w*.95+(i()-.5)*.3),-6.8+b*.95+(i()-.5)*.4,w*.14]);let s=n.filter(_=>i()<.9&&!e(_[0],_[1])),r=new Fe;r.add(ft.cyl(.72,9),"#ffffff",P(0,.55,0,0,0,0,.24,1.1,.18)),r.add(vn,"#ffffff",P(0,1.05,0,0,0,0,.23,.14,.17));for(let _ of[1,-1])r.limb([_*.2,1.05,0],[_*.4,1.42,.05],.055,.05,"#ffffff",-1,5);let a=new Fe;a.add(ft.ball(9,7),"#ffffff",P(0,1.42,0,0,0,0,.2)),a.add(ft.dome(9,5),"#2a1a14",P(0,1.45,-.02,-.25,0,0,.215));for(let _ of[1,-1])a.add(vn,"#201410",P(_*.07,1.43,.185,0,0,0,.026)),a.add(vn,"#ffffff",P(_*.41,1.47,.05,0,0,0,.065));a.add(vn,"#5b1420",P(0,1.33,.175,0,0,0,.055,.035,.02));let o=new fi(r.geometry(),Wi,s.length),l=new fi(a.geometry(),Wi,s.length),c=["#b0774a","#c28a58","#cf9763","#dcaa78"],h=new Ht,d=new He,u=new Je,p=new F,m=new F,v=new Tt,f=s.map(([_,w,b],T)=>(o.setColorAt(T,v.set(t[i()*t.length|0])),l.setColorAt(T,v.set(c[i()*4|0])),{x:_,y:b,z:w,a:Math.atan2(-_*.8,-w),ph:i()*6.3,sp:5+i()*4,k:.86+i()*.26})),g=new An;return g.add(o,l),o.frustumCulled=l.frustumCulled=!1,g.userData.tick=(_,w)=>{f.forEach((b,T)=>{let S=Math.max(0,Math.sin(_*b.sp+b.ph))*(.05+w*.34);m.set(b.x,b.y+S,b.z),d.setFromEuler(u.set(0,b.a+Math.sin(_*1.3+b.ph)*.12,Math.sin(_*b.sp*.5+b.ph)*(.03+w*.1))),p.set(b.k,b.k,b.k),h.compose(m,d,p),o.setMatrixAt(T,h),l.setMatrixAt(T,h)}),o.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0},g}var lc=["#f4f0e6","#e8b84a","#d9632a","#2e8b8b","#7b3f98","#c8385a","#3c7dc4","#5b9e47"],Aa=["#e8263c","#ffb800","#0aa5b5","#1f9e4b","#f0287a"],kv={gram(i,t){let e=new Fe,n=["#e3b944","#9cc04a","#d8ac38","#7db343","#e9c75a","#8aba48"];for(let a=0;a<7;a++)for(let o=0;o<3;o++){let l=(a-3)*13+o%2*5,c=-34-o*13;e.add(dr,n[(a*2+o*3)%6],P(l,.12,c,0,0,0,12.2,.28,11.8));for(let h=0;h<9;h++)e.add(dr,n[(a+o)%6],P(l,.36,c-5+h*1.25,0,0,0,11.6,.3,.35))}sc(e,-10.5,-16.5,.45,1.15),sc(e,-16.8,-12,.95,1.05,"#b97d4b"),Qf(e,9.5,-19,-.28,1.05),eu(e,-5.2,-16.4,1.1),eu(e,14.8,-9.8,1.25);for(let[a,o,l,c]of[[-13.4,-20,8,.2],[-7.2,-21.5,9.2,2.6],[15.5,-20.5,8.6,3],[18.5,-14,7.6,2.4],[-20.5,-17,9,.6],[3.2,-23,8.4,1.2],[-12.4,1.6,7.6,.4],[13.2,.4,8,2.9]])ic(e,a,o,l,1+t(),c);for(let[a,o]of[[-13.2,-13.4],[-14.4,-14.4],[5.2,-17],[6.1,-17.9],[15.8,-5.4],[-12.6,-5.2]])jf(e,a,o,1.1+t()*.5,t()*6);hr(e,.4,-19.8,1.75,void 0,t),hr(e,-22,-24,2.1,void 0,t),hr(e,22,-25,2.2,void 0,t),hr(e,-15.6,-4.2,1.5,void 0,t),hr(e,16.6,3.2,1.5,void 0,t),nu(e,11.6,-12.6,-.7),nu(e,13.2,-14,-1.9,"#8a5636","#f2ede4"),rc(e,-10.6,-8.4,.85),e.limb([4.6,0,-13.2],[4.6,6.4,-13.2],.07,.05,"#e9e4d6"),wa(e,Aa),i.add(e.mesh());let s=ip(2.3);s.position.set(4.65,5.65,-13.2),i.add(s);let r=Ma("বাকি চাহিয়া লজ্জা দিবেন না","#e8263c","#ffe066",2.9,.55);r.position.set(-9.77,2.12,-7.62),r.rotation.y=.85,i.add(r),i.add(Ta(t,lc),oc("#ffffff",t))},cox(i,t){let e=new Fe;ds(e,-13,.1,-13.6,.5,1.15),ds(e,12.8,.1,-14.4,-.7,1.25,"#2b4a5c","#ffb800"),ds(e,-19,0,-11,1.2,1.05,"#5b2a2a","#0aa5b5");for(let[d,u,p]of[[-10.8,-3.2,"#e8263c"],[-11.6,1.6,"#0a7fa5"],[10.9,-4.2,"#ff7a00"],[11.8,.6,"#1f9e4b"],[-15.4,-5.6,"#f0287a"],[15.6,-6.2,"#0a7fa5"]])ep(e,d,u,p);for(let d=0;d<7;d++)ic(e,-17-t()*9,-4+d*2.2,7+t()*2.5,1.6,t()*6),ic(e,17+t()*9,-4+d*2.2,7+t()*2.5,1.6,3+t());for(let d=0;d<26;d++)e.add(vn,["#fff2dd","#f2b8a0","#e9d3b0"][d%3],P((t()-.5)*34,.03,-9-t()*7,0,t()*6,0,.09,.05,.11));e.add(ft.blob(2),"#4f9a63",P(-62,-4,-58,0,.4,0,30,17,16)),e.add(ft.blob(2),"#5fae6d",P(-40,-5,-70,0,1,0,20,12,12)),wa(e,Aa),i.add(e.mesh());let n=lp(170,90,"#0d7f9c","#39c4c8","#ffffff");n.position.set(0,.03,-61),i.add(n);let s=new ue(new rs(7,40),new Ie({color:"#fff0a8",fog:!1}));s.position.set(15,10.5,-112);let r=ou("#ff9d4a",74,.75);r.position.copy(s.position),r.position.z-=1,i.add(r,s);let a=new Fe;ds(a,0,0,0,.3,1.5,"#3a2620");let o=a.mesh(),l=o.clone();i.add(o,l);let c=new Fe;c.add(ft.ball(10,7),"#ff5a36",P(0,.16,0,0,0,0,.24,.13,.17));for(let d of[1,-1]){for(let u=0;u<3;u++)c.limb([d*.18,.15,(u-1)*.1],[d*.36,0,(u-1)*.15],.025,.012,"#e0431f",-1,4);c.add(vn,"#ff7a52",P(d*.28,.24,.17,0,0,0,.085)),c.limb([d*.07,.25,.1],[d*.08,.37,.12],.015,.015,"#ff5a36",-1,4),c.add(vn,"#1a1210",P(d*.08,.39,.12,0,0,0,.035))}let h=c.mesh();i.add(h),i.userData.extra=d=>{o.position.set(-26+Math.sin(d*.05)*9,.05+Math.sin(d)*.12,-46),o.rotation.z=Math.sin(d*.9)*.06,l.position.set(24-Math.sin(d*.04)*11,.05+Math.sin(d+2)*.12,-60);let u=Math.sin(d*.23);h.position.set(u*6.5,Math.abs(Math.sin(d*14))*.03,-7.35)},i.add(Ta(t,["#ffffff","#ff7a00","#0aa5b5","#f0287a","#ffe066","#5b9e47","#3c7dc4"],(d,u)=>u<-10.4),oc("#ffd9c2",t,8,20))},dhaka(i,t){let e=new Fe,n=["#e9a15b","#d9705a","#8fb8a8","#e8cf8a","#b98ac0","#7fb0cf","#d98c9a"];for(let c of[1,-1]){let h=7;for(let d=0;d<6;d++){let u=4.4+t()*1.6,p=6.5+(d*7+(c>0?3:0))%4*1.7;iu(e,c*(13.2+t()*.5),h-u/2,6,p,u-.15,n[(d*2+(c>0?1:4))%7],t),h-=u}}tp(e,0,-31,1.05);for(let c of[1,-1])iu(e,c*15.5,-31,8,9,6,n[c>0?2:0],t);let s=[["#f0287a","#ffb800","#0a9aa5"],["#1f9e4b","#ff5d8f","#e8263c"],["#2e6fd0","#ffd166","#e8263c"],["#e8263c","#ffe066","#1f9e4b"],["#7b2cbf","#ffb800","#0aa5b5"]];fs(e,-8.6,-12.4,.7,s[0],1.15),fs(e,-5.8,-13.6,.35,s[1],1.15),fs(e,8.4,-12.3,-.6,s[2],1.15),fs(e,5.6,-14,-.25,s[3],1.15),fs(e,9.4,3.6,-2.2,s[4],1.1),fs(e,-9.4,4.6,2.1,s[3],1.1),rc(e,8.9,-8.8,-1.05);let r=[[-9.3,-1],[-9.3,-11],[-9.3,-20],[9.3,-4],[9.3,-14],[9.3,-23]];for(let[c,h]of r)e.limb([c,0,h],[c,6.6,h],.12,.09,"#8d8a86",-1,7),e.add(dr,"#6e6b68",P(c,6.1,h,0,0,0,1.5,.1,.1)),e.add(ft.cyl(1,8),"#55585c",P(c+.3,5.5,h,0,0,0,.22,.6,.22));let a=(c,h,d)=>{let u=c;for(let p=1;p<=8;p++){let m=p/8,v=[c[0]+(h[0]-c[0])*m,c[1]+(h[1]-c[1])*m-Math.sin(m*Math.PI)*d,c[2]+(h[2]-c[2])*m];e.limb(u,v,.018,.018,"#17151a",-1,3),u=v}};for(let c=0;c<26;c++){let h=c%2?0:3,d=(c>>1)%2,u=r[h+d],p=c%5===0?r[(h+3)%6+d]:r[h+d+1];a([u[0]+(t()-.5)*1.2,5.6+t()*.7,u[1]],[p[0]+(t()-.5)*1.2,5.6+t()*.7,p[1]],.4+t()*1.1)}wa(e,["#ffe066","#ff5d8f","#7af0ff","#b6ff7a"],!0),i.add(e.mesh());for(let[c,h,d,u,p,m,v]of[["ফ্লেক্সিলোড ও বিকাশ","#e2136e","#ffffff",-10.05,3.1,-7,3.4],["নিউ স্টাইল সেলুন","#0a5c8a","#ffe066",-10.05,2.9,-12.4,3.2],["মামা হালিম","#c8102e","#fff4d6",10.05,3,-6.2,2.9],["ঘুড়ি ও নাটাই ঘর","#1f7a3d","#ffe066",10.05,3.2,-12,3.2],["আস্তে চলুন, সামনে খেলা","#ffd000","#1a1a1a",10.05,2.8,1.2,3.6]]){let f=Ma(c,h,d,v,.75);f.position.set(u,p,m),f.rotation.y=u<0?Math.PI/2:-Math.PI/2,i.add(f)}let o=Ma("মামা চা স্টল","#0a7f86","#ffe066",2.6,.5);o.position.set(8.16,2.12,-8.39),o.rotation.y=-1.05,i.add(o);let l=Aa.map((c,h)=>{let d=new Fe;d.add(ft.cone(4),c,P(0,.45,0,0,0,0,.75,.9,.03)),d.add(ft.cone(4),"#fff4d6",P(0,-.3,0,Math.PI,0,0,.75,.6,.03));for(let p=0;p<5;p++)d.add(dr,c,P(0,-.75-p*.24,0,0,0,p%2?.7:-.7,.2,.05,.02));let u=d.mesh(Qh);return u.scale.setScalar(1.5),i.add(u),u});i.userData.extra=c=>l.forEach((h,d)=>{let u=c*(.22+d*.03)+d*1.7;h.position.set((d-2)*9+Math.sin(u)*4,13.5+d%3*2.4+Math.sin(u*1.7)*1.5,-26-d*2),h.rotation.z=Math.sin(u*2.3)*.5}),i.add(Ta(t,lc,(c,h)=>Math.abs(c)>8.2||h<-10.6&&Math.abs(c)>4.4),oc("#ffc9a3",t,6,26))},cha(i,t){let e=new Fe,n=[[-26,-34,24,9],[6,-44,30,12],[34,-36,24,10],[-52,-56,34,17],[30,-74,44,21],[-14,-78,40,19],[66,-58,32,15]];n.forEach(([d,u,p,m],v)=>e.add(ft.ball(26,14),["#4e9a3b","#5aa843","#478f3a"][v%3],P(d,-.6,u,0,0,0,p,m,p*.72)));for(let[d,u,p]of[[-14,-15,1.6],[14.8,-17,1.8],[-18,-4,1.5],[17.5,-3,1.6],[3,-26,1.5]])e.at(P(d,0,u,0,0,0,p),()=>{e.limb([0,0,0],[.2,3.6,0],.13,.09,"#8b7357",-1,6),e.limb([.1,2.4,0],[1,3.6,.1],.06,.04,"#8b7357",-1,5);for(let[m,v,f,g]of[[.2,4,0,1.3],[1.1,3.8,.1,.8],[-.7,3.7,.1,.8]])e.add(ft.blob(1),"#79b84a",P(m,v,f,0,m,0,g,g*.38,g))});rc(e,-10.2,-9.4,.8),sc(e,13.2,-11,-.7,1);for(let[d,u,p]of[[-13,-20.5,"#e8263c"],[-8.6,-21.6,"#ffb800"],[9.4,-22,"#f0287a"],[15,-22.4,"#0aa5b5"],[2,-20.6,"#ff7a00"]])e.at(P(d,.35,u),()=>{e.add(ft.cone(9),p,P(0,.65,0,0,0,0,.42,1.4,.36)),e.add(vn,"#a66f45",P(0,1.45,.03,0,0,0,.19)),e.add(ft.dome(8,5),p,P(0,1.47,-.03,-.3,0,0,.22)),e.add(ft.cyl(1.3,9),"#c9a25a",P(0,1.05,-.36,.2,0,0,.2,.55,.2)),e.add(vn,"#7cc24a",P(0,1.35,-.42,0,0,0,.26,.12,.26))});wa(e,Aa),i.add(e.mesh());let s=(d,u)=>{let p=0;for(let[m,v,f,g]of n){let _=((d-m)/f)**2+((u-v)/(f*.72))**2;_<1&&(p=Math.max(p,g*Math.sqrt(1-_)-.6))}return p},r=[];for(let d=0;d<17;d++)for(let u=-30;u<=30;u++){let p=-15.4-d*1.75,m=u*1.28+d%2*.5+Math.sin(d*.8+u*.12)*.7;Math.abs(m)>26+d||p>-20&&(m>9&&m<17||m<-11&&m>-17)||(u+d*3)%13===0||r.push([m,s(m,p),p])}for(let d of[1,-1])for(let u=0;u<11;u++)for(let p=0;p<4;p++)r.push([d*(12.2+p*1.7),0,-12+u*1.7]);let a=new Fe;a.add(ft.dome(7,4),"#ffffff",P(0,0,0,0,0,0,.78,.72,.68));let o=new fi(a.geometry(),Wi,r.length),l=new Ht,c=new Tt;r.forEach(([d,u,p],m)=>{let v=.9+t()*.25;l.makeScale(v,v,v).setPosition(d,u-.05,p),o.setMatrixAt(m,l),o.setColorAt(m,c.set(["#3f9a35","#53ad3c","#6cc048","#348a33"][t()*4|0]))}),i.add(o);let h=Ma("সাত রঙের চা","#7b2cbf","#ffe066",2.6,.52);h.position.set(-9.42,2.12,-8.64),h.rotation.y=.8,i.add(h),i.add(Ta(t,lc,(d,u)=>d<-7&&u<-8),oc("#ffffff",t,9,18))},sundarban(i,t){let e=new Fe;for(let _=0;_<30;_++){let w=_%2?1:-1;su(e,w*(11.6+t()*12),4-t()*24,1.2+t()*.7,t)}for(let _=0;_<26;_++)su(e,(t()-.5)*70,-42-t()*12,1.7+t()*.9,t);for(let _=0;_<26;_++){let w=_%2?1:-1;ru(e,w*(9.8+t()*6),3-t()*17,.9+t()*.5,t)}for(let _=0;_<9;_++)ru(e,-20+_*5+t()*2,-13.4-t()*1.5,.75+t()*.3,t);for(let _=0;_<90;_++){let w=(t()-.5)*32,b=-11.5-t()*3.5;e.add(ft.cone(5),"#6a5746",P(w,.16,b,0,0,(t()-.5)*.3,.05,.4,.05))}ds(e,-7.6,0,-17.4,.25,1.2,"#4a3226"),ds(e,9.2,0,-19.4,-.3,1.3,"#3a2a30","#ffb800");let n=[[-6.4,-6],[6.4,-6],[-6.4,1.9],[6.4,1.9],[-1.8,-8],[1.8,-8]];for(let[_,w]of n)e.add(ft.cyl(.8,8),"#2b2b30",P(_,2.72,w,0,0,0,.11,.08,.11)),e.add(ft.ball(8,6),"#ffd873",P(_,2.88,w,0,0,0,.12,.15,.12)),e.add(ft.cone(8),"#2b2b30",P(_,3.08,w,0,0,0,.13,.12,.13));wa(e,Aa),i.add(e.mesh());let s=n.map(([_,w])=>{let b=ou("#ffb347",2.6,.8);return b.position.set(_,2.88,w),i.add(b),b}),r=lp(120,34,"#123b52","#2a6d7f","#bfe6e2");r.position.set(0,.02,-31.5),i.add(r);let a=new ue(new rs(6,36),new Ie({color:"#fdf3cf",fog:!1}));a.position.set(-20,30,-104);let o=ou("#9fc4ff",60,.55);o.position.copy(a.position),o.position.z-=1,i.add(o,a);let l=new Fe,c="#f28c28",h="#1c1310";l.add(ft.ball(14,10),c,P(0,0,0,0,0,0,.62,.55,.5)),l.add(ft.ball(10,8),"#fff4e0",P(0,-.2,.32,0,0,0,.32,.23,.26)),l.add(vn,"#d9607a",P(0,-.08,.57,0,0,0,.085,.06,.05));for(let _ of[1,-1]){l.add(ft.ball(8,6),c,P(_*.45,.45,0,0,0,0,.18,.18,.1)),l.add(vn,"#fff4e0",P(_*.45,.45,.07,0,0,0,.1,.1,.05));for(let w=0;w<3;w++)l.add(dr,h,P(_*(.5-w*.02),.12-w*.19,.27-w*.02,0,_*.9,_*.25,.24,.05,.05));l.add(vn,"#fff4e0",P(_*.22,.2,.42,0,0,0,.1,.07,.05))}for(let _=-1;_<=1;_++)l.add(dr,h,P(_*.13,.42,.34,-.7,0,0,.05,.2,.05));let d=l.mesh();d.scale.setScalar(1.25);let u=[1,-1].map(_=>{let w=new ue(new gi(.075,8,6),new Ie({color:"#d8ff5a"}));return w.position.set(_*.21,.11,.47),d.add(w),w});i.add(d);let p=70,m=new Float32Array(p*3),v=Array.from({length:p},()=>[(t()-.5)*30,.6+t()*4,-14+t()*16,t()*6]),f=new Ce;f.setAttribute("position",new we(m,3)),Ra??=cp();let g=new qr(f,new Qs({map:Ra,color:"#e2ff70",size:.42,transparent:!0,blending:rr,depthWrite:!1}));g.frustumCulled=!1,i.add(g),i.userData.extra=_=>{v.forEach(([S,x,E,I],R)=>{let N=Math.sin(_*2+I*3)>-.3?0:-20;m[R*3]=S+Math.sin(_*.5+I)*1.4,m[R*3+1]=x+Math.sin(_*.9+I*2)*.5+N,m[R*3+2]=E+Math.cos(_*.4+I)*1.4}),f.attributes.position.needsUpdate=!0;let w=_*.11%3,b=Math.sin(_*.11%1*Math.PI),T=w<1?-1:w<2?1:.35;d.position.set(T*9.6,-.9+Math.min(1,b*1.7)*2.1,-12.2),d.rotation.set(.12,-T*.55,Math.sin(_*1.5)*.12),u.forEach(S=>{S.scale.y=Math.sin(_*1.9)>.96?.1:1}),s.forEach((S,x)=>{S.material.opacity=.7+Math.sin(_*7+x*2)*.08})},i.add(Ta(t,lc))}},Gv={gram:{sky:["#3f9fe0","#9fd8f2","#fdf0c8"],ground:"#86b84a",court:"#cf9d5e",fog:["#dcecc8",40,120],hemi:["#dff2ff","#b99a5a",1.5],sun:["#fff0cf",2.5,[7,13,6]]},cox:{sky:["#4a5fb0","#ff9a76","#ffd79a"],ground:"#ecd0a0",court:"#dcb87e",fog:["#ffc79a",50,150],hemi:["#ffd9c0","#c99a72",1.5],sun:["#ffc98a",2.6,[6,9,-7]]},dhaka:{sky:["#5a4a9e","#f08a6a","#ffd08a"],ground:"#8f7f78",court:"#c4795a",fog:["#f3b48c",34,95],hemi:["#ffdcc4","#8d6a72",1.6],sun:["#ffd6a0",2.3,[-7,12,5]]},cha:{sky:["#58b0dd","#bfe6ea","#f4fbe6"],ground:"#6fae45",court:"#c46d45",fog:["#dff1df",26,105],hemi:["#eefaff","#7fa85a",1.6],sun:["#fff6da",2.3,[6,14,5]]},sundarban:{sky:["#0b1440","#1f3a6e","#3d6b86"],ground:"#55694c",court:"#b98f5c",fog:["#24425c",24,90],hemi:["#a9c4ff","#8a7358",1.75],sun:["#ffdca0",2.1,[-5,13,6]]}};function hp(i){let t=new An,e=tu(i.length*977+i.charCodeAt(0)),n=Gv[i];t.add(Bv(...n.sky),zv(n.ground),Ov(n.court));let s=new Fe;for(let a of[1,-1])for(let o of[3.1,-3.1])np(s,a*(le+1.4),o);t.add(s.mesh()),kv[i](t,e);let r=[];return t.traverse(a=>{a.userData.tick&&r.push(a.userData.tick),a.isMesh&&a.material?.uniforms?.fogc&&a.material.uniforms.fogc.value.set(n.fog[0])}),t.userData.update=(a,o)=>{for(let l of r)l(a,o);t.userData.extra?.(a)},t.userData.env=n,t}function up(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&e!==Wi&&e!==Qh&&(e.map&&e.map!==Ra&&e.map.dispose(),e.dispose()),t.dispose?.()})}var St={hips:0,torso:1,head:2,uaL:3,laL:4,uaR:5,laR:6,thL:7,shL:8,thR:9,shR:10,eyes:11,mouth:12,tail:13},dp=[["hips",-1,0,.62,0],["torso",0,0,.7,0],["head",1,0,1.13,.01],["uaL",1,.215,1.03,0],["laL",3,.3,.82,0],["uaR",1,-.215,1.03,0],["laR",5,-.3,.82,0],["thL",0,.105,.6,0],["shL",7,.12,.33,0],["thR",0,-.105,.6,0],["shR",9,-.12,.33,0],["eyes",2,0,1.4,.25],["mouth",2,0,1.255,.26],["tail",2,0,1.44,-.26]],Hv=["#b0774a","#c28a58","#cf9763","#a06a42","#dcaa78"];var Vv=[{skin:0,hair:"short",face:"mustache",extra:"band",cloth:["#2f6b3c","#f4d35e"]},{skin:1,hair:"spiky",extra:"none",cloth:["#27408b","#e8e2cf"]},{skin:4,hair:"braids",girl:!0,extra:"none",cloth:["#ffb703","#ffb703"]},{skin:2,hair:"grey",face:"beard",extra:"neck",cloth:["#f1ead8","#7a7f8a"]},{skin:1,hair:"bald",face:"mustache",fat:1.3,extra:"neck",cloth:["#6d2e46","#e9c46a"]},{skin:2,hair:"bun",girl:!0,extra:"flower",cloth:["#7b2cbf","#7b2cbf"]},{skin:3,hair:"quiff",extra:"shades",cloth:["#1d1d28","#e63946"]},{skin:3,hair:"curly",extra:"none",cloth:["#d9632a","#fff1d0"]}];function Wv(i,t){let e=Vv[i],n=new Fe,s=Hv[e.skin],[r,a]=e.cloth,o=Mi[t].color,l="#fff4d6",c=e.fat??1,h=e.hair==="grey"?"#d9d6cf":"#1c1412",d=new Tt(s).multiplyScalar(.72),u=ft.ball(14,10),p=ft.ball(8,6);for(let f of[1,-1]){let g=f>0?St.thL:St.thR,_=f>0?St.shL:St.shR,w=e.girl?r:s;if(n.limb([f*.105,.6,0],[f*.12,.33,0],.1,.078,w,g),n.add(u,w,P(f*.12,.33,0,0,0,0,.078),_),n.limb([f*.12,.33,0],[f*.12,.09,0],e.girl?.088:.074,e.girl?.098:.052,w,_),n.add(u,s,P(f*.125,.052,.05,0,f*.12,0,.072,.052,.125),_),!e.girl){n.limb([f*.1,.64,0],[f*.118,.375,0],.13*Math.sqrt(c),.145,r,g,12);for(let b of[.4,.5])n.add(ft.ring(.09,16),a,P(f*.113,b,0,Math.PI/2,0,0,.142),g)}}n.add(u,r,P(0,.63,0,0,0,0,.215*c,.14,.175*c),St.hips),e.girl||n.add(u,a,P(.05,.71,.16*c,0,0,0,.05,.04,.035),St.hips),n.add(u,o,P(0,.8,.01*c,0,0,0,.205*c,.17,.165*(c*1.08)),St.torso),n.add(u,o,P(0,.96,0,0,0,0,.215,.15,.15),St.torso),e.girl&&n.limb([0,.52,0],[0,.78,0],.26,.19,o,St.torso,14),n.add(ft.ring(.16,18),l,P(0,1.075,.005,Math.PI/2,0,0,.1,.09,.1),St.torso),e.girl?n.add(ft.ring(.08,22),l,P(0,.545,0,Math.PI/2,0,0,.252,.252,.22),St.torso):n.add(ft.ring(.1,22),l,P(0,.85,.01*c,Math.PI/2,0,0,.196*c,.158*c*1.08,.24),St.torso),n.limb([0,1.04,0],[0,1.17,.01],.075,.07,s,St.torso);for(let f of[1,-1]){let g=f>0?St.uaL:St.uaR,_=f>0?St.laL:St.laR;n.add(u,e.girl?o:s,P(f*.215,1.03,0,0,0,0,.076),g),n.limb([f*.215,1.03,0],[f*.3,.82,0],.066,.056,e.girl?o:s,g),n.add(u,s,P(f*.3,.82,0,0,0,0,.056),_),n.limb([f*.3,.82,0],[f*.34,.6,0],.055,.043,s,_),n.add(u,s,P(f*.348,.555,.008,0,0,0,.06,.068,.05),_),n.add(p,s,P(f*.31,.565,.04,0,0,0,.026,.036,.026),_)}if(!e.girl)n.add(ft.ring(.14,12),"#14100e",P(.27,.9,0,Math.PI/2,.38,0,.066),St.uaL),n.add(ft.box(),"#d9dde2",P(.33,.9,.02,0,0,.38,.03,.045,.045),St.uaL);else for(let f of[.63,.655])n.add(ft.ring(.14,12),f>.64?"#ffd166":"#ef476f",P(-.335,f,0,Math.PI/2,0,0,.055),St.laR);n.add(ft.ball(20,14),s,P(0,1.38,.01,0,0,0,.29,.275,.27),St.head),n.add(u,s,P(0,1.27,.06,0,0,0,.2,.14,.18),St.head);for(let f of[1,-1])n.add(p,s,P(f*.285,1.36,0,0,0,0,.045,.07,.05),St.head);n.add(p,d,P(0,1.335,.285,0,0,0,.042,.036,.036),St.head);for(let f of[1,-1])n.add(u,"#ffffff",P(f*.105,1.4,.235,0,f*.3,0,.07,.082,.04),St.eyes),n.add(p,"#17100d",P(f*.1,1.398,.268,0,f*.3,0,.036,.046,.022),St.eyes),n.add(p,"#ffffff",P(f*.1+.014,1.418,.288,0,0,0,.012),St.eyes),n.add(p,h,P(f*.108,1.5,.245,.2,f*.35,f*-.22,.072,e.girl?.012:.02,.02),St.head);if(n.add(p,"#5b1420",P(0,1.245,.247,0,0,0,.06,.026,.024),St.mouth),e.face==="mustache")for(let f of[1,-1])n.add(p,h,P(f*.055,1.292,.272,0,f*.35,f*-.25,.07,.026,.028),St.head),n.add(p,h,P(f*.125,1.3,.245,0,f*.6,f*.7,.04,.017,.02),St.head);if(e.face==="beard"){n.add(u,h,P(0,1.17,.13,.25,0,0,.17,.14,.13),St.head);for(let f of[1,-1])n.add(p,h,P(f*.06,1.292,.268,0,f*.35,f*-.2,.07,.026,.028),St.head),n.add(p,h,P(f*.2,1.24,.13,0,0,f*.3,.06,.11,.09),St.head)}let m=(f=.3,g=1.4,_=-.02)=>n.add(ft.dome(18,8),h,P(0,g,_,-.22,0,0,f,f*.98,f*.97),St.head),v=(f,g,_,w,b=0,T=0)=>n.add(p,h,P(f,g,_,b,0,T,w,w*.8,w),St.head);switch(e.hair){case"short":case"grey":m(),n.add(u,h,P(0,1.4,-.1,0,0,0,.285,.23,.2),St.head);break;case"spiky":m();for(let f=0;f<9;f++){let g=f*.7;n.add(ft.cone(6),h,P(Math.sin(g)*.15,1.66-f%3*.03,Math.cos(g)*.12-.02,Math.cos(g)*.7,0,-Math.sin(g)*.7,.075,.2,.075),St.head)}break;case"curly":m(.29);for(let f=0;f<22;f++){let g=f*2.4,_=.1+f/22*.9,w=Math.sqrt(1-_*_*.8);v(Math.sin(g)*.27*w,1.43+_*.27,Math.cos(g)*.25*w-.05,.1)}break;case"quiff":m(),n.add(u,h,P(0,1.68,.12,-.5,0,0,.17,.1,.15),St.head),n.add(u,h,P(0,1.4,-.1,0,0,0,.285,.22,.2),St.head);break;case"bald":for(let f of[1,-1])n.add(u,h,P(f*.2,1.38,-.1,0,0,0,.1,.11,.17),St.head);n.add(u,h,P(0,1.36,-.17,0,0,0,.22,.12,.11),St.head);break;case"braids":m(.305),n.add(u,h,P(0,1.4,-.1,0,0,0,.29,.24,.2),St.head);for(let f of[1,-1]){for(let g=0;g<4;g++)n.add(p,h,P(f*(.26+g*.03),1.3-g*.09,-.1,0,0,0,.062-g*.006),St.tail);n.add(p,"#ff2e63",P(f*.35,.97,-.1,0,0,0,.055,.035,.055),St.tail)}break;case"bun":m(.305),n.add(u,h,P(0,1.4,-.1,0,0,0,.29,.24,.2),St.head),n.add(u,h,P(0,1.6,-.24,0,0,0,.13),St.tail);break;default:}if(e.extra==="band"&&(n.add(ft.ring(.13,22),"#d7263d",P(0,1.5,-.01,Math.PI/2-.16,0,0,.285,.275,.33),St.head),n.add(ft.ring(.05,22),"#fff4d6",P(0,1.5,-.005,Math.PI/2-.16,0,0,.315,.302,.33),St.head),n.add(ft.box(),"#d7263d",P(.05,1.36,-.31,.25,0,.2,.07,.22,.02),St.tail),n.add(ft.box(),"#fff4d6",P(-.05,1.37,-.31,.25,0,-.25,.06,.2,.02),St.tail)),e.extra==="neck"){n.add(ft.ring(.24,16),"#d7263d",P(0,1.1,0,Math.PI/2,0,0,.135,.125,.16),St.torso);for(let f of[1,-1]){let g=.13+(c-1)*.16;n.add(ft.box(),"#d7263d",P(f*.095,.95,g+.015,-.16,0,0,.075,.26,.03),St.torso),n.add(ft.box(),"#fff4d6",P(f*.095,.86,g+.036,-.16,0,0,.078,.03,.03),St.torso)}}if(e.extra==="shades"){for(let f of[1,-1])n.add(u,"#0c0c12",P(f*.108,1.405,.262,0,f*.3,0,.088,.068,.034),St.head);n.add(ft.box(),"#f4b400",P(0,1.42,.29,0,0,0,.07,.016,.016),St.head)}if(e.extra==="flower"){for(let f=0;f<5;f++){let g=f*1.257;n.add(p,"#ff4d6d",P(.2+Math.cos(g)*.045,1.56+Math.sin(g)*.045,-.06,0,0,0,.036),St.head)}n.add(p,"#ffd166",P(.215,1.565,-.03,0,0,0,.026),St.head)}return n.geometry()}var lu=new Map,fp=(i,t)=>{let e=i*2+t;return lu.has(e)||lu.set(e,Wv(i,t)),lu.get(e)},mp=new Ie({color:"#2a0f1f",side:De});mp.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.017;")};var fr=(i,t,e)=>i+(t-i)*e,{sin:ce,cos:pp,abs:cc,max:pr,min:hc,PI:cu}=Math,Ca=class{constructor(t,e,{outline:n=!0,shadow:s=!0}={}){this.root=new An,this.team=e,this.bones=[],this.rest=[];for(let[r,a,o,l,c]of dp){let h=new Ks;h.name=r;let d=a<0?[0,0,0]:dp[a].slice(2);h.position.set(o-d[0],l-d[1],c-d[2]),this.rest.push(h.position.clone()),a>=0&&this.bones[a].add(h),this.bones.push(h)}this.root.add(this.bones[0]),this.root.updateMatrixWorld(!0),this.skeleton=new Xr(this.bones),this.body=new Js(fp(t,e),Wi),this.ink=new Js(this.body.geometry,mp);for(let r of[this.body,this.ink])r.bind(this.skeleton,new Ht),r.frustumCulled=!1,this.root.add(r);this.body.castShadow=s,this.ink.visible=n,this.look=t,this.cur=new Float32Array(32),this.phase=Math.random()*9,this.blink=1+Math.random()*3,this.tailV=0,this.tailA=0,this.cheerT=0,this.stT=0,this.st=-1,this.face=0,this.mood="",this.squash=0,this.time=Math.random()*10}setLook(t){this.look=t,this.body.geometry=this.ink.geometry=fp(t,this.team)}dispose(){this.skeleton.dispose()}update(t,e){this.time+=t,e.st!==this.st&&(this.st=e.st,this.stT=0,(e.st===it.dodge||e.st===it.dive)&&(this.side=Math.random()<.5?-1:1)),this.stT+=t,this.cheerT=pr(0,this.cheerT-t);let n=this.time,s=this.stT,r=e.speed;this.phase+=t*(4+r*2.7);let a=this.phase,o=0,l=0,c=0,h=0,d=0,u=0,p=0,m=0,v=0,f=.12,g=-.15,_=0,w=-.12,b=-.15,T=0,S=0,x=0,E=0,I=0,R=0,N=15,O=.4,D=pt=>{o=-.1*pt+ce(n*6+this.phase*0)*.018,h=.34*pt,T=-.62*pt,E=-.62*pt,S=.26*pt,I=-.26*pt,x=.95*pt,R=.95*pt,p=-.24*pt},z=pt=>{let q=ce(a),ut=pp(a);T=fr(T,-.25-q*.95,pt),E=fr(E,-.25+q*.95,pt),S*=1-pt,I*=1-pt,x=fr(x,.35+pr(0,ut)*1.15,pt),R=fr(R,.35+pr(0,-ut)*1.15,pt),o=fr(o,cc(ut)*.075-.03,pt),h=fr(h,.28,pt),d+=q*.16*pt};switch(e.st){case it.free:{let pt=hc(1,r/1.6);if(e.mood==="win"){let q=cc(ce(n*6.5+this.phase*0));o=q*.3,v=_=-2.9,f=.35,w=-.35,T=E=-.35*(1-q),x=R=.7*(1-q),p=-.25,O=1.9,u=ce(n*6.5)*.12}else e.mood==="lose"?(h=.42,p=.5,v=_=-.15,O=.2,o=-.03):e.waiting?(o=ce(n*2.4)*.012,v=-.5,_=-.5,g=b=-1.25,f=.4,w=-.4,p=.02,z(pt*.9),pt>.3&&(v=ce(a)*.7,_=-ce(a)*.7)):e.raider?(D(1),v=-1+ce(n*4.2)*.45,_=-1-ce(n*4.2)*.45,f=.62,w=-.62,g=b=-.35,d=ce(n*4.2)*.28,z(pt*.85)):(D(1.05),v=-.95+ce(n*3+this.side)*.12,_=-.95-ce(n*3)*.12,f=.85,w=-.85,g=b=-.45,z(pt*.8));break}case it.lunge:N=34,o=-.16,h=.72,d=.5,_=-1.95,w=-.05,b=0,v=.75,f=.5,g=-.3,E=-1.2,R=.75,T=.85,x=.25,p=-.5,O=1.7;break;case it.dodge:{N=30;let pt=ce(hc(1,s/.3)*cu);o=pt*.55,c=this.side*pt*.42,T=E=-1.35*pt,x=R=1.7*pt,f=1.7,w=-1.7,v=_=-.3,h=.2,O=1.4;break}case it.dive:s<.12?(N=30,D(1.6),v=_=.7):(N=32,l=1.12,o=-.12+ce(hc(1,(s-.12)/.28)*cu)*.12,v=_=-2.75,f=.3,w=-.3,g=b=0,T=.15,E=.3,x=.25,R=.5,p=-.7,O=1.8);break;case it.hold:N=22,o=-.2+ce(n*17)*.012,h=.62,v=_=-1.45,f=-.28,w=.28,g=b=-.75,T=-.95+ce(n*9)*.12,E=.35,x=1.15,R=.35,p=-.2,O=.9,u=ce(n*13)*.05;break;case it.held:N=26,o=-.06+cc(ce(n*11))*.05,h=.4+ce(n*9)*.16,u=ce(n*12)*.22,d=ce(n*8)*.35,v=-2.1+ce(n*13)*.6,_=-2.1-ce(n*12)*.6,f=.6,w=-.6,T=-.4-ce(n*14)*.6,E=-.4+ce(n*14)*.6,x=R=.8,p=-.3,m=ce(n*10)*.35,O=2;break;case it.stun:N=20,l=1.42,o=-.5,v=_=-2.4,f=.85,w=-.85,T=.05,E=.12,S=.2,I=-.2,x=.2+pr(0,ce(n*11))*.6,R=.3,p=-.5,O=1.3;break;case it.out:r>.5?(h=.4,p=.55,v=_=-.1,z(.55),h=.38):(o=-.17,h=.2,T=E=-1.5,S=.16,I=-.16,x=R=1.5,v=_=-.7,g=b=-.4,p=.12+ce(n*1.4)*.05);break;default:}if(this.cheerT>0&&(e.st===it.free||e.st===it.out)){let pt=ce(this.cheerT/.42*cu);v=_=-2.7,f=.35,w=-.35,g=b=-.2,o+=pt*.16,O=2.2,p=-.3,N=24}e.chant&&(O=.7+cc(ce(n*15))*1.5);let X=[o,l,c,h,d,u,p,m,v,f,g,_,w,b,T,S,x,E,I,R,O],J=1-Math.exp(-N*t),B=this.cur;for(let pt=0;pt<X.length;pt++)B[pt]+=(X[pt]-B[pt])*J;let j=this.bones,W=(pt,q,ut,Et)=>j[pt].rotation.set(q,ut,Et);j[0].position.y=this.rest[0].y+B[0],W(St.hips,B[1],0,B[2]),W(St.torso,B[3],B[4],B[5]),W(St.head,B[6],B[7]-B[4]*.6,-B[5]*.5),W(St.uaL,B[8],0,B[9]),W(St.laL,B[10],0,0),W(St.uaR,B[11],0,B[12]),W(St.laR,B[13],0,0),W(St.thL,B[14],0,B[15]),W(St.shL,B[16],0,0),W(St.thR,B[17],0,B[18]),W(St.shR,B[19],0,0),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),j[St.eyes].scale.y=e.st===it.stun||this.blink<0?.12:e.st===it.held||e.st===it.lunge?1.15:1,j[St.mouth].scale.set(.8+B[20]*.16,pr(.35,B[20]),1);let Q=r*.16+B[0]*1.2;this.tailV+=((Q-this.tailA)*90-this.tailV*9)*t,this.tailA+=this.tailV*t,j[St.tail].rotation.x=pr(-.7,hc(1.2,this.tailA)),this.squash*=Math.exp(-9*t);let mt=this.squash;this.root.scale.set(1+mt*.25,1-mt*.3,1+mt*.25);let bt=e.f-this.face;bt=Math.atan2(ce(bt),pp(bt)),this.face+=bt*(1-Math.exp(-16*t)),this.root.position.set(e.x,0,e.z),this.root.rotation.y=this.face}cheer(){this.cheerT=.42}bump(t=1){this.squash=t}};var{sin:yn,cos:bi,min:ms,max:qi,PI:ps,tan:Xv,atan:eb}=Math,Ei=new F,hu=new Ht,qv=new He,gp=new Je,Yv=new F,xp=new Tt,Ia=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function uu(i,t,e,n=1){let s=new ue(new Kr(i,t,48,1).rotateX(-ps/2),new Ie({color:e,transparent:!0,opacity:n,depthWrite:!1,fog:!1}));return s.position.y=.03,s.renderOrder=3,s.visible=!1,s}var uc=class{constructor(t,e,n){this.mesh=new fi(e,n,t),this.mesh.frustumCulled=!1,this.n=t,this.i=0,this.p=Array.from({length:t},()=>({life:0}));for(let s=0;s<t;s++)this.mesh.setMatrixAt(s,hu.makeScale(0,0,0)),this.mesh.setColorAt(s,xp.set("#fff"))}add(t){let e=this.i++%this.n;this.p[e]={max:t.life,spin:Math.random()*6,rx:Math.random()*6,drag:3,g:0,vx:0,vy:0,vz:0,...t},this.mesh.setColorAt(e,xp.set(t.color)),this.mesh.instanceColor.needsUpdate=!0}update(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.life<=0)continue;n.life-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vz*=s,n.vy=n.vy*s-n.g*t,n.x+=n.vx*t,n.y=qi(.03,n.y+n.vy*t),n.z+=n.vz*t;let r=qi(0,n.life/n.max),a=n.flat?n.size*ms(1,r*4):n.size*yn(ms(1,(1-r)*1.4+.25)*ps*.5)*ms(1,r*2.2);n.rx+=n.spin*t,gp.set(n.rx,n.rx*1.3,n.rx*.7),hu.compose(Yv.set(n.x,n.y,n.z),qv.setFromEuler(gp),Ei.set(a,n.flat?a*.6:a,n.flat?a*.08:a)),this.mesh.setMatrixAt(e,hu)}this.mesh.instanceMatrix.needsUpdate=!0}},dc=class{constructor(t){this.canvas=t,this.renderer=new xa({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.quality=2,this.slow=0,this.fps=60,this.scene=new Vs,this.camera=new Ze(48,1,.3,300),this.hemi=new tr,this.sun=new er;let e=this.sun.shadow.camera;e.left=-9,e.right=9,e.top=10,e.bottom=-10,e.near=1,e.far=40,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.02,this.sun.castShadow=!0,this.scene.add(this.hemi,this.sun,this.sun.target),this.chars=[],this.flip=1,this.time=0,this.heat=.2,this.shake=0,this.mode="home",this.look=new F(0,.6,0),this.eye=new F(0,6,14),this.zoom=1,this.focusX=0,this.focusZ=0,this.meRing=uu(.43,.53,"#ffe600",.95),this.raidRing=uu(.6,.72,"#ffffff",.95),this.home=new ue(new sn(le*2,.5).rotateX(-ps/2),new Ie({color:"#ffe600",transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.home.position.y=.022,this.home.renderOrder=2,this.marks=Array.from({length:8},()=>uu(.36,.5,"#ff2e4d",.9)),this.arrow=new ue(ft.cone(4),new Ie({color:"#ffe600",fog:!1})),this.arrow.scale.set(.15,.24,.15),this.arrow.rotation.x=ps,this.arrow.visible=!1,this.dust=new uc(90,ft.blob(0),new Ie({transparent:!0,opacity:.6,depthWrite:!1})),this.paper=new uc(150,ft.box(),new Ie),this.scene.add(this.meRing,this.raidRing,this.home,this.arrow,...this.marks,this.dust.mesh,this.paper.mesh),this.resize(),addEventListener("resize",()=>this.resize())}resize(){let t=innerWidth,e=innerHeight;this.renderer.setPixelRatio(ms(devicePixelRatio||1,[1,1.35,2][this.quality])),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.tall=t/e<.85,this.camera.updateProjectionMatrix()}setScene(t){if(this.sceneId===t)return;this.place&&(this.scene.remove(this.place),up(this.place)),this.sceneId=t,this.place=hp(Si[t].id),this.scene.add(this.place);let e=this.place.userData.env;this.scene.fog=new Hr(...e.fog),this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.hemi[2],this.sun.color.set(e.sun[0]),this.sun.intensity=e.sun[1],this.sun.position.set(...e.sun[2]),this.dustColor="#"+new Tt(e.court).lerp(new Tt("#fff1d8"),.62).getHexString()}setPlayers(t,e){for(let n of this.chars)this.scene.remove(n.root),n.dispose();this.you=e,this.flip=e%2?-1:1,this.chars=t.map((n,s)=>{let r=new Ca(n.look,s%2,{outline:this.quality>0});return this.scene.add(r.root),r});for(let n of this.marks)n.visible=!1}frame(t,e){this.time+=t,this.adapt(t);let n=this.flip;if(e){let s=e.raider>=0?e.players[e.raider]:null,r=e.phase==="raid"||e.phase==="ready";e.players.forEach((c,h)=>{let d=this.chars[h];if(!d)return;let u=c.x*n,p=c.z*n,m=e.phase==="result"&&e.last,v="";m&&c.alive&&(v=e.last.team===c.team?"win":e.last.team>=0?"lose":""),e.phase==="end"&&(v=e.winner<0?"":e.winner===c.team?"win":"lose");let f=r&&h===e.raider;d.update(t,{x:u,z:p,f:n<0?c.f+ps:c.f,st:c.st,speed:c.speed,raider:f,waiting:e.phase==="intro"||!!s&&c.team===s.team&&!f,mood:v,chant:f&&e.phase==="raid"}),c.st!==c.was&&this.puff(c,u,p),c.was=c.st;let g=this.marks[h];g.visible=!!c.touched&&r&&c.alive,g.visible&&(g.position.set(u,.03,p),g.scale.setScalar(1+yn(this.time*9)*.12)),c.speed>3.6&&c.st!==it.out&&Math.random()<t*9&&this.dustAt(u,p,1,.5)});let a=e.players[e.you];if(this.meRing.visible=!!a&&!e.demo,this.arrow.visible=!!a&&!e.demo&&e.phase!=="end",a&&(this.meRing.position.set(a.x*n,.032,a.z*n),this.arrow.position.set(a.x*n,2.05+yn(this.time*5)*.07,a.z*n),this.arrow.rotation.y=this.time*2,this.arrow.visible&&=a.alive),this.raidRing.visible=!!s&&r&&!e.demo,s){this.raidRing.position.set(s.x*n,.034,s.z*n);let c=qi(0,ms(1,e.breath));this.raidRing.geometry.setDrawRange(0,Math.round(48*c)*6),this.raidRing.material.color.set(c<.25?"#ff2e4d":Mi[s.team].color)}let o=r&&s&&e.players.some(c=>c.touched)&&!e.demo;this.home.material.opacity=Ia(this.home.material.opacity,o?.35+yn(this.time*8)*.25:0,10,t);let l=!r||e.phase==="ready"?e.phase==="result"?1:.15:s?.st===it.held?1:o?.75:.3;this.heat=Ia(this.heat,l,3,t),this.aim(t,e,s,a)}this.place?.userData.update(this.time,this.heat),this.dust.update(t),this.paper.update(t),this.shake*=Math.exp(-7*t),this.camera.position.copy(this.eye),this.camera.lookAt(this.look),this.shake>.005&&(this.camera.position.x+=yn(this.time*71)*this.shake*.12,this.camera.position.y+=bi(this.time*63)*this.shake*.12),this.renderer.render(this.scene,this.camera)}aim(t,e,n,s){let r=this.camera,a=this.time;if(e.demo){let T=yn(a*.12)*.42,S=this.tall?17:13.5;this.eye.set(yn(T)*S,this.tall?5.4:4.1,bi(T)*S),this.look.set(0,this.tall?3.2:2.3,-2),this.fov(this.tall?58:46);return}if(e.phase==="intro"&&e.pt>.9){let T=1-(e.pt-.9)/2.5,S=T*T*(3-2*T),x=-.75+S*.75,E=19-S*3;this.eye.set(yn(x)*E,2.6+S*5.5,bi(x)*E),this.look.set(0,2.2-S*1.4,-4+S*3),this.fov(this.tall?62:50),this.zoom=1.12;return}if(e.phase==="end"){let T=a*.35,S=this.tall?13:10;this.eye.lerp(Ei.set(yn(T)*S,4.2,bi(T)*S),1-Math.exp(-2*t)),this.look.lerp(Ei.set(0,1,0),1-Math.exp(-3*t));return}let o=this.flip,l=n?n.x*o:0,c=n?n.z*o:0,h=s?s.x*o:0,d=s?s.z*o:0,u=n?.st===it.held&&e.phase==="raid";this.focusZ=Ia(this.focusZ,(c*.6+d*.4)*.35,3,t);let p=(this.tall?44:31)*(ps/180),m=this.tall?52:44,v=this.tall?7.9:11.6,f=Xv(m*ps/360)*r.aspect;this.zoom=Ia(this.zoom,u?ms(1,qi(.8,(Math.abs(l-h)+2.6)/v)):1,3.5,t),this.fov(m);let g=qi(v/(2*f),this.tall?13:14.5)*this.zoom,_=(l*.55+h*.45)*(this.tall?.55:.4);if(s?.alive){let T=qi(.5,(g-(d-this.focusZ)*bi(p))*f-.95);_=qi(h-T,ms(h+T,_))}this.focusX=Ia(this.focusX,_,4,t);let w=this.focusX,b=this.focusZ+(this.tall?1.7:.6);this.look.lerp(Ei.set(w,.5,b),1-Math.exp(-6*t)),this.eye.lerp(Ei.set(w*.8,.5+yn(p)*g,b+bi(p)*g),1-Math.exp(-5*t))}fov(t){Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}headAt(t,e){let n=this.chars[t];if(!n)return null;let s=n.st===it.stun?.7:1.92;return Ei.set(n.root.position.x,s+n.cur[0],n.root.position.z).project(this.camera),e.x=(Ei.x*.5+.5)*innerWidth,e.y=(-Ei.y*.5+.5)*innerHeight,e.off=Ei.z>1,e}dustAt(t,e,n=6,s=1){for(let r=0;r<n;r++){let a=Math.random()*6.3,o=Math.random()*2.2*s;this.dust.add({x:t+bi(a)*.15,y:.12,z:e+yn(a)*.15,vx:bi(a)*o,vz:yn(a)*o,vy:.5+Math.random()*.9*s,life:.45+Math.random()*.35,size:.1+Math.random()*.14*s,color:this.dustColor,spin:2})}}puff(t,e,n){t.st===it.stun?(this.dustAt(e,n,12,1.2),this.shake=qi(this.shake,.5)):t.st===it.lunge||t.st===it.dive?this.dustAt(e,n,5):t.st===it.dodge&&this.dustAt(e,n,4)}burst(t,e="#ffe600"){let n=this.chars[t];if(!n)return;let{x:s,z:r}=n.root.position;for(let a=0;a<14;a++){let o=Math.random()*6.3,l=2+Math.random()*3;this.paper.add({x:s,y:1,z:r,vx:bi(o)*l,vz:yn(o)*l,vy:1+Math.random()*3,g:6,drag:2.5,life:.6,size:.12,color:e,spin:9})}n.bump(1)}confetti(t=90){let e=["#e8263c","#ffb800","#0aa5b5","#1f9e4b","#f0287a","#fff4d6"];for(let n=0;n<t;n++)this.paper.add({x:(Math.random()-.5)*11,y:6+Math.random()*4,z:(Math.random()-.5)*11,vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:-.5,g:1.4,drag:1,life:3+Math.random()*2,size:.17,flat:!0,spin:3+Math.random()*5,color:e[n%6]})}adapt(t){if(!(t<=0||t>.2||document.hidden)&&(this.fps+=(1/t-this.fps)*.03,this.slow=this.fps<34?this.slow+t:0,this.slow>3&&this.quality>0&&(this.quality--,this.slow=0,this.fps=50,this.resize(),!this.quality))){this.renderer.shadowMap.enabled=!1,this.sun.castShadow=!1,this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)});for(let e of this.chars)e.ink.visible=!1}}},In,du=new Map;function wi(i,t,e=!1){let n=`${i},${t},${e}`;if(du.has(n))return du.get(n);if(!In){let o=new xa({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});o.setSize(256,256,!1);let l=new Vs,c=new er("#fff4e0",2.6);c.position.set(2,3,4),l.add(new tr("#ffffff","#c9a27a",1.6),c),In={r:o,s:l,c:new Ze(24,1,.1,20)}}let s=new Ca(i,t,{shadow:!1});In.s.add(s.root);let r=e?{mood:"win"}:{waiting:!0};for(let o=0;o<40;o++)s.update(.033,{x:0,z:0,f:e?0:.28,st:it.free,speed:0,...r});s.bones[11].scale.y=1,e?(In.c.position.set(0,1.15,5.9),In.c.lookAt(0,1.12,0)):(In.c.position.set(0,1.42,2.75),In.c.lookAt(0,1.27,0)),In.r.render(In.s,In.c);let a=In.r.domElement.toDataURL("image/png");return In.s.remove(s.root),s.dispose(),du.set(n,a),a}var fc={t:.24,v:6,reach:.95,cd:.62},fu={t:.3,v:6.6,cd:1.25},Ti={t:.4,wind:.12,v:6.2,reach:.62,cd:1.2,stun:.85},$v=.5,Zv=9,Pa={start:.24,join:.11,rate:[0,.04,.24,.46,.62],raider:.056,holder:.018},Jv=[0,1.55,.8,.45,.3],Kv=.38,jv=7,mr=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Qv(){return{pts:0,touches:0,tackles:0,escapes:0,dodges:0,outs:0,raids:0,best:0,dist:0,still:0,active:0,afk:0,emojis:0,cheers:0,clutch:0}}var La=class{constructor(t,e={}){if(t.length!==rp)throw new Error("need 8 players");this.rng=e.rng??Math.random,this.scene=e.scene??0,this.players=t.map((n,s)=>({i:s,team:op(s),name:n.name,look:n.look,bot:n.bot,x:0,z:0,vx:0,vz:0,f:0,st:it.free,t:0,dx:0,dz:0,cdA:0,cdD:0,inv:0,alive:!0,outAt:0,raidAt:0,touched:!1,hx:0,hz:0,dodged:!1,in:{x:0,z:0},qa:0,qd:0,mash:0,cheerT:0,lastInput:0,auto:!1,stats:Qv()})),this.score=[0,0],this.empties=[0,0],this.raidNo=0,this.raider=-1,this.breath=Xi,this.grip=0,this.doOrDie=!1,this.entered=!1,this.raidT=0,this.outSeq=0,this.phase="intro",this.pt=ba.intro,this.time=0,this.tick=0,this.events=[],this.winner=-1,this.last=null,this.line("spawn")}move(t,e,n){let s=this.players[t],r=Math.hypot(e,n);Number.isFinite(r)&&(s.in.x=r>1?e/r:e,s.in.z=r>1?n/r:n)}attack(t){let e=this.players[t];e.qa<3&&e.qa++}defend(t){let e=this.players[t];e.qd<3&&e.qd++}human(t){let e=this.players[t];e.lastInput=this.time,e.auto=!1}emoji(t,e){let n=this.players[t];n.stats.emojis++,this.emit({k:"emoji",i:t,e})}emit(t){this.events.push(t)}drain(){let t=this.events;return this.events=[],t}get atk(){return this.raider<0?0:this.players[this.raider].team}get def(){return 1-this.atk}alive(t){return this.players.filter(e=>e.team===t&&e.alive)}holders(){return this.players.filter(t=>t.st===it.hold)}depth(t){return-hn(t.team)*t.z}line(){for(let t of[0,1]){let e=hn(t),n=this.players.filter(r=>r.team===t&&r.alive&&r.i!==this.raider),s=this.raider>=0&&t===this.def;n.forEach((r,a)=>{let o=n.length===1?0:a/(n.length-1)*2-1;r.hx=o*(s?2.7:2.9),r.hz=e*(s?4.9-Math.abs(o)*.9:3.6+a%2*.8)}),this.players.filter(r=>r.team===t&&!r.alive).sort((r,a)=>r.outAt-a.outAt).forEach((r,a)=>{r.hx=le+1.15,r.hz=e*(1.5+a*1.05)})}if(this.raider>=0&&this.players[this.raider].alive){let t=this.players[this.raider];t.hx=0,t.hz=hn(t.team)*.9}if(this.time===0)for(let t of this.players)t.x=t.hx,t.z=t.hz,t.f=Math.atan2(0,-hn(t.team))}order(t){let e=this.players.filter(r=>r.team===t),n=e.filter(r=>r.alive).sort((r,a)=>r.raidAt-a.raidAt||r.bot-a.bot||r.i-a.i),s=e.filter(r=>!r.alive).sort((r,a)=>r.outAt-a.outAt);return[...n,...s].map(r=>r.i)}startRaid(){this.raidNo++;let t=(this.raidNo-1)%2;this.raider=this.order(t)[0],this.players[this.raider].stats.raids++,this.players[this.raider].raidAt=this.raidNo,this.doOrDie=this.empties[t]>=2,this.breath=Xi,this.grip=0,this.entered=!1,this.raidT=0;for(let e of this.players)e.touched=!1,e.qa=e.qd=0,e.cdA=e.cdD=0,e.inv=0,e.st=e.alive?it.free:it.out,e.t=0,e.auto||(e.lastInput=Math.max(e.lastInput,this.time));this.line(),this.phase="ready",this.pt=ba.ready,this.emit({k:"raid",i:this.raider,n:this.raidNo,dd:this.doOrDie})}step(){if(this.tick++,this.time+=Qt,this.pt-=Qt,this.phase==="raid")this.stepRaid();else if(this.phase!=="end"){for(let t of this.players)this.glide(t);this.pt<=0&&(this.phase==="intro"?this.startRaid():this.phase==="ready"?(this.phase="raid",this.pt=0,this.emit({k:"go"})):this.phase==="result"&&this.next())}}next(){let t=this.raidNo-Sa,e=this.score[0]===this.score[1],n=this.raidNo%2===0;if(t>=0&&n&&(!e||t>=sp)){this.phase="end",this.winner=e?-1:this.score[0]>this.score[1]?0:1,this.emit({k:"end",w:this.winner});return}t===0&&this.emit({k:"golden"}),this.startRaid()}glide(t){if(t.qa=t.qd=0,this.phase==="result"&&this.pt>ba.result-1.1){t.vx*=.8,t.vz*=.8;return}this.phase==="result"&&t.st!==it.out&&(t.st=t.alive?it.free:it.out);let e=t.hx-t.x,n=t.hz-t.z,s=Math.hypot(e,n),r=Math.min(5.4,s*6);s>.04?(t.vx=e/s*r,t.vz=n/s*r,t.x+=t.vx*Qt,t.z+=t.vz*Qt):t.vx=t.vz=0,r>1?t.f=Math.atan2(t.vx,t.vz):t.f=t.alive?Math.atan2(0,-hn(t.team)):-Math.PI/2}stepRaid(){this.raidT+=Qt;let t=this.players[this.raider];this.breath-=Qt;for(let s of this.players){if(this.stepPlayer(s,t),!s.alive||s!==t&&s.team===t.team)continue;s.stats.active+=Qt;let r=Math.hypot(s.vx,s.vz);s.stats.dist+=r*Qt,r<.35&&s.st===it.free&&(s.stats.still+=Qt),!s.bot&&this.time-s.lastInput>jv&&(s.auto=!0,s.stats.afk+=Qt)}if(this.contacts(t),this.phase!=="raid")return;let e=this.depth(t),n=this.holders();if(n.length){if(this.grip+=Pa.rate[Math.min(4,n.length)]*Qt,e<Kv&&this.entered)return this.success(!0);if(this.grip>=1)return this.caught("tackle");this.grip<=0&&this.breakFree(t,n)}else if(this.entered&&e<0)return this.success(!1);e>.6&&(this.entered=!0),this.breath<=0&&(this.breath=0,this.caught(n.length?"tackle":"breath"))}stepPlayer(t,e){t.cdA=Math.max(0,t.cdA-Qt),t.cdD=Math.max(0,t.cdD-Qt),t.inv=Math.max(0,t.inv-Qt),t.mash=Math.max(0,t.mash-Qt*Zv);let n=t===e,s=t.team;if(t.st===it.out||!t.alive){this.cheer(t,e),this.sit(t);return}if(!n&&s===e.team){this.cheer(t,e),this.walk(t,yi.idle);let r=hn(s);t.z=r*un(r*t.z,.45,Se);return}switch(t.st){case it.free:{let r=n?this.breath<3?yi.tired:yi.raider:yi.defender;this.walk(t,r),t.qa>0?(t.qa=0,t.cdA<=0&&this.strike(t,e,n)):t.qd>0&&(t.qd=0,t.cdD<=0&&this.hop(t,e,n));break}case it.lunge:case it.dodge:case it.dive:{t.t-=Qt;let r=t.st===it.lunge?fc.v:t.st===it.dodge?fu.v:t.t>Ti.t-Ti.wind?.8:Ti.v;t.vx=t.dx*r,t.vz=t.dz*r,t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.t<=0&&(t.st===it.dive?(t.st=it.stun,t.t=Ti.stun,t.dodged&&(e.stats.dodges++,t.dodged=!1),this.emit({k:"miss",i:t.i})):t.st=it.free);break}case it.stun:t.t-=Qt,t.vx*=.82,t.vz*=.82,t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.qa=t.qd=0,t.t<=0&&(t.st=it.free);break;case it.held:{let r=Math.min(4,Math.max(1,this.holders().length)),a=Jv[r];for(t.vx+=(t.in.x*a-t.vx)*.3,t.vz+=(t.in.z*a-t.vz)*.3,t.x+=t.vx*Qt,t.z+=t.vz*Qt;t.qa+t.qd>0;)t.qa?t.qa--:t.qd--,t.mash<1.5&&(t.mash+=1,this.grip-=Pa.raider,this.emit({k:"mash",i:t.i}));break}case it.hold:{for(t.x+=(e.x+t.dx*.52-t.x)*.45,t.z+=(e.z+t.dz*.52-t.z)*.45,t.vx=e.vx,t.vz=e.vz,t.f=Math.atan2(e.x-t.x,e.z-t.z);t.qa+t.qd>0;)t.qa?t.qa--:t.qd--,t.mash<1.5&&(t.mash+=1,this.grip+=Pa.holder);break}default:}this.bounds(t,n)}walk(t,e){if(t.vx+=(t.in.x*e-t.vx)*.34,t.vz+=(t.in.z*e-t.vz)*.34,t.x+=t.vx*Qt,t.z+=t.vz*Qt,Math.hypot(t.vx,t.vz)>.6){let a=Math.atan2(t.vx,t.vz)-t.f;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;t.f+=a*.3}t.x=un(t.x,-le,le)}bounds(t,e){if(t.x=un(t.x,-le,le),e){t.z=un(t.z,-Se,Se);return}let n=hn(t.team);t.z=n*un(n*t.z,t.st===it.hold?-.2:.12,Se)}sit(t){let e=t.hx-t.x,n=t.hz-t.z,s=Math.hypot(e,n);if(s>.05){let r=Math.min(4.5,s*6);t.vx=e/s*r,t.vz=n/s*r,t.x+=t.vx*Qt,t.z+=t.vz*Qt,t.f=Math.atan2(t.vx,t.vz)}else t.vx=t.vz=0,t.f=-Math.PI/2}cheer(t,e){t.cheerT=Math.max(0,t.cheerT-Qt),t.qa+t.qd>0&&(t.qa=t.qd=0,t.cheerT<=0&&(t.cheerT=.45,t.stats.cheers++,t.team===e.team&&(this.breath=Math.min(Xi,this.breath+.12)),this.emit({k:"cheer",i:t.i})))}strike(t,e,n){let s=t.in.x,r=t.in.z;Math.hypot(s,r)<.2&&(s=Math.sin(t.f),r=Math.cos(t.f));let a=n?2.3:2.5,o=null,l=a,c=n?this.players.filter(d=>d.team!==t.team&&d.alive&&!d.touched):[e];for(let d of c){let u=mr(t,d);if(u>l||u<.001)continue;(((d.x-t.x)*s+(d.z-t.z)*r)/(u*Math.hypot(s,r))>.25||u<1.1)&&(o=d,l=u)}o&&(s=o.x+o.vx*.1-t.x,r=o.z+o.vz*.1-t.z);let h=Math.hypot(s,r)||1;t.dx=s/h,t.dz=r/h,t.f=Math.atan2(t.dx,t.dz),t.dodged=!1,n?(t.st=it.lunge,t.t=fc.t,t.cdA=fc.cd,this.emit({k:"lunge",i:t.i})):(t.st=it.dive,t.t=Ti.t,t.cdA=Ti.cd,this.emit({k:"dive",i:t.i}))}hop(t,e,n){let s=t.in.x,r=t.in.z;if(Math.hypot(s,r)<.2){let o=e;if(n){let l=1e9;o=null;for(let c of this.players)if(c.team!==t.team&&c.alive){let h=mr(t,c);h<l&&(l=h,o=c)}}s=t.x-(o?.x??0),r=t.z-(o?.z??0)}let a=Math.hypot(s,r)||1;t.dx=s/a,t.dz=r/a,t.st=it.dodge,t.t=fu.t,t.cdD=fu.cd,this.emit({k:"dodge",i:t.i})}contacts(t){let e=this.alive(this.def);if(!(this.depth(t)<-.15)){for(let n of e){let s=mr(n,t);if(n.st===it.dive&&n.t<=Ti.t-Ti.wind&&s<Ti.reach)if(t.st===it.dodge||t.inv>0)n.dodged=!0;else{this.grab(n,t);continue}if(n.touched||n.st===it.hold)continue;let r=t.st===it.lunge?fc.reach:t.st===it.free?$v:0;s<r&&n.st!==it.dodge&&t.st!==it.held&&this.touch(n,t)}for(let n of e){if(n.st===it.hold)continue;let s=mr(n,t);if(s<.46&&s>.001&&n.st!==it.dive){let r=(.46-s)*.5;n.x+=(n.x-t.x)/s*r,n.z+=(n.z-t.z)/s*r,this.bounds(n,!1)}for(let r of e){if(r.i<=n.i||r.st===it.hold)continue;let a=mr(n,r);if(a<.6&&a>.001){let o=(.6-a)*.25,l=(n.x-r.x)/a,c=(n.z-r.z)/a;n.x+=l*o,n.z+=c*o,r.x-=l*o,r.z-=c*o,this.bounds(n,!1),this.bounds(r,!1)}}}}}touch(t,e){t.touched=!0,this.entered=!0,this.emit({k:"touch",i:e.i,j:t.i})}grab(t,e){let n=this.holders().length,s=mr(t,e)||1;t.dx=(t.x-e.x)/s,t.dz=(t.z-e.z)/s,t.st=it.hold,t.qa=t.qd=0,this.entered=!0,n===0?(this.grip=Pa.start,e.st=it.held,e.qa=e.qd=0,e.mash=0,this.emit({k:"grab",i:t.i,j:e.i})):(this.grip=Math.min(.97,this.grip+Pa.join),this.emit({k:"join",i:t.i,j:e.i}))}breakFree(t,e){for(let n of e)n.st=it.stun,n.t=.95,n.touched=!0,n.vx=n.dx*3,n.vz=n.dz*3;t.st=it.free,t.inv=.55,t.cdD=0,t.cdA=0,t.stats.escapes++,this.grip=0,this.emit({k:"free",i:t.i,n:e.length})}success(t){let e=this.players[this.raider],n=this.alive(this.def).filter(a=>a.touched||a.st===it.hold),s=n.length;if(t&&e.stats.escapes++,s===0)return this.empties[e.team]++,this.doOrDie?this.caught("dod"):this.finish({k:"result",how:"empty",i:e.i,team:-1,pts:0,out:[],lona:!1});this.empties[e.team]=0,e.stats.pts+=s,e.stats.touches+=s,e.stats.best=Math.max(e.stats.best,s),this.breath<2&&e.stats.clutch++,this.score[e.team]+=s;for(let a of n)this.sendOut(a);this.revive(e.team,s);let r=this.lona(this.def,e.team);this.finish({k:"result",how:t?"drag":"touch",i:e.i,team:e.team,pts:s,out:n.map(a=>a.i),lona:r})}caught(t){let e=this.players[this.raider],n=this.holders(),s=this.def,r=this.alive(s).length<=2,a=t==="tackle"&&n.length&&r?2:1;this.empties[e.team]=0,this.score[s]+=a;for(let l of n)l.stats.tackles++;n.length&&(n.sort((l,c)=>c.stats.tackles-l.stats.tackles)[0].stats.pts+=a),this.sendOut(e),this.revive(s,1);let o=this.lona(e.team,s);this.finish({k:"result",how:t,i:e.i,team:s,pts:a,out:[e.i],by:n.map(l=>l.i),sup:a===2,lona:o})}sendOut(t){t.alive=!1,t.outAt=++this.outSeq,t.stats.outs++}revive(t,e){let n=this.players.filter(s=>s.team===t&&!s.alive).sort((s,r)=>s.outAt-r.outAt);for(let s of n.slice(0,e))s.alive=!0,s.st=it.free,this.emit({k:"revive",i:s.i})}lona(t,e){if(this.alive(t).length)return!1;this.score[e]+=2;for(let n of this.players)n.team===t&&(n.alive=!0,n.st=it.free);return!0}finish(t){this.last=t,this.emit(t),this.phase="result",this.pt=ba.result,this.grip=0;for(let e of this.players)e.st!==it.out&&(e.st=e.st===it.held||e.st===it.hold?it.stun:it.free),e.t=0,e.qa=e.qd=0;this.line()}snapshot(){let t=e=>Math.round(e*100)/100;return{t:"s",k:this.tick,ph:this.phase,pt:t(this.pt),sc:[...this.score],n:this.raidNo,r:this.raider,br:t(this.breath),gr:t(this.grip),dd:this.doOrDie?1:0,q:this.order(0).concat(this.order(1)).join(""),p:this.players.map(e=>[t(e.x),t(e.z),t(e.f),e.st,(e.alive?1:0)|(e.touched?2:0)|(e.auto?4:0)|(e.bot?8:0),t(e.cdA),t(e.cdD)])}}report(){return{score:[...this.score],winner:this.winner,scene:this.scene,raids:this.raidNo,players:this.players.map(t=>({i:t.i,team:t.team,name:t.name,look:t.look,bot:t.bot,...t.stats,dist:Math.round(t.stats.dist),stillPct:t.stats.active>1?Math.round(100*t.stats.still/t.stats.active):0,afk:Math.round(t.stats.afk),still:void 0,active:void 0}))}}};var pc=.3,_p=yi.raider*pc,ty=yi.defender*pc,Yi=Math.SQRT1_2,pu=[[0,-1],[0,1],[Yi,Yi],[-Yi,Yi],[1,0],[-1,0],[Yi,-Yi],[-Yi,-Yi],[0,0]],vp=["hold","press","cut","back","strike"],mu=class{constructor(){this.nodes=0}raider(t,e,n){this.nodes=0,this.few=t.few,this.must=t.must,this.greed=t.greed;let s=-1/0,r=pu[8],a=!1,o=-1/0;for(let l of pu){let c=this.applyRaider(t,l);if(!c)continue;let h=(c.end??this.min(c,e-1,o-.4,1/0))+n();h>s&&(s=h,r=l,a=c.touched>t.touched),h>o&&(o=h)}return{move:r,value:s,touches:a}}defence(t,e,n){this.nodes=0,this.few=t.few,this.must=t.must,this.greed=t.greed;let s=1/0,r=0,a=1/0;for(let o=0;o<vp.length;o++){let l=this.max(this.applyDefence(t,o),e-1,-1/0,a+.4)+n();l<s&&(s=l,r=o),l<a&&(a=l)}return{tactic:r,value:s}}max(t,e,n,s){if(this.nodes++,e<=0||t.surv<.08)return this.leaf(t);let r=-1/0;for(let a of pu){let o=this.applyRaider(t,a);if(!o)continue;let l=o.end??this.min(o,e-1,n,s);if(l>r&&(r=l),r>n&&(n=r),n>=s)break}return r}min(t,e,n,s){if(this.nodes++,e<=0)return this.leaf(t);let r=1/0;for(let a=0;a<vp.length;a++){let o=this.max(this.applyDefence(t,a),e-1,n,s);if(o<r&&(r=o),r<s&&(s=r),n>=s)break}return r}loss(){return this.few?2:1.15}applyRaider(t,e){let n=t.x+e[0]*_p,s=t.d+e[1]*_p;if(Math.abs(n)>le||s>Se)return null;let r={x:n,d:s,breath:t.breath-pc,touched:t.touched,surv:t.surv,defs:t.defs,entered:t.entered||s>.6};if(s<0&&t.entered){let a=t.touched?t.touched*1.1:this.must?-this.loss():-.12;return r.end=t.surv*a-(1-t.surv)*this.loss(),r}for(let a=0;a<t.defs.length;a++){let o=t.defs[a];!o.t&&Math.hypot(o.x-n,o.d-s)<.9&&(r.defs===t.defs&&(r.defs=t.defs.slice()),r.defs[a]={...o,t:1},r.touched++)}return r}applyDefence(t,e){let n=1,s=0,r=t.defs.map((l,c)=>{if(l.s>0)return{...l,s:l.s-pc};let[h,d]=yp(e,l,c,t),u=l.x,p=l.d,m=h-u,v=d-p,f=Math.hypot(m,v);if(f>.05){let w=Math.min(1,ty/f);u+=m*w,p+=v*w}u=un(u,-le,le),p=un(p,.12,Se);let g=Math.hypot(u-t.x,p-t.d),_=0;return e===4&&g<1.25?(n*=.52,s++,_=.5):g<1&&(n*=.86,s++),{x:u,d:p,mx:l.mx,md:l.md,t:l.t,s:_}}),a=1-n,o=[0,.5,.78,.92,.97][Math.min(4,s)]*un(.35+t.d*.3,.35,1);return{x:t.x,d:t.d,breath:t.breath,touched:t.touched,surv:t.surv*(1-a*o),defs:r,entered:t.entered}}leaf(t){let e=this.loss(),n=Math.max(0,t.d)/yi.raider;if(t.breath<n+.35)return-e;let s=0,r=9;for(let l of t.defs){if(l.s>.2)continue;let c=Math.hypot(l.x-t.x,l.d-t.d);!l.t&&c<r&&(r=c),l.d<t.d+.4&&(s+=.24*Math.max(0,1-Math.abs(l.x-t.x)/2.1)),c<1.6&&(s+=.1*(1.6-c))}let a=un(1-s-Math.max(0,t.d)*.035-(t.breath<4?.12:0),.04,1),o;return t.touched>0?o=a*t.touched*1.1-(1-a)*e+this.greed*.05*(3-Math.min(3,r)):o=this.greed*(.62-.13*r)-(1-a)*e*.7,t.surv*o-(1-t.surv)*e}};function yp(i,t,e,n){switch(i){case 0:return[t.mx+n.x*.22,Math.max(t.md,Math.min(5.6,n.d+2.3))];case 1:{let s=t.x-n.x,r=t.d-n.d,a=Math.hypot(s,r)||1;return[n.x+s/a*1.35,n.d+r/a*1.35]}case 2:return Math.abs(t.mx)>1.3?[n.x+Math.sign(t.mx)*1.05,Math.max(.4,n.d-1.05)]:[n.x+t.mx*.7,n.d+1.35];case 3:{let s=t.x-n.x,r=t.d-n.d+.3,a=Math.hypot(s,r)||1;return[t.x+s/a*1.5,t.d+r/a*1.5]}default:return[n.x,n.d]}}var ey=12,mc=class{constructor(t,{skill:e=.85,rng:n=Math.random}={}){this.sim=t,this.rng=n,this.skill=Array.isArray(e)?e:[e,e],this.search=new mu,this.past=[],this.tactic=0,this.tacticAt=0,this.maxNodes=0,this.brains=t.players.map(s=>({mood:n(),hand:5+n()*2,think:0,dir:[0,0],dive:0,react:0,act:null,mashAt:0,cheerAt:n()*2,seen:new Set,feint:0,phase:n()*6,emo:[],jx:0,jz:0,jAt:0}))}gauss(){return(this.rng()+this.rng()+this.rng()-1.5)/.75}update(){let t=this.sim;if(this.past.unshift(t.players.map(r=>({x:r.x,z:r.z,vx:r.vx,vz:r.vz,st:r.st}))),this.past.length>ey&&this.past.pop(),this.moods(),t.phase!=="raid"){for(let r of t.players)(r.bot||r.auto)&&t.move(r.i,0,0);t.phase==="ready"&&this.fresh();return}let e=t.players[t.raider],n=t.time,s=t.players.filter(r=>r.team!==e.team&&r.alive);n>=this.tacticAt&&s.some(r=>r.bot||r.auto)&&this.plan(e,s);for(let r of t.players){if(!(r.bot||r.auto))continue;let a=this.brains[r.i],o=this.skill[r.team];if(r.st===it.held||r.st===it.hold){this.struggle(r,a,o,e);continue}r===e?this.raid(r,a,o,s):r.team===e.team||!r.alive?this.support(r,a):this.guard(r,a,o,e,s)}}fresh(){this.tactic=0,this.tacticAt=0;for(let t of this.brains)t.think=0,t.act=null,t.seen.clear(),t.dir=[0,0],t.feint=1.6+this.rng()*3.4,t.dive=0}eyes(t){return this.past[Math.min(this.past.length-1,Math.round(8-t*4))]}model(t,e,n,s){let r=-hn(t.team),a=this.sim,o=n[t.i];return{x:o.x,d:o.z*r,breath:a.breath,touched:e.filter(l=>l.touched).length,surv:1,entered:a.entered,few:e.length<=2,must:a.doOrDie,greed:s,defs:e.map(l=>({x:n[l.i].x,d:n[l.i].z*r,mx:l.hx,md:l.hz*r,t:l.touched?1:0,s:l.st===it.stun?.5:0}))}}plan(t,e){let n=this.skill[1-t.team];this.tacticAt=this.sim.time+.28+this.rng()*.14;let s=this.model(t,e,this.eyes(n),.8),r=(1-n)*.35+.02,a=this.search.defence(s,4,()=>this.gauss()*r);this.maxNodes=Math.max(this.maxNodes,this.search.nodes),this.tactic=a.tactic}raid(t,e,n,s){let r=this.sim,a=r.time,o=-hn(t.team);for(let l of s)l.st===it.dive&&!e.seen.has(l.i)?(e.seen.add(l.i),Math.hypot(l.x-t.x,l.z-t.z)<2.6&&!e.act&&this.rng()<.3+n*.5&&(e.act={at:a+.08+this.rng()*(.22-n*.12),q:l})):l.st!==it.dive&&e.seen.delete(l.i);if(e.act&&a>=e.act.at){let l=e.act.q;if(e.act=null,t.cdD<=0&&t.st===it.free){let c=t.x-l.x,h=t.z-l.z,d=Math.hypot(c,h)||1,u=t.x*-h>0?-1:1,p=-h/d*u,m=c/d*u;m-=o*.7,r.move(t.i,p,m),r.defend(t.i),e.think=a+.3;return}}if(a>=e.think){e.think=a+.17+this.rng()*.12;let l=this.eyes(n),c=r.raidT/Xi,h=.5+e.mood*.5+c*.9+(r.doOrDie?.6:0),d=this.model(t,s,l,h);d.x=t.x,d.d=t.z*o;let u=(1-n)*.3+.015,p=this.search.raider(d,5,()=>this.gauss()*u);if(this.maxNodes=Math.max(this.maxNodes,this.search.nodes),e.dir=p.move,r.raidT<e.feint&&d.touched===0&&!r.doOrDie){let m=Math.sin(a*3.1+e.phase);e.dir=[m,d.d<1.2?.9:d.d>2?-.6:.15*Math.cos(a*2.2)]}if(t.cdA<=0&&d.d>.2){let m=9,v=null;for(let g of s){if(g.touched||g.st===it.dodge)continue;let _=l[g.i],w=Math.hypot(_.x-t.x,_.z-t.z);w<m&&(m=w,v=_)}let f=1.55+e.mood*.35+c*.35;if(v&&m<f&&this.rng()<.5+n*.4){let g=this.gauss()*(1-n)*.5,_=v.x-t.x,w=v.z-t.z;r.move(t.i,_*Math.cos(g)-w*Math.sin(g),_*Math.sin(g)+w*Math.cos(g)),r.attack(t.i);return}}}r.move(t.i,e.dir[0],e.dir[1]*o)}guard(t,e,n,s,r){let a=this.sim,o=a.time,l=hn(t.team),c=this.eyes(n),h=c[s.i],d=h.x-t.x,u=h.z-t.z,p=Math.hypot(d,u)||1,m=h.z*l;if(s.st===it.held){if(p<2.1&&t.cdA<=0&&o>=e.dive&&(e.dive=o+.25,this.rng()<.3+n*.3)){a.move(t.i,d,u),a.attack(t.i);return}a.move(t.i,d/p,u/p);return}if(!t.touched&&h.st===it.lunge&&p<2.5){if(!e.seen.has(s.i)&&(e.seen.add(s.i),t.cdD<=0&&this.rng()<.12+n*.42)){let S=this.rng()<.5?.5:-.5;a.move(t.i,-d/p+-u/p*S,-u/p+d/p*S),a.defend(t.i);return}}else e.seen.delete(s.i);if(o>=e.dive&&t.cdA<=0&&m>.35&&p<2.05){e.dive=o+.12+this.rng()*.08;let S=h.vz*l<-1.2,x=r.filter(I=>I!==t&&I.st!==it.stun&&Math.hypot(I.x-h.x,I.z-h.z)<2.1).length,E=p<1.25?.1:p<1.65?0:-.1;if(S&&(E+=.1),s.cdA>.25&&(E+=.1),s.cdD>.15&&(E+=.14*n),t.touched&&(E+=.12),a.breath<2.5&&m>2.5&&(E-=.2),E+=x*.06+(e.mood-.5)*.12+(this.tactic===4?.12:this.tactic===3?-.1:0),r.some(I=>I!==t&&I.st===it.dive)&&(E-=.1),this.rng()<E*(.45+n*.4)){let I=this.gauss()*(1-n)*.35,R=.1+n*.1,N=d+h.vx*R,O=u+h.vz*R;a.move(t.i,N*Math.cos(I)-O*Math.sin(I),N*Math.sin(I)+O*Math.cos(I)),a.attack(t.i);return}}o>=e.jAt&&(e.jAt=o+.6+this.rng(),e.jx=this.gauss()*.35,e.jz=this.gauss()*.3);let v={x:t.x,d:t.z*l,mx:t.hx,md:t.hz*l},f=yp(this.tactic,v,t.i,{x:h.x,d:Math.max(.4,m)}),g=un(f[0]+e.jx,-le+.2,le-.2),_=un(f[1]+e.jz,.4,Se-.2);!t.touched&&p<1.75&&this.tactic!==4&&s.cdD<=0&&(g=t.x-d/p*1.4,_=(t.z-u/p*1.4)*l,_>Se-.3&&(_=Se-.3,g=t.x+Math.sign(-d||e.jx||1)*1.4),Math.abs(g)>le-.2&&(g=Math.sign(g)*(le-.2)));let w=g-t.x,b=_*l-t.z,T=Math.hypot(w,b);if(T<.22)a.move(t.i,0,0);else{let S=Math.min(1,T/.7);a.move(t.i,w/T*S,b/T*S)}}struggle(t,e,n,s){let r=this.sim,a=r.time;t===s&&r.move(t.i,un(-t.x*.05,-.3,.3),hn(t.team)),a>=e.mashAt&&(e.mashAt=a+(.75+this.rng()*.5)/(e.hand*(.7+n*.35)),r.attack(t.i))}support(t,e){let n=this.sim,s=n.time,r=hn(t.team);if(s>=e.cheerAt&&(e.cheerAt=s+.7+this.rng()*1.8,n.attack(t.i)),!t.alive)return;s>=e.jAt&&(e.jAt=s+1+this.rng()*1.6,e.jx=this.gauss()*.8,e.jz=this.gauss()*.5);let a=t.hx+e.jx-t.x,o=t.hz+r*e.jz-t.z,l=Math.hypot(a,o);l<.3?n.move(t.i,0,0):n.move(t.i,a/l*.45,o/l*.45)}onEvents(t){for(let e of t)if(e.k==="result")for(let n of this.sim.players){if(!n.bot)continue;let s=e.team===n.team,r=e.i===n.i||e.by?.includes(n.i)||e.out.includes(n.i);if(this.rng()>(r?.45:.1))continue;let a=e.team<0?0:s?[0,1,4][this.rng()*3|0]:[2,3][this.rng()*2|0];this.brains[n.i].emo.push({at:this.sim.time+.4+this.rng()*1.1,e:a})}}moods(){for(let t of this.sim.players){let e=this.brains[t.i].emo;e.length&&this.sim.time>=e[0].at&&this.sim.emoji(t.i,e.shift().e)}}};var Yt,Pn,Na,gu,_r=!1,ny=!1,gc,Da=0,gr=0;try{_r=localStorage.getItem("hdd.mute")==="1"}catch{}var vc=()=>_r;function Mp(i){_r=i,Pn&&Pn.gain.setTargetAtTime(i?0:.8,Yt.currentTime,.03);try{localStorage.setItem("hdd.mute",i?"1":"0")}catch{}}function Ua(){if(!Yt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Yt=new i,Pn=Yt.createGain(),Pn.gain.value=_r?0:.8;let t=Yt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,Pn.connect(t).connect(Yt.destination),gu=Yt.createBuffer(1,Yt.sampleRate*2,Yt.sampleRate);let e=gu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;Na=Yt.createGain(),Na.gain.value=0;for(let[n,s,r]of[[520,.8,.5],[1150,1.2,.32]]){let a=_u(!0),o=yc(n,s),l=Yt.createGain(),c=Yt.createOscillator(),h=Yt.createGain();l.gain.value=r,c.frequency.value=.3+n/2600,h.gain.value=r*.4,c.connect(h).connect(l.gain),c.start(),a.connect(o).connect(l).connect(Na),a.start()}Na.connect(Pn)}Yt.state==="suspended"&&Yt.resume()}document.addEventListener("visibilitychange",()=>{Yt&&(document.hidden?Yt.suspend():Yt.resume())});var _u=i=>{let t=Yt.createBufferSource();return t.buffer=gu,t.loop=i,t},yc=(i,t)=>{let e=Yt.createBiquadFilter();return e.type="bandpass",e.frequency.value=i,e.Q.value=t,e},xr=(i,t,e,n)=>{let s=Yt.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(e,i+t),s.gain.exponentialRampToValueAtTime(1e-4,i+t+n),s};function rn(i,t,e,n,s,r){let a=Yt.createOscillator(),o=xr(i,.005,r,s);a.type=t,a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s),a.connect(o).connect(Pn),a.start(i),a.stop(i+s+.05)}function ri(i,t,e,n,s){let r=_u(!1),a=xr(i,.004,s,n);r.connect(yc(t,e)).connect(a).connect(Pn),r.start(i,Math.random()),r.stop(i+n+.05)}function _c(i,t,e,n,s,r){let a={a:[760,1220,2550],u:[340,820,2350]}[e],o=Yt.createOscillator(),l=Yt.createOscillator(),c=xr(i,.018,s,n);o.type=l.type="sawtooth",l.detune.value=9,o.frequency.setValueAtTime(t*.95,i),o.frequency.linearRampToValueAtTime(t*1.04,i+.04),o.frequency.linearRampToValueAtTime(t*.93,i+n),l.frequency.value=t,a.forEach((h,d)=>{let u=yc(h,[7,9,11][d]),p=Yt.createGain();p.gain.value=[1.5,.85,.3][d],o.connect(u),l.connect(u),u.connect(p).connect(c)}),c.connect(Pn),o.start(i),l.start(i),o.stop(i+n+.08),l.stop(i+n+.08),r==="h"&&ri(i-.03,1500,.8,.07,s*.5),r==="d"&&(ri(i-.012,2600,1.2,.02,s*.7),rn(i-.01,"sine",150,90,.03,s*.5))}var Sp=0;function bp(i,t=1){if(!Yt||_r)return .17;let e=Yt.currentTime+.03,n=Sp++%6,s=168+(1-i)*62+[0,6,2,8,2,5][n];return n===0?_c(e,s,"a",.15,.17*t,"h"):_c(e,s,"u",.1,.15*t,"d"),n===0?.2:.135+(1-i)*.02}var Ep=()=>{Sp=0},xc=(i,t,e)=>{t?rn(i,"sine",135,58,.24,e):(rn(i,"triangle",420,260,.07,e*.5),ri(i,1900,1,.05,e*.5))},iy="B.TTB.T.B.TTB.TT",sy=[0,null,2,4,7,null,4,2,9,7,null,4,2,4,2,null,0,null,2,4,7,9,12,null,9,7,4,null,2,null,0,null];function Fa(i){if(ny=i,!i){clearInterval(gc),gc=0;return}gc||!Yt||(gr=Yt.currentTime+.1,Da=0,gc=setInterval(()=>{if(!Yt||Yt.state!=="running"){gr=(Yt?.currentTime??0)+.1;return}for(;gr<Yt.currentTime+.25;){let t=iy[Da%16];if(t!=="."&&xc(gr,t==="B",.3),Da%2===0){let e=sy[Da/2%32];e!==null&&xu(gr,523.25*2**(e/12),.25)}gr+=.142,Da++}},60))}function xu(i,t,e){let n=Yt.createOscillator(),s=Yt.createOscillator(),r=Yt.createGain(),a=xr(i,.03,.055,e);n.type="triangle",n.frequency.setValueAtTime(t*.97,i),n.frequency.linearRampToValueAtTime(t,i+.05),s.frequency.value=6,r.gain.value=6,s.connect(r).connect(n.frequency),n.connect(a).connect(Pn),s.start(i),n.start(i),n.stop(i+e+.1),s.stop(i+e+.1),ri(i,t*2,4,e*.6,.012)}function Oa(i){Yt&&Na.gain.setTargetAtTime(.012+i*.1,Yt.currentTime,.25)}function Oe(i){if(!Yt||_r)return;let t=Yt.currentTime;switch(i){case"tap":rn(t,"triangle",520,780,.07,.16);break;case"touch":ri(t,2300,.9,.08,.7),rn(t,"square",300,130,.07,.12),rn(t+.05,"triangle",900,1350,.12,.16);break;case"lunge":ri(t,900,.7,.14,.18);break;case"dodge":ri(t,1500,.6,.18,.2),rn(t,"sine",300,620,.14,.09);break;case"grab":rn(t,"sine",150,48,.25,.55),ri(t,500,.8,.14,.45);break;case"miss":rn(t,"sine",110,45,.18,.32),ri(t,380,.7,.2,.3);break;case"free":rn(t,"sawtooth",220,900,.18,.1),ri(t,2600,.8,.12,.3);break;case"mash":rn(t,"triangle",190+Math.random()*60,120,.05,.14);break;case"whistle":for(let e of[0,.17]){let n=Yt.createOscillator(),s=Yt.createOscillator(),r=Yt.createGain(),a=xr(t+e,.01,.1,e?.34:.1);n.type="square",n.frequency.value=2650,s.frequency.value=38,r.gain.value=170,s.connect(r).connect(n.frequency),n.connect(a).connect(Pn),n.start(t+e),s.start(t+e),n.stop(t+e+.5),s.stop(t+e+.5)}break;case"cheer":{let e=xr(t,.12,.42,1.5),n=_u(!1);n.connect(yc(900,.6)).connect(e).connect(Pn),n.start(t),n.stop(t+1.8);for(let s=0;s<5;s++)_c(t+.05+Math.random()*.25,190+Math.random()*190,"a",.7,.045);for(let s=0;s<6;s++)xc(t+s*.12,s%3===0,.35);break}case"aww":for(let e=0;e<4;e++)_c(t+e*.03,230-e*22,e%2?"u":"a",.6,.05);break;case"win":[0,4,7,12,7,12,16].forEach((e,n)=>{xu(t+n*.13,523*2**(e/12),.3),xc(t+n*.13,n%2===0,.4)});break;case"lose":[7,4,2,0].forEach((e,n)=>xu(t+n*.24,392*2**(e/12),.4));break;case"emoji":rn(t,"sine",620,1100,.09,.14);break;case"heart":rn(t,"sine",72,42,.12,.6),rn(t+.16,"sine",64,38,.12,.45);break;case"count":rn(t,"triangle",660,660,.12,.2),xc(t,!0,.4);break;default:}}var Vt=i=>document.getElementById(i),ry="০১২৩৪৫৬৭৮৯",Zt=i=>String(i).replace(/\d/g,t=>ry[t]),Mc=i=>{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(i)},Ba=i=>i[Math.random()*i.length|0],ka=class{constructor({roster:t,scene:e,skill:n}){this.sim=new La(t,{scene:e}),this.crew=new mc(this.sim,{skill:n}),this.acc=0,this.local=!0,this.first=!0}get clock(){return this.sim.tick+this.acc/Qt}advance(t){for(this.first&&(this.first=!1,this.onSnap({...this.sim.snapshot(),ev:[]})),this.acc=Math.min(this.acc+t,.25);this.acc>=Qt&&!this.over;){this.acc-=Qt,this.crew.update(),this.sim.step();let e=this.sim.drain();e.length&&this.crew.onEvents(e),this.onSnap({...this.sim.snapshot(),ev:e}),this.sim.phase==="end"&&(this.over=!0,this.onReport?.(this.sim.report()))}}input(t,e){let n=this.sim;if((e.x||e.z||e.a||e.d)&&n.human(t),!n.players[t].auto){n.move(t,e.x,e.z);for(let s=0;s<e.a;s++)n.attack(t);for(let s=0;s<e.d;s++)n.defend(t)}}emoji(t,e){this.sim.emoji(t,e)}},Sc=class{constructor(t){this.net=t,this.off=-1/0,this.jit=1,this.idle=0,this.sent={}}get clock(){return performance.now()/1e3*30+this.off-2.2-Math.min(8,this.jit)}take(t){let e=t.k-performance.now()/1e3*30;e>this.off||this.off-e>45?this.off=e:this.off-=.004,this.jit=Math.max(this.jit*.985,this.off-e,.6),this.onSnap(t)}advance(){}input(t,e,n){let s=this.sent,r=Math.round(e.x*100)/100,a=Math.round(e.z*100)/100;this.idle++,(e.a||e.d||Math.abs(r-s.x)>.04||Math.abs(a-s.z)>.04||!(r||a)!=!(s.x||s.z)||this.idle>=(r||a?3:15))&&(this.idle=0,this.sent={x:r,z:a},this.net.send({t:"i",q:n,x:r,z:a,...e.a&&{a:e.a},...e.d&&{d:e.d}}))}emoji(t,e){this.net.send({t:"e",e})}},yu=class{constructor(t,e){this.sim=new La(t),this.sim.emit=()=>{},this.me=this.sim.players[e],this.you=e,this.hist=[],this.q=0,this.on=!1,this.was={x:0,z:0},this.fix={x:0,z:0}}sync(t){let e=this.sim;e.raider=t.r,e.phase=t.ph,e.breath=t.br,t.p.forEach((c,h)=>{let d=e.players[h];d.alive=!!(c[4]&1),d.touched=!!(c[4]&2),h!==this.you&&(d.vx=(c[0]-d.x)*15,d.vz=(c[1]-d.z)*15,d.x=c[0],d.z=c[1],d.f=c[2],d.st=c[3])});let n=t.p[this.you],s=this.me;if(t.ph!=="raid"||!(n[4]&1)||n[4]&4||n[3]>=it.hold){this.on=!1;return}if(!this.on){this.on=!0,this.hist.length=0,Object.assign(s,{x:n[0],z:n[1],f:n[2],st:it.free,vx:0,vz:0,cdA:n[5],cdD:n[6],qa:0,qd:0}),this.was={x:s.x,z:s.z};return}let r=this.hist.find(c=>c.q>=(t.ack|0));if(!r)return;let a=n[0]-r.x,o=n[1]-r.z,l=Math.hypot(a,o)>1.3?1:.22;for(let c of[s,this.was])c.x+=a*l,c.z+=o*l;this.fix.x-=a*l,this.fix.z-=o*l;for(let c of this.hist)c.x+=a*l,c.z+=o*l;this.hist=this.hist.filter(c=>c.q>=(t.ack|0))}tick(t){if(this.q++,this.on){let e=this.me;this.was={x:e.x,z:e.z},e.in.x=t.x,e.in.z=t.z,e.qa+=t.a,e.qd+=t.d,this.sim.stepPlayer(e,this.sim.players[this.sim.raider]),this.hist.push({q:this.q,x:e.x,z:e.z}),this.hist.length>90&&this.hist.shift()}return this.q}},bc=class{constructor(){this.x=this.z=this.a=this.d=0,this.keys=new Set,this.on=!1;let t=Vt("stick"),e=Vt("knob"),n=Vt("zone"),s=null,r=0,a=0,o=52,l=()=>{s=null,this.x=this.z=0,t.classList.remove("on"),t.style.left=t.style.top="",e.style.transform=""};n.addEventListener("pointerdown",u=>{s===null&&(s=u.pointerId,n.setPointerCapture(s),r=u.clientX,a=u.clientY,t.classList.add("on"),t.style.left=`${r}px`,t.style.top=`${a}px`,u.preventDefault())}),n.addEventListener("pointermove",u=>{if(u.pointerId!==s)return;let p=u.clientX-r,m=u.clientY-a,v=Math.hypot(p,m);v>o*1.5&&(r+=p*(1-o*1.5/v),a+=m*(1-o*1.5/v),t.style.left=`${r}px`,t.style.top=`${a}px`,p=u.clientX-r,m=u.clientY-a);let f=Math.hypot(p,m),g=Math.min(1,f/o);f<7?this.x=this.z=0:(this.x=p/f*g,this.z=m/f*g);let _=Math.min(f,o)/(f||1);e.style.transform=`translate(${p*_}px,${m*_}px)`});for(let u of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(u,p=>{p.pointerId===s&&l()});let c=(u,p)=>{u.addEventListener("pointerdown",m=>{m.preventDefault(),u.classList.add("down"),p(),Mc(8)});for(let m of["pointerup","pointercancel","pointerleave"])u.addEventListener(m,()=>u.classList.remove("down"));u.addEventListener("contextmenu",m=>m.preventDefault())};c(Vt("btnA"),()=>this.a++),c(Vt("btnD"),()=>this.d++);let h={KeyW:"u",ArrowUp:"u",KeyS:"n",ArrowDown:"n",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"};addEventListener("keydown",u=>{if(!this.on||u.target.tagName==="INPUT"||(h[u.code]&&(this.keys.add(h[u.code]),u.preventDefault()),u.repeat))return;(u.code==="KeyJ"||u.code==="Space"||u.code==="KeyZ")&&(this.a++,d("btnA"),u.preventDefault()),(u.code==="KeyK"||u.code==="ShiftLeft"||u.code==="ShiftRight"||u.code==="KeyX")&&(this.d++,d("btnD"),u.preventDefault());let p=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(u.code);p>=0&&this.onEmoji?.(p)}),addEventListener("keyup",u=>{h[u.code]&&this.keys.delete(h[u.code])}),addEventListener("blur",()=>{this.keys.clear(),s!==null&&l()});let d=u=>{Vt(u).classList.add("down"),setTimeout(()=>Vt(u).classList.remove("down"),90)};this.reset=()=>{this.keys.clear(),this.a=this.d=0,s!==null&&l()}}read(){let t=this.x,e=this.z,n=this.keys;if(n.size){t=(n.has("r")?1:0)-(n.has("l")?1:0),e=(n.has("n")?1:0)-(n.has("u")?1:0);let r=Math.hypot(t,e)||1;t/=r,e/=r}let s={x:t,z:e,a:this.a,d:this.d};return this.a=this.d=0,s}},za={touch:["ছুঁইছে!","টাচ!","লাগছে লাগছে!"],grab:["ধরছে!","জাপটাইয়া ধরছে!","ধর ধর ধর!"],free:["ছুইট্টা গেছে!","পিছলা মাছ!","ছুটছে রে!"],r1:["ফিরছে! +১","পয়েন্ট!"],r2:["এক ঢিলে দুই পাখি!","ডাবল আউট!"],r3:["পুরা মাঠ সাফ!","কী দেখাইলো ভাই!"],drag:["টাইনা লইয়া গেছে!","ঘাড়ে কইরা ফিরছে!"],tackle:["ধরা খাইছে!","মাটিতে শোয়াইছে!","আইজকা যাইতে দিমু না!"],sup:["সুপার ধরা! +২"],breath:["দম শেষ!","ফুস... দম গেছে!"],dod:["মরা-বাঁচা রেইডে মরা!"],empty:["খালি হাতে ফেরত","কিছুই হইলো না"],lona:["লোনা! পুরা দল আউট +২"]},ay={raider:"ওদের ঘরে ঢুকে <b>ছুঁয়ে</b> ফিরে আয়, দম থাকতে!",back:"ছুঁইছস! এইবার <b>ঘরে ফির!</b>",held:"বাটন চাপতেই থাক, <b>দাগ ছুঁইলেই</b> বাঁচা!",defend:"হাত থেকে বাঁচ, সুযোগ বুঝে <b>ধর!</b>",touched:"তোরে ছুঁইছে! ও ফিরলে তুই আউট, <b>আটকা!</b>",pile:"জাপটাইয়া ধরছে, <b>তুইও ধর!</b>",hold:"ছাড়িস না, <b>চাপতেই থাক!</b>",mate:"<b>চিল্লা!</b> তোর চিৎকারে দম বাড়ে",out:"তুই আউট। দল পয়েন্ট পাইলেই <b>তুই আগে ফিরবি</b>",out2:"তুই আউট। দল পয়েন্ট পাইলে এক এক কইরা ফেরে, <b>তোর আগে আরেকজন আছে</b>",revived:"মাঠে ফিরছস! বামে দেখ <b>কখন তোর পালা</b>"},oy={touch:'<path d="M22 50c-6-8-10-14-13-20-2-4 3-7 6-3l6 8V12c0-5 7-5 7 0v14-18c0-5 7-5 7 0v18-15c0-5 7-5 7 0v17-10c0-5 7-5 7 0v20c0 12-7 20-17 20-5 0-8-3-10-8z"/>',grab:'<path d="M8 20c0-6 7-6 8-1l2 9 1-16c0-5 7-5 7 0l1 14 3-10c2-5 8-3 7 2l-3 17 5-6c4-4 9 0 6 5L36 48c-3 5-7 8-13 8C13 56 9 48 9 40z"/><path d="M50 10l7-6M54 20h9M46 4V0" stroke-width="5" stroke-linecap="round" class="ln"/>',hop:'<path d="M30 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM22 24l14-1 11-8 4 5-12 11-3 8 11 5-3 14-7-1 1-9-15-7-9 10-9-2 1-6 6 1 8-10 1-8-7 5-6 8-5-4 7-11z"/><path d="M8 60h14M38 62h16" stroke-width="4" stroke-linecap="round" class="ln"/>',shout:'<path d="M6 24h12L44 8v48L18 40H6z"/><path d="M51 20c5 6 5 18 0 24M57 12c9 10 9 30 0 40" fill="none" stroke-width="5" stroke-linecap="round" class="ln"/>',mash:'<path d="M12 34c-5-2-6-9 0-10 0-6 7-8 10-4 2-5 9-5 11 0 4-3 10-1 10 5 6 0 8 7 5 13l-5 14c-2 5-6 7-12 7h-6c-6 0-9-4-11-9z"/><path d="M8 12L3 6M28 8V1M48 12l5-6" stroke-width="5" stroke-linecap="round" class="ln"/>'},Tp=i=>`<svg viewBox="0 0 64 64" aria-hidden="true">${oy[i]}</svg>`,ly={raider:[["touch","ছোঁ!"],["hop","লাফ"]],defend:[["grab","ধর!"],["hop","লাফ"]],mash:[["mash","চাপ!"],["mash","চাপ!"]],shout:[["shout","চিল্লা!"],["shout","চিল্লা!"]]},Ap=12,Ga=class{constructor({world:t,controls:e,source:n,roster:s,you:r,scene:a,demo:o=!1,onEnd:l}){Object.assign(this,{world:t,controls:e,source:n,roster:s,you:r,demo:o,onEnd:l}),this.team=r%2,this.buf=[],this.acc=0,this.raider=-1,this.last=null,this.winner=-1,this.done=-1,this.chantAt=0,this.heartAt=0,this.pad="",this.hintKey="",this.off={x:0,z:0},this.shown=null,this.speeds=new Float32Array(8),t.setScene(a),t.setPlayers(s,r),n.local||(this.pre=new yu(s,r)),n.onSnap=c=>this.push(c),o||this.setupHud(a)}push(t){if(this.buf.length&&t.k<=this.buf.at(-1).k)if(t.k<this.buf.at(-1).k-60)this.buf.length=0;else return;this.buf.push(t),this.buf.length>60&&this.buf.shift(),this.pre?.sync(t)}setupHud(t){let e=Vt("tags");e.replaceChildren(),this.tags=this.roster.map((o,l)=>{let c=document.createElement("div");c.className=`tag t${l%2}${l===this.you?" me":""}`;let h=document.createElement("span");if(h.textContent=o.name,c.append(h),o.bot){let u=document.createElement("i");u.textContent="BOT",c.append(u)}let d=document.createElement("em");return c.append(d),e.append(c),{el:c,e:d,t:0,bot:o.bot}}),Vt("du").innerHTML="<b>হা</b>"+"<b>ডু</b>".repeat(Ap),this.du=[...Vt("du").children];for(let o of[0,1])Vt("pips"+o).innerHTML="<i></i>".repeat(4),Vt("sc"+o).textContent="০";Vt("hud").className=`me${this.team}`,Vt("call").className="",Vt("hint").classList.remove("on"),Vt("raidNo").textContent="বনাম";let n=Vt("vs");n.replaceChildren();let s=document.createElement("h2");s.textContent=Si[t].name;let r=document.createElement("p");r.textContent=Si[t].sub,n.append(s,r);let a=document.createElement("div");a.className="cols";for(let o of[this.team,1-this.team]){let l=document.createElement("div");l.className=`t${o}`;let c=document.createElement("strong");c.textContent=Mi[o].name,l.append(c),this.roster.forEach((h,d)=>{if(d%2!==o)return;let u=document.createElement("span");u.textContent=h.name+(h.bot?" · BOT":""),d===this.you&&(u.className="you"),l.append(u)}),a.append(l)}n.append(a),n.classList.add("on"),Vt("hud").classList.add("intro"),this.score=[0,0]}sample(){let t=this.source.clock-(this.source.local?1:0),e=this.buf;if(!e.length)return null;let n=e.length-1;for(;n>0&&e[n].k>t;)n--;let s=e[n],r=e[n+1]??s,a=r===s?0:Math.max(0,Math.min(1,(t-s.k)/(r.k-s.k)));for(let l of e)if(l.k<=t&&l.k>this.done&&(this.done=l.k,l.ev))for(let c of l.ev)this.event(c);return{players:s.p.map((l,c)=>{let h=r.p[c],d=h[2]-l[2];d=Math.atan2(Math.sin(d),Math.cos(d));let u=r===s?0:Math.hypot(h[0]-l[0],h[1]-l[1])/(r.k-s.k)*30;return this.speeds[c]+=(u-this.speeds[c])*.3,{team:c%2,x:l[0]+(h[0]-l[0])*a,z:l[1]+(h[1]-l[1])*a,f:l[2]+d*a,st:(a>.5?h:l)[3],speed:this.speeds[c],alive:!!(l[4]&1),touched:!!(l[4]&2),auto:!!(l[4]&4),cdA:l[5],cdD:l[6]}}),phase:s.ph,pt:s.pt-(t-s.k)*Qt,raider:s.r,breath:(s.br+(r.br-s.br)*a)/Xi,grip:s.gr+(r.gr-s.gr)*a,dd:!!s.dd,sc:s.sc,n:s.n,q:s.q,you:this.you,demo:this.demo,last:this.last,winner:this.winner}}frame(t){for(this.acc=Math.min(this.acc+t,.2);this.acc>=Qt;){if(this.acc-=Qt,this.demo)continue;let n=this.controls.read(),s=this.world.flip;n.x*=s,n.z*=s;let r=this.pre?this.pre.tick(n):0;this.source.input(this.you,n,r)}this.source.advance(t);let e=this.sample();e&&(this.pre&&this.mine(e,t),this.speedFix(e),this.world.frame(t,e),this.demo||(this.hud(e,t),this.sound(e,t)),this.v=e)}mine(t,e){let n=t.players[this.you],s=this.pre,r=s.on&&t.phase==="raid",a=Math.min(1,this.acc/Qt),o={...s.me,x:s.was.x+(s.me.x-s.was.x)*a,z:s.was.z+(s.me.z-s.was.z)*a};if(r&&this.wasLive&&(this.off.x+=s.fix.x,this.off.z+=s.fix.z),s.fix.x=s.fix.z=0,r!==this.wasLive&&this.shown){let c=r?o.x:n.x,h=r?o.z:n.z;this.off.x=this.shown.x-c,this.off.z=this.shown.z-h}this.wasLive=r;let l=Math.exp(-11*e);this.off.x*=l,this.off.z*=l,r&&(n.x=o.x,n.z=o.z,n.f=o.f,n.st=o.st,n.speed=Math.hypot(o.vx,o.vz),n.cdA=o.cdA,n.cdD=o.cdD),n.x+=this.off.x,n.z+=this.off.z,this.shown={x:n.x,z:n.z}}speedFix(t){for(let e of t.players)(e.st===it.held||e.st===it.hold)&&(e.speed=0)}event(t){let e=this.world,n=this.you,s=r=>r===n;switch(t.k){case"raid":if(this.raider=t.i,this.last=null,this.demo)break;Ep(),Vt("vs").classList.remove("on"),Vt("hud").classList.remove("intro"),this.call(t.dd?"মরা-বাঁচা রেইড!":s(t.i)?"তোর দান!":`${this.roster[t.i].name} আসতেছে`,t.dd?"bad":`t${t.i%2}`,1.3),Oe("whistle"),s(t.i)&&Mc([40,40,40]);break;case"touch":if(e.burst(t.j,"#ffe600"),e.shake=.6,this.demo)break;Oe("touch"),this.call(Ba(za.touch),"good",.7),(s(t.i)||s(t.j))&&Mc(30);break;case"grab":if(e.shake=1,e.dustAt(e.chars[t.j].root.position.x,e.chars[t.j].root.position.z,14,1.3),this.demo)break;Oe("grab"),this.call(Ba(za.grab),"bad",.9),(s(t.i)||s(t.j))&&Mc(60);break;case"join":e.shake=.7,this.demo||Oe("grab");break;case"free":if(e.burst(t.i,"#7af0ff"),this.demo)break;Oe("free"),this.call(Ba(za.free),"good",.9);break;case"lunge":case"dodge":case"miss":this.demo||Oe(t.k);break;case"dive":this.demo||Oe("lunge");break;case"mash":this.demo||Oe("mash");break;case"cheer":e.chars[t.i]?.cheer(),s(t.i)&&!this.demo&&(Oe("tap"),Vt("du").classList.remove("up"),Vt("du").offsetWidth,Vt("du").classList.add("up"));break;case"emoji":if(this.demo)break;{let r=this.tags[t.i];r.e.textContent=ac[t.e]??"",r.t=2.2,r.e.classList.remove("pop"),r.e.offsetWidth,r.e.classList.add("pop"),Oe("emoji")}break;case"result":{if(this.last=t,t.team>=0&&e.confetti(t.lona?80:26),this.demo)break;let r=t.team===this.team,a=t.how==="touch"?"r"+Math.min(3,t.pts):t.sup?"sup":t.how;this.call(t.lona?Ba(za.lona):Ba(za[a]),t.team<0?"":r?"good":"bad",2,t.team<0?"":`${Mi[t.team].name} +${Zt(t.pts+(t.lona?2:0))}`),Oe(t.team<0?"aww":r?"cheer":"aww");break}case"revive":s(t.i)&&(this.backT=3);break;case"golden":this.demo||this.call("সমান সমান! সোনালি রেইড","good",1.6);break;case"end":if(this.winner=t.w,this.demo)break;e.confetti(140),Oe(t.w===this.team||t.w<0?"win":"lose"),this.call(t.w<0?"ড্র! কেউ কারো চেয়ে কম না":t.w===this.team?"জিতছি রে!":"আইজকা হাইরা গেলাম",t.w===this.team?"good":"bad",3);break;default:}}call(t,e,n,s=""){let r=Vt("call");r.replaceChildren();let a=document.createElement("b");if(a.textContent=t,r.append(a),s){let o=document.createElement("small");o.textContent=s,r.append(o)}r.className="",r.offsetWidth,r.className=`on ${e}`,this.callT=n}hud(t,e){this.callT>0&&(this.callT-=e)<=0&&Vt("call").classList.remove("on");let n={};this.tags.forEach((m,v)=>{let f=this.world.headAt(v,n);m.el.style.transform=`translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px)`,m.el.classList.toggle("out",!t.players[v].alive),m.el.classList.toggle("pile",v!==this.you&&t.players[v].st===it.hold),m.t>0&&(m.t-=e)<=0&&(m.e.textContent="");let g=t.players[v].auto&&!m.bot;g!==m.auto&&(m.auto=g,m.el.classList.toggle("auto",g))});for(let m of[0,1])if(t.sc[m]!==this.score[m]){this.score[m]=t.sc[m];let v=Vt("sc"+m);v.textContent=Zt(t.sc[m]),v.classList.remove("pop"),v.offsetWidth,v.classList.add("pop")}let s=[0,0];t.players.forEach(m=>{m.alive&&s[m.team]++});let r=`${s}`;if(r!==this.pipSig){this.pipSig=r;for(let m of[0,1])[...Vt("pips"+m).children].forEach((v,f)=>v.classList.toggle("on",f<s[m]))}t.n!==this.no&&(this.no=t.n,Vt("raidNo").textContent=t.n>Sa?"সোনালি রেইড":t.n?`রেইড ${Zt(t.n)}/${Zt(Sa)}`:"বনাম"),this.turns(t);let a=t.phase==="raid";Vt("dom").classList.toggle("on",a||t.phase==="ready");let o=t.breath*(Ap+1);this.du.forEach((m,v)=>{m.style.opacity=v<Math.floor(o)?1:v<o?.25+o%1*.75:.16}),Vt("dom").classList.toggle("low",a&&t.breath<.28),Vt("vig").style.opacity=a&&t.breath<.28?(.28-t.breath)*2.6:0;let l=t.players[this.you],c=t.raider>=0?t.players[t.raider]:null,h=c?.st===it.held&&a;Vt("grip").classList.toggle("on",h),h&&(Vt("gripBar").style.transform=`scaleX(${Math.max(.02,Math.min(1,t.grip))})`);let d,u="";if(!c||t.phase==="intro"||t.phase==="end"?d=this.pad||"defend":l.alive?t.raider===this.you?(d=l.st===it.held?"mash":"raider",u=l.st===it.held?"held":t.players.some(m=>m.touched)?"back":"raider"):c.team===this.team?(d="shout",u="mate"):(d=l.st===it.hold?"mash":"defend",u=l.st===it.hold?"hold":h?"pile":l.touched?"touched":"defend"):(d="shout",u=t.q&&t.q.slice(this.team*4,this.team*4+4).replace(/./g,m=>t.players[m].alive?"":m)[0]!==String(this.you)?"out2":"out"),!a&&t.phase!=="ready"&&(u=""),this.backT>0&&(this.backT-=e,!a&&l.alive&&t.raider!==this.you&&(u="revived")),d!==this.pad){this.pad=d;let[m,v]=ly[d];Vt("btnA").innerHTML=Tp(m[0])+`<span>${m[1]}</span>`,Vt("btnD").innerHTML=Tp(v[0])+`<span>${v[1]}</span>`,Vt("pads").className=d}let p=d==="raider"||d==="defend";Vt("btnA").style.setProperty("--cd",p?Math.min(1,l.cdA/1.2):0),Vt("btnD").style.setProperty("--cd",p?Math.min(1,l.cdD/1.25):0),u!==this.hintKey?(this.hintKey=u,this.hintT=3.4,u&&(Vt("hint").innerHTML=ay[u]),Vt("hint").classList.toggle("on",!!u)):this.hintT>0&&(this.hintT-=e)<=0&&Vt("hint").classList.remove("on")}turns(t){if(!t.q)return;let e=[...t.q.slice(this.team*4,this.team*4+4)].map(Number),n=t.phase==="ready"||t.phase==="raid"?t.raider:-1,s=`${e}|${n}|${e.map(o=>t.players[o].alive)}`;if(s===this.turnKey)return;this.turnKey=s,e.includes(n)&&e.unshift(...e.splice(e.indexOf(n),1));let r=0,a=document.createElement("h4");a.textContent="রেইডের পালা",Vt("turns").replaceChildren(a,...e.map(o=>{let l=document.createElement("div"),c=document.createElement("img"),h=document.createElement("span"),d=t.players[o].alive;l.className=`${o===this.you?"you":""} ${o===n?"now":""} ${d?"":"out"}`,c.src=wi(this.roster[o].look,this.team),c.alt=this.roster[o].name;let u=o===this.you?"তুই":this.roster[o].name;return h.textContent=d?o===n?`${o===this.you?"তুই":""} এখন`:`${Zt(++r)} ${u}`:`${o===this.you?"তুই":""} আউট`,l.append(c,h),l}))}sound(t,e){Oa(this.world.heat),t.phase==="raid"&&((this.chantAt-=e)<=0&&(this.chantAt=bp(t.breath,t.raider===this.you?1:.7)),t.breath<.28&&(this.heartAt-=e)<=0&&(this.heartAt=.72,Oe("heart")))}stop(){this.over=!0,this.demo||(Vt("tags").replaceChildren(),Vt("turns").replaceChildren(),Vt("vs").classList.remove("on"),Vt("call").className="",Vt("vig").style.opacity=0)}};var $i="#c4122f",Xn="#1c2561",Ec="#ffe27a",Mu=i=>i.afk>25;function cy(i){let t=new Set,e=[],n=(s,r,a,o)=>{let l=i.players.filter(c=>!t.has(c.i)&&!Mu(c)).sort((c,h)=>a(h)-a(c))[0];l&&a(l)>=o&&(t.add(l.i),e.push({title:s,why:r(l),p:l}))};return n("দমের রাজা",s=>`${Zt(s.touches)} জনরে ছুঁইয়া আউট`,s=>s.touches,2),n("লোহার হাত",s=>`${Zt(s.tackles)} বার ধরছে`,s=>s.tackles,2),n("পিছলা মাছ",s=>`${Zt(s.escapes+s.dodges)} বার হাত ফসকাইছে`,s=>s.escapes+s.dodges,2),n("মাঠের খাম্বা",s=>`${Zt(s.stillPct)}% সময় খাড়ায়া ছিল`,s=>s.stillPct,35),n("বেঞ্চের মালিক",s=>`${Zt(s.outs)} বার আউট`,s=>s.outs,3),n("চিল্লানি মাস্টার",s=>`${Zt(s.cheers)} টা চিৎকার`,s=>s.cheers,12),e.slice(0,4)}var hy=i=>i.players.filter(t=>!Mu(t)).sort((t,e)=>e.pts*3+e.escapes+e.dodges-(t.pts*3+t.escapes+t.dodges))[0];function uy(i,t){let e=i.players[t],n=i.winner===e.team,s=e.name;return Mu(e)?`${s} মাঠে ঘুমাইয়া পড়ছিল!`:e.pts>=8&&n?`${s} একাই মাঠ কাঁপাইলো!`:e.pts>=8?`${s} একা লড়ছে, দল ঘুমাইছে!`:e.stillPct>=55?`${s} সারা খেলা খাম্বার মতো খাড়া!`:e.outs>=4?`${s} মাঠে কম, বেঞ্চে বেশি!`:e.clutch?`${s} ফিরলো শেষ নিঃশ্বাসে!`:e.tackles>=3?`${s}-এর হাতে পড়লে রক্ষা নাই!`:i.winner<0?"সমানে সমান, কেউ ছাড়ে নাই!":n?`${s}-এর দলের বিরাট জয়!`:`${s}-এর দল হারছে, কিন্তু ডরায় নাই!`}var dy=i=>new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i});async function Rp(i,t,e){await Promise.all([document.fonts.load("80px Galada","হা"),document.fonts.load('800 40px "Baloo Da 2"',"হা"),document.fonts.load('500 40px "Baloo Da 2"',"হা")]).catch(()=>{});let n=document.createElement("canvas");n.width=1080,n.height=1350;let s=n.getContext("2d"),r=(m,v,f,g,_,w='800 # "Baloo Da 2"',b="center",T=980)=>{s.fillStyle=_,s.textAlign=b,s.textBaseline="alphabetic";do s.font=w.replace("#",`${g}px`),g*=.96;while(s.measureText(m).width>T&&g>14);return s.fillText(m,v,f),g},a="# Galada",o='800 # "Baloo Da 2"',l='500 # "Baloo Da 2"';s.fillStyle=Ec,s.fillRect(0,0,1080,1350);for(let m=0;m<1500;m++)s.fillStyle=m%3?"rgba(120,80,0,.07)":"rgba(255,255,255,.25)",s.fillRect(Math.random()*1080,Math.random()*1350,2+Math.random()*3,1+Math.random()*2);s.fillStyle="rgba(120,80,0,.08)",s.fillRect(0,674,1080,3),s.fillRect(539,0,2,1350),s.strokeStyle=$i,s.lineWidth=10,s.strokeRect(26,26,1028,1298),s.strokeStyle=Xn,s.lineWidth=3,s.strokeRect(42,42,996,1266),s.save(),s.beginPath(),s.rect(44,330,992,470),s.clip(),s.translate(540,640);for(let m=0;m<36;m+=2)s.fillStyle="rgba(196,18,47,.15)",s.beginPath(),s.moveTo(0,0),s.arc(0,0,900,m*Math.PI/18,(m+1)*Math.PI/18),s.fill();s.restore(),r("ভাইসব! ভাইসব! ভাইসব!",540,104,42,Xn,o),r("বিরাট হা-ডু-ডু খেলা",540,214,108,$i,a),r(`স্থান: ${Si[i.scene].name}  ·  ফলাফল প্রকাশ`,540,270,34,Xn,o),s.fillStyle=Xn,s.fillRect(44,296,992,78),r(uy(i,t),540,351,48,Ec,o,"center",950);let c=hy(i),h=await dy(wi(c.look,c.team,!0));h&&s.drawImage(h,330,372,420,420);for(let m of[0,1]){let v=m?880:200;r(Mi[m].name,v,480,66,m?Xn:$i,a,"center",270),r(Zt(i.score[m]),v,660,190,m?Xn:$i,o,"center",290),i.winner===m&&(s.save(),s.translate(v,722),s.rotate(-.06),s.fillStyle=m?Xn:$i,s.fillRect(-105,-36,210,54),r("বিজয়ী",0,5,42,Ec,o),s.restore())}s.fillStyle=$i,s.fillRect(44,790,992,66),r(`ম্যাচের সেরা: ${c.name}${c.bot?" (BOT)":""}  ·  ${Zt(c.pts)} পয়েন্ট`,540,837,40,Ec,o,"center",950);let d=cy(i),u=912;for(let m of d){r(m.title,76,u,44,$i,a,"left",270),r(m.p.name+(m.p.bot?" (BOT)":""),356,u,40,Xn,o,"left",290),r(m.why,1004,u,34,Xn,l,"right",340),s.fillStyle="rgba(28,37,97,.35)";for(let v=76;v<1004;v+=12)s.fillRect(v,u+20,5,2);u+=72}let p=i.players[t];return u=1204,s.fillStyle="rgba(196,18,47,.14)",s.fillRect(44,1148,992,80),r(`${p.name}: ${Zt(p.pts)} পয়েন্ট, ${Zt(p.touches)} ছোঁয়া, ${Zt(p.tackles)} ধরা, ${Zt(p.outs)} আউট, ${Zt(p.dist)} মিটার দৌড়`,540,u,34,Xn,o,"center",940),r("দম থাকলে আয়!",76,1290,50,$i,a,"left",400),r(e,1004,1286,32,Xn,o,"right",520),n}function Cp(i,t){let e=document.createElement("table");e.innerHTML="<thead><tr><th>খেলোয়াড়</th><th>পয়েন্ট</th><th>ছোঁয়া</th><th>ধরা</th><th>আউট</th><th>খাড়ায়া ছিল</th></tr></thead>";let n=document.createElement("tbody");for(let s of[...i.players].sort((r,a)=>a.pts-r.pts||a.tackles-r.tackles)){let r=document.createElement("tr");r.className=`t${s.team}${s.i===t?" you":""}`;let a=document.createElement("td"),o=document.createElement("span");o.textContent=s.name,a.append(o);let l=s.bot?"BOT":s.left?"চলে গেছে":s.afk>8?`AFK ${Zt(s.afk)} সে.`:"";if(l){let h=document.createElement("i");h.textContent=l,a.append(h)}r.append(a);for(let h of[s.pts,s.touches,s.tackles,s.outs]){let d=document.createElement("td");d.textContent=Zt(h),r.append(d)}let c=document.createElement("td");c.textContent=`${Zt(s.stillPct)}%`,s.stillPct>=45&&(c.className="lazy"),r.append(c),n.append(r)}return e.append(n),e}var fy={user_taken:"এই ইউজারনেম আরেকজন নিয়া নিছে",bad_user:"ইউজারনেম: ৩ থেকে ১৬টা ইংরেজি ছোট অক্ষর, সংখ্যা বা _",short_password:"পাসওয়ার্ড কমপক্ষে ৮ অক্ষর",easy_password:"পাসওয়ার্ড বেশি সোজা, আরেকটা দাও",bad_password:"পাসওয়ার্ডটা ঠিক নাই",wrong_login:"ইউজারনেম বা পাসওয়ার্ড মিলে নাই",wrong_code:"ইউজারনেম বা কোড মিলে নাই",slow_down:"বেশি বার চেষ্টা হইছে, একটু পরে আসো",log_in:"আবার লগইন করো",offline:"লগইনের সার্ভার পাওয়া যাইতেছে না, একটু পরে দেখো"},gs=i=>fy[i]??"কিছু একটা গোলমাল হইছে, আবার চেষ্টা করো",wc=class{#n;#s;#t;#i=null;#o=null;constructor(t,e){this.#n=t,this.#s=e,this.#t=t&&e.get("token")||"",this.onChange=()=>{}}get on(){return this.#n!==""}get in(){return this.#t!==""}get me(){return this.#i}async#e(t,e){let n,s=AbortSignal.timeout?.(2e4);try{n=await fetch(this.#n+t,{method:e?"POST":"GET",credentials:"omit",signal:s,headers:{...e&&{"Content-Type":"application/json"},...this.#t&&{Authorization:`Bearer ${this.#t}`}},body:e&&JSON.stringify(e)})}catch{throw new Error("offline")}let r=await n.json().catch(()=>({error:"offline"}));if(n.ok)return r;throw r.error==="log_in"&&this.#r("",null),new Error(r.error??"broken")}#r(t,e){this.#t=t,this.#s.set("token",t),this.#i=e,this.onChange(e)}async#l(t,e){let n=await this.#e(t,e);return this.#r(n.token,n.me),await this.flush().catch(()=>{}),n}signUp(t){return this.#l("/signup",t)}logIn(t){return this.#l("/login",t)}recover(t){return this.#l("/recover",t)}async logOut(){let t=this.#e("/logout",{}).catch(()=>{});this.#r("",null),await t}async delete(t){await this.#e("/delete",{password:t}),this.#r("",null)}async refresh(){this.in&&(this.#i=(await this.#e("/me")).me,this.onChange(this.#i),await this.flush())}async dress(t,e){this.in&&(this.#i=(await this.#e("/me",{name:t,look:e})).me)}async top(){return this.#e("/top")}get#a(){try{let t=JSON.parse(this.#s.get("receipts"));return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}keep(t){this.on&&t&&this.#s.set("receipts",JSON.stringify([...this.#a,t].slice(-10)))}flush(){return this.#o??=this.#c().finally(()=>{this.#o=null})}async#c(){let t=null;for(;this.in&&this.#a.length;){let e=this.#a[0];try{t=this.#h(await this.#e("/match",{receipt:e}))}catch(n){if(!["bad_receipt","old_receipt","used_receipt"].includes(n.message))throw n}this.#s.set("receipts",JSON.stringify(this.#a.filter(n=>n!==e)))}return t}async solo(t,e,n){return this.in?this.#h(await this.#e("/match",{level:t,won:e,pts:n.pts,touches:n.touches,tackles:n.tackles,escapes:n.escapes,best:n.best})):null}#h(t){return this.#i=t.me,this.onChange(t.me),t}};function Mt(i,t,...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t??{}))r!==void 0&&r!==!1&&(s==="class"?n.className=r:s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...e.flat().filter(s=>s!=null&&s!==!1)),n}var Ip=(i,t)=>Mt("img",{class:"mug",src:wi(i,0),alt:"",width:t,height:t});async function Pp(i){try{return await navigator.clipboard.writeText(i),!0}catch{return!1}}var Tc=class{#n=document.getElementById("panel");#s=document.getElementById("panelBody");#t;#i;#o;constructor({account:t,toast:e,dress:n}){this.#t=t,this.#i=e,this.#o=n,document.getElementById("panelX").addEventListener("click",()=>this.#n.close()),this.#n.addEventListener("click",s=>{s.target===this.#n&&this.#n.close()}),this.#n.addEventListener("close",()=>{this.#n.open||this.#s.replaceChildren()})}#e(t,...e){this.#s.replaceChildren(Mt("h2",{id:"panelT"},t),...e.filter(Boolean)),this.#n.open||this.#n.showModal(),this.#n.scrollTop=0}close(){this.#n.open&&this.#n.close()}account(){this.#t.in?this.#a():this.#r("signup")}#r(t){let e={signup:["নতুন একাউন্ট","একাউন্ট খোলো",c=>this.#t.signUp({...c,...this.#o()})],login:["লগইন","ঢোকো",c=>this.#t.logIn(c)],recover:["পাসওয়ার্ড ভুলে গেছি","নতুন পাসওয়ার্ড বসাও",c=>this.#t.recover(c)]}[t],n=t!=="login",s=Mt("p",{class:"err",role:"alert"}),r=Mt("button",{class:"btn gold",type:"submit"},Mt("b",null,e[1])),a=(c,h)=>Mt("label",null,c,Mt("input",{required:!0,autocapitalize:"none",...h})),o=Mt("form",{class:"form",noValidate:!0},a("ইউজারনেম (ইংরেজিতে)",{name:"user",autocomplete:"username",maxLength:16,placeholder:"যেমন: boltu99"}),t==="recover"&&a("একাউন্ট খোলার সময় পাওয়া কোড",{name:"code",autocomplete:"off",maxLength:30,placeholder:"XXXX-XXXX-XXXX-XXXX"}),a(t==="recover"?"নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)":n?"পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)":"পাসওয়ার্ড",{name:"password",type:"password",autocomplete:n?"new-password":"current-password",maxLength:128,minLength:n?8:1}),s,r);o.addEventListener("submit",async c=>{if(c.preventDefault(),r.disabled)return;let h=Object.fromEntries(new FormData(o));s.textContent="",r.disabled=!0;try{let d=await e[2](h);d.recovery?this.#l(d.recovery):(this.close(),this.#i(`আসো ${d.me.name}!`))}catch(d){s.textContent=gs(d.message)}finally{r.disabled=!1}});let l=(c,h)=>Mt("button",{class:"link",type:"button",onclick:()=>this.#r(h)},c);this.#e(e[0],t==="signup"&&Mt("ul",{class:"perks"},...["পয়েন্ট জমে, উপাধি বাড়ে: নতুন মুখ থেকে হাডুডু সম্রাট","৯টা ব্যাজ, আর নিজের সব হিসাব","অনলাইনে খেললে হপ্তার সেরা তালিকায় নাম","যে ফোনেই ঢোকো, নাম আর চেহারা সাথে থাকে"].map(c=>Mt("li",null,c))),o,Mt("div",{class:"foot"},t==="login"?l("নতুন একাউন্ট","signup"):l("আগের একাউন্টে ঢুকি","login"),t==="login"&&l("পাসওয়ার্ড ভুলছি","recover")),t==="signup"&&Mt("p",{class:"fine"},"ফোন নম্বর বা ইমেইল লাগে না। তাই অন্য কোথাও ব্যবহার করো এমন পাসওয়ার্ড দিও না।"))}#l(t){let e=Mt("button",{class:"btn teal",type:"button",onclick:async()=>this.#i(await Pp(t)?"কোড কপি হইছে":"কপি হয় নাই, লেইখা রাখো")},"কোড কপি করো");this.#e("কোডটা রাইখা দাও",Mt("p",null,"পাসওয়ার্ড ভুললে এই কোড দিয়া নতুন পাসওয়ার্ড বসাইবা। এইটা আর দেখানো হবে না।"),Mt("p",{class:"code"},t),e,Mt("button",{class:"btn gold",type:"button",onclick:()=>this.#a()},Mt("b",null,"লেইখা রাখছি")))}async#a(){let t=this.#t.me;if(!t){this.#e("একটু দাঁড়াও…");try{await this.#t.refresh()}catch(a){if(this.#t.in)return this.#e("প্রোফাইল",Mt("p",null,gs(a.message)))}if(t=this.#t.me,!t)return this.#r("login")}let e=t.title,n=e.next?(t.xp-e.from)/(e.next-e.from):1,s=t.badges.filter(a=>a.have>=a.need).length,r=(a,o)=>Mt("div",null,Mt("b",null,Zt(a)),Mt("span",null,o));this.#e("আমার খাতা",Mt("div",{class:"card"},Ip(t.look,72),Mt("div",null,Mt("b",null,t.name),Mt("small",null,"@"+t.user),Mt("em",{class:"a"},e.name))),Mt("div",{class:"bar",role:"img","aria-label":`${t.xp} পয়েন্ট`},Mt("i",{style:`width:${Math.round(n*100)}%`})),Mt("p",{class:"fine"},e.next?`${Zt(t.xp)} পয়েন্ট। আর ${Zt(e.next-t.xp)} হইলে "${e.nextName}"`:`${Zt(t.xp)} পয়েন্ট। এর উপরে আর কেউ নাই!`),Mt("div",{class:"stats"},r(t.matches,"ম্যাচ"),r(t.wins,"জয়"),r(t.touches,"ছোঁয়া"),r(t.tackles,"ধরা"),r(t.escapes,"ছুইট্টা ফেরা"),r(t.best,"এক রেইডে সেরা"),r(t.best_streak,"টানা অনলাইন জয়"),r(t.days,"টানা দিন")),Mt("h3",null,`ব্যাজ ${Zt(s)}/${Zt(t.badges.length)}`),Mt("ul",{class:"badges"},...t.badges.map(a=>Mt("li",{class:a.have>=a.need?"got":""},Mt("i",{"aria-hidden":"true"},a.icon),Mt("b",null,a.name),Mt("span",null,a.have>=a.need?"পাইছ!":`${a.how}${a.need>1?` (${Zt(a.have)}/${Zt(a.need)})`:""}`)))),Mt("div",{class:"foot"},Mt("button",{class:"link",type:"button",onclick:async()=>{this.close(),await this.#t.logOut(),this.#i("লগআউট হইছে")}},"লগআউট"),Mt("button",{class:"link",type:"button",onclick:()=>this.#c()},"একাউন্ট মুছি")))}#c(){let t=Mt("p",{class:"err",role:"alert"}),e=Mt("form",{class:"form",noValidate:!0},Mt("label",null,"পাসওয়ার্ড",Mt("input",{name:"password",type:"password",autocomplete:"current-password",required:!0,maxLength:128})),t,Mt("button",{class:"btn pink",type:"submit"},Mt("b",null,"চিরতরে মুছো")));e.addEventListener("submit",async n=>{n.preventDefault();try{await this.#t.delete(new FormData(e).get("password")),this.close(),this.#i("একাউন্ট মুছা হইছে")}catch(s){t.textContent=gs(s.message)}}),this.#e("একাউন্ট মুছবা?",Mt("p",null,"নাম, পয়েন্ট, ব্যাজ সব মুইছা যাবে। আর ফেরত আনা যাবে না।"),e,Mt("button",{class:"link",type:"button",onclick:()=>this.#a()},"‹ না, থাক"))}async top(){this.#e("হপ্তার সেরা",Mt("p",{class:"fine"},"আনতেছি…"));let t;try{t=await this.#t.top()}catch(n){return this.#n.open&&this.#e("হপ্তার সেরা",Mt("p",null,gs(n.message)))}if(!this.#n.open)return;let e=this.#t.me?.user;this.#e("হপ্তার সেরা",t.top.length?Mt("ol",{class:"top10"},...t.top.map((n,s)=>Mt("li",{class:n.user===e?"you":""},Mt("b",{class:"rank"},["🥇","🥈","🥉"][s]??Zt(s+1)),Ip(n.look,44),Mt("div",null,Mt("b",null,n.name),Mt("small",null,`${n.title} · ${Zt(n.wins)} জয়`)),Mt("b",null,Zt(n.xp))))):Mt("p",null,"এই হপ্তায় এখনো কেউ নাম লেখায় নাই। অনলাইনে একটা ম্যাচ খেললেই তুমি এক নম্বর!"),Mt("p",{class:"fine"},'শুধু "সবাই মিলে" ম্যাচের পয়েন্ট ধরা হয়। প্রতি শুক্রবার রাত ১২টায় আবার শূন্য থেকে শুরু।'),!this.#t.in&&Mt("button",{class:"btn gold",type:"button",onclick:()=>this.account()},Mt("b",null,"তালিকায় নাম তুলি")))}support(t){let e="01629242511";this.#e("ভালো লাগছে? পাশে থাকো",Mt("p",null,"খেলাটা সবার জন্য ফ্রি। আরো বেশি মানুষ একসাথে খেলতে বড় সার্ভার লাগে। এক কাপ চায়ের দাম দিলেও মাঠটা চালু থাকে।"),Mt("div",{class:"bkash"},Mt("span",null,"বিকাশ (bKash)"),Mt("b",{class:"code"},e),Mt("button",{class:"btn",type:"button",onclick:async()=>this.#i(await Pp(e)?"নম্বর কপি হইছে":e)},"নম্বর কপি করো")),Mt("p",{class:"fine"},"টাকা না দিলেও খেলার সবকিছু খোলা। একটা বন্ধুরে ডাইকা আনলেও অনেক বড় সাহায্য!"),Mt("button",{class:"btn teal",type:"button",onclick:t},"বন্ধুদের লিংক পাঠাই"))}};var Pt=i=>document.getElementById(i),ai={get:i=>{try{return localStorage.getItem("hdd."+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("hdd."+i,t)}catch{}}},Tu="wss://hadudu-online.onrender.com/ws",yr=Tu!=="",fn=new wc("",ai),Ac=()=>new URL(".",location.href).href,Ha,xs="medium",Mr,_s,We=null,dn=null,Ji="solo",Zi=0,Sr=0,bu=-1,Lp,Xa=i=>{document.body.dataset.screen=i,_s&&(_s.on=i==="play",_s.reset())};function Yn(i){let t=Pt("toast");t.textContent=i,t.matches(":popover-open")&&t.hidePopover?.(),t.showPopover?.(),t.classList.add("on"),clearTimeout(Lp),Lp=setTimeout(()=>Pt("toast").classList.remove("on"),2800)}var Bp=()=>Ea(Pt("name").value)||"খেলোয়াড়",Au=()=>{let i;do i=Math.random()*Si.length|0;while(i===bu);return bu=i},zp=i=>ap([i,...Array(7).fill(null)]);function kp(i){We?.stop(),We=null,We=i()}function Ru(){let i=zp(null),t=Mr.sceneId??Au(),e=new ka({roster:i,scene:t,skill:.9});e.onReport=()=>setTimeout(()=>{We?.source===e&&Ru()},4e3),kp(()=>new Ga({world:Mr,controls:_s,source:e,roster:i,you:0,scene:t,demo:!0})),bu=t}function vr(){Ji="home",dn?.close(),dn=null,Xa("home"),Pt("toast").classList.remove("on"),Ru(),Oa(0),Fa(!0),Gp(),yr&&location.search&&history.replaceState(null,"",location.pathname)}var Gp=()=>{Pt("streak").textContent=Sr>1?`টানা ${Zt(Sr)} জয়!`:""};function Su(i){Ji="solo";let t=zp({name:Bp(),look:Zi}),e=i??Au(),n=new ka({roster:t,scene:e,skill:[.85,au[xs]]});n.onReport=s=>Vp(s,0),Hp(n,t,0,e)}function Hp(i,t,e,n){Fa(!1),Xa("play"),kp(()=>new Ga({world:Mr,controls:_s,source:i,roster:t,you:e,scene:n}))}function Vp(i,t){let e=i.winner===t%2;Ji==="solo"&&(Sr=e?Sr+1:0,ai.set("streak."+xs,Sr));let n=py(i,t),s=We;setTimeout(async()=>{if(We!==s)return;let r=yr?Ac().replace(/^https?:\/\/|\/$/g,""):"হা-ডু-ডু",a=await Rp(i,t,r);We===s&&(a.setAttribute("role","img"),a.setAttribute("aria-label",`ফলাফল: পদ্মা ${i.score[0]}, মেঘনা ${i.score[1]}`),Pt("poster").replaceChildren(a),Pt("stats").replaceChildren(Cp(i,t)),my(n,s),Xa("report"),Pt("report").scrollTop=0,Oa(0),Fa(!0),Ru())},3400)}async function py(i,t){let e=i.players[t];return!fn.on||e.afk>25?null:Ji!=="solo"?(fn.keep(i.receipt),fn.flush()):fn.solo(xs,i.winner<0?0:i.winner===t%2?1:-1,e)}async function my(i,t){let e=Pt("earn");if(e.replaceChildren(),!fn.on)return;let n=null;try{n=await i}catch(s){s.message!=="too_soon"&&s.message!=="log_in"&&e.replaceChildren(Mt("p",null,gs(s.message)))}n?e.replaceChildren(Mt("p",null,`+${Zt(n.xp)} পয়েন্ট`,n.promoted?`! এখন তুমি "${n.me.title.name}"`:` · ${n.me.title.name}`,...n.badges.flatMap(s=>[Mt("br"),`${s.icon} নতুন ব্যাজ: ${s.name}`]))):fn.in||e.replaceChildren(Mt("button",{class:"link",type:"button",onclick:()=>Ha.account()},t.source.local?"লগইন করলে পয়েন্ট আর ব্যাজ জমে":"লগইন করলে এই ম্যাচের পয়েন্ট জমা হবে"))}async function gy(){let i=Pt("poster").firstChild;if(!i)return;let t=Ac(),e="হা-ডু-ডু খেললাম! দম থাকলে আয়:",n=await new Promise(a=>i.toBlob(a,"image/png")),s=new File([n],"hadudu.png",{type:"image/png"});try{if(navigator.canShare?.({files:[s]}))return await navigator.share({files:[s],text:`${e} ${t}`})}catch(a){if(a.name==="AbortError")return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download="hadudu.png",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3);try{await navigator.clipboard.writeText(`${e} ${t}`),Yn("পোস্টার নামছে, লিংকও কপি হইছে")}catch{Yn("পোস্টার নামছে")}}var Eu=class{constructor(t){this.first=t,this.token=null,this.tries=0,this.dead=!1,this.open(),setTimeout(()=>{!this.dead&&!this.token&&(Pt("wait").textContent="সার্ভার ঘুম থেইকা উঠতেছে, এক মিনিট দাঁড়াও…")},3500)}open(){this.ws=new WebSocket(Tu),this.ws.onopen=()=>{this.tries=0,Pt("net").classList.remove("on"),this.send(this.token?{t:"back",token:this.token}:this.first)},this.ws.onmessage=t=>{this.dead||xy(JSON.parse(t.data))},this.ws.onclose=()=>{if(this.dead)return;let t=!this.token;if(this.tries++>(t?30:7))return vr(),Yn("সার্ভার পাওয়া যাইতেছে না");t||Pt("net").classList.add("on"),setTimeout(()=>this.dead||this.open(),t?2500:400+this.tries*500)}}send(t){this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}close(){this.dead=!0,this.send({t:"leave"}),this.ws.close(),Pt("net").classList.remove("on")}},Wp="মাঠে নামার আগে",qn=null,Va="";function Wa(i="quick",t){if(!yr)return Yn("এই কপিতে অনলাইন নাই, একা খেলো");Ji="multi",dn?.close(),qn=null,Va="",Pt("side0").replaceChildren(),Pt("side1").replaceChildren(),Pt("wait").textContent="মাঠ খুঁজতেছি…",Pt("code").textContent=Wp,Xa("lobby"),dn=new Eu({t:"join",mode:i,room:t,name:Bp(),look:Zi})}function xy(i){switch(i.t){case"hi":dn.token=i.token;break;case"lobby":{let t=qn;qn=i,i.cd&&i.cd!==t?.cd&&Oe("count"),Xp();break}case"start":{let t=new Sc(dn);dn.game=t,Ji="multi",Hp(t,i.roster,i.you,i.scene);break}case"s":dn.game?.take(i);break;case"report":We&&!We.demo&&Vp(i,We.you);break;case"err":{let t={noroom:"রুমটা আর নাই, নতুন মাঠে নিতেছি",full:"রুম ভরা, নতুন মাঠে নিতেছি",playing:"ওরা খেলা শুরু কইরা দিছে, নতুন মাঠে নিতেছি",gone:"ম্যাচটা শেষ হইয়া গেছে",busy:"সার্ভার এখন ভরা, একটু পরে আইসো",idle:"অনেকক্ষণ কেউ খেলে নাই, রুম বন্ধ"}[i.c],e=document.body.dataset.screen;if((i.c==="gone"||i.c==="idle")&&e==="report"){dn.close(),dn=qn=null;break}["noroom","full","playing"].includes(i.c)||i.c==="gone"&&e==="lobby"&&!qn?.priv?Wa("quick"):vr(),t&&(i.c!=="gone"||e==="play")&&Yn(t);break}default:}}function Xp(){let i=qn,t=i.slots[i.you],e=i.slots.filter(Boolean).length,n=i.slots.filter(r=>r?.ready).length,s=JSON.stringify([i.slots,i.you,i.priv]);if(s!==Va){let r=Va?JSON.parse(Va)[0]:[];Va=s;for(let a of[0,1])Pt("side"+a).replaceChildren(...[0,1,2,3].map(o=>{let l=o*2+a,c=i.slots[l],h=document.createElement(c||!i.priv?"div":"button");h.className="seat"+(l===i.you?" you":"")+(c?.ready?" ok":"")+(c&&!r[l]?" join":"");let d=document.createElement("div"),u=document.createElement("b"),p=document.createElement("small");if(c){let m=document.createElement("img");m.alt="",m.src=wi(c.look,a),u.textContent=c.name,p.textContent=c.ready?"রেডি":l===i.you?"এইটা তুমি":"ভাবতেছে…",h.append(m)}else{let m=document.createElement("span");m.className="none",m.textContent="?",u.textContent="খালি",p.textContent=i.priv?"এইখানে আসো":"BOT নামবে",h.append(m),i.priv&&(h.onclick=()=>dn.send({t:"seat",s:l}))}return d.append(u,p),h.append(d),h}))}Pt("code").textContent=i.priv?`রুম ${i.room}`:Wp,Pt("mkpriv").hidden=i.priv,Pt("start").classList.toggle("on",t.ready),Pt("start").querySelector("b").textContent=t.ready?"রেডি!":"Start",Pt("startSub").textContent=t.ready?"আবার চাপলে বাতিল":e<8?`${Zt(8-e)} জায়গায় BOT নামবে`:"আটজনই মানুষ!",Pt("wait").className=i.cd?"count":"",Pt("wait").textContent=i.cd?`খেলা শুরু ${Zt(i.cd)}…`:e===1?"আর কেউ আসে নাই। বন্ধুদের ডাকো, নাইলে Start চাপো":`${Zt(e)} জন মাঠে, ${Zt(n)} জন রেডি। সবাই Start দিলেই খেলা`}async function _y(){if(!qn)return;let i=`${Ac()}?room=${qn.room}`,t="হা-ডু-ডু খেলবি? দম থাকলে আয়:";try{if(navigator.share&&matchMedia("(pointer:coarse)").matches)return await navigator.share({text:t,url:i})}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(`${t} ${i}`),Yn("লিংক কপি হইছে, গ্রুপে ছাড়ো")}catch{Yn(i)}}async function vy(){let i=Ac(),t="হা-ডু-ডু খেলবি? দম থাকলে আয়:";try{if(navigator.share)return await navigator.share({text:t,url:i})}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(`${t} ${i}`),Yn("লিংক কপি হইছে, গ্রুপে ছাড়ো")}catch{Yn(i)}}function Dp(i){xs=Object.hasOwn(au,i)?i:"medium",ai.set("level",xs),document.querySelector(`#levels [value=${xs}]`).checked=!0,Sr=Number(ai.get("streak."+xs))||0,Gp()}function Np(i){Pt("accT").textContent=i?i.name:fn.in?"আমার খাতা":"লগইন",i&&(Pt("name").value=i.name,ai.set("name",i.name),wu(i.look))}var Up,Fp=()=>{clearTimeout(Up),fn.in&&(Up=setTimeout(()=>fn.dress(Ea(Pt("name").value),Zi).then(()=>{Pt("accT").textContent=fn.me.name},()=>{}),800))};function wu(i){Zi=(i+ur)%ur,ai.set("look",Zi),Pt("faceImg").src=wi(Zi,0)}var Op=()=>{Pt("mute").textContent=vc()?"সাউন্ড বন্ধ":"সাউন্ড চালু",Pt("mute").setAttribute("aria-pressed",vc())},an=(i,t)=>Pt(i).addEventListener("click",()=>{Ua(),Oe("tap"),t()});async function yy(){try{Mr=new dc(Pt("stage"))}catch{Pt("load").textContent="এই ব্রাউজারে 3D চলে না। Chrome দিয়া খুইলা দেখো।",Pt("load").style.cssText="color:#fff;padding:24px;text-align:center;font-size:20px";return}_s=new bc,await Promise.race([Promise.all([document.fonts.load("60px Galada","হা"),document.fonts.load('800 20px "Baloo Da 2"',"হা")]),new Promise(a=>setTimeout(a,2500))]).catch(()=>{}),Pt("name").value=ai.get("name")??"",wu(Number(ai.get("look")??Math.random()*ur|0)|0),Op(),Dp(ai.get("level")),Ha=new Tc({account:fn,toast:Yn,dress:()=>({name:Ea(Pt("name").value),look:Zi})}),fn.onChange=Np,Np(null),fn.refresh().catch(()=>{}),Pt("top").hidden=Pt("acc").hidden=!fn.on,yr&&fetch(Tu.replace(/^ws(.*)\/ws$/,"http$1/healthz"),{mode:"no-cors"}).catch(()=>{}),Pt("levels").addEventListener("change",a=>{Dp(a.target.value),Ua(),Oe("tap")}),an("top",()=>Ha.top()),an("acc",()=>Ha.account());for(let a of["support","support2"])an(a,()=>Ha.support(vy));Pt("name").addEventListener("change",()=>{Pt("name").value=Ea(Pt("name").value),ai.set("name",Pt("name").value),Fp()}),Pt("name").addEventListener("keydown",a=>{a.key==="Enter"&&a.target.blur()});for(let[a,o]of[["lookL",-1],["lookR",1],["face",1]])an(a,()=>{wu(Zi+o),Fp()});an("solo",()=>Su()),an("multi",()=>Wa("quick")),an("how",()=>Pt("help").showModal()),an("helpOk",()=>Pt("help").close()),Pt("mute").addEventListener("click",()=>{Ua(),Mp(!vc()),Op(),Oe("tap")}),an("start",()=>{let a=qn?.slots[qn.you];a&&dn.send({t:"start",on:!a.ready})}),an("leave",vr),an("invite",_y),an("mkpriv",()=>Wa("private")),an("again",()=>{Ji==="multi"&&dn&&qn?(Xa("lobby"),Xp()):Ji==="multi"?Wa("quick"):Su()}),an("share",gy),an("home2",vr);let i=0;Pt("quit").addEventListener("click",()=>{if(performance.now()-i<2500)return vr();i=performance.now(),Yn("আবার চাপলে খেলা ছাড়বা")});let t=0,e=a=>{!We||We.demo||performance.now()-t<900||(t=performance.now(),We.source.emoji(We.you,a),Pt("emo").classList.add("wait"),setTimeout(()=>Pt("emo").classList.remove("wait"),900))};Pt("emo").append(...ac.map((a,o)=>{let l=document.createElement("button");return l.textContent=a,l.setAttribute("aria-label",`ইমোজি ${o+1}`),l.addEventListener("pointerdown",c=>{c.preventDefault(),e(o)}),l})),_s.onEmoji=e,addEventListener("pointerdown",()=>{Ua(),We?.demo&&Fa(!0)},{once:!0});for(let a of["zone","btnA","btnD","stage"])Pt(a).addEventListener("touchstart",o=>{o.cancelable&&o.preventDefault()},{passive:!1});yr||(Pt("multi").hidden=Pt("share").hidden=!0,Pt("again").parentElement.style.gridTemplateColumns="1fr");let n=performance.now(),s=a=>{requestAnimationFrame(s);let o=Math.min(.1,(a-n)/1e3);n=a,We?.frame(o)},r=new URLSearchParams(location.search).get("room");Mr.setScene(Au()),vr(),requestAnimationFrame(s),r&&yr&&Wa("room",r),globalThis.hdd={world:Mr,get match(){return We},get net(){return dn},solo:Su}}yy();
