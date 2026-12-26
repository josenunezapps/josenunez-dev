(()=>{var IM=Object.defineProperty;var LM=(i,e)=>{for(var t in e)IM(i,t,{get:e[t],enumerable:!0})};var T_=0,Em=1,E_=2;var sa=1,A_=2,pl=3,Qi=0,Hn=1,Cn=2,Yn=0,ml=1,js=2,Am=3,Rm=4,Tf=5;var hs=100,R_=101,C_=102,P_=103,I_=104,ra=200,L_=201,N_=202,D_=203,Cm=204,Pm=205,uu=206,U_=207,hu=208,F_=209,O_=210,B_=211,z_=212,k_=213,H_=214,Yh=0,Zh=1,Kh=2,ja=3,$h=4,jh=5,Jh=6,Qh=7,Im=0,V_=1,G_=2,Js=0,fu=1,du=2,pu=3,oa=4,aa=5,mu=6,gu=7,dm="attached",W_="detached",Lm=300,la=301,gl=302,xl=303,Ef=304,Dn=1e3,ki=1001,Ja=1002,gn=1003,Af=1004;var ca=1005;var Wt=1006,_l=1007;var gi=1008;var xi=1009,Nm=1010,Dm=1011,yl=1012,Rf=1013,Ps=1014,_i=1015,fn=1016,Cf=1017,Pf=1018,Fr=1020,Um=35902,Fm=35899,Om=1021,Bm=1022,yi=1023,Rr=1026,Is=1027,If=1028,Lf=1029,ho=1030,Nf=1031;var Df=1033,xu=33776,_u=33777,yu=33778,vu=33779,Uf=35840,Ff=35841,Of=35842,Bf=35843,zf=36196,kf=37492,Hf=37496,Vf=37488,Gf=37489,Mu=37490,Wf=37491,Xf=37808,qf=37809,Yf=37810,Zf=37811,Kf=37812,$f=37813,jf=37814,Jf=37815,Qf=37816,ed=37817,td=37818,nd=37819,id=37820,sd=37821,rd=36492,od=36494,ad=36495,ld=36283,cd=36284,bu=36285,ud=36286,Su=2200,X_=2201,q_=2202,Xo=2300,qo=2301,Xh=2302,pm=2303,Ho=2400,Vo=2401,Ic=2402,hd=2500,Y_=2501,zm=0,wu=1,vl=2,Z_=3200;var Tu=0,K_=1,Or="",vn="srgb",On="srgb-linear",Lc="linear",kt="srgb";var qh=7680;var $_=519,j_=512,J_=513,Q_=514,km=515,ey=516,ty=517,Hm=518,Vm=519,Gm=35044;var Wm="300 es",ls=2e3,Qa=2001;function NM(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function DM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function el(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ny(){let i=el("canvas");return i.style.display="block",i}var Px={},tl=null;function Nc(...i){let e="THREE."+i.shift();tl?tl("log",e,...i):console.log(e,...i)}function iy(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=iy(i);let e="THREE."+i.shift();if(tl)tl("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=iy(i);let e="THREE."+i.shift();if(tl)tl("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wo(...i){let e=i.join(" ");e in Px||(Px[e]=!0,Ke(...i))}function sy(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ry={[Yh]:Yh,[Kh]:Jh,[$h]:$h,[ja]:jh,[Zh]:Zh,[Jh]:Kh,[Qh]:Qh,[jh]:ja},Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ix=1234567,Ac=Math.PI/180,Yo=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]+"-"+fi[e&255]+fi[e>>8&255]+"-"+fi[e>>16&15|64]+fi[e>>24&255]+"-"+fi[t&63|128]+fi[t>>8&255]+"-"+fi[t>>16&255]+fi[t>>24&255]+fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Xm(i,e){return(i%e+e)%e}function UM(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function FM(i,e,t){return i!==e?(t-i)/(e-i):0}function Rc(i,e,t){return(1-t)*i+t*e}function OM(i,e,t,n){return Rc(i,e,1-Math.exp(-t*n))}function BM(i,e=1){return e-Math.abs(Xm(i,e*2)-e)}function zM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function HM(i,e){return i+Math.floor(Math.random()*(e-i+1))}function VM(i,e){return i+Math.random()*(e-i)}function GM(i){return i*(.5-Math.random())}function WM(i){i!==void 0&&(Ix=i);let e=Ix+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function XM(i){return i*Ac}function qM(i){return i*Yo}function YM(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ZM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function KM(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ym(i,e){if(e.constructor===Float32Array)return i;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zm(i,e){if(e.constructor===Float32Array)return i;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dd={DEG2RAD:Ac,RAD2DEG:Yo,generateUUID:Ls,clamp:lt,euclideanModulo:Xm,mapLinear:UM,inverseLerp:FM,lerp:Rc,damp:OM,pingpong:BM,smoothstep:zM,smootherstep:kM,randInt:HM,randFloat:VM,randFloatSpread:GM,seededRandom:WM,degToRad:XM,radToDeg:qM,isPowerOfTwo:YM,ceilPowerOfTwo:ZM,floorPowerOfTwo:qm,setQuaternionFromProperEuler:KM,normalize:Zm,denormalize:Ym},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);x=Math.sin(x*_)/M,a=Math.sin(a*_)/M,l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+v*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bp.copy(this).projectOnVector(e),this.sub(Bp)}reflect(e){return this.sub(Bp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bp=new D,Lx=new bn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],x=s[6],_=s[1],M=s[4],y=s[7],S=s[2],w=s[5],g=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*M+l*w,r[6]=o*x+a*y+l*g,r[1]=c*v+u*_+h*S,r[4]=c*m+u*M+h*w,r[7]=c*x+u*y+h*g,r[2]=f*v+d*_+p*S,r[5]=f*m+d*M+p*w,r[8]=f*x+d*y+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zp.makeScale(e,t)),this}rotate(e){return Wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zp.makeRotation(-e)),this}translate(e,t){return Wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zp=new ct,Nx=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dx=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $M(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=$a(s.r),s.g=$a(s.g),s.b=$a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Or?Lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Lc,toXYZ:Nx,fromXYZ:Dx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Nx,fromXYZ:Dx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var _t=$M();function Ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $a(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pa,ef=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pa===void 0&&(Pa=el("canvas")),Pa.width=e.width,Pa.height=e.height;let s=Pa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=el("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ar(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ar(t[n]/255)*255):t[n]=Ar(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jM=0,nl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kp(s[o].image)):r.push(kp(s[o]))}else r=kp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var JM=0,Hp=new D,Bn=class i extends Ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=Wt,o=gi,a=yi,l=xi,c=i.DEFAULT_ANISOTROPY,u=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Ls(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hp).x}get height(){return this.source.getSize(Hp).y}get depth(){return this.source.getSize(Hp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Lm;Bn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,S=(x+1)/2,w=(u+f)/4,g=(h+v)/4,b=(p+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=g/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tf=class extends Ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends tf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dc=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nf=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ia.setFromMatrixColumn(e,0).length(),r=1/Ia.setFromMatrixColumn(e,1).length(),o=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QM,e,eb)}lookAt(e,t,n){let s=this.elements;return Zi.subVectors(e,t),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Jr.crossVectors(n,Zi),Jr.lengthSq()===0&&(Math.abs(n.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Jr.crossVectors(n,Zi)),Jr.normalize(),ph.crossVectors(Zi,Jr),s[0]=Jr.x,s[4]=ph.x,s[8]=Zi.x,s[1]=Jr.y,s[5]=ph.y,s[9]=Zi.y,s[2]=Jr.z,s[6]=ph.z,s[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],_=n[3],M=n[7],y=n[11],S=n[15],w=s[0],g=s[4],b=s[8],E=s[12],T=s[1],P=s[5],R=s[9],F=s[13],I=s[2],U=s[6],B=s[10],V=s[14],te=s[3],W=s[7],Z=s[11],Q=s[15];return r[0]=o*w+a*T+l*I+c*te,r[4]=o*g+a*P+l*U+c*W,r[8]=o*b+a*R+l*B+c*Z,r[12]=o*E+a*F+l*V+c*Q,r[1]=u*w+h*T+f*I+d*te,r[5]=u*g+h*P+f*U+d*W,r[9]=u*b+h*R+f*B+d*Z,r[13]=u*E+h*F+f*V+d*Q,r[2]=p*w+v*T+m*I+x*te,r[6]=p*g+v*P+m*U+x*W,r[10]=p*b+v*R+m*B+x*Z,r[14]=p*E+v*F+m*V+x*Q,r[3]=_*w+M*T+y*I+S*te,r[7]=_*g+M*P+y*U+S*W,r[11]=_*b+M*R+y*B+S*Z,r[15]=_*E+M*F+y*V+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],x=e[15],_=l*d-c*f,M=a*d-c*h,y=a*f-l*h,S=o*d-c*u,w=o*f-l*u,g=o*h-a*u;return t*(v*_-m*M+x*y)-n*(p*_-m*S+x*w)+s*(p*M-v*S+x*g)-r*(p*y-v*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],x=e[15],_=t*a-n*o,M=t*l-s*o,y=t*c-r*o,S=n*l-s*a,w=n*c-r*a,g=s*c-r*l,b=u*v-h*p,E=u*m-f*p,T=u*x-d*p,P=h*m-f*v,R=h*x-d*v,F=f*x-d*m,I=_*F-M*R+y*P+S*T-w*E+g*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=(a*F-l*R+c*P)*U,e[1]=(s*R-n*F-r*P)*U,e[2]=(v*g-m*w+x*S)*U,e[3]=(f*w-h*g-d*S)*U,e[4]=(l*T-o*F-c*E)*U,e[5]=(t*F-s*T+r*E)*U,e[6]=(m*y-p*g-x*M)*U,e[7]=(u*g-f*y+d*M)*U,e[8]=(o*R-a*T+c*b)*U,e[9]=(n*T-t*R-r*b)*U,e[10]=(p*w-v*y+x*_)*U,e[11]=(h*y-u*w-d*_)*U,e[12]=(a*E-o*P-l*b)*U,e[13]=(t*P-n*E+s*b)*U,e[14]=(v*M-p*S-m*_)*U,e[15]=(u*S-h*M+f*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,x=a*h,_=l*c,M=l*u,y=l*h,S=n.x,w=n.y,g=n.z;return s[0]=(1-(v+x))*S,s[1]=(d+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+x))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+M)*g,s[9]=(m-_)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ia.set(s[0],s[1],s[2]).length(),a=Ia.set(s[4],s[5],s[6]).length(),l=Ia.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bs.copy(this);let c=1/o,u=1/a,h=1/l;return bs.elements[0]*=c,bs.elements[1]*=c,bs.elements[2]*=c,bs.elements[4]*=u,bs.elements[5]*=u,bs.elements[6]*=u,bs.elements[8]*=h,bs.elements[9]*=h,bs.elements[10]*=h,t.setFromRotationMatrix(bs),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ls,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ls)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Qa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ls,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ls)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Qa)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ia=new D,bs=new Ce,QM=new D(0,0,0),eb=new D(1,1,1),Jr=new D,ph=new D,Zi=new D,Ux=new Ce,Fx=new bn,cs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ux.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ux,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fx.setFromEuler(this),this.setFromQuaternion(Fx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Uc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tb=0,Ox=new D,La=new bn,vr=new Ce,mh=new D,pc=new D,nb=new D,ib=new bn,Bx=new D(1,0,0),zx=new D(0,1,0),kx=new D(0,0,1),Hx={type:"added"},sb={type:"removed"},Na={type:"childadded",child:null},Vp={type:"childremoved",child:null},jt=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new cs,n=new bn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ct}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.multiply(La),this}rotateOnWorldAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.premultiply(La),this}rotateX(e){return this.rotateOnAxis(Bx,e)}rotateY(e){return this.rotateOnAxis(zx,e)}rotateZ(e){return this.rotateOnAxis(kx,e)}translateOnAxis(e,t){return Ox.copy(e).applyQuaternion(this.quaternion),this.position.add(Ox.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bx,e)}translateY(e){return this.translateOnAxis(zx,e)}translateZ(e){return this.translateOnAxis(kx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mh.copy(e):mh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(pc,mh,this.up):vr.lookAt(mh,pc,this.up),this.quaternion.setFromRotationMatrix(vr),s&&(vr.extractRotation(s.matrixWorld),La.setFromRotationMatrix(vr),this.quaternion.premultiply(La.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hx),Na.child=e,this.dispatchEvent(Na),Na.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sb),Vp.child=e,this.dispatchEvent(Vp),Vp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hx),Na.child=e,this.dispatchEvent(Na),Na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,e,nb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,ib,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new D(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var St=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rb={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},gh={h:0,s:0,l:0};function Gp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Xm(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gp(o,r,e+1/3),this.g=Gp(o,r,e),this.b=Gp(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=oy[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return _t.workingToColorSpace(di.copy(this),e),Math.round(lt(di.r*255,0,255))*65536+Math.round(lt(di.g*255,0,255))*256+Math.round(lt(di.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(di.copy(this),t);let n=di.r,s=di.g,r=di.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=vn){_t.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,s=di.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qr),this.setHSL(Qr.h+e,Qr.s+t,Qr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qr),e.getHSL(gh);let n=Rc(Qr.h,gh.h,t),s=Rc(Qr.s,gh.s,t),r=Rc(Qr.l,gh.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Fe;Fe.NAMES=oy;var Fc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sl=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ss=new D,Mr=new D,Wp=new D,br=new D,Da=new D,Ua=new D,Vx=new D,Xp=new D,qp=new D,Yp=new D,Zp=new $t,Kp=new $t,$p=new $t,Jn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ss.subVectors(e,t),s.cross(Ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ss.subVectors(s,t),Mr.subVectors(n,t),Wp.subVectors(e,t);let o=Ss.dot(Ss),a=Ss.dot(Mr),l=Ss.dot(Wp),c=Mr.dot(Mr),u=Mr.dot(Wp),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,br)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,br.x),l.addScaledVector(o,br.y),l.addScaledVector(a,br.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zp.setScalar(0),Kp.setScalar(0),$p.setScalar(0),Zp.fromBufferAttribute(e,t),Kp.fromBufferAttribute(e,n),$p.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zp,r.x),o.addScaledVector(Kp,r.y),o.addScaledVector($p,r.z),o}static isFrontFacing(e,t,n,s){return Ss.subVectors(n,t),Mr.subVectors(e,t),Ss.cross(Mr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ss.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Ss.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Da.subVectors(s,n),Ua.subVectors(r,n),Xp.subVectors(e,n);let l=Da.dot(Xp),c=Ua.dot(Xp);if(l<=0&&c<=0)return t.copy(n);qp.subVectors(e,s);let u=Da.dot(qp),h=Ua.dot(qp);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Da,o);Yp.subVectors(e,r);let d=Da.dot(Yp),p=Ua.dot(Yp);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ua,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Vx.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Vx,a);let x=1/(m+v+f);return o=v*x,a=f*x,t.copy(n).addScaledVector(Da,o).addScaledVector(Ua,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ft=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ws.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ws.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ws.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ws):ws.fromBufferAttribute(r,o),ws.applyMatrix4(e.matrixWorld),this.expandByPoint(ws);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xh.copy(n.boundingBox)),xh.applyMatrix4(e.matrixWorld),this.union(xh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ws),ws.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mc),_h.subVectors(this.max,mc),Fa.subVectors(e.a,mc),Oa.subVectors(e.b,mc),Ba.subVectors(e.c,mc),eo.subVectors(Oa,Fa),to.subVectors(Ba,Oa),Oo.subVectors(Fa,Ba);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-Oo.z,Oo.y,eo.z,0,-eo.x,to.z,0,-to.x,Oo.z,0,-Oo.x,-eo.y,eo.x,0,-to.y,to.x,0,-Oo.y,Oo.x,0];return!jp(t,Fa,Oa,Ba,_h)||(t=[1,0,0,0,1,0,0,0,1],!jp(t,Fa,Oa,Ba,_h))?!1:(yh.crossVectors(eo,to),t=[yh.x,yh.y,yh.z],jp(t,Fa,Oa,Ba,_h))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ws).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ws).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sr=[new D,new D,new D,new D,new D,new D,new D,new D],ws=new D,xh=new ft,Fa=new D,Oa=new D,Ba=new D,eo=new D,to=new D,Oo=new D,mc=new D,_h=new D,yh=new D,Bo=new D;function jp(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bo.fromArray(i,r);let a=s.x*Math.abs(Bo.x)+s.y*Math.abs(Bo.y)+s.z*Math.abs(Bo.z),l=e.dot(Bo),c=t.dot(Bo),u=n.dot(Bo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Er=ob();function ob(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ab(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=lt(i,-65504,65504),Er.floatView[0]=i;let e=Er.uint32View[0],t=e>>23&511;return Er.baseTable[t]+((e&8388607)>>Er.shiftTable[t])}function lb(i){let e=i>>10;return Er.uint32View[0]=Er.mantissaTable[Er.offsetTable[e]+(i&1023)]+Er.exponentTable[e],Er.floatView[0]}var so=class{static toHalfFloat(e){return ab(e)}static fromHalfFloat(e){return lb(e)}},Ln=new D,vh=new se,cb=0,nn=class extends Ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gm,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vh.fromBufferAttribute(this,t),vh.applyMatrix3(e),this.setXY(t,vh.x,vh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ym(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zm(e,this.array)}};var Oc=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bc=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ub=new ft,gc=new D,Jp=new D,pi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ub.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gc.subVectors(e,this.center);let t=gc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gc,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gc.copy(e.center).add(Jp)),this.expandByPoint(gc.copy(e.center).sub(Jp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hb=0,as=new Ce,Qp=new jt,za=new D,Ki=new ft,xc=new ft,qn=new D,Rt=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(NM(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return as.makeRotationFromQuaternion(e),this.applyMatrix4(as),this}rotateX(e){return as.makeRotationX(e),this.applyMatrix4(as),this}rotateY(e){return as.makeRotationY(e),this.applyMatrix4(as),this}rotateZ(e){return as.makeRotationZ(e),this.applyMatrix4(as),this}translate(e,t,n){return as.makeTranslation(e,t,n),this.applyMatrix4(as),this}scale(e,t,n){return as.makeScale(e,t,n),this.applyMatrix4(as),this}lookAt(e){return Qp.lookAt(e),Qp.updateMatrix(),this.applyMatrix4(Qp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ki.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ki.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xc.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Ki.min,xc.min),Ki.expandByPoint(qn),qn.addVectors(Ki.max,xc.max),Ki.expandByPoint(qn)):(Ki.expandByPoint(xc.min),Ki.expandByPoint(xc.max))}Ki.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qn.fromBufferAttribute(a,c),l&&(za.fromBufferAttribute(e,c),qn.add(za)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new D,l[E]=new D;let u=new D,h=new D,f=new D,d=new se,p=new se,v=new se,m=new D,x=new D;function _(E,T,P){c[E]=c[T]=c[P]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(R),x.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),a[E].add(m),a[T].add(m),a[P].add(m),l[E].add(x),l[T].add(x),l[P].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,T=M.length;E<T;++E){let P=M[E],R=P.start,F=P.count;for(let I=R,U=R+F;I<U;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new D,S=new D,w=new D,g=new D;function b(E){w.fromBufferAttribute(s,E),g.copy(w);let T=a[E];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),S.crossVectors(g,T);let R=S.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,T=n.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let x=0;x<u;x++)f[p++]=c[d++]}return new nn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gm,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gx(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ai=new D,ro=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.applyMatrix4(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.applyNormalMatrix(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.transformDirection(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ym(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zm(e,this.data.array)}},em=new D,fb=new D,db=new ct,Ri=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=em.subVectors(n,t).cross(fb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(em),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||db.getNormalMatrix(e),s=this.coplanarPoint(em).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pb=0,mi=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=ml,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cm,this.blendDst=Pm,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qh,this.stencilZFail=qh,this.stencilZPass=qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ka,_c=new D,Ha=new D,Va=new D,Ga=new se,yc=new se,ay=new Ce,Mh=new D,vc=new D,bh=new D,Wx=new se,tm=new se,Xx=new se,Hi=class extends jt{constructor(e=new $i){if(super(),this.isSprite=!0,this.type="Sprite",ka===void 0){ka=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(t,5);ka.setIndex([0,1,2,0,2,3]),ka.setAttribute("position",new ro(n,3,0,!1)),ka.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=ka,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ha.setFromMatrixScale(this.matrixWorld),ay.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ha.multiplyScalar(-Va.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sh(Mh.set(-.5,-.5,0),Va,o,Ha,s,r),Sh(vc.set(.5,-.5,0),Va,o,Ha,s,r),Sh(bh.set(.5,.5,0),Va,o,Ha,s,r),Wx.set(0,0),tm.set(1,0),Xx.set(1,1);let a=e.ray.intersectTriangle(Mh,vc,bh,!1,_c);if(a===null&&(Sh(vc.set(-.5,.5,0),Va,o,Ha,s,r),tm.set(0,1),a=e.ray.intersectTriangle(Mh,bh,vc,!1,_c),a===null))return;let l=e.ray.origin.distanceTo(_c);l<e.near||l>e.far||t.push({distance:l,point:_c.clone(),uv:Jn.getInterpolation(_c,Mh,vc,bh,Wx,tm,Xx,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Sh(i,e,t,n,s,r){Ga.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yc.x=r*Ga.x-s*Ga.y,yc.y=s*Ga.x+r*Ga.y):yc.copy(Ga),i.copy(e),i.x+=yc.x,i.y+=yc.y,i.applyMatrix4(ay)}var wr=new D,nm=new D,wh=new D,Th=new D,Ci=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nm.copy(e).add(t).multiplyScalar(.5),wh.copy(t).sub(e).normalize(),Th.copy(this.origin).sub(nm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wh),a=Th.dot(this.direction),l=-Th.dot(wh),c=Th.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nm).addScaledVector(wh,f),d}intersectSphere(e,t){if(e.radius<0)return null;wr.subVectors(e.center,this.origin);let n=wr.dot(this.direction),s=wr.dot(wr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,x=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(u),g,b,E,T,P,R,F,I,U,B,V,te;if(y>=S&&y>=w?(E=l,R=h,U=p,te=x,l>=0?(g=c,b=u,T=f,P=d,F=v,I=m,B=_,V=M):(g=u,b=c,T=d,P=f,F=m,I=v,B=M,V=_)):S>=w?(E=c,R=f,U=v,te=_,c>=0?(g=u,b=l,T=d,P=h,F=m,I=p,B=M,V=x):(g=l,b=u,T=h,P=d,F=p,I=m,B=x,V=M)):(E=u,R=d,U=m,te=M,u>=0?(g=l,b=c,T=h,P=f,F=p,I=v,B=x,V=_):(g=c,b=l,T=f,P=h,F=v,I=p,B=_,V=x)),E===0)return null;let W=g/E,Z=b/E,Q=1/E,pe=T-W*R,$=P-Z*R,G=F-W*U,re=I-Z*U,fe=B-W*te,ge=V-Z*te,ee=fe*re-ge*G,le=pe*ge-$*fe,De=G*$-re*pe;if(s){if(ee<0||le<0||De<0)return null}else if((ee<0||le<0||De<0)&&(ee>0||le>0||De>0))return null;let Ue=ee+le+De;if(Ue===0)return null;let $e=Q*(ee*R+le*U+De*te);return(Ue>0?$e<0:$e>0)?null:this.at($e/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=Im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qx=new Ce,zo=new Ci,Eh=new pi,Yx=new D,Ah=new D,Rh=new D,Ch=new D,im=new D,Ph=new D,Zx=new D,Ih=new D,dt=class extends jt{constructor(e=new Rt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ph.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(im.fromBufferAttribute(h,e),o?Ph.addScaledVector(im,u):Ph.addScaledVector(im.sub(t),u))}t.add(Ph)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(r),zo.copy(e.ray).recast(e.near),!(Eh.containsPoint(zo.origin)===!1&&(zo.intersectSphere(Eh,Yx)===null||zo.origin.distanceToSquared(Yx)>(e.far-e.near)**2))&&(qx.copy(r).invert(),zo.copy(e.ray).applyMatrix4(qx),!(n.boundingBox!==null&&zo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let w=a.getX(y),g=a.getX(y+1),b=a.getX(y+2);s=Lh(this,x,e,n,c,u,h,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Lh(this,o,e,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let w=y,g=y+1,b=y+2;s=Lh(this,x,e,n,c,u,h,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let _=m,M=m+1,y=m+2;s=Lh(this,o,e,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mb(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;Ih.copy(a),Ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ih);return c<t.near||c>t.far?null:{distance:c,point:Ih.clone(),object:i}}function Lh(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ah),i.getVertexPosition(l,Rh),i.getVertexPosition(c,Ch);let u=mb(i,e,t,n,Ah,Rh,Ch,Zx);if(u){let h=new D;Jn.getBarycoord(Zx,Ah,Rh,Ch,h),s&&(u.uv=Jn.getInterpolatedAttribute(s,a,l,c,h,new se)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,a,l,c,h,new se)),o&&(u.normal=Jn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Jn.getNormal(Ah,Rh,Ch,f.normal),u.face=f,u.barycoord=h}return u}var Mc=new $t,Kx=new $t,$x=new $t,gb=new $t,jx=new Ce,Nh=new D,sm=new pi,Jx=new Ce,rm=new Ci,zc=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dm,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nh),this.boundingBox.expandByPoint(Nh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nh),this.boundingSphere.expandByPoint(Nh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sm.copy(this.boundingSphere),sm.applyMatrix4(s),e.ray.intersectsSphere(sm)!==!1&&(Jx.copy(s).invert(),rm.copy(e.ray).applyMatrix4(Jx),!(this.boundingBox!==null&&rm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Kx.fromBufferAttribute(s.attributes.skinIndex,e),$x.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mc.copy(t),t.set(0,0,0,0)):(Mc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$x.getComponent(r);if(o!==0){let a=Kx.getComponent(r);jx.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gb.copy(Mc).applyMatrix4(jx),o)}}return t.isVector4&&(t.w=Mc.w),t.applyMatrix4(this.bindMatrixInverse)}},rl=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Bn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,u=gn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qx=new Ce,xb=new Ce,kc=class i{constructor(e=[],t=[]){this.uuid=Ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:xb;Qx.multiplyMatrices(a,t[r]),Qx.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,yi,_i);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new rl),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wa=new Ce,e_=new Ce,Dh=[],t_=new ft,_b=new Ce,bc=new dt,Sc=new pi,Vi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_b)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wa),t_.copy(e.boundingBox).applyMatrix4(Wa),this.boundingBox.union(t_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wa),Sc.copy(e.boundingSphere).applyMatrix4(Wa),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wa),e_.multiplyMatrices(n,Wa),bc.matrixWorld=e_,bc.raycast(e,Dh);for(let o=0,a=Dh.length;o<a;o++){let l=Dh[o];l.instanceId=r,l.object=this,t.push(l)}Dh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,If,_i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ko=new pi,yb=new se(.5,.5),Uh=new D,oo=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ls,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],x=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,x-p,S-_).normalize(),s[1].setComponents(c+o,d+u,x+p,S+_).normalize(),s[2].setComponents(c+a,d+h,x+v,S+M).normalize(),s[3].setComponents(c-a,d-h,x-v,S-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,x-m,S-y).normalize();else if(s[4].setComponents(c-l,d-f,x-m,S-y).normalize(),t===ls)s[5].setComponents(c+l,d+f,x+m,S+y).normalize();else if(t===Qa)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ko.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ko.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ko)}intersectsSprite(e){ko.center.set(0,0,0);let t=yb.distanceTo(e.center);return ko.radius=.7071067811865476+t,ko.applyMatrix4(e.matrixWorld),this.intersectsSphere(ko)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uh.x=s.normal.x>0?e.max.x:e.min.x,Uh.y=s.normal.y>0?e.max.y:e.min.y,Uh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n_=new Ce,sf=class i{constructor(){this.coordinateSystem=ls,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];n_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new oo),n[s].setFromProjectionMatrix(n_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new oo),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zs=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rf=new D,of=new D,i_=new Ce,wc=new Ci,Fh=new pi,om=new D,s_=new D,Ko=class extends jt{constructor(e=new Rt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rf.fromBufferAttribute(t,s-1),of.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rf.distanceTo(of);e.setAttribute("lineDistance",new Ye(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fh.copy(n.boundingSphere),Fh.applyMatrix4(s),Fh.radius+=r,e.ray.intersectsSphere(Fh)===!1)return;i_.copy(s).invert(),wc.copy(e.ray).applyMatrix4(i_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let x=u.getX(v),_=u.getX(v+1),M=Oh(this,e,wc,l,x,_,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),x=Oh(this,e,wc,l,v,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let x=Oh(this,e,wc,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Oh(this,e,wc,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oh(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(rf.fromBufferAttribute(a,s),of.fromBufferAttribute(a,r),t.distanceSqToSegment(rf,of,om,s_)>n)return;om.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(om);if(!(c<e.near||c>e.far))return{distance:c,point:s_.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var r_=new D,o_=new D,Cr=class extends Ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)r_.fromBufferAttribute(t,s),o_.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+r_.distanceTo(o_);e.setAttribute("lineDistance",new Ye(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hc=class extends Ko{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ao=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a_=new Ce,mm=new Ci,Bh=new pi,zh=new D,$o=class extends jt{constructor(e=new Rt,t=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(s),Bh.radius+=r,e.ray.intersectsSphere(Bh)===!1)return;a_.copy(s).invert(),mm.copy(e.ray).applyMatrix4(a_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);zh.fromBufferAttribute(h,m),l_(zh,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)zh.fromBufferAttribute(h,p),l_(zh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function l_(i,e,t,n,s,r,o){let a=mm.distanceSqToPoint(i);if(a<t){let l=new D;mm.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vc=class extends Bn{constructor(e=[],t=la,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends Bn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends Bn{constructor(e,t,n=Ps,s,r,o,a=gn,l=gn,c,u=Rr,h=1){if(u!==Rr&&u!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wc=class extends Es{constructor(e,t=Ps,n=la,s,r,o=gn,a=gn,l,c=Rr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xc=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function p(v,m,x,_,M,y,S,w,g,b,E){let T=y/g,P=S/b,R=y/2,F=S/2,I=w/2,U=g+1,B=b+1,V=0,te=0,W=new D;for(let Z=0;Z<B;Z++){let Q=Z*P-F;for(let pe=0;pe<U;pe++){let $=pe*T-R;W[v]=$*_,W[m]=Q*M,W[x]=I,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[x]=w>0?1:-1,u.push(W.x,W.y,W.z),h.push(pe/g),h.push(1-Z/b),V+=1}}for(let Z=0;Z<b;Z++)for(let Q=0;Q<g;Q++){let pe=f+Q+U*Z,$=f+Q+U*(Z+1),G=f+(Q+1)+U*(Z+1),re=f+(Q+1)+U*Z;l.push(pe,$,re),l.push($,G,re),te+=6}a.addGroup(d,te,E),d+=te,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var As=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,x=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function _(){let y=new D,S=new D,w=0,g=(t-e)/n;for(let b=0;b<=r;b++){let E=[],T=b/r,P=T*(t-e)+e;for(let R=0;R<=s;R++){let F=R/s,I=F*l+a,U=Math.sin(I),B=Math.cos(I);S.x=P*U,S.y=-T*n+m,S.z=P*B,h.push(S.x,S.y,S.z),y.set(U,g,B).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-T),E.push(p++)}v.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let T=v[E][b],P=v[E+1][b],R=v[E+1][b+1],F=v[E][b+1];(e>0||E!==0)&&(u.push(T,P,F),w+=3),(t>0||E!==r-1)&&(u.push(P,R,F),w+=3)}c.addGroup(x,w,0),x+=w}function M(y){let S=p,w=new se,g=new D,b=0,E=y===!0?e:t,T=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let I=R/s*l+a,U=Math.cos(I),B=Math.sin(I);g.x=E*B,g.y=m*T,g.z=E*U,h.push(g.x,g.y,g.z),f.push(0,T,0),w.x=U*.5+.5,w.y=B*.5*T+.5,d.push(w.x,w.y),p++}for(let R=0;R<s;R++){let F=S+R,I=P+R;y===!0?u.push(I,I+1,F):u.push(I+1,I,F),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var af=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new D,y=new D,S=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],S),l(M,y,S,_)}function l(_,M,y,S){let w=S+1,g=[];for(let b=0;b<=w;b++){g[b]=[];let E=_.clone().lerp(y,b/w),T=M.clone().lerp(y,b/w),P=w-b;for(let R=0;R<=P;R++)R===0&&b===w?g[b][R]=E:g[b][R]=E.clone().lerp(T,R/P)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let T=Math.floor(E/2);E%2===0?(f(g[b][T+1]),f(g[b+1][T]),f(g[b][T])):(f(g[b][T+1]),f(g[b+1][T+1]),f(g[b+1][T]))}}function c(_){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,S=x(_)/Math.PI+.5;o.push(y,1-S)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],S=o[_+4],w=Math.max(M,y,S),g=Math.min(M,y,S);w>.9&&g<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let _=new D,M=new D,y=new D,S=new D,w=new se,g=new se,b=new se;for(let E=0,T=0;E<r.length;E+=9,T+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),S.copy(_).add(M).add(y).divideScalar(3);let P=m(S);v(w,T+0,_,P),v(g,T+2,M,P),v(b,T+4,y,P)}}function v(_,M,y,S){S<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ce;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ol=class extends ji{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lf=class extends ol{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Km(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var c_=new D,u_=new D,am=new Km,lm=new Km,cm=new Km,cf=class extends ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(u_.subVectors(s[0],s[1]).add(s[0]),c=u_);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(c_.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=c_),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),am.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),lm.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),cm.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(am.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),lm.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),cm.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(am.calc(l),lm.calc(l),cm.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function h_(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function vb(i,e){let t=1-i;return t*t*e}function Mb(i,e){return 2*(1-i)*i*e}function bb(i,e){return i*i*e}function Cc(i,e,t,n){return vb(i,e)+Mb(i,t)+bb(i,n)}function Sb(i,e){let t=1-i;return t*t*t*e}function wb(i,e){let t=1-i;return 3*t*t*i*e}function Tb(i,e){return 3*(1-i)*i*i*e}function Eb(i,e){return i*i*i*e}function Pc(i,e,t,n,s){return Sb(i,e)+wb(i,t)+Tb(i,n)+Eb(i,s)}var qc=class extends ji{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pc(e,s.x,r.x,o.x,a.x),Pc(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uf=class extends ji{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pc(e,s.x,r.x,o.x,a.x),Pc(e,s.y,r.y,o.y,a.y),Pc(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends ji{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends ji{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends ji{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cc(e,s.x,r.x,o.x),Cc(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends ji{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cc(e,s.x,r.x,o.x),Cc(e,s.y,r.y,o.y),Cc(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(h_(a,l.x,c.x,u.x,h.x),h_(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},gm=Object.freeze({__proto__:null,ArcCurve:lf,CatmullRomCurve3:cf,CubicBezierCurve:qc,CubicBezierCurve3:uf,EllipseCurve:ol,LineCurve:Yc,LineCurve3:hf,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:ff,SplineCurve:Kc}),df=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jo=class extends df{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yc(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zc(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new qc(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ol(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},al=class extends jo{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jo().fromJSON(s))}return this}};function Ab(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ly(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lb(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return $c(r,o,t,a,l,c,0),o}function ly(i,e,t,n,s){let r;if(s===Gb(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=f_(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=f_(o/n|0,i[o],i[o+1],r);return r&&ll(r,r.next)&&(Jc(r),r=r.next),r}function Jo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ll(t,t.next)||Mn(t.prev,t,t.next)===0)){if(Jc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $c(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ob(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cb(i,n,s,r):Rb(i)){e.push(l.i,i.i,c.i),Jc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pb(Jo(i),e),$c(i,e,t,n,s,r,2)):o===2&&Ib(i,e,t,n,s,r):$c(Jo(i),e,t,n,s,r,1);break}}}function Rb(i){let e=i.prev,t=i,n=i.next;if(Mn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Tc(s,a,r,l,o,c,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cb(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),x=xm(d,p,e,t,n),_=xm(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=x&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Tc(a,u,l,h,c,f,M.x,M.y)&&Mn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Tc(a,u,l,h,c,f,y.x,y.y)&&Mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Tc(a,u,l,h,c,f,M.x,M.y)&&Mn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Tc(a,u,l,h,c,f,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ll(n,s)&&uy(n,t,t.next,s)&&jc(n,s)&&jc(s,n)&&(e.push(n.i,t.i,s.i),Jc(t),Jc(t.next),t=i=s),t=t.next}while(t!==i);return Jo(t)}function Ib(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kb(o,a)){let l=hy(o,a);o=Jo(o,o.next),l=Jo(l,l.next),$c(o,e,t,n,s,r,0),$c(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lb(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ly(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zb(c))}s.sort(Nb);for(let r=0;r<s.length;r++)t=Db(s[r],t);return t}function Nb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Db(i,e){let t=Ub(i,e);if(!t)return e;let n=hy(t,i);return Jo(n,n.next),Jo(t,t.next)}function Ub(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ll(i,t))return t;do{if(ll(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cy(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);jc(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Fb(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Fb(i,e){return Mn(i.prev,i,e.prev)<0&&Mn(e.next,i,i.next)<0}function Ob(i,e,t,n){let s=i;do s.z===0&&(s.z=xm(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bb(s)}function Bb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function xm(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cy(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Tc(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cy(i,e,t,n,s,r,o,a)}function kb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hb(i,e)&&(jc(i,e)&&jc(e,i)&&Vb(i,e)&&(Mn(i.prev,i,e.prev)||Mn(i,e.prev,e))||ll(i,e)&&Mn(i.prev,i,i.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ll(i,e){return i.x===e.x&&i.y===e.y}function uy(i,e,t,n){let s=Hh(Mn(i,e,t)),r=Hh(Mn(i,e,n)),o=Hh(Mn(t,n,i)),a=Hh(Mn(t,n,e));return!!(s!==r&&o!==a||s===0&&kh(i,t,e)||r===0&&kh(i,n,e)||o===0&&kh(t,i,n)||a===0&&kh(t,e,n))}function kh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hh(i){return i>0?1:i<0?-1:0}function Hb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uy(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jc(i,e){return Mn(i.prev,i,i.next)<0?Mn(i,e,i.next)>=0&&Mn(i,i.prev,e)>=0:Mn(i,e,i.prev)<0||Mn(i,i.next,e)<0}function Vb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hy(i,e){let t=_m(i.i,i.x,i.y),n=_m(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function f_(i,e,t,n){let s=_m(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _m(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ym=class{static triangulate(e,t,n=2){return Ab(e,t,n)}},Go=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];d_(e),p_(n,e);let o=e.length;t.forEach(d_);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,p_(n,t[l]);let a=ym.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function d_(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function p_(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qc=class i extends Rt{constructor(e=new al([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Wb,M,y=!1,S,w,g,b;if(x){M=x.getSpacedPoints(u),y=!0,f=!1;let he=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(u,he),w=new D,g=new D,b=new D}f||(m=0,d=0,p=0,v=0);let E=a.extractPoints(c),T=E.shape,P=E.holes;if(!Go.isClockWise(T)){T=T.reverse();for(let he=0,Te=P.length;he<Te;he++){let Se=P[he];Go.isClockWise(Se)&&(P[he]=Se.reverse())}}function F(he){let Se=10000000000000001e-36,ke=he[0];for(let Pe=1;Pe<=he.length;Pe++){let at=Pe%he.length,qe=he[at],gt=qe.x-ke.x,Mt=qe.y-ke.y,Lt=gt*gt+Mt*Mt,H=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(ke.x),Math.abs(ke.y)),mn=Se*H*H;if(Lt<=mn){he.splice(at,1),Pe--;continue}ke=qe}}F(T),P.forEach(F);let I=P.length,U=T;for(let he=0;he<I;he++){let Te=P[he];T=T.concat(Te)}function B(he,Te,Se){return Te||rt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Te,Se)}let V=T.length;function te(he,Te,Se){let ke,Pe,at,qe=he.x-Te.x,gt=he.y-Te.y,Mt=Se.x-he.x,Lt=Se.y-he.y,H=qe*qe+gt*gt,mn=qe*Lt-gt*Mt;if(Math.abs(mn)>Number.EPSILON){let mt=Math.sqrt(H),Vt=Math.sqrt(Mt*Mt+Lt*Lt),Ee=Te.x-gt/mt,en=Te.y+qe/mt,je=Se.x-Lt/Vt,nt=Se.y+Mt/Vt,O=((je-Ee)*Lt-(nt-en)*Mt)/(qe*Lt-gt*Mt);ke=Ee+qe*O-he.x,Pe=en+gt*O-he.y;let C=ke*ke+Pe*Pe;if(C<=2)return new se(ke,Pe);at=Math.sqrt(C/2)}else{let mt=!1;qe>Number.EPSILON?Mt>Number.EPSILON&&(mt=!0):qe<-Number.EPSILON?Mt<-Number.EPSILON&&(mt=!0):Math.sign(gt)===Math.sign(Lt)&&(mt=!0),mt?(ke=-gt,Pe=qe,at=Math.sqrt(H)):(ke=qe,Pe=gt,at=Math.sqrt(H/2))}return new se(ke/at,Pe/at)}let W=[];for(let he=0,Te=U.length,Se=Te-1,ke=he+1;he<Te;he++,Se++,ke++)Se===Te&&(Se=0),ke===Te&&(ke=0),W[he]=te(U[he],U[Se],U[ke]);let Z=[],Q,pe=W.concat();for(let he=0,Te=I;he<Te;he++){let Se=P[he];Q=[];for(let ke=0,Pe=Se.length,at=Pe-1,qe=ke+1;ke<Pe;ke++,at++,qe++)at===Pe&&(at=0),qe===Pe&&(qe=0),Q[ke]=te(Se[ke],Se[at],Se[qe]);Z.push(Q),pe=pe.concat(Q)}let $;if(m===0)$=Go.triangulateShape(U,P);else{let he=[],Te=[];for(let Se=0;Se<m;Se++){let ke=Se/m,Pe=d*Math.cos(ke*Math.PI/2),at=p*Math.sin(ke*Math.PI/2)+v;for(let qe=0,gt=U.length;qe<gt;qe++){let Mt=B(U[qe],W[qe],at);le(Mt.x,Mt.y,-Pe),ke===0&&he.push(Mt)}for(let qe=0,gt=I;qe<gt;qe++){let Mt=P[qe];Q=Z[qe];let Lt=[];for(let H=0,mn=Mt.length;H<mn;H++){let mt=B(Mt[H],Q[H],at);le(mt.x,mt.y,-Pe),ke===0&&Lt.push(mt)}ke===0&&Te.push(Lt)}}$=Go.triangulateShape(he,Te)}let G=$.length,re=p+v;for(let he=0;he<V;he++){let Te=f?B(T[he],pe[he],re):T[he];y?(g.copy(S.normals[0]).multiplyScalar(Te.x),w.copy(S.binormals[0]).multiplyScalar(Te.y),b.copy(M[0]).add(g).add(w),le(b.x,b.y,b.z)):le(Te.x,Te.y,0)}for(let he=1;he<=u;he++)for(let Te=0;Te<V;Te++){let Se=f?B(T[Te],pe[Te],re):T[Te];y?(g.copy(S.normals[he]).multiplyScalar(Se.x),w.copy(S.binormals[he]).multiplyScalar(Se.y),b.copy(M[he]).add(g).add(w),le(b.x,b.y,b.z)):le(Se.x,Se.y,h/u*he)}for(let he=m-1;he>=0;he--){let Te=he/m,Se=d*Math.cos(Te*Math.PI/2),ke=p*Math.sin(Te*Math.PI/2)+v;for(let Pe=0,at=U.length;Pe<at;Pe++){let qe=B(U[Pe],W[Pe],ke);le(qe.x,qe.y,h+Se)}for(let Pe=0,at=P.length;Pe<at;Pe++){let qe=P[Pe];Q=Z[Pe];for(let gt=0,Mt=qe.length;gt<Mt;gt++){let Lt=B(qe[gt],Q[gt],ke);y?le(Lt.x,Lt.y+M[u-1].y,M[u-1].x+Se):le(Lt.x,Lt.y,h+Se)}}}fe(),ge();function fe(){let he=s.length/3;if(f){let Te=0,Se=V*Te;for(let ke=0;ke<G;ke++){let Pe=$[ke];De(Pe[2]+Se,Pe[1]+Se,Pe[0]+Se)}Te=u+m*2,Se=V*Te;for(let ke=0;ke<G;ke++){let Pe=$[ke];De(Pe[0]+Se,Pe[1]+Se,Pe[2]+Se)}}else{for(let Te=0;Te<G;Te++){let Se=$[Te];De(Se[2],Se[1],Se[0])}for(let Te=0;Te<G;Te++){let Se=$[Te];De(Se[0]+V*u,Se[1]+V*u,Se[2]+V*u)}}n.addGroup(he,s.length/3-he,0)}function ge(){let he=s.length/3,Te=0;ee(U,Te),Te+=U.length;for(let Se=0,ke=P.length;Se<ke;Se++){let Pe=P[Se];ee(Pe,Te),Te+=Pe.length}n.addGroup(he,s.length/3-he,1)}function ee(he,Te){let Se=he.length;for(;--Se>=0;){let ke=Se,Pe=Se-1;Pe<0&&(Pe=he.length-1);for(let at=0,qe=u+m*2;at<qe;at++){let gt=V*at,Mt=V*(at+1),Lt=Te+ke+gt,H=Te+Pe+gt,mn=Te+Pe+Mt,mt=Te+ke+Mt;Ue(Lt,H,mn,mt)}}}function le(he,Te,Se){l.push(he),l.push(Te),l.push(Se)}function De(he,Te,Se){$e(he),$e(Te),$e(Se);let ke=s.length/3,Pe=_.generateTopUV(n,s,ke-3,ke-2,ke-1);Qe(Pe[0]),Qe(Pe[1]),Qe(Pe[2])}function Ue(he,Te,Se,ke){$e(he),$e(Te),$e(ke),$e(Te),$e(Se),$e(ke);let Pe=s.length/3,at=_.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);Qe(at[0]),Qe(at[1]),Qe(at[3]),Qe(at[1]),Qe(at[2]),Qe(at[3])}function $e(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function Qe(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gm[s.type]().fromJSON(s)),new i(n,e.options)}},Wb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(f,1-p),new se(v,1-x)]:[new se(a,1-l),new se(u,1-h),new se(d,1-p),new se(m,1-x)]}};function Xb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eu=class i extends af{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qo=class i extends Rt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,f=new se,d=new D,p=new D,v=new D,m=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,d.x=x*1,d.y=-m,d.z=x*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*s,y=Math.sin(M),S=Math.cos(M);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*S,o.push(h.x,h.y,h.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);let g=l[3*w+0]*y,b=l[3*w+1],E=l[3*w+0]*S;c.push(g,b,E)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let y=M+_*e.length,S=y,w=y+e.length,g=y+e.length+1,b=y+1;r.push(S,w,b),r.push(g,b,w)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ji=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let x=0;x<u;x++){let _=x*f-o;for(let M=0;M<c;M++){let y=M*h-r;p.push(y,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let M=_+c*x,y=_+c*(x+1),S=_+1+c*(x+1),w=_+1+c*x;d.push(M,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},tu=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new D,p=new se;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=h*Math.cos(x),d.y=h*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let x=0;x<n;x++){let _=x+m,M=_,y=_+n+1,S=_+n+2,w=_+1;a.push(M,y,w),a.push(y,S,w)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cl=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let _=[],M=x/n,y=o+M*a,S=e*Math.cos(y),w=Math.sqrt(e*e-S*S),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let E=b/t,T=s+E*r;h.x=-w*Math.cos(T),h.y=S,h.z=w*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+g,1-M),_.push(c++)}u.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let M=u[x][_+1],y=u[x][_],S=u[x+1][_],w=u[x+1][_+1];(x!==0||o>0)&&d.push(M,y,w),(x!==n-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ea=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new D,d=new D,p=new D;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let x=0;x<=s;x++){let _=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(x/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(x,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ua(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(m_(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(m_(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vi(i){let e={};for(let t=0;t<i.length;t++){let n=ua(i[t]);for(let s in n)e[s]=n[s]}return e}function m_(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $m(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Ii={clone:ua,merge:vi},Yb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yb,this.fragmentShader=Zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pi=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nu=class extends mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var pf=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mf=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function g_(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $b(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gf=class extends Ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vo:r=e,a=2*t-n;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vo:o=e,l=2*n-t;break;case Ic:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=x*o[u+S]+_*o[c+S]+M*o[l+S]+y*o[h+S];return r}},iu=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},xf=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_f=class extends Ks{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],x=d*f+p*2,_=h[x],M=h[x+1],y=e*f+p*2,S=u[y],w=u[y+1],g=Jb(n,t,_,S,s);r[p]=fy(g,v,M,w,m)}return r}};function fy(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jb(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=fy(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=jb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ec(e.settings)&&(n.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _f(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Xh:t=this.InterpolantFactoryMethodSmooth;break;case pm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Xh;case this.InterpolantFactoryMethodBezier:return pm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ec(this.settings)&&(x_(this.settings.inTangents,e),x_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ec(this.settings)&&(__(this.settings.inTangents,e),__(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&DM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function x_(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function __(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=qo;var Pr=class extends Gi{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Xo;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};su.prototype.ValueTypeName="color";var Ir=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};Ir.prototype.ValueTypeName="number";var yf=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rs=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Gi{constructor(e,t,n){super(e,t,n)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Xo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};$s.prototype.ValueTypeName="vector";var Nr=class{constructor(e="",t=-1,n=[],s=hd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ls(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(eS(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Gi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Kb(l);l=g_(l,1,u),c=g_(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ir(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Qb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ir;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return su;case"quaternion":return Rs;case"bool":case"boolean":return Pr;case"string":return Lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function eS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qb(i.type);if(i.times===void 0){let n=[],s=[];$b(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ec(i.settings)&&(t.settings={inTangents:io(i.settings.inTangents,Float32Array),outTangents:io(i.settings.outTangents,Float32Array)}),t}var Ys={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(y_(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!y_(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function y_(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vf=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dy=new vf,Cs=class{constructor(e){this.manager=e!==void 0?e:dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr={},vm=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends Cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ys.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Tr[e]!==void 0){Tr[e].push({onLoad:t,onProgress:n,onError:s});return}Tr[e]=[],Tr[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Tr[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(x){_();function _(){h.read().then(({done:M,value:y})=>{if(M)x.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,g=u.length;w<g;w++){let b=u[w];b.onProgress&&b.onProgress(S)}x.enqueue(y),_()}},M=>{x.error(M)})}}});return new Response(m)}else throw new vm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ys.add(`file:${e}`,c);let u=Tr[e];delete Tr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Tr[e];if(u===void 0)throw this.manager.itemError(e),c;delete Tr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xa=new WeakMap,Mf=class extends Cs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ys.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Xa.get(o);h===void 0&&(h=[],Xa.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=el("img");function l(){u(),t&&t(this);let h=Xa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Xa.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ys.remove(`image:${e}`);let f=Xa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Xa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ys.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ru=class extends Cs{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Qn,a=new ta(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):rt(u);return}r._applyTexData(o,c),t&&t(o,c)},n,s),o}createDataTexture(e){let t=new Qn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ki,e.wrapT=t.wrapT!==void 0?t.wrapT:ki,e.magFilter=t.magFilter!==void 0?t.magFilter:Wt,e.minFilter=t.minFilter!==void 0?t.minFilter:Wt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=gi),t.mipmapCount===1&&(e.minFilter=Wt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},na=class extends Cs{constructor(e){super(e)}load(e,t,n,s){let r=new Bn,o=new Mf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hl=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var um=new Ce,v_=new D,M_=new D,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;v_.setFromMatrixPosition(e.matrixWorld),t.position.copy(v_),M_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(M_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){um.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(um,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(um)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vh=new D,Gh=new bn,qs=new D,ou=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=ls,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vh,Gh,qs),qs.x===1&&qs.y===1&&qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,Gh,qs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vh,Gh,qs),qs.x===1&&qs.y===1&&qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,Gh,qs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},no=new D,b_=new se,S_=new se,Nn=class extends ou{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){no.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(no.x,no.y).multiplyScalar(-e/no.z),no.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(no.x,no.y).multiplyScalar(-e/no.z)}getViewSize(e,t){return this.getViewBounds(e,b_,S_),t.subVectors(S_,b_)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ac*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mm=class extends fl{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ia=class extends hl{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bm=class extends fl{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dr=class extends ou{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sm=class extends fl{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},au=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hm=new WeakMap,lu=class extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ys.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{hm.has(o)===!0?(s&&s(hm.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ys.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hm.set(l,c),Ys.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ys.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qa=-90,Ya=1,dl=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(qa,Ya,e,t);s.layers=this.layers,this.add(s);let r=new Nn(qa,Ya,e,t);r.layers=this.layers,this.add(r);let o=new Nn(qa,Ya,e,t);o.layers=this.layers,this.add(o);let a=new Nn(qa,Ya,e,t);a.layers=this.layers,this.add(a);let l=new Nn(qa,Ya,e,t);l.layers=this.layers,this.add(l);let c=new Nn(qa,Ya,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ls)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bf=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tS.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tS(){this._document.hidden===!1&&this.reset()}var Sf=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){bn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;bn.multiplyQuaternionsFlat(e,o,e,t,e,n),bn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},jm="\\[\\]\\.:\\/",nS=new RegExp("["+jm+"]","g"),Jm="[^"+jm+"]",iS="[^"+jm.replace("\\.","")+"]",sS=/((?:WC+[\/:])*)/.source.replace("WC",Jm),rS=/(WCOD+)?/.source.replace("WCOD",iS),oS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jm),aS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jm),lS=new RegExp("^"+sS+rS+oS+aS+"$"),cS=["material","materials","bones","map"],wm=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nS,"")}static parseTrackName(e){let t=lS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=wm;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wf=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ho,endingEnd:Ho};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=X_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Y_:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case hd:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===q_;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Su){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Vo,s.endingEnd=Vo):(e?s.endingStart=this.zeroSlopeAtStart?Vo:Ho:s.endingStart=Ic,t?s.endingEnd=this.zeroSlopeAtEnd?Vo:Ho:s.endingEnd=Ic)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},uS=new Float32Array(1),uo=class extends Ts{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;p=new Sf(tn.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new iu(new Float32Array(2),new Float32Array(2),1,uS),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Nr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=hd),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new wf(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Nr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Tm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var w_=new D,Wh=new D,Za=new D,Ka=new D,fm=new D,hS=new D,fS=new D,ei=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){w_.subVectors(e,this.start),Wh.subVectors(this.end,this.start);let n=Wh.dot(Wh);if(n===0)return 0;let r=Wh.dot(w_)/n;return t&&(r=lt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=hS,n=fS){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;Za.subVectors(c,a),Ka.subVectors(u,l),fm.subVectors(a,l);let h=Za.dot(Za),f=Ka.dot(Ka),d=Ka.dot(fm);if(h<=s&&f<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(h<=s)r=0,o=d/f,o=lt(o,0,1);else{let p=Za.dot(fm);if(f<=s)o=0,r=lt(-p/h,0,1);else{let v=Za.dot(Ka),m=h*f-v*v;m!==0?r=lt((v*d-p*f)/m,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=lt(-p/h,0,1)):o>1&&(o=1,r=lt((v-p)/h,0,1))}}return t.copy(a).addScaledVector(Za,r),n.copy(l).addScaledVector(Ka,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Qm(i,e,t,n){let s=dS(n);switch(t){case Om:return i*e;case If:return i*e/s.components*s.byteLength;case Lf:return i*e/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case Nf:return i*e*2/s.components*s.byteLength;case Bm:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Df:return i*e*4/s.components*s.byteLength;case xu:case _u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yu:case vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ff:case Bf:return Math.max(i,16)*Math.max(e,8)/4;case Uf:case Of:return Math.max(i,8)*Math.max(e,8)/2;case zf:case kf:case Vf:case Gf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hf:case Mu:case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $f:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ed:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case td:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case id:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rd:case od:case ad:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ld:case cd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bu:case ud:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dS(i){switch(i){case xi:case Nm:return{byteLength:1,components:1};case yl:case Dm:case fn:return{byteLength:2,components:1};case Cf:case Pf:return{byteLength:2,components:4};case Ps:case Rf:case _i:return{byteLength:4,components:1};case Um:case Fm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uy(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pS(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gS=`#ifdef USE_ALPHAHASH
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
#endif`,xS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_S=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MS=`#ifdef USE_AOMAP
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
#endif`,bS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SS=`#ifdef USE_BATCHING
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
#endif`,wS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ES=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RS=`#ifdef USE_IRIDESCENCE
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
#endif`,CS=`#ifdef USE_BUMPMAP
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
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,US=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,BS=`#define PI 3.141592653589793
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
} // validated`,zS=`vec3 transformedNormal = objectNormal;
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
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,WS="gl_FragColor = linearToOutputTexel( gl_FragColor );",XS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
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
#endif`,KS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$S=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ew=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tw=`#ifdef USE_GRADIENTMAP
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
}`,nw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ow=`#ifdef USE_ENVMAP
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
#endif`,aw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hw=`PhysicalMaterial material;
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
#endif`,fw=`uniform sampler2D dfgLUT;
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
}`,dw=`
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
#endif`,pw=`#if defined( RE_IndirectDiffuse )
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
#endif`,mw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ww=`#if defined( USE_POINTS_UV )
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
#endif`,Tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ew=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Aw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pw=`#ifdef USE_MORPHTARGETS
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
#endif`,Iw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ow=`#ifdef USE_NORMALMAP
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
#endif`,Bw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ww=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qw=`float getShadowMask() {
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
}`,eT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tT=`#ifdef USE_SKINNING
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
#endif`,nT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iT=`#ifdef USE_SKINNING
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
#endif`,sT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lT=`#ifdef USE_TRANSMISSION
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
#endif`,cT=`#ifdef USE_TRANSMISSION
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
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mT=`uniform sampler2D t2D;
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
}`,gT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xT=`uniform float backgroundBlurriness;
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
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vT=`#include <common>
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
}`,MT=`#if DEPTH_PACKING == 3200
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
}`,bT=`#define DISTANCE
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
}`,ST=`#define DISTANCE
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
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ET=`uniform float scale;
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
}`,AT=`uniform vec3 diffuse;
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
}`,RT=`#include <common>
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
}`,CT=`uniform vec3 diffuse;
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
}`,PT=`#define LAMBERT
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
}`,IT=`#define LAMBERT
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
}`,LT=`#define MATCAP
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
}`,NT=`#define MATCAP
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
}`,DT=`#define NORMAL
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
}`,UT=`#define NORMAL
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
}`,FT=`#define PHONG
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
}`,OT=`#define PHONG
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
}`,BT=`#define STANDARD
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
}`,zT=`#define STANDARD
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
}`,kT=`#define TOON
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
}`,HT=`#define TOON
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
}`,VT=`uniform float size;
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
}`,GT=`uniform vec3 diffuse;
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
}`,WT=`#include <common>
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
}`,XT=`uniform vec3 color;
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
}`,qT=`uniform float rotation;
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
}`,YT=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:mS,alphahash_pars_fragment:gS,alphamap_fragment:xS,alphamap_pars_fragment:_S,alphatest_fragment:yS,alphatest_pars_fragment:vS,aomap_fragment:MS,aomap_pars_fragment:bS,batching_pars_vertex:SS,batching_vertex:wS,begin_vertex:TS,beginnormal_vertex:ES,bsdfs:AS,iridescence_fragment:RS,bumpmap_pars_fragment:CS,clipping_planes_fragment:PS,clipping_planes_pars_fragment:IS,clipping_planes_pars_vertex:LS,clipping_planes_vertex:NS,color_fragment:DS,color_pars_fragment:US,color_pars_vertex:FS,color_vertex:OS,common:BS,defaultnormal_vertex:zS,displacementmap_pars_vertex:kS,displacementmap_vertex:HS,emissivemap_fragment:VS,emissivemap_pars_fragment:GS,colorspace_fragment:WS,colorspace_pars_fragment:XS,envmap_fragment:qS,envmap_common_pars_fragment:YS,envmap_pars_fragment:ZS,envmap_pars_vertex:KS,envmap_physical_pars_fragment:ow,envmap_vertex:$S,fog_vertex:jS,fog_pars_vertex:JS,fog_fragment:QS,fog_pars_fragment:ew,gradientmap_pars_fragment:tw,lightmap_pars_fragment:nw,lights_lambert_fragment:iw,lights_lambert_pars_fragment:sw,lights_pars_begin:rw,lights_toon_fragment:aw,lights_toon_pars_fragment:lw,lights_phong_fragment:cw,lights_phong_pars_fragment:uw,lights_physical_fragment:hw,lights_physical_pars_fragment:fw,lights_fragment_begin:dw,lights_fragment_maps:pw,lights_fragment_end:mw,lightprobes_pars_fragment:gw,logdepthbuf_fragment:xw,logdepthbuf_pars_fragment:_w,logdepthbuf_pars_vertex:yw,logdepthbuf_vertex:vw,map_fragment:Mw,map_pars_fragment:bw,map_particle_fragment:Sw,map_particle_pars_fragment:ww,metalnessmap_fragment:Tw,metalnessmap_pars_fragment:Ew,morphinstance_vertex:Aw,morphcolor_vertex:Rw,morphnormal_vertex:Cw,morphtarget_pars_vertex:Pw,morphtarget_vertex:Iw,normal_fragment_begin:Lw,normal_fragment_maps:Nw,normal_pars_fragment:Dw,normal_pars_vertex:Uw,normal_vertex:Fw,normalmap_pars_fragment:Ow,clearcoat_normal_fragment_begin:Bw,clearcoat_normal_fragment_maps:zw,clearcoat_pars_fragment:kw,iridescence_pars_fragment:Hw,opaque_fragment:Vw,packing:Gw,premultiplied_alpha_fragment:Ww,project_vertex:Xw,dithering_fragment:qw,dithering_pars_fragment:Yw,roughnessmap_fragment:Zw,roughnessmap_pars_fragment:Kw,shadowmap_pars_fragment:$w,shadowmap_pars_vertex:jw,shadowmap_vertex:Jw,shadowmask_pars_fragment:Qw,skinbase_vertex:eT,skinning_pars_vertex:tT,skinning_vertex:nT,skinnormal_vertex:iT,specularmap_fragment:sT,specularmap_pars_fragment:rT,tonemapping_fragment:oT,tonemapping_pars_fragment:aT,transmission_fragment:lT,transmission_pars_fragment:cT,uv_pars_fragment:uT,uv_pars_vertex:hT,uv_vertex:fT,worldpos_vertex:dT,background_vert:pT,background_frag:mT,backgroundCube_vert:gT,backgroundCube_frag:xT,cube_vert:_T,cube_frag:yT,depth_vert:vT,depth_frag:MT,distance_vert:bT,distance_frag:ST,equirect_vert:wT,equirect_frag:TT,linedashed_vert:ET,linedashed_frag:AT,meshbasic_vert:RT,meshbasic_frag:CT,meshlambert_vert:PT,meshlambert_frag:IT,meshmatcap_vert:LT,meshmatcap_frag:NT,meshnormal_vert:DT,meshnormal_frag:UT,meshphong_vert:FT,meshphong_frag:OT,meshphysical_vert:BT,meshphysical_frag:zT,meshtoon_vert:kT,meshtoon_frag:HT,points_vert:VT,points_frag:GT,shadow_vert:WT,shadow_frag:XT,sprite_vert:qT,sprite_frag:YT},Be={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},er={basic:{uniforms:vi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:vi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:vi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:vi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:vi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:vi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:vi([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:vi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:vi([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:vi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:vi([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:vi([Be.common,Be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:vi([Be.lights,Be.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};er.physical={uniforms:vi([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var pd={r:0,b:0,g:0},ZT=new Ce,Fy=new ct;Fy.set(-1,0,0,0,1,0,0,0,1);function KT(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(_){let M=!1,y=d(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new dt(new kn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ua(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZT.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fy),c.material.toneMapped=_t.getTransfer(y.colorSpace)!==kt,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Ji(2,2),new hn({name:"BackgroundMaterial",uniforms:ua(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(pd,$m(i)),t.buffers.color.setClear(pd.r,pd.g,pd.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:v,dispose:x}}function $T(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,R,F,I,U){let B=!1,V=h(P,I,F,R);r!==V&&(r=V,c(r.object)),B=d(P,I,F,U),B&&p(P,I,F,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(P,R,F,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,R,F,I){let U=I.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let V=P.isInstancedMesh===!0?P.id:0,te=B[V];te===void 0&&(te={},B[V]=te);let W=te[F.id];W===void 0&&(W={},te[F.id]=W);let Z=W[U];return Z===void 0&&(Z=f(l()),W[U]=Z),Z}function f(P){let R=[],F=[],I=[];for(let U=0;U<t;U++)R[U]=0,F[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:I,object:P,attributes:{},index:null}}function d(P,R,F,I){let U=r.attributes,B=R.attributes,V=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let Q=U[W],pe=B[W];if(pe===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function p(P,R,F,I){let U={},B=R.attributes,V=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let Q=B[W];Q===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),U[W]=pe,V++}r.attributes=U,r.attributesNum=V,r.index=I}function v(){let P=r.newAttributes;for(let R=0,F=P.length;R<F;R++)P[R]=0}function m(P){x(P,0)}function x(P,R){let F=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;F[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),U[P]!==R&&(i.vertexAttribDivisor(P,R),U[P]=R)}function _(){let P=r.newAttributes,R=r.enabledAttributes;for(let F=0,I=R.length;F<I;F++)R[F]!==P[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function M(P,R,F,I,U,B,V){V===!0?i.vertexAttribIPointer(P,R,F,U,B):i.vertexAttribPointer(P,R,F,I,U,B)}function y(P,R,F,I){v();let U=I.attributes,B=F.getAttributes(),V=R.defaultAttributeValues;for(let te in B){let W=B[te];if(W.location>=0){let Z=U[te];if(Z===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let Q=Z.normalized,pe=Z.itemSize,$=e.get(Z);if($===void 0)continue;let G=$.buffer,re=$.type,fe=$.bytesPerElement,ge=re===i.INT||re===i.UNSIGNED_INT||Z.gpuType===Rf;if(Z.isInterleavedBufferAttribute){let ee=Z.data,le=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,De=Z.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ue=0;Ue<W.locationSize;Ue++)x(W.location+Ue,ee.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)m(W.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ue=0;Ue<W.locationSize;Ue++)M(W.location+Ue,pe/W.locationSize,re,Q,le*fe,(De+pe/W.locationSize*Ue)*fe,ge)}else{if(Z.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)x(W.location+ee,Z.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ee=0;ee<W.locationSize;ee++)M(W.location+ee,pe/W.locationSize,re,Q,pe*fe,pe/W.locationSize*ee*fe,ge)}}else if(V!==void 0){let Q=V[te];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(W.location,Q);break;case 3:i.vertexAttrib3fv(W.location,Q);break;case 4:i.vertexAttrib4fv(W.location,Q);break;default:i.vertexAttrib1fv(W.location,Q)}}}}_()}function S(){E();for(let P in n){let R=n[P];for(let F in R){let I=R[F];for(let U in I){let B=I[U];for(let V in B)u(B[V].object),delete B[V];delete I[U]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let F in R){let I=R[F];for(let U in I){let B=I[U];for(let V in B)u(B[V].object),delete B[V];delete I[U]}}delete n[P.id]}function g(P){for(let R in n){let F=n[R];for(let I in F){let U=F[I];if(U[P.id]===void 0)continue;let B=U[P.id];for(let V in B)u(B[V].object),delete B[V];delete U[P.id]}}}function b(P){for(let R in n){let F=n[R],I=P.isInstancedMesh===!0?P.id:0,U=F[I];if(U!==void 0){for(let B in U){let V=U[B];for(let te in V)u(V[te].object),delete V[te];delete U[B]}delete F[I],Object.keys(F).length===0&&delete n[R]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function jT(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function JT(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==yi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==xi&&g!==_i&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function QT(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ri,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,y=x.clippingState||null;l.value=y,y=u(p,f,M,d);for(let S=0;S!==M;++S)y[S]=t[S];x.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ru=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Yn});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Wt),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},py=256,eE=3,tE=20,Oy=256,By=16,nE=3,iE=new D,sE=new Fe,bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dl(1,10,null),this._boxMesh=new dt(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=iE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(sE));let m=new dl(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(py,qm(e))}_fromTexture(e,t){e.mapping===la||e.mapping===gl?this._setSize(e.image.length===0?py:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=my(e,!1,!1),n=Math.log2(e)-eE;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=my(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===la||e.mapping===gl?(this._cubemapMaterial===null&&(this._cubemapMaterial=xy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rE(),this._integrationMaterial=oE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/By);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-nE)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Oy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function my(i,e,t){return new Ru(i,{minFilter:gi,generateMipmaps:e,type:fn,colorSpace:On,depthBuffer:t})}function Cu(i,e,t){return new hn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Hn,blending:Yn,depthTest:!1,depthWrite:!1})}function rE(){return Cu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oy}u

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
	`)}function oE(){return Cu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:By}},`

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
	`)}function aE(){return Cu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tE}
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
	`)}function gy(){return Cu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xy(){return Cu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lE(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xl||d===Ef)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ru(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xl||d===Ef,v=d===la||d===gl;if(p||v){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new bl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new bl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===xl?f.mapping=la:d===Ef&&(f.mapping=gl),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function cE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wo("WebGLRenderer: "+n+" extension not supported."),s}}}function uE(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Bc:Oc,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let g=v.array;x=v.version;for(let b=0,E=0;b<_;b+=3){let T=g[b+0],P=g[b+1],R=g[b+2];S[E++]=T,S[E++]=P,S[E++]=P,S[E++]=R,S[E++]=R,S[E++]=T}}else{x=m.version;for(let g=0,b=0;g<_;g+=3){let E=g+0,T=g+1,P=g+2;S[b++]=E,S[b++]=T,S[b++]=T,S[b++]=P,S[b++]=P,S[b++]=E}}y.version=x;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function hE(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function fE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dE(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*h),g=new Dc(w,y,S,h);g.type=_i,g.needsUpdate=!0;let b=M*4;for(let T=0;T<h;T++){let P=m[T],R=x[T],F=_[T],I=y*S*4*T;for(let U=0;U<P.count;U++){let B=U*b;d===!0&&(s.fromBufferAttribute(P,U),w[I+B+0]=s.x,w[I+B+1]=s.y,w[I+B+2]=s.z,w[I+B+3]=0),p===!0&&(s.fromBufferAttribute(R,U),w[I+B+4]=s.x,w[I+B+5]=s.y,w[I+B+6]=s.z,w[I+B+7]=0),v===!0&&(s.fromBufferAttribute(F,U),w[I+B+8]=s.x,w[I+B+9]=s.y,w[I+B+10]=s.z,w[I+B+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new se(y,S)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function pE(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var mE={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[aa]:"CUSTOM_TONE_MAPPING"};function gE(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Rt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(u,h),d=new Dr(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,_=null,M=[],y=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let g=0;g<M.length;g++){let b=M[g];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,g=o.height;M.length>0&&a===null&&(a=new xn(w,g,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(w,g,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Es(w,g),r===!0&&(c.format=Is,c.type=Fr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let T=M[E];T.setSize&&T.setSize(w,g),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===Js&&M.length===0)return!1;if(_=w,w!==null){let g=w.width,b=w.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return y===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Js,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=x,m=!0;let g=o,b=a;for(let E=0;E<M.length;E++){let T=M[E];T.enabled!==!1&&(T.render(S,b,g,w),T.needsSwap!==!1&&(g=b,b=b===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},_t.getTransfer(p)===kt&&(h.defines.SRGB_TRANSFER="");let E=mE[v];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var zy=new Bn,ky=new Es(1,1),Hy=new Wc(1),Vy=new Dc,Gy=new nf,Wy=new Vc,_y=[],yy=[],vy=new Float32Array(16),My=new Float32Array(9),by=new Float32Array(4);function Sl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_y[s];if(r===void 0&&(r=new Float32Array(s),_y[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _d(i,e){let t=yy[e];t===void 0&&(t=new Int32Array(e),yy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _E(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2fv(this.addr,e),Gn(t,e)}}function yE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;i.uniform3fv(this.addr,e),Gn(t,e)}}function vE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4fv(this.addr,e),Gn(t,e)}}function ME(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,n))return;by.set(n),i.uniformMatrix2fv(this.addr,!1,by),Gn(t,n)}}function bE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,n))return;My.set(n),i.uniformMatrix3fv(this.addr,!1,My),Gn(t,n)}}function SE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(Vn(t,n))return;vy.set(n),i.uniformMatrix4fv(this.addr,!1,vy),Gn(t,n)}}function wE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function TE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2iv(this.addr,e),Gn(t,e)}}function EE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3iv(this.addr,e),Gn(t,e)}}function AE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4iv(this.addr,e),Gn(t,e)}}function RE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function CE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2uiv(this.addr,e),Gn(t,e)}}function PE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3uiv(this.addr,e),Gn(t,e)}}function IE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4uiv(this.addr,e),Gn(t,e)}}function yd(i){return i.version===0&&(i.compareFunction=Vm,i.needsUpdate=!0),i}function LE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yd(ky):r=zy,t.setTexture2D(e||r,s)}function NE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gy,s)}function DE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yd(Hy):r=Wy,t.setTextureCube(e||r,s)}function UE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vy,s)}function FE(i){switch(i){case 5126:return xE;case 35664:return _E;case 35665:return yE;case 35666:return vE;case 35674:return ME;case 35675:return bE;case 35676:return SE;case 5124:case 35670:return wE;case 35667:case 35671:return TE;case 35668:case 35672:return EE;case 35669:case 35673:return AE;case 5125:return RE;case 36294:return CE;case 36295:return PE;case 36296:return IE;case 35678:case 36198:case 36298:case 36306:case 35682:return LE;case 35679:case 36299:case 36307:return NE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return UE}}function OE(i,e){i.uniform1fv(this.addr,e)}function BE(i,e){let t=Sl(e,this.size,2);i.uniform2fv(this.addr,t)}function zE(i,e){let t=Sl(e,this.size,3);i.uniform3fv(this.addr,t)}function kE(i,e){let t=Sl(e,this.size,4);i.uniform4fv(this.addr,t)}function HE(i,e){let t=Sl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function VE(i,e){let t=Sl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function GE(i,e){let t=Sl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function WE(i,e){i.uniform1iv(this.addr,e)}function XE(i,e){i.uniform2iv(this.addr,e)}function qE(i,e){i.uniform3iv(this.addr,e)}function YE(i,e){i.uniform4iv(this.addr,e)}function ZE(i,e){i.uniform1uiv(this.addr,e)}function KE(i,e){i.uniform2uiv(this.addr,e)}function $E(i,e){i.uniform3uiv(this.addr,e)}function jE(i,e){i.uniform4uiv(this.addr,e)}function JE(i,e,t){let n=this.cache,s=e.length,r=_d(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yd(ky):o=zy;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function QE(i,e,t){let n=this.cache,s=e.length,r=_d(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gy,r[o])}function eA(i,e,t){let n=this.cache,s=e.length,r=_d(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yd(Hy):o=Wy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function tA(i,e,t){let n=this.cache,s=e.length,r=_d(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vy,r[o])}function nA(i){switch(i){case 5126:return OE;case 35664:return BE;case 35665:return zE;case 35666:return kE;case 35674:return HE;case 35675:return VE;case 35676:return GE;case 5124:case 35670:return WE;case 35667:case 35671:return XE;case 35668:case 35672:return qE;case 35669:case 35673:return YE;case 5125:return ZE;case 36294:return KE;case 36295:return $E;case 36296:return jE;case 35678:case 36198:case 36298:case 36306:case 35682:return JE;case 35679:case 36299:case 36307:return QE;case 35680:case 36300:case 36308:case 36293:return eA;case 36289:case 36303:case 36311:case 36292:return tA}}var ng=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=FE(t.type)}},ig=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nA(t.type)}},sg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eg=/(\w+)(\])?(\[|\.)?/g;function Sy(i,e){i.seq.push(e),i.map[e.id]=e}function iA(i,e,t){let n=i.name,s=n.length;for(eg.lastIndex=0;;){let r=eg.exec(n),o=eg.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sy(t,c===void 0?new ng(a,i,e):new ig(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new sg(a),Sy(t,h)),t=h}}}var Ml=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);iA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wy(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sA=37297,rA=0;function oA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ty=new ct;function aA(i){_t._getMatrix(Ty,_t.workingColorSpace,i);let e=`mat3( ${Ty.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Lc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ey(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+oA(i.getShaderSource(e),a)}else return r}function lA(i,e){let t=aA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cA={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[oa]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[aa]:"Custom"};function uA(i,e){let t=cA[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var md=new D;function hA(){_t.getLuminanceCoefficients(md);let i=md.x.toFixed(4),e=md.y.toFixed(4),t=md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Au).join(`
`)}function dA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Au(i){return i!==""}function Ay(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ry(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mA=/^[ \t]*#include +<([\w\d./]+)>/gm;function rg(i){return i.replace(mA,gA)}function gA(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rg(t)}var xA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cy(i){return i.replace(xA,_A)}function _A(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Py(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var yA={[sa]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function vA(i){return yA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MA={[gl]:"ENVMAP_MODE_REFRACTION"};function bA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SA={[Im]:"ENVMAP_BLENDING_MULTIPLY",[V_]:"ENVMAP_BLENDING_MIX",[G_]:"ENVMAP_BLENDING_ADD"};function wA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":SA[i.combine]||"ENVMAP_BLENDING_NONE"}function TA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bA(t),h=wA(t),f=fA(t),d=dA(r),p=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Au).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Au).join(`
`),m.length>0&&(m+=`
`)):(v=[Py(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Au).join(`
`),m=[Py(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Js?"#define TONE_MAPPING":"",t.toneMapping!==Js?pt.tonemapping_pars_fragment:"",t.toneMapping!==Js?uA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,lA("linearToOutputTexel",t.outputColorSpace),hA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Au).join(`
`)),o=rg(o),o=Ay(o,t),o=Ry(o,t),a=rg(a),a=Ay(a,t),a=Ry(a,t),o=Cy(o),a=Cy(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+v+o,M=x+m+a,y=wy(s,s.VERTEX_SHADER,_),S=wy(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(S)||"",I=P.trim(),U=R.trim(),B=F.trim(),V=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let W=Ey(s,y,"vertex"),Z=Ey(s,S,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+W+`
`+Z)}else I!==""?Ke("WebGLProgram: Program Info Log:",I):(U===""||B==="")&&(te=!1);te&&(T.diagnostics={runnable:V,programLog:I,vertexShader:{log:U,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(y),s.deleteShader(S),g=new Ml(s,p),b=pA(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,sA)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var EA=0,og=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ag(e),t.set(e,n)),n}},ag=class{constructor(e){this.id=EA++,this.code=e,this.usedTimes=0}};function AA(i){return i===ho||i===Mu||i===bu}function RA(i,e,t,n,s,r){let o=new Uc,a=new og,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,E,T,P,R){let F=T.fog,I=P.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||U,B),te=f[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=Z!==void 0?Z.length:0,pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let $,G,re,fe;if(te){let Oe=er[te];$=Oe.vertexShader,G=Oe.fragmentShader}else{$=g.vertexShader,G=g.fragmentShader;let Oe=a.getVertexShaderStage(g),Kt=a.getFragmentShaderStage(g);a.update(g,Oe,Kt),re=Oe.id,fe=Kt.id}let ge=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),le=P.isInstancedMesh===!0,De=P.isBatchedMesh===!0,Ue=!!g.map,$e=!!g.matcap,Qe=!!V,he=Qe&&V.isPMREMTexture===!0,Te=!!g.aoMap,Se=!!g.lightMap,ke=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,at=!!g.displacementMap,qe=!!g.emissiveMap,gt=!!g.metalnessMap,Mt=!!g.roughnessMap,Lt=g.anisotropy>0,H=g.clearcoat>0,mn=g.diffuseRoughness>0,mt=g.dispersion>0,Vt=g.retroreflectivity>0,Ee=g.iridescence>0,en=g.sheen>0,je=g.transmission>0,nt=Lt&&!!g.anisotropyMap,O=H&&!!g.clearcoatMap,C=H&&!!g.clearcoatNormalMap,X=H&&!!g.clearcoatRoughnessMap,ye=mn&&!!g.diffuseRoughnessMap,ue=Ee&&!!g.iridescenceMap,Me=Ee&&!!g.iridescenceThicknessMap,Ae=en&&!!g.sheenColorMap,ne=en&&!!g.sheenRoughnessMap,oe=!!g.specularMap,be=!!g.specularColorMap,z=!!g.specularIntensityMap,ae=je&&!!g.transmissionMap,ie=je&&!!g.thicknessMap,Ie=!!g.gradientMap,we=!!g.alphaMap,Re=g.alphaTest>0,Je=!!g.alphaHash,bt=!!g.extensions,ve=Js;g.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(ve=i.toneMapping);let et=he?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,xt={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:G,defines:g.defines,customVertexShaderID:re,customFragmentShaderID:fe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:De,batchingColor:De&&P._colorsTexture!==null,instancing:le,instancingColor:le&&P.instanceColor!==null,instancingMorph:le&&P.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:$e,envMap:Qe,envMapMode:Qe&&V.mapping,envMapPMREM:he,envMapMaxLod:he?et.length-1:null,envMapSize:he?et[0].width:null,aoMap:Te,lightMap:Se,bumpMap:ke,normalMap:Pe,displacementMap:at,emissiveMap:qe,normalMapObjectSpace:Pe&&g.normalMapType===K_,normalMapTangentSpace:Pe&&g.normalMapType===Tu,packedNormalMap:Pe&&g.normalMapType===Tu&&AA(g.normalMap.format),metalnessMap:gt,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:nt,clearcoat:H,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:mn,diffuseRoughnessMap:ye,dispersion:mt,retroreflection:Vt,iridescence:Ee,iridescenceMap:ue,iridescenceThicknessMap:Me,sheen:en,sheenColorMap:Ae,sheenRoughnessMap:ne,specularMap:oe,specularColorMap:be,specularIntensityMap:z,transmission:je,transmissionMap:ae,thicknessMap:ie,gradientMap:Ie,opaque:g.transparent===!1&&g.blending===ml&&g.alphaToCoverage===!1,alphaMap:we,alphaTest:Re,alphaHash:Je,combine:g.combine,mapUv:Ue&&d(g.map.channel),aoMapUv:Te&&d(g.aoMap.channel),lightMapUv:Se&&d(g.lightMap.channel),bumpMapUv:ke&&d(g.bumpMap.channel),normalMapUv:Pe&&d(g.normalMap.channel),displacementMapUv:at&&d(g.displacementMap.channel),emissiveMapUv:qe&&d(g.emissiveMap.channel),metalnessMapUv:gt&&d(g.metalnessMap.channel),roughnessMapUv:Mt&&d(g.roughnessMap.channel),anisotropyMapUv:nt&&d(g.anisotropyMap.channel),clearcoatMapUv:O&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(g.sheenRoughnessMap.channel),specularMapUv:oe&&d(g.specularMap.channel),specularColorMapUv:be&&d(g.specularColorMap.channel),specularIntensityMapUv:z&&d(g.specularIntensityMap.channel),transmissionMapUv:ae&&d(g.transmissionMap.channel),thicknessMapUv:ie&&d(g.thicknessMap.channel),alphaMapUv:we&&d(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pe||Lt),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ue||we),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&_t.getTransfer(g.map.colorSpace)===kt,decodeVideoTextureEmissive:qe&&g.emissiveMap.isVideoTexture===!0&&_t.getTransfer(g.emissiveMap.colorSpace)===kt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Cn,flipSided:g.side===Hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:bt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&g.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)b.push(E),b.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(m(b,g),x(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let b=f[g.type],E;if(b){let T=er[b];E=Ii.clone(T.uniforms)}else E=g.uniforms;return E}function M(g,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new TA(i,b,g,s),c.push(E),u.set(b,E)),E}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function CA(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function PA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Iy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ly(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,x){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=x),e++,_}function l(f,d,p,v,m,x,_){_.reversedDepth===!0&&(m=-m);let M=a(f,d,p,v,m,x);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,v,m,x){let _=a(f,d,p,v,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||PA),n.length>1&&n.sort(d||Iy),s.length>1&&s.sort(d||Iy)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function IA(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ly,i.set(n,[o])):s>=r.length?(o=new Ly,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function LA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Fe};break;case"SpotLight":t={position:new D,direction:new D,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function NA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var DA=0;function UA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function FA(i){let e=new LA,t=NA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ce,o=new Ce;function a(c){let u=0,h=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,p=0,v=0,m=0,x=0,_=0,M=0,y=0,S=0,w=0,g=0,b=0,E=0,T=0;c.sort(UA);for(let R=0,F=c.length;R<F;R++){let I=c[R],U=I.color,B=I.intensity,V=I.distance,te=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ho?te=I.shadow.map.texture:te=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*B,h+=U.g*B,f+=U.b*B;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],B);T++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=te;let pe=Z.getViewportCount();for(let $=0;$<pe;$++)n.sunShadowMatrix[v+$]=Z.getMatrix($),n.sunShadowCascade[v+$]=Z._cascadeData[$];v+=pe,p++}n.sun[d]=W,d++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let Z=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=Z.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=te,g++}_++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(U).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=W,M++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Z=I.shadow,Q=t.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=I.shadow.matrix,w++}n.point[x]=W,x++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[y]=W,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==g||P.numSpotMaps!==b||P.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.sunLength=d,P.directionalLength=m,P.pointLength=x,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=g,P.numSpotMaps=b,P.numLightProbes=T,n.version=DA++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,x=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),h++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Ny(i){let e=new FA(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function OA(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ny(i),e.set(s,[a])):r>=o.length?(a=new Ny(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var BA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zA=`uniform sampler2D shadow_pass;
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
}`,kA=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],HA=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Dy=new Ce,Eu=new D,tg=new D;function VA(i,e,t){let n=new oo,s=new se,r=new se,o=new $t,a=new pf,l=new mf,c={},u=t.maxTextureSize,h={[Qi]:Hn,[Hn]:Qi,[Cn]:Cn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:BA,fragmentShader:zA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let x=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===A_&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Yn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=x!==this.type;F&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let B=w[I],V=B.shadow;if(V===void 0){Ke("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();s.multiply(te),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===pl){if(B.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new xn(s.x,s.y,{format:ho,type:fn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new Es(s.x,s.y,_i),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=Rr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gn,V.map.depthTexture.magFilter=gn}else B.isPointLight?(V.map=new Ru(s.x),V.map.depthTexture=new Wc(s.x,Ps)):(V.map=new xn(s.x,s.y),V.map.depthTexture=new Es(s.x,s.y,Ps)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=Rr,this.type===sa?(V.map.depthTexture.compareFunction=W?Hm:km,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gn,V.map.depthTexture.magFilter=gn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();B.isPointLight!==!0&&V.updateMatrices(B,b);let Q=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let pe=0;pe<Z;pe++){let $=V.getCamera(pe);if(B.isPointLight){let G=V.camera,re=V.matrix,fe=B.distance||G.far;fe!==G.far&&(G.far=fe,G.updateProjectionMatrix()),Eu.setFromMatrixPosition(B.matrixWorld),G.position.copy(Eu),tg.copy(G.position),tg.add(kA[pe]),G.up.copy(HA[pe]),G.lookAt(tg),G.updateMatrixWorld(),re.makeTranslation(-Eu.x,-Eu.y,-Eu.z),Dy.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Dy,G.coordinateSystem,G.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(V.map),i.clear());let G=V.getViewport(pe);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),R.viewport(o)}n=V.getFrustum(pe),y(g,b,$,B,Q,this.type)}V.isPointLightShadow!==!0&&this.type===pl&&_(V,b),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,P)};function _(w,g){let b=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(s.x,s.y,{format:ho,type:fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,b,d,v,null)}function M(w,g,b,E){let T=null,P=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=T.uuid,F=g.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let U=I[F];U===void 0&&(U=T.clone(),I[F]=U,g.addEventListener("dispose",S)),T=U}if(T.visible=g.visible,T.wireframe=g.wireframe,E===pl?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=b}return T}function y(w,g,b,E,T,P){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===pl)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),U=w.material;if(Array.isArray(U)){let B=I.groups;for(let V=0,te=B.length;V<te;V++){let W=B[V],Z=U[W.materialIndex];if(Z&&Z.visible){let Q=M(w,Z,E,P);w.onBeforeShadow(i,w,g,b,I,Q,W),i.renderBufferDirect(b,null,I,Q,w,W),w.onAfterShadow(i,w,g,b,I,Q,W)}}}else if(U.visible){let B=M(w,U,E,P);w.onBeforeShadow(i,w,g,b,I,B,null),i.renderBufferDirect(b,null,I,B,w,null),w.onAfterShadow(i,w,g,b,I,B,null)}}let F=w.children;for(let I=0,U=F.length;I<U;I++)y(F[I],g,b,E,T,P)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let E=c[b],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function GA(i,e){function t(){let z=!1,ae=new $t,ie=null,Ie=new $t(0,0,0,0);return{setMask:function(we){ie!==we&&!z&&(i.colorMask(we,we,we,we),ie=we)},setLocked:function(we){z=we},setClear:function(we,Re,Je,bt,ve){ve===!0&&(we*=bt,Re*=bt,Je*=bt),ae.set(we,Re,Je,bt),Ie.equals(ae)===!1&&(i.clearColor(we,Re,Je,bt),Ie.copy(ae))},reset:function(){z=!1,ie=null,Ie.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,ie=null,Ie=null,we=null;return{setReversed:function(Re){if(ae!==Re){let Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ae=Re;let bt=we;we=null,this.setClear(bt)}},getReversed:function(){return ae},setTest:function(Re){Re?ee(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Re){ie!==Re&&!z&&(i.depthMask(Re),ie=Re)},setFunc:function(Re){if(ae&&(Re=ry[Re]),Ie!==Re){switch(Re){case Yh:i.depthFunc(i.NEVER);break;case Zh:i.depthFunc(i.ALWAYS);break;case Kh:i.depthFunc(i.LESS);break;case ja:i.depthFunc(i.LEQUAL);break;case $h:i.depthFunc(i.EQUAL);break;case jh:i.depthFunc(i.GEQUAL);break;case Jh:i.depthFunc(i.GREATER);break;case Qh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Re}},setLocked:function(Re){z=Re},setClear:function(Re){we!==Re&&(we=Re,ae&&(Re=1-Re),i.clearDepth(Re))},reset:function(){z=!1,ie=null,Ie=null,we=null,ae=!1}}}function s(){let z=!1,ae=null,ie=null,Ie=null,we=null,Re=null,Je=null,bt=null,ve=null;return{setTest:function(et){z||(et?ee(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(et){ae!==et&&!z&&(i.stencilMask(et),ae=et)},setFunc:function(et,xt,Oe){(ie!==et||Ie!==xt||we!==Oe)&&(i.stencilFunc(et,xt,Oe),ie=et,Ie=xt,we=Oe)},setOp:function(et,xt,Oe){(Re!==et||Je!==xt||bt!==Oe)&&(i.stencilOp(et,xt,Oe),Re=et,Je=xt,bt=Oe)},setLocked:function(et){z=et},setClear:function(et){ve!==et&&(i.clearStencil(et),ve=et)},reset:function(){z=!1,ae=null,ie=null,Ie=null,we=null,Re=null,Je=null,bt=null,ve=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,x=null,_=null,M=null,y=null,S=null,w=null,g=null,b=new Fe(0,0,0),E=0,T=!1,P=null,R=null,F=null,I=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=te>=2);let Z=null,Q={},pe=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),G=new $t().fromArray(pe),re=new $t().fromArray($);function fe(z,ae,ie,Ie){let we=new Uint8Array(4),Re=i.createTexture();i.bindTexture(z,Re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ie;Je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(ae+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Re}let ge={};ge[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(ja),ke(!1),Pe(Em),ee(i.CULL_FACE),Te(Yn);function ee(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function le(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function De(z,ae){return f[z]!==ae?(i.bindFramebuffer(z,ae),f[z]=ae,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ue(z,ae){let ie=p,Ie=!1;if(z){ie=d.get(ae),ie===void 0&&(ie=[],d.set(ae,ie));let we=z.textures;if(ie.length!==we.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=we.length;Re<Je;Re++)ie[Re]=i.COLOR_ATTACHMENT0+Re;ie.length=we.length,Ie=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ie)}function $e(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Qe={[hs]:i.FUNC_ADD,[R_]:i.FUNC_SUBTRACT,[C_]:i.FUNC_REVERSE_SUBTRACT};Qe[P_]=i.MIN,Qe[I_]=i.MAX;let he={[ra]:i.ZERO,[L_]:i.ONE,[N_]:i.SRC_COLOR,[Cm]:i.SRC_ALPHA,[O_]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[uu]:i.DST_ALPHA,[D_]:i.ONE_MINUS_SRC_COLOR,[Pm]:i.ONE_MINUS_SRC_ALPHA,[F_]:i.ONE_MINUS_DST_COLOR,[U_]:i.ONE_MINUS_DST_ALPHA,[B_]:i.CONSTANT_COLOR,[z_]:i.ONE_MINUS_CONSTANT_COLOR,[k_]:i.CONSTANT_ALPHA,[H_]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(z,ae,ie,Ie,we,Re,Je,bt,ve,et){if(z===Yn){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(ee(i.BLEND),m=!0),z!==Tf){if(z!==x||et!==T){if((_!==hs||S!==hs)&&(i.blendEquation(i.FUNC_ADD),_=hs,S=hs),et)switch(z){case ml:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case Am:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rm:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",z);break}else switch(z){case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Am:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rm:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",z);break}M=null,y=null,w=null,g=null,b.set(0,0,0),E=0,x=z,T=et}return}we=we||ae,Re=Re||ie,Je=Je||Ie,(ae!==_||we!==S)&&(i.blendEquationSeparate(Qe[ae],Qe[we]),_=ae,S=we),(ie!==M||Ie!==y||Re!==w||Je!==g)&&(i.blendFuncSeparate(he[ie],he[Ie],he[Re],he[Je]),M=ie,y=Ie,w=Re,g=Je),(bt.equals(b)===!1||ve!==E)&&(i.blendColor(bt.r,bt.g,bt.b,ve),b.copy(bt),E=ve),x=z,T=!1}function Se(z,ae){z.side===Cn?le(i.CULL_FACE):ee(i.CULL_FACE);let ie=z.side===Hn;ae&&(ie=!ie),ke(ie),z.blending===ml&&z.transparent===!1?Te(Yn):Te(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ie=z.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function Pe(z){z!==T_?(ee(i.CULL_FACE),z!==R&&(z===Em?i.cullFace(i.BACK):z===E_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),R=z}function at(z){z!==F&&(V&&i.lineWidth(z),F=z)}function qe(z,ae,ie){z?(ee(i.POLYGON_OFFSET_FILL),(I!==ae||U!==ie)&&(I=ae,U=ie,o.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):le(i.POLYGON_OFFSET_FILL)}function gt(z){z?ee(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=i.TEXTURE0+B-1),Z!==z&&(i.activeTexture(z),Z=z)}function Lt(z,ae,ie){ie===void 0&&(Z===null?ie=i.TEXTURE0+B-1:ie=Z);let Ie=Q[ie];Ie===void 0&&(Ie={type:void 0,texture:void 0},Q[ie]=Ie),(Ie.type!==z||Ie.texture!==ae)&&(Z!==ie&&(i.activeTexture(ie),Z=ie),i.bindTexture(z,ae||ge[z]),Ie.type=z,Ie.texture=ae)}function H(){let z=Q[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function mn(){try{i.compressedTexImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function nt(){try{i.texStorage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function O(){try{i.texStorage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function C(){try{i.texImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function X(){try{i.texImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function ye(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function ue(z,ae){h[z]!==ae&&(i.pixelStorei(z,ae),h[z]=ae)}function Me(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function Ae(z){re.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),re.copy(z))}function ne(z,ae){let ie=c.get(ae);ie===void 0&&(ie=new WeakMap,c.set(ae,ie));let Ie=ie.get(z);Ie===void 0&&(Ie=i.getUniformBlockIndex(ae,z.name),i.uniformBlockBinding(ae,Ie,Ie),ie.set(z,Ie))}function oe(z,ae,ie){let we=c.get(ae).get(z);l[we]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ie),l[we]=ie)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,Q={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,x=null,_=null,M=null,y=null,S=null,w=null,g=null,b=new Fe(0,0,0),E=0,T=!1,P=null,R=null,F=null,I=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:le,bindFramebuffer:De,drawBuffers:Ue,useProgram:$e,setBlending:Te,setMaterial:Se,setFlipSided:ke,setCullFace:Pe,setLineWidth:at,setPolygonOffset:qe,setScissorTest:gt,activeTexture:Mt,bindTexture:Lt,unbindTexture:H,compressedTexImage2D:mn,compressedTexImage3D:mt,texImage2D:C,texImage3D:X,pixelStorei:ue,getParameter:ye,updateUBOMapping:ne,uniformBlockBinding:oe,texStorage2D:nt,texStorage3D:O,texSubImage2D:Vt,texSubImage3D:Ee,compressedTexSubImage2D:en,compressedTexSubImage3D:je,scissor:Me,viewport:Ae,reset:be}}function WA(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(O=>p.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return m?new OffscreenCanvas(O,C):el("canvas")}function _(O,C,X){let ye=1,ue=nt(O);if((ue.width>X||ue.height>X)&&(ye=X/Math.max(ue.width,ue.height)),ye<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Me=Math.floor(ye*ue.width),Ae=Math.floor(ye*ue.height);f===void 0&&(f=x(Me,Ae));let ne=C?x(Me,Ae):f;return ne.width=Me,ne.height=Ae,ne.getContext("2d").drawImage(O,0,0,Me,Ae),Ke("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Me+"x"+Ae+")."),ne}else return"data"in O&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function M(O){return O.generateMipmaps}function y(O){i.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,C,X,ye,ue,Me=!1){if(O!==null){if(i[O]!==void 0)return i[O];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ae;ye&&(Ae=e.get("EXT_texture_norm16"),Ae||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8),X===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.R16_EXT),X===i.SHORT&&Ae&&(ne=Ae.R16_SNORM_EXT)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),C===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8),X===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RG16_EXT),X===i.SHORT&&Ae&&(ne=Ae.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RGB16_EXT),X===i.SHORT&&Ae&&(ne=Ae.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){let oe=Me?Lc:_t.getTransfer(ue);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=oe===kt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RGBA16_EXT),X===i.SHORT&&Ae&&(ne=Ae.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(O,C){let X;return O?C===null||C===Ps||C===Fr?X=i.DEPTH24_STENCIL8:C===_i?X=i.DEPTH32F_STENCIL8:C===yl&&(X=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ps||C===Fr?X=i.DEPTH_COMPONENT24:C===_i?X=i.DEPTH_COMPONENT32F:C===yl&&(X=i.DEPTH_COMPONENT16),X}function b(O,C){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==gn&&O.minFilter!==Wt?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function E(O){let C=new WeakRef(O);n.get(O).__ref=C,p.add(C),v.register(O,C,C)}function T(O){let C=n.get(O).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function P(O){F(O.target)}function R(O){I(O.target)}function F(O){O.removeEventListener("dispose",P),T(O),B(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&h.delete(O)}function I(O){O.removeEventListener("dispose",R),T(O),te(O)}function U(){for(let O of p){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):F(C))}p.clear(),h.clear()}function B(O){let C=n.get(O);if(C.__webglInit===void 0)return;let X=O.source,ye=d.get(X);if(ye){let ue=ye[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&V(O),Object.keys(ye).length===0&&d.delete(X)}n.remove(O)}function V(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let X=O.source,ye=d.get(X);delete ye[C.__cacheKey],o.memory.textures--}function te(O){let C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=O.depthTexture;if(X&&X.renderTarget===O&&F(X),O.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(C.__webglFramebuffer[ue]))for(let Me=0;Me<C.__webglFramebuffer[ue].length;Me++)i.deleteFramebuffer(C.__webglFramebuffer[ue][Me]);else i.deleteFramebuffer(C.__webglFramebuffer[ue]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ue])}else{if(Array.isArray(C.__webglFramebuffer))for(let ue=0;ue<C.__webglFramebuffer.length;ue++)i.deleteFramebuffer(C.__webglFramebuffer[ue]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ue=0;ue<C.__webglColorRenderbuffer.length;ue++)C.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ue]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ye=O.textures;for(let ue=0,Me=ye.length;ue<Me;ue++){let Ae=n.get(ye[ue]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(ye[ue])}n.remove(O)}let W=0;function Z(){W=0}function Q(){return W}function pe(O){W=O}function $(){let O=W;return O>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,O}function G(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function re(O,C){let X=n.get(O);if(O.isVideoTexture&&en(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&X.__version!==O.version){let ye=O.image;if(ye===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(X,O,C);return}}else O.isExternalTexture&&(X.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function fe(O,C){let X=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){Se(X,O,C);return}else O.isExternalTexture&&(X.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function ge(O,C){let X=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){Se(X,O,C);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function ee(O,C){let X=n.get(O);if(O.version>0&&X.__version!==O.version){ke(X,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let le={[Dn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},De={[gn]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ue={[j_]:i.NEVER,[Vm]:i.ALWAYS,[J_]:i.LESS,[km]:i.LEQUAL,[Q_]:i.EQUAL,[Hm]:i.GEQUAL,[ey]:i.GREATER,[ty]:i.NOTEQUAL};function $e(O,C){if(C.type===_i&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Wt||C.magFilter===_l||C.magFilter===ca||C.magFilter===gi||C.minFilter===Wt||C.minFilter===_l||C.minFilter===ca||C.minFilter===gi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,le[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,le[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,le[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,De[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,De[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Ue[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gn||C.minFilter!==ca&&C.minFilter!==gi||C.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Qe(O,C){let X=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",P),E(C));let ye=C.source,ue=d.get(ye);ue===void 0&&(ue={},d.set(ye,ue));let Me=G(C);if(Me!==O.__cacheKey){ue[Me]===void 0&&(ue[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[Me].usedTimes++;let Ae=ue[O.__cacheKey];Ae!==void 0&&(ue[O.__cacheKey].usedTimes--,Ae.usedTimes===0&&V(C)),O.__cacheKey=Me,O.__webglTexture=ue[Me].texture}return X}function he(O,C,X){return Math.floor(Math.floor(O/X)/C)}function Te(O,C,X,ye){let Me=O.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,ye,C.data);else{Me.sort((z,ae)=>z.start-ae.start);let Ae=0;for(let z=1;z<Me.length;z++){let ae=Me[Ae],ie=Me[z],Ie=ae.start+ae.count,we=he(ie.start,C.width,4),Re=he(ae.start,C.width,4);ie.start<=Ie+1&&we===Re&&he(ie.start+ie.count-1,C.width,4)===we?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++Ae,Me[Ae]=ie)}Me.length=Ae+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let z=0,ae=Me.length;z<ae;z++){let ie=Me[z],Ie=Math.floor(ie.start/4),we=Math.ceil(ie.count/4),Re=Ie%C.width,Je=Math.floor(Ie/C.width),bt=we,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,Re,Je,bt,ve,X,ye,C.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Se(O,C,X){let ye=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ye=i.TEXTURE_3D);let ue=Qe(O,C),Me=C.source;t.bindTexture(ye,O.__webglTexture,i.TEXTURE0+X);let Ae=n.get(Me);if(Me.version!==Ae.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ve=_t.getPrimaries(_t.workingColorSpace),et=C.colorSpace===Or?null:_t.getPrimaries(C.colorSpace),xt=C.colorSpace===Or||ve===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let oe=_(C.image,!1,s.maxTextureSize);oe=je(C,oe);let be=r.convert(C.format,C.colorSpace),z=r.convert(C.type),ae=w(C.internalFormat,be,z,C.normalized,C.colorSpace,C.isVideoTexture);$e(ye,C);let ie,Ie=C.mipmaps,we=C.isVideoTexture!==!0,Re=Ae.__version===void 0||ue===!0,Je=Me.dataReady,bt=b(C,oe);if(C.isDepthTexture)ae=g(C.format===Is,C.type),Re&&(we?t.texStorage2D(i.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,be,z,null));else if(C.isDataTexture)if(Ie.length>0){we&&Re&&t.texStorage2D(i.TEXTURE_2D,bt,ae,Ie[0].width,Ie[0].height);for(let ve=0,et=Ie.length;ve<et;ve++)ie=Ie[ve],we?Je&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ie.width,ie.height,be,z,ie.data):t.texImage2D(i.TEXTURE_2D,ve,ae,ie.width,ie.height,0,be,z,ie.data);C.generateMipmaps=!1}else we?(Re&&t.texStorage2D(i.TEXTURE_2D,bt,ae,oe.width,oe.height),Je&&Te(C,oe,be,z)):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,be,z,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){we&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ae,Ie[0].width,Ie[0].height,oe.depth);for(let ve=0,et=Ie.length;ve<et;ve++)if(ie=Ie[ve],C.format!==yi)if(be!==null)if(we){if(Je)if(C.layerUpdates.size>0){let xt=Qm(ie.width,ie.height,C.format,C.type);for(let Oe of C.layerUpdates){let Kt=ie.data.subarray(Oe*xt/ie.data.BYTES_PER_ELEMENT,(Oe+1)*xt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Oe,ie.width,ie.height,1,be,Kt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ie.width,ie.height,oe.depth,be,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,ae,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ie.width,ie.height,oe.depth,be,z,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,ae,ie.width,ie.height,oe.depth,0,be,z,ie.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{we&&Re&&t.texStorage2D(i.TEXTURE_2D,bt,ae,Ie[0].width,Ie[0].height);for(let ve=0,et=Ie.length;ve<et;ve++)ie=Ie[ve],C.format!==yi?be!==null?we?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ie.width,ie.height,be,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,ae,ie.width,ie.height,0,ie.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Je&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ie.width,ie.height,be,z,ie.data):t.texImage2D(i.TEXTURE_2D,ve,ae,ie.width,ie.height,0,be,z,ie.data)}else if(C.isDataArrayTexture)if(we){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ae,oe.width,oe.height,oe.depth),Je)if(C.layerUpdates.size>0){let ve=Qm(oe.width,oe.height,C.format,C.type);for(let et of C.layerUpdates){let xt=oe.data.subarray(et*ve/oe.data.BYTES_PER_ELEMENT,(et+1)*ve/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,oe.width,oe.height,1,be,z,xt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,z,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,be,z,oe.data);else if(C.isData3DTexture)we?(Re&&t.texStorage3D(i.TEXTURE_3D,bt,ae,oe.width,oe.height,oe.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,z,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,be,z,oe.data);else if(C.isFramebufferTexture){if(Re)if(we)t.texStorage2D(i.TEXTURE_2D,bt,ae,oe.width,oe.height);else{let ve=oe.width,et=oe.height;for(let xt=0;xt<bt;xt++)t.texImage2D(i.TEXTURE_2D,xt,ae,ve,et,0,be,z,null),ve>>=1,et>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),oe.parentNode!==ve){ve.appendChild(oe),h.add(C),ve.onpaint=et=>{let xt=et.changedElements;for(let Oe of h)xt.includes(Oe.image)&&(Oe.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let xt=i.RGBA,Oe=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xt,Oe,Kt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(we&&Re){let ve=nt(Ie[0]);t.texStorage2D(i.TEXTURE_2D,bt,ae,ve.width,ve.height)}for(let ve=0,et=Ie.length;ve<et;ve++)ie=Ie[ve],we?Je&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,be,z,ie):t.texImage2D(i.TEXTURE_2D,ve,ae,be,z,ie);C.generateMipmaps=!1}else if(we){if(Re){let ve=nt(oe);t.texStorage2D(i.TEXTURE_2D,bt,ae,ve.width,ve.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,z,oe)}else t.texImage2D(i.TEXTURE_2D,0,ae,be,z,oe);M(C)&&C.mipmapsAutoUpdate===!0&&y(ye),Ae.__version=Me.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ke(O,C,X){if(C.image.length!==6)return;let ye=Qe(O,C),ue=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+X);let Me=n.get(ue);if(ue.version!==Me.__version||ye===!0){t.activeTexture(i.TEXTURE0+X);let Ae=_t.getPrimaries(_t.workingColorSpace),ne=C.colorSpace===Or?null:_t.getPrimaries(C.colorSpace),oe=C.colorSpace===Or||Ae===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let be=C.isCompressedTexture||C.image[0].isCompressedTexture,z=C.image[0]&&C.image[0].isDataTexture,ae=[];for(let Oe=0;Oe<6;Oe++)!be&&!z?ae[Oe]=_(C.image[Oe],!0,s.maxCubemapSize):ae[Oe]=z?C.image[Oe].image:C.image[Oe],ae[Oe]=je(C,ae[Oe]);let ie=ae[0],Ie=r.convert(C.format,C.colorSpace),we=r.convert(C.type),Re=w(C.internalFormat,Ie,we,C.normalized,C.colorSpace),Je=C.isVideoTexture!==!0,bt=Me.__version===void 0||ye===!0,ve=ue.dataReady,et=b(C,ie);$e(i.TEXTURE_CUBE_MAP,C);let xt;if(C.isDepthTexture){if(Re=g(C.format===Is,C.type),bt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ie.width,ie.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,ie.width,ie.height,0,Ie,we,null)}else if(be){Je&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Re,ie.width,ie.height);for(let Oe=0;Oe<6;Oe++){xt=ae[Oe].mipmaps;for(let Kt=0;Kt<xt.length;Kt++){let Wn=xt[Kt];C.format!==yi?Ie!==null?Je?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt,0,0,Wn.width,Wn.height,Ie,Wn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt,Re,Wn.width,Wn.height,0,Wn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt,0,0,Wn.width,Wn.height,Ie,we,Wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt,Re,Wn.width,Wn.height,0,Ie,we,Wn.data)}}}else{if(xt=C.mipmaps,Je&&bt){xt.length>0&&et++;let Oe=nt(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Re,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(z){Je?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ae[Oe].width,ae[Oe].height,Ie,we,ae[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,ae[Oe].width,ae[Oe].height,0,Ie,we,ae[Oe].data);for(let Kt=0;Kt<xt.length;Kt++){let $r=xt[Kt].image[Oe].image;Je?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt+1,0,0,$r.width,$r.height,Ie,we,$r.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt+1,Re,$r.width,$r.height,0,Ie,we,$r.data)}}else{Je?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ie,we,ae[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,Ie,we,ae[Oe]);for(let Kt=0;Kt<xt.length;Kt++){let Wn=xt[Kt];Je?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt+1,0,0,Ie,we,Wn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Kt+1,Re,Ie,we,Wn.image[Oe])}}}M(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Me.__version=ue.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Pe(O,C,X,ye,ue,Me){let Ae=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),oe=w(X.internalFormat,Ae,ne,X.normalized,X.colorSpace),be=n.get(C),z=n.get(X);if(z.__renderTarget=C,!be.__hasExternalTextures){let ae=Math.max(1,C.width>>Me),ie=Math.max(1,C.height>>Me);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Me,oe,ae,ie,C.depth,0,Ae,ne,null):t.texImage2D(ue,Me,oe,ae,ie,0,Ae,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ee(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ue,z.__webglTexture,0,Vt(C)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ue,z.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(O,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let ye=C.depthTexture,ue=ye&&ye.isDepthTexture?ye.type:null,Me=g(C.stencilBuffer,ue),Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(C),Me,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(C),Me,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,O)}else{let ye=C.textures;for(let ue=0;ue<ye.length;ue++){let Me=ye[ue],Ae=r.convert(Me.format,Me.colorSpace),ne=r.convert(Me.type),oe=w(Me.internalFormat,Ae,ne,Me.normalized,Me.colorSpace);Ee(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(C),oe,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(C),oe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,oe,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(O,C,X){let ye=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(C.depthTexture);ue.__renderTarget=C;let Me=ye?C.depthTexture.image[0]:C.depthTexture.image;(!ue.__webglTexture||Me.width!==C.width||Me.height!==C.height)&&(Me.width=C.width,Me.height=C.height,C.depthTexture.needsUpdate=!0),ye?ee(C.depthTexture,0):re(C.depthTexture,0);let Ae=ue.__webglTexture,ne=Vt(C),oe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,be=C.depthTexture.format===Is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Rr)Ee(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Ae,0);else if(C.depthTexture.format===Is)Ee(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(O){let C=n.get(O),X=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let ye=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ye){let ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ye.removeEventListener("dispose",ue)};ye.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=ye}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let ye=0;ye<6;ye++)qe(C.__webglFramebuffer[ye],O,ye);else O.texture.mipmaps.length>0?qe(C.__webglFramebuffer[0],O,0):qe(C.__webglFramebuffer,O,0);else if(X){C.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ye]),C.__webglDepthbuffer[ye]===void 0)C.__webglDepthbuffer[ye]=i.createRenderbuffer(),at(C.__webglDepthbuffer[ye],O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Me)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),at(C.__webglDepthbuffer,O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(O,C,X){let ye=n.get(O);C!==void 0&&Pe(ye.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&gt(O)}function Lt(O){let C=O.texture,X=n.get(O),ye=n.get(C);O.addEventListener("dispose",R),E(O);let ue=O.textures,Me=O.isWebGLCubeRenderTarget===!0,Ae=ue.length>1;if(Ae||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=C.version,o.memory.textures++),Me){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let oe=0;oe<C.mipmaps.length;oe++)X.__webglFramebuffer[ne][oe]=i.createFramebuffer()}else X.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)X.__webglFramebuffer[ne]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ne=0,oe=ue.length;ne<oe;ne++){let be=n.get(ue[ne]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Ee(O)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<ue.length;ne++){let oe=ue[ne];X.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let be=r.convert(oe.format,oe.colorSpace),z=r.convert(oe.type),ae=w(oe.internalFormat,be,z,oe.normalized,oe.colorSpace,O.isXRRenderTarget===!0),ie=Vt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),at(X.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),$e(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)Pe(X.__webglFramebuffer[ne][oe],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,oe);else Pe(X.__webglFramebuffer[ne],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ne=0,oe=ue.length;ne<oe;ne++){let be=ue[ne],z=n.get(be),ae=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ae=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,z.__webglTexture),$e(ae,be),Pe(X.__webglFramebuffer,O,be,i.COLOR_ATTACHMENT0+ne,ae,0),M(be)&&y(ae)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ne=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ye.__webglTexture),$e(ne,C),C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)Pe(X.__webglFramebuffer[oe],O,C,i.COLOR_ATTACHMENT0,ne,oe);else Pe(X.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,ne,0);M(C)?y(ne):C.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&gt(O)}function H(O){let C=O.textures;for(let X=0,ye=C.length;X<ye;X++){let ue=C[X];if(M(ue)&&ue.mipmapsAutoUpdate===!0){let Me=S(O),Ae=n.get(ue).__webglTexture;t.bindTexture(Me,Ae),y(Me),t.unbindTexture()}}}let mn=[];function mt(O){if(O.samples>0){if(Ee(O)===!1){let C=O.textures,X=O.width,ye=O.height,ue=i.COLOR_BUFFER_BIT,Me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(O),ne=C.length>1;if(ne)for(let be=0;be<C.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<C.length;be++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let z=n.get(C[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,X,ye,0,0,X,ye,ue,i.NEAREST),l===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+be),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&mn.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<C.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let z=n.get(C[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Vt(O){return Math.min(s.maxSamples,O.samples)}function Ee(O){let C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function en(O){let C=o.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function je(O,C){let X=O.colorSpace,ye=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||X!==On&&X!==Or&&(_t.getTransfer(X)===kt?(ye!==yi||ue!==xi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",X)),C}function nt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=pe,this.setTexture2D=re,this.setTexture2DArray=fe,this.setTexture3D=ge,this.setTextureCube=ee,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ee,this.dispose=U}function XA(i,e){function t(n,s=Or){let r,o=_t.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Cf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Um)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nm)return i.BYTE;if(n===Dm)return i.SHORT;if(n===yl)return i.UNSIGNED_SHORT;if(n===Rf)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Om)return i.ALPHA;if(n===Bm)return i.RGB;if(n===yi)return i.RGBA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===If)return i.RED;if(n===Lf)return i.RED_INTEGER;if(n===ho)return i.RG;if(n===Nf)return i.RG_INTEGER;if(n===Df)return i.RGBA_INTEGER;if(n===xu||n===_u||n===yu||n===vu)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_u)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_u)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uf||n===Ff||n===Of||n===Bf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ff)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Of)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zf||n===kf||n===Hf||n===Vf||n===Gf||n===Mu||n===Wf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zf||n===kf)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vf)return r.COMPRESSED_R11_EAC;if(n===Gf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mu)return r.COMPRESSED_RG11_EAC;if(n===Wf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xf||n===qf||n===Yf||n===Zf||n===Kf||n===$f||n===jf||n===Jf||n===Qf||n===ed||n===td||n===nd||n===id||n===sd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$f)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qf)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ed)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===td)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nd)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===id)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sd)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rd||n===od||n===ad)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rd)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===od)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===cd||n===bu||n===ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ld)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YA=`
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

}`,lg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:qA,fragmentShader:YA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cg=class extends Ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new lg,x={},_=t.getContextAttributes(),M=null,y=null,S=[],w=[],g=new se,b=null,E=null,T=new Nn;T.viewport=new $t;let P=new Nn;P.viewport=new $t;let R=[T,P],F=new bf,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let re=S[G];return re===void 0&&(re=new il,S[G]=re),re.getTargetRaySpace()},this.getControllerGrip=function(G){let re=S[G];return re===void 0&&(re=new il,S[G]=re),re.getGripSpace()},this.getHand=function(G){let re=S[G];return re===void 0&&(re=new il,S[G]=re),re.getHandSpace()};function B(G){let re=w.indexOf(G.inputSource);if(re===-1)return;let fe=S[re];fe!==void 0&&(fe.update(G.inputSource,G.frame,c||o),fe.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let G=0;G<S.length;G++){let re=w[G];re!==null&&(w[G]=null,S[G].disconnect(re))}I=null,U=null,m.reset();for(let G in x)delete x[G];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),E!==null){let G=E.camera;G.fov=E.fov,G.zoom=E.zoom,G.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ge=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?Is:Rr,ge=_.stencil?Fr:Ps);let le={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new xn(f.textureWidth,f.textureHeight,{format:yi,type:xi,depthTexture:new Es(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new xn(d.framebufferWidth,d.framebufferHeight,{format:yi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(G){for(let re=0;re<G.removed.length;re++){let fe=G.removed[re],ge=w.indexOf(fe);ge>=0&&(w[ge]=null,S[ge].disconnect(fe))}for(let re=0;re<G.added.length;re++){let fe=G.added[re],ge=w.indexOf(fe);if(ge===-1){for(let le=0;le<S.length;le++)if(le>=w.length){w.push(fe),ge=le;break}else if(w[le]===null){w[le]=fe,ge=le;break}if(ge===-1)break}let ee=S[ge];ee&&ee.connect(fe)}}function W(G,re){re===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(re.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let re=G.near,fe=G.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),F.near=P.near=T.near=re,F.far=P.far=T.far=fe,(I!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,U=F.far),F.layers.mask=G.layers.mask|6,T.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let ge=G.parent,ee=F.cameras;W(F,ge);for(let le=0;le<ee.length;le++)W(ee[le],ge);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&G.isPerspectiveCamera&&(E={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,F,ge)};function Z(G,re,fe){fe===null?G.matrix.copy(re.matrixWorld):(G.matrix.copy(fe.matrixWorld),G.matrix.invert(),G.matrix.multiply(re.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Yo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(G){return x[G]};let Q=null;function pe(G,re){if(u=re.getViewerPose(c||o),p=re,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,ge=!0);for(let Ue=0;Ue<fe.length;Ue++){let $e=fe[Ue],Qe=null;if(d!==null)Qe=d.getViewport($e);else{let Te=h.getViewSubImage(f,$e);Qe=Te.viewport,Ue===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let he=R[Ue];he===void 0&&(he=new Nn,he.layers.enable(Ue),he.viewport=new $t,R[Ue]=he),he.matrix.fromArray($e.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray($e.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ue===0&&(F.matrix.copy(he.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ge===!0&&F.cameras.push(he)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ue=h.getDepthInformation(fe[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<fe.length;Ue++){let $e=fe[Ue].camera;if($e){let Qe=x[$e];Qe||(Qe=new Xc,x[$e]=Qe);let he=h.getCameraImage($e);Qe.sourceTexture=he}}}}for(let fe=0;fe<S.length;fe++){let ge=w[fe],ee=S[fe];ge!==null&&ee!==void 0&&ee.update(ge,re,c||o)}Q&&Q(G,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let $=new Uy;$.setAnimationLoop(pe),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}},ZA=new Ce,Xy=new ct;Xy.set(-1,0,0,0,1,0,0,0,1);function KA(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,$m(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,M,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Hn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Hn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xy),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=M*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $A(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,g=y.length;w<g;w++){let b=y[w];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)u(b[E],w,E,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,S){if(f(_,M,y,S)===!0){let w=_.__offset,g=_.value;if(Array.isArray(g)){let b=0;for(let E=0;E<g.length;E++){let T=g[E],P=v(T,!0);h(T,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,S){let w=_.value,g=M+"_"+y;if(Array.isArray(w)){S[g]===void 0&&(S[g]=[]);let b=S[g],E=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(E=!0);return E}return d(w,S,g)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,S=16;for(let g=0,b=M.length;g<b;g++){let E=Array.isArray(M[g])?M[g]:[M[g]];for(let T=0,P=E.length;T<P;T++){let R=E[T],F=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(M[g])||Array.isArray(R.value),U=y;for(let V=0,te=F.length;V<te;V++){let W=F[V],Z=v(W,I),Q=y%S,pe=Q%Z.boundary,$=Q+pe;y+=pe,$!==0&&S-$<Z.storage&&(y+=S-$),V===0&&(U=y),y+=Z.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((y-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var jA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qs=null;function JA(){return Qs===null&&(Qs=new Qn(jA,16,16,ho,fn),Qs.name="DFG_LUT",Qs.minFilter=Wt,Qs.magFilter=Wt,Qs.wrapS=ki,Qs.wrapT=ki,Qs.generateMipmaps=!1,Qs.needsUpdate=!0),Qs}var gd=class{constructor(e={}){let{canvas:t=ny(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Df,Nf,Lf]),x=new Set([xi,Ps,yl,Fr,Cf,Pf]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,w=null,g=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,R=null,F=null,I=null,U=null;this._outputColorSpace=vn;let B=0,V=0,te=null,W=-1,Z=null,Q=new $t,pe=new $t,$=null,G=new Fe(0),re=0,fe=t.width,ge=t.height,ee=1,le=null,De=null,Ue=new $t(0,0,fe,ge),$e=new $t(0,0,fe,ge),Qe=!1,he=new oo,Te=new sf,Se=!1,ke=!1,Pe=new Ce,at=new D,qe=new $t,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Lt(){return te===null?ee:1}let H=n;function mn(L,k){return t.getContext(L,k)}let mt,Vt,Ee,en,je,nt,O,C,X,ye,ue,Me,Ae,ne,oe,be,z,ae,ie,Ie,we,Re,Je;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),H===null){let k="webgl2";if(H=mn(k,L),H===null)throw mn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(L){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),rt("WebGLRenderer: "+L.message),L}function bt(){mt=new cE(H),mt.init(),we=new XA(H,mt),Vt=new JT(H,mt,e,we),Ee=new GA(H,mt),Vt.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),F=H.createFramebuffer(),I=H.createFramebuffer(),U=H.createFramebuffer(),en=new fE(H),je=new CA,nt=new WA(H,mt,Ee,je,Vt,we,en),O=new lE(T),C=new pS(H),Re=new $T(H,C),X=new uE(H,C,en,Re),ye=new pE(H,X,C,Re,en),ae=new dE(H,Vt,nt),oe=new QT(je),ue=new RA(T,O,mt,Vt,Re,oe),Me=new KA(T,je),Ae=new IA,ne=new OA(mt),z=new KT(T,O,Ee,ye,p,l),be=new VA(T,ye,Vt),Je=new $A(H,en,Vt,Ee),ie=new jT(H,mt,en),Ie=new hE(H,mt,en),en.programs=ue.programs,T.capabilities=Vt,T.extensions=mt,T.properties=je,T.renderLists=Ae,T.shadowMap=be,T.state=Ee,T.info=en}v!==xi&&(E=new gE(v,t.width,t.height,a,s,r));let ve=new cg(T,H);this.xr=ve,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(L){L!==void 0&&(ee=L,this.setSize(fe,ge,!1))},this.getSize=function(L){return L.set(fe,ge)},this.setSize=function(L,k,j=!0){if(ve.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=L,ge=k,t.width=Math.floor(L*ee),t.height=Math.floor(k*ee),j===!0&&(t.style.width=L+"px",t.style.height=k+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,L,k)},this.getDrawingBufferSize=function(L){return L.set(fe*ee,ge*ee).floor()},this.setDrawingBufferSize=function(L,k,j){fe=L,ge=k,ee=j,t.width=Math.floor(L*j),t.height=Math.floor(k*j),this.setViewport(0,0,L,k)},this.setEffects=function(L){if(v===xi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let k=0;k<L.length;k++)if(L[k].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Q)},this.getViewport=function(L){return L.copy(Ue)},this.setViewport=function(L,k,j,q){L.isVector4?Ue.set(L.x,L.y,L.z,L.w):Ue.set(L,k,j,q),Ee.viewport(Q.copy(Ue).multiplyScalar(Lt()).round())},this.getScissor=function(L){return L.copy($e)},this.setScissor=function(L,k,j,q){L.isVector4?$e.set(L.x,L.y,L.z,L.w):$e.set(L,k,j,q),Ee.scissor(pe.copy($e).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(L){Ee.setScissorTest(Qe=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){De=L},this.getClearColor=function(L){return L.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(L=!0,k=!0,j=!0){let q=0;if(L){let Y=!1;if(te!==null){let Ne=te.texture.format;Y=m.has(Ne)}if(Y){let Ne=te.texture.type,Ve=x.has(Ne),Le=z.getClearColor(),ze=z.getClearAlpha(),Ze=Le.r,ht=Le.g,Nt=Le.b;Ve?(_[0]=Ze,_[1]=ht,_[2]=Nt,_[3]=ze,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=Ze,M[1]=ht,M[2]=Nt,M[3]=ze,H.clearBufferiv(H.COLOR,0,M))}else q|=H.COLOR_BUFFER_BIT}k&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),z.dispose(),Ae.dispose(),ne.dispose(),nt.dispose(),je.dispose(),O.dispose(),ye.dispose(),X.dispose(),Re.dispose(),Je.dispose(),ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",vx),ve.removeEventListener("sessionend",Mx),Do.stop()};function et(L){L.preventDefault(),Nc("WebGLRenderer: Context Lost."),P=!0}function xt(){Nc("WebGLRenderer: Context Restored."),P=!1;let L=en.autoReset,k=be.enabled,j=be.autoUpdate,q=be.needsUpdate,Y=be.type;bt(),en.autoReset=L,be.enabled=k,be.autoUpdate=j,be.needsUpdate=q,be.type=Y}function Oe(L){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Kt(L){let k=L.target;k.removeEventListener("dispose",Kt),Wn(k)}function Wn(L){$r(L),je.remove(L)}function $r(L){let k=je.get(L).programs;k!==void 0&&(k.forEach(function(j){ue.releaseProgram(j)}),L.isShaderMaterial&&ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,k,j,q,Y,Ne){k===null&&(k=gt);let Ve=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Le=RM(L,k,j,q,Y);Ee.setMaterial(q,Ve);let ze=j.index,Ze=1;if(q.wireframe===!0){if(ze=X.getWireframeAttribute(j),ze===void 0)return;Ze=2}let ht=j.drawRange,Nt=j.attributes.position,Ge=ht.start*Ze,Dt=(ht.start+ht.count)*Ze;Ne!==null&&(Ge=Math.max(Ge,Ne.start*Ze),Dt=Math.min(Dt,(Ne.start+Ne.count)*Ze)),ze!==null?(Ge=Math.max(Ge,0),Dt=Math.min(Dt,ze.count)):Nt!=null&&(Ge=Math.max(Ge,0),Dt=Math.min(Dt,Nt.count));let In=Dt-Ge;if(In<0||In===1/0)return;Re.setup(Y,q,Le,j,ze);let un,rn=ie;if(ze!==null&&(un=C.get(ze),rn=Ie,rn.setIndex(un)),Y.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*Lt()),rn.setMode(H.LINES)):rn.setMode(H.TRIANGLES);else if(Y.isLine){let ui=q.linewidth;ui===void 0&&(ui=1),Ee.setLineWidth(ui*Lt()),Y.isLineSegments?rn.setMode(H.LINES):Y.isLineLoop?rn.setMode(H.LINE_LOOP):rn.setMode(H.LINE_STRIP)}else Y.isPoints?rn.setMode(H.POINTS):Y.isSprite&&rn.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))rn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ui=Y._multiDrawStarts,We=Y._multiDrawCounts,Ei=Y._multiDrawCount,Gt=ze?C.get(ze).bytesPerElement:1,Uo=je.get(q).currentProgram.getUniforms();for(let hi=0;hi<Ei;hi++)Uo.setValue(H,"_gl_DrawID",hi),rn.render(ui[hi]/Gt,We[hi])}else if(Y.isInstancedMesh)rn.renderInstances(Ge,In,Y.count);else if(j.isInstancedBufferGeometry){let ui=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,We=Math.min(j.instanceCount,ui);rn.renderInstances(Ge,In,We)}else rn.render(Ge,In)};function yx(L,k,j,q){R!==null&&L.isNodeMaterial&&R.setObject(q,L),Se===!0&&oe.setState(L,j,!1),L.transparent===!0&&L.side===Cn&&L.forceSinglePass===!1?(L.side=Hn,L.needsUpdate=!0,dc(L,k,q),L.side=Qi,L.needsUpdate=!0,dc(L,k,q),L.side=Cn):dc(L,k,q)}this.compile=function(L,k,j=null){j===null&&(j=L),R!==null&&R.renderStart(L,k,j),w=ne.get(j),w.init(k),b.push(w),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),L!==j&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),ke=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,ke),Se===!0&&oe.setGlobalState(this.clippingPlanes,k),R!==null&&be.render(w.state.shadowsArray,j,k);let q=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ne=Y.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Le=Ne[Ve];yx(Le,j,k,Y),q.add(Le)}else yx(Ne,j,k,Y),q.add(Ne)}),w=b.pop(),R!==null&&R.renderEnd(),q},this.compileAsync=function(L,k,j=null){let q=this.compile(L,k,j);return new Promise(Y=>{function Ne(){if(q.forEach(function(Ve){let ze=je.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&q.delete(Ve)}),q.size===0){Y(L);return}setTimeout(Ne,10)}mt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Fp=null;function EM(L){Fp&&Fp(L)}function vx(){Do.stop()}function Mx(){Do.start()}let Do=new Uy;Do.setAnimationLoop(EM),typeof self<"u"&&Do.setContext(self),this.setAnimationLoop=function(L){Fp=L,ve.setAnimationLoop(L),L===null?Do.stop():Do.start()},ve.addEventListener("sessionstart",vx),ve.addEventListener("sessionend",Mx),this.render=function(L,k){if(k!==void 0&&k.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(L,k);let j=ve.enabled===!0&&ve.isPresenting===!0,q=E!==null&&(te===null||j)&&E.begin(T,te);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(k),k=ve.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,k,te),w=ne.get(L,b.length),w.init(k),w.state.textureUnits=nt.getTextureUnits(),b.push(w),Pe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Te.setFromArrayCamera(k):he.setFromProjectionMatrix(Pe,ls,k.reversedDepth),ke=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,ke),S=Ae.get(L,g.length),S.init(),g.push(S),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Ve=T.xr.getDepthSensingMesh();Ve!==null&&Op(Ve,k,-1/0,T.sortObjects)}Op(L,k,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(w.state.lightsArray),T.sortObjects===!0&&S.sort(le,De),Mt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Mt&&z.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),Se===!0&&oe.beginShadows();let Y=w.state.shadowsArray;if(be.render(Y,L,k),Se===!0&&oe.endShadows(),(q&&E.hasRenderPass())===!1){let Ve=S.opaque,Le=S.transmissive;if(w.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Le.length>0)for(let Ze=0,ht=ze.length;Ze<ht;Ze++){let Nt=ze[Ze];Sx(Ve,Le,L,Nt)}Mt&&z.render(L);for(let Ze=0,ht=ze.length;Ze<ht;Ze++){let Nt=ze[Ze];bx(S,L,Nt,Nt.viewport)}}else Le.length>0&&Sx(Ve,Le,L,k),Mt&&z.render(L),bx(S,L,k)}te!==null&&V===0&&(nt.updateMultisampleRenderTarget(te),nt.updateRenderTargetMipmap(te)),q&&E.end(T),L.isScene===!0&&L.onAfterRender(T,L,k),Re.resetDefaultState(),W=-1,Z=null,b.pop(),b.length>0?(w=b[b.length-1],nt.setTextureUnits(w.state.textureUnits),Se===!0&&oe.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,R!==null&&R.renderEnd()};function Op(L,k,j,q){if(L.visible===!1)return;if(L.layers.test(k.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(k);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){let Ve=k.isArrayCamera?Te:he;if(!L.frustumCulled||L.intersectsFrustum(Ve)){q&&qe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Pe);let Le=ye.update(L),ze=L.material;ze.visible&&S.push(L,Le,ze,j,qe.z,null,k)}}else if(L.isMesh||L.isLine||L.isPoints){let Ve=k.isArrayCamera?Te:he;if(!L.frustumCulled||L.intersectsFrustum(Ve)){let Le=ye.update(L),ze=L.material;if(q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),qe.copy(L.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(L.matrixWorld).applyMatrix4(Pe)),Array.isArray(ze)){let Ze=Le.groups;for(let ht=0,Nt=Ze.length;ht<Nt;ht++){let Ge=Ze[ht],Dt=ze[Ge.materialIndex];Dt&&Dt.visible&&S.push(L,Le,Dt,j,qe.z,Ge,k)}}else ze.visible&&S.push(L,Le,ze,j,qe.z,null,k)}}}let Ne=L.children;for(let Ve=0,Le=Ne.length;Ve<Le;Ve++)Op(Ne[Ve],k,j,q)}function bx(L,k,j,q){let{opaque:Y,transmissive:Ne,transparent:Ve}=L;w.setupLightsView(j),Se===!0&&oe.setGlobalState(T.clippingPlanes,j),q&&Ee.viewport(Q.copy(q)),Y.length>0&&fh(Y,k,j),Ne.length>0&&fh(Ne,k,j),Ve.length>0&&fh(Ve,k,j),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Sx(L,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ge=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new xn(1,1,{generateMipmaps:!0,type:Ge?fn:xi,minFilter:gi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[q.id],Ve=q.viewport||Q;Ne.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),ze=T.getActiveCubeFace(),Ze=T.getActiveMipmapLevel();T.setRenderTarget(Ne),T.getClearColor(G),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),Mt&&z.render(j);let ht=T.toneMapping;T.toneMapping=Js;let Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Se===!0&&oe.setGlobalState(T.clippingPlanes,q),fh(L,j,q),nt.updateMultisampleRenderTarget(Ne),nt.updateRenderTargetMipmap(Ne),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Dt=0,In=k.length;Dt<In;Dt++){let un=k[Dt],{object:rn,geometry:ui,material:We,group:Ei}=un;if(We.side===Cn&&rn.layers.test(q.layers)){let Gt=We.side;We.side=Hn,We.needsUpdate=!0,wx(rn,j,q,ui,We,Ei),We.side=Gt,We.needsUpdate=!0,Ge=!0}}Ge===!0&&(nt.updateMultisampleRenderTarget(Ne),nt.updateRenderTargetMipmap(Ne))}T.setRenderTarget(Le,ze,Ze),T.setClearColor(G,re),Nt!==void 0&&(q.viewport=Nt),T.toneMapping=ht}function fh(L,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Ne=L.length;Y<Ne;Y++){let Ve=L[Y],{object:Le,geometry:ze,group:Ze}=Ve,ht=Ve.material;ht.allowOverride===!0&&q!==null&&(ht=q),Le.layers.test(j.layers)&&wx(Le,k,j,ze,ht,Ze)}}function wx(L,k,j,q,Y,Ne){R!==null&&Y.isNodeMaterial&&R.setObject(L,Y),L.onBeforeRender(T,k,j,q,Y,Ne),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(T,k,j,q,L,Ne),Y.transparent===!0&&Y.side===Cn&&Y.forceSinglePass===!1?(Y.side=Hn,Y.needsUpdate=!0,T.renderBufferDirect(j,k,q,Y,L,Ne),Y.side=Qi,Y.needsUpdate=!0,T.renderBufferDirect(j,k,q,Y,L,Ne),Y.side=Cn):T.renderBufferDirect(j,k,q,Y,L,Ne),L.onAfterRender(T,k,j,q,Y,Ne)}function Tx(L){let k=0;for(let j of L)j.texture!==null&&k++;return k}function dc(L,k,j){k.isScene!==!0&&(k=gt);let q=je.get(L),Y=w.state.lights,Ne=w.state.shadowsArray,Ve=Y.state.version,Le=ue.getParameters(L,Y.state,Ne,k,j,w.state.lightProbeGridArray),ze=ue.getProgramCacheKey(Le),Ze=q.programs;q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ht=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;q.envMap=O.get(L.envMap||q.environment,ht),q.envMapRotation=q.environment!==null&&L.envMap===null?k.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",Kt),Ze=new Map,q.programs=Ze,q.programVariants=new Map);let Nt=Ze.get(ze);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===Ve)return Ax(L,Le),Nt}else Le.uniforms=ue.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,j,Le),L.onBeforeCompile(Le,T),Nt=ue.acquireProgram(Le,ze),Ze.set(ze,Nt),q.uniforms=Le.uniforms;let Ge=q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),Ax(L,Le),q.needsLights=PM(L),q.lightsStateVersion=Ve,q.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.sunLights.value=Y.state.sun,Ge.sunLightShadows.value=Y.state.sunShadow,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ge.sunShadowCascade.value=Y.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Tx(w.state.lightProbeGridArray),q.currentProgram=Nt,q.uniformsList=null,Nt}function AM(L,k,j,q,Y){let Ne=je.get(L),Ve=Ne.currentProgram.id+","+q+","+Y,Le=Ne.programVariants.get(Ve);return Le===void 0?(Le=dc(L,k,j),Ne.programVariants.set(Ve,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=q,Ne.toneMapping=Y),Le}function Ex(L){if(L.uniformsList===null){let k=L.currentProgram.getUniforms();L.uniformsList=Ml.seqWithValue(k.seq,L.uniforms)}return L.uniformsList}function Ax(L,k){let j=je.get(L);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function RM(L,k,j,q,Y){k.isScene!==!0&&(k=gt),nt.resetTextureUnits();let Ne=k.fog,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Le=te===null?T.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_t.workingColorSpace,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ze=O.get(q.envMap||Ve,ze),ht=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Nt=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ge=!!j.morphAttributes.position,Dt=!!j.morphAttributes.normal,In=!!j.morphAttributes.color,un=Js;q.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(un=T.toneMapping);let rn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ui=rn!==void 0?rn.length:0,We=je.get(q),Ei=w.state.lights;if(Se===!0&&(ke===!0||L!==Z)){let yn=L===Z&&q.id===W;oe.setState(q,L,yn)}let Gt=!1,Uo=!1;q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Ei.state.version||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==Ze||q.fog===!0&&We.fog!==Ne||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==ht||We.vertexTangents!==Nt||We.morphTargets!==Ge||We.morphNormals!==Dt||We.morphColors!==In||We.morphTargetsCount!==ui||We.numLightProbeGrids!==Tx(w.state.lightProbeGridArray)?Gt=!0:(We.outputColorSpace!==Le||We.toneMapping!==un)&&(Uo=!0):(Gt=!0,We.__version=q.version);let hi=We.currentProgram;(Gt===!0||Uo===!0)&&(hi=Uo===!0?AM(q,k,Y,Le,un):dc(q,k,Y),R&&q.isNodeMaterial&&R.onUpdateProgram(q,hi,We));let dh=!1,jr=!1,Fo=!1,Ot=hi.getUniforms(),jn=We.uniforms;if(Ee.useProgram(hi.program)&&(dh=!0,jr=!0,Fo=!0),q.id!==W&&(W=q.id,jr=!0),dh||Z!==L){Ee.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ot.setValue(H,"projectionMatrix",L.projectionMatrix),Ot.setValue(H,"viewMatrix",L.matrixWorldInverse);let Xn=Ot.map.cameraPosition;Xn!==void 0&&Xn.setValue(H,at.setFromMatrixPosition(L.matrixWorld)),Vt.logarithmicDepthBuffer&&Ot.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ot.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),Z!==L&&(Z=L,jr=!0,Fo=!0)}if(We.needsLights&&(Ei.state.sunShadowMap.length>0&&Ot.setValue(H,"sunShadowMap",Ei.state.sunShadowMap,nt),Ei.state.directionalShadowMap.length>0&&Ot.setValue(H,"directionalShadowMap",Ei.state.directionalShadowMap,nt),Ei.state.spotShadowMap.length>0&&Ot.setValue(H,"spotShadowMap",Ei.state.spotShadowMap,nt),Ei.state.pointShadowMap.length>0&&Ot.setValue(H,"pointShadowMap",Ei.state.pointShadowMap,nt)),Y.isSkinnedMesh){Ot.setOptional(H,Y,"bindMatrix"),Ot.setOptional(H,Y,"bindMatrixInverse");let yn=Y.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ot.setValue(H,"boneTexture",yn.boneTexture,nt))}Y.isBatchedMesh&&(Ot.setOptional(H,Y,"batchingTexture"),Ot.setValue(H,"batchingTexture",Y._matricesTexture,nt),Ot.setOptional(H,Y,"batchingIdTexture"),Ot.setValue(H,"batchingIdTexture",Y._indirectTexture,nt),Ot.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(H,"batchingColorTexture",Y._colorsTexture,nt));let Ms=j.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&ae.update(Y,j,hi),(jr||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Ot.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(jn.envMapIntensity.value=k.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=JA()),jr){if(Ot.setValue(H,"toneMappingExposure",T.toneMappingExposure),We.needsLights&&CM(jn,Fo),Ne&&q.fog===!0&&Me.refreshFogUniforms(jn,Ne),Me.refreshMaterialUniforms(jn,q,ee,ge,w.state.transmissionRenderTarget[L.id]),We.needsLights&&We.numLightProbeGrids>0){let yn=y,Xn=0;for(let yr of w.state.lightProbeGridArray)yr.texture!==null&&(yn.textures[Xn]=yr.texture,yn.min[Xn]=yr.boundingBox.min,yn.max[Xn]=yr.boundingBox.max,yn.resolution[Xn]=yr.resolution,Xn++);for(let yr in yn)yn[yr].length=Xn;jn.probesSH.value=yn.textures,jn.probesMin.value=yn.min,jn.probesMax.value=yn.max,jn.probesResolution.value=yn.resolution}Ml.upload(H,Ex(We),jn,nt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ml.upload(H,Ex(We),jn,nt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ot.setValue(H,"center",Y.center),Ot.setValue(H,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(H,"normalMatrix",Y.normalMatrix),Ot.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let yn=q.uniformsGroups;for(let Xn=0,yr=yn.length;Xn<yr;Xn++){let Cx=yn[Xn];Je.update(Cx,hi),Je.bind(Cx,hi)}}return hi}function CM(L,k){L.ambientLightColor.needsUpdate=k,L.lightProbe.needsUpdate=k,L.sunLights.needsUpdate=k,L.sunLightShadows.needsUpdate=k,L.directionalLights.needsUpdate=k,L.directionalLightShadows.needsUpdate=k,L.pointLights.needsUpdate=k,L.pointLightShadows.needsUpdate=k,L.spotLights.needsUpdate=k,L.spotLightShadows.needsUpdate=k,L.rectAreaLights.needsUpdate=k,L.hemisphereLights.needsUpdate=k}function PM(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(L,k,j){let q=je.get(L);q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),je.get(L.texture).__webglTexture=k,je.get(L.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,k){let j=je.get(L);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(L,k=0,j=0){te=L,B=k,V=j;let q=null,Y=!1,Ne=!1;if(L){let Le=je.get(L);if(Le.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(H.FRAMEBUFFER,Le.__webglFramebuffer),Q.copy(L.viewport),pe.copy(L.scissor),$=L.scissorTest,Ee.viewport(Q),Ee.scissor(pe),Ee.setScissorTest($),W=-1;return}else if(Le.__webglFramebuffer===void 0)nt.setupRenderTarget(L);else if(Le.__hasExternalTextures)nt.rebindTextures(L,je.get(L.texture).__webglTexture,je.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ht=L.depthTexture;if(Le.__boundDepthTexture!==ht){if(ht!==null&&je.has(ht)&&(L.width!==ht.image.width||L.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(L)}}let ze=L.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);let Ze=je.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ze[k])?q=Ze[k][j]:q=Ze[k],Y=!0):L.samples>0&&nt.useMultisampledRTT(L)===!1?q=je.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?q=Ze[j]:q=Ze,Q.copy(L.viewport),pe.copy(L.scissor),$=L.scissorTest}else Q.copy(Ue).multiplyScalar(ee).floor(),pe.copy($e).multiplyScalar(ee).floor(),$=Qe;if(j!==0&&(q=F),Ee.bindFramebuffer(H.FRAMEBUFFER,q)&&Ee.drawBuffers(L,q),Ee.viewport(Q),Ee.scissor(pe),Ee.setScissorTest($),Y){let Le=je.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Le.__webglTexture,j)}else if(Ne){let Le=k;for(let ze=0;ze<L.textures.length;ze++){let Ze=je.get(L.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,Ze.__webglTexture,j,Le)}}else if(L!==null&&j!==0){let Le=je.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Le.__webglTexture,j)}W=-1};function Rx(L){let k=je.get(L);return(k.__readFormat!==L.format||k.__readType!==L.type)&&(k.__readFormat=L.format,k.__readType=L.type,k.__formatReadable=Vt.textureFormatReadable(L.format),k.__typeReadable=Vt.textureTypeReadable(L.type)),k}this.readRenderTargetPixels=function(L,k,j,q,Y,Ne,Ve,Le=0){if(!(L&&L.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze){Ee.bindFramebuffer(H.FRAMEBUFFER,ze);try{let Ze=L.textures[Le],ht=Ze.format,Nt=Ze.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let Ge=Rx(Ze);if(Ge.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=L.width-q&&j>=0&&j<=L.height-Y&&H.readPixels(k,j,q,Y,we.convert(ht),we.convert(Nt),Ne)}finally{let Ze=te!==null?je.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(H.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,k,j,q,Y,Ne,Ve,Le=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze)if(k>=0&&k<=L.width-q&&j>=0&&j<=L.height-Y){Ee.bindFramebuffer(H.FRAMEBUFFER,ze);let Ze=L.textures[Le],ht=Ze.format,Nt=Ze.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let Ge=Rx(Ze);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Dt),H.bufferData(H.PIXEL_PACK_BUFFER,Ne.byteLength,H.STREAM_READ),H.readPixels(k,j,q,Y,we.convert(ht),we.convert(Nt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let In=te!==null?je.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(H.FRAMEBUFFER,In);let un=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sy(H,un,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ne),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Dt),H.deleteSync(un),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,k=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(L.image.width*q),Ne=Math.floor(L.image.height*q),Ve=k!==null?k.x:0,Le=k!==null?k.y:0;nt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ve,Le,Y,Ne),Ee.unbindTexture()},this.copyTextureToTexture=function(L,k,j=null,q=null,Y=0,Ne=0){let Ve,Le,ze,Ze,ht,Nt,Ge,Dt,In,un=L.isCompressedTexture?L.mipmaps[Ne]:L.image;if(j!==null)Ve=j.max.x-j.min.x,Le=j.max.y-j.min.y,ze=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,ht=j.min.y,Nt=j.isBox3?j.min.z:0;else{let Ot=Math.pow(2,-Y);Ve=Math.floor(un.width*Ot),Le=Math.floor(un.height*Ot),L.isDataArrayTexture?ze=un.depth:L.isData3DTexture?ze=Math.floor(un.depth*Ot):ze=1,Ze=0,ht=0,Nt=0}q!==null?(Ge=q.x,Dt=q.y,In=q.z):(Ge=0,Dt=0,In=0);let rn=we.convert(k.format),ui=we.convert(k.type),We;k.isData3DTexture?(nt.setTexture3D(k,0),We=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(nt.setTexture2DArray(k,0),We=H.TEXTURE_2D_ARRAY):(nt.setTexture2D(k,0),We=H.TEXTURE_2D),Ee.activeTexture(H.TEXTURE0),Ee.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),Ee.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ee.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Ei=Ee.getParameter(H.UNPACK_ROW_LENGTH),Gt=Ee.getParameter(H.UNPACK_IMAGE_HEIGHT),Uo=Ee.getParameter(H.UNPACK_SKIP_PIXELS),hi=Ee.getParameter(H.UNPACK_SKIP_ROWS),dh=Ee.getParameter(H.UNPACK_SKIP_IMAGES);Ee.pixelStorei(H.UNPACK_ROW_LENGTH,un.width),Ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,un.height),Ee.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),Ee.pixelStorei(H.UNPACK_SKIP_ROWS,ht),Ee.pixelStorei(H.UNPACK_SKIP_IMAGES,Nt);let jr=L.isDataArrayTexture||L.isData3DTexture,Fo=k.isDataArrayTexture||k.isData3DTexture;if(L.isDepthTexture){let Ot=je.get(L),jn=je.get(k),Ms=je.get(Ot.__renderTarget),yn=je.get(jn.__renderTarget);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,Ms.__webglFramebuffer),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Xn=0;Xn<ze;Xn++)jr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(L).__webglTexture,Y,Nt+Xn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(k).__webglTexture,Ne,In+Xn)),H.blitFramebuffer(Ze,ht,Ze+Ve,ht+Le,Ge,Dt,Ge+Ve,Dt+Le,H.DEPTH_BUFFER_BIT,H.NEAREST);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||L.isRenderTargetTexture||je.has(L)){let Ot=je.get(L),jn=je.get(k);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Ms=0;Ms<ze;Ms++)jr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.__webglTexture,Y,Nt+Ms):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ot.__webglTexture,Y),Fo?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jn.__webglTexture,Ne,In+Ms):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jn.__webglTexture,Ne),Y!==0?H.blitFramebuffer(Ze,ht,Ze+Ve,ht+Le,Ge,Dt,Ge+Ve,Dt+Le,H.COLOR_BUFFER_BIT,H.NEAREST):Fo?H.copyTexSubImage3D(We,Ne,Ge,Dt,In+Ms,Ze,ht,Ve,Le):H.copyTexSubImage2D(We,Ne,Ge,Dt,Ze,ht,Ve,Le);Ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fo?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(We,Ne,Ge,Dt,In,Ve,Le,ze,rn,ui,un.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(We,Ne,Ge,Dt,In,Ve,Le,ze,rn,un.data):H.texSubImage3D(We,Ne,Ge,Dt,In,Ve,Le,ze,rn,ui,un):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ne,Ge,Dt,Ve,Le,rn,ui,un.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ne,Ge,Dt,un.width,un.height,rn,un.data):H.texSubImage2D(H.TEXTURE_2D,Ne,Ge,Dt,Ve,Le,rn,ui,un);Ee.pixelStorei(H.UNPACK_ROW_LENGTH,Ei),Ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gt),Ee.pixelStorei(H.UNPACK_SKIP_PIXELS,Uo),Ee.pixelStorei(H.UNPACK_SKIP_ROWS,hi),Ee.pixelStorei(H.UNPACK_SKIP_IMAGES,dh),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(We),Ee.unbindTexture()},this.initRenderTarget=function(L){je.get(L).__webglFramebuffer===void 0&&nt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?nt.setTextureCube(L,0):L.isData3DTexture?nt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?nt.setTexture2DArray(L,0):nt.setTexture2D(L,0),Ee.unbindTexture()},this.resetState=function(){B=0,V=0,te=null,Ee.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function Yy(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=qy(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=qy(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function qy(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new nn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function hg(i,e){if(e===zm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vl||e===wu){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ha(i){let e=new Map,t=new Map,n=i.clone();return Zy(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zy(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zy(i.children[n],e.children[n],t)}var vd=class extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _g(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new vg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new xg(t)}),this.register(function(t){return new Eg(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new mg(t)}),this.register(function(t){return new Md(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Md(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lg(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ur.extractUrlBase(e);o=Ur.resolveURL(c,this.path)}else o=Ur.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qy){try{o[Tt.KHR_BINARY_GLTF]=new Ng(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:o[h]=new gg;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dg(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[h]=new Ug;break;case Tt.KHR_MESH_QUANTIZATION:o[h]=new Fg;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function e2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Sn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mg=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],On);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new co(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new lo(u),c.distance=h;break;case"spot":c=new ia(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),tr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},gg=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return zn}extendParams(e,t,n){let s=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(s)}},xg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_g=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},yg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},vg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Sg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},wg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},Tg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Eg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vn)),Promise.all(s)}},Ag=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Rg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Cg=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pg=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ig=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Md=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Lg=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==fs.TRIANGLES&&c.mode!==fs.TRIANGLE_STRIP&&c.mode!==fs.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let v=new Ce,m=new D,x=new bn,_=new D(1,1,1),M=new Vi(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,v.compose(m,x,_));let y=null;for(let S in l)if(S==="_COLOR_0"){let w=l[S];M.instanceColor=new us(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let g=M.geometry;y=new Rt,y.name=g.name;for(let b in g.attributes)y.setAttribute(b,g.attributes[b]);for(let b in g.morphAttributes)y.morphAttributes[b]=g.morphAttributes[b];g.index!==null&&y.setIndex(g.index),y.morphTargetsRelative=g.morphTargetsRelative;for(let b of g.groups)y.addGroup(b.start,b.count,b.materialIndex);g.boundingBox!==null&&(y.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(y.boundingSphere=g.boundingSphere.clone()),y.drawRange.start=g.drawRange.start,y.drawRange.count=g.drawRange.count,y.userData=Object.assign({},g.userData),M.geometry=y}let w=l[S];y.setAttribute(S,new us(w.array,w.itemSize,w.normalized))}jt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Qy="glTF",Pu=12,Ky={JSON:1313821514,BIN:5130562},Ng=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pu),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pu,r=new DataView(e,Pu),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ky.JSON){let c=new Uint8Array(e,Pu+o,a);this.content=n.decode(c)}else if(l===Ky.BIN){let c=Pu+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Bg[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Bg[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=wl[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}h(d)},a,c,On,f)})})}},Ug=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Fg=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},bd=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,m=-2*d+3*f,x=d-f,_=1-m,M=x-f+h;for(let y=0;y!==a;y++){let S=o[v+y+a],w=o[v+y+l]*u,g=o[p+y+a],b=o[p+y]*u;r[y]=_*S+M*w+m*g+x*b}return r}},t2=new bn,Og=class extends bd{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return t2.fromArray(r).normalize().toArray(r),r}},fs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$y={9728:gn,9729:Wt,9984:Af,9985:_l,9986:ca,9987:gi},jy={33071:ki,33648:Ja,10497:Dn},fg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fo={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},n2={CUBICSPLINE:void 0,LINEAR:qo,STEP:Xo},dg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),i.DefaultMaterial}function fa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function tr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function s2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function r2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function o2(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pg(t.attributes):e=i.indices+":"+pg(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pg(i.targets[n]);return e}function pg(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zg(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function a2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var l2=new Ce,kg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new lu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fa(r,a,s),tr(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ur.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=fg[s.type],a=wl[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new nn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=fg[s.type],c=wl[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(d&&d!==h){let x=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,M=t.cache.get(_);M||(v=new c(a,x*d,s.count*d/u),M=new Zo(v,d/u),t.cache.add(_,M)),m=new ro(M,l,f%d/u,p)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new nn(v,l,p);if(s.sparse!==void 0){let x=fg.SCALAR,_=wl[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new _(o[1],M,s.sparse.count*x),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new nn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,b=S.length;g<b;g++){let E=S[g];if(m.setX(E,w[g*l]),l>=2&&m.setY(E,w[g*l+1]),l>=3&&m.setZ(E,w[g*l+2]),l>=4&&m.setW(E,w[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=$y[f.magFilter]||Wt,u.minFilter=$y[f.minFilter]||gi,u.wrapS=jy[f.wrapS]||Dn,u.wrapT=jy[f.wrapT]||Dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==gn&&u.minFilter!==Wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let x=new Bn(m);x.needsUpdate=!0,d(x)}),t.load(Ur.resolveURL(f,r.path),v,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),tr(f,o),f.userData.mimeType=o.mimeType||a2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ao,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Jt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let h=s[Tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],On),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,vn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Cn);let u=r.alphaMode||dg.OPAQUE;if(u===dg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===dg.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==zn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zn){let h=r.emissiveFactor;a.emissive=new Fe().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&o!==zn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),tr(h,r),t.associations.set(h,{materials:e}),r.extensions&&fa(s,h,r),h})}createUniqueName(e){let t=tn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jy(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=o2(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Jy(new Rt,c,t),c.mode===fs.TRIANGLE_STRIP?f=f.then(d=>hg(d,wu)):c.mode===fs.TRIANGLE_FAN&&(f=f.then(d=>hg(d,vl))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?i2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],m=o[d],x,_=c[d];if(m.mode===fs.TRIANGLES||m.mode===fs.TRIANGLE_STRIP||m.mode===fs.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=M&&y?new zc(v,_):new dt(v,_),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===fs.LINES)x=new Cr(v,_);else if(m.mode===fs.LINE_STRIP)x=new Ko(v,_);else if(m.mode===fs.LINE_LOOP)x=new Hc(v,_);else if(m.mode===fs.POINTS)x=new $o(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&r2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),tr(x,r),m.extensions&&fa(s,x,m),t.assignFinalMaterial(x),h.push(x)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&fa(s,h[0],r),h[0];let f=new St;r.extensions&&fa(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(dd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),tr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ce;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],v=d.target,m=v.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],m=h[4],x=[];for(let M=0,y=f.length;M<y;M++){let S=f[M],w=d[M],g=p[M],b=v[M],E=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,w,g,b,E);if(T)for(let P=0;P<T.length;P++)x.push(T[P])}let _=new Nr(r,void 0,x);return tr(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,l2)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new rl:c.length>1?u=new St:c.length===1?u=c[0]:u=new jt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),tr(u,r),r.extensions&&fa(n,u,r),r.matrix!==void 0){let h=new Ce;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),tr(r,n),n.extensions&&fa(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(ha(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof mi||f instanceof Bn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}fo[r.path]===fo.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(fo[r.path]){case fo.weights:u=Ir;break;case fo.rotation:u=Rs;break;case fo.translation:case fo.scale:u=$s;break;default:n.itemSize===1?u=Ir:u=$s;break}let h=s.interpolation!==void 0?n2[s.interpolation]:qo,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new u(l[d]+"."+fo[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zg(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Rs?Og:bd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function c2(i,e,t){let n=e.attributes,s=new ft;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=zg(wl[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=zg(wl[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new pi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jy(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Bg[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),tr(i,e),c2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?s2(i,e.targets,t):i})}var Sd=class extends ru{constructor(e){super(e),this.type=fn}parse(e){let o=function(b,E){switch(b){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},h=function(b,E,T){E=E||1024;let R=b.pos,F=-1,I=0,U="",B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(R,R+128)));for(;0>(F=B.indexOf(`
`))&&I<E&&R<b.byteLength;)U+=B,I+=B.length,R+=128,B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(R,R+128)));return-1<F?(T!==!1&&(b.pos+=I+F+1),U+B.slice(0,F)):!1},f=function(b){let E=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,B;for((b.pos>=b.byteLength||!(U=h(b)))&&o(1,"no header found"),(B=U.match(E))||o(3,"bad initial token"),I.valid|=1,I.programtype=B[1],I.string+=U+`
`;U=h(b),U!==!1;){if(I.string+=U+`
`,U.charAt(0)==="#"){I.comments+=U+`
`;continue}if((B=U.match(T))&&(I.gamma=parseFloat(B[1])),(B=U.match(P))&&(I.exposure=parseFloat(B[1])),(B=U.match(R))&&(I.valid|=2,I.format=B[1]),(B=U.match(F))&&(I.valid|=4,I.height=parseInt(B[1],10),I.width=parseInt(B[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(b,E,T){let P=E;if(P<8||P>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);P!==(b[2]<<8|b[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*E*T);R.length||o(4,"unable to allocate buffer space");let F=0,I=0,U=4*P,B=new Uint8Array(4),V=new Uint8Array(U),te=T;for(;te>0&&I<b.byteLength;){I+4>b.byteLength&&o(1),B[0]=b[I++],B[1]=b[I++],B[2]=b[I++],B[3]=b[I++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=P)&&o(3,"bad rgbe scanline format");let W=0,Z;for(;W<U&&I<b.byteLength;){Z=b[I++];let pe=Z>128;if(pe&&(Z-=128),(Z===0||W+Z>U)&&o(3,"bad scanline data"),pe){let $=b[I++];for(let G=0;G<Z;G++)V[W++]=$}else V.set(b.subarray(I,I+Z),W),W+=Z,I+=Z}let Q=P;for(let pe=0;pe<Q;pe++){let $=0;R[F]=V[pe+$],$+=P,R[F+1]=V[pe+$],$+=P,R[F+2]=V[pe+$],$+=P,R[F+3]=V[pe+$],F+=4}te--}return R},p=function(b,E,T,P){let R=b[E+3],F=Math.pow(2,R-128)/255;T[P+0]=b[E+0]*F,T[P+1]=b[E+1]*F,T[P+2]=b[E+2]*F,T[P+3]=1},v=function(b,E,T,P){let R=b[E+3],F=Math.pow(2,R-128)/255;T[P+0]=so.toHalfFloat(Math.min(b[E+0]*F,65504)),T[P+1]=so.toHalfFloat(Math.min(b[E+1]*F,65504)),T[P+2]=so.toHalfFloat(Math.min(b[E+2]*F,65504)),T[P+3]=so.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let x=f(m),_=x.width,M=x.height,y=d(m.subarray(m.pos),_,M),S,w,g;switch(this.type){case _i:g=y.length/4;let b=new Float32Array(g*4);for(let T=0;T<g;T++)p(y,T*4,b,T*4);S=b,w=_i;break;case fn:g=y.length/4;let E=new Uint16Array(g*4);for(let T=0;T<g;T++)v(y,T*4,E,T*4);S=E,w=fn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:M,data:S,header:x.string,gamma:x.gamma,exposure:x.exposure,type:w,colorSpace:On,minFilter:Wt,magFilter:Wt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u2=new Dr(-1,1,1,-1,0,1),Hg=class extends Rt{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},h2=new Hg,ir=class{constructor(e){this._mesh=new dt(h2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,u2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tl=class extends Li{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ii.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Iu=class extends Li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wd=class extends Li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Td=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tl(nr),this.copyPass.material.blending=Yn,this.timer=new cu}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Iu!==void 0&&(o instanceof Iu?n=!0:o instanceof wd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lu=class extends Li{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var ev={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var El=class i extends Li{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new xn(r,o,{type:fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new xn(r,o,{type:fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ev;this.highPassUniforms=Ii.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ii.clone(nr.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:js,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new zn,this._fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};El.BlurDirectionX=new se(1,0);El.BlurDirectionY=new se(0,1);var Nu={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ce},cameraProjectionMatrixInverse:{value:new Ce},cameraWorldMatrix:{value:new Ce},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Du={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ed={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function tv(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=f2(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Qn(s,e,e);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}function f2(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Uu={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Vg(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new Ce},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Vg(i,e,t){let n=d2(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function d2(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new D(Math.cos(r),Math.sin(r),o))}return n}var Ad=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,p=e-f,v=t-d,m,x;p>v?(m=1,x=0):(m=0,x=1);let _=p-m+u,M=v-x+u,y=p-1+2*u,S=v-1+2*u,w=l&255,g=c&255,b=this.perm[w+this.perm[g]]%12,E=this.perm[w+m+this.perm[g+x]]%12,T=this.perm[w+1+this.perm[g+1]]%12,P=.5-p*p-v*v;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[b],p,v));let R=.5-_*_-M*M;R<0?s=0:(R*=R,s=R*R*this._dot(this.grad3[E],_,M));let F=.5-y*y-S*S;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[T],y,S)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(u+h+f)*d,v=u-p,m=h-p,x=f-p,_=e-v,M=t-m,y=n-x,S,w,g,b,E,T;_>=M?M>=y?(S=1,w=0,g=0,b=1,E=1,T=0):_>=y?(S=1,w=0,g=0,b=1,E=0,T=1):(S=0,w=0,g=1,b=1,E=0,T=1):M<y?(S=0,w=0,g=1,b=0,E=1,T=1):_<y?(S=0,w=1,g=0,b=0,E=1,T=1):(S=0,w=1,g=0,b=1,E=1,T=0);let P=_-S+d,R=M-w+d,F=y-g+d,I=_-b+2*d,U=M-E+2*d,B=y-T+2*d,V=_-1+3*d,te=M-1+3*d,W=y-1+3*d,Z=u&255,Q=h&255,pe=f&255,$=this.perm[Z+this.perm[Q+this.perm[pe]]]%12,G=this.perm[Z+S+this.perm[Q+w+this.perm[pe+g]]]%12,re=this.perm[Z+b+this.perm[Q+E+this.perm[pe+T]]]%12,fe=this.perm[Z+1+this.perm[Q+1+this.perm[pe+1]]]%12,ge=.6-_*_-M*M-y*y;ge<0?s=0:(ge*=ge,s=ge*ge*this._dot3(this.grad3[$],_,M,y));let ee=.6-P*P-R*R-F*F;ee<0?r=0:(ee*=ee,r=ee*ee*this._dot3(this.grad3[G],P,R,F));let le=.6-I*I-U*U-B*B;le<0?o=0:(le*=le,o=le*le*this._dot3(this.grad3[re],I,U,B));let De=.6-V*V-te*te-W*W;return De<0?a=0:(De*=De,a=De*De*this._dot3(this.grad3[fe],V,te,W)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,p,v=(e+t+n+s)*l,m=Math.floor(e+v),x=Math.floor(t+v),_=Math.floor(n+v),M=Math.floor(s+v),y=(m+x+_+M)*c,S=m-y,w=x-y,g=_-y,b=M-y,E=e-S,T=t-w,P=n-g,R=s-b,F=E>T?32:0,I=E>P?16:0,U=T>P?8:0,B=E>R?4:0,V=T>R?2:0,te=P>R?1:0,W=F+I+U+B+V+te,Z=o[W][0]>=3?1:0,Q=o[W][1]>=3?1:0,pe=o[W][2]>=3?1:0,$=o[W][3]>=3?1:0,G=o[W][0]>=2?1:0,re=o[W][1]>=2?1:0,fe=o[W][2]>=2?1:0,ge=o[W][3]>=2?1:0,ee=o[W][0]>=1?1:0,le=o[W][1]>=1?1:0,De=o[W][2]>=1?1:0,Ue=o[W][3]>=1?1:0,$e=E-Z+c,Qe=T-Q+c,he=P-pe+c,Te=R-$+c,Se=E-G+2*c,ke=T-re+2*c,Pe=P-fe+2*c,at=R-ge+2*c,qe=E-ee+3*c,gt=T-le+3*c,Mt=P-De+3*c,Lt=R-Ue+3*c,H=E-1+4*c,mn=T-1+4*c,mt=P-1+4*c,Vt=R-1+4*c,Ee=m&255,en=x&255,je=_&255,nt=M&255,O=a[Ee+a[en+a[je+a[nt]]]]%32,C=a[Ee+Z+a[en+Q+a[je+pe+a[nt+$]]]]%32,X=a[Ee+G+a[en+re+a[je+fe+a[nt+ge]]]]%32,ye=a[Ee+ee+a[en+le+a[je+De+a[nt+Ue]]]]%32,ue=a[Ee+1+a[en+1+a[je+1+a[nt+1]]]]%32,Me=.6-E*E-T*T-P*P-R*R;Me<0?u=0:(Me*=Me,u=Me*Me*this._dot4(r[O],E,T,P,R));let Ae=.6-$e*$e-Qe*Qe-he*he-Te*Te;Ae<0?h=0:(Ae*=Ae,h=Ae*Ae*this._dot4(r[C],$e,Qe,he,Te));let ne=.6-Se*Se-ke*ke-Pe*Pe-at*at;ne<0?f=0:(ne*=ne,f=ne*ne*this._dot4(r[X],Se,ke,Pe,at));let oe=.6-qe*qe-gt*gt-Mt*Mt-Lt*Lt;oe<0?d=0:(oe*=oe,d=oe*oe*this._dot4(r[ye],qe,gt,Mt,Lt));let be=.6-H*H-mn*mn-mt*mt-Vt*Vt;return be<0?p=0:(be*=be,p=be*be*this._dot4(r[ue],H,mn,mt,Vt)),27*(u+h+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Fu=class i extends Li{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=tv(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new xn(this.width,this.height,{type:fn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new hn({defines:Object.assign({},Nu.defines),uniforms:Ii.clone(Nu.uniforms),vertexShader:Nu.vertexShader,fragmentShader:Nu.fragmentShader,blending:Yn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new nu,this.normalMaterial.blending=Yn,this.pdMaterial=new hn({defines:Object.assign({},Uu.defines),uniforms:Ii.clone(Uu.uniforms),vertexShader:Uu.vertexShader,fragmentShader:Uu.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new hn({defines:Object.assign({},Du.defines),uniforms:Ii.clone(Du.uniforms),vertexShader:Du.vertexShader,fragmentShader:Du.fragmentShader,blending:Yn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new hn({uniforms:Ii.clone(nr.uniforms),vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hu,blendDst:ra,blendEquation:hs,blendSrcAlpha:uu,blendDstAlpha:ra,blendEquationAlpha:hs}),this.blendMaterial=new hn({uniforms:Ii.clone(Ed.uniforms),vertexShader:Ed.vertexShader,fragmentShader:Ed.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Tf,blendSrc:hu,blendDst:ra,blendEquation:hs,blendSrcAlpha:uu,blendDstAlpha:ra,blendEquationAlpha:hs}),this._fsQuad=new ir(null),this._originalClearColor=new Fe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Es;s.format=Is,s.type=Fr,this.normalRenderTarget=new xn(this.width,this.height,{minFilter:gn,magFilter:gn,type:fn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Vg(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ad,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Qn(s,e,e,yi,xi);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}};Fu.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ou={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rd=class extends Li{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ii.clone(Ou.uniforms),this.material=new ul({name:Ou.name,uniforms:this.uniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===du?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce=(i,e,t)=>new D(i,e,t),sr=Math.PI,p2=.26,Al=.53,nv=[1.77,-1.42],po=class{constructor(){this.g=[]}add(e,t,n=1){t&&e.applyMatrix4(t),e=e.index?e.toNonIndexed():e;let s=e.attributes.position.count,r=new Float32Array(s*3),o=e.attributes.position;for(let a=0;a<s;a++){let l=n*(.86+.14*Math.min(1,Math.max(0,(o.getY(a)-.25)/.9)));r[a*3]=r[a*3+1]=r[a*3+2]=l}e.setAttribute("color",new nn(r,3));for(let a of Object.keys(e.attributes))["position","normal","uv","color"].includes(a)||e.deleteAttribute(a);return this.g.push(e),this}frame(e,t){let n=t.clone().sub(e).normalize(),s=Math.abs(n.y)>.97?ce(1,0,0):ce(0,1,0),r=ce().crossVectors(s,n).normalize(),o=ce().crossVectors(n,r);return new Ce().makeBasis(r,o,n).setPosition(e.clone().add(t).multiplyScalar(.5))}bar(e,t,n,s,r,o=.9){let a=e.distanceTo(t),l=new kn(n,s,a),c=l.attributes.normal,u=l.attributes.position,h=l.attributes.uv,f=(e.x*3.7+e.z*1.9+e.y)%1;for(let d=0;d<u.count;d++){let p=Math.abs(c.getX(d))>.5?0:Math.abs(c.getY(d))>.5?1:2;h.setXY(d,(p===2?u.getX(d):u.getZ(d))*o+f,(p===1?u.getX(d):u.getY(d))*o+f*.6)}return this.add(l,this.frame(e,t),r)}tube(e,t,n,s,r=8,o=n){let a=new As(o,n,e.distanceTo(t),r,1);return a.rotateX(sr/2),this.add(a,this.frame(e,t),s)}spike(e,t,n,s=1.25){return this.tube(e,t,n,s,7,.004)}rivet(e,t,n,s=.017,r=1.35){let o=new eu(s,0);return this.add(o,new Ce().makeTranslation(e,t,n),r)}mesh(e){let t=new dt(Yy(this.g),e);return t.castShadow=t.receiveShadow=!0,t}};function iv(i){let e=new po,t=Al,n=.4,s=[[.3,-.17],[.4,-.2],[.485,-.2],[t-.02,-.165],[t-.02,.165],[.485,.2],[.4,.2],[.3,.17]].map(([a,l])=>new se(a,l)),r=new Ce().makeRotationX(sr/2);e.add(new Qo(s,30),r.clone(),.045);for(let a=0;a<22;a++)for(let l of[-1,1]){let c=(a+(l>0?.5:0))/22*sr*2,u=new kn(.05,.085,.17);u.rotateY(l*.28),u.translate(0,t-.004,l*.105),e.add(u,new Ce().makeRotationZ(c),.065);let h=new kn(.05,.075,.03);h.translate(0,t-.055,l*.2),e.add(h,new Ce().makeRotationZ(c),.055)}let o=i*.12;for(let[a,l,c,u]of[[.31,o-i*.03,.03,.05],[.12,o+i*.045,.12,.12]]){let h=new As(a,a,c,a>.2?24:12);e.add(h,r.clone().setPosition(0,0,l),u)}e.add(new ea(.305,.022,6,26).translate(0,0,i*.175),null,.15);for(let a=0;a<10;a++){let l=a/10*sr*2;e.rivet(Math.cos(l)*.255,Math.sin(l)*.255,o,.022,.2),a%2===0&&e.bar(ce(Math.cos(l)*.1,Math.sin(l)*.1,o+i*.012),ce(Math.cos(l)*.29,Math.sin(l)*.29,o+i*.03),.06,.07,.11)}return e.spike(ce(0,0,o+i*.1),ce(0,0,o+i*.27),.05,.7),e}function sv({body:i,rust:e,jerry:t,gun:n}){let s=new St,r=p2;i.position.y+=r,i.rotation.y+=sr/2,s.add(i),i.traverse(g=>{if(!g.isMesh)return;let b=g.material.name;if(b==="tyre"){g.visible=!1;return}g.material=g.material.clone();let E=g.material;b==="carpaint"?(E.color.setRGB(.1,.105,.088),E.roughness=.82,E.metalness=.12,E.map=null,E.normalMap=null,E.envMapIntensity=.8,"clearcoat"in E&&(E.clearcoat=0)):b==="windows_glass"&&(E.color.setRGB(.02,.025,.025),E.transparent=!0,E.opacity=.82,E.roughness=.25),g.castShadow=g.receiveShadow=!0});let o=new po,a=new po,l=()=>.85+Math.random()*.4;for(let g of[-1,1]){let b=ce(3.38,.66,0),E=ce(2.86,.66,g*1.26);o.bar(b,E,.045,.62,1.05),o.bar(ce(3.46,.3,0),ce(2.92,.3,g*1.29),.07,.12,1.25),o.bar(ce(3.36,.99,0),ce(2.84,.99,g*1.27),.09,.05,.8);for(let R=0;R<5;R++){let F=.08+R*.21,I=b.clone().lerp(E,F);a.bar(ce(I.x+.035,.36,I.z),ce(I.x+.035,.97,I.z),.05,.045,.8),o.spike(ce(I.x,.93,I.z),ce(I.x+.4,1,I.z+g*.06),.042),o.spike(ce(I.x,.5,I.z),ce(I.x+.3,.46,I.z+g*.05),.036)}a.bar(ce(2.45,.62,g*.6),ce(3,.62,g*.62),.09,.12),a.bar(ce(2.45,.95,g*.6),ce(2.95,.8,g*.62),.06,.06),a.tube(ce(2.72,.6,g*.34),ce(2.72,1.5,g*.34),.042),a.tube(ce(2.7,.7,g*.82),ce(2.66,1.46,g*.8),.042),a.tube(ce(2.72,1.5,0),ce(2.66,1.48,g*.82),.045),a.tube(ce(2.74,1.22,0),ce(2.69,1.22,g*.84),.032),a.tube(ce(2.66,1.48,g*.82),ce(1.55,1.56,g*.93),.036);for(let R=0;R<5;R++)a.tube(ce(2.7,1.02,g*(.42+R*.08)),ce(2.68,1.46,g*(.42+R*.08)),.01,1,5);o.bar(ce(1,1.565,g*.4),ce(2.25,1.5,g*.4),.62,.025,l());for(let R=0;R<6;R++)for(let F of[-.27,.27])o.rivet(1.06+R*.23,1.578-R*.012,g*.4+F);for(let R of nv)for(let F=0;F<8;F++){let I=sr*(.05+F*.115),U=sr*(.05+(F+1)*.115),B=Al+.115;o.bar(ce(R+Math.cos(I)*B,Al+Math.sin(I)*B,g*1.045),ce(R+Math.cos(U)*B,Al+Math.sin(U)*B,g*1.045),.46,.022,.62);let V=(I+U)/2;o.rivet(R+Math.cos(V)*(B-.02),Al+Math.sin(V)*(B-.02),g*1.28,.016)}let T=[-.76,-.13,.5,1.12];for(let R=0;R<3;R++){let F=1+R%2*.02,I=g*(1+R%2*.018),U=l();o.bar(ce(T[R],F,I),ce(T[R+1]+.03,F,I),.028,.68,U);for(let B=0;B<4;B++)for(let V of[-.3,.3])o.rivet(T[R]+.06+B*.17,F+V,I+g*.016)}a.bar(ce(-.76,.98,g*1.04),ce(1.15,.98,g*1.04),.03,.07,.9);let P=(R,F)=>ce(R-F*.02,1.45+F*.5,g*(1-F*.26));for(let R=0;R<9;R++){let F=-.86+R*.21;a.tube(P(F,0),P(Math.min(F,.95-0),1-Math.max(0,F-.55)*.75),.012,1,5)}for(let R of[.12,.45,.8])a.bar(P(-.92,R),P(1-Math.max(0,R-.2)*.62,R),.018,.035);o.bar(P(-.92,.22),P(-.28,.22),.022,.28,1.1),a.tube(ce(-.74,.52,g*1.13),ce(1.1,.52,g*1.13),.055),a.tube(ce(-.74,.4,g*1),ce(1.1,.4,g*1),.04);for(let R=0;R<6;R++){let F=-.6+R*.31;o.spike(ce(F,.52,g*1.13),ce(F+.03,.5,g*1.4),.034),R%2&&a.bar(ce(F,.52,g*1.13),ce(F,.56,g*.8),.05,.05)}a.tube(ce(-.98,2.15,g*.64),ce(.3,2.15,g*.64),.03);for(let R of[-.9,-.3,.25])a.tube(ce(R,2,g*.62),ce(R,2.15,g*.64),.022);a.tube(ce(.3,2.15,g*.64),ce(1.18,1.62,g*.9),.032),a.tube(ce(-1.08,1.45,g*.84),ce(-1.08,2.12,g*.68),.036),a.tube(ce(-1.08,2.12,g*.68),ce(-2.55,1.78,g*.84),.036),a.tube(ce(-2.55,1.45,g*.86),ce(-2.55,1.78,g*.84),.036),a.tube(ce(-1.8,1.45,g*.87),ce(-1.8,1.955,g*.765),.028),a.tube(ce(-1.12,1.7,g*.79),ce(-2.55,1.62,g*.85),.022),a.tube(ce(-1.12,1.48,g*.86),ce(-1.8,1.95,g*.77),.02),o.bar(ce(-1.15,1.18,g*1.02),ce(-.98,1.18,g*1.02),.03,.5,.9),o.tube(ce(-1.2,.95,g*1.04),ce(-1.2,2.32,g*1),.052,.8,10),o.tube(ce(-1.2,2.3,g*1),ce(-1.36,2.5,g*1.02),.054,.75,10);for(let R of[1.25,1.75])a.tube(ce(-1.2,R,g*1.05),ce(-1.2,R+.03,g*1.05),.064,1,10);o.bar(ce(-2.76,1.12,g*.05),ce(-2.76,1.12,g*.92),.03,.56,l());for(let R=0;R<4;R++)for(let F of[-.24,.24])o.rivet(-2.785,1.12+F,g*(.12+R*.25));a.tube(ce(-2.8,.72,0),ce(-2.74,.72,g*1.05),.06),a.bar(ce(-2.3,.74,g*.5),ce(-2.8,.72,g*.5),.09,.1);for(let R=0;R<4;R++)o.spike(ce(-2.8,.72,g*(.2+R*.26)),ce(-3.08,.7,g*(.2+R*.27)),.036)}let c=(g,b)=>ce(1.5-g*.86,1.5+g*.47,b*(1-g*.16));for(let g=-6;g<=6;g++)a.tube(c(.02,g*.115),c(.98,g*.115),.012,1,5);for(let g of[.08,.5,.92])a.bar(c(g,-.78),c(g,.78),.022,.03);o.bar(c(.24,.1),c(.24,.8),.3,.022,1.1),o.bar(c(.86,-.74),c(.86,.74),.16,.02,.9);for(let g of[-.85,-.55,.02,.3])a.tube(ce(g,2.15,-.64),ce(g,2.15,.64),.024);a.tube(ce(1.55,1.42,1.04),ce(1.2,1.55,1.03),.05,1,10),a.tube(ce(1.2,1.55,1.03),ce(.72,2.12,.8),.05,1,10),a.tube(ce(.72,2.1,.8),ce(.72,2.36,.8),.05,1,10),a.bar(ce(.66,2.36,.8),ce(.86,2.36,.8),.13,.12),a.bar(ce(.42,2.24,-.62),ce(.42,2.24,.62),.1,.13);let u=new po;for(let g=0;g<6;g++){let b=new As(.056,.056,.02,14);b.rotateZ(sr/2),u.add(b,new Ce().makeTranslation(.478,2.24,-.5+g*.2),1),a.tube(ce(.462,2.24,-.5+g*.2),ce(.474,2.24,-.5+g*.2),.066,1,14)}for(let g=-3;g<=3;g++)a.tube(ce(-1.08,1.5,g*.18),ce(-1.08,2.1,g*.18),.014,1,5);a.tube(ce(-1.08,2.12,-.68),ce(-1.08,2.12,.68),.036),a.tube(ce(-2.55,1.78,-.84),ce(-2.55,1.78,.84),.036);let h=new Jt({map:e,color:9275779,vertexColors:!0,roughness:.68,metalness:.35,envMapIntensity:.9}),f=new Jt({color:2829357,vertexColors:!0,roughness:.5,metalness:.55,envMapIntensity:1}),d=new Jt({color:6974058,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),p=new Jt({color:14209728,roughness:.2,emissive:16769712,emissiveIntensity:.05});s.add(o.mesh(h),a.mesh(f),u.mesh(p));let v=[],m=iv(1).mesh(d).geometry,x=iv(-1).mesh(d).geometry;for(let g of nv)for(let b of[-1,1]){let E=new dt(b>0?m:x,d);E.castShadow=E.receiveShadow=!0,E.position.set(g,Al,b*.99),E.name="wheel",s.add(E),v.push(E)}let _=new dt(m,d);_.position.set(-1.42,1.62,0),_.rotation.set(0,sr/2,0),_.rotateX(.12),_.castShadow=!0,s.add(_);for(let g of[-.62,.62]){let b=t();b.position.set(-2.92,.92,g),b.rotation.y=sr/2,s.add(b)}let M=new St,y=new po,S=new po;M.position.set(-.28,2.15,0),y.tube(ce(0,-.02,0),ce(0,.05,0),.27,1,20),y.tube(ce(0,.05,0),ce(0,.3,0),.045,1,10),y.bar(ce(-.16,.31,0),ce(.2,.31,0),.09,.05);for(let g of[-1,1]){S.bar(ce(.3,.42,g*.09),ce(.22,.42,g*.4),.02,.52,1);for(let b of[-.2,.2])S.rivet(.3,.42+b,g*.14);y.bar(ce(0,.3,g*.05),ce(.24,.3,g*.22),.03,.03)}y.bar(ce(-.05,.3,-.2),ce(.12,.3,-.2),.17,.16,1.3);let w=new St;return w.position.set(0,.42,0),w.add(n),M.add(y.mesh(f),S.mesh(h),w),s.add(M),{root:s,w:v,tu:M,pit:w,lens:p}}var op={};LM(op,{AS:()=>tp,BOSQUE:()=>Gl,BR:()=>Us,CAMPO:()=>k2,GALPON:()=>H2,MODS:()=>Ui,PUEBLO:()=>ep,PUENTE:()=>cr,R:()=>Un,S:()=>ln,SIDE:()=>s1,TU:()=>an,TUNEL:()=>Fs,TW:()=>ns,WATER:()=>i1,Z0:()=>ri,assign:()=>x0,begin:()=>ip,cast:()=>bo,collide:()=>Os,corr:()=>Gr,first:()=>ql,ground:()=>ms,height:()=>Wl,inTunnel:()=>Zl,insts:()=>Qt,mod:()=>rp,moved:()=>is,onPad:()=>Jd,order:()=>t1,pads:()=>lr,recycle:()=>M0,reseed:()=>Yl,rnd:()=>Di,roadX:()=>_a,roadY:()=>V2,roadYaw:()=>G2,seed:()=>vo,seq:()=>$u,sh:()=>sp,slot:()=>ur,solid:()=>hr,started:()=>np,terrain:()=>v0,tex:()=>ii,tiles:()=>Mo,towerModel:()=>b0,veg:()=>Hr,vegetation:()=>S0,water:()=>r1,wet:()=>Kl});var Rl=Math.pow(2,-24),Bu=Symbol("SKIP_GENERATION"),Cd={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Bu]:!1};function on(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function zu(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function Gg(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],r=e[i+2*n+1],o=s-r,a=s+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Pd(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}function Ft(i,e){return e[i+15]===65535}function Yt(i,e){return e[i+6]}function sn(i,e){return e[i+14]}function Xt(i){return i+8}function qt(i,e){let t=e[i+6];return i+t*8}function Cl(i,e){return e[i+7]}function Id(i,e,t,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,p=-1/0,v=-1/0,m=-1/0,x=i.offset||0;for(let _=(e-x)*6,M=(e+t-x)*6;_<M;_+=6){let y=i[_+0],S=i[_+1],w=y-S,g=y+S;w<r&&(r=w),g>l&&(l=g),y<h&&(h=y),y>p&&(p=y);let b=i[_+2],E=i[_+3],T=b-E,P=b+E;T<o&&(o=T),P>c&&(c=P),b<f&&(f=b),b>v&&(v=b);let R=i[_+4],F=i[_+5],I=R-F,U=R+F;I<a&&(a=I),U>u&&(u=U),R<d&&(d=R),R>m&&(m=R)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=p,s[4]=v,s[5]=m}var or=8,Xg=8,Wg=new Int32Array(or),rr=new Float32Array(or*6),Pl=new Float32Array(or*6),Ns=new Float32Array(6),Ld=new Float32Array(6),mo=new Int32Array(Xg),ov=new Float32Array(Xg*6);function x2(i,e,t,n){for(let s=0;s<3;s++){let r=e[i+2*s],o=e[i+2*s+1],a=r-o,l=r+o;a<t[n+s]&&(t[n+s]=a),l>t[n+s+3]&&(t[n+s+3]=l)}}function av(i,e){let t=i[e+3]-i[e],n=i[e+4]-i[e+1],s=i[e+5]-i[e+2];return 2*(t*n+n*s+s*t)}function lv(i,e,t,n,s,r){let o=-1,a=0;if(r===0)o=zu(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=zu(i),o!==-1&&(a=_2(t,n,s,o));else if(r===2){let l=Pd(i),c=1.25*s,u=t.offset||0,h=(n-u)*6,f=(n+s-u)*6;for(let d=0;d<3;d++){let p=e[d],x=(e[d+3]-p)/or;if(s<Xg){for(let _=0;_<s;_++){let M=h+_*6,y=t[M+2*d],S=_;for(;S>0&&t[mo[S-1]+2*d]>y;)mo[S]=mo[S-1],S--;mo[S]=M}for(let _=0;_<3;_++)Ns[_]=1/0,Ns[_+3]=-1/0,Ld[_]=1/0,Ld[_+3]=-1/0;for(let _=s-1;_>=0;_--)Gg(mo[_],t,Ld),ov.set(Ld,_*6);for(let _=0;_<s-1;_++){Gg(mo[_],t,Ns);let M=t[mo[_+1]+2*d];if(t[mo[_]+2*d]===M)continue;let y=_+1,S=s-y,w=Pd(Ns)/l,g=av(ov,y*6)/l,b=1+1.25*(w*y+g*S);b<c&&(o=d,c=b,a=M)}}else{for(let y=0;y<or;y++){Wg[y]=0;for(let S=0;S<3;S++)rr[y*6+S]=1/0,rr[y*6+S+3]=-1/0}for(let y=h;y<f;y+=6){let g=~~((t[y+2*d]-p)/x);g>=or&&(g=or-1),Wg[g]++,x2(y,t,rr,g*6)}let _=(or-1)*6;for(let y=0;y<6;y++)Pl[_+y]=rr[_+y];for(let y=or-2;y>=0;y--){let S=y*6,w=S+6;for(let g=0;g<3;g++)Pl[S+g]=Math.min(rr[S+g],Pl[w+g]),Pl[S+g+3]=Math.max(rr[S+g+3],Pl[w+g+3])}let M=0;for(let y=0;y<or-1;y++){let S=y*6,w=Wg[y];if(w!==0)for(let P=0;P<3;P++)M===0?(Ns[P]=rr[S+P],Ns[P+3]=rr[S+P+3]):(Ns[P]=Math.min(Ns[P],rr[S+P]),Ns[P+3]=Math.max(Ns[P+3],rr[S+P+3]));M+=w;let g=0,b=0;M!==0&&(g=Pd(Ns)/l);let E=s-M;E!==0&&(b=av(Pl,S+6)/l);let T=1+1.25*(g*M+b*E);T<c&&(o=d,c=T,a=p+x+y*x)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,e,t,n,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function _2(i,e,t,n){let s=0,r=i.offset;for(let o=e,a=e+t;o<a;o++)s+=i[(o-r)*6+n*2];return s/t}function cv(i,e,t,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+c]<l;)o++;for(;o<=a&&t[(a-u)*6+c]>=l;)a--;if(o<a){for(let h=0;h<e;h++){let f=i[o*e+h];i[o*e+h]=i[a*e+h],i[a*e+h]=f}for(let h=0;h<6;h++){let f=o-u,d=a-u,p=t[f*6+h];t[f*6+h]=t[d*6+h],t[d*6+h]=p}o++,a--}else return o}}var y2=Math.pow(2,32),Il=new Float32Array(6),Nd=new Float32Array(6);function v2(i,e,t,n,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:f=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,v=f?SharedArrayBuffer:ArrayBuffer,m=new v(32*Math.max(1,2*Math.ceil(n)-1)),x=new Float32Array(m),_=new Uint32Array(m),M=new Uint16Array(m),y=0,S=!1;return Id(e,t,n,Il,Nd),b(t,n,0),m.slice(0,y*32);function w(E){h&&h((E-r.offset)/r.count)}function g(E,T,P){let R=E*2;_[E+6]=T,M[R+14]=P,M[R+15]=65535,w(T+P)}function b(E,T,P){let R=y++,F=R*8;x.set(Il,F),!S&&P>=o&&(S=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let I=T>c;if(T<=l&&!I||P>=o){g(F,E,T);return}let U=lv(Il,Nd,e,E,T,u),B=U.axis===-1?-1:cv(d,p,e,E,T,U);if(U.axis===-1||B===E||B===E+T){if(!I){g(F,E,T);return}U.axis=Math.max(0,zu(Il)),B=E+Math.max(1,Math.floor(T/2))}_[F+7]=U.axis;let V=B-E;Id(e,E,V,Il,Nd),b(E,V,P+1);let te=y-R;if(te>y2)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[F+6]=te;let W=T-V;Id(e,B,W,Il,Nd),b(B,W,P+1)}}function uv(i,e){let t=i.getRootRanges(e.range),n=t[0],s=t[t.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=t.map(a=>v2(i,o,a.offset,a.count,e,r))}var go=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var qg=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Ct=new qg;var xo,Nl,Ll=[],Dd=new go(()=>new ft);function hv(i,e,t,n,s,r){xo=Dd.getPrimitive(),Nl=Dd.getPrimitive(),Ll.push(xo,Nl),Ct.setBuffer(i._roots[e]);let o=Yg(0,i.geometry,t,n,s,r);Ct.clearBuffer(),Dd.releasePrimitive(xo),Dd.releasePrimitive(Nl),Ll.pop(),Ll.pop();let a=Ll.length;return a>0&&(Nl=Ll[a-1],xo=Ll[a-2]),o}function Yg(i,e,t,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Ct,u=i*2;if(Ft(u,l)){let f=Yt(i,c),d=sn(u,l);return on(i,a,xo),n(f,d,!1,o,r+i/8,xo)}else{let T=function(R){let{uint16Array:F,uint32Array:I}=Ct,U=R*2;for(;!Ft(U,F);)R=Xt(R),U=R*2;return Yt(R,I)},P=function(R){let{uint16Array:F,uint32Array:I}=Ct,U=R*2;for(;!Ft(U,F);)R=qt(R,I),U=R*2;return Yt(R,I)+sn(U,F)},f=Xt(i),d=qt(i,c),p=f,v=d,m,x,_,M;if(s&&(_=xo,M=Nl,on(p,a,_),on(v,a,M),m=s(_),x=s(M),x<m)){p=d,v=f;let R=m;m=x,x=R,_=M}_||(_=xo,on(p,a,_));let y=Ft(p*2,l),S=t(_,y,m,o+1,r+p/8),w;if(S===2){let R=T(p),I=P(p)-R;w=n(R,I,!0,o+1,r+p/8,_)}else w=S&&Yg(p,e,t,n,s,r,o+1);if(w)return!0;M=Nl,on(v,a,M);let g=Ft(v*2,l),b=t(M,g,x,o+1,r+v/8),E;if(b===2){let R=T(v),I=P(v)-R;E=n(R,I,!0,o+1,r+v/8,M)}else E=b&&Yg(v,e,t,n,s,r,o+1);return!!E}}var ku=new Ct.constructor,Ud=new Ct.constructor,_o=new go(()=>new ft),Dl=new ft,Ul=new ft,Kg=new ft,$g=new ft,jg=!1;function fv(i,e,t,n){if(jg)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");jg=!0;let s=i._roots,r=e._roots,o,a=0,l=0,c=new Ce().copy(t).invert();for(let u=0,h=s.length;u<h;u++){ku.setBuffer(s[u]),l=0;let f=_o.getPrimitive();on(0,ku.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(Ud.setBuffer(r[d]),o=Ds(0,0,t,c,n,a,l,0,0,f),Ud.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(_o.releasePrimitive(f),ku.clearBuffer(),a+=s[u].byteLength/32,o)break}return jg=!1,o}function Ds(i,e,t,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=Ud,f=ku):(h=ku,f=Ud);let d=h.float32Array,p=h.uint32Array,v=h.uint16Array,m=f.float32Array,x=f.uint32Array,_=f.uint16Array,M=i*2,y=e*2,S=Ft(M,v),w=Ft(y,_),g=!1;if(w&&S)u?g=s(Yt(e,x),sn(e*2,_),Yt(i,p),sn(i*2,v),l,o+e/8,a,r+i/8):g=s(Yt(i,p),sn(i*2,v),Yt(e,x),sn(e*2,_),a,r+i/8,l,o+e/8);else if(w){let b=_o.getPrimitive();on(e,m,b),b.applyMatrix4(t);let E=Xt(i),T=qt(i,p);on(E,d,Dl),on(T,d,Ul);let P=b.intersectsBox(Dl),R=b.intersectsBox(Ul);g=P&&Ds(e,E,n,t,s,o,r,l,a+1,b,!u)||R&&Ds(e,T,n,t,s,o,r,l,a+1,b,!u),_o.releasePrimitive(b)}else{let b=Xt(e),E=qt(e,x);on(b,m,Kg),on(E,m,$g);let T=c.intersectsBox(Kg),P=c.intersectsBox($g);if(T&&P)g=Ds(i,b,t,n,s,r,o,a,l+1,c,u)||Ds(i,E,t,n,s,r,o,a,l+1,c,u);else if(T)if(S)g=Ds(i,b,t,n,s,r,o,a,l+1,c,u);else{let R=_o.getPrimitive();R.copy(Kg).applyMatrix4(t);let F=Xt(i),I=qt(i,p);on(F,d,Dl),on(I,d,Ul);let U=R.intersectsBox(Dl),B=R.intersectsBox(Ul);g=U&&Ds(b,F,n,t,s,o,r,l,a+1,R,!u)||B&&Ds(b,I,n,t,s,o,r,l,a+1,R,!u),_o.releasePrimitive(R)}else if(P)if(S)g=Ds(i,E,t,n,s,r,o,a,l+1,c,u);else{let R=_o.getPrimitive();R.copy($g).applyMatrix4(t);let F=Xt(i),I=qt(i,p);on(F,d,Dl),on(I,d,Ul);let U=R.intersectsBox(Dl),B=R.intersectsBox(Ul);g=U&&Ds(E,F,n,t,s,o,r,l,a+1,R,!u)||B&&Ds(E,I,n,t,s,o,r,l,a+1,R,!u),_o.releasePrimitive(R)}}return g}var Fd=new class{constructor(){let i=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=t=new Uint16Array(i),this.uint32Array=e=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!Ft(o,t);)r=Xt(r),o=r*2;return Yt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!Ft(o,t);)r=qt(r,e),o=r*2;return Yt(r,e)+sn(o,t)};let s=(r,o,a)=>{let l=o*2,c=Ft(l,t);if(!r(a,c,o)&&!c){let h=Xt(o),f=qt(o,e);s(r,h,a+1),s(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=e[l+6],h=t[c+14];return r(o,a,new Float32Array(i,l*4,6),u,h)}else{let c=Cl(l,e);return r(o,a,new Float32Array(i,l*4,6),c)}})}}};var dv="0.10.1";var pv=new ft,Fl=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=dv);var Od=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Cd,...e},uv(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let h=e,f=e+t;h<f;h++){this.writePrimitiveBounds(h,Fl,0);let[d,p,v,m,x,_]=Fl;d<r&&(r=d),m>l&&(l=m),p<o&&(o=p),x>c&&(c=x),v<a&&(a=v),_>u&&(u=_)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(e,t,n){let s=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,Fl,0);let[a,l,c,u,h,f]=Fl,d=(a+u)/2,p=(l+h)/2,v=(c+f)/2,m=(u-a)/2,x=(h-l)/2,_=(f-c)/2,M=(r-s)*6;n[M+0]=d,n[M+1]=m+(Math.abs(d)+m)*Rl,n[M+2]=p,n[M+3]=x+(Math.abs(p)+x)*Rl,n[M+4]=v,n[M+5]=_+(Math.abs(v)+_)*Rl}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){let n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,s=t.length;n<s;n++)t[n]+=e}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,h=2*u;Ft(h,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){Fd.setBVH(this,t),Fd.traverse(e),Fd.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,h=u*2;if(Ft(h,o)){let d=Yt(u,r),p=sn(h,o);this.writePrimitiveRangeBounds(d,p,Fl,0),a.set(Fl,u)}else{let d=Xt(u),p=qt(u,r);for(let v=0;v<3;v++){let m=a[d+v],x=a[d+v+3],_=a[p+v],M=a[p+v+3];a[u+v]=m<_?m:_,a[u+v+3]=x>M?x:M}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{on(0,new Float32Array(n),pv),e.union(pv)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let h=s;s=(f,d,p,v,m)=>h(f,d,p,v,m)?!0:a(f,d,this,r,p,v,o)}else s||(r?s=(h,f,d,p)=>a(h,f,this,r,d,p,o):s=(h,f,d)=>d);let l=!1,c=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(l=hv(this,h,n,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:s}=n;return fv(this,e,t,s)}};function mv(){return typeof SharedArrayBuffer<"u"}function Jg(i){return i.index?i.index.count:i.attributes.position.count}function yo(i){return Jg(i)/3}function b2(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function gv(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=b2(t,n);i.setIndex(new nn(s,1));for(let r=0;r<t;r++)s[r]=r}}function S2(i,e,t){let n=Jg(i)/t,s=e||i.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function w2(i,e){return i.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Qg(i,e,t){let n=S2(i,e,t),s=w2(i,t);if(!s.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=Jg(i)/t,c=[];for(let f of s){let{offset:d,count:p}=f,v=d,m=isFinite(p)?p:l-d,x=d+m;v<a&&x>o&&(c.push({pos:Math.max(o,v),isStart:!0}),c.push({pos:Math.min(a,x),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let u=0,h=null;for(let f of c){let d=f.pos;u!==0&&d!==h&&r.push({offset:h,count:d-h}),u+=f.isStart?1:-1,h=d}return r}function T2(i,e){let t=i[i.length-1],n=t.offset+t.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<i.length;c++){let{offset:u,count:h}=i[c];for(let f=0;f<h;f++)a[l+f]=u+f;l+=h}return a}var Bd=class extends Od{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!mv())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Cd,...t},t[Bu]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let s=Qg(t,e.range,n),r=T2(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else gv(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ft))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Qg(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var ts=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};ts.prototype.setFromBox=(function(){let i=new D;return function(t,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let h=t.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var E2=(function(){let i=new D,e=new D,t=new D;return function(s,r,o){let a=s.start,l=i,c=r.start,u=e;t.subVectors(a,c),i.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let h=t.dot(u),f=u.dot(l),d=u.dot(u),p=t.dot(l),m=l.dot(l)*d-f*f,x,_;m!==0?x=(h*f-p*d)/m:x=0,_=(h+x*f)/d,o.x=x,o.y=_}})(),Hu=(function(){let i=new se,e=new D,t=new D;return function(s,r,o,a){E2(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;let f=e,d=t;if(s.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),xv=(function(){let i=new D,e=new D,t=new Ri,n=new ei;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let v=o.getPlane(t);if(Math.abs(v.distanceToPoint(l))<=a){let x=v.projectPoint(l,e);if(o.containsPoint(x))return!0}return!1}})();var A2=["x","y","z"],Br=1e-15,_v=Br*Br;function ds(i){return Math.abs(i)<Br}var ti=class extends Jn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new ts),this.points=[this.a,this.b,this.c],this.plane=new Ri,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ei,this.needsUpdate=!0}intersectsSphere(e){return xv(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,s);let h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,s);let d=r[3],p=o[3];d.subVectors(n,e),p.setFromPoints(d,s);let v=c.length(),m=h.length(),x=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Br?m<Br||x<Br?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Br?x<Br?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):x<Br&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};ti.prototype.closestPointToSegment=(function(){let i=new D,e=new D,t=new ei;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,u,h=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){let v=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[v]),Hu(t,s,i,e),u=i.distanceToSquared(e),u<h&&(h=u,r&&r.copy(i),o&&o.copy(e))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}})();ti.prototype.intersectsTriangle=(function(){let i=new ti,e=new ts,t=new ts,n=new D,s=new D,r=new D,o=new D,a=new ei,l=new ei,c=new D,u=new se,h=new se;function f(M,y,S,w){let g=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?g.copy(M.plane.normal):g.copy(y.plane.normal);let b=M.satBounds,E=M.satAxes;for(let R=1;R<4;R++){let F=b[R],I=E[R];if(e.setFromPoints(I,y.points),F.isSeparated(e)||(o.copy(g).cross(I),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let T=y.satBounds,P=y.satAxes;for(let R=1;R<4;R++){let F=T[R],I=P[R];if(e.setFromPoints(I,M.points),F.isSeparated(e)||(o.crossVectors(g,I),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return S&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function d(M,y,S,w,g,b,E,T,P,R,F){let I=E/(E-T);R.x=w+(g-w)*I,F.start.subVectors(y,M).multiplyScalar(I).add(M),I=E/(E-P),R.y=w+(b-w)*I,F.end.subVectors(S,M).multiplyScalar(I).add(M)}function p(M,y,S,w,g,b,E,T,P,R,F){if(g>0)d(M.c,M.a,M.b,w,y,S,P,E,T,R,F);else if(b>0)d(M.b,M.a,M.c,S,y,w,T,E,P,R,F);else if(T*P>0||E!=0)d(M.a,M.b,M.c,y,S,w,E,T,P,R,F);else if(T!=0)d(M.b,M.a,M.c,S,y,w,T,E,P,R,F);else if(P!=0)d(M.c,M.a,M.b,w,y,S,P,E,T,R,F);else return!0;return!1}function v(M,y,S,w){let g=y.degenerateSegment,b=M.plane.distanceToPoint(g.start),E=M.plane.distanceToPoint(g.end);return ds(b)?ds(E)?f(M,y,S,w):(S&&(S.start.copy(g.start),S.end.copy(g.start)),M.containsPoint(g.start)):ds(E)?(S&&(S.start.copy(g.end),S.end.copy(g.end)),M.containsPoint(g.end)):M.plane.intersectLine(g,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),M.containsPoint(n)):!1}function m(M,y,S){let w=y.a;return ds(M.plane.distanceToPoint(w))&&M.containsPoint(w)?(S&&(S.start.copy(w),S.end.copy(w)),!0):!1}function x(M,y,S){let w=M.degenerateSegment,g=y.a;return w.closestPointToPoint(g,!0,n),g.distanceToSquared(n)<_v?(S&&(S.start.copy(g),S.end.copy(g)),!0):!1}function _(M,y,S,w){if(M.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let g=M.degenerateSegment,b=y.degenerateSegment,E=s,T=r;g.delta(E),b.delta(T);let P=n.subVectors(b.start,g.start),R=E.x*T.y-E.y*T.x;if(ds(R))return!1;let F=(P.x*T.y-P.y*T.x)/R,I=-(E.x*P.y-E.y*P.x)/R;if(F<0||F>1||I<0||I>1)return!1;let U=g.start.z+E.z*F,B=b.start.z+T.z*I;return ds(U-B)?(S&&(S.start.copy(g.start).addScaledVector(E,F),S.end.copy(g.start).addScaledVector(E,F)),!0):!1}else return y.isDegenerateIntoPoint?x(M,y,S):v(y,M,S,w);else{if(M.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(M.a)<_v?(S&&(S.start.copy(M.a),S.end.copy(M.a)),!0):!1:y.isDegenerateIntoSegment?x(y,M,S):m(y,M,S);if(y.isDegenerateIntoPoint)return m(M,y,S);if(y.isDegenerateIntoSegment)return v(M,y,S,w)}}return function(y,S=null,w=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let g=_(this,y,S,w);if(g!==void 0)return g;let b=this.plane,E=y.plane,T=E.distanceToPoint(this.a),P=E.distanceToPoint(this.b),R=E.distanceToPoint(this.c);ds(T)&&(T=0),ds(P)&&(P=0),ds(R)&&(R=0);let F=T*P,I=T*R;if(F>0&&I>0)return!1;let U=b.distanceToPoint(y.a),B=b.distanceToPoint(y.b),V=b.distanceToPoint(y.c);ds(U)&&(U=0),ds(B)&&(B=0),ds(V)&&(V=0);let te=U*B,W=U*V;if(te>0&&W>0)return!1;s.copy(b.normal),r.copy(E.normal);let Z=s.cross(r),Q=0,pe=Math.abs(Z.x),$=Math.abs(Z.y);$>pe&&(pe=$,Q=1),Math.abs(Z.z)>pe&&(Q=2);let re=A2[Q],fe=this.a[re],ge=this.b[re],ee=this.c[re],le=y.a[re],De=y.b[re],Ue=y.c[re];if(p(this,fe,ge,ee,F,I,T,P,R,u,a))return f(this,y,S,w);if(p(y,le,De,Ue,te,W,U,B,V,h,l))return f(this,y,S,w);if(u.y<u.x){let $e=u.y;u.y=u.x,u.x=$e,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){let $e=h.y;h.y=h.x,h.x=$e,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(S&&(h.x>u.x?S.start.copy(l.start):S.start.copy(a.start),h.y<u.y?S.end.copy(l.end):S.end.copy(a.end)),!0)}})();ti.prototype.distanceToPoint=(function(){let i=new D;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();ti.prototype.distanceToTriangle=(function(){let i=new D,e=new D,t=["a","b","c"],n=new ei,s=new ei;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=t[h],p=o[d];this.closestPointToPoint(p,i),f=p.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),l&&l.copy(p));let v=this[d];o.closestPointToPoint(v,i),f=v.distanceToSquared(i),f<u&&(u=f,a&&a.copy(v),l&&l.copy(i))}for(let h=0;h<3;h++){let f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let p=0;p<3;p++){let v=t[p],m=t[(p+1)%3];s.set(o[v],o[m]),Hu(n,s,i,e);let x=i.distanceToSquared(e);x<u&&(u=x,a&&a.copy(i),l&&l.copy(e))}}return Math.sqrt(u)}})();var En=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ce,this.invMatrix=new Ce,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new ts),this.alignedSatBounds=new Array(3).fill().map(()=>new ts),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};En.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*c|2*u|4*h,d=s[f];d.x=c?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],h=r[c],f=1<<c,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();En.prototype.intersectsBox=(function(){let i=new ts;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,t),u.isSeparated(i))return!1}return!0}})();En.prototype.intersectsTriangle=(function(){let i=new ti,e=new Array(3),t=new ts,n=new ts,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],p=l[f];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=c[f],p=u[f];if(t.setFromPoints(p,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let v=u[p];if(s.crossVectors(d,v),t.setFromPoints(s,e),n.setFromPoints(s,h),t.isSeparated(n))return!1}}return!0}})();En.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();En.prototype.distanceToPoint=(function(){let i=new D;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();En.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new ei),t=new Array(12).fill().map(()=>new ei),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,p=1/0;for(let m=0;m<8;m++){let x=d[m];s.copy(x).clamp(h,f);let _=x.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(x),c&&c.copy(s),_<u))return Math.sqrt(_)}let v=0;for(let m=0;m<3;m++)for(let x=0;x<=1;x++)for(let _=0;_<=1;_++){let M=(m+1)%3,y=(m+2)%3,S=x<<M|_<<y,w=1<<m|x<<M|_<<y,g=d[S],b=d[w];e[v].set(g,b);let T=i[m],P=i[M],R=i[y],F=t[v],I=F.start,U=F.end;I[T]=h[T],I[P]=x?h[P]:f[P],I[R]=_?h[R]:f[R],U[T]=f[T],U[P]=x?h[P]:f[P],U[R]=_?h[R]:f[R],v++}for(let m=0;m<=1;m++)for(let x=0;x<=1;x++)for(let _=0;_<=1;_++){s.x=m?f.x:h.x,s.y=x?f.y:h.y,s.z=_?f.z:h.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<p&&(p=M,l&&l.copy(n),c&&c.copy(s),M<u))return Math.sqrt(M)}for(let m=0;m<12;m++){let x=e[m];for(let _=0;_<12;_++){let M=t[_];Hu(x,M,n,s);let y=n.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(n),c&&c.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(p)}})();var e0=class extends go{constructor(){super(()=>new ti)}},Ni=new e0;var Vu=new D,t0=new D;function yv(i,e,t={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(Vu.copy(e).clamp(u.min,u.max),Vu.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Vu);let f=e.distanceToSquared(Vu);return f<a&&(t0.copy(Vu),a=f,l=h),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(t0):t.point=t0.clone(),t.distance=c,t.faceIndex=l,t}var zd=parseInt("187")>=169,R2=parseInt("187")<=161,da=new D,pa=new D,ma=new D,kd=new se,Hd=new se,Vd=new se,vv=new D,Mv=new D,bv=new D,Gu=new D;function C2(i,e,t,n,s,r,o,a){let l;if(r===Hn?l=i.intersectTriangle(n,t,e,!0,s):l=i.intersectTriangle(e,t,n,r!==Cn,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Sv(i,e,t,n,s,r,o,a,l,c,u){da.fromBufferAttribute(e,r),pa.fromBufferAttribute(e,o),ma.fromBufferAttribute(e,a);let h=C2(i,da,pa,ma,Gu,l,c,u);if(h){if(n){kd.fromBufferAttribute(n,r),Hd.fromBufferAttribute(n,o),Vd.fromBufferAttribute(n,a),h.uv=new se;let d=Jn.getInterpolation(Gu,da,pa,ma,kd,Hd,Vd,h.uv);zd||(h.uv=d)}if(s){kd.fromBufferAttribute(s,r),Hd.fromBufferAttribute(s,o),Vd.fromBufferAttribute(s,a),h.uv1=new se;let d=Jn.getInterpolation(Gu,da,pa,ma,kd,Hd,Vd,h.uv1);zd||(h.uv1=d),R2&&(h.uv2=h.uv1)}if(t){vv.fromBufferAttribute(t,r),Mv.fromBufferAttribute(t,o),bv.fromBufferAttribute(t,a),h.normal=new D;let d=Jn.getInterpolation(Gu,da,pa,ma,vv,Mv,bv,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),zd||(h.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(Jn.getNormal(da,pa,ma,f.normal),h.face=f,h.faceIndex=r,zd){let d=new D;Jn.getBarycoord(Gu,da,pa,ma,d),h.barycoord=d}}return h}function wv(i){return i&&i.isMaterial?i.side:i}function Ol(i,e,t,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,{index:h,groups:f}=i;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:d,normal:p,uv:v,uv1:m}=i.attributes;if(Array.isArray(e)){let x=n*3;for(let _=0,M=f.length;_<M;_++){let{start:y,count:S,materialIndex:w}=f[_];if(x>=y&&x<y+S){let g=wv(e[w]),b=Sv(t,d,p,v,m,l,c,u,g,r,o);if(b)if(b.faceIndex=n,b.face.materialIndex=w,s)s.push(b);else return b}}}else{let x=wv(e),_=Sv(t,d,p,v,m,l,c,u,x,r,o);if(_)if(_.faceIndex=n,_.face.materialIndex=0,s)s.push(_);else return _}return null}function pn(i,e,t,n){let s=i.a,r=i.b,o=i.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Tv(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)Ol(l,e,t,u,r,o,a)}function Ev(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ol(a,e,t,h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Av(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let f;if(f=u,pn(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Rv(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,p=!1){let v=f*2;if(Ft(v,a)){let m=Yt(f,o),x=sn(v,a),_=1/0,M=1/0,y=1/0,S=-1/0,w=-1/0,g=-1/0;for(let b=3*m,E=3*(m+x);b<E;b++){let T=n[b],P=s.getX(T),R=s.getY(T),F=s.getZ(T);P<_&&(_=P),P>S&&(S=P),R<M&&(M=R),R>w&&(w=R),F<y&&(y=F),F>g&&(g=F)}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==y||l[f+3]!==S||l[f+4]!==w||l[f+5]!==g?(l[f+0]=_,l[f+1]=M,l[f+2]=y,l[f+3]=S,l[f+4]=w,l[f+5]=g,!0):!1}else{let m=Xt(f),x=qt(f,o),_=p,M=!1,y=!1;if(e){if(!_){let T=m/8+d/32,P=x/8+d/32;M=e.has(T),y=e.has(P),_=!M&&!y}}else M=!0,y=!0;let S=_||M,w=_||y,g=!1;S&&(g=h(m,d,_));let b=!1;w&&(b=h(x,d,_));let E=g||b;if(E)for(let T=0;T<3;T++){let P=m+T,R=x+T,F=l[P],I=l[P+3],U=l[R],B=l[R+3];l[f+T]=F<U?F:U,l[f+T+3]=I>B?I:B}return E}}}function Mi(i,e,t,n,s){let r,o,a,l,c,u,h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,v=t.origin.y,m=t.origin.z,x=e[i],_=e[i+3],M=e[i+1],y=e[i+3+1],S=e[i+2],w=e[i+3+2];return h>=0?(r=(x-p)*h,o=(_-p)*h):(r=(_-p)*h,o=(x-p)*h),f>=0?(a=(M-v)*f,l=(y-v)*f):(a=(y-v)*f,l=(M-v)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(S-m)*d,u=(w-m)*d):(c=(w-m)*d,u=(S-m)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Cv(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let f=c?c[u]:u;Ol(l,e,t,f,r,o,a)}}function Pv(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ol(a,e,t,l?l[h]:h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Iv(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),pn(o,f*3,l,c),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Lv(i,e,t,n,s,r,o){Ct.setBuffer(i._roots[e]),Mi(0,Ct.float32Array,n,r,o)&&n0(0,i,t,n,s,r,o),Ct.clearBuffer()}function n0(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ct,u=i*2;if(Ft(u,l)){let f=Yt(i,c),d=sn(u,l);Tv(e,t,n,f,d,s,r,o)}else{let f=Xt(i);Mi(f,a,n,r,o)&&n0(f,e,t,n,s,r,o);let d=qt(i,c);Mi(d,a,n,r,o)&&n0(d,e,t,n,s,r,o)}}var P2=["x","y","z"];function Nv(i,e,t,n,s,r){Ct.setBuffer(i._roots[e]);let o=null;return Mi(0,Ct.float32Array,n,s,r)&&(o=i0(0,i,t,n,s,r)),Ct.clearBuffer(),o}function i0(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ct,c=i*2;if(Ft(c,a)){let h=Yt(i,l),f=sn(c,a);return Ev(e,t,n,h,f,s,r)}else{let h=Cl(i,l),f=P2[h],p=n.direction[f]>=0,v,m;p?(v=Xt(i),m=qt(i,l)):(v=qt(i,l),m=Xt(i));let _=Mi(v,o,n,s,r)?i0(v,e,t,n,s,r):null;if(_){let S=_.point[f];if(p?S<=o[m+h]:S>=o[m+h+3])return _}let y=Mi(m,o,n,s,r)?i0(m,e,t,n,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var Gd=new ft,Bl=new ti,zl=new ti,Wu=new Ce,Dv=new En,Wd=new En;function Uv(i,e,t,n){Ct.setBuffer(i._roots[e]);let s=s0(0,i,t,n);return Ct.clearBuffer(),s}function s0(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ct,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Dv.set(t.boundingBox.min,t.boundingBox.max,n),s=Dv),Ft(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,p=t.attributes.position,v=Yt(i,a),m=sn(l,o);if(Wu.copy(n).invert(),t.boundsTree)return on(i,r,Wd),Wd.matrix.copy(Wu),Wd.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Wd.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=v*3,y=(m+v)*3;M<y;M+=3)if(pn(zl,M,h,f),zl.needsUpdate=!0,_.intersectsTriangle(zl))return!0;return!1}});{let x=yo(t);for(let _=v*3,M=(m+v)*3;_<M;_+=3){pn(Bl,_,h,f),Bl.a.applyMatrix4(Wu),Bl.b.applyMatrix4(Wu),Bl.c.applyMatrix4(Wu),Bl.needsUpdate=!0;for(let y=0,S=x*3;y<S;y+=3)if(pn(zl,y,d,p),zl.needsUpdate=!0,Bl.intersectsTriangle(zl))return!0}}}else{let u=Xt(i),h=qt(i,a);return on(u,r,Gd),!!(s.intersectsBox(Gd)&&s0(u,e,t,n,s)||(on(h,r,Gd),s.intersectsBox(Gd)&&s0(h,e,t,n,s)))}}var Xd=new Ce,r0=new En,Xu=new En,I2=new D,L2=new D,N2=new D,D2=new D;function Fv(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),r0.set(e.boundingBox.min,e.boundingBox.max,t),r0.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=Ni.getPrimitive(),d=Ni.getPrimitive(),p=I2,v=L2,m=null,x=null;s&&(m=N2,x=D2);let _=1/0,M=null,y=null;return Xd.copy(t).invert(),Xu.matrix.copy(Xd),i.shapecast({boundsTraverseOrder:S=>r0.distanceToBox(S),intersectsBounds:(S,w,g)=>g<_&&g<o?(w&&(Xu.min.copy(S.min),Xu.max.copy(S.max),Xu.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:b=>Xu.distanceToBox(b),intersectsBounds:(b,E,T)=>T<_&&T<o,intersectsRange:(b,E)=>{for(let T=b,P=b+E;T<P;T++){pn(d,3*T,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let R=S,F=S+w;R<F;R++){pn(f,3*R,c,l),f.needsUpdate=!0;let I=f.distanceToTriangle(d,p,m);if(I<_&&(v.copy(p),x&&x.copy(m),_=I,M=R,y=T),I<r)return!0}}}});{let g=yo(e);for(let b=0,E=g;b<E;b++){pn(d,3*b,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let T=S,P=S+w;T<P;T++){pn(f,3*T,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,p,m);if(R<_&&(v.copy(p),x&&x.copy(m),_=R,M=T,y=b),R<r)return!0}}}}}),Ni.releasePrimitive(f),Ni.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=_,n.faceIndex=M,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(Xd),v.applyMatrix4(Xd),s.distance=v.sub(s.point).length(),s.faceIndex=y),n)}function Ov(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,p=!1){let v=f*2;if(Ft(v,a)){let m=Yt(f,o),x=sn(v,a),_=1/0,M=1/0,y=1/0,S=-1/0,w=-1/0,g=-1/0;for(let b=m,E=m+x;b<E;b++){let T=3*i.resolveTriangleIndex(b);for(let P=0;P<3;P++){let R=T+P;R=n?n[R]:R;let F=s.getX(R),I=s.getY(R),U=s.getZ(R);F<_&&(_=F),F>S&&(S=F),I<M&&(M=I),I>w&&(w=I),U<y&&(y=U),U>g&&(g=U)}}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==y||l[f+3]!==S||l[f+4]!==w||l[f+5]!==g?(l[f+0]=_,l[f+1]=M,l[f+2]=y,l[f+3]=S,l[f+4]=w,l[f+5]=g,!0):!1}else{let m=Xt(f),x=qt(f,o),_=p,M=!1,y=!1;if(e){if(!_){let T=m/8+d/32,P=x/8+d/32;M=e.has(T),y=e.has(P),_=!M&&!y}}else M=!0,y=!0;let S=_||M,w=_||y,g=!1;S&&(g=h(m,d,_));let b=!1;w&&(b=h(x,d,_));let E=g||b;if(E)for(let T=0;T<3;T++){let P=m+T,R=x+T,F=l[P],I=l[P+3],U=l[R],B=l[R+3];l[f+T]=F<U?F:U,l[f+T+3]=I>B?I:B}return E}}}function Bv(i,e,t,n,s,r,o){Ct.setBuffer(i._roots[e]),Mi(0,Ct.float32Array,n,r,o)&&o0(0,i,t,n,s,r,o),Ct.clearBuffer()}function o0(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ct,u=i*2;if(Ft(u,l)){let f=Yt(i,c),d=sn(u,l);Cv(e,t,n,f,d,s,r,o)}else{let f=Xt(i);Mi(f,a,n,r,o)&&o0(f,e,t,n,s,r,o);let d=qt(i,c);Mi(d,a,n,r,o)&&o0(d,e,t,n,s,r,o)}}var U2=["x","y","z"];function zv(i,e,t,n,s,r){Ct.setBuffer(i._roots[e]);let o=null;return Mi(0,Ct.float32Array,n,s,r)&&(o=a0(0,i,t,n,s,r)),Ct.clearBuffer(),o}function a0(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ct,c=i*2;if(Ft(c,a)){let h=Yt(i,l),f=sn(c,a);return Pv(e,t,n,h,f,s,r)}else{let h=Cl(i,l),f=U2[h],p=n.direction[f]>=0,v,m;p?(v=Xt(i),m=qt(i,l)):(v=qt(i,l),m=Xt(i));let _=Mi(v,o,n,s,r)?a0(v,e,t,n,s,r):null;if(_){let S=_.point[f];if(p?S<=o[m+h]:S>=o[m+h+3])return _}let y=Mi(m,o,n,s,r)?a0(m,e,t,n,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var qd=new ft,kl=new ti,Hl=new ti,qu=new Ce,kv=new En,Yd=new En;function Hv(i,e,t,n){Ct.setBuffer(i._roots[e]);let s=l0(0,i,t,n);return Ct.clearBuffer(),s}function l0(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ct,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),kv.set(t.boundingBox.min,t.boundingBox.max,n),s=kv),Ft(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,p=t.attributes.position,v=Yt(i,a),m=sn(l,o);if(qu.copy(n).invert(),t.boundsTree)return on(i,r,Yd),Yd.matrix.copy(qu),Yd.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Yd.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=v,y=m+v;M<y;M++)if(pn(Hl,3*e.resolveTriangleIndex(M),h,f),Hl.needsUpdate=!0,_.intersectsTriangle(Hl))return!0;return!1}});{let x=yo(t);for(let _=v,M=m+v;_<M;_++){let y=e.resolveTriangleIndex(_);pn(kl,3*y,h,f),kl.a.applyMatrix4(qu),kl.b.applyMatrix4(qu),kl.c.applyMatrix4(qu),kl.needsUpdate=!0;for(let S=0,w=x*3;S<w;S+=3)if(pn(Hl,S,d,p),Hl.needsUpdate=!0,kl.intersectsTriangle(Hl))return!0}}}else{let u=Xt(i),h=qt(i,a);return on(u,r,qd),!!(s.intersectsBox(qd)&&l0(u,e,t,n,s)||(on(h,r,qd),s.intersectsBox(qd)&&l0(h,e,t,n,s)))}}var Zd=new Ce,c0=new En,Yu=new En,F2=new D,O2=new D,B2=new D,z2=new D;function Vv(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),c0.set(e.boundingBox.min,e.boundingBox.max,t),c0.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=Ni.getPrimitive(),d=Ni.getPrimitive(),p=F2,v=O2,m=null,x=null;s&&(m=B2,x=z2);let _=1/0,M=null,y=null;return Zd.copy(t).invert(),Yu.matrix.copy(Zd),i.shapecast({boundsTraverseOrder:S=>c0.distanceToBox(S),intersectsBounds:(S,w,g)=>g<_&&g<o?(w&&(Yu.min.copy(S.min),Yu.max.copy(S.max),Yu.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree){let g=e.boundsTree;return g.shapecast({boundsTraverseOrder:b=>Yu.distanceToBox(b),intersectsBounds:(b,E,T)=>T<_&&T<o,intersectsRange:(b,E)=>{for(let T=b,P=b+E;T<P;T++){let R=g.resolveTriangleIndex(T);pn(d,3*R,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let F=S,I=S+w;F<I;F++){let U=i.resolveTriangleIndex(F);pn(f,3*U,c,l),f.needsUpdate=!0;let B=f.distanceToTriangle(d,p,m);if(B<_&&(v.copy(p),x&&x.copy(m),_=B,M=F,y=T),B<r)return!0}}}})}else{let g=yo(e);for(let b=0,E=g;b<E;b++){pn(d,3*b,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let T=S,P=S+w;T<P;T++){let R=i.resolveTriangleIndex(T);pn(f,3*R,c,l),f.needsUpdate=!0;let F=f.distanceToTriangle(d,p,m);if(F<_&&(v.copy(p),x&&x.copy(m),_=F,M=T,y=b),F<r)return!0}}}}}),Ni.releasePrimitive(f),Ni.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=_,n.faceIndex=M,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(Zd),v.applyMatrix4(Zd),s.distance=v.sub(s.point).length(),s.faceIndex=y),n)}function u0(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var Kd=new En,$d=new Ci,Gv=new D,Wv=new Ce,Xv=new D,h0=["getX","getY","getZ"],jd=class i extends Bd{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new i(t,{...n,[Bu]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let u=new nn(e.index,1,!1);t.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let h=c[u],f=new Uint32Array(h),d=new Uint16Array(h);for(let p=0,v=h.byteLength/32;p<v;p++){let m=8*p,x=2*m;Ft(x,d)||(f[m+6]=f[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,u=c+0,h=c+1,f=c+2;a&&(u=a[u],h=a[h],f=a[f]);for(let d=0;d<3;d++){let p=o[h0[d]](u),v=o[h0[d]](h),m=o[h0[d]](f),x=p;v<x&&(x=v),m<x&&(x=m);let _=p;v>_&&(_=v),m>_&&(_=m),t[n+d]=x,t[n+d+3]=_}return t}computePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let p=e,v=e+t;p<v;p++){let x=(r?r[p]:p)*3,_=(p-d)*6,M=x+0,y=x+1,S=x+2;a&&(M=a[M],y=a[y],S=a[S]),l||(M=M*h+u,y=y*h+u,S=S*h+u);for(let w=0;w<3;w++){let g,b,E;l?(g=o[f[w]](M),b=o[f[w]](y),E=o[f[w]](S)):(g=c[M+w],b=c[y+w],E=c[S+w]);let T=g;b<T&&(T=b),E<T&&(T=E);let P=g;b>P&&(P=b),E>P&&(P=E);let R=(P-T)/2,F=w*2;n[_+F+0]=T+R,n[_+F+1]=R+(Math.abs(T)+R)*Rl}}return n}raycastObject3D(e,t,n=[]){let{material:s}=e;if(s===void 0)return;Wv.copy(e.matrixWorld).invert(),$d.copy(t.ray).applyMatrix4(Wv),Xv.setFromMatrixScale(e.matrixWorld),Gv.copy($d.direction).multiply(Xv);let r=Gv.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst($d,s,o,a);l=u0(l,e,t),l&&n.push(l)}else{let l=this.raycast($d,s,o,a);for(let c=0,u=l.length;c<u;c++){let h=u0(l[c],e,t);h&&n.push(h)}}return n}refit(e=null){return(this.indirect?Ov:Rv)(this,e)}raycast(e,t=Qi,n=0,s=1/0){let r=this._roots,o=[],a=this.indirect?Bv:Lv;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,s);return o}raycastFirst(e,t=Qi,n=0,s=1/0){let r=this._roots,o=null,a=this.indirect?zv:Nv;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,t,e,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let n=!1,s=this._roots,r=this.indirect?Hv:Uv;for(let o=0,a=s.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Ni.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Iv:Av});return Ni.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=Ni.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Ni.getPrimitive(),u=e.geometry.index,h=e.geometry.attributes.position;if(r){if(!(e instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,v,m,x,_,M,y)=>{for(let S=v,w=v+m;S<w;S++){let g=e.resolveTriangleIndex(S);pn(c,g*3,u,h),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let b=d,E=d+p;b<E;b++){let T=this.resolveTriangleIndex(b);if(pn(o,T*3,a,l),o.needsUpdate=!0,r(o,c,T,g,x,_,M,y))return!0}}return!1};if(s){let d=s;s=function(p,v,m,x,_,M,y,S){return d(p,v,m,x,_,M,y,S)?!0:f(p,v,m,x,_,M,y,S)}}else s=f}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return Kd.set(e.min,e.max,t),Kd.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Kd.intersectsBox(n),intersectsTriangle:n=>Kd.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},r=0,o=1/0){return(this.indirect?Vv:Fv)(this,e,t,n,s,r,o)}closestPointToPoint(e,t={},n=0,s=1/0){return yv(this,e,t,n,s)}};var ln=320,ri=60,Ui=6,ps=Math.PI,Qd=[[14,10,1.6,2],[-16,8,-1.5,1.5],[4,0,.4,0],[-6,0,1,0],[9,0,2,0],[-10,17,3,3]],k2=0,H2=1,ep=2,cr=3,Fs=4,Gl=5,xa=null,Qv=1,Xl=i=>(i%Ui+Ui)%Ui,e1=i=>{let e=Qv+i*1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},$u=i=>{if(!xa)return Xl(i);if(xa.has(i))return xa.get(i);let e=i>0?-1:1,t=[1,2,3].map(r=>$u(i+e*r)),n=[];for(let r=0;r<Ui;r++)t.includes(r)||n.push(r);let s=n[Math.floor(e1(i)*n.length)];return xa.set(i,s),s};function t1(i){Qv=i,xa=new Map([[0,0],[1,1],[-1,5]]);{let e=[2,3,4];xa.set(2,e[Math.floor(e1(2)*3)])}}var ur=i=>Math.floor((ri-i)/ln),tp=Array.from({length:Ui},(i,e)=>e);function x0(i){let e=ur(i),t=Array(Ui).fill(1e9);for(let n=e-7;n<=e+7;n++){let s=$u(n),r=Math.abs(ri-(n+.5)*ln-i);r<t[s]&&(t[s]=r,tp[s]=n)}}var ql=!0,_0=Xl,np=()=>{ql=!1,_0=Xl};function ip(i){let e=xa;_0=e?t=>e.has(t)?e.get(t):Xl(t):Xl,t1(i),ql=!0}var sp=i=>{let e=ur(i),t=ql?_0(e):$u(e);return(e-tp[t])*ln},Vr=i=>{let e=ri-i,t=Math.floor(e/ln);return[$u(t),e-t*ln]},rp=Vr,Mo=[],vo=7,Yl=i=>{let e=vo;return vo=Math.abs(i|0)%2147483645+1,e},Di=()=>(vo=vo*16807%2147483647,vo/2147483647),Un=(i,e)=>i+Di()*(e-i),ni=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),si=(i,e)=>{let t=Math.sin(ps*e/ln);return t*t*(Qd[i][0]+Qd[i][1]*Math.sin(2*ps*e/ln))},kr=(i,e)=>{let t=Math.sin(ps*e/ln);return t*t*(Qd[i][2]+Qd[i][3]*Math.sin(2*ps*e/ln))},_a=i=>{let e=Vr(i);return si(e[0],e[1])},V2=i=>{let e=Vr(i);return kr(e[0],e[1])},G2=i=>Math.atan2(_a(i-1)-_a(i+1),2)*-1,ar=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ku=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(ar(t,n)*(1-o)+ar(t+1,n)*o)*(1-a)+(ar(t,n+1)*(1-o)+ar(t+1,n+1)*o)*a},qv=(i,e)=>Ku(i,e)*.55+Ku(i*2.1,e*2.1)*.28+Ku(i*4.3,e*4.3)*.17,lr=[],Zu=Array.from({length:Ui},()=>[]),n1=i=>{if(Zu.n!==lr.length){for(let e of Zu)e.length=0;for(let e of lr){let t=[Xl(ur(e.z)),ri-e.z-ur(e.z)*ln];Zu[t[0]].push({...e,u:t[1]})}Zu.n=lr.length}return Zu[i]},f0=(i,e,t,n,s,r=0)=>{let o=s<1?qv(i/n+r,(e*773+t)/n):0;return s>0?o*(1-s)+qv(i/n+r,9e3/n)*s:o},Us=[114,206],an=[112,208],i1=-4.7,y0=(i,e,t)=>{let n=e+9*(Math.sin(i/45)-Math.sin(t/45));return ni(117,139,n)*(1-ni(181,203,n))},W2=i=>15*ni(94,124,i)*(1-ni(196,226,i));function g0(i,e,t,n){let s=si(i,e),r=Math.abs(t-s),o=kr(i,e),a=1-ni(0,46,Math.min(e,ln-e));if(!n&&(i===cr&&r<5.6&&e>Us[0]&&e<Us[1]||i===Fs&&r<7.4&&e>an[0]&&e<an[1]))return o;let l=o-.03-.42*Math.exp(-((r-7.6)**2)/3.2)*ni(4.6,6.2,r);if(r>6&&(l+=(f0(t,i,e,4,a)-.5)*.22*ni(6,12,r)),r>8&&(l+=(f0(t,i,e,19,a)-.42)*2.4*ni(8,24,r)),r>42&&(l+=ni(42,150,r)*(10+34*f0(t,i,e,70,a,9))),i===ep){let c=ni(38,58,e)*(1-ni(232,254,e))*(1-ni(25,36,r));l+=(o-.03-l)*c*ni(4.6,6.4,r)}else if(i===cr){let c=y0(t,e,s);c>0&&(l+=(o-5.7+.5*Math.sin(t*.2)-l)*c)}else if(i===Fs){let c=W2(e);c>0&&(l+=c*(e>an[0]&&e<an[1]?1:ni(5.9,9,r)))}for(let c of n1(i)){let u=Math.hypot(t-c.x,e-c.u);if(u<c.r+9){let h=1-ni(c.r,c.r+9,u);l+=(c.h-l)*h}}return l}function Wl(i,e){let t=Vr(e);return g0(t[0],t[1],i,!1)}var Jd=(i,e,t=0)=>{let n=Vr(e);return n1(n[0]).some(s=>Math.hypot(i-s.x,n[1]-s.u)<s.r+t)};function Gr(i,e=.35){let[t,n]=Vr(i.z);if(t!==cr&&t!==Fs)return!1;let s=si(t,n),r=kr(t,n),o=i.x-s,a=Math.abs(o),l=o<0?-1:1,c=0;if(t===cr&&n>Us[0]&&n<Us[1])i.y>r-1.6?c=a>5-e?5-e:0:a<6.4+e&&(c=6.4+e);else if(t===Fs&&n>an[0]-11&&n<an[1]+11){let u=n>an[0]-1&&n<an[1]+1;i.y<r+3.6?c=a>(u?4.95:5.7)-e?(u?4.95:5.7)-e:0:a<10+e&&(c=10+e)}return c?(i.x=s+l*c,!0):!1}var Zl=i=>{let e=Vr(i);return e[0]===Fs?ni(an[0]-3,an[0]+7,e[1])*(1-ni(an[1]-7,an[1]+3,e[1])):0},Kl=(i,e)=>{let t=Vr(e);return t[0]===cr?y0(i,t[1],si(t[0],t[1])):0},Yv=(i,e)=>{let t=Vr(e),n=Math.abs(i-si(t[0],t[1]));return t[0]===cr?y0(i,t[1],si(t[0],t[1]))>.3||n<6&&t[1]>Us[0]-4&&t[1]<Us[1]+4:t[0]===Fs?n<10&&t[1]>an[0]-14&&t[1]<an[1]+14:t[0]===ep?n<25&&t[1]>50&&t[1]<240&&ar(Math.floor(i),Math.floor(e))<.8:!1},d0=new Map,Qt=[];function X2(i,e){if(d0.has(i))return d0.get(i);let t=[],n=new D;e.updateMatrixWorld(!0);let s=e.matrixWorld.clone().invert(),r=new Ce;e.traverse(l=>{if(!l.isMesh)return;r.multiplyMatrices(s,l.matrixWorld);let c=l.geometry.attributes.position,u=l.geometry.index,h=u?u.count:c.count;for(let f=0;f<h;f++)n.fromBufferAttribute(c,u?u.getX(f):f).applyMatrix4(r),t.push(n.x,n.y,n.z)});let o=new Rt;o.setAttribute("position",new nn(new Float32Array(t),3));let a=new jd(o,{maxLeafTris:8});return d0.set(i,a),a}function hr(i,e){let t=X2(i,e);e.updateMatrixWorld(!0);let n={b:t,obj:e,m:e.matrixWorld.clone(),inv:e.matrixWorld.clone().invert(),s:e.scale.x,box:new ft().setFromObject(e)};return Qt.push(n),n}function is(i){i.obj.updateMatrixWorld(!0),i.m.copy(i.obj.matrixWorld),i.inv.copy(i.m).invert(),i.box.setFromObject(i.obj)}var zr=new ei,Vl=new ft,Zv=new D,ga=new D,q2=new D,WD=new D,p0=new Ci;function Os(i,e,t,n){for(let s of Qt){if(!s.obj.visible||i.x<s.box.min.x-e||i.x>s.box.max.x+e||i.z<s.box.min.z-e||i.z>s.box.max.z+e||i.y+t>s.box.max.y||i.y+n<s.box.min.y)continue;zr.start.set(i.x,i.y+t,i.z).applyMatrix4(s.inv),zr.end.set(i.x,i.y+n,i.z).applyMatrix4(s.inv);let r=e/s.s;q2.copy(zr.start),Vl.makeEmpty(),Vl.expandByPoint(zr.start),Vl.expandByPoint(zr.end),Vl.min.addScalar(-r),Vl.max.addScalar(r),s.b.shapecast({intersectsBounds:a=>a.intersectsBox(Vl),intersectsTriangle:a=>{let l=a.closestPointToSegment(zr,Zv,ga);if(l<r&&l>1e-6){ga.sub(Zv),ga.y*=0;let c=ga.length();if(c<1e-5)return;ga.multiplyScalar((r-l)/c),zr.start.add(ga),zr.end.add(ga)}}});let o=zr.start.clone().applyMatrix4(s.m);i.x=o.x,i.z=o.z}}var Y2=new D,Z2=new D,Kv=new D;function bo(i,e,t=200,n){let s=t,r=null;p0.origin.copy(i),p0.direction.copy(e);for(let o of Qt){if(!o.obj.visible)continue;let a=o.box.containsPoint(i)?i:p0.intersectBox(o.box,Kv);if(!a||a!==i&&Kv.distanceTo(i)>s)continue;let l=new Ci(Y2.copy(i).applyMatrix4(o.inv).clone(),Z2.copy(e).transformDirection(o.inv).clone()),c=o.b.raycastFirst(l,Cn);if(c){let u=c.point.applyMatrix4(o.m).distanceTo(i);u<s&&(s=u,n&&(r=c.face.normal.clone().transformDirection(o.m),r.dot(e)>0&&r.negate()))}}return n?{t:s,n:r}:s}var K2=new D(0,-1,0),m0=new D;function ms(i,e,t){let n=Wl(i,t);m0.set(i,e+.85,t);let s=bo(m0,K2,1.7);if(s<1.7){let r=m0.y-s;r>n&&r<e+.75&&(n=r)}return n}var $2=new na,ii=async(i,e=!0,t=!0)=>{let n=await $2.loadAsync("a/"+i);return t&&(n.wrapS=n.wrapT=Dn),n.anisotropy=8,e&&(n.colorSpace=vn),n},$v=(()=>{let e=new Uint8Array(262144),t=(r,o,a)=>{r=(r%a+a)%a,o=(o%a+a)%a;let l=Math.sin(r*127.1+o*311.7)*43758.5453;return l-Math.floor(l)},n=(r,o,a)=>{let l=Math.floor(r),c=Math.floor(o),u=r-l,h=o-c,f=u*u*(3-2*u),d=h*h*(3-2*h);return(t(l,c,a)*(1-f)+t(l+1,c,a)*f)*(1-d)+(t(l,c+1,a)*(1-f)+t(l+1,c+1,a)*f)*d};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/8,l=r/8,c=(r*256+o)*4,u=n(a,l,32),h=n(a*2,l*2,64),f=n(a*4,l*4,128);e[c]=u*255,e[c+1]=(u*.55+h*.28+f*.17)*255,e[c+3]=255}let s=new Qn(e,256,256);return s.wrapS=s.wrapT=Dn,s.magFilter=Wt,s.minFilter=gi,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),jv="uniform sampler2D tN;float n2(vec2 p){return texture2D(tN,p/32.).r;}float f2(vec2 p){return texture2D(tN,p/32.).g;}";async function v0(i,e){let[t,n,s,r,o,a,l]=await Promise.all([ii("g1_d.webp"),ii("g2_d.webp"),ii("g3_d.webp"),ii("g1_n.webp",!1),ii("r_d.webp"),ii("r_n.webp",!1),ii("r_r.webp",!1)]),c=e?30:46,u=[];for(let _=-c;_<=c;_++){let M=_/c,y=Math.abs(M);u.push(Math.sign(M)*(y*22+Math.pow(y,2.7)*190))}if(e)for(let _ of[t,n,s,o,a,l,r])_.anisotropy=_===o||_===a?4:2;let h=new Jt({map:t,normalMap:e?null:r,defines:e?{STANDARD:"",LITE:""}:{STANDARD:""},roughness:1,envMapIntensity:.75});h.onBeforeCompile=_=>{Object.assign(_.uniforms,{tB:{value:n},tC:{value:s},tN:{value:$v}}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float lat;varying float vLat;varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLat=lat;vW=position.xz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tB,tC;varying float vLat;varying vec2 vW;`+jv).replace("#include <map_fragment>",`
   
#ifdef LITE
   float mm=n2(vW*.9),m=n2(vW*.1),al=abs(vLat);vec3 col=mix(texture2D(map,vW*.3125).rgb,texture2D(tB,vW*.2125).rgb*vec3(1.05,.98,.72),smoothstep(.38,.62,m+(mm-.5)*.3));
   float sh=1.-smoothstep(5.2,8.2,al+(mm-.5)*3.);if(sh>.01)col=mix(col,texture2D(tC,vW*.375).rgb*1.05,sh);col*=mix(.78,1.14,m)*vec3(.86,.93,.70);diffuseColor.rgb*=col;
#else
   vec2 q=vW*.3125;float far=smoothstep(12.,60.,length(vViewPosition));vec3 a=mix(texture2D(map,q).rgb,texture2D(map,q*.23).rgb,.35+far*.4);vec3 b=mix(texture2D(tB,q*.8).rgb,texture2D(tB,q*.19).rgb,.3+far*.4);vec3 c=mix(texture2D(tC,q*1.2).rgb,texture2D(tC,q*.3).rgb,.3);
   float m=f2(vW*.1),mm=f2(vW*.6);float k=smoothstep(.40,.62,m+(mm-.5)*.35);vec3 col=mix(a,b*vec3(1.05,.98,.72),k);float al=abs(vLat);float sh=1.-smoothstep(5.2,8.2,al+(mm-.5)*3.);col=mix(col,c*1.05,sh);
   col*=mix(.72,1.18,f2(vW.yx*.1+4.));col*=vec3(.86,.93,.70);diffuseColor.rgb*=col;
#endif`).replace("#include <normal_fragment_maps>",`
#ifdef USE_NORMALMAP
vec3 mapN=texture2D(normalMap,vW*.3125).xyz*2.-1.;mapN.xy*=1.5*(1.-smoothstep(10.,45.,length(vViewPosition)));normal=normalize(tbn*mapN);
#endif
`)};let f=(_,M,y)=>{i.add(_),Mo.push({m:_,k:ur(M),z:M,far:y})},d=e?94:140,p=ln/d,v=u.length;for(let _=0;_<Ui;_++){let M=[];for(let S=0;S<=d;S++){let w=Math.min(ln-1e-4,S*p),g=si(_,w),b=new Float32Array(v);for(let E=0;E<v;E++)b[E]=g0(_,w,g+u[E],!0);M.push(b)}let y=e?24:35;for(let S=0;S<d;S+=y){let w=Math.min(y,d-S),g=[],b=[],E=[],T=[],P=[];for(let I=0;I<=w;I++){let U=S+I,B=ri-_*ln-U*p,V=si(_,U*p),te=M[U],W=M[Math.max(0,U-1)],Z=M[Math.min(d,U+1)],Q=si(_,Math.max(0,U-1)*p),pe=si(_,Math.min(d,U+1)*p),$=(Math.min(d,U+1)-Math.max(0,U-1))*p;for(let G=0;G<v;G++){let re=V+u[G],fe=te[G],ge=Math.max(0,G-1),ee=Math.min(v-1,G+1),le=(te[ee]-te[ge])/(u[ee]-u[ge]),De=-(Z[G]-W[G]-le*(pe-Q))/$,Ue=Math.hypot(le,1,De);g.push(re,fe,B),b.push(re*.31,B*.31),E.push(u[G]),P.push(-le/Ue,1/Ue,-De/Ue)}}for(let I=0;I<w;I++){let U=(S+I)*p,B=U+p,V=_===Fs&&(U<=an[0]&&B>an[0]||U<an[1]&&B>=an[1]);for(let te=0;te<v-1;te++){if(V&&Math.abs(u[te]+u[te+1])<15.5)continue;let W=I*v+te,Z=W+v;T.push(W,W+1,Z,Z,W+1,Z+1)}}let R=new Rt;R.setAttribute("position",new Ye(g,3)),R.setAttribute("normal",new Ye(P,3)),R.setAttribute("uv",new Ye(b,2)),R.setAttribute("lat",new Ye(E,1)),R.setIndex(T);let F=new dt(R,h);F.receiveShadow=!0,F.renderOrder=.5,f(F,ri-_*ln-(S+w/2)*p,470)}}let m=new Jt({map:o,normalMap:a,roughnessMap:l,roughness:1,transparent:!0,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,normalScale:new se(1.3,1.3)});m.onBeforeCompile=_=>{_.uniforms.tC={value:s},_.uniforms.tN={value:$v},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rl;varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rl;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tC;varying vec2 vR;`+jv).replace("#include <map_fragment>",`
   vec2 q=vR*.275;vec3 a=mix(texture2D(map,q).rgb,texture2D(map,vR*.05+.3).rgb,.4);float al=abs(vR.x),nn=f2(vR*vec2(1.7,1.7)),ln=f2(vR*vec2(.22,.1)),fi=n2(vR*13.);
   a*=mix(.62,1.05,ln);a*=1.-.16*smoothstep(.7,.0,abs(al-1.75));
   float pt=smoothstep(.61,.66,f2(vR*vec2(.33,.2)+7.));a=mix(a,a*.5,pt);
   float w1=smoothstep(.05,.03,abs(al-3.25))*smoothstep(.36,.6,nn+fi*.25);a=mix(a,vec3(.56,.54,.49),w1*.75);
   float ds=step(.42,fract(vR.y/8.));float w2=smoothstep(.055,.035,abs(vR.x))*ds*smoothstep(.34,.58,nn+fi*.28);a=mix(a,vec3(.58,.40,.09),w2*.8);
   vec3 dirt=texture2D(tC,vR*.4).rgb;float dk=smoothstep(2.6,4.1,al+(nn-.5)*2.6);a=mix(a,dirt,dk*.85);
   float tu=smoothstep(1330.,1338.,vR.y)*(1.-smoothstep(1422.,1430.,vR.y));a*=1.-tu*(.62-.3*smoothstep(5.5,0.,abs(mod(vR.y-1332.+6.,12.)-6.)));
   diffuseColor.rgb*=a;diffuseColor.a=1.-smoothstep(3.55,4.05,al+(nn-.5)*1.3+(fi-.5)*.25);`).replace("#include <normal_fragment_maps>","vec3 mapN=texture2D(normalMap,vR*.275).xyz*2.-1.;mapN.xy*=normalScale;normal=normalize(tbn*mapN);")};let x=[-4.3,-3.2,-1.6,0,1.6,3.2,4.3];for(let _=0;_<Ui;_++)for(let M=0;M<200;M+=50){let y=[],S=[],w=[],g=[],b=[];for(let P=M;P<=M+50;P++){let R=Math.min(ln-1e-4,P*1.6),F=ri-_*ln-P*1.6,I=si(_,R),U=kr(_,R);for(let B of x){let V=.05*(1-(B/4.3)**2);y.push(I+B,Math.max(U,g0(_,R,I+B,!1))+.012+V,F),S.push(B,-F),g.push(B*.27,-F*.27),b.push(B*.02,1,0)}}for(let P=0;P<50;P++)for(let R=0;R<6;R++){let F=P*7+R,I=F+7;w.push(F,F+1,I,I,F+1,I+1)}let E=new Rt;E.setAttribute("position",new Ye(y,3)),E.setAttribute("normal",new Ye(b,3)),E.setAttribute("uv",new Ye(g,2)),E.setAttribute("rl",new Ye(S,2)),E.setIndex(w);let T=new dt(E,m);T.receiveShadow=!0,T.renderOrder=1,f(T,ri-_*ln-(M+25)*1.6,430)}await J2(f,e),j2(f)}var s1=58;function j2(i){let e=new Jt({color:5917242,roughness:1}),t=new Zs({color:2828066}),n=new kn(.13,1.5,.13).toNonIndexed();n.translate(0,.6,0);let s=new jt,r=new D,o=new D,a=n.attributes.position,l=n.attributes.normal;for(let c=0;c<Ui*4;c++){let u=[],h=[],f=[];for(let m of[-1,1]){let x=null;for(let _=0;_<=20;_++){let M=60-c*80-_*4,y=_===20&&c%4===3?M+.001:M,S=_a(y)+m*(s1+1.1);if(s.position.set(S,Wl(S,y),y),s.rotation.set((ar(_+c*20,m)-.5)*.12,ar(_,c+m)*3,(ar(c,_+m)-.5)*.14),s.updateMatrix(),_<20)for(let g=0;g<a.count;g++)r.fromBufferAttribute(a,g).applyMatrix4(s.matrix),u.push(r.x,r.y,r.z),o.fromBufferAttribute(l,g).transformDirection(s.matrix),h.push(o.x,o.y,o.z);let w=[.35,.7,1.02,1.28].map(g=>[S,s.position.y+g,y]);x&&w.forEach((g,b)=>f.push(...x[b],...g)),x=w}}let d=new Rt;d.setAttribute("position",new Ye(u,3)),d.setAttribute("normal",new Ye(h,3));let p=20-c*80;i(new dt(d,e),p,190);let v=new Rt;v.setAttribute("position",new Ye(f,3)),i(new Cr(v,t),p,130)}}function M0(i){for(let e of Mo){let t=(e.k-tp[e.k])*ln;e.m.position.z=t+(e.oz||0),e.m.visible=Math.abs(e.z+t-i)<e.far}}var r1={m:null,n:null},Jv=new kn(1,1,1).toNonIndexed(),ya=class{constructor(){this.P=[],this.N=[],this.U=[],this.C=[]}beam(e,t,n,s,r=.5){let o=t.clone().sub(e),a=o.length(),l=new Ce,c=o.clone().normalize(),u=Math.abs(c.y)>.95?new D(1,0,0):new D(0,1,0),h=new D().crossVectors(u,c).normalize(),f=new D().crossVectors(c,h);l.makeBasis(h,f,c).setPosition(e.clone().add(t).multiplyScalar(.5));let d=Jv.attributes.position,p=Jv.attributes.normal,v=new D;for(let m=0;m<d.count;m++){v.set(d.getX(m)*n,d.getY(m)*s,d.getZ(m)*a);let x=[v.x,v.y,v.z],_=[p.getX(m),p.getY(m),p.getZ(m)],M=_.map(Math.abs);this.U.push((M[0]>.5||M[1]>.5?x[2]:x[0])*r,(M[0]>.5?x[1]:M[1]>.5?x[0]:x[1])*r),v.applyMatrix4(l),this.P.push(v.x,v.y,v.z),v.set(..._).transformDirection(l),this.N.push(v.x,v.y,v.z)}}geo(){let e=new Rt;return e.setAttribute("position",new Ye(this.P,3)),e.setAttribute("normal",new Ye(this.N,3)),e.setAttribute("uv",new Ye(this.U,2)),this.C.length&&e.setAttribute("color",new Ye(this.C,3)),e}};async function J2(i,e){let[t,n]=await Promise.all([ii("hormigon.webp"),ii("oxido.webp")]),s=(a,l,c)=>new D(a,l,c),r=new Jt({map:t,roughness:.95,envMapIntensity:.8}),o=new Jt({map:n,color:7300704,roughness:.8,metalness:.15,envMapIntensity:.8});{let a=cr,l=ri-a*ln,c=(S,w,g)=>s(si(a,S)+w,kr(a,S)+g,l-S),u=new ya,h=new ya,f=Us[0]+2,d=Us[1]-2,p=13,v=(d-f)/p;for(let S=0;S<p;S++){let w=f+S*v,g=w+v;h.beam(c(w-.05,0,-.42),c(g+.05,0,-.42),10.9,.72,.3);for(let b of[-1,1]){u.beam(c(w,b*5.35,-.15),c(g,b*5.35,-.15),.32,.95),u.beam(c(w,b*5.3,5.3),c(g,b*5.3,5.3),.3,.34),u.beam(c(w,b*5.3,0),c(w,b*5.3,5.3),.22,.24),u.beam(S%2?c(w,b*5.3,.2):c(w,b*5.3,5.2),S%2?c(g,b*5.3,5.2):c(g,b*5.3,.2),.16,.2);for(let E of[.62,1.02])u.beam(c(w,b*5.12,E),c(g,b*5.12,E),.06,.16)}u.beam(c(w,-5.3,5.3),c(w,5.3,5.3),.18,.24),S%2&&u.beam(c(w,-5.3,5.25),c(g,5.3,5.25),.1,.1)}for(let S of[-1,1])u.beam(c(d,S*5.3,0),c(d,S*5.3,5.3),.22,.24);u.beam(c(d,-5.3,5.3),c(d,5.3,5.3),.18,.24);for(let S of[138,160,182])for(let w of[-1,1])h.beam(c(S,w*3.4,-9),c(S,w*3.4,-.7),1.3,1.5,.3);for(let S of[138,160,182])h.beam(c(S,-5,-1.15),c(S,5,-1.15),1.7,.8,.3);for(let S of[Us[0],Us[1]])h.beam(c(S,-5.8,-1.4),c(S,5.8,-1.4),3.4,2.7,.3);for(let[S,w]of[[u,o],[h,r]]){let g=new dt(S.geo(),w);g.castShadow=g.receiveShadow=!0,i(g,l-160,440)}let m=new Uint8Array(16384*4),x=(S,w)=>Math.sin(S*ps/32+Math.sin(w*ps/16)*1.3)*.5+Math.sin((S+w*2)*ps/16+1)*.3+Math.sin((S*3-w*2)*ps/32)*.35+Math.sin((S*5+w*3)*ps/64*2)*.2;for(let S=0;S<128;S++)for(let w=0;w<128;w++){let g=(S*128+w)*4;m[g]=128+(x(w-1,S)-x(w+1,S))*150,m[g+1]=128+(x(w,S-1)-x(w,S+1))*150,m[g+2]=255,m[g+3]=255}let _=new Qn(m,128,128);_.wrapS=_.wrapT=Dn,_.magFilter=Wt,_.minFilter=gi,_.generateMipmaps=!0,_.repeat.set(70,16),_.needsUpdate=!0;let M=new Ji(420,104);M.rotateX(-ps/2);let y=new dt(M,new Jt({color:2568751,normalMap:_,normalScale:new se(.55,.55),roughness:.22,metalness:0,envMapIntensity:.38,transparent:!0,opacity:.92}));y.position.set(si(a,160),kr(a,160)+i1,0),y.receiveShadow=!0,y.renderOrder=1.5,i(y,l-160,460),Mo[Mo.length-1].oz=l-160,r1.n=_}{let a=Fs,l=ri-a*ln,c=[],u=5.25,h=3.1,f=3.3;c.push([-3.7,-.012],[-u+.02,-.012]);for(let U=0;U<=4;U++)c.push([-u,-.1+(h+.1)*U/4]);for(let U=1;U<18;U++){let B=ps-ps*U/18;c.push([Math.cos(B)*u,h+Math.sin(B)*f])}for(let U=4;U>=0;U--)c.push([u,-.1+(h+.1)*U/4]);c.push([u-.02,-.012],[3.7,-.012]);let d=[0];for(let U=1;U<c.length;U++)d.push(d[U-1]+Math.hypot(c[U][0]-c[U-1][0],c[U][1]-c[U-1][1]));let p=[],v=[],m=[],x=[],_=[],M=an[0]-1.2,y=an[1]+1.2,S=64,w=c.length;for(let U=0;U<=S;U++){let B=M+(y-M)*U/S,V=si(a,B),te=kr(a,B);c.forEach((W,Z)=>{p.push(V+W[0],te+W[1],l-B),v.push(d[Z]*.3,B*.3);let Q=c[Math.max(0,Z-1)],pe=c[Math.min(w-1,Z+1)],$=Math.hypot(pe[0]-Q[0],pe[1]-Q[1]);_.push((pe[1]-Q[1])/$,-(pe[0]-Q[0])/$,0);let G=Math.abs(((B-an[0]+6)%12+12)%12-6),re=Math.max(0,(W[1]-1)/5.4),fe=Math.exp(-G*G/7)*(.25+re*.9),ge=Math.max(0,1-Math.min(B-M,y-B)/9);m.push(fe+ge*.12,fe*.72+ge*.12,fe*.42+ge*.12)})}for(let U=0;U<S;U++)for(let B=0;B<w-1;B++){let V=U*w+B,te=V+w;x.push(V,V+1,te,te,V+1,te+1)}let g=new Rt;g.setAttribute("position",new Ye(p,3)),g.setAttribute("normal",new Ye(_,3)),g.setAttribute("uv",new Ye(v,2)),g.setAttribute("glow",new Ye(m,3)),g.setIndex(x);let b=new Jt({map:t,color:3815994,roughness:.95,envMapIntensity:.1,side:Cn});b.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 glow;varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=glow;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vG*7.;")};let E=new dt(g,b);E.castShadow=E.receiveShadow=!0,i(E,l-160,440);let T=new al;T.moveTo(-11,-1.2),T.lineTo(11,-1.2),T.lineTo(11,8.6),T.lineTo(8.6,11),T.lineTo(-8.6,11),T.lineTo(-11,8.6);let P=new jo;c.slice(2,-2).forEach((U,B)=>B?P.lineTo(U[0],U[1]):P.moveTo(U[0],U[1])),T.holes.push(P);let R=new Qc(T,{depth:1.5,bevelEnabled:!1});{let U=R.attributes.uv;for(let B=0;B<U.count;B++)U.setXY(B,U.getX(B)*.3,U.getY(B)*.3)}for(let[U,B]of[[an[0]-1.6,1],[an[1]+.1,1]]){let V=new dt(R.clone().translate(si(a,U),kr(a,U),l-U-1.5*B),r);V.castShadow=V.receiveShadow=!0,i(V,l-U,440)}let F=new ya;for(let U=an[0]+6-6;U<an[1];U+=12)if(U>an[0]+3){let B=kr(a,U)+h+f-.12;F.beam(s(si(a,U)-.5,B,l-U),s(si(a,U)+.5,B,l-U),.3,.1)}let I=new dt(F.geo(),new zn({color:new Fe(3.2,2.1,1.1)}));i(I,l-160,300)}}var ns={h:7.2,w:1.75,lad:[0,2.02]};async function b0(){let[i,e]=await Promise.all([ii("madera.webp"),ii("oxido.webp")]),t=(h,f,d)=>new D(h,f,d),n=ns.h,s=ns.w,r=new ya,o=new ya,a=new St;for(let h of[-1,1])for(let f of[-1,1])r.beam(t(h*(s+.55),-1.2,f*(s+.55)),t(h*s,n,f*s),.2,.2),r.beam(t(h*s,n,f*s),t(h*s,n+2.35,f*s),.13,.13);for(let[h,f]of[[.2,3.5],[3.5,6.9]]){let d=m=>s+.55-.55*(m+1.2)/(n+1.2),p=d(h),v=d(f);for(let m of[-1,1])r.beam(t(-p,h,m*p),t(v,f,m*v),.09,.12),r.beam(t(p,h,m*p),t(-v,f,m*v),.09,.12),r.beam(t(m*p,h,-p),t(m*v,f,v),.09,.12),r.beam(t(m*p,h,p),t(m*v,f,-v),.09,.12),r.beam(t(-v,f,m*v),t(v,f,m*v),.12,.14),r.beam(t(m*v,f,-v),t(m*v,f,v),.12,.14)}let l=11,c=(s*2+.3)/l;for(let h=0;h<l;h++)r.beam(t(-s-.15+c*(h+.5),n-.04,-s-.15),t(-s-.15+c*(h+.5),n-.04,s+.15),c*.95,.08);for(let h of[.55,1.05]){r.beam(t(-s,n+h,-s),t(s,n+h,-s),.07,.13);for(let f of[-1,1])r.beam(t(f*s,n+h,-s),t(f*s,n+h,s),.07,.13);r.beam(t(-s,n+h,s),t(-.5,n+h,s),.07,.13),r.beam(t(.5,n+h,s),t(s,n+h,s),.07,.13)}for(let h of[-1,1])r.beam(t(h*.5,n,s),t(h*.5,n+1.1,s),.09,.09);for(let h=0;h<4;h++)r.beam(t(-s+.3+h*(s*2-.6)/3,n+.1,-s-.02),t(-s+.3+h*(s*2-.6)/3,n+1,-s-.02),.5,.03);o.beam(t(0,n+2.75,-s-.5),t(0,n+2.25,s+.6),s*2+1.1,.05,.35);let u=s+.27;for(let h of[-1,1])r.beam(t(h*.27,-.6,u+.28),t(h*.27,n+1.05,u-.06),.07,.09);for(let h=.05;h<n+.1;h+=.32)r.beam(t(-.27,h,u+.28-.34*(h+.6)/(n+1.65)),t(.27,h,u+.28-.34*(h+.6)/(n+1.65)),.05,.05);for(let[h,f]of[[r,i],[o,e]]){let d=new dt(h.geo(),new Jt({map:f,roughness:.95,envMapIntensity:.85}));d.castShadow=d.receiveShadow=!0,a.add(d)}return a}var Hr={};async function S0(i,e,t){let n=await ii("grass.webp",!0,!1),s=t.grass,r=[],o=[],a=[],l=[];for(let $=0;$<3;$++){let G=$*Math.PI/3,re=Math.cos(G)*.5,fe=Math.sin(G)*.5,ge=$*4;r.push(-re,0,-fe,re,0,fe,re,.5,fe,-re,.5,-fe),o.push(0,0,1,0,1,1,0,1);for(let ee=0;ee<4;ee++)a.push(0,1,0);l.push(ge,ge+1,ge+2,ge,ge+2,ge+3)}let c=new au;c.setAttribute("position",new Ye(r,3)),c.setAttribute("uv",new Ye(o,2)),c.setAttribute("normal",new Ye(a,3)),c.setIndex(l);let u=new Jt({map:n,alphaTest:.42,alphaToCoverage:!!t.direct,side:Cn,roughness:1,envMapIntensity:.8}),h={value:0},f={value:new D},d={value:t.grassR};u.onBeforeCompile=$=>{Object.assign($.uniforms,{uT:h,uP:f,uR:d}),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 vr;uniform float uT,uR;uniform vec3 uP;varying float vH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv.x=(vMapUv.x+vr.x)*.25;vH=uv.y;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 ip=instanceMatrix[3].xyz;float fd=1.-smoothstep(uR*.72,uR,distance(ip.xz,uP.xz));transformed*=fd;transformed.x+=position.y*(sin(uT*1.7+ip.x*.7+ip.z*.4)*.10+sin(uT*4.1+ip.z*2.)*.03);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(.45,1.45,vH);`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};let p=new Vi(c,u,s),v=new Float32Array(s*2),m=new Float32Array(s*2),x=t.grassR*2;p.frustumCulled=!1,p.receiveShadow=!0;let _=new Fe;for(let $=0;$<s;$++){m[$*2]=Un(0,x),m[$*2+1]=Un(0,x);let G=Di();v[$*2]=G<.35?0:G<.65?1:G<.93?2:3,p.setColorAt($,_.setRGB(Un(2.6,4.2),Un(2.5,3.3),Un(1.3,1.9)))}c.setAttribute("vr",new us(v,2)),i.add(p);let M=new Float32Array(s*2).fill(1e9),y=new jt,S=0,w=!0;Hr.grass=($,G)=>{h.value=G,f.value.copy($);let re=!1,fe=w?0:S*(s>>2),ge=w||S===3?s:(S+1)*(s>>2);w=!1,S=(S+1)%4;for(let ee=fe;ee<ge;ee++){let le=m[ee*2]+x*Math.round(($.x-m[ee*2])/x),De=m[ee*2+1]+x*Math.round(($.z-m[ee*2+1])/x);if(le!==M[ee*2]||De!==M[ee*2+1]){M[ee*2]=le,M[ee*2+1]=De;let Ue=Math.abs(le-_a(De)),$e=Ku(le*.16,De*.16),Qe=Ue<4.6?0:Ue<6.5?.35+ar(le,De)*.3:.55+$e*1.15;$e<.28&&Ue>6&&(Qe*=.4),Jd(le,De,-1.5)&&(Qe*=$e>.6?.6:0),y.position.set(le,Wl(le,De)-.03,De),y.rotation.y=ar(le,De)*6.3,y.scale.set(Qe*1.25,Qe*(.8+$e*.7),Qe*1.25),Qe>0&&Yv(le,De)&&(Qe=0),Qe===0&&y.scale.setScalar(0),y.updateMatrix(),p.setMatrixAt(ee,y.matrix),re=!0}}re&&(p.instanceMatrix.needsUpdate=!0)};let g=[],b=($,G)=>Jd($,G,3.5)||Kl($,G)>.05,E=Math.round(t.trees*3.1);for(let $=0;$<E*4&&g.length<E;$++){let G=Di()<.34?Gl:Math.floor(Di()*Ui),re=ri-(G+Di()*.9999)*ln,fe=Di()<.5?-1:1,ge=G===Gl?8.5+70*Math.pow(Di(),1.25):Di()<.12?Un(11,30):27+123*Math.pow(Di(),1.35),ee=_a(re)+fe*ge;if(b(ee,re)||G===ep&&ge<34)continue;let le=ge<34;if(!le&&G!==Gl&&Ku(ee*.03+5,re*.03)<.36)continue;let De=le||Di()<.3?Di()<.5?0:1:Di()<.5?2:3,Ue=De<2?Un(.62,1.02):Un(1,1.95);g.push({x:ee,z:re,y:Wl(ee,re)-.12,k:De,s:Ue,r:Un(0,6.3),near:le})}let T=await ii("trees.webp",!0,!1),P=[14.85,17.5,8.8,8.8],R=new Ji(1,2);R.translate(0,1,0);let F=new Jt({map:T,alphaTest:.33,alphaToCoverage:!!t.direct,roughness:1,envMapIntensity:.55});F.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float kk;varying float vS;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv.x=(vMapUv.x+kk)*.25;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3((uv.x-.5)*1.4,.75,.55));").replace("#include <begin_vertex>","vec3 ip=instanceMatrix[3].xyz;vec3 cd=cameraPosition-ip;float an=atan(cd.x,cd.z);vS=fract(ip.x*3.7);float ca=cos(an),sa=sin(an);vec3 transformed=vec3(position.x*ca,position.y,-position.x*sa)*(1.-smoothstep(265.,316.,distance(ip.xz,cameraPosition.xz)));"),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying float vS;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.5,1.55,1.2),vec3(2.2,2.,1.35),vS);`)};let I=new Vi(R,F,g.length),U=new Float32Array(g.length),B=($,G)=>{let re=g[$];y.position.set(re.x,re.y,re.z),y.rotation.y=0,y.scale.setScalar(G*re.s*P[re.k]/2),y.updateMatrix(),I.setMatrixAt($,y.matrix)};g.forEach(($,G)=>{U[G]=$.k,B(G,1)}),R.setAttribute("kk",new us(U,1)),I.frustumCulled=!1,i.add(I);let V={};e.pine1.scene.traverse($=>{$.isMesh&&(V[$.material.name.replace(/_[abc]$/,"")]=$.material)});let te=[0,1].map($=>{let G=[];return e["pine"+($+1)].scene.updateMatrixWorld(!0),e["pine"+($+1)].scene.traverse(re=>{if(!re.isMesh)return;let fe=V[re.material.name.replace(/_[abc]$/,"")]||re.material;/twig|dead/.test(fe.name)?(fe.alphaTest=.3,fe.alphaToCoverage=!!t.direct,fe.transparent=!1,fe.side=Cn,fe.color.setRGB(2.1,2,1.4)):fe.color.setRGB(1.5,1.4,1.3);let ge=re.geometry.clone(),ee=new Vi(ge,fe,Math.max(1,t.nearTrees));ee.userData.base=re.matrixWorld.clone(),ee.castShadow=ee.receiveShadow=!0,ee.frustumCulled=!1,ee.count=0,ee.castShadow=!t.direct||t.nearTrees>0,i.add(ee),G.push(ee)}),G}),W=new Set,Z=new Ce;Hr.trees=$=>{let G=[],re=!1;g.forEach((le,De)=>{let Ue=sp(le.z);if(Ue&&(le.z+=Ue,B(De,1),W.delete(De),re=!0),le.k<2){let $e=Math.hypot(le.x-$.x,le.z-$.z);$e<t.treeR&&G.push([$e,De])}}),G.sort((le,De)=>le[0]-De[0]);let fe=new Set,ge=[0,0];for(let[,le]of G){let De=g[le];if(!(ge[De.k]>=t.nearTrees)){fe.add(le),y.position.set(De.x,De.y,De.z),y.rotation.y=De.r,y.scale.setScalar(De.s),y.updateMatrix();for(let Ue of te[De.k])Ue.setMatrixAt(ge[De.k],Z.multiplyMatrices(y.matrix,Ue.userData.base));ge[De.k]++}}te.forEach((le,De)=>le.forEach(Ue=>{Ue.count=ge[De],Ue.instanceMatrix.needsUpdate=!0}));let ee=re;for(let le of W)fe.has(le)||(B(le,1),ee=!0);for(let le of fe)W.has(le)||(B(le,0),ee=!0);W=fe,ee&&(I.instanceMatrix.needsUpdate=!0)},Hr.trunks=g.filter($=>$.near);let Q=($,G,re)=>{e[$].scene.updateMatrixWorld(!0);let fe=[];for(let ee=0;ee<G;ee++){let le=re(ee);le&&(y.position.set(le[0],Wl(le[0],le[1])+(le[4]||0),le[1]),y.rotation.set(0,le[2],0),y.scale.setScalar(le[3]),y.updateMatrix(),fe.push(y.matrix.clone()))}let ge={};fe.forEach(ee=>{let le=Math.floor((ri-ee.elements[14])/80);(ge[le]=ge[le]||[]).push(ee)});for(let ee of Object.values(ge))e[$].scene.traverse(le=>{if(!le.isMesh)return;let De=new Vi(le.geometry,le.material,ee.length);ee.forEach(($e,Qe)=>De.setMatrixAt(Qe,Z.multiplyMatrices($e,le.matrixWorld))),De.castShadow=t.shadow>2048,De.receiveShadow=!0,De.computeBoundingSphere(),i.add(De);let Ue=ee.reduce(($e,Qe)=>$e+Qe.elements[14],0)/ee.length;Mo.push({m:De,k:ur(Ue),z:Ue,far:250})})},pe=($,G)=>{for(let re=0;re<20;re++){let fe=Un(ri-ln*Ui,ri),ge=_a(fe)+(Di()<.5?-1:1)*Un($,G);if(!Jd(ge,fe,1)&&!Yv(ge,fe))return[ge,fe]}return null};Q("bush",t.bush*2,()=>{let $=pe(8,34);return $&&[...$,Un(0,6),Un(.9,1.9),-.05]}),Q("rocks",52,()=>{let $=pe(12,40);return $&&[...$,Un(0,6),Un(.35,.8),-.08]}),Q("boulder",44,()=>{let $=pe(13,45);return $&&[...$,Un(0,6),Un(.8,2.4),-.15]}),Q("trunk",34,()=>{let $=pe(10,30);return $&&[...$,Un(0,6),Un(.9,1.4),.15]})}var Q2={pistol:3,magnum:2,smg:3,shotgun:2,coach:2,rifle:2,lmg:3,marksman:2,crossbow:3,search:6,eat:2,bolt:5,wreck:2,horn:1,dry:2,magout:3,magin:3,pump:2,shell:3,draw:3,casing:3,zmoan:11,zchase:8,zatk:7,zpain:7,zdeath:5,zroar:5,hurt:5,flesh:4,head:3,body:2,metal:3,road:8,grass:6,wood:8,raven:2,crank:1,door:1,start:1},An,ju;var Ju={},w0=0,o1={},T0={};async function a1(){try{let i=await(await fetch("sounds.json")).json();for(let e in i){let t=atob(i[e]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);T0[e]=n.buffer}}catch(i){console.warn("sonidos",i)}}document.addEventListener("visibilitychange",()=>{An&&(document.hidden?An.suspend():An.resume())});function ap(){if(An){An.resume();return}try{An=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})}catch{return}let i=An.createDynamicsCompressor();i.threshold.value=-5,i.ratio.value=12,i.attack.value=.002,i.release.value=.18,i.connect(An.destination),ju=An.createGain(),ju.gain.value=.9,ju.connect(i);for(let e in T0)An.decodeAudioData(T0[e].slice(0)).then(t=>{Ju[e]=t,e==="wind"&&E0("wind",.55)}).catch(()=>{})}function E0(i,e){let t=An.createBufferSource();t.buffer=Ju[i],t.loop=!0,t.loopStart=.1,t.loopEnd=t.buffer.duration-.12;let n=An.createGain();return n.gain.value=e,t.connect(n).connect(ju),t.start(0,.1),{s:t,g:n}}function Xe(i,e=1,t=1,n=0,s=0,r=0){if(!An||w0>22)return;let o=Q2[i],a=Math.random()*o|0;o>1&&a===o1[i]&&(a=(a+1)%o),o1[i]=a;let l=Ju[i+a];if(!l||e<.01)return;let c=An.createBufferSource();c.buffer=l,c.playbackRate.value=t*(.97+Math.random()*.06);let u=An.createGain();u.gain.value=e;let h=c;if(s>6){let d=An.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(900,14e3/(1+s*.16)),h.connect(d),h=d}h.connect(u);let f=u;if(n&&An.createStereoPanner){let d=An.createStereoPanner();d.pan.value=n,u.connect(d),f=d}f.connect(ju),w0++,c.onended=()=>w0--,c.start()}var gs=(i,e)=>setTimeout(i,e*1e3),Et={shot(i){Xe(i,i==="crossbow"?.7:i==="smg"?.8:i==="rifle"||i==="lmg"?.9:1),"pistol smg rifle lmg".includes(i)&&gs(()=>Xe("casing",.22,1,.35),.42+Math.random()*.15)},bolt(){Xe("bolt",.8),gs(()=>Xe("casing",.3,.85,.3),.5)},jump(){Xe("grass",.5,.8)},land(){Xe("body",.35,1.3),Xe("grass",.7,.8)},swing(){Xe("draw",.5,1.4)},door(){Xe("door",.8)},boom(i,e){Xe("shotgun",i,.42,0,e*.4),Xe("marksman",i,.36,0,e*.4),Xe("lmg",i*.8,.3,0,e*.4),gs(()=>Xe("wreck",i*.8,.7,0,e*.4),.1),gs(()=>Xe("metal",i*.6,.8,0,e*.4),1.3)},wreck(){Xe("wreck",1,.8),gs(()=>Xe("wreck",.9),.12),Xe("body",1,.7)},pump(){Xe("pump",.8),gs(()=>Xe("casing",.4,.8,.3),.45)},reload(i){if(i==="magnum"||i==="coach"){Xe("bolt",.5),[.5,.95,1.4].forEach(e=>gs(()=>Xe("shell",.7),e)),gs(()=>Xe("draw",.6),2);return}if(i==="crossbow"){Xe("bolt",.6,.8),gs(()=>Xe("draw",.6),1.2);return}Xe("magout",.8),gs(()=>Xe("magin",.9),.75),gs(()=>Xe("draw",.7),1.35)},shell(){Xe("shell",.9)},draw(){Xe("draw",.7)},step(i){Xe(i,i==="grass"?.5:.42)},pick(){Xe("magin",.45,1.15)},thud(){Xe("body",.8)},crash(){Xe("metal",1,.7),Xe("body",.9)},flesh(i){Xe(i?"head":"flesh",.7)},click(){Xe("dry",.8)},hurt(){Xe("body",.55,1.2),Xe("hurt",.8)},crank(){Xe("crank",.8)},start(){Xe("door",.8),gs(()=>Xe("start",.9),.35)},raven(){Xe("raven",.25,1,Math.random()*1.6-.8,20)}},Wr;function lp(i){if(!An)return;if(i<0){Wr&&(Wr.a.g.gain.setTargetAtTime(0,An.currentTime,.2),Wr.b.g.gain.setTargetAtTime(0,An.currentTime,.2));return}if(!Wr){if(!Ju.idle||!Ju.load)return;Wr={a:E0("idle",0),b:E0("load",0)}}let e=Math.min(1,i/12),t=An.currentTime,n=i<6?i/6:i<12?.55+(i-6)/13:.6+(i-12)/18;Wr.a.g.gain.setTargetAtTime(.8*(1-e*.8),t,.12),Wr.a.s.playbackRate.setTargetAtTime(.95+n*.7,t,.12),Wr.b.g.gain.setTargetAtTime(.15+.75*e,t,.12),Wr.b.s.playbackRate.setTargetAtTime(.62+n*.5,t,.12)}var{R:K,rnd:Pt,roadX:yt,roadY:Jl,roadYaw:_s,height:wt,SIDE:ah}=op,Zn=(i,e)=>ri-i*ln-e,eR=ln,xe=i=>document.getElementById(i),J=(i=0,e=0,t=0)=>new D(i,e,t),ot=(i,e,t)=>Math.min(t,Math.max(e,i)),vt=(i,e,t)=>i+(e-i)*t,Zr=(i,e,t)=>{let n=(e-i)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),i+n*Math.min(1,t)},uc=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,z1={baja:{lite:1,direct:1,grass:1500,grassR:17,trees:480,nearTrees:0,treeR:20,bush:8,shadow:1024,shEvery:4,px:1.6,far:55,act:7,st:.62},media:{lite:1,direct:1,grass:3600,grassR:25,trees:800,nearTrees:3,treeR:26,bush:18,shadow:1536,shEvery:2,px:1.9,far:70,act:12,st:.8},alta:{grass:15e3,grassR:42,trees:1700,nearTrees:12,treeR:55,bush:70,shadow:4096,shEvery:1,ao:!0,px:1.75,msaa:4,bloom:!0,far:95,act:40,st:1}},gr=new URLSearchParams(location.search).get("q")||null;try{gr=gr||localStorage.getItem("rm_q2")}catch{}z1[gr]||(gr=uc?"baja":"alta");var Bt=z1[gr],cn=new gd({canvas:xe("c"),antialias:!!Bt.direct,powerPreference:"high-performance"});cn.shadowMap.enabled=!0;cn.shadowMap.autoUpdate=!1;cn.shadowMap.type=sa;Bt.direct?(pt.tonemapping_pars_fragment=pt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){color=ACESFilmicToneMapping(color);float l=dot(color,vec3(.3,.59,.11));color=mix(vec3(l),color,.92);vec3 s=sqrt(color);s=mix(s,s*s*(3.-2.*s),.3);color=s*s;return color*mix(vec3(.94,1.,1.07),vec3(1.07,1.,.92),smoothstep(.03,.5,l));}"),cn.toneMapping=aa):cn.toneMapping=oa;cn.toneMappingExposure=1.12;cn.info.autoReset=!1;var tt=new sl,ys=new sl,mp=new Fe(.5,.5,.49);tt.fog=new Fc(mp,.0048);var He=new Nn(68,2,.06,900),Vs=new Nn(52,2,.01,10);tt.add(He);ys.add(Vs);var fp=J(-.9,0,-.45).normalize().multiplyScalar(Math.cos(.335)).setY(Math.sin(.335)),$n=new co(new Fe(1,.8,.58),5.2);$n.castShadow=!0;$n.shadow.bias=-4e-4;$n.shadow.normalBias=.07;tt.add($n,$n.target);{let i=$n.shadow.camera;i.near=1,i.far=190}var Bs=new ia(16770754,0,75,.5,.6,1.05);tt.add(Bs,Bs.target);var k1={nt:{value:0}},ih=new co(new Fe(1,.82,.62),3.6);ys.add(ih,ih.target);var xr=new lo(16758122,0,16,1.6);tt.add(xr);var gp=new lo(16758122,0,4,1.5);ys.add(gp);var xs,qr,l1,Ea,z0,A0=xe("stage"),eh=!1,So=1,Sa=1,dr=1;try{dr=ot(+localStorage.getItem("rm_sc_"+gr)||1,.55,1)}catch{}var k0=class extends Lu{constructor(e,t){super(e,t),this.clear=!1,this.clearDepth=!0}};function tR(){if(Bt.direct){xe("vig").hidden=!1;return}let i=new xn(4,4,{type:fn,samples:Bt.msaa});if(xs=new Td(cn,i),xs.addPass(new Lu(tt,He)),Bt.ao){qr=new Fu(tt,He,4,4);{let e=qr._overrideVisibility;qr._overrideVisibility=function(){e.call(this);let t=this._visibilityCache;tt.traverse(n=>{n.isSprite&&n.visible&&(n.visible=!1,t.push(n))})}}qr.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.25,samples:12}),qr.blendIntensity=1,xs.addPass(qr)}else qr=null;z0=new k0(ys,Vs),xs.addPass(z0),Bt.bloom&&(l1=new El(new se(4,4),.055,.5,1.6),xs.addPass(l1)),xs.addPass(new Rd),Ea=new Tl({uniforms:{tDiffuse:{value:null},t:{value:0},hurt:{value:0},ads:{value:0},px:{value:new se}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,hurt,ads;uniform vec2 px;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t)*43758.5);}
  void main(){vec3 c=texture2D(tDiffuse,u).rgb;vec3 b=(texture2D(tDiffuse,u+vec2(px.x,0)).rgb+texture2D(tDiffuse,u-vec2(px.x,0)).rgb+texture2D(tDiffuse,u+vec2(0,px.y)).rgb+texture2D(tDiffuse,u-vec2(0,px.y)).rgb)*.25;c+=(c-b)*.45;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90);
  c=mix(c,c*c*(3.-2.*c),.35);c*=mix(vec3(.95,1.,1.06),vec3(1.05,1.,.93),smoothstep(.15,.75,l));vec2 q=u-.5;float v=dot(q,q);c*=1.-v*.75;c=mix(c,vec3(.32,0.,0.),hurt*smoothstep(.05,.45,v));c+=(h(u)-.5)*.028;gl_FragColor=vec4(c,1.);}`}),xs.addPass(Ea)}function lh(){let i=innerWidth,e=innerHeight;eh=uc&&e>i,So=eh?e:i,Sa=eh?i:e,A0.style.width=So+"px",A0.style.height=Sa+"px",A0.style.transform=eh?`translateX(${i}px) rotate(90deg)`:"";let t=Math.min(devicePixelRatio||1,Bt.px)*dr;cn.setPixelRatio(t),cn.setSize(So,Sa,!1),xs&&(xs.setPixelRatio(t),xs.setSize(So,Sa)),He.aspect=Vs.aspect=So/Sa,He.updateProjectionMatrix(),Vs.updateProjectionMatrix(),Ea&&Ea.uniforms.px.value.set(1/(So*t),1/(Sa*t))}var R0=i=>eh?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY};function nR(){$n.shadow.mapSize.set(Bt.shadow,Bt.shadow),$n.shadow.map&&($n.shadow.map.dispose(),$n.shadow.map=null);let i=Bt.shadow>2048?42:Bt.shadow>1024?26:20,e=$n.shadow.camera;e.left=e.bottom=-i,e.right=e.top=i,e.updateProjectionMatrix(),$n.shadow.radius=2.2}var ai={motor:1,bateria:1,nafta:1,rueda:4},rx={motor:"Motor",bateria:"Bater\xEDa",nafta:"Nafta",rueda:"Rueda"},A={on:!1,t:0,hp:100,meds:1,kills:0,parts:{motor:0,bateria:0,nafta:0,rueda:0},food:1,chase:!0,driving:!1,installed:!1,hold:0,over:!1,hurt:0,tod:.06,N:0,tun:0,kits:0,gren:3,ht:70,bk:700,lv:1},N={pos:J(yt(4)-1.2,0,4),yaw:0,pitch:0,vel:J(),step:0,bob:0,ads:0,kick:0,kickY:0,vy:0,run:0},wo=.012,It={pistol:{name:"Pistola 9 mm",dmg:36,rate:.2,mag:12,clip:12,res:36,have:!0,pellets:1,spread:.006,kick:.035,eye:[8,21,-13],u:wo,muzzle:[-.933,18.565,43.536],ads:{at:[-.457,17.038,11.814],dir:[-.0385,.0895,.9952],relief:30},fov:46},shotgun:{name:"Escopeta",dmg:19,rate:.95,mag:6,clip:6,res:12,have:!1,pellets:9,spread:.038,kick:.1,eye:[9,22,-15],u:wo,muzzle:[-1.315,15.749,83.43],ads:{at:[-1.559,18.59,28.912],dir:[-.009,.028,.9996],relief:14},fov:46},rifle:{name:"Carabina",dmg:30,rate:.11,mag:30,clip:30,res:60,have:!1,pellets:1,spread:.009,kick:.022,auto:!0,eye:[.18,.43,-.3],u:.6,muzzle:[-.005,.327,1.416],ads:{at:[-.009,.466,.134],dir:[-.003,.078,.9969],relief:.4},fov:42}},Hs={m9:36,m357:0,esc:0,m556:0,m308:0,virote:0},c1={m9:"Balas 9 mm",m357:"Balas .357",esc:"Cartuchos",m556:"Balas 5,56",m308:"Balas .308",virote:"Virotes"},H1={m9:18,m357:9,esc:7,m556:30,m308:6,virote:4};Object.assign(It,{magnum:{name:"Rev\xF3lver .357",dmg:98,rate:.5,mag:6,clip:6,have:!1,pellets:1,spread:.004,kick:.085,eye:[5,24,-27],u:wo,muzzle:[-.198,17.558,30.983],ads:{at:[-.706,14.184,3.197],dir:[-.0022,.1324,.9912],relief:32},fov:46,rts:2.1},smg:{name:"Subfusil",dmg:25,rate:.078,mag:30,clip:30,have:!1,pellets:1,spread:.016,kick:.013,auto:!0,eye:[9,22,-15],u:wo,muzzle:[-.396,14.415,46.882],ads:{at:[-.55,18.888,4.61],dir:[-.005,.074,.9972],relief:18},fov:44},coach:{name:"Recortada",dmg:24,rate:.26,mag:2,clip:2,have:!1,pellets:11,spread:.062,kick:.12,eye:[9,18,-15],u:wo,muzzle:[.443,5.599,50.684],ads:{at:[-.592,5.27,8.86],dir:[-.0082,.0947,.9955],relief:14},fov:48,rts:1.3},marksman:{name:"Fusil con mira",dmg:210,rate:1.35,mag:5,clip:5,have:!1,pellets:1,spread:8e-4,hip:.03,kick:.11,after:"bolt",scope:!0,eye:[9,22,-15],u:wo,muzzle:[-.639,10.505,86.027],ads:{at:[-1.099,16.456,2.907],dir:[-.008,.097,.9952],relief:10},fov:15,rts:1.05},lmg:{name:"Ametralladora",dmg:36,rate:.1,mag:75,clip:75,have:!1,pellets:1,spread:.014,kick:.02,auto:!0,eye:[9,22,-15],u:wo,muzzle:[-.3,16.916,81.791],ads:{at:[-.66,23.886,3.824],dir:[0,.02,.9998],relief:10},fov:46,rts:1.45},crossbow:{name:"Ballesta",dmg:170,rate:.4,mag:1,clip:1,have:!1,pellets:1,spread:.001,hip:.02,kick:.03,quiet:!0,scope:!0,eye:[10,25,-47],u:wo,muzzle:[.629,13.115,67.389],ads:{at:[.904,18.76,-24.57],dir:[0,-.0077,1],relief:10},fov:22,rts:1.9}});It.shotgun.after="pump";for(let[i,e]of Object.entries({pistol:"m9",smg:"m9",magnum:"m357",shotgun:"esc",coach:"esc",rifle:"m556",lmg:"m556",marksman:"m308",crossbow:"virote"}))delete It[i].res,It[i].am=e,Object.defineProperty(It[i],"res",{get:()=>Hs[e],set:t=>{Hs[e]=t}});var Ti=["pistol","magnum","smg","shotgun","coach","rifle","marksman","lmg","crossbow"],Ut="pistol",li={},de={x:0,y:0,fire:!1,use:!1,ads:!1,run:!1,gas:0,brk:0,keys:{}},Ht={},ci=[],Zt=[],it,V1;var u1=async i=>{let e=await fetch(`${Bt.lite&&i!=="env"?"l":"a"}/${i}.json`);if(!e.ok)throw new Error("No se pudo cargar "+i);let t=atob((await e.json()).b64),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n.buffer},iR=new vd;async function sR(){let i="police woman hazmat crawler butcher pistol magnum smg shotgun coach rifle marksman lmg crossbow arms cabinet dresser b1 b2 b3 crate box crate2 bed sofa table pickup house gas warehouse burnt suv van sedan ranger busstop dumpster medkit ammo jerrycan barrel barrier pine1 pine2 bush rocks boulder trunk".split(" "),e=0,t=i.length+4,n=()=>{let h=Math.round(++e/t*100);xe("bar2").style.width=h+"%",xe("pct").textContent=h+"%",xe("load").textContent=h<30?"Abriendo la ruta\u2026":h<55?"Cargando armas y provisiones\u2026":h<80?"Acomodando casas y veh\xEDculos\u2026":"Despertando a los zombies\u2026"},s=[...i];await Promise.all([0,1,2,3].map(async()=>{for(;s.length;){let h=s.shift();Ht[h]=await iR.parseAsync(await u1(h),""),Ht[h].scene.traverse(f=>{if(f.isMesh){f.castShadow=f.receiveShadow=!0;for(let d of["map","normalMap","roughnessMap"])f.material[d]&&(f.material[d].anisotropy=4)}}),n()}})),V1=await(await fetch("a/clips.json")).json(),await a1(),n();let r=new Sd().parse(await u1("env")),o=new Qn(r.data,r.width,r.height,yi,r.type);o.colorSpace=On,o.minFilter=o.magFilter=Wt,o.flipY=!0,o.needsUpdate=!0,o.mapping=xl;let a=new bl(cn);tt.environment=ys.environment=a.fromEquirectangular(o).texture,tt.environmentIntensity=1.15,ys.environmentIntensity=1.2,n();let l=await ii("sky.webp",!0,!1);l.wrapS=Dn,l.generateMipmaps=!1,l.minFilter=Wt;let c=new hn({side:Hn,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{nt:k1.nt,m:{value:l},s:{value:fp},f:{value:mp}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform sampler2D m;uniform vec3 s,f;uniform float nt;varying vec3 d;float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,1.-(.5-asin(clamp(n.y,-.1,1.))/3.14159265)/.54);vec3 c=texture2D(m,u).rgb*2.;float k=max(dot(n,s),0.);c*=mix(vec3(1.),vec3(.016,.024,.045),nt);if(nt>.2&&n.y>.02){vec3 q=n*170.,g=floor(q);float h=hs(g);c+=step(.991,h)*smoothstep(.42,.05,length(fract(q)-.5))*fract(h*913.)*1.5*(nt-.2)*smoothstep(.02,.25,n.y);}c+=nt*vec3(.75,.85,1.)*(smoothstep(.99984,.99990,k)*2.2+pow(k,300.)*.10+pow(k,20.)*.012);c+=(1.-nt)*vec3(1.,.8,.55)*(pow(k,1400.)*12.+pow(k,60.)*.35+pow(k,8.)*.04);c=mix(c,f*(1.+pow(k,5.)*.9*(1.-nt*.7)),smoothstep(.13,.0,n.y)*.8);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),u=new dt(new cl(800,48,24),c);u.frustumCulled=!1,u.renderOrder=-1,tt.add(u),n()}var Gs=i=>Ht[i].scene.clone(!0);function $l(i,{size:e,axis:t="z",turn:n=0,h:s}){let r=Ht[i].scene;r.rotation.y=n,r.updateMatrixWorld(!0);let o=new ft().setFromObject(r,!0),a=o.getSize(J()),l=s?s/a.y:e/a[t];r.scale.multiplyScalar(l),r.updateMatrixWorld(!0),o.setFromObject(r,!0);let c=o.getCenter(J());r.position.x-=c.x,r.position.z-=c.z,r.position.y-=o.min.y;let u=new St;u.add(r),Ht[i].scene=u}var vs=[],zi=[],Xi=[],G1=0;function Wi(i,e,t,n=0,{s=1,solid:r=!0,dy:o=0,abs:a=!1,tilt:l=0,vis:c=170}={}){let u=Gs(i),h=a?t:yt(e)+t;u.position.set(h,wt(h,e)+o,e),u.rotation.set(l,n,l*.7,"YXZ"),u.scale.setScalar(s),tt.add(u),u.updateMatrixWorld(!0);let f=r?hr(i,u):null;return i==="barrel"&&(u.userData.bi=G1++),i==="barrel"&&zi.push({o:u,it:f,hp:100,burn:0,t:0}),u.userData.vis=c,u.userData.it=f,u.userData.n=i,u.traverse(d=>{d.matrixAutoUpdate=!1}),vs.push(u),u}var mr={police:{h:1.8,sp:1},woman:{h:1.68,sp:1.05},hazmat:{h:1.82,sp:.95},butcher:{h:2.02,sp:.9,hp:230},crawler:{sp:.6}},h1=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Int16Array(t.buffer)};function rR(){for(let i of["police","woman","hazmat"]){let e=V1[i],t=[];for(let[n,s]of Object.entries(e.c)){let r=Float32Array.from({length:s.n},(a,l)=>l/s.fps),o=[];for(let[a,l]of Object.entries(s.q))o.push(new Rs(a+".quaternion",r,Float32Array.from(h1(l),c=>c/32767)));o.push(new $s(s.hip+".position",r,Float32Array.from(h1(s.hp),a=>a*s.hs))),t.push(new Nr(n,-1,o))}Ht[i].animations=t}{let i=Ht.crawler.animations[0];i.name="walk";for(let e of i.tracks)if(/Hips[^.]*\.position$/.test(e.name)){let t=e.values,n=t.length/3,s=t.length-3,r=[t[s]-t[0],t[s+1]-t[1],t[s+2]-t[2]],o=Math.max(...r.map(Math.abs));for(let a=0;a<n;a++)for(let l=0;l<3;l++)Math.abs(r[l])>o*.3&&(t[a*3+l]=t[l])}}for(let i in mr){let e=Ht[i].scene;e.traverse(d=>{if(!d.isMesh)return;let p=d.material;p.transparent=/lens|glass|lash/i.test(p.name),p.transparent||(p.alphaTest=i==="crawler"||/Hair|hair/.test(p.name)?.4:0,p.depthWrite=!0),p.roughness=Math.max(p.roughness??1,.55),p.metalness=0,p.envMapIntensity=.85});let t={};e.traverse(d=>{d.isBone&&(t[d.name]=d)});let n=new uo(e),s=Ht[i].animations.find(d=>d.name===(i==="crawler"?"walk":"hit"))||Ht[i].animations[0],r=n.clipAction(s);r.play(),n.setTime(.01),e.updateMatrixWorld(!0);let o=Object.values(t).find(d=>/Head(_\d+)?$/.test(d.name)),a=1e9,l=1e9,c=-1e9,u=1e9,h=-1e9;for(let d of Object.values(t)){let p=d.getWorldPosition(J());/_rootJoint/.test(d.name)||(a=Math.min(a,p.y),u=Math.min(u,p.z),h=Math.max(h,p.z))}let f=o.getWorldPosition(J());mr[i].k=i==="crawler"?1.75/(h-u):mr[i].h*.9/(f.y-a),mr[i].y0=-a*mr[i].k+(i==="crawler"?.06:.02),r.stop(),n.uncacheRoot(e)}}var Qu=(i,e)=>{let t;return i.traverse(n=>{!t&&n.isBone&&e.test(n.name)&&(t=n)}),t};function hc(i,e,t,n="idle"){let s=new St,r=ha(Ht[i].scene),o=mr[i],a=o.k*K(.95,1.05),l=new St;l.scale.setScalar(a),l.position.y=o.y0,l.add(r),s.add(l),s.position.set(e,wt(e,t),t),tt.add(s),r.traverse(p=>{p.isMesh&&(p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0)});let c=new uo(r),u={};for(let p of Ht[i].animations){let v=u[p.name]=c.clipAction(p);/attack|hit|death/.test(p.name)&&(v.setLoop(Su),v.clampWhenFinished=!0)}let h={head:Qu(r,/Head(_\d+)?$/),chest:Qu(r,/(Spine2|spine_03)(_\d+)?$/),hip:Qu(r,/(Hips|pelvis)(_\d+)?$/),kl:Qu(r,/(LeftLeg|calf_l)(_\d+)?$/),kr:Qu(r,/(RightLeg|calf_r)(_\d+)?$/)},f=i!=="crawler"&&i!=="butcher"&&Pt()<.24,d={kind:i,root:s,g:l,mx:c,act:u,b:h,hp:o.hp||100,state:n,yaw:K(0,6.3),runner:f,speed:f?K(3.1,3.9):i==="crawler"?.55:K(.75,1.15),walk:u.walk2&&Pt()<.5?"walk2":"walk",cur:"",atk:0,stun:0,dead:0,gr:K(1,7),s:a,lat:e-yt(t),id:s3++};return Si(d,u.idle?"idle":"walk",0),d.act[d.cur]&&(d.act[d.cur].time=Pt()*2),Zt.push(d),d}function Si(i,e,t=.25,n=1){i.act[e]||(e=i.act.walk?"walk":e);let s=i.act[e];if(!s||(s.timeScale=n,i.cur===e&&s.isRunning()))return;let r=i.act[i.cur];i.an=(i.an|0)+1,s.reset(),s.timeScale=n,s.setEffectiveWeight(1).fadeIn(t).play(),r&&r!==s&&r.fadeOut(t),i.cur=e}var zt=J(),Bi=J();function Io(i,e,t){i.dead=.001,_e.cli||(A.kills++,i.boss&&kR(i)),Xe("zdeath",ic(i),i.kind==="butcher"?.78:i.kind==="woman"?1.12:1,Lo(i),i.d),setTimeout(()=>Xe("body",.6*ic(i),1,Lo(i),i.d),850),i.act.death?Si(i,"death",.12,1.15+Pt()*.3):i.act[i.cur].paused=!0,t&&fc(i.b.head.getWorldPosition(J()),e,30)}var Ra=i=>Math.hypot(i.root.position.x-N.pos.x,i.root.position.z-N.pos.z),ic=i=>ot(1.1-Ra(i)/38,0,1),Lo=i=>{let e=Math.atan2(i.root.position.x-N.pos.x,i.root.position.z-N.pos.z);return ot(-Math.sin(e-N.yaw-Math.PI)*.8,-1,1)},xp=J(),_p=0,yp=0;function oR(i){if(_e.cli){S3(i);return}let e=Up()&&!me.dn,t=0;yp++,He.getWorldDirection(xp),_p=Math.cos(Math.min(1.4,He.fov*.0175*1.35));let n=!A.driving&&(N.climb||0);for(let s of Zt)s.d=Ra(s),s.dr=e?Math.hypot(s.root.position.x-me.pos.x,s.root.position.z-me.pos.z):1e9,s.dm=Math.min(s.d,s.dr);yp%20===0&&Zt.sort((s,r)=>s.d-r.d);for(let s of Zt){let r=s.root.position,o=s.d,a=s.boss?150:A.sc?210:Bt.far,l=o<a&&!s.gone;l&&A.sc&&o>30&&(zt.copy(r).setY(r.y+1).sub(He.position).normalize(),l=zt.dot(xp)>_p),s.root.visible=l;let c=e&&(s.dr<o-1||A.down>0)?r3:yM,u=c.me?o:s.dr;if(s.gone||!l&&s.dm>Bt.far)continue;let h=t++<Bt.act;if(s.dead){if(s.dead+=i,s.dead<4&&s.mx.update(i),s.dead>1.6&&!s.pool){s.pool=1;let M=s.b.hip.getWorldPosition(J());Y1(M.x,M.z)}s.dead>40&&s.dm>25&&(s.gone=!0);continue}if(s.dm>70&&!s.boss&&!A.sc&&!(e&&me.sc))continue;let f=!c.drv&&c.pos.y-r.y>2.1,d=c.me&&A.down>0;s.atk=Math.max(0,s.atk-i),s.stun=Math.max(0,s.stun-i),s.gr-=i,s.gr<0&&o<32&&(s.gr=K(3,10),Xe(s.kind==="butcher"?"zroar":s.state==="chase"?"zchase":"zmoan",.85*ic(s)**1.5,s.kind==="butcher"?.85:s.kind==="woman"?1.1:K(.92,1.04),Lo(s),o));let p=u<(s.kind==="crawler"?16:26)+(A.noise>0?26:0)+A.N*9||c.drv&&u<45||s.boss;d?s.state="idle":s.state==="idle"&&(p&&Pt()<.04||u<7||s.hp<(s.hp0||mr[s.kind].hp||100))&&(s.state="chase"),s.state==="chase"&&u>62&&!s.boss&&!(s.hunt>A.t)&&(s.state="idle");let v=0;if(s.state==="chase"){let M=Math.atan2(c.pos.x-r.x,c.pos.z-r.z);s.yaw=Zr(s.yaw,M,i*(s.runner?5:2.6));let y=s.boss?3:s.kind==="crawler"?1.25:1.45;if(s.hitT>0){if(s.hitT-=i,s.hitT<=0&&u<y+(c.drv?2:.5)&&c.drv)c.me?(Kr(ut,s.boss?16:2.2),Et.crash()):_e.ev("cd",s.boss?16:2.2);else if(s.hitT<=0&&u<y+.5&&!c.drv&&!f){let S=s.boss?22:s.kind==="butcher"?12:s.kind==="crawler"?4:6;c.me?xx(S):_e.ev("hit",S)}}f&&u<4+(s.rk??=Pt())*12?(s.yaw=Zr(s.yaw,M+(s.rk<.5?1:-1)*(u<4+s.rk*12-1.5?2.1:1.35),i*5),v=s.kind==="crawler"?.5:.85,s.runner&&s.cur==="run"&&Si(s,s.walk,.3)):u<y&&!c.drv&&!f||c.drv&&Math.abs(c.sp)<2.5&&u<(s.boss?4.2:2.7)?s.atk<=0&&s.stun<=0&&(s.atk=s.kind==="crawler"?1.4:1.7,s.hitT=.62,Si(s,"attack",.12,1.15),Xe(s.kind==="butcher"?"zroar":"zatk",.9,s.kind==="woman"?1.1:1,Lo(s))):s.stun<=0&&!(s.atk>.5&&s.cur==="attack")&&(v=s.speed*(s.runner&&u<4?.8:1)*(1+A.N*.14))}else!s.wt||s.wt<A.t?(s.wt=A.t+K(3,9),s.wyaw=K(0,6.3),s.wm=Pt()<.5):s.wm&&(s.yaw=Zr(s.yaw,s.wyaw,i),v=.45*(s.kind==="crawler",1));if(v){r.x+=Math.sin(s.yaw)*v*i,r.z+=Math.cos(s.yaw)*v*i;for(let M of Zt)if(M!==s&&!M.dead){let y=r.x-M.root.position.x,S=r.z-M.root.position.z,w=Math.hypot(y,S);w<.65&&w>.001&&(r.x+=y/w*(.65-w)*.5,r.z+=S/w*(.65-w)*.5)}s.runner&&s.state==="chase"&&v>1?Si(s,"run",.25,s.speed/2.9):Si(s,s.walk,.3,s.kind==="crawler"?1:v/(s.walk==="walk2"?.62:.85))}else s.stun<=0&&s.atk<=(s.kind==="crawler"?9:.35)&&s.state!=="chase"&&Si(s,"idle",.3);let m=s.dm<32;if(s.fr=(s.fr|0)+1,m&&(!Bt.direct||o<9||s.fr%3===0)||s.fr%5===0){Gr(r,.3),Os(r,s.kind==="crawler"?.45:.3,s.kind==="crawler"?.2:.55,s.kind==="crawler"?.4:1.4);let M=m?ms(r.x,r.y,r.z):wt(r.x,r.z);r.y=vt(r.y,M,Math.min(1,i*(Bt.direct&&o>9?30:12)))}s.root.rotation.y=s.yaw;let x=(o>45?3:o>25?2:1)*(Bt.direct&&o>14?2:1)*(h?1:2);s.sk=(s.sk|0)+1,s.acc=(s.acc||0)+i,s.sk%x===0&&(s.mx.update(s.acc),s.acc=0);let _=o<(Bt.shadow>2048?42:Bt.shadow>1024?16:11);_!==s.sh&&(s.sh=_,s.g.traverse(M=>{M.isMesh&&(M.castShadow=_)}))}}var To=(i,e)=>{let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Gc(t);return n.colorSpace=vn,n},Yi=[],sh,vp,f1=0,Mp=360,H0,W1,rs,ox,V0=[],d1=0;function aR(){let i=new Rt;vp=Array.from({length:Mp},()=>({v:J(),l:0})),i.setAttribute("position",new nn(new Float32Array(Mp*3).fill(-999),3)),sh=new $o(i,new ao({color:3998979,size:.055,map:To(32,t=>{let n=t.createRadialGradient(16,16,2,16,16,15);n.addColorStop(0,"#fff"),n.addColorStop(.7,"#fff"),n.addColorStop(1,"#fff0"),t.fillStyle=n,t.fillRect(0,0,32,32)}),alphaTest:.4})),sh.frustumCulled=!1,tt.add(sh),W1=new Jt({color:2753282,roughness:.16,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,map:To(256,(t,n)=>{t.fillStyle="#fff";for(let s=0;s<60;s++){let r=Math.random()*6.3,o=Math.random()**.6*78;t.globalAlpha=.9,t.beginPath(),t.ellipse(n/2+Math.cos(r)*o,n/2+Math.sin(r)*o,12+Math.random()*26*(1-o/110),9+Math.random()*22*(1-o/110),r,0,7),t.fill()}})}),H0=new zn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,map:To(64,t=>{let n=t.createRadialGradient(32,32,2,32,32,28);n.addColorStop(0,"#000"),n.addColorStop(.25,"#060504"),n.addColorStop(.35,"#2a2520aa"),n.addColorStop(1,"#2a252000"),t.fillStyle=n,t.fillRect(0,0,64,64)})});for(let t=0;t<30;t++){let n=new dt(new Ji(.11,.11),H0);n.visible=!1,tt.add(n),V0.push(n)}ox=To(128,t=>{for(let n=0;n<26;n++){let s=Math.random()*6.3,r=Math.random()*30,o=14+Math.random()*20,a=t.createRadialGradient(64+Math.cos(s)*r,64+Math.sin(s)*r,0,64+Math.cos(s)*r,64+Math.sin(s)*r,o);a.addColorStop(0,"rgba(255,255,255,.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}});let e=To(256,t=>{t.translate(128,128),t.globalCompositeOperation="lighter";for(let s=0;s<13;s++){t.save(),t.rotate(Math.random()*6.3);let r=60+Math.random()*64,o=t.createLinearGradient(0,0,r,0);o.addColorStop(0,"rgba(255,240,200,.9)"),o.addColorStop(.4,"rgba(255,170,70,.45)"),o.addColorStop(1,"rgba(255,90,10,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(0,-7),t.quadraticCurveTo(r*.5,-9,r,0),t.quadraticCurveTo(r*.5,9,0,7),t.fill(),t.restore()}let n=t.createRadialGradient(0,0,0,0,0,60);n.addColorStop(0,"#fff"),n.addColorStop(.35,"rgba(255,220,150,.8)"),n.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=n,t.fillRect(-128,-128,256,256)});rs=new Hi(new $i({map:e,blending:js,depthWrite:!1,transparent:!0,color:new Fe(5,4.2,3.2)})),rs.visible=!1,Vs.add(rs)}function fc(i,e,t=12){let n=sh.geometry.attributes.position;for(let s=0;s<t;s++){let r=f1=(f1+1)%Mp;n.setXYZ(r,i.x,i.y,i.z),vp[r].l=K(.4,.9),vp[r].v.set(e.x*K(.3,3)+K(-1.1,1.1),e.y*K(.3,2)+K(-.3,1.9),e.z*K(.3,3)+K(-1.1,1.1))}n.needsUpdate=!0,Ws(i,.22,.35,4852230,.55)}function Ws(i,e,t,n=11905690,s=.5,r=.3){let o=new Hi(new $i({map:ox,color:n,transparent:!0,opacity:s,depthWrite:!1,rotation:K(0,6)}));o.position.copy(i),o.scale.setScalar(e),tt.add(o),Yi.push({m:o,l:t,L:t,s:e,op:s,rise:r})}var p1=new Ci,m1=J();function G0(i,e,t){let n=t,s=null;p1.set(i,e);for(let r of zi)if(r.o.visible&&(r.box||(r.box=new ft().setFromObject(r.o).expandByScalar(-.03)),p1.intersectBox(r.box,m1))){let o=m1.distanceTo(i);o<n&&(n=o,s=r)}return s&&{b:s,t:n}}var W0=null;function lR(){let i=(e,t)=>To(192,n=>{for(let s=0;s<70;s++){let r=Math.random()*6.3,o=Math.random()**.7*58,a=(16+Math.random()*24)*(1-o/130),l=o/58,c=96+Math.cos(r)*o,u=96+Math.sin(r)*o,h=n.createRadialGradient(c-a*.2,u-a*.25,0,c,u,a),f=e(l+Math.random()*.25);h.addColorStop(0,`rgba(${f},${t})`),h.addColorStop(.6,`rgba(${f},${t*.55})`),h.addColorStop(1,`rgba(${f},0)`),n.fillStyle=h,n.fillRect(0,0,192,192)}});dp=i(e=>e<.35?"255,236,150":e<.6?"255,176,52":e<.95?"240,96,14":"120,34,8",.75),W0=i(e=>{let t=30+Math.random()*48|0;return`${t+6},${t+1},${t-4}`},.6);for(let e of[dp,W0]){let t=new Hi(new $i({map:e,transparent:!0,depthWrite:!1,toneMapped:e!==dp}));t.visible=!1,tt.add(t)}}var dp;function Ro(i,e,t,n,s,r=1,o){let a=new Hi(new $i({map:n?dp:W0,transparent:!0,depthWrite:!1,toneMapped:!n,opacity:r,rotation:K(0,6)}));a.renderOrder=n?4:3,a.position.copy(i),a.scale.setScalar(e),tt.add(a),Yi.push({m:a,l:t,L:t,s:e,op:r,rise:s,v:o,g:0,big:n?.9:1.6})}function X0(i,e,t,n,s,r,o=0){Ws(i,e,t,16777215,.95,s);let a=Yi[Yi.length-1];return a.m.material.blending=js,a.m.material.color.setRGB(...n),a.v=r,a.g=o,a}function X1(i,e,t){i.hp-=e,Xe("metal",.6,1.5),Ap(),i.hp<=0?i.burn=Math.min(i.burn||9,.06):i.hp<70&&!i.burn&&(i.burn=3.5,i.hole=t.clone());for(let n=0;n<5;n++)X0(t,.04,.3,[6,3,.8],0,J(K(-2,2),K(0,3),K(-2,2)),9)}function cR(i){for(let e of zi.slice())if(e.burn){if(e.burn-=i,e.burn<=0){ax(e);continue}if(e.t-=i,e.t<0){e.t=.08;let t=(e.hole||e.o.position).clone();t.x+=K(-.05,.05),t.z+=K(-.05,.05),Ro(t,K(.2,.36),.45,!0,1.4,.95),Pt()<.45&&(t.y+=.35,Ro(t,.4,1.6,!1,1.4,.6))}}}function ax(i,e){e||_e.ev("bx",i.o.userData.bi),zi.splice(zi.indexOf(i),1);let t=i.o,n=t.position.clone();if(n.y+=.5,i.it){let o=Qt.indexOf(i.it);o>=0&&Qt.splice(o,1)}t.userData.ret&&(t.userData.ret.h[3]=1);let s=Po.find(o=>o.o===t);s&&(s.done=!0),lx(n,7,t,e?2:0);let r=[];t.userData.boom={x:t.position.x,y:t.position.y,z:t.position.z,mats:r},t.matrixAutoUpdate=!0,t.traverse(o=>{o.isMesh&&(r.push([o,o.material]),o.material=o.material.clone(),o.material.color.setRGB(.05,.045,.04),o.material.roughness=1,o.material.metalness=.1)}),t.rotation.order="XYZ",t.userData.ret&&(t.userData.ret.go=0),Xi.push({o:t,v:J(K(-3,3),K(6.5,9),K(-3,3)),w:J(K(-7,7),0,K(-7,7)),go:1})}function lx(i,e,t,n){let s=Math.hypot(i.x-N.pos.x,i.y-.5-N.pos.y,i.z-N.pos.z);Et.boom(ot(1.25-s/90,.15,1),s),A.noise=8,xr.position.copy(i).setY(i.y+1),xr.intensity=700,A.bl=.7,N.kick+=ot(.22-s*.008,0,.16),N.kickY+=K(-.08,.08)*ot(1-s/20,0,1),N.jd=.05*ot(1-s/18,0,1);for(let c=0;c<9;c++){let u=J(K(-1,1),K(0,1.1),K(-1,1));Ro(i.clone().addScaledVector(u,.8),K(1.8,2.9),K(.45,.95),!0,K(.6,2.2),1,u.multiplyScalar(K(1,3)))}for(let c=0;c<4;c++)X0(i.clone().add(J(K(-.4,.4),K(0,.8),K(-.4,.4))),K(1.2,1.8),.22,[4,2.2,.8],1);for(let c=0;c<11;c++){let u=J(K(-1,1),K(0,1.8),K(-1,1));Ro(i.clone().add(u),K(1.6,2.8),K(2.4,5.2),!1,K(.9,2.6),.85,J(u.x*.6,0,u.z*.6))}Xi.push({fire:i.clone().setY(i.y-.4),l:e,t:.3});for(let c=0;c<16;c++){let u=K(0,6.3),h=K(3,9);X0(i,K(.05,.11),K(.6,1.3),[7,3,.6],0,J(Math.cos(u)*h,K(3,9),Math.sin(u)*h),10)}let r=new dt(new Ji(4.4,4.4),H0),o=.8,a=wt(i.x+o,i.z)-wt(i.x-o,i.z),l=wt(i.x,i.z+o)-wt(i.x,i.z-o);if(r.position.set(i.x,ms(i.x,i.y,i.z)+.03,i.z),r.quaternion.setFromUnitVectors(J(0,0,1),J(-a,2*o,-l).normalize()),r.renderOrder=1,tt.add(r),Yi.push({m:r,l:1e9,pool:1}),!n)for(let c of Zt){if(c.dead)continue;let u=c.root.position.x-i.x,h=c.root.position.z-i.z,f=Math.hypot(u,h,Math.max(0,Math.abs(i.y-.5-c.root.position.y)-1));if(c.gone)continue;if(f>8){f<45&&c.state!=="chase"&&Pt()<.6&&(c.state="chase");continue}let d=J(u/(f||1),.5,h/(f||1));c.hp-=330*(1-f/9),c.b.chest&&fc(c.b.chest.getWorldPosition(J()),d,14),c.hp<=0?(Io(c,d),Xi.push({z:c,k:d.clone().multiplyScalar(6*(1-f/10)),l:.5})):(c.boss||(c.stun=1),c.state="chase",c.act.hit&&c.kind!=="butcher"&&Si(c,"hit",.06,.6))}if(!n)for(let c of zi){let u=c.o.position.distanceTo(i);c.o!==t&&u<6&&(c.burn=Math.min(c.burn||9,.12+u*.06+Pt()*.12))}if(!n)for(let c of[..._r,it]){let u=c.g.position.distanceTo(i);u<6.5&&Kr(c,34*(1-u/8))}n!==1&&!A.driving&&s<6.5&&!A.over&&!(A.down>0)&&(A.hp-=(t?85:60)*(1-s/7),A.hurt=1,Et.hurt(),Fn(),A.hp<=0&&hh(!1))}var C0,g1;function cx(){if(!C0){let e=(c,u,h)=>new Jt({color:c,metalness:u,roughness:h});g1=[e(4870704,.25,.62),e(9407616,.85,.38),e(12098108,.8,.35)];let t=[];for(let c=0;c<=30;c++){let u=c/30,h=u*Math.PI,f=Math.sin(h)**.72*.033*(1-(Math.abs(u*7%1-.5)>.42&&u>.1&&u<.9?.11:0));t.push(new se(Math.max(5e-4,f),.046-Math.cos(h)*.046))}let n=new Qo(t,24),s=n.attributes.position;for(let c=0;c<s.count;c++){let u=Math.atan2(s.getZ(c),s.getX(c)),h=Math.abs((u/6.2832*8+8)%1-.5)>.42?.92:1;s.setX(c,s.getX(c)*h),s.setZ(c,s.getZ(c)*h)}n.computeVertexNormals();let r=new As(.011,.014,.03,14).translate(0,.102,0),o=new kn(.012,.004,.032).translate(0,.118,.012),a=new kn(.012,.066,.004).rotateX(-.16).translate(0,.086,.034),l=new ea(.013,.0018,6,20).rotateY(Math.PI/2).translate(-.016,.106,-.012);C0=[[n,0],[r,1],[o,1],[a,0],[l,2]]}let i=new St;for(let[e,t]of C0){let n=new dt(e,g1[t]);n.castShadow=!0,i.add(n)}return i}var Ql=[],cp=J(),pr=null;function q1(i,e){i.v.y-=9.8*e;let t=i.v.length()*e;if(t<1e-5)return!1;cp.copy(i.v).normalize();let n=i.tw&&i.tw.visible;n&&(i.tw.visible=!1);let s=bo(i.p,cp,t+.07,!0);n&&(i.tw.visible=!0);let r=null;s.t<t+.07&&s.n?(r=s.n,i.p.addScaledVector(cp,Math.max(0,s.t-.07))):i.p.addScaledVector(cp,t);let o=wt(i.p.x,i.p.z)+.05;if(i.p.y<o&&(i.p.y=o,r=J(wt(i.p.x-.4,i.p.z)-wt(i.p.x+.4,i.p.z),.8,wt(i.p.x,i.p.z-.4)-wt(i.p.x,i.p.z+.4)).normalize()),!r)return!1;let a=i.v.dot(r);return i.hv=-a,a<0&&(i.v.addScaledVector(r,-a),i.v.multiplyScalar(.68),i.v.addScaledVector(r,-a*(a<-.9?.34:0))),!0}function ux(){He.updateMatrixWorld();let i=He.getWorldDirection(J()),e=He.position.clone().add(J(-.22,-.12,-.25).applyQuaternion(He.quaternion)),t=i.multiplyScalar(17);return t.y+=3.4,t.x+=N.vel.x*.6,t.z+=N.vel.z*.6,{p:e,v:t,tw:N.tw}}var q0=()=>!(A.down>0)&&A.gren>0&&!A.driving&&!N.climb&&!A.over&&!(A.thr>0);function th(i){if(i){if(A.gren<=0){Et.click();return}if(!q0())return;de.gr=!0,de.ads=!1,xe("ads").classList.remove("sel"),Tn=Tn&&Ut!=="shotgun"?Tn:null,Xe("bolt",.5,1.7)}else de.gr&&(de.gr=!1,q0()&&(A.thr=.55,A.thq=.13,wa=Math.max(wa,.55),Et.swing()))}function uR(){if(!pr){let t=new St,n=[],s=new zn({color:16760944,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}),r=new cl(1,8,6);for(let a=0;a<22;a++){let l=new dt(r,s);t.add(l),n.push(l)}let o=new dt(new tu(.86,1,40),new zn({color:16742970,transparent:!0,opacity:.8,side:Cn,depthWrite:!1,depthTest:!1,toneMapped:!1}));o.rotation.x=-Math.PI/2,t.add(o),tt.add(t),pr={g:t,dots:n,ring:o}}let i=ux(),e=!1;pr.g.visible=!0;for(let t=0;t<pr.dots.length;t++){let n=pr.dots[t];if(!e){for(let s=0;s<4;s++)if(q1(i,.027)){e=!0;break}}n.visible=!e&&t>0,n.position.copy(i.p),n.scale.setScalar(.016+.0085*i.p.distanceTo(He.position))}pr.ring.visible=e,pr.ring.position.copy(i.p).setY(i.p.y+.05),pr.ring.scale.setScalar(1.7+.12*Math.sin(A.t*8))}function hR(i){if(de.gr&&!q0()&&(de.gr=!1),de.gr?uR():pr&&(pr.g.visible=!1),N.gl=vt(N.gl||0,de.gr||A.thr>.2?1:0,Math.min(1,i*12)),A.thr>0&&(A.thr-=i,A.thq>0&&(A.thq-=i)<=0)){let e=ux();A.gren--,Fn();let t=cx();t.scale.setScalar(1.35),tt.add(t),t.position.copy(e.p),N.kick-=.02,_e.ev("gr",e.p.toArray().map(st),e.v.toArray().map(st)),Ql.push({...e,m:t,l:6,w:J(K(-9,9),K(-4,4),K(-9,9)),sm:0})}for(let e=Ql.length-1;e>=0;e--){let t=Ql[e];t.l-=i;let n=Math.max(1,Math.ceil(i/.017));for(let s=0;s<n;s++)if(q1(t,i/n)){t.l=0;break}if(t.l>0){for(let s of Zt)if(!s.dead&&s.root.visible&&Math.hypot(s.root.position.x-t.p.x,s.root.position.z-t.p.z)<.42&&t.p.y-s.root.position.y<1.85*(s.boss?1.7:1)&&t.p.y>s.root.position.y){t.l=0;break}}if(t.m.position.copy(t.p),t.m.rotation.x+=t.w.x*i,t.m.rotation.y+=t.w.y*i,t.m.rotation.z+=t.w.z*i,t.sm-=i,t.sm<0&&(t.sm=.05,Ws(t.p,.05,.5,13223098,.35,.3)),t.l<=0){Ql.splice(e,1),tt.remove(t.m);let s=t.p.clone();s.y+=.45,lx(s,1.6,null,t.gh?1:0);for(let r=0;r<14;r++){let o=K(0,6.3),a=K(2,7);Ws(t.p,K(.12,.3),K(.7,1.4),5917496,.9,0);let l=Yi[Yi.length-1];l.v=J(Math.cos(o)*a,K(4,10),Math.sin(o)*a),l.g=11}}}}function Y1(i,e){let t=new dt(new Ji(1.5,1.5),W1);t.rotation.set(-Math.PI/2,0,K(0,6));let n=ms(i,wt(i,e)+.4,e);t.position.set(i,n+.02,e),t.scale.setScalar(.1),t.receiveShadow=!0,t.renderOrder=2,tt.add(t),Yi.push({m:t,l:1e9,pool:1})}function fR(i){for(let n of[sc,Xi])for(let s of n)if(s.go){s.v.y-=9.8*i,s.o.position.addScaledVector(s.v,i),s.o.rotation.x+=s.w.x*i,s.o.rotation.z+=s.w.z*i;let r=wt(s.o.position.x,s.o.position.z)+.15;s.o.position.y<r&&(s.o.position.y=r,s.v.multiplyScalar(.45),s.v.y=Math.abs(s.v.y)*.5,s.w.multiplyScalar(.4),s.v.length()<.4&&(s.go=0))}let e=sh.geometry.attributes.position,t=!1;for(let n=0;n<Mp;n++){let s=vp[n];s.l>0&&(s.l-=i,s.v.y-=9.8*i,e.setXYZ(n,e.getX(n)+s.v.x*i,e.getY(n)+s.v.y*i,e.getZ(n)+s.v.z*i),s.l<=0&&e.setY(n,-999),t=!0)}t&&(e.needsUpdate=!0);for(let n=Yi.length-1;n>=0;n--){let s=Yi[n];if(s.pool){s.m.scale.x<1&&s.m.scale.addScalar(i*.14);continue}if(s.l-=i,s.l<=0){tt.remove(s.m),s.m.material.dispose(),Yi.splice(n,1);continue}let r=1-s.l/s.L;s.m.scale.setScalar(s.s*(1+(s.big?1-(1-r)*(1-r):r)*(s.big||2.6))),s.m.material.opacity=s.op*(s.big?1-r*r:1-r),s.m.position.y+=s.rise*i,s.v&&(s.v.y-=s.g*i,s.m.position.addScaledVector(s.v,i))}for(let n of[..._r,it]){if(n.hp>=50||!it.g||n===it&&!A.installed||(n.sm=(n.sm||0)-i,n.sm>0||Math.abs(n.g.position.z-N.pos.z)>70))continue;n.sm=n.hp<25?.11:.24;let s=J(1.75,1.08,K(-.4,.4)).applyMatrix4(n.g.matrixWorld);n.hp<=0&&Pt()<.35&&Ro(s,.3,.4,!0,1.2,.9),Ro(s,n.hp<25?.55:.35,K(1,1.9),!1,1.5,n.hp<25?.6:.3)}cR(i);for(let n=Xi.length-1;n>=0;n--){let s=Xi[n];if(s.fire){if(s.l-=i,s.t-=i,s.t<0){s.t=.09;let o=s.fire.clone().add(J(K(-1.1,1.1),K(0,.25),K(-1.1,1.1))),a=Math.min(1,s.l/3);Ro(o,K(.3,.6)*(.5+a*.5),K(.35,.65),!0,1.3,.9),Pt()<.3&&Ro(o.setY(o.y+.7),.7,2.2,!1,1.4,.5)}s.l<=0&&Xi.splice(n,1);continue}if(!s.z)continue;let r=s.z.root.position;s.l-=i,r.x+=s.k.x*i,r.z+=s.k.z*i,r.y=ms(r.x,r.y+.3,r.z),s.k.multiplyScalar(Math.exp(-i*3)),s.l<=0&&Xi.splice(n,1)}xr.intensity*=Math.exp(-i*(A.bl>0?6:38)),A.bl=Math.max(0,(A.bl||0)-i),gp.intensity*=Math.exp(-i*38),ks&&ks.fl&&ks.fl.visible&&(ks.ft-=i)<0&&(ks.fl.visible=!1),rs.visible&&(rs.userData.t-=i)<0&&(rs.visible=!1)}var x1=(i,e)=>J(-(e[0]-i.eye[0]),e[1]-i.eye[1],-(e[2]-i.eye[2])).multiplyScalar(i.u),dR={magnum:[-30,-94],smg:[-1,7],shotgun:[-40,26],coach:[-15,-65],rifle:[-13,4],lmg:[-24,-56]};function pR(){let i;Ht.arms.scene.traverse(e=>{e.isMesh&&!i&&(i=e.material)});for(let e of Ti){let t=Ht[e],n=It[e],s=new St;t.scene.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,/silencer/i.test(h.name)&&h.removeFromParent&&(h.material=h.material.clone(),h.material.visible=!1),h.material.name==="arms"&&(h.material=i),h.material.envMapIntensity=1)}),s.add(t.scene),Vs.add(s),s.visible=!1;let r=new uo(t.scene),o={};for(let h of t.animations){let f=o[h.name]=r.clipAction(h);h.name!=="idle"&&(f.setLoop(Su),f.clampWhenFinished=!0)}let a=x1(n,n.ads.at),l=J(-n.ads.dir[0],n.ads.dir[1],-n.ads.dir[2]).normalize(),c=new bn().setFromUnitVectors(l,J(0,0,-1)),u=a.clone().applyQuaternion(c).negate().add(J(0,0,-n.ads.relief*n.u));{let h=dR[e]||[0,0],f=new bn().setFromEuler(new cs(Math.atan(h[1]/549),Math.atan(h[0]/549),0,"YXZ"));c.premultiply(f),u.applyQuaternion(f)}li[e]={root:s,mx:r,act:o,cur:"",q:c,pos:u,muzzle:x1(n,n.muzzle)},t.scene.traverse(h=>{/arrow/i.test(h.name)&&(li[e].arrow=h)})}li[Ut].root.visible=!0,os("draw")}function os(i,e=.06,t=1){let n=li[Ut],s=n.act[i];if(!s)return 0;let r=n.act[n.cur];return s.reset(),s.timeScale=t,s.setEffectiveWeight(1),r&&r!==s&&(s.fadeIn(e),r.fadeOut(e)),s.play(),n.cur=i,n.left=s.getClip().duration/t,n.left}var Rn=.9,wa=0,Tn=null;function Ta(i){if(!(A.driving||A.down>0)){if(de.ads=!1,xe("ads").classList.remove("sel"),!i){let e=Ti.filter(t=>It[t].have);i=e[(e.indexOf(Ut)+1)%e.length]}i===Ut||!It[i].have||(li[Ut].root.visible=!1,Ut=i,Tn=null,li[i].root.visible=!0,Rn=os("draw",.01,1.25),Et.draw(),Fn(),Cp())}}function Y0(){let i=It[Ut];if(!(Rn>0&&!Tn||Tn||i.clip>=i.mag||i.res<=0||A.driving)){if(Ut==="shotgun")Tn={n:Math.min(i.mag-i.clip,i.res)},Rn=os("insert",.1,1.45);else{let e=i.clip===0&&li[Ut].act.empty;Rn=os(e?"empty":"reload",.1,i.rts||1.05),Tn={done:Rn*.75},Et.reload(Ut)}Fn()}}function mR(i){let e=li[Ut],t=It[Ut];if(wa-=i,Rn>0&&(Rn-=i),A.bt>0&&(A.bt-=i)<=0&&_R(),Tn){if(Ut==="shotgun")Rn<=0&&(t.clip++,t.res--,Tn.n--,Et.shell(),Fn(),Tn.n>0&&!de.fire?Rn=os("insert",.05,1.45):(Tn=null,Rn=os("reloadEnd",.05,1.6),Et.pump()));else if(Tn.done-=i,Tn.done<=0){let v=Math.min(t.mag-t.clip,t.res);t.clip+=v,t.res-=v,Tn=null,Fn()}}Rn<=0&&e.cur!=="idle"&&!e.pump&&os("idle",.15),e.pump&&(e.pump-=i)<=0&&(e.pump=0,Rn=os(t.after||"pump",.05,t.after==="bolt"?1.1:1.35),t.after==="bolt"?Et.bolt():Et.pump());{let v=e.act.idle;if(v){let m=e.cur==="idle"&&N.ads>.02;if(v.timeScale=m?0:1,m){let x=v.getClip().duration,_=v.time%x,M=_<x/2?0:x;v.time=vt(_,M,Math.min(1,i*14)),Math.abs(v.time-M)<.002&&(v.time=0)}}}e.mx.update(i);let n=de.ads&&!Tn&&!N.sprint?1:0;N.ads=vt(N.ads,n,Math.min(1,i*11));let s=N.ads*N.ads*(3-2*N.ads);N.sw=vt(N.sw||0,N.sprint&&Rn<=0?1:0,Math.min(1,i*7));let r=N.bob,o=(1-s*.96)*Math.min(1,N.sp/4),a=1-s*.94,l=e.root;l.quaternion.identity().slerp(e.q,s),l.position.set(0,0,0).lerp(e.pos,s);let c=N.sw;l.position.x+=Math.cos(r*.5)*.01*o*(1+c)-(N.lagX||0)*.35*a+c*.02,l.position.y+=-Math.abs(Math.sin(r*.5))*.011*o*(1+c)+(N.lagY||0)*.25*a+Math.sin(A.t*1.4)*.0018*(1-s)-c*.045-(N.jd||0),l.position.z+=N.gz||0,N.gl>.01&&(l.position.y-=N.gl*.075,l.position.x+=N.gl*.045),ch.setFromEuler(Z1.set((N.gr||0)-c*.28-(N.lagY||0)*.6*a,c*.42+(N.lagX||0)*.8*a,Math.cos(r*.5)*.012*o+(N.lagX||0)*.9*a)),l.quaternion.premultiply(ch),N.gz=(N.gz||0)*Math.exp(-i*13),N.gr=(N.gr||0)*Math.exp(-i*11),N.lagX=(N.lagX||0)*Math.exp(-i*9),N.lagY=(N.lagY||0)*Math.exp(-i*9),t.scope&&(N.zm=ot((N.zm??.3)+((de.zi?1:0)-(de.zo?1:0))*i*.85,0,1));let u=vt(68,t.scope?24*Math.pow(3/24,N.zm):t.fov,s)+c*4;Math.abs(He.fov-u)>.05&&(He.fov=u,He.updateProjectionMatrix());let h=vt(52,44,s);Math.abs(Vs.fov-h)>.05&&(Vs.fov=h,Vs.updateProjectionMatrix());let f=!!t.scope&&s>.9;if(e.root.visible=!f&&!A.driving,f!==A.sc&&(A.sc=f,xe("scope").hidden=!f,document.body.classList.toggle("scoped",f)),f){let v="x"+(68/u<10?(68/u).toFixed(1).replace(".",","):Math.round(68/u));v!==A.zx&&(A.zx=v,xe("zx").textContent=v)}e.arrow&&(e.arrow.visible=t.clip>0||Tn&&Tn.done<.9);let d=c>.4||f?"0":"1";d!==A.cs&&(A.cs=d,xe("cross").style.opacity=d);let p=s>.6;p!==A.ca&&(A.ca=p,xe("cross").classList.toggle("red",p))}var ch=new bn,Z1=new cs(0,0,0,"YXZ"),jl=J(),bi=J(),nU=new pi,iU=new Ci,_1=(i,e,t,n)=>{zt.copy(t).sub(i);let s=zt.dot(e);if(s<0)return 1e9;let r=zt.lengthSq()-s*s;return r>n*n?1e9:s-Math.sqrt(n*n-r)};function hx(i,e,t){for(let n=1;n<t;n+=n<20?.5:2)if(i.y+e.y*n<wt(i.x+e.x*n,i.z+e.z*n))return n;return t}var gR=[["head",.15,3.4],["chest",.27,1],["hip",.24,.9],["kl",.16,.55],["kr",.16,.55]];function K1(i,e,t){let n=t,s=null,r=1,o="";for(let a of Zt){let l=a.boss?1.75:1;if(!(a.dead||!a.root.visible||Ra(a)>(A.sc?235:90))&&(Bi.copy(a.root.position),Bi.y+=.9*l,!(_1(i,e,Bi,1.4*l)>n&&Ra(a)>4)))for(let[c,u,h]of gR){let f=a.b[c];if(!f)continue;f.getWorldPosition(Bi),c==="head"&&(Bi.y+=.07);let d=_1(i,e,Bi,u*l);d<n&&(n=d,s=a,r=h,o=c)}}return{t:n,z:s,mul:r,part:o}}function pp(){return dM(xR,!!N.tw)}function xR(){let i=It[Ut],e=li[Ut];if(wa>0||de.gr||A.driving||N.climb||(Tn&&Ut==="shotgun"&&i.clip>0&&(Tn=null,Rn=0),Rn>0&&e.cur!=="fire"&&e.cur!=="idle"))return;if(i.clip<=0){wa=.35,i.res>0?(Et.click(),Y0()):(Rn=os("melee",.04,1),wa=Rn+.1,N.gz=-.03,Et.swing(),A.bt=Rn*.42);return}if(N.sprint)return;i.clip--,_e.sh=(_e.sh||0)+1,wa=i.rate,i.quiet||(A.noise=2.5),Rn=os("fire",.01,1),i.after&&(e.pump=i.after==="bolt"?.3:.24),Et.shot(Ut),Fn(),He.updateMatrixWorld(),He.getWorldPosition(bi);let t=He.getWorldDirection(jl).clone(),n=J(1,0,0).applyQuaternion(He.quaternion),s=J(0,1,0).applyQuaternion(He.quaternion);if(uc&&!G0(bi,t,60)){let u=.045*Math.min(1,He.fov/40),h=null;for(let f of Zt){if(f.dead||!f.root.visible)continue;f.b.chest.getWorldPosition(Bi).sub(bi);let d=Bi.length();if(d>(A.sc?230:45))continue;let p=t.angleTo(Bi.divideScalar(d));p<u&&(u=p,h=Bi.clone())}h&&t.lerp(h,.75).normalize()}let r=vt(i.hip||i.spread,i.spread,N.ads)*(1-N.ads*.55)*(1+Math.min(1,N.sp/4)*.8),o=new Map,a=new Map;for(let u=0;u<i.pellets;u++){let h=K(0,6.3),f=Math.sqrt(Pt())*r,d=t.clone().addScaledVector(n,Math.cos(h)*f).addScaledVector(s,Math.sin(h)*f).normalize(),p=A.sc?230:90,v=bo(bi,d,p+50,!0),m=Math.min(v.t,hx(bi,d,Math.min(v.t,p))),x=K1(bi,d,m),_=G0(bi,d,Math.min(x.t,m)+.25);if(_&&(!x.z||_.t<x.t)){let M=a.get(_.b)||{dmg:0,pt:bi.clone().addScaledVector(d,_.t)};M.dmg+=i.dmg,a.set(_.b,M),u<4&&Ws(bi.clone().addScaledVector(d,_.t),.1,.4,11576464,.5,.5);continue}if(x.z){let M=bi.clone().addScaledVector(d,x.t),y=i.pellets>1?ot(1.25-x.t/22,.2,1):1,S=o.get(x.z)||{dmg:0,head:!1,d,pt:M};S.dmg+=i.dmg*x.mul*y,S.head=S.head||x.part==="head",o.set(x.z,S),u<4&&fc(M,d,7)}else if(m<p-1){let M=bi.clone().addScaledVector(d,m-.02);if(u<4&&Ws(M,.12,.55,v.t<=m?11576464:9075298,.55,.5),v.t<=m&&v.n){let y=V0[d1=(d1+1)%V0.length];y.visible=!0,y.position.copy(M).addScaledVector(v.n,.012),y.lookAt(zt.copy(M).add(v.n))}}}for(let[u,h]of a)X1(u,h.dmg,h.pt);for(let[u,h]of o)u.hp-=h.dmg,u.state="chase",Et.flesh(h.head),u.hp>0&&Pt()<.6&&Xe("zpain",.8*ic(u),1,Lo(u),u.d),Ap(h.head),u.hp<=0?Io(u,h.d,h.head):u.boss||(u.stun=.42,u.act.hit&&u.kind!=="butcher"&&Si(u,"hit",.06,.8));let l=e.muzzle.clone().applyMatrix4(e.root.matrix);rs.position.copy(l),rs.scale.setScalar(K(.16,.24)*(Ut==="shotgun"?1.5:1)*(1-N.ads*.45)),rs.material.rotation=K(0,6),rs.visible=!i.quiet,rs.userData.t=.035,gp.position.copy(l),gp.intensity=i.quiet?0:3,xr.position.copy(bi).addScaledVector(t,1.2),xr.intensity=i.quiet?0:26,Ws(bi.clone().addScaledVector(t,1.1).addScaledVector(n,.12*(1-N.ads)).addScaledVector(s,-.1),.12,.7,13617341,.16,.25);let c=A.sc?He.fov/68*.9:1;N.kick+=i.kick*(1-N.ads*.3)*c,N.kickY+=K(-.4,.4)*i.kick*c,N.gz=.035+i.kick*.35,N.gr=i.kick*.9*(1-N.ads*.6)}function _R(){He.getWorldPosition(bi),He.getWorldDirection(jl);for(let i of Zt){if(i.dead||!i.root.visible||Ra(i)>2||(Bi.copy(i.root.position).setY(bi.y).sub(bi).normalize(),Bi.dot(zt.copy(jl).setY(0).normalize())<.6))continue;i.hp-=42,i.boss||(i.stun=.8),i.state="chase",Et.flesh(),Ap();let e=(i.b.chest||i.b.hip).getWorldPosition(J());fc(e,jl.clone(),8),i.hp<=0?Io(i,jl.clone()):i.act.hit&&i.kind!=="butcher"&&Si(i,"hit",.06,.7),i.root.position.addScaledVector(zt.copy(jl).setY(0),.35);break}}var y1=0;function Ap(i){xe("hit").className=i?"on h":"on",clearTimeout(y1),y1=setTimeout(()=>xe("hit").className="",110)}function P0(i){let e=new St,t=Ht.van.scene;t.updateMatrixWorld(!0),t.traverse(r=>{if(r.isMesh&&i.test(r.name)){let o=new dt(r.geometry,r.material);r.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.castShadow=o.receiveShadow=!0,e.add(o)}});let n=new ft().setFromObject(e),s=n.getCenter(J());for(let r of e.children)r.position.sub(J(s.x,n.min.y,s.z));return e}var $1=0;function oi(i,e,t,n=1){let s=new St,r;if(i==="motor")r=P0(/^Engine/);else if(i==="bateria")r=P0(/^Battery/);else if(i==="rueda"){r=P0(/^FrontLeftWheel/);let u=new St,h=new ft().setFromObject(r),f=h.getSize(J());r.position.y=-f.y/2,u.add(r);let d=f.x<f.z?"x":"z";Pt()<.6?(u.rotation[d==="z"?"x":"z"]=Math.PI/2-0,u.position.y=f[d]/2):(u.position.y=f.y/2,u.rotation[d==="z"?"x":"z"]=.16),r=new St,r.add(u)}else if(i==="nafta")r=Gs("jerrycan");else if(i==="botiquin")r=Gs("medkit");else if(i==="balas")r=Gs("ammo");else if(i==="granada"){r=new St;for(let[u,h,f]of[[-.07,0,.4],[.08,.03,2.2]]){let d=cx();d.scale.setScalar(1.7),d.rotation.set(Math.PI/2,0,f),d.position.set(u,.056,h),r.add(d)}}else{r=new St;let u=ha(Ht[i].scene);u.traverse(p=>{p.isMesh&&p.material.name==="arms"&&(p.visible=!1)}),u.updateMatrixWorld(!0),r.add(u);let h=new ft;u.traverse(p=>{p.isMesh&&p.visible&&(p.isSkinnedMesh&&p.computeBoundingBox(),h.expandByObject(p))});let f=h.getCenter(J());u.position.sub(f);let d=new St;d.add(u),d.rotation.z=Math.PI/2,d.scale.setScalar(.85),d.position.y=.06,r=new St,r.add(d)}s.add(r);let o=ms(e,wt(e,t)+.55,t);s.position.set(e,o,t),s.rotation.y=K(0,6),tt.add(s),r.traverse(u=>{u.isMesh&&(u.castShadow=!0)});let a=new Hi(new $i({map:j1(),blending:js,transparent:!0,depthWrite:!1,color:16767392}));a.position.y=.35,a.scale.setScalar(.35),s.add(a);let l={type:i,g:s,n,h:a},c=J();return l.id=$1++,ci.push(l),l.tg=Ao({botiquin:"med",balas:"ammo",granada:"gren",...Rp}[i]||"gun",()=>c.copy(s.position).setY(s.position.y+.75),26,()=>ci.includes(l),i in ai?"#ffbf6b":"#efe9de"),l}var v1,j1=()=>v1||(v1=To(64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,240,210,.8)"),e.addColorStop(.2,"rgba(255,220,160,.22)"),e.addColorStop(1,"rgba(255,200,120,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}));var Xs=[];function fx(i,e){!e&&ex[i.type]&&_e.ev("tk",i.id,i.type),ci.splice(ci.indexOf(i),1),tt.remove(i.g),tt.remove(i.tg.m),No.splice(No.indexOf(i.tg),1),i.h.material.dispose();{let n=i.g.position;Xs.push({id:i.id,type:i.type,x:n.x,y:n.y,z:n.z})}Et.pick();let t=i.type;if(t in ai)A.parts[t]++,ss(Rp[t],t==="nafta"?"Bid\xF3n de nafta":`${rx[t]} ${A.parts[t]}/${ai[t]}`),!A.installed&&Object.keys(ai).every(n=>A.parts[n]>=ai[n])&&_n("\xA1Ten\xE9s todo! Volv\xE9 a la camioneta del galp\xF3n",5);else if(t==="botiquin")Eo("med",1);else if(t==="balas"){Eo("m9",18);let n=Ti.filter(s=>It[s].have&&It[s].am!=="m9");if(n.length){let s=It[n[Pt()*n.length|0]].am;Eo(s,H1[s])}}else t==="granada"?Eo(t,2):Eo(t);Fn()}var Rp={motor:"eng",bateria:"bat",nafta:"can",rueda:"whl",med:"med",food:"food"};function ss(i,e,t){let n=document.createElement("div");t!==void 0?n.append(J1(t)):n.innerHTML=`<svg><use href="#i-${i}"/></svg>`;let s=document.createElement("span");for(s.textContent=e,n.append(s),xe("feed").prepend(n);xe("feed").children.length>4;)xe("feed").lastChild.remove();setTimeout(()=>n.remove(),3800)}function J1(i){let e=document.createElement("i");return e.className="gi",e.style.backgroundPosition=`0 ${Ti.indexOf(i)/(Ti.length-1)*100}%`,e}function Eo(i,e=1){if(It[i]){let t=It[i];t.have?(Hs[t.am]+=t.mag,ss("ammo",`+${t.mag} ${c1[t.am]}`)):(t.have=!0,Hs[t.am]+=t.mag*(i==="lmg"?1:2),ss("",t.name,i),_e.gift||Ta(i))}else i in Hs?(Hs[i]+=e,ss("ammo",`+${e} ${c1[i]}`)):i==="med"?(A.meds+=e,ss("med","Botiqu\xEDn")):i==="granada"?(A.gren+=e,ss("gren",e>1?"Granadas +"+e:"Granada")):i==="kit"?(A.kits+=e,ss("wr","Herramientas")):i==="food"?(A.food+=e,ss("food",["Lata de conserva","Agua","Galletas"][Pt()*3|0])):i in ai&&(A.parts[i]+=e,ss(Rp[i],i==="nafta"?"Bid\xF3n de nafta":rx[i]));Fn()}function M1(){A.down>0||A.hp>=100||A.driving||A.meds+A.food<=0||(A.meds>0&&(A.hp<=55||!A.food)?(A.meds--,A.hp=Math.min(100,A.hp+55),Xe("draw",.5,.8)):(A.food--,A.hp=Math.min(100,A.hp+20),Xe("eat",.8)),Fn())}var b1;function Cp(){let i=xe("strip"),e=Ti.filter(t=>It[t].have);i.replaceChildren(...e.map(t=>{let n=document.createElement("button");return n.className="sb"+(t===Ut?" sel":""),n.setAttribute("aria-label",It[t].name),n.append(J1(t)),n.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),Ta(t),Cp()}),n})),i.classList.add("on"),clearTimeout(b1),b1=setTimeout(()=>i.classList.remove("on"),3500)}var S1=new Ce,yR=new Ce,fr=J();function Q1(i){i.updateMatrixWorld(!0),S1.copy(i.matrixWorld).invert();let e=new ft,t=new ft;return i.traverse(n=>{n.isMesh&&(n.geometry.boundingBox||n.geometry.computeBoundingBox(),e.union(t.copy(n.geometry.boundingBox).applyMatrix4(yR.multiplyMatrices(S1,n.matrixWorld))))}),e}function w1(i,e,t){let n=i.matrixWorld.elements[12]-N.pos.x,s=i.matrixWorld.elements[14]-N.pos.z;if(n*n+s*s>64||Math.abs(i.matrixWorld.elements[13]-N.pos.y)>2.6)return 1e9;fr.copy(N.pos),i.worldToLocal(fr),fr.set(ot(fr.x,e.min.x,e.max.x),fr.y,ot(fr.z,e.min.z,e.max.z)),i.localToWorld(fr);let r=fr.x-N.pos.x,o=fr.z-N.pos.z,a=Math.hypot(r,o);if(a>t)return 1e9;if(a<.5)return a;let l=-Math.sin(N.yaw),c=-Math.cos(N.yaw);return Math.max((r*l+o*c)/a,(n*l+s*c)/Math.hypot(n,s))>.3?a:1e9}var I0={};function eM(i,e){let t=i+e;return I0[t]?I0[t]:I0[t]=To(96,n=>{n.fillStyle="rgba(15,13,11,.78)",n.beginPath(),n.arc(48,48,45,0,7),n.fill(),n.lineWidth=3,n.strokeStyle=e,n.stroke(),n.translate(20,20),n.scale(56/24,56/24),n.lineWidth=2,n.lineCap=n.lineJoin="round",n.fillStyle=e;for(let s of xe("i-"+i).children){let r=a=>+s.getAttribute(a),o;s.tagName==="path"?o=new Path2D(s.getAttribute("d")):(o=new Path2D,s.tagName==="circle"?o.arc(r("cx"),r("cy"),r("r"),0,7):s.tagName==="ellipse"?o.ellipse(r("cx"),r("cy"),r("rx"),r("ry"),0,0,7):o.rect(r("x"),r("y"),r("width"),r("height"))),s.getAttribute("fill")==="currentColor"&&n.fill(o),n.stroke(o)}})}var No=[];function Ao(i,e,t,n,s="#efe9de"){let r=new Hi(new $i({map:eM(i,s),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,toneMapped:!1}));r.renderOrder=9,r.scale.setScalar(.062),r.visible=!1,tt.add(r);let o={m:r,pos:e,far:t,on:n};return No.push(o),o}function vR(){let i=[];for(let e of No){if(e.m.visible=!1,A.driving||!e.on())continue;let t=e.pos(),n=Math.hypot(t.x-N.pos.x,t.z-N.pos.z);n<e.far&&n>.7&&i.push([n,e,t])}i.sort((e,t)=>e[0]-t[0]);for(let[e,t,n]of i.slice(0,9))t.m.visible=!0,t.m.position.copy(n),t.m.material.opacity=ot((t.far-e)/5,0,1)*(N.ads>.5?.25:.95),t.m.scale.setScalar(vt(.09,.055,e/t.far))}var Po=[],MR=[["ammo",46],["food",24],["med",14],["nafta",9],["ammo2",7]];function bR(){let i=Pt()*100;for(let[e,t]of MR)if((i-=t)<0){if(!e)return null;if(e==="ammo"||e==="ammo2"){let n=Ti.filter(r=>It[r].have).map(r=>It[r].am),s=e==="ammo"?n[Pt()*n.length|0]:Object.keys(Hs)[Pt()*6|0];return[s,Math.max(1,Math.round(H1[s]*K(.6,1.2)))]}return[e,1]}return null}function wn(i,e,t,n=[],s=1.7,r){let o=i.getWorldPosition(J()),a=Q1(i),l={o:i,p:o,label:e,n:t,fixed:n,open:r,box:a};o.y+=a.max.y+.35,Po.push(l),i.userData.spot=l,Ao("hand",()=>l.p,30,()=>!l.done)}function tM(i){if(i.open){i.und=[];for(let[e,t]of i.open)i.und.push([e,e.position.clone(),e.quaternion.clone()]),e.matrixAutoUpdate=!0,t(e),e.updateMatrix();i.o.updateMatrixWorld(!0)}}function SR(i){i.done=!0,tM(i),Et.pick();let e=[...i.fixed];for(let t=0;t<i.n;t++){let n=bR();n&&e.push(n)}Pt()<.2&&e.push(["kit",1]),Pt()<.22&&e.push(["granada",1+(Pt()*2|0)]),e.length||ss("hand","Vac\xEDo");for(let[t,n]of e)Eo(t,n)}var zs=-500,nM=[[0,92,13.5],[1,66,14],[3,88,-14],[4,56,-14],[5,214,13]],Ca=[];function wR(){$l("burnt",{size:5.3}),$l("suv",{size:4.6}),$l("ranger",{size:5.35}),$l("sedan",{size:4.1,axis:"x"}),$l("busstop",{h:2.6}),$l("dumpster",{h:1.35}),Ht.van.scene.updateMatrixWorld(!0);{let n=Ht.van.scene,s=new ft().setFromObject(n),r=s.getSize(J()),o=4.75/r.x;n.scale.multiplyScalar(o),n.updateMatrixWorld(!0),s.setFromObject(n);let a=new St;n.position.y-=s.min.y,a.add(n),Ht.van.scene=a,a.updateMatrixWorld(!0)}for(let n of["sedan"])Ht[n].scene.traverse(s=>{s.isMesh&&(s.material.color.setRGB(.62,.55,.5),s.material.roughness=.55,s.material.metalness=.1)});Ht.ranger.scene.traverse(n=>{n.isMesh&&!n.material.transparent&&(n.material.color.lerp(new Fe(.42,.33,.24),.55),n.material.roughness=Math.max(.62,n.material.roughness),n.material.metalness*=.4)}),Ht.warehouse.scene.traverse(n=>{n.isMesh&&(n.material.envMapIntensity=.7)}),Ht.suv.scene.traverse(n=>{if(!n.isMesh)return;let s=n.material;s.metalness=Math.min(s.metalness,.25),s.metalnessMap=null,s.roughness=.85,s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,lu*vec3(1.35,.98,.72),.82);`)}});let i=[[-52,-19],[-112,20],[-205,-20],[-238,21],[-318,-21],[-428,20],[Zn(3,54),-21],[Zn(3,268),22],[Zn(5,150),-23]];for(let[n,s]of i)lr.push({x:yt(n)+s,z:n,r:8.5,h:Jl(n)+.05});let e=[[-158,-19],[-372,21]];for(let[n,s]of e)lr.push({x:yt(n)+s,z:n,r:12.5,h:Jl(n)+.02});let t=[zs,-34];lr.push({x:yt(zs)+t[1]-2,z:zs,r:27,h:Jl(zs)}),lr.push({x:yt(zs)-9,z:zs,r:9,h:Jl(zs)});for(let[n,s,r]of nM){let o=Zn(n,s),a=yt(o)+r;lr.push({x:a,z:o,r:3.4,h:wt(a,o)})}return{H:i,GS:e,WH:t}}function TR({H:i,GS:e,WH:t}){i.forEach(([a,l],c)=>{let u=Math.sign(l),h=-u*Math.PI/2+[.1,-.12,.2,-.05,.12,-.2,.1,-.1,.15][c],f=Wi("house",a,l,h,{dy:.1});f.updateMatrixWorld(!0);let d=(p,v)=>{let m=J(p,0,v).applyMatrix4(f.matrixWorld);return[m.x,m.z]};i[c].L=d,i[c].obj=f});for(let[a,l]of e){let c=Math.sign(l),u=yt(a)+l,h=Wi("gas",a,l+c*2,-c*Math.PI/2),f=(p,v)=>{let m=J(p,0,v).applyMatrix4(h.matrixWorld);return[m.x,m.z]};e[l<0?0:1].L=f;let d=(p,v,m,x,_)=>{let[M,y]=f(v,m);return Wi(p,y,M,x,{abs:!0,..._})};wn(d("dumpster",4.5,-1.5,.2),"Revisar la basura",1),wn(d("barrel",2.6,4.3,1),"Sacar nafta del tambor",0,[["nafta",1]]),wn(d("barrel",3.5,4.5,2),"Sacar nafta del tambor",0,[["nafta",1]]),wn(d("crate2",-4.6,5.2,.4),"Abrir el caj\xF3n",2),wn(d("box",-5.5,4.6,1),"Abrir la caja",1,[["food",2]]),d(l<0?"sedan":"suv",-2,7.2,-c*Math.PI/2+.25)}Wi("warehouse",t[0],t[1],-Math.PI/2,{vis:240}),[["burnt",-14,3.1,2.7],["suv",-36,-2.4,.18],["ranger",-78,1.6,1.1],["sedan",-94,-3.9,1.4],["burnt",-134,-1.7,.5],["ranger",-176,3.1,3.3],["suv",-226,-2.4,-.5],["burnt",-243,2.6,3.6],["sedan",-288,3.5,1.9],["ranger",-337,-2.6,.4],["burnt",-352,1.9,2.2],["suv",-398,2.4,.4],["sedan",-445,-3.4,1.2],["burnt",-462,2.7,.1]].forEach(([a,l,c,u])=>{let h=Wi(a,l,c,u+_s(l),{dy:.01,tilt:K(-.015,.015)});wn(h,"Revisar el auto",1,l===-134?[["smg",1]]:l===-352?[["coach",1]]:[],3)}),[[-128,6.4,-1],[-300,-6.6,1]].forEach(([a,l,c])=>{Wi("busstop",a,l,c>0?Math.PI/2:-Math.PI/2),wn(Wi("box",a+1.9,l,.5),"Abrir la caja",2)});for(let[a,l,c]of[[-15,5,.3],[-16.2,6.4,1.2]])wn(Wi("crate2",zs+l,a,c),"Abrir el caj\xF3n",2);wn(Wi("crate",zs-4,-15,.8),"Abrir la caja militar",2,[["m308",6]]);for(let[a,l,c]of[[-66,1.2,.2],[-67,-1.6,-.1],[-215,3.2,.4],[-216,.4,.1],[-312,-1,.05],[-313,2.1,-.2],[-410,-2.8,.3]])Wi("barrier",a,l,c+_s(a));for(let a=0;a<10;a++){let l=-30-a*52+K(-8,8);Wi("barrel",l,(Pt()<.5?-1:1)*K(5.4,8),K(0,6))}HR();let n=(a,l,c=K(-1.8,1.2),u=K(-1.6,1.6))=>oi(l,...i[a].L(c,u));n(0,"shotgun",-.6,.4),n(1,"rueda",-.4,.2),n(2,"bateria",-.5,0),n(3,"rueda",-.4,.2),n(4,"rueda",-.4,.2),IR(i);for(let[a,l,c,u]of[[0,"botiquin",.9,1.6],[0,"balas",-.4,-1],[1,"balas",.9,1.6],[2,"botiquin",.9,1.6],[3,"balas",.9,1.6],[4,"balas",.9,1.6],[5,"botiquin",.9,1.6]])n(a,l,c,u);oi("nafta",...e[0].L(1.8,4.6)),oi("rifle",...e[0].L(-3,3.4)),oi("balas",...e[0].L(-3.8,4.2)),oi("motor",...e[1].L(-1,4.6)),oi("rueda",...e[1].L(2.4,4.8)),oi("balas",...e[1].L(-4,4)),oi("botiquin",...e[1].L(1,3.6));for(let[a,l,c]of[["balas",-15,.2],["balas",-80,3.6],["botiquin",-129,7],["balas",-190,8],["balas",-245,.8],["botiquin",-301,-6.6],["balas",-340,-5],["balas",-400,.5],["botiquin",-447,-1],["balas",-480,8]])oi(a,yt(l)+c,l);it={g:Gs("van"),w:[],yaw:0,sp:0,parts:{}};let s={motor:/^Engine/,bateria:/^Battery/};it.g.traverse(a=>{if(a.isMesh){/^Win/.test(a.name)&&(a.material=a.material.clone(),a.material.transparent=!0,a.material.opacity=.28,a.material.depthWrite=!1,a.material.color.setRGB(.5,.5,.5),a.castShadow=!1),/Wheel/.test(a.name)&&!/Steering/.test(a.name)&&it.w.push(a.parent&&a.parent.isMesh===void 0&&a.parent.children.length===1?a.parent:a);for(let l in s)s[l].test(a.name)&&(it.parts[l]=a);/^Hood/.test(a.name)&&(it.hood=a.parent),/^SteeringWheel/.test(a.name)&&(it.st=a)}});for(let a of it.w)a.visible=!1;it.parts.motor.visible=it.parts.bateria.visible=!1,it.g.position.set(yt(zs)-10.5,0,zs+3),it.g.position.y=wt(it.g.position.x,it.g.position.z)-.26,it.yaw=0,it.g.rotation.y=it.yaw,tt.add(it.g),it.it=hr("van",it.g);for(let a=0;a<4;a++){let l=new dt(new kn(.3,.24,.3),new Jt({color:5061160,roughness:1}))}NR(),DR(),RR();let r=["police","woman","hazmat","woman","police","hazmat","crawler"],o=(a,l,c)=>{let u=yt(a)+l,h=J(u,wt(u,a),a);return Os(h,.5,.4,1.5),hc(c||r[Pt()*r.length|0],h.x,h.z)};o(-26,.6,"police"),o(-41,-4.6,"woman"),o(-48,-9.5,"hazmat"),[[-70,.3],[-86,-3.2],[-104,11],[-118,9,"crawler"],[-122,2],[-146,-8,"police"],[-150,-4],[-164,-9],[-171,-6,"butcher"],[-190,4],[-200,-8],[-214,-1.6,"crawler"],[-230,2.5],[-236,-4],[-255,10],[-268,12],[-280,-2,"police"],[-296,-4],[-310,-9],[-322,-11,"butcher"],[-330,3],[-346,5],[-360,9,"police"],[-368,12],[-378,10],[-384,8,"butcher"],[-402,-3],[-416,5,"crawler"],[-424,10],[-436,11],[-450,0],[-466,-3,"police"],[-476,4],[-490,-14],[-498,-20,"butcher"],[-508,-16],[-520,2]].forEach(a=>o(...a));for(let[a,l]of[[2,[[62,2],[74,-5],[88,5,"police"],[96,-2],[110,3,"crawler"],[121,-6],[134,1],[147,6],[160,-3,"butcher"],[171,2],[186,-5,"police"],[200,4],[214,0]]],[3,[[40,3],[84,-4],[100,1,"police"],[136,-1],[158,2],[176,0,"crawler"],[222,-5],[250,9]]],[4,[[70,2],[104,-1],[130,1],[142,-2],[154,2,"police"],[168,-1,"crawler"],[182,1],[196,-2],[238,3]]],[5,[[50,-6],[78,9],[96,-2,"crawler"],[118,11],[140,-14],[152,-8,"butcher"],[170,5],[196,-9,"police"],[224,3],[258,8],[284,-4]]]])for(let[c,u,h]of l)o(Zn(a,c),u,h)}function ER(){for(let[i,e,t]of nM){let n=Zn(i,e),s=Wi("tower",n,t,-Math.sign(t)*Math.PI/2,{vis:300});Ca.push(s);let r=(c,u,h)=>J(c,u,h).applyMatrix4(s.matrixWorld);oi("marksman",s.position.x,s.position.z).g.position.copy(r(.55,ns.h+.02,-.35));let a=Wi("crate2",n,0,s.rotation.y+Math.PI/2),l=r(-1.15,ns.h+.01,-.6);dx(a,l.x,l.y,l.z),wn(a,"Abrir el caj\xF3n",1,[["m308",12],["kit",1],["granada",3]]),s.userData.caja=a.userData.spot,Ao("lad",()=>s.localToWorld(Pp.set(0,2.5,2.4)),42,()=>N.pos.y<s.position.y+4,"#ffbf6b")}}var Pp=J(),iM=()=>{for(let i of Ca){if(Math.abs(i.position.x-N.pos.x)>4||Math.abs(i.position.z-N.pos.z)>4)continue;let e=i.worldToLocal(Pp.copy(N.pos));if(e.y>ns.h-1.2&&Math.abs(e.x)<2.3&&Math.abs(e.z)<2.5)return i}return null};function Z0(i,e){de.ads=!1,xe("ads").classList.remove("sel"),N.climb={t:i,up:e,k:0,s:0},N.tw=null,de.jump=!1,N.vel.set(0,0,0),Tn&&(Tn=null)}function AR(i){let e=N.climb,t=ns.h,n=ns.w;e.k+=i/2.3;let s=ot(e.up?e.k:1-e.k,0,1),r=ot(s/.82,0,1)*t,o=s<.82?vt(n+1,n+.72,s/.82):vt(n+.72,n-.62,(s-.82)/.18);N.pos.copy(e.t.localToWorld(Pp.set(0,r+(s>.7&&s<1?.12:0),o))),N.yaw=Zr(N.yaw,e.t.rotation.y,i*8),N.pitch=vt(N.pitch,e.up?.25:-.3,i*3);let a=Math.floor(e.k*7);a!==e.s&&(e.s=a,Xe("wood",.45,K(.9,1.1)),N.kick-=.012),N.sp=0,N.kick*=Math.exp(-i*7),He.position.set(N.pos.x,N.pos.y+1.66,N.pos.z),He.rotation.set(N.pitch+N.kick,N.yaw,Math.sin(e.k*22)*.012,"YXZ"),e.k>=1&&(N.climb=null,N.air=!1,e.up&&!A.tw&&(A.tw=1,_n("Ac\xE1 arriba no suben. Agarr\xE1 el fusil y apunt\xE1",4)))}function RR(){ER();let i=[[1,"b2",62],[-1,"b3",58],[1,"b1",79],[-1,"b1",78],[1,"b3",96],[-1,"b2",95],[1,"b1",117],[-1,"b3",113],[1,"b2",134],[-1,"b1",134],[1,"b3",151],[-1,"b2",151],[1,"b1",172],[-1,"b3",170],[1,"b2",189],[-1,"b1",191],[1,"b3",206],[-1,"b2",207]],e={b1:12,b2:12,b3:15},t={b1:7.5,b2:4.5,b3:1.5},n=[[1,1,1],[.78,.86,.82],[.92,.82,.66],[.72,.76,.86]],s=new kn(1.2,2.2,.5),r=new zn;i.forEach(([l,c,u],h)=>{let f=Zn(2,u),d=Gs(c),p=e[c],v=u+p/2,m=yt(Zn(2,v))+l*9.4;d.position.set(m,wt(m+l*2,Zn(2,v))+.02,l>0?Zn(2,u+p):f),d.rotation.y=-l*Math.PI/2;let x=n[(h*7+3)%4];c!=="b3"&&d.traverse(M=>{M.isMesh&&/plaster|brick$/.test(M.material.name)&&(M.material=M.material.clone(),M.material.color.setRGB(...x))}),tt.add(d),d.updateMatrixWorld(!0),d.userData.it=hr(c,d),d.userData.vis=420,d.userData.n=c,d.traverse(M=>{M.matrixAutoUpdate=!1}),vs.push(d);let _=new dt(T1[p]||(T1[p]=new Ji(p-.3,8.7).rotateX(-Math.PI/2)),CR);if(_.position.set(p/2,{b1:6,b2:9,b3:3}[c]+.05,-4.5),d.add(_),_.updateMatrixWorld(!0),h%3!==2){let M=new dt(s,r);M.visible=!1,M.position.set(t[c],1.1,.1);let y=new St;y.position.copy(d.position),y.rotation.copy(d.rotation),y.add(M),tt.add(y),y.updateMatrixWorld(!0),y.userData.vis=420,y.userData.door=1,vs.push(y),wn(y,"Entrar a saquear",3,h===3?[["rifle",1]]:h===10?[["med",2]]:[]);let S=y.userData.spot;S.p.set(t[c],2.5,.4).applyMatrix4(y.matrixWorld),S.dp=[t[c],2.5,.4],S.long=1}});let o=(l,c,u,h,f=0,d)=>Wi(l,Zn(c,u),h,f,d),a=(l,c,u,h,f,d=[])=>wn(o(l,c,u,h,f+_s(Zn(c,u)),{dy:.01}),"Revisar el auto",1,d,3);a("burnt",2,70,-3.2,.5),a("ranger",2,104,3.6,.1),a("sedan",2,128,-3.4,1.3),a("suv",2,164,2.9,-.3),a("burnt",2,199,-2.8,3.5),a("sedan",2,222,4.4,1.8);for(let[l,c,u]of[[84,1.2,.2],[85,-1.6,-.1],[180,2.6,.3],[181,-.2,0]])o("barrier",2,l,c,u);for(let[l,c]of[[66,6.4],[111,-6.6],[146,6.7],[186,-6.4]])o("barrel",2,l,c,l);for(let[l,c,u]of[[92,-7.7,.2],[149,7.8,.1]])wn(o("dumpster",2,l,c,u+Math.PI/2),"Revisar la basura",1);wn(o("crate",2,126,7.6,1.4),"Abrir la caja militar",2),wn(o("crate2",2,168,-7.6,.4),"Abrir el caj\xF3n",2),o("busstop",2,116,7.2,-Math.PI/2),a("ranger",3,88,-2.9,.15),a("burnt",3,150,2.7,.35),a("suv",3,178,-2.6,2.9),a("sedan",3,232,3.4,1.5),o("barrier",3,117,2.2,.15),o("barrier",3,204,-2.3,-.1),o("barrel",3,122,-3.9,1),o("barrel",3,196,3.9,2),wn(o("crate",3,164,3.7,1.5),"Abrir la caja militar",2),wn(o("crate2",3,96,7,.5),"Abrir el caj\xF3n",2),a("sedan",4,82,3.2,1.5),a("burnt",4,138,-2.5,.2),a("suv",4,166,2.6,3.3),a("ranger",4,232,-3.3,.3),o("barrier",4,122,2.4,.1),o("barrel",4,150,-3.9,1),o("barrel",4,188,3.9,2),wn(o("crate",4,156,-3.6,1.5),"Abrir la caja militar",2,[["m556",30]]),wn(o("box",4,180,-3.9,.4),"Abrir la caja",2),wn(o("crate2",4,128,3.8,1.2),"Abrir el caj\xF3n",2),a("burnt",5,64,-3,.4),a("ranger",5,206,3.2,2.9),a("sedan",5,262,-3.8,1.2),o("barrel",5,120,6.4,1),o("barrel",5,240,-6.6,2),wn(o("crate",5,110,-9,.6),"Abrir la caja militar",2),wn(o("crate2",5,188,8,.2),"Abrir el caj\xF3n",2);for(let[l,c,u,h]of[["balas",2,100,1],["botiquin",2,157,-1],["balas",2,210,2],["balas",3,72,-1],["botiquin",3,140,3.6],["balas",3,215,1],["nafta",3,244,7],["balas",4,108,-1],["botiquin",4,160,1],["balas",4,200,2],["balas",5,86,1],["botiquin",5,178,-2],["nafta",5,232,7],["balas",5,276,0]])oi(l,yt(Zn(c,u))+h,Zn(c,u));uh.slice(6).forEach(()=>{})}var T1={},CR=new Jt({color:4867648,roughness:1}),PR={a:[-2.45,3.42,0,-1],b:[-2.3,-1.82,0,1],c:[-3.02,.35,1,0],d:[1.9,-1.68,0,1]},uh=[];function IR(i){let e=[[["cabinet","a"],["table","c"],["box","d"]],[["dresser","a"],["box","b"],["bed","d"]],[["cabinet","a"],["crate","d"],["sofa","c"]],[["dresser","a"],["crate","c"],["bed","d"]],[["cabinet","a"],["box","b"],["crate","d"]],[["dresser","a"],["table","c"],["crate","d"]],[["cabinet","a"],["box","b"],["bed","d"]],[["dresser","a"],["crate","c"],["sofa","d"]],[["cabinet","a"],["crate","c"],["bed","d"]]],t=[[["m9",24]],[["magnum",1]],[["crossbow",1]],[["marksman",1]],[["nafta",1]],[["m556",40]],[["esc",8]],[["m9",30]],[["lmg",1]]],n={cabinet:"Revisar la alacena",dresser:"Revisar los cajones",crate:"Abrir la caja militar",box:"Abrir la caja",rack:"Revisar el estante",bed:"Revisar la cama",sofa:"Revisar el sill\xF3n",table:"Revisar la mesa"};i.forEach((s,r)=>{let o=s.L(0,0);uh.push({x:o[0],z:o[1]}),e[r].forEach(([a,l],c)=>{let u=PR[l],h=s.L(u[0],u[1]),f=s.L(u[0]+u[2],u[1]+u[3]),d=f[0]-h[0],p=f[1]-h[1],v=Gs(a),m=new ft().setFromObject(v);v.position.set(h[0]+d*(.04-m.min.z),0,h[1]+p*(.04-m.min.z)),v.position.y=ms(v.position.x,s.obj.position.y+.35,v.position.z)-m.min.y+.004,v.rotation.y=Math.atan2(d,p)+K(-.05,.05),tt.add(v),v.updateMatrixWorld(!0),v.userData.it=hr(a,v),v.userData.vis=48,vs.push(v);let x=[];v.traverse(_=>{/drawer0?[136]$|drawer_01$/.test(_.name)?x.push([_,M=>M.position.z+=.2+Pt()*.08]):/door_0?1$/.test(_.name)?x.push([_,M=>M.rotation.y-=1.3]):/lid_a$/.test(_.name)&&x.push([_,M=>{M.position.y+=.14,M.position.z-=.3,M.rotation.x-=1.25}])}),wn(v,n[a],a==="box"||a==="table"?1:2,c===0?t[r]:[],1.9,x)})})}var _r=[],ut=null,ks=null,LR=-47;function NR(){let i=(t,n,s,r,o)=>{let a=new St,l=Gs("pickup"),c=[];l.rotation.y=-Math.PI/2,a.add(l),l.traverse(f=>{if(!f.isMesh)return;f.castShadow=f.receiveShadow=!0,/^wheel/.test(f.name)&&c.push(f);let d=f.material;/GLASS/i.test(d.name)?(f.material=d.clone(),Object.assign(f.material,{transparent:!0,opacity:.22,depthWrite:!1}),f.castShadow=!1):d.name==="body"&&(f.material=d.clone(),f.material.color.setRGB(...o),f.material.map=null,f.material.roughness=.62,f.material.metalness=.15,f.material.roughnessMap=f.material.metalnessMap=null)});let u={g:a,w:c,yaw:s,sp:0,fuel:r,seat:[.22,1.38,-.37],ax:J(1,0,0),r:.38,kind:"pickup",hp:K(55,95)};a.position.set(yt(t)+n,wt(yt(t)+n,t)+.02,t),a.rotation.y=s,tt.add(a),a.updateMatrixWorld(!0),u.it=hr("pickup",a),_r.push(u);let h=J();return Ao("car",()=>h.copy(a.position).setY(a.position.y+2.35),48,()=>u.fuel>0,"#ffbf6b"),Ao("can",()=>h.copy(a.position).setY(a.position.y+2.35),48,()=>u.fuel<=0,"#e8705c"),u};{let t=LR,n=Math.PI/2+_s(t)+.12,s=new St,r=ha(Ht.lmg.scene);r.traverse(p=>{p.isMesh&&p.material.name==="arms"&&(p.visible=!1)}),r.updateMatrixWorld(!0);let o=new ft;r.traverse(p=>{p.isMesh&&p.visible&&(p.isSkinnedMesh&&p.computeBoundingBox(),o.expandByObject(p))}),r.position.sub(o.getCenter(J()));let a=new St;a.add(r);let l=new St;l.add(a),a.rotation.y=-Math.PI/2;let c=o.getSize(J());l.scale.setScalar(1.25/Math.max(c.x,c.z)),l.position.x=.22;let u=sv({body:Gs("ranger"),rust:Ht.oxido,jerry:()=>Gs("jerrycan"),gun:l});s.add(u.root);let h=yt(t)+5.7;s.position.set(h,wt(h,t)+.02,t),s.rotation.y=n,tt.add(s),s.updateMatrixWorld(!0);let f=ks={g:s,w:u.w,tu:u.tu,pit:u.pit,lens:u.lens,yaw:n,sp:0,fuel:70,seat:[.7,1.8,-.34],ax:J(0,0,1),r:.53,kind:"fury",hp:100,arm:.16,bull:!0,heat:0,lx:.7,ly:2.3};Ht.fury={scene:u.root},f.it=hr("fury",s),_r.push(f);let d=J();Ao("car",()=>d.copy(s.position).setY(s.position.y+3.1),75,()=>f.fuel>0,"#ff7a4a"),Ao("can",()=>d.copy(s.position).setY(s.position.y+3.1),48,()=>f.fuel<=0,"#e8705c")}let e=t=>Math.PI/2+_s(t);i(-60,-6.2,e(-60)+.25,34,[.3,.055,.04]),i(-168,-8,e(-168)-.5,12,[.42,.4,.35]),i(-392,8.6,e(-392)+.2,46,[.08,.13,.12]),Ao("wr",()=>(it.tp=it.tp||J()).copy(it.g.position).setY(it.g.position.y+2.6),60,()=>!A.installed,"#ffbf6b"),Object.assign(it,{seat:YR,ax:qR,r:.38,fuel:100,hp:100,kind:"van",bull:!0})}var sc=[],wi={z:-568,broke:!1};function DR(){for(let i=-4;i<=4;i++){let e=wi.z+(i%2?.7:0),t=yt(e)+i*2.1,n=wt(t,e),s=(o,a,l,c)=>{let u=Gs(o);u.position.set(a,n,l),u.rotation.y=c,tt.add(u),u.updateMatrixWorld(!0);let h={o:u,v:J(),w:J(),go:0,it:hr(o,u),h:[a-yt(l),l-wi.z,c]};return u.userData.ret=h,sc.push(h),h},r=s(i%2?"barrel":"barrier",t,e,_s(e)+K(-.12,.12));i%2&&(r.bar=1,r.o.userData.bi=G1++,zi.push({o:r.o,it:r.it,hp:100,burn:0,t:0}),s("crate2",t+.7,e+.5,K(0,2)))}}function UR(i,e,t,n){let s=Math.sign(i.sp);for(let r of vs){let o=r.userData;if(o.n!=="barrier"||o.hit||o.off||!r.visible)continue;let a=r.position.x-e.x,l=r.position.z-e.z,c=(a*t+l*n)*s,u=-a*n+l*t;if(c<0||c>3.9||Math.abs(u)>2)continue;o.hit={x:r.position.x};let h=Qt.indexOf(o.it);h>=0&&Qt.splice(h,1),r.matrixAutoUpdate=!0,_e.ev("sm",vs.indexOf(r),st(t*i.sp*.55),st(n*i.sp*.55)),Xi.push({o:r,v:J(t*i.sp*.55+K(-2,2),K(2.5,5),n*i.sp*.55+K(-2,2)),w:J(K(-4,4),0,K(-4,4)),go:1}),i.sp*=i.bull?.93:.72,Kr(i,5),N.kick-=.07,Et.wreck(),Ws(r.position.clone().setY(r.position.y+.5),.7,1.1,10128500,.5,.5)}for(let r of zi){if(r.burn||!r.o.visible||r.o.userData.ret)continue;let o=r.o.position.x-e.x,a=r.o.position.z-e.z,l=(o*t+a*n)*s,c=-o*n+a*t;l>0&&l<3.4&&Math.abs(c)<1.4&&(r.burn=.001)}}function sM(i,e,t){wi.broke=!0,t||_e.ev("rm",st(i.sp),st(i.yaw),st(e.x),st(e.y),st(e.z));let n=Math.sign(i.sp)*Math.sign(-Math.sin(i.yaw))||-1;i.sp*=i.bull?.85:.55,Kr(i,9),N.kick-=.12,Et.wreck();for(let s of sc){let r=Qt.indexOf(s.it);r>=0&&Qt.splice(r,1),s.v.set(K(-3,3),K(3,6.5),n*K(4,11)),s.w.set(K(-5,5),K(-4,4),K(-5,5)),s.go=1}for(let s=0;s<6;s++)Ws(J(e.x+K(-3,3),e.y+K(.3,1.6),wi.z),.8,1.4,10128500,.6,.5)}var rM=[];function E1(i,e){let t=Xi.findIndex(r=>r.o===i);t>=0&&Xi.splice(t,1);let n=i.userData.boom;if(n){for(let[r,o]of n.mats)r.material.dispose(),r.material=o;i.userData.boom=null}e&&!Qt.includes(e)&&Qt.push(e);let s=zi.find(r=>r.o===i);s?(s.hp=100,s.burn=0,s.box=null):zi.push({o:i,it:e,hp:100,burn:0,t:0})}function dx(i,e,t,n){i.position.set(e,t,n),i.updateMatrix(),i.updateMatrixWorld(!0),i.userData.it&&is(i.userData.it)}var L0={burnt:1,suv:1,ranger:1,sedan:1,barrier:2,barrel:3};function bp(){let i=N.pos.z,e=sp,t=ql;x0(_e.cli?me.pos.z:i);let n=vo,s=0;A.lv=Math.min(2.2,1+(A.far||0)/1e3*.22),M0(i),t&&Hr.trees(N.pos);for(let r of vs){s++;let o=r.userData,a=o.boom?o.boom.z:r.position.z,l=e(a);if(!l)continue;Yl((A.seed|0)+s*7919+ur(a+l)*104729);let c=o.boom?o.boom.x:r.position.x,u=o.boom?o.boom.y:r.position.y,h=a+l,f=!t&&L0[o.n]&&Math.abs(c-yt(h))<9&&!Zl(h);if(!t){if(o.hit){let p=Xi.findIndex(v=>v.o===r);p>=0&&Xi.splice(p,1),c=o.hit.x,o.hit=null,r.matrixAutoUpdate=!1,Qt.includes(o.it)||Qt.push(o.it)}o.n==="barrier"&&r.rotation.set(0,_s(h)+K(-.3,.3),0)}if(o.n==="barrel"&&!t){r.rotation.set(0,K(0,6),0),r.matrixAutoUpdate=!1,E1(r,o.it);let p=zi.find(v=>v.o===r);p.box=null}if(f){if(o.off=Pt()<(o.n==="barrel"?.15:.3),L0[o.n]===1){let p=Pt()<.5?-1:1;c=yt(h)+p*K(2.7,6.4),r.rotation.set(0,_s(h)+(Pt()<.5?0:Math.PI)+K(-.5,.5)+(o.n==="burnt"||o.n==="sedan"?Math.PI/2:0),0)}else L0[o.n]===3&&(c=yt(h)+(Pt()<.5?-1:1)*K(5,8.2));u=wt(c,h)+.01}dx(r,c,u,h);let d=o.spot;if(d&&(d.done=!!o.off,d.dp?d.p.set(...d.dp).applyMatrix4(r.matrixWorld):(r.getWorldPosition(d.p),d.p.y+=d.box.max.y+.35),d.und)){for(let[p,v,m]of d.und)p.position.copy(v),p.quaternion.copy(m),p.updateMatrix();d.und=null,r.updateMatrixWorld(!0)}}Yl(n+performance.now());for(let r of rM){let o=e(r.obj.position.z);o&&(r.obj.position.z+=o,is(r))}for(let r of uh)r.z+=e(r.z);for(let r of[..._r,it]){if(r===ut||r.peer||_e.cli)continue;let o=e(r.g.position.z);o&&(r.g.position.z+=o,is(r.it),!r.bull&&!t&&(r.fuel<20&&(r.fuel=K(22,55),r.dry=0),r.hp<40&&(r.hp=K(45,90)),r.g.position.x=yt(r.g.position.z)+(Pt()<.5?-1:1)*K(5.8,8.5),r.yaw=Math.PI/2+_s(r.g.position.z)+K(-.5,.5),r.g.position.y=wt(r.g.position.x,r.g.position.z)+.02,r.g.rotation.set(0,r.yaw,0),is(r.it)))}{let r=e(wi.z);if(r){wi.z+=r,wi.broke=!1;for(let a of sc){let l=wi.z+a.h[1],c=yt(l)+a.h[0];a.go=0,a.o.rotation.set(0,a.h[2],0),a.o.position.set(c,wt(c,l),l),a.o.updateMatrixWorld(!0),Qt.includes(a.it)||Qt.push(a.it),is(a.it),a.bar&&E1(a.o,a.it)}}let o=Math.abs(wi.z-i)<170;for(let a of sc)a.o.visible=o}for(let r of ci){let o=e(r.g.position.z);o&&(r.g.position.z+=o)}for(let r=Xs.length-1;r>=0;r--){let o=Xs[r],a=e(o.z);if(!a)continue;Xs.splice(r,1),Yl((A.seed|0)+o.id*6151+ur(o.z+a)*104729);let l=o.type;l in ai&&l!=="nafta"&&(A.installed||A.parts[l]>=ai[l])&&(l=Pt()<.6?"balas":"botiquin"),It[l]&&It[l].have&&(l="balas");let c=oi(l,o.x,o.z+a);c.g.position.y=o.y,c.id=o.id}if(Yl(n+performance.now()*3),!_e.cli)for(let r of Zt){if(r.boss){(t||!r.gone&&Math.min(Math.abs(r.root.position.z-i),Up()?Math.abs(r.root.position.z-me.pos.z):1e9)>170)&&(r.gone=!0,r.state="idle",A.bk=Math.max(A.bk,(A.far||0)+120));continue}let o=e(r.root.position.z);o&&(t?r.root.position.z+=o:px(r,r.root.position.z+o))}for(let r=Yi.length-1;r>=0;r--){let o=Yi[r];o.pool&&Math.abs(o.m.position.z-i)>170&&(tt.remove(o.m),o.m.geometry.dispose(),Yi.splice(r,1))}}var dn=null;function FR(){dn=hc("butcher",0,-20),dn.boss=!0,dn.g.scale.multiplyScalar(1.72),dn.g.position.y*=1.72,dn.gone=!0,dn.root.visible=!1,dn.speed=2.7}var oM=()=>{let i=A.driving?ut.yaw-Math.PI/2:N.yaw;return Math.cos(i)>=0?-1:1};function OR(i){if(!N.tw)return;let e=N.tw.userData.caja;if(e&&e.done&&Hs.m308<8&&(e.ref=(e.ref||0)+i,e.ref>25)){if(e.ref=0,e.done=!1,e.und){for(let[t,n,s]of e.und)t.position.copy(n),t.quaternion.copy(s),t.updateMatrix();e.und=null}ss("hand","Hay m\xE1s balas en el caj\xF3n")}}var BR={};function aM(i){A1(i,N.tw,N.pos,BR),Up()&&A1(i,me.tw>=0&&!me.dn,me.pos,me.st)}function A1(i,e,t,n){if(!e){n.tt=0;return}if(n.tt=(n.tt||0)+i,n.wt=(n.wt||0)-i,n.tt<1.2||n.wt>0)return;let s=0;for(let c of Zt)!c.dead&&!c.gone&&!c.boss&&Math.hypot(c.root.position.x-t.x,c.root.position.z-t.z)<75&&c.state==="chase"&&s++;let r=(Bt.lite?18:26)+Math.round(A.N*4);if(s>=r){n.wt=1.5;return}let o=Math.min(6,r-s);(!n.sg||A.t-n.sg>90)&&(Dp("\xA1Vienen de todos lados!",3),Xe("zroar",.8,.9,K(-.8,.8),26)),n.sg=A.t;let a=Zt.filter(c=>!c.boss&&(c.dead?c.dead>5&&c.dm>4:c.dm>72)).sort((c,u)=>(u.dead||0)-(c.dead||0)||u.dm-c.dm).slice(0,o),l=K(0,6.3);a.forEach(c=>{let u,h,f=0;do{let p=l+K(-.7,.7)+f*.8,v=K(36,56);u=t.x+Math.cos(p)*v,h=t.z+Math.sin(p)*v}while(++f<9&&(Math.abs(u-yt(h))>ah-6||Kl(u,h)>.3||Zl(h)));px(c,h);let d=c.root.position;d.x=u,d.z=h,Gr(d),Os(d,.5,.4,1.5),d.y=wt(d.x,d.z),zR(c)}),n.wt=K(2.2,3.6)}function zR(i){i.state="chase",i.hunt=A.t+60,i.kind!=="crawler"&&i.kind!=="butcher"&&Pt()<.5&&(i.runner=!0,i.speed=K(3,3.7))}function lM(i){if(!(!A.on&&!A.sim)&&(OR(i),_e.cli||(aM(i),A.ht-=i),!_e.cli&&A.ht<=0&&(N.tw||cM(Math.round(11+Math.min(8,(A.far||0)/1e3*1.6)+A.N*3)),A.ht=K(75,125)*(1-A.N*.3)),dn)){if(!_e.cli&&dn.gone&&(A.far||0)>=A.bk&&A.tun<.1&&!N.climb){let t=N.pos.z+oM()*72,n=rp(t);n[0]!==Fs&&n[0]!==cr&&!Zl(t)&&uM(t)}let e=!dn.gone&&!dn.dead&&dn.d<95;e!==A.bs&&(A.bs=e,xe("boss").hidden=!e),e&&(xe("bhp").style.width=ot(dn.hp/dn.hp0*100,0,100)+"%"),dn.dead>25&&(dn.gone=!0)}}function cM(i){let e=-oM(),t=Zt.filter(n=>!n.boss&&n.dm>85).sort((n,s)=>(s.dead?1:0)-(n.dead?1:0)||s.dm-n.dm).slice(0,i);if(t.length){t.forEach((n,s)=>{let r=s%4===3?-e:e,o=N.pos.z+r*K(40,58);px(n,o);let a=n.root.position;a.x=yt(o)+K(-13,13),Gr(a),Kl(a.x,a.z)>.3&&(a.x=yt(o)+K(-3,3)),Os(a,.5,.4,1.5),a.y=wt(a.x,a.z),n.state="chase",n.hunt=A.t+45,n.kind!=="crawler"&&n.kind!=="butcher"&&Pt()<.5&&(n.runner=!0,n.speed=K(3,3.7))}),Dp("\xA1Se viene una horda!",3.5);for(let n=0;n<5;n++)setTimeout(()=>Xe(n%2?"zchase":"zroar",.75,K(.85,1.05),K(-.8,.8),26),n*330)}}function uM(i){let e=dn.root.position;dn.mx.stopAllAction();for(let t in dn.act)dn.act[t].reset().stop();Object.assign(dn,{cur:"",dead:0,gone:!1,pool:0,atk:0,stun:0,hitT:0,state:"chase"}),dn.hp=dn.hp0=1500+Math.min(2500,(A.far||0)*.55),e.set(yt(i),wt(yt(i),i),i),dn.yaw=Math.atan2(N.pos.x-e.x,N.pos.z-e.z),Si(dn,"idle",0),Dp("Un gigante corta la ruta",4),Xe("zroar",1,.6),setTimeout(()=>Xe("zroar",1,.5),900)}function kR(i){A.bk=(A.far||0)+K(900,1300),Dp("\xA1Cay\xF3 el gigante!",4);let e=i.root.position,t=Ti.filter(s=>!It[s].have),n=["botiquin","balas","granada","nafta",t.length?t[Pt()*t.length|0]:"balas"];setTimeout(()=>n.forEach((s,r)=>{let o=r*1.26+.5,a=e.x+Math.cos(o)*1.9,l=e.z+Math.sin(o)*1.9,c=oi(s,a,l);c.id=$1+=1e3,_e.ev("it",s,a,l,c.id)}),1500)}function px(i,e){i.mx.stopAllAction();for(let s in i.act)i.act[s].paused=!1,i.act[s].reset().stop();i.cur="",i.dead=0,i.gone=!1,i.pool=0,i.atk=i.stun=i.hitT=0,i.state="idle",i.hp=i.hp0=(mr[i.kind].hp||100)*A.lv;let t=ot(i.lat,-14,14)+K(-2,2),n=yt(e)+t;i.root.position.set(n,wt(n,e),e),Gr(i.root.position),Os(i.root.position,.5,.4,1.5),i.yaw=K(0,6.3),i.g.position.y=mr[i.kind].y0,i.kind!=="crawler"&&i.kind!=="butcher"&&(i.runner=Pt()<.2+.16*A.lv,i.speed=i.runner?K(3.1,3.9)*Math.min(1.25,.92+.08*A.lv):K(.75,1.15)),i.hunt=0,Si(i,i.act.idle?"idle":"walk",0)}function HR(){let i=(u,h)=>new Jt({color:u,roughness:h}),e=new As(.11,.16,8.6,8);e.translate(0,4.1,0);let t=new kn(2.1,.11,.11);t.translate(0,7.8,0);let n=new As(.035,.05,.16,6),s=i(4864814,1),r=i(7174772,.3),o=new Zs({color:1315087}),a=new jt,l=new Ce,c=new dt(e,s);for(let u=0;u<Ui;u++){let h=new Vi(e,s,8),f=new Vi(t,s,8),d=new Vi(n,r,24),p=[],v=null;for(let x=0;x<=8;x++){let _=Zn(u,Math.min(eR-.01,x*40)),M=yt(_)+8.8,y=x%8,S=Kl(M,_)>.2,w=S?Jl(_)-.4:wt(M,_);a.position.set(M,w,_),a.rotation.set((y*7%5-2)*.014,_s(_),(y*3%7-3)*.015),a.updateMatrix(),x<8&&(f.setMatrixAt(x,a.matrix),[-.9,0,.9].forEach((b,E)=>d.setMatrixAt(x*3+E,l.makeTranslation(b,7.93,0).premultiply(a.matrix))));let g=[-.9,0,.9].map(b=>J(b,8,0).applyMatrix4(a.matrix));if(x<8){if(S){let E=wt(M,_);a.scale.y=(w+8.4-E)/8.4,a.position.y=E,a.updateMatrix()}h.setMatrixAt(x,a.matrix);let b=c.clone();b.position.copy(a.position),b.rotation.copy(a.rotation),b.scale.copy(a.scale),b.updateMatrixWorld(!0),rM.push(hr("pole",b)),a.scale.y=1}if(v)for(let b=0;b<3;b++){let E=null;for(let T=0;T<=12;T++){let P=T/12,R=v[b].clone().lerp(g[b],P);R.y-=4*P*(1-P)*1.1,E&&p.push(E,R),E=R}}v=g}let m=new Cr(new Rt().setFromPoints(p),o);for(let x of[h,f,d,m])x.castShadow=x!==d&&x!==m,x!==m&&x.computeBoundingSphere(),tt.add(x),Mo.push({m:x,k:u,z:Zn(u,160),far:x===d?330:480})}}function K0(i,e){if(!isFinite(i+e))return;let t=vt(1,Math.min(.6,He.fov/68*1.15),N.ads);N.yaw-=i*t,N.pitch=ot(N.pitch-e*t,-1.35,1.3),N.lagX=ot((N.lagX||0)+i*.25,-.09,.09),N.lagY=ot((N.lagY||0)+e*.25,-.07,.07)}function VR(i){if(N.climb){AR(i);return}let e=de.keys,t=de.x+(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),n=de.y+(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),s=Math.hypot(t,n);s>1&&(t/=s,n/=s,s=1),N.sprint=(de.run||e.ShiftLeft)&&n>.3&&!de.ads&&!de.fire&&!Tn;let r=(N.sprint?6:3.2)*(1-N.ads*.45),o=Math.sin(N.yaw),a=Math.cos(N.yaw);zt.set((a*t-o*n)*r,0,(-o*t-a*n)*r),N.vel.lerp(zt,Math.min(1,i*10)),N.sp=Math.hypot(N.vel.x,N.vel.z);let l=Math.ceil(N.sp*i/.12)||1;for(let d=0;d<l;d++)N.pos.x+=N.vel.x*i/l,N.pos.z+=N.vel.z*i/l,Os(N.pos,.3,.5,1.55);for(let d of Hr.trunks||[]){let p=N.pos.x-d.x,v=N.pos.z-d.z,m=Math.hypot(p,v);m<.5&&m>.001&&(N.pos.x=d.x+p/m*.5,N.pos.z=d.z+v/m*.5)}for(let d of Zt)if(!d.dead&&d.root.visible&&N.pos.y-d.root.position.y<2){let p=N.pos.x-d.root.position.x,v=N.pos.z-d.root.position.z,m=Math.hypot(p,v);m<.6&&m>.001&&(N.pos.x+=p/m*(.6-m),N.pos.z+=v/m*(.6-m))}Gr(N.pos,.35);let c=N.pos.x-yt(N.pos.z);if(Math.abs(c)>ah&&(N.pos.x=yt(N.pos.z)+Math.sign(c)*ah),N.tw=iM(),N.tw){let d=ns.w-.42,p=N.tw.worldToLocal(Pp.copy(N.pos));p.x=ot(p.x,-d,d),p.z=ot(p.z,-d,d),N.tw.localToWorld(p),N.pos.x=p.x,N.pos.z=p.z}let u=N.tw?N.tw.position.y+ns.h:ms(N.pos.x,N.pos.y,N.pos.z);de.jump&&(de.jump=!1,N.air||(N.air=!0,N.jv=4.7,Et.jump())),N.air?(N.jv-=12.5*i,N.pos.y+=N.jv*i,N.jv<0&&N.pos.y<=u&&(N.pos.y=u,N.air=!1,N.jd=.03,Et.land())):N.pos.y=vt(N.pos.y,u,Math.min(1,i*(u>N.pos.y?14:10))),N.jd=(N.jd||0)*Math.exp(-i*9),N.air||(N.bob+=N.sp*i*(N.sprint?2.5:3));let h=Math.floor(N.bob/(Math.PI*2)*1+.25);if(h!==N.st&&(N.st=h,N.sp>1&&!N.air)){let d=N.pos.y-wt(N.pos.x,N.pos.z);Et.step(d>.06?"wood":Math.abs(N.pos.x-yt(N.pos.z))<4.3?"road":"grass")}N.kick*=Math.exp(-i*7),N.kickY*=Math.exp(-i*7);let f=N.air||A.sc?0:Math.min(1,N.sp/4)*(1-N.ads*.85);He.position.set(N.pos.x,N.pos.y+1.66+Math.sin(N.bob)*.022*f,N.pos.z),He.rotation.set(N.pitch+N.kick,N.yaw+N.kickY,Math.cos(N.bob*.5)*.0035*f,"YXZ");for(let d of ci){let p=Math.hypot(d.g.position.x-N.pos.x,d.g.position.z-N.pos.z);d.h.visible=p<26,d.h.material.opacity=(.35+.3*Math.sin(A.t*3))*ot((p-1)/3,0,1)}if(de.tap>0){de.tap-=i;let d=It[Ut].clip;pp(),(It[Ut].clip!==d||d<=0)&&(de.tap=0,N.trig=!0)}else de.fire&&It[Ut].auto?pp():de.fire&&!N.trig&&(pp(),N.trig=!0);de.fire||(N.trig=!1)}var N0=0,Yr=J(),nh=J(),rc=()=>A.driving&&A.pas&&ut&&!!ut.tu;function $0(i,e){N.gy=(N.gy??N.yaw)-i,N.gp=ot((N.gp??-.12)-e,-.95,.55),A.asT=A.t+.12}function GR(i,e){N.gy==null&&(N.gy=i.yaw-Math.PI/2,N.gp=-.12);let t=i.tu.getWorldPosition(J());t.y+=.42,N.kick*=Math.exp(-e*7);let n=A.chase?2.5:1.05,s=A.chase?.78:.36,r=Math.cos(N.gp);nh.set(-Math.sin(N.gy)*r,Math.sin(N.gp),-Math.cos(N.gy)*r),He.position.set(t.x-nh.x*n,t.y+s-nh.y*n*.55,t.z-nh.z*n);let o=wt(He.position.x,He.position.z)+.5;He.position.y<o&&(He.position.y=o),He.rotation.set(N.gp+N.kick,N.gy,0,"YXZ"),He.updateMatrixWorld(),Math.abs(He.fov-66)>.1&&(He.fov=66,He.updateProjectionMatrix())}function WR(i){let e=He.position,t=He.getWorldDirection(nh),n=.9945,s=null;for(let o of Zt){if(o.dead||!o.root.visible||o.d>95||o.d<1.5)continue;o.b.chest.getWorldPosition(Bi).sub(e);let a=Bi.length(),l=Bi.dot(t)/a,c=o.boss?.97:a<9?.985:n;l>Math.min(n,c)&&(!s||l>n)&&(n=l,s=o)}if(s)return s.b.chest.getWorldPosition(Yr),s;let r=Math.min(bo(e,t,90),hx(e,t,90));return Yr.copy(e).addScaledVector(t,Math.max(r,5)),null}function hM(i,e){let t=rc(),n=N.yaw+(N.lookX||0),s=-Math.sin(n),r=-Math.cos(n),o=i.tg=i.tg&&!i.tg.dead&&i.tg.root.visible&&i.tg.d<70?i.tg:null,a=o?.86:.93,l=null,c=i.g.position;for(let y of Zt){if(y.dead||!y.root.visible||y.d>70||y.d<2.5)continue;let S=y.root.position.x-c.x,w=y.root.position.z-c.z,g=Math.hypot(S,w),b=(S*s+w*r)/g-(y===o?0:.01)-g*9e-4;b>a-g*9e-4&&(a=b+g*9e-4,l=y)}t&&(l=WR(i)),i.tg=l;let u=n+Math.PI/2,h=-.03;if(l||t){t||l.b.chest.getWorldPosition(Yr);let y=i.tu.getWorldPosition(J());y.y+=.42,Yr.sub(y),u=Math.atan2(-Yr.z,Yr.x),h=Math.atan2(Yr.y,Math.hypot(Yr.x,Yr.z))}{let y=Math.cos(h),S=J(Math.cos(u)*y,Math.sin(h),-Math.sin(u)*y).applyQuaternion(ch.copy(i.g.quaternion).invert());u=Math.atan2(-S.z,S.x),h=Math.atan2(S.y,Math.hypot(S.x,S.z))}i.tu.rotation.y=Zr(i.tu.rotation.y,u,e*(t?26:11)),i.pit.rotation.z=vt(i.pit.rotation.z,ot(h,t?-1:-.7,.7),Math.min(1,e*(t?26:11))),i.pit.children[0].position.x=vt(i.pit.children[0].position.x,.22,Math.min(1,e*22)),N0-=e;let f=(de.fire||de.tap>0)&&!i.hot;de.tap=Math.max(0,(de.tap||0)-e),i.heat=ot(i.heat+(f?e/5.5:-e/(i.hot?2.6:3.5)),0,1),i.heat>=1&&!i.hot&&(i.hot=!0,Et.click(),_n("Ametralladora recalentada",1.6)),i.hot&&i.heat<.15&&(i.hot=!1);let d=Math.round(i.heat*50)*2;if(d!==A.hh&&(A.hh=d,xe("fire").style.setProperty("--p",d+"%"),xe("fire").classList.toggle("hot",!!i.hot)),!f||N0>0)return;N0=.085,i.ts=(i.ts||0)+1,A.noise=2.5,i.g.updateMatrixWorld(!0);let p=J(.95,0,0).applyMatrix4(i.pit.matrixWorld),v=J(1,0,0).transformDirection(i.pit.matrixWorld);v.x+=K(-.012,.012),v.y+=K(-.01,.01),v.z+=K(-.012,.012),v.normalize(),i.it.obj.visible=!1;let m=bo(p,v,110,!0);i.g.visible=!0;let x=Math.min(m.t,hx(p,v,Math.min(m.t,90))),_=K1(p,v,x),M=G0(p,v,Math.min(_.t,x)+.25);if(Et.shot("lmg"),i.pit.children[0].position.x=.16,xr.position.copy(p),xr.intensity=40,i.fl||(i.fl=new Hi(rs.material.clone()),tt.add(i.fl)),i.fl.position.copy(p).addScaledVector(v,.12),i.fl.scale.setScalar(K(.5,.85)),i.fl.material.rotation=K(0,6),i.fl.visible=!0,i.ft=.04,N.kick+=.004,M&&(!_.z||M.t<_.t)){X1(M.b,40,p.clone().addScaledVector(v,M.t));return}if(_.z){let y=_.z,S=p.clone().addScaledVector(v,_.t);y.hp-=34*_.mul,y.state="chase",fc(S,v,7),Et.flesh(_.part==="head"),Ap(_.part==="head"),y.hp<=0?Io(y,v,_.part==="head"):y.boss||(y.stun=.35)}else x<89&&Ws(p.clone().addScaledVector(v,x-.02),.14,.6,m.t<=x?11576464:9075298,.55,.5)}function XR(i){if(A.pas){R1(ut,i);return}let e=ut,t=de.keys,n=ot((de.der?1:0)-(de.izq?1:0)+(uc?0:de.x)+(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),-1,1),s=ot(de.gas-de.brk+(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0),-1,1),r=e,o=r.fuel<=0||r.hp<=0,a=o?Math.min(0,s)*(r.sp>.3?1:0):s;r.fuel=Math.max(0,r.fuel-Math.abs(r.sp)*i*(r.bull?.05:.13)),r.fuel<=0&&!r.dry&&(r.dry=1,_n("Sin nafta. Cargale un bid\xF3n",4)),r.sp+=a*i*(a>0?(r.bull?8:6.5)*(r.hp<25?.6:1):10),r.sp*=Math.exp(-i*(Math.abs(a)<.1?.7:.25)),r.sp=ot(r.sp,-5,(r.bull?24:19)*(r.hp<25?.65:1)),r.steer=vt(r.steer||0,n,Math.min(1,i*4)),r.yaw-=r.steer*i*ot(r.sp/6,-1,1)*1.05;let l=r.g,c=l.position,u=Math.cos(r.yaw),h=-Math.sin(r.yaw),f=c.x,d=c.z;c.x+=u*r.sp*i,c.z+=h*r.sp*i;{let y=c.x-yt(c.z);Math.abs(y)>ah-1.4&&(c.x=yt(c.z)+Math.sign(y)*(ah-1.4),r.sp*=Math.exp(-i*2.5))}if(Gr(c,1.05)&&Math.abs(r.sp)>2){let y=Math.PI/2+_s(c.z),S=Math.cos(r.yaw-y)>0?y:y+Math.PI;r.yaw=Zr(r.yaw,S,i*3),r.sp*=Math.exp(-i*.9)}!wi.broke&&Math.abs(c.z-wi.z)<4.4&&Math.abs(r.sp)>4.5&&Math.abs(c.x-yt(c.z))<10.5&&sM(r,c),Math.abs(r.sp)>5&&UR(r,c,u,h),r.it.obj.visible=!1;let p=!1;for(let y of[1.7,0,-1.6]){zt.set(c.x+u*y,c.y,c.z+h*y);let S=zt.x,w=zt.z;Os(zt,1,.55,1.1);let g=zt.x-S,b=zt.z-w;Math.hypot(g,b)>.002&&(c.x+=g,c.z+=b,p=!0)}l.visible=!0,p&&(Math.abs(r.sp)>4&&A.t>(r.ct||0)&&(r.ct=A.t+.35,Kr(r,(Math.abs(r.sp)-3.4)*.95),Et.crash(),N.kick-=.05),r.sp*=.86);let v=(y,S)=>wt(c.x+u*y-h*S*0-h*0+-h*0+Math.sin(r.yaw)*S,c.z+h*y+Math.cos(r.yaw)*S),m=v(1.45,0),x=v(-1.45,0),_=v(0,-.75),M=v(0,.75);c.y=vt(c.y,(m+x+_+M)/4+.02,Math.min(1,i*14)),l.rotation.set(0,r.yaw,0,"YXZ"),l.rotation.z=vt(r.rz||0,Math.atan2(m-x,2.9),Math.min(1,i*8)),r.rz=l.rotation.z,l.rotation.x=vt(r.rx||0,Math.atan2(_-M,1.5)*1,Math.min(1,i*8)),r.rx=l.rotation.x;for(let y of r.w)y.rotateOnAxis(r.ax,-r.sp*i/r.r);for(let y of Zt){if(y.dead||!y.root.visible)continue;let S=y.root.position.x-c.x,w=y.root.position.z-c.z,g=S*u+w*h,b=-S*h+w*u;if(Math.abs(g)<(y.boss?3.4:2.6)&&Math.abs(b)<(y.boss?1.9:1.15)&&Math.abs(r.sp)>3.2){if(fc(y.b.chest.getWorldPosition(J()),J(u,.4,h),26),Et.thud(),y.boss){if(A.t<(y.ch||0))continue;y.ch=A.t+.8,y.hp-=Math.abs(r.sp)*(r.arm?85:42),Kr(r,Math.abs(r.sp)*1.9),r.sp*=-.3,N.kick-=.16,Et.wreck(),y.hp<=0&&Io(y,J(u,.3,h));continue}Kr(r,.7),Io(y,J(u,.3,h)),y.root.position.x+=u*1.2,y.root.position.z+=h*1.2,r.sp*=r.bull?.985:.9,N.kick-=r.bull?.012:.03}else if(Math.abs(g)<2.7&&Math.abs(b)<1.3){let E=(b<0?-1:1)*1.3-b;y.root.position.x-=h*E,y.root.position.z+=u*E}}R1(r,i)}function R1(i,e){let t=i.g,n=t.position;i.tu&&(A.pas||!i.gun)&&hM(i,e),lp(i.fuel>0&&i.hp>0?Math.abs(i.sp):-1),N.pos.copy(n),N.sp=0,N.lookX=(N.lookX||0)*Math.exp(-e*(A.looking?0:1.4)),N.yaw=i.yaw-Math.PI/2,t.updateMatrixWorld(!0),N.kick*=Math.exp(-e*7);let s=Math.min(1,Math.abs(i.sp)/14);if(rc())GR(i,e);else if(A.chase){let a=N.yaw+(N.lookX||0),l=i.tu?7.6:6.6;zt.set(n.x+Math.sin(a)*l,n.y+(i.tu?3.5:2.7),n.z+Math.cos(a)*l),He.position.lerp(zt,Math.min(1,e*7)),He.lookAt(n.x,n.y+(i.tu?1.75:1.25),n.z)}else He.position.copy(zt.set(...i.seat)).applyMatrix4(t.matrixWorld),He.position.y+=Math.sin(A.t*31)*.0035*s,t.getWorldQuaternion(He.quaternion),He.quaternion.multiply(ch.setFromEuler(Z1.set(N.kick-.04,-Math.PI/2+(N.lookX||0),0)));i.st&&(i.st.rotation.x=0);let r=vt(74,80,s);!rc()&&Math.abs(He.fov-r)>.1&&(He.fov=r,He.updateProjectionMatrix());let o=Math.round(Math.abs(i.sp)*4.6);(o!==A.kmh||(A.fu|0)!==(i.fuel|0))&&(A.kmh=o,A.fu=i.fuel,xe("kmh").textContent=o,xe("fuel").style.width=i.fuel+"%",xe("fuel").style.background=i.fuel<12?"#e0452f":"#ffbf6b"),(A.chp|0)!==(i.hp|0)&&(A.chp=i.hp,xe("chp").style.width=i.hp+"%",xe("chp").style.background=i.hp<25?"#e0452f":i.hp<50?"#ffbf6b":"#e9e4da")}var qR=J(0,0,1),YR=[.12,1.42,-.42];function mx(i){ut=i,N.tw=null,document.body.classList.remove("tower"),de.x=de.y=0,de.izq=de.der=!1,A.driving=!0,N.air=!1,de.jump=!1,ix(!1),A.chase=A.chase!==!1,i.g.visible=!0,li[Ut].root.visible=!1,de.ads=!1,xe("ads").classList.remove("sel"),N.ads=0,xe("scope").hidden=!0,A.sc=!1,document.body.classList.remove("scoped"),document.body.classList.add("drive"),document.body.classList.toggle("armed",!!i.tu),de.fire=!1,de.tap=0,i.tu&&!A.fm&&(A.fm=1,_n("Blindado: aplast\xE1 lo que quieras. Mir\xE1 hacia donde quieras tirar y dispar\xE1",5));{let e=Qt.indexOf(i.it);e>=0&&Qt.splice(e,1)}document.body.classList.toggle("pas",!!A.pas),Et.start(),N.lookX=0,A.pas||(i.sp=0),He.position.set(i.g.position.x-Math.cos(i.yaw)*6,i.g.position.y+3,i.g.position.z+Math.sin(i.yaw)*6),A.fu=-1,A.chp=-1,i.bull&&!i.tu&&!A.vm&&(A.vm=1,_n("Corre m\xE1s, gasta menos y pasa por encima de lo que sea. La ruta no termina: \xBFhasta d\xF3nde lleg\xE1s?",6)),Fn()}function Ip(){let i=ut,e=A.pas;if(Math.abs(i.sp)>5){_n("Fren\xE1 para bajar",1.5);return}lp(-1),e||(i.sp=0,Qt.push(i.it),is(i.it)),A.pas=!1,document.body.classList.remove("pas");let t=Math.sin(i.yaw),n=Math.cos(i.yaw),s=!1;for(let[r,o]of[[.2,-1.75],[.2,1.75],[-3.4,0],[3.4,0]]){let a=i.g.position.x+n*r+t*o,l=i.g.position.z-t*r+n*o,c=J(a,ms(a,i.g.position.y+.2,l),l),u=c.clone();if(Os(c,.3,.5,1.55),c.distanceTo(u)<.25){N.pos.copy(c),s=!0;break}}s||N.pos.set(i.g.position.x-t*2.4,i.g.position.y,i.g.position.z-n*2.4),N.yaw=e&&i.tu&&N.gy!=null?N.gy:i.yaw-Math.PI/2,N.pitch=0,N.vel.set(0,0,0),A.driving=!1,ut=null,N.air=!1,document.body.classList.remove("drive"),li[Ut].root.visible=!0,Rn=os("draw",.01,1.3),Et.door(),Fn()}function fM(){if(A.driving)return{ic:"door",run:Ip};let i=null,e=1.9;for(let r of ci){let o=Math.hypot(r.g.position.x-N.pos.x,r.g.position.z-N.pos.z);o<e&&Math.abs(r.g.position.y-N.pos.y)<1.9&&(e=o,i=r)}if(i)return{auto:i};let t=null;e=9;for(let r of Po){if(r.done)continue;let o=w1(r.o,r.box,1.8)-(r===A.prog?1:0);o<e&&(e=o,t=r)}let n=null,s=9;for(let r of _r){r.box=r.box||Q1(r.g);let o=w1(r.g,r.box,2.4)-(r===A.prog||r.rid===A.prog?1:0);o<s&&(s=o,n=r)}for(let r of Ca){let o=r.worldToLocal(fr.copy(N.pos));if(o.y>ns.h-1&&Math.abs(o.x)<2.2&&Math.abs(o.z)<2.4){let l={ic:"lad",label:"",run:()=>Z0(r,!1)};return t&&e<1.9?{...C1(t),alt:l}:{nil:!0,ic:"",label:"",alt:l}}if(o.y<2&&Math.hypot(o.x,o.z-ns.w-.7)<1.7)return{ic:"lad",label:"Subir a la torre",run:()=>Z0(r,!0)}}if(t&&e<=s)return C1(t);if(n)return P1(n);if(Math.hypot(N.pos.x-it.g.position.x,N.pos.z-it.g.position.z)<3.9){if(A.installed)return P1(it);let r=Object.keys(ai).filter(o=>A.parts[o]<ai[o]).map(o=>rx[o].toLowerCase()+(ai[o]>1?` x${ai[o]-A.parts[o]}`:""));return r.length?{ic:"wr",label:"Falta: "+r.join(", ")}:{ic:"wr",label:"Reparar la camioneta",doing:"Reparando\u2026",hold:4,snd:"metal",run:()=>gx(),id:it}}return null}var C1=i=>({ic:"hand",label:i.label,doing:"Buscando\u2026",hold:i.long?2.2:1.3,snd:i.long?"door":"search",run:()=>SR(i),id:i});function P1(i){if(i.peer)return me.pas?null:{ic:"pl",label:i.tu?"Subir de artillero":"Subir con tu compa\xF1ero",run:()=>bM(i)};i.rid=i.rid||{};let e=[],t=i.fuel<60&&A.parts.nafta>0&&{ic:"can",label:"Cargar nafta",doing:"Cargando nafta\u2026",hold:2,snd:"search",id:i,run(){A.parts.nafta--,i.fuel=Math.min(100,i.fuel+45),i.dry=0,ss("can","Tanque "+Math.round(i.fuel)+"%"),Fn()}},n=i.hp<72&&{ic:"wr",label:A.kits?"Reparar con herramientas":"Arreglar a mano",doing:"Reparando\u2026",hold:A.kits?2.6:6,snd:"metal",id:i.rid,run(){A.kits?(A.kits--,i.hp=Math.min(100,i.hp+60)):i.hp=Math.max(i.hp,30),ss("wr","Veh\xEDculo "+Math.round(i.hp)+"%"),Et.crank(),Fn()}},s=i.hp>0&&i.fuel>0,r={ic:"car",label:i.tu?"Manejar el blindado":"Manejar",run:()=>mx(i)};s?e.push(r,i.hp<40?n||t:t||n):i.hp<=0?e.push(n,t):e.push(t||{ic:"can",label:"Sin nafta: busc\xE1 un bid\xF3n"},n);let o={...e[0]};return e[1]&&(o.alt=e[1]),o}function Kr(i,e,t){if(!(e>0)||i.hp<=0)return;if(i.peer&&!t){_e.ev("cd",st(e));return}e*=i.arm||(i.bull?.5:1);let n=i.hp;i.hp=Math.max(0,n-e),i===ut&&(i.hp<=0?(_n("Se rompi\xF3 el motor. Baj\xE1 y arreglalo",4),Et.wreck()):n>=50&&i.hp<50?_n("El motor larga humo",2.5):n>=25&&i.hp<25&&_n("El veh\xEDculo est\xE1 por romperse",3))}function gx(i){i?A.parts.nafta++:_e.ev("rp"),A.installed=!0,A.parts.nafta--;for(let e of it.w)e.visible=!0;if(it.parts.motor.visible=it.parts.bateria.visible=!0,it.g.position.y=wt(it.g.position.x,it.g.position.z)+.02,is(it.it),_n("\xA1Arranc\xF3! El ruido atrae a todos. \xA1Sub\xED!",5),Et.crank(),A.noise=20,!_e.cli)for(let e=0;e<9;e++){let t=K(0,6.3),n=it.g.position.x+Math.cos(t)*K(20,30),s=it.g.position.z+Math.sin(t)*K(20,30),r=hc(["police","woman","hazmat"][e%3],n,s,"chase");r.runner=r.runner||Pt()<.5,r.runner&&(r.speed=K(3,3.8))}}var I1;function _n(i,e=2.4){xe("msg").textContent=i,xe("msg").classList.add("on"),clearTimeout(I1),I1=setTimeout(()=>xe("msg").classList.remove("on"),e*1e3)}function Fn(){let i=It[Ut];xe("am").innerHTML=`<b>${i.clip}</b><i>${i.res}</i>`;let e=Ti.indexOf(Ut)/(Ti.length-1)*100+"%";xe("swi").style.backgroundPosition="0 "+e,xe("med").textContent=A.meds,xe("food").textContent=A.food,xe("hb").textContent=A.meds+A.food,xe("gb").textContent=A.gren,xe("gren").classList.toggle("off",!A.gren),xe("hpf").style.width=ot(A.hp,0,100)+"%",xe("hpf").style.background=A.hp<35?"#d8392b":"#e9e4da",xe("parts").innerHTML=Object.keys(ai).filter(t=>!A.installed||t==="nafta").map(t=>`<span class="${A.parts[t]>=ai[t]||A.installed?"ok":""}"><svg><use href="#i-${Rp[t]}"/></svg>${A.parts[t]}${ai[t]>1?"/"+ai[t]:""}</span>`).join("")+(A.kits?`<span class="ok"><svg><use href="#i-wr"/></svg>${A.kits}</span>`:"")}function hh(i){if(A.over)return;if(_e.up){o3();return}if(A.over=!0,A.on=!1,_e.hosting){_e.hosting=!1;try{window.Red.cerrar()}catch{}}if(!_e.was)try{localStorage.removeItem(Lp)}catch{}lp(-1),document.pointerLockElement&&document.exitPointerLock(),xe("et").textContent=i?"Escapaste":"Te alcanzaron";let e=Math.floor(A.t/60),t=Math.floor(A.t%60),n=(A.far||0)/1e3,s=0;try{s=+localStorage.getItem("rm_km")||0,n>s&&localStorage.setItem("rm_km",n.toFixed(2))}catch{}let r=o=>o.toFixed(1).replace(".",",");xe("es").textContent=`Llegaste a ${r(n)} km \xB7 ${A.kills} zombies \xB7 ${e}:${String(t).padStart(2,"0")}`+(n>s?s?" \xB7 \xA1Nuevo r\xE9cord!":"":` \xB7 Tu r\xE9cord: ${r(s)} km`),xe("end").hidden=!1}var va=J(),L1=J(),up=[0,0];function rh(i){i>0||(i=.016),isFinite(N.pos.x+N.pos.y+N.pos.z+N.yaw+N.pitch)?(L1.copy(N.pos),up[0]=N.yaw,up[1]=N.pitch):(N.pos.copy(L1),N.yaw=up[0],N.pitch=up[1],N.vel.set(0,0,0),N.lagX=N.lagY=N.kick=N.kickY=0,de.x=de.y=0),A.t+=i,A.noise=Math.max(0,(A.noise||0)-i),(A.rv=(A.rv||20)-i)<0&&(A.rv=K(25,60),A.N>.5?Xe("zmoan",.35,.85,K(-.8,.8),50):Et.raven()),v3(),A.down>0?a3(i):A.driving?XR(i):(VR(i),mR(i)),oR(i),hR(i),fR(i),b3(i);let e=N.climb||A.down>0?null:fM();e&&e.auto&&fx(e.auto);let t=de.use||de.utap||de.keys.KeyE,n=de.use2||de.utap2||de.keys.KeyF;de.utap=de.utap2=!1;let s=e&&e.alt||null,r=null;for(let[f,d,p]of[[e,t,A.up],[s,n,A.up2]])if(!(!f||f.auto||f.nil)){if(f.hold)d&&!p&&A.prog!==f.id&&(A.prog=f.id,A.hold=0,Xe(f.snd,.8)),A.prog===f.id&&(r=f);else if(f.run&&d&&!p){f.run();break}}A.up=t,A.up2=n,r?(A.hold+=i,Math.floor(A.hold*1.4)!==Math.floor((A.hold-i)*1.4)&&A.hold>.3&&Xe(r.snd,.7,K(.85,1.15)),A.hold>=r.hold&&(A.hold=0,A.prog=null,r.run(),r=null)):(A.prog=null,A.hold=0);let o=!e||e.auto?"":r?r.doing:e.label?e.label+(s&&s.label?" \xB7 "+s.label:""):"",a=e&&!e.auto?(N.tw?"t":"")+e.ic+(s?s.ic:"-")+(e.run?1:0)+o:"";a!==A.sg&&(A.sg=a,xe("prompt").textContent=o,document.body.classList.toggle("tower",!!N.tw),[["use",e&&!e.auto&&!e.nil?e:null],["use2",s]].forEach(([f,d])=>{let p=xe(f);p.classList.toggle("show",!!d),d&&(p.querySelector("use").setAttribute("href","#i-"+d.ic),p.classList.toggle("off",!d.run))}));let l=r?Math.round(A.hold/r.hold*50)*2:0;l!==A.pg&&(A.pg=l,xe("use").style.setProperty("--p",(r&&r!==s?l:0)+"%"),xe("use2").style.setProperty("--p",(r&&r===s?l:0)+"%")),lM(i),A.hurt=Math.max(0,A.hurt-i*1.6);let c=Math.max(A.hurt*.9,A.hp<35?.4+.12*Math.sin(A.t*5):0);Ea?(Ea.uniforms.hurt.value=c,Ea.uniforms.t.value=A.t%10):(Math.abs(c-(A.hv||0))>.02||!c&&A.hv)&&(A.hv=c,xe("red").style.opacity=c),xe("hpf").style.width=ot(A.hp,0,100)+"%",A.far=Math.max(A.far||0,Math.abs(N.pos.z-4));let u=(A.far/1e3).toFixed(1).replace(".",",")+" km",h=A.installed?u:`Galp\xF3n ${Math.round(Math.hypot(N.pos.x-it.g.position.x,N.pos.z-it.g.position.z))} m \xB7 ${u}`;h!==A.gt&&(A.gt=h,xe("gt").textContent=h)}var ZR=new Fe(.5,.5,.49),KR=new Fe(.0085,.012,.019),$R=new Fe(.4,.235,.15),jR=new Fe(1,.8,.58),JR=new Fe(.5,.66,1),QR=new Fe(1,.5,.24),Xr=(i,e,t)=>(t=ot((t-i)/(e-i),0,1),t*t*(3-2*t)),e3=560,D0=[];function t3(i){A.on&&(A.tod=(A.tod+i/e3)%1);let e=A.tod,t=Xr(.5,.6,e)-Xr(.92,1,e),n=Math.max(0,1-Math.abs(t-.42)/.42),s=A.N;A.N=t,t>.6&&s<=.6&&A.on&&(_n("Cae la noche. Ahora te ven de m\xE1s lejos",4),A.ht=Math.min(A.ht,18)),$n.color.copy(jR).lerp(QR,n*.7).lerp(JR,Xr(.55,1,t)),$n.intensity=vt(5.2,1.15,Xr(0,.95,t)),tt.environmentIntensity=vt(1.15,.21,Xr(0,1,t)),mp.copy(ZR).lerp($R,n*.75).lerp(KR,Xr(.35,1,t)),tt.fog.color.copy(mp);let r=rp(N.pos.z),o=r[0]===Gl?Xr(20,90,r[1])*(1-Xr(230,300,r[1])):0;tt.fog.density=(A.sc?.6:1)*(.0048+t*.0022+o*.0052),k1.nt.value=Xr(.15,1,t),A.tun=Zl(N.pos.z)*(Math.abs(N.pos.x-yt(N.pos.z))<6&&N.pos.y<Jl(N.pos.z)+5?1:0);let a=t>.3||A.tun>.35;A.lampOn=a&&!A.lampOff,Bs.intensity=vt(Bs.intensity,A.lampOn?(A.driving?520:330)*(A.sc?.4:1):0,Math.min(1,i*9)),a!==A.dk&&(A.dk=a,document.body.classList.toggle("dark",a));let l=t>.5?"moon":"sun";if(l!==A.ic&&(A.ic=l,xe("clk").setAttribute("href","#i-"+l)),A.driving){let u=ut,h=Math.cos(u.yaw),f=-Math.sin(u.yaw),d=u.g.position;Bs.angle=.72,Bs.position.set(d.x+h*(u.lx||2.3),d.y+(u.ly||1.05),d.z+f*(u.lx||2.3)),Bs.target.position.set(d.x+h*20,d.y+.2+Math.sin(u.rz||0)*18,d.z+f*20)}else{Bs.angle=.5,He.getWorldDirection(zt);let u=He.position;Bs.position.set(u.x+zt.z*-.18,u.y-.22,u.z+zt.x*.18),Bs.target.position.copy(u).addScaledVector(zt,14)}if(Bs.target.updateMatrixWorld(),!D0.length&&ox)for(let u=0;u<4;u++){let h=new Hi(new $i({map:j1(),blending:js,transparent:!0,depthWrite:!1,color:new Fe(...u<2?[3,2.6,2]:[2.4,.12,.05])}));h.scale.setScalar(u<2?1:.7),h.visible=!1,tt.add(h),D0.push(h)}let c=A.driving&&A.lampOn;ks&&(ks.lens.emissiveIntensity=c&&ut===ks?6:.05),D0.forEach((u,h)=>{u.visible=c,c&&(ut===ks?zt.set(h<2?.55:-2.85,h<2?2.24:1.2,(h<2?.42:.8)*(h%2?1:-1)):zt.set(h<2?2.42:-2.5,.78,h%2?.68:-.68).applyMatrix4(ut.g.matrixWorld),u.position.copy(zt))})}var Aa=0;function nc(i){let e=He.position,t=$n.shadow.camera.right,n=t*2/Bt.shadow*4,s=J(0,0,-1).applyQuaternion(He.quaternion);if(va.set(e.x+s.x*t*.62,e.y-1,e.z+s.z*t*.62),va.x=Math.round(va.x/n)*n,va.z=Math.round(va.z/n)*n,Sp%Bt.shEvery===0&&($n.target.position.copy(va),$n.position.copy(va).addScaledVector(fp,90)),ih.position.copy(fp).applyQuaternion(ch.copy(He.quaternion).invert()),Aa-=i,Aa<0){Aa=.4,bp(),Hr.trees(e);for(let c of vs)c.visible=!c.userData.off&&c.position.distanceTo(e)<c.userData.vis*Bt.st;let l=bo(e,fp,40);A.sh=l<40?.12:1}t3(i);let r=(1-A.N*.93)*(1-A.tun*.85),o=A.lampOn?.16:.05;ih.intensity=vt(ih.intensity,3.6*A.sh*r,Math.min(1,i*6)),ys.environmentIntensity=vt(ys.environmentIntensity,Math.max(o,(A.sh<1?.8:1.25)*r),Math.min(1,i*4)),vR(),Hr.grass(e,A.t);let a=!A.driving&&uh.some(l=>Math.hypot(l.x-e.x,l.z-e.z)<4.6);cn.toneMappingExposure=vt(cn.toneMappingExposure,(a?1.95:1.12)*(1+A.N*.2+A.tun*.25),Math.min(1,i*2.5))}var Sp=0,dM=(i,e)=>{let t=[];if(A.sc||e)for(let n of Ca)n.visible&&Math.hypot(n.position.x-N.pos.x,n.position.z-N.pos.z)<4&&(n.visible=!1,t.push(n));try{return i()}finally{for(let n of t)n.visible=!0}},oc=()=>dM(n3),n3=()=>{if(cn.info.reset(),Sp++%Bt.shEvery===0&&(cn.shadowMap.needsUpdate=!0),xs){z0.enabled=!A.driving&&!(A.down>0),xs.render();return}cn.autoClear=!0,cn.render(tt,He),A.driving||(cn.autoClear=!1,cn.clearDepth(),cn.render(ys,Vs))},j0=0,hp=0,U0=0,N1=0;function pM(i){requestAnimationFrame(pM);let e=Math.max(.001,(i-j0)/1e3),t=Math.min(.05,e);if(j0=i,!!A.on&&(rh(t),nc(t),oc(),e<.4&&(hp+=e,U0++),hp>1.2)){let n=U0/hp;hp=U0=0;let s=()=>{try{localStorage.setItem("rm_sc_"+gr,dr.toFixed(2))}catch{}};n<31&&dr>.56?(dr=Math.max(.55,dr-(n<20?.2:.1)),s(),qr&&dr<.8&&(qr.enabled=!1),lh()):n<22&&gr!=="baja"&&!A.warn?(A.warn=1,_n("Va lento: prob\xE1 Gr\xE1ficos en Baja desde el men\xFA",5)):n>56&&dr<1&&N1++>2&&(dr=Math.min(1,dr+.08),N1=0,s(),lh())}}async function i3(){let i=[],e=[];for(let o of[tt,ys])o.traverse(a=>{a.visible||(i.push(a),a.visible=!0),a.frustumCulled&&(e.push(a),a.frustumCulled=!1)});let t=new Set;for(let o of[tt,ys])o.traverse(a=>{for(let l of[].concat(a.material||[]))for(let c in l)l[c]&&l[c].isTexture&&t.add(l[c])});let n=0;for(let o of t){try{cn.initTexture(o)}catch{}n++%6===0&&await new Promise(a=>setTimeout(a))}try{await cn.compileAsync(tt,He),await cn.compileAsync(ys,Vs)}catch{}let s=So,r=Sa;cn.setPixelRatio(1),cn.setSize(64,32,!1),Sp=0,oc();for(let o of i)o.visible=!1;for(let o of e)o.frustumCulled=!0;lh(),Sp=0,Aa=0,nc(.016),oc()}var Lp="rm_save";function mM(){let i=n=>Math.round(n*100)/100,e=n=>[i(n.g.position.x),i(n.g.position.z),i(n.yaw),i(n.fuel),i(n.hp)],t=N.pos;if(A.driving){let n=Math.sin(ut.yaw),s=Math.cos(ut.yaw);t=J(t.x-n*2.1,t.y,t.z-s*2.1)}return{v:2,seed:A.seed,p:[i(t.x),i(t.y),i(t.z),i(N.yaw)],hp:i(A.hp),meds:A.meds,food:A.food,kits:A.kits,gren:A.gren,parts:A.parts,inst:A.installed,kills:A.kills,far:i(A.far||0),t:i(A.t),tod:i(A.tod),bk:i(A.bk),vm:A.vm,tw:A.tw,fm:A.fm,cur:Ut,am:Hs,wp:Object.fromEntries(Ti.filter(n=>It[n].have).map(n=>[n,It[n].clip])),cars:_r.map(e),van:e(it),sp:Po.map((n,s)=>n.done?s:-1).filter(n=>n>=0),it:Xs.map(n=>n.id)}}function Np(){if(!(!A.on||A.over||N.climb||_e.was||A.down>0))try{localStorage.setItem(Lp,JSON.stringify(mM()))}catch{}}var J0=()=>{try{let i=JSON.parse(localStorage.getItem(Lp));return i&&i.v===2&&i.hp>0?i:null}catch{return null}};function wp(i){N.pos.set(...i.p.slice(0,3)),N.yaw=i.p[3],ip(A.seed=i.seed),bp(),np(),Object.assign(A,{hp:i.hp,meds:i.meds,food:i.food,kits:i.kits||0,gren:i.gren??3,parts:{...A.parts,...i.parts},kills:i.kills,far:i.far,t:i.t,tod:i.tod,bk:i.bk,vm:i.vm,tw:i.tw,fm:i.fm,ht:60}),Object.assign(Hs,i.am);for(let n in It)It[n].have=n in i.wp,n in i.wp&&(It[n].clip=i.wp[n]);let e=(n,s)=>{s&&(n.g.position.set(s[0],wt(s[0],s[1])+.02,s[1]),n.yaw=s[2],n.g.rotation.set(0,s[2],0),n.fuel=s[3],n.hp=s[4],is(n.it))};if(_r.forEach((n,s)=>e(n,i.cars[s])),i.inst){A.installed=!0;for(let n of it.w)n.visible=!0;it.parts.motor.visible=it.parts.bateria.visible=!0}e(it,i.van),i.inst||(it.g.position.y-=.28),is(it.it);for(let n of i.sp)Po[n]&&(Po[n].done=!0,tM(Po[n]));let t=new Set(i.it);for(let n of ci.slice())if(t.has(n.id)){ci.splice(ci.indexOf(n),1),tt.remove(n.g,n.tg.m),No.splice(No.indexOf(n.tg),1);let s=n.g.position;Xs.push({id:n.id,type:n.type,x:s.x,y:s.y,z:s.z})}for(let n of Zt)!n.boss&&Ra(n)<14&&(n.root.position.z+=26,n.root.position.y=wt(n.root.position.x,n.root.position.z));i.cur!==Ut&&It[i.cur].have&&(li[Ut].root.visible=!1,Ut=i.cur,li[Ut].root.visible=!0,Rn=os("draw",.01,1.25)),Fn(),Aa=0,rh(.016),nc(.016),oc()}setInterval(Np,8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&Np()});addEventListener("pagehide",Np);var _e={up:!1,cli:!1,was:!1,q:[],t:0,ct:0,rx:0,gift:!1,hosting:!1},Q0=19,me={on:!1,pos:J(),to:J(),yaw:0,pit:0,drv:-1,pas:0,sp:0,hp:100,dn:0,tw:-1,w:0,sh:0,sc:0,mv:0,st:{},av:null},st=i=>Math.round(i*100)/100,Kn=()=>[..._r,it];_e.ev=(...i)=>{_e.up&&_e.q.push(i)};var ec=i=>{try{window.Red.enviar(JSON.stringify(i))}catch(e){console.error(e)}},Dp=(i,e)=>{_n(i,e),_e.ev("m",i,e)},gM=["idle","walk","walk2","run","attack","hit","death"],xM=["police","woman","hazmat","crawler","butcher"],s3=0,tc=null,_M=i=>((!tc||tc.size!==Zt.length)&&(tc=new Map(Zt.map(e=>[e.id,e]))),tc.get(i)),ex={motor:1,bateria:1,rueda:1},Up=()=>_e.up&&me.on&&performance.now()-_e.rx<5e3,yM={me:!0,get pos(){return N.pos},get drv(){return A.driving},get sp(){return ut?ut.sp:0},get up(){return N.pos.y}},r3={me:!1,get pos(){return me.pos},get drv(){return me.drv>=0},get sp(){return me.sp}};function xx(i){A.t<(A.inv||0)||A.down>0||A.over||(A.inv=A.t+.75,A.hp-=i,A.hurt=1,N.kickY+=K(-.05,.05),N.kick-=.04,Et.hurt(),A.hp<=0&&hh(!1))}function o3(){if(!(A.down>0)){if(me.dn||!Up()){ec({e:[..._e.q,["over"]]}),Ep(),hh(!1);return}A.down=7,A.hp=0,N.climb=null,N.vel.set(0,0,0),de.ads=de.fire=de.gr=!1,xe("ads").classList.remove("sel"),li[Ut].root.visible=!1,Fn()}}function a3(i){A.down-=i,N.ads=0;let e=He.position;e.set(N.pos.x,vt(e.y,N.pos.y+.35,Math.min(1,i*4)),N.pos.z),He.rotation.set(.12,N.yaw,vt(He.rotation.z,1.1,Math.min(1,i*3)),"YXZ");let t=Math.ceil(A.down);t!==A.dnn&&(A.dnn=t,t>0&&_n("Ca\xEDste. Volv\xE9s con tu compa\xF1ero en "+t,1.4)),A.down<=0&&(A.down=0,A.dnn=0,A.hp=60,A.inv=A.t+3,vM(),li[Ut].root.visible=!0,Rn=os("draw",.01,1.2),_n("\xA1De vuelta!",2),Fn())}function vM(){let i=me.pos,e=me.tw>=0,t=i.z+(e?4:.5),n=i.x+(e?4.5:me.drv>=0?2.6:1.3);e&&(n=vt(n,yt(t),.6)),N.pos.set(n,ms(n,e?wt(n,t):i.y,t),t),Os(N.pos,.35,.5,1.55),Gr(N.pos,.35),N.pos.y=ms(N.pos.x,N.pos.y,N.pos.z),N.vel.set(0,0,0),N.air=!1,N.tw=null}function _x(){let i=hc("hazmat",me.pos.x,me.pos.z);Zt.pop(),tc=null,i.root.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),/Suit/i.test(n.material.name)&&(n.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.35,.55,.1));diffuseColor.rgb=mix(vec3(l),diffuseColor.bgr,.42)*vec3(.75,1.05,1.45)+vec3(.012,.02,.045);}`)}))});let e={};i.root.traverse(n=>{n.isBone&&(e[n.name.replace(/^mixamorig/,"").replace(/_\d+$/,"")]=n)});let t={};return Ht.hazmat.scene.traverse(n=>{n.isBone&&(t[n.name]=n)}),i.up=["Spine","Spine1","Spine2","Neck","Head","LeftShoulder","RightShoulder"].map(n=>e[n]).filter(Boolean).map(n=>[n,(l3[n.name]||n.quaternion).clone()]),i.B=e,i.lg=["Hips","LeftUpLeg","LeftLeg","LeftFoot","RightUpLeg","RightLeg","RightFoot"].map(n=>e[n]).filter(Boolean).map(n=>[n,n.quaternion.clone()]),i.hp=e.Hips.position.clone(),i.gun=new St,i.root.add(i.gun),i.guns={},i.fl=new Hi(rs.material.clone()),i.fl.visible=!1,tt.add(i.fl),i.tag=new Hi(new $i({map:eM("pl","#7fd0ff"),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,sizeAttenuation:!1,toneMapped:!1})),i.tag.renderOrder=9,i.tag.scale.setScalar(.06),tt.add(i.tag),i}var l3={},F0=.75,c3=[["Thumb","thumb"],["Index","point"],["Middle","middle"],["Ring","ring"],["Pinky","pink"]],u3=i=>i!=="pistol"&&i!=="magnum";function h3(i,e){if(i.gk===e)return;i.gk=e;for(let p in i.guns)i.guns[p].w.visible=p===e;if(i.cu=i.guns[e],i.cu)return;let t=Ht[e],n=ha(t.scene);n.visible=!0;let s=new uo(n),r=t.animations.find(p=>p.name==="idle")||t.animations[0];s.clipAction(r).play(),s.update(.001);let o=new St;o.add(n),i.gun.add(o),o.rotation.y=Math.PI,o.scale.setScalar(F0);let a={};n.traverse(p=>{if(p.matrixAutoUpdate=!0,p.isMesh&&(p.frustumCulled=!1,p.castShadow=!0,p.material.name==="arms"&&(p.visible=!1)),p.isBone){let v=p.name.replace(/_\d+$/,"").toLowerCase();a[v]=p}});let l=i.root;o.position.set(0,0,0),i.gun.position.set(0,0,0),i.gun.rotation.set(0,0,0),l.updateMatrixWorld(!0);let c=new Ce().copy(o.matrixWorld).invert(),u=new ft;n.traverse(p=>{!p.isMesh||!p.visible||p.material.visible===!1||(p.isSkinnedMesh?p.computeBoundingBox():p.geometry.computeBoundingBox(),u.union((p.isSkinnedMesh?p.boundingBox:p.geometry.boundingBox).clone().applyMatrix4(p.matrixWorld).applyMatrix4(c)))});let h=u3(e),f=a.r_wrist.getWorldPosition(J()).applyMatrix4(c),d=h?Math.max(.16,u.max.z*F0+.13):Math.max(.05,.4+f.z*F0);o.position.set(h?-.06:.03,h?.1:.13,d),i.guns[e]=i.cu={w:o,b:a,long:h,muz:J((u.min.x+u.max.x)/2,u.max.y-.05,u.min.z),set:!1}}var ac=new Ce,lc=new Ce,cc=(i,e,t)=>{let n=e.clone().normalize(),s=J().crossVectors(t,n).normalize(),r=J().crossVectors(s,n);return i.makeBasis(s,n,r)};function D1(i,e,t){let n=e==="Right"?"r_":"l_",s=t.b,r=i.B[e+"Hand"],o=i.B[e+"HandMiddle1"],a=i.B[e+"HandIndex1"],l=i.B[e+"HandPinky1"],c=s[n+"wrist"];if(!r||!c||!s[n+"middle1"])return;let u=c.getWorldPosition(J()),h=s[n+"middle1"].getWorldPosition(J()).sub(u),f=s[n+"point1"].getWorldPosition(J()).sub(s[n+"pink1"].getWorldPosition(J()));cc(ac,h,f),cc(lc,o.position,a.position.clone().sub(l.position)),Oi.setFromRotationMatrix(ac),qi.setFromRotationMatrix(lc).invert(),Oi.multiply(qi),r.parent.getWorldQuaternion(qi).invert(),r.quaternion.copy(qi.multiply(Oi)),r.updateMatrixWorld(!0);let d=t["q"+n];if(d){for(let[v,m]of d)v.quaternion.copy(m);r.updateMatrixWorld(!0);return}let p=t["q"+n]=[];for(let[v,m]of c3)for(let x of[1,2]){let _=i.B[e+"Hand"+v+x],M=i.B[e+"Hand"+v+(x+1)],y=s[n+m+x],S=s[n+m+(x+1)];if(!_||!M||!y||!S)continue;let w=S.getWorldPosition(J()).sub(y.getWorldPosition(J())).normalize();Tp(_,M,w),p.push([_,_.quaternion.clone()]),x===2&&i.B[e+"Hand"+v+3]&&p.push([i.B[e+"Hand"+v+3],i.B[e+"Hand"+v+3].quaternion.clone()])}}var Oi=new bn,qi=new bn,tx=J(),U1=J(),F1=J(),f3=J();function Tp(i,e,t){i.getWorldPosition(tx),e.getWorldPosition(U1),Oi.setFromUnitVectors(U1.sub(tx).normalize(),t),i.getWorldQuaternion(qi),Oi.multiply(qi),i.parent.getWorldQuaternion(qi).invert(),i.quaternion.copy(qi.multiply(Oi)),i.updateMatrixWorld(!0)}function O0(i,e,t,n){let s=i.B[e+"Arm"],r=i.B[e+"ForeArm"],o=i.B[e+"Hand"];if(!s||!r||!o)return;let a=s.getWorldPosition(J()),l=r.getWorldPosition(J()),c=o.getWorldPosition(J()),u=a.distanceTo(l),h=l.distanceTo(c),f=t.clone().sub(a),d=ot(f.length(),.05,(u+h)*.995);f.normalize();let p=(u*u-h*h+d*d)/(2*d),v=Math.sqrt(Math.max(0,u*u-p*p)),m=n.clone().addScaledVector(f,-n.dot(f)).normalize(),x=a.clone().addScaledVector(f,p).addScaledVector(m,v);Tp(s,r,x.clone().sub(a).normalize()),r.getWorldPosition(F1),Tp(r,o,f3.copy(t).sub(F1).normalize())}var Fi=J(0,1,0),Ma=J(0,0,1);function ba(i,e,t,n,s){cc(ac,e,t),cc(lc,n,s),Oi.setFromRotationMatrix(ac).multiply(qi.setFromRotationMatrix(lc).invert()),i.parent.getWorldQuaternion(qi).invert(),i.quaternion.copy(qi.multiply(Oi)),i.updateMatrixWorld(!0)}function d3(i,e,t){let n=i.B,s=i.root.position,r=i.root.quaternion,o=J(0,0,1).applyQuaternion(r),a=J(1,0,0).applyQuaternion(r);if(i.root.updateMatrixWorld(!0),!i.L){let b=(E,T)=>n[E].getWorldPosition(J()).distanceTo(n[T].getWorldPosition(J()));i.L=[b("LeftUpLeg","LeftLeg"),b("LeftLeg","LeftFoot"),-n.LeftUpLeg.position.y*n.Hips.getWorldScale(J()).y],i.mv=J(),i.lp=s.clone(),i.ph=0,i.sm=0}zt.copy(s).sub(i.lp),i.lp.copy(s),zt.y=0,zt.length()>.004&&zt.length()<1&&i.mv.lerp(zt.normalize(),Math.min(1,t*9)),i.sm=vt(i.sm,e,Math.min(1,t*9));let l=i.sm,c=ot(l/1.2,0,1),u=ot((l-3.4)/2,0,1),h=i.mv.lengthSq()>.01?i.mv.clone().normalize():o.clone(),f=h.dot(o)<-.3?-1:1;i.ph+=t*vt(l*2.7+1,l*1.75,u);let d=vt(.27,.44,u)*c,p=i.L[0]+i.L[1],v=Math.abs(Math.sin(i.ph))*.035*c,m=.1,x=m+i.L[2]+p*vt(.985,.94,u*.8+c*.2)+v+Math.sin(A.t*1.6)*.004*(1-c),_=.06+u*.24*f+ot(-me.pit,-.5,.5)*.18,M=Fi.clone().multiplyScalar(Math.cos(_)).addScaledVector(o,Math.sin(_)),y=Math.sin(i.ph)*.1*c,S=a.clone().addScaledVector(o,-.22+y).normalize(),w=a.clone().addScaledVector(o,-.12-y).normalize();n.Hips.position.copy(n.Hips.parent.worldToLocal(J(s.x,s.y+x,s.z))),ba(n.Hips,Fi.clone().addScaledVector(o,_*.4),w.clone().cross(Fi),Fi,Ma);for(let[b,E]of[["Spine",.35],["Spine1",.7],["Spine2",1]]){let T=w.clone().lerp(S,E).normalize(),P=Fi.clone().lerp(M,E).normalize();ba(n[b],P,T.cross(Fi),Fi,Ma)}let g=o.clone().addScaledVector(Fi,Math.sin(ot(me.pit,-.7,.6))*.75).normalize();ba(n.Neck,M.clone().addScaledVector(Fi,.6),o,Fi,Ma),ba(n.Head,Fi.clone().addScaledVector(g,-g.y).addScaledVector(a,-.1),g,Fi,Ma);for(let[b,E,T]of[["Left",1,0],["Right",-1,Math.PI]]){let P=n[b+"UpLeg"],R=n[b+"Leg"],F=n[b+"Foot"],I=n[b+"ToeBase"];if(!P||!R||!F)continue;let U=P.getWorldPosition(J()),B=i.ph+T,V=Math.sin(B)*d,te=Math.max(0,Math.cos(B))*vt(.12,.3,u)*c,Z=J(U.x,s.y+m+te,U.z).addScaledVector(a,E*.035).addScaledVector(h,V-u*.1*c).addScaledVector(o,(E>0?.13:-.1)*(1-c)).clone().sub(U),Q=ot(Z.length(),.1,p*.998);Z.normalize();let[pe,$]=i.L,G=(pe*pe-$*$+Q*Q)/(2*Q),re=Math.sqrt(Math.max(0,pe*pe-G*G)),fe=o.clone().addScaledVector(a,E*.18),ge=fe.addScaledVector(Z,-fe.dot(Z)).normalize(),ee=U.clone().addScaledVector(Z,G).addScaledVector(ge,re),le=U.clone().addScaledVector(Z,Q);if(ba(P,ee.clone().sub(U),ge,R.position,Ma),ba(R,le.clone().sub(ee),ge,F.position,Ma),I){let De=-.28+(te>0?-te*1.6:0)-Math.max(0,-Math.sin(B))*c*.35*f;ba(F,o.clone().addScaledVector(a,E*.16).addScaledVector(Fi,De),Fi,I.position,i.ft_||Ma)}}for(let[b,E]of[["Left",1],["Right",-1]]){let T=n[b+"Shoulder"],P=n[b+"Arm"];T&&P&&Tp(T,P,S.clone().multiplyScalar(E).addScaledVector(Fi,.12).addScaledVector(o,E>0?.35:.05).normalize())}i.root.updateMatrixWorld(!0)}function MM(i){let e=me.av;if(!e)return;let t=me.on&&me.drv<0,n=e.root.position;e.root.visible=t&&me.pos.distanceTo(N.pos)<Bt.far*1.6;let s=me.drv>=0?me.pos:n,r=Math.hypot(s.x-N.pos.x,s.z-N.pos.z);if(e.tag.visible=me.on&&!(A.pas||me.pas&&A.driving&&Kn()[me.drv]===ut)&&!A.sc,e.tag.position.set(s.x,s.y+(me.drv>=0?2.9:me.dn?.9:2.25),s.z),e.tag.scale.setScalar(vt(.066,.045,Math.min(1,r/200))),e.fl.visible&&(e.ft-=i)<0&&(e.fl.visible=!1),!t)return;n.copy(me.vp||me.pos);let o=me.yaw+Math.PI;if(e.yaw=Zr(e.yaw,o,i*14),e.root.rotation.set(0,e.yaw,0),me.dn){e.dead||(e.dead=1,Si(e,"death",.12,1.3)),e.gun.visible=!1,e.mx.update(i);return}if(e.dead){e.dead=0,e.mx.stopAllAction();for(let f in e.act)e.act[f].reset().stop();e.cur=""}let a=me.mv;if(!e.root.visible)return;d3(e,a,i),h3(e,Ti[me.w]||"pistol");let l=e.cu,c=a>4.3?1:0,u=J(1,0,0).applyQuaternion(e.root.quaternion);e.gun.visible=!0,e.rn=vt(e.rn||0,c,Math.min(1,i*8)),e.gun.position.set(0,1.36+(e.B.Neck.getWorldPosition(tx).y-n.y-1.5),0),e.gun.rotation.set(ot(-me.pit,-.8,.8)+e.rn*.5,e.rn*.55,0),e.gun.updateMatrixWorld(!0);let h=l.b.r_wrist.getWorldPosition(J());if(O0(e,"Right",h,J(0,-1,0).addScaledVector(u,-.45)),D1(e,"Right",l),l.long||e.gk==="magnum"){let f=l.b.l_wrist.getWorldPosition(J()),d=e.B.LeftArm.getWorldPosition(J()),p=e.reach||(e.reach=d.distanceTo(e.B.LeftForeArm.getWorldPosition(J()))+e.B.LeftForeArm.getWorldPosition(J()).distanceTo(e.B.LeftHand.getWorldPosition(J()))),v=J(0,0,1).applyQuaternion(e.gun.getWorldQuaternion(Oi));for(let m=0;m<14&&f.distanceTo(d)>p*.97;m++)f.addScaledVector(v,-.03);O0(e,"Left",f,J(0,-1,0).addScaledVector(u,.35)),D1(e,"Left",l)}else{let f=h.clone().add(J(.055,-.035,0).applyQuaternion(e.gun.getWorldQuaternion(Oi)));O0(e,"Left",f,J(0,-1,0).addScaledVector(u,.5));let d=e.B.LeftHand;e.B.RightHand.getWorldQuaternion(Oi);let v=e.B.LeftHandMiddle1.position,m=e.B.LeftHandIndex1.position.clone().sub(e.B.LeftHandPinky1.position),x=e.B.RightHandMiddle1.position.clone().applyQuaternion(Oi),_=e.B.RightHandIndex1.position.clone().sub(e.B.RightHandPinky1.position).applyQuaternion(Oi);if(x.normalize().addScaledVector(u,-.35),cc(ac,x,_),cc(lc,v,m),Oi.setFromRotationMatrix(ac).multiply(qi.setFromRotationMatrix(lc).invert()),d.parent.getWorldQuaternion(qi).invert(),d.quaternion.copy(qi.multiply(Oi)),!e.lf){e.lf=[];let M=J().crossVectors(v.clone().normalize(),m.clone().normalize());for(let y of["Index","Middle","Ring","Pinky"])for(let S of[1,2,3]){let w=e.B["LeftHand"+y+S];w&&e.lf.push([w,w.quaternion.clone().premultiply(new bn().setFromAxisAngle(J().crossVectors(v.clone().normalize(),M).normalize(),S===1?.75:.85))])}}for(let[M,y]of e.lf)M.quaternion.copy(y);d.updateMatrixWorld(!0)}}function O1(i,e){let t=me.av;if(!t)return;let n=e?Kn()[me.drv]:null,s=me.pos.distanceTo(N.pos),r=ot(1.05-s/110,.12,1),o=e?"lmg":Ti[me.w];Xe(o,r*.8,1,Lo({root:{position:me.pos}}),s*.4),!_e.cli&&(e||!It[o].quiet)&&(A.noise=2.5);let a=n&&n.tu?J(1,0,0).applyMatrix4(n.pit.matrixWorld):t.cu?t.cu.muz.clone().applyMatrix4(t.cu.w.matrixWorld):me.pos.clone().setY(me.pos.y+1.4);t.fl.position.copy(a),t.fl.scale.setScalar(K(.35,.6)),t.fl.material.rotation=K(0,6),t.fl.visible=!0,t.ft=.05,s<40&&(xr.position.copy(a),xr.intensity=30)}function oh(i,e){let t=Kn()[i];if(!(!t||!!t.peer===e))if(t.peer=e,e){let n=Qt.indexOf(t.it);n>=0&&Qt.splice(n,1),t.nt=null}else t.sp=0,t.gun=0,Qt.includes(t.it)||Qt.push(t.it),is(t.it),A.pas&&ut===t&&Ip()}function bM(i){A.pas=!0,N.gy=null,mx(i),_n(i.tu?"Vas en la torreta: desliz\xE1 el dedo para girar a cualquier lado y dispar\xE1":"Vas de acompa\xF1ante",3)}function p3(){for(let i of Kn())i.peer&&oh(Kn().indexOf(i),!1);for(let i of Kn())i.gun=0;me.on=!1,me.dn=0,me.vp=null,At.b.length=0,At.off=null,At.rt=null,me.av&&(me.av.root.visible=me.av.tag.visible=me.av.fl.visible=!1)}function Ep(){let i=_e.cli;_e.up=!1,_e.cli=!1,_e.q.length=0,p3();for(let e of Zt)e.nhp=null,e.nd=0,i&&performance.now()-(e.nt||0)>1200&&(e.root.visible=!1);if(!_e.hosting)try{window.Red.cerrar()}catch{}A.down>0&&(A.down=0,A.over=!1,li[Ut].root.visible=!0,hh(!1))}function SM(){let i=mM();i.it=[],i.sp=[];let e=t=>t.userData.off||t.userData.boom||t.userData.hit?1:0;return{w:1,v:Q0,s:i,yaw:st(N.yaw),tw:N.tw?1:0,st:vs.map(t=>[st(t.position.x),st(t.position.y),st(t.position.z),...[t.quaternion.x,t.quaternion.y,t.quaternion.z,t.quaternion.w].map(n=>Math.round(n*1e4)/1e4),e(t)]),it:[...ci.map(t=>[t.id,t.type,st(t.g.position.x),st(t.g.position.y),st(t.g.position.z)]),...Xs.filter(t=>!ex[t.type]).map(t=>[t.id,t.type,st(t.x),st(t.y),st(t.z)])],gn:Xs.filter(t=>ex[t.type]).map(t=>[t.id,t.type,st(t.x),st(t.y),st(t.z)]),ret:[wi.z,wi.broke?1:0],ht:A.ht}}function m3(i){wp(i.s),vs.forEach((e,t)=>{let n=i.st[t];if(!n)return;e.quaternion.set(n[3],n[4],n[5],n[6]),dx(e,n[0],n[1],n[2]),e.userData.off=!!n[7],n[7]&&(e.visible=!1);let s=e.userData.spot;s&&(s.done=!!n[7],s.dp?s.p.set(...s.dp).applyMatrix4(e.matrixWorld):(e.getWorldPosition(s.p),s.p.y+=s.box.max.y+.35));let r=zi.find(o=>o.o===e);r&&(r.box=null)});for(let e of ci.slice())ci.splice(ci.indexOf(e),1),tt.remove(e.g,e.tg.m),No.splice(No.indexOf(e.tg),1);for(let[e,t,n,s,r]of i.it){let o=oi(t,n,r);o.id=e,o.g.position.y=s}Xs.length=0;for(let[e,t,n,s,r]of i.gn)Xs.push({id:e,type:t,x:n,y:s,z:r});if(i.ret[1]){wi.broke=!0;for(let e of sc){let t=Qt.indexOf(e.it);t>=0&&Qt.splice(t,1),e.o.position.y=-60,e.o.updateMatrixWorld(!0)}}me.pos.set(i.s.p[0],i.s.p[1],i.s.p[2]),me.tw=i.tw?0:-1,vM(),N.yaw=i.yaw,Object.assign(A,{hp:100,meds:Math.max(1,A.meds),food:Math.max(1,A.food),gren:Math.max(3,A.gren),inv:A.t+4});for(let e of Zt)e.gone=!0,e.root.visible=!1,e.nt=0;_e.up=_e.cli=_e.was=!0,_e.rx=performance.now(),me.on=!0,me.av=me.av||_x(),Fn()}function g3(i){let e=A.driving?Kn().indexOf(ut):-1,t=e>=0&&!A.pas,n=N.pos,s={T:Math.round(performance.now()),s:[st(n.x),st(n.y),st(n.z),st(N.yaw+(A.driving&&N.lookX||0)),st(N.pitch),Math.round(A.hp),A.down>0?1:0,e,A.pas?1:0,N.tw?Ca.indexOf(N.tw):-1,Ti.indexOf(Ut),_e.sh||0,A.sc?1:0,st(N.sp||0)]};if(t&&(s.c=[st(n.x),st(n.y),st(n.z),Math.round(ut.yaw*1e3)/1e3,st(ut.rz||0),st(ut.rx||0),st(ut.sp),st(ut.fuel),st(ut.hp)]),e>=0&&ut.tu&&(A.pas||!ut.gun)&&(s.t=[st(ut.tu.rotation.y),st(ut.pit.rotation.z),ut.ts||0]),!_e.cli&&i){s.h=[st(A.tod*100)/100,Math.round(A.far||0),A.kills];let r=[];for(let o of Zt){if(o.gone||o.dead>3)continue;let a=o.root.position;if(Math.hypot(a.x-me.pos.x,a.z-me.pos.z)>(o.boss?160:me.sc?205:78))continue;let c=o.act[o.cur];r.push([o.id,xM.indexOf(o.kind),Math.round(a.x*50),Math.round(a.y*50),Math.round(a.z*50),Math.round(o.yaw*50),gM.indexOf(o.cur),Math.round((c?c.timeScale:1)*20),Math.ceil(o.hp),(o.an||0)&255,o.dead?1:0])}s.z=r,(_e.ct-=1)<=0&&(_e.ct=12,s.k=Kn().map((o,a)=>o===ut||o.peer?0:[st(o.g.position.x),st(o.g.position.y),st(o.g.position.z),st(o.yaw),st(o.fuel),st(o.hp)]))}return s}var At={b:[],off:null,j:0,rt:null,ln:0,dv:-1};function x3(i,e,t){let n=performance.now(),s=n-i;(At.off===null||Math.abs(s-At.off)>4e3)&&(At.off=s,At.j=0,At.rt=null,At.b.length=0),At.off=s<At.off?s:At.off+(s-At.off)*.002,At.j=Math.max(At.j*.99,s-At.off),At.dv!==t&&(At.b.length=0,At.dv=t);let r=At.b[At.b.length-1];r&&i<=r.T||(At.b.push({T:i,v:e}),At.b.length>40&&At.b.shift())}var _3=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function y3(){let i=performance.now(),e=Math.min(250,i-(At.ln||i));if(At.ln=i,At.off===null||!At.b.length)return null;let t=i-At.off-ot(At.j+58,85,300);At.rt===null||Math.abs(t-At.rt)>700?At.rt=t:At.rt+=e*(1+ot((t-At.rt)/350,-.12,.12));let n=At.b,s=At.rt;for(;n.length>2&&n[1].T<=s;)n.shift();let r=n[0],o=n[1];if(!o||s<=r.T){let f=r.v.slice(),d=ot((s-r.T)/1e3,0,.22);return f.length>4&&d>0&&(f[0]+=Math.cos(f[3])*f[6]*d,f[2]-=Math.sin(f[3])*f[6]*d),f}let a=(o.T-r.T)/1e3,l=ot((s-r.T)/(o.T-r.T),0,1),c=r.v,u=o.v;if(Math.hypot(c[0]-u[0],c[2]-u[2])>14)return u.slice();let h=c.map((f,d)=>f+(u[d]-f)*l);if(s>o.T){let f=ot((s-o.T)/1e3,0,.22),d=u.slice();return d.length>4&&(d[0]+=Math.cos(d[3])*d[6]*f,d[2]-=Math.sin(d[3])*d[6]*f),d}if(c.length>4){let f=l*l,d=f*l,p=(v,m,x,_)=>(2*d-3*f+1)*v+(d-2*f+l)*m*a+(-2*d+3*f)*x+(d-f)*_*a;h[0]=p(c[0],Math.cos(c[3])*c[6],u[0],Math.cos(u[3])*u[6]),h[2]=p(c[2],-Math.sin(c[3])*c[6],u[2],-Math.sin(u[3])*u[6]),h[3]=_3(c[3],u[3],l)}return h}function v3(){if(!_e.up)return;let i=y3();if(!i)return;let e=me.drv>=0?Kn()[me.drv]:null;if(e&&e.peer&&i.length>4){let t=e.g,n=e.nt?i[6]*Math.min(.05,(performance.now()-(e.nl||0))/1e3):0;e.nl=performance.now(),e.nt=i,t.position.set(i[0],i[1],i[2]),e.yaw=i[3],e.rz=i[4],e.rx=i[5],e.sp=i[6],t.rotation.set(e.rx,e.yaw,e.rz,"YXZ");for(let s of e.w)s.rotateOnAxis(e.ax,-n/e.r);t.visible=!0,t.updateMatrixWorld(!0),me.pos.copy(t.position)}else!e&&i.length<=4&&(me.vp||(me.vp=J())).set(i[0],i[1],i[2])}function M3(i){let e=i.s;if(i.T&&x3(i.T,i.c?i.c.slice(0,7):[e[0],e[1],e[2],e[3]],i.c?e[7]:-1),i.c||me.pos.set(e[0],e[1],e[2]),me.yaw=e[3],me.pit=e[4],me.hp=e[5],me.dn=e[6],me.pas=e[8],me.tw=e[9],me.w=e[10],me.sc=e[12],me.mv=e[13],me.sh!==e[11]&&(e[11]>me.sh&&me.on&&me.drv<0&&O1(),me.sh=e[11]),e[7]!==me.drv||e[7]>=0&&!e[8]!=!!(Kn()[e[7]]||{}).peer){let t=me.drv;if(me.drv=e[7],t>=0&&t!==e[7]&&oh(t,!1),e[7]>=0){let n=Kn()[e[7]];e[8]?n.peer&&oh(e[7],!1):ut===n&&!A.pas?_e.cli&&(A.pas=!0,document.body.classList.add("pas"),n.peer=!0):oh(e[7],!0)}}for(let t of Kn())t.gun=0;if(e[7]>=0&&e[8]&&(Kn()[e[7]].gun=1),me.sp=0,i.c){let t=Kn()[e[7]];t&&t.peer&&(me.sp=i.c[6],t.fuel=t.nf=i.c[7],t.hp=t.nh=i.c[8])}if(i.t&&e[7]>=0){let t=Kn()[e[7]];t.tn=i.t,t.tsN!==i.t[2]&&(i.t[2]>(t.tsN??i.t[2])&&O1(1,!0),t.tsN=i.t[2])}if(i.h&&_e.cli&&(A.tod=i.h[0],A.far=Math.max(A.far||0,i.h[1]),A.kills=i.h[2]),i.z&&_e.cli){let t=performance.now();for(let n of i.z){let s=_M(n[0]);s||(s=hc(xM[n[1]],n[2]/50,n[4]/50),s.id=n[0],tc=null),s.nt=t;let r=n[2]/50,o=n[3]/50,a=n[4]/50,l=s.root.position;if((s.gone||s.nt===0||Math.hypot(l.x-r,l.z-a)>6)&&(l.set(r,o,a),s.yaw=n[5]/50),s.gone=!1,s.nx=r,s.ny=o,s.nz=a,s.nyaw=n[5]/50,n[10]){s.nd=1,s.dead||Io(s,J(Math.sin(s.yaw+Math.PI),.3,Math.cos(s.yaw+Math.PI)));continue}if(s.dead){if(A.t-(s.kt||0)<1.6)continue;s.mx.stopAllAction();for(let c in s.act)s.act[c].paused=!1,s.act[c].reset().stop();s.cur="",s.dead=0,s.pool=0,s.nan=-1}s.nd=0,s.hp=s.nhp=n[8],s.boss&&(s.hp0=Math.max(s.hp0||0,n[8])),s.nts=n[7]/20,s.nan!==n[9]&&(s.nan=n[9],Si(s,gM[n[6]]||"walk",.16,s.nts),n[6]===4&&s.d<30&&Xe(s.kind==="butcher"?"zroar":"zatk",.9*ic(s),1,Lo(s)))}}i.k&&_e.cli&&i.k.forEach((t,n)=>{let s=Kn()[n];if(!t||!s||s===ut||s.peer)return;s.fuel=s.nf=t[4],s.hp=s.nh=t[5];let r=s.g.position;(Math.hypot(r.x-t[0],r.z-t[2])>.25||Math.abs(r.y-t[1])>.15)&&(r.set(t[0],t[1],t[2]),s.yaw=t[3],s.g.rotation.set(0,t[3],0),is(s.it))})}var B1={m:(i,e)=>_n(String(i),+e||3),hit:i=>xx(i),cd:i=>{ut&&Kr(ut,i,!0)},over:()=>{_e.hosting=!1,Ep(),A.down=0,hh(!1)},z(i,e,t,n,s){let r=_M(i);if(!r||r.dead||r.gone)return;r.hp-=e,r.state="chase",r.hunt=A.t+30;let o=J(n||0,.3,s||0);t||r.hp<=0?Io(r,o):r.boss||(r.stun=.42,r.act.hit&&r.kind!=="butcher"&&Si(r,"hit",.06,.8))},tk(i,e){let t=ci.find(n=>n.id===i);_e.gift=!0;try{t?(t.type=e,fx(t,!0)):(It[e]||e in ai||e==="granada")&&Eo(e)}finally{_e.gift=!1}},c(i,e,t){let n=Kn()[i];n&&(n.fuel=n.nf=e,n.hp=n.nh=t,e>0&&(n.dry=0))},rp(){A.installed||gx(!0),Fn()},bx(i){let e=zi.find(t=>t.o.userData.bi===i&&t.o.visible!==!1)||zi.find(t=>t.o.userData.bi===i);e&&ax(e,!0)},gr(i,e){let t=cx();t.scale.setScalar(1.35),tt.add(t),t.position.set(...i),Ql.push({p:J(...i),v:J(...e),m:t,l:6,w:J(6,3,-5),sm:0,gh:1,tw:me.tw>=0?Ca[me.tw]:null})},it(i,e,t,n){let s=oi(i,e,t);s.id=n},sm(i,e,t){let n=vs[i];n&&!n.userData.hit&&!n.userData.off&&wM(n,e,t)},rm(i,e,t,n,s){wi.broke||sM({sp:i,yaw:e,bull:!0,hp:0},J(t,n,s),!0)}};window.NETRX=(i,e)=>{try{if(i==="up"){_e.rx=performance.now(),_e.hosting||ec({hi:1,v:Q0});return}if(i==="down"){if(_e.up){let n=_e.cli;Ep(),_n(n?"Se cort\xF3 la conexi\xF3n. Segu\xEDs jugando solo":"Tu compa\xF1ero se desconect\xF3",4)}Co("Se cort\xF3. Prob\xE1 de nuevo.");return}if(i==="cod"){_e.code=String(e),_n("C\xF3digo para tu compa\xF1ero: "+_e.code,9);return}if(i==="err"){Co(String(e)),A.on&&window.Red.web&&_n(String(e),4);return}let t=JSON.parse(e);if(_e.rx=performance.now(),t.no){Co(t.no);return}if(t.hi&&_e.hosting){if(t.v!==Q0){ec({no:"Los dos celus tienen que tener la misma versi\xF3n del juego."});return}if(!A.on||A.over){ec({no:"La otra partida termin\xF3. Que la cree de nuevo."});return}_e.up&&Ep(),ec(SM()),_e.up=!0,_e.cli=!1,me.on=!0,me.drv=-1,me.sh=0,me.pos.copy(N.pos),me.av=me.av||_x(),_n("\xA1Se uni\xF3 tu compa\xF1ero!",4);return}if(t.w&&!_e.hosting&&!_e.up){Co("\xA1Conectado! Entrando\u2026"),m3(t),nx("\xA1Est\xE1s con tu compa\xF1ero!");return}if(!_e.up)return;if(t.e)for(let[n,...s]of t.e)Object.hasOwn(B1,n)&&B1[n](...s);t.s&&_e.up&&M3(t)}catch(t){console.error(t)}};function b3(i){if(!_e.up){_e.hosting?B0(_e.code?"C\xF3digo "+_e.code:"Esperando al otro celu\u2026",null):_e.ph&&B0("",null);return}let e=performance.now()-_e.rx;if(e>45e3){try{window.Red.soltar()}catch{}NETRX("down");return}if(_e.cli){for(let n of Zt)if(n.nhp!=null)if(n.dead&&!n.nd){n.nd=1,n.kt=A.t;let s=n.root.position.x-N.pos.x,r=n.root.position.z-N.pos.z,o=Math.hypot(s,r)||1;_e.ev("z",n.id,Math.max(0,st(n.nhp-n.hp)),1,st(s/o),st(r/o))}else!n.dead&&n.hp<n.nhp-.01&&(_e.ev("z",n.id,st(n.nhp-n.hp),0),n.nhp=n.hp)}Kn().forEach((n,s)=>{n.peer||n===ut&&!A.pas||(n.nh==null?(n.nh=n.hp,n.nf=n.fuel):(Math.abs(n.hp-n.nh)>.05||Math.abs(n.fuel-n.nf)>.05)&&(n.nh=n.hp,n.nf=n.fuel,_e.ev("c",s,st(n.fuel),st(n.hp)))),n.tu&&n.tn&&me.drv===s&&!(n===ut&&A.pas)&&(n.peer?!A.pas:n.gun)&&(n.tu.rotation.y=Zr(n.tu.rotation.y,n.tn[0],i*12),n.pit.rotation.z=vt(n.pit.rotation.z,n.tn[1],Math.min(1,i*12)))}),MM(i),ut&&ut.tu&&!A.pas&&document.body.classList.toggle("armed",!ut.gun);{let n=N.pos.z-me.pos.z;if(!A.pas&&!me.pas&&Math.abs(n)>255){let s=me.pos.z+Math.sign(n)*255;A.driving&&(ut.g.position.z=s,ut.sp*=Math.exp(-i*3)),N.pos.z=s,A.t>(_e.lm||0)&&(_e.lm=A.t+5,_n("Esper\xE1 a tu compa\xF1ero, qued\xF3 muy atr\xE1s",3))}}let t=Math.round(me.pos.distanceTo(N.pos));if(B0(e>4e3?"En pausa":me.dn?"Ca\xEDdo":t+" m",me.hp),_e.t-=i,_e.t<=0||_e.q.length){let n={};_e.q.length&&(n.e=_e.q.splice(0)),_e.t<=0&&(_e.t=.045,_e.sl=!_e.sl,Object.assign(n,g3(_e.sl))),ec(n)}}function B0(i,e){let t=i+"|"+e;_e.ph!==t&&(_e.ph=i?t:"",xe("peer").hidden=!i,xe("pt").textContent=i,xe("pb").hidden=e==null,e!=null&&(xe("pf").style.width=ot(e,0,100)+"%",xe("pf").style.background=e<35?"#d8392b":"#7fd0ff"))}function S3(i){let e=0;yp++,He.getWorldDirection(xp),_p=Math.cos(Math.min(1.4,He.fov*.0175*1.35));let t=performance.now();for(let n of Zt)n.d=n.dm=Ra(n);yp%20===0&&Zt.sort((n,s)=>n.d-s.d);for(let n of Zt){let s=n.root.position,r=n.d;!n.dead&&t-(n.nt||0)>1500&&(n.gone=!0);let o=n.boss?150:A.sc?210:Bt.far,a=r<o&&!n.gone;if(a&&A.sc&&r>30&&(zt.copy(s).setY(s.y+1).sub(He.position).normalize(),a=zt.dot(xp)>_p),n.root.visible=a,n.gone)continue;let l=e++<Bt.act;if(n.dead){if(n.dead+=i,a&&n.dead<4&&n.mx.update(i),n.dead>1.6&&!n.pool){n.pool=1;let f=n.b.hip.getWorldPosition(J());Y1(f.x,f.z)}n.dead>40&&r>25&&(n.gone=!0);continue}let c=Math.min(1,i*9);if(s.x=vt(s.x,n.nx,c),s.z=vt(s.z,n.nz,c),s.y=vt(s.y,n.ny,c),n.yaw=Zr(n.yaw,n.nyaw,i*9),n.root.rotation.y=n.yaw,n.gr-=i,n.gr<0&&r<32&&(n.gr=K(3,10),Xe(n.kind==="butcher"?"zroar":"zchase",.85*ic(n)**1.5,n.kind==="butcher"?.85:n.kind==="woman"?1.1:K(.92,1.04),Lo(n),r)),!a)continue;(n.cur==="attack"||n.cur==="hit")&&!n.act[n.cur].isRunning()&&Si(n,n.walk,.2);let u=(r>45?3:r>25?2:1)*(Bt.direct&&r>14?2:1)*(l?1:2);n.sk=(n.sk|0)+1,n.acc=(n.acc||0)+i,n.sk%u===0&&(n.mx.update(n.acc),n.acc=0);let h=r<(Bt.shadow>2048?42:Bt.shadow>1024?16:11);h!==n.sh&&(n.sh=h,n.g.traverse(f=>{f.isMesh&&(f.castShadow=h)}))}}function wM(i,e,t){let n=i.userData;n.hit={x:i.position.x};let s=Qt.indexOf(n.it);s>=0&&Qt.splice(s,1),i.matrixAutoUpdate=!0,Xi.push({o:i,v:J(e+K(-2,2),K(2.5,5),t+K(-2,2)),w:J(K(-4,4),0,K(-4,4)),go:1}),Et.wreck(),Ws(i.position.clone().setY(i.position.y+.5),.7,1.1,10128500,.5,.5)}var nx=()=>{},Co=i=>{xe("ds").textContent=i};function w3(i){if(!window.Red)return;try{window.Red.cerrar()}catch{}let e=xe("duo");e.hidden=!1;let t=s=>{xe("dpan").hidden=!s,xe("btns").hidden=s,xe("how").hidden=s},n=!!window.Red.web;xe("dcod").hidden=!n,nx=s=>{t(!1),i(s)},e.onclick=()=>{t(!0),Co(n?"Uno crea la partida y le pasa el c\xF3digo al otro. El otro lo escribe ac\xE1 y toca Unirme.":"Los dos celus tienen que estar en el mismo wifi, o uno comparti\xE9ndole internet al otro.")},xe("dback").onclick=()=>{_e.hosting=!1;try{window.Red.cerrar()}catch{}t(!1)},xe("dhost").onclick=()=>{_e.hosting=!0;let s=J0();s&&wp(s),window.Red.crear(),nx(n?"Abriendo la partida\u2026":"Partida abierta. En el otro celu: Jugar de a dos, Unirme")},xe("djoin").onclick=()=>{if(_e.hosting=!1,n){let s=xe("dcod").value.replace(/\D/g,"");if(s.length!==5){Co("Escrib\xED los 5 n\xFAmeros del c\xF3digo que le aparece a tu compa\xF1ero."),xe("dcod").focus();return}xe("dcod").blur(),ap(),Co("Conectando\u2026"),window.Red.unir(s);return}ap(),Co("Buscando la partida\u2026 Primero ten\xE9s que tocar Crear partida en el otro celu."),window.Red.unir()}}var ix=i=>{de.run=i,xe("stick").classList.toggle("run",i)};function T3(){let i=xe("touch"),e={};i.addEventListener("pointerdown",r=>{let o=R0(r);i.setPointerCapture?.(r.pointerId),!A.driving&&o.x<So*.42&&!Object.values(e).some(a=>a.k==="m")?(e[r.pointerId]={k:"m",x:o.x,y:o.y},xe("stick").style.left=o.x+"px",xe("stick").style.top=o.y+"px",xe("stick").classList.add("on")):(e[r.pointerId]={k:"l",x:o.x,y:o.y},A.looking=!0)});let t=(r,o)=>{let a=R0(o);if(r.k==="m"){if(A.driving)return;let l=(a.x-r.x)/52,c=(a.y-r.y)/52,u=Math.hypot(l,c),h=-c;u>1&&(l/=u,c/=u),de.x=Math.abs(l)<.12?0:l,de.y=-c;let f=!A.driving&&-c>.6&&h>(de.run?1:1.2);f!==de.run&&ix(f);let d=de.run?66:42;xe("knob").style.transform=`translate(${l*d}px,${c*d}px)`}else if(r.k==="l"){let l=a.x-r.x,c=a.y-r.y;r.x=a.x,r.y=a.y,rc()?$0(l*.0062,c*.005):A.driving?N.lookX=ot((N.lookX||0)-l*.006,-2.6,2.6):K0(l*.0052,c*.0045)}};addEventListener("pointermove",r=>{let o=e[r.pointerId];o?t(o,r):document.pointerLockElement&&(rc()?$0(r.movementX*.0024,r.movementY*.0024):A.driving?N.lookX=ot((N.lookX||0)-r.movementX*.003,-2.6,2.6):K0(r.movementX*.0022,r.movementY*.0022))});let n=r=>{let o=e[r.pointerId];o&&(delete e[r.pointerId],o.k==="m"?(de.x=de.y=0,ix(!1),xe("stick").classList.remove("on"),xe("knob").style.transform=""):A.looking=!1)};addEventListener("pointerup",n),addEventListener("pointercancel",n);let s=(r,o,a)=>{let l=xe(r),c;l.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),l.setPointerCapture?.(h.pointerId),l.classList.add("dn"),c=R0(h),o(),e[h.pointerId]=r==="fire"||r==="gren"?{k:"l",x:c.x,y:c.y}:{k:"b"}});let u=()=>{l.classList.remove("dn"),a&&a()};l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u)};if(s("fire",()=>{de.fire=!0,de.tap=.6},()=>de.fire=!1),s("use",()=>{de.use=!0,de.utap=!0},()=>de.use=!1),s("ads",()=>{de.ads=!de.ads,xe("ads").classList.toggle("sel",de.ads)}),s("rel",Y0),s("jump",()=>{de.jump=!0}),s("swap",()=>{xe("strip").classList.contains("on")||Ti.filter(r=>It[r].have).length<3?Ta():Cp()}),s("gas",()=>de.gas=1,()=>de.gas=0),s("brk",()=>de.brk=1,()=>de.brk=0),s("cam",()=>{A.chase=!A.chase}),s("exit",()=>{A.driving&&Ip()}),s("heal",M1),s("gren",()=>th(!0),()=>th(!1)),s("izq",()=>de.izq=!0,()=>de.izq=!1),s("der",()=>de.der=!0,()=>de.der=!1),s("use2",()=>{de.use2=!0,de.utap2=!0},()=>de.use2=!1),s("zin",()=>de.zi=!0,()=>de.zi=!1),s("zout",()=>de.zo=!0,()=>de.zo=!1),s("lin",()=>{A.lampOff=!A.lampOff,xe("lin").classList.toggle("sel",!A.lampOff),Et.click()}),addEventListener("keydown",r=>{r.repeat||(de.keys[r.code]=!0,A.on&&(r.code==="Space"&&(de.jump=!0),r.code==="KeyR"&&Y0(),r.code==="KeyQ"&&Ta(),r.code==="KeyH"&&M1(),r.code==="KeyG"&&th(!0),r.code==="KeyL"&&(A.lampOff=!A.lampOff),r.code==="KeyC"&&A.driving&&(A.chase=!A.chase),/^Digit[1-9]$/.test(r.code)&&Ta(Ti[+r.code[5]-1]),["Space","ArrowUp","ArrowDown"].includes(r.code)&&r.preventDefault()))}),addEventListener("keyup",r=>(r.code==="KeyG"&&th(!1),de.keys[r.code]=!1)),!uc){document.body.classList.add("pc");let r=xe("stage");r.addEventListener("mousedown",o=>{if(A.on){if(!document.pointerLockElement)try{r.requestPointerLock()?.catch?.(()=>{})}catch{}o.button===0&&(de.fire=!0,de.tap=.4),o.button===2&&(de.ads=!0)}}),addEventListener("mouseup",o=>{o.button===0&&(de.fire=!1),o.button===2&&(de.ads=!1)}),addEventListener("wheel",o=>{A.on&&(A.sc?N.zm=ot(N.zm-o.deltaY*.0012,0,1):Ta())},{passive:!0})}addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("blur",()=>{de.keys={},de.fire=de.use=!1,de.gas=de.brk=0})}var sx=["La ballesta no hace ruido: los zombies no se enteran.","Un tiro a la cabeza vale por tres al cuerpo.","Revis\xE1 los autos abandonados: a veces hay armas adentro.","Los tambores rojos de las estaciones todav\xEDa tienen nafta.","Si te qued\xE1s sin balas, el arma sirve para pegar.","El ruido de los disparos los atrae.","Manten\xE9 apretada la granada para ver d\xF3nde cae y solt\xE1: explota apenas toca el piso.","Tirales a los tambores rojos cuando los zombies pasen cerca.","Los zombies no saben subir escaleras: busc\xE1 las torres de vigilancia.","De noche te ven de m\xE1s lejos. Prend\xE9 la linterna y busc\xE1 altura.","Si el motor larga humo, fren\xE1 y arreglalo antes de que se rompa."],E3=Math.random()*sx.length|0,TM=()=>{xe("tip").textContent=sx[E3++%sx.length]};TM();var A3=setInterval(TM,3800);(async()=>{try{nR(),tR(),lh(),addEventListener("resize",lh),await sR();let e=wR();await v0(tt,Bt.lite),await S0(tt,Ht,Bt),Ht.oxido=await ii("oxido.webp"),Ht.tower={scene:await b0()},aR(),lR(),rR(),TR(e);for(let[t,n]of[[-24,-4.6],[-150,5],[-262,-5.2],[-372,4.8],[-505,-5]])oi("granada",yt(t)+n,t);for(let[t,n,s]of[[2,130,-5],[3,120,5],[4,86,5.6],[5,120,-5]])oi("granada",yt(Zn(t,n))+s,Zn(t,n));FR(),ip(A.seed=Math.random()*1e9|0),bp(),np(),pR(),T3(),N.pos.y=wt(N.pos.x,N.pos.z),N.yaw=_s(4),rh(.016),A.t=0,Aa=0,nc(.016),Fn(),xe("load").textContent="Encendiendo el amanecer\u2026",await new Promise(t=>setTimeout(t,30)),await i3(),clearInterval(A3),xe("menu").classList.add("ready"),xe("play").disabled=!1}catch(e){console.error(e),xe("load").textContent="No se pudo cargar: "+e.message}document.querySelectorAll("#q button").forEach(e=>{e.classList.toggle("sel",e.dataset.q===gr),e.onclick=()=>{if(e.dataset.q!==gr){try{localStorage.setItem("rm_q2",e.dataset.q)}catch{}location.reload()}}});{let e=J0();e&&(xe("cont").hidden=!1,xe("cont").textContent="Continuar \xB7 "+(e.far/1e3).toFixed(1).replace(".",",")+" km",xe("play").textContent="Partida nueva",xe("play").classList.add("sec"),xe("cont").onclick=()=>{wp(e),i("Segu\xEDs donde quedaste")})}function i(e){if(ap(),xe("menu").hidden=!0,document.body.classList.add("on"),A.on=!0,j0=performance.now(),uc)document.documentElement.requestFullscreen?.().catch(()=>{});else try{xe("stage").requestPointerLock()?.catch?.(()=>{})}catch{}_n(e,5)}w3(i),xe("play").onclick=()=>{try{localStorage.removeItem(Lp)}catch{}i("Revis\xE1 las casas y la estaci\xF3n. Busc\xE1 las piezas de la camioneta.")},xe("again").onclick=()=>location.reload(),requestAnimationFrame(pM),window.__g={PB:At,aimLook:$0,gunner:rc,avatar:_x,avStep:MM,NET:_e,RM:me,LOC:yM,items_:ci,knock:wM,peerCar:oh,ride:bM,hurtMe:xx,snapNet:SM,G:A,P:N,W:op,zombies:Zt,items:ci,van:it,input:de,WEAPONS:It,guns:li,camera:He,scene:tt,sun:$n,renderer:cn,swap:Ta,take:fx,fire:pp,repair:gx,spawn:hc,give:Eo,cars:_r,spots_:Po,barrels:zi,explode:ax,houses:uh,onTower:iM,siege:aM,holdG:th,live:Ql,blast:lx,aimG:ux,recycleWorld:bp,statics:vs,towers:Ca,climb:Z0,horde:cM,events:lM,turret:hM,get fury(){return ks},showBoss:uM,get boss(){return dn},save:Np,saved:J0,restore:wp,hurtCar:Kr,action:fM,insts:Qt,ret:wi,gone:Xs,enter:mx,leave:Ip,AMMO:Hs,strip:Cp,get car(){return ut},A:Ht,Z:mr,step(e=1,t=1/30){for(let n=0;n<e;n++)rh(t);Aa=0,nc(t),oc()},info:()=>cn.info.render,render:oc,frame:rh,world:nc,look:K0}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
