var nf=0,Ph=1,sf=2;var _a=1,rf=2,gr=3,Yi=0,Be=1,un=2,xs=0,xr=1,_r=2,Lh=3,Dh=4,af=5;var _s=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,Nh=204,Uh=205,mf=206,gf=207,xf=208,_f=209,yf=210,vf=211,Mf=212,Sf=213,bf=214,Go=0,Ho=1,Vo=2,Ks=3,Wo=4,Xo=5,qo=6,Yo=7,_l=0,wf=1,Tf=2,ai=0,Fh=1,Oh=2,Bh=3,zh=4,kh=5,Gh=6,Hh=7,Sh="attached",Ef="detached",Vh=300,Si=301,$i=302,ya=303,va=304,$o=1e3,ni=1001,Zo=1002,_e=1003,yl=1004;var Wh=1005;var on=1006,Af=1007;var ys=1008;var dn=1009,Xh=1010,qh=1011,yr=1012,vl=1013,$n=1014,nn=1015,Zn=1016,Ml=1017,Sl=1018,vs=1020,Yh=35902,$h=35899,Zh=1021,Jh=1022,Dn=1023,si=1026,oi=1027,bl=1028,wl=1029,Zi=1030,Tl=1031;var El=1033,Ma=33776,Sa=33777,ba=33778,wa=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Ta=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Gl=37812,Hl=37813,Vl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,tc=36283,ec=36284,Ea=36285,nc=36286;var Zr=2300,Jo=2301,zo=2302,bh=2303,wh=2400,Th=2401,Eh=2402;var Rf=3200;var Aa=0,Cf=1,bi="",Ve="srgb",Jr="srgb-linear",Kr="linear",ue="srgb";var ko=7680;var If=519,Pf=512,Lf=513,Df=514,Kh=515,Nf=516,Uf=517,jh=518,Qh=519,tu=35044;var eu="300 es",In=2e3,js=2001;function Om(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bm.Float16Array=Float16Array);function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=jr("canvas");return i.style.display="block",i}var _d={},Qs=null;function Qr(...i){let t="THREE."+i.shift();Qs?Qs("log",t,...i):console.log(t,...i)}function Of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Of(i);let t="THREE."+i.shift();if(Qs)Qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Of(i);let t="THREE."+i.shift();if(Qs)Qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in _d||(_d[t]=!0,Bt(...i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[Go]:Go,[Vo]:qo,[Wo]:Wo,[Ks]:Xo,[Ho]:Ho,[qo]:Vo,[Yo]:Yo,[Xo]:Ks},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,Ko=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function km(i,t){return(i%t+t)%t}function Jc(i,t,e){return(1-e)*i+e*t}function ic(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==p||h!==g){let f=l*d+c*p+h*g+u*y;f<0&&(d=-d,p=-p,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new O,yd=new Ye,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],_=s[1],T=s[4],S=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*f+o*T+l*b,r[6]=a*m+o*S+l*x,r[1]=c*y+h*_+u*E,r[4]=c*f+h*T+u*b,r[7]=c*m+h*S+u*x,r[2]=d*y+p*_+g*E,r[5]=d*f+p*T+g*b,r[8]=d*m+p*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Xt,vd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ie=Gm();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=jr("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qc(s[a].image)):r.push(Qc(s[a]))}else r=Qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Vm=0,th=new O,ln=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=on,a=ys,o=Dn,l=dn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ji(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Vh;ln.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(p+1)/2,E=(m+1)/2,b=(h+d)/4,x=(u+y)/4,w=(g+f)/4;return T>S&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,f)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ui.crossVectors(n,yn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ui.crossVectors(n,yn)),Ui.normalize(),ao.crossVectors(yn,Ui),s[0]=Ui.x,s[4]=ao.x,s[8]=yn.x,s[1]=Ui.y,s[5]=ao.y,s[9]=yn.y,s[2]=Ui.z,s[6]=ao.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],_=n[3],T=n[7],S=n[11],E=n[15],b=s[0],x=s[4],w=s[8],I=s[12],R=s[1],U=s[5],B=s[9],D=s[13],k=s[2],q=s[6],K=s[10],z=s[14],Q=s[3],X=s[7],tt=s[11],xt=s[15];return r[0]=a*b+o*R+l*k+c*Q,r[4]=a*x+o*U+l*q+c*X,r[8]=a*w+o*B+l*K+c*tt,r[12]=a*I+o*D+l*z+c*xt,r[1]=h*b+u*R+d*k+p*Q,r[5]=h*x+u*U+d*q+p*X,r[9]=h*w+u*B+d*K+p*tt,r[13]=h*I+u*D+d*z+p*xt,r[2]=g*b+y*R+f*k+m*Q,r[6]=g*x+y*U+f*q+m*X,r[10]=g*w+y*B+f*K+m*tt,r[14]=g*I+y*D+f*z+m*xt,r[3]=_*b+T*R+S*k+E*Q,r[7]=_*x+T*U+S*q+E*X,r[11]=_*w+T*B+S*K+E*tt,r[15]=_*I+T*D+S*z+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],f=t[11],m=t[15],_=l*p-c*d,T=o*p-c*u,S=o*d-l*u,E=a*p-c*h,b=a*d-l*h,x=a*u-o*h;return e*(y*_-f*T+m*S)-n*(g*_-f*E+m*b)+s*(g*T-y*E+m*x)-r*(g*S-y*b+f*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],f=t[14],m=t[15],_=e*o-n*a,T=e*l-s*a,S=e*c-r*a,E=n*l-s*o,b=n*c-r*o,x=s*c-r*l,w=h*y-u*g,I=h*f-d*g,R=h*m-p*g,U=u*f-d*y,B=u*m-p*y,D=d*m-p*f,k=_*D-T*B+S*U+E*R-b*I+x*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*D-l*B+c*U)*q,t[1]=(s*B-n*D-r*U)*q,t[2]=(y*x-f*b+m*E)*q,t[3]=(d*b-u*x-p*E)*q,t[4]=(l*R-a*D-c*I)*q,t[5]=(e*D-s*R+r*I)*q,t[6]=(f*S-g*x-m*T)*q,t[7]=(h*x-d*S+p*T)*q,t[8]=(a*B-o*R+c*w)*q,t[9]=(n*R-e*B-r*w)*q,t[10]=(g*b-y*S+m*_)*q,t[11]=(u*S-h*b-p*_)*q,t[12]=(o*I-a*U-l*w)*q,t[13]=(e*U-n*I+s*w)*q,t[14]=(y*T-g*E-f*_)*q,t[15]=(h*E-u*T+d*_)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,y=a*h,f=a*u,m=o*u,_=l*c,T=l*h,S=l*u,E=n.x,b=n.y,x=n.z;return s[0]=(1-(y+m))*E,s[1]=(p+S)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(d+m))*b,s[6]=(f+_)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(f-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===js)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===In)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===js)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new O,kn=new Wt,Wm=new O(0,0,0),Xm=new O(1,1,1),Ui=new O,ao=new O,yn=new O,Sd=new Wt,bd=new Ye,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,wd=new O,Ns=new Ye,di=new Wt,oo=new O,Br=new O,Ym=new O,$m=new Ye,Td=new O(1,0,0),Ed=new O(0,1,0),Ad=new O(0,0,1),Rd={type:"added"},Zm={type:"removed"},Us={type:"childadded",child:null},eh={type:"childremoved",child:null},nh=!0,ih=!0,$e=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new en,n=new Ye,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Xt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=nh,this.matrixWorldAutoUpdate=ih,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Br,oo,this.up):di.lookAt(oo,Br,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(di),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),Us.child=t,this.dispatchEvent(Us),Us.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih=t}};$e.DEFAULT_UP=new O(0,1,0);var Pn=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=km(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sh(a,r,t+1/3),this.g=sh(a,r,t),this.b=sh(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ve){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(hs),Gn.s===0&&(Gn.h=hs.h),hs.s===0&&(hs.h=Gn.h);let n=Jc(Gn.h,hs.h,e),s=Jc(Gn.s,hs.s,e),r=Jc(Gn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Rt;Rt.NAMES=Hf;var na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new O,fi=new O,rh=new O,pi=new O,Fs=new O,Os=new O,Cd=new O,ah=new O,oh=new O,lh=new O,ch=new ae,hh=new ae,uh=new ae,ir=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),fi.subVectors(n,e),rh.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(fi),l=Hn.dot(rh),c=fi.dot(fi),h=fi.dot(rh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,n),uh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(hh,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),fi.subVectors(t,e),Hn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,n),Os.subVectors(r,n),ah.subVectors(t,n);let l=Fs.dot(ah),c=Os.dot(ah);if(l<=0&&c<=0)return e.copy(n);oh.subVectors(t,s);let h=Fs.dot(oh),u=Os.dot(oh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Fs,a);lh.subVectors(t,r);let p=Fs.dot(lh),g=Os.dot(lh);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Os,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Cd.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Cd,o);let m=1/(f+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),co.subVectors(this.max,zr),Bs.subVectors(t.a,zr),zs.subVectors(t.b,zr),ks.subVectors(t.c,zr),!dh(Km,Bs,zs,ks,co)))return!1;Fi.subVectors(zs,Bs),Oi.subVectors(ks,zs),us.subVectors(Bs,ks);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-us.z,us.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,us.z,0,-us.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-us.y,us.x,0];return dh(e,Bs,zs,ks,co)?(ho.crossVectors(Fi,Oi),e=[ho.x,ho.y,ho.z],dh(e,Bs,zs,ks,co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,lo=new Xn,Bs=new O,zs=new O,ks=new O,Fi=new O,Oi=new O,us=new O,zr=new O,co=new O,ho=new O,ds=new O,Km=[1,0,0,0,1,0,0,0,1];function dh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new O,uo=new Ft,jm=0,Ce=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var sr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qm=new Xn,kr=new O,fh=new O,qn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(fh)),this.expandByPoint(kr.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t0=0,Cn=new Wt,ph=new $e,Gs=new O,vn=new Xn,Gr=new Xn,ti=new O,fo=new O,po=new O,Ne=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Om(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,vn.min),po.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(vn.min,Gr.min),po.addVectors(vn.max,Gr.max),vn.expandByPoint(fo),vn.expandByPoint(po)):(vn.expandByPoint(Gr.min),vn.expandByPoint(Gr.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),ti.add(Gs)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;let h=new O,u=new O,d=new O,p=new Ft,g=new Ft,y=new Ft,f=new O,m=new O;function _(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(p),y.sub(p);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(f.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(B),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(B),o[I].add(f),o[R].add(f),o[U].add(f),l[I].add(m),l[R].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let U=T[I],B=U.start,D=U.count;for(let k=B,q=Math.min(t.count,B+D);k<q;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new O,E=new O,b=new O,x=new O;function w(I){b.fromBufferAttribute(s,I),x.copy(b);let R=o[I];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),E.crossVectors(x,R);let B=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,B)}for(let I=0,R=n.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new O,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?sc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.data.array)}},mh=new O,e0=new O,n0=new Xt,Wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mh.subVectors(n,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n0.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i0=0,Yn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=xr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hs,Hr=new O,Vs=new O,Ws=new O,Xs=new Ft,Vr=new Ft,Vf=new Wt,mo=new O,Wr=new O,go=new O,Pd=new Ft,gh=new Ft,Ld=new Ft,sa=class extends $e{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ia(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ar(n,3,0,!1)),Hs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xo(mo.set(-.5,-.5,0),Ws,a,Vs,s,r),xo(Wr.set(.5,-.5,0),Ws,a,Vs,s,r),xo(go.set(.5,.5,0),Ws,a,Vs,s,r),Pd.set(0,0),gh.set(1,0),Ld.set(1,1);let o=t.ray.intersectTriangle(mo,Wr,go,!1,Hr);if(o===null&&(xo(Wr.set(-.5,.5,0),Ws,a,Vs,s,r),gh.set(0,1),o=t.ray.intersectTriangle(mo,go,Wr,!1,Hr),o===null))return;let l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:ir.getInterpolation(Hr,mo,Wr,go,Pd,gh,Ld,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xo(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*Xs.x-s*Xs.y,Vr.y=s*Xs.x+r*Xs.y):Vr.copy(Xs),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Vf)}var gi=new O,xh=new O,_o=new O,yo=new O,lr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xh.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=yo.dot(this.direction),l=-yo.dot(_o),c=yo.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(_o,d),p}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,y=e.y-a.y,f=e.z-a.z,m=n.x-a.x,_=n.y-a.y,T=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,w,I,R,U,B,D,k,q,K,z,Q;if(S>=E&&S>=b?(I=l,B=u,q=g,Q=m,l>=0?(x=c,w=h,R=d,U=p,D=y,k=f,K=_,z=T):(x=h,w=c,R=p,U=d,D=f,k=y,K=T,z=_)):E>=b?(I=c,B=d,q=y,Q=_,c>=0?(x=h,w=l,R=p,U=u,D=f,k=g,K=T,z=m):(x=l,w=h,R=u,U=p,D=g,k=f,K=m,z=T)):(I=h,B=p,q=f,Q=T,h>=0?(x=l,w=c,R=u,U=d,D=g,k=y,K=m,z=_):(x=c,w=l,R=d,U=u,D=y,k=g,K=_,z=m)),I===0)return null;let X=x/I,tt=w/I,xt=1/I,wt=R-X*B,gt=U-tt*B,Y=D-X*q,ft=k-tt*q,Et=K-X*Q,Ot=z-tt*Q,Mt=Et*ft-Ot*Y,$t=wt*Ot-gt*Et,Pe=Y*gt-ft*wt;if(s){if(Mt<0||$t<0||Pe<0)return null}else if((Mt<0||$t<0||Pe<0)&&(Mt>0||$t>0||Pe>0))return null;let kt=Mt+$t+Pe;if(kt===0)return null;let fe=xt*(Mt*B+$t*q+Pe*Q);return(kt>0?fe<0:fe>0)?null:this.at(fe/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new Wt,fs=new lr,vo=new qn,Nd=new O,Mo=new O,So=new O,bo=new O,Ud=new O,Fd=new O,Od=new O,wo=new Ft,To=new Ft,Eo=new Ft,_h=new ae,Ao=new ae,Bd=new O,Ro=new O,de=class extends $e{constructor(t=new Ne,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_h.fromBufferAttribute(a[c],e),o?Ao.addScaledVector(_h,u):Ao.addScaledVector(_h.sub(n),u))}n.add(Ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(vo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(vo,Nd)===null||fs.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),T=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=_,E=T;S<E;S+=3){let b=o.getX(S),x=o.getX(S+1),w=o.getX(S+2);s=Co(this,m,t,n,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let _=o.getX(f),T=o.getX(f+1),S=o.getX(f+2);s=Co(this,a,t,n,c,h,u,_,T,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),T=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=_,E=T;S<E;S+=3){let b=S,x=S+1,w=S+2;s=Co(this,m,t,n,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let _=f,T=f+1,S=f+2;s=Co(this,a,t,n,c,h,u,_,T,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function s0(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Mo),i.getVertexAttribute("position",l,So),i.getVertexAttribute("position",c,bo);let h=s0(i,t,e,n,Mo,So,bo,Bd);if(h){let u=new O;ir.getBarycoord(Bd,Mo,So,bo,u),s&&(i.getVertexAttribute("uv",o,wo),i.getVertexAttribute("uv",l,To),i.getVertexAttribute("uv",c,Eo),h.uv=new Ft().addScaledVector(wo,u.x).addScaledVector(To,u.y).addScaledVector(Eo,u.z)),r&&(i.getVertexAttribute("uv1",o,wo),i.getVertexAttribute("uv1",l,To),i.getVertexAttribute("uv1",c,Eo),h.uv1=new Ft().addScaledVector(wo,u.x).addScaledVector(To,u.y).addScaledVector(Eo,u.z)),a&&(i.getVertexAttribute("normal",o,Ud),i.getVertexAttribute("normal",l,Fd),i.getVertexAttribute("normal",c,Od),h.normal=new O().addScaledVector(Ud,u.x).addScaledVector(Fd,u.y).addScaledVector(Od,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};ir.getNormal(Mo,So,bo,d.normal),h.face=d,h.barycoord=u}return h}var Xr=new ae,zd=new ae,kd=new ae,Gd=new ae,qr=new ae,Io=new O,yh=new qn,Hd=new Wt,vh=new lr,cr=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yh.copy(this.boundingSphere),yh.applyMatrix4(s),t.ray.intersectsSphere(yh)!==!1&&(Hd.copy(s).invert(),vh.copy(t.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,qr),n.x=qr.x,n.y=qr.y,n.z=qr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;zd.fromBufferAttribute(s.attributes.skinIndex,t),kd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Xr.copy(e),e.set(0,0,0,0)):(Xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=kd.getComponent(r);if(a!==0){let o=zd.getComponent(r);Gd.copy(Xr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Gd,a)}}return e.isVector4&&(e.w=Xr.w),e.applyMatrix4(this.bindMatrixInverse)}},hr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},zi=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Wt,r0=new Wt,ra=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:r0;Vd.multiplyMatrices(o,e[r]),Vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new zi(e,t,t,Dn,nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ur=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Wt,Wd=new Wt,Po=[],Xd=new Xn,a0=new Wt,Yr=new de,$r=new qn,_i=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Xd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),$r.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Wd.multiplyMatrices(n,qs),Yr.matrixWorld=Wd,Yr.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,bl,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new qn,o0=new Ft(.5,.5),Lo=new O,ki=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],y=r[9],f=r[10],m=r[11],_=r[12],T=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,m-g,E-_).normalize(),s[1].setComponents(c+a,p+h,m+g,E+_).normalize(),s[2].setComponents(c+o,p+u,m+y,E+T).normalize(),s[3].setComponents(c-o,p-u,m-y,E-T).normalize(),n)s[4].setComponents(l,d,f,S).normalize(),s[5].setComponents(c-l,p-d,m-f,E-S).normalize();else if(s[4].setComponents(c-l,p-d,m-f,E-S).normalize(),e===In)s[5].setComponents(c+l,p+d,m+f,E+S).normalize();else if(e===js)s[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=o0.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new Wt,el=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new Wt,Ah=new lr,Do=new qn,No=new O,aa=class extends $e{constructor(t=new Ne,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;Yd.copy(s).invert(),Ah.copy(t.ray).applyMatrix4(Yd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,y=p;g<y;g++){let f=c.getX(g);No.fromBufferAttribute(u,f),$d(No,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,y=p;g<y;g++)No.fromBufferAttribute(u,g),$d(No,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $d(i,t,e,n,s,r,a){let o=Ah.distanceSqToPoint(i);if(o<e){let l=new O;Ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var oa=class extends ln{constructor(t=[],e=Si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yi=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends ln{constructor(t,e,n=$n,s,r,a,o=_e,l=_e,c,h=si,u=1){if(h!==si&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends vi{constructor(t,e=$n,n=Si,s,r,a=_e,o=_e,l,c=si){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(y,f,m,_,T,S,E,b,x,w,I){let R=S/x,U=E/w,B=S/2,D=E/2,k=b/2,q=x+1,K=w+1,z=0,Q=0,X=new O;for(let tt=0;tt<K;tt++){let xt=tt*U-D;for(let wt=0;wt<q;wt++){let gt=wt*R-B;X[y]=gt*_,X[f]=xt*T,X[m]=k,c.push(X.x,X.y,X.z),X[y]=0,X[f]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(wt/x),u.push(1-tt/w),z+=1}}for(let tt=0;tt<w;tt++)for(let xt=0;xt<x;xt++){let wt=d+xt+q*tt,gt=d+xt+q*(tt+1),Y=d+(xt+1)+q*(tt+1),ft=d+(xt+1)+q*tt;l.push(wt,gt,ft),l.push(gt,Y,ft),Q+=6}o.addGroup(p,Q,I),p+=Q,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,y=[],f=n/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function _(){let S=new O,E=new O,b=0,x=(e-t)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,U=R*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,k=D*l+o,q=Math.sin(k),K=Math.cos(k);E.x=U*q,E.y=-R*n+f,E.z=U*K,u.push(E.x,E.y,E.z),S.set(q,x,K).normalize(),d.push(S.x,S.y,S.z),p.push(D,1-R),I.push(g++)}y.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=y[I][w],U=y[I+1][w],B=y[I+1][w+1],D=y[I][w+1];(t>0||I!==0)&&(h.push(R,U,D),b+=3),(e>0||I!==r-1)&&(h.push(U,B,D),b+=3)}c.addGroup(m,b,0),m+=b}function T(S){let E=g,b=new Ft,x=new O,w=0,I=S===!0?t:e,R=S===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,f*R,0),d.push(0,R,0),p.push(.5,.5),g++;let U=g;for(let B=0;B<=s;B++){let k=B/s*l+o,q=Math.cos(k),K=Math.sin(k);x.x=I*K,x.y=f*R,x.z=I*q,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=q*.5+.5,b.y=K*.5*R+.5,p.push(b.x,b.y),g++}for(let B=0;B<s;B++){let D=E+B,k=U+B;S===!0?h.push(k,k+1,D):h.push(k+1,k,D),w+=3}c.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class i extends Hi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new O,S=new O,E=new O;for(let b=0;b<e.length;b+=3)p(e[b+0],T),p(e[b+1],S),p(e[b+2],E),l(T,S,E,_)}function l(_,T,S,E){let b=E+1,x=[];for(let w=0;w<=b;w++){x[w]=[];let I=_.clone().lerp(S,w/b),R=T.clone().lerp(S,w/b),U=b-w;for(let B=0;B<=U;B++)B===0&&w===b?x[w][B]=I:x[w][B]=I.clone().lerp(R,B/U)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let R=Math.floor(I/2);I%2===0?(d(x[w][R+1]),d(x[w+1][R]),d(x[w][R])):(d(x[w][R+1]),d(x[w+1][R+1]),d(x[w+1][R]))}}function c(_){let T=new O;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(_),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let _=new O;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let S=f(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(S,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],S=a[_+2],E=a[_+4],b=Math.max(T,S,E),x=Math.min(T,S,E);b>.9&&x<.1&&(T<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,T){let S=_*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function g(){let _=new O,T=new O,S=new O,E=new O,b=new Ft,x=new Ft,w=new Ft;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),b.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(_).add(T).add(S).divideScalar(3);let U=f(E);y(b,R+0,_,U),y(x,R+2,T,U),y(w,R+4,S,U)}}function y(_,T,S,E){E<0&&_.x===1&&(a[T]=_.x-1),S.x===0&&S.z===0&&(a[T]=E/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ha=class i extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var cn=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let _=m*d-a;for(let T=0;T<c;T++){let S=T*u-r;g.push(S,-_,0),y.push(0,0,1),f.push(T/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),b=_+1+c*m;p.push(T,S,b),p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new O,g=new Ft;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let m=r+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let f=y*(n+1);for(let m=0;m<n;m++){let _=m+f,T=_,S=_+n+1,E=_+n+2,b=_+1;o.push(T,S,b),o.push(S,E,b)}}this.setIndex(o),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mi=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,p=[],g=[],y=[],f=[];for(let m=0;m<=n;m++){let _=[],T=m/n,S=a+T*o,E=t*Math.cos(S),b=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;u.x=-b*Math.cos(R),u.y=E,u.z=b*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(I+x,1-T),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let T=h[m][_+1],S=h[m][_],E=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&p.push(T,S,b),(m!==n-1||l<Math.PI)&&p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new O,p=new O,g=new O;for(let y=0;y<=n;y++){let f=a+y/n*o;for(let m=0;m<=s;m++){let _=m/s*r;p.x=(t+e*Math.cos(f))*Math.cos(_),p.y=(t+e*Math.cos(f))*Math.sin(_),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,_=(s+1)*(y-1)+f-1,T=(s+1)*(y-1)+f,S=(s+1)*y+f;l.push(m,_,S),l.push(_,T,S)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zd(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Wf={clone:Ms,merge:sn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fa=class extends Yn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Rt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Vi=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=t,o=2*e-n;break;case Eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=t,l=2*n-e;break;case Eh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,_=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-p)*f+(1.5+p)*y+.5*g,S=p*f-p*y;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[c+E]+T*a[l+E]+S*a[u+E];return r}},ol=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ll=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends Wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*g;return r}let d=o*2,p=t-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],m=p*d+g*2,_=u[m],T=u[m+1],S=t*d+g*2,E=h[S],b=h[S+1],x=d0(n,e,_,E,s);r[g]=Xf(x,y,T,b,f)}return r}};function Xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function u0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function d0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=u0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Uo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Uo(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Uo(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Jo;var Xi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Zr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="number";var dl=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Sn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fr=class extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Wt,jd=new O,Qd=new O,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new O,Oo=new Ye,ei=new O,ga=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fo,Oo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new O,tf=new Ft,ef=new Ft,tn=class extends ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xa=class extends ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends gl{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Zs=1,mr=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new tn($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new tn($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new tn($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new tn($s,Zs,t,e);l.layers=this.layers,this.add(l);let c=new tn($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",f0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",p0="[^"+iu.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",su),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),y0=new RegExp("^"+m0+g0+x0+_0+"$"),v0=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],Ch=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(t){let e=y0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(e.objectIndex)||Bo.includes(s)||Bo.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ch;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var Ih=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ru(i,t,e,n){let s=M0(n);switch(e){case Zh:return i*t;case bl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ta:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M0(i){switch(i){case dn:case Xh:return{byteLength:1,components:1};case yr:case qh:case Zn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case $n:case vl:case nn:return{byteLength:4,components:1};case Yh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function A0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let y=d[p],f=d[g];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,d[p]=f)}d.length=p+1;for(let g=0,y=d.length;g<y;g++){let f=d[g];i.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ANISOTROPY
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,Qx=`#define TOON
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
}`,t_=`#define TOON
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
}`,e_=`uniform float size;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:B0,beginnormal_vertex:z0,bsdfs:k0,iridescence_fragment:G0,bumpmap_pars_fragment:H0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:q0,color_fragment:Y0,color_pars_fragment:$0,color_pars_vertex:Z0,color_vertex:J0,common:K0,defaultnormal_vertex:j0,displacementmap_pars_vertex:Q0,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:_g,lights_toon_fragment:vg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:bg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Eg,lights_fragment_maps:Ag,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:zg,morphinstance_vertex:kg,morphcolor_vertex:Gg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:$g,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:_x,tonemapping_fragment:yx,tonemapping_pars_fragment:vx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:wx,uv_vertex:Tx,worldpos_vertex:Ex,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Ix,cube_vert:Px,cube_frag:Lx,depth_vert:Dx,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:zx,linedashed_frag:kx,meshbasic_vert:Gx,meshbasic_frag:Hx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:$x,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:jx,meshtoon_vert:Qx,meshtoon_frag:t_,points_vert:e_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:a_},Ia=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:xs});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=on),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new de(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(i,t,e){return new Ia(i,{minFilter:ys,generateMipmaps:t,type:Zn,colorSpace:Jr,depthBuffer:e})}function Mr(i,t,e){return new Ln({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Be,blending:xs,depthTest:!1,depthWrite:!1})}function Yf(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o_=256,Zf=256,l_=512,lu=class{constructor(t){this._cubeMapGenerator=new oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ic(6/r),16),o_),o=Math.min(2*a,Zf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lc(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ic(s),Zf),l_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c_(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ci={basic:{uniforms:sn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:sn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:sn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:sn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:sn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:sn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:sn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:sn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:sn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:sn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:sn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:sn([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:sn([vt.lights,vt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var rc={r:0,b:0,g:0},h_=new Wt,mp=new Xt;mp.set(-1,0,0,0,1,0,0,0,1);function u_(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,g=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Si||x===$i||x===ya||x===va)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(E):b=t.get(b)}return b}function f(E){let b=E.background,x=p.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(E,x));let w=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new lu(i)),x.renderTarget=g.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(E){let b=!1,x=y(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new de(new Gi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ms(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new cn(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ms(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(rc,nu(i)),e.buffers.color.setClear(rc.r,rc.g,rc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:m,addToRenderList:_,dispose:S}}function d_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,B,D,k,q){let K=!1,z=u(U,k,D,B);r!==z&&(r=z,c(r.object)),K=p(U,k,D,q),K&&g(U,k,D,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(U,B,D,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,B,D,k){let q=k.wireframe===!0,K=n[B.id];K===void 0&&(K={},n[B.id]=K);let z=U.isInstancedMesh===!0?U.id:0,Q=K[z];Q===void 0&&(Q={},K[z]=Q);let X=Q[D.id];X===void 0&&(X={},Q[D.id]=X);let tt=X[q];return tt===void 0&&(tt=d(l()),X[q]=tt),tt}function d(U){let B=[],D=[],k=[];for(let q=0;q<e;q++)B[q]=0,D[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function p(U,B,D,k){let q=r.attributes,K=B.attributes,z=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let xt=q[X],wt=K[X];if(wt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(U,B,D,k){let q={},K=B.attributes,z=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let xt=K[X];xt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor));let wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),q[X]=wt,z++}r.attributes=q,r.attributesNum=z,r.index=k}function y(){let U=r.newAttributes;for(let B=0,D=U.length;B<D;B++)U[B]=0}function f(U){m(U,0)}function m(U,B){let D=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;D[U]=1,k[U]===0&&(i.enableVertexAttribArray(U),k[U]=1),q[U]!==B&&(i.vertexAttribDivisor(U,B),q[U]=B)}function _(){let U=r.newAttributes,B=r.enabledAttributes;for(let D=0,k=B.length;D<k;D++)B[D]!==U[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function T(U,B,D,k,q,K,z){z===!0?i.vertexAttribIPointer(U,B,D,q,K):i.vertexAttribPointer(U,B,D,k,q,K)}function S(U,B,D,k){y();let q=k.attributes,K=D.getAttributes(),z=B.defaultAttributeValues;for(let Q in K){let X=K[Q];if(X.location>=0){let tt=q[Q];if(tt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let xt=tt.normalized,wt=tt.itemSize,gt=t.get(tt);if(gt===void 0)continue;let Y=gt.buffer,ft=gt.type,Et=gt.bytesPerElement,Ot=ft===i.INT||ft===i.UNSIGNED_INT||tt.gpuType===vl;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,$t=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)m(X.location+kt,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let kt=0;kt<X.locationSize;kt++)f(X.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let kt=0;kt<X.locationSize;kt++)T(X.location+kt,wt/X.locationSize,ft,xt,$t*Et,(Pe+wt/X.locationSize*kt)*Et,Ot)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)f(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Mt=0;Mt<X.locationSize;Mt++)T(X.location+Mt,wt/X.locationSize,ft,xt,wt*Et,wt/X.locationSize*Mt*Et,Ot)}}else if(z!==void 0){let xt=z[Q];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(X.location,xt);break;case 3:i.vertexAttrib3fv(X.location,xt);break;case 4:i.vertexAttrib4fv(X.location,xt);break;default:i.vertexAttrib1fv(X.location,xt)}}}}_()}function E(){I();for(let U in n){let B=n[U];for(let D in B){let k=B[D];for(let q in k){let K=k[q];for(let z in K)h(K[z].object),delete K[z];delete k[q]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let D in B){let k=B[D];for(let q in k){let K=k[q];for(let z in K)h(K[z].object),delete K[z];delete k[q]}}delete n[U.id]}function x(U){for(let B in n){let D=n[B];for(let k in D){let q=D[k];if(q[U.id]===void 0)continue;let K=q[U.id];for(let z in K)h(K[z].object),delete K[z];delete q[U.id]}}}function w(U){for(let B in n){let D=n[B],k=U.isInstancedMesh===!0?U.id:0,q=D[k];if(q!==void 0){for(let K in q){let z=q[K];for(let Q in z)h(z[Q].object),delete z[Q];delete q[K]}delete D[k],Object.keys(D).length===0&&delete n[B]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function f_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==dn&&x!==nn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:b}}function m_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:n,T=_*4,S=m.clippingState||null;l.value=S,S=h(g,d,T,p);for(let E=0;E!==T;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,S=p;T!==y;++T,S+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Jf=256,g_=3,x_=20,gp=256,xp=16,__=3,y_=new O,v_=new Rt,cc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=y_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(v_));let f=new mr(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,ic(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===$i?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lc(t,!1,!1),n=Math.log2(t)-g_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=S_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-__)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function M_(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function S_(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function b_(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function w_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ya||p===va)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Ia(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===ya||p===va,y=p===Si||p===$i;if(g||y){let f=e.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new cc(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new cc(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===ya?d.mapping=Si:p===va&&(d.mapping=$i),d}function l(d){let p=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function T_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function u(g){let y=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let _=y!==null?y.count:f.count-1,T=f.count>=65535?rr:sr,S=new T(Math.ceil(_/3)*6,1),E=S.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,I=0;w<_;w+=3){let R=x[w+0],U=x[w+1],B=x[w+2];E[I++]=R,E[I++]=U,E[I++]=U,E[I++]=B,E[I++]=B,E[I++]=R}}else{m=f.version;for(let x=0,w=0;x<_;x+=3){let I=x+0,R=x+1,U=x+2;E[w++]=I,E[w++]=R,E[w++]=R,E[w++]=U,E[w++]=U,E[w++]=I}}S.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,S)}function d(g){let y=r.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function A_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let y=0;for(let f=0;f<p;f++)y+=d[f];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*E*4*u),x=new ta(b,S,E,u);x.type=nn,x.needsUpdate=!0;let w=T*4;for(let R=0;R<u;R++){let U=f[R],B=m[R],D=_[R],k=S*E*4*R;for(let q=0;q<U.count;q++){let K=q*w;p===!0&&(s.fromBufferAttribute(U,q),b[k+K+0]=s.x,b[k+K+1]=s.y,b[k+K+2]=s.z,b[k+K+3]=0),g===!0&&(s.fromBufferAttribute(B,q),b[k+K+4]=s.x,b[k+K+5]=s.y,b[k+K+6]=s.z,b[k+K+7]=0),y===!0&&(s.fromBufferAttribute(D,q),b[k+K+8]=s.x,b[k+K+9]=s.y,b[k+K+10]=s.z,b[k+K+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ft(S,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var P_={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function L_(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new de(h,u),p=new xa(-1,1,1,-1,0,1),g=null,y=null,f=!1,m,_=null,T=[],S=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<T.length;w++){let I=T[w];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,w=a.height;T.length>0&&o===null&&(o=new Mn(x,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(x,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vi(x,w),r===!0&&(c.format=oi,c.type=vs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(x,w),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(f||b.toneMapping===ai&&T.length===0)return!1;if(_=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,f=!0;let x=performance.now(),w=(x-E)/1e3;E=x;let I=a,R=o;for(let U=0;U<T.length;U++){let B=T[U];B.enabled!==!1&&(B.render(b,R,I,w),B.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,u.defines={},ie.getTransfer(g)===ue&&(u.defines.SRGB_TRANSFER="");let U=P_[y];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _p=new ln,yp=new vi(1,1),vp=new la(1),Mp=new ta,Sp=new tl,bp=new oa,Kf=[],jf=[],Qf=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hc(i,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ep.set(n),i.uniformMatrix2fv(this.addr,!1,ep),ke(e,n)}}function B_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),ke(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),ke(e,n)}}function k_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function uc(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(yp):r=_p,e.setTexture2D(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sp,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(vp):r=bp,e.setTextureCube(t||r,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mp,s)}function j_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Q_(i,t){i.uniform1fv(this.addr,t)}function ty(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function ey(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function ny(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function iy(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sy(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ry(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function oy(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function cy(i,t){i.uniform4iv(this.addr,t)}function hy(i,t){i.uniform1uiv(this.addr,t)}function uy(i,t){i.uniform2uiv(this.addr,t)}function dy(i,t){i.uniform3uiv(this.addr,t)}function fy(i,t){i.uniform4uiv(this.addr,t)}function py(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uc(yp):a=_p;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function my(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sp,r[a])}function gy(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uc(vp):a=bp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xy(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mp,r[a])}function _y(i){switch(i){case 5126:return Q_;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return dy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_y(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function np(i,t){i.seq.push(t),i.map[t.id]=t}function yy(i,t,e){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),a=au.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(e,c===void 0?new cu(o,i,t):new hu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uu(o),np(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vy=37297,My=0;function Sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sp=new Xt;function by(i){ie._getMatrix(sp,ie.workingColorSpace,i);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sy(i.getShaderSource(t),o)}else return r}function wy(i,t){let e=by(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ty={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[Gh]:"AgX",[Hh]:"Neutral",[kh]:"Custom"};function Ey(i,t){let e=Ty[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ac=new O;function Ay(){ie.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),t=ac.y.toFixed(4),e=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Cy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ca(i){return i!==""}function ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(Py,Ly)}function Ly(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(i){return i.replace(Dy,Ny)}function Ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Uy={[_a]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Fy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[$i]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[_l]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Gy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(e),u=ky(e),d=Ry(e),p=Cy(r),g=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),f.length>0&&(f+=`
`)):(y=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),f=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),Ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=du(a),a=ap(a,e),a=op(a,e),o=du(o),o=ap(o,e),o=op(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+y+a,T=m+f+o,S=ip(s,s.VERTEX_SHADER,_),E=ip(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",k=U.trim(),q=B.trim(),K=D.trim(),z=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,E);else{let X=rp(s,S,"vertex"),tt=rp(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+X+`
`+tt)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(q===""||K==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:k,vertexShader:{log:q,prefix:y},fragmentShader:{log:K,prefix:f}})}s.deleteShader(S),s.deleteShader(E),x=new vr(s,g),w=Iy(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,vy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=My++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var Hy=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function Vy(i){return i===Zi||i===Ta||i===Ea}function Wy(i,t,e,n,s,r){let a=new ea,o=new fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,R,U,B){let D=R.fog,k=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||q,K),Q=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xt=tt!==void 0?tt.length:0,wt=0;k.morphAttributes.position!==void 0&&(wt=1),k.morphAttributes.normal!==void 0&&(wt=2),k.morphAttributes.color!==void 0&&(wt=3);let gt,Y,ft,Et;if(Q){let yt=ci[Q];gt=yt.vertexShader,Y=yt.fragmentShader}else{gt=x.vertexShader,Y=x.fragmentShader;let yt=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,yt,jt),ft=yt.id,Et=jt.id}let Ot=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),$t=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,kt=!!x.map,fe=!!x.matcap,ye=!!z,ee=ye&&z.isPMREMTexture===!0,Xe=!!x.aoMap,we=!!x.lightMap,Tn=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,On=!!x.displacementMap,qe=!!x.emissiveMap,_n=!!x.metalnessMap,En=!!x.roughnessMap,An=x.anisotropy>0,F=x.clearcoat>0,Rn=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,ct=x.iridescence>0,Fe=x.sheen>0,Gt=x.transmission>0,qt=An&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,nt=Rn&&!!x.diffuseRoughnessMap,j=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,ht=Fe&&!!x.sheenColorMap,Z=Fe&&!!x.sheenRoughnessMap,J=!!x.specularMap,lt=!!x.specularColorMap,At=!!x.specularIntensityMap,C=Gt&&!!x.transmissionMap,$=Gt&&!!x.thicknessMap,it=!!x.gradientMap,rt=!!x.alphaMap,pt=x.alphaTest>0,_t=!!x.alphaHash,Ht=!!x.extensions,st=ai;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(st=i.toneMapping);let Kt=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Lt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:gt,fragmentShader:Y,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:$t,instancingColor:$t&&U.instanceColor!==null,instancingMorph:$t&&U.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:fe,envMap:ye,envMapMode:ye&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?Kt.length-1:null,envMapSize:ee?Kt[0].width:null,aoMap:Xe,lightMap:we,bumpMap:Tn,normalMap:ve,displacementMap:On,emissiveMap:qe,normalMapObjectSpace:ve&&x.normalMapType===Cf,normalMapTangentSpace:ve&&x.normalMapType===Aa,packedNormalMap:ve&&x.normalMapType===Aa&&Vy(x.normalMap.format),metalnessMap:_n,roughnessMap:En,anisotropy:An,anisotropyMap:qt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Rn,diffuseRoughnessMap:nt,dispersion:Me,retroreflection:Se,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:Fe,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:At,transmission:Gt,transmissionMap:C,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:_t,combine:x.combine,mapUv:kt&&p(x.map.channel),aoMapUv:Xe&&p(x.aoMap.channel),lightMapUv:we&&p(x.lightMap.channel),bumpMapUv:Tn&&p(x.bumpMap.channel),normalMapUv:ve&&p(x.normalMap.channel),displacementMapUv:On&&p(x.displacementMap.channel),emissiveMapUv:qe&&p(x.emissiveMap.channel),metalnessMapUv:_n&&p(x.metalnessMap.channel),roughnessMapUv:En&&p(x.roughnessMap.channel),anisotropyMapUv:qt&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:lt&&p(x.specularColorMap.channel),specularIntensityMapUv:At&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||An),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(kt||rt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Be,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(f(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],I;if(w){let R=ci[w];I=Wf.clone(R.uniforms)}else I=x.uniforms;return I}function T(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Gy(i,w,x,s),c.push(I),h.set(w,I)),I}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function Xy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function up(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,y,f,m){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:m},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=f,_.group=m),t++,_}function l(d,p,g,y,f,m,_){_.reversedDepth===!0&&(f=-f);let T=o(d,p,g,y,f,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(d,p,g,y,f,m){let _=o(d,p,g,y,f,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||qy),n.length>1&&n.sort(p||hp),s.length>1&&s.sort(p||hp)}function u(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new up,i.set(n,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Rt};break;case"SpotLight":e={position:new O,direction:new O,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jy=0;function Ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jy(i){let t=new $y,e=Zy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0,p=0,g=0,y=0,f=0,m=0,_=0,T=0,S=0,E=0,b=0,x=0,w=0,I=0;c.sort(Ky);for(let U=0,B=c.length;U<B;U++){let D=c[U],k=D.color,q=D.intensity,K=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*q,u+=k.g*q,d+=k.b*q;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=z;let xt=X.getViewportCount();for(let wt=0;wt<xt;wt++)n.sunShadowMatrix[y+wt]=X.getMatrix(wt),n.sunShadowCascade[y+wt]=X._cascadeData[wt];y+=xt,g++}n.sun[p]=Q,p++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[f]=tt,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=Q,f++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(q),Q.distance=K,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[_]=Q;let X=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=z,x++}_++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(k).multiplyScalar(q),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Q,T++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=Q,m++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(q),Q.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[S]=Q,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=f,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=w,n.version=Jy++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,f=0,m=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let S=c[_];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(S.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function dp(i){let t=new jy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dp(i),t.set(s,[o])):r>=a.length?(o=new dp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`,nv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],iv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],fp=new Wt,Ra=new O,ou=new O;function sv(i,t,e){let n=new ki,s=new Ft,r=new Ft,a=new ae,o=new sl,l=new rl,c={},h=e.maxTextureSize,u={[Yi]:Be,[Be]:Yi,[un]:un},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(b,x,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===rf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(xs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=b.length;k<q;k++){let K=b[k],z=K.shadow;if(z===void 0){Bt("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===gr){if(K.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mn(s.x,s.y,{format:Zi,type:Zn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new vi(s.x,s.y,nn),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e}else K.isPointLight?(z.map=new Ia(s.x),z.map.depthTexture=new la(s.x,$n)):(z.map=new Mn(s.x,s.y),z.map.depthTexture=new vi(s.x,s.y,$n)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=si,this.type===_a?(z.map.depthTexture.compareFunction=X?jh:Kh,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,w);let xt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let wt=0;wt<tt;wt++){let gt=z.getCamera(wt);if(K.isPointLight){let Y=z.camera,ft=z.matrix,Et=K.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),Ra.setFromMatrixPosition(K.matrixWorld),Y.position.copy(Ra),ou.copy(Y.position),ou.add(nv[wt]),Y.up.copy(iv[wt]),Y.lookAt(ou),Y.updateMatrixWorld(),ft.makeTranslation(-Ra.x,-Ra.y,-Ra.z),fp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(fp,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(wt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}n=z.getFrustum(wt),S(x,w,gt,K,xt,this.type)}z.isPointLightShadow!==!0&&this.type===gr&&_(z,w),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(I,R,U)};function _(b,x){let w=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:Zi,type:Zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,w,p,y,null)}function T(b,x,w,I){let R=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,D=x.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let q=k[D];q===void 0&&(q=R.clone(),k[D]=q,x.addEventListener("dispose",E)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,I===gr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=w}return R}function S(b,x,w,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let k=t.update(b),q=b.material;if(Array.isArray(q)){let K=k.groups;for(let z=0,Q=K.length;z<Q;z++){let X=K[z],tt=q[X.materialIndex];if(tt&&tt.visible){let xt=T(b,tt,I,U);b.onBeforeShadow(i,b,x,w,k,xt,X),i.renderBufferDirect(w,null,k,xt,b,X),b.onAfterShadow(i,b,x,w,k,xt,X)}}}else if(q.visible){let K=T(b,q,I,U);b.onBeforeShadow(i,b,x,w,k,K,null),i.renderBufferDirect(w,null,k,K,b,null),b.onAfterShadow(i,b,x,w,k,K,null)}}let D=b.children;for(let k=0,q=D.length;k<q;k++)S(D[k],x,w,I,R,U)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function rv(i,t){function e(){let C=!1,$=new ae,it=null,rt=new ae(0,0,0,0);return{setMask:function(pt){it!==pt&&!C&&(i.colorMask(pt,pt,pt,pt),it=pt)},setLocked:function(pt){C=pt},setClear:function(pt,_t,Ht,st,Kt){Kt===!0&&(pt*=st,_t*=st,Ht*=st),$.set(pt,_t,Ht,st),rt.equals($)===!1&&(i.clearColor(pt,_t,Ht,st),rt.copy($))},reset:function(){C=!1,it=null,rt.set(-1,0,0,0)}}}function n(){let C=!1,$=!1,it=null,rt=null,pt=null;return{setReversed:function(_t){if($!==_t){let Ht=t.get("EXT_clip_control");_t?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let st=pt;pt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(_t){_t?Mt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(_t){it!==_t&&!C&&(i.depthMask(_t),it=_t)},setFunc:function(_t){if($&&(_t=zf[_t]),rt!==_t){switch(_t){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){C=_t},setClear:function(_t){pt!==_t&&(pt=_t,$&&(_t=1-_t),i.clearDepth(_t))},reset:function(){C=!1,it=null,rt=null,pt=null,$=!1}}}function s(){let C=!1,$=null,it=null,rt=null,pt=null,_t=null,Ht=null,st=null,Kt=null;return{setTest:function(Lt){C||(Lt?Mt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Lt){$!==Lt&&!C&&(i.stencilMask(Lt),$=Lt)},setFunc:function(Lt,yt,jt){(it!==Lt||rt!==yt||pt!==jt)&&(i.stencilFunc(Lt,yt,jt),it=Lt,rt=yt,pt=jt)},setOp:function(Lt,yt,jt){(_t!==Lt||Ht!==yt||st!==jt)&&(i.stencilOp(Lt,yt,jt),_t=Lt,Ht=yt,st=jt)},setLocked:function(Lt){C=Lt},setClear:function(Lt){Kt!==Lt&&(i.clearStencil(Lt),Kt=Lt)},reset:function(){C=!1,$=null,it=null,rt=null,pt=null,_t=null,Ht=null,st=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],y=null,f=!1,m=null,_=null,T=null,S=null,E=null,b=null,x=null,w=new Rt(0,0,0),I=0,R=!1,U=null,B=null,D=null,k=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Q>=2);let tt=null,xt={},wt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Y=new ae().fromArray(wt),ft=new ae().fromArray(gt);function Et(C,$,it,rt){let pt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(C,_t),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<it;Ht++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D($+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return _t}let Ot={};Ot[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Ks),ve(!1),On(Ph),Mt(i.CULL_FACE),we(xs);function Mt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function $t(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Pe(C,$){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[C]===$?!1:(i.bindFramebuffer(C,$),d[C]=$,!0)}function kt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function fe(C,$){let it=g,rt=!1;if(C){it=p.get($),it===void 0&&(it=[],p.set($,it));let pt=C.textures;if(it.length!==pt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ht=pt.length;_t<Ht;_t++)it[_t]=i.COLOR_ATTACHMENT0+_t;it.length=pt.length,rt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,rt=!0);rt&&i.drawBuffers(it)}function ye(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let ee={[_s]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};ee[cf]=i.MIN,ee[hf]=i.MAX;let Xe={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function we(C,$,it,rt,pt,_t,Ht,st,Kt,Lt){if(C===xs){f===!0&&($t(i.BLEND),f=!1);return}if(f===!1&&(Mt(i.BLEND),f=!0),C!==af){if(C!==m||Lt!==R){if((_!==_s||E!==_s)&&(i.blendEquation(i.FUNC_ADD),_=_s,E=_s),Lt)switch(C){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}T=null,S=null,b=null,x=null,w.set(0,0,0),I=0,m=C,R=Lt}return}pt=pt||$,_t=_t||it,Ht=Ht||rt,($!==_||pt!==E)&&(i.blendEquationSeparate(ee[$],ee[pt]),_=$,E=pt),(it!==T||rt!==S||_t!==b||Ht!==x)&&(i.blendFuncSeparate(Xe[it],Xe[rt],Xe[_t],Xe[Ht]),T=it,S=rt,b=_t,x=Ht),(st.equals(w)===!1||Kt!==I)&&(i.blendColor(st.r,st.g,st.b,Kt),w.copy(st),I=Kt),m=C,R=!1}function Tn(C,$){C.side===un?$t(i.CULL_FACE):Mt(i.CULL_FACE);let it=C.side===Be;$&&(it=!it),ve(it),C.blending===xr&&C.transparent===!1?we(xs):we(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),_n(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function On(C){C!==nf?(Mt(i.CULL_FACE),C!==B&&(C===Ph?i.cullFace(i.BACK):C===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),B=C}function qe(C){C!==D&&(z&&i.lineWidth(C),D=C)}function _n(C,$,it){C?(Mt(i.POLYGON_OFFSET_FILL),(k!==$||q!==it)&&(k=$,q=it,a.getReversed()&&($=-$,it=-it),i.polygonOffset($,it))):$t(i.POLYGON_OFFSET_FILL)}function En(C){C?Mt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function An(C){C===void 0&&(C=i.TEXTURE0+K-1),tt!==C&&(i.activeTexture(C),tt=C)}function F(C,$,it){it===void 0&&(tt===null?it=i.TEXTURE0+K-1:it=tt);let rt=xt[it];rt===void 0&&(rt={type:void 0,texture:void 0},xt[it]=rt),(rt.type!==C||rt.texture!==$)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(C,$||Ot[C]),rt.type=C,rt.texture=$)}function Rn(){let C=xt[tt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function ct(){try{i.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function G(){try{i.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function nt(){try{i.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function ot(C,$){u[C]!==$&&(i.pixelStorei(C,$),u[C]=$)}function ht(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function Z(C){ft.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function J(C,$){let it=c.get($);it===void 0&&(it=new WeakMap,c.set($,it));let rt=it.get(C);rt===void 0&&(rt=i.getUniformBlockIndex($,C.name),i.uniformBlockBinding($,rt,rt),it.set(C,rt))}function lt(C,$,it){let pt=c.get($).get(C);l[pt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,it),l[pt]=it)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,xt={},d={},l={},p=new WeakMap,g=[],y=null,f=!1,m=null,_=null,T=null,S=null,E=null,b=null,x=null,w=new Rt(0,0,0),I=0,R=!1,U=null,B=null,D=null,k=null,q=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:$t,bindFramebuffer:Pe,getBoundFramebuffer:kt,drawBuffers:fe,useProgram:ye,setBlending:we,setMaterial:Tn,setFlipSided:ve,setCullFace:On,setLineWidth:qe,setPolygonOffset:_n,setScissorTest:En,activeTexture:An,bindTexture:F,unbindTexture:Rn,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:G,texImage3D:nt,pixelStorei:ot,getParameter:j,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:A,texStorage3D:v,texSubImage2D:ct,texSubImage3D:Fe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:qt,scissor:ht,viewport:Z,reset:At}}function av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return f?new OffscreenCanvas(A,v):jr("canvas")}function _(A,v,G){let nt=1,j=qt(A);if((j.width>G||j.height>G)&&(nt=G/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(nt*j.width),ht=Math.floor(nt*j.height);d===void 0&&(d=m(ot,ht));let Z=v?m(ot,ht):d;return Z.width=ot,Z.height=ht,Z.getContext("2d").drawImage(A,0,0,ot,ht),Bt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ht+")."),Z}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,v,G,nt,j,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),G===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),G===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),G===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let J=ot?Kr:ie.getTransfer(j);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=J===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),G===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,v){let G;return A?v===null||v===$n||v===vs?G=i.DEPTH24_STENCIL8:v===nn?G=i.DEPTH32F_STENCIL8:v===yr&&(G=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===vs?G=i.DEPTH_COMPONENT24:v===nn?G=i.DEPTH_COMPONENT32F:v===yr&&(G=i.DEPTH_COMPONENT16),G}function w(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==_e&&A.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function I(A){let v=new WeakRef(A);n.get(A).__ref=v,g.add(v),y.register(A,v,v)}function R(A){let v=n.get(A).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function U(A){D(A.target)}function B(A){k(A.target)}function D(A){A.removeEventListener("dispose",U),R(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function k(A){A.removeEventListener("dispose",B),R(A),Q(A)}function q(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):D(v))}g.clear(),u.clear()}function K(A){let v=n.get(A);if(v.__webglInit===void 0)return;let G=A.source,nt=p.get(G);if(nt){let j=nt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(A),Object.keys(nt).length===0&&p.delete(G)}n.remove(A)}function z(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let G=A.source,nt=p.get(G);delete nt[v.__cacheKey],a.memory.textures--}function Q(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&D(G),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ot=0;ot<v.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=A.textures;for(let j=0,ot=nt.length;j<ot;j++){let ht=n.get(nt[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(A)}let X=0;function tt(){X=0}function xt(){return X}function wt(A){X=A}function gt(){let A=X;return A>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Y(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ft(A,v){let G=n.get(A);if(A.isVideoTexture&&Fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let nt=A.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Et(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){we(G,A,v);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Ot(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){we(G,A,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function Mt(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){Tn(G,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let $t={[$o]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Pe={[_e]:i.NEAREST,[yl]:i.NEAREST_MIPMAP_NEAREST,[Wh]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},kt={[Pf]:i.NEVER,[Qh]:i.ALWAYS,[Lf]:i.LESS,[Kh]:i.LEQUAL,[Df]:i.EQUAL,[jh]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function fe(A,v){let G=v.magFilter,nt=v.minFilter;if(v.type===nn&&v.format!==si&&v.format!==oi&&t.has("OES_texture_float_linear")===!1&&((G!==_e||nt!==_e&&nt!==yl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=_e,nt=nt!==_e&&nt!==on&&v.mipmaps.length>0?yl:_e),i.texParameteri(A,i.TEXTURE_WRAP_S,$t[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,$t[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,$t[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Pe[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Pe[nt]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,kt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===_e||v.minFilter!==Wh&&v.minFilter!==ys||v.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ye(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",U),I(v));let nt=v.source,j=p.get(nt);j===void 0&&(j={},p.set(nt,j));let ot=Y(v);if(ot!==A.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ot].usedTimes++;let ht=j[A.__cacheKey];ht!==void 0&&(j[A.__cacheKey].usedTimes--,ht.usedTimes===0&&z(v)),A.__cacheKey=ot,A.__webglTexture=j[ot].texture}return G}function ee(A,v,G){return Math.floor(Math.floor(A/G)/v)}function Xe(A,v,G,nt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,nt,v.data);else{ot.sort((At,C)=>At.start-C.start);let ht=0;for(let At=1;At<ot.length;At++){let C=ot[ht],$=ot[At],it=C.start+C.count,rt=ee($.start,v.width,4),pt=ee(C.start,v.width,4);$.start<=it+1&&rt===pt&&ee($.start+$.count-1,v.width,4)===rt?C.count=Math.max(C.count,$.start+$.count-C.start):(++ht,ot[ht]=$)}ot.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let At=0,C=ot.length;At<C;At++){let $=ot[At],it=Math.floor($.start/4),rt=Math.ceil($.count/4),pt=it%v.width,_t=Math.floor(it/v.width),Ht=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,pt,_t,Ht,st,G,nt,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function we(A,v,G){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let j=ye(A,v),ot=v.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+G);let ht=n.get(ot);if(ot.version!==ht.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=ie.getPrimaries(ie.workingColorSpace),Kt=v.colorSpace===bi?null:ie.getPrimaries(v.colorSpace),Lt=v.colorSpace===bi||st===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=_(v.image,!1,s.maxTextureSize);J=Gt(v,J);let lt=r.convert(v.format,v.colorSpace),At=r.convert(v.type),C=b(v.internalFormat,lt,At,v.normalized,v.colorSpace,v.isVideoTexture);fe(nt,v);let $,it=v.mipmaps,rt=v.isVideoTexture!==!0,pt=ht.__version===void 0||j===!0,_t=ot.dataReady,Ht=w(v,J);if(v.isDepthTexture)C=x(v.format===oi,v.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,lt,At,null));else if(v.isDataTexture)if(it.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ht,C,it[0].width,it[0].height);for(let st=0,Kt=it.length;st<Kt;st++)$=it[st],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,At,$.data):e.texImage2D(i.TEXTURE_2D,st,C,$.width,$.height,0,lt,At,$.data);v.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Ht,C,J.width,J.height),_t&&Xe(v,J,lt,At)):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,lt,At,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,C,it[0].width,it[0].height,J.depth);for(let st=0,Kt=it.length;st<Kt;st++)if($=it[st],v.format!==Dn)if(lt!==null)if(rt){if(_t)if(v.layerUpdates.size>0){let Lt=ru($.width,$.height,v.format,v.type);for(let yt of v.layerUpdates){let jt=$.data.subarray(yt*Lt/$.data.BYTES_PER_ELEMENT,(yt+1)*Lt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,$.width,$.height,1,lt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,C,$.width,$.height,J.depth,0,$.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,lt,At,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,C,$.width,$.height,J.depth,0,lt,At,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ht,C,it[0].width,it[0].height);for(let st=0,Kt=it.length;st<Kt;st++)$=it[st],v.format!==Dn?lt!==null?rt?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,C,$.width,$.height,0,$.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,At,$.data):e.texImage2D(i.TEXTURE_2D,st,C,$.width,$.height,0,lt,At,$.data)}else if(v.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,C,J.width,J.height,J.depth),_t)if(v.layerUpdates.size>0){let st=ru(J.width,J.height,v.format,v.type);for(let Kt of v.layerUpdates){let Lt=J.data.subarray(Kt*st/J.data.BYTES_PER_ELEMENT,(Kt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,lt,At,Lt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,At,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,lt,At,J.data);else if(v.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Ht,C,J.width,J.height,J.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,At,J.data)):e.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,lt,At,J.data);else if(v.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ht,C,J.width,J.height);else{let st=J.width,Kt=J.height;for(let Lt=0;Lt<Ht;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,C,st,Kt,0,lt,At,null),st>>=1,Kt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(v),st.onpaint=jt=>{let Le=jt.changedElements;for(let Bn of u)Le.includes(Bn.image)&&(Bn.needsUpdate=!0)},st.requestPaint();return}let Kt;try{Kt=st.getElementImageDefaultSize(J)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;st.requestPaint();return}let Lt=Math.ceil(Kt.width),yt=Math.ceil(Kt.height);if(Lt===0||yt===0)return;(pt||A.__width!==Lt||A.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Lt,A.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Lt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&pt){let st=qt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ht,C,st.width,st.height)}for(let st=0,Kt=it.length;st<Kt;st++)$=it[st],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,lt,At,$):e.texImage2D(i.TEXTURE_2D,st,C,lt,At,$);v.generateMipmaps=!1}else if(rt){if(pt){let st=qt(J);e.texStorage2D(i.TEXTURE_2D,Ht,C,st.width,st.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,At,J)}else e.texImage2D(i.TEXTURE_2D,0,C,lt,At,J);T(v)&&v.mipmapsAutoUpdate===!0&&S(nt),ht.__version=ot.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Tn(A,v,G){if(v.image.length!==6)return;let nt=ye(A,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let ot=n.get(j);if(j.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let ht=ie.getPrimaries(ie.workingColorSpace),Z=v.colorSpace===bi?null:ie.getPrimaries(v.colorSpace),J=v.colorSpace===bi||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,C=[];for(let yt=0;yt<6;yt++)!lt&&!At?C[yt]=_(v.image[yt],!0,s.maxCubemapSize):C[yt]=At?v.image[yt].image:v.image[yt],C[yt]=Gt(v,C[yt]);let $=C[0],it=r.convert(v.format,v.colorSpace),rt=r.convert(v.type),pt=b(v.internalFormat,it,rt,v.normalized,v.colorSpace),_t=v.isVideoTexture!==!0,Ht=ot.__version===void 0||nt===!0,st=j.dataReady,Kt=w(v,$);fe(i.TEXTURE_CUBE_MAP,v);let Lt;if(v.isDepthTexture){if(pt=x(v.format===oi,v.type),Ht)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,$.width,$.height,0,it,rt,null)}else if(lt){_t&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,pt,$.width,$.height);for(let yt=0;yt<6;yt++){Lt=C[yt].mipmaps;for(let jt=0;jt<Lt.length;jt++){let Le=Lt[jt];v.format!==Dn?it!==null?_t?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,Le.width,Le.height,it,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,pt,Le.width,Le.height,0,Le.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,Le.width,Le.height,it,rt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,pt,Le.width,Le.height,0,it,rt,Le.data)}}}else{if(Lt=v.mipmaps,_t&&Ht){Lt.length>0&&Kt++;let yt=qt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,pt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,C[yt].width,C[yt].height,it,rt,C[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,C[yt].width,C[yt].height,0,it,rt,C[yt].data);for(let jt=0;jt<Lt.length;jt++){let Bn=Lt[jt].image[yt].image;_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Bn.width,Bn.height,it,rt,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,pt,Bn.width,Bn.height,0,it,rt,Bn.data)}}else{_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,rt,C[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,it,rt,C[yt]);for(let jt=0;jt<Lt.length;jt++){let Le=Lt[jt];_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,it,rt,Le.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,pt,it,rt,Le.image[yt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ot.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ve(A,v,G,nt,j,ot){let ht=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),J=b(G.internalFormat,ht,Z,G.normalized,G.colorSpace),lt=n.get(v),At=n.get(G);if(At.__renderTarget=v,!lt.__hasExternalTextures){let C=Math.max(1,v.width>>ot),$=Math.max(1,v.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,J,C,$,v.depth,0,ht,Z,null):e.texImage2D(j,ot,J,C,$,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,At.__webglTexture,0,Se(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,At.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function On(A,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let nt=v.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ot=x(v.stencilBuffer,j),ht=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),ot,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,A)}else{let nt=v.textures;for(let j=0;j<nt.length;j++){let ot=nt[j],ht=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=b(ot.internalFormat,ht,Z,ot.normalized,ot.colorSpace);ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),J,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(A,v,G){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let ot=nt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),nt?Mt(v.depthTexture,0):ft(v.depthTexture,0);let ht=j.__webglTexture,Z=Se(v),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,lt=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ht,0);else if(v.depthTexture.format===oi)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(A){let v=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=nt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)qe(v.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?qe(v.__webglFramebuffer[0],A,0):qe(v.__webglFramebuffer,A,0);else if(G){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),On(v.__webglDepthbuffer[nt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),On(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(A,v,G){let nt=n.get(A);v!==void 0&&ve(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&_n(A)}function An(A){let v=A.texture,G=n.get(A),nt=n.get(v);A.addEventListener("dispose",B),I(A);let j=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,a.memory.textures++),ot){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,J=j.length;Z<J;Z++){let lt=n.get(j[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),At=r.convert(J.type),C=b(J.internalFormat,lt,At,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),$=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),On(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),fe(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ve(G.__webglFramebuffer[Z][J],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ve(G.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=j.length;Z<J;Z++){let lt=j[Z],At=n.get(lt),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,At.__webglTexture),fe(C,lt),ve(G.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+Z,C,0),T(lt)&&S(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),fe(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ve(G.__webglFramebuffer[J],A,v,i.COLOR_ATTACHMENT0,Z,J);else ve(G.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Z,0);T(v)?S(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&_n(A)}function F(A){let v=A.textures;for(let G=0,nt=v.length;G<nt;G++){let j=v[G];if(T(j)&&j.mipmapsAutoUpdate===!0){let ot=E(A),ht=n.get(j).__webglTexture;e.bindTexture(ot,ht),S(ot),e.unbindTexture()}}}let Rn=[];function Me(A){if(A.samples>0){if(ct(A)===!1){let v=A.textures,G=A.width,nt=A.height,j=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(A),Z=v.length>1;if(Z)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let At=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,j,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Rn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let At=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Gt(A,v){let G=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Jr&&G!==bi&&(ie.getTransfer(G)===ue?(nt!==Dn||j!==dn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",G)),v}function qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=tt,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=ft,this.setTexture2DArray=Et,this.setTexture3D=Ot,this.setTextureCube=Mt,this.rebindTextures=En,this.setupRenderTarget=An,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ct,this.dispose=q}function ov(i,t){function e(n,s=bi){let r,a=ie.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Dn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===ba||n===wa)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Ta||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===ec||n===Ea||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",f=new mu,m={},_=e.getContextAttributes(),T=null,S=null,E=[],b=[],x=new Ft,w=null,I=null,R=new tn;R.viewport=new ae;let U=new tn;U.viewport=new ae;let B=[R,U],D=new xl,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=E[Y];return ft===void 0&&(ft=new er,E[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=E[Y];return ft===void 0&&(ft=new er,E[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=E[Y];return ft===void 0&&(ft=new er,E[Y]=ft),ft.getHandSpace()};function K(Y){let ft=b.indexOf(Y.inputSource);if(ft===-1)return;let Et=E[ft];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<E.length;Y++){let ft=b[Y];ft!==null&&(b[Y]=null,E[Y].disconnect(ft))}k=null,q=null,f.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(T),p=null,d=null,u=null,s=null,S=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ot=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?oi:si,Ot=_.stencil?vs:$n);let $t={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Mn(d.textureWidth,d.textureHeight,{format:Dn,type:dn,depthTexture:new vi(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(Y){for(let ft=0;ft<Y.removed.length;ft++){let Et=Y.removed[ft],Ot=b.indexOf(Et);Ot>=0&&(b[Ot]=null,E[Ot].disconnect(Et))}for(let ft=0;ft<Y.added.length;ft++){let Et=Y.added[ft],Ot=b.indexOf(Et);if(Ot===-1){for(let $t=0;$t<E.length;$t++)if($t>=b.length){b.push(Et),Ot=$t;break}else if(b[$t]===null){b[$t]=Et,Ot=$t;break}if(Ot===-1)break}let Mt=E[Ot];Mt&&Mt.connect(Et)}}function X(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,Et=Y.far;f.texture!==null&&(f.depthNear>0&&(ft=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),D.near=U.near=R.near=ft,D.far=U.far=R.far=Et,(k!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,q=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ot=Y.parent,Mt=D.cameras;X(D,Ot);for(let $t=0;$t<Mt.length;$t++)X(Mt[$t],Ot);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,D,Ot)};function tt(Y,ft,Et){Et===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ko*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let xt=null;function wt(Y,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ot=!1;Et.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let kt=0;kt<Et.length;kt++){let fe=Et[kt],ye=null;if(p!==null)ye=p.getViewport(fe);else{let Xe=u.getViewSubImage(d,fe);ye=Xe.viewport,kt===0&&(t.setRenderTargetTextures(S,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(S))}let ee=B[kt];ee===void 0&&(ee=new tn,ee.layers.enable(kt),ee.viewport=new ae,B[kt]=ee),ee.matrix.fromArray(fe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(fe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ye.x,ye.y,ye.width,ye.height),kt===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(ee)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let kt=u.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&f.init(kt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Et.length;kt++){let fe=Et[kt].camera;if(fe){let ye=m[fe];ye||(ye=new ca,m[fe]=ye);let ee=u.getCameraImage(fe);ye.sourceTexture=ee}}}}for(let Et=0;Et<E.length;Et++){let Ot=b[Et],Mt=E[Et];Ot!==null&&Mt!==void 0&&Mt.update(Ot,ft,c||a)}xt&&xt(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let gt=new pp;gt.setAnimationLoop(wt),this.setAnimationLoop=function(Y){xt=Y},this.dispose=function(){}}},hv=new Wt,wp=new Xt;wp.set(-1,0,0,0,1,0,0,0,1);function uv(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,nu(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,T):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Be&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Be&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,S=_.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=T*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={};function a(_,T){let S=T.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,T){let S=s[_.id];S===void 0&&(g(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",f));let E=T.program;n.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let T=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let w=S[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],b,I,E);else h(w,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,S,E){if(d(_,T,S,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let R=x[I],U=y(R,!0);u(R,_.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,T,S){typeof _=="number"||typeof _=="boolean"?T[S]=_:_.isMatrix3?(T[S]=_.elements[0],T[S+1]=_.elements[1],T[S+2]=_.elements[2],T[S+3]=0,T[S+4]=_.elements[3],T[S+5]=_.elements[4],T[S+6]=_.elements[5],T[S+7]=0,T[S+8]=_.elements[6],T[S+9]=_.elements[7],T[S+10]=_.elements[8],T[S+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-S),S):_.toArray(T,S)}function d(_,T,S,E){let b=_.value,x=T+"_"+S;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let w=E[x],I=!1;for(let R=0;R<b.length;R++)p(b[R],w,R)===!0&&(I=!0);return I}return p(b,E,x)}function p(_,T,S){if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:ArrayBuffer.isView(_)?T[S]=_.slice():T[S]=_.clone(),!0;{let E=T[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let T=_.uniforms,S=0,E=16;for(let x=0,w=T.length;x<w;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,U=I.length;R<U;R++){let B=I[R],D=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(T[x])||Array.isArray(B.value),q=S;for(let z=0,Q=D.length;z<Q;z++){let X=D[z],tt=y(X,k),xt=S%E,wt=xt%tt.boundary,gt=xt+wt;S+=wt,gt!==0&&E-gt<tt.storage&&(S+=E-gt),z===0&&(q=S),S+=tt.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((S-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let b=S%E;return b>0&&(S+=E-b),_.__size=S,_.__cache={},this}function y(_,T){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let T=_.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function pv(){return li===null&&(li=new zi(fv,16,16,Zi,Zn),li.name="DFG_LUT",li.minFilter=on,li.magFilter=on,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Pa=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=p,f=new Set([El,Tl,wl]),m=new Set([dn,$n,yr,vs,Ml,Sl]),_=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,D=null,k=null,q=null;this._outputColorSpace=Ve;let K=0,z=0,Q=null,X=-1,tt=null,xt=new ae,wt=new ae,gt=null,Y=new Rt(0),ft=0,Et=e.width,Ot=e.height,Mt=1,$t=null,Pe=null,kt=new ae(0,0,Et,Ot),fe=new ae(0,0,Et,Ot),ye=!1,ee=new ki,Xe=new el,we=!1,Tn=!1,ve=new Wt,On=new O,qe=new ae,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function An(){return Q===null?Mt:1}let F=n;function Rn(M,L){return e.getContext(M,L)}let Me,Se,ct,Fe,Gt,qt,A,v,G,nt,j,ot,ht,Z,J,lt,At,C,$,it,rt,pt,_t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){let L="webgl2";if(F=Rn(L,M),F===null)throw Rn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(M){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+M.message),M}function Ht(){Me=new T_(F),Me.init(),rt=new ov(F,Me),Se=new p_(F,Me,t,rt),ct=new rv(F,Me),Se.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),D=F.createFramebuffer(),k=F.createFramebuffer(),q=F.createFramebuffer(),Fe=new R_(F),Gt=new Xy,qt=new av(F,Me,ct,Gt,Se,rt,Fe),A=new w_(R),v=new A0(F),pt=new d_(F,v),G=new E_(F,v,Fe,pt),nt=new I_(F,G,v,pt,Fe),C=new C_(F,Se,qt),J=new m_(Gt),j=new Wy(R,A,Me,Se,pt,J),ot=new uv(R,Gt),ht=new Yy,Z=new Qy(Me),At=new u_(R,A,ct,nt,g,l),lt=new sv(R,nt,Se),_t=new dv(F,Fe,Se,ct),$=new f_(F,Me,Fe),it=new A_(F,Me,Fe),Fe.programs=j.programs,R.capabilities=Se,R.extensions=Me,R.properties=Gt,R.renderLists=ht,R.shadowMap=lt,R.state=ct,R.info=Fe}y!==dn&&(I=new L_(y,e.width,e.height,o,s,r));let st=new gu(R,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Me.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Me.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M===void 0||M===Mt||(Mt=M,this.setSize(Et,Ot,!1))},this.getSize=function(M){return M.set(Et,Ot)},this.setSize=function(M,L,W=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=M,Ot=L,e.width=Math.floor(M*Mt),e.height=Math.floor(L*Mt),W===!0&&(e.style.width=M+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Et*Mt,Ot*Mt).floor()},this.setDrawingBufferSize=function(M,L,W){Et=M,Ot=L,Mt=W,e.width=Math.floor(M*W),e.height=Math.floor(L*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(y===dn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(xt)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,L,W,H){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,L,W,H),ct.viewport(xt.copy(kt).multiplyScalar(An()).round())},this.getScissor=function(M){return M.copy(fe)},this.setScissor=function(M,L,W,H){M.isVector4?fe.set(M.x,M.y,M.z,M.w):fe.set(M,L,W,H),ct.scissor(wt.copy(fe).multiplyScalar(An()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(M){ct.setScissorTest(ye=M)},this.setOpaqueSort=function(M){$t=M},this.setTransparentSort=function(M){Pe=M},this.getClearColor=function(M){return M.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,W=!0){let H=0;if(M){let V=!1;if(Q!==null){let ut=Q.texture.format;V=f.has(ut)}if(V){let ut=Q.texture.type,Ct=m.has(ut),dt=At.getClearColor(),St=At.getClearAlpha(),Dt=dt.r,Vt=dt.g,ne=dt.b;Ct?(_[0]=Dt,_[1]=Vt,_[2]=ne,_[3]=St,F.clearBufferuiv(F.COLOR,0,_)):(T[0]=Dt,T[1]=Vt,T[2]=ne,T[3]=St,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}L&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I!==null&&I.dispose(),At.dispose(),ht.dispose(),Z.dispose(),qt.dispose(),Gt.dispose(),A.dispose(),nt.dispose(),G.dispose(),pt.dispose(),_t.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",ld),st.removeEventListener("sessionend",cd),os.stop()};function Kt(M){M.preventDefault(),Qr("WebGLRenderer: Context Lost."),U=!0}function Lt(){Qr("WebGLRenderer: Context Restored."),U=!1;let M=Fe.autoReset,L=lt.enabled,W=lt.autoUpdate,H=lt.needsUpdate,V=lt.type;Ht(),Fe.autoReset=M,lt.enabled=L,lt.autoUpdate=W,lt.needsUpdate=H,lt.type=V}function yt(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function jt(M){let L=M.target;L.removeEventListener("dispose",jt),Le(L)}function Le(M){Bn(M),Gt.remove(M)}function Bn(M){let L=Gt.get(M).programs;L!==void 0&&(L.forEach(function(W){j.releaseProgram(W)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,W,H,V,ut){L===null&&(L=_n);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=Nm(M,L,W,H,V);ct.setMaterial(H,Ct);let St=W.index,Dt=1;if(H.wireframe===!0){if(St=G.getWireframeAttribute(W),St===void 0)return;Dt=2}let Vt=W.drawRange,ne=W.attributes.position,Pt=Vt.start*Dt,te=(Vt.start+Vt.count)*Dt;ut!==null&&(Pt=Math.max(Pt,ut.start*Dt),te=Math.min(te,(ut.start+ut.count)*Dt)),St!==null?(Pt=Math.max(Pt,0),te=Math.min(te,St.count)):ne!=null&&(Pt=Math.max(Pt,0),te=Math.min(te,ne.count));let Te=te-Pt;if(Te<0||Te===1/0)return;pt.setup(V,H,dt,W,St);let me,pe=$;if(St!==null&&(me=v.get(St),pe=it,pe.setIndex(me)),V.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*An()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(V.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),ct.setLineWidth(Je*An()),V.isLineSegments?pe.setMode(F.LINES):V.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else V.isPoints?pe.setMode(F.POINTS):V.isSprite&&pe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Je=V._multiDrawStarts,It=V._multiDrawCounts,rn=V._multiDrawCount,oe=St?v.get(St).bytesPerElement:1,ls=Gt.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<rn;Ke++)ls.setValue(F,"_gl_DrawID",Ke),pe.render(Je[Ke]/oe,It[Ke])}else if(V.isInstancedMesh)pe.renderInstances(Pt,Te,V.count);else if(W.isInstancedBufferGeometry){let Je=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Je);pe.renderInstances(Pt,Te,It)}else pe.render(Pt,Te)};function od(M,L,W,H){B!==null&&M.isNodeMaterial&&B.setObject(H,M),we===!0&&J.setState(M,W,!1),M.transparent===!0&&M.side===un&&M.forceSinglePass===!1?(M.side=Be,M.needsUpdate=!0,Or(M,L,H),M.side=Yi,M.needsUpdate=!0,Or(M,L,H),M.side=un):Or(M,L,H)}this.compile=function(M,L,W=null){W===null&&(W=M),B!==null&&B.renderStart(M,L,W),b=Z.get(W),b.init(L),w.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),M!==W&&M.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Tn=this.localClippingEnabled,we=J.init(this.clippingPlanes,Tn),we===!0&&J.setGlobalState(this.clippingPlanes,L),B!==null&&lt.render(b.state.shadowsArray,W,L);let H=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let Ct=0;Ct<ut.length;Ct++){let dt=ut[Ct];od(dt,W,L,V),H.add(dt)}else od(ut,W,L,V),H.add(ut)}),b=w.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(M,L,W=null){let H=this.compile(M,L,W);return new Promise(V=>{function ut(){if(H.forEach(function(Ct){let St=Gt.get(Ct).currentProgram;(St===void 0||St.isReady())&&H.delete(Ct)}),H.size===0){V(M);return}setTimeout(ut,10)}Me.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Yc=null;function Lm(M){Yc&&Yc(M)}function ld(){os.stop()}function cd(){os.start()}let os=new pp;os.setAnimationLoop(Lm),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(M){Yc=M,st.setAnimationLoop(M),M===null?os.stop():os.start()},st.addEventListener("sessionstart",ld),st.addEventListener("sessionend",cd),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(M,L);let W=st.enabled===!0&&st.isPresenting===!0,H=I!==null&&(Q===null||W)&&I.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(L),L=st.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,Q),b=Z.get(M,w.length),b.init(L),b.state.textureUnits=qt.getTextureUnits(),w.push(b),ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Xe.setFromArrayCamera(L):ee.setFromProjectionMatrix(ve,In,L.reversedDepth),Tn=this.localClippingEnabled,we=J.init(this.clippingPlanes,Tn),E=ht.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&$c(Ct,L,-1/0,R.sortObjects)}$c(M,L,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort($t,Pe),En=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,En&&At.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();let V=b.state.shadowsArray;if(lt.render(V,M,L),we===!0&&J.endShadows(),(H&&I.hasRenderPass())===!1){let Ct=E.opaque,dt=E.transmissive;if(b.setupLights(),L.isArrayCamera){let St=L.cameras;if(dt.length>0)for(let Dt=0,Vt=St.length;Dt<Vt;Dt++){let ne=St[Dt];ud(Ct,dt,M,ne)}En&&At.render(M);for(let Dt=0,Vt=St.length;Dt<Vt;Dt++){let ne=St[Dt];hd(E,M,ne,ne.viewport)}}else dt.length>0&&ud(Ct,dt,M,L),En&&At.render(M),hd(E,M,L)}Q!==null&&z===0&&(qt.updateMultisampleRenderTarget(Q),qt.updateRenderTargetMipmap(Q)),H&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),pt.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(b=w[w.length-1],qt.setTextureUnits(b.state.textureUnits),we===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,B!==null&&B.renderEnd()};function $c(M,L,W,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ct=L.isArrayCamera?Xe:ee;if(!M.frustumCulled||M.intersectsFrustum(Ct)){H&&qe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ve);let dt=nt.update(M),St=M.material;St.visible&&E.push(M,dt,St,W,qe.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=L.isArrayCamera?Xe:ee;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let dt=nt.update(M),St=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),qe.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),qe.copy(dt.boundingSphere.center)),qe.applyMatrix4(M.matrixWorld).applyMatrix4(ve)),Array.isArray(St)){let Dt=dt.groups;for(let Vt=0,ne=Dt.length;Vt<ne;Vt++){let Pt=Dt[Vt],te=St[Pt.materialIndex];te&&te.visible&&E.push(M,dt,te,W,qe.z,Pt,L)}}else St.visible&&E.push(M,dt,St,W,qe.z,null,L)}}}let ut=M.children;for(let Ct=0,dt=ut.length;Ct<dt;Ct++)$c(ut[Ct],L,W,H)}function hd(M,L,W,H){let{opaque:V,transmissive:ut,transparent:Ct}=M;b.setupLightsView(W),we===!0&&J.setGlobalState(R.clippingPlanes,W),H&&ct.viewport(xt.copy(H)),V.length>0&&so(V,L,W),ut.length>0&&so(ut,L,W),Ct.length>0&&so(Ct,L,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ud(M,L,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Pt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Mn(1,1,{generateMipmaps:!0,type:Pt?Zn:dn,minFilter:ys,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let ut=b.state.transmissionRenderTarget[H.id],Ct=H.viewport||xt;ut.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),St=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(Y),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),En&&At.render(W);let Vt=R.toneMapping;R.toneMapping=ai;let ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),we===!0&&J.setGlobalState(R.clippingPlanes,H),so(M,W,H),qt.updateMultisampleRenderTarget(ut),qt.updateRenderTargetMipmap(ut),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let te=0,Te=L.length;te<Te;te++){let me=L[te],{object:pe,geometry:Je,material:It,group:rn}=me;if(It.side===un&&pe.layers.test(H.layers)){let oe=It.side;It.side=Be,It.needsUpdate=!0,dd(pe,W,H,Je,It,rn),It.side=oe,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(ut),qt.updateRenderTargetMipmap(ut))}R.setRenderTarget(dt,St,Dt),R.setClearColor(Y,ft),ne!==void 0&&(H.viewport=ne),R.toneMapping=Vt}function so(M,L,W){let H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,ut=M.length;V<ut;V++){let Ct=M[V],{object:dt,geometry:St,group:Dt}=Ct,Vt=Ct.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),dt.layers.test(W.layers)&&dd(dt,L,W,St,Vt,Dt)}}function dd(M,L,W,H,V,ut){B!==null&&V.isNodeMaterial&&B.setObject(M,V),M.onBeforeRender(R,L,W,H,V,ut),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,L,W,H,M,ut),V.transparent===!0&&V.side===un&&V.forceSinglePass===!1?(V.side=Be,V.needsUpdate=!0,R.renderBufferDirect(W,L,H,V,M,ut),V.side=Yi,V.needsUpdate=!0,R.renderBufferDirect(W,L,H,V,M,ut),V.side=un):R.renderBufferDirect(W,L,H,V,M,ut),M.onAfterRender(R,L,W,H,V,ut)}function fd(M){let L=0;for(let W of M)W.texture!==null&&L++;return L}function Or(M,L,W){L.isScene!==!0&&(L=_n);let H=Gt.get(M),V=b.state.lights,ut=b.state.shadowsArray,Ct=V.state.version,dt=j.getParameters(M,V.state,ut,L,W,b.state.lightProbeGridArray),St=j.getProgramCacheKey(dt),Dt=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Dt===void 0&&(M.addEventListener("dispose",jt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let ne=Dt.get(St);if(ne!==void 0){if(H.currentProgram===ne&&H.lightsStateVersion===Ct)return md(M,dt),ne}else dt.uniforms=j.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,W,dt),M.onBeforeCompile(dt,R),ne=j.acquireProgram(dt,St),Dt.set(St,ne),H.uniforms=dt.uniforms;let Pt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=J.uniform),md(M,dt),H.needsLights=Fm(M),H.lightsStateVersion=Ct,H.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=fd(b.state.lightProbeGridArray),H.currentProgram=ne,H.uniformsList=null,ne}function Dm(M,L,W,H,V){let ut=Gt.get(M),Ct=ut.currentProgram.id+","+H+","+V,dt=ut.programVariants.get(Ct);return dt===void 0?(dt=Or(M,L,W),ut.programVariants.set(Ct,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=H,ut.toneMapping=V),dt}function pd(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=vr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function md(M,L){let W=Gt.get(M);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Nm(M,L,W,H,V){L.isScene!==!0&&(L=_n),qt.resetTextureUnits();let ut=L.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,dt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ie.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=A.get(H.envMap||Ct,St),Vt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ne=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,Te=!!W.morphAttributes.color,me=ai;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(me=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Je=pe!==void 0?pe.length:0,It=Gt.get(H),rn=b.state.lights;if(we===!0&&(Tn===!0||M!==tt)){let ge=M===tt&&H.id===X;J.setState(H,M,ge)}let oe=!1,ls=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==rn.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Dt||H.fog===!0&&It.fog!==ut||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==ne||It.morphTargets!==Pt||It.morphNormals!==te||It.morphColors!==Te||It.morphTargetsCount!==Je||It.numLightProbeGrids!==fd(b.state.lightProbeGridArray)?oe=!0:(It.outputColorSpace!==dt||It.toneMapping!==me)&&(ls=!0):(oe=!0,It.__version=H.version);let Ke=It.currentProgram;(oe===!0||ls===!0)&&(Ke=ls===!0?Dm(H,L,V,dt,me):Or(H,L,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Ke,It));let ro=!1,Ni=!1,cs=!1,re=Ke.getUniforms(),He=It.uniforms;if(ct.useProgram(Ke.program)&&(ro=!0,Ni=!0,cs=!0),H.id!==X&&(X=H.id,Ni=!0),ro||tt!==M){ct.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",M.projectionMatrix),re.setValue(F,"viewMatrix",M.matrixWorldInverse);let Oe=re.map.cameraPosition;Oe!==void 0&&Oe.setValue(F,On.setFromMatrixPosition(M.matrixWorld)),Se.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,Ni=!0,cs=!0)}if(It.needsLights&&(rn.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",rn.state.sunShadowMap,qt),rn.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,qt),rn.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",rn.state.spotShadowMap,qt),rn.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",rn.state.pointShadowMap,qt)),V.isSkinnedMesh){re.setOptional(F,V,"bindMatrix"),re.setOptional(F,V,"bindMatrixInverse");let ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),re.setValue(F,"boneTexture",ge.boneTexture,qt))}V.isBatchedMesh&&(re.setOptional(F,V,"batchingTexture"),re.setValue(F,"batchingTexture",V._matricesTexture,qt),re.setOptional(F,V,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",V._indirectTexture,qt),re.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",V._colorsTexture,qt));let zn=W.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&C.update(V,W,Ke),(Ni||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,re.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(He.envMapIntensity.value=L.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=pv()),Ni){if(re.setValue(F,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Um(He,cs),ut&&H.fog===!0&&ot.refreshFogUniforms(He,ut),ot.refreshMaterialUniforms(He,H,Mt,Ot,b.state.transmissionRenderTarget[M.id]),It.needsLights&&It.numLightProbeGrids>0){let ge=S,Oe=0;for(let Qn of b.state.lightProbeGridArray)Qn.texture!==null&&(ge.textures[Oe]=Qn.texture,ge.min[Oe]=Qn.boundingBox.min,ge.max[Oe]=Qn.boundingBox.max,ge.resolution[Oe]=Qn.resolution,ge.intensity[Oe]=Qn.intensity,Oe++);for(let Qn in ge)ge[Qn].length=Oe;He.probesSH.value=ge.textures,He.probesMin.value=ge.min,He.probesMax.value=ge.max,He.probesResolution.value=ge.resolution,He.probesIntensity.value=ge.intensity}vr.upload(F,pd(It),He,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(vr.upload(F,pd(It),He,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(F,"center",V.center),re.setValue(F,"modelViewMatrix",V.modelViewMatrix),re.setValue(F,"normalMatrix",V.normalMatrix),re.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let ge=H.uniformsGroups;for(let Oe=0,Qn=ge.length;Oe<Qn;Oe++){let xd=ge[Oe];_t.update(xd,Ke),_t.bind(xd,Ke)}}return Ke}function Um(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Fm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,L,W){let H=Gt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=L,Gt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let W=Gt.get(M);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,W=0){Q=M,K=L,z=W;let H=null,V=!1,ut=!1;if(M){let dt=Gt.get(M);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),xt.copy(M.viewport),wt.copy(M.scissor),gt=M.scissorTest,ct.viewport(xt),ct.scissor(wt),ct.setScissorTest(gt),X=-1;return}else if(dt.__webglFramebuffer===void 0)qt.setupRenderTarget(M);else if(dt.__hasExternalTextures)qt.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Vt=M.depthTexture;if(dt.__boundDepthTexture!==Vt){if(Vt!==null&&Gt.has(Vt)&&(M.width!==Vt.image.width||M.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ut=!0);let Dt=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Dt[L])?H=Dt[L][W]:H=Dt[L],V=!0):M.samples>0&&qt.useMultisampledRTT(M)===!1?H=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[W]:H=Dt,xt.copy(M.viewport),wt.copy(M.scissor),gt=M.scissorTest}else xt.copy(kt).multiplyScalar(Mt).round(),wt.copy(fe).multiplyScalar(Mt).round(),gt=ye;if(W!==0&&(H=D),ct.bindFramebuffer(F.FRAMEBUFFER,H)&&ct.drawBuffers(M,H),ct.viewport(xt),ct.scissor(wt),ct.setScissorTest(gt),V){let dt=Gt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,W)}else if(ut){let dt=L;for(let St=0;St<M.textures.length;St++){let Dt=Gt.get(M.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,Dt.__webglTexture,W,dt)}}else if(M!==null&&W!==0){let dt=Gt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,W)}X=-1};function gd(M){let L=Gt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Se.textureFormatReadable(M.format),L.__typeReadable=Se.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,W,H,V,ut,Ct,dt=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(St=St[Ct]),Array.isArray(St)&&(St=St[0]),St){let Dt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,St);try{let Vt=M.textures[dt],ne=Vt.format,Pt=Vt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let te=gd(Vt);if(te.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&W>=0&&W<=M.height-V&&F.readPixels(L,W,H,V,rt.convert(ne),rt.convert(Pt),ut)}finally{ct.bindFramebuffer(F.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(M,L,W,H,V,ut,Ct,dt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(St=St[Ct]),Array.isArray(St)&&(St=St[0]),St)if(L>=0&&L<=M.width-H&&W>=0&&W<=M.height-V){let Dt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,St);let Vt=M.textures[dt],ne=Vt.format,Pt=Vt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let te=gd(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(L,W,H,V,rt.convert(ne),rt.convert(Pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(F.READ_FRAMEBUFFER,Dt);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bf(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,W=0){let H=Math.pow(2,-W),V=Math.floor(M.image.width*H),ut=Math.floor(M.image.height*H),Ct=L!==null?L.x:0,dt=L!==null?L.y:0;qt.setTexture2D(M,0),ct.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ct,dt,V,ut),ct.unbindTexture()},this.copyTextureToTexture=function(M,L,W=null,H=null,V=0,ut=0){let Ct,dt,St,Dt,Vt,ne,Pt,te,Te,me=M.isCompressedTexture?M.mipmaps[ut]:M.image;if(W!==null)Ct=W.max.x-W.min.x,dt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Vt=W.min.y,ne=W.isBox3?W.min.z:0;else{let re=Math.pow(2,-V);Ct=Math.floor(M.width*re),dt=Math.floor(M.height*re),M.isDataArrayTexture?St=me.depth:M.isData3DTexture?St=Math.floor(me.depth*re):St=1,Dt=0,Vt=0,ne=0}H!==null?(Pt=H.x,te=H.y,Te=H.z):(Pt=0,te=0,Te=0);let pe=rt.convert(L.format),Je=rt.convert(L.type),It;L.isData3DTexture?(qt.setTexture3D(L,0),It=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(qt.setTexture2DArray(L,0),It=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(L,0),It=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let rn=ct.getParameter(F.UNPACK_ROW_LENGTH),oe=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ls=ct.getParameter(F.UNPACK_SKIP_PIXELS),Ke=ct.getParameter(F.UNPACK_SKIP_ROWS),ro=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);let Ni=M.isDataArrayTexture||M.isData3DTexture,cs=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let re=Gt.get(M),He=Gt.get(L),zn=Gt.get(re.__renderTarget),ge=Gt.get(He.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,zn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Oe=0;Oe<St;Oe++)Ni&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,V,ne+Oe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(L).__webglTexture,ut,Te+Oe)),F.blitFramebuffer(Dt,Vt,Dt+Ct,Vt+dt,Pt,te,Pt+Ct,te+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Gt.has(M)){let re=Gt.get(M),He=Gt.get(L);ct.bindFramebuffer(F.READ_FRAMEBUFFER,k),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let zn=0;zn<St;zn++)Ni?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,V,ne+zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,V),cs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,ut,Te+zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,ut),V!==0?F.blitFramebuffer(Dt,Vt,Dt+Ct,Vt+dt,Pt,te,Pt+Ct,te+dt,F.COLOR_BUFFER_BIT,F.NEAREST):cs?F.copyTexSubImage3D(It,ut,Pt,te,Te+zn,Dt,Vt,Ct,dt):F.copyTexSubImage2D(It,ut,Pt,te,Dt,Vt,Ct,dt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cs?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(It,ut,Pt,te,Te,Ct,dt,St,pe,Je,me.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(It,ut,Pt,te,Te,me.width,me.height,St,pe,me.data):F.texSubImage3D(It,ut,Pt,te,Te,Ct,dt,St,pe,Je,me):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,Pt,te,Ct,dt,pe,Je,me.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,Pt,te,me.width,me.height,pe,me.data):F.texSubImage2D(F.TEXTURE_2D,ut,Pt,te,Ct,dt,pe,Je,me);ct.pixelStorei(F.UNPACK_ROW_LENGTH,rn),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ls),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ro),ut===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(It),ct.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qt.setTextureCube(M,0):M.isData3DTexture?qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qt.setTexture2DArray(M,0):qt.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){K=0,z=0,Q=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function Ep(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][d]);let g=Tp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Tp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var mv=new Float64Array(1),Bb=new Int32Array(mv.buffer);var pc=new zi(new Uint8Array([120,120,120,255,190,190,190,255,236,236,236,255,255,255,255,255]),4,1);pc.minFilter=pc.magFilter=_e;pc.needsUpdate=!0;var Cp=(i={})=>new fa({vertexColors:!0,gradientMap:pc,...i}),Ki=Cp(),_u=Cp({side:un}),Ap=new Wt,Rp=new Ye,Gb=new en,dc=new O,fc=new O,gv=new O(0,1,0),P=(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,l=a)=>new Wt().compose(new O(i,t,e),new Ye().setFromEuler(new en(n,s,r)),new O(a,o,l)),xu=new Map,wi=(i,t)=>{if(!xu.has(i)){let e=t();e.deleteAttribute("uv"),xu.set(i,e)}return xu.get(i)},mt={ball:(i=12,t=9)=>wi(`s${i},${t}`,()=>new Mi(1,i,t)),dome:(i=12,t=6)=>wi(`d${i},${t}`,()=>new Mi(1,i,t,0,Math.PI*2,0,Math.PI/2)),cyl:(i=1,t=10)=>wi(`c${i},${t}`,()=>new Hi(i,1,1,t)),cone:(i=10)=>wi(`k${i}`,()=>new gs(1,1,i)),box:()=>wi("b",()=>new Gi(1,1,1)),ring:(i=.1,t=14,e=6.2832)=>wi(`t${i},${t},${e}`,()=>new da(1,i,6,t,e)),blob:(i=1)=>wi(`i${i}`,()=>{let t=new ha(1,i);return xv(t)}),plane:()=>wi("p",()=>new cn(1,1)),prism:()=>wi("r",()=>new Hi(1,1,1,3))};function xv(i){let t=i.attributes.position.count;return i.setIndex(Array.from({length:t},(e,n)=>n)),i}var Ge=class{constructor(t){this.list=[],this.base=t??new Wt}add(t,e,n,s=-1){let r=t.clone();r.attributes.uv&&r.deleteAttribute("uv"),n&&r.applyMatrix4(n),r.applyMatrix4(this.base);let a=r.attributes.position.count,o=new Rt(e),l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=o.r,l[c*3+1]=o.g,l[c*3+2]=o.b;if(r.setAttribute("color",new Ce(l,3)),s>=0){let c=new Uint16Array(a*4),h=new Float32Array(a*4);for(let u=0;u<a;u++)c[u*4]=s,h[u*4]=1;r.setAttribute("skinIndex",new Ce(c,4)),r.setAttribute("skinWeight",new Ce(h,4))}return this.list.push(r),this}limb(t,e,n,s,r,a=-1,o=9){dc.set(...t),fc.set(...e);let l=dc.distanceTo(fc);Rp.setFromUnitVectors(gv,fc.clone().sub(dc).normalize()),Ap.compose(dc.clone().add(fc).multiplyScalar(.5),Rp,new O(1,1,1));let c=new Hi(s,n,l,o,1);return this.add(c,r,Ap.clone(),a)}at(t,e){let n=this.base;return this.base=n.clone().multiply(t),e(this),this.base=n,this}geometry(){let t=Ep(this.list);return this.list=[],t}mesh(t=Ki){let e=new de(this.geometry(),t);return e.matrixAutoUpdate=!0,e}},yu=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}};var Na=Math.PI*2,Da=mt.ball(10,8),fn=mt.ball(7,5),Ut=mt.box();function mc(i,t,e,n=6,s=.8,r=0,a=1){i.at(P(t,0,e,0,r,0,a),()=>{let o=[0,0,0];for(let l=1;l<=7;l++){let c=l/7,h=[s*c*c,n*c,0];i.limb(o,h,.2-.09*((l-1)/7),.21-.09*c,l%2?"#8a6a4a":"#7a5b3e",-1,7),o=h}for(let l=0;l<10;l++){let c=l/10*Na,h=l%2?"#2f8f3a":"#47a83f";i.at(P(o[0],o[1],o[2],0,c,0),()=>{i.add(fn,h,P(0,.12,.7,.05,0,0,.24,.05,.8)),i.add(fn,h,P(0,-.22,1.75,.62,0,0,.27,.045,.8))})}for(let l=0;l<4;l++)i.add(fn,"#6b8f2a",P(o[0]+Math.cos(l*1.6)*.2,o[1]-.18,Math.sin(l*1.6)*.2,0,0,0,.15))})}function Ip(i,t,e,n=1,s=0){i.at(P(t,0,e,0,s,0,n),()=>{i.limb([0,0,0],[0,1.5,0],.17,.12,"#a9b665",-1,7);for(let r=0;r<7;r++)i.at(P(0,1.45,0,0,r*.9,0),()=>{let a=.95-r%3*.3;i.add(fn,r%2?"#5cb338":"#7ac943",P(0,a*.75,.62,-a,0,0,.27,.035,.9))});i.add(fn,"#7b2d43",P(.24,1.15,.12,0,0,.3,.1,.2,.1))})}function br(i,t,e,n=1,s=["#2f7d32","#3d9440","#58ad4a"],r=Math.random){i.at(P(t,0,e,0,r()*Na,0,n),()=>{i.limb([0,0,0],[.1,1.9,0],.28,.17,"#6b4a30",-1,7),i.limb([.05,1.3,0],[.8,2.3,.2],.12,.07,"#6b4a30",-1,6),i.limb([.05,1.4,0],[-.7,2.4,-.2],.12,.07,"#6b4a30",-1,6),[[0,3.1,0,1.25],[.95,2.6,.3,.85],[-.95,2.7,-.2,.9],[.2,2.6,.9,.8],[-.1,2.7,-.9,.8],[.3,3.8,.1,.8]].forEach(([o,l,c,h],u)=>i.add(mt.blob(1),s[u%s.length],P(o,l,c,u,u*2,0,h,h*.8,h)))})}function gc(i,t,e,n=0,s=1,r="#c58b57"){i.at(P(t,0,e,0,n,0,s),()=>{i.add(Ut,"#9c6b42",P(0,.14,0,0,0,0,4,.28,3.1)),i.add(Ut,r,P(0,1.05,0,0,0,0,3.4,1.7,2.5)),i.add(Ut,"#4a2c1a",P(0,.92,1.26,0,0,0,.75,1.3,.06));for(let o of[1,-1])i.add(Ut,"#5b3820",P(o*1.1,1.15,1.26,0,0,0,.55,.5,.06)),i.add(Ut,"#e8c79a",P(o*1.1,.62,1.265,0,0,0,.7,.12,.05));for(let o=-5;o<=5;o++)i.add(fn,"#fff4d6",P(o*.31,.38,1.27,0,0,0,.06,.06,.02));let a=mt.cone(4);i.add(a,"#d1a24c",P(0,2.62,0,0,Math.PI/4,0,3.05,1.55,2.5)),i.add(a,"#b98a3a",P(0,2.08,0,0,Math.PI/4,0,3.2,.5,2.65)),i.add(Ut,"#a87a30",P(0,3.3,0,0,0,0,.9,.16,.2))})}function Pp(i,t,e,n,s,r="#5aa9c9",a="#c2503a"){i.at(P(t,0,e,0,n,0,s),()=>{i.add(Ut,"#a7a29a",P(0,.15,0,0,0,0,7.6,.3,3.4)),i.add(Ut,r,P(0,1.2,0,0,0,0,7,1.9,2.6));for(let o=-14;o<=14;o++)i.add(Ut,"#ffffff",P(o*.24,1.2,1.31,0,0,0,.03,1.86,.02));for(let o of[-2.4,0,2.4])i.add(Ut,"#3b2a20",P(o,1,1.33,0,0,0,.7,1.45,.05)),i.add(Ut,"#ffe9a8",P(o+1.2,1.35,1.33,0,0,0,.6,.6,.05));for(let o of[1,-1])i.add(Ut,a,P(0,2.62,o*.86,o*.5,0,0,7.7,.08,2.05));for(let o=-10;o<=10;o++)i.add(Ut,"#9c3d2b",P(o*.37,2.67,.88,.5,0,0,.05,.07,2.05))})}function vu(i,t,e,n=1){i.at(P(t,0,e,0,0,0,n),()=>{i.add(mt.dome(12,6),"#e0b04a",P(0,0,0,0,0,0,1.25,1.5,1.25)),i.add(mt.cone(12),"#d19d35",P(0,1.75,0,0,0,0,1,1.1,1)),i.add(mt.ring(.05,14),"#b9852a",P(0,.8,0,Math.PI/2,0,0,1.1)),i.limb([0,1.8,0],[0,2.7,0],.05,.04,"#6b4a30")})}function Mu(i,t,e,n=0,s="#f2ede4",r="#5a3622"){i.at(P(t,0,e,0,n,0),()=>{i.add(Da,s,P(0,.92,0,0,0,0,.4,.4,.78)),i.add(Da,r,P(.2,1.05,-.2,0,0,0,.24,.26,.32)),i.add(Da,r,P(-.2,1,.3,0,0,0,.23,.24,.24));for(let[a,o]of[[.2,.5],[-.2,.5],[.2,-.5],[-.2,-.5]])i.limb([a,.75,o],[a,0,o],.09,.07,s,-1,6);i.limb([0,1.05,.6],[0,1.4,.98],.2,.17,s,-1,8),i.add(Da,s,P(0,1.42,1.12,.3,0,0,.19,.19,.3)),i.add(fn,"#e7a99a",P(0,1.34,1.38,0,0,0,.14,.12,.09));for(let a of[1,-1])i.limb([a*.12,1.55,1.02],[a*.27,1.8,1.02],.04,.015,"#e8dcc0",-1,5),i.add(fn,s,P(a*.27,1.48,1,0,0,0,.12,.05,.05)),i.add(fn,"#1a1210",P(a*.15,1.48,1.26,0,0,0,.035));i.limb([0,1.15,-.74],[0,.55,-.86],.03,.02,s,-1,5),i.add(fn,r,P(0,.5,-.86,0,0,0,.06,.11,.06))})}function Ss(i,t,e,n,s=0,r=1,a="#4a2f20",o="#e8263c",l=!0){i.at(P(t,e,n,0,s,0,r),()=>{if(i.add(mt.ring(.2,18,Math.PI),a,P(0,1.15,0,0,0,Math.PI,2.3,1.2,3.1)),i.add(mt.ring(.06,18,Math.PI),o,P(0,1.18,0,0,0,Math.PI,2.15,.98,11)),i.add(Ut,"#8a6240",P(0,.42,0,0,0,0,2.6,.06,.95)),l){i.add(mt.cyl(1,14),"#c9a25a",P(-.1,.55,0,0,0,Math.PI/2,.62,1.4,.56));for(let c of[-.6,0,.6])i.add(mt.ring(.05,14),"#8f6a2c",P(-.1+c,.55,0,0,Math.PI/2,0,.57,.63,.6))}})}function bs(i,t,e,n=0,s=["#f0287a","#ffb800","#0a9aa5"],r=1){i.at(P(t,0,e,0,n,0,r),()=>{let a=(o,l)=>{i.add(mt.ring(.07,20),"#1a1a1a",P(o,.48,l,0,Math.PI/2,0,.45)),i.add(mt.ring(.04,20),"#d8dde2",P(o,.48,l,0,Math.PI/2,0,.4));for(let c=0;c<4;c++)i.add(Ut,"#c9ced4",P(o,.48,l,c*.785,0,0,.012,.8,.015))};a(.52,-.45),a(-.52,-.45),a(0,1.35),i.limb([0,.48,1.35],[0,1.12,1.08],.03,.03,s[2],-1,6),i.limb([0,.95,1.12],[0,.55,.1],.035,.035,s[2],-1,6),i.limb([0,.9,.55],[0,.55,.1],.03,.03,s[2],-1,6),i.limb([-.28,1.15,1.02],[.28,1.15,1.02],.025,.025,"#c9ced4",-1,6),i.add(Ut,"#2a1a14",P(0,1,.55,0,0,0,.16,.06,.26)),i.add(Ut,s[0],P(0,.62,-.4,0,0,0,.92,.22,.8)),i.add(Ut,"#fff4d6",P(0,.74,-.4,0,0,0,.96,.03,.84)),i.add(Ut,s[2],P(0,.84,-.32,0,0,0,.84,.16,.52)),i.add(Ut,s[1],P(0,1.12,-.66,-.15,0,0,.86,.5,.1)),i.add(mt.dome(14,7),s[0],P(0,1.18,-.55,-.35,0,0,.55,.78,.62));for(let o of[-.75,-.35,.05])i.add(mt.ring(.05,14,Math.PI),s[1],P(0,1.2,-.52,o,0,0,.55,.78,.6));i.add(Ut,s[1],P(0,.6,-.86,0,0,0,.92,.44,.04)),i.add(Ut,s[2],P(0,.6,-.88,0,0,0,.8,.34,.03));for(let o=0;o<6;o++)i.add(fn,"#ff5d8f",P(Math.cos(o*1.047)*.1,.6+Math.sin(o*1.047)*.1,-.9,0,0,0,.065,.065,.02));i.add(fn,"#ffe066",P(0,.6,-.91,0,0,0,.055,.055,.02))})}function Su(i,t,e,n,s,r,a,o=Math.random){i.at(P(t,0,e),()=>{i.add(Ut,a,P(0,s/2,0,0,0,0,n,s,r));let l="#"+new Rt(a).multiplyScalar(.72).getHexString();i.add(Ut,l,P(0,s+.08,0,0,0,0,n+.2,.16,r+.2));let c=Math.floor(s/1.7),h=Math.max(2,Math.floor(n/1.25)),u=Math.max(2,Math.floor(r/1.3));for(let d=1;d<c;d++){let p=d*1.7+.6;i.add(Ut,l,P(0,p-.75,0,0,0,0,n+.1,.08,r+.1));let g=(y,f,m)=>i.at(P(y,p,f,0,m,0),()=>{if(i.add(Ut,"#fff4d6",P(0,0,0,0,0,0,.72,.96,.05)),i.add(Ut,o()<.35?"#ffd76a":"#2d5d6e",P(0,0,.02,0,0,0,.56,.8,.05)),i.add(Ut,o()<.5?"#2f7d5b":"#8a3d2a",P(-.42,0,.1,0,.9,0,.3,.84,.03)),o()<.3){i.add(Ut,l,P(0,-.52,.28,0,0,0,.95,.07,.55));for(let _=-4;_<=4;_++)i.add(Ut,"#3a3a44",P(_*.11,-.25,.53,0,0,0,.02,.5,.02))}});for(let y=0;y<h;y++)g((y-(h-1)/2)*(n/h),r/2+.01,0);for(let y of[1,-1])for(let f=0;f<u;f++)g(y*(n/2+.01),(f-(u-1)/2)*(r/u),y*Math.PI/2)}o()<.6&&i.add(mt.cyl(1,12),"#1d1d22",P(n*.2,s+.65,0,0,0,0,.5,1,.5))})}function Lp(i,t,e,n=1){let s="#ef6f8f",r="#c94a6d",a="#ffe7d1";i.at(P(t,0,e,0,0,0,n),()=>{i.add(Ut,a,P(0,.3,0,0,0,0,19,.6,6)),i.add(Ut,s,P(0,3,-.4,0,0,0,18,5,4.6)),i.add(Ut,s,P(0,3.6,.8,0,0,0,5.4,6.2,4)),i.add(Ut,a,P(0,5.6,-.4,0,0,0,18.4,.25,5)),i.add(Ut,a,P(0,3,-.4,0,0,0,18.3,.18,4.9)),i.add(Ut,a,P(0,6.8,.8,0,0,0,5.8,.25,4.4));for(let o=0;o<2;o++)for(let l=-7;l<=7;l++){if(Math.abs(l)<2)continue;let c=l*1.18,h=1.75+o*2.5;i.add(Ut,"#6b2740",P(c,h,1.93,0,0,0,.62,1.3,.06)),i.add(mt.cyl(1,12),"#6b2740",P(c,h+.65,1.93,Math.PI/2,0,0,.31,.06,.31)),i.add(Ut,a,P(c+.59,h+.1,1.97,0,0,0,.12,2,.1))}for(let o of[-1.5,0,1.5])for(let l of[2.4,5])i.add(Ut,"#6b2740",P(o,l,2.83,0,0,0,.8,1.5,.06)),i.add(mt.cyl(1,12),"#6b2740",P(o,l+.75,2.83,Math.PI/2,0,0,.4,.06,.4));i.add(mt.cyl(1,16),r,P(0,7.5,.8,0,0,0,1.9,1.3,1.9)),i.add(mt.cyl(1,16),a,P(0,8.2,.8,0,0,0,2.05,.18,2.05)),i.add(mt.dome(18,9),s,P(0,8.25,.8,0,0,0,1.95,2.3,1.95)),i.limb([0,10.5,.8],[0,11.6,.8],.09,.03,"#ffd166");for(let o=0;o<7;o++)i.add(Ut,a,P(0,.55-o*.08,3+o*.42,0,0,0,4+o*.5,.1,.45))})}function Dp(i,t,e,n="#e8263c",s="#fff4d6"){i.at(P(t,0,e),()=>{i.limb([0,0,0],[.15,2.5,0],.05,.04,"#e9dcc0",-1,6);for(let r=0;r<8;r++){let a=new gs(1.5,.6,3,1,!1,r*Math.PI/4,Math.PI/4);i.add(a,r%2?n:s,P(.15,2.5,0,0,0,-.08))}for(let r of[-.75,.75])i.add(Ut,"#9a6b3f",P(r,.34,.5,0,0,0,.62,.07,1.1)),i.add(Ut,"#9a6b3f",P(r,.62,-.28,-.75,0,0,.62,.07,.85)),i.add(Ut,n,P(r,.4,.5,0,0,0,.5,.07,1.05)),i.add(Ut,n,P(r,.68,-.26,-.75,0,0,.5,.07,.8))})}function xc(i,t,e,n=0){i.at(P(t,0,e,0,n,0),()=>{for(let s of[1.3,-1.3])for(let r of[.8,-.8])i.limb([s,0,r],[s,2.3,r],.06,.05,"#c9a25a",-1,6);i.add(Ut,"#8d9aa5",P(0,2.42,0,.12,0,0,3.1,.07,2.2));for(let s=-7;s<=7;s++)i.add(Ut,"#a9b5bf",P(s*.21,2.46,0,.12,0,0,.07,.06,2.2));i.add(Ut,"#a4703f",P(0,.85,.75,0,0,0,2.6,.08,.6)),i.add(Ut,"#c78f55",P(0,.42,.85,0,0,0,2.55,.8,.06)),i.add(Da,"#8a939c",P(-.7,1.05,.75,0,0,0,.2,.17,.2)),i.limb([-.55,1.08,.75],[-.35,1.24,.75],.04,.02,"#8a939c",-1,5);for(let s=0;s<4;s++)i.add(mt.cyl(.8,8),"#c8641e",P(-.2+s*.17,.96,.8,0,0,0,.055,.13,.055));for(let s=0;s<9;s++)i.add(Ut,["#e8263c","#ffb800","#1f9e4b","#2e6fd0"][s%4],P(-1.1+s*.27,1.95-s%2*.12,.85,0,0,.06,.18,.28,.05));i.add(mt.cyl(1,10),"#e8b84a",P(.9,1.05,.75,0,0,0,.13,.32,.13)),i.add(Ut,"#8a5a33",P(0,.38,1.75,0,0,0,2.2,.07,.32));for(let s of[.9,-.9])i.add(Ut,"#6b4527",P(s,.18,1.75,0,0,0,.07,.36,.28))})}function Np(i,t,e){i.add(Ut,"#9a6b3f",P(t,.36,e,0,0,0,.42,.07,4.3));for(let n of[1.8,0,-1.8])i.add(Ut,"#734c2b",P(t,.17,e+n,0,0,0,.36,.34,.08))}function bu(i,t,e,n=1,s=Math.random){i.at(P(t,0,e,0,s()*Na,0,n),()=>{i.limb([0,.8,0],[.15,3.1,.1],.17,.11,"#5d4a3a",-1,6);for(let r=0;r<7;r++){let a=r*.9;i.limb([Math.cos(a)*.95,0,Math.sin(a)*.95],[Math.cos(a)*.45,.75,Math.sin(a)*.45],.05,.06,"#6a5443",-1,5),i.limb([Math.cos(a)*.45,.75,Math.sin(a)*.45],[0,1.15,0],.06,.08,"#6a5443",-1,5)}[[0,3.5,0,1.2],[.9,3.1,.2,.8],[-.8,3.2,-.3,.85],[.1,4.1,.2,.75]].forEach(([r,a,o,l],c)=>i.add(mt.blob(1),c%2?"#2f6b4a":"#24573d",P(r,a,o,c,c,0,l,l*.62,l)))})}function wu(i,t,e,n=1,s=Math.random){i.at(P(t,0,e,0,s()*Na,0,n),()=>{for(let r=0;r<8;r++)i.at(P(0,0,0,0,r*.785,0),()=>{i.add(fn,r%2?"#3f8a4d":"#2f7241",P(0,.95,.35,.3,0,0,.13,1.05,.04)),i.add(fn,r%2?"#3f8a4d":"#2f7241",P(0,1.9,1,.95,0,0,.15,.75,.04))})})}function Ua(i,t,e,n=2.4,s=.6,r="#fff4d6"){let a=document.createElement("canvas");a.width=512,a.height=Math.round(512*s/n);let o=a.getContext("2d");o.fillStyle=t,o.fillRect(0,0,a.width,a.height),o.strokeStyle=r,o.lineWidth=9,o.strokeRect(12,12,a.width-24,a.height-24),o.fillStyle=e,o.textAlign="center",o.textBaseline="middle";let l=a.height*.56;do o.font=`700 ${l}px "Baloo Da 2"`,l*=.94;while(o.measureText(i).width>a.width-60);o.fillText(i,a.width/2,a.height*.54);let c=new yi(a);return c.colorSpace=Ve,c.anisotropy=4,new de(new cn(n,s),new Ue({map:c}))}function Up(i=2){let t=document.createElement("canvas");t.width=200,t.height=120;let e=t.getContext("2d");e.fillStyle="#006a4e",e.fillRect(0,0,200,120),e.fillStyle="#f42a41",e.beginPath(),e.arc(90,60,40,0,Na),e.fill();let n=new yi(t);n.colorSpace=Ve;let s=new cn(i,i*.6,12,1);s.translate(i/2,0,0);let r=new de(s,new Vi({map:n,side:un})),a=s.attributes.position.array.slice();return r.userData.tick=o=>{let l=s.attributes.position;for(let c=0;c<l.count;c++){let h=a[c*3];l.setZ(c,Math.sin(o*5-h*3.2)*.13*h)}l.needsUpdate=!0},r}var Zt=.03333333333333333,ce=4,be=6,ji=15,Qi=16,Fp=4,Op=8,Fa={intro:3.4,ready:1.5,result:2.5},Ti={raider:4.35,defender:3.85,idle:3.2,tired:3.7},Ei=[{id:0,name:"পদ্মা",color:"#e8263c"},{id:1,name:"মেঘনা",color:"#0aa5b5"}],yv=["free","lunge","dodge","dive","hold","held","stun","out"],et=Object.fromEntries(yv.map((i,t)=>[i,t])),Tu={low:.1,medium:.5,high:1},_c=["😂","😎","😡","😭","👏"],wr=8,Nn=[{id:"gram",name:"গ্রামের মাঠ",sub:"ধান কাটা শেষ, খেলা শুরু"},{id:"cox",name:"কক্সবাজার",sub:"ঢেউয়ের পাশে হাডুডু"},{id:"dhaka",name:"পুরান ঢাকা",sub:"গলির ভিতর মহারণ"},{id:"cha",name:"সিলেটের চা বাগান",sub:"চায়ের আগে এক দান"},{id:"sundarban",name:"সুন্দরবন",sub:"মামা কিন্তু দেখতেছে"}],vv=[2,5],Mv=["বল্টু","মন্টু মিয়া","কুদ্দুস","টাইগার সুমন","মোখলেস","গেদু","নান্টু","জব্বার","হাশেম","রকি ভাই","শাকিল","বাবু ভাই","লাল মিয়া","পল্টু","সোহাগ","মফিজ","রাসেল","ঝন্টু","কাশেম","মতিন"],Sv=["জরিনা","টুনি","মর্জিনা","ফুলি","ময়না","শেফালি"];function Bp(i,t=Math.random){let e=c=>c.map(h=>[t(),h]).sort((h,u)=>h[0]-u[0]).map(h=>h[1]),n=i.filter(Boolean),s=c=>e(c.filter(h=>!n.some(u=>u.name===h))),r=s(Mv),a=s(Sv),o=Array.from({length:wr},(c,h)=>h),l=e(o.filter(c=>!n.some(h=>h.look===c)));return i.map(c=>{if(c)return{name:c.name,look:c.look,bot:!1};let h=l.pop()??Math.floor(t()*wr);return{name:(vv.includes(h)?a:r).pop(),look:h,bot:!0}})}var zp=i=>i&1,pn=i=>i===0?1:-1,mn=(i,t,e)=>i<t?t:i>e?e:i;function Tr(i){let e=[...String(i??"").normalize("NFC").replace(/[\p{Cc}\p{Co}\p{Cn}\u2028\u2029\u202a-\u202e\u2066-\u2069<>]/gu,"").replace(/\s+/g," ").trim()].slice(0,14).join("").trim();return/[\p{L}\p{N}\p{S}\p{P}]/u.test(e)?e:""}var Er=mt.box(),bn=mt.ball(7,5);function bv(i,t="#fff8e6"){let n=(ce*2+1.6)*80,s=(be*2+1.6)*80,r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d"),o=yu(7),l=new Rt(i);a.clearRect(0,0,n,s);let c=_=>"#"+l.clone().multiplyScalar(_).getHexString();a.fillStyle=c(1),a.beginPath(),a.roundRect(18,18,n-36,s-36,60),a.fill(),a.globalCompositeOperation="source-atop";for(let _=0;_<520;_++)a.globalAlpha=.1+o()*.12,a.fillStyle=c(o()<.5?.86:1.1),a.beginPath(),a.ellipse(o()*n,o()*s,8+o()*46,4+o()*20,o()*3,0,7),a.fill();a.globalAlpha=1;let h=_=>(_+ce+.8)*80,u=_=>(_+be+.8)*80;a.strokeStyle=t,a.lineCap="round",a.lineJoin="round";let d=(_,T)=>{for(let[S,E]of[[1.35,.35],[1,.95]])a.globalAlpha=E,a.lineWidth=T*S,a.beginPath(),_.forEach(([b,x],w)=>w?a.lineTo(h(b)+(o()-.5)*3,u(x)+(o()-.5)*3):a.moveTo(h(b),u(x))),a.stroke()},p=(_,T,S,E,b=14)=>Array.from({length:b+1},(x,w)=>[_+(S-_)*w/b,T+(E-T)*w/b]);d([...p(-ce,-be,ce,-be),...p(ce,-be,ce,be),...p(ce,be,-ce,be),...p(-ce,be,-ce,-be)],9),d(p(-ce,0,ce,0),13),a.save(),a.translate(h(0),u(0)),a.globalAlpha=.9,a.fillStyle=t,a.lineWidth=5;let g=(_,T,S,E,b=0)=>{for(let x=0;x<_;x++)a.save(),a.rotate((x+b)/_*Math.PI*2),a.beginPath(),a.moveTo(T,0),a.quadraticCurveTo((T+S)/2,-E,S,0),a.quadraticCurveTo((T+S)/2,E,T,0),a.stroke(),a.restore()},y=(_,T,S)=>{for(let E=0;E<_;E++){let b=E/_*Math.PI*2;a.beginPath(),a.arc(Math.cos(b)*T,Math.sin(b)*T,S,0,7),a.fill()}};a.beginPath(),a.arc(0,0,13,0,7),a.fill(),g(8,18,56,20),g(12,60,98,20,.5),y(12,72,4),y(24,108,4.5),a.restore(),a.globalAlpha=1;let f=new yi(r);f.colorSpace=Ve,f.anisotropy=8;let m=new de(new cn(ce*2+1.6,be*2+1.6).rotateX(-Math.PI/2),new Vi({map:f,transparent:!0}));return m.position.y=.012,m.receiveShadow=!0,m.renderOrder=1,m}function wv(i,t,e){let n=new Mi(140,24,16),s=n.attributes.position,r=new Float32Array(s.count*3),a=new Rt(i),o=new Rt(t),l=new Rt(e),c=new Rt;for(let u=0;u<s.count;u++){let d=s.getY(u)/140;d>.28?c.lerpColors(o,a,Math.min(1,(d-.28)/.5)):c.lerpColors(l,o,Math.max(0,d)/.28),r.set([c.r,c.g,c.b],u*3)}n.setAttribute("color",new Ce(r,3));let h=new de(n,new Ue({vertexColors:!0,side:Be,fog:!1,depthWrite:!1}));return h.renderOrder=-10,h}function Tv(i,t=120){let e=new de(new ms(t,40).rotateX(-Math.PI/2),new Vi({color:i}));return e.receiveShadow=!0,e}function kp(i,t,e,n,s){let r=new Ln({uniforms:{t:{value:0},a:{value:new Rt(e)},b:{value:new Rt(n)},f:{value:new Rt(s)},fogc:{value:new Rt},len:{value:t}},vertexShader:"varying vec2 p; varying float dz; uniform float t; void main(){ vec3 q=position; p=q.xz; q.y+=sin(q.x*.35+t*1.3)*.08+sin(q.z*.6-t*1.7)*.1; vec4 m=modelViewMatrix*vec4(q,1.); dz=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 p; varying float dz; uniform float t,len; uniform vec3 a,b,f,fogc;
      void main(){ float e=(len*.5-p.y); float w=sin(p.y*1.6+t*1.6+sin(p.x*.5+t*.6)*1.3+sin(p.x*1.3)*.4);
      vec3 c=mix(a,b,smoothstep(-.2,.9,w)*.55+exp(-e*.12)*.5); c=mix(c,f,step(.93,w)*.75);
      float shore=e-(1.1+sin(t*.8)*.9+sin(p.x*.7+t*.5)*.35); c=mix(c,f,smoothstep(.5,0.,abs(shore))*.9); if(shore<-.45) discard;
      c=mix(c,fogc,smoothstep(38.,120.,dz)); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}),a=new de(new cn(i,t,60,40).rotateX(-Math.PI/2),r);return a.userData.tick=o=>{r.uniforms.t.value=o},a}var Gp=()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new yi(i)},ka,Eu=(i,t,e=1)=>{ka??=Gp();let n=new sa(new or({map:ka,color:i,blending:_r,transparent:!0,opacity:e,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n};function yc(i,t,e=7,n=24){let s=new Ge;for(let a=0;a<e;a++){let o=(t()-.5)*130,l=-40-t()*50,c=2+t()*3;for(let h=0;h<5;h++)s.add(mt.blob(1),i,P(o+(h-2)*c*.9,n+t()*9+h%2*c*.35,l,0,h,0,c*(1-Math.abs(h-2)*.2),c*.55,c*.7))}let r=s.mesh(new Ue({vertexColors:!0,fog:!1}));return r.userData.tick=a=>{r.position.x=Math.sin(a*.02)*14},r}function Oa(i,t,e){let n=[[-6.1,5.6],[-6.4,1.9],[-6.4,-2],[-6.4,-6],[-5.2,-7.8],[-1.8,-8],[1.8,-8],[5.2,-7.8],[6.4,-6],[6.4,-2],[6.4,1.9],[6.1,5.6]],s=2.5,r=0;n.forEach(([a,o],l)=>{if(i.limb([a,0,o],[a,s+.15,o],.05,.04,"#cfae62",-1,6),!l)return;let[c,h]=n[l-1],u=7,d=null;for(let p=0;p<=u;p++){let g=p/u,y=s-Math.sin(g*Math.PI)*.42,f=[c+(a-c)*g,y,h+(o-h)*g];if(d&&i.limb(d,f,.012,.012,"#6b4a30",-1,4),p&&p<u){let m=Math.atan2(a-c,o-h)+Math.PI/2,_=t[r++%t.length];e?i.add(bn,_,P(f[0],f[1]-.08,f[2],0,0,0,.07)):i.add(mt.cone(3),_,P(f[0],f[1]-.19,f[2],Math.PI,m,0,.17,.36,.02))}d=f}})}function Ba(i,t,e=()=>!1){let n=[];for(let _=0;_<3;_++)for(let T=0;T<17;T++)n.push([(T-8)*.86+(i()-.5)*.4,-8.9-_*.95+(i()-.5)*.3,_*.16]);for(let _ of[1,-1])for(let T=0;T<2;T++)for(let S=0;S<12;S++)n.push([_*(7.5+T*.95+(i()-.5)*.3),-6.8+S*.95+(i()-.5)*.4,T*.14]);let s=n.filter(_=>i()<.9&&!e(_[0],_[1])),r=new Ge;r.add(mt.cyl(.72,9),"#ffffff",P(0,.55,0,0,0,0,.24,1.1,.18)),r.add(bn,"#ffffff",P(0,1.05,0,0,0,0,.23,.14,.17));for(let _ of[1,-1])r.limb([_*.2,1.05,0],[_*.4,1.42,.05],.055,.05,"#ffffff",-1,5);let a=new Ge;a.add(mt.ball(9,7),"#ffffff",P(0,1.42,0,0,0,0,.2)),a.add(mt.dome(9,5),"#2a1a14",P(0,1.45,-.02,-.25,0,0,.215));for(let _ of[1,-1])a.add(bn,"#201410",P(_*.07,1.43,.185,0,0,0,.026)),a.add(bn,"#ffffff",P(_*.41,1.47,.05,0,0,0,.065));a.add(bn,"#5b1420",P(0,1.33,.175,0,0,0,.055,.035,.02));let o=new _i(r.geometry(),Ki,s.length),l=new _i(a.geometry(),Ki,s.length),c=["#b0774a","#c28a58","#cf9763","#dcaa78"],h=new Wt,u=new Ye,d=new en,p=new O,g=new O,y=new Rt,f=s.map(([_,T,S],E)=>(o.setColorAt(E,y.set(t[i()*t.length|0])),l.setColorAt(E,y.set(c[i()*4|0])),{x:_,y:S,z:T,a:Math.atan2(-_*.8,-T),ph:i()*6.3,sp:5+i()*4,k:.86+i()*.26})),m=new Pn;return m.add(o,l),o.frustumCulled=l.frustumCulled=!1,m.userData.tick=(_,T)=>{f.forEach((S,E)=>{let b=Math.max(0,Math.sin(_*S.sp+S.ph))*(.05+T*.34);g.set(S.x,S.y+b,S.z),u.setFromEuler(d.set(0,S.a+Math.sin(_*1.3+S.ph)*.12,Math.sin(_*S.sp*.5+S.ph)*(.03+T*.1))),p.set(S.k,S.k,S.k),h.compose(g,u,p),o.setMatrixAt(E,h),l.setMatrixAt(E,h)}),o.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0},m}var vc=["#f4f0e6","#e8b84a","#d9632a","#2e8b8b","#7b3f98","#c8385a","#3c7dc4","#5b9e47"],za=["#e8263c","#ffb800","#0aa5b5","#1f9e4b","#f0287a"],Ev={gram(i,t){let e=new Ge,n=["#e3b944","#9cc04a","#d8ac38","#7db343","#e9c75a","#8aba48"];for(let a=0;a<7;a++)for(let o=0;o<3;o++){let l=(a-3)*13+o%2*5,c=-34-o*13;e.add(Er,n[(a*2+o*3)%6],P(l,.12,c,0,0,0,12.2,.28,11.8));for(let h=0;h<9;h++)e.add(Er,n[(a+o)%6],P(l,.36,c-5+h*1.25,0,0,0,11.6,.3,.35))}gc(e,-10.5,-16.5,.45,1.15),gc(e,-16.8,-12,.95,1.05,"#b97d4b"),Pp(e,9.5,-19,-.28,1.05),vu(e,-5.2,-16.4,1.1),vu(e,14.8,-9.8,1.25);for(let[a,o,l,c]of[[-13.4,-20,8,.2],[-7.2,-21.5,9.2,2.6],[15.5,-20.5,8.6,3],[18.5,-14,7.6,2.4],[-20.5,-17,9,.6],[3.2,-23,8.4,1.2],[-12.4,1.6,7.6,.4],[13.2,.4,8,2.9]])mc(e,a,o,l,1+t(),c);for(let[a,o]of[[-13.2,-13.4],[-14.4,-14.4],[5.2,-17],[6.1,-17.9],[15.8,-5.4],[-12.6,-5.2]])Ip(e,a,o,1.1+t()*.5,t()*6);br(e,.4,-19.8,1.75,void 0,t),br(e,-22,-24,2.1,void 0,t),br(e,22,-25,2.2,void 0,t),br(e,-15.6,-4.2,1.5,void 0,t),br(e,16.6,3.2,1.5,void 0,t),Mu(e,11.6,-12.6,-.7),Mu(e,13.2,-14,-1.9,"#8a5636","#f2ede4"),xc(e,-10.6,-8.4,.85),e.limb([4.6,0,-13.2],[4.6,6.4,-13.2],.07,.05,"#e9e4d6"),Oa(e,za),i.add(e.mesh());let s=Up(2.3);s.position.set(4.65,5.65,-13.2),i.add(s);let r=Ua("বাকি চাহিয়া লজ্জা দিবেন না","#e8263c","#ffe066",2.9,.55);r.position.set(-9.77,2.12,-7.62),r.rotation.y=.85,i.add(r),i.add(Ba(t,vc),yc("#ffffff",t))},cox(i,t){let e=new Ge;Ss(e,-13,.1,-13.6,.5,1.15),Ss(e,12.8,.1,-14.4,-.7,1.25,"#2b4a5c","#ffb800"),Ss(e,-19,0,-11,1.2,1.05,"#5b2a2a","#0aa5b5");for(let[u,d,p]of[[-10.8,-3.2,"#e8263c"],[-11.6,1.6,"#0a7fa5"],[10.9,-4.2,"#ff7a00"],[11.8,.6,"#1f9e4b"],[-15.4,-5.6,"#f0287a"],[15.6,-6.2,"#0a7fa5"]])Dp(e,u,d,p);for(let u=0;u<7;u++)mc(e,-17-t()*9,-4+u*2.2,7+t()*2.5,1.6,t()*6),mc(e,17+t()*9,-4+u*2.2,7+t()*2.5,1.6,3+t());for(let u=0;u<26;u++)e.add(bn,["#fff2dd","#f2b8a0","#e9d3b0"][u%3],P((t()-.5)*34,.03,-9-t()*7,0,t()*6,0,.09,.05,.11));e.add(mt.blob(2),"#4f9a63",P(-62,-4,-58,0,.4,0,30,17,16)),e.add(mt.blob(2),"#5fae6d",P(-40,-5,-70,0,1,0,20,12,12)),Oa(e,za),i.add(e.mesh());let n=kp(170,90,"#0d7f9c","#39c4c8","#ffffff");n.position.set(0,.03,-61),i.add(n);let s=new de(new ms(7,40),new Ue({color:"#fff0a8",fog:!1}));s.position.set(15,10.5,-112);let r=Eu("#ff9d4a",74,.75);r.position.copy(s.position),r.position.z-=1,i.add(r,s);let a=new Ge;Ss(a,0,0,0,.3,1.5,"#3a2620");let o=a.mesh(),l=o.clone();i.add(o,l);let c=new Ge;c.add(mt.ball(10,7),"#ff5a36",P(0,.16,0,0,0,0,.24,.13,.17));for(let u of[1,-1]){for(let d=0;d<3;d++)c.limb([u*.18,.15,(d-1)*.1],[u*.36,0,(d-1)*.15],.025,.012,"#e0431f",-1,4);c.add(bn,"#ff7a52",P(u*.28,.24,.17,0,0,0,.085)),c.limb([u*.07,.25,.1],[u*.08,.37,.12],.015,.015,"#ff5a36",-1,4),c.add(bn,"#1a1210",P(u*.08,.39,.12,0,0,0,.035))}let h=c.mesh();i.add(h),i.userData.extra=u=>{o.position.set(-26+Math.sin(u*.05)*9,.05+Math.sin(u)*.12,-46),o.rotation.z=Math.sin(u*.9)*.06,l.position.set(24-Math.sin(u*.04)*11,.05+Math.sin(u+2)*.12,-60);let d=Math.sin(u*.23);h.position.set(d*6.5,Math.abs(Math.sin(u*14))*.03,-7.35)},i.add(Ba(t,["#ffffff","#ff7a00","#0aa5b5","#f0287a","#ffe066","#5b9e47","#3c7dc4"],(u,d)=>d<-10.4),yc("#ffd9c2",t,8,20))},dhaka(i,t){let e=new Ge,n=["#e9a15b","#d9705a","#8fb8a8","#e8cf8a","#b98ac0","#7fb0cf","#d98c9a"];for(let c of[1,-1]){let h=7;for(let u=0;u<6;u++){let d=4.4+t()*1.6,p=6.5+(u*7+(c>0?3:0))%4*1.7;Su(e,c*(13.2+t()*.5),h-d/2,6,p,d-.15,n[(u*2+(c>0?1:4))%7],t),h-=d}}Lp(e,0,-31,1.05);for(let c of[1,-1])Su(e,c*15.5,-31,8,9,6,n[c>0?2:0],t);let s=[["#f0287a","#ffb800","#0a9aa5"],["#1f9e4b","#ff5d8f","#e8263c"],["#2e6fd0","#ffd166","#e8263c"],["#e8263c","#ffe066","#1f9e4b"],["#7b2cbf","#ffb800","#0aa5b5"]];bs(e,-8.6,-12.4,.7,s[0],1.15),bs(e,-5.8,-13.6,.35,s[1],1.15),bs(e,8.4,-12.3,-.6,s[2],1.15),bs(e,5.6,-14,-.25,s[3],1.15),bs(e,9.4,3.6,-2.2,s[4],1.1),bs(e,-9.4,4.6,2.1,s[3],1.1),xc(e,8.9,-8.8,-1.05);let r=[[-9.3,-1],[-9.3,-11],[-9.3,-20],[9.3,-4],[9.3,-14],[9.3,-23]];for(let[c,h]of r)e.limb([c,0,h],[c,6.6,h],.12,.09,"#8d8a86",-1,7),e.add(Er,"#6e6b68",P(c,6.1,h,0,0,0,1.5,.1,.1)),e.add(mt.cyl(1,8),"#55585c",P(c+.3,5.5,h,0,0,0,.22,.6,.22));let a=(c,h,u)=>{let d=c;for(let p=1;p<=8;p++){let g=p/8,y=[c[0]+(h[0]-c[0])*g,c[1]+(h[1]-c[1])*g-Math.sin(g*Math.PI)*u,c[2]+(h[2]-c[2])*g];e.limb(d,y,.018,.018,"#17151a",-1,3),d=y}};for(let c=0;c<26;c++){let h=c%2?0:3,u=(c>>1)%2,d=r[h+u],p=c%5===0?r[(h+3)%6+u]:r[h+u+1];a([d[0]+(t()-.5)*1.2,5.6+t()*.7,d[1]],[p[0]+(t()-.5)*1.2,5.6+t()*.7,p[1]],.4+t()*1.1)}Oa(e,["#ffe066","#ff5d8f","#7af0ff","#b6ff7a"],!0),i.add(e.mesh());for(let[c,h,u,d,p,g,y]of[["ফ্লেক্সিলোড ও বিকাশ","#e2136e","#ffffff",-10.05,3.1,-7,3.4],["নিউ স্টাইল সেলুন","#0a5c8a","#ffe066",-10.05,2.9,-12.4,3.2],["মামা হালিম","#c8102e","#fff4d6",10.05,3,-6.2,2.9],["ঘুড়ি ও নাটাই ঘর","#1f7a3d","#ffe066",10.05,3.2,-12,3.2],["আস্তে চলুন, সামনে খেলা","#ffd000","#1a1a1a",10.05,2.8,1.2,3.6]]){let f=Ua(c,h,u,y,.75);f.position.set(d,p,g),f.rotation.y=d<0?Math.PI/2:-Math.PI/2,i.add(f)}let o=Ua("মামা চা স্টল","#0a7f86","#ffe066",2.6,.5);o.position.set(8.16,2.12,-8.39),o.rotation.y=-1.05,i.add(o);let l=za.map((c,h)=>{let u=new Ge;u.add(mt.cone(4),c,P(0,.45,0,0,0,0,.75,.9,.03)),u.add(mt.cone(4),"#fff4d6",P(0,-.3,0,Math.PI,0,0,.75,.6,.03));for(let p=0;p<5;p++)u.add(Er,c,P(0,-.75-p*.24,0,0,0,p%2?.7:-.7,.2,.05,.02));let d=u.mesh(_u);return d.scale.setScalar(1.5),i.add(d),d});i.userData.extra=c=>l.forEach((h,u)=>{let d=c*(.22+u*.03)+u*1.7;h.position.set((u-2)*9+Math.sin(d)*4,13.5+u%3*2.4+Math.sin(d*1.7)*1.5,-26-u*2),h.rotation.z=Math.sin(d*2.3)*.5}),i.add(Ba(t,vc,(c,h)=>Math.abs(c)>8.2||h<-10.6&&Math.abs(c)>4.4),yc("#ffc9a3",t,6,26))},cha(i,t){let e=new Ge,n=[[-26,-34,24,9],[6,-44,30,12],[34,-36,24,10],[-52,-56,34,17],[30,-74,44,21],[-14,-78,40,19],[66,-58,32,15]];n.forEach(([u,d,p,g],y)=>e.add(mt.ball(26,14),["#4e9a3b","#5aa843","#478f3a"][y%3],P(u,-.6,d,0,0,0,p,g,p*.72)));for(let[u,d,p]of[[-14,-15,1.6],[14.8,-17,1.8],[-18,-4,1.5],[17.5,-3,1.6],[3,-26,1.5]])e.at(P(u,0,d,0,0,0,p),()=>{e.limb([0,0,0],[.2,3.6,0],.13,.09,"#8b7357",-1,6),e.limb([.1,2.4,0],[1,3.6,.1],.06,.04,"#8b7357",-1,5);for(let[g,y,f,m]of[[.2,4,0,1.3],[1.1,3.8,.1,.8],[-.7,3.7,.1,.8]])e.add(mt.blob(1),"#79b84a",P(g,y,f,0,g,0,m,m*.38,m))});xc(e,-10.2,-9.4,.8),gc(e,13.2,-11,-.7,1);for(let[u,d,p]of[[-13,-20.5,"#e8263c"],[-8.6,-21.6,"#ffb800"],[9.4,-22,"#f0287a"],[15,-22.4,"#0aa5b5"],[2,-20.6,"#ff7a00"]])e.at(P(u,.35,d),()=>{e.add(mt.cone(9),p,P(0,.65,0,0,0,0,.42,1.4,.36)),e.add(bn,"#a66f45",P(0,1.45,.03,0,0,0,.19)),e.add(mt.dome(8,5),p,P(0,1.47,-.03,-.3,0,0,.22)),e.add(mt.cyl(1.3,9),"#c9a25a",P(0,1.05,-.36,.2,0,0,.2,.55,.2)),e.add(bn,"#7cc24a",P(0,1.35,-.42,0,0,0,.26,.12,.26))});Oa(e,za),i.add(e.mesh());let s=(u,d)=>{let p=0;for(let[g,y,f,m]of n){let _=((u-g)/f)**2+((d-y)/(f*.72))**2;_<1&&(p=Math.max(p,m*Math.sqrt(1-_)-.6))}return p},r=[];for(let u=0;u<17;u++)for(let d=-30;d<=30;d++){let p=-15.4-u*1.75,g=d*1.28+u%2*.5+Math.sin(u*.8+d*.12)*.7;Math.abs(g)>26+u||p>-20&&(g>9&&g<17||g<-11&&g>-17)||(d+u*3)%13===0||r.push([g,s(g,p),p])}for(let u of[1,-1])for(let d=0;d<11;d++)for(let p=0;p<4;p++)r.push([u*(12.2+p*1.7),0,-12+d*1.7]);let a=new Ge;a.add(mt.dome(7,4),"#ffffff",P(0,0,0,0,0,0,.78,.72,.68));let o=new _i(a.geometry(),Ki,r.length),l=new Wt,c=new Rt;r.forEach(([u,d,p],g)=>{let y=.9+t()*.25;l.makeScale(y,y,y).setPosition(u,d-.05,p),o.setMatrixAt(g,l),o.setColorAt(g,c.set(["#3f9a35","#53ad3c","#6cc048","#348a33"][t()*4|0]))}),i.add(o);let h=Ua("সাত রঙের চা","#7b2cbf","#ffe066",2.6,.52);h.position.set(-9.42,2.12,-8.64),h.rotation.y=.8,i.add(h),i.add(Ba(t,vc,(u,d)=>u<-7&&d<-8),yc("#ffffff",t,9,18))},sundarban(i,t){let e=new Ge;for(let _=0;_<30;_++){let T=_%2?1:-1;bu(e,T*(11.6+t()*12),4-t()*24,1.2+t()*.7,t)}for(let _=0;_<26;_++)bu(e,(t()-.5)*70,-42-t()*12,1.7+t()*.9,t);for(let _=0;_<26;_++){let T=_%2?1:-1;wu(e,T*(9.8+t()*6),3-t()*17,.9+t()*.5,t)}for(let _=0;_<9;_++)wu(e,-20+_*5+t()*2,-13.4-t()*1.5,.75+t()*.3,t);for(let _=0;_<90;_++){let T=(t()-.5)*32,S=-11.5-t()*3.5;e.add(mt.cone(5),"#6a5746",P(T,.16,S,0,0,(t()-.5)*.3,.05,.4,.05))}Ss(e,-7.6,0,-17.4,.25,1.2,"#4a3226"),Ss(e,9.2,0,-19.4,-.3,1.3,"#3a2a30","#ffb800");let n=[[-6.4,-6],[6.4,-6],[-6.4,1.9],[6.4,1.9],[-1.8,-8],[1.8,-8]];for(let[_,T]of n)e.add(mt.cyl(.8,8),"#2b2b30",P(_,2.72,T,0,0,0,.11,.08,.11)),e.add(mt.ball(8,6),"#ffd873",P(_,2.88,T,0,0,0,.12,.15,.12)),e.add(mt.cone(8),"#2b2b30",P(_,3.08,T,0,0,0,.13,.12,.13));Oa(e,za),i.add(e.mesh());let s=n.map(([_,T])=>{let S=Eu("#ffb347",2.6,.8);return S.position.set(_,2.88,T),i.add(S),S}),r=kp(120,34,"#123b52","#2a6d7f","#bfe6e2");r.position.set(0,.02,-31.5),i.add(r);let a=new de(new ms(6,36),new Ue({color:"#fdf3cf",fog:!1}));a.position.set(-20,30,-104);let o=Eu("#9fc4ff",60,.55);o.position.copy(a.position),o.position.z-=1,i.add(o,a);let l=new Ge,c="#f28c28",h="#1c1310";l.add(mt.ball(14,10),c,P(0,0,0,0,0,0,.62,.55,.5)),l.add(mt.ball(10,8),"#fff4e0",P(0,-.2,.32,0,0,0,.32,.23,.26)),l.add(bn,"#d9607a",P(0,-.08,.57,0,0,0,.085,.06,.05));for(let _ of[1,-1]){l.add(mt.ball(8,6),c,P(_*.45,.45,0,0,0,0,.18,.18,.1)),l.add(bn,"#fff4e0",P(_*.45,.45,.07,0,0,0,.1,.1,.05));for(let T=0;T<3;T++)l.add(Er,h,P(_*(.5-T*.02),.12-T*.19,.27-T*.02,0,_*.9,_*.25,.24,.05,.05));l.add(bn,"#fff4e0",P(_*.22,.2,.42,0,0,0,.1,.07,.05))}for(let _=-1;_<=1;_++)l.add(Er,h,P(_*.13,.42,.34,-.7,0,0,.05,.2,.05));let u=l.mesh();u.scale.setScalar(1.25);let d=[1,-1].map(_=>{let T=new de(new Mi(.075,8,6),new Ue({color:"#d8ff5a"}));return T.position.set(_*.21,.11,.47),u.add(T),T});i.add(u);let p=70,g=new Float32Array(p*3),y=Array.from({length:p},()=>[(t()-.5)*30,.6+t()*4,-14+t()*16,t()*6]),f=new Ne;f.setAttribute("position",new Ce(g,3)),ka??=Gp();let m=new aa(f,new dr({map:ka,color:"#e2ff70",size:.42,transparent:!0,blending:_r,depthWrite:!1}));m.frustumCulled=!1,i.add(m),i.userData.extra=_=>{y.forEach(([b,x,w,I],R)=>{let U=Math.sin(_*2+I*3)>-.3?0:-20;g[R*3]=b+Math.sin(_*.5+I)*1.4,g[R*3+1]=x+Math.sin(_*.9+I*2)*.5+U,g[R*3+2]=w+Math.cos(_*.4+I)*1.4}),f.attributes.position.needsUpdate=!0;let T=_*.11%3,S=Math.sin(_*.11%1*Math.PI),E=T<1?-1:T<2?1:.35;u.position.set(E*9.6,-.9+Math.min(1,S*1.7)*2.1,-12.2),u.rotation.set(.12,-E*.55,Math.sin(_*1.5)*.12),d.forEach(b=>{b.scale.y=Math.sin(_*1.9)>.96?.1:1}),s.forEach((b,x)=>{b.material.opacity=.7+Math.sin(_*7+x*2)*.08})},i.add(Ba(t,vc))}},Av={gram:{sky:["#3f9fe0","#9fd8f2","#fdf0c8"],ground:"#86b84a",court:"#cf9d5e",fog:["#dcecc8",40,120],hemi:["#dff2ff","#b99a5a",1.5],sun:["#fff0cf",2.5,[7,13,6]]},cox:{sky:["#4a5fb0","#ff9a76","#ffd79a"],ground:"#ecd0a0",court:"#dcb87e",fog:["#ffc79a",50,150],hemi:["#ffd9c0","#c99a72",1.5],sun:["#ffc98a",2.6,[6,9,-7]]},dhaka:{sky:["#5a4a9e","#f08a6a","#ffd08a"],ground:"#8f7f78",court:"#c4795a",fog:["#f3b48c",34,95],hemi:["#ffdcc4","#8d6a72",1.6],sun:["#ffd6a0",2.3,[-7,12,5]]},cha:{sky:["#58b0dd","#bfe6ea","#f4fbe6"],ground:"#6fae45",court:"#c46d45",fog:["#dff1df",26,105],hemi:["#eefaff","#7fa85a",1.6],sun:["#fff6da",2.3,[6,14,5]]},sundarban:{sky:["#0b1440","#1f3a6e","#3d6b86"],ground:"#55694c",court:"#b98f5c",fog:["#24425c",24,90],hemi:["#a9c4ff","#8a7358",1.75],sun:["#ffdca0",2.1,[-5,13,6]]}};function Hp(i){let t=new Pn,e=yu(i.length*977+i.charCodeAt(0)),n=Av[i];t.add(wv(...n.sky),Tv(n.ground),bv(n.court));let s=new Ge;for(let a of[1,-1])for(let o of[3.1,-3.1])Np(s,a*(ce+1.4),o);t.add(s.mesh()),Ev[i](t,e);let r=[];return t.traverse(a=>{a.userData.tick&&r.push(a.userData.tick),a.isMesh&&a.material?.uniforms?.fogc&&a.material.uniforms.fogc.value.set(n.fog[0])}),t.userData.update=(a,o)=>{for(let l of r)l(a,o);t.userData.extra?.(a)},t.userData.env=n,t}function Vp(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&e!==Ki&&e!==_u&&(e.map&&e.map!==ka&&e.map.dispose(),e.dispose()),t.dispose?.()})}var bt={hips:0,torso:1,head:2,uaL:3,laL:4,uaR:5,laR:6,thL:7,shL:8,thR:9,shR:10,eyes:11,mouth:12,tail:13},Wp=[["hips",-1,0,.62,0],["torso",0,0,.7,0],["head",1,0,1.13,.01],["uaL",1,.215,1.03,0],["laL",3,.3,.82,0],["uaR",1,-.215,1.03,0],["laR",5,-.3,.82,0],["thL",0,.105,.6,0],["shL",7,.12,.33,0],["thR",0,-.105,.6,0],["shR",9,-.12,.33,0],["eyes",2,0,1.4,.25],["mouth",2,0,1.255,.26],["tail",2,0,1.44,-.26]],Rv=["#b0774a","#c28a58","#cf9763","#a06a42","#dcaa78"];var Cv=[{skin:0,hair:"short",face:"mustache",extra:"band",cloth:["#2f6b3c","#f4d35e"]},{skin:1,hair:"spiky",extra:"none",cloth:["#27408b","#e8e2cf"]},{skin:4,hair:"braids",girl:!0,extra:"none",cloth:["#ffb703","#ffb703"]},{skin:2,hair:"grey",face:"beard",extra:"neck",cloth:["#f1ead8","#7a7f8a"]},{skin:1,hair:"bald",face:"mustache",fat:1.3,extra:"neck",cloth:["#6d2e46","#e9c46a"]},{skin:2,hair:"bun",girl:!0,extra:"flower",cloth:["#7b2cbf","#7b2cbf"]},{skin:3,hair:"quiff",extra:"shades",cloth:["#1d1d28","#e63946"]},{skin:3,hair:"curly",extra:"none",cloth:["#d9632a","#fff1d0"]}];function Iv(i,t){let e=Cv[i],n=new Ge,s=Rv[e.skin],[r,a]=e.cloth,o=Ei[t].color,l="#fff4d6",c=e.fat??1,h=e.hair==="grey"?"#d9d6cf":"#1c1412",u=new Rt(s).multiplyScalar(.72),d=mt.ball(14,10),p=mt.ball(8,6);for(let f of[1,-1]){let m=f>0?bt.thL:bt.thR,_=f>0?bt.shL:bt.shR,T=e.girl?r:s;if(n.limb([f*.105,.6,0],[f*.12,.33,0],.1,.078,T,m),n.add(d,T,P(f*.12,.33,0,0,0,0,.078),_),n.limb([f*.12,.33,0],[f*.12,.09,0],e.girl?.088:.074,e.girl?.098:.052,T,_),n.add(d,s,P(f*.125,.052,.05,0,f*.12,0,.072,.052,.125),_),!e.girl){n.limb([f*.1,.64,0],[f*.118,.375,0],.13*Math.sqrt(c),.145,r,m,12);for(let S of[.4,.5])n.add(mt.ring(.09,16),a,P(f*.113,S,0,Math.PI/2,0,0,.142),m)}}n.add(d,r,P(0,.63,0,0,0,0,.215*c,.14,.175*c),bt.hips),e.girl||n.add(d,a,P(.05,.71,.16*c,0,0,0,.05,.04,.035),bt.hips),n.add(d,o,P(0,.8,.01*c,0,0,0,.205*c,.17,.165*(c*1.08)),bt.torso),n.add(d,o,P(0,.96,0,0,0,0,.215,.15,.15),bt.torso),e.girl&&n.limb([0,.52,0],[0,.78,0],.26,.19,o,bt.torso,14),n.add(mt.ring(.16,18),l,P(0,1.075,.005,Math.PI/2,0,0,.1,.09,.1),bt.torso),e.girl?n.add(mt.ring(.08,22),l,P(0,.545,0,Math.PI/2,0,0,.252,.252,.22),bt.torso):n.add(mt.ring(.1,22),l,P(0,.85,.01*c,Math.PI/2,0,0,.196*c,.158*c*1.08,.24),bt.torso),n.limb([0,1.04,0],[0,1.17,.01],.075,.07,s,bt.torso);for(let f of[1,-1]){let m=f>0?bt.uaL:bt.uaR,_=f>0?bt.laL:bt.laR;n.add(d,e.girl?o:s,P(f*.215,1.03,0,0,0,0,.076),m),n.limb([f*.215,1.03,0],[f*.3,.82,0],.066,.056,e.girl?o:s,m),n.add(d,s,P(f*.3,.82,0,0,0,0,.056),_),n.limb([f*.3,.82,0],[f*.34,.6,0],.055,.043,s,_),n.add(d,s,P(f*.348,.555,.008,0,0,0,.06,.068,.05),_),n.add(p,s,P(f*.31,.565,.04,0,0,0,.026,.036,.026),_)}if(!e.girl)n.add(mt.ring(.14,12),"#14100e",P(.27,.9,0,Math.PI/2,.38,0,.066),bt.uaL),n.add(mt.box(),"#d9dde2",P(.33,.9,.02,0,0,.38,.03,.045,.045),bt.uaL);else for(let f of[.63,.655])n.add(mt.ring(.14,12),f>.64?"#ffd166":"#ef476f",P(-.335,f,0,Math.PI/2,0,0,.055),bt.laR);n.add(mt.ball(20,14),s,P(0,1.38,.01,0,0,0,.29,.275,.27),bt.head),n.add(d,s,P(0,1.27,.06,0,0,0,.2,.14,.18),bt.head);for(let f of[1,-1])n.add(p,s,P(f*.285,1.36,0,0,0,0,.045,.07,.05),bt.head);n.add(p,u,P(0,1.335,.285,0,0,0,.042,.036,.036),bt.head);for(let f of[1,-1])n.add(d,"#ffffff",P(f*.105,1.4,.235,0,f*.3,0,.07,.082,.04),bt.eyes),n.add(p,"#17100d",P(f*.1,1.398,.268,0,f*.3,0,.036,.046,.022),bt.eyes),n.add(p,"#ffffff",P(f*.1+.014,1.418,.288,0,0,0,.012),bt.eyes),n.add(p,h,P(f*.108,1.5,.245,.2,f*.35,f*-.22,.072,e.girl?.012:.02,.02),bt.head);if(n.add(p,"#5b1420",P(0,1.245,.247,0,0,0,.06,.026,.024),bt.mouth),e.face==="mustache")for(let f of[1,-1])n.add(p,h,P(f*.055,1.292,.272,0,f*.35,f*-.25,.07,.026,.028),bt.head),n.add(p,h,P(f*.125,1.3,.245,0,f*.6,f*.7,.04,.017,.02),bt.head);if(e.face==="beard"){n.add(d,h,P(0,1.17,.13,.25,0,0,.17,.14,.13),bt.head);for(let f of[1,-1])n.add(p,h,P(f*.06,1.292,.268,0,f*.35,f*-.2,.07,.026,.028),bt.head),n.add(p,h,P(f*.2,1.24,.13,0,0,f*.3,.06,.11,.09),bt.head)}let g=(f=.3,m=1.4,_=-.02)=>n.add(mt.dome(18,8),h,P(0,m,_,-.22,0,0,f,f*.98,f*.97),bt.head),y=(f,m,_,T,S=0,E=0)=>n.add(p,h,P(f,m,_,S,0,E,T,T*.8,T),bt.head);switch(e.hair){case"short":case"grey":g(),n.add(d,h,P(0,1.4,-.1,0,0,0,.285,.23,.2),bt.head);break;case"spiky":g();for(let f=0;f<9;f++){let m=f*.7;n.add(mt.cone(6),h,P(Math.sin(m)*.15,1.66-f%3*.03,Math.cos(m)*.12-.02,Math.cos(m)*.7,0,-Math.sin(m)*.7,.075,.2,.075),bt.head)}break;case"curly":g(.29);for(let f=0;f<22;f++){let m=f*2.4,_=.1+f/22*.9,T=Math.sqrt(1-_*_*.8);y(Math.sin(m)*.27*T,1.43+_*.27,Math.cos(m)*.25*T-.05,.1)}break;case"quiff":g(),n.add(d,h,P(0,1.68,.12,-.5,0,0,.17,.1,.15),bt.head),n.add(d,h,P(0,1.4,-.1,0,0,0,.285,.22,.2),bt.head);break;case"bald":for(let f of[1,-1])n.add(d,h,P(f*.2,1.38,-.1,0,0,0,.1,.11,.17),bt.head);n.add(d,h,P(0,1.36,-.17,0,0,0,.22,.12,.11),bt.head);break;case"braids":g(.305),n.add(d,h,P(0,1.4,-.1,0,0,0,.29,.24,.2),bt.head);for(let f of[1,-1]){for(let m=0;m<4;m++)n.add(p,h,P(f*(.26+m*.03),1.3-m*.09,-.1,0,0,0,.062-m*.006),bt.tail);n.add(p,"#ff2e63",P(f*.35,.97,-.1,0,0,0,.055,.035,.055),bt.tail)}break;case"bun":g(.305),n.add(d,h,P(0,1.4,-.1,0,0,0,.29,.24,.2),bt.head),n.add(d,h,P(0,1.6,-.24,0,0,0,.13),bt.tail);break;default:}if(e.extra==="band"&&(n.add(mt.ring(.13,22),"#d7263d",P(0,1.5,-.01,Math.PI/2-.16,0,0,.285,.275,.33),bt.head),n.add(mt.ring(.05,22),"#fff4d6",P(0,1.5,-.005,Math.PI/2-.16,0,0,.315,.302,.33),bt.head),n.add(mt.box(),"#d7263d",P(.05,1.36,-.31,.25,0,.2,.07,.22,.02),bt.tail),n.add(mt.box(),"#fff4d6",P(-.05,1.37,-.31,.25,0,-.25,.06,.2,.02),bt.tail)),e.extra==="neck"){n.add(mt.ring(.24,16),"#d7263d",P(0,1.1,0,Math.PI/2,0,0,.135,.125,.16),bt.torso);for(let f of[1,-1]){let m=.13+(c-1)*.16;n.add(mt.box(),"#d7263d",P(f*.095,.95,m+.015,-.16,0,0,.075,.26,.03),bt.torso),n.add(mt.box(),"#fff4d6",P(f*.095,.86,m+.036,-.16,0,0,.078,.03,.03),bt.torso)}}if(e.extra==="shades"){for(let f of[1,-1])n.add(d,"#0c0c12",P(f*.108,1.405,.262,0,f*.3,0,.088,.068,.034),bt.head);n.add(mt.box(),"#f4b400",P(0,1.42,.29,0,0,0,.07,.016,.016),bt.head)}if(e.extra==="flower"){for(let f=0;f<5;f++){let m=f*1.257;n.add(p,"#ff4d6d",P(.2+Math.cos(m)*.045,1.56+Math.sin(m)*.045,-.06,0,0,0,.036),bt.head)}n.add(p,"#ffd166",P(.215,1.565,-.03,0,0,0,.026),bt.head)}return n.geometry()}var Au=new Map,Xp=(i,t)=>{let e=i*2+t;return Au.has(e)||Au.set(e,Iv(i,t)),Au.get(e)},Yp=new Ue({color:"#2a0f1f",side:Be});Yp.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.017;")};var Ar=(i,t,e)=>i+(t-i)*e,{sin:he,cos:qp,abs:Mc,max:Rr,min:Sc,PI:Ru}=Math,Ga=class{constructor(t,e,{outline:n=!0,shadow:s=!0}={}){this.root=new Pn,this.team=e,this.bones=[],this.rest=[];for(let[r,a,o,l,c]of Wp){let h=new hr;h.name=r;let u=a<0?[0,0,0]:Wp[a].slice(2);h.position.set(o-u[0],l-u[1],c-u[2]),this.rest.push(h.position.clone()),a>=0&&this.bones[a].add(h),this.bones.push(h)}this.root.add(this.bones[0]),this.root.updateMatrixWorld(!0),this.skeleton=new ra(this.bones),this.body=new cr(Xp(t,e),Ki),this.ink=new cr(this.body.geometry,Yp);for(let r of[this.body,this.ink])r.bind(this.skeleton,new Wt),r.frustumCulled=!1,this.root.add(r);this.body.castShadow=s,this.ink.visible=n,this.look=t,this.cur=new Float32Array(32),this.phase=Math.random()*9,this.blink=1+Math.random()*3,this.tailV=0,this.tailA=0,this.cheerT=0,this.stT=0,this.st=-1,this.face=0,this.mood="",this.squash=0,this.time=Math.random()*10}setLook(t){this.look=t,this.body.geometry=this.ink.geometry=Xp(t,this.team)}dispose(){this.skeleton.dispose()}update(t,e){this.time+=t,e.st!==this.st&&(this.st=e.st,this.stT=0,(e.st===et.dodge||e.st===et.dive)&&(this.side=Math.random()<.5?-1:1)),this.stT+=t,this.cheerT=Rr(0,this.cheerT-t);let n=this.time,s=this.stT,r=e.speed;this.phase+=t*(4+r*2.7);let a=this.phase,o=0,l=0,c=0,h=0,u=0,d=0,p=0,g=0,y=0,f=.12,m=-.15,_=0,T=-.12,S=-.15,E=0,b=0,x=0,w=0,I=0,R=0,U=15,B=.4,D=gt=>{o=-.1*gt+he(n*6+this.phase*0)*.018,h=.34*gt,E=-.62*gt,w=-.62*gt,b=.26*gt,I=-.26*gt,x=.95*gt,R=.95*gt,p=-.24*gt},k=gt=>{let Y=he(a),ft=qp(a);E=Ar(E,-.25-Y*.95,gt),w=Ar(w,-.25+Y*.95,gt),b*=1-gt,I*=1-gt,x=Ar(x,.35+Rr(0,ft)*1.15,gt),R=Ar(R,.35+Rr(0,-ft)*1.15,gt),o=Ar(o,Mc(ft)*.075-.03,gt),h=Ar(h,.28,gt),u+=Y*.16*gt};switch(e.st){case et.free:{let gt=Sc(1,r/1.6);if(e.mood==="win"){let Y=Mc(he(n*6.5+this.phase*0));o=Y*.3,y=_=-2.9,f=.35,T=-.35,E=w=-.35*(1-Y),x=R=.7*(1-Y),p=-.25,B=1.9,d=he(n*6.5)*.12}else e.mood==="lose"?(h=.42,p=.5,y=_=-.15,B=.2,o=-.03):e.waiting?(o=he(n*2.4)*.012,y=-.5,_=-.5,m=S=-1.25,f=.4,T=-.4,p=.02,k(gt*.9),gt>.3&&(y=he(a)*.7,_=-he(a)*.7)):e.raider?(D(1),y=-1+he(n*4.2)*.45,_=-1-he(n*4.2)*.45,f=.62,T=-.62,m=S=-.35,u=he(n*4.2)*.28,k(gt*.85)):(D(1.05),y=-.95+he(n*3+this.side)*.12,_=-.95-he(n*3)*.12,f=.85,T=-.85,m=S=-.45,k(gt*.8));break}case et.lunge:U=34,o=-.16,h=.72,u=.5,_=-1.95,T=-.05,S=0,y=.75,f=.5,m=-.3,w=-1.2,R=.75,E=.85,x=.25,p=-.5,B=1.7;break;case et.dodge:{U=30;let gt=he(Sc(1,s/.3)*Ru);o=gt*.55,c=this.side*gt*.42,E=w=-1.35*gt,x=R=1.7*gt,f=1.7,T=-1.7,y=_=-.3,h=.2,B=1.4;break}case et.dive:s<.12?(U=30,D(1.6),y=_=.7):(U=32,l=1.12,o=-.12+he(Sc(1,(s-.12)/.28)*Ru)*.12,y=_=-2.75,f=.3,T=-.3,m=S=0,E=.15,w=.3,x=.25,R=.5,p=-.7,B=1.8);break;case et.hold:U=22,o=-.2+he(n*17)*.012,h=.62,y=_=-1.45,f=-.28,T=.28,m=S=-.75,E=-.95+he(n*9)*.12,w=.35,x=1.15,R=.35,p=-.2,B=.9,d=he(n*13)*.05;break;case et.held:U=26,o=-.06+Mc(he(n*11))*.05,h=.4+he(n*9)*.16,d=he(n*12)*.22,u=he(n*8)*.35,y=-2.1+he(n*13)*.6,_=-2.1-he(n*12)*.6,f=.6,T=-.6,E=-.4-he(n*14)*.6,w=-.4+he(n*14)*.6,x=R=.8,p=-.3,g=he(n*10)*.35,B=2;break;case et.stun:U=20,l=1.42,o=-.5,y=_=-2.4,f=.85,T=-.85,E=.05,w=.12,b=.2,I=-.2,x=.2+Rr(0,he(n*11))*.6,R=.3,p=-.5,B=1.3;break;case et.out:r>.5?(h=.4,p=.55,y=_=-.1,k(.55),h=.38):(o=-.17,h=.2,E=w=-1.5,b=.16,I=-.16,x=R=1.5,y=_=-.7,m=S=-.4,p=.12+he(n*1.4)*.05);break;default:}if(this.cheerT>0&&(e.st===et.free||e.st===et.out)){let gt=he(this.cheerT/.42*Ru);y=_=-2.7,f=.35,T=-.35,m=S=-.2,o+=gt*.16,B=2.2,p=-.3,U=24}e.chant&&(B=.7+Mc(he(n*15))*1.5);let q=[o,l,c,h,u,d,p,g,y,f,m,_,T,S,E,b,x,w,I,R,B],K=1-Math.exp(-U*t),z=this.cur;for(let gt=0;gt<q.length;gt++)z[gt]+=(q[gt]-z[gt])*K;let Q=this.bones,X=(gt,Y,ft,Et)=>Q[gt].rotation.set(Y,ft,Et);Q[0].position.y=this.rest[0].y+z[0],X(bt.hips,z[1],0,z[2]),X(bt.torso,z[3],z[4],z[5]),X(bt.head,z[6],z[7]-z[4]*.6,-z[5]*.5),X(bt.uaL,z[8],0,z[9]),X(bt.laL,z[10],0,0),X(bt.uaR,z[11],0,z[12]),X(bt.laR,z[13],0,0),X(bt.thL,z[14],0,z[15]),X(bt.shL,z[16],0,0),X(bt.thR,z[17],0,z[18]),X(bt.shR,z[19],0,0),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),Q[bt.eyes].scale.y=e.st===et.stun||this.blink<0?.12:e.st===et.held||e.st===et.lunge?1.15:1,Q[bt.mouth].scale.set(.8+z[20]*.16,Rr(.35,z[20]),1);let tt=r*.16+z[0]*1.2;this.tailV+=((tt-this.tailA)*90-this.tailV*9)*t,this.tailA+=this.tailV*t,Q[bt.tail].rotation.x=Rr(-.7,Sc(1.2,this.tailA)),this.squash*=Math.exp(-9*t);let xt=this.squash;this.root.scale.set(1+xt*.25,1-xt*.3,1+xt*.25);let wt=e.f-this.face;wt=Math.atan2(he(wt),qp(wt)),this.face+=wt*(1-Math.exp(-16*t)),this.root.position.set(e.x,0,e.z),this.root.rotation.y=this.face}cheer(){this.cheerT=.42}bump(t=1){this.squash=t}};var $p={lang:["bn","en"],voice:["on","off"],music:["on","off"],buzz:["on","off"],shake:["on","off"],hand:["right","left"],size:["medium","small","large"],gfx:["auto","low"],place:["any","0","1","2","3","4"]},Cu={};for(let[i,t]of Object.entries($p)){let e;try{e=localStorage.getItem("hdd."+i)}catch{}Cu[i]=t.includes(e)?e:t[0]}var Ee=i=>Cu[i];function Zp(i,t){if($p[i].includes(t)){Cu[i]=t;try{localStorage.setItem("hdd."+i,t)}catch{}}}var{sin:wn,cos:Ai,min:Ts,max:ts,PI:ws,tan:Pv,atan:lw}=Math,Ri=new O,Iu=new Wt,Lv=new Ye,Jp=new en,Dv=new O,Kp=new Rt,Ha=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function Pu(i,t,e,n=1){let s=new de(new ua(i,t,48,1).rotateX(-ws/2),new Ue({color:e,transparent:!0,opacity:n,depthWrite:!1,fog:!1}));return s.position.y=.03,s.renderOrder=3,s.visible=!1,s}var bc=class{constructor(t,e,n){this.mesh=new _i(e,n,t),this.mesh.frustumCulled=!1,this.n=t,this.i=0,this.p=Array.from({length:t},()=>({life:0}));for(let s=0;s<t;s++)this.mesh.setMatrixAt(s,Iu.makeScale(0,0,0)),this.mesh.setColorAt(s,Kp.set("#fff"))}add(t){let e=this.i++%this.n;this.p[e]={max:t.life,spin:Math.random()*6,rx:Math.random()*6,drag:3,g:0,vx:0,vy:0,vz:0,...t},this.mesh.setColorAt(e,Kp.set(t.color)),this.mesh.instanceColor.needsUpdate=!0}update(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.life<=0)continue;n.life-=t;let s=Math.exp(-n.drag*t);n.vx*=s,n.vz*=s,n.vy=n.vy*s-n.g*t,n.x+=n.vx*t,n.y=ts(.03,n.y+n.vy*t),n.z+=n.vz*t;let r=ts(0,n.life/n.max),a=n.flat?n.size*Ts(1,r*4):n.size*wn(Ts(1,(1-r)*1.4+.25)*ws*.5)*Ts(1,r*2.2);n.rx+=n.spin*t,Jp.set(n.rx,n.rx*1.3,n.rx*.7),Iu.compose(Dv.set(n.x,n.y,n.z),Lv.setFromEuler(Jp),Ri.set(a,n.flat?a*.6:a,n.flat?a*.08:a)),this.mesh.setMatrixAt(e,Iu)}this.mesh.instanceMatrix.needsUpdate=!0}},wc=class{constructor(t){this.canvas=t,this.renderer=new Pa({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.quality=2,this.slow=0,this.fps=60,this.scene=new nr,this.camera=new tn(48,1,.3,300),this.hemi=new fr,this.sun=new pr;let e=this.sun.shadow.camera;e.left=-9,e.right=9,e.top=10,e.bottom=-10,e.near=1,e.far=40,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.02,this.sun.castShadow=!0,this.scene.add(this.hemi,this.sun,this.sun.target),this.chars=[],this.flip=1,this.time=0,this.heat=.2,this.shake=0,this.mode="home",this.look=new O(0,.6,0),this.eye=new O(0,6,14),this.zoom=1,this.focusX=0,this.focusZ=0,this.meRing=Pu(.43,.53,"#ffe600",.95),this.raidRing=Pu(.6,.72,"#ffffff",.95),this.home=new de(new cn(ce*2,.5).rotateX(-ws/2),new Ue({color:"#ffe600",transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.home.position.y=.022,this.home.renderOrder=2,this.marks=Array.from({length:8},()=>Pu(.36,.5,"#ff2e4d",.9)),this.teamRings=Array.from({length:8},()=>Pu(.5,.58,"#ff2e4d",.85)),this.arrow=new de(mt.cone(4),new Ue({color:"#ffe600",fog:!1})),this.arrow.scale.set(.15,.24,.15),this.arrow.rotation.x=ws,this.arrow.visible=!1,this.dust=new bc(90,mt.blob(0),new Ue({transparent:!0,opacity:.6,depthWrite:!1})),this.paper=new bc(150,mt.box(),new Ue),this.scene.add(this.meRing,this.raidRing,this.home,this.arrow,...this.marks,...this.teamRings,this.dust.mesh,this.paper.mesh),this.resize(),addEventListener("resize",()=>this.resize())}resize(){let t=innerWidth,e=innerHeight;this.renderer.setPixelRatio(Ts(devicePixelRatio||1,[1,1.35,2][this.quality])),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.tall=t/e<.85,this.camera.updateProjectionMatrix()}setScene(t){if(this.sceneId===t)return;this.place&&(this.scene.remove(this.place),Vp(this.place)),this.sceneId=t,this.place=Hp(Nn[t].id),this.scene.add(this.place);let e=this.place.userData.env;this.scene.fog=new na(...e.fog),this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.hemi[2],this.sun.color.set(e.sun[0]),this.sun.intensity=e.sun[1],this.sun.position.set(...e.sun[2]),this.dustColor="#"+new Rt(e.court).lerp(new Rt("#fff1d8"),.62).getHexString()}setPlayers(t,e){for(let n of this.chars)this.scene.remove(n.root),n.dispose();this.you=e,this.flip=e%2?-1:1,this.chars=t.map((n,s)=>{let r=new Ga(n.look,s%2,{outline:this.quality>0});return this.scene.add(r.root),r});for(let n of this.marks)n.visible=!1;for(let n of this.teamRings)n.visible=!1}frame(t,e){this.time+=t,this.adapt(t);let n=this.flip;if(e){let s=e.raider>=0?e.players[e.raider]:null,r=e.phase==="raid"||e.phase==="ready";e.players.forEach((c,h)=>{let u=this.chars[h];if(!u)return;let d=c.x*n,p=c.z*n,g=e.phase==="result"&&e.last,y="";g&&c.alive&&(y=e.last.team===c.team?"win":e.last.team>=0?"lose":""),e.phase==="end"&&(y=e.winner<0?"":e.winner===c.team?"win":"lose");let f=r&&h===e.raider,m=u.st;u.update(t,{x:d,z:p,f:n<0?c.f+ws:c.f,st:c.st,speed:c.speed,raider:f,waiting:e.phase==="intro"||!!s&&c.team===s.team&&!f,mood:y,chant:f&&e.phase==="raid"}),c.st!==m&&this.puff(c,d,p);let _=this.marks[h];_.visible=!!c.touched&&r&&c.alive,_.visible&&(_.position.set(d,.03,p),_.scale.setScalar(1+wn(this.time*9)*.12));let tr=this.teamRings[h];tr.visible=!e.demo&&c.alive&&c.team===(e.you%2),tr.visible&&tr.position.set(d,.026,p),c.speed>3.6&&c.st!==et.out&&Math.random()<t*9&&this.dustAt(d,p,1,.5)});let a=e.players[e.you];if(this.meRing.visible=!!a&&!e.demo,this.arrow.visible=!!a&&!e.demo&&e.phase!=="end",a&&(this.meRing.position.set(a.x*n,.032,a.z*n),this.arrow.position.set(a.x*n,2.05+wn(this.time*5)*.07,a.z*n),this.arrow.rotation.y=this.time*2,this.arrow.visible&&=a.alive),this.raidRing.visible=!!s&&r&&!e.demo,s){this.raidRing.position.set(s.x*n,.034,s.z*n);let c=ts(0,Ts(1,e.breath));this.raidRing.geometry.setDrawRange(0,Math.round(48*c)*6),this.raidRing.material.color.set(c<.25?"#ff2e4d":Ei[s.team].color)}let o=r&&s&&e.players.some(c=>c.touched)&&!e.demo;this.home.material.opacity=Ha(this.home.material.opacity,o?.35+wn(this.time*8)*.25:0,10,t);let l=!r||e.phase==="ready"?e.phase==="result"?1:.15:s?.st===et.held?1:o?.75:.3;this.heat=Ha(this.heat,l,3,t),this.aim(t,e,s,a)}this.place?.userData.update(this.time,this.heat),this.dust.update(t),this.paper.update(t),this.shake*=Math.exp(-7*t),this.camera.position.copy(this.eye),this.camera.lookAt(this.look),this.shake>.005&&Ee("shake")==="on"&&(this.camera.position.x+=wn(this.time*71)*this.shake*.12,this.camera.position.y+=Ai(this.time*63)*this.shake*.12),this.renderer.render(this.scene,this.camera)}aim(t,e,n,s){let r=this.camera,a=this.time;if(e.demo){let E=wn(a*.12)*.42,b=this.tall?17:13.5;this.eye.set(wn(E)*b,this.tall?5.4:4.1,Ai(E)*b),this.look.set(0,this.tall?3.2:2.3,-2),this.fov(this.tall?58:46);return}if(e.phase==="intro"&&e.pt>.9){let E=1-(e.pt-.9)/2.5,b=E*E*(3-2*E),x=-.75+b*.75,w=19-b*3;this.eye.set(wn(x)*w,2.6+b*5.5,Ai(x)*w),this.look.set(0,2.2-b*1.4,-4+b*3),this.fov(this.tall?62:50),this.zoom=1.12;return}if(e.phase==="end"){let E=a*.35,b=this.tall?13:10;this.eye.lerp(Ri.set(wn(E)*b,4.2,Ai(E)*b),1-Math.exp(-2*t)),this.look.lerp(Ri.set(0,1,0),1-Math.exp(-3*t));return}let o=this.flip,l=n?n.x*o:0,c=n?n.z*o:0,h=s?s.x*o:0,u=s?s.z*o:0,d=n?.st===et.held&&e.phase==="raid";this.focusZ=Ha(this.focusZ,(c*.6+u*.4)*.35,3,t);let p=(this.tall?44:31)*(ws/180),g=this.tall?52:44,y=this.tall?7.9:11.6,f=Pv(g*ws/360)*r.aspect;this.zoom=Ha(this.zoom,d?Ts(1,ts(.8,(Math.abs(l-h)+2.6)/y)):1,3.5,t),this.fov(g);let m=ts(y/(2*f),this.tall?13:14.5)*this.zoom,_=(l*.55+h*.45)*(this.tall?.55:.4);if(s?.alive){let E=ts(.5,(m-(u-this.focusZ)*Ai(p))*f-.95);_=ts(h-E,Ts(h+E,_))}this.focusX=Ha(this.focusX,_,4,t);let T=this.focusX,S=this.focusZ+(this.tall?1.7:.6);this.look.lerp(Ri.set(T,.5,S),1-Math.exp(-6*t)),this.eye.lerp(Ri.set(T*.8,.5+wn(p)*m,S+Ai(p)*m),1-Math.exp(-5*t))}fov(t){Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}headAt(t,e){let n=this.chars[t];if(!n)return null;let s=n.st===et.stun?.7:1.92;return Ri.set(n.root.position.x,s+n.cur[0],n.root.position.z).project(this.camera),e.x=(Ri.x*.5+.5)*innerWidth,e.y=(-Ri.y*.5+.5)*innerHeight,e.off=Ri.z>1,e}dustAt(t,e,n=6,s=1){for(let r=0;r<n;r++){let a=Math.random()*6.3,o=Math.random()*2.2*s;this.dust.add({x:t+Ai(a)*.15,y:.12,z:e+wn(a)*.15,vx:Ai(a)*o,vz:wn(a)*o,vy:.5+Math.random()*.9*s,life:.45+Math.random()*.35,size:.1+Math.random()*.14*s,color:this.dustColor,spin:2})}}puff(t,e,n){t.st===et.stun?(this.dustAt(e,n,12,1.2),this.shake=ts(this.shake,.5)):t.st===et.lunge||t.st===et.dive?this.dustAt(e,n,5):t.st===et.dodge&&this.dustAt(e,n,4)}burst(t,e="#ffe600"){let n=this.chars[t];if(!n)return;let{x:s,z:r}=n.root.position;for(let a=0;a<14;a++){let o=Math.random()*6.3,l=2+Math.random()*3;this.paper.add({x:s,y:1,z:r,vx:Ai(o)*l,vz:wn(o)*l,vy:1+Math.random()*3,g:6,drag:2.5,life:.6,size:.12,color:e,spin:9})}n.bump(1)}confetti(t=90){let e=["#e8263c","#ffb800","#0aa5b5","#1f9e4b","#f0287a","#fff4d6"];for(let n=0;n<t;n++)this.paper.add({x:(Math.random()-.5)*11,y:6+Math.random()*4,z:(Math.random()-.5)*11,vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:-.5,g:1.4,drag:1,life:3+Math.random()*2,size:.17,flat:!0,spin:3+Math.random()*5,color:e[n%6]})}setQuality(t){this.quality=t,this.slow=0,this.fps=50,this.resize();let e=t>0;if(this.renderer.shadowMap.enabled!==e){this.renderer.shadowMap.enabled=this.sun.castShadow=e,this.scene.traverse(n=>{n.material&&(n.material.needsUpdate=!0)});for(let n of this.chars)n.ink.visible=e}}adapt(t){t<=0||t>.2||document.hidden||(this.fps+=(1/t-this.fps)*.03,this.slow=this.fps<(this.quality>1?50:36)?this.slow+t:0,this.slow>2&&this.quality>0&&this.setQuality(this.quality-1))}},Un,Lu=new Map;function Ci(i,t,e=!1){let n=`${i},${t},${e}`;if(Lu.has(n))return Lu.get(n);if(!Un){let o=new Pa({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});o.setSize(256,256,!1);let l=new nr,c=new pr("#fff4e0",2.6);c.position.set(2,3,4),l.add(new fr("#ffffff","#c9a27a",1.6),c),Un={r:o,s:l,c:new tn(24,1,.1,20)}}let s=new Ga(i,t,{shadow:!1});Un.s.add(s.root);let r=e?{mood:"win"}:{waiting:!0};for(let o=0;o<40;o++)s.update(.033,{x:0,z:0,f:e?0:.28,st:et.free,speed:0,...r});s.bones[11].scale.y=1,e?(Un.c.position.set(0,1.15,5.9),Un.c.lookAt(0,1.12,0)):(Un.c.position.set(0,1.42,2.75),Un.c.lookAt(0,1.27,0)),Un.r.render(Un.s,Un.c);let a=Un.r.domElement.toDataURL("image/png");return Un.s.remove(s.root),s.dispose(),Lu.set(n,a),a}var Tc={t:.24,v:6,reach:.95,cd:.62},Du={t:.3,v:6.6,cd:1.25},Ii={t:.4,wind:.12,v:6.2,reach:.62,cd:1.2,stun:.85},Nv=.5,Uv=9,Va={start:.24,join:.16,rate:[0,.04,.34,.5,.62],raider:.056,holder:.018,time:[0,1e9,2.5,2.5,2.5],alone:{start:.4,raider:.038,holder:.026,drag:1,time:4}},Fv=[0,1.55,.55,.4,.3],Ov=.38,Bv=7,Cr=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function zv(){return{pts:0,touches:0,tackles:0,escapes:0,dodges:0,outs:0,raids:0,best:0,dist:0,still:0,active:0,afk:0,emojis:0,cheers:0,clutch:0}}var Wa=class{constructor(t,e={}){if(t.length!==Op)throw new Error("need 8 players");this.rng=e.rng??Math.random,this.scene=e.scene??0,this.players=t.map((n,s)=>({i:s,team:zp(s),name:n.name,look:n.look,bot:n.bot,x:0,z:0,vx:0,vz:0,f:0,st:et.free,t:0,dx:0,dz:0,cdA:0,cdD:0,inv:0,alive:!0,outAt:0,raidAt:0,touched:!1,hx:0,hz:0,dodged:!1,in:{x:0,z:0},qa:0,qd:0,mash:0,cheerT:0,lastInput:0,auto:!1,stats:zv()})),this.score=[0,0],this.empties=[0,0],this.raidNo=0,this.raider=-1,this.breath=ji,this.grip=0,this.doOrDie=!1,this.entered=!1,this.raidT=0,this.outSeq=0,this.phase="intro",this.pt=Fa.intro,this.time=0,this.tick=0,this.events=[],this.winner=-1,this.last=null,this.line("spawn")}move(t,e,n){let s=this.players[t],r=Math.hypot(e,n);Number.isFinite(r)&&(s.in.x=r>1?e/r:e,s.in.z=r>1?n/r:n)}attack(t){let e=this.players[t];e.qa<3&&e.qa++}defend(t){let e=this.players[t];e.qd<3&&e.qd++}human(t){let e=this.players[t];e.lastInput=this.time,e.auto=!1}emoji(t,e){let n=this.players[t];n.stats.emojis++,this.emit({k:"emoji",i:t,e})}emit(t){this.events.push(t)}drain(){let t=this.events;return this.events=[],t}get atk(){return this.raider<0?0:this.players[this.raider].team}get def(){return 1-this.atk}alive(t){return this.players.filter(e=>e.team===t&&e.alive)}holders(){return this.players.filter(t=>t.st===et.hold)}depth(t){return-pn(t.team)*t.z}line(){for(let t of[0,1]){let e=pn(t),n=this.players.filter(r=>r.team===t&&r.alive&&r.i!==this.raider),s=this.raider>=0&&t===this.def;n.forEach((r,a)=>{let o=n.length===1?0:a/(n.length-1)*2-1;r.hx=o*(s?2.7:2.9),r.hz=e*(s?4.9-Math.abs(o)*.9:3.6+a%2*.8)}),this.players.filter(r=>r.team===t&&!r.alive).sort((r,a)=>r.outAt-a.outAt).forEach((r,a)=>{r.hx=ce+1.15,r.hz=e*(1.5+a*1.05)})}if(this.raider>=0&&this.players[this.raider].alive){let t=this.players[this.raider];t.hx=0,t.hz=pn(t.team)*.9}if(this.time===0)for(let t of this.players)t.x=t.hx,t.z=t.hz,t.f=Math.atan2(0,-pn(t.team))}order(t){let e=this.players.filter(r=>r.team===t),n=e.filter(r=>r.alive).sort((r,a)=>r.raidAt-a.raidAt||r.bot-a.bot||r.i-a.i),s=e.filter(r=>!r.alive).sort((r,a)=>r.outAt-a.outAt);return[...n,...s].map(r=>r.i)}lone(){return this.alive(this.def).length===1}limit(){return this.lone()?Va.alone.time:Va.time[Math.min(4,this.holders().length)]}startRaid(){this.raidNo++;let t=(this.raidNo-1)%2;this.raider=this.order(t)[0],this.players[this.raider].stats.raids++,this.players[this.raider].raidAt=this.raidNo,this.doOrDie=this.empties[t]>=2,this.breath=ji,this.grip=0,this.entered=!1,this.raidT=0;for(let e of this.players)e.touched=!1,e.qa=e.qd=0,e.cdA=e.cdD=0,e.inv=0,e.st=e.alive?et.free:et.out,e.t=0,e.auto||(e.lastInput=Math.max(e.lastInput,this.time));this.line(),this.phase="ready",this.pt=Fa.ready,this.emit({k:"raid",i:this.raider,n:this.raidNo,dd:this.doOrDie})}step(){if(this.tick++,this.time+=Zt,this.pt-=Zt,this.phase==="raid")this.stepRaid();else if(this.phase!=="end"){for(let t of this.players)this.glide(t);this.pt<=0&&(this.phase==="intro"?this.startRaid():this.phase==="ready"?(this.phase="raid",this.pt=0,this.emit({k:"go"})):this.phase==="result"&&this.next())}}next(){let t=this.raidNo-Qi,e=this.score[0]===this.score[1],n=this.raidNo%2===0;if(t>=0&&n&&(!e||t>=Fp)){this.phase="end",this.winner=e?-1:this.score[0]>this.score[1]?0:1,this.emit({k:"end",w:this.winner});return}t===0&&this.emit({k:"golden"}),this.startRaid()}glide(t){if(t.qa=t.qd=0,this.phase==="result"&&this.pt>Fa.result-1.1){t.vx*=.8,t.vz*=.8;return}this.phase==="result"&&t.st!==et.out&&(t.st=t.alive?et.free:et.out);let e=t.hx-t.x,n=t.hz-t.z,s=Math.hypot(e,n),r=Math.min(5.4,s*6);s>.04?(t.vx=e/s*r,t.vz=n/s*r,t.x+=t.vx*Zt,t.z+=t.vz*Zt):t.vx=t.vz=0,r>1?t.f=Math.atan2(t.vx,t.vz):t.f=t.alive?Math.atan2(0,-pn(t.team)):-Math.PI/2}stepRaid(){this.raidT+=Zt;let t=this.players[this.raider];this.breath-=Zt;for(let s of this.players){if(this.stepPlayer(s,t),!s.alive||s!==t&&s.team===t.team)continue;s.stats.active+=Zt;let r=Math.hypot(s.vx,s.vz);s.stats.dist+=r*Zt,r<.35&&s.st===et.free&&(s.stats.still+=Zt),!s.bot&&this.time-s.lastInput>Bv&&(s.auto=!0,s.stats.afk+=Zt)}if(this.contacts(t),this.phase!=="raid")return;let e=this.depth(t),n=this.holders();if(n.length){if(this.grip+=Va.rate[Math.min(4,n.length)]*Zt,e<Ov&&this.entered)return this.success(!0);if(this.grip>=1||(this.holdT+=Zt/this.limit())>=1)return this.caught("tackle");this.grip<=0&&this.breakFree(t,n)}else if(this.entered&&e<0)return this.success(!1);e>.6&&(this.entered=!0),this.breath<=0&&(this.breath=0,this.caught(n.length?"tackle":"breath"))}stepPlayer(t,e){t.cdA=Math.max(0,t.cdA-Zt),t.cdD=Math.max(0,t.cdD-Zt),t.inv=Math.max(0,t.inv-Zt),t.mash=Math.max(0,t.mash-Zt*Uv);let n=t===e,s=t.team;if(t.st===et.out||!t.alive){this.cheer(t,e),this.sit(t);return}if(!n&&s===e.team){this.cheer(t,e),this.walk(t,Ti.idle);let r=pn(s);t.z=r*mn(r*t.z,.45,be);return}switch(t.st){case et.free:{let r=n?this.breath<3?Ti.tired:Ti.raider:Ti.defender;this.walk(t,r),t.qa>0?(t.qa=0,t.cdA<=0&&this.strike(t,e,n)):t.qd>0&&(t.qd=0,t.cdD<=0&&this.hop(t,e,n));break}case et.lunge:case et.dodge:case et.dive:{t.t-=Zt;let r=t.st===et.lunge?Tc.v:t.st===et.dodge?Du.v:t.t>Ii.t-Ii.wind?.8:Ii.v;t.vx=t.dx*r,t.vz=t.dz*r,t.x+=t.vx*Zt,t.z+=t.vz*Zt,t.t<=0&&(t.st===et.dive?(t.st=et.stun,t.t=Ii.stun,t.dodged&&(e.stats.dodges++,t.dodged=!1),this.emit({k:"miss",i:t.i})):t.st=et.free);break}case et.stun:t.t-=Zt,t.vx*=.82,t.vz*=.82,t.x+=t.vx*Zt,t.z+=t.vz*Zt,t.qa=t.qd=0,t.t<=0&&(t.st=et.free);break;case et.held:{let r=Math.min(4,Math.max(1,this.holders().length)),a=this.lone()?Va.alone.drag:Fv[r];for(t.vx+=(t.in.x*a-t.vx)*.3,t.vz+=(t.in.z*a-t.vz)*.3,t.x+=t.vx*Zt,t.z+=t.vz*Zt;t.qa+t.qd>0;)t.qa?t.qa--:t.qd--,t.mash<1.5&&(t.mash+=1,this.grip-=this.lone()?Va.alone.raider:Va.raider,this.emit({k:"mash",i:t.i}));break}case et.hold:{for(t.x+=(e.x+t.dx*.52-t.x)*.45,t.z+=(e.z+t.dz*.52-t.z)*.45,t.vx=e.vx,t.vz=e.vz,t.f=Math.atan2(e.x-t.x,e.z-t.z);t.qa+t.qd>0;)t.qa?t.qa--:t.qd--,t.mash<1.5&&(t.mash+=1,this.grip+=this.lone()?Va.alone.holder:Va.holder);break}default:}this.bounds(t,n)}walk(t,e){if(t.vx+=(t.in.x*e-t.vx)*.34,t.vz+=(t.in.z*e-t.vz)*.34,t.x+=t.vx*Zt,t.z+=t.vz*Zt,Math.hypot(t.vx,t.vz)>.6){let a=Math.atan2(t.vx,t.vz)-t.f;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;t.f+=a*.3}t.x=mn(t.x,-ce,ce)}bounds(t,e){if(t.x=mn(t.x,-ce,ce),e){t.z=mn(t.z,-be,be);return}let n=pn(t.team);t.z=n*mn(n*t.z,t.st===et.hold?-.2:.12,be)}sit(t){let e=t.hx-t.x,n=t.hz-t.z,s=Math.hypot(e,n);if(s>.05){let r=Math.min(4.5,s*6);t.vx=e/s*r,t.vz=n/s*r,t.x+=t.vx*Zt,t.z+=t.vz*Zt,t.f=Math.atan2(t.vx,t.vz)}else t.vx=t.vz=0,t.f=-Math.PI/2}cheer(t,e){t.cheerT=Math.max(0,t.cheerT-Zt),t.qa+t.qd>0&&(t.qa=t.qd=0,t.cheerT<=0&&(t.cheerT=.45,t.stats.cheers++,t.team===e.team&&(this.breath=Math.min(ji,this.breath+.12)),this.emit({k:"cheer",i:t.i})))}strike(t,e,n){let s=t.in.x,r=t.in.z;Math.hypot(s,r)<.2&&(s=Math.sin(t.f),r=Math.cos(t.f));let a=n?2.3:2.5,o=null,l=a,c=n?this.players.filter(u=>u.team!==t.team&&u.alive&&!u.touched):[e];for(let u of c){let d=Cr(t,u);if(d>l||d<.001)continue;(((u.x-t.x)*s+(u.z-t.z)*r)/(d*Math.hypot(s,r))>.25||d<1.1)&&(o=u,l=d)}o&&(s=o.x+o.vx*.1-t.x,r=o.z+o.vz*.1-t.z);let h=Math.hypot(s,r)||1;t.dx=s/h,t.dz=r/h,t.f=Math.atan2(t.dx,t.dz),t.dodged=!1,n?(t.st=et.lunge,t.t=Tc.t,t.cdA=Tc.cd,this.emit({k:"lunge",i:t.i})):(t.st=et.dive,t.t=Ii.t,t.cdA=Ii.cd,this.emit({k:"dive",i:t.i}))}hop(t,e,n){let s=t.in.x,r=t.in.z;if(Math.hypot(s,r)<.2){let o=e;if(n){let l=1e9;o=null;for(let c of this.players)if(c.team!==t.team&&c.alive){let h=Cr(t,c);h<l&&(l=h,o=c)}}s=t.x-(o?.x??0),r=t.z-(o?.z??0)}let a=Math.hypot(s,r)||1;t.dx=s/a,t.dz=r/a,t.st=et.dodge,t.t=Du.t,t.cdD=Du.cd,this.emit({k:"dodge",i:t.i})}contacts(t){let e=this.alive(this.def);if(!(this.depth(t)<-.15)){for(let n of e){let s=Cr(n,t);if(n.st===et.dive&&n.t<=Ii.t-Ii.wind&&s<Ii.reach)if(t.st===et.dodge||t.inv>0)n.dodged=!0;else{this.grab(n,t);continue}if(n.touched||n.st===et.hold)continue;let r=t.st===et.lunge?Tc.reach:t.st===et.free?Nv:0;s<r&&n.st!==et.dodge&&t.st!==et.held&&this.touch(n,t)}for(let n of e){if(n.st===et.hold)continue;let s=Cr(n,t);if(s<.46&&s>.001&&n.st!==et.dive){let r=(.46-s)*.5;n.x+=(n.x-t.x)/s*r,n.z+=(n.z-t.z)/s*r,this.bounds(n,!1)}for(let r of e){if(r.i<=n.i||r.st===et.hold)continue;let a=Cr(n,r);if(a<.6&&a>.001){let o=(.6-a)*.25,l=(n.x-r.x)/a,c=(n.z-r.z)/a;n.x+=l*o,n.z+=c*o,r.x-=l*o,r.z-=c*o,this.bounds(n,!1),this.bounds(r,!1)}}}}}touch(t,e){t.touched=!0,this.entered=!0,this.emit({k:"touch",i:e.i,j:t.i})}grab(t,e){let n=this.holders().length,s=Cr(t,e)||1;t.dx=(t.x-e.x)/s,t.dz=(t.z-e.z)/s,t.st=et.hold,t.qa=t.qd=0,this.entered=!0,n===0?(this.holdT=0,this.grip=this.lone()?Va.alone.start:Va.start,e.st=et.held,e.qa=e.qd=0,e.mash=0,this.emit({k:"grab",i:t.i,j:e.i})):(this.grip=Math.min(.97,this.grip+Va.join),this.emit({k:"join",i:t.i,j:e.i}))}breakFree(t,e){for(let n of e)n.st=et.stun,n.t=.95,n.touched=!0,n.vx=n.dx*3,n.vz=n.dz*3;t.st=et.free,t.inv=.55,t.cdD=0,t.cdA=0,t.stats.escapes++,this.grip=0,this.emit({k:"free",i:t.i,n:e.length})}success(t){let e=this.players[this.raider],n=this.alive(this.def).filter(a=>a.touched||a.st===et.hold),s=n.length;if(t&&e.stats.escapes++,s===0)return this.empties[e.team]++,this.doOrDie?this.caught("dod"):this.finish({k:"result",how:"empty",i:e.i,team:-1,pts:0,out:[],lona:!1});this.empties[e.team]=0,e.stats.pts+=s,e.stats.touches+=s,e.stats.best=Math.max(e.stats.best,s),this.breath<2&&e.stats.clutch++,this.score[e.team]+=s;for(let a of n)this.sendOut(a);this.revive(e.team,s);let r=this.lona(this.def,e.team);this.finish({k:"result",how:t?"drag":"touch",i:e.i,team:e.team,pts:s,out:n.map(a=>a.i),lona:r})}caught(t){let e=this.players[this.raider],n=this.holders(),s=this.def,r=this.alive(s).length<=2,a=t==="tackle"&&n.length&&r?2:1;this.empties[e.team]=0,this.score[s]+=a;for(let l of n)l.stats.tackles++;n.length&&(n.sort((l,c)=>c.stats.tackles-l.stats.tackles)[0].stats.pts+=a),this.sendOut(e),this.revive(s,1);let o=this.lona(e.team,s);this.finish({k:"result",how:t,i:e.i,team:s,pts:a,out:[e.i],by:n.map(l=>l.i),sup:a===2,lona:o})}sendOut(t){t.alive=!1,t.outAt=++this.outSeq,t.stats.outs++}revive(t,e){let n=this.players.filter(s=>s.team===t&&!s.alive).sort((s,r)=>s.outAt-r.outAt);for(let s of n.slice(0,e))s.alive=!0,s.st=et.free,this.emit({k:"revive",i:s.i})}lona(t,e){if(this.alive(t).length)return!1;this.score[e]+=2;for(let n of this.players)n.team===t&&(n.alive=!0,n.st=et.free);return!0}finish(t){this.last=t,this.emit(t),this.phase="result",this.pt=Fa.result,this.grip=0;for(let e of this.players)e.st!==et.out&&(e.st=e.st===et.held||e.st===et.hold?et.stun:et.free),e.t=0,e.qa=e.qd=0;this.line()}snapshot(){let t=e=>Math.round(e*100)/100;return{t:"s",k:this.tick,ph:this.phase,pt:t(this.pt),sc:[...this.score],n:this.raidNo,r:this.raider,br:t(this.breath),gr:t(this.grip),ht:this.holders().length>1||this.lone()&&this.holders().length?t(Math.max(0,1-this.holdT)*this.limit()):0,dd:this.doOrDie?1:0,q:this.order(0).concat(this.order(1)).join(""),p:this.players.map(e=>[t(e.x),t(e.z),t(e.f),e.st,(e.alive?1:0)|(e.touched?2:0)|(e.auto?4:0)|(e.bot?8:0),t(e.cdA),t(e.cdD)])}}report(){return{score:[...this.score],winner:this.winner,scene:this.scene,raids:this.raidNo,players:this.players.map(t=>({i:t.i,team:t.team,name:t.name,look:t.look,bot:t.bot,...t.stats,dist:Math.round(t.stats.dist),stillPct:t.stats.active>1?Math.round(100*t.stats.still/t.stats.active):0,afk:Math.round(t.stats.afk),still:void 0,active:void 0}))}}};var Ec=.3,jp=Ti.raider*Ec,kv=Ti.defender*Ec,es=Math.SQRT1_2,Nu=[[0,-1],[0,1],[es,es],[-es,es],[1,0],[-1,0],[es,-es],[-es,-es],[0,0]],Qp=["hold","press","cut","back","strike"],Uu=class{constructor(){this.nodes=0}raider(t,e,n){this.nodes=0,this.few=t.few,this.must=t.must,this.greed=t.greed;let s=-1/0,r=Nu[8],a=!1,o=-1/0;for(let l of Nu){let c=this.applyRaider(t,l);if(!c)continue;let h=(c.end??this.min(c,e-1,o-.4,1/0))+n();h>s&&(s=h,r=l,a=c.touched>t.touched),h>o&&(o=h)}return{move:r,value:s,touches:a}}defence(t,e,n){this.nodes=0,this.few=t.few,this.must=t.must,this.greed=t.greed;let s=1/0,r=0,a=1/0;for(let o=0;o<Qp.length;o++){let l=this.max(this.applyDefence(t,o),e-1,-1/0,a+.4)+n();l<s&&(s=l,r=o),l<a&&(a=l)}return{tactic:r,value:s}}max(t,e,n,s){if(this.nodes++,e<=0||t.surv<.08)return this.leaf(t);let r=-1/0;for(let a of Nu){let o=this.applyRaider(t,a);if(!o)continue;let l=o.end??this.min(o,e-1,n,s);if(l>r&&(r=l),r>n&&(n=r),n>=s)break}return r}min(t,e,n,s){if(this.nodes++,e<=0)return this.leaf(t);let r=1/0;for(let a=0;a<Qp.length;a++){let o=this.max(this.applyDefence(t,a),e-1,n,s);if(o<r&&(r=o),r<s&&(s=r),n>=s)break}return r}loss(){return this.few?2:1.15}applyRaider(t,e){let n=t.x+e[0]*jp,s=t.d+e[1]*jp;if(Math.abs(n)>ce||s>be)return null;let r={x:n,d:s,breath:t.breath-Ec,touched:t.touched,surv:t.surv,defs:t.defs,entered:t.entered||s>.6};if(s<0&&t.entered){let a=t.touched?t.touched*1.1:this.must?-this.loss():-.12;return r.end=t.surv*a-(1-t.surv)*this.loss(),r}for(let a=0;a<t.defs.length;a++){let o=t.defs[a];!o.t&&Math.hypot(o.x-n,o.d-s)<.9&&(r.defs===t.defs&&(r.defs=t.defs.slice()),r.defs[a]={...o,t:1},r.touched++)}return r}applyDefence(t,e){let n=1,s=0,r=t.defs.map((l,c)=>{if(l.s>0)return{...l,s:l.s-Ec};let[h,u]=tm(e,l,c,t),d=l.x,p=l.d,g=h-d,y=u-p,f=Math.hypot(g,y);if(f>.05){let T=Math.min(1,kv/f);d+=g*T,p+=y*T}d=mn(d,-ce,ce),p=mn(p,.12,be);let m=Math.hypot(d-t.x,p-t.d),_=0;return e===4&&m<1.25?(n*=.52,s++,_=.5):m<1&&(n*=.86,s++),{x:d,d:p,mx:l.mx,md:l.md,t:l.t,s:_}}),a=1-n,o=[0,.5,.78,.92,.97][Math.min(4,s)]*mn(.35+t.d*.3,.35,1);return{x:t.x,d:t.d,breath:t.breath,touched:t.touched,surv:t.surv*(1-a*o),defs:r,entered:t.entered}}leaf(t){let e=this.loss(),n=Math.max(0,t.d)/Ti.raider;if(t.breath<n+.35)return-e;let s=0,r=9;for(let l of t.defs){if(l.s>.2)continue;let c=Math.hypot(l.x-t.x,l.d-t.d);!l.t&&c<r&&(r=c),l.d<t.d+.4&&(s+=.24*Math.max(0,1-Math.abs(l.x-t.x)/2.1)),c<1.6&&(s+=.1*(1.6-c))}let a=mn(1-s-Math.max(0,t.d)*.035-(t.breath<4?.12:0),.04,1),o;return t.touched>0?o=a*t.touched*1.1-(1-a)*e+this.greed*.05*(3-Math.min(3,r)):o=this.greed*(.62-.13*r)-(1-a)*e*.7,t.surv*o-(1-t.surv)*e}};function tm(i,t,e,n){switch(i){case 0:return[t.mx+n.x*.22,Math.max(t.md,Math.min(5.6,n.d+2.3))];case 1:{let s=t.x-n.x,r=t.d-n.d,a=Math.hypot(s,r)||1;return[n.x+s/a*1.35,n.d+r/a*1.35]}case 2:return Math.abs(t.mx)>1.3?[n.x+Math.sign(t.mx)*1.05,Math.max(.4,n.d-1.05)]:[n.x+t.mx*.7,n.d+1.35];case 3:{let s=t.x-n.x,r=t.d-n.d+.3,a=Math.hypot(s,r)||1;return[t.x+s/a*1.5,t.d+r/a*1.5]}default:return[n.x,n.d]}}var Gv=12,Ac=class{constructor(t,{skill:e=.85,rng:n=Math.random}={}){this.sim=t,this.rng=n,this.skill=Array.isArray(e)?e:[e,e],this.search=new Uu,this.past=[],this.tactic=0,this.tacticAt=0,this.maxNodes=0,this.brains=t.players.map(s=>({mood:n(),hand:5+n()*2,think:0,dir:[0,0],dive:0,react:0,act:null,mashAt:0,cheerAt:n()*2,seen:new Set,feint:0,phase:n()*6,emo:[],jx:0,jz:0,jAt:0}))}gauss(){return(this.rng()+this.rng()+this.rng()-1.5)/.75}update(){let t=this.sim;if(this.past.unshift(t.players.map(r=>({x:r.x,z:r.z,vx:r.vx,vz:r.vz,st:r.st}))),this.past.length>Gv&&this.past.pop(),this.moods(),t.phase!=="raid"){for(let r of t.players)(r.bot||r.auto)&&t.move(r.i,0,0);t.phase==="ready"&&this.fresh();return}let e=t.players[t.raider],n=t.time,s=t.players.filter(r=>r.team!==e.team&&r.alive);n>=this.tacticAt&&s.some(r=>r.bot||r.auto)&&this.plan(e,s);for(let r of t.players){if(!(r.bot||r.auto))continue;let a=this.brains[r.i],o=this.skill[r.team];if(r.st===et.held||r.st===et.hold){this.struggle(r,a,o,e);continue}r===e?this.raid(r,a,o,s):r.team===e.team||!r.alive?this.support(r,a):this.guard(r,a,o,e,s)}}fresh(){this.tactic=0,this.tacticAt=0;for(let t of this.brains)t.think=0,t.act=null,t.seen.clear(),t.dir=[0,0],t.feint=1.6+this.rng()*3.4,t.dive=0}eyes(t){return this.past[Math.min(this.past.length-1,Math.round(8-t*4))]}model(t,e,n,s){let r=-pn(t.team),a=this.sim,o=n[t.i];return{x:o.x,d:o.z*r,breath:a.breath,touched:e.filter(l=>l.touched).length,surv:1,entered:a.entered,few:e.length<=2,must:a.doOrDie,greed:s,defs:e.map(l=>({x:n[l.i].x,d:n[l.i].z*r,mx:l.hx,md:l.hz*r,t:l.touched?1:0,s:l.st===et.stun?.5:0}))}}plan(t,e){let n=this.skill[1-t.team];this.tacticAt=this.sim.time+.28+this.rng()*.14;let s=this.model(t,e,this.eyes(n),.8),r=(1-n)*.35+.02,a=this.search.defence(s,4,()=>this.gauss()*r);this.maxNodes=Math.max(this.maxNodes,this.search.nodes),this.tactic=a.tactic}raid(t,e,n,s){let r=this.sim,a=r.time,o=-pn(t.team);for(let l of s)l.st===et.dive&&!e.seen.has(l.i)?(e.seen.add(l.i),Math.hypot(l.x-t.x,l.z-t.z)<2.6&&!e.act&&this.rng()<.3+n*.5&&(e.act={at:a+.08+this.rng()*(.22-n*.12),q:l})):l.st!==et.dive&&e.seen.delete(l.i);if(e.act&&a>=e.act.at){let l=e.act.q;if(e.act=null,t.cdD<=0&&t.st===et.free){let c=t.x-l.x,h=t.z-l.z,u=Math.hypot(c,h)||1,d=t.x*-h>0?-1:1,p=-h/u*d,g=c/u*d;g-=o*.7,r.move(t.i,p,g),r.defend(t.i),e.think=a+.3;return}}if(a>=e.think){e.think=a+.17+this.rng()*.12;let l=this.eyes(n),c=r.raidT/ji,h=.5+e.mood*.5+c*.9+(r.doOrDie?.6:0),u=this.model(t,s,l,h);u.x=t.x,u.d=t.z*o;let d=(1-n)*.3+.015,p=this.search.raider(u,5,()=>this.gauss()*d);if(this.maxNodes=Math.max(this.maxNodes,this.search.nodes),e.dir=p.move,r.raidT<e.feint&&u.touched===0&&!r.doOrDie){let g=Math.sin(a*3.1+e.phase);e.dir=[g,u.d<1.2?.9:u.d>2?-.6:.15*Math.cos(a*2.2)]}if(t.cdA<=0&&u.d>.2){let g=9,y=null;for(let m of s){if(m.touched||m.st===et.dodge)continue;let _=l[m.i],T=Math.hypot(_.x-t.x,_.z-t.z);T<g&&(g=T,y=_)}let f=1.55+e.mood*.35+c*.35;if(y&&g<f&&this.rng()<.5+n*.4){let m=this.gauss()*(1-n)*.5,_=y.x-t.x,T=y.z-t.z;r.move(t.i,_*Math.cos(m)-T*Math.sin(m),_*Math.sin(m)+T*Math.cos(m)),r.attack(t.i);return}}}r.move(t.i,e.dir[0],e.dir[1]*o)}guard(t,e,n,s,r){let a=this.sim,o=a.time,l=pn(t.team),c=this.eyes(n),h=c[s.i],u=h.x-t.x,d=h.z-t.z,p=Math.hypot(u,d)||1,g=h.z*l;if(s.st===et.held){if(p<2.1&&t.cdA<=0&&o>=e.dive&&(e.dive=o+.25,this.rng()<.3+n*.3)){a.move(t.i,u,d),a.attack(t.i);return}a.move(t.i,u/p,d/p);return}if(!t.touched&&h.st===et.lunge&&p<2.5){if(!e.seen.has(s.i)&&(e.seen.add(s.i),t.cdD<=0&&this.rng()<.12+n*.42)){let b=this.rng()<.5?.5:-.5;a.move(t.i,-u/p+-d/p*b,-d/p+u/p*b),a.defend(t.i);return}}else e.seen.delete(s.i);if(o>=e.dive&&t.cdA<=0&&g>.35&&p<2.05){e.dive=o+.12+this.rng()*.08;let b=h.vz*l<-1.2,x=r.filter(I=>I!==t&&I.st!==et.stun&&Math.hypot(I.x-h.x,I.z-h.z)<2.1).length,w=p<1.25?.1:p<1.65?0:-.1;if(b&&(w+=.1),s.cdA>.25&&(w+=.1),s.cdD>.15&&(w+=.14*n),t.touched&&(w+=.12),a.breath<2.5&&g>2.5&&(w-=.2),w+=x*.06+(e.mood-.5)*.12+(this.tactic===4?.12:this.tactic===3?-.1:0),r.some(I=>I!==t&&I.st===et.dive)&&(w-=.1),this.rng()<w*(.45+n*.4)){let I=this.gauss()*(1-n)*.35,R=.1+n*.1,U=u+h.vx*R,B=d+h.vz*R;a.move(t.i,U*Math.cos(I)-B*Math.sin(I),U*Math.sin(I)+B*Math.cos(I)),a.attack(t.i);return}}o>=e.jAt&&(e.jAt=o+.6+this.rng(),e.jx=this.gauss()*.35,e.jz=this.gauss()*.3);let y={x:t.x,d:t.z*l,mx:t.hx,md:t.hz*l},f=tm(this.tactic,y,t.i,{x:h.x,d:Math.max(.4,g)}),m=mn(f[0]+e.jx,-ce+.2,ce-.2),_=mn(f[1]+e.jz,.4,be-.2);!t.touched&&p<1.75&&this.tactic!==4&&s.cdD<=0&&(m=t.x-u/p*1.4,_=(t.z-d/p*1.4)*l,_>be-.3&&(_=be-.3,m=t.x+Math.sign(-u||e.jx||1)*1.4),Math.abs(m)>ce-.2&&(m=Math.sign(m)*(ce-.2)));let T=m-t.x,S=_*l-t.z,E=Math.hypot(T,S);if(E<.22)a.move(t.i,0,0);else{let b=Math.min(1,E/.7);a.move(t.i,T/E*b,S/E*b)}}struggle(t,e,n,s){let r=this.sim,a=r.time;t===s&&r.move(t.i,mn(-t.x*.05,-.3,.3),pn(t.team)),a>=e.mashAt&&(e.mashAt=a+(.75+this.rng()*.5)/(e.hand*(.7+n*.35)),r.attack(t.i))}support(t,e){let n=this.sim,s=n.time,r=pn(t.team);if(s>=e.cheerAt&&(e.cheerAt=s+.7+this.rng()*1.8,n.attack(t.i)),!t.alive)return;s>=e.jAt&&(e.jAt=s+1+this.rng()*1.6,e.jx=this.gauss()*.8,e.jz=this.gauss()*.5);let a=t.hx+e.jx-t.x,o=t.hz+r*e.jz-t.z,l=Math.hypot(a,o);l<.3?n.move(t.i,0,0):n.move(t.i,a/l*.45,o/l*.45)}onEvents(t){for(let e of t)if(e.k==="result")for(let n of this.sim.players){if(!n.bot)continue;let s=e.team===n.team,r=e.i===n.i||e.by?.includes(n.i)||e.out.includes(n.i);if(this.rng()>(r?.45:.1))continue;let a=e.team<0?0:s?[0,1,4][this.rng()*3|0]:[2,3][this.rng()*2|0];this.brains[n.i].emo.push({at:this.sim.time+.4+this.rng()*1.1,e:a})}}moods(){for(let t of this.sim.players){let e=this.brains[t.i].emo;e.length&&this.sim.time>=e[0].at&&this.sim.emoji(t.i,e.shift().e)}}};var Nt,Pr,Jn,Cc,qa,Fu,Dr=!1,Hv=!1,Rc,Xa=0,Ir=0;try{Dr=localStorage.getItem("hdd.mute")==="1"}catch{}var ns=()=>Dr;function Bu(i){Dr=i,Nt&&Pr.gain.setTargetAtTime(i?0:1,Nt.currentTime,.03);try{localStorage.setItem("hdd.mute",i?"1":"0")}catch{}}function Ya(){if(!Nt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Nt=new i,Pr=Nt.createGain(),Pr.gain.value=Dr?0:1,Jn=Nt.createGain(),Jn.gain.value=.8,Jn.connect(Pr),Cc=Nt.createGain(),Cc.gain.value=1.5,Cc.connect(Pr);let t=Nt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,Pr.connect(t).connect(Nt.destination),Fu=Nt.createBuffer(1,Nt.sampleRate*2,Nt.sampleRate);let e=Fu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;qa=Nt.createGain(),qa.gain.value=0;for(let[n,s,r]of[[520,.8,.5],[1150,1.2,.32]]){let a=zu(!0),o=Lc(n,s),l=Nt.createGain(),c=Nt.createOscillator(),h=Nt.createGain();l.gain.value=r,c.frequency.value=.3+n/2600,h.gain.value=r*.4,c.connect(h).connect(l.gain),c.start(),a.connect(o).connect(l).connect(qa),a.start()}qa.connect(Jn)}Nt.state==="suspended"&&Nt.resume()}document.addEventListener("visibilitychange",()=>{Nt&&(document.hidden?Nt.suspend():Nt.resume())});var zu=i=>{let t=Nt.createBufferSource();return t.buffer=Fu,t.loop=i,t},Lc=(i,t)=>{let e=Nt.createBiquadFilter();return e.type="bandpass",e.frequency.value=i,e.Q.value=t,e},Lr=(i,t,e,n)=>{let s=Nt.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(e,i+t),s.gain.exponentialRampToValueAtTime(1e-4,i+t+n),s};function hn(i,t,e,n,s,r){let a=Nt.createOscillator(),o=Lr(i,.005,r,s);a.type=t,a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s),a.connect(o).connect(Jn),a.start(i),a.stop(i+s+.05)}function hi(i,t,e,n,s){let r=zu(!1),a=Lr(i,.004,s,n);r.connect(Lc(t,e)).connect(a).connect(Jn),r.start(i,Math.random()),r.stop(i+n+.05)}function Pc(i,t,e,n,s,r){let a={a:[760,1220,2550],u:[340,820,2350]}[e],o=Nt.createOscillator(),l=Nt.createOscillator(),c=Lr(i,.018,s,n);o.type=l.type="sawtooth",l.detune.value=9,o.frequency.setValueAtTime(t*.95,i),o.frequency.linearRampToValueAtTime(t*1.04,i+.04),o.frequency.linearRampToValueAtTime(t*.93,i+n),l.frequency.value=t,a.forEach((h,u)=>{let d=Lc(h,[7,9,11][u]),p=Nt.createGain();p.gain.value=[1.5,.85,.3][u],o.connect(d),l.connect(d),d.connect(p).connect(c)}),c.connect(Jn),o.start(i),l.start(i),o.stop(i+n+.08),l.stop(i+n+.08),r==="h"&&hi(i-.03,1500,.8,.07,s*.5),r==="d"&&(hi(i-.012,2600,1.2,.02,s*.7),hn(i-.01,"sine",150,90,.03,s*.5))}var em=0;function nm(i,t=1){if(!Nt||Dr)return .17;let e=Nt.currentTime+.03,n=em++%6,s=168+(1-i)*62+[0,6,2,8,2,5][n];return n===0?Pc(e,s,"a",.15,.17*t,"h"):Pc(e,s,"u",.1,.15*t,"d"),n===0?.2:.135+(1-i)*.02}var im=()=>{em=0},Ic=(i,t,e)=>{t?hn(i,"sine",135,58,.24,e):(hn(i,"triangle",420,260,.07,e*.5),hi(i,1900,1,.05,e*.5))},Vv="B.TTB.T.B.TTB.TT",Wv=[0,null,2,4,7,null,4,2,9,7,null,4,2,4,2,null,0,null,2,4,7,9,12,null,9,7,4,null,2,null,0,null];function Nr(i){if(i&&=Ee("music")==="on",Hv=i,!i){clearInterval(Rc),Rc=0;return}Rc||!Nt||(Ir=Nt.currentTime+.1,Xa=0,Rc=setInterval(()=>{if(!Nt||Nt.state!=="running"){Ir=(Nt?.currentTime??0)+.1;return}for(;Ir<Nt.currentTime+.25;){let t=Vv[Xa%16];if(t!=="."&&Ic(Ir,t==="B",.3),Xa%2===0){let e=Wv[Xa/2%32];e!==null&&Ou(Ir,523.25*2**(e/12),.25)}Ir+=.142,Xa++}},60))}function Ou(i,t,e){let n=Nt.createOscillator(),s=Nt.createOscillator(),r=Nt.createGain(),a=Lr(i,.03,.055,e);n.type="triangle",n.frequency.setValueAtTime(t*.97,i),n.frequency.linearRampToValueAtTime(t,i+.05),s.frequency.value=6,r.gain.value=6,s.connect(r).connect(n.frequency),n.connect(a).connect(Jn),s.start(i),n.start(i),n.stop(i+e+.1),s.stop(i+e+.1),hi(i,t*2,4,e*.6,.012)}var ku=()=>!!Nt,sm=i=>Nt.decodeAudioData(i);function Dc(i){Nt&&Jn.gain.setTargetAtTime(i?.36:.8,Nt.currentTime,i?.05:.2)}function rm(i,t,e,n){let s=Nt.createBufferSource(),r=Nt.createGain();return s.buffer=i,s.onended=n,s.connect(r).connect(Cc),s.start(0,t,e),()=>{s.onended=null,r.gain.setTargetAtTime(0,Nt.currentTime,.02),s.stop(Nt.currentTime+.1)}}function $a(i){Nt&&qa.gain.setTargetAtTime(.012+i*.1,Nt.currentTime,.25)}function Ae(i){if(!Nt||Dr)return;let t=Nt.currentTime;switch(i){case"tap":hn(t,"triangle",520,780,.07,.16);break;case"touch":hi(t,2300,.9,.08,.7),hn(t,"square",300,130,.07,.12),hn(t+.05,"triangle",900,1350,.12,.16);break;case"lunge":hi(t,900,.7,.14,.18);break;case"dodge":hi(t,1500,.6,.18,.2),hn(t,"sine",300,620,.14,.09);break;case"grab":hn(t,"sine",150,48,.25,.55),hi(t,500,.8,.14,.45);break;case"miss":hn(t,"sine",110,45,.18,.32),hi(t,380,.7,.2,.3);break;case"free":hn(t,"sawtooth",220,900,.18,.1),hi(t,2600,.8,.12,.3);break;case"mash":hn(t,"triangle",190+Math.random()*60,120,.05,.14);break;case"whistle":for(let e of[0,.17]){let n=Nt.createOscillator(),s=Nt.createOscillator(),r=Nt.createGain(),a=Lr(t+e,.01,.1,e?.34:.1);n.type="square",n.frequency.value=2650,s.frequency.value=38,r.gain.value=170,s.connect(r).connect(n.frequency),n.connect(a).connect(Jn),n.start(t+e),s.start(t+e),n.stop(t+e+.5),s.stop(t+e+.5)}break;case"cheer":{let e=Lr(t,.12,.42,1.5),n=zu(!1);n.connect(Lc(900,.6)).connect(e).connect(Jn),n.start(t),n.stop(t+1.8);for(let s=0;s<5;s++)Pc(t+.05+Math.random()*.25,190+Math.random()*190,"a",.7,.045);for(let s=0;s<6;s++)Ic(t+s*.12,s%3===0,.35);break}case"aww":for(let e=0;e<4;e++)Pc(t+e*.03,230-e*22,e%2?"u":"a",.6,.05);break;case"win":[0,4,7,12,7,12,16].forEach((e,n)=>{Ou(t+n*.13,523*2**(e/12),.3),Ic(t+n*.13,n%2===0,.4)});break;case"lose":[7,4,2,0].forEach((e,n)=>Ou(t+n*.24,392*2**(e/12),.4));break;case"emoji":hn(t,"sine",620,1100,.09,.14);break;case"heart":hn(t,"sine",72,42,.12,.6),hn(t+.16,"sine",64,38,.12,.45);break;case"count":hn(t,"triangle",660,660,.12,.2),Ic(t,!0,.4);break;default:}}var Xv=["এক","দুই","তিন","চার","পাঁচ","ছয়"],qv=["One point","Two points","Three points","Four points","Five points","Six points"],Yv=[["পদ্মা","Padma"],["মেঘনা","Meghna"]],am={...Object.fromEntries(Yv.flatMap(([i,t],e)=>Xv.map((n,s)=>[`p${e}_${s+1}`,[[`${i}র ${n} পয়েন্ট!`,`${qv[s]} to ${t}!`]]]))),half0:[["অর্ধেক খেলা শেষ! পদ্মা আগায়া আছে!","Half time! Padma are ahead!"]],half1:[["অর্ধেক খেলা শেষ! মেঘনা আগায়া আছে!","Half time! Meghna are ahead!"]],half:[["অর্ধেক খেলা শেষ! একদম সমান সমান!","Half time, and nothing between them!"]],w0:[["পদ্মা জিতছে!","Padma win!"]],w1:[["মেঘনা জিতছে!","Meghna win!"]],start0:[["গ্রামের মাঠে পদ্মা বনাম মেঘনা! খেলা জমবে মামা!","Padma against Meghna on the village field! This will be a good one!"]],start1:[["কক্সবাজারে পদ্মা বনাম মেঘনা! আজকে বালু উড়বে!","Padma against Meghna in Cox's Bazar! Sand will fly today!"]],start2:[["পুরান ঢাকায় পদ্মা বনাম মেঘনা! বিরিয়ানি পরে, আগে খেলা!","Padma against Meghna in Old Dhaka! Biryani later, game first!"]],start3:[["চা বাগানে পদ্মা বনাম মেঘনা! চা ঠান্ডা হোক, খেলা গরম!","Padma against Meghna in the tea garden! Let the tea go cold!"]],start4:[["সুন্দরবনে পদ্মা বনাম মেঘনা! বাঘ মামাও দেখতেছে!","Padma against Meghna in the Sundarbans! Even the tiger is watching!"]],raidYou:[["তোর দান! দম নিয়া দৌড় দে!","Your raid! Deep breath, and go!"],["এইবার তুই! দেখায়া দে মামা!","You are up! Show them how it is done!"],["যা বাঘের বাচ্চা, ছুঁইয়া আয়!","Go on, tiger! Touch one and come home!"]],raidUs:[["আমাদের দান! গলা ফাটায়া চিল্লা!","Our raid! Shout your lungs out!"],["আমাদের রেইড! সাহস দে!","We are raiding! Cheer them on!"]],raidThem:[["ওরা আসতেছে! সাবধান!","Here they come! Careful!"],["রেইডার ঢুকছে! ঘিরা ধর!","Raider coming in! Close the net!"],["মেহমান আসতেছে! খাতির যত্ন কর!","We have a guest! Give them a warm welcome!"]],dodRaid:[["মরা বাঁচা রেইড! খালি হাতে ফিরলেই আউট!","Do or die raid! Come back empty and you are out!"]],final:[["শেষ রেইড! দম বন্ধ কইরা দেখ!","Last raid! Hold your breath!"]],golden:[["সমান সমান! এইবার সোনালি রেইড!","All square! Golden raid!"]],touchYou:[["ছুঁইছস! এইবার ঘরে দৌড়!","Got one! Now run home!"],["লাগছে! লোভ করিস না, ফির!","Touched! Do not get greedy, come back!"]],touchedYou:[["তোরে ছুঁইছে! ওরে যাইতে দিস না!","You were touched! Do not let them get home!"]],touch:[["ছুঁইছে!","Touch!"],["লাগছে লাগছে!","Got one!"]],heldYou:[["ধরা খাইছস! চাপ দে, চাপ দে!","They have got you! Push, push!"],["জাপটাইয়া ধরছে! জোরে টিপ!","You are held! Press hard!"]],heldMate:[["ধইরা ফেলছে রে!","Oh no, they have our raider!"]],hold:[["ধরছে! ছাড়িস না!","Got them! Do not let go!"],["আঠার মতো লাইগা থাক!","Stick to them like glue!"]],freeUs:[["পিছলা মাছ! ছুইট্টা গেছে!","Slippery as a fish! Broke free!"]],freeThem:[["আরে আরে! ছুইট্টা গেলো!","Oh no! Slipped right away!"]],lowYou:[["দম শেষ! ঘরে ফির!","Breath is going! Get home!"],["দম নাই, দম নাই! দৌড়!","No breath left! Run!"]],idleYou:[["দাঁড়ায়া আছস ক্যান? ছবি তুলতে আসছস?","Why are you standing there? Did you come for a photo?"],["চা খাইতে আসছস নাকি? ছুঁইয়া আয়!","Did you come for tea? Go and touch someone!"],["হ্যালো ভাই, নেটওয়ার্ক আছে নাকি? একটু নড়ো!","Hello, is your internet on? Move a little!"]],mine:[["তুই তো আগুন মামা!","You are on fire!"],["বস, কী দেখাইলা!","Boss, what was that!"]],r1:[["সাব্বাস! এইটাই তো চাই!","Well done! That is what we want!"],["একদম পানির মতো সোজা!","Easy as water!"]],r2:[["এক ঢিলে দুই পাখি!","Two birds with one stone!"],["ডাবল ধামাকা! একদম সেরা!","Double bang! Pure class!"]],r3:[["পুরা মাঠ সাফ! মানুষ না মেশিন?","Clean sweep! Is that a person or a machine?"]],drag:[["সবাইরে টাইনা লইয়া গেছে! কী জোর রে বাবা!","Dragged them all home! What strength!"]],tackle:[["কট খাইছে! যাবি কই?","Caught! Where do you think you are going?"],["আইজকা যাইতে দিমু না!","Nobody leaves today!"]],sup:[["সুপার ধরা! দুইজনেই বাজিমাত!","Super tackle! Just two of them did that!"]],ouch:[["আরে ভাই, এইটা কী হইলো!","Oh brother, what just happened!"],["সবাই ঘুমাইতেছিলা নাকি?","Was everybody asleep?"]],caughtYou:[["কট খাইছস মামা! প্যারা নাই, আবার হবে!","Caught! No worries, there is always a next one!"],["ধরা! ব্যাপার না, মাথা ঠান্ডা রাখ!","Caught! Never mind, stay cool!"]],caughtMate:[["আহা রে! আমাদের একজন গেলো!","Oh dear! We lost one!"]],breath:[["ফুস! দমই শেষ!","Pfff! Out of breath!"]],dod:[["মরা বাঁচা রেইডে মরাটাই হইলো!","Do or die, and it was die!"]],lonaUs:[["লোনা! পুরা দল আউট! ঢোল বাজা!","Lona! The whole team is out! Beat the drums!"]],lonaThem:[["লোনা খাইছি! মান ইজ্জত শেষ!","Lona against us! There goes our pride!"]],empty:[["খালি হাতে ফেরত! হুদাই দৌড়াইলো!","Home with nothing! All that running!"],["কিছুই হইলো না! বেড়াইতে গেছিলো!","Nothing happened! That was just a visit!"]],win:[["জিতছি রে! মিষ্টি কই?","We won! Where are the sweets?"],["কাপ ঘরে! ঢোল বাজা!","The cup comes home! Beat the drums!"],["ওরে ভাই! এইটা তো ঐতিহাসিক জয়! নাচো রে!","What a historic win! Let us dance!"]],lose:[["আইজকা হইলো না! আরেক ম্যাচ হইবো নাকি?","Not today! One more match?"],["মনটা ভাইঙ্গা গেলো! আবার খেলুম!","Heartbreaking! Let us play again!"],["প্যারা নাই ভাই! পরের ম্যাচে প্রতিশোধ!","No stress! Revenge next match!"]],draw:[["ড্র! কেউ কারো চেয়ে কম না!","A draw! Nobody gave in!"]],hello:[["ধারাভাষ্য চালু! এইবার খেলা জমবে!","Commentary on! Now we are talking!"]]};var Nc={bn:{"v":"261b82b1","at":{"p0_1-0":[0,0.768],"p0_2-0":[0.928,0.831],"p0_3-0":[1.919,0.88],"p0_4-0":[2.959,0.845],"p0_5-0":[3.964,0.851],"p0_6-0":[4.975,0.801],"p1_1-0":[5.935,0.866],"p1_2-0":[6.962,0.897],"p1_3-0":[8.019,0.937],"p1_4-0":[9.116,0.921],"p1_5-0":[10.197,0.947],"p1_6-0":[11.304,0.873],"half0-0":[12.337,2.666],"half1-0":[15.163,2.736],"half-0":[18.059,2.756],"w0-0":[20.975,0.686],"w1-0":[21.821,0.75],"start0-0":[22.732,3.23],"start1-0":[26.121,3.25],"start2-0":[29.531,3.659],"start3-0":[33.35,3.669],"start4-0":[37.179,3.461],"raidYou-0":[40.8,2.183],"raidYou-1":[43.143,2.146],"raidYou-2":[45.449,1.409],"raidUs-0":[47.019,2.357],"raidUs-1":[49.536,2.041],"raidThem-0":[51.737,2.037],"raidThem-1":[53.933,2.119],"raidThem-2":[56.213,2.514],"dodRaid-0":[58.886,2.637],"final-0":[61.684,2.394],"golden-0":[64.238,2.444],"touchYou-0":[66.842,2.172],"touchYou-1":[69.174,2.388],"touchedYou-0":[71.721,2.393],"touch-0":[74.275,0.443],"touch-1":[74.878,0.746],"heldYou-0":[75.784,2.412],"heldYou-1":[78.356,2.199],"heldMate-0":[80.715,0.813],"hold-0":[81.688,1.804],"hold-1":[83.652,0.881],"freeUs-0":[84.693,2.259],"freeThem-0":[87.113,1.985],"lowYou-0":[89.258,1.916],"lowYou-1":[91.333,2.179],"idleYou-0":[93.673,2.563],"idleYou-1":[96.395,2.439],"idleYou-2":[98.994,2.892],"mine-0":[102.046,0.823],"mine-1":[103.029,1.068],"r1-0":[104.258,2.093],"r1-1":[106.511,1.115],"r2-0":[107.786,0.908],"r2-1":[108.854,2.264],"r3-0":[111.278,2.324],"drag-0":[113.762,2.904],"tackle-0":[116.826,2.038],"tackle-1":[119.024,0.994],"sup-0":[120.177,2.331],"ouch-0":[122.668,1.223],"ouch-1":[124.052,1.24],"caughtYou-0":[125.452,2.77],"caughtYou-1":[128.382,2.432],"caughtMate-0":[130.974,2.166],"breath-0":[133.3,1.768],"dod-0":[135.227,1.467],"lonaUs-0":[136.854,3.345],"lonaThem-0":[140.36,2.452],"empty-0":[142.972,2.525],"empty-1":[145.656,2.417],"win-0":[148.233,1.995],"win-1":[150.388,1.938],"win-2":[152.486,3.846],"lose-0":[156.492,2.672],"lose-1":[159.324,2.392],"lose-2":[161.876,2.504],"draw-0":[164.54,2.099],"hello-0":[166.799,2.606]}}};var Za={},om={},As=null,Uc=[],Es=null,Vu=()=>!!Nc[Ee("lang")];function Ja(){let i=Ee("lang"),t=Nc[i];Ee("voice")!=="on"||!t||Za[i]||!ku()||(Za[i]={sound:null},fetch(`voice-${i}.mp3?v=${t.v}`).then(e=>{if(!e.ok)throw new Error(e.status);return e.arrayBuffer()}).then(sm).then(e=>{Za[i].sound=e},()=>{setTimeout(()=>{delete Za[i]},2e4)}))}function Fc(i,t=1){if(!Vu()||Ee("voice")!=="on"||ns()||!ku()||document.hidden)return;Ja();let e=[i].flat();if(!As)return Hu(e,t);t>As.rank?(Pi(),Hu(e,t)):t>1&&!(Es?.rank>t)&&(Es={list:e,rank:t,till:performance.now()+1500})}function Hu([i,...t],e){Uc=t,cm(i,e)}function Pi(){let i=As;As=Es=null,Uc=[],i?.stop(),Dc(!1)}function lm(i){if(As!==i)return;As=null,Dc(!1);let t=Es&&Es.till>performance.now()?Es:null;if(Uc.length&&t?.rank!==3)return cm(Uc.shift(),2);Es=null,t&&Hu(t.list,t.rank)}function cm(i,t){let e=am[i],n=Ee("lang"),s=Math.random()*e.length|0;e.length>1&&s===om[i]&&(s=(s+1)%e.length),om[i]=s;let r={rank:t,stop(){}},a=Nc[n]?.at[`${i}-${s}`],{sound:o}=Za[n]??{};As=r,Dc(!0),o&&a?r.stop=rm(o,a[0],a[1],()=>lm(r)):lm(r)}document.addEventListener("visibilitychange",()=>{document.hidden&&Pi()});addEventListener("pagehide",()=>{gn&&!gn.dead&&gn.close()});var Oc=class{#e;#n;#t;#r=[0,0];#o=0;#i=new Set;constructor({say:t,you:e,scene:n}){this.#e=t,this.#n=e,this.#t=e%2,t(`start${n}`,2)}event(t){let e=this.#e,n=r=>r===this.#n,s=r=>r%2===this.#t;switch(t.k){case"raid":this.#i.clear(),this.#o=0,e(this.#l(t,n(t.i)?"raidYou":s(t.i)?"raidUs":"raidThem"),2);break;case"touch":n(t.i)?e("touchYou",1):n(t.j)?e("touchedYou",1):e("touch",1);break;case"grab":n(t.j)?e("heldYou",2):e(s(t.j)?"heldMate":"hold",1);break;case"free":e(s(t.i)?"freeUs":"freeThem",1);break;case"result":t.team<0?e("empty",2):e([`p${t.team}_${t.pts+(t.lona?2:0)}`,this.#c(t)],3);break;case"golden":e("golden",2);break;case"end":e(t.w<0?"draw":[`w${t.w}`,t.w===this.#t?"win":"lose"],3);break;default:}}#l(t,e){let[n,s]=this.#r;return t.n===Qi/2+1?[n===s?"half":n>s?"half0":"half1",e]:t.dd?"dodRaid":t.n===Qi?"final":e}#c(t){let e=t.team===this.#t;return t.lona?e?"lonaUs":"lonaThem":t.how==="touch"||t.how==="drag"?e?t.how==="drag"?"drag":t.pts>2?"r3":t.pts===2?"r2":t.i===this.#n?"mine":"r1":"ouch":t.how!=="tackle"?t.how:e?t.sup?"sup":"tackle":t.i===this.#n?"caughtYou":"caughtMate"}frame(t,e){if(this.#r=t.sc,t.phase!=="raid")return;let n=t.players[this.#n];if(!n||!n.alive)return;let s=r=>{this.#i.has(r)||(this.#i.add(r),this.#e(r,1))};this.#o=n.st===et.free&&n.speed<.4?this.#o+e:0,t.raider===this.#n?n.st!==et.held&&(t.breath<.3?s("lowYou"):this.#o>2.2&&!t.players.some(r=>r.touched)&&s("idleYou")):n.team!==t.players[t.raider]?.team&&this.#o>3.5&&s("idleYou")}};var Wu=()=>Ee("lang")==="en",N=(i,t)=>Wu()?t:i,Jt=i=>Wu()?String(i):String(i).replace(/\d/g,t=>"০১২৩৪৫৬৭৮৯"[t]),um={পদ্মা:"Padma",মেঘনা:"Meghna","গ্রামের মাঠ":"Village field","ধান কাটা শেষ, খেলা শুরু":"The harvest is in. Game on!",কক্সবাজার:"Cox's Bazar","ঢেউয়ের পাশে হাডুডু":"Ha-du-du beside the waves","পুরান ঢাকা":"Old Dhaka","গলির ভিতর মহারণ":"A great battle in a small lane","সিলেটের চা বাগান":"Sylhet tea garden","চায়ের আগে এক দান":"One round before tea",সুন্দরবন:"Sundarbans","মামা কিন্তু দেখতেছে":"The tiger is watching",বল্টু:"Boltu","মন্টু মিয়া":"Montu Mia",কুদ্দুস:"Kuddus","টাইগার সুমন":"Tiger Sumon",মোখলেস:"Mokhles",গেদু:"Gedu",নান্টু:"Nantu",জব্বার:"Jabbar",হাশেম:"Hashem","রকি ভাই":"Rocky Bhai",শাকিল:"Shakil","বাবু ভাই":"Babu Bhai","লাল মিয়া":"Lal Mia",পল্টু:"Poltu",সোহাগ:"Sohag",মফিজ:"Mofiz",রাসেল:"Rasel",ঝন্টু:"Jhontu",কাশেম:"Kashem",মতিন:"Motin",জরিনা:"Jorina",টুনি:"Tuni",মর্জিনা:"Morjina",ফুলি:"Fuli",ময়না:"Moyna",শেফালি:"Shefali","নতুন মুখ":"New Face","পাড়ার খেলোয়াড়":"Local Player","মাঠের পোলা":"Field Regular",রেইডার:"Raider",পালোয়ান:"Strongman",ওস্তাদ:"Ustad","বাঘা ওস্তাদ":"Tiger Ustad","হাডুডু সম্রাট":"Ha-du-du Emperor","প্রথম জয়":"First win","একটা ম্যাচ জিতো":"Win a match","দশে দশ":"Perfect ten","১০টা ম্যাচ জিতো":"Win 10 matches","হাত লম্বা":"Long arms","মোট ৫০ জনরে ছোঁও":"Touch 50 players in all","আঠার হাত":"Glue hands","২৫ বার রেইডার ধরো":"Tackle a raider 25 times","পিছলা মাছ":"Slippery fish","২০ বার ছুইট্টা ফেরো":"Break free and get home 20 times","মাঠ সাফ":"Clean sweep","এক রেইডে ৩ জনরে ছোঁও":"Touch 3 players in one raid","থামায় কে":"Unstoppable","অনলাইনে টানা ৫ ম্যাচ জিতো":"Win 5 online matches in a row","বাঘের খাঁচা":"Tiger's cage","কঠিন BOT রে হারাও":"Beat the hard bots","রোজকার খেলোয়াড়":"Every day player","টানা ৭ দিন খেলো":"Play 7 days in a row"},Ie=i=>Wu()&&Object.hasOwn(um,i)?um[i]:i,Fn=i=>i.bot?Ie(i.name):i.name;function Xu(){document.documentElement.lang=Ee("lang"),document.title=N("হা-ডু-ডু: দম থাকলে আয়!","Ha-du-du: got the breath? Come and play!");let i=(t,e,n)=>{for(let s of document.querySelectorAll(`[data-${t}]`)){let r="bn"+t.replace("-","");s.dataset[r]??=e(s),n(s,N(s.dataset[r],s.getAttribute("data-"+t)))}};i("en",t=>t.innerHTML,(t,e)=>{t.innerHTML=e}),i("en-label",t=>t.getAttribute("aria-label"),(t,e)=>t.setAttribute("aria-label",e)),i("en-hint",t=>t.placeholder,(t,e)=>{t.placeholder=e})}var Yt=i=>document.getElementById(i),Bc=i=>{Ee("buzz")==="on"&&navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(i)},Ka=i=>i[Math.random()*i.length|0],Qa=class{constructor({roster:t,scene:e,skill:n}){this.sim=new Wa(t,{scene:e}),this.crew=new Ac(this.sim,{skill:n}),this.acc=0,this.local=!0,this.first=!0}get clock(){return this.sim.tick+this.acc/Zt}advance(t){for(this.first&&(this.first=!1,this.onSnap({...this.sim.snapshot(),ev:[]})),this.acc=Math.min(this.acc+t,.25);this.acc>=Zt&&!this.over;){this.acc-=Zt,this.onTick?.(),this.crew.update(),this.sim.step();let e=this.sim.drain();e.length&&this.crew.onEvents(e),this.onSnap({...this.sim.snapshot(),ev:e}),this.sim.phase==="end"&&(this.over=!0,this.onReport?.(this.sim.report()))}}input(t,e){let n=this.sim;if((e.x||e.z||e.a||e.d)&&n.human(t),!n.players[t].auto){n.move(t,e.x,e.z);for(let s=0;s<e.a;s++)n.attack(t);for(let s=0;s<e.d;s++)n.defend(t)}}emoji(t,e){this.sim.emoji(t,e)}},zc=class{constructor(t){this.net=t,this.off=-1/0,this.jit=1,this.idle=0,this.sent={}}get clock(){return performance.now()/1e3*30+this.off-2.2-Math.min(8,this.jit)}take(t){let e=t.k-performance.now()/1e3*30;e>this.off||this.off-e>45?this.off=e:this.off-=.004,this.jit=Math.max(this.jit*.985,this.off-e,.6),this.onSnap(t)}advance(){}input(t,e,n){let s=this.sent,r=Math.round(e.x*100)/100,a=Math.round(e.z*100)/100;this.idle++,(e.a||e.d||Math.abs(r-s.x)>.04||Math.abs(a-s.z)>.04||!(r||a)!=!(s.x||s.z)||this.idle>=(r||a?3:15))&&(this.idle=0,this.sent={x:r,z:a},this.net.send({t:"i",q:n,x:r,z:a,...e.a&&{a:e.a},...e.d&&{d:e.d}}))}emoji(t,e){this.net.send({t:"e",e})}},Yu=class{constructor(t,e){this.sim=new Wa(t),this.sim.emit=()=>{},this.me=this.sim.players[e],this.you=e,this.hist=[],this.q=0,this.on=!1}sync(t){let e=this.sim;e.raider=t.r,e.phase=t.ph,e.breath=t.br,t.p.forEach((c,h)=>{let u=e.players[h];u.alive=!!(c[4]&1),u.touched=!!(c[4]&2),h!==this.you&&(u.vx=(c[0]-u.x)*15,u.vz=(c[1]-u.z)*15,u.x=c[0],u.z=c[1],u.f=c[2],u.st=c[3])});let n=t.p[this.you],s=this.me;if(t.ph!=="raid"||!(n[4]&1)||n[4]&4||n[3]>=et.hold){this.on=!1;return}if(!this.on){this.on=!0,this.hist.length=0,Object.assign(s,{x:n[0],z:n[1],f:n[2],st:et.free,vx:0,vz:0,cdA:n[5],cdD:n[6],qa:0,qd:0});return}let r=this.hist.find(c=>c.q>=(t.ack|0));if(!r)return;let a=n[0]-r.x,o=n[1]-r.z,l=Math.hypot(a,o)>1.3?1:.22;s.x+=a*l,s.z+=o*l;for(let c of this.hist)c.x+=a*l,c.z+=o*l;this.hist=this.hist.filter(c=>c.q>=(t.ack|0))}tick(t){if(this.q++,this.on){let e=this.me;e.in.x=t.x,e.in.z=t.z,e.qa+=t.a,e.qd+=t.d,this.sim.stepPlayer(e,this.sim.players[this.sim.raider]),this.hist.push({q:this.q,x:e.x,z:e.z}),this.hist.length>90&&this.hist.shift()}return this.q}};function Zv(i,t,e){let n=i.players[t],s={...n,in:{x:e.x,z:e.z},qa:n.qa+e.a,qd:n.qd+e.d,stats:{...n.stats},dodged:!1},{grip:r,breath:a,events:o}=i;return i.events=[],i.stepPlayer(s,t===i.raider?s:i.players[i.raider]),Object.assign(i,{grip:r,breath:a,events:o}),s}var Ur={dead:5,full:26,leash:40},dm=.19,kc=class{constructor(){this.x=this.z=this.a=this.d=0,this.keys=new Set,this.on=!1,this.repeat=!1,this.down={a:0,d:0},this.next=0;let t=Yt("stick"),e=Yt("knob"),n=Yt("zone"),s=null,r=0,a=0,o=()=>{s=null,this.x=this.z=0,t.classList.remove("on"),t.style.left=t.style.top="",e.style.transform=""},l=()=>{t.style.left=`${r}px`,t.style.top=`${a}px`};n.addEventListener("pointerdown",u=>{s=u.pointerId,n.setPointerCapture(s),r=u.clientX,a=u.clientY,this.x=this.z=0,e.style.transform="",t.classList.add("on"),l(),u.preventDefault()}),n.addEventListener("pointermove",u=>{if(u.pointerId!==s)return;let d=u.clientX-r,p=u.clientY-a,g=Math.hypot(d,p);if(g>Ur.leash){let f=1-Ur.leash/g;r+=d*f,a+=p*f,d-=d*f,p-=p*f,g=Ur.leash,l()}let y=Math.min(1,Math.max(0,(g-Ur.dead)/(Ur.full-Ur.dead)))**.75;this.x=g?d/g*y:0,this.z=g?p/g*y:0,e.style.transform=`translate(${d}px,${p}px)`});for(let u of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(u,d=>{d.pointerId===s&&o()});this.buttons();let c={KeyW:"u",ArrowUp:"u",KeyS:"n",ArrowDown:"n",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},h={KeyJ:"a",Space:"a",KeyZ:"a",KeyK:"d",ShiftLeft:"d",ShiftRight:"d",KeyX:"d"};addEventListener("keydown",u=>{if(!this.on||u.target.tagName==="INPUT")return;c[u.code]&&(this.keys.add(c[u.code]),u.preventDefault()),h[u.code]&&(u.preventDefault(),u.repeat||this.press(h[u.code]));let d=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(u.code);d>=0&&!u.repeat&&this.onEmoji?.(d)}),addEventListener("keyup",u=>{c[u.code]&&this.keys.delete(c[u.code]),h[u.code]&&this.down[h[u.code]]&&this.release(h[u.code])}),this.reset=()=>{this.keys.clear(),this.a=this.d=0;for(let u of["a","d"])this.down[u]=1,this.release(u);o()},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()})}press(t){this[t]++,this.down[t]++,this.next=performance.now()/1e3+dm*1.6,Yt(t==="a"?"btnA":"btnD").classList.add("down")}release(t){this.down[t]=Math.max(0,this.down[t]-1),this.down[t]||Yt(t==="a"?"btnA":"btnD").classList.remove("down")}buttons(){let t=Yt("pads"),e=new Map,n=[],s=(a,o)=>{let l=null,c=o;for(let h of n){let u=Math.hypot(a.clientX-h.x,a.clientY-h.y)-h.r;u<c&&(c=u,l=h.b)}return l},r=(a,o)=>{e.set(a.pointerId,o),this.press(o),Bc(8)};t.addEventListener("pointerdown",a=>{a.preventDefault(),n=[["a","btnA"],["d","btnD"]].map(([l,c])=>{let h=Yt(c).getBoundingClientRect();return{b:l,x:h.x+h.width/2,y:h.y+h.height/2,r:h.width/2}});let o=s(a,this.repeat?1/0:34);o&&(t.setPointerCapture(a.pointerId),r(a,o))}),t.addEventListener("pointermove",a=>{let o=e.get(a.pointerId);if(!o)return;let l=s(a,-6);l&&l!==o&&(this.release(o),r(a,l))});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,o=>{let l=e.get(o.pointerId);l&&(e.delete(o.pointerId),this.release(l))});t.addEventListener("contextmenu",a=>a.preventDefault())}peek(){let t=this.x,e=this.z,n=this.keys;if(n.size){t=(n.has("r")?1:0)-(n.has("l")?1:0),e=(n.has("n")?1:0)-(n.has("u")?1:0);let s=Math.hypot(t,e)||1;t/=s,e/=s}return{x:t,z:e,a:this.a,d:this.d}}read(){let t=performance.now()/1e3;if(this.repeat&&t>=this.next)for(let n of["a","d"])this.down[n]&&(this[n]++,this.next=t+dm);let e=this.peek();return this.a=this.d=0,e}},Jv={touch:["ছুঁইছে!","টাচ!","লাগছে লাগছে!"],grab:["ধরছে!","জাপটাইয়া ধরছে!","ধর ধর ধর!"],free:["ছুইট্টা গেছে!","পিছলা মাছ!","ছুটছে রে!"],r1:["ফিরছে! +১","পয়েন্ট!"],r2:["এক ঢিলে দুই পাখি!","ডাবল আউট!"],r3:["পুরা মাঠ সাফ!","কী দেখাইলো ভাই!"],drag:["টাইনা লইয়া গেছে!","ঘাড়ে কইরা ফিরছে!"],tackle:["ধরা খাইছে!","মাটিতে শোয়াইছে!","আইজকা যাইতে দিমু না!"],sup:["সুপার ধরা! +২"],breath:["দম শেষ!","ফুস... দম গেছে!"],dod:["মরা-বাঁচা রেইডে মরা!"],empty:["খালি হাতে ফেরত","কিছুই হইলো না"],lona:["লোনা! পুরা দল আউট +২"]},Kv={touch:["Got one!","Touch!","That one counts!"],grab:["Grabbed!","Got a grip!","Hold on, hold on!"],free:["Broke free!","Slippery fish!","And away!"],r1:["Home safe! +1","Point!"],r2:["Two in one go!","Double out!"],r3:["Clean sweep!","What a raid!"],drag:["Dragged them home!","Carried them back!"],tackle:["Caught!","Flat on the ground!","Not today!"],sup:["Super tackle! +2"],breath:["Out of breath!","Pfff... no breath left!"],dod:["Do or die, and died!"],empty:["Home with nothing","Nobody touched"],lona:["Lona! Whole team out +2"]},jv={raider:"Go in, <b>touch</b> someone, and get back before your breath ends!",back:"Got one! Now <b>run home!</b>",held:"Push! <b>Hold the button</b>, or tap fast for more power. <b>Touch the line</b> and you are safe!",defend:"Stay out of reach, and when you see a chance, <b>grab!</b>",touched:"You were touched! If the raider gets home you are out. <b>Stop them!</b>",pile:"The raider is held. <b>Grab on too!</b>",hold:"Do not let go. <b>Keep pressing!</b>",mate:"<b>Shout!</b> It gives your raider more breath",out:"You are out. When your team scores, <b>you come back first</b>",out2:"You are out. Players come back one at a time, and <b>one is ahead of you</b>",revived:"You are back! Look left to see <b>when it is your turn</b>"},Qv={raider:"ওদের ঘরে ঢুকে <b>ছুঁয়ে</b> ফিরে আয়, দম থাকতে!",back:"ছুঁইছস! এইবার <b>ঘরে ফির!</b>",held:"চাপ! <b>চাইপা ধরলেও</b> হয়, জলদি টিপলে জোর বেশি। <b>দাগ ছুঁইলেই</b> বাঁচা!",defend:"হাত থেকে বাঁচ, সুযোগ বুঝে <b>ধর!</b>",touched:"তোরে ছুঁইছে! ও ফিরলে তুই আউট, <b>আটকা!</b>",pile:"জাপটাইয়া ধরছে, <b>তুইও ধর!</b>",hold:"ছাড়িস না, <b>চাইপা ধইরা রাখ!</b>",mate:"<b>চিল্লা!</b> তোর চিৎকারে দম বাড়ে",out:"তুই আউট। দল পয়েন্ট পাইলেই <b>তুই আগে ফিরবি</b>",out2:"তুই আউট। দল পয়েন্ট পাইলে এক এক কইরা ফেরে, <b>তোর আগে আরেকজন আছে</b>",revived:"মাঠে ফিরছস! বামে দেখ <b>কখন তোর পালা</b>"},tM={touch:'<path d="M22 50c-6-8-10-14-13-20-2-4 3-7 6-3l6 8V12c0-5 7-5 7 0v14-18c0-5 7-5 7 0v18-15c0-5 7-5 7 0v17-10c0-5 7-5 7 0v20c0 12-7 20-17 20-5 0-8-3-10-8z"/>',grab:'<path d="M8 20c0-6 7-6 8-1l2 9 1-16c0-5 7-5 7 0l1 14 3-10c2-5 8-3 7 2l-3 17 5-6c4-4 9 0 6 5L36 48c-3 5-7 8-13 8C13 56 9 48 9 40z"/><path d="M50 10l7-6M54 20h9M46 4V0" stroke-width="5" stroke-linecap="round" class="ln"/>',hop:'<path d="M30 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM22 24l14-1 11-8 4 5-12 11-3 8 11 5-3 14-7-1 1-9-15-7-9 10-9-2 1-6 6 1 8-10 1-8-7 5-6 8-5-4 7-11z"/><path d="M8 60h14M38 62h16" stroke-width="4" stroke-linecap="round" class="ln"/>',shout:'<path d="M6 24h12L44 8v48L18 40H6z"/><path d="M51 20c5 6 5 18 0 24M57 12c9 10 9 30 0 40" fill="none" stroke-width="5" stroke-linecap="round" class="ln"/>',mash:'<path d="M12 34c-5-2-6-9 0-10 0-6 7-8 10-4 2-5 9-5 11 0 4-3 10-1 10 5 6 0 8 7 5 13l-5 14c-2 5-6 7-12 7h-6c-6 0-9-4-11-9z"/><path d="M8 12L3 6M28 8V1M48 12l5-6" stroke-width="5" stroke-linecap="round" class="ln"/>'},eM=i=>`<svg viewBox="0 0 64 64" aria-hidden="true">${tM[i]}</svg>`,nM={raider:[["touch","ছোঁ!","Touch!"],["hop","লাফ","Jump"]],defend:[["grab","ধর!","Grab!"],["hop","লাফ","Jump"]],mash:[["mash","চাপ!","Push!"]],shout:[["shout","চিল্লা!","Shout!"]]},fm=12,pm=()=>N("বনাম","versus"),ja=()=>N(Jv,Kv),to=class{constructor({world:t,controls:e,source:n,roster:s,you:r,scene:a,demo:o=!1,onEnd:l}){Object.assign(this,{world:t,controls:e,source:n,roster:s,you:r,demo:o,onEnd:l}),this.team=r%2,this.buf=[],this.acc=0,this.raider=-1,this.last=null,this.winner=-1,this.done=-1,this.chantAt=0,this.heartAt=0,this.pad="",this.hintKey="",this.off={x:0,z:0},this.shown=null,this.want={a:0,d:0},this.cd=[0,0],this.speeds=new Float32Array(8),t.setScene(a),t.setPlayers(s,r),n.local||(this.pre=new Yu(s,r)),n.onSnap=c=>this.push(c),n.local&&!o&&(n.onTick=()=>n.input(r,this.command())),o||(this.setupHud(a),this.talk=new Oc({say:Fc,you:r,scene:a}))}push(t){if(this.buf.length&&t.k<=this.buf.at(-1).k)if(t.k<this.buf.at(-1).k-60)this.buf.length=0;else return;this.buf.push(t),this.buf.length>60&&this.buf.shift(),this.pre?.sync(t)}setupHud(t){let e=Yt("tags");e.replaceChildren(),this.tags=this.roster.map((o,l)=>{let c=document.createElement("div");c.className=`tag t${l%2}${l===this.you?" me":""}`;let h=document.createElement("span");if(h.textContent=Fn(o),c.append(h),o.bot){let d=document.createElement("i");d.textContent="BOT",c.append(d)}let u=document.createElement("em");return c.append(u),e.append(c),{el:c,e:u,t:0,bot:o.bot}}),this.syllables();for(let o of[0,1])Yt("pips"+o).innerHTML="<i></i>".repeat(4),Yt("sc"+o).textContent=Jt(0);Yt("hud").className=`me${this.team}`,Yt("call").className="",Yt("hint").classList.remove("on"),Yt("raidNo").textContent=pm();let n=Yt("vs");n.replaceChildren();let s=document.createElement("h2");s.textContent=Ie(Nn[t].name);let r=document.createElement("p");r.textContent=Ie(Nn[t].sub),n.append(s,r);let a=document.createElement("div");a.className="cols";for(let o of[this.team,1-this.team]){let l=document.createElement("div");l.className=`t${o}`;let c=document.createElement("strong");c.textContent=Ie(Ei[o].name),l.append(c),this.roster.forEach((h,u)=>{if(u%2!==o)return;let d=document.createElement("span");d.textContent=Fn(h)+(h.bot?" · BOT":""),u===this.you&&(d.className="you"),l.append(d)}),a.append(l)}n.append(a),n.classList.add("on"),Yt("hud").classList.add("intro"),this.score=[0,0]}syllables(){Yt("du").innerHTML=`<b>${N("হা","Ha")}</b>`+`<b>${N("ডু","du")}</b>`.repeat(fm),this.du=[...Yt("du").children]}relabel(){this.demo||(this.tags.forEach((t,e)=>{t.el.firstChild.textContent=Fn(this.roster[e])}),this.syllables(),this.pad=this.hintKey=this.turnKey="",this.no=-1,this.score=[-1,-1])}sample(){let t=this.source.clock-(this.source.local?1:0),e=this.buf;if(!e.length)return null;let n=e.length-1;for(;n>0&&e[n].k>t;)n--;let s=e[n],r=e[n+1]??s,a=r===s?0:Math.max(0,Math.min(1,(t-s.k)/(r.k-s.k)));for(let l of e)if(l.k<=t&&l.k>this.done&&(this.done=l.k,l.ev))for(let c of l.ev)this.event(c),this.talk?.event(c);return{players:s.p.map((l,c)=>{let h=r.p[c],u=h[2]-l[2];u=Math.atan2(Math.sin(u),Math.cos(u));let d=r===s?0:Math.hypot(h[0]-l[0],h[1]-l[1])/(r.k-s.k)*30;return this.speeds[c]+=(d-this.speeds[c])*.3,{team:c%2,x:l[0]+(h[0]-l[0])*a,z:l[1]+(h[1]-l[1])*a,f:l[2]+u*a,st:(a>.5?h:l)[3],speed:this.speeds[c],alive:!!(l[4]&1),touched:!!(l[4]&2),auto:!!(l[4]&4),cdA:l[5],cdD:l[6]}}),phase:s.ph,pt:s.pt-(t-s.k)*Zt,raider:s.r,breath:(s.br+(r.br-s.br)*a)/ji,grip:s.gr+(r.gr-s.gr)*a,hold:s.ht||0,dd:!!s.dd,sc:s.sc,n:s.n,q:s.q,you:this.you,demo:this.demo,last:this.last,winner:this.winner}}frame(t){for(this.acc=Math.min(this.acc+t,.2);this.acc>=Zt;)if(this.acc-=Zt,this.pre){let n=this.command();this.source.input(this.you,n,this.pre.tick(n))}this.source.advance(t);let e=this.sample();e&&(this.demo||this.mine(e,t),this.speedFix(e),this.world.frame(t,e),this.demo||(this.hud(e,t),this.sound(e,t)),this.v=e)}self(){let t=this.pre?this.pre.sim:this.source.sim,e=t.players[this.you];return t.phase==="raid"&&e.alive&&e.st<et.hold&&!e.auto&&(!this.pre||this.pre.on)?{sim:t,me:e}:null}command(t=!0){let e=t?this.controls.read():this.controls.peek(),n=this.world.flip,s=this.self();if(e.x*=n,e.z*=n,!s||this.pad==="shout"||this.pad==="mash")return t&&(this.want.a=this.want.d=0),e;for(let[r,a]of[["a",s.me.cdA],["d",s.me.cdD]]){let o=e[r]?.35:this.want[r],l=o>0&&a<=Zt&&s.me.st===et.free;e[r]=l?1:0,t&&(this.want[r]=l?0:o-Zt)}return e}mine(t,e){let n=t.players[this.you],s=this.self(),r=n.x,a=n.z,o=0,l=0;if(s){let{me:h}=s,u=Zv(s.sim,this.you,this.command(!1)),d=Math.min(1,(this.pre?this.acc:this.source.acc)/Zt),p=Math.atan2(Math.sin(u.f-h.f),Math.cos(u.f-h.f));o=(u.x-h.x)/Zt,l=(u.z-h.z)/Zt,r=h.x+o*Zt*d,a=h.z+l*Zt*d,Object.assign(n,{f:h.f+p*d,st:u.st,speed:Math.hypot(o,l),cdA:h.cdA,cdD:h.cdD}),u.st!==this.mySt&&(u.st===et.lunge||u.st===et.dive||u.st===et.dodge)&&Ae(u.st===et.dodge?"dodge":"lunge"),this.mySt=u.st}else this.mySt=-1;this.shown&&(s&&this.wasLive?(this.off.x-=r-this.at.x-o*e,this.off.z-=a-this.at.z-l*e):!!s!==this.wasLive&&(this.off.x=this.shown.x-r,this.off.z=this.shown.z-a)),this.wasLive=!!s,this.at={x:r,z:a};let c=Math.exp((this.pre?-12:-22)*e);this.off.x*=c,this.off.z*=c,n.x=r+this.off.x,n.z=a+this.off.z,this.shown={x:n.x,z:n.z}}speedFix(t){for(let e of t.players)(e.st===et.held||e.st===et.hold)&&(e.speed=0)}event(t){let e=this.world,n=this.you,s=r=>r===n;switch(t.k){case"raid":if(this.raider=t.i,this.last=null,this.demo)break;im(),Yt("vs").classList.remove("on"),Yt("hud").classList.remove("intro"),this.call(t.dd?N("মরা-বাঁচা রেইড!","Do-or-die raid!"):s(t.i)?N("তোর দান!","Your raid!"):N(`${Fn(this.roster[t.i])} আসতেছে`,`${Fn(this.roster[t.i])} is coming`),t.dd?"bad":`t${t.i%2}`,1.3),Ae("whistle"),s(t.i)&&Bc([40,40,40]);break;case"touch":if(e.burst(t.j,"#ffe600"),e.shake=.6,this.demo)break;Ae("touch"),this.call(Ka(ja().touch),"good",.7),(s(t.i)||s(t.j))&&Bc(30);break;case"grab":if(e.shake=1,e.dustAt(e.chars[t.j].root.position.x,e.chars[t.j].root.position.z,14,1.3),this.demo)break;Ae("grab"),this.call(Ka(ja().grab),"bad",.9),(s(t.i)||s(t.j))&&Bc(60);break;case"join":e.shake=.7,this.demo||Ae("grab");break;case"free":if(e.burst(t.i,"#7af0ff"),this.demo)break;Ae("free"),this.call(Ka(ja().free),"good",.9);break;case"miss":this.demo||Ae("miss");break;case"lunge":case"dodge":case"dive":!this.demo&&!(s(t.i)&&this.wasLive)&&Ae(t.k==="dodge"?"dodge":"lunge");break;case"mash":this.demo||Ae("mash");break;case"cheer":e.chars[t.i]?.cheer(),s(t.i)&&!this.demo&&(Ae("tap"),Yt("du").classList.remove("up"),Yt("du").offsetWidth,Yt("du").classList.add("up"));break;case"emoji":if(this.demo)break;{let r=this.tags[t.i];r.e.textContent=_c[t.e]??"",r.t=2.2,r.e.classList.remove("pop"),r.e.offsetWidth,r.e.classList.add("pop"),Ae("emoji")}break;case"result":{if(this.last=t,t.team>=0&&e.confetti(t.lona?80:26),this.demo)break;let r=t.team===this.team,a=t.how==="touch"?"r"+Math.min(3,t.pts):t.sup?"sup":t.how;this.call(t.lona?Ka(ja().lona):Ka(ja()[a]),t.team<0?"":r?"good":"bad",2,t.team<0?"":`${Ie(Ei[t.team].name)} +${Jt(t.pts+(t.lona?2:0))}`),Ae(t.team<0?"aww":r?"cheer":"aww");break}case"revive":s(t.i)&&(this.backT=3);break;case"golden":this.demo||this.call(N("সমান সমান! সোনালি রেইড","All square! Golden raid"),"good",1.6);break;case"end":if(this.winner=t.w,this.demo)break;e.confetti(140),Ae(t.w===this.team||t.w<0?"win":"lose"),this.call(t.w<0?N("ড্র! কেউ কারো চেয়ে কম না","A draw! Nobody gave in"):t.w===this.team?N("জিতছি রে!","We won!"):N("আইজকা হাইরা গেলাম","We lost this one"),t.w===this.team?"good":"bad",3);break;default:}}call(t,e,n,s=""){let r=Yt("call");r.replaceChildren();let a=document.createElement("b");if(a.textContent=t,r.append(a),s){let o=document.createElement("small");o.textContent=s,r.append(o)}r.className="",r.offsetWidth,r.className=`on ${e}`,this.callT=n}hud(t,e){this.callT>0&&(this.callT-=e)<=0&&Yt("call").classList.remove("on");let n={};this.tags.forEach((y,f)=>{let m=this.world.headAt(f,n);y.el.style.transform=`translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px)`,y.el.classList.toggle("out",!t.players[f].alive),y.el.classList.toggle("pile",f!==this.you&&t.players[f].st===et.hold),y.t>0&&(y.t-=e)<=0&&(y.e.textContent="");let _=t.players[f].auto&&!y.bot;_!==y.auto&&(y.auto=_,y.el.classList.toggle("auto",_))});for(let y of[0,1])if(t.sc[y]!==this.score[y]){this.score[y]=t.sc[y];let f=Yt("sc"+y);f.textContent=Jt(t.sc[y]),f.classList.remove("pop"),f.offsetWidth,f.classList.add("pop")}let s=[0,0];t.players.forEach(y=>{y.alive&&s[y.team]++});let r=`${s}`;if(r!==this.pipSig){this.pipSig=r;for(let y of[0,1])[...Yt("pips"+y).children].forEach((f,m)=>f.classList.toggle("on",m<s[y]))}t.n!==this.no&&(this.no=t.n,Yt("raidNo").textContent=t.n>Qi?N("সোনালি রেইড","Golden raid"):t.n?`${N("রেইড","Raid")} ${Jt(t.n)}/${Jt(Qi)}`:pm()),this.turns(t);let a=t.phase==="raid";Yt("dom").classList.toggle("on",a||t.phase==="ready");let o=t.breath*(fm+1);this.du.forEach((y,f)=>{y.style.opacity=f<Math.floor(o)?1:f<o?.25+o%1*.75:.16}),Yt("dom").classList.toggle("low",a&&t.breath<.28),Yt("vig").style.opacity=a&&t.breath<.28?(.28-t.breath)*2.6:0;let l=t.players[this.you],c=t.raider>=0?t.players[t.raider]:null,h=c?.st===et.held&&a;Yt("grip").classList.toggle("on",h),h&&(Yt("gripBar").style.transform=`scaleX(${Math.max(.02,Math.min(1,t.grip))})`,Yt("gripT").textContent=t.hold>0?Jt(Math.ceil(t.hold)):"");let u,d="";!c||t.phase==="intro"||t.phase==="end"?u=this.pad||"defend":l.alive?t.raider===this.you?(u=l.st===et.held?"mash":"raider",d=l.st===et.held?"held":t.players.some(y=>y.touched)?"back":"raider"):c.team===this.team?(u="shout",d="mate"):(u=l.st===et.hold?"mash":"defend",d=l.st===et.hold?"hold":h?"pile":l.touched?"touched":"defend"):(u="shout",d=t.q&&t.q.slice(this.team*4,this.team*4+4).replace(/./g,y=>t.players[y].alive?"":y)[0]!==String(this.you)?"out2":"out"),!a&&t.phase!=="ready"&&(d=""),this.backT>0&&(this.backT-=e,!a&&l.alive&&t.raider!==this.you&&(d="revived")),u!==this.pad&&(this.pad=u,this.controls.repeat=u==="mash"||u==="shout",nM[u].forEach(([y,f,m],_)=>{Yt(_?"btnD":"btnA").innerHTML=`${eM(y)}<span>${N(f,m)}</span><kbd>${_?"K":"J"}</kbd>`}),Yt("pads").className=u);let p=u==="raider"||u==="defend",g=p&&a&&l.st===et.free?this.chance(t,l,c,u):[];[["btnA",l.cdA,1.2],["btnD",l.cdD,1.25]].forEach(([y,f,m],_)=>{let T=Yt(y),S=p?Math.min(1,f/m):0;S!==this.cd[_]&&(this.cd[_]=S,T.style.setProperty("--cd",S)),T.classList.toggle("cool",S>0),T.classList.toggle("now",!S&&!!g[_])}),d!==this.hintKey?(this.hintKey=d,this.hintT=3.4,d&&(Yt("hint").innerHTML=N(Qv,jv)[d]),Yt("hint").classList.toggle("on",!!d)):this.hintT>0&&(this.hintT-=e)<=0&&Yt("hint").classList.remove("on")}chance(t,e,n,s){let r=o=>Math.hypot(o.x-e.x,o.z-e.z);if(s==="defend")return[r(n)<1.8,!e.touched&&r(n)<(n.st===et.lunge?2.2:1.1)];let a=t.players.filter(o=>o.team!==e.team&&o.alive);return[a.some(o=>!o.touched&&r(o)<2),a.some(o=>o.st===et.dive&&r(o)<2.4)]}turns(t){if(!t.q)return;let e=[...t.q.slice(this.team*4,this.team*4+4)].map(Number),n=t.phase==="ready"||t.phase==="raid"?t.raider:-1,s=`${e}|${n}|${e.map(o=>t.players[o].alive)}`;if(s===this.turnKey)return;this.turnKey=s,e.includes(n)&&e.unshift(...e.splice(e.indexOf(n),1));let r=0,a=document.createElement("h4");a.textContent=N("রেইডের পালা","Raid order"),Yt("turns").replaceChildren(a,...e.map(o=>{let l=document.createElement("div"),c=document.createElement("img"),h=document.createElement("span"),u=t.players[o].alive;l.className=`${o===this.you?"you":""} ${o===n?"now":""} ${u?"":"out"}`,c.src=Ci(this.roster[o].look,this.team),c.alt=Fn(this.roster[o]);let d=N("তুই","You"),p=o===this.you?d:Fn(this.roster[o]);return h.textContent=u?o===n?`${o===this.you?d:""} ${N("এখন","now")}`:`${Jt(++r)} ${p}`:`${o===this.you?d:""} ${N("আউট","out")}`,l.append(c,h),l}))}sound(t,e){$a(this.world.heat),this.talk.frame(t,e),t.phase==="raid"&&((this.chantAt-=e)<=0&&(this.chantAt=nm(t.breath,t.raider===this.you?1:.7)),t.breath<.28&&(this.heartAt-=e)<=0&&(this.heartAt=.72,Ae("heart")))}stop(){this.over=!0,this.demo||(Pi(),Yt("tags").replaceChildren(),Yt("turns").replaceChildren(),Yt("vs").classList.remove("on"),Yt("call").className="",Yt("vig").style.opacity=0)}};var is="#c4122f",Kn="#1c2561",Gc="#ffe27a",$u=i=>i.afk>25;function iM(i){let t=new Set,e=[],n=(s,r,a,o)=>{let l=i.players.filter(c=>!t.has(c.i)&&!$u(c)).sort((c,h)=>a(h)-a(c))[0];l&&a(l)>=o&&(t.add(l.i),e.push({title:s,why:r(l),p:l}))};return n(N("দমের রাজা","King of breath"),s=>N(`${Jt(s.touches)} জনরে ছুঁইয়া আউট`,`touched ${s.touches} players out`),s=>s.touches,2),n(N("লোহার হাত","Iron hands"),s=>N(`${Jt(s.tackles)} বার ধরছে`,`${s.tackles} tackles`),s=>s.tackles,2),n(N("পিছলা মাছ","Slippery fish"),s=>N(`${Jt(s.escapes+s.dodges)} বার হাত ফসকাইছে`,`slipped away ${s.escapes+s.dodges} times`),s=>s.escapes+s.dodges,2),n(N("মাঠের খাম্বা","Lamp post"),s=>N(`${Jt(s.stillPct)}% সময় খাড়ায়া ছিল`,`stood still ${s.stillPct}% of the time`),s=>s.stillPct,35),n(N("বেঞ্চের মালিক","Owner of the bench"),s=>N(`${Jt(s.outs)} বার আউট`,`out ${s.outs} times`),s=>s.outs,3),n(N("চিল্লানি মাস্টার","Loudest voice"),s=>N(`${Jt(s.cheers)} টা চিৎকার`,`${s.cheers} shouts`),s=>s.cheers,12),e.slice(0,4)}var sM=i=>i.players.filter(t=>!$u(t)).sort((t,e)=>e.pts*3+e.escapes+e.dodges-(t.pts*3+t.escapes+t.dodges))[0];function rM(i,t){let e=i.players[t],n=i.winner===e.team,s=e.name;return $u(e)?N(`${s} মাঠে ঘুমাইয়া পড়ছিল!`,`${s} fell asleep on the field!`):e.pts>=8&&n?N(`${s} একাই মাঠ কাঁপাইলো!`,`${s} shook the field alone!`):e.pts>=8?N(`${s} একা লড়ছে, দল ঘুমাইছে!`,`${s} fought, the team slept!`):e.stillPct>=55?N(`${s} সারা খেলা খাম্বার মতো খাড়া!`,`${s} stood there like a lamp post!`):e.outs>=4?N(`${s} মাঠে কম, বেঞ্চে বেশি!`,`${s} saw more bench than field!`):e.clutch?N(`${s} ফিরলো শেষ নিঃশ্বাসে!`,`${s} got home on the last breath!`):e.tackles>=3?N(`${s}-এর হাতে পড়লে রক্ষা নাই!`,`Nobody escapes ${s}!`):i.winner<0?N("সমানে সমান, কেউ ছাড়ে নাই!","All square, nobody gave in!"):n?N(`${s}-এর দলের বিরাট জয়!`,`A big win for ${s}'s team!`):N(`${s}-এর দল হারছে, কিন্তু ডরায় নাই!`,`${s}'s team lost, but never hid!`)}var aM=i=>new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i});async function mm(i,t,e){await Promise.all([document.fonts.load("80px Galada",N("হা","Ha")),document.fonts.load('800 40px "Baloo Da 2"',"হাHa"),document.fonts.load('500 40px "Baloo Da 2"',"হাHa")]).catch(()=>{});let n=document.createElement("canvas");n.width=1080,n.height=1350;let s=n.getContext("2d"),r=(g,y,f,m,_,T='800 # "Baloo Da 2"',S="center",E=980)=>{s.fillStyle=_,s.textAlign=S,s.textBaseline="alphabetic";do s.font=T.replace("#",`${m}px`),m*=.96;while(s.measureText(g).width>E&&m>14);return s.fillText(g,y,f),m},a="# Galada",o='800 # "Baloo Da 2"',l='500 # "Baloo Da 2"';s.fillStyle=Gc,s.fillRect(0,0,1080,1350);for(let g=0;g<1500;g++)s.fillStyle=g%3?"rgba(120,80,0,.07)":"rgba(255,255,255,.25)",s.fillRect(Math.random()*1080,Math.random()*1350,2+Math.random()*3,1+Math.random()*2);s.fillStyle="rgba(120,80,0,.08)",s.fillRect(0,674,1080,3),s.fillRect(539,0,2,1350),s.strokeStyle=is,s.lineWidth=10,s.strokeRect(26,26,1028,1298),s.strokeStyle=Kn,s.lineWidth=3,s.strokeRect(42,42,996,1266),s.save(),s.beginPath(),s.rect(44,330,992,470),s.clip(),s.translate(540,640);for(let g=0;g<36;g+=2)s.fillStyle="rgba(196,18,47,.15)",s.beginPath(),s.moveTo(0,0),s.arc(0,0,900,g*Math.PI/18,(g+1)*Math.PI/18),s.fill();s.restore(),r(N("ভাইসব! ভাইসব! ভাইসব!","BROTHERS! SISTERS! EVERYONE!"),540,104,42,Kn,o),r(N("বিরাট হা-ডু-ডু খেলা","The Great Ha-du-du"),540,214,108,is,a),r(N(`স্থান: ${Nn[i.scene].name}  ·  ফলাফল প্রকাশ`,`At: ${Ie(Nn[i.scene].name)}  ·  The result is out`),540,270,34,Kn,o),s.fillStyle=Kn,s.fillRect(44,296,992,78),r(rM(i,t),540,351,48,Gc,o,"center",950);let c=sM(i),h=await aM(Ci(c.look,c.team,!0));h&&s.drawImage(h,330,372,420,420);for(let g of[0,1]){let y=g?880:200;r(Ie(Ei[g].name),y,480,66,g?Kn:is,a,"center",270),r(Jt(i.score[g]),y,660,190,g?Kn:is,o,"center",290),i.winner===g&&(s.save(),s.translate(y,722),s.rotate(-.06),s.fillStyle=g?Kn:is,s.fillRect(-105,-36,210,54),r(N("বিজয়ী","Winner"),0,5,42,Gc,o),s.restore())}s.fillStyle=is,s.fillRect(44,790,992,66),r(`${N("ম্যাচের সেরা","Best player")}: ${Fn(c)}${c.bot?" (BOT)":""}  ·  ${Jt(c.pts)} ${N("পয়েন্ট","points")}`,540,837,40,Gc,o,"center",950);let u=iM(i),d=912;for(let g of u){r(g.title,76,d,44,is,a,"left",270),r(Fn(g.p)+(g.p.bot?" (BOT)":""),356,d,40,Kn,o,"left",290),r(g.why,1004,d,34,Kn,l,"right",340),s.fillStyle="rgba(28,37,97,.35)";for(let y=76;y<1004;y+=12)s.fillRect(y,d+20,5,2);d+=72}let p=i.players[t];return d=1204,s.fillStyle="rgba(196,18,47,.14)",s.fillRect(44,1148,992,80),r(N(`${p.name}: ${Jt(p.pts)} পয়েন্ট, ${Jt(p.touches)} ছোঁয়া, ${Jt(p.tackles)} ধরা, ${Jt(p.outs)} আউট, ${Jt(p.dist)} মিটার দৌড়`,`${p.name}: ${p.pts} points, ${p.touches} touches, ${p.tackles} tackles, ${p.outs} outs, ran ${p.dist} metres`),540,d,34,Kn,o,"center",940),r(N("দম থাকলে আয়!","Got the breath?"),76,1290,50,is,a,"left",400),r(e,1004,1286,32,Kn,o,"right",520),n}function gm(i,t){let e=document.createElement("table");e.innerHTML=`<thead><tr>${N(["খেলোয়াড়","পয়েন্ট","ছোঁয়া","ধরা","আউট","খাড়ায়া ছিল"],["Player","Points","Touches","Tackles","Outs","Stood still"]).map(s=>`<th>${s}</th>`).join("")}</tr></thead>`;let n=document.createElement("tbody");for(let s of[...i.players].sort((r,a)=>a.pts-r.pts||a.tackles-r.tackles)){let r=document.createElement("tr");r.className=`t${s.team}${s.i===t?" you":""}`;let a=document.createElement("td"),o=document.createElement("span");o.textContent=Fn(s),a.append(o);let l=s.bot?"BOT":s.left?N("চলে গেছে","left"):s.afk>8?`AFK ${Jt(s.afk)} ${N("সে.","s")}`:"";if(l){let h=document.createElement("i");h.textContent=l,a.append(h)}r.append(a);for(let h of[s.pts,s.touches,s.tackles,s.outs]){let u=document.createElement("td");u.textContent=Jt(h),r.append(u)}let c=document.createElement("td");c.textContent=`${Jt(s.stillPct)}%`,s.stillPct>=45&&(c.className="lazy"),r.append(c),n.append(r)}return e.append(n),e}var oM={user_taken:"এই ইউজারনেম আরেকজন নিয়া নিছে",bad_user:"ইউজারনেম: ৩ থেকে ১৬টা ইংরেজি ছোট অক্ষর, সংখ্যা বা _",short_password:"পাসওয়ার্ড কমপক্ষে ৮ অক্ষর",easy_password:"পাসওয়ার্ড বেশি সোজা, আরেকটা দাও",bad_password:"পাসওয়ার্ডটা ঠিক নাই",wrong_login:"ইউজারনেম বা পাসওয়ার্ড মিলে নাই",wrong_code:"ইউজারনেম বা কোড মিলে নাই",slow_down:"বেশি বার চেষ্টা হইছে, একটু পরে আসো",log_in:"আবার লগইন করো",offline:"লগইনের সার্ভার পাওয়া যাইতেছে না, একটু পরে দেখো",bad_login:"Google দিয়া ঢোকা হয় নাই, আবার চেষ্টা করো"},lM={user_taken:"Somebody already has that username",bad_user:"Username: 3 to 16 small letters, numbers or _",short_password:"The password needs at least 8 characters",easy_password:"That password is too easy. Try another",bad_password:"That password is not right",wrong_login:"The username or password does not match",wrong_code:"The username or code does not match",slow_down:"Too many tries. Come back in a little while",log_in:"Please log in again",offline:"The login server cannot be reached. Try again in a little while",bad_login:"The Google sign-in did not work. Please try again"},ss=i=>N(oM[i],lM[i])??N("কিছু একটা গোলমাল হইছে, আবার চেষ্টা করো","Something went wrong. Please try again"),Hc=class{#e;#n;#t;#r=null;#o=null;constructor(t,e){this.#e=t,this.#n=e,this.#t=t&&e.get("token")||"",this.onChange=()=>{}}get on(){return this.#e!==""}get in(){return this.#t!==""}get me(){return this.#r}async#i(t,e){let n,s=AbortSignal.timeout?.(2e4);try{n=await fetch(this.#e+t,{method:e?"POST":"GET",credentials:"omit",signal:s,headers:{...e&&{"Content-Type":"application/json"},...this.#t&&{Authorization:`Bearer ${this.#t}`}},body:e&&JSON.stringify(e)})}catch{throw new Error("offline")}let r=await n.json().catch(()=>({error:"offline"}));if(n.ok)return r;throw r.error==="log_in"&&this.#l("",null),new Error(r.error??"broken")}#l(t,e){this.#t=t,this.#n.set("token",t),this.#r=e,this.onChange(e)}async#c(t,e){let n=await this.#i(t,e);return this.#l(n.token,n.me),await this.flush().catch(()=>{}),n}signUp(t){return this.#c("/signup",t)}logIn(t){return this.#c("/login",t)}recover(t){return this.#c("/recover",t)}google(t){return this.#c("/google",t)}async logOut(){let t=this.#i("/logout",{}).catch(()=>{});this.#l("",null),await t}async delete(){await this.#i("/delete",{}),this.#l("",null)}async refresh(){this.in&&(this.#r=(await this.#i("/me")).me,this.onChange(this.#r),await this.flush())}async dress(t,e){this.in&&(this.#r=(await this.#i("/me",{name:t,look:e})).me)}async top(){return this.#i("/top")}get#s(){try{let t=JSON.parse(this.#n.get("receipts"));return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}keep(t){this.on&&t&&this.#n.set("receipts",JSON.stringify([...this.#s,t].slice(-10)))}flush(){return this.#o??=this.#a().finally(()=>{this.#o=null})}async#a(){let t=null;for(;this.in&&this.#s.length;){let e=this.#s[0];try{t=this.#h(await this.#i("/match",{receipt:e}))}catch(n){if(!["bad_receipt","old_receipt","used_receipt"].includes(n.message))throw n}this.#n.set("receipts",JSON.stringify(this.#s.filter(n=>n!==e)))}return t}async solo(t,e,n){return this.in?this.#h(await this.#i("/match",{level:t,won:e,pts:n.pts,touches:n.touches,tackles:n.tackles,escapes:n.escapes,best:n.best})):null}#h(t){return this.#r=t.me,this.onChange(t.me),t}};function at(i,t,...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t??{}))r!==void 0&&r!==!1&&(s==="class"?n.className=r:s in n&&s!=="list"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...e.flat().filter(s=>s!=null&&s!==!1)),n}var Zu=(i,t)=>at("img",{class:"mug",src:Ci(i,0),alt:"",width:t,height:t});async function cM(i){try{return await navigator.clipboard.writeText(i),!0}catch{return!1}}var Vc=class{#e=document.getElementById("panel");#n=document.getElementById("panelBody");#t;#r;#o;#i;#l;#c;constructor({account:t,toast:e,dress:n,renderGoogle:s,set:r,run:a}){this.#t=t,this.#r=e,this.#o=n,this.#i=s,this.#l=r,this.#c=a,document.getElementById("panelX").addEventListener("click",()=>this.#e.close()),this.#e.addEventListener("click",o=>{o.target===this.#e&&this.#e.close()}),this.#e.addEventListener("close",()=>{this.#e.open||this.#n.replaceChildren()})}#s(t,...e){this.#n.replaceChildren(at("h2",{id:"panelT"},t),...e.filter(Boolean)),this.#e.open||this.#e.showModal(),this.#e.scrollTop=0}close(){this.#e.open&&this.#e.close()}#a(t,e,n,s=Ee(t),r=!1){return at("fieldset",{class:`pick${r?" wide-pick":""}`},at("legend",null,e),at("div",{class:"tabs"},...n.map(([a,o])=>at("label",null,at("input",{type:"radio",name:`set-${t}`,value:a,checked:a===s,onchange:()=>this.#l(t,a)}),at("span",null,o)))))}settings(t){let e=this.#t,n=e.me??this.#o(),s=[["on",N("চালু","On")],["off",N("বন্ধ","Off")]],r=matchMedia("(any-pointer:coarse)").matches,a=this.#c,o=(l,c)=>typeof c=="string"?at("a",{class:"link",href:c,target:"_blank",rel:"noopener"},l):at("button",{class:"link",type:"button",onclick:c},l);this.#s(N("সেটিংস","Settings"),t.playing&&at("p",{class:"fine"},t.playing==="solo"?N("খেলা থামানো আছে। বন্ধ করলেই আবার শুরু।","The match is paused. Close this to go on."):N("অনলাইন খেলা থামে না, তাড়াতাড়ি ফিরো!","An online match does not stop, so be quick!")),at("h3",null,"ভাষা · Language"),this.#a("lang",N("কোন ভাষায় দেখবা?","Show the game in"),[["bn","বাংলা"],["en","English"]]),at("h3",null,N("একাউন্ট","Account")),at("div",{class:"card"},Zu(n.look,56),at("div",null,at("b",null,n.name||N("নাম দাও নাই","No name yet")),at("small",null,e.in?Ie(e.me?.title.name??""):e.on?N("লগইন করলে পয়েন্ট আর ব্যাজ জমে","Log in to collect points and badges"):N("নাম আর চেহারা এই ফোনে জমা আছে। লগইন শিগগির আসতেছে।","Your name and face are kept on this device. Login is coming soon.")))),e.on&&!t.playing&&at("button",{class:"btn teal",type:"button",onclick:()=>this.account()},e.in?N("আমার খাতা","My page"):N("লগইন","Log in")),at("h3",null,N("খেলা","Game")),this.#a("sound",N("সাউন্ড","Sound"),s,t.muted?"off":"on"),t.voice&&this.#a("voice",N("ধারাভাষ্য (খেলার সময় কথা)","Commentary during the match"),s),this.#a("music",N("শুরুর পাতার গান","Menu music"),s),r&&"vibrate"in navigator&&this.#a("buzz",N("ফোন কাঁপা","Vibration"),s),this.#a("shake",N("ক্যামেরার ঝাঁকি","Camera shake"),s),r&&this.#a("hand",N("ছোঁ আর লাফ বোতাম","Touch and jump buttons"),[["left",N("বামে","Left")],["right",N("ডানে","Right")]]),r&&this.#a("size",N("বোতামের সাইজ","Button size"),[["small",N("ছোট","Small")],["medium",N("মাঝারি","Medium")],["large",N("বড়","Large")]],void 0,!0),this.#a("gfx",N("ছবির মান (হালকায় চার্জ বাঁচে)","Graphics (Light saves battery)"),[["auto",N("সুন্দর","Best")],["low",N("হালকা","Light")]]),!t.playing&&this.#a("place",N("একা খেলার মাঠ","Ground for single play"),[["any",N("যেকোনো একটা","Surprise me")],...Nn.map((l,c)=>[String(c),Ie(l.name)])],void 0,!0),document.fullscreenEnabled&&at("button",{class:"btn",type:"button",onclick:a.fullscreen},at("b",null,N("পুরা পর্দায় খেলি","Full screen on or off"))),at("h3",null,N("খেলার খবর","About the game")),at("div",{class:"links"},o(N("কেমনে খেলে?","How to play"),()=>{this.close(),a.help()}),!t.playing&&o(N("পাশে থাকো","Support us"),()=>this.support(a.invite)),o(N("বন্ধুদের লিংক পাঠাই","Send friends the link"),a.invite),o(N("খেলার পোর্টফোলিও","Portfolio of the game"),a.portfolio)),at("p",{class:"fine"},N("বিজ্ঞাপন নাই। নাম আর সেটিংস এই ফোনেই থাকে। অনলাইনে খেললে বাকি খেলোয়াড়রা শুধু তোমার নাম আর চেহারা দেখে।","No ads. Your name and settings stay on this device. In an online match the other players see only your name and face."),e.on&&N(" লগইন করলে পয়েন্ট আর ব্যাজ সার্ভারে থাকে, চাইলে সব মুছা যায়।"," If you log in, your points and badges are kept on our server, and you can delete them all.")),at("p",{class:"fine"},N("ভার্সন ","Version "),t.version," · Mohammed Afnan Ahmad Bhuiyan"))}account(){this.#t.in?this.#u():this.#h()}#h(){let t=at("div",{class:"gbtn"},at("p",{class:"fine"},N("এক সেকেন্ড…","One second…")));this.#s(N("লগইন","Log in"),at("ul",{class:"perks"},...N(["পয়েন্ট জমে, উপাধি বাড়ে: নতুন মুখ থেকে হাডুডু সম্রাট","৯টা ব্যাজ, আর নিজের সব হিসাব","অনলাইনে খেললে হপ্তার সেরা তালিকায় নাম","যে ফোনেই ঢোকো, নাম আর চেহারা সাথে থাকে"],["Collect points and rise from New Face to Ha-du-du Emperor","9 badges, and a record of all you have done","Play online and get on the list of the best this week","Your name and face come along to any phone"]).map(e=>at("li",null,e))),t,at("p",{class:"fine"},N("শুরুর পাতায় যে নাম আর চেহারা দিছ, প্রথমবার সেইটাই তোমার খাতায় বসবে। Google শুধু তুমি কে সেইটা মিলায়, পাসওয়ার্ড লাগে না।","The first time, the name and face from the home page go on your page. Google only confirms who you are, so there is no password.")),at("p",{class:"fine"},at("b",null,N("তোমার তথ্য: ","Your data: ")),N('খাতায় থাকে শুধু Google এর দেওয়া একটা ID নম্বর, তোমার নাম, চেহারা আর খেলার হিসাব। সেরা তালিকায় নাম আর পয়েন্ট সবাই দেখে। ইমেইল বা ছবি রাখি না, কাউরে তথ্য দেই না। "আমার খাতা" থেকে যখন খুশি সব মুছতে পারবা।','your page holds only an ID number from Google, your name, your face in the game and your match record. Everyone can see names and points on the leaderboard. We do not keep your email or photo, and we give your data to nobody. You can delete it all from "My page" at any time.')," ",at("a",{href:"privacy/",target:"_blank",rel:"noopener"},N("আরও পড়ো","Read more")))),Promise.resolve(this.#i?.(t)).catch(()=>{t.replaceChildren(at("p",{class:"err"},ss("offline")))})}async#u(){let t=this.#t.me;if(!t){this.#s(N("একটু দাঁড়াও…","One moment…"));try{await this.#t.refresh()}catch(a){if(this.#t.in)return this.#s(N("প্রোফাইল","Profile"),at("p",null,ss(a.message)))}if(t=this.#t.me,!t)return this.#h()}let e=t.title,n=e.next?(t.xp-e.from)/(e.next-e.from):1,s=t.badges.filter(a=>a.have>=a.need).length,r=(a,o)=>at("div",null,at("b",null,Jt(a)),at("span",null,o));this.#s(N("আমার খাতা","My page"),at("div",{class:"card"},Zu(t.look,72),at("div",null,at("b",null,t.name),at("em",{class:"a"},Ie(e.name)))),at("div",{class:"bar",role:"img","aria-label":`${t.xp} ${N("পয়েন্ট","points")}`},at("i",{style:`width:${Math.round(n*100)}%`})),at("p",{class:"fine"},e.next?N(`${Jt(t.xp)} পয়েন্ট। আর ${Jt(e.next-t.xp)} হইলে "${e.nextName}"`,`${t.xp} points. ${e.next-t.xp} more to become "${Ie(e.nextName)}"`):N(`${Jt(t.xp)} পয়েন্ট। এর উপরে আর কেউ নাই!`,`${t.xp} points. Nobody is above you!`)),at("div",{class:"stats"},r(t.matches,N("ম্যাচ","matches")),r(t.wins,N("জয়","wins")),r(t.touches,N("ছোঁয়া","touches")),r(t.tackles,N("ধরা","tackles")),r(t.escapes,N("ছুইট্টা ফেরা","escapes")),r(t.best,N("এক রেইডে সেরা","best raid")),r(t.best_streak,N("টানা অনলাইন জয়","online wins in a row")),r(t.days,N("টানা দিন","days in a row"))),at("h3",null,`${N("ব্যাজ","Badges")} ${Jt(s)}/${Jt(t.badges.length)}`),at("ul",{class:"badges"},...t.badges.map(a=>at("li",{class:a.have>=a.need?"got":""},at("i",{"aria-hidden":"true"},a.icon),at("b",null,Ie(a.name)),at("span",null,a.have>=a.need?N("পাইছ!","Got it!"):`${Ie(a.how)}${a.need>1?` (${Jt(a.have)}/${Jt(a.need)})`:""}`)))),at("div",{class:"foot"},at("button",{class:"link",type:"button",onclick:async()=>{this.close(),await this.#t.logOut(),this.#r(N("লগআউট হইছে","You are logged out"))}},N("লগআউট","Log out")),at("button",{class:"link",type:"button",onclick:()=>this.#d()},N("একাউন্ট মুছি","Delete account"))))}#d(){let t=at("p",{class:"err",role:"alert"}),e=at("button",{class:"btn pink",type:"button",onclick:async()=>{e.disabled=!0;try{await this.#t.delete(),this.close(),this.#r(N("একাউন্ট মুছা হইছে","Your account is deleted"))}catch(n){t.textContent=ss(n.message),e.disabled=!1}}},at("b",null,N("চিরতরে মুছো","Delete for ever")));this.#s(N("একাউন্ট মুছবা?","Delete your account?"),at("p",null,N("নাম, পয়েন্ট, ব্যাজ সব মুইছা যাবে। আর ফেরত আনা যাবে না।","Your name, points and badges will all be gone. This cannot be undone.")),t,e,at("button",{class:"link",type:"button",onclick:()=>this.#u()},N("‹ না, থাক","‹ No, keep it")))}async top(){let t=N("হপ্তার সেরা","Top this week");this.#s(t,at("p",{class:"fine"},N("আনতেছি…","Loading…")));let e;try{e=await this.#t.top()}catch(s){return this.#e.open&&this.#s(t,at("p",null,ss(s.message)))}if(!this.#e.open)return;let n=this.#t.me?.user;this.#s(t,e.top.length?at("ol",{class:"top10"},...e.top.map((s,r)=>at("li",{class:s.user===n?"you":""},at("b",{class:"rank"},["🥇","🥈","🥉"][r]??Jt(r+1)),Zu(s.look,44),at("div",null,at("b",null,s.name),at("small",null,`${Ie(s.title)} · ${Jt(s.wins)} ${N("জয়","wins")}`)),at("b",null,Jt(s.xp))))):at("p",null,N("এই হপ্তায় এখনো কেউ নাম লেখায় নাই। অনলাইনে একটা ম্যাচ খেললেই তুমি এক নম্বর!","Nobody is on the list yet this week. Play one online match and you are number one!")),at("p",{class:"fine"},N('শুধু "সবাই মিলে" ম্যাচের পয়েন্ট ধরা হয়। প্রতি শুক্রবার রাত ১২টায় আবার শূন্য থেকে শুরু।',"Only multiplayer matches count. The list starts again from zero every Friday at midnight, Dhaka time.")),!this.#t.in&&at("button",{class:"btn gold",type:"button",onclick:()=>this.account()},at("b",null,N("তালিকায় নাম তুলি","Get on the list"))))}support(t){let e="01629242511";this.#s(N("ভালো লাগছে? পাশে থাকো","Like the game? Support us"),at("p",null,N("খেলাটা সবার জন্য ফ্রি। আরো বেশি মানুষ একসাথে খেলতে বড় সার্ভার লাগে। এক কাপ চায়ের দাম দিলেও মাঠটা চালু থাকে।","The game is free for everyone. For more people to play together it needs a bigger server. Even the price of a cup of tea keeps the field open.")),at("div",{class:"bkash"},at("span",null,N("বিকাশ (bKash)","bKash")),at("b",{class:"code"},e),at("button",{class:"btn",type:"button",onclick:async()=>this.#r(await cM(e)?N("নম্বর কপি হইছে","Number copied"):e)},N("নম্বর কপি করো","Copy the number"))),at("p",{class:"fine"},N("টাকা না দিলেও খেলার সবকিছু খোলা। একটা বন্ধুরে ডাইকা আনলেও অনেক বড় সাহায্য!","Everything in the game is open without paying. Bringing one friend is a big help too!")),at("button",{class:"btn teal",type:"button",onclick:t},N("বন্ধুদের লিংক পাঠাই","Send friends the link")))}};var Tt=i=>document.getElementById(i),ui={get:i=>{try{return localStorage.getItem("hdd."+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("hdd."+i,t)}catch{}}},hM="https://hadudu.onrender.com/",nd="wss://hadudu-online.onrender.com/ws",Is=nd!=="",We=new Hc("https://afnan46.pythonanywhere.com",ui),Wc="904134651189-kh3bhn1cthkj2qu6tbf85i541rnvoahh.apps.googleusercontent.com",qc=()=>new URL(".",location.href).href,Rs,Cs="medium",rs,Li,Re=null,gn=null,as="solo",Di=0,Ps=0,Ku=-1,xm,io=i=>{document.body.dataset.screen=i,Li&&(Li.on=i==="play",Li.reset())};function xn(i){let t=Tt("toast");t.textContent=i,t.matches(":popover-open")&&t.hidePopover?.(),t.showPopover?.(),t.classList.add("on"),clearTimeout(xm),xm=setTimeout(()=>Tt("toast").classList.remove("on"),2800)}var Sm=()=>Tr(Tt("name").value)||N("খেলোয়াড়","Player"),id=()=>{let i;do i=Math.random()*Nn.length|0;while(i===Ku);return Ku=i},bm=i=>Bp([i,...Array(7).fill(null)]);function wm(i){Re?.stop(),Re=null,Re=i()}function sd(){let i=bm(null),t=rs.sceneId??id(),e=new Qa({roster:i,scene:t,skill:.9});e.onReport=()=>setTimeout(()=>{Re?.source===e&&sd()},4e3),wm(()=>new to({world:rs,controls:Li,source:e,roster:i,you:0,scene:t,demo:!0})),Ku=t}function Fr(){as="home",gn?.close(),gn=null,io("home"),Tt("toast").classList.remove("on"),sd(),$a(0),Nr(!0),rd(),Is&&location.search&&history.replaceState(null,"",location.pathname)}var rd=()=>{Tt("streak").textContent=Ps>1?N(`টানা ${Jt(Ps)} জয়!`,`${Ps} wins in a row!`):""};function Ju(i){as="solo";let t=bm({name:Sm(),look:Di}),e=Ee("place"),n=i??(e==="any"?id():Number(e)),s=new Qa({roster:t,scene:n,skill:[.85,Tu[Cs]]});s.onReport=r=>Em(r,0),Tm(s,t,0,n)}function Tm(i,t,e,n){Nr(!1),io("play"),wm(()=>new to({world:rs,controls:Li,source:i,roster:t,you:e,scene:n}))}function Em(i,t){let e=i.winner===t%2;as==="solo"&&(Ps=e?Ps+1:0,ui.set("streak."+Cs,Ps));let n=uM(i,t),s=Re;setTimeout(async()=>{if(Re!==s)return;let r=Is?qc().replace(/^https?:\/\/|\/$/g,""):N("হা-ডু-ডু","Ha-du-du"),a=await mm(i,t,r);Re===s&&(a.setAttribute("role","img"),a.setAttribute("aria-label",N(`ফলাফল: পদ্মা ${i.score[0]}, মেঘনা ${i.score[1]}`,`Result: Padma ${i.score[0]}, Meghna ${i.score[1]}`)),Tt("poster").replaceChildren(a),Tt("stats").replaceChildren(gm(i,t)),dM(n,s),io("report"),Tt("report").scrollTop=0,$a(0),Nr(!0),sd())},3400)}async function uM(i,t){let e=i.players[t];return!We.on||e.afk>25?null:as!=="solo"?(We.keep(i.receipt),We.flush()):We.solo(Cs,i.winner<0?0:i.winner===t%2?1:-1,e)}async function dM(i,t){let e=Tt("earn");if(e.replaceChildren(),!We.on)return;let n=null;try{n=await i}catch(s){s.message!=="too_soon"&&s.message!=="log_in"&&e.replaceChildren(at("p",null,ss(s.message)))}n?e.replaceChildren(at("p",null,`+${Jt(n.xp)} ${N("পয়েন্ট","points")}`,n.promoted?N(`! এখন তুমি "${n.me.title.name}"`,`! You are now "${Ie(n.me.title.name)}"`):` · ${Ie(n.me.title.name)}`,...n.badges.flatMap(s=>[at("br"),`${s.icon} ${N("নতুন ব্যাজ","New badge")}: ${Ie(s.name)}`]))):We.in||e.replaceChildren(at("button",{class:"link",type:"button",onclick:()=>Rs.account()},t.source.local?N("লগইন করলে পয়েন্ট আর ব্যাজ জমে","Log in to collect points and badges"):N("লগইন করলে এই ম্যাচের পয়েন্ট জমা হবে","Log in to keep the points from this match")))}async function fM(){let i=Tt("poster").firstChild;if(!i)return;let t=qc(),e=N("হা-ডু-ডু খেললাম! দম থাকলে আয়:","I just played Ha-du-du! Got the breath? Come and play:"),n=await new Promise(a=>i.toBlob(a,"image/png")),s=new File([n],"hadudu.png",{type:"image/png"});try{if(navigator.canShare?.({files:[s]}))return await navigator.share({files:[s],text:`${e} ${t}`})}catch(a){if(a.name==="AbortError")return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download="hadudu.png",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3);try{await navigator.clipboard.writeText(`${e} ${t}`),xn(N("পোস্টার নামছে, লিংকও কপি হইছে","Poster saved and link copied"))}catch{xn(N("পোস্টার নামছে","Poster saved"))}}var ju=class{constructor(t){this.first=t,this.token=null,this.tries=0,this.dead=!1,this.open(),setTimeout(()=>{!this.dead&&!this.token&&(Tt("wait").textContent=N("সার্ভার ঘুম থেইকা উঠতেছে, এক মিনিট দাঁড়াও…","The server is waking up. Give it a minute…"))},3500)}open(){this.ws=new WebSocket(nd),this.ws.onopen=()=>{this.tries=0,Tt("net").classList.remove("on"),this.send(this.token?{t:"back",token:this.token}:this.first)},this.ws.onmessage=t=>{this.dead||pM(JSON.parse(t.data))},this.ws.onclose=ev=>{if(this.dead)return;if(ev?.code===4001){this.dead=!0;return}let t=!this.token;if(this.tries++>(t?30:7))return Fr(),xn(N("সার্ভার পাওয়া যাইতেছে না","The server cannot be reached"));t||Tt("net").classList.add("on"),setTimeout(()=>this.dead||this.open(),t?2500:400+this.tries*500)}}send(t){this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}close(){this.dead=!0,this.send({t:"leave"}),this.ws.close(),Tt("net").classList.remove("on")}},Am=()=>N("মাঠে নামার আগে","Before the match"),jn=null,eo="";function no(i="quick",t){if(!Is)return xn(N("এই কপিতে অনলাইন নাই, একা খেলো","This copy has no online play. Try single play"));as="multi",gn?.close(),jn=null,eo="",Tt("side0").replaceChildren(),Tt("side1").replaceChildren(),Tt("wait").textContent=N("মাঠ খুঁজতেছি…","Finding a field…"),Tt("code").textContent=Am(),io("lobby"),gn=new ju({t:"join",mode:i,room:t,name:Sm(),look:Di,device:(()=>{try{let k=localStorage.getItem("hdd.dev");return k&&/^[a-zA-Z0-9_-]{8,64}$/.test(k)||(k=(crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2,12)).replace(/[^a-zA-Z0-9_-]/g,""),localStorage.setItem("hdd.dev",k)),k}catch{return""}})()})}function pM(i){switch(i.t){case"hi":gn.token=i.token;break;case"lobby":{let t=jn;jn=i,i.cd&&i.cd!==t?.cd&&Ae("count"),Rm();break}case"start":{let t=new zc(gn);gn.game=t,as="multi",Tm(t,i.roster,i.you,i.scene);break}case"s":gn.game?.take(i);break;case"report":Re&&!Re.demo&&Em(i,Re.you);break;case"err":{let t=N({noroom:"রুমটা আর নাই, নতুন মাঠে নিতেছি",full:"রুম ভরা, নতুন মাঠে নিতেছি",playing:"ওরা খেলা শুরু কইরা দিছে, নতুন মাঠে নিতেছি",gone:"ম্যাচটা শেষ হইয়া গেছে",busy:"সার্ভার এখন ভরা, একটু পরে আইসো",idle:"অনেকক্ষণ কেউ খেলে নাই, রুম বন্ধ",replaced:"আরেকটা ব্রাউজার বা ট্যাব থেকে ঢুকছে"},{noroom:"That room is gone. Taking you to a new field",full:"That room is full. Taking you to a new field",playing:"They have already started. Taking you to a new field",gone:"That match is over",busy:"The server is full. Come back in a little while",idle:"Nobody played for a long time, so the room closed",replaced:"Opened in another browser or tab"})[i.c],e=document.body.dataset.screen;if((i.c==="gone"||i.c==="idle")&&e==="report"){gn.close(),gn=jn=null;break}["noroom","full","playing"].includes(i.c)||i.c==="gone"&&e==="lobby"&&!jn?.priv?no("quick"):Fr(),t&&(i.c!=="gone"||e==="play")&&xn(t);break}default:}}function Rm(){let i=jn,t=i.slots[i.you],e=i.slots.filter(Boolean).length,n=i.slots.filter(r=>r?.ready).length,need=(i.min??(i.priv?2:4))-e,s=JSON.stringify([i.slots,i.you,i.priv]);if(s!==eo){let r=eo?JSON.parse(eo)[0]:[];eo=s;for(let a of[0,1])Tt("side"+a).replaceChildren(...[0,1,2,3].map(o=>{let l=o*2+a,c=i.slots[l],h=document.createElement(c||!i.priv?"div":"button");h.className="seat"+(l===i.you?" you":"")+(c?.ready?" ok":"")+(c&&!r[l]?" join":"");let u=document.createElement("div"),d=document.createElement("b"),p=document.createElement("small");if(c){let g=document.createElement("img");g.alt="",g.src=Ci(c.look,a),d.textContent=c.name,p.textContent=c.gone?N("অফলাইন…","Offline…"):c.ready?N("রেডি","Ready"):l===i.you?N("এইটা তুমি","This is you"):N("ভাবতেছে…","Thinking…"),h.append(g)}else{let g=document.createElement("span");g.className="none",g.textContent="?",d.textContent=N("খালি","Empty"),p.textContent=i.priv?N("এইখানে আসো","Sit here"):N("BOT নামবে","Bot plays"),h.append(g),i.priv&&(h.onclick=()=>gn.send({t:"seat",s:l}))}return u.append(d,p),h.append(u),h}))}Tt("code").textContent=i.priv?`${N("রুম","Room")} ${i.room}`:Am(),Tt("mkpriv").hidden=i.priv,Tt("start").classList.toggle("on",t.ready),Tt("start").querySelector("b").textContent=t.ready?N("রেডি!","Ready!"):"Start",Tt("startSub").textContent=t.ready?N("আবার চাপলে বাতিল","Press again to cancel"):need>0?N(`আরও ${Jt(need)} জন আসলে শুরু হবে`,`Starts when ${need} more ${need===1?"player joins":"players join"}`):e<8?N(`${Jt(8-e)} জায়গায় BOT নামবে`,`Bots will fill ${8-e} ${e===7?"place":"places"}`):N("আটজনই মানুষ!","All eight are people!"),Tt("wait").className=i.cd?"count":"",Tt("wait").textContent=i.cd?N(`খেলা শুরু ${Jt(i.cd)}…`,`Starting in ${i.cd}…`):need>0?i.priv?N("কমপক্ষে ২ জন লাগবে। বন্ধুদের ডাকো","At least 2 players are needed. Invite a friend"):N(`কমপক্ষে ৪ জন লাগবে, আসছে ${Jt(e)} জন। ২ জনে খেলতে নিচে "শুধু বন্ধুদের রুম" চাপো`,`At least 4 players are needed, ${e} here. To play with 2, press "Friends-only room" below`):N(`${Jt(e)} জন মাঠে, ${Jt(n)} জন রেডি। সবাই Start দিলেই খেলা`,`${e} players here, ${n} ready. It begins when everyone presses Start`)}async function mM(){if(!jn)return;let i=`${qc()}?room=${jn.room}`,t=N("হা-ডু-ডু খেলবি? দম থাকলে আয়:","Ha-du-du? Got the breath? Come and play:");try{if(navigator.share&&matchMedia("(pointer:coarse)").matches)return await navigator.share({text:t,url:i})}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(`${t} ${i}`),xn(N("লিংক কপি হইছে, গ্রুপে ছাড়ো","Link copied. Drop it in the group chat"))}catch{xn(i)}}async function _m(){let i=qc(),t=N("হা-ডু-ডু খেলবি? দম থাকলে আয়:","Ha-du-du? Got the breath? Come and play:");try{if(navigator.share)return await navigator.share({text:t,url:i})}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(`${t} ${i}`),xn(N("লিংক কপি হইছে, গ্রুপে ছাড়ো","Link copied. Drop it in the group chat"))}catch{xn(i)}}function ym(i){Cs=Object.hasOwn(Tu,i)?i:"medium",ui.set("level",Cs),document.querySelector(`#levels [value=${Cs}]`).checked=!0,Ps=Number(ui.get("streak."+Cs))||0,rd()}function Qu(i){Tt("accT").textContent=i?i.name:We.in?N("আমার খাতা","My page"):N("লগইন","Log in"),i&&(Tt("name").value=i.name,ui.set("name",i.name),ed(i.look))}var vm,Mm=()=>{clearTimeout(vm),We.in&&(vm=setTimeout(()=>We.dress(Tr(Tt("name").value),Di).then(()=>{Tt("accT").textContent=We.me.name},()=>{}),800))},gM=null;function Cm(){return gM??=new Promise((i,t)=>{if(!Wc)return t(new Error("offline"));let e=document.createElement("script");e.src="https://accounts.google.com/gsi/client",e.async=!0,e.onload=()=>{try{google.accounts.id.initialize({client_id:Wc,callback:xM,auto_select:!1}),i(!0)}catch(n){t(n)}},e.onerror=()=>{e.remove(),t(new Error("offline"))},document.head.append(e)}).catch(i=>{throw gM=null,i})}async function xM(i){try{await We.google({credential:i.credential,name:Tr(Tt("name").value),look:Di}),Rs.close(),xn(`${N("আসো","Welcome")} ${We.me?.name??""}`.trim()+"!")}catch(t){xn(ss(t.message))}}async function _M(i){if(!Wc){i.replaceChildren(at("p",{class:"fine"},N("Google লগইন এখনো চালু হয় নাই।","Google login is not switched on yet.")));return}await Cm(),i.replaceChildren(),google.accounts.id.renderButton(i,{type:"standard",theme:"filled_blue",size:"large",shape:"pill",text:"continue_with",locale:N("bn","en")});let e=navigator.userAgent,n=/FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Messenger|; wv\)/.test(e)||/iPhone|iPad/.test(e)&&!/Safari\//.test(e)||navigator.standalone===!0;i.append(at("p",{class:"fine"},n?N("এই app এর ভিতরে Google লগইন কাজ নাও করতে পারে। গেমটা Chrome বা Safari তে খোলো।","Google login may not work inside this app. Open the game in Chrome or Safari."):N("লগইন আটকাইলে গেমটা সরাসরি Chrome বা Safari তে খুইলা আবার চেষ্টা করো। প্রতিটা ফোনে আলাদা লগইন লাগে।","If login gets stuck, open the game directly in Chrome or Safari and try again. Each phone needs its own login."))),i.style.flexDirection="column",n&&i.append(at("button",{class:"btn teal",type:"button",onclick:async()=>xn(await cM(qc())?N("লিংক কপি হইছে","Link copied"):qc())},N("লিংক কপি করি","Copy the link")))}var yM=new URL(import.meta.url).searchParams.get("v")??"",vM=()=>Tt("panel").open||Tt("help").open,ad=()=>document.body.dataset.screen==="play"&&!!Re&&!Re.demo,td=()=>Rs.settings({muted:ns(),playing:ad()?Re.source.local?"solo":"online":"",version:yM,voice:Vu()});function Im(){document.body.classList.toggle("lefty",Ee("hand")==="left"),document.body.dataset.size=Ee("size")}function MM(){Xu(),Xc(),rd(),Qu(We.me),Re?.relabel()}function SM(i,t){if(i==="sound")return Bu(t==="off"),t==="off"&&Pi(),Xc(),Ae("tap");Zp(i,t),Im(),Ae("tap"),i==="lang"&&(Pi(),Ja(),MM(),td(),document.querySelector("#panel [name=set-lang]:checked")?.focus()),i==="music"&&Nr(!ad()),i==="voice"&&(Pi(),Ja(),t==="on"&&Fc("hello",2)),i==="gfx"&&rs.setQuality(t==="low"?0:2),i==="buzz"&&t==="on"&&navigator.vibrate?.(30)}async function bM(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{xn(N("এই ব্রাউজারে পুরা পর্দা হয় না","This browser does not allow full screen"))}}function ed(i){Di=(i+wr)%wr,ui.set("look",Di),Tt("faceImg").src=Ci(Di,0)}var Xc=()=>{Tt("mute").textContent=ns()?N("সাউন্ড বন্ধ","Sound off"):N("সাউন্ড চালু","Sound on"),Tt("mute").setAttribute("aria-pressed",ns())},Ze=(i,t)=>Tt(i).addEventListener("click",()=>{Ya(),Ae("tap"),t()});async function wM(){Xu(),Im();try{rs=new wc(Tt("stage"))}catch{Tt("load").textContent=N("এই ব্রাউজারে 3D চলে না। Chrome দিয়া খুইলা দেখো।","This browser cannot show 3D. Try opening the game in Chrome."),Tt("load").style.cssText="color:#fff;padding:24px;text-align:center;font-size:20px";return}Li=new kc,Ee("gfx")==="low"&&rs.setQuality(0),await Promise.race([Promise.all([document.fonts.load("60px Galada",N("হা","Ha")),document.fonts.load('800 20px "Baloo Da 2"',N("হা","Ha"))]),new Promise(l=>setTimeout(l,2500))]).catch(()=>{}),Tt("name").value=ui.get("name")??"",ed(Number(ui.get("look")??Math.random()*wr|0)|0),Xc(),ym(ui.get("level")),Rs=new Vc({account:We,toast:xn,dress:()=>({name:Tr(Tt("name").value),look:Di}),renderGoogle:_M,set:SM,run:{fullscreen:bM,invite:_m,help:()=>Tt("help").showModal(),portfolio:document.querySelector(".maker").href}}),We.onChange=Qu,Qu(null),We.refresh().catch(()=>{}),Tt("top").hidden=Tt("acc").hidden=!We.on,We.on&&Wc&&Cm().catch(()=>{}),Is&&fetch(nd.replace(/^ws(.*)\/ws$/,"http$1/healthz"),{mode:"no-cors"}).catch(()=>{}),Tt("levels").addEventListener("change",l=>{ym(l.target.value),Ya(),Ae("tap")}),Ze("gear",td),Ze("gear2",td),Ze("top",()=>Rs.top()),Ze("acc",()=>Rs.account());for(let l of["support","support2"])Ze(l,()=>Rs.support(_m));Tt("name").addEventListener("change",()=>{Tt("name").value=Tr(Tt("name").value),ui.set("name",Tt("name").value),Mm()}),Tt("name").addEventListener("keydown",l=>{l.key==="Enter"&&l.target.blur()});for(let[l,c]of[["lookL",-1],["lookR",1],["face",1]])Ze(l,()=>{ed(Di+c),Mm()});Ze("solo",()=>Ju()),Ze("multi",()=>no("quick")),Ze("how",()=>Tt("help").showModal()),Ze("helpOk",()=>Tt("help").close()),Tt("mute").addEventListener("click",()=>{Ya(),Bu(!ns()),ns()&&Pi(),Xc(),Ae("tap")}),Ze("start",()=>{let l=jn?.slots[jn.you];l&&gn.send({t:"start",on:!l.ready})}),Ze("leave",Fr),Ze("invite",mM),Ze("mkpriv",()=>no("private")),Ze("again",()=>{as==="multi"&&gn&&jn?(io("lobby"),Rm()):as==="multi"?no("quick"):Ju()}),Ze("share",fM),Ze("home2",Fr);let i=0;Tt("quit").addEventListener("click",()=>{if(performance.now()-i<2500)return Fr();i=performance.now(),xn(N("আবার চাপলে খেলা ছাড়বা","Press again to quit the match"))});let t=0,e=l=>{!Re||Re.demo||performance.now()-t<900||(t=performance.now(),Re.source.emoji(Re.you,l),Tt("emo").classList.add("wait"),Tt("emo").classList.remove("open"),setTimeout(()=>Tt("emo").classList.remove("wait"),900))};Tt("emo").append(..._c.map((l,c)=>{let h=document.createElement("button");return h.textContent=l,h.addEventListener("pointerdown",u=>{u.preventDefault(),e(c)}),h})),Li.onEmoji=e;let n;Tt("emoT").addEventListener("pointerdown",l=>{l.preventDefault(),clearTimeout(n),Tt("emo").classList.toggle("open")&&(n=setTimeout(()=>Tt("emo").classList.remove("open"),4e3))}),addEventListener("pointerdown",()=>{Ya(),Ja(),Re?.demo&&Nr(!0)},{once:!0});for(let l of["zone","pads","stage"])Tt(l).addEventListener("touchstart",c=>{c.cancelable&&c.preventDefault()},{passive:!1});Is||(Tt("multi").hidden=Tt("share").hidden=!0,Tt("again").parentElement.style.gridTemplateColumns="1fr");let s=performance.now(),r=!1,a=l=>{requestAnimationFrame(a);let c=Math.min(.1,(l-s)/1e3),h=vM();s=l,h!==r&&(r=h,Li.on=!h&&document.body.dataset.screen==="play",Li.reset()),h&&ad()&&Re.source.local||Re?.frame(c)},o=new URLSearchParams(location.search).get("room");rs.setScene(id()),Fr(),requestAnimationFrame(a),o&&Is&&no("room",o),globalThis.hdd={world:rs,get match(){return Re},get net(){return gn},solo:Ju}}var Pm="https://afnan-46.github.io/hadudu/",TM=location.href.startsWith(Pm);if(TM)location.replace(hM+location.href.slice(Pm.length));else if(!Is||window.top===window.self)wM();else try{window.top.location=location.href}catch{document.documentElement.style.display="none"}
