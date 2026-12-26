var w_=Object.defineProperty;var ih=(n,e)=>{for(var t in e)w_(n,t,{get:e[t],enumerable:!0})};var N1=0,ap=1,D1=2;var $a=1,U1=2,ll=3,sa=0,Hn=1,Un=2,Za=0,cl=1,Ja=2,op=3,lp=4,F1=5;var ja=100,O1=101,z1=102,B1=103,k1=104,H1=200,G1=201,V1=202,W1=203,cp=204,up=205,q1=206,X1=207,Y1=208,$1=209,Z1=210,J1=211,j1=212,K1=213,Q1=214,zh=0,Bh=1,kh=2,Xo=3,Hh=4,Gh=5,Vh=6,Wh=7,bf=0,ex=1,tx=2,gs=0,hp=1,fp=2,dp=3,pp=4,mp=5,gp=6,xp=7,Z0="attached",nx="detached",vp=300,wr=301,ra=302,tu=303,nu=304,Yo=1e3,$s=1001,qh=1002,Pn=1003,Mf=1004;var yp=1005;var Ui=1006,ix=1007;var Tr=1008;var qi=1009,_p=1010,bp=1011,ul=1012,Sf=1013,Ps=1014,bi=1015,Ls=1016,wf=1017,Tf=1018,Ka=1020,Mp=35902,Sp=35899,wp=1021,Tp=1022,xs=1023,Js=1026,er=1027,Ef=1028,Af=1029,aa=1030,Rf=1031;var Cf=1033,iu=33776,su=33777,ru=33778,au=33779,If=35840,Pf=35841,Lf=35842,Nf=35843,Df=36196,Uf=37492,Ff=37496,Of=37488,zf=37489,ou=37490,Bf=37491,kf=37808,Hf=37809,Gf=37810,Vf=37811,Wf=37812,qf=37813,Xf=37814,Yf=37815,$f=37816,Zf=37817,Jf=37818,jf=37819,Kf=37820,Qf=37821,ed=36492,td=36494,nd=36495,id=36283,sd=36284,lu=36285,rd=36286;var bc=2300,Xh=2301,Fh=2302,J0=2303,j0=2400,K0=2401,Q0=2402;var sx=3200;var ad=0,rx=1,Er="",ln="srgb",Mc="srgb-linear",Sc="linear",nn="srgb";var Oh=7680;var ax=519,ox=512,lx=513,cx=514,Ep=515,ux=516,hx=517,Ap=518,Rp=519,Cp=35044,hl=35048;var Ip="300 es",ms=2e3,$o=2001;function T_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var E_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(E_.Float16Array=Float16Array);function A_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fx(){let n=wc("canvas");return n.style.display="block",n}var qg={},Zo=null;function Tc(...n){let e="THREE."+n.shift();Zo?Zo("log",e,...n):console.log(e,...n)}function dx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function dt(...n){n=dx(n);let e="THREE."+n.shift();if(Zo)Zo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=dx(n);let e="THREE."+n.shift();if(Zo)Zo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zs(...n){let e=n.join(" ");e in qg||(qg[e]=!0,dt(...n))}function px(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var mx={[zh]:zh,[kh]:Vh,[Hh]:Hh,[Xo]:Gh,[Bh]:Bh,[Vh]:kh,[Wh]:Wh,[Gh]:Xo},js=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var y0=Math.PI/180,Yh=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function R_(n,e){return(n%e+e)%e}function _0(n,e,t){return(1-t)*n+t*e}function od(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ld(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],d=r[a+3];if(h!==d||o!==f||c!==p||u!==g){let v=o*f+c*p+u*g+h*d;v<0&&(f=-f,p=-p,g=-g,d=-d,v=-v);let x=1-l;if(v<.9995){let M=Math.acos(v),S=Math.sin(M);x=Math.sin(x*M)/S,l=Math.sin(l*M)/S,o=o*x+f*l,c=c*x+p*l,u=u*x+g*l,h=h*x+d*l}else{o=o*x+f*l,c=c*x+p*l,u=u*x+g*l,h=h*x+d*l;let M=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=M,c*=M,u*=M,h*=M}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=l*g+u*h+o*p-c*f,e[t+1]=o*g+u*f+c*h-l*p,e[t+2]=c*g+u*p+l*f-o*h,e[t+3]=u*g-l*h-o*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),h=l(r/2),f=o(i/2),p=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],f=i+l+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>l&&i>h){let p=2*Math.sqrt(1+i-l-h);this._w=(u-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+u)/p}else{let p=2*Math.sqrt(1+h-i-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+o*c+a*h-l*u,this.y=i+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return b0.copy(this).projectOnVector(e),this.sub(b0)}reflect(e){return this.sub(b0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},b0=new U,Xg=new kn,wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],d=s[0],v=s[3],x=s[6],M=s[1],S=s[4],y=s[7],w=s[2],_=s[5],m=s[8];return r[0]=a*d+l*M+o*w,r[3]=a*v+l*S+o*_,r[6]=a*x+l*y+o*m,r[1]=c*d+u*M+h*w,r[4]=c*v+u*S+h*_,r[7]=c*x+u*y+h*m,r[2]=f*d+p*M+g*w,r[5]=f*v+p*S+g*_,r[8]=f*x+p*y+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*a-l*c,f=l*o-u*r,p=c*r-a*o,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/g;return e[0]=h*d,e[1]=(s*c-u*i)*d,e[2]=(l*i-s*a)*d,e[3]=f*d,e[4]=(u*t-s*o)*d,e[5]=(s*r-l*t)*d,e[6]=p*d,e[7]=(i*o-c*t)*d,e[8]=(a*t-i*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(M0.makeScale(e,t)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(M0.makeRotation(-e)),this}translate(e,t){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(M0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},M0=new wt,Yg=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$g=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C_(){let n={enabled:!0,workingColorSpace:Mc,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nn&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nn&&(s.r=qo(s.r),s.g=qo(s.g),s.b=qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?Sc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mc]:{primaries:e,whitePoint:i,transfer:Sc,toXYZ:Yg,fromXYZ:$g,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:nn,toXYZ:Yg,fromXYZ:$g,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Yt=C_();function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ao,$h=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=wc("canvas")),Ao.width=e.width,Ao.height=e.height;let s=Ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I_=0,Jo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(S0(s[a].image)):r.push(S0(s[a]))}else r=S0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function S0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var P_=0,w0=new U,Fi=class n extends js{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$s,s=$s,r=Ui,a=Tr,l=xs,o=qi,c=n.DEFAULT_ANISOTROPY,u=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ar(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(w0).x}get height(){return this.source.getSize(w0).y}get depth(){return this.source.getSize(w0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null;Fi.DEFAULT_MAPPING=vp;Fi.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Bt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],u=o[4],h=o[8],f=o[1],p=o[5],g=o[9],d=o[2],v=o[6],x=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-d)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+d)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,w=(x+1)/2,_=(u+f)/4,m=(h+d)/4,b=(g+v)/4;return S>y&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=m/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=_/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=m/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((v-g)*(v-g)+(h-d)*(h-d)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(v-g)/M,this.y=(h-d)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zh=class extends js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ec=class extends Fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends Fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var St=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,o,c,u,h,f,p,g,d,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,h,f,p,g,d,v)}set(e,t,i,s,r,a,l,o,c,u,h,f,p,g,d,v){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=p,x[7]=g,x[11]=d,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ro.setFromMatrixColumn(e,0).length(),r=1/Ro.setFromMatrixColumn(e,1).length(),a=1/Ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=l*u,d=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=p+g*c,t[5]=f-d*c,t[9]=-l*o,t[2]=d-f*c,t[6]=g+p*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,p=o*h,g=c*u,d=c*h;t[0]=f+d*l,t[4]=g*l-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=p*l-g,t[6]=d+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,p=o*h,g=c*u,d=c*h;t[0]=f-d*l,t[4]=-a*h,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*u,t[9]=d-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=l*u,d=l*h;t[0]=o*u,t[4]=g*c-p,t[8]=f*c+d,t[1]=o*h,t[5]=d*c+f,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,p=a*c,g=l*o,d=l*c;t[0]=o*u,t[4]=d-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-d*h}else if(e.order==="XZY"){let f=a*o,p=a*c,g=l*o,d=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=f*h+d,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=l*u,t[10]=d*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L_,e,N_)}lookAt(e,t,i){let s=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),$r.crossVectors(i,ss),$r.lengthSq()===0&&(Math.abs(i.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),$r.crossVectors(i,ss)),$r.normalize(),sh.crossVectors(ss,$r),s[0]=$r.x,s[4]=sh.x,s[8]=ss.x,s[1]=$r.y,s[5]=sh.y,s[9]=ss.y,s[2]=$r.z,s[6]=sh.z,s[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],d=i[6],v=i[10],x=i[14],M=i[3],S=i[7],y=i[11],w=i[15],_=s[0],m=s[4],b=s[8],P=s[12],R=s[1],A=s[5],C=s[9],L=s[13],F=s[2],B=s[6],X=s[10],k=s[14],H=s[3],q=s[7],J=s[11],ce=s[15];return r[0]=a*_+l*R+o*F+c*H,r[4]=a*m+l*A+o*B+c*q,r[8]=a*b+l*C+o*X+c*J,r[12]=a*P+l*L+o*k+c*ce,r[1]=u*_+h*R+f*F+p*H,r[5]=u*m+h*A+f*B+p*q,r[9]=u*b+h*C+f*X+p*J,r[13]=u*P+h*L+f*k+p*ce,r[2]=g*_+d*R+v*F+x*H,r[6]=g*m+d*A+v*B+x*q,r[10]=g*b+d*C+v*X+x*J,r[14]=g*P+d*L+v*k+x*ce,r[3]=M*_+S*R+y*F+w*H,r[7]=M*m+S*A+y*B+w*q,r[11]=M*b+S*C+y*X+w*J,r[15]=M*P+S*L+y*k+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],d=e[7],v=e[11],x=e[15],M=o*p-c*f,S=l*p-c*h,y=l*f-o*h,w=a*p-c*u,_=a*f-o*u,m=a*h-l*u;return t*(d*M-v*S+x*y)-i*(g*M-v*w+x*_)+s*(g*S-d*w+x*m)-r*(g*y-d*_+v*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],d=e[13],v=e[14],x=e[15],M=t*l-i*a,S=t*o-s*a,y=t*c-r*a,w=i*o-s*l,_=i*c-r*l,m=s*c-r*o,b=u*d-h*g,P=u*v-f*g,R=u*x-p*g,A=h*v-f*d,C=h*x-p*d,L=f*x-p*v,F=M*L-S*C+y*A+w*R-_*P+m*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(l*L-o*C+c*A)*B,e[1]=(s*C-i*L-r*A)*B,e[2]=(d*m-v*_+x*w)*B,e[3]=(f*_-h*m-p*w)*B,e[4]=(o*R-a*L-c*P)*B,e[5]=(t*L-s*R+r*P)*B,e[6]=(v*y-g*m-x*S)*B,e[7]=(u*m-f*y+p*S)*B,e[8]=(a*C-l*R+c*b)*B,e[9]=(i*R-t*C-r*b)*B,e[10]=(g*_-d*y+x*M)*B,e[11]=(h*y-u*_-p*M)*B,e[12]=(l*P-a*A-o*b)*B,e[13]=(t*A-i*P+s*b)*B,e[14]=(d*S-g*w-v*M)*B,e[15]=(u*w-h*S+f*M)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,h=l+l,f=r*c,p=r*u,g=r*h,d=a*u,v=a*h,x=l*h,M=o*c,S=o*u,y=o*h,w=i.x,_=i.y,m=i.z;return s[0]=(1-(d+x))*w,s[1]=(p+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(p-y)*_,s[5]=(1-(f+x))*_,s[6]=(v+M)*_,s[7]=0,s[8]=(g+S)*m,s[9]=(v-M)*m,s[10]=(1-(f+d))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ro.set(s[0],s[1],s[2]).length(),l=Ro.set(s[4],s[5],s[6]).length(),o=Ro.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ts.copy(this);let c=1/a,u=1/l,h=1/o;return Ts.elements[0]*=c,Ts.elements[1]*=c,Ts.elements[2]*=c,Ts.elements[4]*=u,Ts.elements[5]*=u,Ts.elements[6]*=u,Ts.elements[8]*=h,Ts.elements[9]*=h,Ts.elements[10]*=h,t.setFromRotationMatrix(Ts),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=ms,o=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),g,d;if(o)g=r/(a-r),d=a*r/(a-r);else if(l===ms)g=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(l===$o)g=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=ms,o=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),g,d;if(o)g=1/(a-r),d=a/(a-r);else if(l===ms)g=-2/(a-r),d=-(a+r)/(a-r);else if(l===$o)g=-1/(a-r),d=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ro=new U,Ts=new St,L_=new U(0,0,0),N_=new U(1,1,1),$r=new U,sh=new U,ss=new U,Zg=new St,Jg=new kn,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jg.setFromEuler(this),this.setFromQuaternion(Jg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ac=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D_=0,jg=new U,Co=new kn,pr=new St,rh=new U,oc=new U,U_=new U,F_=new kn,Kg=new U(1,0,0),Qg=new U(0,1,0),e1=new U(0,0,1),t1={type:"added"},O_={type:"removed"},Io={type:"childadded",child:null},T0={type:"childremoved",child:null},E0=!0,A0=!0,Oi=class n extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new as,i=new kn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new wt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=E0,this.matrixWorldAutoUpdate=A0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.multiply(Co),this}rotateOnWorldAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.premultiply(Co),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis(Qg,e)}rotateZ(e){return this.rotateOnAxis(e1,e)}translateOnAxis(e,t){return jg.copy(e).applyQuaternion(this.quaternion),this.position.add(jg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis(Qg,e)}translateZ(e){return this.translateOnAxis(e1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rh.copy(e):rh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(oc,rh,this.up):pr.lookAt(rh,oc,this.up),this.quaternion.setFromRotationMatrix(pr),s&&(pr.extractRotation(s.matrixWorld),Co.setFromRotationMatrix(pr),this.quaternion.premultiply(Co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t1),Io.child=e,this.dispatchEvent(Io),Io.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O_),T0.child=e,this.dispatchEvent(T0),T0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t1),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oc,e,U_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oc,F_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),E0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),E0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),A0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),A0=e}};Oi.DEFAULT_UP=new U(0,1,0);var Mn=class extends Oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},z_={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let d of e.hand.values()){let v=t.getJointPose(d,i),x=this._getHandJoint(c,d);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function R0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Yt.workingColorSpace){if(e=R_(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=R0(a,r,e+1/3),this.g=R0(a,r,e),this.b=R0(a,r,e-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=vx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Yt.workingToColorSpace(vi.copy(this),e),Math.round(Bt(vi.r*255,0,255))*65536+Math.round(Bt(vi.g*255,0,255))*256+Math.round(Bt(vi.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(vi.copy(this),t);let i=vi.r,s=vi.g,r=vi.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case i:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-i)/h+2;break;case r:o=(i-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ln){Yt.workingToColorSpace(vi.copy(this),e);let t=vi.r,i=vi.g,s=vi.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(Fa),Es.s===0&&(Es.h=Fa.h),Fa.s===0&&(Fa.h=Es.h);let i=_0(Es.h,Fa.h,t),s=_0(Es.s,Fa.s,t),r=_0(Es.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new rt;rt.NAMES=vx;var Rc=class extends Oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=new U,mr=new U,C0=new U,gr=new U,Po=new U,Lo=new U,n1=new U,I0=new U,P0=new U,L0=new U,N0=new kt,D0=new kt,U0=new kt,Ko=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),As.subVectors(e,t),s.cross(As);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){As.subVectors(s,t),mr.subVectors(i,t),C0.subVectors(e,t);let a=As.dot(As),l=As.dot(mr),o=As.dot(C0),c=mr.dot(mr),u=mr.dot(C0),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*o-l*u)*f,g=(a*u-l*o)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,gr)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,gr.x),o.addScaledVector(a,gr.y),o.addScaledVector(l,gr.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return N0.setScalar(0),D0.setScalar(0),U0.setScalar(0),N0.fromBufferAttribute(e,t),D0.fromBufferAttribute(e,i),U0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(N0,r.x),a.addScaledVector(D0,r.y),a.addScaledVector(U0,r.z),a}static isFrontFacing(e,t,i,s){return As.subVectors(i,t),mr.subVectors(e,t),As.cross(mr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return As.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),As.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;Po.subVectors(s,i),Lo.subVectors(r,i),I0.subVectors(e,i);let o=Po.dot(I0),c=Lo.dot(I0);if(o<=0&&c<=0)return t.copy(i);P0.subVectors(e,s);let u=Po.dot(P0),h=Lo.dot(P0);if(u>=0&&h<=u)return t.copy(s);let f=o*h-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(Po,a);L0.subVectors(e,r);let p=Po.dot(L0),g=Lo.dot(L0);if(g>=0&&p<=g)return t.copy(r);let d=p*c-o*g;if(d<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(i).addScaledVector(Lo,l);let v=u*g-p*h;if(v<=0&&h-u>=0&&p-g>=0)return n1.subVectors(r,s),l=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(n1,l);let x=1/(v+d+f);return a=d*x,l=f*x,t.copy(i).addScaledVector(Po,a).addScaledVector(Lo,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Is=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Rs):Rs.fromBufferAttribute(r,a),Rs.applyMatrix4(e.matrixWorld),this.expandByPoint(Rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ah.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ah.copy(i.boundingBox)),ah.applyMatrix4(e.matrixWorld),this.union(ah)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rs),Rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lc),oh.subVectors(this.max,lc),No.subVectors(e.a,lc),Do.subVectors(e.b,lc),Uo.subVectors(e.c,lc),!F0(B_,No,Do,Uo,oh)))return!1;Zr.subVectors(Do,No),Jr.subVectors(Uo,Do),Oa.subVectors(No,Uo);let t=[0,-Zr.z,Zr.y,0,-Jr.z,Jr.y,0,-Oa.z,Oa.y,Zr.z,0,-Zr.x,Jr.z,0,-Jr.x,Oa.z,0,-Oa.x,-Zr.y,Zr.x,0,-Jr.y,Jr.x,0,-Oa.y,Oa.x,0];return F0(t,No,Do,Uo,oh)?(lh.crossVectors(Zr,Jr),t=[lh.x,lh.y,lh.z],F0(t,No,Do,Uo,oh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xr=[new U,new U,new U,new U,new U,new U,new U,new U],Rs=new U,ah=new Is,No=new U,Do=new U,Uo=new U,Zr=new U,Jr=new U,Oa=new U,lc=new U,oh=new U,lh=new U,za=new U,B_=[1,0,0,0,1,0,0,0,1];function F0(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){za.fromArray(n,r);let l=s.x*Math.abs(za.x)+s.y*Math.abs(za.y)+s.z*Math.abs(za.z),o=e.dot(za),c=t.dot(za),u=i.dot(za);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var qn=new U,ch=new he,k_=0,In=class extends js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cp,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?ld(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ch.fromBufferAttribute(this,t),ch.applyMatrix3(e),this.setXY(t,ch.x,ch.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xx(e,this.array)}};var Kr=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},H_=new Is,cc=new U,O0=new U,Ks=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):H_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cc.subVectors(e,this.center);let t=cc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(O0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cc.copy(e.center).add(O0)),this.expandByPoint(cc.copy(e.center).sub(O0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G_=0,ps=new St,z0=new Oi,Fo=new U,rs=new Is,uc=new Is,Xs=new U,uh=new U,hh=new U,Sn=class n extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T_(e)?Qo:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ps.makeRotationFromQuaternion(e),this.applyMatrix4(ps),this}rotateX(e){return ps.makeRotationX(e),this.applyMatrix4(ps),this}rotateY(e){return ps.makeRotationY(e),this.applyMatrix4(ps),this}rotateZ(e){return ps.makeRotationZ(e),this.applyMatrix4(ps),this}translate(e,t,i){return ps.makeTranslation(e,t,i),this.applyMatrix4(ps),this}scale(e,t,i){return ps.makeScale(e,t,i),this.applyMatrix4(ps),this}lookAt(e){return z0.lookAt(e),z0.updateMatrix(),this.applyMatrix4(z0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];rs.setFromBufferAttribute(r),this.morphTargetsRelative?(uh.addVectors(this.boundingBox.min,rs.min),hh.addVectors(this.boundingBox.max,rs.max),this.boundingBox.expandByPoint(uh),this.boundingBox.expandByPoint(hh)):(this.boundingBox.expandByPoint(rs.min),this.boundingBox.expandByPoint(rs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(rs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];uc.setFromBufferAttribute(l),this.morphTargetsRelative?(uh.addVectors(rs.min,uc.min),hh.addVectors(rs.max,uc.max),rs.expandByPoint(uh),rs.expandByPoint(hh)):(rs.expandByPoint(uc.min),rs.expandByPoint(uc.max))}rs.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xs));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Xs.fromBufferAttribute(l,c),o&&(Fo.fromBufferAttribute(e,c),Xs.add(Fo)),s=Math.max(s,i.distanceToSquared(Xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)l[P]=new U,o[P]=new U;let u=new U,h=new U,f=new U,p=new he,g=new he,d=new he,v=new U,x=new U;function M(P,R,A){c[P]=c[R]=c[A]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),h.sub(u),f.sub(u),g.sub(p),d.sub(p);let C=1/(g.x*d.y-d.x*g.y);isFinite(C)&&(v.copy(h).multiplyScalar(d.y).addScaledVector(f,-g.y).multiplyScalar(C),x.copy(f).multiplyScalar(g.x).addScaledVector(h,-d.x).multiplyScalar(C),l[P].add(v),l[R].add(v),l[A].add(v),o[P].add(x),o[R].add(x),o[A].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){let A=S[P],C=A.start,L=A.count;for(let F=C,B=Math.min(e.count,C+L);F<B;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new U,w=new U,_=new U,m=new U;function b(P){_.fromBufferAttribute(s,P),m.copy(_);let R=l[P];y.copy(R),y.sub(_.multiplyScalar(_.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),w.crossVectors(m,R);let C=w.dot(o[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,R=i.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,l=new U,o=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),d=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(i,g),o.fromBufferAttribute(i,d),c.fromBufferAttribute(i,v),l.add(u),o.add(u),c.add(u),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xs.fromBufferAttribute(e,t),Xs.normalize(),e.setXYZ(t,Xs.x,Xs.y,Xs.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(o.length*u),p=0,g=0;for(let d=0,v=o.length;d<v;d++){l.isInterleavedBufferAttribute?p=o[d]*l.data.stride+l.offset:p=o[d]*u;for(let x=0;x<u;x++)f[g++]=c[p++]}return new In(f,u,h)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cp,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=i1(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=i1(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function i1(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ar()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Di=new U,el=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ld(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Tc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xx(e,this.data.array)}},B0=new U,V_=new U,W_=new wt,Cs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=B0.subVectors(i,t).cross(V_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(B0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W_.getNormalMatrix(e),s=this.coplanarPoint(B0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},q_=0,_r=class extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=cl,this.side=sa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=up,this.blendEquation=ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ax,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oh,this.stencilZFail=Oh,this.stencilZPass=Oh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tl=class extends _r{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oo,hc=new U,zo=new U,Bo=new U,ko=new he,fc=new he,yx=new St,fh=new U,dc=new U,dh=new U,s1=new he,k0=new he,r1=new he,Ic=class extends Oi{constructor(e=new tl){if(super(),this.isSprite=!0,this.type="Sprite",Oo===void 0){Oo=new Sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cc(t,5);Oo.setIndex([0,1,2,0,2,3]),Oo.setAttribute("position",new el(i,3,0,!1)),Oo.setAttribute("uv",new el(i,2,3,!1))}this.geometry=Oo,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zo.setFromMatrixScale(this.matrixWorld),yx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zo.multiplyScalar(-Bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ph(fh.set(-.5,-.5,0),Bo,a,zo,s,r),ph(dc.set(.5,-.5,0),Bo,a,zo,s,r),ph(dh.set(.5,.5,0),Bo,a,zo,s,r),s1.set(0,0),k0.set(1,0),r1.set(1,1);let l=e.ray.intersectTriangle(fh,dc,dh,!1,hc);if(l===null&&(ph(dc.set(-.5,.5,0),Bo,a,zo,s,r),k0.set(0,1),l=e.ray.intersectTriangle(fh,dh,dc,!1,hc),l===null))return;let o=e.ray.origin.distanceTo(hc);o<e.near||o>e.far||t.push({distance:o,point:hc.clone(),uv:Ko.getInterpolation(hc,fh,dc,dh,s1,k0,r1,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ph(n,e,t,i,s,r){ko.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(fc.x=r*ko.x-s*ko.y,fc.y=s*ko.x+r*ko.y):fc.copy(ko),n.copy(e),n.x+=fc.x,n.y+=fc.y,n.applyMatrix4(yx)}var vr=new U,H0=new U,mh=new U,gh=new U,Pc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){H0.copy(e).add(t).multiplyScalar(.5),mh.copy(t).sub(e).normalize(),gh.copy(this.origin).sub(H0);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mh),l=gh.dot(this.direction),o=-gh.dot(mh),c=gh.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*o-l,f=a*l-o,g=r*u,h>=0)if(f>=-g)if(f<=g){let d=1/u;h*=d,f*=d,p=h*(h+a*f+2*l)+f*(a*h+f+2*o)+c}else f=r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;else f=-r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;else f<=-g?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-o),r),p=-h*h+f*(f+2*o)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-o),r),p=f*(f+2*o)+c):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-o),r),p=-h*h+f*(f+2*o)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),p=-h*h+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(H0).addScaledVector(mh,f),p}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);let i=vr.dot(this.direction),s=vr.dot(vr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,d=t.y-a.y,v=t.z-a.z,x=i.x-a.x,M=i.y-a.y,S=i.z-a.z,y=Math.abs(o),w=Math.abs(c),_=Math.abs(u),m,b,P,R,A,C,L,F,B,X,k,H;if(y>=w&&y>=_?(P=o,C=h,B=g,H=x,o>=0?(m=c,b=u,R=f,A=p,L=d,F=v,X=M,k=S):(m=u,b=c,R=p,A=f,L=v,F=d,X=S,k=M)):w>=_?(P=c,C=f,B=d,H=M,c>=0?(m=u,b=o,R=p,A=h,L=v,F=g,X=S,k=x):(m=o,b=u,R=h,A=p,L=g,F=v,X=x,k=S)):(P=u,C=p,B=v,H=S,u>=0?(m=o,b=c,R=h,A=f,L=g,F=d,X=x,k=M):(m=c,b=o,R=f,A=h,L=d,F=g,X=M,k=x)),P===0)return null;let q=m/P,J=b/P,ce=1/P,ue=R-q*C,Te=A-J*C,K=L-q*B,pe=F-J*B,Me=X-q*H,Oe=k-J*H,xe=Me*pe-Oe*K,Qe=ue*Oe-Te*Me,qt=K*Te-pe*ue;if(s){if(xe<0||Qe<0||qt<0)return null}else if((xe<0||Qe<0||qt<0)&&(xe>0||Qe>0||qt>0))return null;let De=xe+Qe+qt;if(De===0)return null;let vt=ce*(xe*C+Qe*B+qt*H);return(De>0?vt<0:vt>0)?null:this.at(vt/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},a1=new St,Ba=new Pc,xh=new Ks,o1=new U,vh=new U,yh=new U,_h=new U,l1=new U,c1=new U,u1=new U,bh=new he,Mh=new he,Sh=new he,G0=new kt,wh=new kt,h1=new U,Th=new U,Je=class extends Oi{constructor(e=new Sn,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){wh.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=o[c];h!==0&&(G0.fromBufferAttribute(a[c],t),l?wh.addScaledVector(G0,h):wh.addScaledVector(G0.sub(i),h))}i.add(wh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xh.copy(i.boundingSphere),xh.applyMatrix4(r),Ba.copy(e.ray).recast(e.near),!(xh.containsPoint(Ba.origin)===!1&&(Ba.intersectSphere(xh,o1)===null||Ba.origin.distanceToSquared(o1)>(e.far-e.near)**2))&&(a1.copy(r).invert(),Ba.copy(e.ray).applyMatrix4(a1),!(i.boundingBox!==null&&Ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ba)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,d=f.length;g<d;g++){let v=f[g],x=a[v.materialIndex],M=Math.max(v.start,p.start),S=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=M,w=S;y<w;y+=3){let _=l.getX(y),m=l.getX(y+1),b=l.getX(y+2);s=Eh(this,x,e,i,c,u,h,_,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),d=Math.min(l.count,p.start+p.count);for(let v=g,x=d;v<x;v+=3){let M=l.getX(v),S=l.getX(v+1),y=l.getX(v+2);s=Eh(this,a,e,i,c,u,h,M,S,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,d=f.length;g<d;g++){let v=f[g],x=a[v.materialIndex],M=Math.max(v.start,p.start),S=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let y=M,w=S;y<w;y+=3){let _=y,m=y+1,b=y+2;s=Eh(this,x,e,i,c,u,h,_,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);for(let v=g,x=d;v<x;v+=3){let M=v,S=v+1,y=v+2;s=Eh(this,a,e,i,c,u,h,M,S,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function X_(n,e,t,i,s,r,a,l){let o;if(e.side===Hn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===sa,l),o===null)return null;Th.copy(l),Th.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Th);return c<t.near||c>t.far?null:{distance:c,point:Th.clone(),object:n}}function Eh(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,vh),n.getVertexAttribute("position",o,yh),n.getVertexAttribute("position",c,_h);let u=X_(n,e,t,i,vh,yh,_h,h1);if(u){let h=new U;Ko.getBarycoord(h1,vh,yh,_h,h),s&&(n.getVertexAttribute("uv",l,bh),n.getVertexAttribute("uv",o,Mh),n.getVertexAttribute("uv",c,Sh),u.uv=new he().addScaledVector(bh,h.x).addScaledVector(Mh,h.y).addScaledVector(Sh,h.z)),r&&(n.getVertexAttribute("uv1",l,bh),n.getVertexAttribute("uv1",o,Mh),n.getVertexAttribute("uv1",c,Sh),u.uv1=new he().addScaledVector(bh,h.x).addScaledVector(Mh,h.y).addScaledVector(Sh,h.z)),a&&(n.getVertexAttribute("normal",l,l1),n.getVertexAttribute("normal",o,c1),n.getVertexAttribute("normal",c,u1),u.normal=new U().addScaledVector(l1,h.x).addScaledVector(c1,h.y).addScaledVector(u1,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new U,materialIndex:0};Ko.getNormal(vh,yh,_h,f.normal),u.face=f,u.barycoord=h}return u}var pc=new kt,f1=new kt,d1=new kt,p1=new kt,mc=new kt,Ah=new U,V0=new Ks,m1=new St,W0=new Pc,Lc=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Z0,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Is),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ah),this.boundingBox.expandByPoint(Ah)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ks),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ah),this.boundingSphere.expandByPoint(Ah)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),V0.copy(this.boundingSphere),V0.applyMatrix4(s),e.ray.intersectsSphere(V0)!==!1&&(m1.copy(s).invert(),W0.copy(e.ray).applyMatrix4(m1),!(this.boundingBox!==null&&W0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,W0)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(mc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,mc),i.x=mc.x,i.y=mc.y,i.z=mc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Z0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nx?this.bindMatrixInverse.copy(this.bindMatrix).invert():dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;f1.fromBufferAttribute(s.attributes.skinIndex,e),d1.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(pc.copy(t),t.set(0,0,0,0)):(pc.set(t.x,t.y,t.z,1),t.set(0,0,0)),pc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=d1.getComponent(r);if(a!==0){let l=f1.getComponent(r);p1.copy(pc).applyMatrix4(i.boneInverses[l]).applyMatrix4(i.bones[l].matrixWorld),t.addScaledVector(p1,a)}}return t.isVector4&&(t.w=pc.w),t.applyMatrix4(this.bindMatrixInverse)}},nl=class extends Oi{constructor(){super(),this.isBone=!0,this.type="Bone"}},il=class extends Fi{constructor(e=null,t=1,i=1,s,r,a,l,o,c=Pn,u=Pn,h,f){super(null,a,l,o,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},g1=new St,Y_=new St,Nc=class n{constructor(e=[],t=[]){this.uuid=Ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new St;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:Y_;g1.multiplyMatrices(l,t[r]),g1.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new il(t,e,e,xs,bi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(dt("Skeleton: No bone found with UUID:",r),a=new nl),this.bones.push(a),this.boneInverses.push(new St().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},li=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ho=new St,x1=new St,Rh=[],v1=new Is,$_=new St,gc=new Je,xc=new Ks,br=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ho),v1.copy(e.boundingBox).applyMatrix4(Ho),this.boundingBox.union(v1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ho),xc.copy(e.boundingSphere).applyMatrix4(Ho),this.boundingSphere.union(xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(gc.geometry=this.geometry,gc.material=this.material,gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(i),e.ray.intersectsSphere(xc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ho),x1.multiplyMatrices(i,Ho),gc.matrixWorld=x1,gc.raycast(e,Rh);for(let a=0,l=Rh.length;a<l;a++){let o=Rh[a];o.instanceId=r,o.object=this,t.push(o)}Rh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(s*this.count),s,this.count,Ef,bi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ka=new Ks,Z_=new he(.5,.5),Ch=new U,Qr=class{constructor(e=new Cs,t=new Cs,i=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ms,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],d=r[9],v=r[10],x=r[11],M=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,x-g,w-M).normalize(),s[1].setComponents(c+a,p+u,x+g,w+M).normalize(),s[2].setComponents(c+l,p+h,x+d,w+S).normalize(),s[3].setComponents(c-l,p-h,x-d,w-S).normalize(),i)s[4].setComponents(o,f,v,y).normalize(),s[5].setComponents(c-o,p-f,x-v,w-y).normalize();else if(s[4].setComponents(c-o,p-f,x-v,w-y).normalize(),t===ms)s[5].setComponents(c+o,p+f,x+v,w+y).normalize();else if(t===$o)s[5].setComponents(o,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ka.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ka.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ka)}intersectsSprite(e){ka.center.set(0,0,0);let t=Z_.distanceTo(e.center);return ka.radius=.7071067811865476+t,ka.applyMatrix4(e.matrixWorld),this.intersectsSphere(ka)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ch.x=s.normal.x>0?e.max.x:e.min.x,Ch.y=s.normal.y>0?e.max.y:e.min.y,Ch.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ch)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y1=new St,jh=class n{constructor(){this.coordinateSystem=ms,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];y1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qr),i[s].setFromProjectionMatrix(y1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Dc=class extends Fi{constructor(e=[],t=wr,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_i=class extends Fi{constructor(e,t,i,s,r,a,l,o,c){super(e,t,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class extends Fi{constructor(e,t,i=Ps,s,r,a,l=Pn,o=Pn,c,u=Js,h=1){if(u!==Js&&u!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uc=class extends Mr{constructor(e,t=Ps,i=wr,s,r,a=Pn,l=Pn,o,c=Js){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fc=class extends Fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class n extends Sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(h,2));function g(d,v,x,M,S,y,w,_,m,b,P){let R=y/m,A=w/b,C=y/2,L=w/2,F=_/2,B=m+1,X=b+1,k=0,H=0,q=new U;for(let J=0;J<X;J++){let ce=J*A-L;for(let ue=0;ue<B;ue++){let Te=ue*R-C;q[d]=Te*M,q[v]=ce*S,q[x]=F,c.push(q.x,q.y,q.z),q[d]=0,q[v]=0,q[x]=_>0?1:-1,u.push(q.x,q.y,q.z),h.push(ue/m),h.push(1-J/b),k+=1}}for(let J=0;J<b;J++)for(let ce=0;ce<m;ce++){let ue=f+ce+B*J,Te=f+ce+B*(J+1),K=f+(ce+1)+B*(J+1),pe=f+(ce+1)+B*J;o.push(ue,Te,pe),o.push(Te,K,pe),H+=6}l.addGroup(p,H,P),p+=H,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Oc=class n extends Sn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+r,d=s+1,v=new U,x=new U;for(let M=0;M<=g;M++){let S=0,y=0,w=0,_=0;if(M<=i){let P=M/i,R=P*Math.PI/2;y=-u-e*Math.cos(R),w=e*Math.sin(R),_=-e*Math.cos(R),S=P*h}else if(M<=i+r){let P=(M-i)/r;y=-u+P*t,w=e,_=0,S=h+P*f}else{let P=(M-i-r)/i,R=P*Math.PI/2;y=u+e*Math.sin(R),w=e*Math.cos(R),_=e*Math.sin(R),S=h+f+P*h}let m=Math.max(0,Math.min(1,S/p)),b=0;M===0?b=-.5/s:M===g&&(b=.5/s);for(let P=0;P<=s;P++){let R=P/s,A=R*Math.PI*2,C=Math.sin(A),L=Math.cos(A);x.x=-w*L,x.y=y,x.z=w*C,l.push(x.x,x.y,x.z),v.set(-w*L,_,w*C),v.normalize(),o.push(v.x,v.y,v.z),c.push(R+b,m)}if(M>0){let P=(M-1)*d;for(let R=0;R<s;R++){let A=P+R,C=P+R+1,L=M*d+R,F=M*d+R+1;a.push(A,C,L),a.push(C,F,L)}}}this.setIndex(a),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ga=class n extends Sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new U,u=new he;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xn=class n extends Sn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,d=[],v=i/2,x=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function M(){let y=new U,w=new U,_=0,m=(t-e)/i;for(let b=0;b<=r;b++){let P=[],R=b/r,A=R*(t-e)+e;for(let C=0;C<=s;C++){let L=C/s,F=L*o+l,B=Math.sin(F),X=Math.cos(F);w.x=A*B,w.y=-R*i+v,w.z=A*X,h.push(w.x,w.y,w.z),y.set(B,m,X).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-R),P.push(g++)}d.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=d[P][b],A=d[P+1][b],C=d[P+1][b+1],L=d[P][b+1];(e>0||P!==0)&&(u.push(R,A,L),_+=3),(t>0||P!==r-1)&&(u.push(A,C,L),_+=3)}c.addGroup(x,_,0),x+=_}function S(y){let w=g,_=new he,m=new U,b=0,P=y===!0?e:t,R=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,v*R,0),f.push(0,R,0),p.push(.5,.5),g++;let A=g;for(let C=0;C<=s;C++){let F=C/s*o+l,B=Math.cos(F),X=Math.sin(F);m.x=P*X,m.y=v*R,m.z=P*B,h.push(m.x,m.y,m.z),f.push(0,R,0),_.x=B*.5+.5,_.y=X*.5*R+.5,p.push(_.x,_.y),g++}for(let C=0;C<s;C++){let L=w+C,F=A+C;y===!0?u.push(F,F+1,L):u.push(F+1,F,L),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zc=class n extends Xn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kh=class n extends Sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let S=new U,y=new U,w=new U;for(let _=0;_<t.length;_+=3)p(t[_+0],S),p(t[_+1],y),p(t[_+2],w),o(S,y,w,M)}function o(M,S,y,w){let _=w+1,m=[];for(let b=0;b<=_;b++){m[b]=[];let P=M.clone().lerp(y,b/_),R=S.clone().lerp(y,b/_),A=_-b;for(let C=0;C<=A;C++)C===0&&b===_?m[b][C]=P:m[b][C]=P.clone().lerp(R,C/A)}for(let b=0;b<_;b++)for(let P=0;P<2*(_-b)-1;P++){let R=Math.floor(P/2);P%2===0?(f(m[b][R+1]),f(m[b+1][R]),f(m[b][R])):(f(m[b][R+1]),f(m[b+1][R+1]),f(m[b+1][R]))}}function c(M){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let M=new U;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=v(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;a.push(y,1-w)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){let S=a[M+0],y=a[M+2],w=a[M+4],_=Math.max(S,y,w),m=Math.min(S,y,w);_>.9&&m<.1&&(S<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,S){let y=M*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let M=new U,S=new U,y=new U,w=new U,_=new he,m=new he,b=new he;for(let P=0,R=0;P<r.length;P+=9,R+=6){M.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),_.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(M).add(S).add(y).divideScalar(3);let A=v(w);d(_,R+0,M,A),d(m,R+2,S,A),d(b,R+4,y,A)}}function d(M,S,y,w){w<0&&M.x===1&&(a[S]=M.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Va=class n extends Kh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new he:new U);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],l=new U,o=new St;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Bt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(o.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sl=class extends Bi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,p=c-this.aY;o=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qh=class extends sl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pp(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,h){let f=(a-r)/c-(l-r)/(c+u)+(l-a)/u,p=(l-a)/u-(o-a)/(u+h)+(o-l)/h;f*=u,p*=u,s(a,l,f,p)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var _1=new U,b1=new U,q0=new Pp,X0=new Pp,Y0=new Pp,rl=class extends Bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(b1.subVectors(s[0],s[1]).add(s[0]),c=b1);let h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(_1.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_1),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);d<1e-4&&(d=1),g<1e-4&&(g=d),v<1e-4&&(v=d),q0.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,d,v),X0.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,d,v),Y0.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,d,v)}else this.curveType==="catmullrom"&&(q0.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),X0.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Y0.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(q0.calc(o),X0.calc(o),Y0.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function M1(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function J_(n,e){let t=1-n;return t*t*e}function j_(n,e){return 2*(1-n)*n*e}function K_(n,e){return n*n*e}function yc(n,e,t,i){return J_(n,e)+j_(n,t)+K_(n,i)}function Q_(n,e){let t=1-n;return t*t*t*e}function e2(n,e){let t=1-n;return 3*t*t*n*e}function t2(n,e){return 3*(1-n)*n*n*e}function n2(n,e){return n*n*n*e}function _c(n,e,t,i,s){return Q_(n,e)+e2(n,t)+t2(n,i)+n2(n,s)}var Bc=class extends Bi{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(_c(e,s.x,r.x,a.x,l.x),_c(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ef=class extends Bi{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(_c(e,s.x,r.x,a.x,l.x),_c(e,s.y,r.y,a.y,l.y),_c(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends Bi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends Bi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Bi{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(yc(e,s.x,r.x,a.x),yc(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Bi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(yc(e,s.x,r.x,a.x),yc(e,s.y,r.y,a.y),yc(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(M1(l,o.x,c.x,u.x,h.x),M1(l,o.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},nf=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:rl,CubicBezierCurve:Bc,CubicBezierCurve3:ef,EllipseCurve:sl,LineCurve:kc,LineCurve3:tf,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Gc,SplineCurve:Vc}),sf=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new nf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wc=class extends sf{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kc(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Hc(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let l=new Bc(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,l,o),this}absellipse(e,t,i,s,r,a,l,o){let c=new sl(e,t,i,s,r,a,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sr=class extends Wc{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wc().fromJSON(s))}return this}};function i2(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_x(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i&&(r=l2(n,e,r,t)),n.length>80*t){l=n[0],o=n[1];let u=l,h=o;for(let f=t;f<s;f+=t){let p=n[f],g=n[f+1];p<l&&(l=p),g<o&&(o=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return qc(r,a,t,l,o,c,0),a}function _x(n,e,t,i,s){let r;if(s===y2(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=S1(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=S1(a/i|0,n[a],n[a+1],r);return r&&al(r,r.next)&&(Yc(r),r=r.next),r}function Wa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(al(t,t.next)||Cn(t.prev,t,t.next)===0)){if(Yc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qc(n,e,t,i,s,r,a){if(!n)return;!a&&r&&d2(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(r?r2(n,i,s,r):s2(n)){e.push(o.i,n.i,c.i),Yc(n),n=c.next,l=c.next;continue}if(n=c,n===l){a?a===1?(n=a2(Wa(n),e),qc(n,e,t,i,s,r,2)):a===2&&o2(n,e,t,i,s,r):qc(Wa(n),e,t,i,s,r,1);break}}}function s2(n){let e=n.prev,t=n,i=n.next;if(Cn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,l=e.y,o=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(l,o,c),f=Math.max(s,r,a),p=Math.max(l,o,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&vc(s,l,r,o,a,c,g.x,g.y)&&Cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function r2(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Cn(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(l,o,c),g=Math.min(u,h,f),d=Math.max(l,o,c),v=Math.max(u,h,f),x=ep(p,g,e,t,i),M=ep(d,v,e,t,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=x&&y&&y.z<=M;){if(S.x>=p&&S.x<=d&&S.y>=g&&S.y<=v&&S!==s&&S!==a&&vc(l,u,o,h,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=d&&y.y>=g&&y.y<=v&&y!==s&&y!==a&&vc(l,u,o,h,c,f,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=p&&S.x<=d&&S.y>=g&&S.y<=v&&S!==s&&S!==a&&vc(l,u,o,h,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=d&&y.y>=g&&y.y<=v&&y!==s&&y!==a&&vc(l,u,o,h,c,f,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function a2(n,e){let t=n;do{let i=t.prev,s=t.next.next;!al(i,s)&&Mx(i,t,t.next,s)&&Xc(i,s)&&Xc(s,i)&&(e.push(i.i,t.i,s.i),Yc(t),Yc(t.next),t=n=s),t=t.next}while(t!==n);return Wa(t)}function o2(n,e,t,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&g2(a,l)){let o=Sx(a,l);a=Wa(a,a.next),o=Wa(o,o.next),qc(a,e,t,i,s,r,0),qc(o,e,t,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function l2(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*i,o=r<a-1?e[r+1]*i:n.length,c=_x(n,l,o,i,!1);c===c.next&&(c.steiner=!0),s.push(m2(c))}s.sort(c2);for(let r=0;r<s.length;r++)t=u2(s[r],t);return t}function c2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function u2(n,e){let t=h2(n,e);if(!t)return e;let i=Sx(t,n);return Wa(i,i.next),Wa(t,t.next)}function h2(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(al(n,t))return t;do{if(al(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=o&&i!==t.x&&bx(s<c?i:r,s,o,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Xc(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&f2(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function f2(n,e){return Cn(n.prev,n,e.prev)<0&&Cn(e.next,n,n.next)<0}function d2(n,e,t,i){let s=n;do s.z===0&&(s.z=ep(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,p2(s)}function p2(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ep(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function m2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bx(n,e,t,i,s,r,a,l){return(s-a)*(e-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(i-l)}function vc(n,e,t,i,s,r,a,l){return!(n===a&&e===l)&&bx(n,e,t,i,s,r,a,l)}function g2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!x2(n,e)&&(Xc(n,e)&&Xc(e,n)&&v2(n,e)&&(Cn(n.prev,n,e.prev)||Cn(n,e.prev,e))||al(n,e)&&Cn(n.prev,n,n.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function al(n,e){return n.x===e.x&&n.y===e.y}function Mx(n,e,t,i){let s=Ph(Cn(n,e,t)),r=Ph(Cn(n,e,i)),a=Ph(Cn(t,i,n)),l=Ph(Cn(t,i,e));return!!(s!==r&&a!==l||s===0&&Ih(n,t,e)||r===0&&Ih(n,i,e)||a===0&&Ih(t,n,i)||l===0&&Ih(t,e,i))}function Ih(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ph(n){return n>0?1:n<0?-1:0}function x2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xc(n,e){return Cn(n.prev,n,n.next)<0?Cn(n,e,n.next)>=0&&Cn(n,n.prev,e)>=0:Cn(n,e,n.prev)<0||Cn(n,n.next,e)<0}function v2(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sx(n,e){let t=tp(n.i,n.x,n.y),i=tp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function S1(n,e,t,i){let s=tp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y2(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var np=class{static triangulate(e,t,i=2){return i2(e,t,i)}},Ha=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];w1(e),T1(i,e);let a=e.length;t.forEach(w1);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,T1(i,t[o]);let l=np.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function w1(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function T1(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $c=class n extends Sn{constructor(e=new Sr([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,d=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:_2,S,y=!1,w,_,m,b;if(x){S=x.getSpacedPoints(u),y=!0,f=!1;let ne=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(u,ne),_=new U,m=new U,b=new U}f||(v=0,p=0,g=0,d=0);let P=l.extractPoints(c),R=P.shape,A=P.holes;!Ha.isClockWise(R)&&(R=R.reverse());for(let ne=0,N=A.length;ne<N;ne++){let D=A[ne];Ha.isClockWise(D)&&(A[ne]=D.reverse())}function L(ne){let D=10000000000000001e-36,V=ne[0];for(let W=1;W<=ne.length;W++){let re=W%ne.length,ae=ne[re],ve=ae.x-V.x,ye=ae.y-V.y,ge=ve*ve+ye*ye,O=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(V.x),Math.abs(V.y)),Ee=D*O*O;if(ge<=Ee){ne.splice(re,1),W--;continue}V=ae}}L(R),A.forEach(L);let F=A.length,B=R;for(let ne=0;ne<F;ne++){let N=A[ne];R=R.concat(N)}function X(ne,N,D){return N||mt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(N,D)}let k=R.length;function H(ne,N,D){let V,W,re,ae=ne.x-N.x,ve=ne.y-N.y,ye=D.x-ne.x,ge=D.y-ne.y,O=ae*ae+ve*ve,Ee=ae*ge-ve*ye;if(Math.abs(Ee)>Number.EPSILON){let me=Math.sqrt(O),We=Math.sqrt(ye*ye+ge*ge),oe=N.x-ve/me,ot=N.y+ae/me,ke=D.x-ge/We,Ze=D.y+ye/We,I=((ke-oe)*ge-(Ze-ot)*ye)/(ae*ge-ve*ye);V=oe+ae*I-ne.x,W=ot+ve*I-ne.y;let T=V*V+W*W;if(T<=2)return new he(V,W);re=Math.sqrt(T/2)}else{let me=!1;ae>Number.EPSILON?ye>Number.EPSILON&&(me=!0):ae<-Number.EPSILON?ye<-Number.EPSILON&&(me=!0):Math.sign(ve)===Math.sign(ge)&&(me=!0),me?(V=-ve,W=ae,re=Math.sqrt(O)):(V=ae,W=ve,re=Math.sqrt(O/2))}return new he(V/re,W/re)}let q=[];for(let ne=0,N=B.length,D=N-1,V=ne+1;ne<N;ne++,D++,V++)D===N&&(D=0),V===N&&(V=0),q[ne]=H(B[ne],B[D],B[V]);let J=[],ce,ue=q.concat();for(let ne=0,N=F;ne<N;ne++){let D=A[ne];ce=[];for(let V=0,W=D.length,re=W-1,ae=V+1;V<W;V++,re++,ae++)re===W&&(re=0),ae===W&&(ae=0),ce[V]=H(D[V],D[re],D[ae]);J.push(ce),ue=ue.concat(ce)}let Te;if(v===0)Te=Ha.triangulateShape(B,A);else{let ne=[],N=[];for(let D=0;D<v;D++){let V=D/v,W=p*Math.cos(V*Math.PI/2),re=g*Math.sin(V*Math.PI/2)+d;for(let ae=0,ve=B.length;ae<ve;ae++){let ye=X(B[ae],q[ae],re);Qe(ye.x,ye.y,-W),V===0&&ne.push(ye)}for(let ae=0,ve=F;ae<ve;ae++){let ye=A[ae];ce=J[ae];let ge=[];for(let O=0,Ee=ye.length;O<Ee;O++){let me=X(ye[O],ce[O],re);Qe(me.x,me.y,-W),V===0&&ge.push(me)}V===0&&N.push(ge)}}Te=Ha.triangulateShape(ne,N)}let K=Te.length,pe=g+d;for(let ne=0;ne<k;ne++){let N=f?X(R[ne],ue[ne],pe):R[ne];y?(m.copy(w.normals[0]).multiplyScalar(N.x),_.copy(w.binormals[0]).multiplyScalar(N.y),b.copy(S[0]).add(m).add(_),Qe(b.x,b.y,b.z)):Qe(N.x,N.y,0)}for(let ne=1;ne<=u;ne++)for(let N=0;N<k;N++){let D=f?X(R[N],ue[N],pe):R[N];y?(m.copy(w.normals[ne]).multiplyScalar(D.x),_.copy(w.binormals[ne]).multiplyScalar(D.y),b.copy(S[ne]).add(m).add(_),Qe(b.x,b.y,b.z)):Qe(D.x,D.y,h/u*ne)}for(let ne=v-1;ne>=0;ne--){let N=ne/v,D=p*Math.cos(N*Math.PI/2),V=g*Math.sin(N*Math.PI/2)+d;for(let W=0,re=B.length;W<re;W++){let ae=X(B[W],q[W],V);Qe(ae.x,ae.y,h+D)}for(let W=0,re=A.length;W<re;W++){let ae=A[W];ce=J[W];for(let ve=0,ye=ae.length;ve<ye;ve++){let ge=X(ae[ve],ce[ve],V);y?Qe(ge.x,ge.y+S[u-1].y,S[u-1].x+D):Qe(ge.x,ge.y,h+D)}}}Me(),Oe();function Me(){let ne=s.length/3;if(f){let N=0,D=k*N;for(let V=0;V<K;V++){let W=Te[V];qt(W[2]+D,W[1]+D,W[0]+D)}N=u+v*2,D=k*N;for(let V=0;V<K;V++){let W=Te[V];qt(W[0]+D,W[1]+D,W[2]+D)}}else{for(let N=0;N<K;N++){let D=Te[N];qt(D[2],D[1],D[0])}for(let N=0;N<K;N++){let D=Te[N];qt(D[0]+k*u,D[1]+k*u,D[2]+k*u)}}i.addGroup(ne,s.length/3-ne,0)}function Oe(){let ne=s.length/3,N=0;xe(B,N),N+=B.length;for(let D=0,V=A.length;D<V;D++){let W=A[D];xe(W,N),N+=W.length}i.addGroup(ne,s.length/3-ne,1)}function xe(ne,N){let D=ne.length;for(;--D>=0;){let V=D,W=D-1;W<0&&(W=ne.length-1);for(let re=0,ae=u+v*2;re<ae;re++){let ve=k*re,ye=k*(re+1),ge=N+V+ve,O=N+W+ve,Ee=N+W+ye,me=N+V+ye;De(ge,O,Ee,me)}}}function Qe(ne,N,D){o.push(ne),o.push(N),o.push(D)}function qt(ne,N,D){vt(ne),vt(N),vt(D);let V=s.length/3,W=M.generateTopUV(i,s,V-3,V-2,V-1);Pt(W[0]),Pt(W[1]),Pt(W[2])}function De(ne,N,D,V){vt(ne),vt(N),vt(V),vt(N),vt(D),vt(V);let W=s.length/3,re=M.generateSideWallUV(i,s,W-6,W-3,W-2,W-1);Pt(re[0]),Pt(re[1]),Pt(re[3]),Pt(re[1]),Pt(re[2]),Pt(re[3])}function vt(ne){s.push(o[ne*3+0]),s.push(o[ne*3+1]),s.push(o[ne*3+2])}function Pt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return b2(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nf[s.type]().fromJSON(s)),new n(i,e.options)}},_2={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],l=e[i*3],o=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new he(r,a),new he(l,o),new he(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],d=e[r*3],v=e[r*3+1],x=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new he(a,1-o),new he(c,1-h),new he(f,1-g),new he(d,1-x)]:[new he(l,1-o),new he(u,1-h),new he(p,1-g),new he(v,1-x)]}};function b2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qa=class n extends Sn{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,h=new U,f=new he,p=new U,g=new U,d=new U,v=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:v=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-v,p.z=x*0,d.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:d.normalize(),o.push(d.x,d.y,d.z);break;default:v=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,p.x=x*1,p.y=-v,p.z=x*0,g.copy(p),p.x+=d.x,p.y+=d.y,p.z+=d.z,p.normalize(),o.push(p.x,p.y,p.z),d.copy(g)}for(let M=0;M<=t;M++){let S=i+M*u*s,y=Math.sin(S),w=Math.cos(S);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*y,h.y=e[_].y,h.z=e[_].x*w,a.push(h.x,h.y,h.z),f.x=M/t,f.y=_/(e.length-1),l.push(f.x,f.y);let m=o[3*_+0]*y,b=o[3*_+1],P=o[3*_+0]*w;c.push(m,b,P)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let y=S+M*e.length,w=y,_=y+e.length,m=y+e.length+1,b=y+1;r.push(w,_,b),r.push(m,b,_)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(l,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var jn=class n extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,h=e/l,f=t/o,p=[],g=[],d=[],v=[];for(let x=0;x<u;x++){let M=x*f-a;for(let S=0;S<c;S++){let y=S*h-r;g.push(y,-M,0),d.push(0,0,1),v.push(S/l),v.push(1-x/o)}}for(let x=0;x<o;x++)for(let M=0;M<l;M++){let S=M+c*x,y=M+c*(x+1),w=M+1+c*(x+1),_=M+1+c*x;p.push(S,y,_),p.push(y,w,_)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zc=class n extends Sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,u=[],h=new U,f=new U,p=[],g=[],d=[],v=[];for(let x=0;x<=i;x++){let M=[],S=x/i,y=a+S*l,w=e*Math.cos(y),_=Math.sqrt(e*e-w*w),m=0;x===0&&a===0?m=.5/t:x===i&&o===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let P=b/t,R=s+P*r;h.x=-_*Math.cos(R),h.y=w,h.z=_*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),d.push(f.x,f.y,f.z),v.push(P+m,1-S),M.push(c++)}u.push(M)}for(let x=0;x<i;x++)for(let M=0;M<t;M++){let S=u[x][M+1],y=u[x][M],w=u[x+1][M],_=u[x+1][M+1];(x!==0||a>0)&&p.push(S,y,_),(x!==i-1||o<Math.PI)&&p.push(y,w,_)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xa=class n extends Sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],u=[],h=[],f=new U,p=new U,g=new U;for(let d=0;d<=i;d++){let v=a+d/i*l;for(let x=0;x<=s;x++){let M=x/s*r;p.x=(e+t*Math.cos(v))*Math.cos(M),p.y=(e+t*Math.cos(v))*Math.sin(M),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(x/s),h.push(d/i)}}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){let x=(s+1)*d+v-1,M=(s+1)*(d-1)+v-1,S=(s+1)*(d-1)+v,y=(s+1)*d+v;o.push(x,M,y),o.push(M,S,y)}this.setIndex(o),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ya=class n extends Sn{constructor(e=new Gc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new U,o=new U,c=new he,u=new U,h=[],f=[],p=[],g=[];d(),this.setIndex(g),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function d(){for(let S=0;S<t;S++)v(S);v(r===!1?t:0),M(),x()}function v(S){u=e.getPointAt(S/t,u);let y=a.normals[S],w=a.binormals[S];for(let _=0;_<=s;_++){let m=_/s*Math.PI*2,b=Math.sin(m),P=-Math.cos(m);o.x=P*y.x+b*w.x,o.y=P*y.y+b*w.y,o.z=P*y.z+b*w.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,h.push(l.x,l.y,l.z)}}function x(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let w=(s+1)*(S-1)+(y-1),_=(s+1)*S+(y-1),m=(s+1)*S+y,b=(s+1)*(S-1)+y;g.push(w,_,b),g.push(_,m,b)}}function M(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new nf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Qa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(E1(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(E1(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mi(n){let e={};for(let t=0;t<n.length;t++){let i=Qa(n[t]);for(let s in i)e[s]=i[s]}return e}function E1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var wx={clone:Qa,merge:Mi},S2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S2,this.fragmentShader=w2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qa(e.uniforms),this.uniformsGroups=M2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rf=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jc=class extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=bf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},af=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},of=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Go(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ta=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lf=class extends ta{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:j0,endingEnd:j0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case K0:r=e,l=2*t-i;break;case Q0:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case K0:a=e,o=2*i-t;break;case Q0:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),d=g*g,v=d*g,x=-f*v+2*f*d-f*g,M=(1+f)*v+(-1.5-2*f)*d+(-.5+f)*g+1,S=(-1-p)*v+(1.5+p)*d+.5*g,y=p*v-p*d;for(let w=0;w!==l;++w)r[w]=x*a[u+w]+M*a[c+w]+S*a[o+w]+y*a[h+w];return r}},cf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==l;++f)r[f]=a[c+f]*h+a[o+f]*u;return r}},uf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hf=class extends ta{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),d=1-g;for(let v=0;v!==l;++v)r[v]=a[c+v]*d+a[o+v]*g;return r}let f=l*2,p=e-1;for(let g=0;g!==l;++g){let d=a[c+g],v=a[o+g],x=p*f+g*2,M=h[x],S=h[x+1],y=e*f+g*2,w=u[y],_=u[y+1],m=E2(i,t,M,w,s);r[g]=Tx(m,d,S,_,v)}return r}};function Tx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function T2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function E2(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=Tx(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=T2(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var os=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Go(t,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Go(e.times,Array),values:Go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lh(e.settings)&&(i.settings={inTangents:Go(e.settings.inTangents,Array),outTangents:Go(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bc:t=this.InterpolantFactoryMethodDiscrete;break;case Xh:t=this.InterpolantFactoryMethodLinear;break;case Fh:t=this.InterpolantFactoryMethodSmooth;break;case J0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return dt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bc;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Fh;case this.InterpolantFactoryMethodBezier:return J0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Lh(this.settings)&&(A1(this.settings.inTangents,e),A1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lh(this.settings)&&(R1(this.settings.inTangents,e),R1(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){mt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){mt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&A_(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fh,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let h=l*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let d=t[h+g];if(d!==t[f+g]||d!==t[p+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let h=l*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function A1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function R1(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}os.prototype.ValueTypeName="";os.prototype.TimeBufferType=Float32Array;os.prototype.ValueBufferType=Float32Array;os.prototype.DefaultInterpolation=Xh;var na=class extends os{constructor(e,t,i){super(e,t,i)}};na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=bc;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends os{constructor(e,t,i,s){super(e,t,i,s)}};ff.prototype.ValueTypeName="color";var df=class extends os{constructor(e,t,i,s){super(e,t,i,s)}};df.prototype.ValueTypeName="number";var pf=class extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)kn.slerpFlat(r,0,a,c-l,a,c,o);return r}},jc=class extends os{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}};jc.prototype.ValueTypeName="quaternion";jc.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends os{constructor(e,t,i){super(e,t,i)}};ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=bc;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends os{constructor(e,t,i,s){super(e,t,i,s)}};mf.prototype.ValueTypeName="vector";var gf=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ex=new gf,xf=class{constructor(e){this.manager=e!==void 0?e:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xf.DEFAULT_MATERIAL_NAME="__DEFAULT";var vf=class extends Oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var $0=new St,C1=new U,I1=new U,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;C1.setFromMatrixPosition(e.matrixWorld),t.position.copy(C1),I1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){$0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$o||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply($0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nh=new U,Dh=new kn,Ys=new U,Kc=class extends Oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ms,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nh,Dh,Ys),Ys.x===1&&Ys.y===1&&Ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,Ys.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Nh,Dh,Ys),Ys.x===1&&Ys.y===1&&Ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,Ys.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jr=new U,P1=new he,L1=new he,Jn=class extends Kc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(y0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(y0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,P1,L1),t.subVectors(L1,P1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(y0*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qc=class extends Kc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ip=class extends yf{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eu=class extends vf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.target=new Oi,this.shadow=new ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qs=class extends Sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vo=-90,Wo=1,ol=class extends Oi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(Vo,Wo,e,t);s.layers=this.layers,this.add(s);let r=new Jn(Vo,Wo,e,t);r.layers=this.layers,this.add(r);let a=new Jn(Vo,Wo,e,t);a.layers=this.layers,this.add(a);let l=new Jn(Vo,Wo,e,t);l.layers=this.layers,this.add(l);let o=new Jn(Vo,Wo,e,t);o.layers=this.layers,this.add(o);let c=new Jn(Vo,Wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===ms)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let d=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=d,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_f=class extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Np="\\[\\]\\.:\\/",A2=new RegExp("["+Np+"]","g"),Dp="[^"+Np+"]",R2="[^"+Np.replace("\\.","")+"]",C2=/((?:WC+[\/:])*)/.source.replace("WC",Dp),I2=/(WCOD+)?/.source.replace("WCOD",R2),P2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dp),L2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dp),N2=new RegExp("^"+C2+I2+P2+L2+"$"),D2=["material","materials","bones","map"],Uh=["__proto__","constructor","prototype"],sp=class{constructor(e,t,i){let s=i||bn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A2,"")}static parseTrackName(e){let t=N2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);D2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uh.includes(i)||Uh.includes(t.objectIndex)||Uh.includes(s)||Uh.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=sp;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y3=new Float32Array(1);var rp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Up(n,e,t,i){let s=U2(i);switch(t){case wp:return n*e;case Ef:return n*e/s.components*s.byteLength;case Af:return n*e/s.components*s.byteLength;case aa:return n*e*2/s.components*s.byteLength;case Rf:return n*e*2/s.components*s.byteLength;case Tp:return n*e*3/s.components*s.byteLength;case xs:return n*e*4/s.components*s.byteLength;case Cf:return n*e*4/s.components*s.byteLength;case iu:case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ru:case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pf:case Nf:return Math.max(n,16)*Math.max(e,8)/4;case If:case Lf:return Math.max(n,8)*Math.max(e,8)/2;case Df:case Uf:case Of:case zf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ff:case ou:case Bf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $f:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ed:case td:case nd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case id:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lu:case rd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U2(n){switch(n){case qi:case _p:return{byteLength:1,components:1};case ul:case bp:case Ls:return{byteLength:2,components:1};case wf:case Tf:return{byteLength:2,components:4};case Ps:case Sf:case bi:return{byteLength:4,components:1};case Mp:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $x(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function H2(n){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),o.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,o),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){let d=f[p],v=f[g];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++p,f[p]=v)}f.length=p+1;for(let g=0,d=f.length;g<d;g++){let v=f[g];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var G2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,W2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J2=`#ifdef USE_BATCHING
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
#endif`,j2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tb=`#ifdef USE_IRIDESCENCE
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
#endif`,nb=`#ifdef USE_BUMPMAP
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
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hb=`#define PI 3.141592653589793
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
} // validated`,fb=`vec3 transformedNormal = objectNormal;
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
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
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
}`,Cb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nb=`#ifdef USE_ANISOTROPY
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
#endif`,Db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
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
#endif`,Bb=`uniform sampler2D dfgLUT;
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
}`,kb=`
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
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jb=`#if defined( USE_POINTS_UV )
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
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tM=`#if defined( USE_MORPHCOLORS )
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
#endif`,nM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iM=`#ifdef USE_MORPHTARGETS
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
#endif`,sM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uM=`#ifdef USE_NORMALMAP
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
#endif`,hM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_M=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EM=`float getShadowMask() {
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
}`,AM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RM=`#ifdef USE_SKINNING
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
#endif`,CM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,PM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UM=`#ifdef USE_TRANSMISSION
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
#endif`,FM=`#ifdef USE_TRANSMISSION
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GM=`uniform sampler2D t2D;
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`uniform float backgroundBlurriness;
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`#include <common>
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
}`,$M=`#if DEPTH_PACKING == 3200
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
}`,ZM=`#define DISTANCE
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
}`,JM=`#define DISTANCE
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
}`,jM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QM=`uniform float scale;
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#include <common>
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#define LAMBERT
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
}`,sS=`#define LAMBERT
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
}`,rS=`#define MATCAP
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
}`,aS=`#define MATCAP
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
}`,oS=`#define NORMAL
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
}`,lS=`#define NORMAL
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
}`,cS=`#define PHONG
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
}`,uS=`#define PHONG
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
}`,hS=`#define STANDARD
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
}`,fS=`#define STANDARD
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
}`,dS=`#define TOON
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
}`,pS=`#define TOON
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
}`,mS=`uniform float size;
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
}`,gS=`uniform vec3 diffuse;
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
}`,xS=`#include <common>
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
}`,vS=`uniform vec3 color;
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
}`,yS=`uniform float rotation;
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
}`,_S=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:G2,alphahash_pars_fragment:V2,alphamap_fragment:W2,alphamap_pars_fragment:q2,alphatest_fragment:X2,alphatest_pars_fragment:Y2,aomap_fragment:$2,aomap_pars_fragment:Z2,batching_pars_vertex:J2,batching_vertex:j2,begin_vertex:K2,beginnormal_vertex:Q2,bsdfs:eb,iridescence_fragment:tb,bumpmap_pars_fragment:nb,clipping_planes_fragment:ib,clipping_planes_pars_fragment:sb,clipping_planes_pars_vertex:rb,clipping_planes_vertex:ab,color_fragment:ob,color_pars_fragment:lb,color_pars_vertex:cb,color_vertex:ub,common:hb,defaultnormal_vertex:fb,displacementmap_pars_vertex:db,displacementmap_vertex:pb,emissivemap_fragment:mb,emissivemap_pars_fragment:gb,colorspace_fragment:xb,colorspace_pars_fragment:vb,envmap_fragment:yb,envmap_common_pars_fragment:_b,envmap_pars_fragment:bb,envmap_pars_vertex:Mb,envmap_physical_pars_fragment:Nb,envmap_vertex:Sb,fog_vertex:wb,fog_pars_vertex:Tb,fog_fragment:Eb,fog_pars_fragment:Ab,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Cb,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Pb,lights_pars_begin:Lb,lights_toon_fragment:Db,lights_toon_pars_fragment:Ub,lights_phong_fragment:Fb,lights_phong_pars_fragment:Ob,lights_physical_fragment:zb,lights_physical_pars_fragment:Bb,lights_fragment_begin:kb,lights_fragment_maps:Hb,lights_fragment_end:Gb,lightprobes_pars_fragment:Vb,logdepthbuf_fragment:Wb,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Xb,logdepthbuf_vertex:Yb,map_fragment:$b,map_pars_fragment:Zb,map_particle_fragment:Jb,map_particle_pars_fragment:jb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:eM,morphcolor_vertex:tM,morphnormal_vertex:nM,morphtarget_pars_vertex:iM,morphtarget_vertex:sM,normal_fragment_begin:rM,normal_fragment_maps:aM,normal_pars_fragment:oM,normal_pars_vertex:lM,normal_vertex:cM,normalmap_pars_fragment:uM,clearcoat_normal_fragment_begin:hM,clearcoat_normal_fragment_maps:fM,clearcoat_pars_fragment:dM,iridescence_pars_fragment:pM,opaque_fragment:mM,packing:gM,premultiplied_alpha_fragment:xM,project_vertex:vM,dithering_fragment:yM,dithering_pars_fragment:_M,roughnessmap_fragment:bM,roughnessmap_pars_fragment:MM,shadowmap_pars_fragment:SM,shadowmap_pars_vertex:wM,shadowmap_vertex:TM,shadowmask_pars_fragment:EM,skinbase_vertex:AM,skinning_pars_vertex:RM,skinning_vertex:CM,skinnormal_vertex:IM,specularmap_fragment:PM,specularmap_pars_fragment:LM,tonemapping_fragment:NM,tonemapping_pars_fragment:DM,transmission_fragment:UM,transmission_pars_fragment:FM,uv_pars_fragment:OM,uv_pars_vertex:zM,uv_vertex:BM,worldpos_vertex:kM,background_vert:HM,background_frag:GM,backgroundCube_vert:VM,backgroundCube_frag:WM,cube_vert:qM,cube_frag:XM,depth_vert:YM,depth_frag:$M,distance_vert:ZM,distance_frag:JM,equirect_vert:jM,equirect_frag:KM,linedashed_vert:QM,linedashed_frag:eS,meshbasic_vert:tS,meshbasic_frag:nS,meshlambert_vert:iS,meshlambert_frag:sS,meshmatcap_vert:rS,meshmatcap_frag:aS,meshnormal_vert:oS,meshnormal_frag:lS,meshphong_vert:cS,meshphong_frag:uS,meshphysical_vert:hS,meshphysical_frag:fS,meshtoon_vert:dS,meshtoon_frag:pS,points_vert:mS,points_frag:gS,shadow_vert:xS,shadow_frag:vS,sprite_vert:yS,sprite_frag:_S},hu=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Dc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Za});r.uniforms.tEquirect.value=t;let a=new Je(s,r),l=t.minFilter;return t.minFilter===Tr&&(t.minFilter=Ui),new ol(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},hd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ol(1,10,null),this._boxMesh=new Je(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wr||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ax(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ax(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fd(n,e,t){return new hu(n,{minFilter:Tr,generateMipmaps:e,type:Ls,colorSpace:Mc,depthBuffer:t})}function dl(n,e,t){return new sn({name:n,uniforms:e,vertexShader:zt.cube_vert,fragmentShader:t,side:Hn,blending:Za,depthTest:!1,depthWrite:!1})}function Ax(n){return dl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rx(n){return dl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bS=256,Cx=256,MS=512,zp=class{constructor(e){this._cubeMapGenerator=new hd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(od(6/r),16),bS),l=Math.min(2*a,Cx),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=fd(a,!1,!1),i.texture.minFilter=Ui);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=SS());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wr||e.mapping===ra?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(od(s),Cx),MS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function SS(){return dl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},nr={basic:{uniforms:Mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Mi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Mi([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Mi([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Mi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Mi([Ue.points,Ue.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Mi([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Mi([Ue.common,Ue.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Mi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Mi([Ue.sprite,Ue.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Mi([Ue.common,Ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Mi([Ue.lights,Ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};nr.physical={uniforms:Mi([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var cd={r:0,b:0,g:0},wS=new St,Zx=new wt;Zx.set(-1,0,0,0,1,0,0,0,1);function TS(n,e,t,i,s,r){let a=new rt(0),l=s===!0?0:1,o,c,u=null,h=0,f=null,p=new WeakMap,g=null;function d(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let m=_.mapping;(m===wr||m===ra||m===tu||m===nu)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=v(w):_=e.get(_)}return _}function v(w){let _=w.background,m=p.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(w,m));let b=w.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==b){let P=_.image;if(!(P&&(_.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new zp(n)),m.renderTarget=g.fromTexture(_,b,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(w){let _=!1,m=d(w);m===null?S(a,l):m&&m.isColor&&(S(m,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,_){let m=d(_);m&&m.isCubeTexture?(c===void 0&&(c=new Je(new ea(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Qa(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zx),c.material.toneMapped=Yt.getTransfer(m.colorSpace)!==nn,(u!==m||h!==m.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Je(new jn(2,2),new sn({name:"BackgroundMaterial",uniforms:Qa(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:sa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.toneMapped=Yt.getTransfer(m.colorSpace)!==nn,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function S(w,_){w.getRGB(cd,Lp(n)),t.buffers.color.setClear(cd.r,cd.g,cd.b,_,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,S(a,l)},render:x,addToRenderList:M,dispose:y}}function ES(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function l(A,C,L,F,B){let X=!1,k=h(A,F,L,C);r!==k&&(r=k,c(r.object)),X=p(A,F,L,B),X&&g(A,F,L,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(A,C,L,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,C,L,F){let B=F.wireframe===!0,X=i[C.id];X===void 0&&(X={},i[C.id]=X);let k=A.isInstancedMesh===!0?A.id:0,H=X[k];H===void 0&&(H={},X[k]=H);let q=H[L.id];q===void 0&&(q={},H[L.id]=q);let J=q[B];return J===void 0&&(J=f(o()),q[B]=J),J}function f(A){let C=[],L=[],F=[];for(let B=0;B<t;B++)C[B]=0,L[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:F,object:A,attributes:{},index:null}}function p(A,C,L,F){let B=r.attributes,X=C.attributes,k=0,H=L.getAttributes();for(let q in H)if(H[q].location>=0){let ce=B[q],ue=X[q];if(ue===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ce===void 0||ce.attribute!==ue||ue&&ce.data!==ue.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(A,C,L,F){let B={},X=C.attributes,k=0,H=L.getAttributes();for(let q in H)if(H[q].location>=0){let ce=X[q];ce===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));let ue={};ue.attribute=ce,ce&&ce.data&&(ue.data=ce.data),B[q]=ue,k++}r.attributes=B,r.attributesNum=k,r.index=F}function d(){let A=r.newAttributes;for(let C=0,L=A.length;C<L;C++)A[C]=0}function v(A){x(A,0)}function x(A,C){let L=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;L[A]=1,F[A]===0&&(n.enableVertexAttribArray(A),F[A]=1),B[A]!==C&&(n.vertexAttribDivisor(A,C),B[A]=C)}function M(){let A=r.newAttributes,C=r.enabledAttributes;for(let L=0,F=C.length;L<F;L++)C[L]!==A[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function S(A,C,L,F,B,X,k){k===!0?n.vertexAttribIPointer(A,C,L,B,X):n.vertexAttribPointer(A,C,L,F,B,X)}function y(A,C,L,F){d();let B=F.attributes,X=L.getAttributes(),k=C.defaultAttributeValues;for(let H in X){let q=X[H];if(q.location>=0){let J=B[H];if(J===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let ce=J.normalized,ue=J.itemSize,Te=e.get(J);if(Te===void 0)continue;let K=Te.buffer,pe=Te.type,Me=Te.bytesPerElement,Oe=pe===n.INT||pe===n.UNSIGNED_INT||J.gpuType===Sf;if(J.isInterleavedBufferAttribute){let xe=J.data,Qe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,qt=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)x(q.location+De,xe.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let De=0;De<q.locationSize;De++)v(q.location+De);n.bindBuffer(n.ARRAY_BUFFER,K);for(let De=0;De<q.locationSize;De++)S(q.location+De,ue/q.locationSize,pe,ce,Qe*Me,(qt+ue/q.locationSize*De)*Me,Oe)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)x(q.location+xe,J.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<q.locationSize;xe++)v(q.location+xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,ue/q.locationSize,pe,ce,ue*Me,ue/q.locationSize*xe*Me,Oe)}}else if(k!==void 0){let ce=k[H];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(q.location,ce);break;case 3:n.vertexAttrib3fv(q.location,ce);break;case 4:n.vertexAttrib4fv(q.location,ce);break;default:n.vertexAttrib1fv(q.location,ce)}}}}M()}function w(){P();for(let A in i){let C=i[A];for(let L in C){let F=C[L];for(let B in F){let X=F[B];for(let k in X)u(X[k].object),delete X[k];delete F[B]}}delete i[A]}}function _(A){if(i[A.id]===void 0)return;let C=i[A.id];for(let L in C){let F=C[L];for(let B in F){let X=F[B];for(let k in X)u(X[k].object),delete X[k];delete F[B]}}delete i[A.id]}function m(A){for(let C in i){let L=i[C];for(let F in L){let B=L[F];if(B[A.id]===void 0)continue;let X=B[A.id];for(let k in X)u(X[k].object),delete X[k];delete B[A.id]}}}function b(A){for(let C in i){let L=i[C],F=A.isInstancedMesh===!0?A.id:0,B=L[F];if(B!==void 0){for(let X in B){let k=B[X];for(let H in k)u(k[H].object),delete k[H];delete B[X]}delete L[F],Object.keys(L).length===0&&delete i[C]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:d,enableAttribute:v,disableUnusedAttributes:M}}function AS(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function RS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==xs&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let b=m===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==qi&&m!==bi&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:d,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:_}}function CS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Cs,l=new wt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,x=n.get(h);if(!s||g===null||g.length===0||r&&!v)r?u(null):c();else{let M=r?0:i,S=M*4,y=x.clippingState||null;o.value=y,y=u(g,f,S,p);for(let w=0;w!==S;++w)y[w]=t[w];x.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=o.value,g!==!0||v===null){let x=p+d*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(v===null||v.length<x)&&(v=new Float32Array(x));for(let S=0,y=p;S!==d;++S,y+=4)a.copy(h[S]).applyMatrix4(M,l),a.normal.toArray(v,y),v[y+3]=a.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}}var Ix=256,IS=3,PS=20,Jx=256,jx=16,LS=3,NS=new U,DS=new rt,dd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=NS}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,f=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,d=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,d===null&&(e.background=o.getClearColor(DS));let v=new ol(i,s,u);return v.position.copy(l),v.update(o,e),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=p,o.autoClearStencil=g,e.background=d,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ix,od(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===ra?this._setSize(e.image.length===0?Ix:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=fd(e,!1,!1),i=Math.log2(e)-IS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=US(),this._integrationMaterial=FS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jx);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-LS)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Jx*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=OS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function US(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jx}u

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
	`)}function FS(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jx}},`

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
	`)}function OS(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PS}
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
	`)}function zS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===tu||p===nu)if(e.has(f)){let g=e.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let d=new hu(g.height);return d.fromEquirectangularTexture(n,f),e.set(f,d),f.addEventListener("dispose",c),l(d.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===tu||p===nu,d=p===wr||p===ra;if(g||d){let v=t.get(f),x=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new dd(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let M=f.image;return g&&M&&M.height>0||d&&M&&o(M)?(i===null&&(i=new dd(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function l(f,p){return p===tu?f.mapping=wr:p===nu&&(f.mapping=ra),f}function o(f){let p=0,g=6;for(let d=0;d<g;d++)f[d]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function BS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zs("WebGLRenderer: "+i+" extension not supported."),s}}}function kS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let d=r.get(g);d&&(e.remove(d),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,d){return s[d.id]!==void 0||(d.addEventListener("dispose",l),s[d.id]=new WeakRef(d),a.register(d,d.id,d),t.memory.geometries++),d}function u(g){let d=g.attributes;for(let v in d)e.update(d[v],n.ARRAY_BUFFER)}function h(g){let d=g.index,v=g.attributes.position,x=0;if(v===void 0)return;let M=d!==null?d.count:v.count-1,S=v.count>=65535?Qo:Kr,y=new S(Math.ceil(M/3)*6,1),w=y.array;if(d!==null){let m=d.array;x=d.version;for(let b=0,P=0;b<M;b+=3){let R=m[b+0],A=m[b+1],C=m[b+2];w[P++]=R,w[P++]=A,w[P++]=A,w[P++]=C,w[P++]=C,w[P++]=R}}else{x=v.version;for(let m=0,b=0;m<M;m+=3){let P=m+0,R=m+1,A=m+2;w[b++]=P,w[b++]=R,w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=P}}y.version=x;let _=r.get(g);_&&e.remove(_),r.set(g,y)}function f(g){let d=r.get(g);if(d){let v=g.index;v!==null&&d.version<v.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let d=s[g].deref();d!==void 0&&o(d)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function HS(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function o(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let d=0;for(let v=0;v<p;v++)d+=f[v];t.update(d,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function GS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function VS(n,e,t){let i=new WeakMap,s=new kt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==h){let P=function(){m.dispose(),i.delete(l),l.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,d=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),d===!0&&(S=3);let y=l.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let _=new Float32Array(y*w*4*h),m=new Ec(_,y,w,h);m.type=bi,m.needsUpdate=!0;let b=S*4;for(let R=0;R<h;R++){let A=v[R],C=x[R],L=M[R],F=y*w*4*R;for(let B=0;B<A.count;B++){let X=B*b;p===!0&&(s.fromBufferAttribute(A,B),_[F+X+0]=s.x,_[F+X+1]=s.y,_[F+X+2]=s.z,_[F+X+3]=0),g===!0&&(s.fromBufferAttribute(C,B),_[F+X+4]=s.x,_[F+X+5]=s.y,_[F+X+6]=s.z,_[F+X+7]=0),d===!0&&(s.fromBufferAttribute(L,B),_[F+X+8]=s.x,_[F+X+9]=s.y,_[F+X+10]=s.z,_[F+X+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:m,size:new he(y,w)},i.set(l,f),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<c.length;d++)p+=c[d];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function WS(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var qS={[hp]:"LINEAR_TONE_MAPPING",[fp]:"REINHARD_TONE_MAPPING",[dp]:"CINEON_TONE_MAPPING",[pp]:"ACES_FILMIC_TONE_MAPPING",[gp]:"AGX_TONE_MAPPING",[xp]:"NEUTRAL_TONE_MAPPING",[mp]:"CUSTOM_TONE_MAPPING"};function XS(n,e,t,i,s,r){let a=new yi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new Sn;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let h=new rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Je(u,h),p=new Qc(-1,1,1,-1,0,1),g=null,d=null,v=!1,x,M=null,S=[],y=!1,w=performance.now();this.setSize=function(_,m){a.setSize(_,m),l!==null&&l.setSize(_,m),o!==null&&o.setSize(_,m);for(let b=0;b<S.length;b++){let P=S[b];P.setSize&&P.setSize(_,m)}},this.setEffects=function(_){S=_,y=S.length>0&&S[0].isRenderPass===!0;let m=a.width,b=a.height;S.length>0&&l===null&&(l=new yi(m,b,{type:Ls,depthBuffer:!1,stencilBuffer:!1}),o=new yi(m,b,{type:Ls,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mr(m,b),r===!0&&(c.format=er,c.type=Ka)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let A=S[R];A.setSize&&A.setSize(m,b),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,m){if(v||_.toneMapping===gs&&S.length===0)return!1;if(M=m,m!==null){let b=m.width,P=m.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return y===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=gs,!0},this.hasRenderPass=function(){return y},this.end=function(_){_.toneMapping=x,v=!0;let m=performance.now(),b=(m-w)/1e3;w=m;let P=a,R=l;for(let A=0;A<S.length;A++){let C=S[A];C.enabled!==!1&&(C.render(_,R,P,b),C.needsSwap!==!1&&(P=R,R=R===l?o:l))}if(g!==_.outputColorSpace||d!==_.toneMapping){g=_.outputColorSpace,d=_.toneMapping,h.defines={},Yt.getTransfer(g)===nn&&(h.defines.SRGB_TRANSFER="");let A=qS[d];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,_.setRenderTarget(M),_.render(f,p),M=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Kx=new Fi,Qx=new Mr(1,1),ev=new Uc(1),tv=new Ec,nv=new Jh,iv=new Dc,Px=[],Lx=[],Nx=new Float32Array(16),Dx=new Float32Array(9),Ux=new Float32Array(4);function pl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Px[s];if(r===void 0&&(r=new Float32Array(s),Px[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Kn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function md(n,e){let t=Lx[e];t===void 0&&(t=new Int32Array(e),Lx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function YS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;n.uniform2fv(this.addr,e),Qn(t,e)}}function ZS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kn(t,e))return;n.uniform3fv(this.addr,e),Qn(t,e)}}function JS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;n.uniform4fv(this.addr,e),Qn(t,e)}}function jS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,i))return;Ux.set(i),n.uniformMatrix2fv(this.addr,!1,Ux),Qn(t,i)}}function KS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,i))return;Dx.set(i),n.uniformMatrix3fv(this.addr,!1,Dx),Qn(t,i)}}function QS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,i))return;Nx.set(i),n.uniformMatrix4fv(this.addr,!1,Nx),Qn(t,i)}}function ew(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;n.uniform2iv(this.addr,e),Qn(t,e)}}function nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kn(t,e))return;n.uniform3iv(this.addr,e),Qn(t,e)}}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;n.uniform4iv(this.addr,e),Qn(t,e)}}function sw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;n.uniform2uiv(this.addr,e),Qn(t,e)}}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kn(t,e))return;n.uniform3uiv(this.addr,e),Qn(t,e)}}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;n.uniform4uiv(this.addr,e),Qn(t,e)}}function gd(n){return n.version===0&&(n.compareFunction=Rp,n.needsUpdate=!0),n}function lw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=gd(Qx):r=Kx,t.setTexture2D(e||r,s)}function cw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nv,s)}function uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=gd(ev):r=iv,t.setTextureCube(e||r,s)}function hw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tv,s)}function fw(n){switch(n){case 5126:return YS;case 35664:return $S;case 35665:return ZS;case 35666:return JS;case 35674:return jS;case 35675:return KS;case 35676:return QS;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return sw;case 36294:return rw;case 36295:return aw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return hw}}function dw(n,e){n.uniform1fv(this.addr,e)}function pw(n,e){let t=pl(e,this.size,2);n.uniform2fv(this.addr,t)}function mw(n,e){let t=pl(e,this.size,3);n.uniform3fv(this.addr,t)}function gw(n,e){let t=pl(e,this.size,4);n.uniform4fv(this.addr,t)}function xw(n,e){let t=pl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vw(n,e){let t=pl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yw(n,e){let t=pl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _w(n,e){n.uniform1iv(this.addr,e)}function bw(n,e){n.uniform2iv(this.addr,e)}function Mw(n,e){n.uniform3iv(this.addr,e)}function Sw(n,e){n.uniform4iv(this.addr,e)}function ww(n,e){n.uniform1uiv(this.addr,e)}function Tw(n,e){n.uniform2uiv(this.addr,e)}function Ew(n,e){n.uniform3uiv(this.addr,e)}function Aw(n,e){n.uniform4uiv(this.addr,e)}function Rw(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Kn(i,r)||(n.uniform1iv(this.addr,r),Qn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=gd(Qx):a=Kx;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Cw(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Kn(i,r)||(n.uniform1iv(this.addr,r),Qn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nv,r[a])}function Iw(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Kn(i,r)||(n.uniform1iv(this.addr,r),Qn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gd(ev):a=iv;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Pw(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Kn(i,r)||(n.uniform1iv(this.addr,r),Qn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tv,r[a])}function Lw(n){switch(n){case 5126:return dw;case 35664:return pw;case 35665:return mw;case 35666:return gw;case 35674:return xw;case 35675:return vw;case 35676:return yw;case 5124:case 35670:return _w;case 35667:case 35671:return bw;case 35668:case 35672:return Mw;case 35669:case 35673:return Sw;case 5125:return ww;case 36294:return Tw;case 36295:return Ew;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return Iw;case 36289:case 36303:case 36311:case 36292:return Pw}}var Bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fw(t.type)}},kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lw(t.type)}},Hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},Fp=/(\w+)(\])?(\[|\.)?/g;function Fx(n,e){n.seq.push(e),n.map[e.id]=e}function Nw(n,e,t){let i=n.name,s=i.length;for(Fp.lastIndex=0;;){let r=Fp.exec(i),a=Fp.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Fx(t,c===void 0?new Bp(l,n,e):new kp(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new Hp(l),Fx(t,h)),t=h}}}var fl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Nw(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ox(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Dw=37297,Uw=0;function Fw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var zx=new wt;function Ow(n){Yt._getMatrix(zx,Yt.workingColorSpace,n);let e=`mat3( ${zx.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Sc:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fw(n.getShaderSource(e),l)}else return r}function zw(n,e){let t=Ow(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bw={[hp]:"Linear",[fp]:"Reinhard",[dp]:"Cineon",[pp]:"ACESFilmic",[gp]:"AgX",[xp]:"Neutral",[mp]:"Custom"};function kw(n,e){let t=Bw[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ud=new U;function Hw(){Yt.getLuminanceCoefficients(ud);let n=ud.x.toFixed(4),e=ud.y.toFixed(4),t=ud.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uu).join(`
`)}function Vw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ww(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function uu(n){return n!==""}function kx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(n){return n.replace(qw,Xw)}function Xw(n,e){let t=zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gp(t)}var Yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gx(n){return n.replace(Yw,$w)}function $w(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zw={[$a]:"SHADOWMAP_TYPE_PCF",[ll]:"SHADOWMAP_TYPE_VSM"};function Jw(n){return Zw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jw={[ra]:"ENVMAP_MODE_REFRACTION"};function Kw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qw={[bf]:"ENVMAP_BLENDING_MULTIPLY",[ex]:"ENVMAP_BLENDING_MIX",[tx]:"ENVMAP_BLENDING_ADD"};function eT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qw[n.combine]||"ENVMAP_BLENDING_NONE"}function tT(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Jw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Kw(t),h=eT(t),f=Gw(t),p=Vw(r),g=s.createProgram(),d,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uu).join(`
`),d.length>0&&(d+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uu).join(`
`),v.length>0&&(v+=`
`)):(d=[Vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uu).join(`
`),v=[Vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?zt.tonemapping_pars_fragment:"",t.toneMapping!==gs?kw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,zw("linearToOutputTexel",t.outputColorSpace),Hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uu).join(`
`)),a=Gp(a),a=kx(a,t),a=Hx(a,t),l=Gp(l),l=kx(l,t),l=Hx(l,t),a=Gx(a),l=Gx(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["#define varying in",t.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+d+a,S=x+v+l,y=Ox(s,s.VERTEX_SHADER,M),w=Ox(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(R){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",F=A.trim(),B=C.trim(),X=L.trim(),k=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let q=Bx(s,y,"vertex"),J=Bx(s,w,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+q+`
`+J)}else F!==""?dt("WebGLProgram: Program Info Log:",F):(B===""||X==="")&&(H=!1);H&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:d},fragmentShader:{log:X,prefix:v}})}s.deleteShader(y),s.deleteShader(w),m=new fl(s,g),b=Ww(s,g)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Dw)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var nT=0,Vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wp(e),t.set(e,i)),i}},Wp=class{constructor(e){this.id=nT++,this.code=e,this.usedTimes=0}};function iT(n){return n===aa||n===ou||n===lu}function sT(n,e,t,i,s,r){let a=new Ac,l=new Vp,o=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return o.add(m),m===0?"uv":`uv${m}`}function g(m,b,P,R,A,C){let L=R.fog,F=A.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||B,X),H=f[m.type],q=i.precision;m.precision!==null&&(q=i.getMaxPrecision(m.precision),q!==m.precision&&dt("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ce=J!==void 0?J.length:0,ue=0;F.morphAttributes.position!==void 0&&(ue=1),F.morphAttributes.normal!==void 0&&(ue=2),F.morphAttributes.color!==void 0&&(ue=3);let Te,K,pe,Me;if(H){let Ne=nr[H];Te=Ne.vertexShader,K=Ne.fragmentShader}else{Te=m.vertexShader,K=m.fragmentShader;let Ne=l.getVertexShaderStage(m),Ft=l.getFragmentShaderStage(m);l.update(m,Ne,Ft),pe=Ne.id,Me=Ft.id}let Oe=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Qe=A.isInstancedMesh===!0,qt=A.isBatchedMesh===!0,De=!!m.map,vt=!!m.matcap,Pt=!!k,ne=Pt&&k.isPMREMTexture===!0,N=!!m.aoMap,D=!!m.lightMap,V=!!m.bumpMap&&m.wireframe===!1,W=!!m.normalMap,re=!!m.displacementMap,ae=!!m.emissiveMap,ve=!!m.metalnessMap,ye=!!m.roughnessMap,ge=m.anisotropy>0,O=m.clearcoat>0,Ee=m.diffuseRoughness>0,me=m.dispersion>0,We=m.retroreflectivity>0,oe=m.iridescence>0,ot=m.sheen>0,ke=m.transmission>0,Ze=ge&&!!m.anisotropyMap,I=O&&!!m.clearcoatMap,T=O&&!!m.clearcoatNormalMap,Y=O&&!!m.clearcoatRoughnessMap,le=Ee&&!!m.diffuseRoughnessMap,te=oe&&!!m.iridescenceMap,_e=oe&&!!m.iridescenceThicknessMap,Se=ot&&!!m.sheenColorMap,ie=ot&&!!m.sheenRoughnessMap,se=!!m.specularMap,Ae=!!m.specularColorMap,qe=!!m.specularIntensityMap,z=ke&&!!m.transmissionMap,ee=ke&&!!m.thicknessMap,fe=!!m.gradientMap,be=!!m.alphaMap,Re=m.alphaTest>0,Le=!!m.alphaHash,ft=!!m.extensions,de=gs;m.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(de=n.toneMapping);let Lt=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,et={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:Te,fragmentShader:K,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:qt,batchingColor:qt&&A._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&A.instanceColor!==null,instancingMorph:Qe&&A.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:vt,envMap:Pt,envMapMode:Pt&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?Lt.length-1:null,envMapSize:ne?Lt[0].width:null,aoMap:N,lightMap:D,bumpMap:V,normalMap:W,displacementMap:re,emissiveMap:ae,normalMapObjectSpace:W&&m.normalMapType===rx,normalMapTangentSpace:W&&m.normalMapType===ad,packedNormalMap:W&&m.normalMapType===ad&&iT(m.normalMap.format),metalnessMap:ve,roughnessMap:ye,anisotropy:ge,anisotropyMap:Ze,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Ee,diffuseRoughnessMap:le,dispersion:me,retroreflection:We,iridescence:oe,iridescenceMap:te,iridescenceThicknessMap:_e,sheen:ot,sheenColorMap:Se,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ae,specularIntensityMap:qe,transmission:ke,transmissionMap:z,thicknessMap:ee,gradientMap:fe,opaque:m.transparent===!1&&m.blending===cl&&m.alphaToCoverage===!1,alphaMap:be,alphaTest:Re,alphaHash:Le,combine:m.combine,mapUv:De&&p(m.map.channel),aoMapUv:N&&p(m.aoMap.channel),lightMapUv:D&&p(m.lightMap.channel),bumpMapUv:V&&p(m.bumpMap.channel),normalMapUv:W&&p(m.normalMap.channel),displacementMapUv:re&&p(m.displacementMap.channel),emissiveMapUv:ae&&p(m.emissiveMap.channel),metalnessMapUv:ve&&p(m.metalnessMap.channel),roughnessMapUv:ye&&p(m.roughnessMap.channel),anisotropyMapUv:Ze&&p(m.anisotropyMap.channel),clearcoatMapUv:I&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(m.sheenRoughnessMap.channel),specularMapUv:se&&p(m.specularMap.channel),specularColorMapUv:Ae&&p(m.specularColorMap.channel),specularIntensityMapUv:qe&&p(m.specularIntensityMap.channel),transmissionMapUv:z&&p(m.transmissionMap.channel),thicknessMapUv:ee&&p(m.thicknessMap.channel),alphaMapUv:be&&p(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(W||ge),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(De||be),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&W===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&Yt.getTransfer(m.map.colorSpace)===nn,decodeVideoTextureEmissive:ae&&m.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(m.emissiveMap.colorSpace)===nn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Un,flipSided:m.side===Hn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ft&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&m.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return et.vertexUv1s=o.has(1),et.vertexUv2s=o.has(2),et.vertexUv3s=o.has(3),o.clear(),et}function d(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)b.push(P),b.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(v(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function v(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let b=f[m.type],P;if(b){let R=nr[b];P=wx.clone(R.uniforms)}else P=m.uniforms;return P}function S(m,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new tT(n,b,m,s),c.push(P),u.set(b,P)),P}function y(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function w(m){l.remove(m)}function _(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:_}}function rT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function aT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,g,d,v,x){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:d,renderOrder:f.renderOrder,z:v,group:x},n[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=g,M.materialVariant=a(f),M.groupOrder=d,M.renderOrder=f.renderOrder,M.z=v,M.group=x),e++,M}function o(f,p,g,d,v,x,M){M.reversedDepth===!0&&(v=-v);let S=l(f,p,g,d,v,x);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(f,p,g,d,v,x){let M=l(f,p,g,d,v,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(f,p){t.length>1&&t.sort(f||aT),i.length>1&&i.sort(p||Wx),s.length>1&&s.sort(p||Wx)}function h(){for(let f=e,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function oT(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new qx,n.set(i,[a])):s>=r.length?(a=new qx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function lT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new rt};break;case"SpotLight":t={position:new U,direction:new U,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function cT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uT=0;function hT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fT(n){let e=new lT,t=cT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new St,a=new St;function l(c){let u=0,h=0,f=0,p=0,g=0,d=0,v=0,x=0,M=0,S=0,y=0,w=0,_=0,m=0,b=0,P=0;c.sort(hT);for(let A=0,C=c.length;A<C;A++){let L=c[A],F=L.color,B=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===aa?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*B,h+=F.g*B,f+=F.b*B;else if(L.isSunLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=k;let ce=q.getViewportCount();for(let ue=0;ue<ce;ue++)i.sunShadowMatrix[d+ue]=q.getMatrix(ue),i.sunShadowCascade[d+ue]=q._cascadeData[ue];d+=ce,g++}i.sun[p]=H,p++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=k,i.directionalShadowMatrix[v]=L.shadow.matrix,w++}i.directional[v]=H,v++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(F).multiplyScalar(B),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[M]=H;let q=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[M]=q.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=k,m++}M++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(F).multiplyScalar(B),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=H,S++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let q=L.shadow,J=t.get(L);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=L.shadow.matrix,_++}i.point[x]=H,x++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(B),H.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[y]=H,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==_||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=M,i.rectArea.length=S,i.point.length=x,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=v,R.pointLength=x,R.spotLength=M,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=_,R.numSpotShadows=m,R.numSpotMaps=b,i.version=uT++)}function o(c,u){let h=0,f=0,p=0,g=0,d=0,v=0,x=u.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),h++}else if(y.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let w=i.rectArea[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),p++}else if(y.isHemisphereLight){let w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),v++}}}return{setup:l,setupView:o,state:i}}function Xx(n){let e=new fT(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function o(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function dT(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Xx(n),e.set(s,[l])):r>=a.length?(l=new Xx(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var pT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mT=`uniform sampler2D shadow_pass;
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
}`,gT=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],xT=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Yx=new St,cu=new U,Op=new U;function vT(n,e,t){let i=new Qr,s=new he,r=new he,a=new kt,l=new af,o=new of,c={},u=t.maxTextureSize,h={[sa]:Hn,[Hn]:sa,[Un]:Un},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:pT,fragmentShader:mT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Sn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Je(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let x=this.type;this.render=function(_,m,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||_.length===0)return;this.type===U1&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$a);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Za),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=x!==this.type;L&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=_.length;F<B;F++){let X=_[F],k=X.shadow;if(k===void 0){dt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let H=k.getFrameExtents();s.multiply(H),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,k.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ll){if(X.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new yi(s.x,s.y,{format:aa,type:Ls,minFilter:Ui,magFilter:Ui,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Mr(s.x,s.y,bi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Js,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn}else X.isPointLight?(k.map=new hu(s.x),k.map.depthTexture=new Uc(s.x,Ps)):(k.map=new yi(s.x,s.y),k.map.depthTexture=new Mr(s.x,s.y,Ps)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Js,this.type===$a?(k.map.depthTexture.compareFunction=q?Ap:Ep,k.map.depthTexture.minFilter=Ui,k.map.depthTexture.magFilter=Ui):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);let ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ue=0;ue<J;ue++){let Te=k.getCamera(ue);if(X.isPointLight){let K=k.camera,pe=k.matrix,Me=X.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),cu.setFromMatrixPosition(X.matrixWorld),K.position.copy(cu),Op.copy(K.position),Op.add(gT[ue]),K.up.copy(xT[ue]),K.lookAt(Op),K.updateMatrixWorld(),pe.makeTranslation(-cu.x,-cu.y,-cu.z),Yx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Yx,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(k.map),n.clear());let K=k.getViewport(ue);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(a)}i=k.getFrustum(ue),y(m,b,Te,X,ce,this.type)}k.isPointLightShadow!==!0&&this.type===ll&&M(k,b),k.needsUpdate=!1}x=this.type,v.needsUpdate=!1,n.setRenderTarget(P,R,A)};function M(_,m){let b=e.update(d);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new yi(s.x,s.y,{format:aa,type:Ls}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(m,null,b,f,d,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(m,null,b,p,d,null)}function S(_,m,b,P){let R=null,A=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)R=A;else if(R=b.isPointLight===!0?o:l,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let C=R.uuid,L=m.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let B=F[L];B===void 0&&(B=R.clone(),F[L]=B,m.addEventListener("dispose",w)),R=B}if(R.visible=m.visible,R.wireframe=m.wireframe,P===ll?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:h[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=n.properties.get(R);C.light=b}return R}function y(_,m,b,P,R,A){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===ll)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let F=e.update(_),B=_.material;if(Array.isArray(B)){let X=F.groups;for(let k=0,H=X.length;k<H;k++){let q=X[k],J=B[q.materialIndex];if(J&&J.visible){let ce=S(_,J,P,A);_.onBeforeShadow(n,_,m,b,F,ce,q),n.renderBufferDirect(b,null,F,ce,_,q),_.onAfterShadow(n,_,m,b,F,ce,q)}}}else if(B.visible){let X=S(_,B,P,A);_.onBeforeShadow(n,_,m,b,F,X,null),n.renderBufferDirect(b,null,F,X,_,null),_.onAfterShadow(n,_,m,b,F,X,null)}}let L=_.children;for(let F=0,B=L.length;F<B;F++)y(L[F],m,b,P,R,A)}function w(_){_.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],R=_.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function yT(n,e){function t(){let z=!1,ee=new kt,fe=null,be=new kt(0,0,0,0);return{setMask:function(Re){fe!==Re&&!z&&(n.colorMask(Re,Re,Re,Re),fe=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Le,ft,de,Lt){Lt===!0&&(Re*=de,Le*=de,ft*=de),ee.set(Re,Le,ft,de),be.equals(ee)===!1&&(n.clearColor(Re,Le,ft,de),be.copy(ee))},reset:function(){z=!1,fe=null,be.set(-1,0,0,0)}}}function i(){let z=!1,ee=!1,fe=null,be=null,Re=null;return{setReversed:function(Le){if(ee!==Le){let ft=e.get("EXT_clip_control");Le?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),ee=Le;let de=Re;Re=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Le){Le?xe(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(Le){fe!==Le&&!z&&(n.depthMask(Le),fe=Le)},setFunc:function(Le){if(ee&&(Le=mx[Le]),be!==Le){switch(Le){case zh:n.depthFunc(n.NEVER);break;case Bh:n.depthFunc(n.ALWAYS);break;case kh:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case Hh:n.depthFunc(n.EQUAL);break;case Gh:n.depthFunc(n.GEQUAL);break;case Vh:n.depthFunc(n.GREATER);break;case Wh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Re!==Le&&(Re=Le,ee&&(Le=1-Le),n.clearDepth(Le))},reset:function(){z=!1,fe=null,be=null,Re=null,ee=!1}}}function s(){let z=!1,ee=null,fe=null,be=null,Re=null,Le=null,ft=null,de=null,Lt=null;return{setTest:function(et){z||(et?xe(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(et){ee!==et&&!z&&(n.stencilMask(et),ee=et)},setFunc:function(et,Ne,Ft){(fe!==et||be!==Ne||Re!==Ft)&&(n.stencilFunc(et,Ne,Ft),fe=et,be=Ne,Re=Ft)},setOp:function(et,Ne,Ft){(Le!==et||ft!==Ne||de!==Ft)&&(n.stencilOp(et,Ne,Ft),Le=et,ft=Ne,de=Ft)},setLocked:function(et){z=et},setClear:function(et){Lt!==et&&(n.clearStencil(et),Lt=et)},reset:function(){z=!1,ee=null,fe=null,be=null,Re=null,Le=null,ft=null,de=null,Lt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,u={},h={},f={},p=new WeakMap,g=[],d=null,v=!1,x=null,M=null,S=null,y=null,w=null,_=null,m=null,b=new rt(0,0,0),P=0,R=!1,A=null,C=null,L=null,F=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=H>=1):q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=H>=2);let J=null,ce={},ue=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),K=new kt().fromArray(ue),pe=new kt().fromArray(Te);function Me(z,ee,fe,be){let Re=new Uint8Array(4),Le=n.createTexture();n.bindTexture(z,Le),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<fe;ft++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ee+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Le}let Oe={};Oe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),xe(n.DEPTH_TEST),a.setFunc(Xo),W(!1),re(ap),xe(n.CULL_FACE),D(Za);function xe(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Qe(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function qt(z,ee){return z===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ee&&f[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),f[n.DRAW_FRAMEBUFFER]=ee,f[n.READ_FRAMEBUFFER]=ee,!0):f[z]===ee?!1:(n.bindFramebuffer(z,ee),f[z]=ee,!0)}function De(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),f[z]||null}function vt(z,ee){let fe=g,be=!1;if(z){fe=p.get(ee),fe===void 0&&(fe=[],p.set(ee,fe));let Re=z.textures;if(fe.length!==Re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,ft=Re.length;Le<ft;Le++)fe[Le]=n.COLOR_ATTACHMENT0+Le;fe.length=Re.length,be=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,be=!0);be&&n.drawBuffers(fe)}function Pt(z){return d!==z?(n.useProgram(z),d=z,!0):!1}let ne={[ja]:n.FUNC_ADD,[O1]:n.FUNC_SUBTRACT,[z1]:n.FUNC_REVERSE_SUBTRACT};ne[B1]=n.MIN,ne[k1]=n.MAX;let N={[H1]:n.ZERO,[G1]:n.ONE,[V1]:n.SRC_COLOR,[cp]:n.SRC_ALPHA,[Z1]:n.SRC_ALPHA_SATURATE,[Y1]:n.DST_COLOR,[q1]:n.DST_ALPHA,[W1]:n.ONE_MINUS_SRC_COLOR,[up]:n.ONE_MINUS_SRC_ALPHA,[$1]:n.ONE_MINUS_DST_COLOR,[X1]:n.ONE_MINUS_DST_ALPHA,[J1]:n.CONSTANT_COLOR,[j1]:n.ONE_MINUS_CONSTANT_COLOR,[K1]:n.CONSTANT_ALPHA,[Q1]:n.ONE_MINUS_CONSTANT_ALPHA};function D(z,ee,fe,be,Re,Le,ft,de,Lt,et){if(z===Za){v===!0&&(Qe(n.BLEND),v=!1);return}if(v===!1&&(xe(n.BLEND),v=!0),z!==F1){if(z!==x||et!==R){if((M!==ja||w!==ja)&&(n.blendEquation(n.FUNC_ADD),M=ja,w=ja),et)switch(z){case cl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",z);break}else switch(z){case cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case op:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lp:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",z);break}S=null,y=null,_=null,m=null,b.set(0,0,0),P=0,x=z,R=et}return}Re=Re||ee,Le=Le||fe,ft=ft||be,(ee!==M||Re!==w)&&(n.blendEquationSeparate(ne[ee],ne[Re]),M=ee,w=Re),(fe!==S||be!==y||Le!==_||ft!==m)&&(n.blendFuncSeparate(N[fe],N[be],N[Le],N[ft]),S=fe,y=be,_=Le,m=ft),(de.equals(b)===!1||Lt!==P)&&(n.blendColor(de.r,de.g,de.b,Lt),b.copy(de),P=Lt),x=z,R=!1}function V(z,ee){z.side===Un?Qe(n.CULL_FACE):xe(n.CULL_FACE);let fe=z.side===Hn;ee&&(fe=!fe),W(fe),z.blending===cl&&z.transparent===!1?D(Za):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let be=z.stencilWrite;l.setTest(be),be&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ve(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(z){A!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),A=z)}function re(z){z!==N1?(xe(n.CULL_FACE),z!==C&&(z===ap?n.cullFace(n.BACK):z===D1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),C=z}function ae(z){z!==L&&(k&&n.lineWidth(z),L=z)}function ve(z,ee,fe){z?(xe(n.POLYGON_OFFSET_FILL),(F!==ee||B!==fe)&&(F=ee,B=fe,a.getReversed()&&(ee=-ee,fe=-fe),n.polygonOffset(ee,fe))):Qe(n.POLYGON_OFFSET_FILL)}function ye(z){z?xe(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function ge(z){z===void 0&&(z=n.TEXTURE0+X-1),J!==z&&(n.activeTexture(z),J=z)}function O(z,ee,fe){fe===void 0&&(J===null?fe=n.TEXTURE0+X-1:fe=J);let be=ce[fe];be===void 0&&(be={type:void 0,texture:void 0},ce[fe]=be),(be.type!==z||be.texture!==ee)&&(J!==fe&&(n.activeTexture(fe),J=fe),n.bindTexture(z,ee||Oe[z]),be.type=z,be.texture=ee)}function Ee(){let z=ce[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function oe(){try{n.texSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function ot(){try{n.texSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function I(){try{n.texStorage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function T(){try{n.texStorage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function Y(){try{n.texImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function le(){try{n.texImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function te(z){return h[z]!==void 0?h[z]:n.getParameter(z)}function _e(z,ee){h[z]!==ee&&(n.pixelStorei(z,ee),h[z]=ee)}function Se(z){K.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function ie(z){pe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),pe.copy(z))}function se(z,ee){let fe=c.get(ee);fe===void 0&&(fe=new WeakMap,c.set(ee,fe));let be=fe.get(z);be===void 0&&(be=n.getUniformBlockIndex(ee,z.name),n.uniformBlockBinding(ee,be,be),fe.set(z,be))}function Ae(z,ee,fe){let Re=c.get(ee).get(z);o[Re]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Re,fe),o[Re]=fe)}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,ce={},f={},o={},p=new WeakMap,g=[],d=null,v=!1,x=null,M=null,S=null,y=null,w=null,_=null,m=null,b=new rt(0,0,0),P=0,R=!1,A=null,C=null,L=null,F=null,B=null,K.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:xe,disable:Qe,bindFramebuffer:qt,getBoundFramebuffer:De,drawBuffers:vt,useProgram:Pt,setBlending:D,setMaterial:V,setFlipSided:W,setCullFace:re,setLineWidth:ae,setPolygonOffset:ve,setScissorTest:ye,activeTexture:ge,bindTexture:O,unbindTexture:Ee,compressedTexImage2D:me,compressedTexImage3D:We,texImage2D:Y,texImage3D:le,pixelStorei:_e,getParameter:te,updateUBOMapping:se,uniformBlockBinding:Ae,texStorage2D:I,texStorage3D:T,texSubImage2D:oe,texSubImage3D:ot,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ze,scissor:Se,viewport:ie,reset:qe}}function _T(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set,f,p=new WeakMap,g=new Set,d=new FinalizationRegistry(I=>g.delete(I)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return v?new OffscreenCanvas(I,T):wc("canvas")}function M(I,T,Y){let le=1,te=Ze(I);if((te.width>Y||te.height>Y)&&(le=Y/Math.max(te.width,te.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _e=Math.floor(le*te.width),Se=Math.floor(le*te.height);f===void 0&&(f=x(_e,Se));let ie=T?x(_e,Se):f;return ie.width=_e,ie.height=Se,ie.getContext("2d").drawImage(I,0,0,_e,Se),dt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+_e+"x"+Se+")."),ie}else return"data"in I&&dt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function S(I){return I.type===bi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,T,Y,le,te,_e=!1){if(I!==null){if(n[I]!==void 0)return n[I];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;le&&(Se=e.get("EXT_texture_norm16"),Se||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8),Y===n.UNSIGNED_SHORT&&Se&&(ie=Se.R16_EXT),Y===n.SHORT&&Se&&(ie=Se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8),Y===n.UNSIGNED_SHORT&&Se&&(ie=Se.RG16_EXT),Y===n.SHORT&&Se&&(ie=Se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&Se&&(ie=Se.RGB16_EXT),Y===n.SHORT&&Se&&(ie=Se.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){let se=_e?Sc:Yt.getTransfer(te);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=se===nn?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Se&&(ie=Se.RGBA16_EXT),Y===n.SHORT&&Se&&(ie=Se.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(I,T){let Y;return I?T===null||T===Ps||T===Ka?Y=n.DEPTH24_STENCIL8:T===bi?Y=n.DEPTH32F_STENCIL8:T===ul&&(Y=n.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ps||T===Ka?Y=n.DEPTH_COMPONENT24:T===bi?Y=n.DEPTH_COMPONENT32F:T===ul&&(Y=n.DEPTH_COMPONENT16),Y}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==Ui?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,g.add(T),d.register(I,T,T)}function R(I){let T=i.get(I).__ref;T!==void 0&&(g.delete(T),d.unregister(T))}function A(I){L(I.target)}function C(I){F(I.target)}function L(I){I.removeEventListener("dispose",A),R(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function F(I){I.removeEventListener("dispose",C),R(I),H(I)}function B(){for(let I of g){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}g.clear(),h.clear()}function X(I){let T=i.get(I);if(T.__webglInit===void 0)return;let Y=I.source,le=p.get(Y);if(le){let te=le[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(I),Object.keys(le).length===0&&p.delete(Y)}i.remove(I)}function k(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let Y=I.source,le=p.get(Y);delete le[T.__cacheKey],a.memory.textures--}function H(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&L(Y),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let _e=0;_e<T.__webglFramebuffer[te].length;_e++)n.deleteFramebuffer(T.__webglFramebuffer[te][_e]);else n.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)n.deleteFramebuffer(T.__webglFramebuffer[te]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=I.textures;for(let te=0,_e=le.length;te<_e;te++){let Se=i.get(le[te]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(le[te])}i.remove(I)}let q=0;function J(){q=0}function ce(){return q}function ue(I){q=I}function Te(){let I=q;return I>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pe(I,T){let Y=i.get(I);if(I.isVideoTexture&&ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let le=I.image;if(le===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{D(Y,I,T);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function Me(I,T){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){D(Y,I,T);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function Oe(I,T){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){D(Y,I,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function xe(I,T){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){V(Y,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let Qe={[Yo]:n.REPEAT,[$s]:n.CLAMP_TO_EDGE,[qh]:n.MIRRORED_REPEAT},qt={[Pn]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[yp]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[ix]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},De={[ox]:n.NEVER,[Rp]:n.ALWAYS,[lx]:n.LESS,[Ep]:n.LEQUAL,[cx]:n.EQUAL,[Ap]:n.GEQUAL,[ux]:n.GREATER,[hx]:n.NOTEQUAL};function vt(I,T){let Y=T.magFilter,le=T.minFilter;if(T.type===bi&&T.format!==Js&&T.format!==er&&e.has("OES_texture_float_linear")===!1&&((Y!==Pn||le!==Pn&&le!==Mf)&&Zs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Pn,le=le!==Pn&&le!==Ui&&T.mipmaps.length>0?Mf:Pn),n.texParameteri(I,n.TEXTURE_WRAP_S,Qe[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Qe[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Qe[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,qt[Y]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,qt[le]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==yp&&T.minFilter!==Tr||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Pt(I,T){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A),P(T));let le=T.source,te=p.get(le);te===void 0&&(te={},p.set(le,te));let _e=K(T);if(_e!==I.__cacheKey){te[_e]===void 0&&(te[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),te[_e].usedTimes++;let Se=te[I.__cacheKey];Se!==void 0&&(te[I.__cacheKey].usedTimes--,Se.usedTimes===0&&k(T)),I.__cacheKey=_e,I.__webglTexture=te[_e].texture}return Y}function ne(I,T,Y){return Math.floor(Math.floor(I/Y)/T)}function N(I,T,Y,le){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,le,T.data);else{_e.sort((qe,z)=>qe.start-z.start);let Se=0;for(let qe=1;qe<_e.length;qe++){let z=_e[Se],ee=_e[qe],fe=z.start+z.count,be=ne(ee.start,T.width,4),Re=ne(z.start,T.width,4);ee.start<=fe+1&&be===Re&&ne(ee.start+ee.count-1,T.width,4)===be?z.count=Math.max(z.count,ee.start+ee.count-z.start):(++Se,_e[Se]=ee)}_e.length=Se+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let qe=0,z=_e.length;qe<z;qe++){let ee=_e[qe],fe=Math.floor(ee.start/4),be=Math.ceil(ee.count/4),Re=fe%T.width,Le=Math.floor(fe/T.width),ft=be,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Re,Le,ft,de,Y,le,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function D(I,T,Y){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);let te=Pt(I,T),_e=T.source;t.bindTexture(le,I.__webglTexture,n.TEXTURE0+Y);let Se=i.get(_e);if(_e.version!==Se.__version||te===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=Yt.getPrimaries(Yt.workingColorSpace),Lt=T.colorSpace===Er?null:Yt.getPrimaries(T.colorSpace),et=T.colorSpace===Er||de===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=M(T.image,!1,s.maxTextureSize);se=ke(T,se);let Ae=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),z=_(T.internalFormat,Ae,qe,T.normalized,T.colorSpace,T.isVideoTexture);vt(le,T);let ee,fe=T.mipmaps,be=T.isVideoTexture!==!0,Re=Se.__version===void 0||te===!0,Le=_e.dataReady,ft=b(T,se);if(T.isDepthTexture)z=m(T.format===er,T.type),Re&&(be?t.texStorage2D(n.TEXTURE_2D,1,z,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,z,se.width,se.height,0,Ae,qe,null));else if(T.isDataTexture)if(fe.length>0){be&&Re&&t.texStorage2D(n.TEXTURE_2D,ft,z,fe[0].width,fe[0].height);for(let de=0,Lt=fe.length;de<Lt;de++)ee=fe[de],be?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Ae,qe,ee.data):t.texImage2D(n.TEXTURE_2D,de,z,ee.width,ee.height,0,Ae,qe,ee.data);T.generateMipmaps=!1}else be?(Re&&t.texStorage2D(n.TEXTURE_2D,ft,z,se.width,se.height),Le&&N(T,se,Ae,qe)):t.texImage2D(n.TEXTURE_2D,0,z,se.width,se.height,0,Ae,qe,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,z,fe[0].width,fe[0].height,se.depth);for(let de=0,Lt=fe.length;de<Lt;de++)if(ee=fe[de],T.format!==xs)if(Ae!==null)if(be){if(Le)if(T.layerUpdates.size>0){let et=Up(ee.width,ee.height,T.format,T.type);for(let Ne of T.layerUpdates){let Ft=ee.data.subarray(Ne*et/ee.data.BYTES_PER_ELEMENT,(Ne+1)*et/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ne,ee.width,ee.height,1,Ae,Ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,Ae,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,z,ee.width,ee.height,se.depth,0,ee.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,Ae,qe,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,z,ee.width,ee.height,se.depth,0,Ae,qe,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Re&&t.texStorage2D(n.TEXTURE_2D,ft,z,fe[0].width,fe[0].height);for(let de=0,Lt=fe.length;de<Lt;de++)ee=fe[de],T.format!==xs?Ae!==null?be?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Ae,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,de,z,ee.width,ee.height,0,ee.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Ae,qe,ee.data):t.texImage2D(n.TEXTURE_2D,de,z,ee.width,ee.height,0,Ae,qe,ee.data)}else if(T.isDataArrayTexture)if(be){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,z,se.width,se.height,se.depth),Le)if(T.layerUpdates.size>0){let de=Up(se.width,se.height,T.format,T.type);for(let Lt of T.layerUpdates){let et=se.data.subarray(Lt*de/se.data.BYTES_PER_ELEMENT,(Lt+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,se.width,se.height,1,Ae,qe,et)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ae,qe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,se.width,se.height,se.depth,0,Ae,qe,se.data);else if(T.isData3DTexture)be?(Re&&t.texStorage3D(n.TEXTURE_3D,ft,z,se.width,se.height,se.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ae,qe,se.data)):t.texImage3D(n.TEXTURE_3D,0,z,se.width,se.height,se.depth,0,Ae,qe,se.data);else if(T.isFramebufferTexture){if(Re)if(be)t.texStorage2D(n.TEXTURE_2D,ft,z,se.width,se.height);else{let de=se.width,Lt=se.height;for(let et=0;et<ft;et++)t.texImage2D(n.TEXTURE_2D,et,z,de,Lt,0,Ae,qe,null),de>>=1,Lt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),h.add(T),de.onpaint=Ft=>{let An=Ft.changedElements;for(let Rn of h)An.includes(Rn.image)&&(Rn.needsUpdate=!0)},de.requestPaint();return}let Lt;try{Lt=de.getElementImageDefaultSize(se)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;de.requestPaint();return}let et=Math.ceil(Lt.width),Ne=Math.ceil(Lt.height);if(et===0||Ne===0)return;(Re||I.__width!==et||I.__height!==Ne)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,et,Ne,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=et,I.__height=Ne),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:et,height:Ne}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(be&&Re){let de=Ze(fe[0]);t.texStorage2D(n.TEXTURE_2D,ft,z,de.width,de.height)}for(let de=0,Lt=fe.length;de<Lt;de++)ee=fe[de],be?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ae,qe,ee):t.texImage2D(n.TEXTURE_2D,de,z,Ae,qe,ee);T.generateMipmaps=!1}else if(be){if(Re){let de=Ze(se);t.texStorage2D(n.TEXTURE_2D,ft,z,de.width,de.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,qe,se)}else t.texImage2D(n.TEXTURE_2D,0,z,Ae,qe,se);S(T)&&T.mipmapsAutoUpdate===!0&&y(le),Se.__version=_e.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function V(I,T,Y){if(T.image.length!==6)return;let le=Pt(I,T),te=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let _e=i.get(te);if(te.version!==_e.__version||le===!0){t.activeTexture(n.TEXTURE0+Y);let Se=Yt.getPrimaries(Yt.workingColorSpace),ie=T.colorSpace===Er?null:Yt.getPrimaries(T.colorSpace),se=T.colorSpace===Er||Se===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,qe=T.image[0]&&T.image[0].isDataTexture,z=[];for(let Ne=0;Ne<6;Ne++)!Ae&&!qe?z[Ne]=M(T.image[Ne],!0,s.maxCubemapSize):z[Ne]=qe?T.image[Ne].image:T.image[Ne],z[Ne]=ke(T,z[Ne]);let ee=z[0],fe=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Re=_(T.internalFormat,fe,be,T.normalized,T.colorSpace),Le=T.isVideoTexture!==!0,ft=_e.__version===void 0||le===!0,de=te.dataReady,Lt=b(T,ee);vt(n.TEXTURE_CUBE_MAP,T);let et;if(T.isDepthTexture){if(Re=m(T.format===er,T.type),ft)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Re,ee.width,ee.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,ee.width,ee.height,0,fe,be,null)}else if(Ae){Le&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Re,ee.width,ee.height);for(let Ne=0;Ne<6;Ne++){et=z[Ne].mipmaps;for(let Ft=0;Ft<et.length;Ft++){let An=et[Ft];T.format!==xs?fe!==null?Le?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft,0,0,An.width,An.height,fe,An.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft,Re,An.width,An.height,0,An.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft,0,0,An.width,An.height,fe,be,An.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft,Re,An.width,An.height,0,fe,be,An.data)}}}else{if(et=T.mipmaps,Le&&ft){et.length>0&&Lt++;let Ne=Ze(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Re,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(qe){Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,z[Ne].width,z[Ne].height,fe,be,z[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,z[Ne].width,z[Ne].height,0,fe,be,z[Ne].data);for(let Ft=0;Ft<et.length;Ft++){let Rn=et[Ft].image[Ne].image;Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft+1,0,0,Rn.width,Rn.height,fe,be,Rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft+1,Re,Rn.width,Rn.height,0,fe,be,Rn.data)}}else{Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,fe,be,z[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,fe,be,z[Ne]);for(let Ft=0;Ft<et.length;Ft++){let An=et[Ft];Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft+1,0,0,fe,be,An.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ft+1,Re,fe,be,An.image[Ne])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),_e.__version=te.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function W(I,T,Y,le,te,_e){let Se=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),se=_(Y.internalFormat,Se,ie,Y.normalized,Y.colorSpace),Ae=i.get(T),qe=i.get(Y);if(qe.__renderTarget=T,!Ae.__hasExternalTextures){let z=Math.max(1,T.width>>_e),ee=Math.max(1,T.height>>_e);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,_e,se,z,ee,T.depth,0,Se,ie,null):t.texImage2D(te,_e,se,z,ee,0,Se,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),oe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,te,qe.__webglTexture,0,We(T)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,te,qe.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(I,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let le=T.depthTexture,te=le&&le.isDepthTexture?le.type:null,_e=m(T.stencilBuffer,te),Se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(T),_e,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(T),_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,I)}else{let le=T.textures;for(let te=0;te<le.length;te++){let _e=le[te],Se=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),se=_(_e.internalFormat,Se,ie,_e.normalized,_e.colorSpace);oe(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(T),se,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(I,T,Y){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(T.depthTexture);te.__renderTarget=T;let _e=le?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),le?xe(T.depthTexture,0):pe(T.depthTexture,0);let Se=te.__webglTexture,ie=We(T),se=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ae=T.depthTexture.format===er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Js)oe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Se,0);else if(T.depthTexture.format===er)oe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(I){let T=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",te)};le.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=le}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let le=0;le<6;le++)ae(T.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?ae(T.__webglFramebuffer[0],I,0):ae(T.__webglFramebuffer,I,0);else if(Y){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),re(T.__webglDepthbuffer[le],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),re(T.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(I,T,Y){let le=i.get(I);T!==void 0&&W(le.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ve(I)}function ge(I){let T=I.texture,Y=i.get(I),le=i.get(T);I.addEventListener("dispose",C),P(I);let te=I.textures,_e=I.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,a.memory.textures++),_e){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let se=0;se<T.mipmaps.length;se++)Y.__webglFramebuffer[ie][se]=n.createFramebuffer()}else Y.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ie=0,se=te.length;ie<se;ie++){let Ae=i.get(te[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&oe(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<te.length;ie++){let se=te[ie];Y.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ae=r.convert(se.format,se.colorSpace),qe=r.convert(se.type),z=_(se.internalFormat,Ae,qe,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ee=We(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),re(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),vt(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)W(Y.__webglFramebuffer[ie][se],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else W(Y.__webglFramebuffer[ie],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ie=0,se=te.length;ie<se;ie++){let Ae=te[ie],qe=i.get(Ae),z=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,qe.__webglTexture),vt(z,Ae),W(Y.__webglFramebuffer,I,Ae,n.COLOR_ATTACHMENT0+ie,z,0),S(Ae)&&y(z)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),vt(ie,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)W(Y.__webglFramebuffer[se],I,T,n.COLOR_ATTACHMENT0,ie,se);else W(Y.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ie,0);S(T)?y(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ve(I)}function O(I){let T=I.textures;for(let Y=0,le=T.length;Y<le;Y++){let te=T[Y];if(S(te)&&te.mipmapsAutoUpdate===!0){let _e=w(I),Se=i.get(te).__webglTexture;t.bindTexture(_e,Se),y(_e),t.unbindTexture()}}}let Ee=[];function me(I){if(I.samples>0){if(oe(I)===!1){let T=I.textures,Y=I.width,le=I.height,te=n.COLOR_BUFFER_BIT,_e=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(I),ie=T.length>1;if(ie)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let qe=i.get(T[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,Y,le,0,0,Y,le,te,n.NEAREST),o===!0&&(Ee.length=0,Ee.push(n.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ee.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let qe=i.get(T[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function We(I){return Math.min(s.maxSamples,I.samples)}function oe(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function ke(I,T){let Y=I.colorSpace,le=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Mc&&Y!==Er&&(Yt.getTransfer(Y)===nn?(le!==xs||te!==qi)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=J,this.getTextureUnits=ce,this.setTextureUnits=ue,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=Oe,this.setTextureCube=xe,this.rebindTextures=ye,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=W,this.useMultisampledRTT=oe,this.dispose=B}function bT(n,e){function t(i,s=Er){let r,a=Yt.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===wf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_p)return n.BYTE;if(i===bp)return n.SHORT;if(i===ul)return n.UNSIGNED_SHORT;if(i===Sf)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ls)return n.HALF_FLOAT;if(i===wp)return n.ALPHA;if(i===Tp)return n.RGB;if(i===xs)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===Ef)return n.RED;if(i===Af)return n.RED_INTEGER;if(i===aa)return n.RG;if(i===Rf)return n.RG_INTEGER;if(i===Cf)return n.RGBA_INTEGER;if(i===iu||i===su||i===ru||i===au)if(a===nn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===iu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ru)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===au)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===iu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===su)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ru)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===au)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===If||i===Pf||i===Lf||i===Nf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===If)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Df||i===Uf||i===Ff||i===Of||i===zf||i===ou||i===Bf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Df||i===Uf)return a===nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ff)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Of)return r.COMPRESSED_R11_EAC;if(i===zf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ou)return r.COMPRESSED_RG11_EAC;if(i===Bf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kf||i===Hf||i===Gf||i===Vf||i===Wf||i===qf||i===Xf||i===Yf||i===$f||i===Zf||i===Jf||i===jf||i===Kf||i===Qf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$f)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ed||i===td||i===nd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ed)return a===nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===id||i===sd||i===lu||i===rd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===id)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ka?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var MT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ST=`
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

}`,qp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:MT,fragmentShader:ST,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xp=class extends js{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,f=null,p=null,g=null,d=typeof XRWebGLBinding<"u",v=new qp,x={},M=t.getContextAttributes(),S=null,y=null,w=[],_=[],m=new he,b=null,P=null,R=new Jn;R.viewport=new kt;let A=new Jn;A.viewport=new kt;let C=[R,A],L=new _f,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=w[K];return pe===void 0&&(pe=new jo,w[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=w[K];return pe===void 0&&(pe=new jo,w[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=w[K];return pe===void 0&&(pe=new jo,w[K]=pe),pe.getHandSpace()};function X(K){let pe=_.indexOf(K.inputSource);if(pe===-1)return;let Me=w[pe];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let K=0;K<w.length;K++){let pe=_[K];pe!==null&&(_[K]=null,w[K].disconnect(pe))}F=null,B=null,v.reset();for(let K in x)delete x[K];if(e.setRenderTarget(S),p=null,f=null,h=null,s=null,y=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&d&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Oe=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?er:Js,Oe=M.stencil?Ka:Ps);let Qe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new yi(f.textureWidth,f.textureHeight,{format:xs,type:qi,depthTexture:new Mr(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yi(p.framebufferWidth,p.framebufferHeight,{format:xs,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(K){for(let pe=0;pe<K.removed.length;pe++){let Me=K.removed[pe],Oe=_.indexOf(Me);Oe>=0&&(_[Oe]=null,w[Oe].disconnect(Me))}for(let pe=0;pe<K.added.length;pe++){let Me=K.added[pe],Oe=_.indexOf(Me);if(Oe===-1){for(let Qe=0;Qe<w.length;Qe++)if(Qe>=_.length){_.push(Me),Oe=Qe;break}else if(_[Qe]===null){_[Qe]=Me,Oe=Qe;break}if(Oe===-1)break}let xe=w[Oe];xe&&xe.connect(Me)}}function q(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pe=K.near,Me=K.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),L.near=A.near=R.near=pe,L.far=A.far=R.far=Me,(F!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,B=L.far),L.layers.mask=K.layers.mask|6,R.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let Oe=K.parent,xe=L.cameras;q(L,Oe);for(let Qe=0;Qe<xe.length;Qe++)q(xe[Qe],Oe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),J(K,L,Oe)};function J(K,pe,Me){Me===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Yh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return o},this.setFoveation=function(K){o=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(K){return x[K]};let ce=null;function ue(K,pe){if(u=pe.getViewerPose(c||a),g=pe,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Oe=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let De=0;De<Me.length;De++){let vt=Me[De],Pt=null;if(p!==null)Pt=p.getViewport(vt);else{let N=h.getViewSubImage(f,vt);Pt=N.viewport,De===0&&(e.setRenderTargetTextures(y,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(y))}let ne=C[De];ne===void 0&&(ne=new Jn,ne.layers.enable(De),ne.viewport=new kt,C[De]=ne),ne.matrix.fromArray(vt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(vt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),De===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(ne)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){h=i.getBinding();let De=h.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&v.init(De,s.renderState)}if(xe&&xe.includes("camera-access")&&d){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<Me.length;De++){let vt=Me[De].camera;if(vt){let Pt=x[vt];Pt||(Pt=new Fc,x[vt]=Pt);let ne=h.getCameraImage(vt);Pt.sourceTexture=ne}}}}for(let Me=0;Me<w.length;Me++){let Oe=_[Me],xe=w[Me];Oe!==null&&xe!==void 0&&xe.update(Oe,pe,c||a)}ce&&ce(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}let Te=new $x;Te.setAnimationLoop(ue),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},wT=new St,sv=new wt;sv.set(-1,0,0,0,1,0,0,0,1);function TT(n,e){function t(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Lp(n)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,M,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(v,x):x.isMeshLambertMaterial?(r(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(v,x),h(v,x)):x.isMeshPhongMaterial?(r(v,x),u(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(v,x),f(v,x),x.isMeshPhysicalMaterial&&p(v,x,y)):x.isMeshMatcapMaterial?(r(v,x),g(v,x)):x.isMeshDepthMaterial?r(v,x):x.isMeshDistanceMaterial?(r(v,x),d(v,x)):x.isMeshNormalMaterial?r(v,x):x.isLineBasicMaterial?(a(v,x),x.isLineDashedMaterial&&l(v,x)):x.isPointsMaterial?o(v,x,M,S):x.isSpriteMaterial?c(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,t(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===Hn&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,t(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===Hn&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,t(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,t(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let M=e.get(x),S=M.envMap,y=M.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(wT.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(sv),v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,v.aoMapTransform))}function a(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform))}function l(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function o(v,x,M,S){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*M,v.scale.value=S*.5,x.map&&(v.map.value=x.map,t(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function c(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function u(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function h(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function f(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function p(v,x,M){v.ior.value=x.ior,x.diffuseRoughness>0&&(v.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hn&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.retroreflectivity>0&&(v.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,x){x.matcap&&(v.matcap.value=x.matcap)}function d(v,x){let M=e.get(x).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ET(n,e,t,i){let s={},r={};function a(M,S){let y=S.program;i.uniformBlockBinding(M,y,s[M.id])}function l(M,S){let y=s[M.id];y===void 0&&(g(M),y=o(M),s[M.id]=y,M.addEventListener("dispose",v));let w=S.program;i.updateUBOMapping(M,w);let _=e.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function o(M){let S=n.createBuffer(),y=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,m=y.length;_<m;_++){let b=y[_];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)u(b[P],_,P,w);else u(b,_,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,S,y,w){if(f(M,S,y,w)===!0){let _=M.__offset,m=M.value;if(Array.isArray(m)){let b=0;for(let P=0;P<m.length;P++){let R=m[P],A=d(R,!0);h(R,M.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,M.__data)}}function h(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function f(M,S,y,w){let _=M.value,m=S+"_"+y;if(Array.isArray(_)){w[m]===void 0&&(w[m]=[]);let b=w[m],P=!1;for(let R=0;R<_.length;R++)p(_[R],b,R)===!0&&(P=!0);return P}return p(_,w,m)}function p(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{let w=S[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let S=M.uniforms,y=0,w=16;for(let m=0,b=S.length;m<b;m++){let P=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,A=P.length;R<A;R++){let C=P[R],L=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(S[m])||Array.isArray(C.value),B=y;for(let k=0,H=L.length;k<H;k++){let q=L[k],J=d(q,F),ce=y%w,ue=ce%J.boundary,Te=ce+ue;y+=ue,Te!==0&&w-Te<J.storage&&(y+=w-Te),k===0&&(B=y),y+=J.storage}let X=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new X((y-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let _=y%w;return _>0&&(y+=w-_),M.__size=y,M.__cache={},this}function d(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(M){let S=M.target;S.removeEventListener("dispose",v),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:x}}var AT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function RT(){return tr===null&&(tr=new il(AT,16,16,aa,Ls),tr.name="DFG_LUT",tr.minFilter=Ui,tr.magFilter=Ui,tr.wrapS=$s,tr.wrapT=$s,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var pd=class{constructor(e={}){let{canvas:t=fx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let d=p,v=new Set([Cf,Rf,Af]),x=new Set([qi,Ps,ul,Ka,wf,Tf]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,m=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,C=null,L=null,F=null,B=null;this._outputColorSpace=ln;let X=0,k=0,H=null,q=-1,J=null,ce=new kt,ue=new kt,Te=null,K=new rt(0),pe=0,Me=t.width,Oe=t.height,xe=1,Qe=null,qt=null,De=new kt(0,0,Me,Oe),vt=new kt(0,0,Me,Oe),Pt=!1,ne=new Qr,N=new jh,D=!1,V=!1,W=new St,re=new U,ae=new kt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ge(){return H===null?xe:1}let O=i;function Ee(E,G){return t.getContext(E,G)}let me,We,oe,ot,ke,Ze,I,T,Y,le,te,_e,Se,ie,se,Ae,qe,z,ee,fe,be,Re,Le;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),O===null){let G="webgl2";if(O=Ee(G,E),O===null)throw Ee(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(E){throw t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),mt("WebGLRenderer: "+E.message),E}function ft(){me=new BS(O),me.init(),be=new bT(O,me),We=new RS(O,me,e,be),oe=new yT(O,me),We.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),L=O.createFramebuffer(),F=O.createFramebuffer(),B=O.createFramebuffer(),ot=new GS(O),ke=new rT,Ze=new _T(O,me,oe,ke,We,be,ot),I=new zS(R),T=new H2(O),Re=new ES(O,T),Y=new kS(O,T,ot,Re),le=new WS(O,Y,T,Re,ot),z=new VS(O,We,Ze),se=new CS(ke),te=new sT(R,I,me,We,Re,se),_e=new TT(R,ke),Se=new oT,ie=new dT(me),qe=new TS(R,I,oe,le,g,o),Ae=new vT(R,le,We),Le=new ET(O,ot,We,oe),ee=new AS(O,me,ot),fe=new HS(O,me,ot),ot.programs=te.programs,R.capabilities=We,R.extensions=me,R.properties=ke,R.renderLists=Se,R.shadowMap=Ae,R.state=oe,R.info=ot}d!==qi&&(P=new XS(d,t.width,t.height,l,s,r));let de=new Xp(R,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(E){E===void 0||E===xe||(xe=E,this.setSize(Me,Oe,!1))},this.getSize=function(E){return E.set(Me,Oe)},this.setSize=function(E,G,Q=!0){if(de.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,Oe=G,t.width=Math.floor(E*xe),t.height=Math.floor(G*xe),Q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Me*xe,Oe*xe).floor()},this.setDrawingBufferSize=function(E,G,Q){Me=E,Oe=G,xe=Q,t.width=Math.floor(E*Q),t.height=Math.floor(G*Q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(d===qi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ce)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,G,Q,$){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,G,Q,$),oe.viewport(ce.copy(De).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,G,Q,$){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,G,Q,$),oe.scissor(ue.copy(vt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(E){oe.setScissorTest(Pt=E)},this.setOpaqueSort=function(E){Qe=E},this.setTransparentSort=function(E){qt=E},this.getClearColor=function(E){return E.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Q=!0){let $=0;if(E){let j=!1;if(H!==null){let Ce=H.texture.format;j=v.has(Ce)}if(j){let Ce=H.texture.type,je=x.has(Ce),Ie=qe.getClearColor(),Be=qe.getClearAlpha(),ut=Ie.r,yt=Ie.g,Xt=Ie.b;je?(M[0]=ut,M[1]=yt,M[2]=Xt,M[3]=Be,O.clearBufferuiv(O.COLOR,0,M)):(S[0]=ut,S[1]=yt,S[2]=Xt,S[3]=Be,O.clearBufferiv(O.COLOR,0,S))}else $|=O.COLOR_BUFFER_BIT}G&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),P!==null&&P.dispose(),qe.dispose(),Se.dispose(),ie.dispose(),Ze.dispose(),ke.dispose(),I.dispose(),le.dispose(),Y.dispose(),Re.dispose(),Le.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",ic),de.removeEventListener("sessionend",sc),dr.stop()};function Lt(E){E.preventDefault(),Tc("WebGLRenderer: Context Lost."),A=!0}function et(){Tc("WebGLRenderer: Context Restored."),A=!1;let E=ot.autoReset,G=Ae.enabled,Q=Ae.autoUpdate,$=Ae.needsUpdate,j=Ae.type;ft(),ot.autoReset=E,Ae.enabled=G,Ae.autoUpdate=Q,Ae.needsUpdate=$,Ae.type=j}function Ne(E){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){let G=E.target;G.removeEventListener("dispose",Ft),An(G)}function An(E){Rn(E),ke.remove(E)}function Rn(E){let G=ke.get(E).programs;G!==void 0&&(G.forEach(function(Q){te.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Q,$,j,Ce){G===null&&(G=ve);let je=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ie=b_(E,G,Q,$,j);oe.setMaterial($,je);let Be=Q.index,ut=1;if($.wireframe===!0){if(Be=Y.getWireframeAttribute(Q),Be===void 0)return;ut=2}let yt=Q.drawRange,Xt=Q.attributes.position,it=yt.start*ut,Vt=(yt.start+yt.count)*ut;Ce!==null&&(it=Math.max(it,Ce.start*ut),Vt=Math.min(Vt,(Ce.start+Ce.count)*ut)),Be!==null?(it=Math.max(it,0),Vt=Math.min(Vt,Be.count)):Xt!=null&&(it=Math.max(it,0),Vt=Math.min(Vt,Xt.count));let Dn=Vt-it;if(Dn<0||Dn===1/0)return;Re.setup(j,$,Ie,Q,Be);let xn,hn=ee;if(Be!==null&&(xn=T.get(Be),hn=fe,hn.setIndex(xn)),j.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*ge()),hn.setMode(O.LINES)):hn.setMode(O.TRIANGLES);else if(j.isLine){let mi=$.linewidth;mi===void 0&&(mi=1),oe.setLineWidth(mi*ge()),j.isLineSegments?hn.setMode(O.LINES):j.isLineLoop?hn.setMode(O.LINE_LOOP):hn.setMode(O.LINE_STRIP)}else j.isPoints?hn.setMode(O.POINTS):j.isSprite&&hn.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(me.get("WEBGL_multi_draw"))hn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let mi=j._multiDrawStarts,Ke=j._multiDrawCounts,Ni=j._multiDrawCount,en=Be?T.get(Be).bytesPerElement:1,Da=ke.get($).currentProgram.getUniforms();for(let gi=0;gi<Ni;gi++)Da.setValue(O,"_gl_DrawID",gi),hn.render(mi[gi]/en,Ke[gi])}else if(j.isInstancedMesh)hn.renderInstances(it,Dn,j.count);else if(Q.isInstancedBufferGeometry){let mi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ke=Math.min(Q.instanceCount,mi);hn.renderInstances(it,Dn,Ke)}else hn.render(it,Dn)};function fs(E,G,Q,$){C!==null&&E.isNodeMaterial&&C.setObject($,E),D===!0&&se.setState(E,Q,!1),E.transparent===!0&&E.side===Un&&E.forceSinglePass===!1?(E.side=Hn,E.needsUpdate=!0,ac(E,G,$),E.side=sa,E.needsUpdate=!0,ac(E,G,$),E.side=Un):ac(E,G,$)}this.compile=function(E,G,Q=null){Q===null&&(Q=E),C!==null&&C.renderStart(E,G,Q),_=ie.get(Q),_.init(G),b.push(_),Q.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),E!==Q&&E.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),_.setupLights(),C!==null&&C.updateLights(_.state.lightsArray),V=this.localClippingEnabled,D=se.init(this.clippingPlanes,V),D===!0&&se.setGlobalState(this.clippingPlanes,G),C!==null&&Ae.render(_.state.shadowsArray,Q,G);let $=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ce=j.material;if(Ce)if(Array.isArray(Ce))for(let je=0;je<Ce.length;je++){let Ie=Ce[je];fs(Ie,Q,G,j),$.add(Ie)}else fs(Ce,Q,G,j),$.add(Ce)}),_=b.pop(),C!==null&&C.renderEnd(),$},this.compileAsync=function(E,G,Q=null){let $=this.compile(E,G,Q);return new Promise(j=>{function Ce(){if($.forEach(function(je){let Be=ke.get(je).currentProgram;(Be===void 0||Be.isReady())&&$.delete(je)}),$.size===0){j(E);return}setTimeout(Ce,10)}me.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ds=null;function eh(E){ds&&ds(E)}function ic(){dr.stop()}function sc(){dr.start()}let dr=new $x;dr.setAnimationLoop(eh),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(E){ds=E,de.setAnimationLoop(E),E===null?dr.stop():dr.start()},de.addEventListener("sessionstart",ic),de.addEventListener("sessionend",sc),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(E,G);let Q=de.enabled===!0&&de.isPresenting===!0,$=P!==null&&(H===null||Q)&&P.begin(R,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,G,H),_=ie.get(E,b.length),_.init(G),_.state.textureUnits=Ze.getTextureUnits(),b.push(_),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?N.setFromArrayCamera(G):ne.setFromProjectionMatrix(W,ms,G.reversedDepth),V=this.localClippingEnabled,D=se.init(this.clippingPlanes,V),w=Se.get(E,m.length),w.init(),m.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let je=R.xr.getDepthSensingMesh();je!==null&&rc(je,G,-1/0,R.sortObjects)}rc(E,G,0,R.sortObjects),w.finish(),C!==null&&C.updateLights(_.state.lightsArray),R.sortObjects===!0&&w.sort(Qe,qt),ye=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ye&&qe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),D===!0&&se.beginShadows();let j=_.state.shadowsArray;if(Ae.render(j,E,G),D===!0&&se.endShadows(),($&&P.hasRenderPass())===!1){let je=w.opaque,Ie=w.transmissive;if(_.setupLights(),G.isArrayCamera){let Be=G.cameras;if(Ie.length>0)for(let ut=0,yt=Be.length;ut<yt;ut++){let Xt=Be[ut];zg(je,Ie,E,Xt)}ye&&qe.render(E);for(let ut=0,yt=Be.length;ut<yt;ut++){let Xt=Be[ut];Og(w,E,Xt,Xt.viewport)}}else Ie.length>0&&zg(je,Ie,E,G),ye&&qe.render(E),Og(w,E,G)}H!==null&&k===0&&(Ze.updateMultisampleRenderTarget(H),Ze.updateRenderTargetMipmap(H)),$&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,G),Re.resetDefaultState(),q=-1,J=null,b.pop(),b.length>0?(_=b[b.length-1],Ze.setTextureUnits(_.state.textureUnits),D===!0&&se.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,C!==null&&C.renderEnd()};function rc(E,G,Q,$){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let je=G.isArrayCamera?N:ne;if(!E.frustumCulled||E.intersectsFrustum(je)){$&&ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(W);let Ie=le.update(E),Be=E.material;Be.visible&&w.push(E,Ie,Be,Q,ae.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let je=G.isArrayCamera?N:ne;if(!E.frustumCulled||E.intersectsFrustum(je)){let Ie=le.update(E),Be=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ae.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ae.copy(Ie.boundingSphere.center)),ae.applyMatrix4(E.matrixWorld).applyMatrix4(W)),Array.isArray(Be)){let ut=Ie.groups;for(let yt=0,Xt=ut.length;yt<Xt;yt++){let it=ut[yt],Vt=Be[it.materialIndex];Vt&&Vt.visible&&w.push(E,Ie,Vt,Q,ae.z,it,G)}}else Be.visible&&w.push(E,Ie,Be,Q,ae.z,null,G)}}}let Ce=E.children;for(let je=0,Ie=Ce.length;je<Ie;je++)rc(Ce[je],G,Q,$)}function Og(E,G,Q,$){let{opaque:j,transmissive:Ce,transparent:je}=E;_.setupLightsView(Q),D===!0&&se.setGlobalState(R.clippingPlanes,Q),$&&oe.viewport(ce.copy($)),j.length>0&&th(j,G,Q),Ce.length>0&&th(Ce,G,Q),je.length>0&&th(je,G,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function zg(E,G,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[$.id]===void 0){let it=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[$.id]=new yi(1,1,{generateMipmaps:!0,type:it?Ls:qi,minFilter:Tr,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let Ce=_.state.transmissionRenderTarget[$.id],je=$.viewport||ce;Ce.setSize(je.z*R.transmissionResolutionScale,je.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),Be=R.getActiveCubeFace(),ut=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(K),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),ye&&qe.render(Q);let yt=R.toneMapping;R.toneMapping=gs;let Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),D===!0&&se.setGlobalState(R.clippingPlanes,$),th(E,Q,$),Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce),me.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Vt=0,Dn=G.length;Vt<Dn;Vt++){let xn=G[Vt],{object:hn,geometry:mi,material:Ke,group:Ni}=xn;if(Ke.side===Un&&hn.layers.test($.layers)){let en=Ke.side;Ke.side=Hn,Ke.needsUpdate=!0,Bg(hn,Q,$,mi,Ke,Ni),Ke.side=en,Ke.needsUpdate=!0,it=!0}}it===!0&&(Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Ie,Be,ut),R.setClearColor(K,pe),Xt!==void 0&&($.viewport=Xt),R.toneMapping=yt}function th(E,G,Q){let $=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Ce=E.length;j<Ce;j++){let je=E[j],{object:Ie,geometry:Be,group:ut}=je,yt=je.material;yt.allowOverride===!0&&$!==null&&(yt=$),Ie.layers.test(Q.layers)&&Bg(Ie,G,Q,Be,yt,ut)}}function Bg(E,G,Q,$,j,Ce){C!==null&&j.isNodeMaterial&&C.setObject(E,j),E.onBeforeRender(R,G,Q,$,j,Ce),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(R,G,Q,$,E,Ce),j.transparent===!0&&j.side===Un&&j.forceSinglePass===!1?(j.side=Hn,j.needsUpdate=!0,R.renderBufferDirect(Q,G,$,j,E,Ce),j.side=sa,j.needsUpdate=!0,R.renderBufferDirect(Q,G,$,j,E,Ce),j.side=Un):R.renderBufferDirect(Q,G,$,j,E,Ce),E.onAfterRender(R,G,Q,$,j,Ce)}function kg(E){let G=0;for(let Q of E)Q.texture!==null&&G++;return G}function ac(E,G,Q){G.isScene!==!0&&(G=ve);let $=ke.get(E),j=_.state.lights,Ce=_.state.shadowsArray,je=j.state.version,Ie=te.getParameters(E,j.state,Ce,G,Q,_.state.lightProbeGridArray),Be=te.getProgramCacheKey(Ie),ut=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let yt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=I.get(E.envMap||$.environment,yt),$.envMapRotation=$.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,ut===void 0&&(E.addEventListener("dispose",Ft),ut=new Map,$.programs=ut,$.programVariants=new Map);let Xt=ut.get(Be);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===je)return Gg(E,Ie),Xt}else Ie.uniforms=te.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,Q,Ie),E.onBeforeCompile(Ie,R),Xt=te.acquireProgram(Ie,Be),ut.set(Be,Xt),$.uniforms=Ie.uniforms;let it=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(it.clippingPlanes=se.uniform),Gg(E,Ie),$.needsLights=S_(E),$.lightsStateVersion=je,$.needsLights&&(it.ambientLightColor.value=j.state.ambient,it.sunLights.value=j.state.sun,it.sunLightShadows.value=j.state.sunShadow,it.directionalLights.value=j.state.directional,it.directionalLightShadows.value=j.state.directionalShadow,it.spotLights.value=j.state.spot,it.spotLightShadows.value=j.state.spotShadow,it.rectAreaLights.value=j.state.rectArea,it.ltc_1.value=j.state.rectAreaLTC1,it.ltc_2.value=j.state.rectAreaLTC2,it.pointLights.value=j.state.point,it.pointLightShadows.value=j.state.pointShadow,it.hemisphereLights.value=j.state.hemi,it.sunShadowMatrix.value=j.state.sunShadowMatrix,it.sunShadowCascade.value=j.state.sunShadowCascade,it.directionalShadowMatrix.value=j.state.directionalShadowMatrix,it.spotLightMatrix.value=j.state.spotLightMatrix,it.spotLightMap.value=j.state.spotLightMap,it.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=kg(_.state.lightProbeGridArray),$.currentProgram=Xt,$.uniformsList=null,Xt}function __(E,G,Q,$,j){let Ce=ke.get(E),je=Ce.currentProgram.id+","+$+","+j,Ie=Ce.programVariants.get(je);return Ie===void 0?(Ie=ac(E,G,Q),Ce.programVariants.set(je,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=$,Ce.toneMapping=j),Ie}function Hg(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=fl.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Gg(E,G){let Q=ke.get(E);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function b_(E,G,Q,$,j){G.isScene!==!0&&(G=ve),Ze.resetTextureUnits();let Ce=G.fog,je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ie=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Yt.workingColorSpace,Be=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ut=I.get($.envMap||je,Be),yt=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xt=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),it=!!Q.morphAttributes.position,Vt=!!Q.morphAttributes.normal,Dn=!!Q.morphAttributes.color,xn=gs;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(xn=R.toneMapping);let hn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mi=hn!==void 0?hn.length:0,Ke=ke.get($),Ni=_.state.lights;if(D===!0&&(V===!0||E!==J)){let _n=E===J&&$.id===q;se.setState($,E,_n)}let en=!1,Da=!1;$.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Ni.state.version||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==ut||$.fog===!0&&Ke.fog!==Ce||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==se.numPlanes||Ke.numIntersection!==se.numIntersection)||Ke.vertexAlphas!==yt||Ke.vertexTangents!==Xt||Ke.morphTargets!==it||Ke.morphNormals!==Vt||Ke.morphColors!==Dn||Ke.morphTargetsCount!==mi||Ke.numLightProbeGrids!==kg(_.state.lightProbeGridArray)?en=!0:(Ke.outputColorSpace!==Ie||Ke.toneMapping!==xn)&&(Da=!0):(en=!0,Ke.__version=$.version);let gi=Ke.currentProgram;(en===!0||Da===!0)&&(gi=Da===!0?__($,G,j,Ie,xn):ac($,G,j),C&&$.isNodeMaterial&&C.onUpdateProgram($,gi,Ke));let nh=!1,Yr=!1,Ua=!1,jt=gi.getUniforms(),ii=Ke.uniforms;if(oe.useProgram(gi.program)&&(nh=!0,Yr=!0,Ua=!0),$.id!==q&&(q=$.id,Yr=!0),nh||J!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),jt.setValue(O,"projectionMatrix",E.projectionMatrix),jt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Zn=jt.map.cameraPosition;Zn!==void 0&&Zn.setValue(O,re.setFromMatrixPosition(E.matrixWorld)),We.logarithmicDepthBuffer&&jt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&jt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Yr=!0,Ua=!0)}if(Ke.needsLights&&(Ni.state.sunShadowMap.length>0&&jt.setValue(O,"sunShadowMap",Ni.state.sunShadowMap,Ze),Ni.state.directionalShadowMap.length>0&&jt.setValue(O,"directionalShadowMap",Ni.state.directionalShadowMap,Ze),Ni.state.spotShadowMap.length>0&&jt.setValue(O,"spotShadowMap",Ni.state.spotShadowMap,Ze),Ni.state.pointShadowMap.length>0&&jt.setValue(O,"pointShadowMap",Ni.state.pointShadowMap,Ze)),j.isSkinnedMesh){jt.setOptional(O,j,"bindMatrix"),jt.setOptional(O,j,"bindMatrixInverse");let _n=j.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),jt.setValue(O,"boneTexture",_n.boneTexture,Ze))}j.isBatchedMesh&&(jt.setOptional(O,j,"batchingTexture"),jt.setValue(O,"batchingTexture",j._matricesTexture,Ze),jt.setOptional(O,j,"batchingIdTexture"),jt.setValue(O,"batchingIdTexture",j._indirectTexture,Ze),jt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&jt.setValue(O,"batchingColorTexture",j._colorsTexture,Ze));let ws=Q.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&z.update(j,Q,gi),(Yr||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,jt.setValue(O,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(ii.envMapIntensity.value=G.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=RT()),Yr){if(jt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ke.needsLights&&M_(ii,Ua),Ce&&$.fog===!0&&_e.refreshFogUniforms(ii,Ce),_e.refreshMaterialUniforms(ii,$,xe,Oe,_.state.transmissionRenderTarget[E.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let _n=y,Zn=0;for(let qs of _.state.lightProbeGridArray)qs.texture!==null&&(_n.textures[Zn]=qs.texture,_n.min[Zn]=qs.boundingBox.min,_n.max[Zn]=qs.boundingBox.max,_n.resolution[Zn]=qs.resolution,_n.intensity[Zn]=qs.intensity,Zn++);for(let qs in _n)_n[qs].length=Zn;ii.probesSH.value=_n.textures,ii.probesMin.value=_n.min,ii.probesMax.value=_n.max,ii.probesResolution.value=_n.resolution,ii.probesIntensity.value=_n.intensity}fl.upload(O,Hg(Ke),ii,Ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fl.upload(O,Hg(Ke),ii,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&jt.setValue(O,"center",j.center),jt.setValue(O,"modelViewMatrix",j.modelViewMatrix),jt.setValue(O,"normalMatrix",j.normalMatrix),jt.setValue(O,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let _n=$.uniformsGroups;for(let Zn=0,qs=_n.length;Zn<qs;Zn++){let Wg=_n[Zn];Le.update(Wg,gi),Le.bind(Wg,gi)}}return gi}function M_(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function S_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,G,Q){let $=ke.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=G,ke.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Q=ke.get(E);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,Q=0){H=E,X=G,k=Q;let $=null,j=!1,Ce=!1;if(E){let Ie=ke.get(E);if(Ie.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),ce.copy(E.viewport),ue.copy(E.scissor),Te=E.scissorTest,oe.viewport(ce),oe.scissor(ue),oe.setScissorTest(Te),q=-1;return}else if(Ie.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(Ie.__hasExternalTextures)Ze.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let yt=E.depthTexture;if(Ie.__boundDepthTexture!==yt){if(yt!==null&&ke.has(yt)&&(E.width!==yt.image.width||E.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ce=!0);let ut=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ut[G])?$=ut[G][Q]:$=ut[G],j=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?$=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(ut)?$=ut[Q]:$=ut,ce.copy(E.viewport),ue.copy(E.scissor),Te=E.scissorTest}else ce.copy(De).multiplyScalar(xe).round(),ue.copy(vt).multiplyScalar(xe).round(),Te=Pt;if(Q!==0&&($=L),oe.bindFramebuffer(O.FRAMEBUFFER,$)&&oe.drawBuffers(E,$),oe.viewport(ce),oe.scissor(ue),oe.setScissorTest(Te),j){let Ie=ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,Q)}else if(Ce){let Ie=G;for(let Be=0;Be<E.textures.length;Be++){let ut=ke.get(E.textures[Be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Be,ut.__webglTexture,Q,Ie)}}else if(E!==null&&Q!==0){let Ie=ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,Q)}q=-1};function Vg(E){let G=ke.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=We.textureFormatReadable(E.format),G.__typeReadable=We.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,Q,$,j,Ce,je,Ie=0){if(!(E&&E.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&je!==void 0&&(Be=Be[je]),Array.isArray(Be)&&(Be=Be[0]),Be){let ut=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);try{let yt=E.textures[Ie],Xt=yt.format,it=yt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let Vt=Vg(yt);if(Vt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-$&&Q>=0&&Q<=E.height-j&&O.readPixels(G,Q,$,j,be.convert(Xt),be.convert(it),Ce)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(E,G,Q,$,j,Ce,je,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&je!==void 0&&(Be=Be[je]),Array.isArray(Be)&&(Be=Be[0]),Be)if(G>=0&&G<=E.width-$&&Q>=0&&Q<=E.height-j){let ut=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);let yt=E.textures[Ie],Xt=yt.format,it=yt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let Vt=Vg(yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Dn),O.bufferData(O.PIXEL_PACK_BUFFER,Ce.byteLength,O.STREAM_READ),O.readPixels(G,Q,$,j,be.convert(Xt),be.convert(it),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,ut);let xn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await px(O,xn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Dn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ce),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Dn),O.deleteSync(xn),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Q=0){let $=Math.pow(2,-Q),j=Math.floor(E.image.width*$),Ce=Math.floor(E.image.height*$),je=G!==null?G.x:0,Ie=G!==null?G.y:0;Ze.setTexture2D(E,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,je,Ie,j,Ce),oe.unbindTexture()},this.copyTextureToTexture=function(E,G,Q=null,$=null,j=0,Ce=0){let je,Ie,Be,ut,yt,Xt,it,Vt,Dn,xn=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(Q!==null)je=Q.max.x-Q.min.x,Ie=Q.max.y-Q.min.y,Be=Q.isBox3?Q.max.z-Q.min.z:1,ut=Q.min.x,yt=Q.min.y,Xt=Q.isBox3?Q.min.z:0;else{let jt=Math.pow(2,-j);je=Math.floor(E.width*jt),Ie=Math.floor(E.height*jt),E.isDataArrayTexture?Be=xn.depth:E.isData3DTexture?Be=Math.floor(xn.depth*jt):Be=1,ut=0,yt=0,Xt=0}$!==null?(it=$.x,Vt=$.y,Dn=$.z):(it=0,Vt=0,Dn=0);let hn=be.convert(G.format),mi=be.convert(G.type),Ke;G.isData3DTexture?(Ze.setTexture3D(G,0),Ke=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Ke=O.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Ke=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Ni=oe.getParameter(O.UNPACK_ROW_LENGTH),en=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),Da=oe.getParameter(O.UNPACK_SKIP_PIXELS),gi=oe.getParameter(O.UNPACK_SKIP_ROWS),nh=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,xn.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xn.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,ut),oe.pixelStorei(O.UNPACK_SKIP_ROWS,yt),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);let Yr=E.isDataArrayTexture||E.isData3DTexture,Ua=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let jt=ke.get(E),ii=ke.get(G),ws=ke.get(jt.__renderTarget),_n=ke.get(ii.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ws.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let Zn=0;Zn<Be;Zn++)Yr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,j,Xt+Zn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,Ce,Dn+Zn)),O.blitFramebuffer(ut,yt,ut+je,yt+Ie,it,Vt,it+je,Vt+Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||ke.has(E)){let jt=ke.get(E),ii=ke.get(G);oe.bindFramebuffer(O.READ_FRAMEBUFFER,F),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let ws=0;ws<Be;ws++)Yr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,j,Xt+ws):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,j),Ua?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ii.__webglTexture,Ce,Dn+ws):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ii.__webglTexture,Ce),j!==0?O.blitFramebuffer(ut,yt,ut+je,yt+Ie,it,Vt,it+je,Vt+Ie,O.COLOR_BUFFER_BIT,O.NEAREST):Ua?O.copyTexSubImage3D(Ke,Ce,it,Vt,Dn+ws,ut,yt,je,Ie):O.copyTexSubImage2D(Ke,Ce,it,Vt,ut,yt,je,Ie);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ua?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ke,Ce,it,Vt,Dn,je,Ie,Be,hn,mi,xn.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Ke,Ce,it,Vt,Dn,xn.width,xn.height,Be,hn,xn.data):O.texSubImage3D(Ke,Ce,it,Vt,Dn,je,Ie,Be,hn,mi,xn):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ce,it,Vt,je,Ie,hn,mi,xn.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ce,it,Vt,xn.width,xn.height,hn,xn.data):O.texSubImage2D(O.TEXTURE_2D,Ce,it,Vt,je,Ie,hn,mi,xn);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Ni),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,en),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Da),oe.pixelStorei(O.UNPACK_SKIP_ROWS,gi),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,nh),Ce===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(Ke),oe.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){X=0,k=0,H=null,oe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}};var Sd={};ih(Sd,{APOTHEM:()=>Us,DT:()=>uv,FALL:()=>oa,GONE:()=>ml,HALF_SIDE:()=>gl,OFF:()=>pu,PU:()=>Ds,RINGS:()=>ki,RISE:()=>du,ROPE_N:()=>ca,S3:()=>Md,SOLID:()=>Xi,WARN:()=>ls,belt:()=>Zt,cfg:()=>st,configure:()=>xl,events:()=>fu,items:()=>Cr,leader:()=>Qp,pinatas:()=>ir,players:()=>at,resetMatch:()=>jp,resetRound:()=>gu,resetTiles:()=>mu,rnd:()=>Si,rocks:()=>Fs,safeAt:()=>Jp,setSeed:()=>DT,solidAt:()=>Rr,spawnItem:()=>Kp,spawnPinata:()=>gv,step:()=>tm,tileAt:()=>no,tiles:()=>Nt,tomatoes:()=>Ir,world:()=>Pe});var uv=.008333333333333333,ki=5,Md=Math.sqrt(3),Xi=0,ls=1,oa=2,ml=3,du=4,pu=5,Us=8.35,gl=Us/Md,ca=[0,1,2].map(n=>{let e=-Math.PI/2+n*2*Math.PI/3;return{x:Math.cos(e),z:Math.sin(e)}}),Ds={CHILE:0,TAMAL:1,SILLA:2},CT=6.7,IT=17,rv=.2,PT=.72,to=.55,LT=-9,av=13,xd=20,ov=21,NT=1.9,hv={mode:"rondas",goal:3,respawn:!1,ropes:!0,g:25,jump:9.2,push:1,ice:0,wind:0,rocks:0,mask:null},st={...hv};function xl(...n){Object.assign(st,hv,...n)}var eo=Date.now()&2147483647||1;function DT(n){eo=n|0}function Si(){eo|=0,eo=eo+1831565813|0;let n=Math.imul(eo^eo>>>15,1|eo);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}var fv=128,fu={n:0,q:Array.from({length:fv},()=>({t:"",a:-1,b:-1,x:0,y:0,z:0,v:0}))};function Rt(n,e,t,i,s,r,a){if(fu.n>=fv)return;let l=fu.q[fu.n++];l.t=n,l.a=e,l.b=t,l.x=i,l.y=s,l.z=r,l.v=a}var yd=ki*2+1,dv=new Int16Array(yd*yd).fill(-1),Nt=[];for(let n=-ki;n<=ki;n++)for(let e=-ki;e<=ki;e++){let t=Math.max(Math.abs(e),Math.abs(n),Math.abs(e+n));t>ki||(dv[e+ki+(n+ki)*yd]=Nt.length,Nt.push({i:Nt.length,q:e,r:n,ring:t,x:Md*(e+n/2),z:1.5*n,state:Xi,t:0,y:0,vy:0,dmg:0,tilt:0,tx:0,tz:0}))}var Zp=Nt.length,lv=new Int16Array(Zp);function no(n,e){let t=e/1.5,i=n/Md-t/2,s=-i-t,r=Math.round(i),a=Math.round(t),l=Math.round(s),o=Math.abs(r-i),c=Math.abs(a-t),u=Math.abs(l-s);return o>c&&o>u?r=-a-l:c>u&&(a=-r-l),r<-ki||r>ki||a<-ki||a>ki?-1:dv[r+ki+(a+ki)*yd]}function Rr(n,e){let t=no(n,e);return t>=0&&Nt[t].state<=ls}function Jp(n,e){let t=no(n,e);return t>=0&&Nt[t].state===Xi}function UT(n,e,t){if(Rr(n,e))return!0;for(let i=0;i<6;i++){let s=i*Math.PI/3;if(Rr(n+Math.cos(s)*t,e+Math.sin(s)*t))return!0}return!1}var FT=n=>({i:n,on:!0,x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,yaw:0,grounded:!1,coyote:0,jumpBuf:0,dashBuf:0,dashT:0,dashX:0,dashZ:0,dashCd:0,dashHit:0,airDash:!1,slam:0,slamHang:0,knock:0,stun:0,flat:0,scale:1,mass:1,pu:-1,puT:0,inv:0,out:!1,outT:0,lastHit:-1,lastHitT:0,ax:0,az:0,tomCd:0,ix:0,iz:0,jump:!1,dash:!1,caidas:0,pts:0,lives:-1,safe:0,tumbados:0,topes:0,planchas:0,jitomates:0,runT:0,landT:9}),at=[0,1,2].map(FT),Cr=Array.from({length:4},()=>({on:!1,type:0,x:0,y:0,z:0,vy:0,t:0})),ir=Array.from({length:2},()=>({on:!1,x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,fuse:0,last:-1})),Ir=Array.from({length:6},()=>({on:!1,x:0,y:0,z:0,sx:0,sz:0,tx:0,tz:0,t:0,by:0})),Fs=Array.from({length:4},()=>({on:!1,x:0,y:0,z:0,t:0})),Zt={on:!1,x:0,y:0,z:0,vy:0},Pe={clock:0,golden:!1,tie:!1,holder:-1,beltIn:0,cy:0,fall:!1,floor:1,gust:0,gustIn:0,gx:0,gz:0,wx:0,wz:0,rockIn:0,t:0,ropes:!0,ropeWarn:!1,collapseIn:0,itemIn:0,pinIn:0,alive:3,winner:-1,over:!1,active:!1,step:0,tilesLeft:Zp};function mu(n){let e=0;for(let t of Nt)t.state=n||!st.mask||st.mask(t)?Xi:pu,t.state||e++,t.t=0,t.y=0,t.vy=0,t.dmg=0,t.tilt=0;Pe.tilesLeft=e,Pe.floor=st.respawn?Math.round(e*.36):1}function pv(n,e){let t=-1,i=1e9;for(let s of Nt)if(s.state===Xi){let r=Math.hypot(s.x-n,s.z-e);r<i&&(i=r,t=s.i)}return t}function mv(n,e,t,i){n.x=n.px=e,n.z=n.pz=t,n.y=n.py=i,n.vx=n.vy=n.vz=0,n.yaw=Math.atan2(-e,-t),n.grounded=!1,n.coyote=n.jumpBuf=n.dashBuf=n.dashT=n.dashCd=n.dashHit=0,n.airDash=!1,n.slam=n.slamHang=n.knock=n.stun=n.flat=0,n.scale=n.mass=1,n.pu=-1,n.puT=0,n.inv=n.safe=0,n.out=!1,n.outT=0,n.lastHit=-1,n.lastHitT=0,n.tomCd=0,n.ix=n.iz=0,n.jump=n.dash=!1,n.landT=9}var OT=[Math.PI*.83,-Math.PI/2,Math.PI*.17];function gu(){mu(),fu.n=0;let n=0,e=0;for(let t of at)t.on&&n++;for(let t of at){let i=n===2&&t.on?e++?0:Math.PI:OT[t.i],s=Math.cos(i)*5,r=Math.sin(i)*5;if(!Jp(s,r)){let a=Nt[pv(s,r)];s=a.x,r=a.z}mv(t,s,r,11+t.i*1.6),t.out=!t.on}for(let t of Cr)t.on=!1;for(let t of ir)t.on=!1;for(let t of Ir)t.on=!1;for(let t of Fs)t.on=!1;Zt.on=!1,Object.assign(Pe,{clock:st.mode==="tiempo"?st.goal*60:0,golden:!1,tie:!1,holder:-1,beltIn:.6,cy:0,fall:!1,gust:0,gustIn:5,wx:0,wz:0,rockIn:3}),Pe.t=0,Pe.ropes=st.ropes,Pe.ropeWarn=!1,Pe.collapseIn=2.2,Pe.itemIn=4,Pe.pinIn=11,Pe.alive=n,Pe.winner=-1,Pe.over=!1,Pe.active=!1,Pe.step=0}function jp(){for(let n of at)n.lives=st.mode==="vidas"?st.goal:-1,n.caidas=n.pts=n.tumbados=n.topes=n.planchas=n.jitomates=0}function io(n,e,t,i,s,r){if(n.safe>0)return;let a=Math.sqrt(n.mass);i*=st.push,n.vx=e*i/a,n.vz=t*i/a,n.vy=Math.max(n.vy,s/a),s>0&&(n.grounded=!1,n.y=Math.max(n.y,.02)),n.knock=.5,n.dashT=0,n.slam=0,n.slamHang=0,r>=0&&r!==n.i&&(n.lastHit=r,n.lastHitT=5)}var $p=(n,e)=>{Pe.holder===e.i&&!Pe.over&&(Pe.holder=n.i,Rt("belt",n.i,e.i,n.x,n.y,n.z,1))};function _d(n,e){if(n<0)return;let t=Nt[n];t.state===Xi&&(t.dmg+=e,t.dmg>=2&&(Pe.tilesLeft>1?(t.state=ls,t.t=.55,Pe.tilesLeft--):t.dmg=1),Rt("crack",-1,-1,t.x,0,t.z,t.dmg))}function zT(n){n.on=!1,Rt("boom",n.last,-1,n.x,n.y,n.z,1);for(let e of at){if(e.out)continue;let t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i)||.01;s<3.6&&Math.abs(e.y-n.y)<3&&(io(e,t/s,i/s,17-s*2,8,n.last),e.stun=.35)}for(let e of Nt){if(e.state!==Xi)continue;let t=Math.hypot(e.x-n.x,e.z-n.z);t<1.9&&Pe.tilesLeft>4?(e.state=ls,e.t=.18+t*.12,Pe.tilesLeft--):t<2.9&&_d(e.i,1)}for(let e=0;e<2;e++){let t=la(3.4,n.x,n.z);t>=0&&Kp(Nt[t].x,Nt[t].z,6)}}function la(n,e,t){let i=0;for(let s of Nt)s.state===Xi&&Math.hypot(s.x-e,s.z-t)>=n&&(lv[i++]=s.i);return i?lv[Si()*i|0]:-1}function Kp(n,e,t,i){for(let s of Cr)if(!s.on)return s.on=!0,s.type=i??Si()*3|0,s.x=n,s.z=e,s.y=t,s.vy=0,s.t=0,s}function gv(n,e){for(let t of ir)if(!t.on)return t.on=!0,t.x=t.px=n,t.z=t.pz=e,t.y=t.py=13,t.vx=t.vz=0,t.vy=0,t.fuse=6.2,t.last=-1,Rt("pinata",-1,-1,n,0,e,0),t}function BT(n,e){if(n.px=n.x,n.py=n.y,n.pz=n.z,n.out)return GT(n,e);let t=n.pu===Ds.TAMAL,i=n.pu===Ds.CHILE;n.scale+=((t?1.6:1)-n.scale)*Math.min(1,e*9),n.mass=t?2.4:1,n.pu>=0&&(n.puT-=e,n.puT<=0&&(Rt("puEnd",n.i,-1,n.x,n.y,n.z,n.pu),n.pu=-1)),n.lastHitT>0&&(n.lastHitT-=e,n.lastHitT<=0&&(n.lastHit=-1)),n.dashCd-=e,n.coyote-=e,n.jumpBuf-=e,n.dashBuf-=e,n.knock-=e,n.stun-=e,n.flat-=e,n.landT+=e,n.inv-=e,n.safe-=e,n.jump&&(n.jumpBuf=.12,n.jump=!1),n.dash&&(n.dashBuf=.12,n.dash=!1);let s=n.stun<=0&&n.flat<=0&&Pe.active,r=s?n.ix:0,a=s?n.iz:0,l=Math.hypot(r,a);if(l>1&&(r/=l,a/=l),s&&n.dashBuf>0&&n.dashCd<=0&&n.dashT<=0&&!n.slam&&(n.grounded||!n.airDash)&&(n.dashBuf=0,l>.2?(n.dashX=r/Math.hypot(r,a),n.dashZ=a/Math.hypot(r,a)):(n.dashX=Math.sin(n.yaw),n.dashZ=Math.cos(n.yaw)),n.dashT=rv,n.dashCd=i?.34:PT,n.dashHit=0,n.airDash=!n.grounded,n.knock=0,n.topes++,n.grounded||(n.vy=Math.max(n.vy,2.6)),Rt("dash",n.i,-1,n.x,n.y,n.z,0)),n.dashT>0){n.dashT-=e;let u=IT*(i?1.12:1);if(n.vx=n.dashX*u,n.vz=n.dashZ*u,n.yaw=Math.atan2(n.dashX,n.dashZ),n.dashT<=0){let h=.42+st.ice*.35;n.vx*=h,n.vz*=h}}else if(n.slam)n.vx*=1-5*e,n.vz*=1-5*e;else if(n.knock>0||!s){let u=n.grounded?4.2*(1-st.ice*.75):.7;n.vx-=n.vx*u*e,n.vz-=n.vz*u*e,n.vx+=(r*16+Pe.wx*2.2)*e,n.vz+=(a*16+Pe.wz*2.2)*e}else{let u=CT*(i?1.36:t?.92:1)*(Pe.holder===n.i?.93:1),h=(n.grounded?62*(1-st.ice):27)*e,f=r*u+Pe.wx-n.vx,p=a*u+Pe.wz-n.vz,g=Math.hypot(f,p);if(g>h?(n.vx+=f/g*h,n.vz+=p/g*h):(n.vx+=f,n.vz+=p),l>.15){let d=Math.atan2(r,a)-n.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),n.yaw+=d*Math.min(1,16*e)}}s&&n.jumpBuf>0&&n.dashT<=0&&(n.coyote>0?(n.vy=st.jump,n.grounded=!1,n.coyote=0,n.jumpBuf=0,Rt("jump",n.i,-1,n.x,n.y,n.z,0)):!n.slam&&!n.grounded&&n.y>.45&&(n.jumpBuf=0,n.slam=1,n.slamHang=.13,n.vy=0,n.planchas++,Rt("slamStart",n.i,-1,n.x,n.y,n.z,0))),n.slamHang>0?(n.slamHang-=e,n.vy=1.6,n.slamHang<=0&&(n.vy=-25)):n.vy-=st.g*e,n.x+=n.vx*e,n.z+=n.vz*e;let o=n.y;if(n.y+=n.vy*e,Pe.ropes&&n.y<1.35&&n.y>-.3)for(let u=0;u<3;u++){let h=ca[u],f=n.x*h.x+n.z*h.z,p=Us-.25-to*n.scale,g=Math.abs(-n.x*h.z+n.z*h.x),d=n.vx*h.x+n.vz*h.z;if(f>p&&f<Us+.7&&g<gl+.1&&d>0){let v=Math.max(d*1.12,7.5);if(n.vx-=(d+v)*h.x,n.vz-=(d+v)*h.z,n.x-=(f-p)*h.x,n.z-=(f-p)*h.z,n.dashT>0){let x=Math.hypot(n.vx,n.vz)||1;n.dashX=n.vx/x,n.dashZ=n.vz/x,n.dashT=rv}else n.knock=Math.max(n.knock,.28);Rt("rope",n.i,u,n.x,n.y+.8,n.z,d)}}if(n.y<=.001&&o>-.5&&n.vy<=0&&UT(n.x,n.z,.36*n.scale))n.grounded||(Rt("land",n.i,-1,n.x,0,n.z,-n.vy),n.landT=0,n.slam&&kT(n)),n.y=0,n.vy=0,n.grounded=!0,n.coyote=.1,n.airDash=!1,n.runT+=Math.hypot(n.vx,n.vz)*e;else if(n.grounded=!1,n.y<-.3&&n.y>-2.4)for(let u=0;u<6;u++){let h=u*Math.PI/3,f=no(n.x+Math.cos(h)*.4,n.z+Math.sin(h)*.4);f>=0&&Nt[f].state<=ls&&(n.vx-=Math.cos(h)*30*e,n.vz-=Math.sin(h)*30*e)}n.y<LT&&HT(n)}function kT(n){n.slam=0,n.slamHang=0;let e=n.pu===Ds.TAMAL,t=e?3.7:2.7;if(Rt("slam",n.i,-1,n.x,0,n.z,t),_d(no(n.x,n.z),1),e)for(let i=0;i<6;i++){let s=i*Math.PI/3+Math.PI/6;_d(no(n.x+Math.cos(s)*1.7,n.z+Math.sin(s)*1.7),1)}for(let i of at){if(i===n||i.out||i.y>.9||i.y<-.4)continue;let s=i.x-n.x,r=i.z-n.z,a=Math.hypot(s,r)||.01;i.safe>0||(a<.95*n.scale?($p(n,i),i.flat=1,i.stun=1,i.vx=i.vz=0,i.lastHit=n.i,i.lastHitT=5,Rt("squash",n.i,i.i,i.x,.4,i.z,1)):a<t&&($p(n,i),io(i,s/a,r/a,12.5-a*1.6,5.5,n.i),Rt("hit",n.i,i.i,i.x,.7,i.z,.6)))}for(let i of ir)if(i.on){let s=i.x-n.x,r=i.z-n.z,a=Math.hypot(s,r)||.01;a<t&&(i.vx+=s/a*8,i.vz+=r/a*8,i.vy=6,i.last=n.i)}}function Qp(){let n=-1,e=-1e9,t=0;for(let i of at)i.on&&(i.pts>e?(e=i.pts,n=i.i,t=1):i.pts===e&&t++);return t===1?n:-1}function em(n){let e=-1,t=-1;for(let s=0;s<9;s++){let r=la(0,0,0);if(r<0)break;let a=Nt[r],l=9-a.ring;for(let o of at)o!==n&&!o.out&&(l=Math.min(l,Math.hypot(o.x-a.x,o.z-a.z)));l-=a.ring*.7,(e<0||l>t)&&(t=l,e=r)}if(e<0){for(let r of Nt)r.state!==pu&&(e<0||r.ring<Nt[e].ring)&&(e=r.i);let s=Nt[e];s.state=Xi,s.y=s.tilt=s.dmg=0}let i=Nt[e];mv(n,i.x,i.z,12),n.inv=n.safe=2.6,Rt("back",n.i,-1,i.x,0,i.z,0)}function xv(){for(let n of Nt)n.state===ls&&(n.state=Xi,Pe.tilesLeft++)}function bd(n){let e=at[n];xv(),Pe.over=!0,Pe.winner=n,e.out&&em(e),Rt("win",n,-1,e.x,e.y,e.z,0)}function vv(){Pe.holder=-1,Zt.on=!1,Pe.beltIn=.5}function HT(n){if(Pe.over&&n.i===Pe.winner)return em(n);if(n.out=!0,n.outT=0,n.tomCd=1.4,n.ax=0,n.az=0,n.pu=-1,Pe.over){Rt("out",n.i,-1,n.x,n.y,n.z,0);return}let e=n.lastHit;if(e>=0&&at[e].tumbados++,st.respawn){if((st.mode==="tiempo"||st.mode==="infinito")&&(e>=0?at[e].pts++:n.pts--),st.mode==="vidas"&&--n.lives===0&&Pe.alive--,Pe.holder===n.i&&(e>=0&&!at[e].out?(Pe.holder=e,Rt("belt",e,n.i,at[e].x,at[e].y,at[e].z,1)):vv()),Rt("out",n.i,e,n.x,n.y,n.z,2),st.mode==="vidas"&&Pe.alive===1){for(let t of at)if(t.on&&t.lives>0)return bd(t.i)}if(Pe.golden){let t=Qp();t>=0&&bd(t)}return}if(Pe.alive--,Rt("out",n.i,e,n.x,n.y,n.z,Pe.alive),Pe.alive===1){for(let t of at)t.out||(Pe.winner=t.i,t.caidas++);xv(),Pe.over=!0,Rt("win",Pe.winner,n.i,at[Pe.winner].x,at[Pe.winner].y,at[Pe.winner].z,0)}}function GT(n,e){if(!n.on)return;if(n.outT+=e,n.tomCd-=e,st.respawn&&n.lives!==0){n.jump=n.dash=!1,n.outT>NT&&Pe.active&&!Pe.over&&em(n);return}if(!Pe.active||Pe.over||n.outT<.9){n.jump=n.dash=!1;return}let t=Math.max(1,Math.hypot(n.ix,n.iz));n.ax+=n.ix/t*10.5*e,n.az+=n.iz/t*10.5*e;let i=Math.hypot(n.ax,n.az);if(i>9&&(n.ax*=9/i,n.az*=9/i),(n.jump||n.dash)&&n.tomCd<=0){for(let s of Ir)if(!s.on){let r=Math.atan2(n.az,n.ax)||0;s.on=!0,s.by=n.i,s.t=0,s.tx=n.ax,s.tz=n.az;let a=i<1?n.i*2.1:r;s.sx=Math.cos(a)*15,s.sz=Math.sin(a)*15,s.x=s.sx,s.z=s.sz,s.y=-9,n.tomCd=2.1,n.jitomates++,Rt("throw",n.i,-1,s.sx,-9,s.sz,0);break}}n.jump=n.dash=!1}function Yp(n,e){if(n.out||e.out||n.y<-1||e.y<-1)return;let t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i)||.001,r=n.dashT>0||e.dashT>0?.22:0,a=to*(n.scale+e.scale)+r;if(s>a||Math.abs(n.y-e.y)>1.25*Math.max(n.scale,e.scale))return;let l=t/s,o=i/s,c=n.dashT>0&&e.inv<=0&&!(n.dashHit&1<<e.i)&&n.dashX*l+n.dashZ*o>.1,u=e.dashT>0&&n.inv<=0&&!(e.dashHit&1<<n.i)&&-(e.dashX*l+e.dashZ*o)>.1;if(c&&u&&n.pu!==Ds.SILLA&&e.pu!==Ds.SILLA&&n.mass===e.mass){io(n,-l,-o,10.5,4.5,e.i),io(e,l,o,10.5,4.5,n.i),Rt("clash",n.i,e.i,n.x+t/2,n.y+.9,n.z+i/2,1);return}let h=(n.pu===Ds.SILLA?9:0)+n.mass,f=(e.pu===Ds.SILLA?9:0)+e.mass;if(c&&(!u||h>f||h===f&&Si()<.5))cv(n,e,l,o);else if(u)cv(e,n,-l,-o);else{let p=to*(n.scale+e.scale)-s;if(p<=0)return;let g=n.mass+e.mass,d=e.mass/g,v=n.mass/g;n.x-=l*p*d,n.z-=o*p*d,e.x+=l*p*v,e.z+=o*p*v;let x=(n.vx-e.vx)*l+(n.vz-e.vz)*o;if(x>0){let M=x*1.1;n.vx-=l*M*d,n.vz-=o*M*d,e.vx+=l*M*v,e.vz+=o*M*v}}}function cv(n,e,t,i){n.dashHit|=1<<e.i,$p(n,e);let s=n.pu===Ds.SILLA,r=9*(s?1.7:1)*(n.pu===Ds.TAMAL?1.4:1)*(n.pu===Ds.CHILE?1.1:1),a=t*.45+n.dashX*.55,l=i*.45+n.dashZ*.55,o=Math.hypot(a,l)||1;io(e,a/o,l/o,r,s?7:4.9,n.i),e.stun=s?.6:.22,e.inv=.75,e.yaw=Math.atan2(-a,-l),n.dashT=0,n.vx=-t*1.5,n.vz=-i*1.5,n.dashCd=Math.min(n.dashCd,.4),Rt(s?"chair":"hit",n.i,e.i,n.x+t*.6,n.y+.9,n.z+i*.6,s?1.7:1),s&&(n.pu=-1,n.puT=0)}function vd(n,e,t=Pe.floor){n.state===Xi&&Pe.tilesLeft>t&&(n.state=ls,n.t=e,Pe.tilesLeft--)}function yv(){let n=0;for(let s of Nt)s.state===Xi&&s.ring>n&&(n=s.ring);let e=Pe.step++;if(st.respawn&&Pe.tilesLeft<=Pe.floor+2){Pe.collapseIn=3;return}if(Pe.tilesLeft<=7){let s=la(0,0,0);s>=0&&vd(Nt[s],1.7,0),Rt("rumble",-1,-1,0,0,0,0),Pe.collapseIn=Pe.tilesLeft===1?7:2.6;return}let t=e===0?0:Si()*3|0,i=Si()*6|0;if(t===1){let s=i*Math.PI/3;for(let r of Nt){if(r.ring<Math.max(2,n-2))continue;let a=Math.atan2(r.z,r.x)-s;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a))),a<.95&&vd(r,1.6+a*.5)}}else if(t===2){let s=Math.min(10,Pe.tilesLeft>>2);for(let r=0;r<s;r++){let a=la(1,0,0);a>=0&&vd(Nt[a],1.6+r*.06)}}else for(let s of Nt)if(s.ring===n&&n>0){let r=Math.atan2(s.z,s.x)-i;r=(r+12.566)%6.2832,vd(s,1.6+r*.22)}Rt("rumble",-1,-1,0,0,0,n),Pe.collapseIn=Math.max(3.1,5.4-e*.35)}function _v(n,e){n.state=du,n.y=-7-e,n.vy=0,n.dmg=0,n.tilt=0,n.t=0,Pe.tilesLeft++}function VT(n){let e=Pe;if(e.cy+=n,!e.fall){!e.ropeWarn&&e.cy>xd-2&&(e.ropeWarn=!0,Rt("ropeWarn",-1,-1,0,0,0,0)),e.cy>xd&&(e.fall=!0,e.ropes=!1,e.collapseIn=1.4,e.step=0,Rt("ropesOff",-1,-1,0,0,0,0));return}if(e.collapseIn-=n,e.collapseIn<=0&&e.cy<xd+ov-4&&yv(),e.cy>xd+ov){for(let t of Nt)t.state===ls?(t.state=Xi,e.tilesLeft++):(t.state===oa||t.state===ml)&&_v(t,t.ring*.9),t.dmg=0;e.fall=e.ropeWarn=!1,e.ropes=st.ropes,e.cy=0,Rt("restore",-1,-1,0,0,0,0)}}function WT(n){let e=Pe;if(st.wind){if(e.gustIn-=n,e.gustIn<=0)if(e.gust===0){let s=Si()*4|0;e.gx=[1,-1,0,0][s],e.gz=[0,0,1,-1][s],e.gust=1,e.gustIn=1.15,Rt("gust",-1,-1,e.gx,0,e.gz,0)}else e.gust===1?(e.gust=2,e.gustIn=2.4,Rt("gust",-1,-1,e.gx,0,e.gz,1)):(e.gust=0,e.gustIn=5+Si()*3);let t=Math.min(1,n*5),i=e.gust===2?st.wind:0;e.wx+=(e.gx*i-e.wx)*t,e.wz+=(e.gz*i-e.wz)*t}if(st.rocks&&(e.rockIn-=n,e.rockIn<=0)){e.rockIn=1.7+Si()*1.5;let t,i,s=at[Si()*3|0],r=la(0,0,0);if(!s.out&&Si()<.55?(t=s.x+s.vx*.5,i=s.z+s.vz*.5):r>=0&&(t=Nt[r].x,i=Nt[r].z),t!==void 0&&Rr(t,i)){for(let a of Fs)if(!a.on){a.on=!0,a.t=0,a.x=t,a.z=i,a.y=30,Rt("rockIn",-1,-1,t,0,i,0);break}}}if(st.mode==="cinturon"&&e.holder<0){if(Zt.on){Zt.vy-=16*n,Zt.y+=Zt.vy*n,Zt.y<.8&&Zt.y>-.6&&Rr(Zt.x,Zt.z)&&(Zt.y=.8,Zt.vy=0),Zt.y<-9&&vv();for(let t of at)!t.out&&Zt.on&&Math.hypot(t.x-Zt.x,t.z-Zt.z)<.75+to*t.scale&&Math.abs(t.y+.6-Zt.y)<1.5&&(Zt.on=!1,e.holder=t.i,Rt("belt",t.i,-1,t.x,t.y,t.z,0))}else if(e.beltIn-=n,e.beltIn<=0){let t=e.t<2?pv(0,0):la(0,0,0);t>=0&&(Zt.on=!0,Zt.x=Nt[t].x,Zt.z=Nt[t].z,Zt.y=9,Zt.vy=0)}}}function tm(n=uv){let e=Pe;e.active&&(e.t+=n);let t=Si()*3|0;for(let i=0;i<3;i++)BT(at[(i+t)%3],n);Yp(at[0],at[1]),Yp(at[1],at[2]),Yp(at[0],at[2]);for(let i=0;i<Zp;i++){let s=Nt[i];s.state===ls?(s.t-=n,s.t<=0&&(s.state=oa,s.vy=-1,s.tx=Si()*2-1,s.tz=Si()*2-1,s.tilt=0,Rt("tile",-1,-1,s.x,0,s.z,0))):s.state===oa?(s.vy-=20*n,s.y+=s.vy*n,s.tilt+=n*1.6,s.y<-26&&(s.state=ml,s.t=0)):s.state===du?(s.y+=17*n,s.y>=0&&(s.y=0,s.state=Xi)):s.state===ml&&st.respawn&&!e.fall&&(s.t+=n)>3.2&&_v(s,0)}for(let i of Cr)if(i.on){i.t+=n;let s=Rr(i.x,i.z);if(i.vy-=14*n,i.vy<-7&&(i.vy=-7),i.y+=i.vy*n,s&&i.y<.75&&(i.y=.75,i.vy=0),i.y<-12||i.t>13){i.on=!1;continue}for(let r of at)if(!r.out&&Math.hypot(r.x-i.x,r.z-i.z)<.6+to*r.scale&&Math.abs(r.y+.6-i.y)<1.4){i.on=!1,r.pu=i.type,r.puT=[6.5,7.5,14][i.type],r.dashCd=0,Rt("pickup",r.i,i.type,r.x,r.y+1,r.z,0);break}}for(let i of ir)if(i.on){if(i.px=i.x,i.py=i.y,i.pz=i.z,i.vy-=20*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.y<.72&&i.y>-.2&&Rr(i.x,i.z)&&(i.y=.72,i.vy<-3?(Rt("bounce",-1,-1,i.x,0,i.z,-i.vy),i.vy*=-.5):i.vy=0,i.vx-=i.vx*1.5*n,i.vz-=i.vz*1.5*n),e.ropes&&i.y<1.6)for(let r=0;r<3;r++){let a=ca[r],l=i.x*a.x+i.z*a.z,o=i.vx*a.x+i.vz*a.z;l>Us-.9&&l<Us+.6&&o>0&&(i.vx-=2*o*a.x,i.vz-=2*o*a.z,Rt("rope",-1,r,i.x,i.y,i.z,o))}i.fuse-=n;for(let r of at)if(!r.out){let a=i.x-r.x,l=i.z-r.z,o=Math.hypot(a,l)||.01;if(o<.75+to*r.scale&&Math.abs(r.y+.7-i.y)<1.5){let c=a/o,u=l/o;if(r.dashT>0)i.vx=(c*.3+r.dashX*.7)*17,i.vz=(u*.3+r.dashZ*.7)*17,i.vy=4.5,i.last=r.i,r.dashT=0,r.vx*=.1,r.vz*=.1,Rt("kick",r.i,-1,i.x,i.y,i.z,0);else{let h=.75+to*r.scale-o;i.x+=c*h,i.z+=u*h;let f=Math.max(0,r.vx*c+r.vz*u);i.vx=c*Math.max(3,f*1.25),i.vz=u*Math.max(3,f*1.25),i.last=r.i}}}i.y<-11?i.on=!1:i.fuse<=0&&zT(i)}for(let i of Fs)if(i.on&&(i.t+=n/1.3,i.y=30*(1-i.t*i.t),i.t>=1)){if(i.on=!1,!Rr(i.x,i.z))continue;Rt("rock",-1,-1,i.x,0,i.z,0),_d(no(i.x,i.z),1);for(let s of at)if(!s.out&&s.y<1.8&&s.y>-.5){let r=s.x-i.x,a=s.z-i.z,l=Math.hypot(r,a)||.01;l<1.9&&(io(s,r/l,a/l,9.5,5,-1),Rt("hit",-1,s.i,s.x,.8,s.z,.5))}}for(let i of Ir)if(i.on){i.t+=n/.72;let s=Math.min(1,i.t);if(i.x=i.sx+(i.tx-i.sx)*s,i.z=i.sz+(i.tz-i.sz)*s,i.y=-9*(1-s)+.3*s+Math.sin(s*Math.PI)*9,s>=1){i.on=!1,Rt("splat",i.by,-1,i.tx,0,i.tz,Rr(i.tx,i.tz)?1:0);for(let r of at)if(!r.out){let a=r.x-i.tx,l=r.z-i.tz,o=Math.hypot(a,l)||.01;o<1.75&&r.y<2&&r.y>-.5&&(io(r,a/o,l/o,8.2,4,i.by),Rt("hit",i.by,r.i,r.x,.8,r.z,.4))}}}if(!(!e.active||e.over)&&(WT(n),!e.over)){if(st.mode==="tiempo"&&!e.golden){if(e.clock-=n,e.clock<=0){e.clock=0;let i=Qp();if(i>=0)return bd(i);e.golden=!0,Rt("golden",-1,-1,0,0,0,0)}}else if(st.mode==="infinito")e.clock+=n;else if(st.mode==="cinturon"&&e.holder>=0){let i=at[e.holder];if(i.pts+=n,i.pts>=st.goal)return i.pts=st.goal,bd(i.i)}if(st.respawn?VT(n):e.fall?(e.collapseIn-=n,e.collapseIn<=0&&e.tilesLeft>0&&yv()):(!e.ropeWarn&&e.t>av-2&&(e.ropeWarn=!0,Rt("ropeWarn",-1,-1,0,0,0,0)),e.t>av&&(e.fall=!0,e.ropes=!1,Rt("ropesOff",-1,-1,0,0,0,0))),e.itemIn-=n,e.itemIn<=0){let i=la(0,0,0);i>=0&&Kp(Nt[i].x,Nt[i].z,12),e.itemIn=5.5+Si()*3}if(e.pinIn-=n,e.pinIn<=0){let i=la(0,0,0);if(i>=0){let s=Jp(Nt[i].x*.7,Nt[i].z*.7)?.7:1;gv(Nt[i].x*s,Nt[i].z*s)}e.pinIn=13+Si()*5}}}var tt={uDot:{value:5},uTime:{value:0},uShow:{value:0}},qT=`
  float lit = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b)
            / max(max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b) * 1.0, 0.001);
  lit = smoothstep(0.02, 0.62, lit);
  vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot;
  float hd = length(fract(hp) - 0.5);
  float hr = sqrt(1.0 - lit) * 0.74;
  float hk = smoothstep(hr - 0.09, hr + 0.09, hd);
  vec3 shade = diffuseColor.rgb * uShade;
  vec3 outgoingLight = mix(shade, diffuseColor.rgb, lit > 0.985 ? 1.0 : hk) + totalEmissiveRadiance;
`;function Gn(n={},e){let{shade:t=[.42,.25,.44],key:i="",...s}=n,r=new Jc({vertexColors:!0,...s});return r.onBeforeCompile=a=>{a.uniforms.uDot=tt.uDot,a.uniforms.uTime=tt.uTime,a.uniforms.uShade={value:new U(...t)},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDot; uniform float uTime; uniform vec3 uShade;`).replace(/vec3 outgoingLight = [^;]+;/,qT),e?.(a)},r.customProgramCacheKey=()=>"cartel-"+i,r}function wi(n,e=1903391){let t=new zi({color:e,side:Hn});return t.onBeforeCompile=i=>{i.uniforms.uW={value:n},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uW;`).replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * uW;")},t.customProgramCacheKey=()=>"ink",t}function xu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new Sn;o.morphTargetsRelative=l;let c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}o.setIndex(h)}for(let u in r){let h=bv(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let d=0;d<a[u].length;++d)p.push(a[u][d][f]);let g=bv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(g)}}}return o}function bv(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?bi:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new In(a,t,i),o=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=o/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let d=u.getComponent(f,g);l.setComponent(f+h,g,d)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var XT=new Float64Array(1),q5=new Int32Array(XT.buffer);var wd=new rt,Mv=new St,vu=new kn,Sv=new as,wv=new U,Tv=new U,Ot=class{constructor(e=!1){this.p=[],this.skinned=e}add(e,t,{p:i=[0,0,0],r:s=[0,0,0],s:r=[1,1,1],quat:a,bone:l=0}={}){e=e.index?e.toNonIndexed():e.clone(),e.deleteAttribute("uv");let o=typeof r=="number"?[r,r,r]:r;a?vu.copy(a):vu.setFromEuler(Sv.set(...s)),e.applyMatrix4(Mv.compose(wv.set(...i),vu,Tv.set(...o)));let c=e.attributes.position.count,u=new Float32Array(c*3);wd.set(t);for(let h=0;h<c;h++)u[h*3]=wd.r,u[h*3+1]=wd.g,u[h*3+2]=wd.b;if(e.setAttribute("color",new In(u,3)),this.skinned){let h=new Uint16Array(c*4),f=new Float32Array(c*4);for(let p=0;p<c;p++)h[p*4]=l,f[p*4]=1;e.setAttribute("skinIndex",new Kr(h,4)),e.setAttribute("skinWeight",new In(f,4))}return this.p.push(e),this}put(e,{p:t=[0,0,0],r:i=[0,0,0],s=1}={}){return vu.setFromEuler(Sv.set(...i)),e.applyMatrix4(Mv.compose(wv.set(...t),vu,Tv.set(s,s,s))),this.p.push(e),this}build(){let e=xu(this.p);return this.p=[],e.computeBoundingSphere(),e}},we=(n=1,e=18,t=12)=>new Zc(n,e,t),Ge=(n,e,t,i=14)=>new Xn(n,e,t,i),fn=(n,e,t=10)=>new zc(n,e,t),Ve=(n,e,t)=>new ea(n,e,t),ua=(n,e,t=12)=>new Oc(n,e,5,t),so=(n,e=20)=>new qa(n.map(t=>new he(t[0],t[1])),e);function Hi(n,e,t,i=8,s=7){let r=new rl(n.map(u=>new U(...u))),a=new Ya(r,i,1,s,!1),l=a.attributes.position,o=new U,c=new U;for(let u=0;u<=i;u++){r.getPointAt(u/i,c);let h=e+(t-e)*(u/i);for(let f=0;f<=s;f++){let p=u*(s+1)+f;o.fromBufferAttribute(l,p).sub(c).multiplyScalar(h).add(c),l.setXYZ(p,o.x,o.y,o.z)}}return a.computeVertexNormals(),a}var gt="#1d0b1f",Xe="#f6ead0",Fe="#ffc213",Ti="#ff7417",yu="#e31266",ro="#0c6f7c",At="#d8202f",_t=[{name:"AJOLOTE",main:"#ff4b97",soft:"#ffd3e2",deep:"#a90f4f",skin:"#c98658",tc:gt,bg:"#ffd3e2",apodo:"El remolino de Xochimilco",grito:"\xA1YUJU!"},{name:"NOPAL\xD3N",main:"#17a34f",soft:"#d6f07a",deep:"#0a5a33",skin:"#a9693f",tc:gt,bg:Fe,apodo:"La espina que no se dobla",grito:"\xA1AJ\xDAA!"},{name:"TECOLOTE",main:"#2a4be0",soft:"#f6ead0",deep:"#14237a",skin:"#dba274",tc:Xe,bg:Fe,apodo:"El ojo de la medianoche",grito:"\xA1UUU!"},{name:"CATRINA",main:"#8b35d9",soft:"#fff3df",deep:"#3f1273",skin:"#e2ab82",tc:Xe,bg:"#ff8fbd",f:!0,apodo:"La elegancia eterna",grito:"\xA1OL\xC9!"},{name:"JAGUAR",main:"#f79a14",soft:"#fff0cf",deep:"#7a3606",skin:"#b9763f",tc:gt,bg:"#7fd3d6",apodo:"La garra de la selva",grito:"\xA1GRRRR!"},{name:"TLACUACHE",main:"#14bdb4",soft:"#fff6ea",deep:"#0a5662",skin:"#a79fae",tc:gt,bg:"#ffb27a",apodo:"El muertito mentiroso",grito:"\xA1TAR\xC1N!"}];var _u=(n,e)=>Math.max(Math.abs(n),Math.abs(e),Math.abs(n+e)),YT=Math.sqrt(3),$T=n=>YT*(n.q+n.r/2),ZT=n=>[Math.PI/2,Math.PI*7/6,-Math.PI/6].some(e=>n.x*Math.cos(e)+n.z*Math.sin(e)>0&&Math.abs(-n.x*Math.sin(e)+n.z*Math.cos(e))<.95),JT=n=>_u(n.q,n.r)===2&&[[1,-2],[1,1],[-2,1]].some(([e,t])=>n.q===e&&n.r===t),Ln=[{id:"arena",card:"LA ARENA",at:"en la Arena",rule:"El ring de siempre: tres cuerdas que rebotan y tres orillas abiertas.",sim:{ropes:!0,mask:null},sky:["#ffc213","#ff7417","#e31266"],crowd:["#ff7417","#3a0b33","#8c1150","#c01a55","#5b0f45","#ff9a2a"],mat:["#f6ead0","#0c6f7c","#ffd253"],side:["#d8202f","#f6ead0"],bpm:0,key:0},{id:"xochimilco",card:"LA TRAJINERA",at:"en Xochimilco",rule:"Chinampas separadas por canales: crucen por los puentes o brinquen.",sim:{ropes:!0,mask:n=>_u(n.q,n.r)<=1||JT(n)||_u(n.q,n.r)>2&&!ZT(n)},sky:["#ff8fa8","#ffc58a","#17a08f"],crowd:["#ffb08a","#0b4a4a","#0f6b5c","#e0447c","#12555f","#ffd27a"],mat:["#eef2c2","#c81e6a","#a9d95e"],side:["#8a4b1f","#5e2f16"],ground:[1,"#0fa3a0","#0a7f8a","#b8fff0"],bpm:4,key:2},{id:"volcan",card:"EL VOLC\xC1N",at:"en el Volc\xE1n",rule:"Hay un cr\xE1ter en medio y llueven rocas: qu\xEDtense de las marcas rojas.",sim:{ropes:!0,rocks:1,mask:n=>_u(n.q,n.r)>1},sky:["#2a0a2c","#a3152f","#ff7a1c"],crowd:["#b3202c","#1d0716","#3d0c22","#5f1326","#2a0a1e","#ff7a2a"],mat:["#e7c3ae","#6d1026","#ff8648"],side:["#6d1026","#3a0d22"],ground:[2,"#2b0a1e","#ff5a14","#ffd23a"],bpm:8,key:-2},{id:"nevado",card:"EL NEVADO",at:"en el Nevado",rule:"La lona est\xE1 congelada: todos se resbalan y cuesta frenar.",sim:{ropes:!0,ice:.8,mask:null},sky:["#58b7e8","#c4ecfb","#ffffff"],crowd:["#d5f1fc","#1c3f7a","#2f62a8","#d8433f","#274d8f","#ffffff"],mat:["#f2fbff","#1f62ad","#a6dcf4"],side:["#8ed1ef","#3d8fc9"],ground:[3,"#ffffff","#d3ecf8","#a9d8ee"],bpm:0,key:3},{id:"luna",card:"LA LUNA",at:"en la Luna",rule:"Casi no hay gravedad: saltos alt\xEDsimos, ca\xEDdas lentas y nada de cuerdas.",sim:{ropes:!1,g:11.5,jump:7.9,push:.97,mask:n=>!(_u(n.q,n.r)===5&&[n.q,n.r,n.q+n.r].includes(0))&&![[-1,2],[2,-1],[-1,-1]].some(([e,t])=>n.q===e&&n.r===t)},sky:["#0e0828","#2b1a66","#6b49c4"],crowd:["#4a35a0","#8f8bc4","#c9c6ea","#f1efff","#a9a5d8","#ffffff"],ears:!0,stars:1,mat:["#e6e6f7","#3a2a86","#bcbfe9"],side:["#8a86c4","#4b3f94"],ground:[4,"#8d89c9","#5f58a8","#bab7e8"],bpm:-8,key:-5},{id:"azotea",card:"LA AZOTEA",at:"en la Azotea",rule:"Pega el viento: cuando sople, corran en contra o los saca volando.",sim:{ropes:!1,wind:3.1,mask:n=>Math.abs(n.r)<=4&&Math.abs($T(n))<6.2},sky:["#5a3aa6","#ff7a6b","#ffc86b"],crowd:["#ff8a70","#2a1050","#7a1f62","#e0486a","#46176a","#ffcf6b"],mat:["#f0a273","#a33622","#e27f4f"],side:["#a33622","#6d1f22"],ground:[5,"#3a1a5c","#2a1046","#ffcf6b"],bpm:2,key:5}];var dn=-13,jT=n=>()=>(n=Math.imul(n^n>>>15,2246822507)+2654435769|0,((n^n>>>13)>>>0)/4294967296),ao=(n,e,t,i,s)=>{for(let r=0;r<n;r++){let a=(r+i()*.8)/n*6.2832,l=e+i()*(t-e),o=Math.cos(a)*l,c=Math.sin(a)*l;c<15&&s(o,c,a,l,r)}},Ev={xochimilco(n,e){let t=[["#d8202f",Fe],["#2a4be0","#ff4b97"],["#ff7417","#17a34f"],["#8b35d9",Fe],["#17a34f","#ff4b97"],["#ff4b97","#2a4be0"]];[[-17,-9,.5],[16.5,-11,2.5],[-3,-21,.12],[-20,4,-.5],[20.5,3,3.6],[12,-26,2.9],[-15,-27,.3],[27,-14,2.2],[-29,-13,.8]].forEach(([s,r,a],l)=>{let o=new Ot,[c,u]=t[l%6];o.add(Ve(7,.8,2.7),c,{p:[0,.4,0]}).add(Ve(7.1,.22,2.9),u,{p:[0,.85,0]}).add(Ve(1.9,.6,2.2),c,{p:[4.1,.75,0],r:[0,0,.42]});for(let h of[-2.4,0,2.4])for(let f of[-1,1])o.add(Ge(.09,.09,2.1,6),Xe,{p:[h,1.9,f*1.2]});o.add(new Xn(1.55,1.55,5.6,12,1,!1,0,Math.PI),u,{p:[-.1,2.75,0],r:[Math.PI/2,0,Math.PI/2],s:[1,1,.75]}),o.add(Ge(1.5,1.5,.22,18),Xe,{p:[2.95,3.1,0],r:[0,0,Math.PI/2]}).add(Ge(.85,.85,.3,12),c,{p:[2.95,3.1,0],r:[0,0,Math.PI/2]});for(let h=0;h<14;h++){let f=h/14*6.283;o.add(we(.33,7,5),[Fe,"#ff4b97","#ff7417",Xe][h%4],{p:[3.05,3.1+Math.sin(f)*1.55,Math.cos(f)*1.55]})}n.put(o.build(),{p:[s,dn,r],r:[0,a,0],s:1.25})}),ao(26,30,43,e,(s,r)=>{let a=9+e()*6;n.add(Ge(.3,.45,3,6),"#6b3a22",{p:[s,dn+1.5,r]}).add(fn(1.6,a,7),e()<.5?"#1d8a4a":"#0f6f4e",{p:[s,dn+2+a/2,r]})}),ao(34,10,27,e,(s,r)=>{n.add(Ge(.9,.9,.12,9),"#2fae5a",{p:[s,dn+.08,r]}),e()<.6&&n.add(we(.38,7,5),e()<.5?"#ff4b97":Xe,{p:[s+.2,dn+.4,r]})})},volcan(n,e){let t=(f,p,g,d,v)=>n.add(so([[g,0],[g*.62,d*.34],[g*.36,d*.68],[g*.2,d],[g*.13,d*.94],[0,d*.9]],11),v,{p:[f,dn,p]});t(-34,-60,22,14,"#4a1130"),t(38,-62,26,15,"#4a1130");let i=30,s=23,r=-56;t(0,r,i,s,"#6b1b3f"),n.add(Ge(i*.19,i*.15,1.2,11),"#ffd23a",{p:[0,dn+s*.985,r]});let a=[[.2,1],[.27,.84],[.36,.68],[.48,.51],[.62,.34],[.8,.17],[1,0]],l=new St,o=new as,c=new U,u=new U,h=new U(0,1,0);[[.42,4],[.95,6],[1.5,5],[2.05,6],[2.65,4]].forEach(([f,p],g)=>{for(let d=0;d<p;d++){let v=(M,S)=>{let y=f+Math.sin(S*1.9+g*2)*.09;return M.set(Math.cos(y)*i*a[S][0]*1.02,dn+s*a[S][1]+.2,r+Math.sin(y)*i*a[S][0]*1.02)};v(c,d),v(u,d+1),o.setFromRotationMatrix(l.lookAt(c,u,h));let x=1.5+d*.32;n.add(Ve(x,.7,c.distanceTo(u)+.7),"#ff5a14",{p:c.clone().lerp(u,.5).toArray(),r:[o.x,o.y,o.z]}).add(Ve(x*.4,1,c.distanceTo(u)+.5),"#ffd23a",{p:c.clone().lerp(u,.5).toArray(),r:[o.x,o.y,o.z]})}});for(let[f,p,g]of[[-1,12.5,3.4],[3,15.5,4.6],[-2,19.5,5.8],[5,24,6.6]])n.add(we(1,9,7),"#8a2a4a",{p:[f,p,r-2],s:[g,g*.7,g*.6]});ao(30,13.5,25,e,(f,p)=>{let g=4+e()*6.5,d=1.2+e()*1.3;n.add(fn(d,g,5),e()<.5?"#5a1534":"#431026",{p:[f,dn+g/2,p],r:[(e()-.5)*.3,e()*3,(e()-.5)*.3]}).add(fn(d*.6,g*.45,5),"#ff5a14",{p:[f+d*.7,dn+g*.18,p+.6]})})},nevado(n,e){let t=(i,s,r,a)=>{n.add(fn(r,a,6),"#4f8fc7",{p:[i,dn+a/2,s],r:[0,i,0]}).add(fn(r*.56,a*.56,6),"#ffffff",{p:[i,dn+a*.735,s],r:[0,i,0]})};t(-7,-60,31,23.5),t(24,-58,24,17.5),t(-38,-54,23,17),t(50,-46,20,14),ao(52,14,40,e,(i,s)=>{let r=.9+e()*.9;n.add(Ge(.25*r,.3*r,1.2*r,5),"#6b3f2a",{p:[i,dn+.6*r,s]});for(let a=0;a<3;a++)n.add(fn((1.7-a*.42)*r,1.9*r,7),"#1f7a5c",{p:[i,dn+(1.8+a*1.15)*r,s]}).add(fn((1.15-a*.3)*r,1.05*r,7),"#ffffff",{p:[i,dn+(2.28+a*1.15)*r,s]})}),ao(12,12.5,16,e,(i,s)=>{for(let r=0;r<3;r++)n.add(fn(.5,2.6+e()*2,5),r%2?"#bfeaff":"#7fcdf0",{p:[i+r*.7-.7,dn+1.2,s],r:[0,0,(r-1)*-.35]})})},luna(n,e){let t=[13,3.5,-74];n.add(we(9,24,16),"#2f7fe0",{p:t});for(let[s,r,a]of[[.2,.3,4.6],[-.7,-.2,3.8],[.6,-.5,3.6],[-.3,.9,3]])n.add(we(1,10,7),"#2fae5a",{p:[t[0]+Math.sin(s)*Math.cos(r)*8.2,t[1]+Math.sin(r)*8.2,t[2]+Math.cos(s)*Math.cos(r)*8.2],s:[a*.8,a*.6,1.6]});ao(15,14,36,e,(s,r)=>{let a=1.6+e()*2.6;n.add(new Xa(a,a*.24,6,16),"#c3c0ec",{p:[s,dn+.1,r],r:[Math.PI/2,0,0]}).add(Ge(a*.95,a*.95,.12,14),"#4d4696",{p:[s,dn+.08,r]})}),ao(9,42,52,e,(s,r)=>{let a=5+e()*5;n.add(we(1,9,6),"#7a74bb",{p:[s,dn,r],s:[a*1.5,a,a]})});let i=new Ot;i.add(Ge(.12,.12,5,6),Xe,{p:[0,2.5,0]}).add(Ve(.95,1.7,.08),"#17a34f",{p:[.55,4,0]}).add(Ve(.95,1.7,.08),Xe,{p:[1.5,4,0]}).add(Ve(.95,1.7,.08),At,{p:[2.45,4,0]}).add(Ge(.24,.24,.12,8),"#a5642a",{p:[1.5,4,0],r:[Math.PI/2,0,0]}),n.put(i.build(),{p:[15,dn,-13],s:1.6})},azotea(n,e){let t=["#e2557a","#f0a03c","#2aa7a0","#7b5bd6","#e8734a","#f6d9a8","#4d7fe0"],i=["#b5402c","#c9584a","#8f3a5e","#a34a2a"],s=(r,a,l,o)=>n.add(Ge(.95*o,.95*o,1.9*o,12),"#2b2036",{p:[r,a+1.5*o,l]}).add(fn(.98*o,.6*o,12),"#463652",{p:[r,a+2.75*o,l]}).add(Ve(1.9*o,.55*o,1.9*o),"#d9c7a8",{p:[r,a+.28*o,l]});for(let r=-5;r<=5;r++)for(let a=-6;a<=1;a++){let l=r*8.6+(a&1)*1.6,o=a*8.2+1;if(Math.abs(l)<9.5&&o>-10)continue;let c=Math.max(0,-o-12),u=2.5+e()*5+c*.13,h=6.1+e()*1.1,f=5.7+e(),p=dn+u,g=t[e()*7|0];n.add(Ve(h,u,f),g,{p:[l,dn+u/2,o]}).add(Ve(h+.35,.4,f+.35),i[e()*4|0],{p:[l,p+.1,o]});for(let v=0;v<3;v++)for(let x=0;x<Math.min(3,u/2.1-.4);x++)n.add(Ve(1.05,1.15,.1),e()<.62?"#ffd76a":"#3a1f55",{p:[l+(v-1)*1.9,p-1.4-x*2,o+f/2+.03]});let d=e();if(d<.5)s(l+(e()-.5)*3,p+.3,o-.8,.8+e()*.35);else if(d<.78){for(let v of[-1,1])n.add(Ge(.07,.07,2.4,5),gt,{p:[l+v*2.4,p+1.4,o]});n.add(Ve(4.8,.05,.05),Xe,{p:[l,p+2.4,o]});for(let v=0;v<5;v++)n.add(Ve(.72,1+e()*.5,.06),[Xe,"#ff4b97",Fe,"#4fc3f0","#17a34f"][(v+r+9)%5],{p:[l-1.8+v*.9,p+1.75,o]})}else{n.add(Ge(.06,.06,3.4,5),gt,{p:[l,p+1.9,o]});for(let v=0;v<3;v++)n.add(Ve(1.7-v*.4,.07,.07),gt,{p:[l,p+2.3+v*.5,o]})}}for(let[r,a,l]of[[-15,.5,30],[-24,3.5,40]]){let o=l*1.05;for(let c=0;c<l;c++){let u=c/(l-1)*2-1,h=Math.cos(u*9.42)*.55;n.add(Ve(.82,1.05,.05),["#ff4b97",Fe,"#17a34f","#4fc3f0",At,Xe][c%6],{p:[u*o/2,a+h,r],r:[0,0,Math.sin(u*9.42)*.25]})}}}};function Av(n,e){let t=[],i=(s,r,a=46)=>{for(let l=s,o=0;l<a;l+=r,o++){let c=Math.floor(6.283*l/1.8);for(let u=0;u<c;u++){let h=(u+o%2*.5)/c*6.2832,f=Math.cos(h)*l,p=Math.sin(h)*l;p<21&&t.push([f,dn-.2+Math.max(0,l-13)*.36,p])}}};if(n==="arena")i(1.2,1.72);else if(n==="xochimilco")i(29,2,46);else if(n==="volcan")i(27,1.9,48);else return n==="nevado"?(i(13,2.6,44),t.filter(()=>e()<.42).map(s=>[s[0],dn,s[2]])):n==="luna"?(i(11,2.1,44),t.filter(()=>e()<.5).map(s=>[s[0],dn,s[2]])):(i(13,2.3,40),t.filter(()=>e()<.24).map(s=>[s[0],dn-.1,s[2]]));return t}function Rv(n){let e=Gn({key:"esc"}),t=wi(.07),i={};for(let o of Ln)if(Ev[o.id]){let c=new Ot,u=new Mn;Ev[o.id](c,jT(o.id.length*977));let h=c.build(),f=new Je(h,e),p=new Je(h,t);f.renderOrder=4,p.renderOrder=4,f.frustumCulled=p.frustumCulled=!1,u.add(f,p),u.visible=!1,n.add(u),i[o.id]=u}let s={uK:{value:0},g0:{value:new rt},g1:{value:new rt},g2:{value:new rt},fog:{value:new rt},uTime:tt.uTime,uDot:tt.uDot},r=new sn({uniforms:s,vertexShader:"varying vec2 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
      varying vec2 w; uniform int uK; uniform vec3 g0, g1, g2, fog; uniform float uTime, uDot;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec3 vor(vec2 p, float mv){ vec2 n = floor(p), f = fract(p); float a = 9.0, b = 9.0, id = 0.0;
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)); float q = h(n + g), s = h(n + g + 19.3); vec2 o = 0.5 + 0.42 * sin(vec2(q, s) * 6.2832 + uTime * mv); float d = length(g + o - f); if (d < a) { b = a; a = d; id = q; } else if (d < b) b = d; }
        return vec3(a, b, id); }
      void main(){
        vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot; float dot0 = length(fract(hp) - 0.5); vec3 c = g0;
        if (uK == 1) { vec3 v = vor(w * vec2(0.16, 0.26), 0.55); float e = v.y - v.x; c = mix(g1, g0, step(0.0, dot0 - 0.62 + smoothstep(0.0, 0.7, e))); c = mix(c, g2, step(e, 0.035 + 0.02 * sin(uTime + v.z * 9.0))); }
        else if (uK == 2) { vec3 v = vor(w * 0.2, 0.12); float e = v.y - v.x, g = 0.13 + 0.04 * sin(uTime * 1.6 + v.z * 20.0); c = e < g * 0.5 ? g2 : e < g ? g1 : mix(g0, g1, 0.55 * step(dot0, 0.5 - (e - g) * 1.5)); }
        else if (uK == 3) { float k = sin(w.x * 0.2 + sin(w.y * 0.27) * 1.5) + sin(w.y * 0.31 - w.x * 0.08), f = fract(k * 1.2); c = mix(g0, g1, step(dot0, 0.62 * smoothstep(0.35, 1.0, f))); c = mix(c, g2, step(0.965, f)); }
        else if (uK == 4) { vec3 v = vor(w * 0.13, 0.0); float r = 0.1 + v.z * 0.2; c = v.x < r ? g1 : v.x < r + 0.045 ? g2 : mix(g0, g1, step(dot0, 0.34 * smoothstep(0.3, 0.9, v.x))); }
        else { vec2 q = abs(fract(w / 8.4) - 0.5); c = mix(g1, g0, step(0.12, min(q.x, q.y))); float d = min(q.x, q.y); c = mix(c, g2, step(d, 0.008) * step(0.5, fract((w.x + w.y) * 0.4)) * 0.8); }
        c = mix(c, fog, smoothstep(22.0, 62.0, length(w)) * 0.85); gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),a=new Je(new Ga(95,40),r);a.rotation.x=-Math.PI/2,a.position.y=dn+.02,a.renderOrder=6,a.visible=!1,a.frustumCulled=!1,n.add(a);let l=null;return{set(o){for(let c in i)i[c].visible=c===o.id;l=i[o.id]?o:null,a.visible=!!o.ground,o.ground&&(s.uK.value=o.ground[0],[s.g0,s.g1,s.g2].forEach((c,u)=>c.value.set(o.ground[u+1])),s.fog.value.set(o.crowd[0]))},update(o){if(l?.id==="xochimilco"){let c=i.xochimilco;c.position.y=Math.sin(o*1.1)*.12,c.rotation.y=Math.sin(o*.25)*.006}}}}var Yi=n=>new rt(n),KT=new jn(2,2);function Iv(n){let e=new sn({depthWrite:!1,uniforms:{uTime:tt.uTime,uDot:tt.uDot,uStar:{value:0},uRing:{value:0},uForo:{value:0},uSol:{value:new he(.5,.5)},ra:{value:Yi("#ffd02e")},rb:{value:Yi("#ff9f12")},rc:{value:Yi("#ffe27a")},uRes:{value:new he(1,1)},a:{value:Yi(Fe)},b:{value:Yi(Ti)},c:{value:Yi(yu)}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
      varying vec2 v; uniform float uTime, uDot, uStar; uniform vec2 uRes;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } uniform vec3 a, b, c, ra, rb, rc; uniform float uRing, uForo; uniform vec2 uSol;
      void main(){
        vec3 col = mix(b, a, smoothstep(0.42, 0.92, v.y)); col = mix(c, col, smoothstep(-0.05, 0.5, v.y));
        vec2 p = (v - vec2(0.5, 0.46)) * vec2(uRes.x / uRes.y, 1.0);
        float ray = smoothstep(-0.04, 0.04, sin(atan(p.y, p.x) * 13.0 + uTime * 0.07));
        float r = length(p);
        vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 1.5);
        float dots = 1.0 - smoothstep(0.0, 0.12, length(fract(hp) - 0.5) - ray * clamp(0.62 - r * 0.42, 0.0, 0.6));
        col = mix(col, mix(col, a, 0.75) * 1.04, dots * 0.55);
        if (uStar > 0.5) { vec2 q = v * vec2(uRes.x / uRes.y, 1.0) * 26.0, n = floor(q); float s = h(n), t = 0.5 + 0.5 * sin(uTime * (1.0 + s * 3.0) + s * 40.0); vec2 f = fract(q) - 0.5 - 0.3 * (vec2(h(n + 7.0), h(n + 13.0)) - 0.5); col = mix(col, vec3(1.0, 0.95, 0.75), step(0.62, s) * step(abs(f.x) + abs(f.y), 0.05 + 0.09 * fract(s * 91.0) * t)); }
        // anillos del men\xFA: bandas anchas que se abren despacio desde el centro
        if (uRing > 0.0) { float R = length((v - vec2(0.5, 0.48)) * vec2(uRes.x / uRes.y, 1.0)), q = R * 4.6 - uTime * 0.09, n = floor(q), f = fract(q), w = 0.4 + 0.42 * h(vec2(n, 3.0)), e = fwidth(q) * 1.2; vec3 k = mix(ra, rb, smoothstep(0.1, 1.05, R)); float band = smoothstep(0.0, e, f) * smoothstep(w + e, w, f); k = mix(k, rc, band * (0.1 + 0.32 * f / w) * smoothstep(0.08, 0.3, R)); float l = fract(q * 0.5 + 0.31); k = mix(k, rc, 0.34 * smoothstep(0.0, e, l) * smoothstep(0.045 + e, 0.045, l) * smoothstep(0.12, 0.3, R)); col = mix(col, k, uRing); }
        // lobby: sol de cartel detr\xE1s de los luchadores, noche hacia las orillas y reflectores que barren el cielo
        if (uForo > 0.0) { float asp = uRes.x / uRes.y; vec2 s = (v - uSol) * vec2(asp, 1.0); float R = length(s * vec2(0.86, 1.0)), A = atan(s.y, s.x), e = fwidth(R);
          vec2 g = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 2.1); float dt = length(fract(g) - 0.5), q = R + (dt - 0.36) * 0.17;
          float ry = smoothstep(-0.05, 0.05, sin(A * 15.0 + uTime * 0.13)); vec3 k = mix(vec3(1.0, 0.86, 0.36), ra, step(0.2, R)); k = mix(k, rb, smoothstep(0.0, 0.02, q - 0.36 - ry * 0.07)); k = mix(k, rc, smoothstep(0.0, 0.02, q - 0.56 - ry * 0.11)); k = mix(k, vec3(0.072, 0.006, 0.07), smoothstep(0.0, 0.02, q - 0.86 - ry * 0.12));
          k = mix(k, vec3(1.0, 0.95, 0.7), 0.7 * smoothstep(e, 0.0, abs(R - 0.2) - 0.004)); float on = fract(uTime * 0.22); k = mix(k, k * 1.35 + 0.03, smoothstep(0.03, 0.0, abs(R - on * 1.3)) * (1.0 - on));
          for (int i = 0; i < 4; i++) { float f = float(i), x = (f - 1.5) * 0.62 * asp * 0.5, an = 0.42 * sin(uTime * (0.23 + f * 0.06) + f * 2.1) - x * 0.45; vec2 o = vec2((v.x - 0.5) * asp - x, 1.12 - v.y); float w = abs(o.x * cos(an) - o.y * sin(an)), h = o.x * sin(an) + o.y * cos(an); k += vec3(1.0, 0.62, 0.3) * 0.2 * smoothstep(0.045 + h * 0.13, 0.03 + h * 0.1, w) * smoothstep(1.05, 0.1, h); }
          col = mix(col, k, uForo); }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),t=new Je(KT,e);return t.frustumCulled=!1,t.renderOrder=2,n.add(t),e}function Pv(n){let e=new Ot;e.add(new Xn(.34,.5,1.1,6,1,!0),"#ff0000",{p:[0,.55,0]}).add(we(.36,6,5),"#00ff00",{p:[0,1.42,0]});for(let h of[-1,1])e.add(new Xn(.1,.13,.85,4,1,!0),"#0000ff",{p:[h*.5,1.35,0],r:[0,0,-h*.25]});let t=e.build(),i=new Qs;i.setAttribute("position",t.attributes.position),i.setAttribute("normal",t.attributes.normal),i.setAttribute("color",t.attributes.color);let s={},r=1,a=null;for(let h of Ln){let f=Av(h.id,Math.random);for(let d=f.length-1;d>0;d--){let v=Math.random()*(d+1)|0;[f[d],f[v]]=[f[v],f[d]]}let p=new Float32Array(f.length*3),g=new Float32Array(f.length*4);f.forEach((d,v)=>{p[v*3]=d[0]+(Math.random()-.5)*.4,p[v*3+1]=d[1],p[v*3+2]=d[2]+(Math.random()-.5)*.4;for(let x=0;x<4;x++)g[v*4+x]=Math.random()}),s[h.id]={n:f.length,off:new li(p,3),rnd:new li(g,4)}}i.setAttribute("aOff",s.arena.off),i.setAttribute("aR",s.arena.rnd),a=s.arena,i.instanceCount=a.n;let l={uTime:tt.uTime,uDot:tt.uDot,uHype:{value:0},uEar:{value:0},uRip:{value:[0,1,2].map(()=>new U(0,0,-99))},fog:{value:Yi(Ti)},t0:{value:Yi("#3a0b33")},t1:{value:Yi("#8c1150")},t2:{value:Yi("#c01a55")},t3:{value:Yi("#5b0f45")},hi:{value:Yi("#ff9a2a")}},o=new sn({uniforms:l,vertexColors:!0,vertexShader:`
      attribute vec3 aOff; attribute vec4 aR; uniform float uTime, uHype, uEar; uniform vec3 uRip[3];
      varying float vL; varying float vFog; varying float vTone; varying vec3 vPart;
      void main(){
        float ang = atan(-aOff.x, -aOff.z), d0 = length(aOff.xz);
        float jump = abs(sin(uTime * (2.4 + aR.x * 2.2) + aR.y * 40.0)) * (0.10 + uHype * (0.5 + aR.z));
        float ola = pow(max(0.0, sin(ang + uTime * 1.1)), 14.0) * 0.9 * step(10.0, d0);
        for (int i = 0; i < 3; i++) { float t = uTime - uRip[i].z; float d = distance(aOff.xz, uRip[i].xy) - t * 11.0; jump += exp(-d * d * 0.22) * exp(-t * 1.1) * 2.6 * step(0.0, t); }
        jump += ola;
        vec3 p = position; float arms = clamp(jump * 1.3 + (aR.w - 0.6) * 1.4, 0.0, 1.0);
        if (color.b > 0.5) { if (uEar > 0.5) { p.x *= 0.42; p.y += 0.72 + 0.12 * arms; } else p.y = mix(0.62, p.y, arms); }
        p *= 0.92 + aR.z * 0.24; float cs = cos(ang), sn = sin(ang);
        p.xz = mat2(cs, -sn, sn, cs) * p.xz;
        vec3 n = normal; n.xz = mat2(cs, -sn, sn, cs) * n.xz;
        p += aOff; p.y += jump;
        vL = dot(n, normalize(vec3(0.25, 0.9, 0.35))) + 0.12; vFog = smoothstep(16.0, 46.0, d0); vTone = aR.w; vPart = color;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying float vL, vFog, vTone; varying vec3 vPart; uniform vec3 fog, t0, t1, t2, t3, hi; uniform float uDot;
      void main(){
        vec3 col = vTone < 0.36 ? t0 : vTone < 0.62 ? t3 : vTone < 0.85 ? t1 : t2;
        if (vPart.r < 0.5) col = mix(col, t2, 0.4);
        vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot;
        float r = clamp(vL, 0.0, 1.0) * 0.62;
        col = mix(col, mix(col, hi, 0.5), 1.0 - smoothstep(-0.08, 0.08, length(fract(hp) - 0.5) - r));
        col = mix(col, fog, vFog * 0.82);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),c=new Je(i,o);c.frustumCulled=!1,c.renderOrder=5,n.add(c);let u=0;return{u:l,setDensity:h=>{r=h,i.instanceCount=Math.floor(a.n*h)},set(h){a=s[h.id],i.setAttribute("aOff",a.off),i.setAttribute("aR",a.rnd),i.instanceCount=Math.floor(a.n*r),l.uEar.value=h.ears?1:0,["fog","t0","t1","t2","t3","hi"].forEach((f,p)=>l[f].value.set(h.crowd[p]))},ripple(h,f){l.uRip.value[u++%3].set(h,f,tt.uTime.value)}}}var Lv=10.2,hC=Math.sqrt(3);function Cv(n,e,t){n.width=n.height=t;let i=n.getContext("2d"),s=d=>d/(2*Lv)*t,[r,a,l]=e.mat,o=e.id==="azotea";i.fillStyle=r,i.fillRect(0,0,t,t),i.translate(t/2,t/2);let c=(d,v)=>{i.beginPath();for(let x=0;x<6;x++){let M=x*Math.PI/3,S=s(d)/Math.cos(Math.PI/6);i[x?"lineTo":"moveTo"](Math.cos(M)*S,Math.sin(M)*S)}i.closePath(),i.fillStyle=v,i.fill()};o?(i.fillStyle=a,i.fillRect(-t/2,-t/2,t,t),i.fillStyle="#ffe3c4",i.fillRect(s(-5.35),s(-5.2),s(10.7),s(10.4)),i.fillStyle=r,i.fillRect(s(-5.12),s(-4.97),s(10.24),s(9.94))):(c(12,a),c(6.82,"#fffaf0"),c(6.6,r)),i.fillStyle=l;for(let d=-46;d<=46;d++)for(let v=-46;v<=46;v++){let x=(v+(d&1)*.5)*.17,M=d*.147,S=Math.hypot(x,M);if(o&&(Math.abs(x)>5||Math.abs(M)>4.85))continue;let y=.088*Math.min(1,Math.max(0,(6.2-S)/3.4));y>.01&&(i.beginPath(),i.arc(s(x),s(M),s(y),0,7),i.fill())}let u=(d,v,x,M)=>{i.fillStyle=M,i.beginPath(),i.arc(s(d),s(v),s(x),0,7),i.fill()},h=(d,v,x,M,S,y)=>{i.fillStyle=y,i.beginPath(),i.ellipse(s(d),s(v),s(x),s(M),S,0,7),i.fill()},f=(d,v,x)=>{i.strokeStyle=x,i.lineWidth=s(v),i.beginPath(),i.arc(0,0,s(d),0,7),i.stroke()},p=(d,v,x,M,S)=>{i.fillStyle=S,i.font=`400 ${s(x)}px "${v}"`,i.fillText(d,0,s(M))};if(i.textAlign="center",i.textBaseline="alphabetic",e.id==="arena")u(0,0,3.05,At),f(2.82,.07,Xe),p("3","Titan One",3.6,.82,Xe),p("CA\xCDDAS","League Gothic",1.35,2.02,Xe);else if(e.id==="xochimilco"){for(let d=0;d<2;d++)for(let v=0;v<12;v++){let x=(v+d*.5)/12*6.2832,M=d?1.35:1.75;h(Math.cos(x)*M,Math.sin(x)*M,d?.8:1,.36,x,d?"#ffc213":"#e0246c")}u(0,0,.75,"#ff7417");for(let d=0;d<3;d++){let v=-Math.PI/2+d*2.0944;i.save(),i.rotate(v+Math.PI/2);for(let x=0;x<5;x++){let M=(x-2)*1.35;for(let S=0;S<6;S++)h(M+Math.cos(S*1.047)*.26,-5.95+Math.sin(S*1.047)*.26,.22,.22,0,x%2?"#e0246c":"#ff7417");u(M,-5.95,.16,"#ffc213")}i.restore()}}else if(e.id==="volcan"){f(3.05,.5,"#d8202f"),f(3.5,.16,"#ffc213"),i.strokeStyle="#d8202f",i.lineWidth=s(.13),i.lineCap="round";for(let d=0;d<9;d++){let v=d/9*6.2832+.2;i.beginPath(),i.moveTo(s(Math.cos(v)*3.2),s(Math.sin(v)*3.2));for(let x=1;x<5;x++){let M=v+((x*7+d*3)%5-2)*.05,S=3.2+x*.62;i.lineTo(s(Math.cos(M)*S),s(Math.sin(M)*S))}i.stroke()}}else if(e.id==="nevado"){i.strokeStyle="#1f62ad",i.lineCap="round";for(let d=0;d<6;d++){i.save(),i.rotate(d*Math.PI/3),i.lineWidth=s(.26),i.beginPath(),i.moveTo(0,0),i.lineTo(0,s(-2.9));for(let[v,x]of[[-1.25,.65],[-2.05,.8]])i.moveTo(s(-x),s(v-x*.75)),i.lineTo(0,s(v)),i.lineTo(s(x),s(v-x*.75));i.stroke(),i.restore()}u(0,0,.42,"#d8433f")}else if(e.id==="luna"){u(0,0,2.2,"#3a2a86");let d="#fff3c4";h(.25,.75,1.12,.85,-.15,d),h(-.68,-.18,.62,.52,.2,d),h(-.62,-1.15,.2,.72,.16,d),h(-.12,-1,.2,.7,.55,d),u(1.32,.55,.3,d),h(-.55,1.3,.55,.2,.1,d),h(.75,1.42,.62,.22,-.05,d),u(-.88,-.24,.09,"#3a2a86")}else{u(0,0,2.9,"#a33622"),u(0,0,1.55,"#ffc213");for(let d=0;d<12;d++)i.save(),i.rotate(d*Math.PI/6),i.fillStyle="#ffc213",i.beginPath(),i.moveTo(s(-.3),s(-1.75)),i.lineTo(s(.3),s(-1.75)),i.lineTo(0,s(-2.6)),i.closePath(),i.fill(),i.restore();u(-.52,-.25,.17,"#3b0f14"),u(.52,-.25,.17,"#3b0f14"),i.strokeStyle="#3b0f14",i.lineWidth=s(.15),i.lineCap="round",i.beginPath(),i.arc(0,s(.1),s(.72),.35,Math.PI-.35),i.stroke()}let g={arena:["LUCHA LIBRE","TRES CA\xCDDAS"],xochimilco:["XOCHIMILCO","CUIDADO CON EL CANAL"],volcan:["NO ASOMARSE AL CR\xC1TER","VOLC\xC1N ACTIVO"],nevado:["PISO RESBALOSO","EL NEVADO"],luna:["EL CONEJO DE LA LUNA","SIN GRAVEDAD"],azotea:["NO TENDER ROPA","SE RENTA CUARTO"]}[e.id];if(i.fillStyle="#fff6e2",i.font=`400 ${s(.92)}px "League Gothic"`,i.textBaseline="middle",i.letterSpacing=s(.06)+"px",o)i.fillText(g[0],0,s(5.98)),i.save(),i.fillText(g[1],0,s(-5.95)),i.restore();else for(let d=0;d<6;d++){i.save(),i.rotate(d*Math.PI/3);let v=d>=2&&d<=4;v&&i.rotate(Math.PI),i.fillText(g[d%2?1:0],0,s(v?-7.42:7.42)),i.restore()}i.letterSpacing="0px"}function Nv(n,e){let t=new qa([[0,0],[.985,0],[.996,-.025],[.975,-.4],[.86,-1.05],[0,-1.05]].map(A=>new he(...A)),6).toNonIndexed();t.computeVertexNormals();let i=t.attributes.normal,s=t.attributes.position,r=!1;for(let A=0;A<s.count;A++)if(s.getY(A)===0&&Math.abs(i.getY(A))>.9){r=i.getY(A)<0;break}if(r){for(let A=0;A<s.count;A+=3){let C=s.getX(A),L=s.getY(A),F=s.getZ(A);s.setXYZ(A,s.getX(A+1),s.getY(A+1),s.getZ(A+1)),s.setXYZ(A+1,C,L,F)}t.computeVertexNormals()}t.deleteAttribute("uv");let a=Nt.length,l=new Float32Array(a*2),o=new Float32Array(a*4);Nt.forEach((A,C)=>{l[C*2]=A.x,l[C*2+1]=A.z,o[C*4+2]=Math.random(),o[C*4+3]=A.ring}),t.setAttribute("aRest",new li(l,2));let c=new li(o,4);c.setUsage(hl),t.setAttribute("aSt",c);let u=()=>{let A=new _i(document.createElement("canvas"));return A.colorSpace=ln,A.anisotropy=e,A},h=u(),f=u(),p=u();Cv(h.image,Ln[0],2048);let g={value:h},d={value:Yi(At)},v={value:Yi(Xe)},M=Gn({key:"tile",vertexColors:!1,shade:[.5,.33,.5]},A=>{A.uniforms.uMat=g,A.uniforms.uSa=d,A.uniforms.uSb=v,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRest; attribute vec4 aSt; varying vec3 vLoc; varying vec2 vRest; varying vec4 vSt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = position; vRest = aRest; vSt = aSt;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMat; uniform vec3 uSa, uSb; varying vec3 vLoc; varying vec2 vRest; varying vec4 vSt;`).replace("#include <color_fragment>",`
        vec2 wp = vRest + vLoc.xz;
        if (vLoc.y > -0.03) {
          vec2 a = abs(vLoc.xz); float hx = max(a.x, a.x * 0.5 + a.y * 0.8660254) / 0.8660254;
          diffuseColor.rgb = texture2D(uMat, vec2(wp.x, -wp.y) / ${(2*Lv).toFixed(2)} + 0.5).rgb;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.25, 0.3), 0.75 * smoothstep(0.952, 0.968, hx));
          float dmg = vSt.x;
          if (dmg > 0.0) {   // grietas de tinta
            float an = atan(vLoc.z, vLoc.x) + vSt.z * 6.28, rr = length(vLoc.xz);
            float zig = sin(rr * 19.0 + vSt.z * 40.0) * 0.16 + sin(rr * 41.0) * 0.07;
            float k = abs(fract((an + zig) * 0.9549 + 0.5) - 0.5) / 0.9549 * rr;
            float w = 0.06 * dmg * (1.0 - rr * 0.75);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.004, 0.014), step(k, w) + step(rr, 0.1 * dmg));
          }
          if (vSt.y > 0.0) {
            float stripe = step(0.5, fract((wp.x + wp.y) * 0.9 + uTime * 1.5)); float bl = step(0.5, fract(vSt.y * (3.0 + 7.0 * vSt.y)));
            diffuseColor.rgb = mix(vec3(0.68, 0.014, 0.028), vec3(1.0, 0.53, 0.006), stripe * (1.0 - bl * 0.75));
          }
        } else {
          vec3 side = mod(vSt.w, 2.0) > 0.5 ? uSa : uSb;
          diffuseColor.rgb = mix(vec3(0.05, 0.008, 0.05), side, smoothstep(-0.62, -0.58, vLoc.y));
        }`)}),S=new br(t,M,a);S.receiveShadow=!0,S.frustumCulled=!1,S.instanceMatrix.setUsage(hl),n.add(S);let y=new St,w=new kn,_=new U,m=new U,b=new U(1,1,1),P=new Int8Array(a).fill(-1),R=new Float32Array(a);return{mesh:S,rise:1,set(A,C){let L=A===Ln[0]&&!C?h:C?p:f;if(L!==h){let F=C?1536:2048;L.image.width!==F&&L.dispose(),Cv(L.image,A,F),L.needsUpdate=!0}g.value=L,d.value.set(A.side[0]),v.value.set(A.side[1]),this.dirty=!0,C||p.dispose()},update(A,C){let L=!1,F=!1,B=this.rise<1;B&&(this.rise=Math.min(1,this.rise+C/1.25));for(let X=0;X<a;X++){let k=Nt[X];if(k.state===P[X]&&k.state!==ls&&k.state!==oa&&k.state!==du&&R[X]===k.dmg&&!B&&!this.dirty)continue;P[X]=k.state,R[X]=k.dmg;let H=k.y,q=1;if(w.identity(),B){let J=Math.min(1,Math.max(0,this.rise*2.1-k.ring*.2-o[X*4+2]*.1));H=-16*(1-(1-Math.pow(1-J,3)))+Math.sin(J*Math.PI)*.7,q=J>0?1:0}k.state===ls?H+=Math.sin(A*55+X*9)*.045-.04:k.state===oa?w.setFromAxisAngle(_.set(k.tx,.2,k.tz).normalize(),k.tilt):(k.state===ml||k.state===pu)&&(q=0),y.compose(m.set(k.x,H,k.z),w,b.setScalar(q)),S.setMatrixAt(X,y),L=!0,o[X*4]=k.dmg,o[X*4+1]=k.state===ls?Math.max(.01,Math.min(1,1.15-k.t*.6)):(k.state===oa,0),F=!0}this.dirty=!1,L&&(S.instanceMatrix.needsUpdate=!0),F&&(c.needsUpdate=!0)}}}function Dv(n){let e=new Ot,t=[],i=[],s=(y,w)=>{let _=y.index?y.index.count:y.attributes.position.count;for(let m=0;m<_;m++)t.push(w)},r=[At,Xe,Fe],a=[];for(let y=0;y<3;y++){let w=ca[y],_=-w.z,m=w.x,b=Math.atan2(-m,_),P=gl-.1;for(let R=0;R<3;R++){let A=new Xn(.075,.075,P*2,7,18,!0);A.rotateZ(Math.PI/2),s(A,y),e.add(A,r[R],{p:[w.x*Us,.42+R*.42,w.z*Us],r:[0,b,0]})}for(let R of[-1,1]){let A=w.x*Us+_*P*R,C=w.z*Us+m*P*R,L=Ge(.15,.19,1.95,10);s(L,-1),e.add(L,ro,{p:[A,.72,C]}),L=we(.24,12,8),s(L,-1),e.add(L,Fe,{p:[A,1.75,C]});for(let F=0;F<3;F++)L=Ve(.34,.24,.3),s(L,-1),e.add(L,r[F],{p:[A-w.x*.12,.42+F*.42,C-w.z*.12],r:[0,b,0]})}}let l=e.build(),o=l.attributes.position,c=new Float32Array(o.count*2);for(let y=0;y<o.count;y++){let w=t[y];if(c[y*2]=w,w>=0){let _=ca[w];c[y*2+1]=(-o.getX(y)*_.z+o.getZ(y)*_.x)/(gl-.1)}}l.setAttribute("aRope",new In(c,2));let u={value:[0,1,2].map(()=>new kt(0,0,0,0))};ca.forEach((y,w)=>{u.value[w].z=y.x,u.value[w].w=y.z});let h=y=>{y.uniforms.uPl=u,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRope; uniform vec4 uPl[3];`).replace(/#include <begin_vertex>|vec3 transformed = [^;]+;/,w=>w+`
      if (aRope.x > -0.5) { vec4 q = uPl[int(aRope.x + 0.5)]; float u = aRope.y, c = clamp(q.y, -0.85, 0.85); float w = u < c ? (u + 1.0) / (c + 1.0) : (1.0 - u) / (1.0 - c); transformed.xz += q.zw * q.x * sin(w * 1.5708); }`)},f=Gn({key:"rope"},h),p=wi(.03),g=p.onBeforeCompile;p.onBeforeCompile=y=>{g(y),h(y)},p.customProgramCacheKey=()=>"inkrope";let d=new Mn,v=new Je(l,f);v.castShadow=!0,v.receiveShadow=!1,d.add(v,new Je(l,p)),n.add(d);let x=[0,0,0],M=[0,0,0],S=0;return{group:d,off:!1,have:!0,drop:0,pluck(y,w,_,m){let b=ca[y];x[y]=Math.min(1.5,.35+m*.06),M[y]=0,u.value[y].y=(-w*b.z+_*b.x)/gl},reset(y){this.off=!1,S=0,this.drop=y?1:0,d.position.y=y?18:0,d.rotation.set(0,0,0),d.visible=this.have},update(y,w,_){for(let m=0;m<3;m++)M[m]+=y,x[m]*=Math.exp(-3.6*y),u.value[m].x=x[m]*Math.cos(M[m]*24)+(w?Math.sin(_*60+m)*.05:0);this.drop>0&&(this.drop=Math.max(0,this.drop-y*1.7),d.position.y=18*this.drop*this.drop),this.off&&d.visible&&(S-=20*y,d.position.y+=S*y,d.rotation.x+=y*.14,d.position.y<-22&&(d.visible=!1))}}}var vl=[];{let n=new Ot;n.add(Hi([[0,.42,0],[.12,.16,0],[.1,-.2,0],[-.22,-.55,0]],.24,.02,12,10),At).add(we(.235,12,8),At,{p:[0,.42,0],s:[1,.7,1]}).add(fn(.22,.14,7),"#1c8a3a",{p:[0,.57,0]}).add(Hi([[0,.55,0],[0,.75,0],[.14,.86,0]],.05,.035),"#1c8a3a"),vl.push(n.build()),n=new Ot,n.add(ua(.32,.42,12),"#f2dfa4",{s:[1,1,.8]}).add(fn(.24,.42,9),"#e2c574",{p:[0,.66,0],r:[Math.PI,0,0]}).add(fn(.24,.42,9),"#e2c574",{p:[0,-.66,0]}).add(Ge(.16,.16,.09,10),"#17a34f",{p:[0,.47,0]}).add(Ge(.16,.16,.09,10),"#17a34f",{p:[0,-.47,0]});for(let e=0;e<5;e++)n.add(ua(.022,.5,5),"#c79f45",{p:[Math.sin(e*1.25)*.33,0,Math.cos(e*1.25)*.265]});vl.push(n.build())}var QT=(()=>{let n=new Ot,e=["#ff4b97",Fe,"#17a34f","#2a4be0",Ti,"#8a2be2",At];n.add(we(.44,16,12),At).add(Ge(.45,.45,.09,16),Fe,{p:[0,.05,0]}).add(Ge(.42,.42,.08,16),"#17a34f",{p:[0,.18,0]}).add(Ge(.42,.42,.08,16),"#2a4be0",{p:[0,-.12,0]});let t=new kn,i=new U(0,1,0);for(let s=0;s<7;s++){let r=s/7*6.283,a=new U(Math.cos(r),Math.sin(r),0);t.setFromUnitVectors(i,a);for(let l=0;l<3;l++)n.add(fn(.2-l*.055,.24,9),l===1?Xe:e[s],{p:[a.x*(.46+l*.15),a.y*(.46+l*.15),0],quat:t});n.add(we(.05,6,5),Fe,{p:[a.x*.94,a.y*.94,0]})}return n.build()})(),eE=new Ot().add(we(.32,14,10),At,{s:[1,.86,1]}).add(fn(.2,.08,5),"#1c8a3a",{p:[0,.28,0]}).build(),tE=new Ot().add(new Va(.75,0),"#3a1022").add(new Va(.6,0),"#ff5a14",{p:[.16,-.24,.12]}).add(new Va(.4,0),"#ffc213",{p:[-.18,-.42,-.1]}).build(),nm=new Ot;for(let n=-3;n<=3;n++)n&&nm.add(Ve(.5,.46,.13),"#a3152f",{p:[n*.44,0,-Math.abs(n)*Math.abs(n)*.05],r:[0,n*.2,0]});for(let n of[-1,1])nm.add(Ge(.3,.3,.14,14),Fe,{p:[n*.84,0,.02],r:[Math.PI/2,0,-n*.36]}).add(Ge(.13,.13,.2,10),Xe,{p:[n*.86,0,.05],r:[Math.PI/2,0,-n*.36]});var nE=nm.add(Ge(.6,.6,.2,8),Fe,{p:[0,0,.08],r:[Math.PI/2,0,0]}).add(Ge(.42,.42,.26,18),Xe,{p:[0,0,.09],r:[Math.PI/2,0,0]}).add(Ge(.27,.27,.34,14),At,{p:[0,0,.09],r:[Math.PI/2,0,0]}).build();function Uv(n,e){vl[2]=e;let t=Gn({key:"prop",side:Un}),i=wi(.035),s=u=>{let h=new Je(u,t),f=new Je(u,i);return h.castShadow=!0,h.add(f),h.visible=!1,n.add(h),h.line=f,h},r=Cr.map(()=>s(vl[0])),a=ir.map(()=>s(QT)),l=Ir.map(()=>s(eE)),o=Fs.map(()=>s(tE)),c=s(nE);return c.scale.setScalar(1.3),{warm(u){for(let h of[...r,...a,...l,...o,c])h.visible=u},update(u,h){for(let f=0;f<r.length;f++){let p=Cr[f],g=r[f];if(g.visible=p.on&&!(p.t>10.5&&Math.sin(p.t*22)>.2),!g.visible)continue;g.geometry!==vl[p.type]&&(g.geometry=g.line.geometry=vl[p.type]);let d=Math.sin(u*4+f)*.08;g.position.set(p.x,p.y+.1+d,p.z),g.rotation.set(.15,u*2.2+f,.2),g.scale.setScalar(p.type===2?.95:1.12)}for(let f=0;f<a.length;f++){let p=ir[f],g=a[f];if(g.visible=p.on,!p.on)continue;let d=p.px+(p.x-p.px)*h,v=p.py+(p.y-p.py)*h,x=p.pz+(p.z-p.pz)*h,M=Math.max(0,1-p.fuse/4),S=1+Math.sin(u*(8+M*M*34))*.11*M;g.position.set(d,v+.12,x),g.rotation.set(-.35+p.vz*.04,Math.sin(u*1.5)*.4,-d*.9),g.scale.setScalar(1.12*S)}for(let f=0;f<l.length;f++){let p=Ir[f],g=l[f];g.visible=p.on,p.on&&(g.position.set(p.x,p.y,p.z),g.rotation.set(u*9,u*5,0))}for(let f=0;f<o.length;f++){let p=Fs[f],g=o[f];g.visible=p.on,p.on&&(g.position.set(p.x,p.y+.4,p.z),g.rotation.set(u*5+f,u*3,0))}c.visible=Zt.on,Zt.on&&(c.position.set(Zt.x,Zt.y+.3+Math.sin(u*4)*.1,Zt.z),c.rotation.set(-.62,Math.sin(u*2.2)*.45,Math.sin(u*3.1)*.08))}}}function Fv(n){let e=new eu(16777215,3.5);e.position.set(5,19,11.5),e.castShadow=!0,e.shadow.mapSize.set(1024,1024);let t=e.shadow.camera;return t.left=t.bottom=-11.5,t.right=t.top=11.5,t.near=4,t.far=40,e.shadow.bias=-.0012,e.shadow.normalBias=.03,n.add(e,e.target),e}var yl=new jn(1,1),Mu=class{constructor(e,t){this.n=e,this.i=0,this.lo=e,this.hi=-1,this.g=new Qs,this.g.index=yl.index,this.g.setAttribute("position",yl.attributes.position),this.g.setAttribute("uv",yl.attributes.uv),this.g.instanceCount=e,this.a={};for(let i in t){let s=new li(new Float32Array(e*t[i]),t[i]);s.setUsage(hl),this.g.setAttribute(i,s),this.a[i]=s}if(this.a.aT)for(let i=0;i<e;i++)this.a.aT.array[i*4]=-999}next(){let e=this.i;return this.i=(e+1)%this.n,e<this.lo&&(this.lo=e),e>this.hi&&(this.hi=e),e}flush(){if(!(this.hi<0)){for(let e in this.a){let t=this.a[e];t.clearUpdateRanges(),t.addUpdateRange(this.lo*t.itemSize,(this.hi-this.lo+1)*t.itemSize),t.needsUpdate=!0}this.lo=this.n,this.hi=-1}}},Ov={},bu=n=>Ov[n]||(Ov[n]=new rt(n)),zv="vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vec3 Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);",Td=`
#include <colorspace_fragment>
}`,sr=Math.random,lt={CONF:0,PUFF:1,STAR:2,FLAME:3,DROP:4,WIND:5},Ed=[["\xA1ZAS!",Fe,At],["\xA1PUM!",At,Xe],["\xA1TOMA!",yu,Fe],["\xA1BOING!",ro,Xe],["\xA1CRACK!",Xe,At],["\xA1PLAF!",At,Fe],["\xA1SILLAZO!",ro,Fe],["\xA1PI\xD1ATA!",yu,Xe],..._t.map(n=>[n.grito,n.soft,n.deep]),["+1",Fe,At],["\xA1TIEMPO!",At,Xe]];function iE(){let n=document.createElement("canvas");n.width=1024,n.height=256*Ed.length/2;let e=n.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",Ed.forEach(([i,s,r],a)=>{let l=a%2*512+256,o=(a>>1)*256+128;e.save(),e.translate(l,o),e.beginPath();let c=18;for(let h=0;h<c*2;h++){let f=h/(c*2)*6.283,p=h%2?.74:1-h*7%5*.035;e[h?"lineTo":"moveTo"](Math.cos(f)*240*p,Math.sin(f)*116*p)}e.closePath(),e.fillStyle=gt,e.save(),e.translate(5,7),e.fill(),e.restore(),e.fillStyle=s,e.fill(),e.lineWidth=7,e.strokeStyle=gt,e.stroke(),e.rotate(-.09),e.font='400 124px "League Gothic"';let u=Math.min(1.25,330/e.measureText(i).width);e.scale(u,1),e.lineWidth=15,e.strokeText(i,0,4),e.fillStyle=r,e.fillText(i,0,4),e.restore()});let t=new _i(n);return t.colorSpace=ln,t.anisotropy=4,t}function sE(n,e,t){let i=document.createElement("canvas");i.width=i.height=128;let s=i.getContext("2d");s.lineJoin="round",s.beginPath(),s.moveTo(14,10),s.lineTo(114,10),s.lineTo(114,84),s.lineTo(82,84),s.lineTo(64,116),s.lineTo(46,84),s.lineTo(14,84),s.closePath(),s.fillStyle=e,s.fill(),s.lineWidth=8,s.strokeStyle=gt,s.stroke(),s.fillStyle=t,s.font='400 76px "League Gothic"',s.textAlign="center",s.textBaseline="middle",s.fillText(n,64,51);let r=new _i(i);return r.colorSpace=ln,r}function Bv(n){let e=new Mu(640,{aP:3,aV:3,aC:3,aT:4}),t=new sn({transparent:!1,side:Un,uniforms:{uTime:tt.uTime,ink:{value:bu(gt)}},vertexShader:`attribute vec3 aP, aV, aC; attribute vec4 aT; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vK, vT;
      void main(){ float t = uTime - aT.x, k = t / aT.y; vU = uv; vC = aC; vK = k; vT = aT.w;
        if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float drag = aT.w < 0.5 ? 1.7 : aT.w < 1.5 ? 3.2 : aT.w < 2.5 ? 4.0 : aT.w < 3.5 ? 1.5 : aT.w < 4.5 ? 0.4 : 0.15;
        float grav = aT.w < 0.5 ? -4.6 : aT.w < 1.5 ? 0.8 : aT.w < 2.5 ? 0.0 : aT.w < 3.5 ? 3.5 : aT.w < 4.5 ? -17.0 : 0.0;
        vec3 p = aP + aV * (1.0 - exp(-drag * t)) / drag + vec3(0.0, 0.5 * grav * t * t, 0.0);
        float s = aT.z; vec2 q = position.xy; ${zv}
        if (aT.w < 0.5) { float a = aP.x * 9.0 + aV.z * 3.0 + t * (4.0 + mod(aV.x * 7.0, 5.0)); float c = cos(a), n = sin(a); q = mat2(c, n, -n, c) * (q * vec2(1.0, 0.62)); q.y *= cos(t * 9.0 + aV.y * 5.0); p.x += sin(t * 3.0 + aV.z) * 0.3; s *= min(1.0, (1.0 - k) * 5.0); }
        else if (aT.w < 1.5) s *= (0.45 + k) * (1.0 - k * k); 
        else if (aT.w < 2.5) s *= sin(k * 3.1416);
        else if (aT.w < 3.5) s *= (1.0 - k); else s *= 1.0 - k * 0.6;
        if (aT.w > 4.5) { vec3 d = normalize(aV); p += (d * q.x * 13.0 * sin(k * 3.1416) + vec3(-d.z, 0.0, d.x) * q.y) * aT.z; s = 0.0; }      // r\xE1faga: raya larga en la direcci\xF3n del viento
        gl_Position = projectionMatrix * viewMatrix * vec4(p + (R * q.x + Up * q.y) * s, 1.0); }`,fragmentShader:`uniform vec3 ink; varying vec2 vU; varying vec3 vC; varying float vK, vT;
      void main(){ vec2 q = vU * 2.0 - 1.0; float r = length(q); vec3 c = vC;
        if (vT < 0.5) {} else if (vT < 1.5) { if (r > 1.0) discard; if (r > 0.84) c = ink; }
        else if (vT < 2.5) { float a = atan(q.y, q.x); float e = 0.34 + 0.6 * pow(abs(cos(a * 2.0)), 6.0); if (r > e) discard; }
        else if (vT < 3.5) { if (r > 1.0) discard; c = mix(vec3(1.0, 0.8, 0.12), vC, smoothstep(0.1, 0.65, vK)); }
        else if (vT < 4.5) { if (r > 1.0) discard; if (r > 0.78) c = ink; }
        else if (abs(q.y) > 1.0 - q.x * q.x) discard;
        gl_FragColor = vec4(c, 1.0); ${Td}`}),i=new Je(e.g,t);i.frustumCulled=!1,i.renderOrder=6,n.add(i);let s=new Mu(40,{aP:3,aC:3,aT:4}),r=new sn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:tt.uTime},vertexShader:`attribute vec3 aP, aC; attribute vec4 aT; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vK, vT, vS;
      void main(){ float k = (uTime - aT.x) / aT.y; vU = uv * 2.0 - 1.0; vC = aC; vK = k; vT = aT.w; vS = aP.x * 3.1 + aP.z;
        if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        gl_Position = projectionMatrix * viewMatrix * vec4(aP + vec3(position.x, 0.03, -position.y) * aT.z * 2.0, 1.0); }`,fragmentShader:`varying vec2 vU; varying vec3 vC; varying float vK, vT, vS;
      void main(){ float r = length(vU), a = atan(vU.y, vU.x), al = 0.0; vec3 c = vC;
        if (vT < 0.5) { float e = 1.0 - pow(1.0 - vK, 3.0); float w = 0.2 * (1.0 - vK); al = step(abs(r - e * 0.95), w); if (abs(abs(r - e * 0.95) - w) < 0.02) c = vec3(0.012, 0.003, 0.014); }
        else if (vT < 1.5) { float e = 0.55 + 0.16 * sin(a * 5.0 + vS) + 0.13 * sin(a * 9.0 - vS * 2.0); al = step(r, e * min(1.0, vK * 30.0)) * min(1.0, (1.0 - vK) * 4.0); }
        else { float e = mix(1.0, 0.42, vK); al = step(abs(r - e), 0.07) + step(r, 0.16); al *= step(0.25, fract(a * 1.2732 + vK * 3.0)) + step(r, 0.16); al = min(al, 1.0) * 0.9; }
        if (al < 0.01) discard; gl_FragColor = vec4(c, al); ${Td}`}),a=new Je(s.g,r);a.frustumCulled=!1,a.renderOrder=7,n.add(a);let l=new Mu(10,{aP:3,aT:4}),o=new sn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:tt.uTime,map:{value:iE()}},vertexShader:`attribute vec3 aP; attribute vec4 aT; uniform float uTime; varying vec2 vU; varying float vK;
      void main(){ float t = uTime - aT.x, k = t / aT.y; vK = k; float w = aT.w; vU = (vec2(mod(w, 2.0), ${Ed.length/2-1}.0 - floor(w / 2.0)) + uv) * vec2(0.5, ${2/Ed.length});
        if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } ${zv}
        float s = aT.z * (1.0 + 0.7 * exp(-t * 14.0) * cos(t * 30.0) - step(t, 0.03) * 0.6) * min(1.0, (1.0 - k) * 7.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(aP + vec3(0.0, t * 1.1, 0.0) + (R * position.x * 2.0 + Up * position.y) * s, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 vU; varying float vK; void main(){ vec4 c = texture2D(map, vU); if (c.a < 0.02) discard; gl_FragColor = c; ${Td}`}),c=new Je(l.g,o);c.frustumCulled=!1,c.renderOrder=20,n.add(c);let u=new Qs;u.index=yl.index,u.setAttribute("position",yl.attributes.position),u.setAttribute("uv",yl.attributes.uv),u.setAttribute("aI",new li(new Float32Array([0,1,2]),1)),u.instanceCount=3;let h={uF:{value:[0,1,2].map(()=>new kt)},uS:{value:[0,1,2].map(()=>new he)},uC:{value:[0,1,2].map(S=>bu(_t[S].main))},uTime:tt.uTime},f=new sn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:h,vertexShader:"attribute float aI; uniform vec4 uF[3]; uniform vec2 uS[3]; uniform vec3 uC[3]; varying vec2 vU; varying vec3 vC; varying vec2 vS; void main(){ int i = int(aI + 0.5); vU = uv * 2.0 - 1.0; vC = uC[i]; vS = uS[i]; gl_Position = projectionMatrix * viewMatrix * vec4(uF[i].xyz + vec3(position.x, 0.0, -position.y) * uF[i].w * 2.0, 1.0); }",fragmentShader:`varying vec2 vU, vS; varying vec3 vC; uniform float uTime; void main(){ float r = length(vU), al; vec3 c = vC;
      if (vS.y < 0.5) { float a = atan(vU.x, vU.y) / 6.2832 + 0.5; float ring = step(abs(r - 0.8), 0.13), line = step(abs(r - 0.8), 0.19); al = line; c = ring > 0.5 ? (a < vS.x ? vC : vec3(0.75, 0.68, 0.55)) : vec3(0.012, 0.003, 0.014); }
      else { float ar = atan(vU.y, vU.x) + uTime * 1.5; float ring = step(abs(r - 0.72), 0.1) * step(0.3, fract(ar * 0.6366)); float cr = step(min(abs(vU.x), abs(vU.y)), 0.05) * step(r, 0.4); al = max(ring, cr) * (vS.x > 0.99 ? 1.0 : 0.45); }
      if (al < 0.01) discard; gl_FragColor = vec4(c, al); ${Td}`}),p=new Je(u,f);p.frustumCulled=!1,p.renderOrder=8,n.add(p);let g={},d=(S,y)=>g[S*10+y]||=sE("J"+(S+1),_t[y].main,_t[y].tc),v=[0,1,2].map(S=>{let y=new Ic(new tl({map:d(S,S),depthTest:!1,transparent:!0}));return y.scale.setScalar(.85),y.renderOrder=15,y.center.set(.5,0),n.add(y),y}),x=()=>tt.uTime.value;return{p(S,y,w,_,m,b,P,R,A,C){let L=e.next(),F=e.a,B=bu(P);F.aP.array.set3(L,S,y,w),F.aV.array.set3(L,_,m,b),F.aC.array.set3(L,B.r,B.g,B.b),F.aT.array.set4(L,x(),R,A,C)},burst(S,y,w,_,m,b,P,R,A,C){for(let L=0;L<S;L++){let F=sr()*6.283,B=m*(.35+sr()*.65);this.p(y,w,_,Math.cos(F)*B,b*(.4+sr()*.8),Math.sin(F)*B,Array.isArray(P)?P[sr()*P.length|0]:P,R*(.7+sr()*.6),A*(.7+sr()*.6),C)}},confetti(S,y,w,_,m=7,b=9){this.burst(S,y,w,_,m,b,rE,2.1,.3,lt.CONF)},dust(S,y,w,_=4){for(let m=0;m<S;m++){let b=m/S*6.283+sr()*.4;this.p(y+Math.cos(b)*.4,.15,w+Math.sin(b)*.4,Math.cos(b)*_,.6+sr(),Math.sin(b)*_,Xe,.42+sr()*.2,.42+sr()*.25,lt.PUFF)}},decal(S,y,w,_,m,b){let P=s.next(),R=s.a,A=bu(m);R.aP.array.set3(P,S,0,y),R.aC.array.set3(P,A.r,A.g,A.b),R.aT.array.set4(P,x(),_,w,b)},word(S,y,w,_,m=1.5,b=.75){let P=l.next();l.a.aP.array.set3(P,y,w,_),l.a.aT.array.set4(P,x(),b,m,S)},clear(){for(let S of[e,s,l]){for(let y=0;y<S.n;y++)S.a.aT.array[y*4]=-999;S.lo=0,S.hi=S.n-1}},tags:v,setPick(S){for(let y=0;y<3;y++)S[y]>=0&&(h.uC.value[y]=bu(_t[S[y]].main),v[y].material.map=d(y,S[y]))},show(S){p.visible=S,v.forEach(y=>y.visible=S),this.on=S},on:!0,update(S){if(e.flush(),s.flush(),l.flush(),!!this.on)for(let y=0;y<3;y++){let w=at[y],_=h.uF.value[y],m=h.uS.value[y],b=v[y];if(!w.on){_.w=0,b.visible=!1;continue}if(w.out&&st.respawn&&w.lives!==0){_.w=0,b.visible=!1;continue}if(w.out){_.set(w.ax,.05,w.az,1.25),m.set(w.tomCd<=0?1:.5,1),b.visible=!1;continue}let P=w.px+(w.x-w.px)*S,R=w.py+(w.y-w.py)*S,A=w.pz+(w.z-w.pz)*S;_.set(P,.04,A,w.y<-.3?0:.82*w.scale/(1+Math.max(0,R)*.14)),m.set(w.dashCd<=0?1.01:1-w.dashCd/.72,0),b.visible=w.y>-3,b.position.set(P,R+2.55*w.scale+(w.pu===2?.45:0),A)}}}}var rE=["#ff4b97",Fe,"#17a34f","#2a4be0",Ti,Xe,At];Float32Array.prototype.set3=function(n,e,t,i){n*=3,this[n]=e,this[n+1]=t,this[n+2]=i};Float32Array.prototype.set4=function(n,e,t,i,s){n*=4,this[n]=e,this[n+1]=t,this[n+2]=i,this[n+3]=s};var{sin:Ht,cos:Hv,abs:cs,min:Ad,max:sm,floor:kv,PI:aE}=Math,_l=aE*2,bl=Math.random,Su=(n,e,t)=>sm(e,Ad(t,n)),vs=(n,e,t)=>(t=Su((t-n)/(e-n),0,1),t*t*(3-2*t)),wu=(n,e,t)=>{let i=Su((t-n)/(e-n),0,1);return 4*i*(1-i)},rn,Z,Fn,rm,ci=(n,e,t)=>rn.set(0,n,e,t),tn=(n,e,t)=>rn.set(1,n,e,t),Wt=(n,e,t)=>{rn.set(2,n,e,t)},Os=n=>rn.set(7,n,0,0),Ei=(n,e,t,i=0,s=0,r=0)=>{rn.set(3,n,e,-t),rn.set(17,i,s,-r)},On=(n,e,t,i=0,s=0,r=0)=>{rn.set(4,n,-e,t),rn.set(18,i,-s,r)},pn=(...n)=>{Ei(...n),On(...n)},Ct=(n,e,t)=>{Fn.eL=Fn.eR=n,Fn.brow=e,Fn.jaw=t},ha=(n,e)=>{rn.cur[n]=rn.tgt[n]=e%_l},oE=n=>Z.pt<n&&Z.t>=n,vn=(n,e,t=1)=>{oE(n)&&rm(e,rn,t)},lE=[n=>{let e=Ht(n*3.6),t=cs(Hv(n*3.6));Z.y=.54+t*.075,Z.x=e*.09,ci(0,e*.16,e*.07),tn(-.05,-e*.12,-e*.1),Wt(-.06,e*.1,e*.16),Ei(-.35,0,.7+t*.12,-.7,0,1+e*.35),On(-.35,0,.7+t*.12,-.7,0,1-e*.35),Os(.2+t*.12),Z.sp=.2,Ct(1,.5,.35)},n=>{let e=Ht(n*1.7);Z.y=.59+e*.012,ci(0,0,0),tn(-.13-e*.045,Ht(n*.7)*.08,0),Wt(.06,Ht(n*.7)*.16,0),Ei(.1,.25,.98+e*.04,-.15,0,-1.62),On(.1,.25,.98+e*.04,-.15,0,-1.62),Os(.16+e*.04),Z.sp=.3,Ct(.86,-.75,0)},n=>{let e=Ht(n*1.5);(Z.sn-=Z.dt)<0&&(Z.sn=.7+bl()*1.5,Z.hy=[-.75,0,.7,.3,-.35][bl()*5|0],Z.hz=(bl()-.5)*.6),Z.y=.53+e*.014,ci(.08,0,0),tn(.16+e*.03,0,0),rn.set(2,-.14,Z.hy,Z.hz),Z.snap=30,Ei(-.35,0,.3,-.5,0,-1.25),On(-.35,0,.3,-.5,0,-1.25),Os(.06+e*.03),Z.wing=-.06,Z.sp=.13,Ct(1.06,-.35,0)},n=>{let e=Ht(n*1.55),t=Ht(n*1.55+.9);Z.y=.585+cs(e)*.012,Z.x=e*.11,ci(0,e*.2,e*.13),tn(-.06,-e*.12,-e*.21),Wt(-.04,-t*.24,e*.15+.05),Ei(.12,.25,.86,-.15,0,-1.5),On(-.35,0,1+t*.12,-.9,0,1.05+Ht(n*6.2)*.22),Os(.2+cs(t)*.1),Z.sp=.1,Ct(.8,.35,0)},n=>{let e=Ht(n*2.1),t=Ht(n*4.2);Z.y=.46+t*.014,Z.x=e*.13,ci(.16,e*.24,0),tn(.26+t*.03,-e*.1,-e*.08),Wt(-.36,-e*.18,0),Ei(-.8+e*.12,0,.62,-1.15,0,.15),On(-.8-e*.12,0,.62,-1.15,0,.15),Os(.26),Z.sp=.36,Ct(.9,-1,.25+sm(0,e)*.3)},n=>{let e=Ht(n*9),t=Ht(n*1.15),i=t>.35?1:t<-.35?-1:0;Z.y=.54+cs(e)*.008,ci(.06,0,0),tn(.2,i*.12,0),Wt(-.1+e*.012,i*.55,i*.08),Ei(-.95+e*.09,0,.18,-.55,0,-.98),On(-.95-e*.09,0,.18,-.55,0,-.98),Fn.px=i*.9,Os(.14),Z.sp=.13,Z.tail=e*.12,Ct(i?1.05:.78,i?.7:-.5,i?0:.35)}],im=n=>{let e=cs(Ht(n*11));pn(-1.15,0,.36+e*.26,-.35,0,-.55-e*.12)},Gv=[[[1.5,n=>{let e=Ht(n*15);On(0,0,2,-.2,0,.55+e*.45),Ei(-.2,0,.5,-.4,0,.3),Wt(0,0,-.16),Ct(1.05,.9,.8)}],[1.2,n=>{let e=wu(.22,.72,n);Z.y=n<.22?.42:n<.8?.6:.5,Z.air=e*.55,pn(e?-.3:.3,0,e?2.2:.6,0,0,e?.3:.4),e&&(Z.fly=!0,Z.lx=-.8,Z.rx=.4),Ct(1,1,e?1:.4),vn(.72,"paso",.5)}]],[[1.7,n=>{let e=cs(Ht(n*5))*.18;On(0,0,1.5,0,0,1.75+e),Ei(.1,.2,.7,-.1,0,-1.35),ci(0,-.3,0),Wt(.05,.75,0),Ct(.8,.9,0)}],[1.3,n=>{Wt(.16*Ht(n*8),0,0),Fn.brow=Ht(n*12)>0?1.3:-.4}]],[[1.5,n=>{ha(7,2.9*vs(0,.3,n)*(1-vs(1.05,1.4,n))),Wt(-.05,0,0),rn.tgt[7]=rn.cur[7],Ct(1.12,.6,0)}],[1.2,n=>{Wt(-.1,0,.5*Ht(n*2.6)),Fn.eL=n<.6?.08:1.1,Fn.eR=n>.6?.08:1.1}]],[[1.8,n=>{let e=vs(.75,1,n);n<.8?On(-1.3,0,.35,-1.5,0,-.35):On(-1.25,0,.55+e*.3,-.35,0,.1),Wt(n<.8?.08:-.16,.12,.2),Ct(n>.55&&n<1.1?.06:.85,.5,n>.7&&n<1.1?.7:0),vn(.8,"beso")}],[1.5,n=>{let e=Ht(n*4.2);ci(0,.75,0),Wt(-.05,-.55,.1+e*.06),Ct(.62,.8,0)}]],[[1.2,n=>{let e=n<.5?0:1,t=e?n-.5:n,i=vs(.1,.3,t);(e?Ei:On)(-2.1+i*1.7,.2,.55-i*.75,-.5,0,0),tn(.2,(e?1:-1)*(.5-i),0),Ct(.75,-1.3,.9),vn(.16,"zarpa",1),vn(.66,"zarpa",-1)}],[1.3,n=>{let e=Ht(n*26)*.05;Z.y=.42,Wt(-.25,e,e),tn(.36,0,0),Ct(.6,-1.3,1)}]],[[1.6,n=>{let e=Ht(n*24);pn(-1.35,0,.12,-.9,0,-.75),tn(.3+e*.05,0,0),Wt(-.1+e*.04,0,0),Z.y=.52+e*.012,Ct(.16,-.3,.7+e*.25)}],[1.5,n=>{On(-1.2,0,.1,-1.45,0,-.5),Ei(.1,0,.45),Wt(0,0,.14),Fn.px=0,Ct(n>.8&&n<1.15?.08:1.05,.6,0)}]]],cE=[[2.9,n=>{if(n<.28)Z.y=.36,tn(.35,0,0),pn(.9,0,.35,0,0,.1),Ct(.9,.2,0);else if(n<1)Z.air=wu(.28,1,n)*.82,Z.fly=!0,ha(0,-_l*vs(.32,.94,n)),tn(.35,0,0),pn(-1.3,0,.35,-1,0,0),Z.lx=Z.rx=-1.5,Ct(1.1,1,1);else{let e=Ht(n*13);Z.y=n<1.12?.36:.56+cs(e)*.04,tn(-.14,0,e*.06),Wt(-.16,0,-e*.12),pn(0,0,2.15+e*.12,0,0,.35),Z.sp=.3,Ct(1.1,1.2,1.1),n>1.5&&n<2&&(Fn.eR=.06)}vn(1,"cae",.75),vn(1.12,"grito"),vn(1.12,"burbujas")}],[3.5,n=>{if(n<.35)tn(-.2,0,0),pn(.2,0,1.1,0,0,.4),Z.y=.55;else if(n<1.45){let e=cs(Ht((n-.35)*5.7))*.3;pn(0,0,1.6,0,0,1.55+e),tn(-.2,0,0),Wt(.02,0,0),Z.sp=.34,Ct(.85,-.9,.5)}else if(n<2.75){let e=Ht(n*60)*.035;Z.y=.46,tn(.34,e,e),Wt(-.24,e,0),pn(-.85,0,.75,-.5,0,-1.35),Z.sp=.4,Ct(.6,-1.6,1.15)}else Ei(.1,.2,.75,-.1,0,-1.4),On(.1,.2,.75,-.1,0,-1.4),tn(-.18,0,0),Wt(Ht(n*9)*.1,0,0),Ct(.8,Ht(n*14)*1.2,.3);vn(1.5,"fuerza"),vn(1.55,"grito")}],[3.7,n=>{if(n<.45)Z.y=.36,tn(.4,0,0),Wt(-.2,0,0),pn(-.2,0,.2,-.4,0,-1.2),Ct(.5,-1,0);else if(n<2.5){let e=Ht((n-.45)*13);Z.air=(vs(.45,1,n)-vs(1.9,2.5,n))*.55+e*.045,Z.fly=!0,tn(-.12,0,0),Wt(-.05,0,.12*Ht(n*3)),pn(-.1,0,1.75+e*.42,0,0,.1+e*.3),Z.lx=.35,Z.rx=.15,Os(.75-e*.25),Z.wing=.75,Ct(1.2,-1,.9)}else n<3.1?(Z.y=.36,ci(.1,0,0),tn(.4,0,0),Wt(-.5,0,0),Ei(-.7,0,.1,-.3),On(.7,0,.9),Os(.5),Z.wing=.4,Z.sp=.3,Ct(1.15,-1,0)):Ct(1.1,-.6,0);vn(.5,"plumas"),vn(.62,"grito"),vn(1.4,"plumas"),vn(2.5,"paso",.7)}],[3.8,n=>{if(n<1.25)ha(1,_l*2*vs(.1,1.2,n)),rn.set(0,0,0,0),tn(-.12,0,0),Wt(-.05,0,.1),pn(0,0,2.3,0,0,-.75),Z.y=.62,Os(.95),Z.wing=.3,Z.sp=.06,Ct(.85,.6,.3);else if(n<2.5){let e=Ht(n*7);ci(0,.4,.12),tn(-.2,-.1,-.16),Wt(-.12,-.3,.16),Z.x=.1,Ei(.1,.25,.9,-.1,0,-1.55),On(-.1,0,2.45,0,0,-.6+e*.12),Ct(.72,.8,.5)}else{let e=n-2.5;e<.6?On(-1.3,0,.35,-1.5,0,-.35):On(-1.25,0,.85,-.3,0,.1),Wt(e<.6?.08:-.16,0,.16),Ct(e>.4&&e<.9?.06:.85,.7,e>.5&&e<.95?.7:0)}n>.15&&n<1.2&&kv(Z.pt*9)!==kv(n*9)&&rm("petalos",rn,3),vn(1.3,"paso",.6),vn(1.32,"grito"),vn(1.32,"petalos",16),vn(3.1,"beso")}],[3.5,n=>{if(n<.4)Z.y=.3,ci(.3,0,0),tn(.4,0,0),Wt(-.6,0,0),pn(.7,0,.5,-.6),Z.sp=.4,Ct(.6,-1.4,0);else if(n<.88)Z.air=wu(.4,.88,n)*.62,Z.fly=!0,ci(.5,0,0),tn(.1,0,0),Wt(-.5,0,0),pn(-2.3,0,.35,-.3),Z.lx=Z.rx=.7,Ct(.7,-1.4,1);else if(n<1.25)Z.y=.4,ci(.75,0,0),tn(.25,0,0),Wt(-.95,0,0),pn(-1,0,.55,.1),Z.sp=.5,Ct(.6,-1.6,.2);else if(n<2.6){let e=Ht(n*34)*.05,t=vs(1.25,1.5,n);Z.y=.5,ci(.1,0,0),tn(-.22+t*.42,e,0),Wt(-.42,e,e),pn(-.35,0,1.25,-1,0,.75),Z.sp=.44,Ct(.5,-1.8,1.3)}else{let e=vs(2.75,2.95,n);On(-2.1+e*1.7,.2,.55-e*.75,-.5),tn(.2,-.5+e,0),Ct(.8,-1.2,.6)}vn(.88,"cae",1),vn(1.35,"rugido"),vn(1.38,"grito"),vn(2.8,"zarpa",1)}],[4.4,n=>{let e=n>.5&&n<2.75,t=Ht(n*13);if(n<.5)Z.y=.6,tn(-.15,0,0),Wt(-.2,0,0),pn(-.6,0,1.3,-1.2,0,.8),Ct(1.25,1.4,1.2);else if(e){Z.fly=!0,Z.lie=1;let i=Ad(1,(n-.5)/.32);Z.y=.6-.22*i*i,Z.x=.42*i,ha(2,1.5*i*i),ci(0,0,rn.cur[2]),rn.tgt[2]=rn.cur[2],tn(0,0,.04),Wt(0,0,n<1.8?.18:.05),Ei(0,0,n<1.1?1.2:.75,0,0,.3),On(0,0,.35,0,0,.2),Z.lx=n<1.3&&n>.85?t*.3:-.15,Z.rx=.12,Ct(.05,.5,.75),n>1.75&&(Fn.eR=1,Fn.py=.4,Fn.px=n<2.1?-1:n<2.45?1:0,Fn.jaw=.1)}else if(n<3.25)Z.air=wu(2.75,3.25,n)*.75,Z.fly=n<3.2,ha(2,1.5*(1-vs(2.75,2.92,n))),rn.tgt[2]=rn.cur[2],ha(1,_l*vs(2.82,3.2,n)),pn(-.4,0,2.2,0,0,.2),Z.lx=-.7,Z.rx=.4,Ct(1.1,1,1);else{let i=Ht(n*11);Z.y=n<3.36?.4:.58,tn(-.14,0,i*.05),Wt(-.12,0,i*.1),pn(-.15,0,1.75+i*.06,0,0,.55),Z.sp=.3,Z.tail=i*.4,Ct(1.1,1.2,1.1)}vn(.82,"cae",.5),vn(3.25,"paso",.7),vn(3.3,"grito"),vn(3.3,"taran")}]],Rd=[.5,.36,.75,.62,.42,.46],uE=[n=>{ha(0,_l*2*n),pn(-1.3,0,.35,-1),Z.lx=Z.rx=-1.5},()=>{pn(-1.2,0,.3,-1.6),tn(.3,0,0),Z.lx=Z.rx=-1.3},n=>{let e=Ht(Z.t*30);pn(0,0,1.75+e*.3),Os(1.4),Z.wing=.8,Z.lx=.3,Z.rx=.1},n=>{ha(1,_l*2*n),pn(0,0,2.3,0,0,-.6),Os(1.1),Z.wing=.3},()=>{ci(.8,0,0),Wt(-.7,0,0),pn(-2.3,0,.3),Z.lx=Z.rx=.7},()=>{let n=Ht(Z.t*34);pn(n*.7,0,2.3),Z.lx=n*.8,Z.rx=-n*.8,Wt(-.4,0,0),Ct(1.3,1.4,1.4)}],hE=n=>{let e=Rd[rn.i],t=rn.i;if(n<e){let i=n/e;Z.fly=!0,Z.air=5.4*(t===2?(1-i)**1.6:1-i*i),Ct(1.05,-.8,1),uE[t](i)}else t===5?(Z.fly=!0,n<e+.34?(rn.sq=Ad(rn.sq,.36),rn.sqv=0):rn.sq<.7&&(rn.sqv=9),pn(0,0,1.5),Z.sp=.8,Ct(1.2,1,.2)):(Z.y=.32,ci(t===4?.7:.16,0,0),tn(.42,0,0),Wt(n>e+.2?-.62:.2,0,0),On(t===4?-1:-.35,0,.25,0,0,-.2),Ei(.75,0,1.05),Z.sp=.42,Ct(.7,-1.3,0));vn(e,"cae",[.8,1.4,.45,.7,1,.8][t])},fE=[.55,n=>{Z.y=.55,Z.air=wu(0,.26,n)*.12,pn(-.6,0,.95,-.9,0,.5),Wt(-.12,0,0),Ct(1.25,1.4,.7)}],dE=[[1.7,im],[1.4,n=>{Wt(.12+Ht(n*9)*.12,0,0),Fn.brow=.3}],[1.4,n=>{Wt(-.1,.35*Ht(n*5),.3)}],[1.7,im],[1.5,n=>{On(0,0,2.6,0,0,Ht(n*12)*.12),Z.y=.52+cs(Ht(n*12))*.04,Ct(.8,-.8,1.1)}],[1.7,im]],am=n=>({clip:null,t:0,pt:0,dt:0,wait:1+bl()*3,n:bl()*2|0,sn:0,hy:0,hz:0,gx:0,gy:0,air:0,y:.6,x:0,sp:.17,lx:0,rx:0,wing:0,tail:0,fly:!1,snap:0,lie:0,kind:"",i:n});function Ai(n,e){let t=n.v,i=n.i;t.kind=e,t.t=t.pt=0,t.pt=-1e-6,t.dead=0,t.clip=e==="firma"?cE[i]:e==="entra"?[Rd[i]+(i===5?.62:.5),hE]:e==="susto"?fE:e==="aplaude"?dE[i]:Gv[i][t.n++%2]}function Ml(n,e,t,i,s){let r=n.v;n.v=am(n.i),e!=="base"&&(Ai(n,e),e==="gesto"&&(n.v.clip=Gv[n.i][t%2]),n.v.t=n.v.pt=i-.6);for(let a=0;a<24;a++)fa(n,.8,.025,{still:!0});if(s)for(let a=0;a<24;a++)s(n),n.apply(.05,16),n.face(.05);n.v=r}var Sl=n=>!!n.v.clip;function fa(n,e,t,i){rn=n,Z=n.v,Fn=n.fc,rm=i.on||(()=>{}),Z.dt=t,Z.fly=!1,Z.air=0,Z.x=0,Z.y=.6,Z.sp=.17,Z.lx=Z.rx=0,Z.wing=0,Z.tail=Ht(e*2.4)*.25,Z.snap=0,Fn.px=Fn.py=0;let s=i.still?.8:e+n.i*1.37;lE[n.i](s);let r=!1,a=9;Z.clip?(Z.pt=Z.t,Z.t+=t,Z.t>=Z.clip[0]?(Z.clip=null,Z.kind="",Z.wait=1.6+bl()*3):(Z.snap=0,r=Z.kind!=="gesto",a=Z.kind==="gesto"?13:17,Z.clip[1](Z.t))):!i.still&&(Z.wait-=t)<0&&i.free&&Ai(n,"gesto");let l=i.gaze,o=l?l[0]:i.look||0,c=l?l[1]:0,u=1-Math.exp(-7*t),h=r?0:l?1:.8;if(Z.gx+=(o*h-Z.gx)*u,Z.gy+=(c*h-Z.gy)*u,cs(Z.gx)+cs(Z.gy)>.01){let x=n.tgt,M=r?1:1-Ad(1,cs(Z.gx)+cs(Z.gy))*.7;x[7]=x[7]*M+Z.gx*.75,x[6]-=Z.gy*.35,Fn.px=Su(Fn.px*M+Z.gx*1.3,-1,1),Fn.py=Su(Fn.py+Z.gy,-1,1)}let f=n.tgt,p=n.b,g=!Z.fly;n.set(5,Z.lx-(g?f[0]:0),0,-Z.sp-(g?f[2]+Z.x*1.7:0)),n.set(6,Z.rx-(g?f[0]:0),0,Z.sp-(g?f[2]+Z.x*1.7:0));let d=1-Math.exp(-(Z.fly?26:a+4)*t);n.hy+=(Z.y-n.hy)*d,p[0].position.y=n.hy,p[0].position.x+=(Z.x-p[0].position.x)*d;let v=g?Su((n.hy-.1)/.5,.3,1.08)/sm(.8,Hv(Z.sp)):1;if(p[5].scale.y+=(v-p[5].scale.y)*d,p[6].scale.y=p[5].scale.y,p[7].scale.x+=(1+Z.wing-p[7].scale.x)*d,p[16].rotation.set(0,Z.tail,Z.tail*.6),Z.snap){let x=1-Math.exp(-Z.snap*t);n.cur[7]+=(f[7]-n.cur[7])*x,n.cur[8]+=(f[8]-n.cur[8])*x}return n.apply(t,a),n.face(t),Z.air}var lo=U,Lr=n=>new rt(n),{sin:Pr,cos:oo,tan:pE,abs:SC,min:Cd,max:El,exp:wl,random:an}=Math,da=(n,e,t)=>El(e,Cd(t,n)),Vv=["#ff4b97",Fe,"#17a34f","#25b6f2","#ff7417",Xe,At],Tl=-.52;function Id(n,e=3){let t=new Ot,i="#ffffff",s="#ff0000",r="#00ff00",a="#0000ff",l="#ffff00",o="#00ffff";t.add(Ge(.93,.95,.05,44),i,{p:[0,-.025,0]}).add(Ge(1,1,.17,44),a,{p:[0,-.12,0]}).add(Ge(.94,.98,.26,44),s,{p:[0,-.32,0]}).add(Ge(1.04,1.07,.08,44),l,{p:[0,-.48,0]}).add(Ge(.92,.92,6.5,32),s,{p:[0,-3.75,0]});for(let h=0;h<24;h++){let f=(h+.5)/24*Math.PI*2;t.add(we(.052,8,6),o,{p:[Pr(f)*1,-.12,oo(f)*1]})}let c=t.build(),u=wi(.028);return Array.from({length:e},()=>{let h={pA:{value:Lr("#f0249a")},pB:{value:Lr("#ff8bcd")},pC:{value:Lr("#a80f6c")},uLit:{value:1},uHit:{value:9},uPie:{value:new lo(0,0,1)}},f=Gn({key:"ped",shade:[.5,.34,.62]},g=>{Object.assign(g.uniforms,h),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform vec3 pA, pB, pC, uPie; uniform float uLit, uHit;`).replace("#include <color_fragment>",`
        vec3 m = vColor.rgb, pc; float ang = atan(vQ.x, vQ.z), rr = length(vQ.xz) / 0.93, on = mix(0.34, 1.0, uLit);
        if (m.r > 0.9 && m.b > 0.9) {
          float px = fwidth(rr) * 1.2, sol = 0.6 + 0.17 * abs(fract(ang * 2.5465) - 0.5) * 2.0;
          pc = mix(pA, pB, 0.5 + 0.5 * smoothstep(-0.08, 0.08, sin(ang * 16.0))); pc = mix(pB, pc, smoothstep(sol - px, sol + px, rr)); pc = mix(pA, pc, smoothstep(0.4 - px, 0.4 + px, rr)); pc = mix(pC, pc, smoothstep(0.0, px, abs(rr - 0.9) - 0.025)); pc = mix(pC, pc, smoothstep(0.0, px, abs(rr - sol) - 0.018));
          pc *= mix(0.72, 1.12, smoothstep(1.0, 0.2, rr)) * on;
          float w = uHit * 2.4; totalEmissiveRadiance += vec3(1.0, 0.93, 0.62) * smoothstep(0.13, 0.05, abs(rr - w)) * smoothstep(1.2, 0.2, w);      // onda del golpe
          vec2 q = (vQ.xz - uPie.xy) / vec2(0.5, 0.36); pc *= 1.0 - 0.62 * uPie.z * smoothstep(1.15, 0.35, length(q));                                 // sombra de contacto
        } else if (m.g > 0.9 && m.b > 0.9) { float n = floor((ang / 6.2832 + 0.5) * 24.0), b = step(mod(n - floor(uTime * 7.0), 4.0), 0.5); b = max(b, step(uHit, 0.5) * step(0.5, fract(uHit * 9.0))) * uLit; pc = mix(vec3(0.24, 0.13, 0.05), vec3(1.0, 0.72, 0.2), 0.3 + 0.7 * uLit); totalEmissiveRadiance += vec3(0.8, 0.62, 0.3) * b; }
        else if (m.r > 0.9 && m.g > 0.9) pc = vec3(1.0, 0.54, 0.006) * mix(0.55, 1.0, uLit);
        else if (m.b > 0.9) pc = pC * on; else pc = mix(pA, pC, 0.8 * step(0.5, fract(ang * 3.8197))) * mix(0.8, 1.0, smoothstep(-0.8, -0.2, vQ.y)) * on;
        diffuseColor.rgb = pc;`)}),p=new Je(c,f);return p.receiveShadow=!0,p.add(new Je(c,u)),p.visible=!1,p.u=h,n.add(p),p})}var Tu=(n,e,t=1)=>{let i=_t[e],s=n.u;s.pA.value.set(i.main),s.pB.value.set(i.soft),s.pC.value.set(i.deep),s.uLit.value=t};function mE(n){let e=new Mn;e.visible=!1,n.add(e);let t={uP:{value:[0,1,2].map(()=>new lo)},uPc:{value:[0,1,2].map(()=>Lr("#000"))},uTemblor:{value:9}},i=Gn({key:"foro-lona",shade:[.42,.3,.6]},H=>{Object.assign(H.uniforms,t),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform vec3 uP[3], uPc[3];`).replace("#include <color_fragment>",`
      vec3 pc = diffuseColor.rgb * vColor.rgb; if (vColor.r > 0.9 && vColor.b > 0.9) {
        float r = length(vQ.xz), e = fwidth(r); pc = mix(vec3(0.34, 0.035, 0.15), vec3(0.23, 0.02, 0.13), step(0.5, fract(atan(vQ.x, vQ.z) * 3.8197))); pc = mix(vec3(0.95, 0.5, 0.08), pc, smoothstep(0.0, e, abs(r - 4.6) - 0.09)); pc = mix(vec3(0.95, 0.5, 0.08), pc, smoothstep(0.0, e, abs(r - 4.25) - 0.03));
        for (int i = 0; i < 3; i++) { float d = distance(vQ.xz, uP[i].xy) / uP[i].z; pc += uPc[i] * (0.5 * smoothstep(1.95, 1.8, d) + 0.35 * smoothstep(2.9, 1.2, d)); pc *= mix(0.3, 1.0, smoothstep(0.98, 1.4, d)); }
      } diffuseColor.rgb = pc;`)}),s=new Ot;s.add(Ve(13,.5,22),"#ffffff",{p:[0,Tl-.25,6.9]}).add(Ve(13.3,.16,22.3),At,{p:[0,Tl-.34,6.9]}).add(Ve(13.1,1.6,22.1),"#3a0b33",{p:[0,Tl-1.25,6.9]}).add(Ve(44,.2,13),"#26061f",{p:[0,-.02,-11.6],r:[.288,0,0]});let r=new Je(s.build(),i);r.receiveShadow=!0,e.add(r);let a=new Ot,l=[At,Xe,Fe],o=-3.7,c=6;for(let H=0;H<3;H++){let q=Tl+.55+H*.56,J=new Xn(.06,.06,c*2,7,26,!0);J.rotateZ(Math.PI/2),a.add(J,l[H],{p:[0,q,o]});for(let ce of[-1,1]){let ue=new Xn(.06,.06,8,7,1,!0);ue.rotateX(Math.PI/2),a.add(ue,l[H],{p:[ce*c,q,o+4]}).add(Ve(.36,.28,.36),l[H],{p:[ce*(c-.16),q,o+.16]})}}for(let H of[-1,1])a.add(Ge(.17,.22,2.3,12),ro,{p:[H*c,Tl+1.1,o]}).add(we(.27,14,10),Fe,{p:[H*c,Tl+2.35,o]});let u=H=>{H.uniforms.uTemblor=t.uTemblor,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float uTemblor;`).replace("#include <begin_vertex>","vec3 transformed = position; { float m = 1.0 - pow(min(1.0, abs(position.x) / 5.8), 2.0); if (position.z < -3.5) transformed.y += m * (0.16 * exp(-uTemblor * 3.0) * sin(uTemblor * 34.0 - position.y * 2.0) - 0.07); }")},h=a.build(),f=Gn({key:"foro-cuerda"},u),p=wi(.026),g=p.onBeforeCompile;p.onBeforeCompile=H=>{g(H);let q=H.vertexShader;H.uniforms.uTemblor=t.uTemblor,H.vertexShader=q.replace("uniform float uW;","uniform float uW, uTemblor;").replace("vec3 transformed = position + normalize(normal) * uW;","vec3 transformed = position + normalize(normal) * uW; { float m = 1.0 - pow(min(1.0, abs(position.x) / 5.8), 2.0); if (position.z < -3.5) transformed.y += m * (0.16 * exp(-uTemblor * 3.0) * sin(uTemblor * 34.0 - position.y * 2.0) - 0.07); }")},p.customProgramCacheKey=()=>"ink-cuerda";let d=new Je(h,f);d.add(new Je(h,p)),e.add(d);let v=new Ot;v.add(new Xn(.34,.52,1.15,7,1,!0),"#ff0000",{p:[0,.55,0]}).add(we(.36,8,6),"#00ff00",{p:[0,1.42,0]});for(let H of[-1,1])v.add(new Xn(.1,.13,.9,5,1,!0),"#0000ff",{p:[H*.5,1.4,0],r:[0,0,-H*.25]});let x=v.build(),M=new Qs;for(let H of["position","normal","color"])M.setAttribute(H,x.attributes[H]);let S=[];for(let H=0;H<7;H++)for(let q=-17;q<=17;q+=1.12)S.push([q+H%2*.56+(an()-.5)*.4,-1.75+H*.46,-6.2-H*1.55+(an()-.5)*.4]);S.sort((H,q)=>q[2]-H[2]);let y=new Float32Array(S.length*3),w=new Float32Array(S.length*4);S.forEach((H,q)=>{y.set(H,q*3);for(let J=0;J<4;J++)w[q*4+J]=an()}),M.setAttribute("aOff",new li(y,3)),M.setAttribute("aR",new li(w,4)),M.instanceCount=S.length;let _={uTime:tt.uTime,uDot:tt.uDot,uEmo:{value:.2},uOla:{value:new lo(0,9,0)},uTinte:{value:Lr(Fe)}},m=new Je(M,new sn({uniforms:_,vertexColors:!0,vertexShader:`attribute vec3 aOff; attribute vec4 aR; uniform float uTime, uEmo; uniform vec3 uOla; varying vec3 vN, vA; varying float vZ, vT;
      void main(){ float j = abs(sin(uTime * (2.6 + aR.x * 2.0) + aR.y * 40.0)) * (0.08 + uEmo * (0.4 + aR.z * 0.8)), d = abs(aOff.x - uOla.x) - uOla.y * 14.0; j += exp(-d * d * 0.16) * uOla.z * exp(-uOla.y * 1.3) * 1.3; vec3 p = position; float br = clamp(j * 1.6 + (aR.w - 0.55) * 1.6, 0.0, 1.0); if (color.b > 0.5) { p.y = mix(0.62, p.y, br); p.x += sin(uTime * 5.0 + aR.y * 30.0) * 0.12 * br; }
        p *= 0.95 + aR.z * 0.25; p += aOff; p.y += j; vN = normal; vA = color; vZ = (-aOff.z - 6.2) / 9.3; vT = aR.w; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uDot, uEmo; uniform vec3 uTinte; varying vec3 vN, vA; varying float vZ, vT;
      void main(){ vec3 c = mix(vec3(0.05, 0.006, 0.05), vec3(0.24, 0.02, 0.1), vZ); c *= 0.85 + 0.5 * vT; float r = smoothstep(0.35, 1.0, vN.y) * 0.8 + 0.35 * smoothstep(0.55, 1.0, abs(vN.x)); vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot; float k = smoothstep(0.0, 0.12, r * 0.95 - length(fract(hp) - 0.5)); c = mix(c, mix(vec3(1.0, 0.32, 0.03), uTinte, 0.35), k * (0.38 + 0.5 * vZ)); gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));m.frustumCulled=!1,m.renderOrder=1,e.add(m);let b=[],P=[],R=[],A=["#ff4b97",Fe,"#25b6f2","#17a34f","#ff7417","#8b35d9"].map(Lr),C=0;for(let[H,q,J,ce,ue]of[[-6.4,6.4,4.75,.95,-4.2],[-7.6,7.6,5.7,1.3,-6]])for(let Te=0;Te<17;Te++){let K=qt=>[H+(q-H)*qt,J-ce*4*qt*(1-qt)],[pe,Me]=K((Te+.06)/17),[Oe,xe]=K((Te+.94)/17),Qe=Oe-pe;for(let[qt,De,vt,Pt]of[[pe,Me,0,0],[Oe,xe,1,0],[pe,Me-Qe*.86,0,1],[Oe,xe-Qe*.86,1,1]]){b.push(qt,De,ue),P.push(vt,Pt,Te+ue);let ne=A[(Te+(ue<-5?3:0))%6];R.push(ne.r,ne.g,ne.b)}C+=4}let L=new Sn,F=[];for(let H=0;H<C;H+=4)F.push(H,H+2,H+1,H+1,H+2,H+3);L.setIndex(F),L.setAttribute("position",new Et(b,3)),L.setAttribute("aU",new Et(P,3)),L.setAttribute("color",new Et(R,3));let B=new Je(L,new sn({side:Un,vertexColors:!0,uniforms:{uTime:tt.uTime},vertexShader:"attribute vec3 aU; uniform float uTime; varying vec2 v; varying vec3 vC; void main(){ v = aU.xy; vC = color; vec3 p = position; float s = sin(uTime * 1.7 + aU.z * 0.7) * aU.y; p.z += s * 0.28; p.y += s * s * 0.05; p.x += s * 0.05; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",fragmentShader:`varying vec2 v; varying vec3 vC; void main(){ vec2 q = v * 2.0 - 1.0; if (v.y > 0.86 + 0.13 * abs(sin(v.x * 15.708))) discard; float r = length(q * vec2(1.0, 1.1)), a = atan(q.y, q.x), h = 0.0; h = step(r, 0.36 + 0.13 * cos(a * 8.0)) * step(0.15, r); h = max(h, step(length(vec2(abs(abs(q.x) - 0.72), abs(abs(q.y + 0.04) - 0.66))), 0.13)); if (h > 0.5) discard; gl_FragColor = vec4(vC * (v.y < 0.05 ? 0.35 : 0.62), 1.0);
      #include <colorspace_fragment>
    }`}));B.frustumCulled=!1,B.renderOrder=1,e.add(B);let X=new Xn(1,1,1,40,1,!0);X.translate(0,.5,0);let k=[0,1,2].map(()=>{let H={uA:{value:new lo},uB:{value:new lo},uR:{value:1},uK:{value:0},col:{value:Lr(Fe)},uTime:tt.uTime},q=new Je(X,new sn({side:Hn,transparent:!0,depthWrite:!1,blending:Ja,uniforms:H,vertexShader:"uniform vec3 uA, uB; uniform float uR; varying float vH, vS; void main(){ vec3 c = mix(uA, uB, position.y), n = vec3(position.x, 0.0, position.z); vec3 w = c + n * mix(uR, 0.16, position.y); vH = position.y; vec4 q = viewMatrix * vec4(w, 1.0); vS = abs(dot(normalize(mat3(viewMatrix) * n), normalize(q.xyz))); gl_Position = projectionMatrix * q; }",fragmentShader:`uniform vec3 col; uniform float uK; varying float vH, vS; void main(){ float a = smoothstep(0.02, 0.5, vS) * mix(0.55, 0.3, vH) * uK; gl_FragColor = vec4(col * a, 1.0);
#include <colorspace_fragment>
}`}));return q.frustumCulled=!1,q.renderOrder=3,e.add(q),q.u=H,q});return{G:e,un:t,cu:_,rays:k,lona:r,ropes:d}}function Wv(n,e,t){let i=mE(n),{F:s,fx:r}=t,a={C:new lo,L:new lo,fov:34,p:0,d:8,t:.3,a:1},l=[0,1,2].map(w=>({i:w,c:-1,on:!1,nx:0,sx:0,w:0,x:0,z:0,y:0,v:0,lit:0,late:0,hit:9,up:0})),o={on:!1,star:0,t:0,rs:1,zs:.4,zb:-.95,mouse:[0,0],mt:9,wait:0,push:0,cam:a,sl:l,set:i},c=()=>tt.uTime.value,u=[0,0],h=Lr("#fff"),f=Lr("#ffe2a0"),p=w=>l.find(_=>_.c===w.i),g=w=>{let _=w.group.position;r.word(8+w.i,_.x+1.06*(_.x>a.C.x+.4?-1:1),1.12,_.z+.7,.8,1.2)},d=(w,_)=>{for(let m of l)m.c>=0&&m.c!==w.i&&s[m.c].v.kind!=="firma"&&s[m.c].v.kind!=="entra"&&_(s[m.c],m)};function v(w,_,m){let b=p(_);if(!b)return;let P=_.group.position,R=_t[_.i],A=P.x,C=P.z,L=b.loud,F=(...B)=>{L&&t.S(...B)};if(w==="cae"||w==="paso"){b.v-=m*3.9,b.hit=0,_.poke(-3.4*m);let B=w==="cae"?16:8;for(let X=0;X<B;X++){let k=X/B*6.283,H=o.rs*.75;r.p(A+oo(k)*H,.06,C+Pr(k)*H,oo(k)*3.2*m,.5+an(),Pr(k)*3.2*m,Xe,.4+an()*.2,.3+an()*.2,lt.PUFF)}F(w==="cae"?"slam":"land",7*m),w==="cae"&&(i.un.uTemblor.value=0,x(A,m),L&&t.boom(.34*m),d(_,(X,k)=>{k.v-=m*.9,X.poke(-1.6*m),m>.7&&Ai(X,"susto")})),b.entra&&(b.entra=!1,_.i!==5&&r.burst(30,A,1.2,C-.3,4.2,8,Vv,2,.17,lt.CONF),o.push=1)}else if(w==="grito")g(_),b.hit=0,L&&t.S("roar",.5),o.push=1;else if(w==="rugido"){x(A,1.3),b.hit=0,L&&(t.S("roar",1),t.boom(.45));for(let B=0;B<14;B++){let X=B/14*6.283;r.p(A+oo(X)*.35,1.35+Pr(X)*.35,C+.7,oo(X)*4.4,Pr(X)*4.4,2.5,B%2?Fe:Xe,.4,.26,lt.STAR)}d(_,B=>Ai(B,"susto"))}else if(w==="fuerza")x(A,1.1),b.v-=1.6,b.hit=0,F("slam"),L&&t.boom(.3),r.burst(18,A,1.1,C,5,4.5,[Fe,R.soft,"#e3264a"],.7,.3,lt.STAR);else if(w==="zarpa")for(let B=0;B<3;B++)r.p(A-m*.35+B*.24,1.35-B*.05,C+.75,m*2.4,-2.4,.4,Xe,.24,.32,lt.STAR);else if(w==="burbujas")for(let B=0;B<16;B++)r.p(A+(an()-.5)*1.7,.4+an()*1.4,C+(an()-.5),(an()-.5)*1.4,2+an()*2.2,.4,["#a5e8fd",R.soft,Xe][B%3],1+an()*.5,.14+an()*.2,lt.PUFF);else if(w==="plumas")r.burst(12,A,1.2,C,3.6,2.6,[R.main,R.soft,R.deep],1.8,.3,lt.CONF);else if(w==="petalos")r.burst(m,A,1.7,C,3.4,3.6,["#ff7417",Fe,"#ff4b97"],1.7,.24,lt.CONF);else if(w==="beso")for(let B=0;B<5;B++)r.p(A+.1,1.45,C+.7,.5+(an()-.5)*.6,.5+B*.2,2.6+B*.3,B%2?"#ff4b97":At,.8+B*.06,.3,lt.STAR);else w==="taran"&&r.burst(26,A,1.6,C-.3,3.8,7,Vv,2,.17,lt.CONF)}function x(w,_){i.cu.uOla.value.set(w,0,_),o.emo=Cd(1,(o.emo||.2)+_*.5)}o.cast=(w,_)=>{let m=-1;w.forEach((b,P)=>{let R=l[P];if(R.c===b.c&&R.on===b.on)return;let A=b.on&&!_;if(R.c=b.c,R.on=b.on,R.loud=A,_&&(R.lit=0),A){if(m=P,R.lit=1,!t.CALM){Ai(s[b.c],"entra"),R.entra=!0,R.late=0;for(let C=0;C<12;C++)r.p(R.x+(an()-.5)*.9,.3+an()*1.7,R.z+(an()-.5)*.6,(an()-.5)*2,.8,(an()-.5)*2,_t[b.c].soft,.42,.55,lt.PUFF)}}else s[b.c].v.clip=null,s[b.c].v.kind="";Tu(e[P],b.c,R.lit)}),m>=0?(S(m),o.t=-.2,o.next="firma"):(_||!M(o.star))&&(S(M(o.star)?o.star:El(0,l.findIndex((b,P)=>M(P)))),o.t=0,o.next=null)};let M=w=>l[w].c>=0&&(l[w].on||!l.some(_=>_.on));function S(w){o.star=w,t.onStar(l[w].c,l[w].on,w)}o.show=(w,_)=>{let m=l[w];m.c<0||s[m.c].v.kind==="entra"||(m.loud=!0,o.star!==w&&S(w),o.t=0,o.next=null,_==="fest"?(m.fest=2.1,s[m.c].v.clip=null,s[m.c].v.kind=""):s[m.c].v.kind!=="firma"&&(m.fest=0,t.CALM||Ai(s[m.c],"firma")))},o.hey=w=>{let _=l[w];_.on&&!t.CALM&&!Sl(s[_.c])&&!_.fest&&Ai(s[_.c],"gesto")},o.look=(w,_)=>{o.mouse[0]=w,o.mouse[1]=_,o.mt=0},o.fit=(w,_,m,b)=>{let P=w[1],R=P.width,A=El(60,Cd(P.height*.985,R*(b?2.75:2.14)));a.p=.012,a.t=pE(a.fov*Math.PI/360),a.a=_/m;let C=a.d=2.6*m/(2*a.t*A),L=1-2*P.bottom/m,F=(P.left+R/2)/_*2-1,B=Pr(a.p),X=oo(a.p);a.C.set(-F*a.t*a.a*C,C*B-L*a.t*C*X,C*X+L*a.t*C*B),a.L.set(a.C.x,a.C.y-C*B,a.C.z-C*X),o.zb=b?-2.3:-1,o.zs=.35;let k=A/2.6,H=P.left+R/2,q=1.02*k,J=b?1.05:1.2;w.forEach((ue,Te)=>{let K=H+(ue.left+ue.width/2-H)*J,pe=C/(C-o.zb);l[Te].nx=da(K,q*pe*.8,_-q*pe*.8)/_*2-1,l[Te].sx=da(H+(K-H)*(b?.72:.88),q,_-q)/_*2-1});let ce=(l[1].nx-l[0].nx)/2*_/k*(C-o.zb)/C;o.rs=da(ce*.49,.5,.96),i.un.uP.value.forEach(ue=>ue.z=o.rs)};let y=(w,_)=>{let m=w.nx+(w.sx-w.nx)*w.w;return a.C.x+m*a.t*a.a*(a.C.y*Pr(a.p)+(a.C.z-_)*oo(a.p))};return o.update=(w,_,m)=>{let b=l[o.star],P=t.CALM;o.t+=_,o.mt+=_,o.push=El(0,o.push-_*.8),i.un.uTemblor.value+=_;let R=i.cu.uOla.value;if(R.y+=_,o.emo=(o.emo??.25)+((P?0:.22)-(o.emo??.25))*(1-wl(-.9*_)),i.cu.uEmo.value+=(o.emo-i.cu.uEmo.value)*(1-wl(-7*_)),b.c>=0&&!P){let C=s[b.c];if(o.next===void 0&&(o.next=null),o.next==="firma"&&!Sl(C)&&o.t>.05&&!b.fest)Ai(C,"firma"),o.next="otro",o.t=0,o.clapped=!1;else if(o.next===null&&o.t>(b.on?1.4:.9)&&!Sl(C)&&!b.fest)o.next="firma";else if(o.next==="otro"&&(!o.clapped&&o.t>(C.v.clip?C.v.clip[0]*.55:2)&&(o.clapped=!0,d(C,L=>{(!Sl(L)||L.v.kind==="gesto")&&Ai(L,"aplaude")})),!Sl(C)&&o.t>(b.on?6.6:4.8))){let L=o.star;do L=(L+1)%3;while(!M(L));L!==o.star?(l[L].loud=!1,S(L)):b.loud=!1,o.next=null,o.t=L===o.star&&l.filter(F=>F.on).length===1?-3:0}}s.forEach(C=>C.group.visible=!1);let A=1-wl(-(P?60:5.5)*_);for(let C of l){if(C.c<0){e[C.i].visible=!1;continue}let L=s[C.c],F=L.group,B=e[C.i],X=C.i===o.star,k=B.u;C.w+=((X?1:0)-C.w)*A;let H=X?1:C.on?.5:.1;C.lit+=(H-C.lit)*(1-wl(-6*_)),C.hit+=_,C.z=o.zb+(o.zs-o.zb)*C.w,C.x=y(C,C.z);let q=Cd(_,.033);C.v+=(-C.y*210-C.v*11)*q,C.y=da(C.y+C.v*q,-.3,.2);let J=C.y+(X?.03:0)+m*.45;B.visible=!0,B.position.set(C.x,J,C.z),B.scale.set(o.rs,1,o.rs),k.uLit.value=C.lit,k.uHit.value=C.hit;let ce=b.x-C.x,ue=X?0:da(ce*.55,-.8,.8),Te=null;if(o.mt<2.6&&L.v.kind!=="firma"){let Me=(C.x-a.C.x)/(a.t*a.a*(a.C.z-C.z)),Oe=(1.5-a.C.y)/(a.t*(a.C.z-C.z));u[0]=da((o.mouse[0]-Me)*1.1,-.9,.9),u[1]=da((o.mouse[1]-Oe)*.8,-.8,.8),Te=u}F.visible=!0,F.scale.setScalar(1);let K=(1-C.i)*(X?.1:.26);L.yaw+=(K-L.yaw)*(1-wl(-7*_)),F.rotation.y=L.yaw,F.position.set(C.x,J,C.z),C.fest>0?(C.fest=El(0,C.fest-_),L.idle(w,_,"win"),!C.fest&&o.next===null&&(o.t=-1)):F.position.y+=fa(L,w,_,{still:P,gaze:Te,look:ue,on:v,free:!X||o.next==="otro"}),L.ghost(C.on?El(0,.16*(1-C.w)):.84*(1-C.lit)**1.2),L.u.uGC.value.set("#2a0a2c"),L.u.uBC.value.set(_t[C.c].main).multiplyScalar(.25+.6*C.lit),L.u.uRim.value.copy(f).multiplyScalar(.42+.5*C.lit),k.uPie.value.set(L.b[0].position.x/o.rs,0,da(1-L.v.air*1.1,.12,1)),i.un.uP.value[C.i].set(C.x,C.z,o.rs),h.set(_t[C.c].main),i.un.uPc.value[C.i].copy(h).lerp(f,.35).multiplyScalar(.06+.62*C.lit*C.lit);let pe=i.rays[C.i].u;pe.uA.value.set(C.x,J-.02,C.z),pe.uB.value.set(C.x*.55+Pr(w*.6+C.i*2)*(P?0:.35),6.4,C.z-2.4),pe.uR.value=o.rs*1.04,pe.uK.value=(C.on||X?.1:.03)+.58*C.w*(.94+.06*Pr(w*23)),pe.col.value.copy(h).lerp(f,.55),X&&i.cu.uTinte.value.lerp(h,1-wl(-3*_))}if(!P){let C=a.a*5;an()<_*5&&r.p((an()-.5)*C*1.6,4.6,-4+an()*6,0,-.9,0,["#ff4b97",Fe,"#25b6f2",Xe][an()*4|0],3.6,.13+an()*.09,lt.CONF),an()<_*(3+o.emo*34)&&r.p((an()-.5)*C*2.6,.2+an()*2.4,-6.5-an()*7,0,0,0,"#fffbe8",.2,.5+an()*.5,lt.STAR)}},o.stage=w=>{o.on!==w&&(o.on=w,i.G.visible=w,s.forEach(_=>{_.v.clip=null,_.v.kind="",_.v.gx=_.v.gy=0}),l.forEach(_=>{_.fest=0,_.entra=!1}),w||e.forEach(_=>{_.scale.set(1,1,1),_.u.uHit.value=9,_.u.uPie.value.set(0,0,.8)}))},o.CAIDA=Rd,o.now=c,o}var Pd=U,um=n=>new rt(n),{sin:Ld,cos:Nd,tan:gE,max:hm,min:fm,PI:ys}=Math,si=-.5,uo=-3.4,om="#f3d9a4";function xE(){let n=document.createElement("canvas"),e=n.width=512,t=n.height=736,i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,t);[["#e9b949",0],["#e08a4a",.5],["#c9566c",1]].forEach(([l,o])=>s.addColorStop(o,l)),i.fillStyle=s,i.fillRect(0,0,e,t),i.textAlign="center",i.textBaseline="alphabetic";let r=(l,o,c,u="#2a1230",h=460)=>{i.font=`400 ${c}px "League Gothic"`,i.fillStyle=u;let f=i.measureText(l).width;i.save(),i.translate(e/2,o),i.scale(fm(1.6,h/f),1),i.fillText(l,0,0),i.restore()};r("LUCHA LIBRE",120,118),i.fillStyle="#2a1230",i.fillRect(26,142,460,7),r("TRES",340,196),i.fillRect(0,366,e,178),r("CA\xCDDAS",522,158,"#f0c768"),r("SIN L\xCDMITE DE TIEMPO",606,58),r("DOMINGO 7 DE LA NOCHE",692,62);let a=new _i(n);return a.colorSpace=ln,a.anisotropy=4,a}var lm="#d8cdb4";function cm(n,e,t,i,s=1,r=0){let a=new Ot;a.add(we(.3,20,14),e,{p:[0,.38,0],s:[.94,1.16,.98]}).add(Ge(.12,.17,.2,14),e,{p:[0,.06,0]});for(let l of[-1,1])a.add(we(.115,14,10),t,{p:[l*.115,.44,.222],s:[.92,1.12,.5],r:[0,l*.42,-l*.35]}).add(we(.062,10,8),gt,{p:[l*.12,.44,.262],s:[.95,.72,.5],r:[0,l*.42,-l*.3]});a.add(we(.105,14,8),t,{p:[0,.2,.232],s:[1.15,.62,.5]}).add(we(.05,10,6),gt,{p:[0,.2,.27],s:[1.25,.42,.5]}).add(we(.07,10,8),t,{p:[0,.65,.12],s:[.7,1.5,.8],r:[-.5,0,0]}),n.put(a.build(),{p:i,r:[0,r,0],s})}function vE(n,e,t,i){let s=new jn(n,e,t*4,5),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a)/n+.5,o=hm(0,.5-r.getY(a)/e),c=.3+.7*o**.7;r.setXYZ(a,r.getX(a)*c,r.getY(a)-.12*o*Nd(l*ys*2),i*Ld(l*t*ys*2)*(.3+o))}return s.computeVertexNormals(),s}function yE(){let n=new Ot,e="#17647a",t="#0f4d62",i="#0a3547",s=uo,r=-2.75,a=.8,l=2.2,o=si+.1,c=s+.62;n.add(Ve(a*4+.1,l+.12,.58),t,{p:[r,o+l/2,s+.3]}).add(Ve(a*4+.16,.1,.66),e,{p:[r,o+l+.05,s+.32]}).add(Ve(a*4,.12,.5),i,{p:[r,si+.05,s+.3]});for(let x=0;x<4;x++){let M=r+(x-1.5)*a,S=o+l/2;if(x===2){n.add(Ve(a-.1,l-.14,.02),i,{p:[M,S,c-.02]}).add(Ve(.05,l-.14,a-.1),e,{p:[M-a/2+.06,S,c+a/2-.05]});continue}n.add(Ve(a-.08,l-.12,.06),e,{p:[M,S,c]});for(let y=0;y<4;y++)n.add(Ve(.46,.035,.03),i,{p:[M,o+l-.42-y*.11,c+.03]});n.add(Ve(.06,.3,.06),"#8fb3b1",{p:[M+.3,S-.05,c+.05]})}n.add(vE(.64,1.6,3,.06),"#a42a5e",{p:[-2.35,.76,c+.12]}).add(Ge(.05,.05,.2,8),"#d2a241",{p:[-2.35,1.54,c+.12],r:[ys/2,0,0]}),cm(n,"#b98a2c","#7c2438",[-1.62,o+l+.1,s+.34],.86,.2),cm(n,"#8d2f45",lm,[-2.35,o+l+.1,s+.34],.86,.26),cm(n,"#c9c0a8","#1f5f86",[-3.08,o+l+.1,s+.34],.86,.32),n.add(Ve(2.7,.11,.5),"#8a5b3c",{p:[-2.75,si+.62,-1.75]});for(let x of[-1,1])n.add(Ve(.1,.58,.42),i,{p:[-2.75+x*1.05,si+.29,-1.75]});n.add(Ve(.5,.05,.56),lm,{p:[-1.85,si+.7,-1.75]}).add(Ve(.5,.4,.04),lm,{p:[-1.85,si+.5,-1.47]}).add(Ve(.5,.07,.045),"#a42a5e",{p:[-1.85,si+.4,-1.466]});for(let x of[0,1])n.add(Ge(.13,.14,.42,12),"#b98a2c",{p:[-3+x*.34,si+.21,-1.42]}).add(we(.15,12,8),"#b98a2c",{p:[-3+x*.34,si+.08,-1.32],s:[.95,.6,1.4]});let u=1.52,h=-2.72,f="#c9962f",p="#8a5f1c",g=si+.92;n.add(Ve(1.36,.8,.66),"#5d3a35",{p:[u,si+.46,h]}).add(Ve(1.5,.1,.78),"#8a5b3c",{p:[u,si+.88,h]}).add(Ve(1.44,.1,.74),i,{p:[u,si+.05,h]});for(let x of[-1,1])n.add(Ve(.56,.52,.03),"#7a4c3c",{p:[u+x*.32,si+.46,h+.34]}).add(we(.035,8,6),f,{p:[u+x*.09,si+.48,h+.37]});n.add(so([[0,0],[.17,0],[.17,.07],[.06,.1],[.045,.24],[.16,.34],[.21,.52],[.22,.62],[0,.6]],20),f,{p:[u-.42,g,h]});for(let x of[-1,1])n.add(new Xa(.1,.022,6,14),f,{p:[u-.42+x*.22,g+.46,h]});n.add(Ve(.86,.2,.04),"#7c2438",{p:[u+.22,g+.24,h+.12],r:[-.3,0,0]}).add(Ge(.21,.21,.05,28),f,{p:[u+.22,g+.25,h+.15],r:[ys/2-.3,0,0]}).add(Ge(.13,.13,.06,6),p,{p:[u+.22,g+.252,h+.155],r:[ys/2-.3,0,0]});for(let x of[-1,1])n.add(Ve(.14,.17,.05),f,{p:[u+.22+x*.31,g+.24,h+.14],r:[-.3,0,0]});let d=4.15;n.add(Ve(2.3,2,.1),"#7d3a4a",{p:[d,1.75,s+.08]}).add(Ve(1.86,1.56,.03),"#3d8f9c",{p:[d,1.75,s+.14]}).add(Ve(.22,1.5,.01),"#7fc0c2",{p:[d-.35,1.75,s+.162],r:[0,0,-.42]}).add(Ve(.09,1.5,.01),"#7fc0c2",{p:[d-.02,1.75,s+.162],r:[0,0,-.42]});for(let x of[-1,1])for(let M=0;M<3;M++)n.add(we(.085,12,8),"#ffff00",{p:[d+x*1.04,1.15+M*.6,s+.18]});return n.add(Ve(2.6,.12,.8),"#8a5b3c",{p:[d,si+1.05,s+.42]}).add(Ve(2.4,.95,.6),"#5d3a35",{p:[d,si+.5,s+.34]}),n.build()}var co=200,Eu=250;function _E(){let n=document.createElement("canvas");n.width=co*3,n.height=Eu*2;let e=n.getContext("2d"),t=new _i(n);t.colorSpace=ln,t.anisotropy=4;let i=document.createElement("canvas");i.width=i.height=132;let s=i.getContext("2d",{willReadFrequently:!0}),r=[16,38,54],a=[222,203,160];return{t,pon(l,o){s.globalCompositeOperation="source-over",s.fillStyle="#93a39a",s.fillRect(0,0,132,132),s.drawImage(o,0,0);let c=s.getImageData(0,0,132,132),u=c.data;for(let p=0;p<u.length;p+=4){let g=fm(1,hm(0,(u[p]*.35+u[p+1]*.5+u[p+2]*.15)/235));for(let d=0;d<3;d++)u[p+d]=r[d]+(a[d]-r[d])*g}s.putImageData(c,0,0);let h=l%3*co,f=(l/3|0)*Eu;e.fillStyle="#6b4432",e.fillRect(h,f,co,Eu),e.fillStyle="#d9c79a",e.fillRect(h+11,f+11,co-22,Eu-22),e.drawImage(i,h+22,f+22,co-44,co-44),e.fillStyle="#17263a",e.textAlign="center",e.textBaseline="alphabetic",e.font='400 40px "League Gothic"',e.fillText(_t[l].name,h+co/2,f+Eu-21),t.needsUpdate=!0}}}function Xv(n,e,t,i,s,r){let a=new jn(n,e),l=a.attributes.uv;for(let o=0;o<l.count;o++)l.setXY(o,l.getX(o)?s:t,l.getY(o)?r:i);return a}function bE(n){let e=uo+.67,t=new Je(xu([[-1.55,.72,-.05,0],[-3.15,.74,.04,2],[-3.95,.7,-.03,4]].map(([r,a,l,o])=>{let[c,u]=qv(o),h=Xv(.54,.675,c,u,c+1/3,u+.5);return h.rotateZ(l),h.translate(r,a,e),h})),new zi({map:n,color:"#c3ccd0"})),i=t.geometry.attributes.uv,s=Array.from({length:4},(r,a)=>[a%2,a<2?1:0]);return t.mio=r=>{let[a,l]=qv(r);s.forEach(([o,c],u)=>i.setXY(u,a+o/3,l+c/2)),i.needsUpdate=!0},t}var qv=n=>[n%3/3,n<3?.5:0];function ME(){let n=document.createElement("canvas"),e=128;n.width=e*3,n.height=e;let t=n.getContext("2d");t.fillStyle="#fff";for(let u=0;u<3;u++){t.fillRect(u*e+3,0,e-6,e*.8);for(let h=0;h<5;h++)t.beginPath(),t.arc(u*e+15+h*24.5,e*.8,12.2,0,ys),t.fill()}t.globalCompositeOperation="destination-out";let i=(u,h,f)=>{t.beginPath(),t.arc(u,h,f,0,7),t.fill()},s=(u,h,f,p,g)=>{t.beginPath(),t.ellipse(u,h,f,p,g,0,7),t.fill()};for(let u=0;u<3;u++){for(let h=0;h<5;h++)i(u*e+15+h*24.5,e*.79,5);for(let h of[0,1])for(let f=0;f<5;f++)i(u*e+(h?e-14:14),18+f*17,3.6)}for(let u of[-1,1])s(64+u*15,42,11,8,u*.3);s(64,66,15,5,0),s(64,20,4,8,0);for(let u of[-1,1])s(64+u*34,52,4,12,0);for(let u=0;u<8;u++)s(192+Nd(u*ys/4)*21,48+Ld(u*ys/4)*21,11,5,u*ys/4);i(192,48,6),t.beginPath();for(let u=0;u<10;u++){let h=u*ys/5-ys/2,f=u&1?13:30;t.lineTo(320+Nd(h)*f,48+Ld(h)*f)}t.fill();let r=new _i(n);r.colorSpace=ln,r.anisotropy=4;let a=[],l=["#b5476b","#c79238","#2f8f8c","#a85436","#5c6fae"].map(um),o=0;for(let[u,h,f,p,g]of[[-4.6,.1,3.42,.2,uo+.3],[.1,4.8,3.42,.2,uo+.3]])for(let v=0;v<9;v++){let x=(v+.5)/9,M=Xv(.5,.5,v%3/3,0,(v%3+1)/3,1),S=M.attributes.position.count,y=l[o++%5],w=new Float32Array(S*3);for(let _=0;_<S;_++)y.toArray(w,_*3);M.setAttribute("color",new In(w,3)),M.rotateZ((x-.5)*p*.9),M.translate(u+(h-u)*x,f-p*4*x*(1-x)-.25,g),a.push(M)}let c=new zi({map:r,vertexColors:!0,alphaTest:.5,side:Un});return c.onBeforeCompile=u=>{u.uniforms.uTime=tt.uTime,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>","vec3 transformed = position; float bj = 1.0 - uv.y; transformed.z += bj * 0.09 * sin(uTime * 1.5 + position.x * 1.7); transformed.x += bj * 0.025 * sin(uTime * 1.1 + position.x);")},c.customProgramCacheKey=()=>"cam-picado",new Je(xu(a),c)}function Yv(n){let e=new Mn;e.visible=!1,n.add(e);let t={C:new Pd,L:new Pd,fov:30},i={uSol:{value:new Pd(0,1.4,2)},uLuz:{value:um(om)}},s=um(om),r=y=>{Object.assign(y.uniforms,i),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform vec3 uSol, uLuz;`)},a=Gn({key:"cam-muro",shade:[.6,.62,.74]},y=>{r(y),y.fragmentShader=y.fragmentShader.replace("#include <color_fragment>",`
      vec3 pc; if (vColor.r > 0.5) {
        float e = fwidth(vQ.y), b = smoothstep(-e, e, vQ.y - 1.02); pc = mix(vec3(0.006, 0.098, 0.15), vec3(0.012, 0.2, 0.235), b); 
        if (vQ.y < 0.86) pc *= 1.0 - 0.34 * smoothstep(fwidth(vQ.x) + 0.012, 0.012, abs(fract(vQ.x / 0.34) - 0.5) * 0.34);
        else if (vQ.y < 1.2) { vec2 t = (vec2(vQ.x, vQ.y - 0.86)) / 0.34, c = abs(fract(t) - 0.5); float w = fwidth(t.x), ro = c.x + c.y; pc = mix(vec3(0.17, 0.37, 0.4), vec3(0.018, 0.15, 0.24), smoothstep(-w, w, ro - 0.42)); pc = mix(vec3(0.5, 0.27, 0.06), pc, smoothstep(-w, w, length(c) - 0.13)); pc = mix(pc, vec3(0.3, 0.42, 0.4), smoothstep(w, -w, 0.5 - ro) * smoothstep(-w, w, ro - 0.72)); pc *= 1.0 - 0.45 * smoothstep(w, 0.0, 0.5 - max(c.x, c.y) - 0.012); }
        pc = mix(pc, vec3(0.05, 0.36, 0.37), smoothstep(e, 0.0, min(abs(vQ.y - 0.84), abs(vQ.y - 1.22)) - 0.028));
        float d = distance(vQ.xy, uSol.xy) / uSol.z, q = fwidth(d); vec2 hp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 1.6); float dt = length(fract(hp) - 0.5);
        pc *= mix(1.0, 0.74, smoothstep(1.2, 3.2, d)); pc = mix(pc, mix(pc, uLuz, 0.3), smoothstep(0.0, 0.1, (1.32 - d) * 1.9 - dt)); pc = mix(pc, uLuz, smoothstep(q, -q, d - 1.0));
      } else { vec2 g = vQ.xz / 0.92; float f = mod(floor(g.x) + floor(g.y), 2.0), r = length(vQ.xz); pc = mix(vec3(0.007, 0.062, 0.1), vec3(0.012, 0.09, 0.135), f); 
        vec2 a = abs(vQ.xz); if (a.x < 2.5 && vQ.z > -1.5 && vQ.z < 1.9) {
          float x = a.x + 0.05 * abs(fract(vQ.z * 3.0) - 0.5) * step(0.5, fract(a.x * 1.6)), w = fwidth(a.x); vec3 t = vec3(0.3, 0.03, 0.08);
          t = mix(t, vec3(0.42, 0.2, 0.03), smoothstep(w, -w, abs(x - 1.72) - 0.07)); t = mix(t, vec3(0.02, 0.2, 0.22), smoothstep(w, -w, abs(x - 1.93) - 0.1)); t = mix(t, vec3(0.5, 0.43, 0.3), smoothstep(w, -w, abs(x - 2.1) - 0.025)); t = mix(t, vec3(0.33, 0.09, 0.03), smoothstep(w, -w, abs(x - 2.24) - 0.07));
          if (a.x > 2.36) t = mix(pc, vec3(0.42, 0.36, 0.25), smoothstep(-0.1, 0.1, abs(fract(vQ.z * 13.0) - 0.5) - 0.2)); pc = t * 0.5; }
        pc += uLuz * 0.05 * smoothstep(3.0, 1.6, r); pc *= mix(0.3, 1.0, smoothstep(1.4, 2.0, r)); }
      diffuseColor.rgb = pc;`)}),l=new Ot;l.add(Ve(40,14,.2),"#ffffff",{p:[0,6,uo-.1]}).add(Ve(40,.2,24),"#000000",{p:[0,si-.1,8.5]});let o=new Je(l.build(),a);o.receiveShadow=!0,e.add(o);let c=Gn({key:"cam-mueble",shade:[.5,.46,.62]},y=>{r(y),y.fragmentShader=y.fragmentShader.replace("#include <color_fragment>",`
      vec3 pc = vColor.rgb; if (pc.r > 0.9 && pc.g > 0.9 && pc.b < 0.1) { pc = vec3(1.0, 0.7, 0.32); totalEmissiveRadiance += vec3(0.3, 0.2, 0.08); } else pc = mix(pc, pc * vec3(0.42, 0.66, 0.76), 0.55); diffuseColor.rgb = pc;`)}),u=new Je(yE(),c);u.receiveShadow=u.castShadow=!0,e.add(u);let h=new Je(new jn(1.24,1.79),new zi({map:xE(),color:"#a9b4bd",transparent:!0}));h.position.set(1.62,1.98,uo+.02),h.rotation.z=-.025,e.add(h);let f=Id(e,1)[0];f.visible=f.castShadow=!0;let p=Gn({key:"cam-escalon",shade:[.5,.36,.6]},y=>{y.uniforms.pA=f.u.pA,y.uniforms.pB=f.u.pB,y.uniforms.pC=f.u.pC,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform vec3 pA, pB, pC;`).replace("#include <color_fragment>",`
      float r = length(vQ.xz), a = atan(vQ.x, vQ.z), e = fwidth(r); vec3 pc, oro = vec3(1.0, 0.54, 0.006); if (vColor.b < 0.1) pc = oro * 0.9; else if (vColor.r > 0.5) {
        vec2 q = vec2((fract(a * 2.5465) - 0.5) * r / 2.5465, r - 1.24); float t = atan(q.x, q.y), k = abs(fract(t * 0.7958) - 0.5) * 2.0, st = length(q) / mix(0.042, 0.105, k), w = fwidth(st); pc = mix(pC, pA, 0.35); pc = mix(pB, pc, smoothstep(1.0 - w, 1.0 + w, st)); pc = mix(oro, pc, smoothstep(0.0, e, abs(r - 1.4) - 0.016)); pc *= mix(0.45, 1.0, smoothstep(1.02, 1.16, r));
      } else pc = mix(pC * 0.8, pA, 0.75 * step(0.5, fract(a * 5.7296))); diffuseColor.rgb = pc;`)}),g=new Ot;g.add(Ge(1.46,1.46,.02,56),"#ffffff",{p:[0,-.35,0]}).add(Ge(1.46,1.48,.1,56),"#0000ff",{p:[0,-.41,0]}).add(Ge(1.52,1.54,.05,56),"#ffff00",{p:[0,-.475,0]});let d=g.build(),v=new Je(d,p);v.receiveShadow=!0,v.add(new Je(d,wi(.026))),f.add(v);let x=_E(),M=bE(x.t);e.add(ME(),M);let S={on:!1,cam:t,G:e,base:f,un:i};return S.stage=y=>{S.on=e.visible=y},S.tint=y=>{Tu(f,y),M.mio(y)},S.retrato=x.pon,S.golpe=()=>{f.u.uHit.value=0},S.luz=y=>s.set(y||om),S.fit=(y,w,_,m)=>{let b=gE(t.fov*ys/360),P=w/_,R=hm(40,fm(y.height,y.width*1.5)),A=m*_/(2*b*R),C=(y.left+y.width/2)/w*2-1,L=1-2*y.bottom/_,F=.075,B=Ld(F),X=Nd(F);t.C.set(-C*b*P*A,B*A-L*b*A*X,X*A+L*b*A*B),t.L.set(t.C.x,t.C.y-B*A,t.C.z-X*A);let k=(t.C.z-uo)/t.C.z;S.goal=[t.C.x*(1-k),t.C.y+(1.42-t.C.y)*k,1.42*k]},S.calma=!1,S.update=(y,w)=>{f.u.uHit.value+=y;let _=w?1:1-Math.exp(-3.4*y),m=w?1:1-Math.exp(-8*y);S.goal&&i.uSol.value.lerp(new Pd(...S.goal),_),i.uLuz.value.lerp(s,m);let b=h.material;b.opacity+=((S.calma?0:1)-b.opacity)*m,h.visible=b.opacity>.01},S}var{sin:pa,cos:ho,PI:SE,min:wE,max:TE}=Math,Au=SE*2,zs=[{a:"#e3202f",b:"#8d0b28",c:"#ffc213",n:"#2a0414"},{a:"#ff8d0f",b:"#d9480a",c:"#fff0c2",n:"#3a0f0a",t:"#ffd21f"},{a:"#8f2fd6",b:"#4a1391",c:"#ff5fa8",n:"#1a0536"},{a:"#1c55e6",b:"#0f2b96",c:"#ffd02e",n:"#070b36"},{a:"#0fb39c",b:"#07736f",c:"#ff6fb5",n:"#03262f"}],Ru=n=>`<svg viewBox="0 0 48 48" aria-hidden="true">${n}</svg>`,$v=[Ru('<path d="M24 5a16 16 0 0 0-16 16v8.500l-4 5.500h40l-4-5.500V21A16 16 0 0 0 24 5z"/><circle cx="24" cy="40" r="4.600"/><path d="m2.500 12 5-7 3.200 2.600-5 7zM45.500 12l-5-7-3.200 2.600 5 7z"/>'),Ru('<path fill-rule="evenodd" d="M19 2h10v5h-2.500v3.200A17 17 0 1 1 21.500 10.200V7H19zM24 14.500a12.500 12.500 0 1 0 0 25 12.500 12.500 0 0 0 0-25zM22 18h4v8.200l5.600 4.200-2.400 3.200L22 28.200zM37.500 7.500l5 4.600-3 3.200-5-4.600z"/>'),Ru('<path d="M24 45C10 35 4 29 4 21.500 4 15.500 8.500 12 13.500 12c4.500 0 8 2.500 10.500 6.500C26.500 14.500 30 12 34.500 12 39.500 12 44 15.500 44 21.500 44 29 38 35 24 45z"/><path d="M24 14c-4-3-4.500-6.500-1.500-12 .6 2.600 1.800 3.400 2.600 2.600C28 7.500 28 11 24 14zM16 10c-2-2.300-2-4.300 0-7 1.800 2.500 2 4.600 0 7zM32 10c-2-2.300-1.800-4.500 0-7 2 2.700 2 4.700 0 7z"/>'),Ru('<path fill-rule="evenodd" d="M24 9a15 15 0 0 1 13.200 8H46v14h-8.800a15 15 0 0 1-26.400 0H2V17h8.800A15 15 0 0 1 24 9zm0 5.500-2.700 6.300-6.800.6 5.200 4.500-1.600 6.700L24 29l5.900 3.600-1.600-6.700 5.200-4.500-6.800-.6z"/>'),Ru('<path fill-rule="evenodd" d="M13.500 13c4.300 0 7.300 2.500 10.500 6.300C27.200 15.500 30.200 13 34.500 13 40.800 13 46 17.700 46 24s-5.200 11-11.500 11c-4.300 0-7.300-2.500-10.500-6.300C20.800 32.500 17.800 35 13.500 35 7.200 35 2 30.300 2 24s5.200-11 11.500-11zm0 6.500A4.500 4.500 0 0 0 9 24a4.500 4.500 0 0 0 4.500 4.500c2.200 0 4-1.500 6.300-4.500-2.300-3-4.100-4.500-6.300-4.500zm21 0c-2.200 0-4 1.500-6.300 4.500 2.300 3 4.100 4.500 6.300 4.500A4.500 4.500 0 0 0 39 24a4.500 4.500 0 0 0-4.500-4.500z"/>')],Zv=[{k:1,min:.62,p:["fest","brazos",.45],yaw:.1,d:6.7,y:1.66,e:-.1},{k:1,min:.62,p:["lucha","run",1.3],yaw:.7,d:7,y:1.3,g:-.1},{k:1,min:.62,p:["lucha","knock",1.1],yaw:-.25,d:7,y:1.4,g:.14},{k:1,min:.62,p:["campeon"],yaw:.2,d:6.9,y:1.5,e:-.1},{k:1,min:.62,p:["abre"],yaw:-.15,d:7.2,y:1.4,g:.1}],EE=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},AE=[(n,e)=>{for(let t=0;t<13;t++){let i=t*Au/13,s=Au/13/4;n.beginPath(),n.moveTo(0,0),n.lineTo(ho(i-s)*e,pa(i-s)*e),n.lineTo(ho(i+s)*e,pa(i+s)*e),n.fill()}},(n,e)=>{n.lineCap="butt";for(let t=1;t<7;t++)n.lineWidth=.13,n.beginPath(),n.arc(0,0,t*.55,0,7),n.stroke();n.lineWidth=.07;for(let t=0;t<24;t++){let i=t*Au/24;n.beginPath(),n.moveTo(ho(i)*.8,pa(i)*.8),n.lineTo(ho(i)*1.3,pa(i)*1.3),n.moveTo(ho(i)*2.4,pa(i)*2.4),n.lineTo(ho(i)*e,pa(i)*e),n.stroke()}},(n,e)=>{for(let t=0;t<14;t++)n.save(),n.rotate(t*Au/14),n.beginPath(),n.moveTo(.5,-.13),n.bezierCurveTo(e*.3,-.5,e*.45,.42,e,-.05),n.bezierCurveTo(e*.5,.75,e*.3,-.12,.5,.13),n.fill(),n.restore()},(n,e)=>{for(let i=-9;i<10;i++)for(let s=-6;s<7;s++)s+i&1&&(n.beginPath(),n.moveTo(s*.62,(i-1)*.62*.9),n.lineTo((s+1)*.62,i*.62*.9),n.lineTo(s*.62,(i+1)*.62*.9),n.lineTo((s-1)*.62,i*.62*.9),n.fill())},(n,e)=>{n.lineWidth=.24;for(let t=0;t<8;t++){let i=.35+t*.56;n.beginPath();for(let s=0;s<=96;s++){let r=s/96*Au,a=i*(1+.13*Math.abs(pa(r*5)));n.lineTo(ho(r)*a,pa(r)*a)}n.stroke()}}];function Jv(n,e){let t=n.getContext("2d"),i=n.width,s=n.height,r=wE(i,s)/2,a=zs[e],l=i/r,o=s/r;t.save(),t.fillStyle=a.a,t.fillRect(0,0,i,s),t.translate(i/2,s*(s>i?.62:.5)),t.scale(r,r),t.fillStyle=t.strokeStyle=a.b,t.globalAlpha=.62,t.save(),AE[e](t,TE(l,o)*1.4),t.restore(),t.globalAlpha=1,t.fillStyle=a.c;let c=.2,u=s>i?o*.42:o*.55;for(let h=0;h<40;h++){let f=u-h*c*.5,p=1-h/(s>i?26:9);if(p<=0)break;for(let g=-l+(h&1)*c/2;g<l;g+=c)EE(t,g,f,c*.42*p)}t.restore()}var _s=U,$i=n=>new rt(n),{sin:mn,cos:ui,tan:RE,abs:ma,min:va,max:us,exp:Bs,floor:CE,PI:Tn,random:Vn}=Math,Gs=Tn*2,ks=(n,e,t)=>us(e,va(t,n)),ei=(n,e,t)=>(t=ks((t-n)/(e-n),0,1),t*t*(3-2*t)),wn=(n,e,t)=>n+(e-n)*t,Al=["#ff4b97",Fe,"#17a34f","#25b6f2","#ff7417",Xe,At],IE="#00ffff",Nr="#ffc213",ga="#c26a08",Cu=-3.1,PE=[[2.25,2.25,2.3],[2.5,1.88,1.9],[2.45,2.25,2.35],[2.36,1.72,3.6],[1.62,1.62,2.98]],LE=[1.62,1.5,1.55,1.95,1.62];function NE(n){let e=s=>({value:zs.map(r=>$i(r[s]))}),t={uTime:tt.uTime,uDot:tt.uDot,uRes:{value:new he(1,1)},uCen:{value:new he(.5,.6)},uMa:{value:0},uMb:{value:0},uCorte:{value:9},uTic:{value:0},uLat:{value:0},pA:e("a"),pB:e("b"),pC:e("c"),pN:e("n")},i=new Je(new jn(2,2),new sn({depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`varying vec2 v; uniform float uTime, uDot, uCorte, uTic, uLat; uniform int uMa, uMb; uniform vec2 uRes, uCen; uniform vec3 pA[5], pB[5], pC[5], pN[5];
      vec3 cielo(int m, vec2 p, float R, float d) {
        float A = atan(p.y, p.x), e = 0.012; vec3 a = pA[m], b = pB[m], c = pC[m], z = mix(b, pN[m], 0.35), cc = mix(c, c * c, 0.62) * 0.92, k; float s = 0.3 + 0.38 * smoothstep(0.3, 0.72, R);      // lo que rodea al emblema se apaga hacia la noche del modo; el disco conserva su color
        if (m == 0) { float ry = smoothstep(-0.07, 0.07, sin(A * 11.0 + sin(A * 3.0) * 0.9 + uTime * 0.12)); k = mix(b, a, ry); k = mix(cc, mix(k, z, s), smoothstep(0.0, e, R + d * 0.2 - 0.4 - ry * 0.13)); }
        else if (m == 1) { float g = fract(0.25 - A / 6.28318), on = step(uTic, g); k = mix(b, a, on); float mt = abs(fract(g * 60.0) - 0.5), hr = abs(fract(g * 12.0) - 0.5); k = mix(k, c, step(0.36, mt) * step(0.63, R) * step(R, 0.7) * 0.85); k = mix(k, c, step(0.462, hr) * step(0.6, R) * step(R, 0.76)); k = mix(k, c, 0.5 * step(abs(R - 0.8), 0.006)); k = mix(k, z, s); k = mix(mix(cc, k, 0.25), k, smoothstep(0.0, e, R + d * 0.22 - 0.42)); }
        else if (m == 2) { float w = sin(A * 14.0 + 2.2 * sin(R * 8.0 - uTime * 1.1)); k = mix(b, a, smoothstep(-0.08, 0.08, w)); k = mix(cc, mix(k, z, s), smoothstep(0.0, e, R + d * 0.24 - 0.42 - uLat * 0.07 - 0.03 * w)); }
        else if (m == 3) { vec2 q = vec2(p.x * 1.25 + p.y, p.x * 1.25 - p.y) * 3.1; float ch = abs(step(0.5, fract(q.x * 0.5)) - step(0.5, fract(q.y * 0.5))); k = mix(b, a, ch * 0.62 + 0.12); for (int i = 0; i < 4; i++) { float f = float(i), an = (f - 1.5) * 0.36 + 0.24 * sin(uTime * (0.4 + f * 0.07) + f * 2.0); vec2 o = p + vec2((1.5 - f) * 0.2, 0.62); float w = abs(o.x * cos(an) - o.y * sin(an)), h = o.x * sin(an) + o.y * cos(an); k = mix(k, a * 1.3 + vec3(0.02, 0.16, 0.16), 0.55 * step(w + d * 0.05, 0.02 + h * 0.085) * step(0.0, h)); } k = mix(cc, mix(k, z, s), smoothstep(0.0, e, R + d * 0.26 - 0.36)); }
        else { float q = log(R + 0.03) * 2.1 - uTime * 0.3 + 0.17 * abs(sin(A * 6.0)), n = mod(floor(q), 4.0); k = n < 0.5 ? a : n < 1.5 ? b : n < 2.5 ? a * 1.25 : b * 0.8; k = mix(k, c, 0.9 * step(fract(q), 0.07)); k = mix(cc, mix(k, z, s), smoothstep(0.0, e, R + d * 0.2 - 0.26)); }
        return mix(k, pN[m], smoothstep(0.0, 0.03, R + d * 0.3 - 0.98)); }
      void main(){ vec2 p = (v - uCen) * vec2(uRes.x / uRes.y, 1.0), g = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 2.1); float R = length(p), d = length(fract(g) - 0.5) - 0.36, f = uCorte * 3.4 - R - d * 0.3; vec3 k;
        if (f > 0.0) { k = cielo(uMb, p, R, d); k = mix(k, vec3(1.0, 0.96, 0.8), step(f, 0.09) * step(uCorte, 0.9)); } else k = cielo(uMa, p, R, d);
        gl_FragColor = vec4(k, 1.0);
        #include <colorspace_fragment>
      }`}));return i.frustumCulled=!1,i.renderOrder=2,n.add(i),t}var Rl=(n,e,t,i=0)=>{let s=new Sr;for(let r=0;r<n*2;r++){let a=r*Tn/n+Tn/2+i,l=r%2?t:e;s[r?"lineTo":"moveTo"](ui(a)*l,mn(a)*l)}return s.closePath(),s},Hs=(n,e,t=.05)=>new $c(n,{depth:e,bevelEnabled:t>0,bevelSize:t,bevelThickness:t,bevelSegments:2,curveSegments:14}),Iu=(n,e,t,i=.075)=>{for(let s=0;s<e;s++)n.add(we(i,8,6),IE,{p:t(s)});return n},Pu=(n,e,t)=>{for(let i of[-1,1])n.add(Ge(.03,.03,7,5),gt,{p:[i*e,t+3.5,.05]});return n},Dd=(n=1)=>{let e=new Sr,t=(...i)=>e.bezierCurveTo(...i.map(s=>s*n));return e.moveTo(0,-1.45*n),t(-.75,-.85,-1.62,-.25,-1.62,.55),t(-1.62,1.2,-1.2,1.5,-.8,1.5),t(-.4,1.5,-.12,1.25,0,.88),t(.12,1.25,.4,1.5,.8,1.5),t(1.2,1.5,1.62,1.2,1.62,.55),t(1.62,-.25,.75,-.85,0,-1.45),e},DE=(n,e)=>{let t=new Sr;return t.moveTo(0,0),t.bezierCurveTo(-e*1.3,n*.25,-e*.7,n*.55,-e*.15,n),t.bezierCurveTo(0,n*.7,e*1.35,n*.55,0,0),t},xa=[Tn/2,0,0],UE=[()=>{let n=new Ot;return n.add(Hs(Rl(16,2.2,1.72),.14),Nr).add(Hs(Rl(16,1.98,1.54),.14),"#d81a2c",{p:[0,0,.13]}).add(Ge(1.3,1.3,.16,40),ga,{p:[0,0,.38],r:xa}).add(we(1.2,36,16),Nr,{p:[0,0,.42],s:[1,1,.5]}).add(Ge(.42,.46,.2,24),ga,{p:[0,0,.98],r:xa}).add(we(.24,16,10),At,{p:[0,0,1.08]}),Iu(n,16,e=>{let t=e*Gs/16+Tn/2;return[ui(t)*1.98,mn(t)*1.98,.3]}),Pu(n,1.2,1.5).build()},()=>{let n=new Ot;n.add(Ge(1.84,1.84,.4,48),Nr,{r:xa}).add(Ge(1.84,1.84,.12,48),ga,{p:[0,0,-.24],r:xa}).add(Ge(1.55,1.55,.1,48),Xe,{p:[0,0,.18],r:xa}).add(Ge(.2,.2,.36,12),ga,{p:[0,1.95,0]}).add(Ge(.4,.4,.34,18),At,{p:[0,2.24,0]});for(let e of[-1,1])n.add(Ge(.13,.13,.3,10),ga,{p:[e*1.42,1.42,0],r:[0,0,-e*Tn/4]}).add(Ge(.24,.24,.22,14),At,{p:[e*1.55,1.55,0],r:[0,0,-e*Tn/4]});for(let e=0;e<12;e++){let t=e*Tn/6,i=e%3?.2:.36;n.add(Ve(e%3?.07:.13,i,.05),gt,{p:[mn(t)*(1.46-i/2),ui(t)*(1.46-i/2),.26],r:[0,0,-t]})}return Iu(n,24,e=>[ui(e*Gs/24)*1.695,mn(e*Gs/24)*1.695,.21]),Pu(n,.75,1.65).build()},()=>{let n=new Ot;n.add(Hs(Rl(26,2.3,1.62),.08),Nr,{p:[0,.1,-.2]}).add(Hs(Rl(26,1.95,1.5,Tn/26),.1),ga,{p:[0,.1,-.1]});for(let[t,i,s,r,a,l]of[[0,1.25,.42,0,Ti,0],[-.42,.95,.32,.4,Ti,-.02],[.42,.95,.32,-.4,Ti,-.02],[0,.8,.24,0,Fe,.12]])n.add(Hs(DE(i,s),.12),a,{p:[t,.95,l],r:[0,0,r]});n.add(Hs(Dd(),.34,.16),"#e3154a",{p:[0,0,.02]}).add(Hs(Dd(.62),.06,.05),"#ff4b80",{p:[0,.08,.5]}).add(we(.2,14,10),"#ffd3e2",{p:[-.92,.95,.48],s:[1.3,.8,.5],r:[0,0,.6]});let e=Dd(.86).getSpacedPoints(26);return Iu(n,26,t=>[e[t].x,e[t].y+.02,.56],.06),Pu(n,1.1,1.7).build()},()=>{let n=new Ot;for(let e=-8;e<=8;e++){let t=e*.42,i=-t*t*.075;n.add(Ve(.46,1.08-ma(e)*.03,.16),"#4a0d1d",{p:[t,0,i],r:[0,t*.15,0]})}n.add(Hs(Rl(20,1.68,1.5),.14),ga,{p:[0,0,.08]}).add(Ge(1.5,1.5,.22,44),Nr,{p:[0,0,.24],r:xa}).add(Ge(1.12,1.12,.1,40),"#b80f2e",{p:[0,0,.36],r:xa}).add(Hs(Rl(5,.92,.42),.1),Nr,{p:[0,-.03,.4]}).add(we(.22,14,10),"#2f7bff",{p:[0,-.03,.56],s:[1,1,.6]}),n.add(Hs((()=>{let e=new Sr;return[[-.6,0],[-.72,.62],[-.36,.34],[0,.78],[.36,.34],[.72,.62],[.6,0]].forEach((t,i)=>e[i?"lineTo":"moveTo"](...t)),e})(),.14),Nr,{p:[0,1.52,.08]});for(let e of[-1,1])for(let[t,i,s]of[[2.12,.6,.32],[3.12,.42,.47]]){let r=-t*t*.075+.14;n.add(Ge(i,i,.14,26),Nr,{p:[e*t,0,r],r:[Tn/2,0,-e*s]}).add(we(i*.42,12,8),At,{p:[e*t,0,r+.08],s:[1,1,.5]})}return Iu(n,22,e=>[ui(e*Gs/22)*1.31,mn(e*Gs/22)*1.31,.36]),Pu(n,1.15,1.2).build()},()=>{class n extends Bi{constructor(l,o){super(),this.a=l,this.b=o}getPoint(l,o=new _s){let c=wn(this.a,this.b,l)*Gs,u=1+mn(c)**2;return o.set(2.5*ui(c)/u,3.1*mn(c)*ui(c)/u,.3*mn(c))}}let e=new Ot,t=20,i=["#ff4b97",Xe,Fe,Xe];for(let a=0;a<t;a++)e.add(new Ya(new n(a/t,(a+1.04)/t),7,.4,14,!1),i[a%4]);let s=new n(0,1),r=new _s;return Iu(e,44,a=>(s.getPoint(a/44,r),[r.x,r.y,r.z+.4]),.07),Pu(e,1.6,.9).build()}];function FE(n){let e={uFlash:{value:0},uFondo:{value:$i("#000")}},t=Gn({key:"emblema",shade:[.55,.3,.42]},A=>{Object.assign(A.uniforms,e),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform float uFlash; uniform vec3 uFondo;`).replace("#include <color_fragment>",`
      vec3 pc = vColor.rgb; if (pc.r < 0.05 && pc.g > 0.9 && pc.b > 0.9) { float n = floor((atan(vQ.y, vQ.x) / 6.28318 + 0.5) * 48.0 + 0.5), b = max(0.55 * step(mod(n * 0.5 - floor(uTime * 3.0), 4.0), 1.2), min(1.0, uFlash)); pc = mix(vec3(0.42, 0.16, 0.03), vec3(1.0, 0.8, 0.3), b); totalEmissiveRadiance += vec3(0.7, 0.56, 0.3) * b; } diffuseColor.rgb = mix(pc, uFondo, 0.3 * (1.0 - min(1.0, uFlash * 1.6)));`)}),i=wi(.04),s=UE.map(A=>{let C=A(),L=new Mn,F=new Je(C,t);return F.add(new Je(C,i)),L.add(F),L.visible=!1,n.add(L),L}),r=A=>new zi({color:A,toneMapped:!1}),a=(A,C,L)=>{let F=new Mn,B=new Je(A,t);return B.add(new Je(A,i)),F.add(B),C.add(F),F},l=new Ot;l.add(Ge(.07,.07,1.5,8),gt,{p:[0,-.75,0]}).add(Ge(.26,.26,.62,14),ga,{p:[0,0,0],r:[0,0,Tn/2]});let o=a(l.build(),s[0]),c=new Ot;c.add(Ve(.13,1.35,.07),At,{p:[0,.52,0]}).add(Ge(.2,.2,.12,16),gt,{r:xa});let u=a(c.build(),s[1]);u.position.z=.42;let h=new Ga(1.3,72,Tn/2,Gs),f=new Je(h,r("#ffb01f"));f.position.z=.24,f.scale.x=-1,f.material.side=Un,s[1].add(f);let p=(A,C,L,F,B,X)=>{let k=document.createElement("canvas");k.width=256,k.height=Math.round(256*L/C);let H=new _i(k);H.colorSpace=ln;let q=new Je(new jn(C,L),new zi({map:H,transparent:!0,toneMapped:!1}));q.position.set(F,B,X),A.add(q);let J="";return(ce,ue)=>{if(ce+ue===J)return;J=ce+ue;let Te=k.getContext("2d"),K=k.height;Te.clearRect(0,0,256,K),Te.fillStyle=gt,Te.beginPath(),Te.roundRect(4,4,248,K-8,26),Te.fill(),Te.font=`400 ${K*.92}px "League Gothic"`,Te.textAlign="center",Te.textBaseline="middle",Te.fillStyle=ue,Te.fillText(ce,128,K*.55),H.needsUpdate=!0}},g=p(s[1],1.62,.67,0,.66,.5),d=p(s[3],1.62,.71,0,1.36,.6),v=new St,x=new kn,M=new _s,S=new _s,y=$i("#fff"),w=A=>{let C=new Ot;return C.add(A,"#ffffff"),C.build()},_=new zi({vertexColors:!1,toneMapped:!1}),m=(A,C,L,F,B,X)=>{let k=new br(C,_,7),H=new br(C,new zi({color:gt}),7);k.frustumCulled=H.frustumCulled=!1;for(let q=0;q<7;q++)k.setColorAt(q,y);return A.add(H,k),(q,J,ce,ue)=>{k.count=H.count=q;for(let Te=0;Te<q;Te++){let K=(q-1)/2-Te,pe=Tn/2+K*va(B,X/us(1,q-1)),Me=[1,1,1,1,.86,.86,.66,.66][q],Oe=(Te<J?1:.76)*Me,xe=Te===J&&ue>0?Me*(1+ue*.9):Oe;M.set(ui(pe)*L,F+mn(pe)*L,.92),k.setMatrixAt(Te,v.compose(M,x,S.setScalar(xe))),M.z=.8,H.setMatrixAt(Te,v.compose(M,x,S.setScalar(xe*1.27))),k.setColorAt(Te,y.set(Te<J?ce:Te===J&&ue>0?"#ffffff":"#5b2440"))}k.instanceMatrix.needsUpdate=H.instanceMatrix.needsUpdate=k.instanceColor.needsUpdate=!0}},b=m(s[0],w(Ge(.27,.27,.05,22).rotateX(Tn/2)),1.06,0,.62,2.3),P=Hs(Dd(.2),.04,.01),R=m(s[2],w(P),1.9,-1.2,.47,1.5);return{E:s,u:e,mazo:o,mano:u,sector:f,sg:h,reloj:g,cuenta:d,foquitos:b,corazones:R}}var rr=5.3,Dr=1.6,Cl=-4.9;function OE(n,e){let t=new Mn;n.add(t);let i={uA:{value:$i("#fff")},uB:{value:$i("#fff")},uC:{value:$i("#fff")},uN:{value:$i("#000")},uOnda:{value:new kt(0,0,9,1)},uFoco:{value:new _s(0,0,1)}},s=Gn({key:"cartelera-lona",shade:[.44,.28,.56]},_=>{Object.assign(_.uniforms,i),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; uniform vec3 uA, uB, uC, uN, uFoco; uniform vec4 uOnda;`).replace("#include <color_fragment>",`
      vec3 m = vColor.rgb, pc; vec2 p = vQ.xz; if (m.r > 0.9 && m.b > 0.9) {
        float a = atan(p.x, p.y), r = length(p), l = min(${rr.toFixed(2)} - abs(p.x), min(${Dr.toFixed(2)} - p.y, p.y - ${Cl.toFixed(2)})); pc = mix(uB, uA, 0.5 + 0.16 * step(0.5, fract(a * 2.5465)));
        float e = fwidth(l) * 0.8; pc = mix(mix(uB, uN, 0.45), pc, smoothstep(0.42 - e, 0.42 + e, l)); pc = mix(pc, uC, smoothstep(0.2 - e, 0.2 + e, l) * smoothstep(0.32 + e, 0.32 - e, l));
        float d = distance(p, uFoco.xy); pc += (uA * 0.3 + uC * 0.22) * uFoco.z * smoothstep(1.3, 1.24, d) * step(-0.04, vQ.y); float w = uOnda.z * 7.0, k = exp(-uOnda.z * 3.2) * uOnda.w; totalEmissiveRadiance += uC * k * 0.8 * step(-0.04, vQ.y) * smoothstep(0.3, 0.2, abs(r * 0.0 + distance(p, uOnda.xy) - w));
      } else if (m.g > 0.9) pc = uC; else if (m.b > 0.9) { float y = -vQ.y - 0.3, z = abs(fract(vQ.x * 1.5 + vQ.z * 1.5) - 0.5) * 2.0; pc = mix(uN, uB, 0.62); pc = mix(pc, mix(uB, uA, 0.35), step(y, 0.05 + 0.16 * z)); } else pc = uN * 0.8; diffuseColor.rgb = pc;`)}),r=new Ot,a=rr*2,l=Dr-Cl,o=(Dr+Cl)/2;r.add(Ve(a,.2,l),"#ffffff",{p:[0,-.1,o]}).add(Ve(a+.14,.1,l+.14),"#00ff00",{p:[0,-.25,o]}).add(Ve(a-.04,2.6,l-.04),"#0000ff",{p:[0,-1.6,o]}).add(Ve(60,.2,26),"#ff0000",{p:[0,-2.9,-8]});let c=new Je(r.build(),s);c.receiveShadow=!0,t.add(c);let u=new Ot;u.add(Ve(a,.32,l),gt,{p:[0,-.16,o]}),t.add(new Je(u.build(),wi(.045)));let h=new Ot,f=[At,Xe,Fe],p=(_,m,b,P)=>{let R=new Xn(.055,.055,_,7,1,!0);R.rotateZ(Tn/2),h.add(R,m,{p:b,r:P})};for(let _=0;_<3;_++){let m=.62+_*.56;p(a,f[_],[0,m,Cl+.25],[0,0,0]);for(let b of[-1,1]){p(l,f[_],[b*(rr-.25),m,o],[0,Tn/2,0]);for(let P of[Cl+.25,Dr-.25])h.add(Ve(.46,.26,.46),f[_],{p:[b*(rr-.25),m,P]})}}for(let _ of[-1,1])for(let m of[Cl+.25,Dr-.25])h.add(Ge(.17,.22,2.3,12),"#2a1030",{p:[_*(rr-.25),1.1,m]}).add(we(.28,14,10),Nr,{p:[_*(rr-.25),2.34,m]});let g=h.build(),d=new Je(g,Gn({key:"cartelera-cuerda"},_=>{_.uniforms.uTo=i.uB,_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTo;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uTo, 0.4);`)}));d.add(new Je(g,wi(.028))),t.add(d);let v=e.set.G.children.find(_=>_.geometry.isInstancedBufferGeometry),x={uTime:tt.uTime,uDot:tt.uDot,uEmo:{value:.1},uOla:{value:new _s(0,9,0)},uTinte:{value:$i(Fe)},uN:i.uN,uB:i.uB},M=new Je(v.geometry,new sn({uniforms:x,vertexColors:!0,vertexShader:v.material.vertexShader,fragmentShader:v.material.fragmentShader.replace("uniform vec3 uTinte;","uniform vec3 uTinte, uN, uB;").replace("vec3(0.05, 0.006, 0.05), vec3(0.24, 0.02, 0.1)","uN * 0.7, mix(uN, uB, 0.42)").replace("mix(vec3(1.0, 0.32, 0.03), uTinte, 0.35)","mix(uB, uTinte, 0.34)")}));M.frustumCulled=!1,M.renderOrder=1,M.position.set(0,-.55,-3.2),n.add(M);let S=e.set.rays[0],y={uA:{value:new _s},uB:{value:new _s},uR:{value:1.2},uK:{value:.5},col:{value:$i(Fe)},uTime:tt.uTime},w=new Je(S.geometry,new sn({side:Hn,transparent:!0,depthWrite:!1,blending:Ja,uniforms:y,vertexShader:S.material.vertexShader,fragmentShader:S.material.fragmentShader}));return w.frustumCulled=!1,w.renderOrder=3,n.add(w),{G:t,u:i,cu:x,ru:y}}function zE(n){let e=new jn(2,2);e.rotateX(-Tn/2);let t=new br(e,new sn({uniforms:{uTime:tt.uTime,a:{value:$i(zs[4].c)},b:{value:$i(zs[4].n)}},vertexShader:"varying vec2 v; void main(){ v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 v; uniform float uTime; uniform vec3 a, b; void main(){ float r = length(v), t = atan(v.y, v.x); if (r > 1.0) discard; float s = step(0.5, fract(log(r + 0.05) * 1.4 + t * 0.4775 + uTime * 1.6)); vec3 c = mix(b, a * 0.55, s * smoothstep(0.1, 0.8, r)); c = mix(c, vec3(1.0, 0.93, 0.72), step(0.86, r)); c = mix(c, vec3(0.012, 0.003, 0.014), step(0.95, r)); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}),3);return t.frustumCulled=!1,t.renderOrder=0,t.visible=!1,n.add(t),t}function jv(n,e,t){let{F:i,fx:s,CALM:r}=t,a=new Mn;a.visible=!1,n.add(a);let l=NE(a),o=FE(a),c=OE(a,e),u=zE(a),h=new St,f=$i("#000"),p=new Je(i[0].belt.geometry,i[0].belt.material);p.visible=!1,a.add(p);let g={C:new _s(0,2,10),L:new _s,fov:32,roll:0},d={on:!1,G:a,cam:g,m:0,n:3,t:0,pt:0,h:0,vuelta:0,A:[],s:1,e:9,pe:9,golpe:0,sq:1,sv:0,emo:.3,push:0,loud:!1,goal:3,va:0,lat:0,ey:3,ek:.7,gi:0,fal:null},v=[{p:.13,g:.05},{p:.19,g:-.05},{p:.15,g:.06},{p:.12,g:-.045},{p:.17,g:.04}],x=(...N)=>{d.loud&&t.S(...N)},M=new he(0,.4),S=new _s,y=$i("#fff"),w=$i("#ffe2a0"),_=N=>d.pt<N&&d.t>=N,m=N=>d.A[(d.h+N)%d.n],b=N=>(d.A.indexOf(N)-d.h+d.n)%d.n,P=N=>d.n===2?d.vuelta%2?1:-1:N===1?-1:1,R=N=>N?[P(N)*1.98*d.s,-.25]:[0,.4],A=(N,D)=>N*ui(d.gi)-D*mn(d.gi),C=(N,D)=>N*mn(d.gi)+D*ui(d.gi),L=(N,D,V=1)=>{c.u.uOnda.value.set(A(N,D),C(N,D),0,V)},F=(N,D)=>{c.cu.uOla.value.set(N,0,D),d.emo=va(.8,d.emo+D*.4)},B=(N,D,V=1)=>{L(N,D,V),s.dust(8,N,D,4*V),(d.loud||V>1.1)&&t.boom(.3*V),F(N,V)},X={vx:0,vy:0,vz:0,scale:1,out:!1,flat:0,dashT:0,slam:!1,knock:0,stun:0,grounded:!0,pu:-1},k=(N,D,V,W)=>{N.x=D,N.y=V,N.z=W,N.f.group.position.set(D,V+N.br,W)};function H(N,D,V,W,re,ae,ve={},ye=0,ge=0){let O=N.f,Ee=us(D,.001),me=N.q;Object.assign(me,X),ve.corre?(me.vx=mn(ae)*ve.corre,me.vz=ui(ae)*ve.corre):(me.vx=ks((V-N.x)/Ee,-7,7),me.vz=ks((re-N.z)/Ee,-7,7)),Object.assign(me,ve),me.yaw=ae,O.update(me,V,W+N.br,re,tt.uTime.value,D),O.chair.visible=!1,O.group.rotation.x=ge,O.group.rotation.z=ye,N.x=V,N.y=W,N.z=re,O.group.visible=!0}let q=(N,D,V)=>{let W=N.f,re=V-W.yaw;re=Math.atan2(mn(re),ui(re)),W.yaw+=re*(1-Bs(-9*D)),W.group.rotation.set(0,W.yaw,0),W.group.scale.setScalar(1),W.group.visible=!0};function J(N,D,V,W,re,ae={}){q(N,D,re);let ve=fa(N.f,tt.uTime.value,D,{still:r,gaze:null,look:ae.look||0,free:!!ae.free,on:Te});k(N,V,ve,W)}function ce(N,D,V,W,re,ae){q(N,D,re),N.f.idle(tt.uTime.value,D,ae),k(N,V,0,W)}function ue(N,D,[V,W],re,ae,ve){let ye=d.t;if(ye<re&&ma(N.x0-V)+ma(N.z0-W)>.12){let ge=ei(0,re,ye),O=wn(N.x0,V,ge),Ee=wn(N.z0,W,ge);H(N,D,O,0,Ee,Math.atan2(V-N.x0,W-N.z0+.35))}else J(N,D,V,W,ae,ve)}function Te(N,D,V){let W=D.group.position,re=_t[D.i];N==="cae"?(B(W.x,W.z,.9*V),D.poke(-3.4*V),x("slam"),s.burst(18,W.x,1.2,W.z-.3,4.2,8,Al,2,.17,lt.CONF)):N==="paso"?(s.dust(6,W.x,W.z,3),D.poke(-3)):N==="grito"||N==="rugido"?d.emo=va(1,d.emo+.3):N==="petalos"?s.burst(V,W.x,1.7,W.z,3.4,3.6,["#ff7417",Fe,"#ff4b97"],1.7,.24,lt.CONF):N==="plumas"&&s.burst(8,W.x,1.2,W.z,3.6,2.6,[re.main,re.soft,re.deep],1.8,.3,lt.CONF)}let K=N=>-P(N)*.55,pe=(N,D,V,W=[Fe,Xe],re=14)=>s.burst(re,N,D,V,6,5,W,.6,.55,lt.STAR),Me={knock:1,grounded:!1},Oe=[{T:5.9,marca:()=>d.vuelta%d.goal+(d.t>1.62?1:0),f(N){let D=d.t;if(d.A.forEach(V=>{let W=b(V),re=P(W),[ae,ve]=R(W),ye=1.12;if(W)if(D<.85)ue(V,N,[ae,ve],.75,K(W));else if(D<1.14)H(V,N,ae+re*.2*ei(.85,1.05,D),0,ve,-re*1.35);else if(D<1.5){let ge=ei(1.12,1.5,D);H(V,N,wn(ae+re*.2,re*1,ge),0,wn(ve,.2,ge),-re*1.35,{dashT:1})}else if(D<2.05){let ge=(D-1.5)/.55;H(V,N,wn(re*1,ye,ge),1.1*4*ge*(1-ge)+.5*ge,wn(.2,-.15,ge),-re*.2*(1-ge),Me,-re*ge*Tn/2),_(1.5+.549)&&(s.dust(5,ye*re,-.15,3),V.f.poke(-4))}else if(D<5.05)H(V,N,re*ye,.5+.12*ma(mn((D-2.05)*9))*Bs(-(D-2.05)*5),-.15,0,Me,-re*Tn/2);else{let ge=ei(5.05,5.4,D);ge<1?H(V,N,re*wn(ye,ae*re,ge),.5*(1-ge)+.5*mn(ge*Tn),-.15,0,{},-re*(1-ge)*Tn/2):J(V,N,ae,-.15,K(W))}else if(D<.92)ue(V,N,R(0),.8,0,{look:0});else if(D<1.52){let ge=(D-.92)/.6;H(V,N,0,1.55*4*ge*(1-ge),.4,0,ge<.45?{grounded:!1,vy:5}:{grounded:!1,slam:!0})}else D<5.1?ce(V,N,0,.4,0,"win"):J(V,N,0,.4,0)}),_(.94)&&x("jump",m(0).c),_(1.14)&&x("dash",m(1).c),_(1.5)&&(B(0,.4,1.1),x("slam"),m(0).f.poke(-9),s.word(1,1.55*d.s,2.12,.5,.7,.7),pe(0,.5,.9,[Fe,Xe],10)),_(1.62)){o.u.uFlash.value=1,d.sv-=5,x("bell",1),x("roar",1);let V=Oe[0].marca()>=d.goal;s.burst(V?40:10,0,2.2,-.8,V?8:5,8,Al,2,.18,lt.CONF),V&&(m(0).f.belt.visible=!0)}_(5.5)&&(m(0).f.belt.visible=!1)}},{T:9.4,f(N){let D=d.t,V=7.2,W=d.goal*60*ks(1-D/V,0,1),re=[1.5,3.3,5.1],ae=d.n;o.reloj(`${CE(Math.ceil(W)/60)}:${String(Math.ceil(W)%60).padStart(2,"0")}`,D>V?"#ff5a4a":"#ffd21f");let ve=ks(D/V,0,1);l.uTic.value=ve,o.mano.rotation.z=-ve*Gs*d.goal,o.sg.setDrawRange(0,Math.round(72*(1-ve))*3);let ye=Ee=>1+Ee%(ae-1),ge=m(0),O=-1;re.forEach((Ee,me)=>{D>Ee-.75&&(O=me)}),d.A.forEach(Ee=>{let me=b(Ee),[We,oe]=R(me);if(me){let ot=re.findIndex((ke,Ze)=>ye(Ze)===me&&D>=ke&&D<ke+.8);if(D<.6)ue(Ee,N,[We,oe],.55,K(me));else if(ot>=0){let ke=(D-re[ot])/.8,Ze=P(me);H(Ee,N,We+Ze*.3*mn(ke*Tn),1.5*4*ke*(1-ke),oe,K(me),Me,-Ze*ke*Gs)}else D>=V?ce(Ee,N,We,oe,K(me)*.6,"sad"):H(Ee,N,We,0,oe,K(me)*1.5,{corre:O>=0&&ye(O)===me?5:2.4})}else{if(D>=V){let T=ei(V,V+.35,D);ce(Ee,N,wn(Ee.x,0,T),wn(Ee.z,.4,T),0,"win");return}if(D<.5){ue(Ee,N,[0,.4],.45,0);return}let ot=0,ke=.4,Ze=mn(D*2.1)*.35,I={corre:6};re.forEach((T,Y)=>{let le=P(ye(Y)),te=le*(1.98*d.s-1.02);if(D>T-.36&&D<T+.85){let _e=ei(T-.36,T,D),Se=ei(T+.2,T+.85,D);ot=te*_e*(1-Se),ke=wn(.4,.05,_e*(1-Se)),Ze=D<T+.2?le*1.35:-le*1.1,I=D<T+.08?{dashT:1}:{corre:6}}}),H(Ee,N,ot,0,ke,Ze,I)}}),re.forEach((Ee,me)=>{let We=ye(me),oe=m(We),ot=P(We);_(Ee-.36)&&x("dash",ge.c),_(Ee)&&(s.word(14,ot*1.2*d.s,2.3,.6,.56,.8),pe(oe.x-ot*.6,1.1,oe.z+.4,[Fe,Xe],8),oe.f.poke(-6),x("hit",.8),F(oe.x,.5),o.u.uFlash.value=.6,d.sv-=3),_(Ee+.8)&&(s.dust(5,oe.x,oe.z,3),oe.f.poke(-4))});for(let Ee=0;Ee<4;Ee++)_(V-2+Ee*.5)&&(x("clock"),d.sv-=1.6);_(V)&&(x("bell",3),x("roar",1),o.u.uFlash.value=1.6,d.sv-=5,L(0,0,.8),F(0,1),s.burst(22,0,2.4,-.8,6,8,Al,2,.18,lt.CONF))}},{T:6.2,marca:()=>us(0,m(0).v-(d.t>1.2?1:0)),f(N){let D=d.t,V=m(0),W=P(1);d.A.forEach(ge=>{let O=b(ge),[Ee,me]=R(O);if(O)if(O===1&&D>.72&&D<1.9){let We=ei(.82,1.18,D),oe=ei(1.4,1.9,D);H(ge,N,wn(wn(Ee,W*.95,We),Ee,oe),0,wn(wn(me,.25,We),me,oe),D<1.4?-W*1.35:W*1.2,D<1.24&&D>.82?{dashT:1}:D>1.4?{corre:4}:{})}else _(3.7)&&Ai(ge.f,"aplaude"),ue(ge,N,[Ee,me],.65,K(O));else if(D<.8)ue(ge,N,[0,.4],.6,-.1);else if(D<1.2)_(.8)&&Ai(ge.f,"susto"),J(ge,N,0,.4,W*.8);else if(D<2.2){let We=D-1.2;H(ge,N,-W*4.3*We*d.s,6.4*We-2.1*We*We,.4-8*We,W*.4+We*2,Me,W*We*7)}else D<3?(ge.f.group.visible=!1,ge.x=0,ge.y=0,ge.z=.4):(_(3)&&(Ai(ge.f,"entra"),ge.f.yaw=0),J(ge,N,0,.4,0,{free:D>4.2}))}),_(.82)&&x("dash",m(1).c),_(1.2)&&(x("hit",1),pe(W*.35,1.2,.9,[Fe,Xe],10),s.word(0,W*1.5*d.s,2.12,.5,.7,.65),d.pop=1,d.sv-=6,d.lat=1.3,o.u.uFlash.value=1,F(-W*2,.7)),_(1.5)&&x("fall",V.c),_(2.19)&&s.p(V.x,V.y,V.z,0,0,0,"#fffbe8",.5,2.6,lt.STAR),_(3)&&x("dash",V.c);let re=Oe[2].marca(),ae=re===1?.55:.95,ve=D%ae/ae,ye=(D-N)%ae/ae;ve<ye&&(d.lat=us(d.lat,.6),d.sv-=1.1,d.vuelta<1&&d.loud&&t.S("latido"))}},{T:5.4,f(N){let D=d.t,V=P(1),W=m(0),re=m(1);d.A.forEach(ye=>{let ge=b(ye),[O,Ee]=R(ge);if(ge)if(ge===1)if(D<1.35)D<.6?ue(ye,N,[O,Ee],.5,K(ge)):H(ye,N,O+V*ei(.6,1.3,D)*.2,0,Ee+mn(D*7)*.05,-V*1.1,{corre:1.6});else if(D<2.05){let me=ei(1.4,2.02,D);H(ye,N,wn(O+V*.2,V*.85,me),0,wn(Ee,.35,me),-V*1.35,D>1.62?{dashT:1}:{})}else if(D<2.5){let me=ei(2.05,2.4,D);H(ye,N,wn(V*.85,0,me),0,.4,0,{corre:2})}else ce(ye,N,0,.4,0,"win");else if(D<2.05)ue(ye,N,[O,Ee],.6,K(ge),{free:!0});else if(D<2.85){let me=ei(2.05,2.85,D);H(ye,N,O*(1-2*me),0,Ee-mn(me*Tn)*1.2,V*1.4,{corre:7})}else J(ye,N,-O,Ee,-K(ge),{free:!0});else if(D<2.02)D<.55?ue(ye,N,[0,.4],.5,0):ce(ye,N,0,.4,0,"win");else if(D<2.75){let me=(D-2.02)/.73,We=-V*1.98*d.s,oe=d.n===2?-.25:.25;H(ye,N,wn(0,We,me),1.2*4*me*(1-me),wn(.4,oe,me),V*1.1,Me,V*me*Gs)}else _(3)&&Ai(ye.f,"susto"),ce(ye,N,ye.x,wn(ye.z,-.25,1-Bs(-3*N)),V*.6,"sad")});let ae=(D-2.02)/.4;W.f.belt.visible=D<2.02,re.f.belt.visible=ae>=1,p.visible=ae>0&&ae<1,p.visible&&(p.position.set(wn(0,re.x,ae),1+5.2*ae*(1-ae),1.1),p.rotation.set(ae*6,ae*9,0)),_(1.62)&&x("dash",re.c),_(2.02)&&(x("hit",1),B(0,.4,.7),s.word(2,V*1.55*d.s,2.12,.5,.7,.65),W.f.poke(-6)),_(2.42)&&(x("pickup"),re.f.poke(5),o.u.uFlash.value=1,d.sv-=5,pe(0,1.1,.8,[Fe,Xe],14),F(0,.8));let ve=Math.ceil(d.goal*(D<2.02?1-(D+(d.vuelta?2.9:0))/5.4:1-us(0,D-2.42)/5.4));o.cuenta(ve+" s",_t[(D<2.02?W:re).c].soft)}},{T:5.4,libre:!0,f(N){let D=d.n,V=5.4;d.A.forEach((W,re)=>{let ae=d.reloj+re*V/D+(D<3?.9:0),ve=ae%V,ye=(ae-N)%V,ge=ye>ve?-1:ye,O=ot=>ge<ot&&ve>=ot,Ee=(D===2?[-1.3,1.3][re]:(re-1)*2.1)*d.s,me=re===1&&D===3?.4:-.2,We=-Ee*.09,oe=0;if(ve<.5){let ot=ve/.5;H(W,N,Ee,6.2*(1-ot*ot),me,We,{out:!0}),W.f.group.position.y=W.y}else if(ve<3.55)O(.5)&&(W.f.poke(-9),L(Ee,me,.8),s.dust(9,Ee,me,4),s.burst(10,Ee,.6,me,4.5,6,Al,1.7,.18,lt.CONF),d.vuelta<1&&x("slam"),F(Ee,.6)),ve<.72?H(W,N,Ee,0,me,We,{grounded:!0}):ce(W,N,Ee,me,We,"win");else if(ve<4.05){O(3.55)&&(Ai(W.f,"susto"),d.vuelta<1&&x("throw")),oe=ei(3.55,3.8,ve);let ot=fa(W.f,tt.uTime.value,N,{still:!1,gaze:null,look:0,on:Te});k(W,Ee,ot+.12*oe,me),W.f.group.rotation.set(0,We,0)}else{O(4.05)&&d.vuelta<1&&x("cae");let ot=ve-4.05;oe=ot<.62?1:1-ei(.62,.85,ot),ot<.7?H(W,N,Ee,.1-7.5*ot*ot,me,We+ot*5,{out:!0}):W.f.group.visible=!1}u.setMatrixAt(re,h.makeScale(1.12*oe+1e-4,1,.92*oe+1e-4).setPosition(Ee,.015+re*.002,me))}),u.count=D,u.instanceMatrix.needsUpdate=!0}}];function xe(N){d.A.forEach(D=>{let V=b(D),[W,re]=R(V);V?J(D,N,W,re,K(V)):ce(D,N,W,re,0,"win"),D.f.belt.visible=d.m===3&&!V}),o.reloj(`${d.goal}:00`,"#ffd21f"),o.cuenta(d.goal+" s",Xe),o.sg.setDrawRange(0,216),o.mano.rotation.z=0}let Qe=N=>{let D=N.f;D.group.rotation.set(0,D.yaw,0),D.group.visible=!0,D.belt.visible=!1,D.v.clip=null,D.v.kind=""},qt=()=>{d.A.forEach(N=>{N.x0=N.x,N.z0=N.z})};d.cast=N=>{let D=d.A;D.length===N.length&&N.every((V,W)=>D[W].c===V.c&&D[W].on===V.on)||(d.A=N.map((V,W)=>({c:V.c,on:V.on,j:V.j,f:i[V.c],x:(W-(N.length-1)/2)*2,y:0,z:0,x0:(W-(N.length-1)/2)*2,z0:0,br:0,hb:0,gh:V.on?0:.62,v:d.goal,q:{yaw:0}})),d.n=N.length,d.h=0,d.reinicia())},d.reinicia=()=>{d.t=0,d.pt=-1e-6,d.vuelta=0,d.reloj=0,d.pop=0,d.A.forEach(N=>{N.v=d.goal,Qe(N),(ma(N.y)>.4||ma(N.x)>3.4*d.s)&&(N.x=ks(N.x,-5,5),N.y=0)}),qt(),p.visible=!1,u.visible=d.m===4&&!r},d.set=(N,D,V,W)=>{let re=N!==d.m||W;if(d.goal=D||1,re){l.uMa.value=W?N:d.m,l.uMb.value=N,l.uCorte.value=W||r?9:0,d.m=N,o.E.forEach((ye,ge)=>ye.visible=ge===N),d.e=r?9:0,d.pe=-1e-6;let ae=zs[N],ve=c.u;ve.uA.value.set(ae.a),ve.uB.value.set(ae.b),ve.uC.value.set(ae.c),ve.uN.value.set(ae.n),y.set(ae.c),o.u.uFondo.value.set(ae.b).lerp(f.set(ae.n),.45),d.loud=!0,W||s.clear(),!W&&!r&&d.A.forEach(ye=>ye.hb=1)}else d.sv-=6,o.u.uFlash.value=.8,d.loud=!0,d.A.forEach(ae=>ae.v=d.goal);if(V>=0){let ae=d.A.findIndex(ve=>ve.j===V);ae>=0&&re&&(d.h=ae)}re?d.reinicia():N===0&&(d.vuelta%=d.goal)},d.sale=()=>{d.va=1e-6,d.push=0,o.u.uFlash.value=2,L(0,.3,1.4),F(0,1.6),d.A.forEach(N=>{Qe(N),N.x0=N.x,N.z0=N.z,N.y0=us(0,N.y),N.vis=!0}),p.visible=u.visible=!1,s.burst(36,0,1.6,-.6,8,9,Al,2,.2,lt.CONF)},d.stage=N=>{d.on!==N&&(d.on=N,a.visible=N,d.va=0,N||(d.A.forEach(D=>{Qe(D),D.f.group.rotation.set(0,0,0),D.f.plain(),D.f.sq=1,D.f.sqv=0}),d.A=[],p.visible=!1,s.clear()))};let De=new Jn,vt=new _s,Pt=[1,1],ne=(N,D,V,W)=>{let re=d.gi,ae=D*ui(re)+W*mn(re),ve=-D*mn(re)+W*ui(re);return vt.set(ae,V,ve).project(N),[(vt.x*.5+.5)*Pt[0],(.5-vt.y*.5)*Pt[1]]};return d.fit=(N,D,V,W)=>{let re=v[d.m],ae=mn(re.p),ve=ui(re.p),ye=RE(g.fov*Tn/360),ge=3.35,O=(Dr*ae+.36)*1.15,Ee=(N.height-W.hf-W.m)/(ge+O);N.width/Ee<6.4&&(Ee=N.width/6.4);let me=N.height-W.hf-W.m-Ee*O;d.gi=W.recto?0:re.g,c.G.rotation.y=d.gi,d.s=ks(N.width/Ee/7.4,.8,1.02),g.asp=D/V;let We=V/(2*ye*Ee),oe=(N.left+N.width/2)/D*2-1,ot=1-2*(N.top+me)/V;g.D=We,g.C.set(-oe*ye*g.asp*We,We*ae-ot*ye*We*ve,We*ve+ot*ye*We*ae),g.L.set(g.C.x,g.C.y-We*ae,g.C.z-We*ve),l.uRes.value.set(D,V),Pt[0]=D,Pt[1]=V,De.fov=g.fov,De.aspect=g.asp,De.position.copy(g.C),De.up.set(0,1,0),De.lookAt(g.L),De.updateProjectionMatrix(),De.updateMatrixWorld();let[ke,Ze]=ne(De,-3,-.9,Dr),[I,T]=ne(De,3,-.9,Dr);g.rq=(W.recto?-.0524:-.022)-Math.atan2(T-Ze,I-ke);let Y=Rn=>{let fs=1-2*Rn/V;return g.C.y+(g.C.z-Cu)/(ae*fs*ye+ve)*(ve*fs*ye-ae)},le=Y(N.top),te=le-Y(N.top+N.height),_e=N.width/V*2*ye*(g.C.z-Cu),[Se,ie,se]=PE[d.m],Ae=.03+ma(g.rq)*.35,qe=ks((me-LE[d.m]*Ee)/N.height-Ae,.2,.52);d.ek=va(qe*te/(Se+ie),.4*_e/se),d.ey=le-Ae*te-Se*d.ek,De.rotateZ(g.rq),De.updateMatrixWorld();let z=Dr+.02,ee=-.42,fe=(Rn,fs,ds,eh)=>{for(let ic=0;ic<5;ic++){let sc=Rn(fs),dr=Rn(ds),rc=fs+(eh-sc)*(ds-fs)/(dr-sc||1);if(fs=ds,ds=rc,ma(Rn(ds)-eh)<.2)break}return ds},be=N.top+N.height-W.m,Re=us(...(W.recto?[N.left+N.width/2]:[W.L,W.R]).map(Rn=>{let fs=ks((Rn-N.left-N.width/2)/Ee,.3-rr,rr-.3);return fe(ds=>ne(De,fs,ds,z)[1],-.8,-1.4,be)})),Le=(ee+Re)/2,ft=us(-rr+.3,fe(Rn=>ne(De,Rn,Le,z)[0],-2,-1,W.L)),de=va(rr-.3,fe(Rn=>ne(De,Rn,Le,z)[0],1,2,W.R)),[Lt,et]=ne(De,0,ee,z),[Ne,Ft]=ne(De,0,Re,z),An=Math.hypot(Lt-Ne,et-Ft)/(ee-Re);(!W.fijo||!d.fal)&&(d.fal={xl:ft,xr:de,yt:ee,yb:Re,zf:z,w:Math.round((de-ft)*An),h:Math.round((ee-Re)*An)})},d.letrero=(N,D)=>{let V=d.fal;if(!V)return"";let[W,re]=ne(N,V.xl,V.yt,V.zf),[ae,ve]=ne(N,V.xr,V.yt,V.zf),[ye,ge]=ne(N,V.xr,V.yb,V.zf),[O,Ee]=ne(N,V.xl,V.yb,V.zf),me=ae-ye,We=O-ye,oe=W-ae+ye-O,ot=ve-ge,ke=Ee-ge,Ze=re-ve+ge-Ee,I=me*ke-We*ot||1,T=(oe*ke-We*Ze)/I,Y=(me*Ze-oe*ot)/I,le=V.w,te=V.h,_e=[(ae-W+T*ae)/le,(ve-re+T*ve)/le,0,T/le,(O-W+Y*O)/te,(Ee-re+Y*Ee)/te,0,Y/te,0,0,1,0,W,re,0,1];return`translateY(${-D}px) matrix3d(${_e.map(Se=>+Se.toFixed(7)).join()})`},d.brinca=()=>d.A.forEach(N=>{r||(N.hb=1)}),d.update=(N,D,V)=>{let W=Oe[d.m],re=va(D,.033),ae=o.E[d.m];i.forEach(I=>{d.A.some(T=>T.f===I)||(I.group.visible=!1)}),d.pe=d.e,d.e+=D;let ve=.24,ye=va(1,d.e/ve);if(d.pe<ve&&d.e>=ve&&!r){d.sv=-9,t.boom(.5),L(0,-1,1.5),F(0,1.5),t.S("slam"),d.m===0?t.S("bell",1):d.m===1?[0,1].forEach(()=>t.S("clock")):d.m===2?t.S("latido"):d.m===3?t.S("pickup"):t.S("join",0),o.u.uFlash.value=1.4;for(let I=0;I<16;I++){let T=I/16*Gs;s.p(ui(T)*1.4,d.ey+mn(T)*1.3,Cu+.7,ui(T)*5,mn(T)*5,2,I%2?zs[d.m].c:Xe,.45,.36,lt.STAR)}}d.sv+=(1-d.sq)*240*re,d.sv*=Bs(-9*re),d.sq=ks(d.sq+d.sv*re,.55,1.5);let ge=r?0:1,O=d.ek/Math.sqrt(d.sq),Ee=mn(N*.9)*.035*ge;ae.position.set(0,d.ey+(1-ye*ye)*7,Cu),ae.rotation.set(0,mn(N*.6)*.16*ge,Ee),ae.scale.set(O,d.ek*d.sq,O),o.u.uFlash.value=us(0,o.u.uFlash.value-D*1.7),d.lat=us(0,d.lat-D*2.6),l.uLat.value=d.lat,l.uCorte.value+=D,d.pop=us(0,(d.pop||0)-D*2.2),c.u.uOnda.value.z+=D;let me=c.cu.uOla.value;me.y+=D,d.emo+=((r?.04:.1)-d.emo)*(1-Bs(-.9*D)),c.cu.uEmo.value+=(d.emo-c.cu.uEmo.value)*(1-Bs(-7*D)),c.cu.uTinte.value.lerp(y,1-Bs(-6*D));let We=d.m===0?ks((d.t-1.42)/.2,0,1)*(1-ei(1.62,2.3,d.t)):0;if(o.mazo.position.set(2.05,1.35,.9),o.mazo.rotation.set(0,-.5,-.95+We*1.15),d.A.forEach(I=>{I.hb=us(0,I.hb-D*2.6),I.br=mn(I.hb*Tn)*.75;let T=I===(d.m===3&&d.t>2.2?m(1):m(0));I.gh+=((I.on?d.m===4||d.va||T?0:.09:.62)-I.gh)*(1-Bs(-7*D)),I.f.ghost(I.gh<.01?0:I.gh);let Y=_t[I.c];I.f.u.uGC.value.set(zs[d.m].n),I.f.u.uBC.value.set(Y.main).multiplyScalar(T?.7:.85),I.f.u.uRim.value.copy(w).multiplyScalar(.95)}),d.va){d.va+=D;let I=ei(0,.22,d.va);d.push=ei(0,.62,d.va),d.A.forEach((T,Y)=>{let le=(Y-(d.n-1)/2)*1.9*d.s,te=Y===d.n>>1&&d.n===3?.9:.6;I<1?H(T,D,wn(T.x0,le,I),wn(T.y0,0,I),wn(T.z0,te,I),0,{corre:6}):ce(T,D,le,te,-le*.12,"win")})}else if(r)xe(D);else{if(d.pt=d.t,d.t+=D,d.reloj+=D,d.t>=W.T){if(d.t-=W.T,d.pt=-1e-6,d.m===2){let I=m(0);I.v=I.v>1?I.v-1:d.goal}d.h=(d.h+1)%d.n,d.vuelta++,d.vuelta>=2&&(d.loud=!1),qt()}D>0&&W.f(D)}d.m===0&&o.foquitos(d.goal,r?1:Oe[0].marca(),"#ffe27a",d.pop),d.m===2&&o.corazones(d.goal,r?d.goal:Oe[2].marca(),"#fff3cf",d.pop);let oe=d.m===3&&d.t>2.2&&!r?m(1):d.m===4?null:m(0),ot=oe&&oe.f.group.visible&&oe.y>-.3&&oe.z>-1.5?1:0,ke=c.u.uFoco.value;ot&&(M.x+=(oe.x-M.x)*(1-Bs(-9*D)),M.y+=(oe.z-M.y)*(1-Bs(-9*D))),ke.set(A(M.x,M.y),C(M.x,M.y),ke.z+(ot-ke.z)*(1-Bs(-8*D))),c.ru.uA.value.set(M.x,.02,M.y),c.ru.uB.value.set(M.x*.4-1.2,7,-3.4),c.ru.uK.value=.1*ke.z,c.ru.uR.value=1.25,c.ru.col.value.copy(y).lerp(w,.5);for(let I=0;I<3;I++){let T=s.tags[I],Y=d.A.find(le=>le.on&&le.j===I);T.visible=!!Y&&Y.f.group.visible&&Y.y>-.4&&Y.y<.42&&Y.z>-1.6&&!d.va,T.visible&&(T.scale.setScalar(.36*(r?1:1-ei(2.7,3,d.reloj))),T.position.set(Y.x,Y.f.group.position.y+2.28,Y.z))}if(r)return;let Ze=4.6;d.m===1?Vn()<D*6&&s.p((Vn()-.5)*Ze*2,.4+Vn()*3.4,-2.6-Vn()*1.4,(Vn()<.5?-1:1)*14,0,0,zs[1].c,.4,.1,lt.WIND):d.m===2?Vn()<D*4&&s.p((Vn()-.5)*Ze*2,5,-4.2+Vn()*2.6,(Vn()-.5)*.6,-.7,0,["#ff9a1f","#ffc213","#ff5fa8"][Vn()*3|0],3.6,.15+Vn()*.08,lt.CONF):d.m===4&&Vn()<D*6&&s.p((Vn()-.5)*Ze*2,5,-4.2+Vn()*2.6,0,-.9,0,Al[Vn()*6|0],3.4,.16+Vn()*.08,lt.CONF),Vn()<D*(d.emo*14-1)&&s.p((Vn()-.5)*17,.2+Vn()*2.6,-9.5-Vn()*6,0,0,0,"#fffbe8",.2,.4+Vn()*.4,lt.STAR)},d.centra=N=>{S.set(0,d.ey,Cu).project(N),l.uCen.value.set(S.x*.5+.5,S.y*.5+.5)},d.calienta=N=>{a.visible=N,o.E.forEach(D=>D.visible=N),u.visible=p.visible=N,N&&(o.foquitos(1,1,Fe,0),o.corazones(1,1,Fe,0),u.count=1,u.setMatrixAt(0,h.identity()))},d.NUM=Oe,d.em=o,d.sky=l,d.ring=c,d}var Fr=[{id:"original",name:"Original",price:0,r:0},{id:"rayo",name:"Rayo",price:0,r:0,c:["#1fc26a","#e4ffd4","#43163c"],full:1,m:1,who:1},{id:"dona",name:"Dona",price:150,r:1,c:["#74303a","#ffe6c9","#3d1420"],full:1,m:1,who:0},{id:"sarape",name:"Sarape",price:200,r:1,c:["#d8202f","#fff3df","#0c5f6c"],m:2,who:4},{id:"talavera",name:"Talavera",price:250,r:1,c:["#f3f6ff","#dbe6ff","#1c3fb4"],full:1,m:1,who:5},{id:"medianoche",name:"Medianoche",price:300,r:2,c:["#2b2670","#ffe79a","#120e3a"],full:1,m:1,who:2},{id:"flamas",name:"Flamas",price:400,r:2,c:["#33202e","#ffd9a0","#c4231f"],full:1,m:2,who:4},{id:"alebrije",name:"Alebrije",price:500,r:2,c:["#e3177d","#ffe98a","#0a8f97"],full:1,m:1,who:3},{id:"oro",name:"Oro macizo",price:900,r:3,c:["#ffc21f","#fff7cf","#a35c06"],full:1,m:1,who:0}],Or=[{id:"brazos",name:"Brazos arriba",price:0,r:0,who:1,at:.45},{id:"cumbia",name:"Cumbia",price:0,r:0,who:3,at:.3},{id:"forzudo",name:"Forzudo",price:120,r:1,who:4,at:.5},{id:"trompo",name:"Trompo",price:200,r:1,who:0,at:.08},{id:"lagartijas",name:"Lagartijas",price:280,r:2,who:2,at:.2},{id:"maroma",name:"Maroma",price:400,r:3,who:5,at:.62}],pm=["Com\xFAn","Raro","\xC9pico","Leyenda"],zr=[["#f6ead0","#ead9b2","#f6ead0"],["#46aefc","#1878dc","#0c3f8c"],["#bb58ff","#8a2be2","#430f80"],["#ffd83d","#ffae00","#8a4300"]],Il={id:"feria",name:"Paquete Feria",t:["alebrije","sarape"],f:["trompo"],off:.78,cast:[{c:3,t:"alebrije",p:["fest","cumbia",.3],yaw:.1,d:9.4,y:1.3},{c:4,t:"sarape",p:["fest","forzudo",.5],x:-1.25,z:-.9,yaw:.3},{c:0,t:"alebrije",p:["gesto",0,.5],x:1.25,z:-.9,yaw:-.35}]},or=n=>Fr.find(e=>e.id===n)||Fr[0],po=n=>Or.find(e=>e.id===n)||Or[0],Nn=256,Ur=(n,e,t,i,s,r)=>{n.save(),n.translate(e*Nn,t*Nn),n.rotate(i),n.scale(s*Nn,s*Nn),r(n),n.restore()},fo=(n,e,t)=>{n.fillStyle=t,n.beginPath(),e.forEach(([i,s],r)=>n[r?"lineTo":"moveTo"](i,s)),n.closePath(),n.fill()},ar=(n,e,t,i,s)=>{n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,7),n.fill()},Kv=(n,e,t=5,i=.45)=>fo(n,Array.from({length:t*2},(s,r)=>{let a=r*Math.PI/t-Math.PI/2,l=r%2?i:1;return[Math.cos(a)*l,Math.sin(a)*l]}),e),Qv=(n,e,t,i,s,r)=>{n.strokeStyle=r,n.lineWidth=s,n.lineJoin="miter",n.beginPath();for(let a=-1;a<=i*2+1;a++)n.lineTo(a/(i*2)*Nn,e+(a&1?t:0));n.stroke()},ey={rayo(n){for(let[e,t,i,s]of[[.24,.25,-.35,.17],[.74,.2,.4,.15],[.5,.54,.05,.18],[.19,.78,.5,.15],[.81,.79,-.3,.17]])Ur(n,e,t,i,s,r=>fo(r,[[.25,-1],[-.55,.12],[-.02,.12],[-.3,1],[.58,-.22],[.06,-.22]],"#43163c"))},dona(n){let e=["#38d67f","#ffd84a","#ff8fc0","#f6ead0"];n.lineCap="round";for(let t=0;t<17;t++){let i=.1+t*.618%1*.8,s=.09+t/17*.86;Ur(n,i,s,t*2.1,.052,r=>{r.strokeStyle=e[t%4],r.lineWidth=.62,r.beginPath(),r.moveTo(-.7,0),r.lineTo(.7,0),r.stroke()})}},sarape(n){let e=0;for(let[t,i]of[[30,"#ffc213"],[10,gt],[34,"#ff4b97"],[8,"#fff3df"],[38,"#0f8a96"],[10,gt],[26,"#ff7417"],[8,"#fff3df"],[40,"#2a4be0"],[12,"#ffc213"],[40,"#d8202f"]])n.fillStyle=i,n.fillRect(0,e,Nn,t+.5),e+=t;Qv(n,84,26,5,7,"#ffc213"),Qv(n,166,24,5,7,"#fff3df")},talavera(n){let e="#1c3fb4";Ur(n,.5,.5,0,.36,t=>{for(let i=0;i<8;i++)t.save(),t.rotate(i*Math.PI/4),t.fillStyle=i%2?"#5b86ee":e,t.beginPath(),t.ellipse(0,-.6,.2,.4,0,0,7),t.fill(),t.restore();ar(t,0,0,.27,Fe),ar(t,0,0,.12,e)});for(let[t,i]of[[.12,.12],[.88,.12],[.12,.88],[.88,.88]])Ur(n,t,i,Math.PI/4,.085,s=>{fo(s,[[-1,-1],[1,-1],[1,1],[-1,1]],e),fo(s,[[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]],Fe)});for(let[t,i]of[[.5,.06],[.5,.94],[.06,.5],[.94,.5]])ar(n,t*Nn,i*Nn,8,"#5b86ee")},medianoche(n){for(let[e,t,i,s]of[[.27,.28,.2,.13],[.75,.22,-.3,.09],[.62,.63,.1,.15],[.2,.78,-.2,.09]])Ur(n,e,t,i,s,r=>Kv(r,Fe));for(let[e,t,i]of[[.5,.1,5],[.9,.45,6],[.44,.44,4],[.1,.52,5],[.4,.9,6],[.87,.86,5]])ar(n,e*Nn,t*Nn,i,"#cfd2ff")},flamas(n){let e=(t,i,s)=>{n.fillStyle=s,n.beginPath(),n.moveTo(-20,Nn);for(let r=0;r<2;r++){let a=r*128,l=r?.8:1;n.lineTo(a+64-i,Nn),n.bezierCurveTo(a+64-i*1.15,Nn-t*l*.45,a+58,Nn-t*l*.5,a+74,Nn-t*l),n.bezierCurveTo(a+78,Nn-t*l*.6,a+64+i*1.2,Nn-t*l*.5,a+64+i,Nn)}n.closePath(),n.fill()};e(158,66,"#e8301f"),e(116,48,"#ff8a12"),e(72,28,Fe)},alebrije(n){for(let[e,t,i,s,r]of[[.26,.27,.15,"#12c3b6",Fe],[.73,.7,.16,Fe,"#2a4be0"],[.77,.23,.1,"#ff8a12",Xe],[.22,.77,.11,"#b6f03c","#5b2fd2"]])Ur(n,e,t,0,i,a=>{for(let l=0;l<9;l++)ar(a,Math.cos(l*.698)*.98,Math.sin(l*.698)*.98,.17,Xe);ar(a,0,0,.74,s),ar(a,0,0,.42,r),ar(a,0,0,.17,gt)});Ur(n,.5,.5,.78,.13,e=>{fo(e,[[0,-1],[.45,0],[0,1],[-.45,0]],"#12c3b6"),fo(e,[[0,-.5],[.22,0],[0,.5],[-.22,0]],Fe)});for(let[e,t]of[[.5,.09],[.92,.48],[.5,.91],[.08,.52]])ar(n,e*Nn,t*Nn,7,Fe)},oro(n){for(let[e,t,i,s]of[[.28,.3,-.12,.17],[.72,.72,.14,.17]])Ur(n,e,t,i,s,r=>{fo(r,[[-.9,.62],[-1,-.5],[-.45,.05],[0,-.8],[.45,.05],[1,-.5],[.9,.62]],"#fff7cf"),r.fillStyle="#c4790c",r.fillRect(-.9,.36,1.8,.16)});for(let[e,t]of[[.75,.25],[.25,.77]])Ur(n,e,t,0,.1,i=>Kv(i,"#fffbe6",4,.32));for(let[e,t]of[[.5,.08],[.5,.5],[.08,.52],[.92,.5],[.5,.93]])ar(n,e*Nn,t*Nn,5,"#c4790c")}},dm={};function mm(n){if(!ey[n])return null;if(dm[n])return dm[n];let e=document.createElement("canvas");e.width=e.height=Nn,ey[n](e.getContext("2d"));let t=new _i(e);return t.colorSpace=ln,t.wrapS=t.wrapT=Yo,t.generateMipmaps=!0,t.minFilter=Tr,dm[n]=t}var Mt={hip:0,torso:1,head:2,armL:3,armR:4,legL:5,legR:6,cape:7,eyeL:8,eyeR:9,pupL:10,pupR:11,brow:12,jaw:13,earL:14,earR:15,tail:16,foreL:17,foreR:18},ty=19,zn=(n,e)=>Mt[e+(n<0?"L":"R")],xt=1.42,Od=.52,ny=new U(0,0,1);function lr(n,e,t=1){let i=new U(Math.sin(n)*Math.cos(e),Math.sin(e),Math.cos(n)*Math.cos(e));return{p:[i.x*Od*1.04*t,xt+i.y*Od*.96*t,i.z*Od*.98*t],n:i}}function Gt(n,e,t,i,s,r,a,l=0,o=.97,c=we(1,24,16),u=Mt.head){let h=lr(e,t,o),f=new kn().setFromUnitVectors(ny,h.n);f.multiply(new kn().setFromAxisAngle(ny,l)),n.add(c,i,{p:h.p,quat:f,s:[s,r,a],bone:u})}function iy(n,e,t,i=1.035){let a=[],l=(h,f)=>{let p=h/9,g=f/40*Math.PI*2,[d,v]=t(Math.cos(g),Math.sin(g));return lr(d*p,v*p,i-.07*p**7).p};for(let h=0;h<9;h++)for(let f=0;f<40;f++){let p=l(h,f),g=l(h+1,f),d=l(h+1,f+1),v=l(h,f+1);a.push(...p,...g,...d),h&&a.push(...p,...d,...v)}let o=new Sn;o.setAttribute("position",new Et(a,3));let c=new Float32Array(a.length),u=new U;for(let h=0;h<a.length;h+=3)u.set(a[h],a[h+1]-xt,a[h+2]).normalize(),c[h]=u.x,c[h+1]=u.y,c[h+2]=u.z;o.setAttribute("normal",new In(c,3)),n.add(o,e,{bone:Mt.head})}function Pl(n,e,t,i,s=e.skin){let k=_t.indexOf(e),S=(r,p,c,h,q=[1,1,1],z=[0,0,0])=>n.add(we(r,22,16),c,{p,s:q,r:z,bone:h}),T=(q,r0,r1,c,h)=>n.add(Hi(q,r0,r1,8,18),c,{bone:h}),H=Mt.hip,C=Mt.torso;
n.add(so([[0,-.3],[.19,-.295],[.27,-.27],[.325,-.2],[.345,-.09],[.34,0]],36),t,{p:[0,.62,0],s:[1,1,.86],bone:H});
n.add(so([[.32,0],[.335,.08],[.385,.18],[.445,.29],[.44,.37],[.385,.45],[.275,.505],[.14,.532],[0,.54]],40),s,{p:[0,.6,0],s:[1,1,.82],bone:C});
n.add(Ge(.353,.353,.09,36),gt,{p:[0,.61,0],s:[1,1,.87],bone:C});
n.add(Ge(.095,.095,.04,20),e.soft,{p:[0,.61,.31],r:[Math.PI/2,0,0],s:[1.25,1,.85],bone:C});S(.045,[0,.61,.335],e.main,C,[1,1,.45]);
for(let r of[-1,1]){let A=r<0?Mt.armL:Mt.armR,F=zn(r,"fore"),L=r<0?Mt.legL:Mt.legR;
if(k!==3){S(.17,[r*.16,.915,.295],s,C,[1.12,.68,.4],[0,r*.3,r*.1]);for(let y of[.78,.71])S(.062,[r*.072,y,.31],s,C,[1,.62,.35])}
T([[r*.345,.6,0],[r*.338,.48,0],[r*.28,.36,0]],.026,.018,e.soft,H);
S(.175,[r*.455,.995,0],e.skin,A);T([[r*.46,.99,0],[r*.535,.87,.01],[r*.548,.755,.02]],.145,.105,e.skin,A);S(.122,[r*.522,.875,.035],e.skin,A,[1,1.2,1]);S(.108,[r*.548,.755,.02],e.skin,A);
T([[r*.548,.755,.02],[r*.565,.69,.028],[r*.582,.62,.038]],.108,.138,e.skin,F);
n.add(Ge(.146,.152,.1,24),e.soft,{p:[r*.584,.632,.037],r:[0,0,r*.2],bone:F});n.add(Ge(.154,.154,.024,24),gt,{p:[r*.584,.632,.037],r:[0,0,r*.2],bone:F});
S(.175,[r*.6,.5,.055],e.main,F,[.97,.92,1.04]);for(let j of[-1,0,1])S(.063,[r*.6+j*.085,.44,.19-Math.abs(j)*.02],e.main,F);
T([[r*.5,.57,.1],[r*.462,.52,.19],[r*.49,.455,.235]],.07,.056,e.main,F);S(.056,[r*.49,.455,.235],e.main,F);
T([[r*.175,.52,0],[r*.18,.44,.008],[r*.18,.34,.005]],.168,.138,t,L);S(.138,[r*.18,.34,.005],t,L);S(.105,[r*.18,.355,.11],e.soft,L,[1,1.1,.5]);
n.add(so([[.13,0],[.142,.06],[.168,.17],[.176,.23]],28),i,{p:[r*.18,.08,0],bone:L});n.add(Ge(.19,.182,.05,28),e.soft,{p:[r*.18,.312,0],bone:L});
S(.18,[r*.185,.11,.07],i,L,[.95,.66,1.4]);n.add(Ge(.172,.176,.045,28),gt,{p:[r*.185,.026,.07],s:[1,1,1.42],bone:L});
for(let y of[.17,.215,.26])n.add(ua(.012,.075,8),e.soft,{p:[r*.18,y,.176],r:[0,0,Math.PI/2],bone:L});
S(.052,[r*.21,1.095,.19],e.soft,C,[1,1,.6]);
if(k===0)for(let j=0;j<3;j++)n.add(fn(.05,.17-j*.03,12),e.deep,{p:[r*(.56+j*.04),1.08-j*.1,-.03],r:[0,0,-r*(.7+j*.35)],bone:A});
if(k===1)for(let j=0;j<5;j++)n.add(fn(.017,.11,6),"#fff3c4",{p:[r*(.5+j%3*.07),1.15-j*.055,(j%2-.5)*.14],r:[(j%2-.5)*.9,0,-r*(.4+j*.25)],bone:A});
if(k===2)for(let j=0;j<3;j++)S(.1,[r*(.55+j*.045),1.07-j*.095,0],j%2?e.soft:e.main,A,[.55,1.25,1],[0,0,r*.55]);
if(k===4)for(let[x,y,z]of[[.6,1.05,.06],[.57,.92,.11],[.5,1.14,.08]])S(.042,[r*x,y,z],e.deep,A,[.7,1,.6])}
if(k===3)for(let j=0;j<22;j++){let u=j/22*6.2832;S(.095,[Math.sin(u)*.345,.53,Math.cos(u)*.3],j%2?e.soft:e.deep,H,[.9,.8,.65],[0,u,0])}
if(k===5)for(let j=-3;j<=3;j++)n.add(fn(.055,.17-Math.abs(j)*.018,10),e.soft,{p:[j*.065,1.055-Math.abs(j)*.012,.27-j*j*.008],r:[Math.PI+.35,0,j*.12],bone:C})}
function Ll(n,e){n.add(we(Od,44,32),e,{p:[0,xt,0],s:[1.04,.96,.98],bone:Mt.head});for(let j=0;j<5;j++){let y=.42-j*.2;for(let r of[-1,1])Gt(n,Math.PI,y,gt,.1,.017,.022,r*.6,1.005)}}
function Lu(n,e,t,i,s,r,a,l,o=.45,c="#fffaf0"){Gt(n,e*t,i,l,s*1.32,r*1.28,.05,-e*a,.985),Gt(n,e*t,i,gt,s*1.13,r*1.12,.052,-e*a,.992);let u=zn(e,"eye"),h=zn(e,"pup"),f=()=>we(1,24,16);Gt(n,e*t,i,c,s,r,.06,-e*a,1,f(),u),Gt(n,e*(t-.05),i-.02,gt,s*o,s*o*1.15,.05,0,1.055,f(),h),Gt(n,e*(t-.05)+.05,i+.07,"#ffffff",s*.15,s*.15,.03,0,1.11,f(),h),Gt(n,e*(t-.05)-.035,i-.055,"#ffffff",s*.075,s*.075,.02,0,1.112,f(),h)}function Nl(n,e,t){let i=new jn(.86,.95,6,5),s=i.attributes.position;for(let l=0;l<s.count;l++){let o=s.getX(l),c=s.getY(l),u=(.475-c)/.95;s.setX(l,o*(.75+u*.6)),s.setZ(l,-.04-Math.cos(o*3)*.1*(1-u)-Math.sin(o*11)*.045*u-u*.1)}i.computeVertexNormals(),n.add(i,t,{p:[0,.6,-.3],bone:Mt.cape});let r=i.toNonIndexed(),a=r.attributes.position;for(let l=0;l<a.count;l+=3){let o=a.getX(l),c=a.getY(l),u=a.getZ(l);a.setXYZ(l,a.getX(l+1),a.getY(l+1),a.getZ(l+1)),a.setXYZ(l+1,o,c,u)}r.computeVertexNormals(),n.add(r,e,{p:[0,.6,-.315],bone:Mt.cape})}var ry=[n=>{let e=_t[0];Pl(n,e,e.main,e.deep),Ll(n,e.main),Nl(n,e.deep,e.soft);for(let t of[-1,1])for(let i=0;i<3;i++){let s=.62-i*.52,r=t*.44,a=xt+Math.sin(s)*.4,l=.52-Math.abs(i-.6)*.06,o=r+t*Math.cos(s)*l,c=a+Math.sin(s)*l+.1;n.add(Hi([[r,a,-.05],[r+t*Math.cos(s)*l*.5,a+Math.sin(s)*l*.45,-.12],[o,c,-.1]],.085,.03),e.deep,{bone:zn(t,"ear")});for(let u=1;u<=4;u++)for(let h of[-1,1]){let f=u/4.4,p=r+(o-r)*f,g=a+(c-a)*f;n.add(fn(.05,.19,5),"#ff86b8",{p:[p+h*-Math.sin(s)*.075*t,g+h*Math.cos(s)*.075,-.11],r:[0,0,t*s+(h>0?0:Math.PI)-t*.5*h],bone:zn(t,"ear")})}}Gt(n,0,-.38,e.soft,.36,.2,.07,0,.95),Lu(n,-1,.5,.14,.13,.16,.25,e.soft),Lu(n,1,.5,.14,.13,.16,.25,e.soft),n.add(Hi([-.55,-.3,0,.3,.55].map(t=>lr(t,-.42+t*t*.62,1.09-t*t*.12).p),.03,.03,12,6),gt,{bone:Mt.head}),Gt(n,0,-.6,"#7d1030",.17,.12,.05,0,1,we(1,14,10),Mt.jaw),Gt(n,0,-.68,"#ff7fa8",.09,.05,.05,0,1.035,we(1,10,8),Mt.jaw);for(let t of[-1,1])n.add(Hi([[.12,.42],[.3,.72],[.34,1.05],[.2,1.35]].map(i=>lr(t*i[0],i[1],1).p),.06,.03,9,6),e.deep,{bone:Mt.head});for(let[t,i,s]of[[0,.62,.05],[0,.88,.042],[0,1.12,.034]])Gt(n,t,i,e.soft,s,s,.03,0,1,we(1,9,7))},n=>{let e=_t[1];Pl(n,e,e.main,e.deep),Ll(n,e.main),Nl(n,e.deep,"#e3264a");let t=(i,s,r,a,l)=>{let o=Math.abs(i)>.2?zn(i,"ear"):Mt.head;n.add(we(1,16,10),e.main,{p:[i,s,-.06],s:[r,a,.12],r:[0,0,l],bone:o});for(let c=0;c<6;c++){let u=c*1.05+.3,h=.62,f=Math.cos(u)*r*h,p=Math.sin(u)*a*h;n.add(fn(.018,.12,5),"#fff3c4",{p:[i+f*Math.cos(l)-p*Math.sin(l),s+f*Math.sin(l)+p*Math.cos(l),.09],r:[1.35,0,0],bone:o})}};t(-.5,xt+.44,.23,.32,.6),t(.5,xt+.44,.23,.32,-.6),t(.02,xt+.7,.2,.28,.08);for(let[i,s]of[[-.68,.72],[.68,.72],[.05,1]]){let r=Math.abs(i)>.2?zn(i,"ear"):Mt.head;n.add(ua(.075,.08,9),"#e3264a",{p:[i,xt+s,-.06],r:[0,0,-i*.8],bone:r}),n.add(fn(.08,.1,6),"#ffb21a",{p:[i*1.1,xt+s+.12,-.06],r:[Math.PI,0,-i*.8],bone:r})}Lu(n,-1,.42,.2,.15,.125,-.38,e.soft),Lu(n,1,.42,.2,.15,.125,-.38,e.soft);for(let i of[-1,1])n.add(Hi([[.1,.36],[.4,.56],[.78,.55]].map(s=>lr(i*s[0],s[1],1.03).p),.055,.03,8,6),gt,{bone:Mt.brow});for(let i of[-1,1])n.add(Hi([[i*.02,xt-.15,.53],[i*.18,xt-.23,.5],[i*.34,xt-.2,.42],[i*.46,xt-.06,.32]],.085,.015,9),gt,{bone:Mt.head});Gt(n,0,-.55,e.skin,.13,.055,.05,0,1),Gt(n,0,-.62,"#7d1030",.15,.1,.05,0,1.02,we(1,14,10),Mt.jaw),Gt(n,0,-.52,"#fffaf0",.09,.025,.05,0,1.05,we(1,10,6),Mt.jaw);for(let i=0;i<26;i++){let s=.9+i*2.39%4.4,r=-.5+i*.618%1*1.6,a=lr(s,r,1.03);n.add(fn(.02,.13,5),"#fff3c4",{p:a.p,quat:new kn().setFromUnitVectors(new U(0,1,0),a.n),bone:Mt.head})}},n=>{let e=_t[2];Pl(n,e,e.main,e.deep),Ll(n,e.main),Nl(n,e.main,e.deep);for(let t of[-1,1]){n.add(fn(.17,.52,7),e.main,{p:[t*.36,xt+.55,-.02],r:[-.1,0,-t*.5],s:[1,1,.55],bone:zn(t,"ear")}),n.add(fn(.09,.34,6),e.soft,{p:[t*.355,xt+.52,.055],r:[-.05,0,-t*.5],s:[1,1,.45],bone:zn(t,"ear")}),Gt(n,t*.42,.1,e.deep,.265,.265,.05,0,.96),Gt(n,t*.42,.1,e.soft,.235,.235,.06,0,.98),Gt(n,t*.4,.1,"#ffc213",.165,.165,.055,0,1.02,we(1,14,10),zn(t,"eye")),Gt(n,t*.38,.09,gt,.095,.105,.05,0,1.08,we(1,14,10),zn(t,"pup")),Gt(n,t*.38+.06,.18,"#fff",.03,.03,.03,0,1.15,we(1,10,8),zn(t,"pup"));for(let i=0;i<4;i++)Gt(n,t*(.95+i*.16),.5-i*.27,e.soft,.035,.1,.03,t*.7,1,we(1,7,5));n.add(Hi([[t*.06,xt+.2,.53],[t*.25,xt+.34,.45],[t*.42,xt+.42,.3]],.05,.03),e.deep,{bone:Mt.brow})}n.add(fn(.1,.27,6),"#ff8a12",{p:[0,xt-.08,.56],r:[Math.PI-.35,0,0],s:[1,1,.9],bone:Mt.head}),n.add(fn(.075,.2,6),"#e0660a",{p:[0,xt-.2,.5],r:[Math.PI-.1,0,0],bone:Mt.jaw});for(let t=0;t<3;t++)for(let i=-2;i<=2;i++)n.add(we(1,7,5),t%2?e.soft:"#ffc213",{p:[i*.17*(1+t*.22)+t%2*.05,.84-t*.24,-.41-t*.045],s:[.055,.09,.03],bone:Mt.cape})},n=>{let e=_t[3];Pl(n,e,e.main,e.deep,e.main),Ll(n,e.main),Nl(n,e.deep,"#ff4b97"),iy(n,e.soft,(i,s)=>[i*(.98+Math.min(0,s)*.36),s>0?s*.72:s*.86]);for(let i of[-1,1]){for(let s=0;s<8;s++){let r=s*.785;Gt(n,i*.42+Math.cos(r)*.29,.12+Math.sin(r)*.29,s%2?"#ff4b97":"#ffc213",.06,.06,.04,0,1,we(1,8,6))}Gt(n,i*.42,.12,gt,.145,.15,.06,0,1.02),Gt(n,i*.4,.11,"#ffffff",.068,.076,.04,0,1.085,we(1,14,10),zn(i,"pup")),Gt(n,i*.39,.1,gt,.03,.036,.03,0,1.13,we(1,10,8),zn(i,"pup")),Gt(n,i*.055,-.17,gt,.034,.06,.03,i*.35,1.05,we(1,8,6)),Gt(n,i*.72,-.3,"#ff4b97",.055,.055,.03,0,1,we(1,9,7))}n.add(Hi([-.5,-.25,0,.25,.5].map(i=>lr(i,-.5+i*i*.5,1.07-i*i*.1).p),.022,.022,12,5),gt,{bone:Mt.head});for(let i of[-.36,-.18,0,.18,.36])Gt(n,i,-.5+i*i*.5,gt,.013,.05,.02,0,1.07-i*i*.1,we(1,6,5));Gt(n,0,-.62,gt,.15,.1,.05,0,1.03,we(1,14,10),Mt.jaw),Gt(n,0,-.56,e.soft,.1,.022,.05,0,1.06,we(1,10,6),Mt.jaw);let t=["#d8202f","#ff7417","#ff4b97","#ffc213","#d8202f"];for(let i=0;i<5;i++){let s=-.92+i*.46,r=Math.sin(s)*.54,a=xt+.36+Math.cos(s)*.16,l=.12+Math.cos(s)*.1,o=i===2?.17:.14;for(let c=0;c<6;c++){let u=c*1.047;n.add(we(1,8,6),t[i],{p:[r+Math.cos(u)*o*.72,a+Math.sin(u)*o*.72,l],s:[o*.56,o*.56,o*.42],bone:Mt.head})}n.add(we(o*.42,9,7),i===3?"#d8202f":"#ffc213",{p:[r,a,l+o*.38],bone:Mt.head})}for(let i of[-1,1])n.add(we(1,8,6),"#17a34f",{p:[i*.62,xt+.3,.02],s:[.2,.08,.06],r:[0,0,i*-.7],bone:zn(i,"ear")});for(let i=0;i<3;i++)for(let s of[-1,1])n.add(ua(.03,.14,6),e.soft,{p:[s*.13,.98-i*.105,.335-i*.012],r:[0,s*.35,Math.PI/2-s*.22],bone:Mt.torso})},n=>{let e=_t[4];Pl(n,e,e.main,e.deep),Ll(n,e.main),Nl(n,e.main,e.deep);for(let t of[-1,1]){n.add(we(.19,14,10),e.main,{p:[t*.4,xt+.42,-.03],s:[1,1,.6],bone:zn(t,"ear")}),n.add(we(.115,12,8),e.deep,{p:[t*.4,xt+.42,.06],s:[1,1,.5],bone:zn(t,"ear")}),Gt(n,t*.44,.17,e.soft,.2,.15,.05,-t*.3,.97),Lu(n,t,.42,.14,.14,.105,-.35,gt,.36,"#c9f24a"),n.add(we(.155,14,10),e.soft,{p:[t*.115,xt-.16,.47],s:[1,.78,.72],bone:Mt.head}),n.add(fn(.04,.15,7),"#fffaf0",{p:[t*.13,xt-.32,.5],r:[Math.PI,0,0],bone:Mt.head});for(let i=0;i<2;i++)Gt(n,t*(.2+i*.1),-.27-i*.07,gt,.014,.014,.02,0,1.17-i*.03,we(1,6,5));for(let[i,s,r]of[[.95,.55,.075],[1.15,.05,.085],[1,-.42,.07],[1.6,.4,.09],[1.75,-.15,.085],[2.3,.55,.095],[2.4,0,.09],[.4,.78,.06]])Gt(n,t*i,s,e.deep,r,r*.82,.035,i,.985,we(1,9,7)),Gt(n,t*i,s,"#d96f0a",r*.48,r*.4,.035,i,1.02,we(1,7,5));for(let i=0;i<3;i++)n.add(we(1,8,6),e.deep,{p:[t*(.12+i%2*.16),.86-i*.24,-.4-i*.045],s:[.075,.06,.03],bone:Mt.cape})}Gt(n,0,.6,e.deep,.045,.14,.035,0,.99,we(1,9,7)),Gt(n,.2,.62,e.deep,.03,.1,.03,-.25,.99,we(1,9,7)),Gt(n,-.2,.62,e.deep,.03,.1,.03,.25,.99,we(1,9,7)),n.add(we(.08,10,8),gt,{p:[0,xt-.045,.565],s:[1.25,.8,.8],bone:Mt.head}),n.add(we(.12,12,9),"#a3172a",{p:[0,xt-.29,.42],s:[1,.5,.7],bone:Mt.jaw})},n=>{let e=_t[5];Pl(n,e,e.main,e.deep),Ll(n,e.main),Nl(n,e.deep,"#ffc213"),iy(n,e.soft,(t,i)=>[t*.92,i>0?i*(.42+.3*Math.abs(t)**.7):i*.72]),n.add(Hi([[0,xt-.13,.36],[0,xt-.15,.58],[0,xt-.13,.8]],.23,.085,8,14),e.soft,{bone:Mt.head}),n.add(we(.09,12,8),"#ff6f9f",{p:[0,xt-.115,.83],s:[1.1,.95,.8],bone:Mt.head}),n.add(Hi([[-.17,xt-.25,.5],[-.09,xt-.275,.66],[0,xt-.26,.755],[.09,xt-.275,.66],[.17,xt-.25,.5]],.02,.02,12,5),gt,{bone:Mt.head});for(let t of[-1,1]){n.add(fn(.028,.09,6),"#fffaf0",{p:[t*.075,xt-.31,.68],r:[Math.PI,0,0],bone:Mt.head}),n.add(we(.23,16,10),gt,{p:[t*.44,xt+.44,-.03],s:[1,1.05,.45],r:[0,0,-t*.3],bone:zn(t,"ear")}),n.add(we(.13,12,8),"#ff9dbd",{p:[t*.435,xt+.42,.065],s:[1,1.1,.35],r:[0,0,-t*.3],bone:zn(t,"ear")}),Gt(n,t*.47,.16,gt,.16,.19,.05,t*.45,.985),Gt(n,t*.44,.16,"#fffaf0",.1,.11,.05,0,1.04,we(1,14,10),zn(t,"eye")),Gt(n,t*.41,.15,gt,.062,.07,.04,0,1.09,we(1,12,9),zn(t,"pup")),Gt(n,t*.41+.04,.21,"#fff",.022,.022,.03,0,1.14,we(1,8,6),zn(t,"pup"));for(let i=0;i<3;i+=2)n.add(Hi([[t*.13,xt-.13-i*.03,.62],[t*.3,xt-.1-i*.08,.64],[t*.46,xt-.03-i*.12,.6]],.011,.007,5,4),gt,{bone:Mt.head})}Gt(n,0,.72,e.soft,.06,.2,.035,0,.99);for(let t of[-1,1])Gt(n,t*.3,.72,e.deep,.05,.16,.035,-t*.5,.99);n.add(Hi([[0,.5,-.25],[.1,.42,-.55],[.42,.55,-.72],[.62,.86,-.6],[.5,1.02,-.48],[.4,.9,-.46]],.075,.028,18,8),"#ff9dbd",{bone:Mt.tail}),n.add(we(.13,12,9),"#7d1030",{p:[0,xt-.33,.52],s:[1,.75,1.1],bone:Mt.jaw})}],BE=[[0,.6,0],[0,.62,0],[0,1.08,0],[-.44,1.02,0],[.44,1.02,0],[-.18,.5,0],[.18,.5,0],[0,1.05,-.28]],Ud=[-1,0,1,1,1,0,0,1,2,2,8,9,2,2,2,2,0,3,4],ay=[{eye:[.5,.14],ear:[.42,.06,-.05],jaw:-.5,look:.11},{eye:[.42,.2],ear:[.36,.3,-.05],jaw:-.5,look:.12},{eye:[.4,.1],ear:[.3,.34,-.02],jaw:0,look:.1},{eye:[.4,.11],ear:[.44,.26,.02],jaw:-.54,look:.13},{eye:[.42,.14],ear:[.32,.3,-.03],jaw:0,look:.12},{eye:[.44,.16],ear:[.34,.28,-.03],jaw:0,look:.06}],kE=n=>{let e=ay[n],t=BE.map(a=>a.slice()),i=lr(-e.eye[0],e.eye[1],1).p,s=lr(e.eye[0],e.eye[1],1).p,r=[0,xt,0];return t.push(i,s,r,r,r,n===4?[0,xt-.24,.42]:n===5?[0,xt-.26,.48]:n===2?[0,xt-.12,.5]:lr(0,e.jaw,1).p,[-e.ear[0],xt+e.ear[1],e.ear[2]],[e.ear[0],xt+e.ear[1],e.ear[2]],[0,.5,-.25],[-.545,.77,.02],[.545,.77,.02]),t},HE=[0,1,2,3,4,5,6,7,17,18],Fd=(n,e,t)=>n+(e-n)*t,GE=n=>Gn({key:"ropa"},e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
    uniform vec3 uFr[4], uTo[4]; uniform float uFull; varying vec3 vP, vNo; varying float vMk, vHd, vY;`).replace("#include <color_vertex>",`#include <color_vertex>
    vMk = 0.0; for (int i = 0; i < 4; i++) if (distance(color, uFr[i]) < 0.004) { vColor.rgb = uTo[i]; if (i == 0 || (i == 3 && uFull > 0.5)) vMk = 1.0; break; }
    vHd = abs(skinIndex.x - 2.0) < 0.1 || (skinIndex.x > 7.5 && skinIndex.x < 15.5) ? 1.0 : 0.0; vP = position - vec3(0.0, vHd * 1.42, 0.0); vNo = normal; vY = position.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
    uniform sampler2D uPat; uniform float uPM, uShow, uGh; uniform vec3 uGC, uRim, uBC; varying vec3 vP, vNo; varying float vMk, vHd, vY;`).replace("#include <color_fragment>",`#include <color_fragment>
    float pw = length(fwidth(vP)) * 300.0; if (uPM > 0.5 && vMk > 0.5) {
      vec3 d = vHd > 0.5 ? vP : vNo, a = abs(d); vec2 q;
      if (uPM > 1.5) q = vec2(atan(vP.x, vP.z) * 0.6366, vY * 1.06);
      else if (a.z >= a.x && a.z >= a.y) q = vHd > 0.5 ? vP.xy * sign(d.z) / a.z * 0.5 : vP.xy * 1.15;
      else if (a.x >= a.y) q = vHd > 0.5 ? vec2(-vP.z * sign(d.x), vP.y) / a.x * 0.5 : vP.zy * 1.15;
      else q = vHd > 0.5 ? vec2(vP.x, -vP.z) / a.y * 0.5 : vP.xz * 1.15;
      vec4 pc = textureLod(uPat, q + 0.5, log2(max(pw, 1.0))); diffuseColor.rgb = mix(diffuseColor.rgb, pc.rgb, pc.a);
    }`).replace(`+ totalEmissiveRadiance;
`,`+ totalEmissiveRadiance;
    if (uShow > 0.0) {      // luz de escenario: volumen suave, contraluz del color del reflector y rebote de la plataforma
      vec3 Nn = normalize(normal), Vv = normalize(vViewPosition), Wn = inverseTransformDirection(Nn, viewMatrix); float fr = 1.0 - max(dot(Nn, Vv), 0.0);
      vec3 base = diffuseColor.rgb, sua = base * mix(mix(uShade, vec3(1.0), 0.22), vec3(1.0), smoothstep(0.0, 1.0, lit)); vec3 c = mix(outgoingLight, sua, 0.74);
      c += base * 0.16 * smoothstep(0.35, 1.0, Wn.y) * lit;
      #if NUM_DIR_LIGHTS > 0
        float sp = pow(max(dot(reflect(-directionalLights[0].direction, Nn), Vv), 0.0), 26.0); c = mix(c, vec3(1.0, 0.98, 0.92), 0.42 * smoothstep(0.35, 0.6, sp) * lit);
      #endif
      c = mix(c, base * 0.5 + uBC * 0.75, 0.62 * smoothstep(0.15, -0.8, Wn.y) * smoothstep(1.7, 0.2, vY));
      c = mix(c, uGC, uGh); float rim = smoothstep(0.5, 0.68, fr) * smoothstep(0.12, 0.6, abs(Wn.x)) * smoothstep(-0.75, 0.1, Wn.y); c = mix(c, uRim, rim * (0.7 + 0.25 * uGh));
      outgoingLight = mix(outgoingLight, c, uShow);
    } else outgoingLight = mix(outgoingLight, uGC, uGh);
`)}),gm=class{constructor(e,t,i){let s=_t[e],r=d=>new rt(d),a=this.u={uFr:{value:[r(s.main),r(s.soft),r(s.deep),r(s.skin)]},uTo:{value:[r(0),r(0),r(0),r(0)]},uPat:{value:mm("rayo")},uPM:{value:0},uFull:{value:0},uGh:{value:0},uGC:{value:r("#4a1038")},uRim:{value:r("#fff0c0")},uBC:{value:r(s.main)},uShow:tt.uShow},l=GE(a);this.fest="brazos";let o=new Ot(!0);ry[e](o);let c=o.build(),u=kE(e),h=u.map(()=>new nl);u.forEach((d,v)=>{let x=Ud[v]<0?[0,0,0]:u[Ud[v]];h[v].position.set(d[0]-x[0],d[1]-x[1],d[2]-x[2]),Ud[v]>=0&&h[Ud[v]].add(h[v])}),this.group=new Mn,this.squash=new Mn,this.group.add(this.squash);let f=(d,v)=>{let x=new Lc(c,d);return x.castShadow=v,x.receiveShadow=v,x.frustumCulled=!1,x};this.mesh=f(l,!0),this.line=f(i,!1),this.mesh.add(h[0]),this.squash.add(this.mesh,this.line),this.mesh.updateMatrixWorld(!0);let p=new Nc(h);this.mesh.bind(p),this.line.bind(p,this.mesh.matrixWorld);let g=new Ot;g.add(Ge(.37,.37,.13,20),"#5a1a12",{s:[1,1,.88]}).add(Ge(.2,.2,.06,18),"#ffc213",{p:[0,.02,.34],r:[Math.PI/2,0,0]}).add(we(.09,10,8),VE,{p:[0,.02,.38],s:[1,1,.4]});for(let d of[-1,1])g.add(Ge(.09,.09,.05,12),"#ffc213",{p:[d*.24,.02,.25],r:[Math.PI/2,0,-d*.7]});this.belt=new Je(g.build(),sy),this.belt.visible=!1,h[1].add(this.belt),this.chair=new Je(xm,sy),this.chair.visible=!1,this.chair.position.set(0,1.35,.25),this.chair.rotation.set(-1.2,0,0),h[1].add(this.chair),this.b=h,this.cur=new Float32Array(ty*3),this.tgt=new Float32Array(ty*3),this.hy=.6,this.v=am(e),this.look=ay[e].look,this.fc={eL:1,eR:1,px:0,py:0,brow:0,jaw:0,cL:1,cR:1,cx:0,cy:0,cb:0,cj:0,bl:0,tb:1+e*.7,ez:0,vz:0,ex:0,vx:0,lz:0,ly:.6,lx:0,tz:0},this.sq=1,this.sqv=0,this.phase=0,this.i=e,this.yaw=0,this.hipY=0,t.add(this.group),this.dress("original")}dress(e){let t=or(e),i=_t[this.i],s=t.c||[i.main,i.soft,i.deep],r=this.u;s.forEach((a,l)=>r.uTo.value[l].set(a)),r.uTo.value[3].set(t.full?s[0]:i.skin),r.uFull.value=t.full?1:0,r.uPM.value=t.m||0,t.m&&(r.uPat.value=mm(e)),this.traje=e}ghost(e){this.u.uGh.value=+e}set(e,t,i,s){let r=this.tgt;r[e*3]=t,r[e*3+1]=i,r[e*3+2]=s}apply(e,t){let i=1-Math.exp(-t*e),s=this.cur,r=this.tgt;for(let c of HE){let u=c*3;s[u]=Fd(s[u],r[u],i),s[u+1]=Fd(s[u+1],r[u+1],i),s[u+2]=Fd(s[u+2],r[u+2],i),this.b[c].rotation.set(s[u],s[u+1],s[u+2])}let a=Math.min(e,.033);this.sqv+=(1-this.sq)*260*a,this.sqv*=Math.exp(-11*a),this.sq+=this.sqv*a;let l=Math.max(.16,this.sq),o=1/Math.sqrt(l);this.squash.scale.set(o,l,o)}poke(e){this.sqv+=e}plain(){let e=this.b;e[0].position.x=0,e[5].scale.y=e[6].scale.y=e[7].scale.x=1,this.hy=.6}face(e){let t=this.fc,i=this.b,s=this.cur,r=1-Math.exp(-26*e),a=Math.min(e,.033)||1e-4;t.tb-=e,t.tb<0&&(t.bl=1,t.tb=Math.random()<.2?.22:1.6+Math.random()*3.4),t.bl=Math.max(0,t.bl-e*7.5);let l=1-Math.sin(Math.min(1,t.bl)*Math.PI);t.cL+=(t.eL-t.cL)*r,t.cR+=(t.eR-t.cR)*r,i[8].scale.set(1,Math.max(.07,t.cL*l),1),i[9].scale.set(1,Math.max(.07,t.cR*l),1),t.cx+=(t.px-t.cx)*r,t.cy+=(t.py-t.cy)*r;let o=this.look;i[10].rotation.set(-t.cy*o,t.cx*o,0),i[11].rotation.set(-t.cy*o,t.cx*o,0),t.cb+=(t.brow-t.cb)*r,i[12].rotation.x=-t.cb*.16,t.cj+=(t.jaw-t.cj)*r;let c=Math.max(.001,t.cj);this.i===4?i[13].scale.set(1+.15*c,1+1.7*c,1+.25*c):i[13].scale.set(.6+.4*c,c,Math.max(.05,c));let u=s[8]+s[5]+s[2],h=i[0].position.y+this.group.position.y,f=s[6]+s[3]+s[0],p=Math.max(-9,Math.min(9,(u-t.lz)/a)),g=Math.max(-9,Math.min(9,(h-t.ly)/a)),d=Math.max(-9,Math.min(9,(f-t.lx)/a));t.lz=u,t.ly=h,t.lx=f,t.vz+=(-190*t.ez-9*t.vz-p*16)*a,t.ez=Math.max(-.6,Math.min(.6,t.ez+t.vz*a)),t.vx+=(-190*t.ex-9*t.vx-g*22)*a,t.ex=Math.max(-.6,Math.min(.6,t.ex+t.vx*a)),i[14].rotation.set(-d*.02,0,t.ez-t.ex),i[15].rotation.set(-d*.02,0,t.ez+t.ex)}neutral(){let e=this.b,t=this.fc;for(let i of[8,9])e[i].scale.set(1,1,1);for(let i of[10,11,12,14,15,16])e[i].rotation.set(0,0,0);e[13].scale.set(1,this.i===4?1:.001,this.i===4?1:.05),t.eL=t.eR=1,t.px=t.py=t.brow=t.jaw=0}idle(e,t,i){this.plain();let s=Math.sin(e*2.6+this.i*1.7),r=Math.sin(e*5.2+this.i),a=this.fc;this.set(17,0,0,0),this.set(18,0,0,0),a.eL=a.eR=i==="sad"?.55:1,a.px=a.py=0,a.brow=i==="win"?1:0,a.jaw=i==="win"?.75:0,this.b[16].rotation.set(0,0,s*.25),i==="win"&&this.fest!=="brazos"?this.party(e,s,r):i==="win"?(this.set(0,0,0,0),this.set(1,-.15,0,s*.08),this.set(2,-.2,0,-s*.12),this.set(3,0,0,-2.55+r*.16),this.set(4,0,0,2.55-r*.16),this.set(5,0,0,-.16),this.set(6,0,0,.16),this.set(7,.5+r*.12,0,0),this.b[0].position.y=.6+Math.abs(r)*.2):i==="sad"?(this.set(0,0,0,0),this.set(1,.38,0,s*.03),this.set(2,.35,s*.18,0),this.set(3,.1,0,.02),this.set(4,.1,0,-.02),this.set(5,0,0,0),this.set(6,0,0,0),this.set(7,.1,0,0),this.b[0].position.y=.6):(this.set(0,0,0,0),this.b[0].position.y=.6+s*.015,i==="calm"?(this.set(1,.02+s*.02,0,0),this.set(2,.06,s*.12,s*.03),this.set(3,.05,0,-.16-s*.03),this.set(4,.05,0,.16+s*.03)):this.i===0?(this.set(1,0,.12,s*.05),this.set(2,0,.05,s*.09),this.set(3,0,0,-.6-s*.06),this.set(4,-.3,0,2.4+r*.13)):this.i===1?(this.set(1,-.1+s*.02,0,0),this.set(2,.02,s*.1,0),this.set(3,-1,1,-.35),this.set(4,-1,-1,.35)):this.i===2?(this.set(1,.05,-.15,-s*.05),this.set(2,0,Math.sin(e*.9)>.55?.9:-.1,s*.22),this.set(3,.2,0,-1.15+s*.1),this.set(4,.2,0,.7-s*.08)):this.i===3?(this.set(1,0,s*.18,s*.07),this.set(2,0,-s*.12,-s*.12),this.set(3,.5,0,-.95),this.set(4,-1.5,0,1+r*.1)):this.i===4?(this.set(1,.2,0,s*.04),this.set(2,-.16,s*.14,0),this.set(3,-1.7+r*.12,.3,-.35),this.set(4,-1.7-r*.12,-.3,.35)):(this.set(1,.16,0,0),this.set(2,r*.04,Math.sin(e*1.6)>0?.35:-.35,0),this.set(3,-1.35+r*.08,.75,-.15),this.set(4,-1.35-r*.08,-.75,.15)),this.set(5,0,0,-.17),this.set(6,0,0,.17),this.set(7,.18+s*.05,0,0)),this.apply(t,9),this.face(t)}party(e,t,i){let s=Math.PI*2,r=(o,c)=>{this.cur[o]=this.tgt[o]=c},a=Math.sin(e*6.5),l=.6;if(this.set(5,0,0,-.17),this.set(6,0,0,.17),this.set(7,.3+i*.1,0,0),this.fest==="cumbia")l+=Math.abs(a)*.07,this.set(0,0,a*.45,a*.16),this.set(1,0,-a*.3,-a*.2),this.set(2,0,a*.25,a*.16),this.set(3,-.7-a*.6,0,-.75),this.set(4,-.7+a*.6,0,.75),this.set(5,a*.35,0,-.2),this.set(6,-a*.35,0,.2);else if(this.fest==="forzudo"){let o=Math.floor(e/1.1)%3,c=Math.abs(a)*.12;this.set(0,0,o===1?.55:o===2?-.55:0,0),this.set(1,o?.12:-.12,0,0),this.set(2,-.1,o===1?-.5:o===2?.5:0,0),o?(this.set(3,-1.15-c,.95,-.2),this.set(4,-1.15-c,-.95,.2)):(this.set(3,0,0,-2.15-c),this.set(4,0,0,2.15+c)),this.set(5,0,0,-.28),this.set(6,0,0,.28)}else if(this.fest==="trompo")this.set(0,0,0,0),r(1,e*9%s),this.set(1,0,0,i*.06),this.set(2,.1,0,0),this.set(3,0,0,-1.55),this.set(4,0,0,1.55),this.set(5,0,0,-.05),this.set(6,-.7,0,.1),this.set(7,1.1,0,0),l=.62+Math.abs(t)*.05;else if(this.fest==="lagartijas"){let o=.5+.5*Math.sin(e*5);l=.33+o*.2,this.set(0,1.32-o*.12,0,0),this.set(1,0,0,0),this.set(2,-1.05,0,0),this.set(3,-1.45+(1-o)*.5,0,-.35-(1-o)*.5),this.set(4,-1.45+(1-o)*.5,0,.35+(1-o)*.5),this.set(5,.1,0,-.1),this.set(6,.1,0,.1),this.set(7,.1,0,0)}else{let o=e%1.7/1.7,c=Math.min(1,Math.max(0,(o-.22)/.5)),u=c*c*(3-2*c),h=c>0&&c<1;l=.6+Math.sin(c*Math.PI)*1.05-(o<.22?Math.sin(o/.22*Math.PI)*.16:0),r(0,-s*u%s),this.set(1,h?.35:o<.22?.3:-.1,0,0),this.set(2,h?.3:-.1,0,0),this.set(3,h?-1.3:0,0,h?-.3:o<.22?-.4:-2.3),this.set(4,h?-1.3:0,0,h?.3:o<.22?.4:2.3),this.set(5,h?-1.5:0,0,-.15),this.set(6,h?-1.5:0,0,.15)}this.b[0].position.y=l}update(e,t,i,s,r,a){this.plain();let l=e.yaw-this.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),this.yaw+=l*(1-Math.exp(-22*a)),this.group.position.set(t,i,s),this.group.rotation.y=this.yaw,this.group.scale.setScalar(e.scale);let o=Math.hypot(e.vx,e.vz),c=Math.min(1,o/6);this.phase+=o*a*2.15,this.set(17,0,0,0),this.set(18,0,0,0);let u=this.fc,h=e.out||e.knock>.05||e.stun>0;u.eL=u.eR=h?1.12:e.dashT>0?.7:1,u.px=u.py=0,u.brow=h?1:-.6,u.jaw=h||e.dashT>0?1:0,this.b[16].rotation.z=Math.sin(r*6)*.3;let f=Math.sin(this.phase),p=.6,g=p,d=18;if(this.set(7,.15+c*.75-Math.min(0,e.vy)*.05,0,0),e.out||e.y<-.6){let v=Math.sin(r*22);this.set(0,.5,0,0),this.set(1,0,0,v*.15),this.set(2,-.4,0,0),this.set(3,v*.6,0,-2.4),this.set(4,-v*.6,0,2.4),this.set(5,v*.7,0,-.2),this.set(6,-v*.7,0,.2),this.set(7,1.9,0,0)}else if(e.flat>0)this.sq=Math.min(this.sq,.2),this.sqv=e.flat<.1?14:0,this.set(3,0,0,-1.5),this.set(4,0,0,1.5),this.set(5,0,0,-.7),this.set(6,0,0,.7);else if(e.dashT>0)d=40,this.set(0,1.15,0,0),this.set(1,.1,0,0),this.set(2,-.35,0,0),this.set(3,-2.6,0,.15),this.set(4,-2.6,0,-.15),this.set(5,.35,0,-.1),this.set(6,.15,0,.1),this.set(7,.6,0,0),g=.72;else if(e.slam)d=34,this.set(0,1.45,0,0),this.set(1,-.1,0,0),this.set(2,-.5,0,0),this.set(3,0,0,-1.65),this.set(4,0,0,1.65),this.set(5,0,0,-.6),this.set(6,0,0,.6),this.set(7,1.2,0,0),g=.5;else if(e.knock>.05||e.stun>0){let v=Math.sin(r*26);d=26,this.set(0,-.55,0,0),this.set(1,-.2,0,v*.1),this.set(2,.45,v*.2,0),this.set(3,-1.3,0,-1+v*.3),this.set(4,-1.3,0,1+v*.3),this.set(5,-.9+v*.2,0,-.2),this.set(6,-.7-v*.2,0,.2)}else if(e.grounded){let v=Math.sin(r*5+this.i);g=p+c*Math.abs(Math.cos(this.phase))*.09+(1-c)*v*.012-.02,this.set(0,c*.2,0,0),this.set(1,.06+c*.08,f*.22*c,0),this.set(2,-c*.16,-f*.16*c,f*.05*c),this.set(3,-.5*(1-c)-f*1.05*c,0,-.38+c*.12),this.set(4,-.5*(1-c)+f*1.05*c,0,.38-c*.12),this.set(5,f*1*c,0,-.07),this.set(6,-f*1*c,0,.07)}else{let v=e.vy>0;this.set(0,v?.1:-.05,0,0),this.set(1,.05,0,0),this.set(2,v?-.2:.15,0,0),this.set(3,v?-2.2:-.6,0,-.5),this.set(4,v?-2.2:-.6,0,.5),this.set(5,v?-.9:-.2,0,-.1),this.set(6,v?.3:.25,0,.1)}this.chair.visible=e.pu===2&&!e.out,this.chair.visible&&e.dashT<=0&&e.flat<=0&&(this.set(3,-2.7,0,.25),this.set(4,-2.7,0,-.25)),this.b[0].position.y=Fd(this.b[0].position.y,g,1-Math.exp(-24*a)),this.apply(a,d),this.face(a)}},VE="#d8202f",zd=new Ot;for(let n of[-1,1])zd.add(Ve(.06,1.15,.06),"#8fa3b8",{p:[n*.34,.1,0],r:[.24,0,0]}),zd.add(Ve(.06,.95,.06),"#6f8398",{p:[n*.3,0,.02],r:[-.34,0,0]});zd.add(Ve(.64,.3,.06),"#0c6f7c",{p:[0,.52,.12],r:[.24,0,0]}).add(Ve(.6,.06,.5),"#0c6f7c",{p:[0,.06,.2]});var xm=zd.build(),sy=Gn({key:"prop",side:Un}),oy=n=>{let e=wi(.028);return ry.map((t,i)=>new gm(i,n,e))};var Du={};ih(Du,{ACTIONS:()=>_a,DEFAULTS:()=>kd,binds:()=>bs,cancelCapture:()=>Ul,captureKey:()=>bm,down:()=>mo,human:()=>Kt,initInput:()=>Mm,isCapturing:()=>YE,keyName:()=>Br,pads:()=>ri,pollInput:()=>Sm,press:()=>go,resetBinds:()=>_m,rumblePad:()=>Nu,touch:()=>Hd});var _a=["up","left","down","right","jump","dash"],kd=[{up:"KeyW",left:"KeyA",down:"KeyS",right:"KeyD",jump:"KeyQ",dash:"KeyE"},{up:"KeyI",left:"KeyJ",down:"KeyK",right:"KeyL",jump:"KeyU",dash:"KeyO"},{up:"ArrowUp",left:"ArrowLeft",down:"ArrowDown",right:"ArrowRight",jump:"Enter",dash:"Period"}],WE={Numpad0:[2,"jump"],NumpadEnter:[2,"jump"],NumpadDecimal:[2,"dash"]},qE={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"Enter",Period:".",Comma:",",Slash:"- /",Semicolon:"\xD1 ;",Space:"Espacio",Backspace:"\u232B",Quote:"\xB4 '",BracketLeft:"[",BracketRight:"]",Minus:"-",Equal:"=",Backslash:"\\",Tab:"Tab",ShiftRight:"\u21E7 der",ShiftLeft:"\u21E7 izq"},Br=n=>n?qE[n]||n.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "):"\u2014",Kt=[!1,!1,!1],ri=[-1,-1,-1],mo=[0,1,2].map(()=>({up:!1,left:!1,down:!1,right:!1,jump:!1,dash:!1})),ly=XE(),bs=ly||kd.map(n=>({...n})),Hd=[0,1,2].map(()=>({x:0,y:0})),Bd={},ya=null,Bn={};function XE(){try{let n=JSON.parse(localStorage.getItem("tres-caidas-teclas"));return Array.isArray(n)&&n.length===kd.length&&n.every(e=>e&&typeof e=="object"&&_a.every(t=>typeof e[t]=="string"&&e[t]))?n:null}catch{return null}}function vm(){try{localStorage.setItem("tres-caidas-teclas",JSON.stringify(bs))}catch{}}function ym(){Bd={...WE},bs.forEach((n,e)=>{for(let t of _a)Bd[n[t]]=[e,t]})}ym();ly||vm();function _m(){bs.forEach((n,e)=>Object.assign(n,kd[e])),ym(),vm()}function bm(n,e,t){ya={slot:n,action:e,done:t}}function Ul(){if(ya){let n=ya;ya=null,n.done(!1)}}var YE=()=>!!ya;function Mm(n){Object.assign(Bn,n),addEventListener("keydown",e=>{if(ya){e.preventDefault();let i=ya;if(e.code==="Escape"){Ul();return}if(/^(Control|Meta|Alt|F\d|Space)/.test(e.code))return;let s=bs[i.slot][i.action];bs.forEach(r=>{for(let a of _a)r[a]===e.code&&(r[a]=s)}),bs[i.slot][i.action]=e.code,ya=null,ym(),vm(),i.done(!0);return}if(e.ctrlKey||e.metaKey||e.altKey)return;let t=Bd[e.code];if(t){let i=e.code==="Enter"&&document.activeElement?.closest?.("button")&&Bn.menuOpen();if(i||e.preventDefault(),!e.repeat){let s=mo[t[0]];s[t[1]]||(s[t[1]]=!0,go(t[0],t[1])),i||Bn.any(t[0],t[1])}}else e.code==="Space"?!e.repeat&&!(document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible"))&&(e.preventDefault(),Bn.start()):e.code==="Escape"&&!e.repeat?Bn.pause():/^Digit[1-5]$/.test(e.code)&&!e.repeat&&Bn.tabTo(+e.code[5]-1)}),addEventListener("keyup",e=>{let t=Bd[e.code];t&&(mo[t[0]][t[1]]=!1)}),addEventListener("blur",()=>{for(let e of mo)for(let t of _a)e[t]=!1;Bn.blur()})}function go(n,e){Kt[n]&&(e==="jump"?at[n].jump=!0:e==="dash"&&(at[n].dash=!0))}var Dl=[0,1,2,3].map(()=>({b:0,stick:0,sticky:0}));function Sm(){let n=null;try{n=navigator.getGamepads?.()}catch{n=null}for(let e=0;e<3;e++)if(Kt[e]){let t=mo[e],i=at[e];i.ix=(t.right?1:0)-(t.left?1:0),i.iz=(t.down?1:0)-(t.up?1:0);let s=Hd[e];(s.x||s.y)&&(i.ix=s.x,i.iz=s.y)}if(n)for(let e=0;e<Math.min(4,n.length);e++){let t=n[e];if(!t||!t.connected){let u=ri.indexOf(e);u>=0&&(ri[u]=-1,Bn.pad());continue}let i=0;for(let u=0;u<Math.min(16,t.buttons.length);u++)t.buttons[u].pressed&&(i|=1<<u);let s=i&~Dl[e].b;Dl[e].b=i;let r=ri.indexOf(e);if(r<0){if(s){if(r=[0,1,2].find(u=>ri[u]<0&&!Kt[u])??[0,1,2].find(u=>ri[u]<0),r===void 0)continue;ri[r]=e,Bn.any(r,"pad"),Bn.pad()}continue}if(s&256){if(!Bn.menuOpen(!0))continue;let u=r;for(let h=1;h<=3;h++){let f=(r+h)%3;if(ri[f]<0){u=f;break}}u!==r&&(ri[r]=-1,ri[u]=e,Bn.moved(r,u),Bn.pad());continue}if(s&512){Bn.menuOpen()?Bn.start():Bn.pause();continue}if(s&48&&Bn.tab(s&16?-1:1))continue;s&15&&Bn.any(r,s&9?"jump":"dash"),s&9&&go(r,"jump"),s&246&&go(r,"dash");let a=t.axes[0]||0,l=t.axes[1]||0;Math.hypot(a,l)<.25&&(a=l=0),i&4096&&(l=-1),i&8192&&(l=1),i&16384&&(a=-1),i&32768&&(a=1);let o=a<-.6?-1:a>.6?1:0;o!==Dl[e].stick&&(Dl[e].stick=o,o&&Bn.menuOpen()&&Bn.any(r,o<0?"left":"right"));let c=l<-.6?-1:l>.6?1:0;c!==Dl[e].sticky&&(Dl[e].sticky=c,c&&!o&&Bn.menuOpen()&&Bn.any(r,c<0?"up":"down")),Kt[r]&&(a||l)&&(at[r].ix=a,at[r].iz=l)}}function Nu(n,e,t){let i=ri[n];if(!(i<0))try{navigator.getGamepads()[i]?.vibrationActuator?.playEffect("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})}catch{}}var Dt,Ma,Ji,zl,Gd,Vd,Fl,Wd=!1,wm=!1,Uu=0,Ol=0,cy=0,uy=98,$E=0,hy=0,fy=()=>Wd;function hi(){if(Dt){Dt.state==="suspended"&&Dt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Dt=new n;let e=Dt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(Dt.destination),Ma=Dt.createGain(),Ma.gain.value=Wd?0:.85,Ma.connect(e),Ji=Dt.createGain(),Ji.gain.value=.34,Ji.connect(Ma),zl=Dt.createGain(),zl.gain.value=.8,zl.connect(Ma),Gd=Dt.createBuffer(1,Dt.sampleRate*2,Dt.sampleRate);let t=Gd.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let i=Dt.createBufferSource();i.buffer=Gd,i.loop=!0,Fl=Dt.createBiquadFilter(),Fl.type="bandpass",Fl.frequency.value=520,Fl.Q.value=.7,Vd=Dt.createGain(),Vd.gain.value=.03,i.connect(Fl).connect(Vd).connect(Ma),i.start()}function dy(n){Wd=n,Ma&&Ma.gain.setTargetAtTime(n?0:.85,Dt.currentTime,.03)}function py(n){$E=n,Dt&&(Vd.gain.setTargetAtTime(.025+n*.2,Dt.currentTime,.12),Fl.frequency.setTargetAtTime(480+n*520,Dt.currentTime,.15))}function my(n){Dt&&(n?Dt.suspend():Dt.resume())}function gy(n,e,t,i,s){n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(s,e+t),n.gain.exponentialRampToValueAtTime(1e-4,e+t+i)}function Qt(n,e,t,i,s,r=Dt.currentTime,a=zl,l=.004){let o=Dt.createOscillator(),c=Dt.createGain();o.type=n,o.frequency.setValueAtTime(e,r),t!==e&&o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+i),gy(c,r,l,i,s),o.connect(c).connect(a),o.start(r),o.stop(r+i+.05)}function Yn(n,e,t,i,s,r,a=Dt.currentTime,l=zl,o=.003){let c=Dt.createBufferSource(),u=Dt.createBiquadFilter(),h=Dt.createGain();c.buffer=Gd,u.type=n,u.Q.value=i,u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+s),gy(h,a,o,s,r),c.connect(u).connect(h).connect(l),c.start(a,Math.random()),c.stop(a+s+.05)}var ba=[1.22,.84,1,1.32,.72,1.5],ZE={jump(n){Qt("triangle",250*ba[n],520*ba[n],.14,.28)},dash(n){Yn("bandpass",500,2600,1.4,.2,.5),Qt("sawtooth",180*ba[n],90,.13,.1)},hit(n){Qt("sine",190,48,.2,.9*n),Yn("lowpass",3600,300,.8,.11,.8*n),Qt("square",320,70,.07,.18*n)},chair(){this.hit(1.1);for(let n of[523,811,1290,1733])Qt("square",n,n*.985,.42,.07)},slam(){Qt("sine",130,34,.42,1),Yn("lowpass",1500,120,.7,.26,.9)},land(n){Yn("lowpass",500,120,.7,.08,Math.min(.4,n*.03))},rope(){Qt("triangle",140,255,.3,.5),Qt("sine",280,130,.35,.25)},crack(){Yn("highpass",2500,900,1,.09,.3),Yn("bandpass",900,300,2,.13,.3)},tile(){Yn("bandpass",700,160,1.2,.24,.16)},rumble(){Yn("lowpass",160,70,1,1.3,.8,void 0,void 0,.2);for(let n=0;n<3;n++)Qt("square",740,740,.09,.08,Dt.currentTime+n*.17)},pickup(){[523,659,784,1047].forEach((n,e)=>Qt("square",n,n,.1,.11,Dt.currentTime+e*.055))},boom(){Qt("sine",110,26,.8,1.1),Yn("lowpass",5e3,90,.6,.7,1.1),[880,1175,1568,1319,1760].forEach((n,e)=>Qt("triangle",n,n,.16,.1,Dt.currentTime+.12+e*.06))},splat(){Yn("lowpass",1100,200,3,.14,.7),Qt("sine",260,60,.12,.35)},throw(){Yn("bandpass",400,1400,2,.3,.2)},fall(n){Qt("triangle",780*ba[n],130,.75,.24)},bell(n=1){for(let e=0;e<n;e++){let t=Dt.currentTime+e*.24;for(let[i,s,r]of[[1,.3,1.5],[2.02,.2,1.1],[2.98,.14,.8],[4.2,.1,.5],[5.4,.07,.3]])Qt("sine",830*i,828*i,r,s,t);Yn("highpass",5e3,3e3,1,.03,.4,t)}},card(){Yn("highpass",1800,5200,1,.07,.3),Qt("triangle",210,120,.05,.2)},tock(n){Qt("triangle",300+n*420,170+n*200,.09,.5),Yn("bandpass",1500,700,2,.05,.4)},wind(n){Yn("bandpass",300,1100,.9,n?2.4:1,n?.75:.35,void 0,void 0,n?.5:.3)},clock(){Qt("square",880,880,.06,.12)},tick(){Qt("square",660,660,.05,.09)},latido(){for(let n of[0,.17])Qt("sine",n?74:92,38,.17,.85,Dt.currentTime+n)},cae(){Qt("sine",520,90,.24,.22),Yn("bandpass",2400,420,1.2,.24,.3)},join(n){Qt("square",392*ba[n],392*ba[n],.07,.12),Qt("square",587*ba[n],587*ba[n],.12,.12,Dt.currentTime+.07)},fanfare(){let n=Dt.currentTime+.1;[[392,0],[392,.14],[392,.28],[523,.42],[659,.7],[523,.98],[659,1.12],[784,1.4]].forEach(([e,t])=>{for(let i of[1,1.005,.5])Qt("sawtooth",e*i,e*i,t===1.4?.9:.16,.09,n+t,zl,.015)})},roar(n=1){Yn("bandpass",420,950,.6,1.5*n,.5*n,void 0,void 0,.25)}},xy=(n,...e)=>{Dt&&!Wd&&Dt.state==="running"&&ZE[n](...e)},Zi=n=>440*2**((n+hy-69)/12),JE=[[57,60,64],[57,60,64],[62,65,69],[57,60,64],[64,68,71],[64,68,71],[57,60,64],[56,59,64]],jE=[45,45,38,45,40,40,45,40],KE=[[76,0,0,74,0,72,0,71],[72,0,69,0,0,0,64,0],[74,0,0,77,0,76,0,74],[76,0,72,0,0,0,0,0],[71,0,0,74,0,72,0,71],[68,0,71,0,76,0,0,0],[72,0,0,71,0,69,0,72],[71,0,68,0,64,0,0,0]];function QE(){if(!(!wm||!Dt||Dt.state!=="running"))for(Ol<Dt.currentTime&&(Ol=Dt.currentTime+.05);Ol<Dt.currentTime+.22;){let n=60/uy/2,e=(Uu>>3)%8,t=Uu&7,i=(Uu>>6)%3,s=Ol;t%2===0&&(t%4===0?Yn("bandpass",3800,5600,3,n*.85,.32,s,Ji,.03):(Yn("bandpass",5200,5200,3,.05,.26,s,Ji),Yn("bandpass",5200,5200,3,.05,.22,s+n*.5,Ji))),t%4===0&&Qt("sine",135,46,.16,.85,s,Ji);let r=jE[e];if(t===0?Qt("triangle",Zi(r),Zi(r),n*1.7,.75,s,Ji):t===4?Qt("triangle",Zi(r+7),Zi(r+7),n*.9,.65,s,Ji):t===6&&Qt("triangle",Zi(r+12),Zi(r+12),n*.9,.55,s,Ji),t%4===2)for(let a of JE[e])Qt("square",Zi(a),Zi(a),.13,.085,s,Ji,.01),Qt("square",Zi(a)*1.006,Zi(a)*1.006,.13,.06,s,Ji,.01);if(i!==0){let a=KE[e][t];if(a){let l=i===2?12:0;Qt("sawtooth",Zi(a+l),Zi(a+l),n*1.2,.12,s,Ji,.012),Qt("sawtooth",Zi(a+l)*1.007,Zi(a+l)*1.007,n*1.2,.1,s,Ji,.012)}}Ol+=n*(t%2?.94:1.06),Uu++}}function Tm(n,e=98,t=0){uy=e,hy=t,n&&!wm&&(Uu=0,Ol=0),wm=n,cy||(cy=setInterval(QE,60))}var ht=[-1,-1,-1],Ri=[0,3,1,4,5,2],Em=[0,1,2],ti={turn:-1,last:0},kr=n=>ht.indexOf(n),ni=n=>_t[ht[n]<0?Em[n]:ht[n]],Am=()=>ti.turn>=0?ti.turn:Kt.indexOf(!1)>=0?Kt.indexOf(!1):-1;function Fu(n,e){ht[n]=e,Kt[n]=!0,ti.last=n,ti.turn=-1}function vy(n){let e=kr(n);if(e>=0){if(ti.turn>=0&&ti.turn!==e&&Kt[ti.turn]){let s=ti.turn,r=ht[s];return ht[e]=r,Fu(s,n),s}return Ou(e),-1}let t=Am(),i=t>=0?t:ti.last;return Fu(i,n),i}function xo(n){if(Kt[n])return!1;let e=kr(Em[n])<0?Em[n]:Ri.find(t=>kr(t)<0);return Fu(n,e),!0}function Rm(n,e){let t=Ri.indexOf(ht[n]);do t=(t+e+Ri.length)%Ri.length;while(kr(Ri[t])>=0&&Ri[t]!==ht[n]);return Ri[t]===ht[n]?!1:(Fu(n,Ri[t]),!0)}function Ou(n){Kt[n]=!1,ht[n]=-1,ti.turn===n&&(ti.turn=-1)}function yy(n,e){let t=kr(e);if(t!==n){if(t>=0){let i=ht[n];i<0?Ou(t):ht[t]=i}Fu(n,e)}}var $m={};ih($m,{$:()=>Ye,banner:()=>Pi,buildCards:()=>zm,buildHud:()=>Wm,buildModes:()=>Bm,champ:()=>Xm,coarse:()=>Bu,el:()=>Tt,faldon:()=>km,fitHud:()=>$d,hudTick:()=>qm,initTouch:()=>Ym,keyLights:()=>Vm,nice:()=>Ii,paintCards:()=>kl,paintModes:()=>Hl,posters:()=>Hm,roster:()=>Gm,score:()=>Zd,setPic:()=>Om});var _y=["","una","dos","tres","cuatro","cinco","seis","siete"],Ci=[{id:"rondas",name:"RONDAS",text:"El \xFAltimo en pie gana la ronda. El primero en juntarlas se lleva el cintur\xF3n.",opts:[1,3,5],def:1,unit:n=>n===1?"1 ronda":n+" rondas",col:"Rondas",title:n=>n===1?"a una sola ronda":`con ${_y[n]} rondas ganadas`,respawn:!1},{id:"tiempo",name:"CONTRARRELOJ",text:"Tumbar a alguien suma un punto y caerte solo te quita uno. Gana quien lleve m\xE1s cuando suene la campana.",opts:[1,2,3,5],def:1,unit:n=>n+" min",col:"Puntos",title:n=>n===1?"en un minuto":`en ${_y[n]} minutos`,respawn:!0},{id:"vidas",name:"VIDAS",text:"Cada vez que caes pierdes una vida. Gana el \xFAltimo al que le queden.",opts:[3,5,7],def:0,unit:n=>n+" vidas",col:"Vidas",title:()=>"con vidas de sobra",respawn:!0},{id:"cinturon",name:"CINTUR\xD3N",text:"P\xF3ntelo para sumar segundos. Si te dan un tope o una plancha, te lo quitan.",opts:[20,30,60],def:1,unit:n=>n+" s",col:"Segundos",title:n=>`con el cintur\xF3n puesto ${n} segundos`,respawn:!0},{id:"infinito",name:"TIEMPO INFINITO",text:"Sin reloj y sin final: caes y regresas. Para cerrar la cuenta, pongan pausa y elijan Terminar lucha.",opts:[],def:0,unit:()=>"Sin final",col:"Puntos",title:()=>"",respawn:!0}],by="tres-caidas-modo";Ci[0].long=n=>n===1?"Una sola ronda":`A ${n} rondas ganadas`;Ci[1].long=n=>n===1?"Un minuto":n+" minutos";Ci[2].long=n=>n+" vidas por cabeza";Ci[3].long=n=>n+" segundos con el cintur\xF3n";Ci[4].long=()=>"Sin reloj y sin final";var gn={i:0,opt:Ci.map(n=>n.def)};try{let n=JSON.parse(localStorage.getItem(by));Ci[n?.i]&&Ci.every((e,t)=>!e.opts.length||e.opts[n.opt[t]])&&Object.assign(gn,n)}catch{}var My=()=>{try{localStorage.setItem(by,JSON.stringify(gn))}catch{}},ji=()=>Ci[gn.i],Sa=()=>ji().opts[gn.opt[gn.i]]??0;function Sy(n){gn.i=(n+Ci.length)%Ci.length,My()}function wy(n){let e=ji().opts.length;return e?(gn.opt[gn.i]=(n+e)%e,My(),!0):!1}var Ey="tres-caidas-perfil",Ay=n=>n.map(e=>e.id),Ty=n=>Ay(n.filter(e=>!e.price)),nt={coins:200,xp:0,lvl:1,crowns:Array(6).fill(0),own:{t:Ty(Fr),f:Ty(Or)},wear:{t:Array(6).fill("original"),f:Array(6).fill("brazos")}};try{let n=JSON.parse(localStorage.getItem(Ey)),e=t=>Number.isFinite(t)&&t>=0;if(n&&e(n.coins)&&e(n.xp)&&n.lvl>=1){nt.coins=n.coins|0,nt.xp=n.xp|0,nt.lvl=n.lvl|0,nt.crowns=nt.crowns.map((t,i)=>e(n.crowns?.[i])?n.crowns[i]|0:0);for(let[t,i]of[["t",Fr],["f",Or]]){let s=Ay(i);nt.own[t]=[...new Set([...nt.own[t],...(n.own?.[t]||[]).filter(r=>s.includes(r))])],nt.wear[t]=nt.wear[t].map((r,a)=>nt.own[t].includes(n.wear?.[t]?.[a])?n.wear[t][a]:r)}}}catch{}var zu=()=>{try{localStorage.setItem(Ey,JSON.stringify(nt))}catch{}},qd=n=>100+50*n,t3=100,cr=(n,e)=>nt.own[n].includes(e);function Ry(n,e){if(nt.coins<e)return!1;nt.coins-=e;for(let[t,i]of n)cr(t,i)||nt.own[t].push(i);return zu(),!0}function Cm(n,e,t){return cr(e,t)?(nt.wear[e][n]=t,zu(),!0):!1}function Cy(n,e,t){let i=e||t>20?Math.min(160,40+10*e):0,s=0;for(n>=0&&nt.crowns[n]++,nt.xp+=i;nt.xp>=qd(nt.lvl);)nt.xp-=qd(nt.lvl),nt.lvl++,s++;return nt.coins+=i+s*t3,zu(),{coins:i,ups:s}}var Ye=n=>document.querySelector(n),Tt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i},Bu=matchMedia("(pointer:coarse) and (hover:none)").matches,Ii=n=>n[0]+n.slice(1).toLowerCase(),Py=[],Fm=[],Bl=[],n3=mo,Om=(n,e)=>{Py[n]=e},Lm=(n,e)=>{let t=ni(e);n.style.setProperty("--c",t.main),n.style.setProperty("--tc",t.tc)};function zm(n){[0,1,2].forEach(e=>{let t=Tt("article","card"),i=Tt("h3","","Jugador "+(e+1)),s=Tt("p"),r=Tt("div","keys"),a=Tt("div","dp"),l=Tt("div","act"),o={},c=h=>{let f=Tt("button","k");return o[h]=f,f.onclick=p=>{p.stopPropagation(),Ul(),f.classList.add("cap"),f.textContent="\u2026",f.blur(),bm(e,h,()=>{kl(),n()})},f};a.append(c("up"),c("left"),c("down"),c("right"));for(let[h,f]of[["jump","Salto"],["dash","Tope"]]){let p=Tt("div","ak");p.append(Tt("span","",f),c(h)),l.append(p)}r.append(a,l),t.append(i,s,r),Ye("#cards").append(t);let u={K:o,was:{},paintKeys(){for(let h of _a){let f=Br(bs[e][h]);o[h].classList.remove("cap"),o[h].textContent=f,o[h].setAttribute("aria-label",`Jugador ${e+1}: cambiar tecla de ${{up:"arriba",left:"izquierda",down:"abajo",right:"derecha",jump:"salto",dash:"tope"}[h]}, ahora ${f}`)}},paint(){s.textContent=ri[e]>=0?`Mando ${ri[e]+1}`:""}};Fm.push(u)}),kl()}function kl(){Fm.forEach(n=>{n.paint(),n.paintKeys()})}var Yd=[],i3={rondas:4.7,tiempo:8.9,vidas:3.7,cinturon:5.9,infinito:9.7};function Bm(n,e){Ci.forEach((t,i)=>{let s=Tt("div","m"),r=zs[i],a=Ii(t.name).split(" "),l=Tt("button","mh",`<span class="tap"><canvas></canvas><canvas class="mu"></canvas></span><span class="lom">${$v[i]}<b>${Ii(t.name).replace(" "," <br>")}</b></span><em></em>`),o=Tt("div","fd"),c=Tt("div","chips");for(let h of[s,o])for(let f of["a","b","c","n"])h.style.setProperty("--"+f,r[f]);o.style.setProperty("--c",r.t||r.c),o.style.setProperty("--k",i3[t.id]),s.dataset.m=t.id,l.setAttribute("role","radio"),l.onclick=()=>{n(i),l.blur()},o.append(Tt("h2","mn",a.map(h=>`<span data-t="${h}">${h}</span>`).join(" "))),c.setAttribute("role","group"),c.setAttribute("aria-label","Duraci\xF3n");let u=t.opts.map((h,f)=>{let p=Tt("button","chip",`<b>${h}</b>`+(t.id==="tiempo"||t.id==="cinturon"?`<i>${t.unit(h).split(" ")[1]}</i>`:""));return p.setAttribute("aria-label",t.unit(h)),p.onclick=()=>{e(f),p.blur()},c.append(p),p});u.length?o.append(c):o.classList.add("solo"),s.append(l),Ye("#mlist").append(s),Ye("#fal").append(o),Yd.push({r:s,b:l,d:o,s:l.querySelector("em"),chips:u,cv:l.querySelectorAll("canvas")})})}function Hl(){Yd.forEach((n,e)=>{let t=e===gn.i,i=Ci[e];n.r.classList.toggle("on",t),n.b.setAttribute("aria-checked",String(t)),n.d.inert=!t,n.d.classList.toggle("on",t),n.s.textContent=i.unit(i.opts[gn.opt[e]]),n.chips.forEach((s,r)=>{s.classList.toggle("on",r===gn.opt[e]),s.setAttribute("aria-pressed",String(r===gn.opt[e]))})}),Ye("#mTxt").textContent=Ci[gn.i].text,Ye("#mOp").hidden=!Ci[gn.i].opts.length}var Im=0,Pm=0,Iy="";function km(n,e){let t=Ye("#fal");(n.w!==Im||n.h!==Pm)&&(Im=n.w,Pm=n.h,t.style.setProperty("--lw",Im+"px"),t.style.setProperty("--lh",Pm+"px")),e!==Iy&&(Yd[gn.i].d.style.transform=Iy=e)}function Hm(n,e){Yd.forEach((t,i)=>{let s=n[(i+1)%n.length],[r,a]=t.cv;e(a,[{c:s,t:nt.wear.t[s],...Zv[i]}],"",()=>{let l=Math.min(1.5,900/Math.max(r.clientWidth,r.clientHeight));r.width=Math.max(8,r.clientWidth*l),r.height=Math.max(8,r.clientHeight*l),Jv(r,i)})})}var Nm=n=>{let e=Math.ceil(n-1e-6);return`${e/60|0}:${String(e%60).padStart(2,"0")}`};function Gm(){wa.hidden=st.mode!=="tiempo"&&st.mode!=="infinito",Dm="",Ye("#hud").classList.toggle("clk",!wa.hidden),Bl.forEach((e,t)=>{if(e.e.hidden=!at[t].on,!at[t].on)return;Lm(e.e,t),e.img.src=Py[ht[t]],e.name.textContent=ni(t).name,e.st="-",e.val=null;let i=st.mode==="rondas"||st.mode==="vidas"?st.goal:st.mode==="cinturon"?1:0;e.p.innerHTML="<i></i>".repeat(i),e.pips=[...e.p.children],e.p.className="pips"+(st.mode==="cinturon"?" bar":""),e.n.hidden=st.mode==="rondas"||st.mode==="vidas",e.e.classList.remove("has")}),Um.forEach((e,t)=>Lm(e,t));let n=at.filter(e=>e.on);Um.forEach((e,t)=>{e.hidden=!at[t].on;let i=n.indexOf(at[t]);e.className="zone "+(i===0?"bl":i===n.length-1?"br":"tl")}),Xd=!0}function $d(){if(document.fonts&&document.fonts.status==="loading")return!1;let n=!1;return Bl.forEach(e=>{e.nm.style.removeProperty("font-size");let t=e.nm.clientWidth;if(t>0){n=!0;let i=parseFloat(getComputedStyle(e.nm).fontSize)||18,s=i*.55,r=document.createRange();r.selectNodeContents(e.nm);let a=r.getBoundingClientRect().width;if(a>t+.5){let l=Math.max(s,i*(t-1.5)/a);e.nm.style.fontSize=l.toFixed(2)+"px",r.selectNodeContents(e.nm);let o=r.getBoundingClientRect().width;o>t&&(e.nm.style.fontSize=Math.max(s,l*(t-1)/o).toFixed(2)+"px")}}}),n}function Vm(){for(let n=0;n<3;n++){let e=Fm[n];for(let t of _a){let i=n3[n][t];e.was[t]!==i&&(e.was[t]=i,e.K[t].classList.toggle("d",i))}}}var s3=["Chile: a toda velocidad","Tamal: gigante","Silla: da un tope"],r3=[6.5,7.5,14];function Wm(){[0,1,2].forEach(n=>{let e=Tt("div","pl");e.innerHTML=`<img alt=""><div><b><small>J${n+1}</small><span></span></b><span class="pips"></span><em></em></div><strong></strong><u></u>`,Ye("#hud").append(e),Bl.push({e,img:e.querySelector("img"),name:e.querySelector("b span"),nm:e.querySelector("b"),em:e.querySelector("em"),u:e.querySelector("u"),p:e.querySelector(".pips"),n:e.querySelector("strong"),pips:[],val:null,st:"",bar:-1})}),wa=Tt("div","clock"),wa.hidden=!0,Ye("#hud").prepend(wa),document.fonts?.ready&&document.fonts.ready.then(()=>{Xd=!0})}var wa,Dm="",Xd=!1;function Zd(n=-1){st.mode==="rondas"&&(Bl.forEach((e,t)=>e.pips.forEach((i,s)=>{i.className=s<at[t].caidas?t===n&&s===at[t].caidas-1?"w new":"w":""})),n>=0&&setTimeout(()=>Bl[n].pips.forEach(e=>e.classList.remove("new")),650))}function qm(){Xd&&$d()&&(Xd=!1);for(let n=0;n<3;n++){let e=at[n],t=Bl[n],i=st.respawn&&e.lives!==0,s=e.on?e.out?i?"b":Pe.over?"o":"oh":e.pu>=0?"p"+e.pu:"":"";s!==t.st&&(t.st=s,t.e.classList.toggle("out",e.out),t.e.classList.toggle("pu",e.pu>=0&&!e.out),t.em.textContent=s==="b"?"Ya regresa":s==="oh"?"Avienta jitomates":s==="o"?"Fuera":e.out?"En el p\xFAblico":e.pu>=0?s3[e.pu]:"");let r=e.pu>=0&&!e.out?Math.round(e.puT/r3[e.pu]*60)/60:0;if(r!==t.bar&&(t.bar=r,t.u.style.transform=`scaleX(${r})`),!e.on||st.mode==="rondas")continue;if(st.mode==="vidas"){e.lives!==t.val&&(t.pips.forEach((l,o)=>{l.className=o<e.lives?"w":""}),t.val=e.lives);continue}let a=Math.floor(e.pts);if(a!==t.val&&(t.val!==null&&a!==t.val&&st.mode!=="cinturon"&&(t.n.classList.remove("up"),t.n.offsetWidth,t.n.classList.add("up")),t.val=a,t.n.textContent=a<0?"\u2212"+-a:a,st.mode==="cinturon"&&t.pips[0].style.setProperty("--p",a/st.goal)),st.mode==="cinturon"){let l=Pe.holder===n;l!==t.h&&(t.h=l,t.e.classList.toggle("has",l))}}if(!wa.hidden){let n=Pe.golden?"0:00":Nm(Pe.clock);n!==Dm&&(Dm=n,wa.textContent=n,wa.classList.toggle("hot",st.mode==="tiempo"&&Pe.clock<=10))}}function Pi(n,e="",t=1.6,i=!1){let s=Ye("#banner");s.classList.remove("in"),s.classList.toggle("top",!!i),s.classList.toggle("win",i==="win"),s.firstElementChild.textContent=n,s.lastElementChild.textContent=e,s.firstElementChild.style.fontSize=n.length>11?`min(${(200/n.length).toFixed(1)}vw,31vh)`:"",s.style.setProperty("--d",t+"s"),s.offsetWidth,s.classList.add("in")}function Xm(n,e){Ye("#champ .prize").innerHTML=e.coins?`+${e.coins} fichas${e.ups?`. Subieron de nivel: +${e.ups*100} m\xE1s`:""}`:"";let t=ni(n),i=Ye("#champ h2"),s=Pe.tie?"EMPATE":t.name,r=ji(),a=st.mode==="infinito",l=c=>st.mode==="rondas"?c.caidas:st.mode==="vidas"?c.lives:Math.floor(c.pts);i.textContent=s,i.style.setProperty("--fit",Math.min(1,7.6/s.length)),Ye("#champ p").textContent=Pe.tie?`Nadie se despeg\xF3 en ${Nm(Pe.clock)} de lucha`:`Jugador ${n+1}, ${t.f?"campeona":"campe\xF3n"} ${a?`tras ${Nm(Pe.clock)} de lucha`:r.title(st.goal)}`,Ye("#champ th:nth-child(2)").textContent=r.col;let o=Ye("#champ tbody");o.innerHTML="",[0,1,2].filter(c=>at[c].on).sort((c,u)=>(u===n)-(c===n)||l(at[u])-l(at[c])||at[u].tumbados-at[c].tumbados).forEach(c=>{let u=at[c],h=Tt("tr","",`<td><small>J${c+1}</small>${ni(c).name}</td><td>${l(u)<0?"\u2212"+-l(u):l(u)}</td><td>${u.tumbados}</td><td>${u.topes}</td><td>${u.planchas}</td>`);Lm(h,c),o.append(h)}),Ye("#champ").hidden=!1}var Um=[],a3='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5h7V12c0 .7.4 1.4 1 1.8l5.4 2.8c1.3.7 2.1 2 2.1 3.4v.5H4z"/><path d="M3 21h18v1.6H3z"/></svg>',o3='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-10 12 12)"><path d="M7.5 2.5h6A5.5 5.5 0 0 1 19 8v4.5a5 5 0 0 1-5 5H8.5A4.5 4.5 0 0 1 4 13V6.5a4 4 0 0 1 3.5-4z"/><path d="M4.3 8.2 2 9.6a2.9 2.9 0 0 0 3 5l1.2-.7z"/><rect x="7" y="18.6" width="9.5" height="3.4" rx="1.4"/></g></svg>';function Ym(){Bu&&(Ye("#touch").hidden=!1,[0,1,2].forEach(n=>{let e=Tt("div","zone",'<div class="stick"><i></i></div><button class="tj">'+a3+'Salto</button><button class="td">'+o3+"Tope</button>");Ye("#touch").append(e),Um.push(e),e.dataset.j="J"+(n+1);let t=e.firstElementChild,i=t.firstElementChild,s=Hd[n],r=-1,a=o=>{let c=i.getBoundingClientRect(),u=c.width*.42,h=(o.clientX-c.left-c.width/2)/u,f=(o.clientY-c.top-c.height/2)/u,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),s.x=p<.2?0:h,s.y=p<.2?0:f,i.style.setProperty("--x",h*c.width*.26+"px"),i.style.setProperty("--y",f*c.width*.26+"px")},l=o=>{o.pointerId===r&&(r=-1,s.x=s.y=0,i.style.setProperty("--x","0px"),i.style.setProperty("--y","0px"))};t.onpointerdown=o=>{if(!(r>=0)){r=o.pointerId;try{t.setPointerCapture(r)}catch{}a(o)}},t.onpointermove=o=>{o.pointerId===r&&a(o)},t.onpointerup=t.onpointercancel=l,e.querySelector(".tj").onpointerdown=()=>go(n,"jump"),e.querySelector(".td").onpointerdown=()=>go(n,"dash")}))}var fg={};ih(fg,{IC:()=>Aa,UIx:()=>ct,back:()=>Hr,build:()=>ig,face:()=>sg,nav:()=>ug,nudge:()=>Kd,openCat:()=>yo,paint:()=>Vi,paintDress:()=>_o,press:()=>hg,quit:()=>Qd,refresh:()=>og,seeing:()=>Gl,show:()=>ag,star:()=>rg});var{sin:Gu,cos:Vu,PI:vo,min:Ly,max:cI}=Math,ku=vo*2,Dy={original:{k:.66,min:.54,p:["quieto"],yaw:.16,d:6,y:1.6},rayo:{k:1,min:.74,p:["lucha","run",1.3],yaw:.85,d:7,y:1.2,e:-.06,g:-.12},dona:{k:.62,p:["saluda"],yaw:-.3,d:6.2,y:1.62,e:.1,g:.06},sarape:{k:.7,p:["fest","forzudo",.5],yaw:0,d:6.6,y:1.5,e:-.12},talavera:{k:.66,min:.54,p:["espalda"],yaw:2.35,d:6.2,y:1.56,e:.04},medianoche:{k:1,min:.72,p:["lucha","jump",1],yaw:-.5,d:7.4,y:1.3,e:-.2,g:.12},flamas:{k:1,min:.72,p:["lucha","dash",1],yaw:-.55,d:7,y:1.16,e:-.12,g:.12,cab:-1.05},alebrije:{k:1,min:.66,p:["abre"],yaw:-.2,d:7.4,y:1.3,e:.2,g:-.07},oro:{k:.8,min:.62,p:["campeon"],yaw:.22,d:6.9,y:1.6,e:-.14},brazos:{k:.72,min:.56,p:["fest","brazos",.45],yaw:.1,d:6.7,y:1.66,e:-.1},cumbia:{k:1,min:.64,p:["fest","cumbia",.3],yaw:.4,d:7,y:1.3,g:.1},forzudo:{k:.6,min:.5,p:["fest","forzudo",1.6],yaw:-.5,d:5.4,y:1.62,e:-.05},trompo:{k:1,min:.62,p:["fest","trompo",.08],yaw:.2,d:7,y:1.26,e:.36},lagartijas:{k:1,min:.86,p:["fest","lagartijas",.2],yaw:.95,d:6.6,y:.8,e:.14},maroma:{k:1,p:["fest","maroma",.84],yaw:3.6,d:7,y:1.5,g:-.1}},Uy={oro:[{c:0,p:["campeon"],yaw:.05,d:9,y:1.4,k:.8,min:.62},{c:1,p:["fest","forzudo",.5],x:-1.75,z:-.7,yaw:.35},{c:4,p:["fest","brazos",.45],x:1.75,z:-.7,yaw:-.35}],maroma:[{c:5,p:["fest","maroma",.84],yaw:3.6,d:9,y:1.4},{c:0,p:["abre"],x:-1.95,z:-.4,yaw:.3},{c:2,p:["fest","brazos",.45],x:1.95,z:-.4,yaw:-.3}]},Fy=[{k:.72,min:.5,p:["firma",0,1.35],yaw:.15,d:7,y:1.5,e:-.06},{k:.72,min:.5,p:["firma",0,1],yaw:.15,d:6.6,y:1.54,e:-.1},{k:.72,min:.5,p:["firma",0,1.6],yaw:.2,d:7.4,y:1.5,e:-.12,g:.08},{k:.72,min:.5,p:["firma",0,1.9],yaw:.1,d:6.8,y:1.6,g:-.05},{k:.72,min:.5,p:["firma",0,2.1],yaw:.35,d:6.2,y:1.3,e:.05,g:.08},{k:.72,min:.5,p:["firma",0,4],yaw:-.3,d:6.6,y:1.5,g:-.07}],Ta=(n,e)=>{n.beginPath(),e.forEach(([t,i],s)=>n[s?"lineTo":"moveTo"](t,i)),n.closePath(),n.fill()},Hu=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},Zm=(n,e,t,i,s)=>{n.lineWidth=s,n.beginPath(),n.arc(e,t,i,0,7),n.stroke()},Jm=(n,e,t,i,s=5,r=.45,a=0)=>Ta(n,Array.from({length:s*2},(l,o)=>{let c=o*vo/s-vo/2+a,u=o%2?i*r:i;return[e+Vu(c)*u,t+Gu(c)*u]})),l3=(n,e,t,i,s)=>{n.lineWidth=s,n.lineCap="butt",n.beginPath(),n.arc(0,0,e,t,i),n.stroke(),n.save(),n.rotate(i),Ta(n,[[e-s*1.25,-.02],[e+s*1.25,-.02],[e,s*2]]),n.restore()},Ny={original(n){for(let e=0;e<14;e++)n.save(),n.rotate(e*vo/7),Ta(n,[[-.09,-.86],[.09,-.86],[.2,-2.4],[-.2,-2.4]]),n.restore();Hu(n,0,0,.74)},rayo(n){n.rotate(.2),Ta(n,[[.42,-1.5],[-.78,.18],[-.12,.18],[-.5,1.5],[.86,-.34],[.16,-.34]])},dona(n){Zm(n,0,0,.66,.44)},sarape(n){for(let e=0;e<4;e++){let t=-1.15+e*.62;n.lineWidth=.2,n.lineJoin="miter",n.beginPath();for(let i=-8;i<=8;i++)n.lineTo(i*.32,t+(i&1?.3:0));n.stroke()}},talavera(n){for(let e=0;e<8;e++)n.save(),n.rotate(e*vo/4+.39),n.beginPath(),n.ellipse(0,-.68,.25,.42,0,0,7),n.fill(),n.restore();Zm(n,0,0,1.24,.07)},medianoche(n){n.beginPath(),n.arc(-.05,-.1,.92,.45,ku-.75),n.arc(.36,-.3,.74,ku-.95,.72,!0),n.fill(),Jm(n,.72,-.66,.17,4,.36),Jm(n,.92,.28,.11,4,.36),Jm(n,.42,-.98,.08,4,.36)},flamas(n){for(let[e,t]of[[-1.5,1.2],[-.98,1.85],[-.36,1.2],[.28,1.35],[.92,2],[1.5,1.3]])n.save(),n.translate(e,1.08),n.scale(.92,t/1.5),n.beginPath(),n.moveTo(-.36,0),n.bezierCurveTo(-.62,-.62,-.02,-.7,-.08,-1.5),n.bezierCurveTo(.36,-1.05,.22,-.8,.36,-.62),n.bezierCurveTo(.5,-.4,.44,-.2,.36,0),n.fill(),n.restore()},alebrije(n){for(let[e,t,i]of[[-.62,-.5,.52],[.7,-.62,.4],[.78,.55,.5],[-.8,.62,.36]]){Zm(n,e,t,i*.62,i*.26),Hu(n,e,t,i*.24);for(let s=0;s<10;s++)Hu(n,e+Vu(s*.628)*i*1.02,t+Gu(s*.628)*i*1.02,i*.14)}},oro(n){},brazos(n){for(let e=0;e<9;e++)n.save(),n.translate(0,.35),n.rotate((e-4)*.36),Ta(n,[[-.05,-.75],[.05,-.75],[.12,-1.7],[-.12,-1.7]]),n.restore()},cumbia(n){for(let[e,t,i,s]of[[-.78,-.42,.62,-.15],[.8,-.12,.78,.15]])n.save(),n.translate(e,t),n.rotate(s),n.scale(i,i),n.beginPath(),n.ellipse(-.32,.62,.27,.2,-.4,0,7),n.ellipse(.4,.46,.27,.2,-.4,0,7),n.fill(),Ta(n,[[-.18,.6],[-.18,-.6],[.66,-.82],[.66,.44],[.52,.44],[.52,-.42],[-.04,-.27],[-.04,.6]]),n.restore()},forzudo(n){n.translate(0,-.1),n.rotate(-.16),n.fillRect(-1.5,-.07,3,.14);for(let e of[-1,1])n.fillRect(e*.92-.13,-.62,.26,1.24),n.fillRect(e*1.22-.11,-.44,.22,.88)},trompo(n){n.translate(0,.1),n.scale(1,.62),n.lineCap="round",n.lineWidth=.15;for(let e=0;e<3;e++){n.beginPath();for(let t=0;t<=40;t++){let i=e*ku/3+t*.09,s=.25+t*.036;n.lineTo(Vu(i)*s,Gu(i)*s)}n.stroke()}},lagartijas(n){n.lineCap="butt";for(let e=0;e<4;e++)n.lineWidth=.17,n.beginPath(),n.moveTo(-.66+e*.36,-.9),n.lineTo(-.76+e*.36,.1),n.stroke();n.beginPath(),n.moveTo(-1.02,-.12),n.lineTo(.72,-.72),n.stroke()},maroma(n){n.translate(0,0),l3(n,.88,-vo*1.08,vo*.42,.24)}},c3=["#19b9c4","#ff8a3c","#ffb51f","#ffb51f","#19b9c4","#ff7a6b"],u3=["trompo","brazos","medianoche","talavera","alebrije","original"];function Oy(n,e,t,i=0,s){if(t<0){let x=n.getContext("2d"),M=n.width,S=n.height,y=Ly(M,S)/2;x.save(),x.fillStyle=s.bg,x.fillRect(0,0,M,S),x.translate(M/2,S*.46),x.scale(y,y),x.fillStyle=x.strokeStyle="#fff",x.globalAlpha=.5,Ny[u3[i]](x),x.globalAlpha=.3,x.fillStyle=s.main;let w=M/y,_=.13;for(let m=0;m<14;m++)for(let b=-w;b<w;b+=_)Hu(x,b+(m&1)*_/2,S*.54/y-m*_/2,_*.42*(1-m/14));x.restore();return}let r=n.getContext("2d"),a=n.width,l=n.height,o=Ly(a,l)/2,[c,u,h]=zr[t];r.save(),r.fillStyle=u,r.fillRect(0,0,a,l),r.translate(a/2,l*.48),r.scale(o,o);let f=a/o,p=l/o,g=(x,M,S)=>{r.fillStyle=S;for(let y=0;y<x;y++){let w=M+y*ku/x,_=ku/x/4;Ta(r,[[0,0],[Vu(w-_)*4,Gu(w-_)*4],[Vu(w+_)*4,Gu(w+_)*4]])}},d=(x,M,S,y)=>{r.fillStyle=x;let w=.115;for(let _=0;;_++){let m=M+_*w*.5;if(m>S)break;let b=y?(S-m)/(S-M):(m-M)/(S-M);for(let P=-f+(_&1)*w/2;P<f;P+=w)Hu(r,P,m,w*.4*b)}},v=e==="rayo"?"#ff6fae":c3[i];if(t||(r.fillStyle="#f6ead0",r.fillRect(-f,-p,2*f,2*p),d(v,-.15,p*.6)),t===1&&(r.fillStyle=h,r.globalAlpha=.42,Ta(r,[[f,-p],[f,p],[-f*.62,p]]),r.globalAlpha=1),t===2&&(g(12,.13,"#7a1fd0"),d(h,-.1,p*.62)),t===3){g(16,.1,c);let x=r.createRadialGradient(0,0,.1,0,0,1.25);x.addColorStop(0,"#fff6c9"),x.addColorStop(1,"rgba(255,216,74,0)"),r.fillStyle=x,r.fillRect(-f,-p,2*f,2*p)}r.fillStyle=r.strokeStyle=t?c:v,r.globalAlpha=[1,.62,.72,.9][t],r.save(),Ny[e]?.(r),r.restore(),r.restore()}var Ea=(n,e=document)=>[...e.querySelectorAll(n)],Gi=(n,e="0 0 24 24")=>`<svg viewBox="${e}" aria-hidden="true">${n}</svg>`,Aa={ojo:Gi('<path d="M1.500 12C4 7 7.700 4.800 12 4.800S20 7 22.500 12C20 17 16.300 19.200 12 19.200S4 17 1.500 12z" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.900"/>'),lobby:Gi('<path d="M6 3.6v16.8a1.4 1.4 0 0 0 2.1 1.2l13.4-8.4a1.4 1.4 0 0 0 0-2.4L8.1 2.4A1.4 1.4 0 0 0 6 3.6z"/>'),ropero:Gi('<path d="M12 9.6V8.2c0-.7.5-1.1 1-1.5a2.6 2.6 0 1 0-4-2.200M12 9.600 2.800 16.400c-1.200.9-.6 2.800.9 2.800h16.600c1.500 0 2.100-1.900.9-2.800z" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'),modo:Gi('<path d="M6 3h12v2h4v3c0 3-2 4.700-4.600 5-1 1.600-2.500 2.600-4.100 2.900V18H17v3H7v-3h3.700v-2.100c-1.600-.3-3.100-1.300-4.100-2.900C4 12.700 2 11 2 8V5h4zm0 4.300H4.300V8c0 1.300.6 2.100 1.900 2.500A9 9 0 0 1 6 8.600zm12 0v1.300a9 9 0 0 1-.2 1.900c1.300-.4 1.900-1.200 1.900-2.500v-.7z"/>'),tienda:Gi('<path d="M1.500 3.200h3.300c.6 0 1 .4 1.200 1L6.500 6H21c1 0 1.600.900 1.300 1.800l-1.900 6.400c-.2.600-.7 1-1.300 1H8.800l.4 1.600h10v2.400H8.200c-.6 0-1-.4-1.200-1L3.900 5.600H1.500z"/><circle cx="9.600" cy="21" r="1.900"/><circle cx="17.600" cy="21" r="1.900"/>'),ajustes:Gi('<path fill-rule="evenodd" d="m10 1.500-.6 2.900-1.900.8L5 3.600 2.200 6.400l1.600 2.500-.8 1.900-2.900.6v4l2.900.6.8 1.900-1.600 2.500L5 23.200l2.500-1.600"/>',"0 0 24 24"),corona:Gi('<path d="M2.500 7.200c0-1 1.100-1.500 1.900-.900L8 9.200l3-5.100a1.150 1.150 0 0 1 2 0l3 5.100 3.600-2.900c.8-.6 1.900-.1 1.900.9L20 17.800a1.500 1.500 0 0 1-1.500 1.200h-13A1.500 1.500 0 0 1 4 17.800z"/>'),ficha:Gi('<circle cx="12" cy="12" r="11"/><path class="f" fill-rule="evenodd" d="M12 5.200c3.800 0 5.700 2.500 5.700 5.800 0 4.200-2.400 7.600-5.700 7.600S6.300 15.200 6.300 11c0-3.300 1.900-5.800 5.700-5.800zM8 10.200c.4 2 2 2.700 3.200 1.800-.2-1.700-1.400-2.400-3.200-1.800zm8 0c-1.800-.6-3 .1-3.200 1.800 1.200.9 2.800.2 3.200-1.800zM10 14.800v1.300h4v-1.300z"/>')};Aa.ajustes=Gi(`<path fill-rule="evenodd" d="${Array.from({length:8},(n,e)=>[[-.27,8],[-.17,11.4],[.17,11.4],[.27,8]].map(([t,i],s)=>{let r=e*Math.PI/4+t;return`${e||s?"L":"M"}${(12+Math.sin(r)*i).toFixed(2)} ${(12-Math.cos(r)*i).toFixed(2)}`}).join("")).join("")}ZM12 8.300a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400z"/>`);var h3=["lobby","ropero","modo","tienda","ajustes"],jm={lobby:"Lobby",ropero:"Vestidor",modo:"Modo de juego",tienda:"Tienda",ajustes:"Ajustes"},ct={tab:"lobby",who:0,cat:"",shelf:"destacado",see:null},f3=[["l","Luchador"],["t","Trajes"],["f","Festejos"]],It,tg=[],ng=[],Wn=(n,e)=>(n.onclick=t=>{t.stopPropagation(),e(n)},n),Jd=n=>`<span class="coin">${Aa.ficha}<b>${n}</b></span>`;function ig(n){It=n,Ea("[data-ic]").forEach(s=>{s.innerHTML=Aa[s.dataset.ic]}),h3.forEach((s,r)=>{let a=Tt("button","",Aa[s]);a.dataset.t=s,a.title=`${jm[s]} (${r+1})`,a.setAttribute("aria-label",jm[s]),Ye("#tabs").append(Wn(a,()=>It.tab(s)))}),[0,1,2].forEach(s=>{let r=Tt("article","slot"),a=Tt("button","fig"),l=Tt("div","plate"),o=Tt("button","ar",Gi('<path d="M15 4 7 12l8 8"/>')),c=Tt("button","nm","<small></small><b></b><em></em>"),u=Tt("button","ar",Gi('<path d="m9 4 8 8-8 8"/>')),h=Tt("button","x",Gi('<path d="m6 6 12 12M18 6 6 18"/>')),f=Tt("p","ks");Wn(a,()=>Kt[s]?It.dress(s):It.enter(s)),Wn(o,()=>It.cycle(s,-1)),Wn(u,()=>It.cycle(s,1)),Wn(c,()=>Kt[s]?It.change(s):It.enter(s)),Wn(h,()=>It.leave(s)),h.setAttribute("aria-label",`Sacar al jugador ${s+1}`),o.setAttribute("aria-label",`Jugador ${s+1}: luchador anterior`),u.setAttribute("aria-label",`Jugador ${s+1}: luchador siguiente`),l.append(o,c,u,h),r.append(a,l,f),Ye("#slots").append(r),tg.push({s:r,fig:a,plate:l,a:o,z:u,x:h,ks:f,j:c.children[0],n:c.children[1],c:c.children[2],nm:c}),Ye("#who").append(Wn(Tt("button","",`J${s+1}`),()=>It.dress(s)))}),Ri.forEach(s=>{let r=_t[s],a=Tt("button","r",'<img alt=""><i></i>');a.style.setProperty("--c",r.main),a.style.setProperty("--tc",r.tc),Wn(a,()=>It.pick(s)),Ye("#roster").append(a),ng.push({b:a,c:s,i:a.querySelector("i"),img:a.firstChild})});for(let[s,r]of f3){let a=Tt("button","cat",`<span class="ct"><b>${r}</b><small></small><em></em></span><span class="art"><canvas></canvas><canvas class="mu"></canvas></span>`),l=Tt("button","",r);a.dataset.k=l.dataset.k=s,Ye("#cats").append(Wn(a,()=>yo(s))),Ye("#secc").append(Wn(l,()=>{ct.cat!==s&&yo(s)}))}Wn(Ye("#rBack"),Hr),Wn(Ye("#pBack"),Hr),Wn(Ye("#aBack"),Hr);for(let[s,r]of[["destacado","Destacado"],["t","Trajes"],["f","Festejos"]]){let a=Tt("button","",r);a.dataset.k=s,Ye("#shelves").append(Wn(a,()=>{ct.shelf=s,It.snd("tick"),t0()}))}let e=Ye("#grid"),t=s=>{let r=s.target.closest?.(".it");r&&r!==t.b&&(t.b=r,r.tryOn?.())},i=()=>{t.b&&(t.b=null,Qm())};e.addEventListener("pointerover",s=>{s.pointerType==="mouse"&&t(s)}),e.addEventListener("focusin",t),e.addEventListener("pointerleave",s=>{s.pointerType==="mouse"&&i()}),e.addEventListener("focusout",s=>{e.contains(s.relatedTarget)||i()}),addEventListener("click",s=>{s.detail&&document.activeElement?.blur?.()},!0),addEventListener("pointerdown",()=>document.body.classList.remove("nav"),!0)}function sg(n,e){let t=ng.find(i=>i.c===n);t.img.src=e}var d3=n=>{let e=bs[n],t=["up","left","down","right"].map(i=>e[i]);return t.every(i=>i.startsWith("Arrow"))?"Flechas":t.map(Br).join(t.every(i=>Br(i).length===1)?"":" ")};function Vi(){let n=Kt.filter(Boolean).length,e=Am(),t=document.body.dataset.s==="mode"?"modo":ct.tab;Ye("#bar h1").textContent=bt?"Vista previa":jm[t],Ea("#tabs button").forEach(s=>{s.classList.toggle("on",s.dataset.t===t),s.setAttribute("aria-current",s.dataset.t===t?"page":"false")}),Ye("#nCoins").textContent=nt.coins,Ye("#nCrowns").textContent=nt.crowns.reduce((s,r)=>s+r,0),Ye("#bar").classList.toggle("pad",ri.some(s=>s>=0));let i=qd(nt.lvl);Ye("#lvl b").textContent="Nivel "+nt.lvl,Ye("#lvl em").textContent=`${nt.xp}/${i}`,Ye("#lvl i").style.transform=`scaleX(${nt.xp/i})`,Ye("#lvl").setAttribute("aria-label",`Nivel ${nt.lvl}, ${nt.xp} de ${i}`),tg.forEach((s,r)=>{let a=Kt[r],l=ni(r),o=bs[r];s.s.classList.toggle("h",a),s.s.classList.toggle("next",e===r),s.plate.style.setProperty("--c",l.main),s.plate.style.setProperty("--tc",l.tc),s.a.hidden=s.z.hidden=s.x.hidden=!a,s.j.textContent=a?"J"+(r+1):`Jugador ${r+1}`,s.n.textContent=a?Ii(l.name):Bu?"Toca para entrar":"Entra con "+Br(o.jump);let c=a?nt.crowns[ht[r]]:0;s.c.hidden=!c,s.c.innerHTML=c?Aa.corona+c:"",s.nm.setAttribute("aria-label",a?`Jugador ${r+1}, ${Ii(l.name)}${c?`, ${c} coronas`:""}. Elegir otro luchador`:`Entrar como jugador ${r+1}`),s.fig.setAttribute("aria-label",a?`Vestir al jugador ${r+1}`:`Entrar como jugador ${r+1}`),s.fig.title=a?"Vestidor":"",s.ks.innerHTML=Bu?"":ri[r]>=0?`<kbd>Mando ${ri[r]+1}</kbd>`:`<kbd>${d3(r)}</kbd><span><kbd>${Br(o.jump)}</kbd> salto</span><span><kbd>${Br(o.dash)}</kbd> tope</span>`});for(let s of ng){let r=kr(s.c);s.b.classList.toggle("t",r>=0),s.i.textContent=r>=0?"J"+(r+1):"",s.b.setAttribute("aria-pressed",String(r>=0)),s.b.title=Ii(_t[s.c].name),s.b.setAttribute("aria-label",Ii(_t[s.c].name)+(r>=0?`, elegido por el jugador ${r+1}`:e>=0?`, elegir para el jugador ${e+1}`:""))}Ye("#ready").textContent=ti.turn>=0?`Elige luchador para el Jugador ${ti.turn+1}`:["Elijan luchador","Falta otro jugador","Puede entrar uno m\xE1s","Los tres est\xE1n listos"][n],Ye("#bStart").setAttribute("aria-disabled",String(n<2)),Ea("#who button").forEach((s,r)=>{let a=Kt[r];s.classList.toggle("on",r===ct.who),s.textContent=`J${r+1}${a?"":" +"}`,s.setAttribute("aria-pressed",String(r===ct.who)),s.setAttribute("aria-label",a?`Jugador ${r+1}`:`Entrar como jugador ${r+1}`)})}function rg(n,e,t){let i=Ye("#star"),s=_t[n];if(!i||!s)return;i.style.setProperty("--c",s.main),i.style.setProperty("--s",s.soft),i.children[0].textContent=e?`En esta esquina, J${t+1}`:"En esta esquina";let r=i.children[1];r.textContent=r.dataset.t=Ii(s.name),i.children[2].textContent=s.apodo,i.classList.remove("in"),i.offsetWidth,i.classList.add("in")}function Kd(){tg.forEach(n=>{n.s.classList.contains("h")||(n.s.classList.remove("nudge"),n.s.offsetWidth,n.s.classList.add("nudge"))})}function Qd(){bt=ct.see=null,It.fit()}function ag(n){Qd(),ct.tab=n,Ea(".pane").forEach(e=>e.hidden=e.id!==n),n==="ropero"&&yo("",!0),n==="tienda"&&t0(),Vi()}var e0=[Gi('<circle cx="12" cy="12" r="7.500"/>'),Gi('<path d="M12 1.500 21.500 12 12 22.500 2.500 12z"/>'),Gi('<path d="m12 1 3.200 7.300 7.900.8-5.900 5.300 1.700 7.800L12 18.200l-6.900 4 1.700-7.800L.9 9.100l7.900-.8z"/>'),Aa.corona],p3=n=>e0[n]+pm[n];function jd(n,e,{c:t,foot:i,on:s,tag:r,eye:a,cls:l="",q:o}){let c=e.r??3,u=_t[t],h=n==="l",f=Tt("button",`it r${h?"l":c} ${l}${s?" on":""}`),p=Tt("span","cu"),g=Tt("span","art"),d=document.createElement("canvas"),v=document.createElement("canvas"),x=h?[u.bg,u.bg,u.deep]:zr[c];return["--cl","--md","--hd"].forEach((M,S)=>f.style.setProperty(M,x[S])),v.className="mu",g.append(d,v),h||g.append(Tt("span","ins",e0[c])),p.append(g,Tt("span","tx",`<b>${e.name}</b><span class="ft">${i}</span>`)),a&&g.append(Tt("span","eye",Aa.ojo)),r&&g.append(Tt("span","tag",r)),f.append(p),h||(f.title=pm[c]),It.photo(v,By(n,e,t,l.includes("trio")),"",()=>ky(d,h?-1:c,e.id,t)),f}var By=(n,e,t,i)=>n==="p"?e.cast:i?Uy[e.id].map(s=>({...s,t:n==="t"?e.id:"original"})):[{c:t,t:n==="f"?nt.wear.t[t]:e.id,...n==="l"?Fy[t]:Dy[e.id]}],ky=(n,e,t,i)=>{let s=n.clientWidth,r=n.clientHeight,a=Math.min(1.5,720/Math.max(s,r));n.width=Math.max(8,s*a),n.height=Math.max(8,r*a),Oy(n,t,e,i,_t[i])};function og(){bt||(ct.tab==="ropero"&&_o(),ct.tab==="tienda"&&t0())}function m3(n){Ea(".cat").forEach(e=>{let t=e.dataset.k,i=t==="f"?po(nt.wear.f[n]):or(nt.wear.t[n]),s=_t[n],r=t==="l",a=t==="t"?Fr:Or,l=r?[s.bg,s.bg,s.deep]:zr[i.r],[o,c]=e.querySelectorAll("canvas");["--cl","--md","--hd"].forEach((u,h)=>e.style.setProperty(u,l[h])),e.querySelector("small").innerHTML=r?Ii(s.name):e0[i.r]+i.name,e.querySelector("em").textContent=r?`${_t.length} luchadores`:`Tienes ${a.filter(u=>cr(t,u.id)).length} de ${a.length}`,c.getContext("2d").clearRect(0,0,c.width,c.height),It.photo(c,By(t,i,n),"",()=>ky(o,r?-1:i.r,i.id,n))})}var Km="Es tuyo",lg=()=>ht[ct.who]<0?0:ht[ct.who];function yo(n,e){ct.cat=n,e||It.snd("tick"),_o(),It.layout(),!e&&document.body.classList.contains("nav")&&cg()}function g3(n,e){let t=lg(),i=Ye("#placa"),s=_t[t];if(n==="l"||!n){i.children[0].textContent=Ii(s.name),i.children[1].textContent=s.apodo;return}let r=nt.wear[n][t],a=e||(n==="t"?or(r):po(r));i.children[0].textContent=a.name,i.children[1].innerHTML=p3(a.r)+(a.id===r?"":cr(n,a.id)?", es tuyo":", vista previa")}function Qm(n,e){let t=lg();if(!bt){if(g3(e?n:ct.cat,e),!e)return It.fit();It.fit(t,n==="t"?e.id:nt.wear.t[t],n==="f"?e.id:nt.wear.f[t]),n==="f"&&It.turn()}}function _o(){let n=ct.cat,e=lg(),t=Ye("#grid");if(Qm(),Ye("#cats").hidden=!!n,Ye("#shelf").hidden=!n,!n)return m3(e);let i=n==="t"?Fr:Or;if(t.dataset.k=n,t.textContent="",Ea("#secc button").forEach(s=>{s.classList.toggle("on",s.dataset.k===n),s.setAttribute("aria-pressed",String(s.dataset.k===n))}),Ye("#tengo").textContent=n==="l"?"":`Tienes ${i.filter(s=>cr(n,s.id)).length} de ${i.length}`,n==="l"){Ri.forEach(s=>{let r=kr(s),a=r===ct.who,l=_t[s];t.append(Wn(jd("l",{...or(nt.wear.t[s]),name:Ii(l.name)},{c:s,on:a,foot:r>=0?`Jugador ${r+1}`:"Libre"}),()=>{a||(yy(ct.who,s),It.changed(ct.who),zy(Ri.indexOf(s)))}))});return}i.forEach((s,r)=>{let a=nt.wear[n][e]===s.id,l=cr(n,s.id),o=jd(n,s,{c:e,on:a,foot:a?"Puesto":l?Km:Jd(s.price),cls:(s.r===3?"hero":"")+(l?" mine":"")});o.tryOn=()=>Qm(n,s),t.append(Wn(o,()=>{if(!l)return eg(n,s);Cm(e,n,s.id),It.wore(e),It.snd("join",e),zy(r)}))})}var zy=n=>{let e=document.body.classList.contains("nav")||Ye("#grid").contains(document.activeElement);_o(),Vi(),e&&Ye("#grid").children[n]?.focus({preventScroll:!0})};function t0(){let n=Ye("#goods"),e=ct.shelf;n.dataset.k=e,Ea("#shelves button").forEach(i=>{i.classList.toggle("on",i.dataset.k===e),i.setAttribute("aria-pressed",String(i.dataset.k===e))}),n.textContent="";let t=(i,s,r)=>{let a=cr(i,s.id);n.append(Wn(jd(i,s,{c:s.who,foot:a?Km:Jd(s.price),eye:!0,cls:(a?"mine ":"")+(r||(s.r===3?"trio":""))}),()=>eg(i,s)))};if(e==="destacado"){let i=[...Il.t.map(o=>["t",o]),...Il.f.map(o=>["f",o])],s=i.filter(([o,c])=>!cr(o,c)),r=o=>o.reduce((c,[u,h])=>c+(u==="t"?or(h):po(h)).price,0),a=r(s),l=Math.round(a*Il.off/10)*10;n.append(Wn(jd("p",{...Il,r:2},{eye:!0,foot:s.length?`<s>${a}</s>${Jd(l)}`:Km,cls:"wide"+(s.length?"":" mine"),tag:s.length?`Ahorra ${a-l}`:""}),()=>eg("p",{...Il,r:2})));for(let[o,c]of[["t","oro"],["f","maroma"],["t","flamas"],["t","medianoche"]])t(o,o==="t"?or(c):po(c),"alto")}else(e==="t"?Fr:Or).filter(i=>i.price).forEach(i=>t(e,i))}var bt=null,x3=n=>cr(n[0],n[1]);function eg(n,e){let t=n==="p"?[...e.t.map(r=>["t",r]),...e.f.map(r=>["f",r])]:[[n,e.id]],i=ct.tab==="ropero"?ct.who:Kt.indexOf(!0),s=document.activeElement?.closest?.("#grid,#goods");bt=ct.see={k:n,it:e,parts:t,at:0,c:i>=0&&ht[i]>=0?ht[i]:n==="p"?3:e.who??0,r:e.r??3,back:s?[...s.children].indexOf(document.activeElement):-1},Ye("#"+ct.tab).hidden=!0,Ye("#ver").hidden=!1,It.snd("tick"),It.see(),Wu(),Vi(),document.body.classList.contains("nav")&&Ye("#ver .row button")?.focus({preventScroll:!0})}var v3=([n,e])=>(n==="t"?or(e):po(e)).name,y3=()=>{let[n,e]=bt.parts[bt.at],t=n==="t"?e:bt.k==="p"?bt.parts[0][1]:nt.wear.t[bt.c];return It.fit(bt.c,t,n==="f"?e:nt.wear.f[bt.c]),t},_3=()=>{let n=bt.parts.filter(t=>!x3(t)),e=n.reduce((t,[i,s])=>t+(i==="t"?or(s):po(s)).price,0);return[n,bt.k==="p"?Math.round(e*bt.it.off/10)*10:e]},Gl=()=>bt&&{c:bt.c,fest:bt.parts[bt.at][0]==="f"};function Wu(n=!0){let e=Ye("#ver"),t=e.querySelector(".row"),[i,s]=_3(),r=Ye("#vtxt"),a=y3(),l=document.activeElement,o=l?.closest?.("#vparts,#vcast"),c=o&&[...o.children].indexOf(l);if(e.querySelector("h2").textContent=bt.it.name,e.querySelector(".rar").innerHTML=`${e0[bt.r]}${{t:"Traje",f:"Festejo",p:"Paquete"}[bt.k]} ${["com\xFAn","raro","\xE9pico","de leyenda"][bt.r]}`,e.querySelector(".placa b").textContent=Ii(_t[bt.c].name),e.style.setProperty("--cl",zr[bt.r][0]),e.style.setProperty("--hd",zr[bt.r][2]),n){let h=Ye("#vparts");h.hidden=bt.k!=="p",h.textContent="",bt.parts.forEach((p,g)=>{let d=Tt("button",g===bt.at?"on":"",v3(p));d.setAttribute("aria-pressed",String(g===bt.at)),h.append(Wn(d,()=>{bt.at=g,It.snd("tick"),It.turn(),Wu()}))});let f=Ye("#vcast");f.textContent="",Ri.forEach(p=>{let g=kr(p),d=Tt("button","r"+(p===bt.c?" on":"")),v=document.createElement("canvas"),x=_t[p];v.width=v.height=150,d.style.setProperty("--c",x.main),d.title=Ii(x.name),d.setAttribute("aria-label",`Verlo en ${Ii(x.name)}`),d.setAttribute("aria-pressed",String(p===bt.c)),d.append(v,Tt("i","",g>=0?"J"+(g+1):"")),It.photo(v,[{c:p,t:bt.parts[bt.at][0]==="f"&&bt.k!=="p"?nt.wear.t[p]:a,yaw:.2,d:5.3,y:1.6}],x.bg),f.append(Wn(d,()=>{bt.c!==p&&(bt.c=p,It.snd("join",p),It.turn(),Wu())}))}),o&&o.children[c]?.focus({preventScroll:!0})}t.textContent="";let u=(h,f,p)=>{let g=Tt("button",f,h);return t.append(Wn(g,p)),g};if(i.length){let h=nt.coins<s;r.textContent=h?`Te faltan ${s-nt.coins} fichas. Cada lucha da hasta 160.`:`Tienes ${nt.coins} fichas y te quedar\xEDan ${nt.coins-s}.`,u(`Comprar ${Jd(s)}`,"big",f=>{if(h||!Ry(i,s)){It.snd("tick"),r.classList.remove("nudge"),r.offsetWidth,r.classList.add("nudge");return}let p=document.activeElement===f;It.snd("fanfare"),Vi(),Wu(!1),It.cheer(bt.c),(p||document.body.classList.contains("nav"))&&t.querySelector("button")?.focus({preventScroll:!0})}).setAttribute("aria-disabled",String(h))}else{let h=[0,1,2].filter(d=>Kt[d]),f=bt.parts.filter(d=>d[0]==="t"),p=bt.parts.filter(d=>d[0]==="f");r.textContent=h.length?"Ya es suyo. \xBFQui\xE9n se lo pone?":"Ya es suyo. Entren a jugar para pon\xE9rselo.";let g=d=>[f.length?f[d%f.length]:null,p[0]].filter(Boolean);for(let d of h){let v=ht[d],x=g(d).every(([S,y])=>nt.wear[S][v]===y);u(`J${d+1} ${Ii(ni(d).name)}`,"flat"+(x?" ok":""),S=>{let y=document.activeElement===S,w=[...t.children].indexOf(S);g(d).forEach(([_,m])=>Cm(v,_,m)),bt.c=v,f.length&&(bt.at=bt.parts.indexOf(g(d)[0])),It.wore(v),It.turn(),It.snd("join",v),Wu(),y&&t.children[w]?.focus({preventScroll:!0})}).setAttribute("aria-pressed",String(x))}}u("Volver","flat",Hr),It.layout()}function b3(){let n=bt.back;bt=ct.see=null,Ye("#ver").hidden=!0,Ye("#"+ct.tab).hidden=!1,It.fit(),ct.tab==="tienda"?t0():_o(),Vi(),It.see(),n>=0&&document.body.classList.contains("nav")&&Ye(ct.tab==="tienda"?"#goods":"#grid").children[n]?.focus({preventScroll:!0})}var Hy=()=>Ye("dialog[open]")||Ye(bt?"#ver":"#"+ct.tab),Gy=()=>Ea("button",Hy()).filter(n=>n.offsetParent&&!n.matches(".fig")&&!n.closest("[hidden]"));function cg(){let n=Gy();(n.find(e=>e.matches(".it.on"))||n.find(e=>e.matches(".it,.cat"))||n[0])?.focus()}function ug(n){document.body.classList.add("nav");let e=Gy(),t=document.activeElement;if(!e.includes(t))return cg();let i=t.getBoundingClientRect(),s=n==="up"||n==="down",r=n==="down"||n==="right"?1:-1,a=null,l=1e9;for(let o of e){if(o===t)continue;let c=o.getBoundingClientRect(),u=c.left+c.width/2-i.left-i.width/2,h=c.top+c.height/2-i.top-i.height/2,f=(s?h:u)*r,p=s?Math.max(0,c.left-i.right,i.left-c.right)+Math.abs(u)*.2:Math.max(0,c.top-i.bottom,i.top-c.bottom)*3+Math.abs(h)*.3;if(f<6)continue;let g=f+p*2;g<l&&(l=g,a=o)}a&&(a.focus({preventScroll:!0}),a.scrollIntoView({block:"nearest",inline:"nearest"}),It.snd("tick"))}function hg(){let n=document.activeElement;n?.tagName==="BUTTON"&&Hy().contains(n)?n.click():(document.body.classList.add("nav"),cg())}function Hr(){let n=Ye("dialog[open]");if(n)return n.close();if(bt)return It.snd("tick"),b3();if(ct.tab==="ropero"&&ct.cat)return yo("");It.snd("tick"),It.tab("lobby")}var n0={arena:{fov:43,p:[-1,3.2,10.2],l:[0,1.35,0],cast:[[0,-1.5,.15,2.6,1.35,"dash"],[1,1.35,1,2.3,-1.45,"knock"],[4,3.7,2.7,-1.6,-.6,"slam"],[2,-4.6,0,-1.6,.9,"run",1],[5,-2.2,0,-4.4,.5,"run",4]],fx(n,e){n.burst(16,.2,1.1,2.9,7,5,["#ffc213","#f6ead0"],.6,.6,e.STAR),n.dust(5,-2.7,2.5,2.4)}},xochimilco:{fov:50,p:[.6,7.4,11.4],l:[0,.1,-.6],cast:[[5,.5,1.9,4.6,-.7,"jump"],[3,-3.7,0,1.9,1.2,"run",1.2],[1,4.2,0,1.2,-1.2,"dash"],[0,-1.1,0,-4.7,.3,"run",4],[2,.3,0,-.6,.4,"idle"]],fx(n,e){n.burst(20,1,-3,6.2,3,10,["#d8fff6","#7fe6da","#f6ead0"],1.2,.4,e.DROP)}},volcan:{fov:46,p:[1.2,4,11],l:[0,1.6,0],cast:[[4,.2,0,4.2,.5,"run",1.3],[1,-3.7,0,2.6,.9,"run",4.2],[3,1.2,.7,.4,2.8,"knock"],[2,4.5,0,-.6,-.9,"run",1.2]],rocks:[[-1.7,3.5,2.6],[3.3,5.2,-2.2],[-5.4,5.6,-3]],fx(n,e){for(let[t,i]of[[-1.9,3.2],[3.2,-2.4]])n.decal(t,i,1.7,3,"#d8202f",2);n.burst(9,3.4,.2,2.6,6,6,["#d8202f","#ff7417"],.5,.5,e.FLAME),n.dust(6,3.4,2.6,3)}},nevado:{fov:44,p:[-.8,3.6,10.8],l:[0,1.5,0],cast:[[2,.2,.15,3.7,-1,"dash"],[5,-2.3,0,3.3,.9,"flat"],[1,3.7,0,-.4,-.7,"run",1.2],[0,-4,0,-1.6,.8,"run",4.2],[4,.6,1.5,-4.2,.2,"jump"]],fx(n,e){n.dust(5,1.6,3.6,2.6),n.burst(12,1.5,.2,3.7,3,4,["#ffffff","#cfeefb"],.8,.5,e.PUFF)}},luna:{fov:47,p:[.8,2.9,11],l:[0,2.35,0],cast:[[3,.1,2.7,3.4,.25,"slam"],[0,-3.4,2.1,.4,.7,"jump"],[5,3.6,0,1.6,-.7,"run",1.2],[2,2.6,3.8,-3.6,-.3,"fly"],[1,-1.6,0,-3.4,.4,"run",4]],fx(n,e){n.burst(16,.1,1.4,3.4,5,2,["#ffc213","#ffffff"],.8,.5,e.STAR)}},azotea:{fov:46,p:[-1,4.4,11.8],l:[0,1.3,0],cast:[[4,.5,.9,3.8,-1.9,"knock"],[0,-3.2,0,1.8,1.5,"run",1.2],[5,3.3,0,.6,-1,"silla"],[1,5.9,-.9,3.8,-1.2,"fall"],[3,-.8,0,-3,1.3,"run",4]],fx(n,e){for(let t=0;t<26;t++)n.p(-9+t*7.3%17,.4+t*1.7%4.6,-5+t*3.1%11,21,0,0,"#f6ead0",.5,.16+t%3*.06,e.WIND);for(let t=0;t<16;t++)n.p(-8+t*5.9%15,.8+t*1.3%4,-4+t*2.7%9,12,1.5,0,["#ffc213","#ff4b97","#4fc3f0","#17a34f"][t%4],1.2,.36,e.CONF)}}},M3={yaw:0,vx:0,vy:0,vz:0,y:0,scale:1,out:!1,flat:0,dashT:0,slam:!1,knock:0,stun:0,grounded:!0,pu:-1},S3={idle:{},run:{vx:6.5},dash:{dashT:1},slam:{slam:!0,grounded:!1},knock:{knock:1,grounded:!1},jump:{grounded:!1,vy:5},fly:{grounded:!1,vy:-4},fall:{out:!0},flat:{flat:1},silla:{pu:2,vx:2}};function dg(n,[,e,t,i,s,r,a=1]){let l={...M3,...S3[r],yaw:s,y:r==="fall"?t:Math.max(0,t)};n.yaw=s;for(let o=0;o<40;o++)n.phase=a-l.vx*.05*2.15,n.update(l,e,t,i,a,.05);n.group.visible=!0}var pg=(n,e)=>e>1280/720?2*Math.atan(Math.tan(n.fov*Math.PI/360)*1280/720/e)*180/Math.PI:n.fov;var Vl=Ln.length,mg=.327,w3=.345,fi=n=>n<0?0:n>1?1:n,i0=n=>1-(1-n)**3,Vy=n=>n<.5?4*n**3:1-(2-2*n)**3/2,Wy=n=>1+2.3*(n-1)**3+1.3*(n-1)**2,qu=(n,e,t)=>n+(e-n)*t,Wl=.3,ql=.5,r0=.9,a0=3.3,gg=2.2,s0=Wl+ql+r0+a0,T3=n=>{let e=Math.abs(n),t=fi((e-.34)/.32);return Math.sign(n)*t*t*(3-2*t)};function qy(n,e){let t=Ye("#draw"),i=A=>t.querySelector(A),s=i(".bg"),r=i(".bg svg"),a=i("h2"),l=i(".info"),o=i(".marco"),c=i(".tira"),u=i("#dBack");r.innerHTML=E3();let h=n.map(A=>(o.append(A),A)),f=n.map(A=>{let C=document.createElement("div"),L=document.createElement("canvas");L.width=640,L.height=360;let F=L.getContext("2d");return F.imageSmoothingQuality="high",F.drawImage(A,0,0,640,360),C.append(L),c.append(C),C}),p=0,g=[],d=0,v=0,x=1,M=0,S=0,y=!1,w=!1,_=-9,m="",b=A=>p<A&&R.t>=A,P=A=>{if(A>=s0)return v+M*(1-Vy(fi((A-s0)/.55)));let C=fi((A-Wl)/ql),L=Math.max(0,Math.min(r0,A-Wl-ql)),F=fi((A-Wl-ql-r0)/a0);return x*(ql*C*C/2+L+a0/gg*(1-(1-F)**gg))},R={on:!1,t:0,get rev(){return S},get zoom(){return S+2.3},get live(){return this.on&&this.t>=S+2.3},start(A,C,L){d=A,m=C,y=L,w=!1,v=18+(Math.random()*5|0),M=!L&&Math.random()<.35?.44:0,S=s0+(M?.55:.1),x=(v+M)/(ql/2+r0+a0/gg);let F=Ln.map((B,X)=>X).filter(B=>B!==A);for(let B=F.length-1;B>0;B--){let X=Math.random()*(B+1)|0;[F[B],F[X]]=[F[X],F[B]]}g=F,g.splice(v%Vl,0,A),this.on=!0,this.t=p=L?S-.02:0,_=-9,t.classList.remove("gana"),l.querySelectorAll("h3,p").forEach(B=>B.textContent=""),t.hidden=!1,u.hidden=!1,u.blur(),this.paint()},skip(){this.t<S?this.t=p=S-.001:this.t<this.zoom&&this.t>S+.35&&(this.t=p=this.zoom-.001)},stop(){this.on=!1,t.hidden=!0},tick(A){if(!this.on)return!1;p=this.t,this.t+=A;let C=this.t,L=Math.floor(P(p)+.5),F=Math.floor(P(C)+.5),B=this.zoom+.6;if(b(.02)&&e("card"),L!==F&&C<S&&(_=C,e("tock",fi((C-Wl)/(s0-Wl)))),b(S)){let X=Ln[d],k=l.querySelectorAll("p"),H=l.querySelector("h3");H.textContent=X.card,H.style.setProperty("--fit",Math.min(1,9/X.card.length)),k[0].textContent=X.rule,k[1].textContent=m,t.classList.add("gana"),e("chair"),e("roar",.8)}return b(S+.35)&&e("bell",1),b(this.zoom)&&(e("throw"),u.hidden=!0),this.paint(),C>=B+.35&&this.stop(),C>=B&&!w?(w=!0,!0):!1},paint(){let A=this.t,C=innerWidth,L=innerHeight,[F,B]=C<L?[.667,.475]:L<480?[.6,.47]:C<L*1.5?[.667,.5]:[.667,.525],X=P(A),k=A-S,H=Vy(fi((A-this.zoom)/.6)),q=y?1:fi(A/.4),J=Me=>Me.toFixed(2)+"px",ce=1+(k>0?.055*Math.sin(Math.PI*fi(k/.32)):.022*Math.exp(-(A-_)*13)),ue=o.style;ue.width=J(C*F),ue.height=J(L*F),ue.borderRadius=J(18*(1-H)),ue.transform=`translate3d(${J(C/2)},${J(qu(L*B,L/2,H))},0) translate(-50%,-50%) scale(${(qu(1,1/F,H)*qu(ce,1,H)*qu(.5,1,Wy(q))).toFixed(5)})`,ue.opacity=A>this.zoom+.6?1-fi((A-this.zoom-.6)/.35):1,ue.setProperty("--b",1-fi(H*2.5));let Te=k>0?fi(k/.4)**2:0;for(let Me=0;Me<Vl;Me++){let Oe=g[Me],xe=((Me-X)%Vl+Vl*1.5)%Vl-Vl/2,Qe=T3(xe),qt=h[Oe].style,De=f[Oe].style,vt=xe*w3*C+Math.sign(xe)*(Te+(1-i0(q))*1.3)*C*.5,Pt=Math.abs(vt)<C*(.5+mg/2)&&!y;qt.visibility=Math.abs(xe)<.67?"visible":"hidden",qt.transform=`translate3d(${(Qe*100).toFixed(2)}%,0,0)`,De.visibility=Pt&&Te<1?"visible":"hidden",De.width=J(C*mg),De.height=J(L*mg),De.transform=`translate3d(${J(C/2+vt)},${J(L*B)},0) translate(-50%,-50%)`}a.style.opacity=q*(1-fi(H*4)),a.style.transform=`translateY(${J((1-i0(q))*-24)})`,r.style.transform=`translate(-50%,-50%) rotate(${(y?0:A*5).toFixed(2)}deg) scale(${(1+.09*i0(fi(k/.5))).toFixed(4)})`,t.style.setProperty("--cy",B),t.style.setProperty("--pie",B+F/2),s.style.opacity=1-fi((H-.35)/.5);let K=fi(k/.3),pe=l.firstElementChild.style;l.style.opacity=1-fi(H*4),pe.opacity=K,pe.transform=y?"":`scale(${qu(1.7,1,Wy(K)).toFixed(3)})`;for(let Me of[1,2]){let Oe=i0(fi((k-.2-Me*.08)/.3)),xe=l.children[Me].style;xe.opacity=Oe,xe.transform=`translateY(${J((1-Oe)*14)})`}}};return R}function E3(){let n=["M0-17C11-17 15-9 15 0 15 11 8 18 0 18S-15 11-15 0C-15-9-11-17 0-17ZM-11-4C-9 2-4 3-2 0-3-5-8-6-11-4ZM11-4C9 2 4 3 2 0 3-5 8-6 11-4ZM-5 9H5V12H-5Z","M0-17 5-5 18-5 8 3 12 16 0 8-12 16-8 3-18-5-5-5Z","M-15-7C-8-3-2 0 3 6 8 12 14 13 18 12 10 20-2 18-8 11-13 6-15 0-15-7ZM-17-8C-16-13-12-16-9-16L-8-13C-11-12-13-10-13-7Z","M0-17 15-8.5V8.5L0 17-15 8.5V-8.5ZM0-10-9-5V5L0 10 9 5V-5Z"],e="";return[[150,90],[330,90],[510,90],[690,90]].forEach(([t,i])=>{e+=`<circle r="${t}" fill="none" stroke-width="${i}"/>`}),[240,420,600,780].forEach((t,i)=>{let s=9+i*6;for(let r=0;r<s;r++){let a=(r+i*.4)/s*360;e+=`<path d="${n[(r+i)%4]}" transform="rotate(${a.toFixed(1)}) translate(${t}) rotate(${r*67%360}) scale(1.25)"/>`}}),e}var{$:pt}=$m,Ra=()=>pt("dialog[open]"),{players:Wi,world:cn,events:xg,DT:Xu,cfg:pi}=Sd,$e=xy,A3=location.hash.includes("dev"),di=matchMedia("(prefers-reduced-motion:reduce)").matches,Ku=n=>n[0]+n.slice(1).toLowerCase(),Xy=["Primera","Segunda","Tercera","Cuarta","Quinta","Sexta","S\xE9ptima"];await new Promise(n=>requestAnimationFrame(()=>setTimeout(n)));await Promise.all(['400 40px "League Gothic"','400 40px "Titan One"','600 16px "Barlow Semi Condensed"'].map(n=>document.fonts.load(n,"\xC1\xCD\xD3\xA1Aa").catch(()=>0)));var Jt;try{Jt=new pd({canvas:pt("#c"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw pt("#fail").hidden=!1,n}Jt.shadowMap.enabled=!0;Jt.shadowMap.type=$a;Jt.toneMapping=gs;Jt.info.autoReset=!1;var $n=new Rc,Ut=new Jn(34,1,1,160),Xr=new Mn;$n.add(Xr);var hr=Iv($n),Zu=Pv(Xr),is=Nv(Xr,Math.min(8,Jt.capabilities.getMaxAnisotropy())),Ss=Dv(Xr),En=oy($n),ec=Uv(Xr,xm),e_=Fv($n),d0=Rv(Xr),jl=Id($n),ze=Bv($n),$t=Wv($n,jl,{F:En,fx:ze,CALM:di,S:(...n)=>$e(...n),boom:n=>Qi(n),onStar:(n,e,t)=>rg(n,e,t)}),oi=Yv($n),un=jv($n,$t,{F:En,fx:ze,CALM:di,S:(...n)=>$e(...n),boom:n=>Qi(n)}),t_=$n.children.find(n=>n.material===hr),vg=[1,.85,.72,.6,.5],on={lv:0,top:0,n:0,t:0,good:0,cool:2,ref:0,lock:location.hash==="#dev",fT:0,fN:0,W:1,H:1,apply(){let n=Math.sqrt(28e5/(this.W*this.H));Jt.setPixelRatio(Math.min(devicePixelRatio||1,2,n)*vg[this.lv]),Jt.setSize(this.W,this.H,!1),tt.uDot.value=Math.max(2.6,4.6*Jt.getPixelRatio());let e=pt("#c");hr.uniforms.uRes.value.set(e.width,e.height),Zu.setDensity([1,1,.8,.6,.45][this.lv]),e_.castShadow=this.lv<4},tick(n){if(this.fT+=n,this.fN++,this.fT>.5){let t=Math.round(this.fN/this.fT);pt("#fps").textContent=t+" fps",this.fps=t,He==="menu"&&(pt("#oFps").textContent=t+" cuadros por segundo"),this.fT=this.fN=0}if(this.lock||n>.12||(this.cool-=n,this.t+=n,++this.n<45))return;let e=this.t/this.n;if(this.n=this.t=0,!(this.cool>0))if(e>1/56){if(this.ref&&this.lv===vg.length-1&&e>this.ref*.94){this.lv=0,this.lock=!0,this.apply();return}this.lv<vg.length-1&&(this.ref||(this.ref=e),this.good>0&&(this.top=this.lv+1),this.lv++,this.good=0,this.cool=.8,this.apply())}else this.ref=0,this.lv>this.top&&++this.good>10&&(this.lv--,this.good=1,this.cool=1,this.apply())}},Yy=0;function n_(){clearTimeout(Yy),Yy=setTimeout(()=>og(),220),on.W=innerWidth,on.H=innerHeight,Ut.aspect=on.W/on.H,on.apply(),(He==="menu"||He==="mode")&&ur(),He==="champ"&&u_(),$d(),fr=!0}var Ju=!0,He="load",La=!1,i_=!1,es=0,bo=0,Kl=1,Ms=0,$l=0,yn=.15,Xl=0,Zl=0,fr=!0,s_=-1,$y=!1,r_=0,a_=0,Mg=-1,Zy=0,Rg=0,Ca=new U(0,20,20),Gr=new U,Vs=new U,ts=new U,Li=34,yg=new U,ns=_t.map(()=>({x:0,y:0,z:0,yaw:0,hop:0,act:0,mode:"",show:!0,ghost:!1})),Sg=n=>En[ht[n]]||null,nc=n=>{He=n,es=0,document.body.dataset.s=n==="intro"||n==="end"?"play":n},Ws=0,wg=-1;function p0(n,e){let t=Ln[n];if(n===Ws&&!e)return;Ws=n,is.set(t,e),Zu.set(t),d0.set(t);let i=hr.uniforms;i.a.value.set(t.sky[0]),i.b.value.set(t.sky[1]),i.c.value.set(t.sky[2]),i.uStar.value=t.stars?1:0,Ss.have=!!t.sim.ropes,document.body.dataset.map=t.id}var Ql=(n,e)=>Tm(n,e+Ln[Ws].bpm,Ln[Ws].key),o_=n=>{Xr.visible=n,hr.uniforms.uRing.value=tt.uShow.value=n?0:1,n&&($t.stage(!1),oi.stage(!1),un.stage(!1),t_.visible=!0,hr.uniforms.uForo.value=0,jl.forEach(e=>e.visible=!1),En.forEach(e=>e.ghost(!1)),ze.tags.forEach(e=>e.scale.setScalar(.85)))},wo=()=>He==="menu"||He==="mode";function Cg(n){let e=!wo();c_(),nc(n),o_(!1),e&&(xl(),gu(),ze.clear(),Tm(!0,92,0)),Wi.forEach(t=>t.on=!!Kt[t.i]&&ht[t.i]>=0),La=!1,pt("#pause").hidden=!0,pt("#banner").style.visibility="",pt("#champ").hidden=!0,ze.show(!1),En.forEach(t=>t.belt.visible=t.chair.visible=!1),Kl=1,Ms=0,yn=.08,ti.turn=-1,ze.setPick(ht),fr=Ju=!0,pt("#banner").classList.remove("in"),document.activeElement?.blur?.()}var c0=["lobby","ropero","modo","tienda","ajustes"],Tg={lobby:["#ffc51f","#ff6a12","#c0125a"],ropero:["#45c8f5","#1587d8","#a5e8fd"],modo:["#9a5ff7","#5630cf","#cbabff"],tienda:["#5a5cec","#2b2b9f","#9a9afa"],ajustes:["#22c9aa","#0a8b87","#93f0db"]},Eg=Tg.lobby.map(()=>new rt),l_=["ra","rb","rc"],Mo=1,m0=(n,e)=>{Tg[n].forEach((t,i)=>Eg[i].set(t)),En.forEach(t=>t.u.uGC.value.set(Tg[n][1])),e&&l_.forEach((t,i)=>hr.uniforms[t].value.copy(Eg[i]))},ju=()=>He==="mode"?"modo":ct.tab;function Na(n){if(Ul(),n==="modo")return Qu();let e=!wo();if(He!=="menu"&&Cg("menu"),n==="ropero"&&!Kt[ct.who]){let t=Kt.indexOf(!0);t<0?(xo(0),ct.who=0):ct.who=t}ti.turn=-1,document.body.dataset.tab=n,To=0,x0=!1,ag(n),m0(n,e),ur(),Ju=fr=!0,Mo=di?1:0}function Eo(){let n=!wo();Cg("menu"),Na("lobby"),m0("lobby",n)}function Qu(){let n=!wo();Qd(),Cg("mode"),document.body.dataset.tab="modo",Hl(),Vi(),m0("modo",n),ur(),fr=!0,Mo=1}function Ig(n,e=-1){if(He!=="mode"||hs)return;let t=gn.i;Sy(n),$e(t===gn.i?"tick":"throw"),Hl(),t!==gn.i&&(un.set(gn.i,Sa(),e),ur())}function Pg(n,e=-1){He==="mode"&&!hs&&wy(n)&&($e("tock",.6),Hl(),un.set(gn.i,Sa(),e))}var hs=0,c_=()=>{hs=0,document.body.classList.remove("va")};function Lg(){if(!(He!=="mode"||hs)){if(Ng()<2||di)return g0();hi(),hs=.78,document.body.classList.add("va"),document.activeElement?.blur?.(),un.sale(),ur(),$e("bell",2),$e("roar",1.2),$e("slam"),Qi(.35)}}function g0(){if(He!=="mode"&&He!=="champ")return;if(Ng()<2)return Eo(),$e("tick"),Kd();hi(),o_(!0),v0(),document.activeElement?.blur?.();let n;do n=Math.random()*Ln.length|0;while(n===wg);wg=n,c_(),nc("draw"),pt("#champ").hidden=!0,pt("#banner").classList.remove("in"),Wi.forEach(e=>e.on=!!Kt[e.i]&&ht[e.i]>=0),En.forEach(e=>e.belt.visible=e.chair.visible=e.group.visible=!1),ze.clear(),ze.show(!1),p0(n),xl({mode:ji().id,goal:Sa(),respawn:ji().respawn},Ln[n].sim),gu(),Ss.reset(),is.rise=1,is.dirty=!0,r_=0,Ql(!0,104),qr.start(n,`${Ku(ji().name)}. ${ji().long(Sa())}.`,di)}var R3=2.62,tc=[-1,-1,-1];var To=0,So=0,x0=!1,f0=!1,Ag=0,_g=()=>{To=So=Ag=0,x0=!1};function C3(n){if(f0)return;if(x0){To+=So*n,So*=Math.exp(-3.2*n);return}let e=Gl();if(!e||e.fest||di)return;Ag+=n;let t=Math.min(1,Math.max(0,(Ag%5.4-2.2)/3.2));To=t*t*(3-2*t)*6.2832}document.querySelectorAll(".spin").forEach(n=>{let e=0,t=0;n.onpointerdown=i=>{if(!i.button){try{n.setPointerCapture(i.pointerId)}catch{}f0=x0=!0,So=0,e=i.clientX,t=i.timeStamp}},n.onpointermove=i=>{if(!f0)return;let s=(i.clientX-e)*.011,r=Math.max(1,i.timeStamp-t)/1e3;To+=s,So=Math.max(-9,Math.min(9,So*.5+s/r*.5)),e=i.clientX,t=i.timeStamp},n.onpointerup=n.onpointercancel=i=>{i.timeStamp-t>90&&(So=0),f0=!1}});function Jy(n,e,t,i){oi.fit(t.getBoundingClientRect(),on.W,on.H,R3),oi.calma=on.W>on.H*1.05&&!!(Gl()||ct.cat),Li=oi.cam.fov,Vs.copy(oi.cam.C),ts.copy(oi.cam.L),Object.assign(ns[e],{x:0,y:0,z:0,yaw:.14,mode:i?"win":"menu",ghost:!1,show:!0,new:tc[n]!==e}),tc[n]=e,oi.tint(e)}function ur(){Li=30,Vs.set(0,2.5,11),ts.set(0,1.1,0),Ut.fov=Li,Ut.position.copy(Vs),Ut.lookAt(ts),Ut.updateProjectionMatrix(),Ut.updateMatrixWorld(),ns.forEach(s=>s.show=!1),tc=[-1,-1,-1];let n=ju(),e=He==="menu"&&Gl(),t=$t.on;$t.stage(n==="lobby"&&!e),oi.stage(!!e||n==="ropero");let i=!un.on;if(un.stage(n==="modo"),t_.visible=!un.on,hr.uniforms.uForo.value=$t.on?1:0,e)Jy(0,e.c,pt("#vdoll"),e.fest);else if(n==="lobby"){let s=[0,1,2].map(o=>({c:ht[o],on:ht[o]>=0})),r=o=>s.some(c=>c.c===o);s.forEach((o,c)=>{o.on||(o.c=r(c)?Ri.find(u=>!r(u)):c)});let a=[...document.querySelectorAll("#slots .fig")].map(o=>o.getBoundingClientRect());$t.fit(a,on.W,on.H,on.W/on.H<1.05),$t.cast(s,!t),Li=$t.cam.fov,Vs.copy($t.cam.C),ts.copy($t.cam.L);let l=a[1];hr.uniforms.uSol.value.set((l.left+l.width/2)/on.W,1-(l.bottom-Math.min(l.height,l.width*1.9)*.6)/on.H)}else if(n==="ropero"){let s=ct.who;Jy(s,ht[s],pt("#doll"),ct.cat==="f")}else if(n==="modo"){let s=pt("#mlist"),r=s.getBoundingClientRect(),a=on.W<on.H*1.05,l=gn.i,o=(m,b,P)=>Math.max(m,Math.min(P,b)),c=!ji().opts.length,u=a?0:r.height,h=Math.max(60,u*.178),f=Math.round(a?o(44,r.height*.092,104):o(r.width*.098,(r.width-6.5*(u-h)/4.15)/4,Math.min(212,r.width*(r.height<300?.117:.128)))),p=a?r.width:r.width-4*f,g=a?r.height-4*f:r.height,d=a?r.width*.0262:r.height*.0614;for(let[m,b]of[["--sl",f],["--x",d],["--fh",g]])s.style.setProperty(m,b+"px");let v=[0,1,2].filter(m=>Kt[m]).map(m=>({c:ht[m],on:!0,j:m}));for(;v.length<2;)v.push({c:Ri.find(m=>!v.some(b=>b.c===m)),on:!1,j:-1});i&&un.set(l,Sa(),-1,!0),un.cast(v),Hm(v.map(m=>m.c),g_);let x=a?o(c?54:94,g*(c?.15:.26),c?130:236):h,M=a?8+(l===4?d:d*.6):g*.014,S=o(10,on.W*(a?.04:.014),34),y=a?0:d*(1-(2*M+x)/g),w=a||hs?0:l?l*f-d*.4:0,_=a||hs||l===4?r.width:l*f+p-d*.4;un.fit({left:w,top:hs?r.top:r.top+(a?l*f:0),width:_-w,height:hs?r.height:g},on.W,on.H,{hf:x,m:M,recto:a,fijo:!!hs,L:a?S:l?l*f-y+S:S,R:a?p-S:l===4?r.width-S:l*f+p-y-S}),Li=un.cam.fov,Vs.copy(un.cam.C),ts.copy(un.cam.L)}}function u_(){let n=cn.winner<0?0:cn.winner,e=Ut.aspect,t=on.W>760,i=t?8.4:13;Li=30;let s=2*i*Math.tan(Li*Math.PI/360),r=s*e;Vs.set(0,2.2,5+i),ts.set(0,t?1.35:-.35,5);let a=0;ns.forEach(l=>l.show=!1);for(let l=0;l<3;l++){if(!Wi[l].on)continue;let o=ns[ht[l]];if(o)if(o.show=!0,o.hop=o.act=o.y=0,l===n)o.x=t?-r*.27:0,o.z=5,o.yaw=t?.18:0,o.mode="win";else{let c=a++?1:-1;o.x=t?Math.max(-r*.27+(c>0?1.1:-1.95),.95-r*(i+3.4)/i/2):c*1.9,o.z=1.6,o.yaw=c*-.2,o.mode=cn.tie&&Wi[l].pts===Wi[n].pts?"win":"sad"}}}var Ng=()=>Kt.filter(Boolean).length;function h_(){ze.setPick(ht),jp(),bo=0,Rg=0,a_=0,Mg=-1,Gm(),Zd(),d_(),is.rise=1,is.dirty=!0,fr=!1;let n=n0[Ln[Ws].id];Ca.set(...n.p),Gr.set(...n.l),Ut.fov=pg(n,Ut.aspect)}function f_(){hi(),!Ra()&&(He==="menu"?ct.see?Hr():ct.tab!=="lobby"?($e("tick"),Na("lobby")):Ng()<2?($e("tick"),Kd()):($e("pickup"),Qu()):He==="mode"&&es>.25?Lg():He==="champ"&&es>.8?g0():He==="draw"&&qr.skip())}function d_(){if(gu(),Ss.reset(),is.rise=0,is.dirty=!0,ze.clear(),bo++,Kl=1,Ms=0,yn=.5,s_=-1,nc("intro"),fr=bo===1,ze.show(!0),Ql(!0,98),pi.mode!=="rondas"){Pi(ji().name,`${ji().long(Sa())}, ${Ln[Ws].at}`,1.9);return}let n=[0,1,2].filter(e=>pi.goal>1&&Wi[e].caidas===pi.goal-1).map(e=>Ku(ni(e).name));Pi(pi.goal===1?"Ronda \xFAnica":Xy[bo-1]?Xy[bo-1]+" ronda":"Ronda "+bo,n.length?`${n.join(" y ")} a una del cintur\xF3n`:bo===1?`${ji().long(Sa())}, ${Ln[Ws].at}`:"",1.9)}function Wr(n){n===La||!["intro","play","end"].includes(He)||(La=n,pt("#pause").hidden=!n,pt("#banner").style.visibility=n?"hidden":"",pt("#pEnd").hidden=pi.mode!=="infinito"||He==="intro",my(n),n?pt("#pGo").focus({preventScroll:!0}):(document.activeElement?.blur?.(),Zl=0))}var Qi=n=>{$l=Math.min(1,$l+n*(di?.25:1))},I3=[0,1,2],P3=0;function L3(n){let e=n.a>=0?Sg(n.a):null,t=n.b>=0&&n.b<3?Sg(n.b):null,i=n.a>=0?ni(n.a).main:Xe;switch(n.t){case"jump":$e("jump",ht[n.a]),e?.poke(5),n.y>-.1&&ze.dust(5,n.x,n.z,2);break;case"land":$e("land",n.v),e?.poke(-Math.min(9,n.v*.6)),n.v>6&&ze.dust(7,n.x,n.z,3);break;case"dash":$e("dash",ht[n.a]),e?.poke(-3),ze.dust(4,n.x,n.z,2.4);break;case"slamStart":e?.poke(5);break;case"slam":$e("slam"),e?.poke(-9),Qi(.5),Ms=Math.max(Ms,.045),ze.decal(n.x,n.z,n.v,.42,Fe,0),ze.dust(14,n.x,n.z,7),yn+=.12;break;case"hit":$e("hit",.5+n.v*.5),t?.poke(-6),Qi(.42*n.v),Ms=Math.max(Ms,.07*n.v),ze.burst(9,n.x,n.y,n.z,8,4,[Fe,Xe],.34,.6,lt.STAR),n.v>=1&&ze.word(I3[P3++%3],n.x,n.y+1.5,n.z,1.35),yn+=.2*n.v,Nu(n.b,.8*n.v,140);break;case"clash":$e("hit",1),Qi(.5),Ms=.09,e?.poke(-6),t?.poke(-6),ze.burst(14,n.x,n.y,n.z,9,5,[Fe,Xe,At],.4,.7,lt.STAR),ze.word(4,n.x,n.y+1.5,n.z,1.35),yn+=.25;break;case"chair":$e("chair"),t?.poke(-9),Qi(.8),Ms=.13,ze.burst(18,n.x,n.y,n.z,11,6,[Fe,Xe],.5,.85,lt.STAR),ze.word(6,n.x,n.y+1.6,n.z,1.9,1),yn+=.5,Nu(n.b,1,260);break;case"squash":$e("hit",1),Qi(.4),t?.poke(-12),ze.word(1,n.x,1.8,n.z,1.4),yn+=.3;break;case"rope":$e("rope"),Ss.pluck(n.b,n.x,n.z,n.v),e?.poke(-5),n.v>7&&(ze.word(3,n.x,n.y+1.4,n.z,1.15,.6),yn+=.08);break;case"crack":$e("crack"),ze.burst(6,n.x,.1,n.z,4,4,[Xe,gt],.5,.16,lt.CONF);break;case"tile":$e("tile"),ze.burst(3,n.x,0,n.z,2,2,Xe,.5,.45,lt.PUFF);break;case"rumble":$e("rumble"),Qi(.18);break;case"ropeWarn":$e("rumble");break;case"ropesOff":Ss.off=Ss.have,$e("bell",2),$e("roar",1),Qi(.4),yn=.9,Pi(Ss.have?"\xA1Sin cuerdas!":"\xA1Se cae la lona!",$y?"":"Lo que se pone rojo no aguanta",2,!0),$y=!0,Ql(!0,108);break;case"restore":Ss.reset(!0),$e("bell",1),$e("fanfare"),Pi("\xA1Lona nueva!","",1.3,!0),Ql(!0,98),yn=.6;break;case"gust":$e("wind",n.v),!n.v&&a_++<3&&Pi("\xA1Viento!","Sopla hacia "+(n.x>0?"la derecha":n.x<0?"la izquierda":n.z>0?"el frente":"el fondo"),1.5,!0);break;case"rockIn":$e("throw"),ze.decal(n.x,n.z,1.7,1.3,At,2);break;case"rock":$e("slam"),Qi(.35),ze.dust(12,n.x,n.z,6),ze.burst(12,n.x,.4,n.z,5,5,[At,Ti],.5,.6,lt.FLAME),ze.decal(n.x,n.z,2,.4,Ti,0),yn+=.1;break;case"golden":$e("bell",3),$e("roar",1.2),yn=1,Pi("Muerte s\xFAbita","Quien se adelante, gana",2,!0),Ql(!0,116);break;case"back":$e("jump",ht[n.a]),ze.decal(n.x,n.z,1.5,.9,i,2);break;case"belt":$e("pickup"),e?.poke(6),ze.burst(16,n.x,n.y+1,n.z,6,6,[Fe,Xe],.6,.7,lt.STAR),ze.decal(n.x,n.z,2.2,.5,Fe,0),yn+=.25,n.v||Pi(`${ni(n.a).name} trae el cintur\xF3n`,"Qu\xEDtenselo con un tope o una plancha",1.6,!0);break;case"pickup":$e("pickup"),e?.poke(6),ze.burst(10,n.x,n.y,n.z,4,4,[i,Fe],.45,.5,lt.STAR),yn+=.1;break;case"pinata":$e("throw"),ze.decal(n.x,n.z,1.3,1.1,At,2),ze.word(7,n.x,3.4,n.z,1.35,1.1);break;case"bounce":$e("land",9),ze.dust(6,n.x,n.z,2.5);break;case"kick":$e("hit",.7),Qi(.25),ze.burst(8,n.x,n.y,n.z,6,4,[At,Fe],.5,.22,lt.CONF);break;case"boom":$e("boom"),$e("roar",1),Qi(1),Ms=.08,ze.confetti(90,n.x,.8,n.z,12,11),ze.decal(n.x,n.z,3.8,.5,Ti,0),ze.burst(16,n.x,.8,n.z,9,5,[Fe,Xe],.45,1,lt.STAR),ze.dust(16,n.x,n.z,8),yn+=.6;break;case"throw":$e("throw");break;case"splat":$e("splat"),n.v&&(ze.decal(n.x,n.z,1.15,5,At,1),ze.burst(12,n.x,.2,n.z,5,5,At,.6,.24,lt.DROP),ze.word(5,n.x,1.5,n.z,1.05,.6));break;case"out":if($e("fall",ht[n.a]),$e("roar",1.1),Zu.ripple(n.x,n.z),Qi(.3),yn=1,s_=n.a,N3(n.x,n.z),Nu(n.a,1,400),pi.respawn){He==="play"&&D3(n);break}if(He==="play"&&n.v>1){let s=ni(n.a),r=n.b>=0?Ku(ni(n.b).name):"";Pi(`${s.name} al p\xFAblico`,r?`${s.f?"La":"Lo"} tumb\xF3 ${r}`:s.f?"Se cay\xF3 solita":"Se cay\xF3 solito",1.5,!0)}break;case"win":U3();break}}function N3(n,e){let t=Ln[Ws].id;t==="xochimilco"?($e("splat"),ze.burst(34,n,-9,e,5,17,["#d8fff6","#7fe6da",Xe],1.3,.55,lt.DROP)):t==="volcan"?($e("boom"),ze.burst(30,n,-9,e,5,15,[At,Ti],1.1,1.1,lt.FLAME),ze.burst(14,n,-9,e,6,16,[Fe,Ti],1.3,.4,lt.DROP)):t==="nevado"?ze.burst(30,n,-9,e,5,13,["#ffffff","#cfeefb"],1.2,.9,lt.PUFF):t==="luna"?ze.burst(26,n,-9,e,5,13,["#d9d6f7",Fe,"#ffffff"],1.3,.8,lt.STAR):ze.confetti(34,n,-7,e,5,13)}function D3(n){let e=ni(n.a),t=Wi[n.a],i=n.b>=0?ni(n.b):null;pi.mode==="vidas"?t.lives?Pi(`${e.name} pierde una vida`,t.lives===1?"Le queda una":`Le quedan ${t.lives}`,1.3,!0):Pi(`${e.name} ${e.f?"eliminada":"eliminado"}`,"Avienta jitomates desde el p\xFAblico",1.6,!0):pi.mode!=="cinturon"&&(i?Pi(`Punto para ${i.name}`,`Tumb\xF3 a ${Ku(e.name)}`,1.2,!0):Pi(`${e.name} se cae ${e.f?"sola":"solo"}`,"Pierde un punto",1.2,!0))}function U3(){nc("end"),Kl=.28,yn=1,$e("bell",3),$e("roar",1.6),Zd(cn.winner);let n=Wi[cn.winner],e=ni(cn.winner),t=pi.mode!=="rondas"||n.caidas>=pi.goal;Pi(t?e.f?"\xA1Campeona!":"\xA1Campe\xF3n!":e.name,t?`${Ku(e.name)} gana ${ji().title(pi.goal)}`:n.caidas===pi.goal-1?"A una ronda del cintur\xF3n":n.caidas===1?"Primera ronda a su favor":`${n.caidas} rondas a su favor`,2.6,"win"),ze.show(!1),ze.confetti(70,n.x,2,n.z,8,10)}function p_(){Wr(!1);let n=Wi.filter(e=>e.on).sort((e,t)=>t.pts-e.pts||t.tumbados-e.tumbados);if(!n.length)return Eo();cn.winner=n[0].i,cn.tie=n.length>1&&n[0].pts===n[1].pts,cn.over=!0,Dg()}function Dg(){nc("champ"),mu(!0),cn.gust=0,Zt.on=!1;for(let n of Fs)n.on=!1;is.dirty=!0,is.rise=1,Ss.reset(),ze.clear(),ze.show(!1),u_(),fr=!0,pt("#banner").classList.remove("in"),En.forEach((n,e)=>{n.belt.visible=!cn.tie&&e===ht[cn.winner],n.chair.visible=!1}),Xm(cn.winner,Cy(cn.tie?-1:ht[cn.winner],Wi.reduce((n,e)=>n+(e.on?e.tumbados:0),0),Rg)),$e("fanfare"),Ql(!0,92),yn=1;for(let n of[...Cr,...ir,...Ir])n.on=!1}function F3(){let n=0,e=0,t=0,i=99,s=-99,r=99,a=-99;for(let g of Wi){if(g.out)continue;let d=Math.max(-9,Math.min(9,g.x)),v=Math.max(-9,Math.min(9,g.z));e+=d,t+=v,n++,i=Math.min(i,d),s=Math.max(s,d),r=Math.min(r,v),a=Math.max(a,v)}n?(e/=n,t/=n):(e=t=0,i=r=-4,s=a=4);let l=Ut.aspect,o=He==="end"&&es>.25,c=Wi.some(g=>g.out&&g.on&&(!pi.respawn||g.lives===0))&&!o,u=Math.max((s-i)/Math.min(1.75,l),(a-r)*1.05);c&&(u=Math.max(u,11));let h=o?14:26.6+Math.max(0,u-9)*.45;He==="intro"&&(h=31-Math.min(1,es/2)*2),l<1.45&&(h*=Math.min(2.2,1.45/l)**.85);let f=o?1:c?.12:.26;Li=34,ts.set(e*f,.2,t*f-(o?0:.35)),o&&(ts.y=2.1);let p=o?.52:.84;Vs.set(ts.x*(o?1:.9),Math.sin(p)*h+(o?1.5:0),ts.z+Math.cos(p)*h)}var ai=[0,0],u0=0;function jy(n,e){if((He==="intro"||He==="play"||He==="end")&&F3(),fr&&(Ca.copy(Vs),Gr.copy(ts),fr=!1,Ut.fov!==Li&&(Ut.fov=Li),Ut.updateProjectionMatrix()),He==="draw"){let r=n0[Ln[Ws].id];Vs.set(...r.p),ts.set(...r.l),Ca.copy(Vs),Gr.copy(ts),Li=pg(r,Ut.aspect),Ut.fov=Li,Ut.updateProjectionMatrix()}let t=1-Math.exp(-(He==="end"?4.5:He==="intro"?2.8:un.on?8:3.4)*e);Ut.fov!==Li&&(Ut.fov=Math.abs(Li-Ut.fov)<.02?Li:Ut.fov+(Li-Ut.fov)*t,Ut.updateProjectionMatrix()),Ca.lerp(Vs,t),Gr.lerp(ts,t),$l=Math.max(0,$l-e*2.1);let i=$l*$l*.55,s=performance.now()*.001;if(Ut.position.set(Ca.x+Math.sin(s*61)*i,Ca.y+Math.sin(s*73+1)*i,Ca.z+Math.sin(s*67+2)*i*.6),He==="champ")di||(Ut.position.x+=Math.sin(s*.35)*.16);else if($t.on&&!di){let r=$t.mt<4?$t.mouse:[0,0];ai[0]+=(r[0]*.34-ai[0])*(1-Math.exp(-3*e)),ai[1]+=(r[1]*.14-ai[1])*(1-Math.exp(-3*e));let a=$t.push*$t.push*(3-2*$t.push)*.28;Ut.position.x+=Math.sin(tt.uTime.value*.42)*.24+ai[0],Ut.position.y+=Math.sin(tt.uTime.value*.31)*.05+ai[1],Ut.position.z-=a}else if(oi.on&&!di){let r=$t.mt<4?$t.mouse:[0,0];ai[0]+=(r[0]*.22-ai[0])*(1-Math.exp(-3*e)),ai[1]+=(r[1]*.08-ai[1])*(1-Math.exp(-3*e)),Ut.position.x+=ai[0],Ut.position.y+=ai[1]}if(un.on){let r=$t.mt<4&&!di?$t.mouse:[0,0],a=un.push*un.push*.22;ai[0]+=(r[0]*.3-ai[0])*(1-Math.exp(-3*e)),ai[1]+=(r[1]*.12-ai[1])*(1-Math.exp(-3*e)),Ut.position.x+=ai[0]+(di?0:Math.sin(tt.uTime.value*.45)*.16),Ut.position.y+=ai[1],Ut.position.lerp(Gr,a),$t.mt+=e}Ut.lookAt(Gr.x,Gr.y,Gr.z),un.on?(u0+=((hs?0:un.cam.rq)-u0)*(di?1:t),Ut.rotateZ(u0),Ut.updateMatrixWorld(),un.centra(Ut),km(un.fal,un.letrero(Ut,pt("#mlist").offsetTop+pt("#modes").offsetTop))):u0=0}var bg=[0,0],O3=(n,e)=>{n==="paso"&&e.poke(-2)};addEventListener("pointermove",n=>{n.pointerType==="mouse"&&$t.look(n.clientX/on.W*2-1,1-n.clientY/on.H*2)},{passive:!0});addEventListener("pointerdown",n=>$t.look(n.clientX/on.W*2-1,1-n.clientY/on.H*2),{passive:!0});function z3(n){return($t.mt+=1/60)>3?null:(yg.set(n.x,n.y+1.5,n.z).project(Ut),bg[0]=Math.max(-.9,Math.min(.9,($t.mouse[0]-yg.x)*1.1)),bg[1]=Math.max(-.8,Math.min(.8,($t.mouse[1]-yg.y)*.8)),bg)}var Jl={cpu:0,cpuMax:0,n:0};function m_(n){requestAnimationFrame(m_),Zl||(Zl=n);let e=Math.min(.1,Math.max(0,(n-Zl)/1e3));Zl=n;let t=performance.now();if(on.tick(e),i_||(Sm(),La))return;Ug(e),wo()&&x_(5),(He!=="draw"||qr.live||r_++<2)&&(Jt.info.reset(),Jt.render($n,Ut));let i=performance.now()-t;Jl.cpu+=i,Jl.n++,i>Jl.cpuMax&&(Jl.cpuMax=i)}function Ug(n){es+=n;let e=n*Kl;Ms>0&&(Ms-=n,e=0),tt.uTime.value+=e;let t=tt.uTime.value;yn+=((He==="play"?.22:.16)-yn)*(1-Math.exp(-.9*n)),yn=Math.min(1,yn),Zu.u.uHype.value+=(yn-Zu.u.uHype.value)*(1-Math.exp(-8*n)),Jl.n%6===0&&py(yn);let i=1;if(hs&&(hs-=n)<=0&&g0(),qr.on&&(He==="draw"?qr.tick(n)&&h_():qr.stop()),He==="draw"){is.update(t,e),Ss.update(e,!1,t),ec.update(t,i),ze.update(i),d0.update(t),jy(e,n);return}if(He==="menu"||He==="mode"||He==="champ"){He==="menu"&&ct.tab==="ajustes"&&Vm();let s=Ju?1:1-Math.exp(-14*n),r=He!=="champ";Ju=!1;let a=0;He==="menu"&&C3(n);let l=He==="menu"&&ct.tab!=="lobby"?To:0;if(r){let o=1-Math.exp(-9*n);if(l_.forEach((c,u)=>hr.uniforms[c].value.lerp(Eg[u],o)),Mo<1){Mo=Math.min(1,Mo+n/.42);let c=Mo-1;a=-1.6*(1-(1+2.4*c*c*c+1.4*c*c))}}if(r&&$t.on)$t.update(t,n,a);else if(r&&un.on)un.update(t,n);else for(let o=0;o<En.length;o++){let c=ns[o],u=En[o],h=u.group.position;if(u.group.visible=c.show,!c.show){c.new=!0;continue}let f=c.new?1:s;c.new=!1,c.hop=Math.max(0,c.hop-n*2.2),c.act=Math.max(0,c.act-n);let p=c.hop;r?(c.fy=f===1||c.fy===void 0?c.y:c.fy+(c.y-c.fy)*f,h.set(h.x+(c.x-h.x)*f,c.fy+a,h.z+(c.z-h.z)*f)):h.set(c.x,0,c.z),p>0&&(h.y+=Math.sin(p*Math.PI)*.9),u.ghost(r&&c.ghost),u.yaw=c.yaw,u.group.rotation.y=c.yaw+l+(p>0?(1-p)*6.2832:0),u.group.scale.setScalar(r?1:1.12),!r||c.act>0||c.mode==="win"?u.idle(t,n,c.act>0?"win":c.mode):h.y+=fa(u,t,n,{still:di,gaze:z3(h),free:!To,on:O3})}if(oi.on){oi.update(n,s===1),oi.base.position.y=a,jl.forEach(c=>c.visible=!1);let o=tc.find(c=>c>=0);o>=0&&(En[o].u.uBC.value.set(_t[o].main).multiplyScalar(.5),En[o].u.uRim.value.set("#ffe9bd"))}else r&&un.on?jl.forEach(o=>o.visible=!1):r&&!$t.on&&jl.forEach((o,c)=>{let u=tc[c];o.visible=u>=0,u>=0&&(o.position.set(ns[u].x,ns[u].y+a,ns[u].z),o.scale.set(1,1,1),Tu(o,u),En[u].u.uBC.value.set(_t[u].main).multiplyScalar(.8),En[u].u.uRim.value.set("#fff3cf"))});He==="champ"&&!cn.tie&&Math.random()<n*24&&ze.p((Math.random()-.5)*12,7,3+Math.random()*5,0,-1,0,[Fe,Xe,At,ni(cn.winner).main][Math.random()*4|0],3.4,.2,lt.CONF)}else{if(He==="intro"&&es>2.05&&(cn.active=!0,nc("play"),$e("bell",1),Pi("\xA1Luchen!","",.9,!0)),He==="end"&&(es>.75&&(Kl=Math.min(1,Kl+n*2.5)),es>3.3)){if(pi.mode!=="rondas"||Wi[cn.winner].caidas>=pi.goal)return Dg(),Ug(0);d_()}if(!(He==="intro"&&es<.75))for(Xl=Math.min(Xl+e,Xu*14);Xl>=Xu;){tm(Xu),Xl-=Xu;for(let s=0;s<xg.n;s++)L3(xg.q[s]);if(xg.n=0,Ms>0){Xl=0;break}}i=Xl/Xu,He==="play"&&(Rg+=n);for(let s=0;s<3;s++){let r=Wi[s];if(!r.on)continue;let a=Sg(s);if(!a)continue;let l=!(r.out&&r.outT>.6)&&!(He==="intro"&&es<.75);a.group.visible=l&&!(r.safe>0&&He==="play"&&Math.sin(r.safe*34)>.35),pi.mode==="cinturon"&&(a.belt.visible=cn.holder===s,a.belt.visible&&Math.random()<e*22&&ze.p(r.x+(Math.random()-.5)*.9,r.y+.4+Math.random()*1.4,r.z+(Math.random()-.5)*.9,0,1.6,0,Fe,.6,.5,lt.STAR)),l&&(r.out&&(r.y-=14*e,a.group.position.y=r.y),He==="end"&&s===cn.winner&&!r.out&&r.grounded&&es>.9?(a.group.position.set(r.x,0,r.z),a.yaw+=Math.atan2(Math.sin(-a.yaw),Math.cos(-a.yaw))*.1,a.group.rotation.y=a.yaw,a.chair.visible=!1,a.idle(t,n,"win"),r.yaw=a.yaw,r.ix=r.iz=0):a.update(r,r.px+(r.x-r.px)*i,r.py+(r.y-r.py)*i,r.pz+(r.z-r.pz)*i,t,e),r.pu===0&&!r.out&&Math.random()<e*60&&ze.p(r.x+(Math.random()-.5)*.5,.3+Math.random()*.5,r.z+(Math.random()-.5)*.5,-r.vx*.1,1.4,-r.vz*.1,At,.45,.5,lt.FLAME),r.dashT>0&&Math.random()<e*90&&ze.p(r.x-r.dashX*.5,r.y+.3+Math.random(),r.z-r.dashZ*.5,-r.dashX*3,0,-r.dashZ*3,ni(s).soft,.28,.42,lt.PUFF))}if(qm(),cn.gust&&He==="play"){let s=cn.gust===2,r=cn.gx,a=cn.gz,l=s?21:9;if(Math.random()<e*(s?52:26)){let o=(Math.random()-.5)*17,c=Math.random()*11-(s?13:8);ze.p(r?r*c:o,.5+Math.random()*2,a?a*c:o,r*l,0,a*l,Xe,s?.55:.9,s?.34:.22,lt.WIND)}if(s&&Math.random()<e*45){let o=(Math.random()-.5)*17;ze.p(r?-r*10:o,1.5+Math.random()*2.6,a?-a*9:o,r*26,2.4,a*26,[Fe,"#ff4b97","#4fc3f0","#17a34f"][Math.random()*4|0],1.2,.5,lt.CONF)}}if(Zt.on&&He==="play"&&(Zy-=e)<0&&(Zy=.75,ze.decal(Zt.x,Zt.z,1.7,.75,Fe,0)),pi.mode==="tiempo"&&He==="play"){let s=Math.ceil(cn.clock);s!==Mg&&(Mg=s,s<=10&&s>0&&$e("clock"))}}Xr.visible&&(is.update(t,e),Ss.update(e,cn.ropeWarn&&cn.ropes,t),ec.update(t,i),d0.update(t)),ze.update(i),jy(e,n)}var Ki=new Jn(20,1,.1,40),$u=new Map,Ia=[],Yu=new Map;function B3(n,e){let[t,i,s]=e.p,r=(a,l)=>{for(let o=25;o>=0;o--)n.idle(l-o*.02,.06,a)};t==="fest"?(n.fest=i,r("win",s+(i==="forzudo"||i==="brazos"?0:6.8))):t==="lucha"?(n.group.scale.setScalar(1),dg(n,[0,0,0,0,0,i,s])):t==="quieto"?(r("menu",.4),n.neutral()):t==="espalda"?Ml(n,"base",0,0,a=>{a.set(0,0,0,0),a.set(1,0,-.42,0),a.set(2,-.06,-1.05,.05),a.set(3,.15,.2,-.95),a.set(17,-.15,0,1.55),a.set(4,.2,0,.55),a.set(18,0,0,.2),a.fc.px=-.6,a.fc.jaw=0,a.fc.brow=.4}):t==="abre"?Ml(n,"base",0,0,a=>{a.set(0,0,0,0),a.set(1,-.12,0,.06),a.set(2,-.02,0,-.1),a.set(3,-.1,0,-1.62),a.set(17,-.2,0,.35),a.set(4,-.1,0,1.62),a.set(18,-.2,0,.35),a.set(5,0,0,-.32),a.set(6,0,0,.32),a.set(7,.9,0,0),a.fc.px=0,a.fc.jaw=1,a.fc.brow=.9,a.fc.eL=a.fc.eR=1.1}):t==="saluda"?Ml(n,"base",0,0,a=>{a.set(0,0,0,0),a.set(1,.05,0,-.1),a.set(2,.02,.12,.2),a.set(3,-.15,0,-.75),a.set(17,-.5,0,.5),a.set(4,-.1,0,1.95),a.set(18,-.2,0,.55),a.fc.px=0,a.fc.jaw=.9,a.fc.brow=.8,a.fc.eL=1,a.fc.eR=.08}):t==="campeon"?(Ml(n,"base",0,0,a=>{a.set(0,0,0,0),a.set(1,-.16,0,0),a.set(2,.02,0,0),a.set(3,.1,.25,-1),a.set(17,-.15,0,1.62),a.set(4,0,0,2.5),a.set(18,0,0,.1),a.set(7,.75,0,0),a.fc.brow=-.6,a.fc.jaw=.5}),n.belt.visible=!0):Ml(n,t,i||0,s||0)}var Yl=128,Ky=new Map,h0=null;function k3(n,e,t){let i=n[0],s=JSON.stringify(n.map(h=>({...h,t:0,k:0}))),r=Ky.get(s);if(!r){h0||={t:new yi(Yl,Yl),px:new Uint8Array(Yl*Yl*4)};let h=Yl,f=h0.px;Jt.setRenderTarget(h0.t),Jt.clear(),Jt.render($n,Ki),Jt.readRenderTargetPixels(h0.t,0,0,h,h,f);let p=Array.from({length:h},()=>[h,-1,0,0]),g=-1,d=-1;for(let v=0;v<h;v++)for(let x=0;x<h;x++)if(f[((h-1-v)*h+x)*4+3]>100){let M=p[v];M[0]=Math.min(M[0],x),M[1]=Math.max(M[1],x+1),M[2]+=x+.5,M[3]++,g<0&&(g=v),d=v+1}Ky.set(s,r={f:p,top:g,bot:d})}if(r.top<0)return;let a=Yl,l=r.bot-r.top,o=i.aire??.07,c=i.k??1,u;for(;;c-=.03){let h=r.top+l*c,f=c>=1,p=a,g=0,d=0,v=0;for(let w=r.top;w<h;w++){let _=r.f[w];_[3]&&(p=Math.min(p,_[0]),g=Math.max(g,_[1]),d+=_[2],v+=_[3])}let x=Math.max((h-r.top)/(f?1-o*2:1-o),(g-p)/.95*t/e),M=x*e/t,S=f||r.top-o*x+x>r.bot+x*o?(r.top+r.bot)/2-x/2:r.top-o*x,y=(p+g)/2;if(u=[Math.min(p-M*.025,Math.max(g+M*.025-M,y*.45+d/v*.55-M/2))/a,S/a,M/a,x/a],(g-p)/M>.7||c-.03<(i.min??1))return u}}function Fg(n,e,t,i){let s=n.width,r=n.height,a=s+"x"+r,l=Yu.get(a);if(!l&&Yu.size>9&&(Yu.forEach(m=>m.t.dispose()),Yu.clear()),!l){let m=new yi(s,r,{samples:4,colorSpace:ln}),b=document.createElement("canvas");b.width=s,b.height=r,Yu.set(a,l={t:m,c:b,px:new Uint8Array(s*r*4),im:new ImageData(s,r)})}let o=tt.uDot.value,c=tt.uTime.value,u=tt.uShow.value,h=$n.children.map(m=>m.visible),f=Jt.getClearAlpha(),p=e.map(m=>{let b=En[m.c];return{f:b,cur:b.cur.slice(),tgt:b.tgt.slice(),p:b.group.position.clone(),rx:b.group.rotation.x,ry:b.group.rotation.y,rz:b.group.rotation.z,sc:b.group.scale.x,gh:b.u.uGh.value,t:b.traje,fe:b.fest,b0:b.b[0].position.clone(),s5:b.b[5].scale.y,s7:b.b[7].scale.x,hy:b.hy,yw:b.yaw,ph:b.phase,fc:{...b.fc},belt:b.belt.visible,chair:b.chair.visible,sq:b.sq,sqv:b.sqv,rim:b.u.uRim.value.getHex(),bc:b.u.uBC.value.getHex()}});$n.children.forEach(m=>{!m.isLight&&m!==e_.target&&(m.visible=!1)}),tt.uShow.value=1,tt.uTime.value=0,tt.uDot.value=Math.max(2.4,s/92);for(let m of e){let b=En[m.c];if(b.ghost(!1),b.plain(),b.dress(m.t),b.belt.visible=b.chair.visible=!1,b.sq=1,b.sqv=0,b.fc.bl=0,b.fc.tb=99,b.group.visible=!0,b.group.scale.setScalar(1),b.group.position.set(0,0,0),b.u.uRim.value.set("#fff6d8"),b.u.uBC.value.set(_t[m.c].main).multiplyScalar(.4),m.p)B3(b,m);else{for(let P=25;P>=0;P--)b.idle(.4,.06,"menu");b.neutral()}b.fc.tb=1+Math.random()*3,b.group.scale.setScalar(1),b.group.position.set(m.x||0,0,m.z||0),b.group.rotation.set(0,m.yaw??.2,0),m.cab&&(b.b[2].rotation.x=m.cab)}let g=e[0],d=g.d||7.6,v=g.e||0,x=g.y??1.2,M=g.sx||0;Ki.aspect=s/r,Ki.up.set(Math.sin(g.g||0),Math.cos(g.g||0),0),Ki.position.set(M,x+Math.sin(v)*d,Math.cos(v)*d),Ki.lookAt(M,x,0);let S=null;Ki.clearViewOffset(),Jt.setClearAlpha(0),i&&(Ki.aspect=1,Ki.fov=60,Ki.updateProjectionMatrix(),S=k3(e,s,r)),S?Ki.setViewOffset(1,1,...S):(Ki.aspect=s/r,Ki.fov=20),Ki.updateProjectionMatrix(),Jt.setRenderTarget(l.t),Jt.setClearAlpha(0),Jt.clear(),Jt.render($n,Ki),Jt.readRenderTargetPixels(l.t,0,0,s,r,l.px),Jt.setRenderTarget(null),Jt.setClearAlpha(f);let y=l.im.data,w=l.px;for(let m=0;m<r;m++){let b=m*s*4,P=(r-1-m)*s*4;for(let R=0;R<s;R++,b+=4,P+=4){let A=w[P+3],C=A&&A<255?255/A:1;y[b]=w[P]*C,y[b+1]=w[P+1]*C,y[b+2]=w[P+2]*C,y[b+3]=A}}l.c.getContext("2d").putImageData(l.im,0,0);let _=n.getContext("2d");_.clearRect(0,0,s,r),t&&(_.fillStyle=t,_.fillRect(0,0,s,r)),_.drawImage(l.c,0,0),$n.children.forEach((m,b)=>m.visible=h[b]),tt.uShow.value=u,tt.uDot.value=o,tt.uTime.value=c;for(let m of p){let b=m.f;b.cur.set(m.cur),b.tgt.set(m.tgt),b.group.position.copy(m.p),b.group.rotation.set(m.rx,m.ry,m.rz),b.group.scale.setScalar(m.sc),b.dress(m.t),b.fest=m.fe,b.ghost(m.gh),b.b[0].position.copy(m.b0),b.b[5].scale.y=b.b[6].scale.y=m.s5,b.b[7].scale.x=m.s7,b.hy=m.hy,b.yaw=m.yw,b.phase=m.ph,Object.assign(b.fc,m.fc),b.belt.visible=m.belt,b.chair.visible=m.chair,b.sq=m.sq,b.sqv=m.sqv,b.u.uRim.value.setHex(m.rim),b.u.uBC.value.setHex(m.bc)}}var g_=(n,e,t,i)=>{if(i){Ia.push({cv:n,cast:e,bg:t,pre:i});return}let s=n.width+"x"+n.height+JSON.stringify([e,t]),r=$u.get(s);r?n.getContext("2d").drawImage(r,0,0):Ia.push({cv:n,cast:e,bg:t,key:s})};function x_(n){let e=performance.now(),t=[];for(let i=0;i<Ia.length;i++){let s=Ia[i];if(!s.pre||s.key||!s.cv.isConnected)continue;let r=s.cv.clientWidth,a=s.cv.clientHeight;if(!r||!a)continue;let l=Math.min(Math.max(1.3,Math.min(2,devicePixelRatio)),720/Math.max(r,a));s.cv.width=Math.max(8,Math.round(r*l/8)*8),s.cv.height=Math.max(8,Math.round(a*l/8)*8),s.pre(),s.key=s.cv.width+"x"+s.cv.height+JSON.stringify([s.cast,s.bg]);let o=$u.get(s.key);o&&(s.cv.getContext("2d").drawImage(o,0,0),Ia.splice(i--,1))}for(;Ia.length;){let i=Ia.shift();if(!i.cv.isConnected)continue;if(!i.key){t.push(i);continue}Fg(i.cv,i.cast,i.bg,!!i.pre);let s=document.createElement("canvas");if(s.width=i.cv.width,s.height=i.cv.height,s.getContext("2d").drawImage(i.cv,0,0),$u.size>60&&$u.clear(),$u.set(i.key,s),performance.now()-e>n)break}Ia.push(...t)}var Pa=document.createElement("canvas"),Qy=[],H3={yaw:.2,d:5.3,y:1.6};Pa.width=Pa.height=132;function v0(){_t.forEach((n,e)=>{let t=nt.wear.t[e];if(En[e].dress(t),En[e].fest=nt.wear.f[e],Qy[e]===t)return;Qy[e]=t,Fg(Pa,[{c:e,t,...H3}]),oi.retrato(e,Pa);let i=Pa.getContext("2d");i.globalCompositeOperation="destination-over",i.fillStyle=n.bg,i.fillRect(0,0,Pa.width,Pa.height),i.globalCompositeOperation="source-over";let s=Pa.toDataURL();Om(e,s),sg(e,s)})}function G3(){let n=Jt.getPixelRatio(),e=new Jn(50,1280/720,.5,170),t=tt.uTime.value;Jt.setPixelRatio(1),Jt.setSize(1280,720,!1),hr.uniforms.uRes.value.set(1280,720),tt.uDot.value=4.8,ze.show(!1);let i=Ln.map((s,r)=>{let a=n0[s.id];p0(r,!0),xl(s.sim),mu(),Ss.reset(),is.rise=1,is.dirty=!0,is.update(0,0),d0.update(0),En.forEach(o=>o.group.visible=!1),a.cast.forEach(o=>dg(En[o[0]],o)),Fs.forEach((o,c)=>{let u=a.rocks?.[c];o.on=!!u,u&&([o.x,o.y,o.z]=u)}),ec.update(1.3,1),tt.uTime.value=50+r*10,ze.clear(),a.fx?.(ze,lt),ze.update(1),tt.uTime.value+=.16,e.fov=a.fov,e.updateProjectionMatrix(),e.position.set(...a.p),e.lookAt(...a.l),Jt.render($n,e);let l=document.createElement("canvas");return l.width=1280,l.height=720,l.getContext("2d").drawImage(Jt.domElement,0,0),l});return Fs.forEach(s=>s.on=!1),ec.update(0,1),ze.clear(),ze.update(1),tt.uTime.value=t,En.forEach(s=>{s.group.visible=s.chair.visible=!1,s.phase=s.yaw=0,s.sq=1}),Ws=-1,p0(0),xl(),Jt.setPixelRatio(n),i}function Vr(n){Wi.forEach(e=>e.on=!!Kt[e.i]&&ht[e.i]>=0),Vi(),ur(),ze.setPick(ht),n>=0?($t.on||(ns[ht[n]].hop=1),$e("join",ht[n]),yn=.6):$e("tick")}var V3=n=>{v0(),ns[n].act=1.8};function W3(n,e,t){En.forEach((i,s)=>{let r=s===n?e:nt.wear.t[s],a=s===n?t:nt.wear.f[s];i.traje!==r&&(i.dress(r),s===n&&!di&&oi.golpe()),i.fest=a})}ig({fit:W3,turn(){_g(),ur();let n=Gl();n&&(ns[n.c].hop=di?0:1)},cheer(n){_g(),ns[n].act=1.8,yn=.6},see(){_g();let n=ct.see;oi.luz(n&&zr[n.r][0]),m0(ju()),ur(),Ju=!0,Mo=di?1:0},snd:$e,photo:g_,wore:V3,layout:()=>ur(),changed:Vr,tab(n){hi(),(n!==ju()||ct.see)&&($e("tick"),Na(n))},pick(n){hi(),Vr(vy(n))},enter(n){hi(),xo(n)&&Vr(n)},leave(n){hi(),Ou(n),Vr(-1)},cycle(n,e){hi(),Rm(n,e)&&Vr(n)},change(n){hi(),ti.turn=ti.turn===n?-1:n,Vi(),$e("tick")},dress(n){hi();let e=xo(n);ze.setPick(ht),ct.who=n,ct.tab==="ropero"?(_o(),Vi(),ur()):Na("ropero"),e&&(ns[ht[n]].hop=1),$e("join",ht[n])}});zm(()=>Vi());Bm(n=>{hi(),Ig(n)},n=>{hi(),Pg(n)});Hl();Wm();Ym();var v_=G3(),qr=qy(v_,$e),q3=()=>pt("#how").showModal();Mm({tab(n){return!wo()||Ra()?!1:($e("tick"),Na(c0[(c0.indexOf(ju())+n+5)%5]),!0)},tabTo(n){wo()&&!Ra()&&(c0[n]!==ju()||ct.see)&&(hi(),$e("tick"),Na(c0[n]))},any(n,e){if(hi(),!Ra()){if(He==="menu"&&ct.tab!=="lobby"){if(e==="pad"||ct.tab==="ajustes")return;if(ct.tab==="ropero"&&!ct.see&&n!==ct.who){let i=xo(n);ct.who=n,yo(ct.cat,!0),Vi(),i?Vr(n):$e("join",ht[n]);return}e==="jump"?hg():e==="dash"?Hr():ug(e);return}if(He==="mode"&&(Kt[n]||e!=="jump"&&e!=="dash")){let[i,s]=on.W<on.H*1.05?[e==="up"?-1:e==="down"?1:0,e==="left"?-1:e==="right"?1:0]:[e==="left"?-1:e==="right"?1:0,e==="up"?-1:e==="down"?1:0];i?Ig(gn.i+i,n):s?Pg(gn.opt[gn.i]+s,n):e==="jump"&&es>.4?Lg():e==="dash"&&es>.2&&($e("tick"),Na("lobby"));return}if(He==="draw"){(e==="jump"||e==="dash")&&qr.skip();return}if(He==="menu")if(xo(n))Vr(n);else if(e==="left"||e==="right")Rm(n,e==="left"?-1:1)&&Vr(n);else if(e==="jump")$t.show(n,"fest");else if(e==="dash"||e==="pad")$t.show(n,"firma");else{let i=nt.own.t,s=ht[n];nt.wear.t[s]=i[(i.indexOf(nt.wear.t[s])+(e==="up"?1:i.length-1))%i.length],zu(),$e("tick"),v0(),En[s].poke(6)}}},moved(n,e){if(Kt[n]){let t=ht[n];Kt[e]?(ht[n]=ht[e],ht[e]=t):(Ou(n),ht[e]=t,Kt[e]=!0)}else xo(e);Vr(e)},menuOpen:n=>He==="menu"||n!==!0&&(He==="mode"||He==="draw"||He==="champ"||La||Ra()),pad(){kl(),Vi()},blur(){(He==="play"||He==="intro")&&Wr(!0)},start(){if(Ra())return Ra().close();La?Wr(!1):f_()},pause(){if(!Ra()){if(He==="menu"){ct.tab!=="lobby"&&Hr();return}He==="champ"||He==="mode"?Eo():He==="draw"?y_():Wr(!La)}},mute:()=>pt("#bSnd").click()});var y_=()=>{qr.stop(),Qu()};pt("#dBack").onclick=n=>{n.stopPropagation(),y_()};pt("#bStart").onclick=pt("#mGo").onclick=pt("#cGo").onclick=pt("#draw").onclick=f_;pt("#cMode").onclick=Qu;pt("#cOut").onclick=pt("#mBack").onclick=Eo;pt("#oSnd").onclick=()=>pt("#bSnd").click();pt("#oFull").onclick=()=>pt("#bFull").click();document.addEventListener("fullscreenchange",()=>pt("#oFull").setAttribute("aria-pressed",String(!!document.fullscreenElement)));pt("#pEnd").onclick=p_;pt("#bHow").onclick=pt("#pHow").onclick=q3;pt("#bKeys").onclick=()=>{_m(),kl(),Vi(),$e("tick")};pt("#pGo").onclick=()=>Wr(!1);pt("#pOut").onclick=()=>{Wr(!1),Eo()};pt("#bPause").onclick=()=>{pt("#bPause").blur(),Wr(!La)};pt("#bSnd").onclick=()=>{let n=!fy();hi(),dy(n),pt("#bSnd").setAttribute("aria-pressed",String(!n)),pt("#oSnd").setAttribute("aria-pressed",String(!n)),pt("#bSnd").blur()};pt("#bFull").onclick=()=>{pt("#bFull").blur(),(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})};addEventListener("pointerdown",()=>{hi(),window.focus()},{passive:!0});addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{Zl=0,document.hidden&&(He==="play"||He==="intro")&&Wr(!0)});pt("#c").addEventListener("webglcontextlost",n=>{n.preventDefault(),Wr(!0)});document.querySelectorAll("#slots .fig").forEach((n,e)=>n.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&$t.hey(e)}));n_();Xr.visible=$t.set.G.visible=oi.G.visible=!0;un.calienta(!0);jl.forEach(n=>n.visible=!0);ec.warm(!0);En.forEach(n=>{n.belt.visible=n.chair.visible=!0,n.group.visible=!0});ze.show(!0);Jt.compile($n,Ut);Jt.render($n,Ut);ec.warm(!1);$t.set.G.visible=oi.G.visible=!1;un.calienta(!1);v0();addEventListener("resize",n_);Eo();requestAnimationFrame(m_);A3&&(window.G={foro:$t,cuarto:oi,cart:un,pickMode:Ig,pickOpt:Pg,lanza:Lg,shoot:Fg,L:fg,PF:nt,setTab:Na,develop:x_,spotsOf:()=>tc,Sim:Sd,I:Du,Q:on,R:Jt,F:En,fx:ze,pick:ht,spots:ns,cam:Ut,stats:Jl,U:tt,get st(){return He},tick:Ug,render(){Jt.info.reset(),Jt.render($n,Ut)},startMatch:h_,startDraw:g0,toMenu:Eo,toMode:Qu,toChamp:Dg,endInfinite:p_,lot:qr,FOTO:v_,mode:gn,setMap:p0,MAPS:Ln,get map(){return Ws},set lastMap(n){wg=n},camP:Ca,camL:Gr,setSnap(){fr=!0},freeze(){i_=!0}});