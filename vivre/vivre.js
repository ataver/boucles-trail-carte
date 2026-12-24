(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ll=0,qa=1,hl=2;var Xa=1,ao=2,On=3,ei=0,en=1,En=2,ai=0,Pi=1,Oi=2,Ya=3,Za=4,ul=5,xi=100,fl=101,dl=102,pl=103,ml=104,gl=200,vl=201,xl=202,_l=203,Fr=204,zr=205,yl=206,Ml=207,bl=208,Sl=209,wl=210,El=211,Tl=212,Al=213,Rl=214,co=0,lo=1,ho=2,Ii=3,uo=4,fo=5,po=6,mo=7,$a=0,Cl=1,Pl=2,ci=0,Il=1,Ll=2,Dl=3,Ul=4,Nl=5,Fl=6,zl=7,Na="attached",Bl="detached",Ja=300,ki=301,Hi=302,go=303,vo=304,tr=306,ni=1e3,vi=1001,Br=1002,cn=1003,Ol=1004;var er=1005;var Oe=1006,xo=1007;var ln=1008;var Tn=1009,ja=1010,Ka=1011,_s=1012,_o=1013,kn=1014,_n=1015,Hn=1016,yo=1017,Mo=1018,ys=1020,Qa=35902,tc=35899,ec=1021,nc=1022,nn=1023,us=1026,Ms=1027,Vn=1028,bo=1029,nr=1030,So=1031;var wo=1033,ir=33776,sr=33777,rr=33778,or=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Lo=37808,Do=37809,Uo=37810,No=37811,Fo=37812,zo=37813,Bo=37814,Oo=37815,ko=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,qo=37821,Xo=36492,Yo=36494,Zo=36495,$o=36283,Jo=36284,jo=36285,Ko=36286;var Fs=2300,Or=2301,Nr=2302,Fa=2400,za=2401,Ba=2402;var kl=3200,Hl=3201;var Vl=0,Gl=1,hn="",Ze="srgb",ii="srgb-linear",zs="linear",Ue="srgb";var Ci=7680;var Oa=519,Wl=512,ql=513,Xl=514,ic=515,Yl=516,Zl=517,$l=518,Jl=519,ka=35044;var sc="300 es",Dn=2e3,Bs=2001;var si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,kr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Mu(i,t){return(i%t+t)%t}function ha(i,t,e){return(1-e)*i+e*t}function Cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ce=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],T=r[o+2],A=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=T,t[e+3]=A;return}if(d!==A||l!==f||c!==m||h!==T){let _=1-a,u=l*f+c*m+h*T+d*A,S=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let L=Math.sqrt(b),P=Math.atan2(L,u*S);_=Math.sin(_*P)/L,a=Math.sin(a*P)/L}let y=a*S;if(l=l*_+f*y,c=c*_+m*y,h=h*_+T*y,d=d*_+A*y,_===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],T=r[o+3];return t[e]=a*T+h*d+l*m-c*f,t[e+1]=l*T+h*f+c*d-a*m,t[e+2]=c*T+h*m+a*f-l*d,t[e+3]=h*T-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),T=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*T,this._y=c*m*d-f*h*T,this._z=c*h*T+f*m*d,this._w=c*h*d-f*m*T;break;case"YXZ":this._x=f*h*d+c*m*T,this._y=c*m*d-f*h*T,this._z=c*h*T-f*m*d,this._w=c*h*d+f*m*T;break;case"ZXY":this._x=f*h*d-c*m*T,this._y=c*m*d+f*h*T,this._z=c*h*T+f*m*d,this._w=c*h*d-f*m*T;break;case"ZYX":this._x=f*h*d-c*m*T,this._y=c*m*d+f*h*T,this._z=c*h*T-f*m*d,this._w=c*h*d+f*m*T;break;case"YZX":this._x=f*h*d+c*m*T,this._y=c*m*d+f*h*T,this._z=c*h*T-f*m*d,this._w=c*h*d-f*m*T;break;case"XZY":this._x=f*h*d-c*m*T,this._y=c*m*d-f*h*T,this._z=c*h*T+f*m*d,this._w=c*h*d+f*m*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ft=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new ft,Uc=new Un,ue=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],T=n[8],A=s[0],_=s[3],u=s[6],S=s[1],b=s[4],y=s[7],L=s[2],P=s[5],D=s[8];return r[0]=o*A+a*S+l*L,r[3]=o*_+a*b+l*P,r[6]=o*u+a*y+l*D,r[1]=c*A+h*S+d*L,r[4]=c*_+h*b+d*P,r[7]=c*u+h*y+d*D,r[2]=f*A+m*S+T*L,r[5]=f*_+m*b+T*P,r[8]=f*u+m*y+T*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,T=e*d+n*f+s*m;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=d*A,t[1]=(s*c-h*n)*A,t[2]=(a*n-s*o)*A,t[3]=f*A,t[4]=(h*e-s*l)*A,t[5]=(s*r-a*e)*A,t[6]=m*A,t[7]=(n*l-c*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new ue;function rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jl(){let i=Os("canvas");return i.style.display="block",i}var Nc={};function fs(i){i in Nc||(Nc[i]=!0,console.warn(i))}function Kl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fc=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bu(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:t,whitePoint:n,transfer:zs,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ce=bu();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=Os("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Su=0,ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wu=0,pa=new ft,Qe=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Oe,o=ln,a=nn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=bs(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ja)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ja;Qe.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],T=l[9],A=l[2],_=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-A)<.01&&Math.abs(T-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+A)<.1&&Math.abs(T+_)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(m+1)/2,L=(u+1)/2,P=(h+f)/4,D=(d+A)/4,p=(T+_)/4;return b>y&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=P/n,r=D/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=p/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=D/r,s=p/r),this.set(n,s,r,e),this}let S=Math.sqrt((_-T)*(_-T)+(d-A)*(d-A)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(_-T)/S,this.y=(d-A)/S,this.z=(f-h)/S,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Li=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new ft(1/0,1/0,1/0),e=new ft(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),pr.subVectors(this.max,Ps),Ki.subVectors(t.a,Ps),Qi.subVectors(t.b,Ps),ts.subVectors(t.c,Ps),hi.subVectors(Qi,Ki),ui.subVectors(ts,Qi),Ei.subVectors(Ki,ts);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ei.z,Ei.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ei.z,0,-Ei.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ei.y,Ei.x,0];return!ma(e,Ki,Qi,ts,pr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,Ki,Qi,ts,pr))?!1:(mr.crossVectors(hi,ui),e=[mr.x,mr.y,mr.z],ma(e,Ki,Qi,ts,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new ft,new ft,new ft,new ft,new ft,new ft,new ft,new ft],Pn=new ft,dr=new Nn,Ki=new ft,Qi=new ft,ts=new ft,hi=new ft,ui=new ft,Ei=new ft,Ps=new ft,pr=new ft,mr=new ft,Ti=new ft;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Eu=new Nn,Is=new ft,ga=new ft,tn=class{constructor(t=new ft,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Eu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(ga)),this.expandByPoint(Is.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$n=new ft,va=new ft,gr=new ft,fi=new ft,xa=new ft,vr=new ft,_a=new ft,ps=class{constructor(t=new ft,e=new ft(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=fi.dot(this.direction),l=-fi.dot(gr),c=fi.lengthSq(),h=Math.abs(1-o*o),d,f,m,T;if(h>0)if(d=o*l-a,f=o*a-l,T=r*h,d>=0)if(f>=-T)if(f<=T){let A=1/h;d*=A,f*=A,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-T?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=T?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(va).addScaledVector(gr,f),m}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),vr.subVectors(n,t),_a.crossVectors(xa,vr);let o=this.direction.dot(_a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);let l=a*this.direction.dot(vr.crossVectors(fi,vr));if(l<0)return null;let c=a*this.direction.dot(xa.cross(fi));if(c<0||l+c>o)return null;let h=-a*fi.dot(_a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,m,T,A,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,m,T,A,_)}set(t,e,n,s,r,o,a,l,c,h,d,f,m,T,A,_){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=T,u[11]=A,u[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,T=a*h,A=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+T*c,e[5]=f-A*c,e[9]=-a*l,e[2]=A-f*c,e[6]=T+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*d,T=c*h,A=c*d;e[0]=f+A*a,e[4]=T*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-T,e[6]=A+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*d,T=c*h,A=c*d;e[0]=f-A*a,e[4]=-o*d,e[8]=T+m*a,e[1]=m+T*a,e[5]=o*h,e[9]=A-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*d,T=a*h,A=a*d;e[0]=l*h,e[4]=T*c-m,e[8]=f*c+A,e[1]=l*d,e[5]=A*c+f,e[9]=m*c-T,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,T=a*l,A=a*c;e[0]=l*h,e[4]=A-f*d,e[8]=T*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+T,e[10]=f-A*d}else if(t.order==="XZY"){let f=o*l,m=o*c,T=a*l,A=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+A,e[5]=o*h,e[9]=m*d-T,e[2]=T*d-m,e[6]=a*h,e[10]=A*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tu,t,Au)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),di.crossVectors(n,bn),di.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),di.crossVectors(n,bn)),di.normalize(),xr.crossVectors(bn,di),s[0]=di.x,s[4]=xr.x,s[8]=bn.x,s[1]=di.y,s[5]=xr.y,s[9]=bn.y,s[2]=di.z,s[6]=xr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],T=n[2],A=n[6],_=n[10],u=n[14],S=n[3],b=n[7],y=n[11],L=n[15],P=s[0],D=s[4],p=s[8],g=s[12],x=s[1],v=s[5],E=s[9],z=s[13],w=s[2],N=s[6],I=s[10],k=s[14],G=s[3],H=s[7],Z=s[11],K=s[15];return r[0]=o*P+a*x+l*w+c*G,r[4]=o*D+a*v+l*N+c*H,r[8]=o*p+a*E+l*I+c*Z,r[12]=o*g+a*z+l*k+c*K,r[1]=h*P+d*x+f*w+m*G,r[5]=h*D+d*v+f*N+m*H,r[9]=h*p+d*E+f*I+m*Z,r[13]=h*g+d*z+f*k+m*K,r[2]=T*P+A*x+_*w+u*G,r[6]=T*D+A*v+_*N+u*H,r[10]=T*p+A*E+_*I+u*Z,r[14]=T*g+A*z+_*k+u*K,r[3]=S*P+b*x+y*w+L*G,r[7]=S*D+b*v+y*N+L*H,r[11]=S*p+b*E+y*I+L*Z,r[15]=S*g+b*z+y*k+L*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],T=t[3],A=t[7],_=t[11],u=t[15];return T*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+A*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+_*(+e*c*d-e*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],T=t[12],A=t[13],_=t[14],u=t[15],S=d*_*c-A*f*c+A*l*m-a*_*m-d*l*u+a*f*u,b=T*f*c-h*_*c-T*l*m+o*_*m+h*l*u-o*f*u,y=h*A*c-T*d*c+T*a*m-o*A*m-h*a*u+o*d*u,L=T*d*l-h*A*l-T*a*f+o*A*f+h*a*_-o*d*_,P=e*S+n*b+s*y+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=S*D,t[1]=(A*f*r-d*_*r-A*s*m+n*_*m+d*s*u-n*f*u)*D,t[2]=(a*_*r-A*l*r+A*s*c-n*_*c-a*s*u+n*l*u)*D,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*D,t[4]=b*D,t[5]=(h*_*r-T*f*r+T*s*m-e*_*m-h*s*u+e*f*u)*D,t[6]=(T*l*r-o*_*r-T*s*c+e*_*c+o*s*u-e*l*u)*D,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*D,t[8]=y*D,t[9]=(T*d*r-h*A*r-T*n*m+e*A*m+h*n*u-e*d*u)*D,t[10]=(o*A*r-T*a*r+T*n*c-e*A*c-o*n*u+e*a*u)*D,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*m-e*a*m)*D,t[12]=L*D,t[13]=(h*A*s-T*d*s+T*n*f-e*A*f-h*n*_+e*d*_)*D,t[14]=(T*a*s-o*A*s-T*n*l+e*A*l+o*n*_-e*a*_)*D,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,T=r*d,A=o*h,_=o*d,u=a*d,S=l*c,b=l*h,y=l*d,L=n.x,P=n.y,D=n.z;return s[0]=(1-(A+u))*L,s[1]=(m+y)*L,s[2]=(T-b)*L,s[3]=0,s[4]=(m-y)*P,s[5]=(1-(f+u))*P,s[6]=(_+S)*P,s[7]=0,s[8]=(T+b)*D,s[9]=(_-S)*D,s[10]=(1-(f+A))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/o,d=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),T,A;if(l)T=r/(o-r),A=o*r/(o-r);else if(a===Dn)T=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Bs)T=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=T,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),T,A;if(l)T=1/(o-r),A=o/(o-r);else if(a===Dn)T=-2/(o-r),A=-(o+r)/(o-r);else if(a===Bs)T=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=T,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new ft,In=new xe,Tu=new ft(0,0,0),Au=new ft(1,1,1),di=new ft,xr=new ft,bn=new ft,Bc=new xe,Oc=new Un,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ru=0,kc=new ft,ns=new Un,Jn=new xe,_r=new ft,Ls=new ft,Cu=new ft,Pu=new Un,Hc=new ft(1,0,0),Vc=new ft(0,1,0),Gc=new ft(0,0,1),Wc={type:"added"},Iu={type:"removed"},is={type:"childadded",child:null},ya={type:"childremoved",child:null},We=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ft,e=new Bn,n=new Un,s=new ft(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ue}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ls,_r,this.up):Jn.lookAt(_r,Ls,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Jn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),T=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),T.length>0&&(n.nodes=T)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new ft(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new ft,jn=new ft,Ma=new ft,Kn=new ft,ss=new ft,rs=new ft,qc=new ft,ba=new ft,Sa=new ft,wa=new ft,Ea=new _e,Ta=new _e,Aa=new _e,gi=class i{constructor(t=new ft,e=new ft,n=new ft){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),jn.subVectors(n,e),Ma.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(jn),l=Ln.dot(Ma),c=jn.dot(jn),h=jn.dot(Ma),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,T=(o*h-a*l)*f;return r.set(1-m-T,T,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ea,r.x),o.addScaledVector(Ta,r.y),o.addScaledVector(Aa,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),jn.subVectors(t,e),Ln.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),ba.subVectors(t,n);let l=ss.dot(ba),c=rs.dot(ba);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,s);let h=ss.dot(Sa),d=rs.dot(Sa);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ss,o);wa.subVectors(t,r);let m=ss.dot(wa),T=rs.dot(wa);if(T>=0&&m<=T)return e.copy(r);let A=m*c-l*T;if(A<=0&&c>=0&&T<=0)return a=c/(c-T),e.copy(n).addScaledVector(rs,a);let _=h*T-m*d;if(_<=0&&d-h>=0&&m-T>=0)return qc.subVectors(r,s),a=(d-h)/(d-h+(m-T)),e.copy(s).addScaledVector(qc,a);let u=1/(_+A+f);return o=A*u,a=f*u,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Mu(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ra(o,r,t+1/3),this.g=Ra(o,r,t),this.b=Ra(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ce.workingToColorSpace(on.copy(this),t),Math.round(we(on.r*255,0,255))*65536+Math.round(we(on.g*255,0,255))*256+Math.round(we(on.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ze){Ce.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(yr);let n=ha(pi.h,yr.h,e),s=ha(pi.s,yr.s,e),r=ha(pi.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new oe;oe.NAMES=Ql;var Lu=0,_i=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Pi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fr,this.blendDst=zr,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fr&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qn=Du();function Du(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Uu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=we(i,-65504,65504),Qn.floatView[0]=i;let t=Qn.uint32View[0],e=t>>23&511;return Qn.baseTable[e]+((t&8388607)>>Qn.shiftTable[e])}function Nu(i){let t=i>>10;return Qn.uint32View[0]=Qn.mantissaTable[Qn.offsetTable[t]+(i&1023)]+Qn.exponentTable[t],Qn.floatView[0]}var Hs=class{static toHalfFloat(t){return Uu(t)}static fromHalfFloat(t){return Nu(t)}},Ye=new ft,Mr=new ce,Fu=0,jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ka&&(t.usage=this.usage),t}};var Vs=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},zu=0,An=new xe,Ca=new We,os=new ft,Sn=new Nn,Ds=new Nn,je=new ft,fe=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rc(t)?Gs:Vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ft(-1/0,-1/0,-1/0),new ft(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ft,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Sn.min,Ds.min),Sn.expandByPoint(je),je.addVectors(Sn.max,Ds.max),Sn.expandByPoint(je)):(Sn.expandByPoint(Ds.min),Sn.expandByPoint(Ds.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(t,c),je.add(os)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let p=0;p<n.count;p++)a[p]=new ft,l[p]=new ft;let c=new ft,h=new ft,d=new ft,f=new ce,m=new ce,T=new ce,A=new ft,_=new ft;function u(p,g,x){c.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,p),m.fromBufferAttribute(r,g),T.fromBufferAttribute(r,x),h.sub(c),d.sub(c),m.sub(f),T.sub(f);let v=1/(m.x*T.y-T.x*m.y);isFinite(v)&&(A.copy(h).multiplyScalar(T.y).addScaledVector(d,-m.y).multiplyScalar(v),_.copy(d).multiplyScalar(m.x).addScaledVector(h,-T.x).multiplyScalar(v),a[p].add(A),a[g].add(A),a[x].add(A),l[p].add(_),l[g].add(_),l[x].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let p=0,g=S.length;p<g;++p){let x=S[p],v=x.start,E=x.count;for(let z=v,w=v+E;z<w;z+=3)u(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new ft,y=new ft,L=new ft,P=new ft;function D(p){L.fromBufferAttribute(s,p),P.copy(L);let g=a[p];b.copy(g),b.sub(L.multiplyScalar(L.dot(g))).normalize(),y.crossVectors(P,g);let v=y.dot(l[p])<0?-1:1;o.setXYZW(p,b.x,b.y,b.z,v)}for(let p=0,g=S.length;p<g;++p){let x=S[p],v=x.start,E=x.count;for(let z=v,w=v+E;z<w;z+=3)D(t.getX(z+0)),D(t.getX(z+1)),D(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new ft,r=new ft,o=new ft,a=new ft,l=new ft,c=new ft,h=new ft,d=new ft;if(t)for(let f=0,m=t.count;f<m;f+=3){let T=t.getX(f+0),A=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,T),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,_),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,T=0;for(let A=0,_=l.length;A<_;A++){a.isInterleavedBufferAttribute?m=l[A]*a.data.stride+a.offset:m=l[A]*h;for(let u=0;u<h;u++)f[T++]=c[m++]}return new jt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new xe,Ai=new ps,br=new tn,Yc=new ft,Sr=new ft,wr=new ft,Er=new ft,Pa=new ft,Tr=new ft,Zc=new ft,Ar=new ft,pe=class extends We{constructor(t=new fe,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Pa.fromBufferAttribute(d,t),o?Tr.addScaledVector(Pa,h):Tr.addScaledVector(Pa.sub(e),h))}e.add(Tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(br.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(br,Yc)===null||Ai.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let T=0,A=f.length;T<A;T++){let _=f[T],u=o[_.materialIndex],S=Math.max(_.start,m.start),b=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let y=S,L=b;y<L;y+=3){let P=a.getX(y),D=a.getX(y+1),p=a.getX(y+2);s=Rr(this,u,t,n,c,h,d,P,D,p),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let T=Math.max(0,m.start),A=Math.min(a.count,m.start+m.count);for(let _=T,u=A;_<u;_+=3){let S=a.getX(_),b=a.getX(_+1),y=a.getX(_+2);s=Rr(this,o,t,n,c,h,d,S,b,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let T=0,A=f.length;T<A;T++){let _=f[T],u=o[_.materialIndex],S=Math.max(_.start,m.start),b=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let y=S,L=b;y<L;y+=3){let P=y,D=y+1,p=y+2;s=Rr(this,u,t,n,c,h,d,P,D,p),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let T=Math.max(0,m.start),A=Math.min(l.count,m.start+m.count);for(let _=T,u=A;_<u;_+=3){let S=_,b=_+1,y=_+2;s=Rr(this,o,t,n,c,h,d,S,b,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Bu(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ei,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Sr),i.getVertexPosition(l,wr),i.getVertexPosition(c,Er);let h=Bu(i,t,e,n,Sr,wr,Er,Zc);if(h){let d=new ft;gi.getBarycoord(Zc,Sr,wr,Er,d),s&&(h.uv=gi.getInterpolatedAttribute(s,a,l,c,d,new ce)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,l,c,d,new ce)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,d,new ft),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ft,materialIndex:0};gi.getNormal(Sr,wr,Er,f.normal),h.face=f,h.barycoord=d}return h}var ri=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;T("z","y","x",-1,-1,n,e,t,o,r,0),T("z","y","x",1,-1,n,e,-t,o,r,1),T("x","z","y",1,1,t,n,e,s,o,2),T("x","z","y",1,-1,t,n,-e,s,o,3),T("x","y","z",1,-1,t,e,n,s,r,4),T("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(d,2));function T(A,_,u,S,b,y,L,P,D,p,g){let x=y/D,v=L/p,E=y/2,z=L/2,w=P/2,N=D+1,I=p+1,k=0,G=0,H=new ft;for(let Z=0;Z<I;Z++){let K=Z*v-z;for(let F=0;F<N;F++){let q=F*x-E;H[A]=q*S,H[_]=K*b,H[u]=w,c.push(H.x,H.y,H.z),H[A]=0,H[_]=0,H[u]=P>0?1:-1,h.push(H.x,H.y,H.z),d.push(F/D),d.push(1-Z/p),k+=1}}for(let Z=0;Z<p;Z++)for(let K=0;K<D;K++){let F=f+K+N*Z,q=f+K+N*(Z+1),Q=f+(K+1)+N*(Z+1),nt=f+(K+1)+N*Z;l.push(F,q,nt),l.push(q,Q,nt),G+=6}a.addGroup(m,G,g),m+=G,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var yn={clone:Vi,merge:un},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ws=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new ft,$c=new ce,Jc=new ce,an=class extends Ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Jc),e.subVectors(Jc,$c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},as=-90,cs=1,Wr=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(as,cs,t,e);s.layers=this.layers,this.add(s);let r=new an(as,cs,t,e);r.layers=this.layers,this.add(r);let o=new an(as,cs,t,e);o.layers=this.layers,this.add(o);let a=new an(as,cs,t,e);a.layers=this.layers,this.add(a);let l=new an(as,cs,t,e);l.layers=this.layers,this.add(l);let c=new an(as,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=T,n.texture.needsPMREMUpdate=!0}},qs=class extends Qe{constructor(t=[],e=ki,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ai});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===ln&&(e.minFilter=Oe),new Wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ft,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ft),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ft,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ft),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let A of t.hand.values()){let _=e.getJointPose(A,n),u=this._getHandJoint(c,A);_!==null&&(u.matrix.fromArray(_.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=_.radius),u.visible=_!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,T=.005;c.inputState.pinching&&f>m+T?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-T&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ui=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jc=new ft,Kc=new _e,Qc=new _e,Gu=new ft,tl=new xe,Cr=new ft,Ia=new tn,el=new xe,La=new ps,Xs=class extends pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Na,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingBox.expandByPoint(Cr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingSphere.expandByPoint(Cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(s),t.ray.intersectsSphere(Ia)!==!1&&(el.copy(s).invert(),La.copy(t.ray).applyMatrix4(el),!(this.boundingBox!==null&&La.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,La)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Na?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bl?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kc.fromBufferAttribute(s.attributes.skinIndex,t),Qc.fromBufferAttribute(s.attributes.skinWeight,t),jc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qc.getComponent(r);if(o!==0){let a=Kc.getComponent(r);tl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Gu.copy(jc).applyMatrix4(tl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},gs=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nl=new xe,Wu=new xe,Ys=class i{constructor(t=[],e=[]){this.uuid=bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wu;nl.multiplyMatrices(a,e[r]),nl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new xn(e,t,t,nn,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gs),this.bones.push(o),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},qe=class extends jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new xe,il=new xe,Pr=[],sl=new Nn,qu=new xe,Us=new pe,Ns=new tn,yi=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),sl.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(sl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ns.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),il.multiplyMatrices(n,ls),Us.matrixWorld=il,Us.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){let l=Pr[o];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,Vn,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Da=new ft,Xu=new ft,Yu=new ue,zn=class{constructor(t=new ft(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Da.subVectors(n,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new tn,Zu=new ce(.5,.5),Ir=new ft,vs=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],m=r[7],T=r[8],A=r[9],_=r[10],u=r[11],S=r[12],b=r[13],y=r[14],L=r[15];if(s[0].setComponents(c-o,m-h,u-T,L-S).normalize(),s[1].setComponents(c+o,m+h,u+T,L+S).normalize(),s[2].setComponents(c+a,m+d,u+A,L+b).normalize(),s[3].setComponents(c-a,m-d,u-A,L-b).normalize(),n)s[4].setComponents(l,f,_,y).normalize(),s[5].setComponents(c-l,m-f,u-_,L-y).normalize();else if(s[4].setComponents(c-l,m-f,u-_,L-y).normalize(),e===Dn)s[5].setComponents(c+l,m+f,u+_,L+y).normalize();else if(e===Bs)s[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);let e=Zu.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rl=new xe,Ha=new ps,Lr=new tn,Dr=new ft,Rn=class extends We{constructor(t=new fe,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;rl.copy(s).invert(),Ha.copy(t.ray).applyMatrix4(rl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let T=f,A=m;T<A;T++){let _=c.getX(T);Dr.fromBufferAttribute(d,_),ol(Dr,_,l,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let T=f,A=m;T<A;T++)Dr.fromBufferAttribute(d,T),ol(Dr,T,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(i,t,e,n,s,r,o){let a=Ha.distanceSqToPoint(i);if(a<e){let l=new ft;Ha.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ni=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fi=class extends Qe{constructor(t,e,n=kn,s,r,o,a=cn,l=cn,c,h=us,d=1){if(h!==us&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zs=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xs=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,m=2*d+f,T=n*2+r,A=s+1,_=new ft,u=new ft;for(let S=0;S<=T;S++){let b=0,y=0,L=0,P=0;if(S<=n){let g=S/n,x=g*Math.PI/2;y=-h-t*Math.cos(x),L=t*Math.sin(x),P=-t*Math.cos(x),b=g*d}else if(S<=n+r){let g=(S-n)/r;y=-h+g*e,L=t,P=0,b=d+g*f}else{let g=(S-n-r)/n,x=g*Math.PI/2;y=h+t*Math.sin(x),L=t*Math.cos(x),P=t*Math.sin(x),b=d+f+g*d}let D=Math.max(0,Math.min(1,b/m)),p=0;S===0?p=.5/s:S===T&&(p=-.5/s);for(let g=0;g<=s;g++){let x=g/s,v=x*Math.PI*2,E=Math.sin(v),z=Math.cos(v);u.x=-L*z,u.y=y,u.z=L*E,a.push(u.x,u.y,u.z),_.set(-L*z,P,L*E),_.normalize(),l.push(_.x,_.y,_.z),c.push(x+p,D)}if(S>0){let g=(S-1)*A;for(let x=0;x<s;x++){let v=g+x,E=g+x+1,z=S*A+x,w=S*A+x+1;o.push(v,E,z),o.push(E,w,z)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var $s=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],T=0,A=[],_=n/2,u=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ge(d,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(m,2));function S(){let y=new ft,L=new ft,P=0,D=(e-t)/n;for(let p=0;p<=r;p++){let g=[],x=p/r,v=x*(e-t)+t;for(let E=0;E<=s;E++){let z=E/s,w=z*l+a,N=Math.sin(w),I=Math.cos(w);L.x=v*N,L.y=-x*n+_,L.z=v*I,d.push(L.x,L.y,L.z),y.set(N,D,I).normalize(),f.push(y.x,y.y,y.z),m.push(z,1-x),g.push(T++)}A.push(g)}for(let p=0;p<s;p++)for(let g=0;g<r;g++){let x=A[g][p],v=A[g+1][p],E=A[g+1][p+1],z=A[g][p+1];(t>0||g!==0)&&(h.push(x,v,z),P+=3),(e>0||g!==r-1)&&(h.push(v,E,z),P+=3)}c.addGroup(u,P,0),u+=P}function b(y){let L=T,P=new ce,D=new ft,p=0,g=y===!0?t:e,x=y===!0?1:-1;for(let E=1;E<=s;E++)d.push(0,_*x,0),f.push(0,x,0),m.push(.5,.5),T++;let v=T;for(let E=0;E<=s;E++){let w=E/s*l+a,N=Math.cos(w),I=Math.sin(w);D.x=g*I,D.y=_*x,D.z=g*N,d.push(D.x,D.y,D.z),f.push(0,x,0),P.x=N*.5+.5,P.y=I*.5*x+.5,m.push(P.x,P.y),T++}for(let E=0;E<s;E++){let z=L+E,w=v+E;y===!0?h.push(w,w+1,z):h.push(w+1,w,z),p+=3}c.addGroup(u,p,y===!0?1:2),u+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yr=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new ft,y=new ft,L=new ft;for(let P=0;P<e.length;P+=3)m(e[P+0],b),m(e[P+1],y),m(e[P+2],L),l(b,y,L,S)}function l(S,b,y,L){let P=L+1,D=[];for(let p=0;p<=P;p++){D[p]=[];let g=S.clone().lerp(y,p/P),x=b.clone().lerp(y,p/P),v=P-p;for(let E=0;E<=v;E++)E===0&&p===P?D[p][E]=g:D[p][E]=g.clone().lerp(x,E/v)}for(let p=0;p<P;p++)for(let g=0;g<2*(P-p)-1;g++){let x=Math.floor(g/2);g%2===0?(f(D[p][x+1]),f(D[p+1][x]),f(D[p][x])):(f(D[p][x+1]),f(D[p+1][x+1]),f(D[p+1][x]))}}function c(S){let b=new ft;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(S),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let S=new ft;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let y=_(S)/2/Math.PI+.5,L=u(S)/Math.PI+.5;o.push(y,1-L)}T(),d()}function d(){for(let S=0;S<o.length;S+=6){let b=o[S+0],y=o[S+2],L=o[S+4],P=Math.max(b,y,L),D=Math.min(b,y,L);P>.9&&D<.1&&(b<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function m(S,b){let y=S*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function T(){let S=new ft,b=new ft,y=new ft,L=new ft,P=new ce,D=new ce,p=new ce;for(let g=0,x=0;g<r.length;g+=9,x+=6){S.set(r[g+0],r[g+1],r[g+2]),b.set(r[g+3],r[g+4],r[g+5]),y.set(r[g+6],r[g+7],r[g+8]),P.set(o[x+0],o[x+1]),D.set(o[x+2],o[x+3]),p.set(o[x+4],o[x+5]),L.copy(S).add(b).add(y).divideScalar(3);let v=_(L);A(P,x+0,S,v),A(D,x+2,b,v),A(p,x+4,y,v)}}function A(S,b,y,L){L<0&&S.x===1&&(o[b]=S.x-1),y.x===0&&y.z===0&&(o[b]=L/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Js=class i extends Yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var js=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],T=[],A=[],_=[];for(let u=0;u<h;u++){let S=u*f-o;for(let b=0;b<c;b++){let y=b*d-r;T.push(y,-S,0),A.push(0,0,1),_.push(b/a),_.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){let b=S+c*u,y=S+c*(u+1),L=S+1+c*(u+1),P=S+1+c*u;m.push(b,y,P),m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new Ge(T,3)),this.setAttribute("normal",new Ge(A,3)),this.setAttribute("uv",new Ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var oi=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ft,f=new ft,m=[],T=[],A=[],_=[];for(let u=0;u<=n;u++){let S=[],b=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let P=L/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+b*a),T.push(d.x,d.y,d.z),f.copy(d).normalize(),A.push(f.x,f.y,f.z),_.push(P+y,1-b),S.push(c++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let b=h[u][S+1],y=h[u][S],L=h[u+1][S],P=h[u+1][S+1];(u!==0||o>0)&&m.push(b,y,P),(u!==n-1||l<Math.PI)&&m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new Ge(T,3)),this.setAttribute("normal",new Ge(A,3)),this.setAttribute("uv",new Ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$r=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jr=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fa,endingEnd:Fa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case za:r=t,a=2*e-n;break;case Ba:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case za:o=t,l=2*n-e;break;case Ba:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,T=(n-e)/(s-e),A=T*T,_=A*T,u=-f*_+2*f*A-f*T,S=(1+f)*_+(-1.5-2*f)*A+(-.5+f)*T+1,b=(-1-m)*_+(1.5+m)*A+.5*T,y=m*_-m*A;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+S*o[c+L]+b*o[l+L]+y*o[d+L];return r}},jr=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Kr=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$u(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let T=0;T!==n;++T){let A=e[d+T];if(A!==e[f+T]||A!==e[m+T]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Or;var Mi=class extends wn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Fs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="color";var to=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ks=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends wn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Fs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],T=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return T}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},th=new io,so=class{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ua=new xe,al=new ft,cl=new ft,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;al.setFromMatrixPosition(t.matrixWorld),e.position.copy(al),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bi=class extends Ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ga=class extends Va{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Ga}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fn=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ac="\\[\\]\\.:\\/",Ju=new RegExp("["+ac+"]","g"),cc="[^"+ac+"]",ju="[^"+ac.replace("\\.","")+"]",Ku=/((?:WC+[\/:])*)/.source.replace("WC",cc),Qu=/(WCOD+)?/.source.replace("WCOD",ju),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),nf=new RegExp("^"+Ku+Qu+tf+ef+"$"),sf=["material","materials","bones","map"],Wa=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ju,"")}static parseTrackName(t){let e=nf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Wa;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ig=new Float32Array(1);function lc(i,t,e,n){let s=rf(n);switch(e){case ec:return i*t;case Vn:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case nr:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Ro:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Ao:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $o:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rf(i){switch(i){case Tn:case ja:return{byteLength:1,components:1};case _s:case Ka:case Hn:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case kn:case _o:case _n:return{byteLength:4,components:1};case Qa:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function af(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,T)=>m.start-T.start);let f=0;for(let m=1;m<d.length;m++){let T=d[f],A=d[m];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++f,d[f]=A)}d.length=f+1;for(let m=0,T=d.length;m<T;m++){let A=d[m];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,bf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,If=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Df=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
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
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,td=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,od=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ad=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vd=`#if defined( USE_POINTS_UV )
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
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Td=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pd=`#ifdef USE_NORMALMAP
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
#endif`,Id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Od=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Xd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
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
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cp=`#define PHONG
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
}`,Pp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Dp=`#define TOON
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
}`,Up=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Np=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Bp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Op=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:cf,alphahash_pars_fragment:lf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:ff,alphatest_pars_fragment:df,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:vf,begin_vertex:xf,beginnormal_vertex:_f,bsdfs:yf,iridescence_fragment:Mf,bumpmap_pars_fragment:bf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:Pf,common:If,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Uf,displacementmap_vertex:Nf,emissivemap_fragment:Ff,emissivemap_pars_fragment:zf,colorspace_fragment:Bf,colorspace_pars_fragment:Of,envmap_fragment:kf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Vf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:td,envmap_vertex:Wf,fog_vertex:qf,fog_pars_vertex:Xf,fog_fragment:Yf,fog_pars_fragment:Zf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:Jf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Kf,lights_pars_begin:Qf,lights_toon_fragment:ed,lights_toon_pars_fragment:nd,lights_phong_fragment:id,lights_phong_pars_fragment:sd,lights_physical_fragment:rd,lights_physical_pars_fragment:od,lights_fragment_begin:ad,lights_fragment_maps:cd,lights_fragment_end:ld,logdepthbuf_fragment:hd,logdepthbuf_pars_fragment:ud,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:dd,map_fragment:pd,map_pars_fragment:md,map_particle_fragment:gd,map_particle_pars_fragment:vd,metalnessmap_fragment:xd,metalnessmap_pars_fragment:_d,morphinstance_vertex:yd,morphcolor_vertex:Md,morphnormal_vertex:bd,morphtarget_pars_vertex:Sd,morphtarget_vertex:wd,normal_fragment_begin:Ed,normal_fragment_maps:Td,normal_pars_fragment:Ad,normal_pars_vertex:Rd,normal_vertex:Cd,normalmap_pars_fragment:Pd,clearcoat_normal_fragment_begin:Id,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Ud,opaque_fragment:Nd,packing:Fd,premultiplied_alpha_fragment:zd,project_vertex:Bd,dithering_fragment:Od,dithering_pars_fragment:kd,roughnessmap_fragment:Hd,roughnessmap_pars_fragment:Vd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Wd,shadowmap_vertex:qd,shadowmask_pars_fragment:Xd,skinbase_vertex:Yd,skinning_pars_vertex:Zd,skinning_vertex:$d,skinnormal_vertex:Jd,specularmap_fragment:jd,specularmap_pars_fragment:Kd,tonemapping_fragment:Qd,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:cp,backgroundCube_vert:lp,backgroundCube_frag:hp,cube_vert:up,cube_frag:fp,depth_vert:dp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:vp,equirect_frag:xp,linedashed_vert:_p,linedashed_frag:yp,meshbasic_vert:Mp,meshbasic_frag:bp,meshlambert_vert:Sp,meshlambert_frag:wp,meshmatcap_vert:Ep,meshmatcap_frag:Tp,meshnormal_vert:Ap,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Pp,meshphysical_vert:Ip,meshphysical_frag:Lp,meshtoon_vert:Dp,meshtoon_frag:Up,points_vert:Np,points_frag:Fp,shadow_vert:zp,shadow_frag:Bp,sprite_vert:Op,sprite_frag:kp},Wt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Gn={basic:{uniforms:un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new oe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:un([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:un([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new oe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:un([Wt.points,Wt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:un([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:un([Wt.common,Wt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:un([Wt.sprite,Wt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:un([Wt.common,Wt.displacementmap,{referencePosition:{value:new ft},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:un([Wt.lights,Wt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Gn.physical={uniforms:un([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Qo={r:0,b:0,g:0},Gi=new Bn,Hp=new xe;function Vp(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function T(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function A(b){let y=!1,L=T(b);L===null?u(a,l):L&&L.isColor&&(u(L,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){let L=T(y);L&&(L.isCubeTexture||L.mapping===tr)?(h===void 0&&(h=new pe(new ri(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Vi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,D,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(y.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Gi)),h.material.toneMapped=Ce.getTransfer(L.colorSpace)!==Ue,(d!==L||f!==L.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,f=L.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new pe(new js(2,2),new me({name:"BackgroundMaterial",uniforms:Vi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(L.colorSpace)!==Ue,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||f!==L.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=L,f=L.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,y){b.getRGB(Qo,oc(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:A,addToRenderList:_,dispose:S}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,v,E,z,w){let N=!1,I=d(z,E,v);r!==I&&(r=I,c(r.object)),N=m(x,z,E,w),N&&T(x,z,E,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(x,v,E,z),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,v,E){let z=E.wireframe===!0,w=n[x.id];w===void 0&&(w={},n[x.id]=w);let N=w[v.id];N===void 0&&(N={},w[v.id]=N);let I=N[z];return I===void 0&&(I=f(l()),N[z]=I),I}function f(x){let v=[],E=[],z=[];for(let w=0;w<e;w++)v[w]=0,E[w]=0,z[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:E,attributeDivisors:z,object:x,attributes:{},index:null}}function m(x,v,E,z){let w=r.attributes,N=v.attributes,I=0,k=E.getAttributes();for(let G in k)if(k[G].location>=0){let Z=w[G],K=N[G];if(K===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),Z===void 0||Z.attribute!==K||K&&Z.data!==K.data)return!0;I++}return r.attributesNum!==I||r.index!==z}function T(x,v,E,z){let w={},N=v.attributes,I=0,k=E.getAttributes();for(let G in k)if(k[G].location>=0){let Z=N[G];Z===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));let K={};K.attribute=Z,Z&&Z.data&&(K.data=Z.data),w[G]=K,I++}r.attributes=w,r.attributesNum=I,r.index=z}function A(){let x=r.newAttributes;for(let v=0,E=x.length;v<E;v++)x[v]=0}function _(x){u(x,0)}function u(x,v){let E=r.newAttributes,z=r.enabledAttributes,w=r.attributeDivisors;E[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),w[x]!==v&&(i.vertexAttribDivisor(x,v),w[x]=v)}function S(){let x=r.newAttributes,v=r.enabledAttributes;for(let E=0,z=v.length;E<z;E++)v[E]!==x[E]&&(i.disableVertexAttribArray(E),v[E]=0)}function b(x,v,E,z,w,N,I){I===!0?i.vertexAttribIPointer(x,v,E,w,N):i.vertexAttribPointer(x,v,E,z,w,N)}function y(x,v,E,z){A();let w=z.attributes,N=E.getAttributes(),I=v.defaultAttributeValues;for(let k in N){let G=N[k];if(G.location>=0){let H=w[k];if(H===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),H!==void 0){let Z=H.normalized,K=H.itemSize,F=t.get(H);if(F===void 0)continue;let q=F.buffer,Q=F.type,nt=F.bytesPerElement,it=Q===i.INT||Q===i.UNSIGNED_INT||H.gpuType===_o;if(H.isInterleavedBufferAttribute){let W=H.data,j=W.stride,st=H.offset;if(W.isInstancedInterleavedBuffer){for(let M=0;M<G.locationSize;M++)u(G.location+M,W.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let M=0;M<G.locationSize;M++)_(G.location+M);i.bindBuffer(i.ARRAY_BUFFER,q);for(let M=0;M<G.locationSize;M++)b(G.location+M,K/G.locationSize,Q,Z,j*nt,(st+K/G.locationSize*M)*nt,it)}else{if(H.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)u(G.location+W,H.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let W=0;W<G.locationSize;W++)_(G.location+W);i.bindBuffer(i.ARRAY_BUFFER,q);for(let W=0;W<G.locationSize;W++)b(G.location+W,K/G.locationSize,Q,Z,K*nt,K/G.locationSize*W*nt,it)}}else if(I!==void 0){let Z=I[k];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}S()}function L(){p();for(let x in n){let v=n[x];for(let E in v){let z=v[E];for(let w in z)h(z[w].object),delete z[w];delete v[E]}delete n[x]}}function P(x){if(n[x.id]===void 0)return;let v=n[x.id];for(let E in v){let z=v[E];for(let w in z)h(z[w].object),delete z[w];delete v[E]}delete n[x.id]}function D(x){for(let v in n){let E=n[v];if(E[x.id]===void 0)continue;let z=E[x.id];for(let w in z)h(z[w].object),delete z[w];delete E[x.id]}}function p(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:p,resetDefaultState:g,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:A,enableAttribute:_,disableUnusedAttributes:S}}function Wp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let T=0;T<d;T++)m+=h[T];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let T=0;T<c.length;T++)o(c[T],h[T],f[T]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let T=0;for(let A=0;A<d;A++)T+=h[A]*f[A];e.update(T,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==nn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let p=D===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Tn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==_n&&!p)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=T>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:_,maxAttributes:u,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:P}}function Xp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let T=d.clippingPlanes,A=d.clipIntersection,_=d.clipShadows,u=i.get(d);if(!s||T===null||T.length===0||r&&!_)r?h(null):c();else{let S=r?0:n,b=S*4,y=u.clippingState||null;l.value=y,y=h(T,f,b,m);for(let L=0;L!==b;++L)y[L]=e[L];u.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,T){let A=d!==null?d.length:0,_=null;if(A!==0){if(_=l.value,T!==!0||_===null){let u=m+A*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<u)&&(_=new Float32Array(u));for(let b=0,y=m;b!==A;++b,y+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,_}}function Yp(i){let t=new WeakMap;function e(o,a){return a===go?o.mapping=ki:a===vo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===vo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ws=4,eh=[.125,.215,.35,.446,.526,.582],Xi=20,hc=new Bi,nh=new oe,uc=null,fc=0,dc=0,pc=!1,qi=(1+Math.sqrt(5))/2,Ss=1/qi,ih=[new ft(-qi,Ss,0),new ft(qi,Ss,0),new ft(-Ss,0,qi),new ft(Ss,0,qi),new ft(0,qi,-Ss),new ft(0,qi,Ss),new ft(-1,1,-1),new ft(1,1,-1),new ft(-1,1,1),new ft(1,1,1)],Zp=new ft,na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zp}=r;uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,fc,dc),this._renderer.xr.enabled=pc,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Hn,format:nn,colorSpace:ii,depthBuffer:!1},s=sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(r)),this._blurMaterial=Jp(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,hc)}_sceneToCubeUV(t,e,n,s,r){let l=new an(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(nh),d.toneMapping=ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let A=new Di({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),_=new pe(new ri,A),u=!1,S=t.background;S?S.isColor&&(A.color.copy(S),t.background=null,u=!0):(A.color.copy(nh),u=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let L=this._cubeSize;ta(s,y*L,b>2?L:0,L,L),d.setRenderTarget(s),u&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ki||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,hc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ih[(s-r-1)%ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new pe(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,T=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xi-1),A=r/T,_=isFinite(r)?1+Math.floor(h*A):Xi;_>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Xi}`);let u=[],S=0;for(let D=0;D<Xi;++D){let p=D/A,g=Math.exp(-p*p/2);u.push(g),D===0?S+=g:D<_&&(S+=2*g)}for(let D=0;D<u.length;D++)u[D]=u[D]/S;f.envMap.value=t.texture,f.samples.value=_,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=T,f.mipInt.value=b-n;let y=this._sizeLods[s],L=3*y*(s>b-ws?s-b+ws:0),P=4*(this._cubeSize-y);ta(e,L,P,3*y,2*y),l.setRenderTarget(e),l.render(d,hc)}};function $p(i){let t=[],e=[],n=[],s=i,r=i-ws+1+eh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=eh[o-i+ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,T=6,A=3,_=2,u=1,S=new Float32Array(A*T*m),b=new Float32Array(_*T*m),y=new Float32Array(u*T*m);for(let P=0;P<m;P++){let D=P%3*2/3-1,p=P>2?0:-1,g=[D,p,0,D+2/3,p,0,D+2/3,p+1,0,D,p,0,D+2/3,p+1,0,D,p+1,0];S.set(g,A*T*P),b.set(f,_*T*P);let x=[P,P,P,P,P,P];y.set(x,u*T*P)}let L=new fe;L.setAttribute("position",new jt(S,A)),L.setAttribute("uv",new jt(b,_)),L.setAttribute("faceIndex",new jt(y,u)),t.push(L),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sh(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jp(i,t,e){let n=new Float32Array(Xi),s=new ft(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rh(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function oh(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function wc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===go||l===vo,h=l===ki||l===Hi;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new na(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new na(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let T in f.attributes)t.remove(f.attributes[T]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){let f=[],m=d.index,T=d.attributes.position,A=0;if(m!==null){let S=m.array;A=m.version;for(let b=0,y=S.length;b<y;b+=3){let L=S[b+0],P=S[b+1],D=S[b+2];f.push(L,P,P,D,D,L)}}else if(T!==void 0){let S=T.array;A=T.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let L=b+0,P=b+1,D=b+2;f.push(L,P,P,D,D,L)}}else return;let _=new(rc(f)?Gs:Vs)(f,1);_.version=A;let u=r.get(d);u&&t.remove(u),r.set(d,_)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function tm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,T){T!==0&&(i.drawElementsInstanced(n,m,r,f*o,T),e.update(m,n,T))}function h(f,m,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,T);let _=0;for(let u=0;u<T;u++)_+=m[u];e.update(_,n,1)}function d(f,m,T,A){if(T===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let u=0;u<f.length;u++)c(f[u]/o,m[u],A[u]);else{_.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,A,0,T);let u=0;for(let S=0;S<T;S++)u+=m[S]*A[S];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function em(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nm(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let g=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,T=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;m===!0&&(b=1),T===!0&&(b=2),A===!0&&(b=3);let y=a.attributes.position.count*b,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*L*4*d),D=new Li(P,y,L,d);D.type=_n,D.needsUpdate=!0;let p=b*4;for(let x=0;x<d;x++){let v=_[x],E=u[x],z=S[x],w=y*L*4*x;for(let N=0;N<v.count;N++){let I=N*p;m===!0&&(s.fromBufferAttribute(v,N),P[w+I+0]=s.x,P[w+I+1]=s.y,P[w+I+2]=s.z,P[w+I+3]=0),T===!0&&(s.fromBufferAttribute(E,N),P[w+I+4]=s.x,P[w+I+5]=s.y,P[w+I+6]=s.z,P[w+I+7]=0),A===!0&&(s.fromBufferAttribute(z,N),P[w+I+8]=s.x,P[w+I+9]=s.y,P[w+I+10]=s.z,P[w+I+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new ce(y,L)},n.set(a,f),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let A=0;A<c.length;A++)m+=c[A];let T=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",T),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function im(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Eh=new Qe,ah=new Fi(1,1),Th=new Li,Ah=new Gr,Rh=new qs,ch=[],lh=[],hh=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Je(e,n)}}function lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Je(e,n)}}function hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),Je(e,n)}}function um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=ic,r=ah):r=Eh,e.setTexture2D(t||r,s)}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function Sm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return cm;case 35675:return lm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return fm;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return bm}}function wm(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Tm(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Am(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Rm(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cm(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pm(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Im(i,t){i.uniform1iv(this.addr,t)}function Lm(i,t){i.uniform2iv(this.addr,t)}function Dm(i,t){i.uniform3iv(this.addr,t)}function Um(i,t){i.uniform4iv(this.addr,t)}function Nm(i,t){i.uniform1uiv(this.addr,t)}function Fm(i,t){i.uniform2uiv(this.addr,t)}function zm(i,t){i.uniform3uiv(this.addr,t)}function Bm(i,t){i.uniform4uiv(this.addr,t)}function Om(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eh,r[o])}function km(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ah,r[o])}function Hm(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rh,r[o])}function Vm(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Th,r[o])}function Gm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Fm;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}var gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function Wm(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),o=mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dh(e,c===void 0?new gc(a,i,t):new vc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new xc(a),dh(e,d)),e=d}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qm=37297,Xm=0;function Ym(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mh=new ue;function Zm(i){Ce._getMatrix(mh,Ce.workingColorSpace,i);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case zs:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ym(i.getShaderSource(t),a)}else return r}function $m(i,t){let e=Zm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jm(i,t){let e;switch(t){case Il:e="Linear";break;case Ll:e="Reinhard";break;case Dl:e="Cineon";break;case Ul:e="ACESFilmic";break;case Fl:e="AgX";break;case zl:e="Neutral";break;case Nl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ea=new ft;function jm(){Ce.getLuminanceCoefficients(ea);let i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Qm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function vh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(e0,i0)}var n0=new Map;function i0(i,t){let e=de[t];if(e===void 0){let n=n0.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(s0,r0)}function r0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function o0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ao?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function a0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function l0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:t="ENVMAP_BLENDING_MULTIPLY";break;case Cl:t="ENVMAP_BLENDING_MIX";break;case Pl:t="ENVMAP_BLENDING_ADD";break}return t}function h0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=o0(e),c=a0(e),h=c0(e),d=l0(e),f=h0(e),m=Km(e),T=Qm(r),A=s.createProgram(),_,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T].filter(ar).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T].filter(ar).join(`
`),u.length>0&&(u+=`
`)):(_=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),u=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?de.tonemapping_pars_fragment:"",e.toneMapping!==ci?Jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,$m("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=_c(o),o=vh(o,e),o=xh(o,e),a=_c(a),a=vh(a,e),a=xh(a,e),o=_h(o),a=_h(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=S+_+o,y=S+u+a,L=ph(s,s.VERTEX_SHADER,b),P=ph(s,s.FRAGMENT_SHADER,y);s.attachShader(A,L),s.attachShader(A,P),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function D(v){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(A)||"",z=s.getShaderInfoLog(L)||"",w=s.getShaderInfoLog(P)||"",N=E.trim(),I=z.trim(),k=w.trim(),G=!0,H=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,L,P);else{let Z=gh(s,L,"vertex"),K=gh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+N+`
`+Z+`
`+K)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||k==="")&&(H=!1);H&&(v.diagnostics={runnable:G,programLog:N,vertexShader:{log:I,prefix:_},fragmentShader:{log:k,prefix:u}})}s.deleteShader(L),s.deleteShader(P),p=new Es(s,A),g=t0(s,A)}let p;this.getUniforms=function(){return p===void 0&&D(this),p};let g;this.getAttributes=function(){return g===void 0&&D(this),g};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(A,qm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=L,this.fragmentShader=P,this}var f0=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=f0++,this.code=t,this.usedTimes=0}};function d0(i,t,e,n,s,r,o){let a=new ks,l=new yc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,x,v,E,z){let w=E.fog,N=z.geometry,I=g.isMeshStandardMaterial?E.environment:null,k=(g.isMeshStandardMaterial?e:t).get(g.envMap||I),G=k&&k.mapping===tr?k.image.height:null,H=T[g.type];g.precision!==null&&(m=s.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=Z!==void 0?Z.length:0,F=0;N.morphAttributes.position!==void 0&&(F=1),N.morphAttributes.normal!==void 0&&(F=2),N.morphAttributes.color!==void 0&&(F=3);let q,Q,nt,it;if(H){let St=Gn[H];q=St.vertexShader,Q=St.fragmentShader}else q=g.vertexShader,Q=g.fragmentShader,l.update(g),nt=l.getVertexShaderID(g),it=l.getFragmentShaderID(g);let W=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),st=z.isInstancedMesh===!0,M=z.isBatchedMesh===!0,V=!!g.map,U=!!g.matcap,R=!!k,et=!!g.aoMap,rt=!!g.lightMap,Y=!!g.bumpMap,J=!!g.normalMap,$=!!g.displacementMap,ct=!!g.emissiveMap,ut=!!g.metalnessMap,xt=!!g.roughnessMap,At=g.anisotropy>0,B=g.clearcoat>0,C=g.dispersion>0,ot=g.iridescence>0,gt=g.sheen>0,Et=g.transmission>0,yt=At&&!!g.anisotropyMap,Qt=B&&!!g.clearcoatMap,It=B&&!!g.clearcoatNormalMap,te=B&&!!g.clearcoatRoughnessMap,at=ot&&!!g.iridescenceMap,Ut=ot&&!!g.iridescenceThicknessMap,Rt=gt&&!!g.sheenColorMap,Tt=gt&&!!g.sheenRoughnessMap,Vt=!!g.specularMap,Nt=!!g.specularColorMap,ne=!!g.specularIntensityMap,lt=Et&&!!g.transmissionMap,Ft=Et&&!!g.thicknessMap,kt=!!g.gradientMap,Ht=!!g.alphaMap,Lt=g.alphaTest>0,X=!!g.alphaHash,ht=!!g.extensions,vt=ci;g.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=i.toneMapping);let wt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:q,fragmentShader:Q,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:it,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:M,batchingColor:M&&z._colorsTexture!==null,instancing:st,instancingColor:st&&z.instanceColor!==null,instancingMorph:st&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ii,alphaToCoverage:!!g.alphaToCoverage,map:V,matcap:U,envMap:R,envMapMode:R&&k.mapping,envMapCubeUVHeight:G,aoMap:et,lightMap:rt,bumpMap:Y,normalMap:J,displacementMap:f&&$,emissiveMap:ct,normalMapObjectSpace:J&&g.normalMapType===Gl,normalMapTangentSpace:J&&g.normalMapType===Vl,metalnessMap:ut,roughnessMap:xt,anisotropy:At,anisotropyMap:yt,clearcoat:B,clearcoatMap:Qt,clearcoatNormalMap:It,clearcoatRoughnessMap:te,dispersion:C,iridescence:ot,iridescenceMap:at,iridescenceThicknessMap:Ut,sheen:gt,sheenColorMap:Rt,sheenRoughnessMap:Tt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:ne,transmission:Et,transmissionMap:lt,thicknessMap:Ft,gradientMap:kt,opaque:g.transparent===!1&&g.blending===Pi&&g.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Lt,alphaHash:X,combine:g.combine,mapUv:V&&A(g.map.channel),aoMapUv:et&&A(g.aoMap.channel),lightMapUv:rt&&A(g.lightMap.channel),bumpMapUv:Y&&A(g.bumpMap.channel),normalMapUv:J&&A(g.normalMap.channel),displacementMapUv:$&&A(g.displacementMap.channel),emissiveMapUv:ct&&A(g.emissiveMap.channel),metalnessMapUv:ut&&A(g.metalnessMap.channel),roughnessMapUv:xt&&A(g.roughnessMap.channel),anisotropyMapUv:yt&&A(g.anisotropyMap.channel),clearcoatMapUv:Qt&&A(g.clearcoatMap.channel),clearcoatNormalMapUv:It&&A(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&A(g.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&A(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&A(g.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&A(g.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&A(g.sheenRoughnessMap.channel),specularMapUv:Vt&&A(g.specularMap.channel),specularColorMapUv:Nt&&A(g.specularColorMap.channel),specularIntensityMapUv:ne&&A(g.specularIntensityMap.channel),transmissionMapUv:lt&&A(g.transmissionMap.channel),thicknessMapUv:Ft&&A(g.thicknessMap.channel),alphaMapUv:Ht&&A(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(J||At),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(V||Ht),fog:!!w,useFog:g.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:F,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:V&&g.map.isVideoTexture===!0&&Ce.getTransfer(g.map.colorSpace)===Ue,decodeVideoTextureEmissive:ct&&g.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(g.emissiveMap.colorSpace)===Ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===En,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||M)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function u(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let v in g.defines)x.push(v),x.push(g.defines[v]);return g.isRawShaderMaterial===!1&&(S(x,g),b(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function S(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function b(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function y(g){let x=T[g.type],v;if(x){let E=Gn[x];v=yn.clone(E.uniforms)}else v=g.uniforms;return v}function L(g,x){let v;for(let E=0,z=h.length;E<z;E++){let w=h[E];if(w.cacheKey===x){v=w,++v.usedTimes;break}}return v===void 0&&(v=new u0(i,x,g,r),h.push(v)),v}function P(g){if(--g.usedTimes===0){let x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),g.destroy()}}function D(g){l.remove(g)}function p(){l.dispose()}return{getParameters:_,getProgramCacheKey:u,getUniforms:y,acquireProgram:L,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:p}}function p0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,T,A,_){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:T,renderOrder:d.renderOrder,z:A,group:_},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=T,u.renderOrder=d.renderOrder,u.z=A,u.group=_),t++,u}function a(d,f,m,T,A,_){let u=o(d,f,m,T,A,_);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,f,m,T,A,_){let u=o(d,f,m,T,A,_);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||m0),n.length>1&&n.sort(f||Mh),s.length>1&&s.sort(f||Mh)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function g0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bh,i.set(n,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function v0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ft,color:new oe};break;case"SpotLight":e={position:new ft,direction:new ft,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ft,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ft,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new ft,halfWidth:new ft,halfHeight:new ft};break}return i[t.id]=e,e}}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M0(i){let t=new v0,e=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ft);let s=new ft,r=new xe,o=new xe;function a(c){let h=0,d=0,f=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let m=0,T=0,A=0,_=0,u=0,S=0,b=0,y=0,L=0,P=0,D=0;c.sort(y0);for(let g=0,x=c.length;g<x;g++){let v=c[g],E=v.color,z=v.intensity,w=v.distance,N=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=E.r*z,d+=E.g*z,f+=E.b*z;else if(v.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(v.sh.coefficients[I],z);D++}else if(v.isDirectionalLight){let I=t.get(v);if(I.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let k=v.shadow,G=e.get(v);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=v.shadow.matrix,S++}n.directional[m]=I,m++}else if(v.isSpotLight){let I=t.get(v);I.position.setFromMatrixPosition(v.matrixWorld),I.color.copy(E).multiplyScalar(z),I.distance=w,I.coneCos=Math.cos(v.angle),I.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),I.decay=v.decay,n.spot[A]=I;let k=v.shadow;if(v.map&&(n.spotLightMap[L]=v.map,L++,k.updateMatrices(v),v.castShadow&&P++),n.spotLightMatrix[A]=k.matrix,v.castShadow){let G=e.get(v);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.spotShadow[A]=G,n.spotShadowMap[A]=N,y++}A++}else if(v.isRectAreaLight){let I=t.get(v);I.color.copy(E).multiplyScalar(z),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),n.rectArea[_]=I,_++}else if(v.isPointLight){let I=t.get(v);if(I.color.copy(v.color).multiplyScalar(v.intensity),I.distance=v.distance,I.decay=v.decay,v.castShadow){let k=v.shadow,G=e.get(v);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,n.pointShadow[T]=G,n.pointShadowMap[T]=N,n.pointShadowMatrix[T]=v.shadow.matrix,b++}n.point[T]=I,T++}else if(v.isHemisphereLight){let I=t.get(v);I.skyColor.copy(v.color).multiplyScalar(z),I.groundColor.copy(v.groundColor).multiplyScalar(z),n.hemi[u]=I,u++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let p=n.hash;(p.directionalLength!==m||p.pointLength!==T||p.spotLength!==A||p.rectAreaLength!==_||p.hemiLength!==u||p.numDirectionalShadows!==S||p.numPointShadows!==b||p.numSpotShadows!==y||p.numSpotMaps!==L||p.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=A,n.rectArea.length=_,n.point.length=T,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,p.directionalLength=m,p.pointLength=T,p.spotLength=A,p.rectAreaLength=_,p.hemiLength=u,p.numDirectionalShadows=S,p.numPointShadows=b,p.numSpotShadows=y,p.numSpotMaps=L,p.numLightProbes=D,n.version=_0++)}function l(c,h){let d=0,f=0,m=0,T=0,A=0,_=h.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){let b=c[u];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),d++}else if(b.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let y=n.rectArea[T];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),o.identity(),r.copy(b.matrixWorld),r.premultiply(_),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),T++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let y=n.hemi[A];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(_),A++}}}return{setup:a,setupView:l,state:n}}function Sh(i){let t=new M0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function b0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sh(i),t.set(s,[a])):r>=o.length?(a=new Sh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E0(i,t,e){let n=new vs,s=new ce,r=new ce,o=new _e,a=new Zr({depthPacking:Hl}),l=new $r,c={},h=e.maxTextureSize,d={[ei]:en,[en]:ei,[En]:En},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:S0,fragmentShader:w0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let T=new fe;T.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new pe(T,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let u=this.type;this.render=function(P,D,p){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;let g=i.getRenderTarget(),x=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ai),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let z=u!==On&&this.type===On,w=u===On&&this.type!==On;for(let N=0,I=P.length;N<I;N++){let k=P[N],G=k.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let H=G.getFrameExtents();if(s.multiply(H),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,G.mapSize.y=r.y)),G.map===null||z===!0||w===!0){let K=this.type!==On?{minFilter:cn,magFilter:cn}:{};G.map!==null&&G.map.dispose(),G.map=new pn(s.x,s.y,K),G.map.texture.name=k.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Z=G.getViewportCount();for(let K=0;K<Z;K++){let F=G.getViewport(K);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),E.viewport(o),G.updateMatrices(k,K),n=G.getFrustum(),y(D,p,G.camera,k,this.type)}G.isPointLightShadow!==!0&&this.type===On&&S(G,p),G.needsUpdate=!1}u=this.type,_.needsUpdate=!1,i.setRenderTarget(g,x,v)};function S(P,D){let p=t.update(A);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new pn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(D,null,p,f,A,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(D,null,p,m,A,null)}function b(P,D,p,g){let x=null,v=p.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(v!==void 0)x=v;else if(x=p.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let E=x.uuid,z=D.uuid,w=c[E];w===void 0&&(w={},c[E]=w);let N=w[z];N===void 0&&(N=x.clone(),w[z]=N,D.addEventListener("dispose",L)),x=N}if(x.visible=D.visible,x.wireframe=D.wireframe,g===On?x.side=D.shadowSide!==null?D.shadowSide:D.side:x.side=D.shadowSide!==null?D.shadowSide:d[D.side],x.alphaMap=D.alphaMap,x.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,x.map=D.map,x.clipShadows=D.clipShadows,x.clippingPlanes=D.clippingPlanes,x.clipIntersection=D.clipIntersection,x.displacementMap=D.displacementMap,x.displacementScale=D.displacementScale,x.displacementBias=D.displacementBias,x.wireframeLinewidth=D.wireframeLinewidth,x.linewidth=D.linewidth,p.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let E=i.properties.get(x);E.light=p}return x}function y(P,D,p,g,x){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===On)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,P.matrixWorld);let z=t.update(P),w=P.material;if(Array.isArray(w)){let N=z.groups;for(let I=0,k=N.length;I<k;I++){let G=N[I],H=w[G.materialIndex];if(H&&H.visible){let Z=b(P,H,g,x);P.onBeforeShadow(i,P,D,p,z,Z,G),i.renderBufferDirect(p,null,z,Z,P,G),P.onAfterShadow(i,P,D,p,z,Z,G)}}}else if(w.visible){let N=b(P,w,g,x);P.onBeforeShadow(i,P,D,p,z,N,null),i.renderBufferDirect(p,null,z,N,P,null),P.onAfterShadow(i,P,D,p,z,N,null)}}let E=P.children;for(let z=0,w=E.length;z<w;z++)y(E[z],D,p,g,x)}function L(P){P.target.removeEventListener("dispose",L);for(let p in c){let g=c[p],x=P.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var T0={[co]:lo,[ho]:po,[uo]:mo,[Ii]:fo,[lo]:co,[po]:ho,[mo]:uo,[fo]:Ii};function A0(i,t){function e(){let lt=!1,Ft=new _e,kt=null,Ht=new _e(0,0,0,0);return{setMask:function(Lt){kt!==Lt&&!lt&&(i.colorMask(Lt,Lt,Lt,Lt),kt=Lt)},setLocked:function(Lt){lt=Lt},setClear:function(Lt,X,ht,vt,wt){wt===!0&&(Lt*=vt,X*=vt,ht*=vt),Ft.set(Lt,X,ht,vt),Ht.equals(Ft)===!1&&(i.clearColor(Lt,X,ht,vt),Ht.copy(Ft))},reset:function(){lt=!1,kt=null,Ht.set(-1,0,0,0)}}}function n(){let lt=!1,Ft=!1,kt=null,Ht=null,Lt=null;return{setReversed:function(X){if(Ft!==X){let ht=t.get("EXT_clip_control");X?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),Ft=X;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return Ft},setTest:function(X){X?W(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(X){kt!==X&&!lt&&(i.depthMask(X),kt=X)},setFunc:function(X){if(Ft&&(X=T0[X]),Ht!==X){switch(X){case co:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=X}},setLocked:function(X){lt=X},setClear:function(X){Lt!==X&&(Ft&&(X=1-X),i.clearDepth(X),Lt=X)},reset:function(){lt=!1,kt=null,Ht=null,Lt=null,Ft=!1}}}function s(){let lt=!1,Ft=null,kt=null,Ht=null,Lt=null,X=null,ht=null,vt=null,wt=null;return{setTest:function(St){lt||(St?W(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(St){Ft!==St&&!lt&&(i.stencilMask(St),Ft=St)},setFunc:function(St,Ot,Ct){(kt!==St||Ht!==Ot||Lt!==Ct)&&(i.stencilFunc(St,Ot,Ct),kt=St,Ht=Ot,Lt=Ct)},setOp:function(St,Ot,Ct){(X!==St||ht!==Ot||vt!==Ct)&&(i.stencilOp(St,Ot,Ct),X=St,ht=Ot,vt=Ct)},setLocked:function(St){lt=St},setClear:function(St){wt!==St&&(i.clearStencil(St),wt=St)},reset:function(){lt=!1,Ft=null,kt=null,Ht=null,Lt=null,X=null,ht=null,vt=null,wt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,m=[],T=null,A=!1,_=null,u=null,S=null,b=null,y=null,L=null,P=null,D=new oe(0,0,0),p=0,g=!1,x=null,v=null,E=null,z=null,w=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=k>=2);let H=null,Z={},K=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),q=new _e().fromArray(K),Q=new _e().fromArray(F);function nt(lt,Ft,kt,Ht){let Lt=new Uint8Array(4),X=i.createTexture();i.bindTexture(lt,X),i.texParameteri(lt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(lt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<kt;ht++)lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ft+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return X}let it={};it[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Ii),Y(!1),J(qa),W(i.CULL_FACE),et(ai);function W(lt){h[lt]!==!0&&(i.enable(lt),h[lt]=!0)}function j(lt){h[lt]!==!1&&(i.disable(lt),h[lt]=!1)}function st(lt,Ft){return d[lt]!==Ft?(i.bindFramebuffer(lt,Ft),d[lt]=Ft,lt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ft),lt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function M(lt,Ft){let kt=m,Ht=!1;if(lt){kt=f.get(Ft),kt===void 0&&(kt=[],f.set(Ft,kt));let Lt=lt.textures;if(kt.length!==Lt.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let X=0,ht=Lt.length;X<ht;X++)kt[X]=i.COLOR_ATTACHMENT0+X;kt.length=Lt.length,Ht=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(kt)}function V(lt){return T!==lt?(i.useProgram(lt),T=lt,!0):!1}let U={[xi]:i.FUNC_ADD,[fl]:i.FUNC_SUBTRACT,[dl]:i.FUNC_REVERSE_SUBTRACT};U[pl]=i.MIN,U[ml]=i.MAX;let R={[gl]:i.ZERO,[vl]:i.ONE,[xl]:i.SRC_COLOR,[Fr]:i.SRC_ALPHA,[wl]:i.SRC_ALPHA_SATURATE,[bl]:i.DST_COLOR,[yl]:i.DST_ALPHA,[_l]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[Sl]:i.ONE_MINUS_DST_COLOR,[Ml]:i.ONE_MINUS_DST_ALPHA,[El]:i.CONSTANT_COLOR,[Tl]:i.ONE_MINUS_CONSTANT_COLOR,[Al]:i.CONSTANT_ALPHA,[Rl]:i.ONE_MINUS_CONSTANT_ALPHA};function et(lt,Ft,kt,Ht,Lt,X,ht,vt,wt,St){if(lt===ai){A===!0&&(j(i.BLEND),A=!1);return}if(A===!1&&(W(i.BLEND),A=!0),lt!==ul){if(lt!==_||St!==g){if((u!==xi||y!==xi)&&(i.blendEquation(i.FUNC_ADD),u=xi,y=xi),St)switch(lt){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case Ya:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",lt);break}else switch(lt){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ya:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Za:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",lt);break}S=null,b=null,L=null,P=null,D.set(0,0,0),p=0,_=lt,g=St}return}Lt=Lt||Ft,X=X||kt,ht=ht||Ht,(Ft!==u||Lt!==y)&&(i.blendEquationSeparate(U[Ft],U[Lt]),u=Ft,y=Lt),(kt!==S||Ht!==b||X!==L||ht!==P)&&(i.blendFuncSeparate(R[kt],R[Ht],R[X],R[ht]),S=kt,b=Ht,L=X,P=ht),(vt.equals(D)===!1||wt!==p)&&(i.blendColor(vt.r,vt.g,vt.b,wt),D.copy(vt),p=wt),_=lt,g=!1}function rt(lt,Ft){lt.side===En?j(i.CULL_FACE):W(i.CULL_FACE);let kt=lt.side===en;Ft&&(kt=!kt),Y(kt),lt.blending===Pi&&lt.transparent===!1?et(ai):et(lt.blending,lt.blendEquation,lt.blendSrc,lt.blendDst,lt.blendEquationAlpha,lt.blendSrcAlpha,lt.blendDstAlpha,lt.blendColor,lt.blendAlpha,lt.premultipliedAlpha),o.setFunc(lt.depthFunc),o.setTest(lt.depthTest),o.setMask(lt.depthWrite),r.setMask(lt.colorWrite);let Ht=lt.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(lt.stencilWriteMask),a.setFunc(lt.stencilFunc,lt.stencilRef,lt.stencilFuncMask),a.setOp(lt.stencilFail,lt.stencilZFail,lt.stencilZPass)),ct(lt.polygonOffset,lt.polygonOffsetFactor,lt.polygonOffsetUnits),lt.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(lt){x!==lt&&(lt?i.frontFace(i.CW):i.frontFace(i.CCW),x=lt)}function J(lt){lt!==ll?(W(i.CULL_FACE),lt!==v&&(lt===qa?i.cullFace(i.BACK):lt===hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),v=lt}function $(lt){lt!==E&&(I&&i.lineWidth(lt),E=lt)}function ct(lt,Ft,kt){lt?(W(i.POLYGON_OFFSET_FILL),(z!==Ft||w!==kt)&&(i.polygonOffset(Ft,kt),z=Ft,w=kt)):j(i.POLYGON_OFFSET_FILL)}function ut(lt){lt?W(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function xt(lt){lt===void 0&&(lt=i.TEXTURE0+N-1),H!==lt&&(i.activeTexture(lt),H=lt)}function At(lt,Ft,kt){kt===void 0&&(H===null?kt=i.TEXTURE0+N-1:kt=H);let Ht=Z[kt];Ht===void 0&&(Ht={type:void 0,texture:void 0},Z[kt]=Ht),(Ht.type!==lt||Ht.texture!==Ft)&&(H!==kt&&(i.activeTexture(kt),H=kt),i.bindTexture(lt,Ft||it[lt]),Ht.type=lt,Ht.texture=Ft)}function B(){let lt=Z[H];lt!==void 0&&lt.type!==void 0&&(i.bindTexture(lt.type,null),lt.type=void 0,lt.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function gt(){try{i.texSubImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Et(){try{i.texSubImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function It(){try{i.texStorage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function te(){try{i.texStorage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function at(){try{i.texImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Ut(){try{i.texImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Rt(lt){q.equals(lt)===!1&&(i.scissor(lt.x,lt.y,lt.z,lt.w),q.copy(lt))}function Tt(lt){Q.equals(lt)===!1&&(i.viewport(lt.x,lt.y,lt.z,lt.w),Q.copy(lt))}function Vt(lt,Ft){let kt=c.get(Ft);kt===void 0&&(kt=new WeakMap,c.set(Ft,kt));let Ht=kt.get(lt);Ht===void 0&&(Ht=i.getUniformBlockIndex(Ft,lt.name),kt.set(lt,Ht))}function Nt(lt,Ft){let Ht=c.get(Ft).get(lt);l.get(Ft)!==Ht&&(i.uniformBlockBinding(Ft,Ht,lt.__bindingPointIndex),l.set(Ft,Ht))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,Z={},d={},f=new WeakMap,m=[],T=null,A=!1,_=null,u=null,S=null,b=null,y=null,L=null,P=null,D=new oe(0,0,0),p=0,g=!1,x=null,v=null,E=null,z=null,w=null,q.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:j,bindFramebuffer:st,drawBuffers:M,useProgram:V,setBlending:et,setMaterial:rt,setFlipSided:Y,setCullFace:J,setLineWidth:$,setPolygonOffset:ct,setScissorTest:ut,activeTexture:xt,bindTexture:At,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:ot,texImage2D:at,texImage3D:Ut,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:It,texStorage3D:te,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:yt,compressedTexSubImage3D:Qt,scissor:Rt,viewport:Tt,reset:ne}}function R0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(B,C){return m?new OffscreenCanvas(B,C):Os("canvas")}function A(B,C,ot){let gt=1,Et=At(B);if((Et.width>ot||Et.height>ot)&&(gt=ot/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let yt=Math.floor(gt*Et.width),Qt=Math.floor(gt*Et.height);d===void 0&&(d=T(yt,Qt));let It=C?T(yt,Qt):d;return It.width=yt,It.height=Qt,It.getContext("2d").drawImage(B,0,0,yt,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+yt+"x"+Qt+")."),It}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),B;return B}function _(B){return B.generateMipmaps}function u(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,C,ot,gt,Et=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let yt=C;if(C===i.RED&&(ot===i.FLOAT&&(yt=i.R32F),ot===i.HALF_FLOAT&&(yt=i.R16F),ot===i.UNSIGNED_BYTE&&(yt=i.R8)),C===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.R8UI),ot===i.UNSIGNED_SHORT&&(yt=i.R16UI),ot===i.UNSIGNED_INT&&(yt=i.R32UI),ot===i.BYTE&&(yt=i.R8I),ot===i.SHORT&&(yt=i.R16I),ot===i.INT&&(yt=i.R32I)),C===i.RG&&(ot===i.FLOAT&&(yt=i.RG32F),ot===i.HALF_FLOAT&&(yt=i.RG16F),ot===i.UNSIGNED_BYTE&&(yt=i.RG8)),C===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RG16UI),ot===i.UNSIGNED_INT&&(yt=i.RG32UI),ot===i.BYTE&&(yt=i.RG8I),ot===i.SHORT&&(yt=i.RG16I),ot===i.INT&&(yt=i.RG32I)),C===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),ot===i.UNSIGNED_INT&&(yt=i.RGB32UI),ot===i.BYTE&&(yt=i.RGB8I),ot===i.SHORT&&(yt=i.RGB16I),ot===i.INT&&(yt=i.RGB32I)),C===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(yt=i.RGBA32UI),ot===i.BYTE&&(yt=i.RGBA8I),ot===i.SHORT&&(yt=i.RGBA16I),ot===i.INT&&(yt=i.RGBA32I)),C===i.RGB&&(ot===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),C===i.RGBA){let Qt=Et?zs:Ce.getTransfer(gt);ot===i.FLOAT&&(yt=i.RGBA32F),ot===i.HALF_FLOAT&&(yt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(yt=Qt===Ue?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function y(B,C){let ot;return B?C===null||C===kn||C===ys?ot=i.DEPTH24_STENCIL8:C===_n?ot=i.DEPTH32F_STENCIL8:C===_s&&(ot=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===kn||C===ys?ot=i.DEPTH_COMPONENT24:C===_n?ot=i.DEPTH_COMPONENT32F:C===_s&&(ot=i.DEPTH_COMPONENT16),ot}function L(B,C){return _(B)===!0||B.isFramebufferTexture&&B.minFilter!==cn&&B.minFilter!==Oe?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function P(B){let C=B.target;C.removeEventListener("dispose",P),p(C),C.isVideoTexture&&h.delete(C)}function D(B){let C=B.target;C.removeEventListener("dispose",D),x(C)}function p(B){let C=n.get(B);if(C.__webglInit===void 0)return;let ot=B.source,gt=f.get(ot);if(gt){let Et=gt[C.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&g(B),Object.keys(gt).length===0&&f.delete(ot)}n.remove(B)}function g(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let ot=B.source,gt=f.get(ot);delete gt[C.__cacheKey],o.memory.textures--}function x(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(C.__webglFramebuffer[gt]))for(let Et=0;Et<C.__webglFramebuffer[gt].length;Et++)i.deleteFramebuffer(C.__webglFramebuffer[gt][Et]);else i.deleteFramebuffer(C.__webglFramebuffer[gt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[gt])}else{if(Array.isArray(C.__webglFramebuffer))for(let gt=0;gt<C.__webglFramebuffer.length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[gt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let gt=0;gt<C.__webglColorRenderbuffer.length;gt++)C.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[gt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ot=B.textures;for(let gt=0,Et=ot.length;gt<Et;gt++){let yt=n.get(ot[gt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ot[gt])}n.remove(B)}let v=0;function E(){v=0}function z(){let B=v;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),v+=1,B}function w(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function N(B,C){let ot=n.get(B);if(B.isVideoTexture&&ut(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ot.__version!==B.version){let gt=B.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(ot,B,C);return}}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+C)}function I(B,C){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){it(ot,B,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+C)}function k(B,C){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){it(ot,B,C);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+C)}function G(B,C){let ot=n.get(B);if(B.version>0&&ot.__version!==B.version){W(ot,B,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+C)}let H={[ni]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},Z={[cn]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},K={[Wl]:i.NEVER,[Jl]:i.ALWAYS,[ql]:i.LESS,[ic]:i.LEQUAL,[Xl]:i.EQUAL,[$l]:i.GEQUAL,[Yl]:i.GREATER,[Zl]:i.NOTEQUAL};function F(B,C){if(C.type===_n&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Oe||C.magFilter===xo||C.magFilter===er||C.magFilter===ln||C.minFilter===Oe||C.minFilter===xo||C.minFilter===er||C.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,H[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,H[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,H[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Z[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===cn||C.minFilter!==er&&C.minFilter!==ln||C.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function q(B,C){let ot=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",P));let gt=C.source,Et=f.get(gt);Et===void 0&&(Et={},f.set(gt,Et));let yt=w(C);if(yt!==B.__cacheKey){Et[yt]===void 0&&(Et[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),Et[yt].usedTimes++;let Qt=Et[B.__cacheKey];Qt!==void 0&&(Et[B.__cacheKey].usedTimes--,Qt.usedTimes===0&&g(C)),B.__cacheKey=yt,B.__webglTexture=Et[yt].texture}return ot}function Q(B,C,ot){return Math.floor(Math.floor(B/ot)/C)}function nt(B,C,ot,gt){let yt=B.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ot,gt,C.data);else{yt.sort((Ut,Rt)=>Ut.start-Rt.start);let Qt=0;for(let Ut=1;Ut<yt.length;Ut++){let Rt=yt[Qt],Tt=yt[Ut],Vt=Rt.start+Rt.count,Nt=Q(Tt.start,C.width,4),ne=Q(Rt.start,C.width,4);Tt.start<=Vt+1&&Nt===ne&&Q(Tt.start+Tt.count-1,C.width,4)===Nt?Rt.count=Math.max(Rt.count,Tt.start+Tt.count-Rt.start):(++Qt,yt[Qt]=Tt)}yt.length=Qt+1;let It=i.getParameter(i.UNPACK_ROW_LENGTH),te=i.getParameter(i.UNPACK_SKIP_PIXELS),at=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ut=0,Rt=yt.length;Ut<Rt;Ut++){let Tt=yt[Ut],Vt=Math.floor(Tt.start/4),Nt=Math.ceil(Tt.count/4),ne=Vt%C.width,lt=Math.floor(Vt/C.width),Ft=Nt,kt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(i.TEXTURE_2D,0,ne,lt,Ft,kt,ot,gt,C.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,It),i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function it(B,C,ot){let gt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(gt=i.TEXTURE_3D);let Et=q(B,C),yt=C.source;e.bindTexture(gt,B.__webglTexture,i.TEXTURE0+ot);let Qt=n.get(yt);if(yt.version!==Qt.__version||Et===!0){e.activeTexture(i.TEXTURE0+ot);let It=Ce.getPrimaries(Ce.workingColorSpace),te=C.colorSpace===hn?null:Ce.getPrimaries(C.colorSpace),at=C.colorSpace===hn||It===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ut=A(C.image,!1,s.maxTextureSize);Ut=xt(C,Ut);let Rt=r.convert(C.format,C.colorSpace),Tt=r.convert(C.type),Vt=b(C.internalFormat,Rt,Tt,C.colorSpace,C.isVideoTexture);F(gt,C);let Nt,ne=C.mipmaps,lt=C.isVideoTexture!==!0,Ft=Qt.__version===void 0||Et===!0,kt=yt.dataReady,Ht=L(C,Ut);if(C.isDepthTexture)Vt=y(C.format===Ms,C.type),Ft&&(lt?e.texStorage2D(i.TEXTURE_2D,1,Vt,Ut.width,Ut.height):e.texImage2D(i.TEXTURE_2D,0,Vt,Ut.width,Ut.height,0,Rt,Tt,null));else if(C.isDataTexture)if(ne.length>0){lt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,ne[0].width,ne[0].height);for(let Lt=0,X=ne.length;Lt<X;Lt++)Nt=ne[Lt],lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Nt.width,Nt.height,Rt,Tt,Nt.data):e.texImage2D(i.TEXTURE_2D,Lt,Vt,Nt.width,Nt.height,0,Rt,Tt,Nt.data);C.generateMipmaps=!1}else lt?(Ft&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,Ut.width,Ut.height),kt&&nt(C,Ut,Rt,Tt)):e.texImage2D(i.TEXTURE_2D,0,Vt,Ut.width,Ut.height,0,Rt,Tt,Ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){lt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Vt,ne[0].width,ne[0].height,Ut.depth);for(let Lt=0,X=ne.length;Lt<X;Lt++)if(Nt=ne[Lt],C.format!==nn)if(Rt!==null)if(lt){if(kt)if(C.layerUpdates.size>0){let ht=lc(Nt.width,Nt.height,C.format,C.type);for(let vt of C.layerUpdates){let wt=Nt.data.subarray(vt*ht/Nt.data.BYTES_PER_ELEMENT,(vt+1)*ht/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,vt,Nt.width,Nt.height,1,Rt,wt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Nt.width,Nt.height,Ut.depth,Rt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,Vt,Nt.width,Nt.height,Ut.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Nt.width,Nt.height,Ut.depth,Rt,Tt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,Vt,Nt.width,Nt.height,Ut.depth,0,Rt,Tt,Nt.data)}else{lt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Ht,Vt,ne[0].width,ne[0].height);for(let Lt=0,X=ne.length;Lt<X;Lt++)Nt=ne[Lt],C.format!==nn?Rt!==null?lt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,Nt.width,Nt.height,Rt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,Vt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Nt.width,Nt.height,Rt,Tt,Nt.data):e.texImage2D(i.TEXTURE_2D,Lt,Vt,Nt.width,Nt.height,0,Rt,Tt,Nt.data)}else if(C.isDataArrayTexture)if(lt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Vt,Ut.width,Ut.height,Ut.depth),kt)if(C.layerUpdates.size>0){let Lt=lc(Ut.width,Ut.height,C.format,C.type);for(let X of C.layerUpdates){let ht=Ut.data.subarray(X*Lt/Ut.data.BYTES_PER_ELEMENT,(X+1)*Lt/Ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,Ut.width,Ut.height,1,Rt,Tt,ht)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ut.width,Ut.height,Ut.depth,Rt,Tt,Ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,Ut.width,Ut.height,Ut.depth,0,Rt,Tt,Ut.data);else if(C.isData3DTexture)lt?(Ft&&e.texStorage3D(i.TEXTURE_3D,Ht,Vt,Ut.width,Ut.height,Ut.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ut.width,Ut.height,Ut.depth,Rt,Tt,Ut.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,Ut.width,Ut.height,Ut.depth,0,Rt,Tt,Ut.data);else if(C.isFramebufferTexture){if(Ft)if(lt)e.texStorage2D(i.TEXTURE_2D,Ht,Vt,Ut.width,Ut.height);else{let Lt=Ut.width,X=Ut.height;for(let ht=0;ht<Ht;ht++)e.texImage2D(i.TEXTURE_2D,ht,Vt,Lt,X,0,Rt,Tt,null),Lt>>=1,X>>=1}}else if(ne.length>0){if(lt&&Ft){let Lt=At(ne[0]);e.texStorage2D(i.TEXTURE_2D,Ht,Vt,Lt.width,Lt.height)}for(let Lt=0,X=ne.length;Lt<X;Lt++)Nt=ne[Lt],lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Rt,Tt,Nt):e.texImage2D(i.TEXTURE_2D,Lt,Vt,Rt,Tt,Nt);C.generateMipmaps=!1}else if(lt){if(Ft){let Lt=At(Ut);e.texStorage2D(i.TEXTURE_2D,Ht,Vt,Lt.width,Lt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Tt,Ut)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Rt,Tt,Ut);_(C)&&u(gt),Qt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function W(B,C,ot){if(C.image.length!==6)return;let gt=q(B,C),Et=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ot);let yt=n.get(Et);if(Et.version!==yt.__version||gt===!0){e.activeTexture(i.TEXTURE0+ot);let Qt=Ce.getPrimaries(Ce.workingColorSpace),It=C.colorSpace===hn?null:Ce.getPrimaries(C.colorSpace),te=C.colorSpace===hn||Qt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,Ut=C.image[0]&&C.image[0].isDataTexture,Rt=[];for(let X=0;X<6;X++)!at&&!Ut?Rt[X]=A(C.image[X],!0,s.maxCubemapSize):Rt[X]=Ut?C.image[X].image:C.image[X],Rt[X]=xt(C,Rt[X]);let Tt=Rt[0],Vt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),ne=b(C.internalFormat,Vt,Nt,C.colorSpace),lt=C.isVideoTexture!==!0,Ft=yt.__version===void 0||gt===!0,kt=Et.dataReady,Ht=L(C,Tt);F(i.TEXTURE_CUBE_MAP,C);let Lt;if(at){lt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ne,Tt.width,Tt.height);for(let X=0;X<6;X++){Lt=Rt[X].mipmaps;for(let ht=0;ht<Lt.length;ht++){let vt=Lt[ht];C.format!==nn?Vt!==null?lt?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,vt.width,vt.height,Vt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,ne,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,vt.width,vt.height,Vt,Nt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,ne,vt.width,vt.height,0,Vt,Nt,vt.data)}}}else{if(Lt=C.mipmaps,lt&&Ft){Lt.length>0&&Ht++;let X=At(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ne,X.width,X.height)}for(let X=0;X<6;X++)if(Ut){lt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Rt[X].width,Rt[X].height,Vt,Nt,Rt[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,Rt[X].width,Rt[X].height,0,Vt,Nt,Rt[X].data);for(let ht=0;ht<Lt.length;ht++){let wt=Lt[ht].image[X].image;lt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,wt.width,wt.height,Vt,Nt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,ne,wt.width,wt.height,0,Vt,Nt,wt.data)}}else{lt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Vt,Nt,Rt[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,Vt,Nt,Rt[X]);for(let ht=0;ht<Lt.length;ht++){let vt=Lt[ht];lt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,Vt,Nt,vt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,ne,Vt,Nt,vt.image[X])}}}_(C)&&u(i.TEXTURE_CUBE_MAP),yt.__version=Et.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function j(B,C,ot,gt,Et,yt){let Qt=r.convert(ot.format,ot.colorSpace),It=r.convert(ot.type),te=b(ot.internalFormat,Qt,It,ot.colorSpace),at=n.get(C),Ut=n.get(ot);if(Ut.__renderTarget=C,!at.__hasExternalTextures){let Rt=Math.max(1,C.width>>yt),Tt=Math.max(1,C.height>>yt);Et===i.TEXTURE_3D||Et===i.TEXTURE_2D_ARRAY?e.texImage3D(Et,yt,te,Rt,Tt,C.depth,0,Qt,It,null):e.texImage2D(Et,yt,te,Rt,Tt,0,Qt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Et,Ut.__webglTexture,0,$(C)):(Et===i.TEXTURE_2D||Et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,Et,Ut.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(B,C,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let gt=C.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,yt=y(C.stencilBuffer,Et),Qt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=$(C);ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,yt,C.width,C.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,B)}else{let gt=C.textures;for(let Et=0;Et<gt.length;Et++){let yt=gt[Et],Qt=r.convert(yt.format,yt.colorSpace),It=r.convert(yt.type),te=b(yt.internalFormat,Qt,It,yt.colorSpace),at=$(C);ot&&ct(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,te,C.width,C.height):ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,te,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,te,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function M(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=n.get(C.depthTexture);gt.__renderTarget=C,(!gt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let Et=gt.__webglTexture,yt=$(C);if(C.depthTexture.format===us)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Et,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Et,0);else if(C.depthTexture.format===Ms)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Et,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function V(B){let C=n.get(B),ot=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let gt=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),gt){let Et=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),C.__depthDisposeCallback=Et}C.__boundDepthTexture=gt}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");let gt=B.texture.mipmaps;gt&&gt.length>0?M(C.__webglFramebuffer[0],B):M(C.__webglFramebuffer,B)}else if(ot){C.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[gt]),C.__webglDepthbuffer[gt]===void 0)C.__webglDepthbuffer[gt]=i.createRenderbuffer(),st(C.__webglDepthbuffer[gt],B,!1);else{let Et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,yt)}}else{let gt=B.texture.mipmaps;if(gt&&gt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),st(C.__webglDepthbuffer,B,!1);else{let Et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,yt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(B,C,ot){let gt=n.get(B);C!==void 0&&j(gt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&V(B)}function R(B){let C=B.texture,ot=n.get(B),gt=n.get(C);B.addEventListener("dispose",D);let Et=B.textures,yt=B.isWebGLCubeRenderTarget===!0,Qt=Et.length>1;if(Qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=C.version,o.memory.textures++),yt){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let te=0;te<C.mipmaps.length;te++)ot.__webglFramebuffer[It][te]=i.createFramebuffer()}else ot.__webglFramebuffer[It]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)ot.__webglFramebuffer[It]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let It=0,te=Et.length;It<te;It++){let at=n.get(Et[It]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ct(B)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<Et.length;It++){let te=Et[It];ot.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);let at=r.convert(te.format,te.colorSpace),Ut=r.convert(te.type),Rt=b(te.internalFormat,at,Ut,te.colorSpace,B.isXRRenderTarget===!0),Tt=$(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Rt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),st(ot.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),F(i.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)j(ot.__webglFramebuffer[It][te],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,te);else j(ot.__webglFramebuffer[It],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);_(C)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let It=0,te=Et.length;It<te;It++){let at=Et[It],Ut=n.get(at),Rt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Rt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,Ut.__webglTexture),F(Rt,at),j(ot.__webglFramebuffer,B,at,i.COLOR_ATTACHMENT0+It,Rt,0),_(at)&&u(Rt)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(It=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,gt.__webglTexture),F(It,C),C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)j(ot.__webglFramebuffer[te],B,C,i.COLOR_ATTACHMENT0,It,te);else j(ot.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,It,0);_(C)&&u(It),e.unbindTexture()}B.depthBuffer&&V(B)}function et(B){let C=B.textures;for(let ot=0,gt=C.length;ot<gt;ot++){let Et=C[ot];if(_(Et)){let yt=S(B),Qt=n.get(Et).__webglTexture;e.bindTexture(yt,Qt),u(yt),e.unbindTexture()}}}let rt=[],Y=[];function J(B){if(B.samples>0){if(ct(B)===!1){let C=B.textures,ot=B.width,gt=B.height,Et=i.COLOR_BUFFER_BIT,yt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(B),It=C.length>1;if(It)for(let at=0;at<C.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer);let te=B.texture.mipmaps;te&&te.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let at=0;at<C.length;at++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Et|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Et|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[at]);let Ut=n.get(C[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,ot,gt,0,0,ot,gt,Et,i.NEAREST),l===!0&&(rt.length=0,Y.length=0,rt.push(i.COLOR_ATTACHMENT0+at),B.depthBuffer&&B.resolveDepthBuffer===!1&&(rt.push(yt),Y.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let at=0;at<C.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[at]);let Ut=n.get(C[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function $(B){return Math.min(s.maxSamples,B.samples)}function ct(B){let C=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ut(B){let C=o.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function xt(B,C){let ot=B.colorSpace,gt=B.format,Et=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ot!==ii&&ot!==hn&&(Ce.getTransfer(ot)===Ue?(gt!==nn||Et!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),C}function At(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=E,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=k,this.setTextureCube=G,this.rebindTextures=U,this.setupRenderTarget=R,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ct}function C0(i,t){function e(n,s=hn){let r,o=Ce.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ja)return i.BYTE;if(n===Ka)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===nn)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Vn)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===So)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===or)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===To||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Po)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Uo||n===No||n===Fo||n===zo||n===Bo||n===Oo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Jo||n===jo||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:P0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,T=null,A=typeof XRWebGLBinding<"u",_=new bc,u={},S=e.getContextAttributes(),b=null,y=null,L=[],P=[],D=new ce,p=null,g=new an;g.viewport=new _e;let x=new an;x.viewport=new _e;let v=[g,x],E=new oo,z=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let W=L[it];return W===void 0&&(W=new ms,L[it]=W),W.getTargetRaySpace()},this.getControllerGrip=function(it){let W=L[it];return W===void 0&&(W=new ms,L[it]=W),W.getGripSpace()},this.getHand=function(it){let W=L[it];return W===void 0&&(W=new ms,L[it]=W),W.getHandSpace()};function N(it){let W=P.indexOf(it.inputSource);if(W===-1)return;let j=L[W];j!==void 0&&(j.update(it.inputSource,it.frame,c||o),j.dispatchEvent({type:it.type,data:it.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",k);for(let it=0;it<L.length;it++){let W=P[it];W!==null&&(P[it]=null,L[it].disconnect(W))}z=null,w=null,_.reset();for(let it in u)delete u[it];t.setRenderTarget(b),m=null,f=null,d=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(D),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,st=null,M=null;S.depth&&(M=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=S.stencil?Ms:us,st=S.stencil?ys:kn);let V={colorFormat:e.RGBA8,depthFormat:M,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(V),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new pn(f.textureWidth,f.textureHeight,{format:nn,type:Tn,depthTexture:new Fi(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new pn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(it){for(let W=0;W<it.removed.length;W++){let j=it.removed[W],st=P.indexOf(j);st>=0&&(P[st]=null,L[st].disconnect(j))}for(let W=0;W<it.added.length;W++){let j=it.added[W],st=P.indexOf(j);if(st===-1){for(let V=0;V<L.length;V++)if(V>=P.length){P.push(j),st=V;break}else if(P[V]===null){P[V]=j,st=V;break}if(st===-1)break}let M=L[st];M&&M.connect(j)}}let G=new ft,H=new ft;function Z(it,W,j){G.setFromMatrixPosition(W.matrixWorld),H.setFromMatrixPosition(j.matrixWorld);let st=G.distanceTo(H),M=W.projectionMatrix.elements,V=j.projectionMatrix.elements,U=M[14]/(M[10]-1),R=M[14]/(M[10]+1),et=(M[9]+1)/M[5],rt=(M[9]-1)/M[5],Y=(M[8]-1)/M[0],J=(V[8]+1)/V[0],$=U*Y,ct=U*J,ut=st/(-Y+J),xt=ut*-Y;if(W.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(xt),it.translateZ(ut),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),M[10]===-1)it.projectionMatrix.copy(W.projectionMatrix),it.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let At=U+ut,B=R+ut,C=$-xt,ot=ct+(st-xt),gt=et*R/B*At,Et=rt*R/B*At;it.projectionMatrix.makePerspective(C,ot,gt,Et,At,B),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function K(it,W){W===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(W.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let W=it.near,j=it.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(j=_.depthFar)),E.near=x.near=g.near=W,E.far=x.far=g.far=j,(z!==E.near||w!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),z=E.near,w=E.far),E.layers.mask=it.layers.mask|6,g.layers.mask=E.layers.mask&3,x.layers.mask=E.layers.mask&5;let st=it.parent,M=E.cameras;K(E,st);for(let V=0;V<M.length;V++)K(M[V],st);M.length===2?Z(E,g,x):E.projectionMatrix.copy(g.projectionMatrix),F(it,E,st)};function F(it,W,j){j===null?it.matrix.copy(W.matrixWorld):(it.matrix.copy(j.matrixWorld),it.matrix.invert(),it.matrix.multiply(W.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(W.projectionMatrix),it.projectionMatrixInverse.copy(W.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=kr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)},this.getCameraTexture=function(it){return u[it]};let q=null;function Q(it,W){if(h=W.getViewerPose(c||o),T=W,h!==null){let j=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let st=!1;j.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let R=0;R<j.length;R++){let et=j[R],rt=null;if(m!==null)rt=m.getViewport(et);else{let J=d.getViewSubImage(f,et);rt=J.viewport,R===0&&(t.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(y))}let Y=v[R];Y===void 0&&(Y=new an,Y.layers.enable(R),Y.viewport=new _e,v[R]=Y),Y.matrix.fromArray(et.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(et.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(rt.x,rt.y,rt.width,rt.height),R===0&&(E.matrix.copy(Y.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(Y)}let M=s.enabledFeatures;if(M&&M.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let R=d.getDepthInformation(j[0]);R&&R.isValid&&R.texture&&_.init(R,s.renderState)}if(M&&M.includes("camera-access")&&A){t.state.unbindTexture(),d=n.getBinding();for(let R=0;R<j.length;R++){let et=j[R].camera;if(et){let rt=u[et];rt||(rt=new Zs,u[et]=rt);let Y=d.getCameraImage(et);rt.sourceTexture=Y}}}}for(let j=0;j<L.length;j++){let st=P[j],M=L[j];st!==null&&M!==void 0&&M.update(st,W,c||o)}q&&q(it,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),T=null}let nt=new wh;nt.setAnimationLoop(Q),this.setAnimationLoop=function(it){q=it},this.dispose=function(){}}},Wi=new Bn,L0=new xe;function D0(i,t){function e(_,u){_.matrixAutoUpdate===!0&&_.updateMatrix(),u.value.copy(_.matrix)}function n(_,u){u.color.getRGB(_.fogColor.value,oc(i)),u.isFog?(_.fogNear.value=u.near,_.fogFar.value=u.far):u.isFogExp2&&(_.fogDensity.value=u.density)}function s(_,u,S,b,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(_,u):u.isMeshToonMaterial?(r(_,u),d(_,u)):u.isMeshPhongMaterial?(r(_,u),h(_,u)):u.isMeshStandardMaterial?(r(_,u),f(_,u),u.isMeshPhysicalMaterial&&m(_,u,y)):u.isMeshMatcapMaterial?(r(_,u),T(_,u)):u.isMeshDepthMaterial?r(_,u):u.isMeshDistanceMaterial?(r(_,u),A(_,u)):u.isMeshNormalMaterial?r(_,u):u.isLineBasicMaterial?(o(_,u),u.isLineDashedMaterial&&a(_,u)):u.isPointsMaterial?l(_,u,S,b):u.isSpriteMaterial?c(_,u):u.isShadowMaterial?(_.color.value.copy(u.color),_.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(_,u){_.opacity.value=u.opacity,u.color&&_.diffuse.value.copy(u.color),u.emissive&&_.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(_.map.value=u.map,e(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,e(u.alphaMap,_.alphaMapTransform)),u.bumpMap&&(_.bumpMap.value=u.bumpMap,e(u.bumpMap,_.bumpMapTransform),_.bumpScale.value=u.bumpScale,u.side===en&&(_.bumpScale.value*=-1)),u.normalMap&&(_.normalMap.value=u.normalMap,e(u.normalMap,_.normalMapTransform),_.normalScale.value.copy(u.normalScale),u.side===en&&_.normalScale.value.negate()),u.displacementMap&&(_.displacementMap.value=u.displacementMap,e(u.displacementMap,_.displacementMapTransform),_.displacementScale.value=u.displacementScale,_.displacementBias.value=u.displacementBias),u.emissiveMap&&(_.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,_.emissiveMapTransform)),u.specularMap&&(_.specularMap.value=u.specularMap,e(u.specularMap,_.specularMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest);let S=t.get(u),b=S.envMap,y=S.envMapRotation;b&&(_.envMap.value=b,Wi.copy(y),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),_.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Wi)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=u.reflectivity,_.ior.value=u.ior,_.refractionRatio.value=u.refractionRatio),u.lightMap&&(_.lightMap.value=u.lightMap,_.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,_.lightMapTransform)),u.aoMap&&(_.aoMap.value=u.aoMap,_.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,_.aoMapTransform))}function o(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,u.map&&(_.map.value=u.map,e(u.map,_.mapTransform))}function a(_,u){_.dashSize.value=u.dashSize,_.totalSize.value=u.dashSize+u.gapSize,_.scale.value=u.scale}function l(_,u,S,b){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.size.value=u.size*S,_.scale.value=b*.5,u.map&&(_.map.value=u.map,e(u.map,_.uvTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,e(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function c(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.rotation.value=u.rotation,u.map&&(_.map.value=u.map,e(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,e(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function h(_,u){_.specular.value.copy(u.specular),_.shininess.value=Math.max(u.shininess,1e-4)}function d(_,u){u.gradientMap&&(_.gradientMap.value=u.gradientMap)}function f(_,u){_.metalness.value=u.metalness,u.metalnessMap&&(_.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,_.metalnessMapTransform)),_.roughness.value=u.roughness,u.roughnessMap&&(_.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,_.roughnessMapTransform)),u.envMap&&(_.envMapIntensity.value=u.envMapIntensity)}function m(_,u,S){_.ior.value=u.ior,u.sheen>0&&(_.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),_.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(_.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,_.sheenColorMapTransform)),u.sheenRoughnessMap&&(_.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,_.sheenRoughnessMapTransform))),u.clearcoat>0&&(_.clearcoat.value=u.clearcoat,_.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(_.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,_.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(_.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===en&&_.clearcoatNormalScale.value.negate())),u.dispersion>0&&(_.dispersion.value=u.dispersion),u.iridescence>0&&(_.iridescence.value=u.iridescence,_.iridescenceIOR.value=u.iridescenceIOR,_.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(_.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,_.iridescenceMapTransform)),u.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),u.transmission>0&&(_.transmission.value=u.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(_.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,_.transmissionMapTransform)),_.thickness.value=u.thickness,u.thicknessMap&&(_.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=u.attenuationDistance,_.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(_.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(_.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=u.specularIntensity,_.specularColor.value.copy(u.specularColor),u.specularColorMap&&(_.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,_.specularColorMapTransform)),u.specularIntensityMap&&(_.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,_.specularIntensityMapTransform))}function T(_,u){u.matcap&&(_.matcap.value=u.matcap)}function A(_,u){let S=t.get(u).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let y=b.program;n.uniformBlockBinding(S,y)}function c(S,b){let y=s[S.id];y===void 0&&(T(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",_));let L=b.program;n.updateUBOMapping(S,L);let P=t.render.frame;r[S.id]!==P&&(f(S),r[S.id]=P)}function h(S){let b=d();S.__bindingPointIndex=b;let y=i.createBuffer(),L=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],y=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let P=0,D=y.length;P<D;P++){let p=Array.isArray(y[P])?y[P]:[y[P]];for(let g=0,x=p.length;g<x;g++){let v=p[g];if(m(v,P,g,L)===!0){let E=v.__offset,z=Array.isArray(v.value)?v.value:[v.value],w=0;for(let N=0;N<z.length;N++){let I=z[N],k=A(I);typeof I=="number"||typeof I=="boolean"?(v.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,E+w,v.__data)):I.isMatrix3?(v.__data[0]=I.elements[0],v.__data[1]=I.elements[1],v.__data[2]=I.elements[2],v.__data[3]=0,v.__data[4]=I.elements[3],v.__data[5]=I.elements[4],v.__data[6]=I.elements[5],v.__data[7]=0,v.__data[8]=I.elements[6],v.__data[9]=I.elements[7],v.__data[10]=I.elements[8],v.__data[11]=0):(I.toArray(v.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,b,y,L){let P=S.value,D=b+"_"+y;if(L[D]===void 0)return typeof P=="number"||typeof P=="boolean"?L[D]=P:L[D]=P.clone(),!0;{let p=L[D];if(typeof P=="number"||typeof P=="boolean"){if(p!==P)return L[D]=P,!0}else if(p.equals(P)===!1)return p.copy(P),!0}return!1}function T(S){let b=S.uniforms,y=0,L=16;for(let D=0,p=b.length;D<p;D++){let g=Array.isArray(b[D])?b[D]:[b[D]];for(let x=0,v=g.length;x<v;x++){let E=g[x],z=Array.isArray(E.value)?E.value:[E.value];for(let w=0,N=z.length;w<N;w++){let I=z[w],k=A(I),G=y%L,H=G%k.boundary,Z=G+H;y+=H,Z!==0&&L-Z<k.storage&&(y+=L-Z),E.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=k.storage}}}let P=y%L;return P>0&&(y+=L-P),S.__size=y,S.__cache={},this}function A(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function _(S){let b=S.target;b.removeEventListener("dispose",_);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var ia=class{constructor(t={}){let{canvas:e=jl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let T=new Uint32Array(4),A=new Int32Array(4),_=null,u=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,L=!1;this._outputColorSpace=Ze;let P=0,D=0,p=null,g=-1,x=null,v=new _e,E=new _e,z=null,w=new oe(0),N=0,I=e.width,k=e.height,G=1,H=null,Z=null,K=new _e(0,0,I,k),F=new _e(0,0,I,k),q=!1,Q=new vs,nt=!1,it=!1,W=new xe,j=new ft,st=new _e,M={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function U(){return p===null?G:1}let R=n;function et(O,pt){return e.getContext(O,pt)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),R===null){let pt="webgl2";if(R=et(pt,O),R===null)throw et(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let rt,Y,J,$,ct,ut,xt,At,B,C,ot,gt,Et,yt,Qt,It,te,at,Ut,Rt,Tt,Vt,Nt,ne;function lt(){rt=new Kp(R),rt.init(),Vt=new C0(R,rt),Y=new qp(R,rt,t,Vt),J=new A0(R,rt),Y.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),$=new em(R),ct=new p0,ut=new R0(R,rt,J,ct,Y,Vt,$),xt=new Yp(y),At=new jp(y),B=new af(R),Nt=new Gp(R,B),C=new Qp(R,B,$,Nt),ot=new im(R,C,B,$),Ut=new nm(R,Y,ut),It=new Xp(ct),gt=new d0(y,xt,At,rt,Y,Nt,It),Et=new D0(y,ct),yt=new g0,Qt=new b0(rt),at=new Vp(y,xt,At,J,ot,m,l),te=new E0(y,ot,Y),ne=new U0(R,$,Y,J),Rt=new Wp(R,rt,$),Tt=new tm(R,rt,$),$.programs=gt.programs,y.capabilities=Y,y.extensions=rt,y.properties=ct,y.renderLists=yt,y.shadowMap=te,y.state=J,y.info=$}lt();let Ft=new Sc(y,R);this.xr=Ft,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let O=rt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=rt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(O){O!==void 0&&(G=O,this.setSize(I,k,!1))},this.getSize=function(O){return O.set(I,k)},this.setSize=function(O,pt,Mt=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=O,k=pt,e.width=Math.floor(O*G),e.height=Math.floor(pt*G),Mt===!0&&(e.style.width=O+"px",e.style.height=pt+"px"),this.setViewport(0,0,O,pt)},this.getDrawingBufferSize=function(O){return O.set(I*G,k*G).floor()},this.setDrawingBufferSize=function(O,pt,Mt){I=O,k=pt,G=Mt,e.width=Math.floor(O*Mt),e.height=Math.floor(pt*Mt),this.setViewport(0,0,O,pt)},this.getCurrentViewport=function(O){return O.copy(v)},this.getViewport=function(O){return O.copy(K)},this.setViewport=function(O,pt,Mt,bt){O.isVector4?K.set(O.x,O.y,O.z,O.w):K.set(O,pt,Mt,bt),J.viewport(v.copy(K).multiplyScalar(G).round())},this.getScissor=function(O){return O.copy(F)},this.setScissor=function(O,pt,Mt,bt){O.isVector4?F.set(O.x,O.y,O.z,O.w):F.set(O,pt,Mt,bt),J.scissor(E.copy(F).multiplyScalar(G).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(O){J.setScissorTest(q=O)},this.setOpaqueSort=function(O){H=O},this.setTransparentSort=function(O){Z=O},this.getClearColor=function(O){return O.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(O=!0,pt=!0,Mt=!0){let bt=0;if(O){let mt=!1;if(p!==null){let zt=p.texture.format;mt=zt===wo||zt===So||zt===bo}if(mt){let zt=p.texture.type,$t=zt===Tn||zt===kn||zt===_s||zt===ys||zt===yo||zt===Mo,tt=at.getClearColor(),dt=at.getClearAlpha(),_t=tt.r,Bt=tt.g,Dt=tt.b;$t?(T[0]=_t,T[1]=Bt,T[2]=Dt,T[3]=dt,R.clearBufferuiv(R.COLOR,0,T)):(A[0]=_t,A[1]=Bt,A[2]=Dt,A[3]=dt,R.clearBufferiv(R.COLOR,0,A))}else bt|=R.COLOR_BUFFER_BIT}pt&&(bt|=R.DEPTH_BUFFER_BIT),Mt&&(bt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),at.dispose(),yt.dispose(),Qt.dispose(),ct.dispose(),xt.dispose(),At.dispose(),ot.dispose(),Nt.dispose(),ne.dispose(),gt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Ct),Ft.removeEventListener("sessionend",Zt),Gt.stop()};function kt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let O=$.autoReset,pt=te.enabled,Mt=te.autoUpdate,bt=te.needsUpdate,mt=te.type;lt(),$.autoReset=O,te.enabled=pt,te.autoUpdate=Mt,te.needsUpdate=bt,te.type=mt}function Lt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function X(O){let pt=O.target;pt.removeEventListener("dispose",X),ht(pt)}function ht(O){vt(O),ct.remove(O)}function vt(O){let pt=ct.get(O).programs;pt!==void 0&&(pt.forEach(function(Mt){gt.releaseProgram(Mt)}),O.isShaderMaterial&&gt.releaseShaderCache(O))}this.renderBufferDirect=function(O,pt,Mt,bt,mt,zt){pt===null&&(pt=M);let $t=mt.isMesh&&mt.matrixWorld.determinant()<0,tt=Jt(O,pt,Mt,bt,mt);J.setMaterial(bt,$t);let dt=Mt.index,_t=1;if(bt.wireframe===!0){if(dt=C.getWireframeAttribute(Mt),dt===void 0)return;_t=2}let Bt=Mt.drawRange,Dt=Mt.attributes.position,Yt=Bt.start*_t,le=(Bt.start+Bt.count)*_t;zt!==null&&(Yt=Math.max(Yt,zt.start*_t),le=Math.min(le,(zt.start+zt.count)*_t)),dt!==null?(Yt=Math.max(Yt,0),le=Math.min(le,dt.count)):Dt!=null&&(Yt=Math.max(Yt,0),le=Math.min(le,Dt.count));let be=le-Yt;if(be<0||be===1/0)return;Nt.setup(mt,bt,tt,Mt,dt);let ye,Se=Rt;if(dt!==null&&(ye=B.get(dt),Se=Tt,Se.setIndex(ye)),mt.isMesh)bt.wireframe===!0?(J.setLineWidth(bt.wireframeLinewidth*U()),Se.setMode(R.LINES)):Se.setMode(R.TRIANGLES);else if(mt.isLine){let ie=bt.linewidth;ie===void 0&&(ie=1),J.setLineWidth(ie*U()),mt.isLineSegments?Se.setMode(R.LINES):mt.isLineLoop?Se.setMode(R.LINE_LOOP):Se.setMode(R.LINE_STRIP)}else mt.isPoints?Se.setMode(R.POINTS):mt.isSprite&&Se.setMode(R.TRIANGLES);if(mt.isBatchedMesh)if(mt._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount,mt._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Se.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let ie=mt._multiDrawStarts,Ae=mt._multiDrawCounts,ae=mt._multiDrawCount,ve=dt?B.get(dt).bytesPerElement:1,Le=ct.get(bt).currentProgram.getUniforms();for(let se=0;se<ae;se++)Le.setValue(R,"_gl_DrawID",se),Se.render(ie[se]/ve,Ae[se])}else if(mt.isInstancedMesh)Se.renderInstances(Yt,be,mt.count);else if(Mt.isInstancedBufferGeometry){let ie=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Ae=Math.min(Mt.instanceCount,ie);Se.renderInstances(Yt,be,Ae)}else Se.render(Yt,be)};function wt(O,pt,Mt){O.transparent===!0&&O.side===En&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,He(O,pt,Mt),O.side=ei,O.needsUpdate=!0,He(O,pt,Mt),O.side=En):He(O,pt,Mt)}this.compile=function(O,pt,Mt=null){Mt===null&&(Mt=O),u=Qt.get(Mt),u.init(pt),b.push(u),Mt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(pt.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),O!==Mt&&O.traverseVisible(function(mt){mt.isLight&&mt.layers.test(pt.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),u.setupLights();let bt=new Set;return O.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let zt=mt.material;if(zt)if(Array.isArray(zt))for(let $t=0;$t<zt.length;$t++){let tt=zt[$t];wt(tt,Mt,mt),bt.add(tt)}else wt(zt,Mt,mt),bt.add(zt)}),u=b.pop(),bt},this.compileAsync=function(O,pt,Mt=null){let bt=this.compile(O,pt,Mt);return new Promise(mt=>{function zt(){if(bt.forEach(function($t){ct.get($t).currentProgram.isReady()&&bt.delete($t)}),bt.size===0){mt(O);return}setTimeout(zt,10)}rt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let St=null;function Ot(O){St&&St(O)}function Ct(){Gt.stop()}function Zt(){Gt.start()}let Gt=new wh;Gt.setAnimationLoop(Ot),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(O){St=O,Ft.setAnimationLoop(O),O===null?Gt.stop():Gt.start()},Ft.addEventListener("sessionstart",Ct),Ft.addEventListener("sessionend",Zt),this.render=function(O,pt){if(pt!==void 0&&pt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(pt),pt=Ft.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,pt,p),u=Qt.get(O,b.length),u.init(pt),b.push(u),W.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),Q.setFromProjectionMatrix(W,Dn,pt.reversedDepth),it=this.localClippingEnabled,nt=It.init(this.clippingPlanes,it),_=yt.get(O,S.length),_.init(),S.push(_),Ft.enabled===!0&&Ft.isPresenting===!0){let zt=y.xr.getDepthSensingMesh();zt!==null&&ee(zt,pt,-1/0,y.sortObjects)}ee(O,pt,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(H,Z),V=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,V&&at.addToRenderList(_,O),this.info.render.frame++,nt===!0&&It.beginShadows();let Mt=u.state.shadowsArray;te.render(Mt,O,pt),nt===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();let bt=_.opaque,mt=_.transmissive;if(u.setupLights(),pt.isArrayCamera){let zt=pt.cameras;if(mt.length>0)for(let $t=0,tt=zt.length;$t<tt;$t++){let dt=zt[$t];De(bt,mt,O,dt)}V&&at.render(O);for(let $t=0,tt=zt.length;$t<tt;$t++){let dt=zt[$t];re(_,O,dt,dt.viewport)}}else mt.length>0&&De(bt,mt,O,pt),V&&at.render(O),re(_,O,pt);p!==null&&D===0&&(ut.updateMultisampleRenderTarget(p),ut.updateRenderTargetMipmap(p)),O.isScene===!0&&O.onAfterRender(y,O,pt),Nt.resetDefaultState(),g=-1,x=null,b.pop(),b.length>0?(u=b[b.length-1],nt===!0&&It.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function ee(O,pt,Mt,bt){if(O.visible===!1)return;if(O.layers.test(pt.layers)){if(O.isGroup)Mt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(pt);else if(O.isLight)u.pushLight(O),O.castShadow&&u.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||Q.intersectsSprite(O)){bt&&st.setFromMatrixPosition(O.matrixWorld).applyMatrix4(W);let $t=ot.update(O),tt=O.material;tt.visible&&_.push(O,$t,tt,Mt,st.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||Q.intersectsObject(O))){let $t=ot.update(O),tt=O.material;if(bt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),st.copy(O.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),st.copy($t.boundingSphere.center)),st.applyMatrix4(O.matrixWorld).applyMatrix4(W)),Array.isArray(tt)){let dt=$t.groups;for(let _t=0,Bt=dt.length;_t<Bt;_t++){let Dt=dt[_t],Yt=tt[Dt.materialIndex];Yt&&Yt.visible&&_.push(O,$t,Yt,Mt,st.z,Dt)}}else tt.visible&&_.push(O,$t,tt,Mt,st.z,null)}}let zt=O.children;for(let $t=0,tt=zt.length;$t<tt;$t++)ee(zt[$t],pt,Mt,bt)}function re(O,pt,Mt,bt){let mt=O.opaque,zt=O.transmissive,$t=O.transparent;u.setupLightsView(Mt),nt===!0&&It.setGlobalState(y.clippingPlanes,Mt),bt&&J.viewport(v.copy(bt)),mt.length>0&&Ee(mt,pt,Mt),zt.length>0&&Ee(zt,pt,Mt),$t.length>0&&Ee($t,pt,Mt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function De(O,pt,Mt,bt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[bt.id]===void 0&&(u.state.transmissionRenderTarget[bt.id]=new pn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Hn:Tn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let zt=u.state.transmissionRenderTarget[bt.id],$t=bt.viewport||v;zt.setSize($t.z*y.transmissionResolutionScale,$t.w*y.transmissionResolutionScale);let tt=y.getRenderTarget(),dt=y.getActiveCubeFace(),_t=y.getActiveMipmapLevel();y.setRenderTarget(zt),y.getClearColor(w),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),V&&at.render(Mt);let Bt=y.toneMapping;y.toneMapping=ci;let Dt=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),u.setupLightsView(bt),nt===!0&&It.setGlobalState(y.clippingPlanes,bt),Ee(O,Mt,bt),ut.updateMultisampleRenderTarget(zt),ut.updateRenderTargetMipmap(zt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let le=0,be=pt.length;le<be;le++){let ye=pt[le],Se=ye.object,ie=ye.geometry,Ae=ye.material,ae=ye.group;if(Ae.side===En&&Se.layers.test(bt.layers)){let ve=Ae.side;Ae.side=en,Ae.needsUpdate=!0,Fe(Se,Mt,bt,ie,Ae,ae),Ae.side=ve,Ae.needsUpdate=!0,Yt=!0}}Yt===!0&&(ut.updateMultisampleRenderTarget(zt),ut.updateRenderTargetMipmap(zt))}y.setRenderTarget(tt,dt,_t),y.setClearColor(w,N),Dt!==void 0&&(bt.viewport=Dt),y.toneMapping=Bt}function Ee(O,pt,Mt){let bt=pt.isScene===!0?pt.overrideMaterial:null;for(let mt=0,zt=O.length;mt<zt;mt++){let $t=O[mt],tt=$t.object,dt=$t.geometry,_t=$t.group,Bt=$t.material;Bt.allowOverride===!0&&bt!==null&&(Bt=bt),tt.layers.test(Mt.layers)&&Fe(tt,pt,Mt,dt,Bt,_t)}}function Fe(O,pt,Mt,bt,mt,zt){O.onBeforeRender(y,pt,Mt,bt,mt,zt),O.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),mt.onBeforeRender(y,pt,Mt,bt,O,zt),mt.transparent===!0&&mt.side===En&&mt.forceSinglePass===!1?(mt.side=en,mt.needsUpdate=!0,y.renderBufferDirect(Mt,pt,bt,mt,O,zt),mt.side=ei,mt.needsUpdate=!0,y.renderBufferDirect(Mt,pt,bt,mt,O,zt),mt.side=En):y.renderBufferDirect(Mt,pt,bt,mt,O,zt),O.onAfterRender(y,pt,Mt,bt,mt,zt)}function He(O,pt,Mt){pt.isScene!==!0&&(pt=M);let bt=ct.get(O),mt=u.state.lights,zt=u.state.shadowsArray,$t=mt.state.version,tt=gt.getParameters(O,mt.state,zt,pt,Mt),dt=gt.getProgramCacheKey(tt),_t=bt.programs;bt.environment=O.isMeshStandardMaterial?pt.environment:null,bt.fog=pt.fog,bt.envMap=(O.isMeshStandardMaterial?At:xt).get(O.envMap||bt.environment),bt.envMapRotation=bt.environment!==null&&O.envMap===null?pt.environmentRotation:O.envMapRotation,_t===void 0&&(O.addEventListener("dispose",X),_t=new Map,bt.programs=_t);let Bt=_t.get(dt);if(Bt!==void 0){if(bt.currentProgram===Bt&&bt.lightsStateVersion===$t)return ze(O,tt),Bt}else tt.uniforms=gt.getUniforms(O),O.onBeforeCompile(tt,y),Bt=gt.acquireProgram(tt,dt),_t.set(dt,Bt),bt.uniforms=tt.uniforms;let Dt=bt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Dt.clippingPlanes=It.uniform),ze(O,tt),bt.needsLights=Mn(O),bt.lightsStateVersion=$t,bt.needsLights&&(Dt.ambientLightColor.value=mt.state.ambient,Dt.lightProbe.value=mt.state.probe,Dt.directionalLights.value=mt.state.directional,Dt.directionalLightShadows.value=mt.state.directionalShadow,Dt.spotLights.value=mt.state.spot,Dt.spotLightShadows.value=mt.state.spotShadow,Dt.rectAreaLights.value=mt.state.rectArea,Dt.ltc_1.value=mt.state.rectAreaLTC1,Dt.ltc_2.value=mt.state.rectAreaLTC2,Dt.pointLights.value=mt.state.point,Dt.pointLightShadows.value=mt.state.pointShadow,Dt.hemisphereLights.value=mt.state.hemi,Dt.directionalShadowMap.value=mt.state.directionalShadowMap,Dt.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,Dt.spotShadowMap.value=mt.state.spotShadowMap,Dt.spotLightMatrix.value=mt.state.spotLightMatrix,Dt.spotLightMap.value=mt.state.spotLightMap,Dt.pointShadowMap.value=mt.state.pointShadowMap,Dt.pointShadowMatrix.value=mt.state.pointShadowMatrix),bt.currentProgram=Bt,bt.uniformsList=null,Bt}function Ie(O){if(O.uniformsList===null){let pt=O.currentProgram.getUniforms();O.uniformsList=Es.seqWithValue(pt.seq,O.uniforms)}return O.uniformsList}function ze(O,pt){let Mt=ct.get(O);Mt.outputColorSpace=pt.outputColorSpace,Mt.batching=pt.batching,Mt.batchingColor=pt.batchingColor,Mt.instancing=pt.instancing,Mt.instancingColor=pt.instancingColor,Mt.instancingMorph=pt.instancingMorph,Mt.skinning=pt.skinning,Mt.morphTargets=pt.morphTargets,Mt.morphNormals=pt.morphNormals,Mt.morphColors=pt.morphColors,Mt.morphTargetsCount=pt.morphTargetsCount,Mt.numClippingPlanes=pt.numClippingPlanes,Mt.numIntersection=pt.numClipIntersection,Mt.vertexAlphas=pt.vertexAlphas,Mt.vertexTangents=pt.vertexTangents,Mt.toneMapping=pt.toneMapping}function Jt(O,pt,Mt,bt,mt){pt.isScene!==!0&&(pt=M),ut.resetTextureUnits();let zt=pt.fog,$t=bt.isMeshStandardMaterial?pt.environment:null,tt=p===null?y.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:ii,dt=(bt.isMeshStandardMaterial?At:xt).get(bt.envMap||$t),_t=bt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Bt=!!Mt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),Dt=!!Mt.morphAttributes.position,Yt=!!Mt.morphAttributes.normal,le=!!Mt.morphAttributes.color,be=ci;bt.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&(be=y.toneMapping);let ye=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,Se=ye!==void 0?ye.length:0,ie=ct.get(bt),Ae=u.state.lights;if(nt===!0&&(it===!0||O!==x)){let Ne=O===x&&bt.id===g;It.setState(bt,O,Ne)}let ae=!1;bt.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Ae.state.version||ie.outputColorSpace!==tt||mt.isBatchedMesh&&ie.batching===!1||!mt.isBatchedMesh&&ie.batching===!0||mt.isBatchedMesh&&ie.batchingColor===!0&&mt.colorTexture===null||mt.isBatchedMesh&&ie.batchingColor===!1&&mt.colorTexture!==null||mt.isInstancedMesh&&ie.instancing===!1||!mt.isInstancedMesh&&ie.instancing===!0||mt.isSkinnedMesh&&ie.skinning===!1||!mt.isSkinnedMesh&&ie.skinning===!0||mt.isInstancedMesh&&ie.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&ie.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&ie.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&ie.instancingMorph===!1&&mt.morphTexture!==null||ie.envMap!==dt||bt.fog===!0&&ie.fog!==zt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==It.numPlanes||ie.numIntersection!==It.numIntersection)||ie.vertexAlphas!==_t||ie.vertexTangents!==Bt||ie.morphTargets!==Dt||ie.morphNormals!==Yt||ie.morphColors!==le||ie.toneMapping!==be||ie.morphTargetsCount!==Se)&&(ae=!0):(ae=!0,ie.__version=bt.version);let ve=ie.currentProgram;ae===!0&&(ve=He(bt,pt,mt));let Le=!1,se=!1,Me=!1,he=ve.getUniforms(),ke=ie.uniforms;if(J.useProgram(ve.program)&&(Le=!0,se=!0,Me=!0),bt.id!==g&&(g=bt.id,se=!0),Le||x!==O){J.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),he.setValue(R,"projectionMatrix",O.projectionMatrix),he.setValue(R,"viewMatrix",O.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(R,j.setFromMatrixPosition(O.matrixWorld)),Y.logarithmicDepthBuffer&&he.setValue(R,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&he.setValue(R,"isOrthographic",O.isOrthographicCamera===!0),x!==O&&(x=O,se=!0,Me=!0)}if(mt.isSkinnedMesh){he.setOptional(R,mt,"bindMatrix"),he.setOptional(R,mt,"bindMatrixInverse");let Ne=mt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),he.setValue(R,"boneTexture",Ne.boneTexture,ut))}mt.isBatchedMesh&&(he.setOptional(R,mt,"batchingTexture"),he.setValue(R,"batchingTexture",mt._matricesTexture,ut),he.setOptional(R,mt,"batchingIdTexture"),he.setValue(R,"batchingIdTexture",mt._indirectTexture,ut),he.setOptional(R,mt,"batchingColorTexture"),mt._colorsTexture!==null&&he.setValue(R,"batchingColorTexture",mt._colorsTexture,ut));let Xe=Mt.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Ut.update(mt,Mt,ve),(se||ie.receiveShadow!==mt.receiveShadow)&&(ie.receiveShadow=mt.receiveShadow,he.setValue(R,"receiveShadow",mt.receiveShadow)),bt.isMeshGouraudMaterial&&bt.envMap!==null&&(ke.envMap.value=dt,ke.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),bt.isMeshStandardMaterial&&bt.envMap===null&&pt.environment!==null&&(ke.envMapIntensity.value=pt.environmentIntensity),se&&(he.setValue(R,"toneMappingExposure",y.toneMappingExposure),ie.needsLights&&ge(ke,Me),zt&&bt.fog===!0&&Et.refreshFogUniforms(ke,zt),Et.refreshMaterialUniforms(ke,bt,G,k,u.state.transmissionRenderTarget[O.id]),Es.upload(R,Ie(ie),ke,ut)),bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(Es.upload(R,Ie(ie),ke,ut),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&he.setValue(R,"center",mt.center),he.setValue(R,"modelViewMatrix",mt.modelViewMatrix),he.setValue(R,"normalMatrix",mt.normalMatrix),he.setValue(R,"modelMatrix",mt.matrixWorld),bt.isShaderMaterial||bt.isRawShaderMaterial){let Ne=bt.uniformsGroups;for(let Ve=0,Xn=Ne.length;Ve<Xn;Ve++){let Yn=Ne[Ve];ne.update(Yn,ve),ne.bind(Yn,ve)}}return ve}function ge(O,pt){O.ambientLightColor.needsUpdate=pt,O.lightProbe.needsUpdate=pt,O.directionalLights.needsUpdate=pt,O.directionalLightShadows.needsUpdate=pt,O.pointLights.needsUpdate=pt,O.pointLightShadows.needsUpdate=pt,O.spotLights.needsUpdate=pt,O.spotLightShadows.needsUpdate=pt,O.rectAreaLights.needsUpdate=pt,O.hemisphereLights.needsUpdate=pt}function Mn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(O,pt,Mt){let bt=ct.get(O);bt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),ct.get(O.texture).__webglTexture=pt,ct.get(O.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Mt,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,pt){let Mt=ct.get(O);Mt.__webglFramebuffer=pt,Mt.__useDefaultFramebuffer=pt===void 0};let Cn=R.createFramebuffer();this.setRenderTarget=function(O,pt=0,Mt=0){p=O,P=pt,D=Mt;let bt=!0,mt=null,zt=!1,$t=!1;if(O){let dt=ct.get(O);if(dt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(R.FRAMEBUFFER,null),bt=!1;else if(dt.__webglFramebuffer===void 0)ut.setupRenderTarget(O);else if(dt.__hasExternalTextures)ut.rebindTextures(O,ct.get(O.texture).__webglTexture,ct.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Dt=O.depthTexture;if(dt.__boundDepthTexture!==Dt){if(Dt!==null&&ct.has(Dt)&&(O.width!==Dt.image.width||O.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(O)}}let _t=O.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&($t=!0);let Bt=ct.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Bt[pt])?mt=Bt[pt][Mt]:mt=Bt[pt],zt=!0):O.samples>0&&ut.useMultisampledRTT(O)===!1?mt=ct.get(O).__webglMultisampledFramebuffer:Array.isArray(Bt)?mt=Bt[Mt]:mt=Bt,v.copy(O.viewport),E.copy(O.scissor),z=O.scissorTest}else v.copy(K).multiplyScalar(G).floor(),E.copy(F).multiplyScalar(G).floor(),z=q;if(Mt!==0&&(mt=Cn),J.bindFramebuffer(R.FRAMEBUFFER,mt)&&bt&&J.drawBuffers(O,mt),J.viewport(v),J.scissor(E),J.setScissorTest(z),zt){let dt=ct.get(O.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+pt,dt.__webglTexture,Mt)}else if($t){let dt=pt;for(let _t=0;_t<O.textures.length;_t++){let Bt=ct.get(O.textures[_t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+_t,Bt.__webglTexture,Mt,dt)}}else if(O!==null&&Mt!==0){let dt=ct.get(O.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dt.__webglTexture,Mt)}g=-1},this.readRenderTargetPixels=function(O,pt,Mt,bt,mt,zt,$t,tt=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=ct.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$t!==void 0&&(dt=dt[$t]),dt){J.bindFramebuffer(R.FRAMEBUFFER,dt);try{let _t=O.textures[tt],Bt=_t.format,Dt=_t.type;if(!Y.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=O.width-bt&&Mt>=0&&Mt<=O.height-mt&&(O.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+tt),R.readPixels(pt,Mt,bt,mt,Vt.convert(Bt),Vt.convert(Dt),zt))}finally{let _t=p!==null?ct.get(p).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(O,pt,Mt,bt,mt,zt,$t,tt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=ct.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$t!==void 0&&(dt=dt[$t]),dt)if(pt>=0&&pt<=O.width-bt&&Mt>=0&&Mt<=O.height-mt){J.bindFramebuffer(R.FRAMEBUFFER,dt);let _t=O.textures[tt],Bt=_t.format,Dt=_t.type;if(!Y.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.bufferData(R.PIXEL_PACK_BUFFER,zt.byteLength,R.STREAM_READ),O.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+tt),R.readPixels(pt,Mt,bt,mt,Vt.convert(Bt),Vt.convert(Dt),0);let le=p!==null?ct.get(p).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,le);let be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Kl(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,zt),R.deleteBuffer(Yt),R.deleteSync(be),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,pt=null,Mt=0){let bt=Math.pow(2,-Mt),mt=Math.floor(O.image.width*bt),zt=Math.floor(O.image.height*bt),$t=pt!==null?pt.x:0,tt=pt!==null?pt.y:0;ut.setTexture2D(O,0),R.copyTexSubImage2D(R.TEXTURE_2D,Mt,0,0,$t,tt,mt,zt),J.unbindTexture()};let gn=R.createFramebuffer(),Ke=R.createFramebuffer();this.copyTextureToTexture=function(O,pt,Mt=null,bt=null,mt=0,zt=null){zt===null&&(mt!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),zt=mt,mt=0):zt=0);let $t,tt,dt,_t,Bt,Dt,Yt,le,be,ye=O.isCompressedTexture?O.mipmaps[zt]:O.image;if(Mt!==null)$t=Mt.max.x-Mt.min.x,tt=Mt.max.y-Mt.min.y,dt=Mt.isBox3?Mt.max.z-Mt.min.z:1,_t=Mt.min.x,Bt=Mt.min.y,Dt=Mt.isBox3?Mt.min.z:0;else{let Xe=Math.pow(2,-mt);$t=Math.floor(ye.width*Xe),tt=Math.floor(ye.height*Xe),O.isDataArrayTexture?dt=ye.depth:O.isData3DTexture?dt=Math.floor(ye.depth*Xe):dt=1,_t=0,Bt=0,Dt=0}bt!==null?(Yt=bt.x,le=bt.y,be=bt.z):(Yt=0,le=0,be=0);let Se=Vt.convert(pt.format),ie=Vt.convert(pt.type),Ae;pt.isData3DTexture?(ut.setTexture3D(pt,0),Ae=R.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(ut.setTexture2DArray(pt,0),Ae=R.TEXTURE_2D_ARRAY):(ut.setTexture2D(pt,0),Ae=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,pt.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,pt.unpackAlignment);let ae=R.getParameter(R.UNPACK_ROW_LENGTH),ve=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Le=R.getParameter(R.UNPACK_SKIP_PIXELS),se=R.getParameter(R.UNPACK_SKIP_ROWS),Me=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,_t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Bt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Dt);let he=O.isDataArrayTexture||O.isData3DTexture,ke=pt.isDataArrayTexture||pt.isData3DTexture;if(O.isDepthTexture){let Xe=ct.get(O),Ne=ct.get(pt),Ve=ct.get(Xe.__renderTarget),Xn=ct.get(Ne.__renderTarget);J.bindFramebuffer(R.READ_FRAMEBUFFER,Ve.__webglFramebuffer),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Yn=0;Yn<dt;Yn++)he&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(O).__webglTexture,mt,Dt+Yn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(pt).__webglTexture,zt,be+Yn)),R.blitFramebuffer(_t,Bt,$t,tt,Yt,le,$t,tt,R.DEPTH_BUFFER_BIT,R.NEAREST);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(mt!==0||O.isRenderTargetTexture||ct.has(O)){let Xe=ct.get(O),Ne=ct.get(pt);J.bindFramebuffer(R.READ_FRAMEBUFFER,gn),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ke);for(let Ve=0;Ve<dt;Ve++)he?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,Dt+Ve):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xe.__webglTexture,mt),ke?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ne.__webglTexture,zt,be+Ve):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ne.__webglTexture,zt),mt!==0?R.blitFramebuffer(_t,Bt,$t,tt,Yt,le,$t,tt,R.COLOR_BUFFER_BIT,R.NEAREST):ke?R.copyTexSubImage3D(Ae,zt,Yt,le,be+Ve,_t,Bt,$t,tt):R.copyTexSubImage2D(Ae,zt,Yt,le,_t,Bt,$t,tt);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ke?O.isDataTexture||O.isData3DTexture?R.texSubImage3D(Ae,zt,Yt,le,be,$t,tt,dt,Se,ie,ye.data):pt.isCompressedArrayTexture?R.compressedTexSubImage3D(Ae,zt,Yt,le,be,$t,tt,dt,Se,ye.data):R.texSubImage3D(Ae,zt,Yt,le,be,$t,tt,dt,Se,ie,ye):O.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,zt,Yt,le,$t,tt,Se,ie,ye.data):O.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,zt,Yt,le,ye.width,ye.height,Se,ye.data):R.texSubImage2D(R.TEXTURE_2D,zt,Yt,le,$t,tt,Se,ie,ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Le),R.pixelStorei(R.UNPACK_SKIP_ROWS,se),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Me),zt===0&&pt.generateMipmaps&&R.generateMipmap(Ae),J.unbindTexture()},this.initRenderTarget=function(O){ct.get(O).__webglFramebuffer===void 0&&ut.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ut.setTextureCube(O,0):O.isData3DTexture?ut.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ut.setTexture2DArray(O,0):ut.setTexture2D(O,0),J.unbindTexture()},this.resetState=function(){P=0,D=0,p=null,J.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Ch=`#vivre{position:fixed;inset:0;z-index:3000;background:#0d1c24;color:#fff;font:15px/1.35 Overpass,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color-scheme:dark;-webkit-tap-highlight-color:transparent}
#vivre [hidden]{display:none!important}
#vivre .vc{position:absolute;inset:0;width:100%;height:100%;display:block;outline:0;cursor:grab;touch-action:none}#vivre .vc:active{cursor:grabbing}
#vivre .vfade{position:absolute;inset:0;background:#0d1c24;opacity:0;pointer-events:none;transition:opacity .5s}#vivre .vfade.on{opacity:1;transition:none}
#vivre button{font:600 15px Overpass,system-ui,sans-serif;color:#fff;border:0;cursor:pointer}#vivre button:focus-visible,#vivre .vprof:focus-visible,#vivre input:focus-visible{outline:3px solid #ff8cc4;outline-offset:2px}
#vivre svg{width:22px;height:22px;display:block}
#vivre .vtop,#vivre .vbas,#vivre .vregl{transition:opacity .6s,transform .6s}
#vivre .vtop{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:calc(14px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) 40px calc(18px + env(safe-area-inset-left));background:linear-gradient(#0d1c2499,#0d1c2400);pointer-events:none}
#vivre .vtop>*{pointer-events:auto}#vivre .vnom{padding-top:5px;text-shadow:0 1px 6px #0009;pointer-events:none}#vivre .vnom b{display:block;font-size:19px;font-weight:800;line-height:1.15;text-wrap:balance}#vivre .vsur{font-size:14px;opacity:.9}
#vivre .vbts{display:flex;gap:8px;flex:none}#vivre .vbts button{width:44px;height:44px;border-radius:50%;background:#0d1c2499;backdrop-filter:blur(8px);display:grid;place-items:center}#vivre .vbts button:hover,#vivre .vbts [aria-expanded=true]{background:#0d1c24e0}
#vivre .vregl{position:absolute;right:calc(16px + env(safe-area-inset-right));top:calc(68px + env(safe-area-inset-top));background:#0d1c24e6;backdrop-filter:blur(10px);border-radius:14px;padding:10px 14px 14px;min-width:236px}#vivre .vregl p{margin:8px 0 6px;font-size:13px;font-weight:600;color:#c4d3d6}
#vivre .vseg{display:flex;border-radius:10px;background:#ffffff1c;padding:3px;gap:3px}#vivre .vseg button{flex:1;min-height:40px;border-radius:8px;background:none;padding:0 10px}#vivre .vseg button[aria-pressed=true]{background:#fff;color:#13242e}
#vivre .vbas{position:absolute;left:0;right:0;bottom:0;padding:44px calc(18px + env(safe-area-inset-right)) calc(16px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left));background:linear-gradient(#0d1c2400,#0d1c24b8);display:grid;grid-template-columns:auto minmax(120px,1fr) auto;gap:10px 26px;align-items:center}
#vivre .vhud{display:flex;gap:20px}#vivre .vhud b{display:block;font-size:21px;font-weight:800;line-height:1.1;white-space:nowrap;font-variant-numeric:tabular-nums}#vivre .vhud span{font-size:13px;color:#dbe6e6;white-space:nowrap}
#vivre .vprof{position:relative;height:52px;cursor:pointer;touch-action:none;--p:0%}#vivre .vprof svg{width:100%;height:100%;border-radius:4px}
#vivre .vprof i{position:absolute;top:-4px;bottom:-2px;left:var(--p);width:3px;margin-left:-1.5px;border-radius:2px;background:#fff;box-shadow:0 0 4px #0008}
#vivre .vcmd{display:flex;gap:14px;align-items:center}#vivre .vplay{width:54px;height:54px;border-radius:50%;background:#d6127e;display:grid;place-items:center;flex:none}#vivre .vplay svg{width:26px;height:26px}#vivre .vplay:hover{background:#e92e94}
#vivre .vvit{display:block;width:190px}#vivre .vvt{display:flex;justify-content:space-between;align-items:baseline}#vivre .vv{font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}#vivre .vva{font-style:normal;font-size:14px;color:#dbe6e6}
#vivre input[type=range]{appearance:none;-webkit-appearance:none;width:100%;height:30px;margin:0;background:none;cursor:pointer;--p:30%;display:block}#vivre input::-webkit-slider-runnable-track{height:5px;border-radius:3px;background:linear-gradient(90deg,#ff5fae var(--p),#ffffff52 var(--p))}#vivre input::-moz-range-track{height:5px;border-radius:3px;background:linear-gradient(90deg,#ff5fae var(--p),#ffffff52 var(--p))}
#vivre input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-8.5px;border-radius:50%;background:#fff;box-shadow:0 1px 5px #0007}#vivre input::-moz-range-thumb{width:22px;height:22px;border:0;border-radius:50%;background:#fff}
#vivre.calme .vtop,#vivre.calme .vbas{opacity:0;pointer-events:none}#vivre.calme .vtop>*{pointer-events:none}#vivre.calme .vc{cursor:none}#vivre .vtop:focus-within,#vivre .vbas:has(:focus-visible){opacity:1}
#vivre .vlab{position:absolute;inset:0;pointer-events:none;overflow:hidden}#vivre .vlab div{position:absolute;left:0;top:0;text-align:center;white-space:nowrap;text-shadow:0 0 5px #0d1c24cc,0 1px 2px #0d1c24;padding-bottom:15px;font-size:13px;line-height:1.15}#vivre .vlab b{display:block;font-weight:600}#vivre .vlab span{font-size:12px;opacity:.92}#vivre .vlab div::after{content:"";position:absolute;left:50%;bottom:0;height:12px;width:1.5px;margin-left:-.75px;background:#fff;box-shadow:0 0 3px #0d1c24}
#vivre .vaide{position:absolute;left:50%;top:22%;transform:translateX(-50%);max-width:min(460px,86vw);text-align:center;background:#0d1c24cc;border-radius:12px;padding:11px 18px;opacity:0;transition:opacity .7s;pointer-events:none;text-wrap:balance}#vivre .vaide.on{opacity:1}
#vivre .vcharge{position:absolute;inset:0;background:#0d1c24;display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;padding:24px;transition:opacity .9s}#vivre .vcharge.off{opacity:0;pointer-events:none}#vivre .vcharge b{font-size:24px;font-weight:800;text-wrap:balance}#vivre .vmsg{color:#c4d3d6}#vivre .vjauge{width:min(280px,70vw);height:5px;border-radius:3px;background:#ffffff2b;overflow:hidden}#vivre .vjauge i{display:block;height:100%;width:0;background:#ff5fae;transition:width .3s}#vivre .vann{background:none;text-decoration:underline;min-height:44px;padding:0 16px;margin-top:8px}
#vivre .vfin{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);background:#0d1c24e6;backdrop-filter:blur(10px);border-radius:18px;padding:24px 30px;display:grid;gap:6px;text-align:center;justify-items:center}#vivre .vfin b{font-size:24px;font-weight:800}#vivre .vfin>div{display:flex;gap:10px;margin-top:12px}#vivre .vfin button{background:#d6127e;border-radius:10px;min-height:46px;padding:0 20px}#vivre .vfin button.g{background:#ffffff26}
@media (max-width:820px){#vivre .vbas{grid-template-columns:1fr;gap:10px;padding-top:56px;background:linear-gradient(#0d1c2400,#0d1c2499 28%,#0d1c24cc)}#vivre .vhud{justify-content:space-between;gap:10px}#vivre .vhud b{font-size:18px}#vivre .vprof{height:44px}#vivre .vvit{flex:1;width:auto}}
@media (max-width:560px){#vivre .vtop{flex-direction:column-reverse;gap:4px;padding-top:calc(10px + env(safe-area-inset-top))}#vivre .vbts{align-self:flex-end}#vivre .vregl{left:12px;right:12px;top:calc(60px + env(safe-area-inset-top));width:auto;max-width:none}#vivre .vnom{padding:0}#vivre .vnom b{font-size:17px;text-wrap:pretty}}
@media (max-height:500px){#vivre .vbas{grid-template-columns:auto minmax(100px,1fr) auto;padding-top:26px;gap:8px 18px}#vivre .vhud{gap:14px}#vivre .vhud b{font-size:16px}#vivre .vhud span{font-size:12px}#vivre .vprof{height:36px}#vivre .vvit{width:140px}#vivre .vplay{width:46px;height:46px}}
@media (prefers-reduced-motion:reduce){#vivre *{transition:none!important}}
@media (max-width:350px){#vivre .vseg button{padding:0 3px;font-size:14px}}
`;var Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),Pt=(i,t,e)=>i+(t-i)*e,Re=(i,t,e)=>(e=Kt((e-i)/(t-i),0,1),e*e*(3-2*e)),Xt=(i,t,e)=>{let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296},Ec=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s;return r=r*r*(3-2*r),o=o*o*(3-2*o),Pt(Pt(Xt(n,s,e),Xt(n+1,s,e),r),Pt(Xt(n,s+1,e),Xt(n+1,s+1,e),r),o)-.5},Si=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),As=async(i,t="deflate-raw")=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(t))).arrayBuffer());async function Ph(i){let{bounds:[[t,e],[n,s]],relief:r}=i,o=Math.PI/180,a=111320*Math.cos((t+n)/2*o),l=111320,c=(s-e)*a,h=(n-t)*l,d=X=>(X-e)*a-c/2,f=X=>h/2-(X-t)*l,[m,T]=r.n,A=await As(Si(r.h)),_=m*T,u=new Float32Array(_);{let X=new Int32Array(_);for(let ht=0,vt=0;ht<T;ht++)for(let wt=0;wt<m;wt++,vt++){let St=A[vt]|A[vt+_]<<8,Ot=St&1?-(St+1>>1):St>>1;X[vt]=vt?Ot+(wt?X[vt-1]:0)+(ht?X[vt-m]:0)-(wt&&ht?X[vt-m-1]:0):r.z,u[vt]=X[vt]/r.unit}}let S=1e9;for(let X=0;X<_;X++)u[X]<S&&(S=u[X]);for(let X=0;X<_;X++)u[X]-=S;let b=c/(m-1),y=h/(T-1),L=(X,ht,vt,wt,St)=>ht+.5*St*(vt-X+St*(2*X-5*ht+4*vt-wt+St*(3*(ht-vt)+wt-X))),P=(X,ht)=>{let vt=Kt((X+c/2)/b,1,m-3.001),wt=Kt((ht+h/2)/y,1,T-3.001),St=vt|0,Ot=wt|0,Ct=vt-St,Zt=wt-Ot,Gt=(Ot-1)*m+St-1,ee=re=>L(u[re],u[re+1],u[re+2],u[re+3],Ct);return L(ee(Gt),ee(Gt+m),ee(Gt+2*m),ee(Gt+3*m),Zt)},D=(X,ht)=>{let vt=Kt((X+c/2)/b,0,m-1.001),wt=Kt((ht+h/2)/y,0,T-1.001),St=vt|0,Ot=wt|0,Ct=vt-St,Zt=wt-Ot,Gt=Ot*m+St;return Pt(Pt(u[Gt],u[Gt+1],Ct),Pt(u[Gt+m],u[Gt+m+1],Ct),Zt)},p=(X,ht)=>Math.hypot(D(X+9,ht)-D(X-9,ht),D(X,ht+9)-D(X,ht-9))/18,g={trail:0,foot:1,road:2,major:3},x=[.55,.9,4.2,6.6],v=32,E=new Map,z=(X,ht)=>X*4096+ht,w=[],N=(X,ht,vt,wt,St,Ot)=>{let Ct=w.length/6;w.push(X,ht,vt,wt,St,Ot);let Zt=12,Gt=Math.floor((Math.min(X,vt)-Zt+c/2)/v),ee=Math.floor((Math.max(X,vt)+Zt+c/2)/v),re=Math.floor((Math.min(ht,wt)-Zt+h/2)/v),De=Math.floor((Math.max(ht,wt)+Zt+h/2)/v);for(let Ee=Gt;Ee<=ee;Ee++)for(let Fe=re;Fe<=De;Fe++){let He=z(Ee,Fe),Ie=E.get(He);Ie||E.set(He,Ie=[]),Ie.push(Ct)}},I=[];for(let X in i.vec)for(let ht of i.vec[X]){let vt=ht.map(wt=>[d(wt[1]),f(wt[0])]);I.push({k:g[X],p:vt});for(let wt=1;wt<vt.length;wt++)N(...vt[wt-1],...vt[wt],g[X],-1)}let k={d:99,k:-1,x:0,z:0,s:0},G=(X,ht,vt=12,wt=null)=>{k.d=vt,k.k=-1;let St=E.get(z(Math.floor((X+c/2)/v),Math.floor((ht+h/2)/v)));if(St)for(let Ot of St){let Ct=Ot*6;if(wt&&!wt(w[Ct+4],w[Ct+5]))continue;let Zt=w[Ct],Gt=w[Ct+1],ee=w[Ct+2]-Zt,re=w[Ct+3]-Gt,De=Kt(((X-Zt)*ee+(ht-Gt)*re)/(ee*ee+re*re||1),0,1),Ee=Zt+ee*De,Fe=Gt+re*De,He=Math.hypot(X-Ee,ht-Fe);He<k.d&&(k.d=He,k.k=w[Ct+4],k.x=Ee,k.z=Fe,k.s=w[Ct+5]<0?-1:w[Ct+5]+De)}return k},H=8,Z=i.bati.n,K=new Float32Array(Z*H),F=new Int32Array(Z),q=[],Q=100,nt=Math.ceil(c/Q),it=new Uint8Array(nt*Math.ceil(h/Q)),W=new Map;{let X=await As(Si(i.bati.d)),ht=[3,3,2,2,2,2],vt=ht.map(()=>new Int32Array(Z)),wt=0;ht.forEach((Ct,Zt)=>{for(let Gt=0;Gt<Ct;Gt++)for(let ee=0;ee<Z;ee++)vt[Zt][ee]|=X[wt++]<<8*Gt});let St=0,Ot=0;for(let Ct=0;Ct<Z;Ct++){let Zt=Jt=>Jt&1?-(Jt+1>>1):Jt>>1;St+=Zt(vt[0][Ct]),Ot+=Zt(vt[1][Ct]);let Gt=St/10-c/2,ee=Ot/10-h/2,re=vt[5][Ct],De=re&7,Ee=re>>3&7;De!==1?q.push({i:Ct,n:1,et:Ee}):q[q.length-1].n++;let Fe=q.length-1;F[Ct]=Fe,K.set([Gt,ee,vt[2][Ct]/10,vt[3][Ct]/10,vt[4][Ct]/4096*2*Math.PI,De<3?Ee>1?5.5:2.75:(re>>6)/4,Xt(Fe,1,5),De],Ct*H);let He=((ee+h/2)/Q|0)*nt+((Gt+c/2)/Q|0);De!==1&&it[He]<255&&it[He]++;let Ie=z((Gt+c/2)/128|0,(ee+h/2)/128|0),ze=W.get(Ie);ze||W.set(Ie,ze=[]),ze.push(Ct)}}let j=(X,ht)=>{let vt=0,wt=(X+c/2)/Q-.5,St=(ht+h/2)/Q-.5,Ot=Math.floor(wt),Ct=Math.floor(St),Zt=wt-Ot,Gt=St-Ct;for(let[ee,re,De]of[[Ot,Ct,(1-Zt)*(1-Gt)],[Ot+1,Ct,Zt*(1-Gt)],[Ot,Ct+1,(1-Zt)*Gt],[Ot+1,Ct+1,Zt*Gt]])vt+=De*Math.min(4,ee>=0&&re>=0&&ee<nt&&it[re*nt+ee]||0);return vt/4},st=(X,ht,vt,wt)=>{for(let St=Math.floor((X-vt+c/2)/128);St<=Math.floor((X+vt+c/2)/128);St++)for(let Ot=Math.floor((ht-vt+h/2)/128);Ot<=Math.floor((ht+vt+h/2)/128);Ot++){let Ct=W.get(z(St,Ot));if(Ct)for(let Zt of Ct)wt(Zt*H)}},M=(X,ht,vt)=>{let wt=Math.cos(K[X+4]),St=Math.sin(K[X+4]),Ot=ht-K[X],Ct=vt-K[X+1],Zt=Math.abs(Ot*wt+Ct*St)-K[X+2]/2,Gt=Math.abs(Ct*wt-Ot*St)-K[X+3]/2;return Zt>0&&Gt>0?Math.hypot(Zt,Gt):Math.max(Zt,Gt)},V=new Set,U=(X,ht,vt)=>{let wt=!1;return st(X,ht,70,St=>{!wt&&!V.has(St)&&M(St,X,ht)<vt&&(wt=!0)}),wt},R=X=>{let ht=q[X];if(ht.y===void 0){let vt=1e9,wt=-1e9;for(let St=ht.i;St<ht.i+ht.n;St++){let Ot=St*H,Ct=Math.cos(K[Ot+4]),Zt=Math.sin(K[Ot+4]);for(let[Gt,ee]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let re=D(K[Ot]+(Ct*Gt*K[Ot+2]-Zt*ee*K[Ot+3])/2,K[Ot+1]+(Zt*Gt*K[Ot+2]+Ct*ee*K[Ot+3])/2);vt=Math.min(vt,re),wt=Math.max(wt,re)}}ht.mn=vt,ht.mx=wt,ht.y=Math.max(Pt(vt,wt,.72),wt-1.4)+.25}return ht.y},et=new Map;q.forEach((X,ht)=>{let vt=X.i*H,wt=Math.hypot(K[vt+2],K[vt+3])/2+9;if(!(K[vt+7]>2))for(let St=Math.floor((K[vt]-wt)/32);St<=Math.floor((K[vt]+wt)/32);St++)for(let Ot=Math.floor((K[vt+1]-wt)/32);Ot<=Math.floor((K[vt+1]+wt)/32);Ot++){let Ct=z(St+2e3,Ot+2e3),Zt=et.get(Ct);Zt||et.set(Ct,Zt=[]),Zt.push(ht)}});let rt=(X,ht,vt)=>{let wt=et.get(z(Math.floor(X/32)+2e3,Math.floor(ht/32)+2e3));if(wt)for(let St of wt){let Ot=q[St],Ct=99;for(let ee=Ot.i;ee<Ot.i+Ot.n;ee++)Ct=Math.min(Ct,M(ee*H,X,ht));if(Ct>7)continue;let Zt=R(St)-.22,Gt=Math.max(0,Ct-1.3);vt=Math.min(vt,Zt+Gt*.5),vt<Zt&&(vt+=Math.min(1.2,Zt-vt)*(1-Re(1.2,5.5,Ct)))}return vt},Y=(X,ht)=>{let vt=90,wt=0,St=0,Ot=-1,Ct=Math.floor((X+c/2)/v),Zt=Math.floor((ht+h/2)/v);for(let Gt=Ct-2;Gt<=Ct+2;Gt++)for(let ee=Zt-2;ee<=Zt+2;ee++){let re=E.get(z(Gt,ee));if(re)for(let De of re){let Ee=De*6;if(w[Ee+4]<2||w[Ee+5]>=0)continue;let Fe=w[Ee],He=w[Ee+1],Ie=w[Ee+2]-Fe,ze=w[Ee+3]-He,Jt=Kt(((X-Fe)*Ie+(ht-He)*ze)/(Ie*Ie+ze*ze||1),0,1),ge=Math.hypot(X-Fe-Ie*Jt,ht-He-ze*Jt);ge<vt&&(vt=ge,wt=Fe+Ie*Jt,St=He+ze*Jt,Ot=w[Ee+4])}}return{d:vt,x:wt,z:St,k:Ot}},J=i.trail.pts,$=J.map(X=>[d(X[1]),f(X[0])]),ct=0,ut=[0];for(let X=1;X<$.length;X++)ut.push(ct+=Math.hypot($[X][0]-$[X-1][0],$[X][1]-$[X-1][1]));let xt=Math.floor(ct),At=new Float32Array(xt),B=new Float32Array(xt);for(let X=0,ht=0;X<xt;X++){for(;ht<ut.length-2&&ut[ht+1]<X;)ht++;let vt=(X-ut[ht])/(ut[ht+1]-ut[ht]||1);At[X]=Pt($[ht][0],$[ht+1][0],vt),B[X]=Pt($[ht][1],$[ht+1][1],vt)}let C=(X,ht)=>{let vt=Math.ceil(ht*2.5),wt=[],St=0;for(let Ct=-vt;Ct<=vt;Ct++)St+=wt[Ct+vt]=Math.exp(-Ct*Ct/(2*ht*ht));let Ot=new Float32Array(xt);for(let Ct=0;Ct<xt;Ct++){let Zt=0;for(let Gt=-vt;Gt<=vt;Gt++)Zt+=X[((Ct+Gt)%xt+xt)%xt]*wt[Gt+vt];Ot[Ct]=Zt/St}return Ot},ot=new Uint8Array(xt),gt=new Float32Array(xt);for(let X=0;X<xt;X++){let ht=G(At[X],B[X],9);ot[X]=ht.k<0?0:ht.k}for(let X=0;X<xt;){let ht=X;for(;ht<xt&&ot[ht]>=2==ot[X]>=2;)ht++;if(ot[X]>=2&&ht-X<14)for(let vt=X;vt<ht;vt++)ot[vt]=1;X=ht}for(let X=0;X<xt;X++)gt[X]=ot[X]===2?1.25:ot[X]===3?8.8:0;let Et=C(gt,7),yt=C(At,2.2),Qt=C(B,2.2);for(let X=0;X<xt;X++){let ht=(X+xt-1)%xt,vt=(X+1)%xt,wt=yt[vt]-yt[ht],St=Qt[vt]-Qt[ht],Ot=Math.hypot(wt,St)||1;At[X]=yt[X]-St/Ot*Et[X],B[X]=Qt[X]+wt/Ot*Et[X]}{let X=C(At,1.6),ht=C(B,1.6);At.set(X),B.set(ht)}for(let X=0;X<xt;X++)st(At[X],B[X],70,ht=>{M(ht,At[X],B[X])<.35&&V.add(ht)});let It=new Map;for(let X=0;X<xt;X++){let ht=z(Math.floor(At[X]/8)+2e3,Math.floor(B[X]/8)+2e3),vt=It.get(ht);vt||It.set(ht,vt=[]),vt.push(X)}let te=(X,ht,vt)=>{let wt=Math.floor(X/8)+2e3,St=Math.floor(ht/8)+2e3;for(let Ot=wt-1;Ot<=wt+1;Ot++)for(let Ct=St-1;Ct<=St+1;Ct++)for(let Zt of It.get(z(Ot,Ct))||[])if(Math.hypot(At[Zt]-X,B[Zt]-ht)<vt)return!0;return!1};for(let X=0;X<xt;X+=2){let ht=(X+2)%xt;ot[X]<2&&N(At[X],B[X],At[ht],B[ht],0,X)}let at=(i.ruisseaux||[]).map(X=>{let ht=[];for(let vt=0;vt<X.length;vt+=2)ht.push([d(X[vt+1]),f(X[vt])]);return ht}),Ut=new Map,Rt=[];for(let X of at)for(let ht=1;ht<X.length;ht++){let vt=Rt.length/4,[wt,St]=X[ht-1],[Ot,Ct]=X[ht];Rt.push(wt,St,Ot,Ct);for(let Zt=Math.floor((Math.min(wt,Ot)-6)/v);Zt<=Math.floor((Math.max(wt,Ot)+6)/v);Zt++)for(let Gt=Math.floor((Math.min(St,Ct)-6)/v);Gt<=Math.floor((Math.max(St,Ct)+6)/v);Gt++){let ee=z(Zt+2e3,Gt+2e3),re=Ut.get(ee);re||Ut.set(ee,re=[]),re.push(vt)}}let Tt={d:9,x:0,z:0},Vt=(X,ht)=>{Tt.d=9;let vt=Ut.get(z(Math.floor(X/v)+2e3,Math.floor(ht/v)+2e3));if(vt)for(let wt of vt){let St=wt*4,Ot=Rt[St],Ct=Rt[St+1],Zt=Rt[St+2]-Ot,Gt=Rt[St+3]-Ct,ee=Kt(((X-Ot)*Zt+(ht-Ct)*Gt)/(Zt*Zt+Gt*Gt||1),0,1),re=Math.hypot(X-Ot-Zt*ee,ht-Ct-Gt*ee);re<Tt.d&&(Tt.d=re,Tt.x=Ot+Zt*ee,Tt.z=Ct+Gt*ee)}return Tt},Nt={},ne=new Map,lt=(X,ht)=>{let vt=ne.get(z(Math.floor(X/v)+2e3,Math.floor(ht/v)+2e3));if(vt)for(let[wt,St,Ot,Ct,Zt]of vt){let Gt=Ot-wt,ee=Ct-St,re=Kt(((X-wt)*Gt+(ht-St)*ee)/(Gt*Gt+ee*ee||1),0,1);if(Math.hypot(X-wt-Gt*re,ht-St-ee*re)<Zt/2+.5)return!0}return!1},Ft=(X,ht,vt=!0)=>{let wt=P(X,ht);if(!vt)return wt;let St=G(X,ht,12),Ot=St.k<0?0:x[St.k],Ct=St.k>=2?Re(.15,.4,j(X,ht)):0,Zt=Ct*2.9,Gt=St.k<0?1:Re(Ot+Zt,Ot+Zt+2.8,St.d),ee=Ec(X/5.3,ht/5.3,21),re=ee*.34+Ec(X/1.7,ht/1.7,22)*.11;if(wt=rt(X,ht,wt),St.k>=0&&Gt<1){let Ee=P(St.x,St.z);wt=Pt(Pt(Ee,wt,St.k>=2?.12+.55*Re(Ot,Ot+Zt+.1,St.d):.22),wt,Gt),St.k===0&&(wt-=.07*(1-Re(.2,.9,St.d)))}if(Ct>0&&St.d>Ot-.2&&St.d<Ot+1.6){let Ee=(.2+.36*(ee+.5))*Re(Ot-.15,Ot+.5,St.d)*(1-Re(Ot+.75,Ot+1.5,St.d));Nt.prepare&&Nt.prepare(X,ht),!lt(X,ht)&&!te(X,ht,1.5)&&(wt+=Ee*Ct*(.75+.9*(Ec(X/.9,ht/.9,23)+.5)*.5))}let De=Vt(X,ht);if(De.d<5&&Gt>0){let Ee=P(De.x,De.z);wt=Pt(wt,Pt(Math.min(Ee,wt+.3)-.62,wt,Re(.7,3.8,De.d)),Gt)}return wt+re*Gt*Gt*(1-.6*Ct)},kt=(X,ht)=>{ht=(ht%xt+xt)%xt;let vt=ht|0;return Pt(X[vt],X[(vt+1)%xt],ht-vt)},Ht=new Float32Array(xt);for(let X=0;X<xt;X++)Ht[X]=Ft(At[X],B[X]);let Lt=C(Ht,1.3);return Object.assign(Nt,{X:d,Z:f,WX:c,WZ:h,KX:a,KY:l,N:xt,px:At,pz:B,py:Lt,sol:ot,at:kt,h:Ft,lisse:P,vite:D,pente:p,proche:G,ville:j,autour:st,dedans:U,ote:V,passe:te,F:K,FS:H,BN:Z,GR:q,GI:F,socle:R,rue:Y,ecart:M,entrees:ne,lines:I,HALF:x,C:v,z0:S,far:null,ruisseaux:at,flot:Vt,entree:lt,allees:[]})}var Ih=Math.PI/180,cr=i=>new oe(i),F0={matin:[[127,12],"#ffd9b0",2.5,"#a9c2ea",.56,"#c9d4e6",.34,"#f3e2d2","#6f9fd6",1,.66],jour:[[196,27],"#fff0dc",2.5,"#a6c4f0",.6,"#dbe4f0",.36,"#d3e2f0","#4a86cf",.8,.52],soir:[[236,5],"#ffa873",2.5,"#9caee0",.5,"#bdb4d2",.28,"#ffc8a0","#6a86c4",1.2,.84],nuit:[[118,40],"#b9cdff",.085,"#7f97cf",.029,"#98a9cf",.02,"#1b2234","#050a18",.75,1.75]},qt={uSun:{value:new ft(0,1,0)},uSunC:{value:new oe},uSkyC:{value:new oe},uGndC:{value:new oe},uHor:{value:new oe},uZen:{value:new oe},uAir:{value:new ce(1,1)},uTime:{value:0},uWind:{value:new ft(.8,.6,.8)},ex:1,uSoir:{value:0},uNuit:{value:0},uEye:{value:new ft},uOm:{value:null},uOmS:{value:new ce(1,1)},uL0:{value:null},uL1:{value:null},uK0:{value:new ft(1e9,0,1)},uK1:{value:new ft(1e9,0,1)},uLampe:{value:new _e(0,0,-1,0)},uMet:{value:new _e(0,0,0,0)},uVoile:{value:new oe}},Dh=`
uniform vec3 uSun,uSunC,uSkyC,uGndC,uHor,uZen,uEye,uK0,uK1,uVoile;uniform vec2 uAir,uOmS;uniform vec4 uLampe,uMet;uniform sampler2D uOm,uL0,uL1;uniform float uTime,uSoir,uNuit;
vec3 lum(vec3 n,float sh,float ao){return uSunC*max(dot(n,uSun),0.)*sh+mix(uGndC,uSkyC,n.y*.5+.5)*ao;}
/* ombre port\xE9e des montagnes */
float om(vec3 w){return textureLod(uOm,w.xz/uOmS+.5,0.).r;}
/* lumi\xE8res de la nuit : r\xE9verb\xE8res, fen\xEAtres et guirlandes (carte vue de dessus, h : hauteur au-dessus du sol), et la frontale du coureur */
vec3 nui(vec3 w,vec3 n,float h){if(uNuit<.01)return vec3(0.);vec2 a=(w.xz-uK0.xy)*uK0.z,b=(w.xz-uK1.xy)*uK1.z;float i=1.-smoothstep(.42,.49,max(abs(a.x),abs(a.y))),j=1.-smoothstep(.42,.49,max(abs(b.x),abs(b.y)));vec3 c=vec3(0.);if(j>0.)c=textureLod(uL1,b+.5,0.).rgb*j;if(i>0.)c=mix(c,textureLod(uL0,a+.5,0.).rgb,i);c*=c*2.6*exp(-max(h,0.)*.16)*(.62+.38*n.y)*uNuit;
if(uLampe.w>0.){vec3 r=w-uEye;float d=length(r);r/=max(d,.1);float k=smoothstep(.80,.985,dot(r,uLampe.xyz));c+=vec3(1.,.93,.82)*uLampe.w*(k*.85+k*k*k*1.3)*(.25+.75*max(dot(n,-r),0.))/(1.+d*d*.055);}return c;}
/* ce qui reste de lumi\xE8re apr\xE8s la neige qui tombe et la nappe de nuages, entre l'\u0153il et un point */
float nap(float y){float t=max(uMet.z-y,0.);return t<36.?t*t/72.:t-18.;}
float voile(vec3 r){float d=length(r),t=d*uMet.x*.0040;if(uMet.y>.001){float a=cameraPosition.y,b=a+r.y,m=abs(r.y)<.5?clamp((uMet.z-(a+b)*.5)/36.,0.,1.):abs(nap(a)-nap(b))/abs(r.y);t+=m*d*uMet.y*.0065;}return exp(-t);}
/* brume : bleut\xE9e loin, dor\xE9e vers le soleil, plus dense dans la vall\xE9e */
vec3 air(vec3 c,vec3 r){float d=length(r);vec3 v=r/max(d,.01);float f=1.-exp(-pow(d*uAir.x/14500.,1.18));float s=pow(max(dot(v,uSun),0.),5.);vec3 k=mix(mix(uHor,uZen,.22),uHor*1.12,.35+.65*s);c=mix(c,k,f*.96);return uMet.x+uMet.y>.001?mix(uVoile*(1.+.35*s),c,voile(r)):c;}
#ifdef HDR
vec3 tone(vec3 c){return min(c*uAir.y,vec3(24.));}
#else
vec3 tone(vec3 c){c*=uAir.y;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.13),0.,1.);return pow(c,vec3(1./2.2));}
#endif
`,Pe=Dh,Uh=i=>{Pe=(i?`
#define HDR
`:"")+Dh},Te={sun:new oe,sky:new oe,gnd:new oe,hor:new oe,zen:new oe,ex:1},Lh=i=>{let t=i.r*.3+i.g*.55+i.b*.15;return new oe(t*.97,t*.995,t*1.045)};function Nh(i){let[[t,e],n,s,r,o,a,l,c,h,d,f]=F0[i],m=t*Ih,T=e*Ih;qt.uSun.value.set(Math.sin(m)*Math.cos(T),Math.sin(T),-Math.cos(m)*Math.cos(T)),qt.uSunC.value.copy(cr(n)).multiplyScalar(s),qt.uSkyC.value.copy(cr(r)).multiplyScalar(o),qt.uGndC.value.copy(cr(a)).multiplyScalar(l),qt.uHor.value.copy(cr(c)),qt.uZen.value.copy(cr(h)),qt.uAir.value.set(d,f),qt.ex=Te.ex=f,Te.sun.copy(qt.uSunC.value),Te.sky.copy(qt.uSkyC.value),Te.gnd.copy(qt.uGndC.value),Te.hor.copy(qt.uHor.value),Te.zen.copy(qt.uZen.value),qt.uSoir.value=i==="soir"?1:0,qt.uNuit.value=i==="nuit"?1:0}function Fh(i,t,e,n){let s=Math.max(Re(0,.55,i)*.95,t*Re(e+22,e-40,n)),r=qt.uNuit.value>.5;if(qt.uMet.value.set(i,t,e,s),i+t<.001){qt.uSunC.value.copy(Te.sun),qt.uSkyC.value.copy(Te.sky),qt.uGndC.value.copy(Te.gnd),qt.uHor.value.copy(Te.hor),qt.uZen.value.copy(Te.zen),qt.ex=Te.ex;return}let o=Lh(Te.sun),a=Lh(Te.sky).lerp(Te.sky,.35);a.r+=o.r*(r?.02:.1),a.g+=o.g*(r?.02:.1),a.b+=o.b*(r?.02:.1),r&&(a.r+=.017,a.g+=.01,a.b+=.004);let l=a.clone().multiplyScalar(r?1.05:.94),c=new oe(Te.sun.r*.34+Te.sky.r,Te.sun.g*.34+Te.sky.g,Te.sun.b*.34+Te.sky.b);r&&c.set(Te.sun.r*.34+Te.sky.r+.02,Te.sun.g*.34+Te.sky.g+.011,Te.sun.b*.34+Te.sky.b+.004),qt.uSunC.value.copy(Te.sun).multiplyScalar(1-.95*s),qt.uSkyC.value.copy(Te.sky).lerp(a,s),qt.uGndC.value.copy(Te.gnd).lerp(a.clone().multiplyScalar(.72),s),qt.uVoile.value.copy(c).lerp(l,s),qt.uHor.value.copy(Te.hor).lerp(l,s),qt.uZen.value.copy(Te.zen).lerp(l.clone().multiplyScalar(.8),s),qt.ex=Pt(Te.ex,r?Te.ex:Math.min(1.25,Te.ex*1.75),s)}function zh(i,t){let e=new me({side:en,depthWrite:!1,depthTest:!0,uniforms:{...qt,Q:{value:t}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D Q;${Pe}
float nu(vec2 p){p+=(texture2D(Q,p*.7+.2).rg-.5)*.03;return texture2D(Q,p).r*.46+texture2D(Q,p.yx*2.3+.3).r*.26+texture2D(Q,p*5.9+.6).r*.15+texture2D(Q,p.yx*14.3+.1).r*.085+texture2D(Q,p*37.).r*.045+(texture2D(Q,p*.37+.55).r-.5)*.30;}
float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
/* \xE9toiles : une par case du cube c\xE9leste, de tailles et de teintes vari\xE9es */
vec3 etoiles(vec3 v,float n,float q){vec3 a=abs(v),p=a.x>a.y&&a.x>a.z?vec3(v.yz/a.x,sign(v.x)):a.y>a.z?vec3(v.xz/a.y,sign(v.y)*2.):vec3(v.xy/a.z,sign(v.z)*3.);vec2 u=p.xy*n,i=floor(u),f=fract(u)-.5;float h=hh(vec3(i,p.z+n));if(h>q)return vec3(0.);vec2 o=(vec2(hh(vec3(i,p.z+n+1.)),hh(vec3(i,p.z+n+2.)))-.5)*.7;float m=hh(vec3(i,p.z+n+3.)),r=length(f-o)/n,g=.00085+.0011*m*m*m;return mix(vec3(1.,.82,.62),vec3(.72,.84,1.),fract(m*7.3))*(.16+3.4*m*m*m*m*m*m)*smoothstep(g*1.5,g*.35,r)*(.8+.2*sin(uTime*(2.+5.*m)+h*400.));}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,uSun),0.);vec3 c=mix(uHor,uZen,1.-exp(-y*mix(3.4,2.2,uNuit)));c=mix(c,uHor*1.05,exp(-y*14.)*.6);
if(uNuit>.5){float vo=pow(max(dot(v,normalize(vec3(-.52,.0,.85))),0.),1.6);/* halo de la ville, au sud-ouest */c+=vec3(1.,.55,.24)*(.046*exp(-y*9.)+.008*exp(-y*2.6))*(.25+vo);
float cl=1.-smoothstep(.0,.10,exp(-y*9.)*.4);vec3 st=etoiles(v,30.,.22)*1.2+etoiles(v,85.,.30)*.42;vec3 vl=normalize(vec3(.42,.38,-.82));float b=dot(v,vl),lac=exp(-b*b*26.)*smoothstep(.05,.4,y);float g=nu(v.xz/(y+.35)*.6)-.28;c+=(st*.55*cl+vec3(.62,.72,1.)*lac*max(g,0.)*.060)*(1.-.75*pow(s,4.));
/* la lune, avec ses mers */vec3 e1=normalize(cross(vec3(0.,1.,0.),uSun)),e2=cross(uSun,e1);vec2 q=vec2(dot(v,e1),dot(v,e2))/.0135;float r=length(q)*step(0.,dot(v,uSun)),k=1.-smoothstep(.94,1.02,length(q));if(dot(v,uSun)>0.&&k>0.){float ma=smoothstep(.45,.62,texture2D(Q,q*.16+.31).r*.7+texture2D(Q,q*.05+.7).r*.45),te=smoothstep(-.95,.2,q.x*.8+q.y*.35+sqrt(max(0.,1.-dot(q,q)))*.9);c=mix(c,vec3(1.,.97,.90)*mix(3.4,1.5,ma)*(.12+.88*te)*(1.-.25*dot(q,q)),k);}c+=vec3(.55,.66,1.)*(pow(s,700.)*.20+pow(s,90.)*.030+pow(s,12.)*.010);}
else c+=uSunC*(pow(s,900.)*4.+pow(s,60.)*.09+pow(s,7.)*.035);
if(v.y>.012){vec2 p=v.xz/(v.y+.10)*.085+uTime*vec2(.00055,.00028);float n=nu(p),k=smoothstep(.515,.62,n)*smoothstep(.015,.14,v.y),l=nu(p+normalize(uSun.xz)*.014);float e=clamp((n-l)*8.+.62-(n-.6)*1.6,0.,1.);vec3 q=mix(mix(uZen,uHor,.62)*.74,uHor*.52+uSunC*.20,e);q+=uSunC*pow(s,16.)*.16*(1.-k*.6);if(uNuit>.5){q=mix(vec3(.010,.013,.022),vec3(.050,.060,.085)*(.3+.9*pow(s,6.)),e)+vec3(1.,.55,.26)*.040*exp(-y*3.);k*=.8;}c=mix(c,q,k*.92);}
/* plafond de neige : bas, uni, \xE0 peine mamelonn\xE9 */if(uMet.x>.001){vec2 p=v.xz/(abs(v.y)+.22)*.10+uTime*vec2(.0016,.0009);float n=nu(p)-.5;vec3 o=uVoile*(mix(.84,1.04,exp(-y*3.))+n*.30*smoothstep(.03,.3,y))+uVoile*pow(s,5.)*.10;c=mix(c,o,smoothstep(0.,.5,uMet.x));}
/* dans la nappe de nuages, le soleil perce quand on approche du sommet */if(uMet.y>.001&&uEye.y<uMet.z){float t=nap(uEye.y)*uMet.y*.0065/max(v.y,.012);if(v.y<=0.)t=9.;c=mix(uVoile*(1.+(pow(s,6.)*.5+pow(s,60.)*.8)*exp(-nap(uEye.y)*.03)),c,exp(-t));}
gl_FragColor=vec4(tone(c),1.);}`}),n=new pe(new oi(1,48,24),e);return n.frustumCulled=!1,n.renderOrder=5,i.add(n),n}function Bh(i,t,e){let n=new fe,s=new Float32Array(e*4);for(let a=0;a<e;a++)s.set([Xt(a,1,1),Xt(a,2,1),Xt(a,3,1),Xt(a,4,1)],a*4);n.setAttribute("position",new jt(new Float32Array(e*3),3)),n.setAttribute("a",new jt(s,4));let r={value:1},o=[1,3.1].map((a,l)=>{let c=new me({transparent:!0,depthWrite:!1,uniforms:{...qt,uPix:r,uB:{value:a}},vertexShader:`attribute vec4 a;uniform float uPix,uB;varying float k;varying vec3 vL;${Pe}
void main(){vec3 b=vec3(26.,11.,26.)*uB;vec3 w=a.xyz*b;float t=uTime,f=uMet.x,g=.6+.4*sin(t*.21)*sin(t*.083+1.);w+=vec3(sin(t*.7+a.w*40.)*.6+t*(.5+2.1*f*g),-t*(.9+a.w*.7+f*.5),cos(t*.5+a.w*50.)*.6+t*.8*f*g);
vec3 r=mod(w-uEye,b)-b*.5;r.y+=2.;vec4 q=viewMatrix*vec4(r+uEye,1.);float d=length(r);gl_Position=projectionMatrix*q;gl_PointSize=uPix*(.012+.016*a.w)*(1.+.85*f)*mix(1.,2.1,step(1.5,uB))/max(-q.z,.3);k=smoothstep(1.,2.6,d)*smoothstep(b.x*.5,b.x*.3,d)*.85;vL=vec3(.9)*(uSkyC*(1.3+.45*f)+uSunC*.25+nui(r+uEye,normalize(-r),1.)*1.6);}`,fragmentShader:`varying float k;varying vec3 vL;${Pe}void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*k;if(a<.02)discard;gl_FragColor=vec4(tone(vL),a*.92);}`}),h=new Rn(l?n.clone():n,c);return h.frustumCulled=!1,h.renderOrder=9,i.add(h),h});return{uPix:r,L:o,maj(a){o[0].geometry.setDrawRange(0,Math.round(Pt(t,e,Re(0,.9,a)))),o[1].visible=a>.04,o[1].geometry.setDrawRange(0,Math.round(e*.8*Re(0,1,a)))}}}function Oh(i,t){let e=new Fn;e.setAttribute("position",new jt(new Float32Array([0,0,-.34,.1,0,.12,-.1,0,.12,.03,0,-.1,.62,0,.02,.07,0,.16,.62,0,.02,1.12,0,.2,.56,0,.2,-.03,0,-.1,-.07,0,.16,-.62,0,.02,-.62,0,.02,-.56,0,.2,-1.12,0,.2,0,0,.1,.11,0,.4,-.11,0,.4]),3)),e.instanceCount=t;let n=new Float32Array(t*4);for(let o=0;o<t;o++)n.set([Xt(o,4,1),Xt(o,4,2),Xt(o,4,3),Xt(o,4,4)],o*4);e.setAttribute("a",new qe(n,4));let s=new me({side:2,uniforms:{...qt,uC:{value:new ft}},vertexShader:`attribute vec4 a;uniform vec3 uC;varying vec3 vW;${Pe}
void main(){float t=uTime*(.10+.07*a.x)*(a.w>.5?1.:-1.)+a.y*40.,R=22.+75.*a.x;vec3 c=uC+vec3((a.y-.5)*190.,26.+44.*a.z,(a.w-.5)*190.);vec3 o=c+vec3(cos(t)*R,sin(t*.7+a.z*9.)*5.,sin(t)*R);float s=a.w>.5?1.:-1.;vec2 d=vec2(-sin(t),cos(t))*s;float plane=smoothstep(-.2,.5,sin(uTime*.23+a.z*30.)),f=sin(uTime*(7.+3.*a.x)+a.y*20.)*(1.-plane);vec3 p=position*(.75+.55*a.x);float w=abs(position.x);p.y+=w*(.16+f*.75)*.8;p.xy=mat2(.93,.36*s,-.36*s,.93)*p.xy;vec3 q=vec3(-d.y*p.x-d.x*p.z,p.y,d.x*p.x-d.y*p.z);vW=o+q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;${Pe}void main(){vec3 r=vW-cameraPosition;gl_FragColor=vec4(tone(air(vec3(.035,.03,.026)*(uSkyC*1.5+uSunC*.4),r)),1.);}`}),r=new pe(e,s);return r.frustumCulled=!1,i.add(r),{o:r,maj(o){let a=s.uniforms.uC.value;a.distanceTo(o)>260&&a.copy(o)}}}var fn=Math.PI,lr=(i,t)=>((t-i+fn)%(2*fn)+2*fn)%(2*fn)-fn,Rs=(i,t)=>Kt(i,-t,t),kh={pas:{d:.64,ph:[.25,.75,0,.5],F:.75,bob:.012},trot:{d:.44,ph:[.5,0,0,.5],F:1.25,bob:.035},galop:{d:.28,ph:[.5,.6,.02,.12],F:1.7,bob:.16,saut:1},bond:{d:.24,ph:[0,.02,.03,.05],F:1.9,bob:.42,saut:1}},z0={biche:{nom:"cerf",pas:[1,1.25],trot:[3,2],galop:[8,4.4],bond:[7.5,4.6],lev:.1,neige:.06,cou:[-1.05,-.78,.95],son:1},cerf:{nom:"cerf",pas:[1,1.35],trot:[3,2.1],galop:[8,4.6],bond:[7.5,4.8],lev:.1,neige:.06,cou:[-1.02,-.74,.92],son:1},renard:{nom:"renard",pas:[.8,.62],trot:[2.6,.98],galop:[8,2.1],bond:[6,2.1],lev:.05,neige:.025,cou:[-.75,-.5,.25],son:.35},elan:{nom:"elan",pas:[1.1,2.15],trot:[4,3.4],galop:[7,4.6],bond:[7,4.6],lev:.22,neige:.12,cou:[-.62,-.36,.3],son:1.6}},ra={cerf:[" cerf mulet"," cerfs mulets"],renard:[" renard roux"," renards roux"],elan:[" \xE9lan"," \xE9lans"]};async function Hh(i,t,e,n,s){let r=n.os.length,o=Object.fromEntries(n.os.map((M,V)=>[M,V])),a={};await Promise.all(Object.entries(n.betes).map(async([M,V])=>{let U=(await As(Si(V.d))).buffer,R=V.n,et=new fe,rt=($,ct,ut)=>new $(U.slice(ct,ct+ut*$.BYTES_PER_ELEMENT)),Y=rt(Int16Array,0,R*3),J=new Float32Array(R*3);for(let $=0;$<R*3;$++)J[$]=Y[$]/32767*V.e;et.setAttribute("position",new jt(J,3)),et.setAttribute("nm",new jt(rt(Int8Array,R*6,R*4),4,!0)),et.setAttribute("skinIndex",new jt(rt(Uint8Array,R*10,R*4),4)),et.setAttribute("skinWeight",new jt(rt(Uint8Array,R*14,R*4),4,!0)),et.setAttribute("c",new jt(rt(Uint8Array,R*18,R*4),4,!0)),et.setIndex(new jt(rt(Uint16Array,R*22,V.t*3),1)),a[M]={g:et,J:V.j}}));let l=new me({lights:!0,side:2,uniforms:{...yn.clone(Wt.lights),...qt,Q:{value:e.Q}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
attribute vec4 nm,c;varying vec3 vW,vN,vC,vP;varying float vM;
void main(){
#include <skinbase_vertex>
mat4 S=bindMatrixInverse*(boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w)*bindMatrix;vM=nm.w*127./40.;vec3 p=position;vec4 worldPosition=modelMatrix*S*vec4(p,1.);vN=normalize(mat3(modelMatrix)*mat3(S)*nm.xyz);
/* de loin, l'\u0153il garde la taille d'un point pour briller dans la frontale */
if(abs(vM-1.)<.3)worldPosition.xyz+=vN*min(distance(worldPosition.xyz,cameraPosition)*.0011,.06);
vW=worldPosition.xyz;vC=c.rgb*c.rgb;vP=position;vec3 transformedNormal=normalize(mat3(viewMatrix)*vN);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vC,vP;varying float vM;uniform sampler2D Q;${Pe}
/* le faisceau \xE9troit de la frontale porte jusqu'\xE0 l'animal */
vec3 phare(vec3 n){if(uLampe.w<=0.)return vec3(0.);vec3 r=vW-uEye;float d=length(r);r/=d;return vec3(1.,.94,.85)*uLampe.w*smoothstep(.80,.985,dot(r,uLampe.xyz))*(.3+.7*max(dot(n,-r),0.))*.62/(1.+d*d*.0035);}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 e=r/d,n=normalize(vN);if(!gl_FrontFacing)n=-n;float sh=getShadowMask()*om(vW);vec3 k=mix(vec3(dot(vC,vec3(.3,.5,.2))),vC,.74)*.92,c;
if(vM<.5){/* poil : m\xE8ches couch\xE9es vers l'arri\xE8re, duvet clair en contre-jour */float f=1.-smoothstep(10.,38.,d);vec2 q=vec2(vP.z*3.2+vP.x*1.3,vP.y*7.5+abs(vP.x)*6.);vec4 a=texture2D(Q,q),b=texture2D(Q,q*2.7+.4);k*=mix(1.,.72+.24*a.r+.36*b.r,.35+.65*f);n=normalize(n+vec3(a.b-.5,(b.b-.5)*.7,a.a-.5)*.75*f);float ao=.62+.38*smoothstep(-.9,.3,n.y);c=k*(lum(n,sh,ao)+uSkyC*.40+nui(vW,n,.8)+phare(n));float z=pow(1.-max(dot(-e,normalize(vN)),0.),2.6);c+=sqrt(k)*z*(uSkyC*.22+uSunC*sh*(.05+.30*pow(max(dot(e,uSun),0.),2.))+nui(vW,-e,.8)*.10);
/* flocons accroch\xE9s au dos quand il neige */c=mix(c,vec3(.82,.88,.96)*(lum(n,sh,1.)+nui(vW,n,.8)),smoothstep(.55,.95,n.y+(b.r-.5)*.8)*uMet.x*.55);}
else if(vM<1.5){vec3 f=reflect(e,n);c=k*lum(n,sh,.6)+mix(uHor,uZen,.4)*smoothstep(.1,.8,f.y)*.35+uSunC*pow(max(dot(f,uSun),0.),90.)*2.*sh;if(uLampe.w>0.){/* reflet des yeux dans la frontale */vec3 v=normalize(vW-uEye);c+=vec3(.70,1.,.55)*uLampe.w*smoothstep(.72,.97,dot(v,uLampe.xyz))*smoothstep(-.15,.55,dot(n,-v))*3.4/(1.+d*d*.0009);}}
else{float w=vM<2.5?.35:.12;vec3 f=reflect(e,n);if(vM>2.5)k*=.75+.5*texture2D(Q,vec2(vP.x+vP.z,vP.y*.3)*6.).r;c=k*(lum(n,sh,.8)+nui(vW,n,.8)+phare(n))+mix(uHor,uZen,.4)*w*.2*smoothstep(0.,1.,f.y)+uSunC*pow(max(dot(f,uSun),0.),24.)*w*.3*sh;}
gl_FragColor=vec4(tone(air(c,r)),1.);}`}),c=140,h=new fe,d=new jt(new Float32Array(c*3),3),f=new jt(new Float32Array(c*4),4),m=new jt(new Float32Array(c*3).fill(-99),3);h.setAttribute("position",d),h.setAttribute("v",f),h.setAttribute("b",m);let T=0,A=new me({transparent:!0,depthWrite:!1,uniforms:{...qt,uPix:e.uPix,Q:{value:e.Q}},vertexShader:`attribute vec4 v;attribute vec3 b;uniform float uPix;varying float vA,vB;varying vec3 vL,vW;${Pe}
void main(){float t=uTime-b.x,k=t/b.y;vec3 p=position+(b.z>.5?v.xyz*(1.-exp(-t*2.2))/2.2+vec3(.25*t*t,.10*t,.1*t):v.xyz*t-vec3(0.,3.2*t*t,0.));vW=p;vB=v.w;vec4 q=viewMatrix*vec4(p,1.);float s=b.z>.5?.10+.50*k:.12+.42*k;vA=k<0.||k>1.?0.:(1.-k)*smoothstep(0.,.08,k)*(b.z>.5?.13:.72);gl_Position=vA>0.?projectionMatrix*q:vec4(2.);gl_PointSize=min(uPix*s/max(-q.z,.4),200.);vL=vec3(.86,.89,.94)*(uSkyC*1.2+uSunC*.5+nui(p,normalize(cameraPosition-p),.6)*1.2);}`,fragmentShader:`varying float vA,vB;varying vec3 vL,vW;uniform sampler2D Q;${Pe}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.4+vB).r,a=smoothstep(1.,.2,r+(n-.5)*.9)*vA;if(a<.005)discard;gl_FragColor=vec4(tone(air(vL,vW-cameraPosition)),a);}`}),_=new Rn(h,A);_.frustumCulled=!1,_.renderOrder=8,t.add(_);let u=(M,V,U,R,et,rt,Y,J)=>{let $=T++%c;d.setXYZ($,M,V,U),f.setXYZW($,R,et,rt,Math.random()),m.setXYZ($,qt.uTime.value,Y,J?1:0),d.needsUpdate=f.needsUpdate=m.needsUpdate=!0},S=(M,V,U,R,et)=>{for(let rt=0;rt<R;rt++){let Y=Math.random()*2*fn,J=Math.random();u(M+Math.cos(Y)*.15*et,V+.03,U+Math.sin(Y)*.15*et,Math.cos(Y)*(.4+J)*et,(.8+1.4*Math.random())*et,Math.sin(Y)*(.4+J)*et,.55+.5*J,!1)}},b=new ft;class y{constructor(V){let{g:U,J:R}=a[V],et=n.os.map(()=>new gs);this.k=V,this.q=z0[V],this.J=R,this.B=et,et.forEach((Y,J)=>{let $=n.par[J],ct=$<0?[0,0,0]:R[$];Y.position.set(R[J][0]-ct[0],R[J][1]-ct[1],R[J][2]-ct[2]),Y.rotation.order="YXZ",$>=0&&et[$].add(Y)}),this.m=new Xs(U,l),this.m.add(et[0]),this.m.updateMatrixWorld(!0),this.m.bind(new Ys(et)),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,this.m.visible=!1,this.m.rotation.order="YXZ",t.add(this.m);let rt=Y=>[-R[Y][2],R[Y][1]];this.L=["AG","AD","PG","PD"].map(Y=>{let J=[0,1,2,3].map(xt=>o[Y[0]+xt+Y[1]]),$=J.map(rt),ct=[0,1,2].map(xt=>[Math.hypot($[xt+1][0]-$[xt][0],$[xt+1][1]-$[xt][1]),Math.atan2($[xt+1][1]-$[xt][1],$[xt+1][0]-$[xt][0])]),ut=($[2][0]-$[0][0])*($[1][1]-$[0][1])-($[2][1]-$[0][1])*($[1][0]-$[0][0]);return{I:J,Q:$,s:ct,sg:Math.sign(ut),av:Y[0]==="A",x:R[J[0]][0],base:Math.atan2($[3][1]-$[0][1],$[3][0]-$[0][0]),app:!0}}),this.b0=rt(0),this.t0=rt(1),this.ec=this.L[0].Q[3][0]-this.L[2].Q[3][0],this.mi=(this.L[0].Q[3][0]+this.L[2].Q[3][0])/2}pose(V,U,R,et=1){return Object.assign(this,{x:V,z:U,cap:R,cc:R,v:0,vc:0,al:"pas",ph:Math.random(),h:0,hc:0,look:0,lc:0,ly:0,lp:0,ech:et,t:Math.random()*9,tq:Math.random()*9,plie:0,plc:0,saut:null,ry:0,tang:0,ro:[0,0],y:i.h(V,U)}),this.m.scale.setScalar(et),this.m.visible=!0,this.maj(0,null),this}cache(){this.m.visible=!1}maj(V,U){let{q:R,B:et,L:rt,ech:Y}=this,J=Jt=>V?1-Math.exp(-V*Jt):1,$=kh[this.al],[ct,ut]=R[this.al];this.t+=V,this.v+=Kt(this.vc-this.v,-V*(this.vc<.1?9:7),V*(this.al==="pas"?2.2:9));let xt=lr(this.cap,this.cc),At=Kt(this.v/(ct*.5),0,1);this.cap+=Kt(xt,-V*(1.1+this.v*.5),V*(1.1+this.v*.5))*(this.v>.05||Math.abs(xt)>.3?1:0),this.x+=Math.sin(this.cap)*this.v*V,this.z-=Math.cos(this.cap)*this.v*V;let B=ut*Y*Pt(.55,1,Kt(this.v/ct,0,1)),C=B*$.d*(this.v>.03?1:0),ot=this.ph;this.ph=(this.ph+V*this.v/B)%1,this.h=Pt(this.h,this.hc,J(2.4)),this.look=Pt(this.look,this.lc,J(5)),this.plie=Pt(this.plie,this.plc,J(6)),this.am=Pt(this.am||0,At,J(8));let gt=this.am,Et=Math.sin(this.cap),yt=Math.cos(this.cap),Qt=(Jt,ge)=>i.h(this.x+Et*Jt+yt*ge,this.z-yt*Jt+Et*ge)-R.neige*Y,It=rt.map(Jt=>Qt(Jt.Q[3][0]*Y,Jt.x*Y)),te=(It[0]+It[1])/2,at=(It[2]+It[3])/2;this.tang=Pt(this.tang,Rs(Math.atan2(te-at,this.ec*Y),.7),J(9));let Ut=(te+at)/2;this.y=V?Pt(this.y,Ut,J(14)):Ut;let Rt=0,Tt=0;if(this.saut){let Jt=this.saut;Jt.t+=V;let ge=Jt.t/Jt.d;ge<1?(Rt=4*Jt.h*ge*(1-ge),Tt=Pt(.75,-1.05,Re(.05,.95,ge)),this.x+=Math.sin(this.cap)*Jt.l/Jt.d*V,this.z-=Math.cos(this.cap)*Jt.l/Jt.d*V):(Jt.fini||(Jt.fini=!0,S(this.x+Et*.4,this.y,this.z-yt*.4,14,1.1)),Tt=-.85*(1-Re(1.5,2.4,ge)),ge>2.4&&(this.saut=null))}let Vt=(this.ph-$.ph[2]+2)%1,Nt=$.saut?Re($.d,1,Vt):0,ne=gt*Math.min(1.3,this.b0[1]/.84*(this.k==="renard"?1.35:1))*($.saut?$.bob*4*Math.max(0,(Vt-$.d)/(1-$.d)*(1-(Vt-$.d)/(1-$.d))):$.bob*Math.cos(this.ph*4*fn)),lt=$.saut?gt*(this.al==="bond"?.16:.13)*Math.sin((Vt-$.d*.5)*2*fn):0,Ft=this.al==="galop"?gt*.22*Math.cos((Vt-.05)*2*fn):0,kt=this.m,Ht=this.tang+Tt;kt.position.set(this.x,this.y+Rt,this.z),kt.rotation.set(Ht,-this.cap,Rs(-xt*this.v*.03,.12));let Lt=lt-Ft,X=ne-this.plie*.1*this.b0[1],ht=lt+Ft-this.h*.06-this.plie*.05;et[0].position.y=this.J[0][1]+X,et[0].rotation.x=Lt,et[1].rotation.x=ht-Lt;let vt=(Jt,ge,Mn)=>[ge*Math.cos(Jt)-Mn*Math.sin(Jt),ge*Math.sin(Jt)+Mn*Math.cos(Jt)],wt=[this.b0[0],this.b0[1]+X],St=vt(Lt,this.t0[0]-this.b0[0],this.t0[1]-this.b0[1]),Ot=[wt[0]+St[0],wt[1]+St[1]],Ct=Math.cos(this.tang),Zt=Math.sin(this.tang);rt.forEach((Jt,ge)=>{let Mn=(this.ph-$.ph[ge]+2)%1,Cn=Jt.Q[3],gn=Mn>$.d?(Mn-$.d)/(1-$.d):-1,Ke,O=0,pt=0;gn<0?Ke=C/Y*(.5-Mn/$.d):(Ke=C/Y*(-.5+Re(.05,.95,gn)),O=Math.sin(gn*fn)*R.lev*($.saut?1.5:this.al==="trot"?1.3:1)*gt,pt=Math.sin(Kt(gn*1.25,0,1)*fn)*gt,$.saut&&(O+=ne*.92,Ke*=1.15)),Ke*=gt,this.saut&&!this.saut.fini&&(O+=.04,pt=Jt.av?.8:.3,Ke+=Jt.av?.06:-.1);let Mt=Rt?0:(It[ge]-this.y)/Y,bt=Cn[0]+Ke,mt=Mt,zt=bt*Ct+mt*Zt,$t=-Cn[0]*0-bt*Zt+mt*Ct+Cn[1]+O;Rt&&(zt=bt,$t=Cn[1]+O),gn<0&&Jt.sw&&this.v>3&&$.saut&&gt>.5&&(ge%2===0&&S(this.x+Et*Ke,this.y,this.z-yt*Ke,this.k==="renard"?1:3,this.k==="renard"?.5:.9),this.pose_=ge),Jt.sw=gn>=0;let tt=Jt.av?Ot:wt,dt=Jt.av?ht:Lt,_t=Jt.av?this.t0:this.b0,Bt=vt(dt,Jt.Q[0][0]-_t[0],Jt.Q[0][1]-_t[1]),Dt=[tt[0]+Bt[0],tt[1]+Bt[1]],[[Yt,le],[be,ye],[Se,ie]]=Jt.s,Ae=Math.atan2($t-Dt[1],zt-Dt[0])-Jt.base,ae=ie+Ae*.85-pt*$.F*(Jt.av?1:.62),ve=zt-Math.cos(ae)*Se,Le=$t-Math.sin(ae)*Se,se=ve-Dt[0],Me=Le-Dt[1],he=Math.hypot(se,Me),ke=Yt+be-.002;he>ke&&(se*=ke/he,Me*=ke/he,he=ke),he=Math.max(he,Math.abs(Yt-be)+.01);let Xe=Math.atan2(Me,se),Ne=Math.acos(Kt((Yt*Yt+he*he-be*be)/(2*Yt*he),-1,1)),Ve=Xe+Jt.sg*Ne,Xn=Dt[0]+Math.cos(Ve)*Yt,Yn=Dt[1]+Math.sin(Ve)*Yt,_u=Math.atan2(Dt[1]+Me-Yn,Dt[0]+se-Xn),Ic=Ve-le,Lc=_u-ye,Dc=ae-ie,yu=gn<0?0:-pt*(Jt.av?1.1:1)+.25*Re(.7,1,gn);et[Jt.I[0]].rotation.x=Ic-dt,et[Jt.I[1]].rotation.x=Lc-Ic,et[Jt.I[2]].rotation.x=Dc-Lc,et[Jt.I[3]].rotation.x=lr(0,yu-Dc)});let Gt=R.cou,ee=this.h,re=this.t,De=0,Ee=0;if(U){let Jt=o.tete,ge=this.J[Jt][1]*Y*.95,Mn=U.x-this.x-Et*-this.J[Jt][2]*Y,Cn=U.z-this.z+yt*-this.J[Jt][2]*Y;De=Rs(lr(this.cap,Math.atan2(Mn,-Cn)),2.2),Ee=Rs(Math.atan2(U.y-this.y-ge,Math.hypot(Mn,Cn))-this.tang*Math.cos(De),.5)}this.ly=Pt(this.ly,De*this.look,J(4.5)),this.lp=Pt(this.lp,Ee*this.look,J(4.5));let Fe=gt*(this.al==="pas"?Math.sin(this.ph*4*fn)*.05-.16:this.k==="renard"?-.22:-.1),He=ee>.7?Math.sin(re*5.2)*.035:0,Ie=this.look*(1-ee)*.06;et[2].rotation.set(Gt[0]*ee+Fe*.6+Ie-this.plie*.25,-this.ly*.3,0),et[3].rotation.set(Gt[1]*ee+Fe*.4+Ie*.6,-this.ly*.3,0),et[4].rotation.set(Gt[2]*ee-Fe*.8+He-Ie+this.lp+(this.incl?.1:0),-this.ly*.38,(this.incl||0)*.3-this.ly*.06),this.tq-=V,this.tq<0&&(this.tq=.8+Math.random()*3.5,this.ro[Math.random()*2|0]=(Math.random()-.5)*1.1),this.ro[0]*=1-J(3)*(V?1:0),this.ro[1]*=1-J(3)*(V?1:0);let ze=Kt((this.v-4)/4,0,1);if(et[5].rotation.set(-.15*this.look+.7*ze,.55*(1-this.look)+this.ro[0]+.3*ze,0),et[6].rotation.set(-.15*this.look+.7*ze,-.55*(1-this.look)+this.ro[1]-.3*ze,0),this.k==="renard"){let Jt=Kt(this.v/3,0,1),ge=Math.sin(re*(1.3+5*Jt))*(.16-.08*Jt);et[7].rotation.set(-.35*Jt+.12+(this.saut?-.5:0),ge,0),et[8].rotation.set(-.18*Jt+.05*Math.sin(re*2.1),ge*1.3,0)}else{let Jt=Math.sin(re*11)*Math.max(0,Math.sin(re*.9+this.ech*20)-.86)*5;et[7].rotation.set(-.5*ze,Jt*.5,0),et[8].rotation.set(-.3*ze,Jt*.5,0)}if(V&&this.k!=="renard"&&U&&(this.bu=(this.bu||1)-V)<0&&(this.bu=this.v>2?.8:2.6+Math.random(),ee<.5)){kt.updateMatrixWorld(),b.set(0,-.13*(this.k==="elan"?2.6:1),-.3*(this.k==="elan"?2.1:1)).applyMatrix4(et[4].matrixWorld);let Jt=this.cap+this.ly;for(let ge=0;ge<3;ge++)u(b.x,b.y,b.z,Math.sin(Jt)*(.5+ge*.2),-.12,-Math.cos(Jt)*(.5+ge*.2),1.3+ge*.3,!0)}}}let L=i.N,P=M=>(M%L+L)%L|0,D=M=>{let V=P(M-2),U=P(M+2);return[i.px[U]-i.px[V],i.pz[U]-i.pz[V]]},p=(M,V,U)=>!i.dedans(M,V,U)&&!s.arbre(M,V,U*.7+.5)&&!s.decor(M,V,U+.6)&&Math.abs(M)<i.WX/2-30&&Math.abs(V)<i.WZ/2-30,g=(M,V,U,R)=>{let et=i.px[P(M)],rt=i.pz[P(M)],Y=i.py[P(M)]+1.6,J=Math.hypot(V-et,U-rt),$=Math.ceil(J/3);for(let ct=1;ct<$;ct++){let ut=ct/$,xt=Pt(et,V,ut),At=Pt(rt,U,ut);if(i.vite(xt,At)+.25>Pt(Y,R+.9,ut)||i.dedans(xt,At,.3))return!1}return!0},x=(M,V,U,R,et,rt)=>{for(let Y=0;Y<60;Y++){let J=M+(Xt(Y,V,71)-.5)*(40+Y),$=(Xt(Y>>1,V,72)<.5?-1:1)*(Y&1?-1:1),ct=Pt(R,et,Xt(Y,V,73)),ut=P(J),[xt,At]=D(J),B=Math.hypot(xt,At)||1,C=i.px[ut]-At/B*ct*$,ot=i.pz[ut]+xt/B*ct*$,gt=i.vite(C,ot);if(!p(C,ot,rt)||i.passe(C,ot,R*.7)||i.entree(C,ot)||Math.abs(gt-i.py[ut])>7||i.pente(C,ot)>.75)continue;let Et=i.proche(C,ot,12);if(!(Et.k>=2&&Et.d<i.HALF[Et.k]+2.6)&&!(!g(J-42,C,ot,gt)||!g(J-22,C,ot,gt)))return{s:J,x:C,z:ot,sd:$,u:xt/B,v:At/B,d:ct}}return null},v=(M,V,U=0,R=2)=>{let et=null,rt=-1e9;for(let Y=0;Y<16;Y++){let J=Y/16*2*fn,$=Math.sin(J),ct=-Math.cos(J),ut=0;for(;ut<8;ut++){let ot=M.x+$*(ut+1)*5,gt=M.z+ct*(ut+1)*5;if(!p(ot,gt,.8)||i.pente(ot,gt)>.9||ut>=U&&i.passe(ot,gt,6))break}let xt=M.x-V.x,At=M.z-V.z,B=Math.hypot(xt,At)||1,C=ut*.35+($*xt+ct*At)/B*1.6+Math.cos(J-M.cap)*.5;ut>R&&C>rt&&(rt=C,et=[J,ut*5])}return et},E={},z=M=>{let V=E[M]=E[M]||[],U=V.find(R=>!R.m.visible);return U||V.push(U=new y(M)),U};z("biche"),z("cerf"),z("renard"),z("elan");let w=e.fige?7:Math.random()*1e6|0,N=560,I=Math.max(3,Math.round((L-300)/N)),k=M=>250+M*(L-300)/I+(Xt(M,w,80)-.5)*160,G=[["cerf","renard","elan","cerf"],["renard","cerf","elan","cerf"],["cerf","elan","renard","cerf"]][w%3],H=null,Z=-1,K={cerf:0,renard:0,elan:0},F=()=>{if(H)for(let M of H.A)M.cache();H=null},q=(M,V,U)=>{let R=k(M),et=P(R),rt=i.ville(i.px[et],i.pz[et]),Y=V||G[(M+(w>>3))%4];!V&&Y==="elan"&&(rt>.12||i.py[et]+i.z0<1560)&&(Y=Xt(M,w,81)<.6?"cerf":"renard");let J=w+M*13,$=Y==="renard"?x(R,J,0,rt>.25?5:4.5,rt>.25?10:7.5,.7):Y==="elan"?x(R,J,0,10,16,1.6):x(R,J,0,7.5,14,1.2);return $?Q(Y,$,J,rt):null},Q=(M,V,U,R)=>{let et=[],rt=$=>Xt(U,$,90),Y=Math.atan2(V.u,-V.v),J={k:M,s:V.s,A:et,t:0,vu:!1,pres:!1,ville:R};if(M==="cerf"){let $=1+Math.round(rt(1)*3.2),ct=rt(2)<.62;for(let ut=0;ut<$;ut++){let xt=V.x,At=V.z;if(ut){let C=!1;for(let ot=0;ot<14&&!C;ot++){let gt=rt(10+ut*20+ot)*6.28,Et=2.2+3.6*rt(11+ut*20+ot)+ut*.5;xt=V.x+Math.cos(gt)*Et,At=V.z+Math.sin(gt)*Et,C=p(xt,At,1.1)&&!i.passe(xt,At,7)&&!i.entree(xt,At)&&et.every(yt=>Math.hypot(yt.x-xt,yt.z-At)>2)&&i.pente(xt,At)<.8&&!(yt=>yt.k>=2&&yt.d<i.HALF[yt.k]+2.4)(i.proche(xt,At,12))}if(!C)continue}let B=z(ut===0&&ct?"cerf":"biche").pose(xt,At,rt(4+ut)*6.28,ut===0&&ct?1.08:ut===$-1&&$>2?.76:.94+.08*rt(5+ut));B.etat="broute",B.hc=B.h=rt(6+ut)<.75?1:0,B.att=rt(7+ut)*.9,B.tt=2+5*rt(8+ut),et.push(B)}J.calme=rt(3)<(R>.25?.5:.22)}else if(M==="elan"){let $=z("elan").pose(V.x,V.z,Y+(rt(1)<.5?.35:fn-.35),.97+.1*rt(2));$.etat="broute",$.hc=$.h=.8,$.tt=3,$.att=.5,et.push($)}else{let $=z("renard").pose(V.x,V.z,Y+(V.sd>0?-fn/2:fn/2),1);J.jeu=R<.2&&rt(1)<.5?"mulote":"guide",$.etat="ecoute",$.tt=1.5,J.jeu==="mulote"&&$.pose(V.x,V.z,Y+(rt(2)-.5)*1.4,1),et.push($)}return J},nt={vus:K,get cur(){return H},Bete:y,pool:E,NR:I,sR:k,montre(M,V,U,R,et={}){F();let rt=P(V+U),[Y,J]=D(V+U),$=Math.hypot(Y,J)||1;return H=Q(M,{s:V+U,x:i.px[rt]-J/$*R,z:i.pz[rt]+Y/$*R,sd:Math.sign(R)||1,u:Y/$,v:J/$,d:R},et.h||3,0),Z=-2,H},saute(){F(),Z=-1},cible:null,cri:null,maj(M,V,U,R,et){let rt=V.s;if((Z!==-2||H&&(rt>H.s+110||rt<H.s-260))&&(H&&(rt>H.s+75||rt<H.s-220)&&(F(),Z=-1),!H))for(let ct=0;ct<I;ct++){let ut=k(ct);if(ut-rt>-8&&ut-rt<175&&ct!==Z){Z=ct,H=q(ct);break}}if(nt.cible=null,!H)return;H.t+=M;let Y={x:U.x,y:U.y-.1,z:U.z},J=1e9,$=null;for(let ct of H.A){let ut=Math.hypot(ct.x-Y.x,ct.z-Y.z);if(ct.d=ut,ut<J&&(J=ut,$=ct),ct.m.castShadow=ut<48,ut>45&&ct.v<.1&&(ct.vd=(ct.vd||0)-M)<0){ct.vd=.6;for(let At=1;At<26&&!p(ct.x,ct.z,.7);At++)ct.x+=Math.cos(At*2.4)*At*.5,ct.z+=Math.sin(At*2.4)*At*.5}if(ct.saute=(ct.saute||0)+M,ut>85&&ct.saute<.12)continue;let xt=Math.min(ct.saute,.12);ct.saute=0,H.k==="renard"?W(ct,xt,ut,Y,V,rt):it(ct,xt,ut,Y,V),ct.maj(xt,ut<75?Y:null)}if($&&J<60){let ct=lr(V.cap,Math.atan2($.x-U.x,-($.z-U.z)));nt.cible={g:ct,d:J,y:$.y+$.J[o.tete][1]*$.ech*.7},!H.vu&&Math.abs(ct)<1.1&&J<(H.k==="renard"?22:H.k==="elan"?42:33)&&M&&g(rt,$.x,$.z,$.y)&&(H.vu=!0,K[H.k]+=H.A.length,nt.vient={k:H.k,n:H.A.length,g:ct})}if($&&$.v>2&&M&&s.son){let ct=$.ph*(kh[$.al].saut?1:2)|0;ct!==$.np&&($.np=ct,s.son("pas",Rs(nt.cible?nt.cible.g:0,1),Kt(1-J/45,0,1)*$.q.son))}}},it=(M,V,U,R,et)=>{let rt=H,Y=M.k==="elan",J=Y?34:27+et.v*1.5,$=Y?0:rt.calme?4:9+et.v*.8;if(M.tt-=V,M.etat==="broute"){if(M.lc=0,M.tt<0){M.tt=2+5*Math.random();let ct=Math.random();if(M.vc>0)M.vc=0,M.hc=Y?.8:1;else if(ct<.35)M.hc=0,M.lc=0,M.tt=1.5+Math.random()*2;else if(ct<.6){let ut=M.cap+(Math.random()-.5)*1.2,xt=M.x+Math.sin(ut)*3,At=M.z-Math.cos(ut)*3;p(xt,At,1.2)&&!i.passe(xt,At,7)&&!i.entree(xt,At)&&(M.cc=ut,M.al="pas",M.vc=M.q.pas[0]*.55,M.hc=Y?.5:.55,M.tt=1.6+Math.random()*1.5)}else M.hc=Y?.8:1}U<J&&(M.att-=V)<0&&(M.etat="guet",M.vc=0,M.tt=0)}else if(M.etat==="guet"){M.hc=0,M.lc=1,M.vc=0;let ct=et.s<rt.s+14;if($&&U<$&&ct&&M.att<-.35-M.ech*.2){let ut=v(M,R);ut?(M.etat="fuite",M.cc=ut[0],M.reste=Math.min(ut[1]-3,24+14*Math.random()),M.al=Math.random()<.7?"bond":"galop",M.vc=M.q[M.al][0]*(.85+.3*Math.random()),M.x0=M.x,M.z0=M.z,!rt.pres&&s.son&&(rt.pres=!0,s.son("souffle",Rs(lr(et.cap,Math.atan2(M.x-R.x,-(M.z-R.z))),1),.8))):M.att=99}else M.att-=V,Y&&U<20&&M.tt<-4&&Math.random()<V*.5&&(M.etat="broute",M.att=6,M.tt=3,M.hc=.8);U>J+12&&M.tt<-6&&(M.etat="broute",M.tt=1,M.att=.5)}else M.etat==="fuite"?(M.lc=0,M.hc=0,(Math.hypot(M.x-M.x0,M.z-M.z0)>M.reste||!p(M.x+Math.sin(M.cap)*3,M.z-Math.cos(M.cap)*3,.7))&&(M.vc=0,M.v<.2&&(M.al="pas",M.etat="loin",M.tt=1))):(M.lc=1,M.hc=0,U<8&&(M.etat="guet"))},W=(M,V,U,R,et,rt)=>{let Y=H;if(M.tt-=V,M.lc=U<30?1:0,Y.jeu==="mulote")M.etat==="ecoute"?(M.hc=.35,M.lc=0,M.incl=Math.sin(M.t*1.7),M.plc=M.tt<.6?1:.15,M.tt<0&&U<46&&(M.saut={t:0,d:.58,h:.62,l:1.7},M.plc=0,M.etat="saut",M.incl=0,M.tt=2.6,M.nb=(M.nb||0)+1)):M.etat==="saut"?(M.hc=1,!M.saut&&M.tt<0&&(M.etat=M.nb<3&&U>10?"ecoute":"regarde",M.tt=1.6+Math.random(),M.cc=M.cap+(Math.random()-.5)*.9)):M.etat==="regarde"?(M.hc=0,M.lc=1,U<4.2&&j(M,R)):st(M,U,R);else{let J=($,ct)=>{let ut=P($),xt=i.px[ut]-M.x,At=i.pz[ut]-M.z;return M.cc=Math.atan2(xt,-At),M.vc=ct,M.al=ct>4.2?"galop":ct>1.3?"trot":"pas",Math.hypot(xt,At)};if(M.etat==="ecoute")M.vc=0,M.hc=.2,Y.s-rt<34+et.v*2&&(M.etat="vient",M.sf=Y.s);else if(M.etat==="vient")M.hc=.1,J(Math.max(Y.s,rt+9),3+Math.max(0,et.v-3))<1.6&&(M.etat="guide",M.sf=Math.max(Y.s,rt+9),M.deb=M.sf,M.tt=3,M.pa=0),U<4.5&&j(M,R);else if(M.etat==="guide"){let $=M.sf-rt;if(M.pa>0)M.pa-=V,M.vc=0,M.lc=1,$<7+et.v&&(M.pa=0);else{let ct=Kt(et.v+(11+et.v*.7-$)*.45,0,9);M.sf+=(et.v<.1&&$>9?0:ct)*V,et.v<.1&&$>9?(M.vc=0,M.lc=1):(J(M.sf+2.2,ct),M.lc=0),M.tt<0&&$>9.5+et.v*.7&&et.v<6&&(M.pa=1.5,M.tt=6)}(M.sf-M.deb>95||et.v>7.5||U<4)&&j(M,R),Y.s=Math.max(Y.s,M.sf-30)}else st(M,U,R)}},j=(M,V)=>{let U=v(M,V,2)||v(M,V,2,1);if(M.etat="file",M.pa=0,M.hc=0,M.plc=0,M.incl=0,U)M.cc=U[0],M.reste=Math.min(U[1],30);else{let[R,et]=D(H.s),rt=Math.hypot(R,et)||1,Y=(V.x-M.x)*et-(V.z-M.z)*R>0?-1:1;M.reste=9,M.cc=Math.atan2(et/rt*Y,R/rt*Y)}M.x0=M.x,M.z0=M.z,M.al="galop",M.vc=7},st=(M,V,U)=>{M.lc=0,V<3.2&&M.t>(M.rf||0)&&(M.rf=M.t+1.5,j(M,U)),(Math.hypot(M.x-M.x0,M.z-M.z0)>M.reste||i.dedans(M.x+Math.sin(M.cap)*1.6,M.z-Math.cos(M.cap)*1.6,.5))&&(M.vc=0,M.v<.3&&(M.al="pas",M.lc=1))};return nt}var Tc=`uniform vec3 uWind;
/* balancement : lent pour l'arbre entier, vif pour les feuilles */
vec3 vent(vec3 p,vec3 o,float h,float k){float t=uTime,g=.55+.45*sin(t*.31+o.x*.013+o.z*.017);vec2 b=uWind.xy*uWind.z*g*(sin(t*1.1+o.x*.21+o.z*.13)*.5+.7)*h*h*.045;p.xz+=b*k;p+=k*vec3(sin(t*5.3+p.x*3.1+p.y*2.3),sin(t*4.1+p.z*2.9+p.x)*.6,cos(t*4.7+p.z*3.3+p.y*1.7))*.016*uWind.z*g;return p;}`;function Vh(i){let t=document.createElement("canvas"),e=t.width=1100,n=t.height=832,s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,e,n);let r=s.getImageData(0,0,e,n).data;return(o,a,l)=>{let c=Kt((a/o.WX+.5)*e|0,0,e-1),h=Kt((l/o.WZ+.5)*n|0,0,n-1),d=(h*e+c)*4,f=r[d],m=r[d+1],T=r[d+2],A=(2*m-f-T)/(f+m+T+1),_=(f+m+T)/3;return{ex:A,L:_,bois:Re(.05,.13,A)*Re(108,74,_),brousse:Re(.03,.12,A)}}}async function Gh(i,t,e){let n=e.data,s=n.length,r=H=>e.tex(`feuille_${H}`),o=H=>e.tex(`ecorce_${H}`,!0),a=(H,Z)=>new Z(Si(H).buffer),l={lights:!0,uniforms:()=>({...yn.clone(Wt.lights),...qt})},c=[],h=e.low?26:e.small?38:58,d=e.low?14:26,f=new dn;t.add(f);let m=(H,Z,K)=>{let F=a(H.p,Int16Array),q=a(H.q,Int8Array),Q=a(H.u,Int16Array),nt=H.n,it=new Float32Array(nt*3),W=new Float32Array(nt*4),j=new Float32Array(nt*2);for(let M=0;M<nt;M++){for(let V=0;V<3;V++)it[M*3+V]=F[M*4+V]/32767*Z,W[M*4+V]=q[M*4+V]/127;W[M*4+3]=q[M*4+3]/127,j[M*2]=Q[M*2]/2048*K[0],j[M*2+1]=Q[M*2+1]/2048*K[1]}let st=new fe;return st.setAttribute("position",new jt(it,3)),st.setAttribute("nm",new jt(W,4)),st.setAttribute("uv",new jt(j,2)),st.setIndex(new jt(a(H.i,Uint16Array),1)),st},T=(H,Z)=>`${Z?"":`#include <common>
`}attribute vec4 nm;varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;${Z?"":`
#include <shadowmap_pars_vertex>
`}uniform float uTime;${Tc}
void main(){vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz,wo=(modelMatrix*vec4(o,1.)).xyz;float s=length(instanceMatrix[1].xyz);vec4 p=instanceMatrix*vec4(position,1.);p.xyz=o+vent(p.xyz-o,wo,max(position.y,0.)*sqrt(s),${H?"1.":".35"});vec4 worldPosition=modelMatrix*p;vW=worldPosition.xyz;vN=vec4(normalize(mat3(instanceMatrix)*nm.xyz),nm.w);v=uv;vT=instanceColor;vH=position.y*s;
${Z?"":`vec3 transformedNormal=normalMatrix*vN.xyz;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,A=H=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;uniform sampler2D map;${Pe}
void main(){vec4 t=texture2D(map,v);${H?"float a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(a<.35)discard;":"float a=1.;"}vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN.xyz);vec3 k=t.rgb*${H?"vT*1.25":"mix(vec3(1.),vec3(.8),.3)"};float up=n.y;
{float s=${H?"smoothstep(.34,.92,up*.62+vN.w*.34+(t.g-.12)*1.3)*.92":"smoothstep(.35,.8,up)*.9"};k=mix(k*.8,vec3(.80,.86,.95),s);}
float sh=mix(.09,1.,getShadowMask())*om(vW);vec3 l=lum(n,sh,vN.w);${H?"float tr=pow(max(dot(e,uSun),0.),3.)*.9+.25*max(-dot(n,uSun),0.);l+=uSunC*tr*sh*vN.w*.2;":""}l+=nui(vW,n,vH)*(.4+.6*vN.w);
gl_FragColor=vec4(tone(air(k*l,r)),1.);}`,_=(H,Z)=>new me({side:2,uniforms:{...qt,map:{value:H}},vertexShader:T(Z,!0),fragmentShader:`#include <packing>
varying vec2 v;uniform sampler2D map;void main(){${Z?"if(texture2D(map,v).a<.4)discard;":""}gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});for(let H of n)for(let Z of[0,1]){let K=Z?r(H.leaf):o(H.bark),F=m(Z?H.feuilles:H.bois,H.ext,Z?[1,1]:H.rep),q=new me({lights:!0,side:Z?2:0,uniforms:{...l.uniforms(),map:{value:K}},vertexShader:T(Z),fragmentShader:A(Z)}),Q=new yi(F,q,d);Q.instanceColor=new qe(new Float32Array(d*3),3),Q.customDepthMaterial=_(K,Z),Q.castShadow=Q.receiveShadow=!0,Q.frustumCulled=!1,Q.count=0,Q.f=Z,f.add(Q),c.push(Q)}let u=128,S=e.low?500:e.small?900:1500,b=new Map,y=new fe;y.setAttribute("position",new jt(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),y.setIndex([0,1,2,2,1,3]);let L=new me({side:2,uniforms:{...qt,map:{value:null},uSize:{value:n.map(H=>H.size)},uN:{value:new _e(h,S,1,0)}},vertexShader:`attribute vec4 a,b;uniform float uSize[${s}];uniform vec4 uN;varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform float uTime;${Tc}
void main(){vec3 o=a.xyz+modelMatrix[3].xyz,d=o-cameraPosition;float D=length(d.xz);int k=int(b.w);float s=a.w*uSize[k];vR=normalize(vec3(d.z,0.,-d.x)+1e-5);s*=smoothstep(uN.x*.86,uN.x,D)*(1.-smoothstep(uN.y*.86,uN.y,D));vec3 p=o+vR*position.x*s*.5+vec3(0.,(position.y*1.015-.015)*s,0.);p=vent(p-o,o,position.y*sqrt(a.w),1.)+o;vW=p;float f=fract(a.x*7.3+a.z*3.1);v=vec2((position.x*(f>.5?.496:-.496)+.5+float((k*2+int(f*13.)%2)%4))/4.,1.-(1.-position.y*.996+float(k/2))/4.);q=vec2(position.x,position.y);vT=b.rgb;vA=min(D/400.,1.);vH=position.y*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(s<.02)gl_Position=vec4(2.);}`,fragmentShader:`varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform sampler2D map;${Pe}void main(){vec4 t=texture2D(map,v);if(t.a<mix(.42,.30,vA))discard;vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vR*q.x*.95+vec3(0.,(q.y-.45)*1.3+.25,0.)-e*.75);vec3 l=lum(n,mix(.92,.80,vA)*om(vW),.72+.28*q.y);l+=uSunC*pow(max(dot(e,uSun),0.),3.)*.09+nui(vW,n,vH);vec3 k=t.rgb*mix(vec3(1.12),vec3(.80,.86,.92),vA);gl_FragColor=vec4(tone(air(k*l,r)),1.);}`}),P=(H,Z)=>{let K=H*u-i.WX/2,F=Z*u-i.WZ/2,q=[],Q=Math.floor(u/5.5),nt=u/Q;for(let W=0;W<Q;W++)for(let j=0;j<Q;j++){let st=H*64+j,M=Z*64+W,V=K+(j+Xt(st,M,1))*nt,U=F+(W+Xt(st,M,2))*nt;if(Math.abs(V)>i.WX/2-9||Math.abs(U)>i.WZ/2-9)continue;let R=e.veg(i,V,U),et=i.ville(V,U),rt=Xt(st,M,3),Y=Xt(st,M,4),J=Xt(st,M,5),$=et>.2?.11+.1*R.brousse:Math.max(R.bois*.74,R.brousse*.3,.035);if(rt>$)continue;let ct=i.proche(V,U,9),ut,xt;if(et>.2){if(ut=J<.13?4+(Y*2|0):J<.62?2:J<.75?3:Y>.5?0:6,xt=ut===6?1.6+1.4*Y:ut<2?5+3*Y:7+7*Y,ct.d<i.HALF[Math.max(ct.k,0)]+(ct.k>1?3.6:ut===6?.9:1.5)||i.entree(V,U)||i.dedans(V,U,ut===6?.8:2.6))continue}else{let ot=i.vite(V,U)+i.z0;if(rt<R.bois*.74&&J<Re(1900,2450,ot)*.8+.07?(ut=4+(Y*2|0),xt=7+11*Y*Y):rt<R.bois*.74?(ut=J>.93&&ot>1800?3:J>.86&&ot<1750?2:J>.45?0:1,xt=ut===3?7+5*Y:ut===2?7+6*Y:2.6+2.9*Y):R.brousse>.35?(ut=J>.5?6:1,xt=1.2+1.5*Y):(ut=7,xt=.5+.75*Y),ct.k>=0&&ct.d<i.HALF[ct.k]+(xt<1.4?.55+xt*.5:.9+xt*.12)||i.dedans(V,U,2)||i.flot(V,U).d<1.6)continue}let At=Kt(R.L/105,.7,1.3),B=.86+.28*Xt(st,M,7),C=Xt(st,M,8);q.push([V,i.h(V,U)-.06,U,xt,...ut===7?[1.25*B,1.1*B,1.55*B]:ut>3&&ut<6?[.64*B,.74*B,.7*B]:[(1.02+.45*C)*B*At,1.02*B*At,(.92-.2*C)*B*At],ut,Xt(st,M,9)*6.28])}let it={P:q,x:K+u/2,z:F+u/2,used:0};if(q.length){q.sort((U,R)=>Xt(U[0]*9,U[2]*9,3)-Xt(R[0]*9,R[2]*9,3));let W=new Float32Array(q.length*4),j=new Float32Array(q.length*4),st=1e9,M=-1e9;q.forEach((U,R)=>{W.set([U[0]-it.x,U[1],U[2]-it.z,U[3]],R*4),j.set([U[4],U[5],U[6],U[7]],R*4),st=Math.min(st,U[1]),M=Math.max(M,U[1]+U[3])});let V=new Fn;V.index=y.index,V.setAttribute("position",y.attributes.position),V.setAttribute("a",new qe(W,4)),V.setAttribute("b",new qe(j,4)),V.instanceCount=q.length,V.boundingSphere=new tn(new ft(0,(st+M)/2,0),Math.hypot(u*.72,(M-st)/2)),it.m=new pe(V,L),it.m.position.set(it.x,0,it.z),it.m.updateMatrixWorld(),it.m.matrixAutoUpdate=!1,t.add(it.m)}return it},D={P:[],x:0,z:0,d:0},p=260,g=new qe(new Float32Array(p*4),4),x=new qe(new Float32Array(p*4),4);{let H=new Fn;H.index=y.index,H.setAttribute("position",y.attributes.position),H.setAttribute("a",g),H.setAttribute("b",x),H.instanceCount=0,D.m=new pe(H,L),D.m.frustumCulled=!1,t.add(D.m)}let v=H=>{D.P=H.slice(0,p).map(Z=>[Z.x,i.h(Z.x,Z.z)-.06,Z.z,Z.h,.64,.74,.7,4+(Xt(Z.x*9,Z.z*9,6)*2|0),Xt(Z.x*9,Z.z*9,7)*6.28]),D.P.forEach((Z,K)=>{g.array.set(Z.slice(0,4),K*4),x.array.set(Z.slice(4,8),K*4)}),g.needsUpdate=x.needsUpdate=!0,D.m.geometry.instanceCount=D.P.length,z=null},E=0,z=null,w=new xe,N=new Un,I=new ft(0,1,0),k=new ft,G=new ft;return{meshes:c,RN:h,im:L,jardins:v,proche(H,Z,K){let F=Math.floor((H+i.WX/2)/u),q=Math.floor((Z+i.WZ/2)/u);for(let Q=F-1;Q<=F+1;Q++)for(let nt=q-1;nt<=q+1;nt++){let it=b.get(Q*1e3+nt);if(it&&Math.abs(it.x-H)<u/2+K&&Math.abs(it.z-Z)<u/2+K){for(let W of it.P)if(W[7]!==7&&Math.abs(W[0]-H)<K&&Math.abs(W[2]-Z)<K)return!0}}return D.P.some(Q=>Math.hypot(Q[0]-H,Q[2]-Z)<K+Q[3]*.22)},get n(){return f.children.reduce((H,Z)=>H+(Z.f?0:Z.count),0)},hiver(H){L.uniforms.map.value=H,c.forEach((Z,K)=>{Z.off=Z.f&&!n[K>>1].name.startsWith("sapin"),Z.visible=!Z.off})},maj(H,Z,K,F=1){E++;let q=performance.now(),Q=S*F,nt=Math.max(0,Math.floor((H.x-Q+i.WX/2)/u)),it=Math.floor((H.x+Q+i.WX/2)/u),W=Math.max(0,Math.floor((H.z-Q+i.WZ/2)/u)),j=Math.floor((H.z+Q+i.WZ/2)/u),st=[];for(let V=nt;V<=it;V++)for(let U=W;U<=j;U++){let R=Math.hypot((V+.5)*u-i.WX/2-H.x,(U+.5)*u-i.WZ/2-H.z);R<Q+60&&st.push([R,V,U])}st.sort((V,U)=>V[0]-U[0]);let M=0;for(let[V,U,R]of st){let et=U*1e3+R,rt=b.get(et);if(!rt){if(!K&&performance.now()-q>e.budget){M++;continue}b.set(et,rt=P(U,R))}if(rt.used=E,rt.d=V,rt.m){rt.m.visible=!0;let Y=V<200?1:Kt(330/V,.22,1);rt.m.geometry.instanceCount=Math.ceil(rt.P.length*Y)}}for(let[V,U]of b)U.used!==E&&(U.m&&(U.m.visible=!1),(E-U.used>900||b.size>700)&&(U.m&&(t.remove(U.m),U.m.geometry.dispose()),b.delete(V)));if(L.uniforms.uN.value.y=Q,!z||Math.hypot(z.x-H.x,z.z-H.z)>2.5||K){z={x:H.x,z:H.z};let V=Math.round(H.x/64)*64,U=Math.round(H.z/64)*64;f.position.set(V,0,U),f.updateMatrixWorld();let R=[];for(let Y of D.P){let J=Math.hypot(Y[0]-H.x,Y[2]-H.z);J<h+3&&R.push([J,Y])}for(let[Y,J,$]of st){if(Y>h+95)break;let ct=b.get(J*1e3+$);if(ct)for(let ut of ct.P){let xt=Math.hypot(ut[0]-H.x,ut[2]-H.z);xt<h+3&&R.push([xt,ut])}}R.sort((Y,J)=>Y[0]-J[0]);let et=new Array(s).fill(0),rt=h;for(let[Y,J]of R){let $=J[7];if(et[$]>=d){rt=Math.min(rt,Y);continue}let ct=et[$]++;w.compose(k.set(J[0]-V,J[1],J[2]-U),N.setFromAxisAngle(I,J[8]),G.set(J[3],J[3],J[3]));for(let ut of[0,1]){let xt=c[$*2+ut];xt.setMatrixAt(ct,w),xt.instanceColor.setXYZ(ct,J[4],J[5],J[6])}}c.forEach((Y,J)=>{Y.count=et[J>>1],Y.instanceMatrix.needsUpdate=Y.instanceColor.needsUpdate=!0,Y.visible=!Y.off&&Y.count>0}),L.uniforms.uN.value.x=rt}return M}}}function Wh(i,t,e){let r=new Float32Array(32768),o=new xn(r,128,128,nr,_n);o.minFilter=o.magFilter=cn;let a={value:o},l={value:new ft},c=1e9,h=0,d=document.createElement("canvas");d.width=512,d.height=256;let f=d.getContext("2d"),m=1,T=()=>Xt(m++,5,9);for(let[L,P,D,p,g]of[[0,30,70,246,.5],[256,17,90,250,.75]]){let x=[];for(let v=0;v<P;v++){let E=T()-.5;x.push([L+128+E*214,(D+(p-D)*T()*T())*(1-2.2*E*E),(T()-.5)*60+E*70,T()])}x.sort((v,E)=>E[1]-v[1]);for(let[v,E,z,w]of x){let N=.9+1*T(),I=105+130*w,k=f.createLinearGradient(0,256,0,256-E);k.addColorStop(0,`rgb(${I*.42|0},${I*.42|0},${I*.42|0})`),k.addColorStop(1,`rgb(${I|0},${I|0},${I|0})`),f.fillStyle=k;let G=Kt(v+z,L+6,L+250),H=256-E,Z=v+z*.25,K=256-E*.6;if(f.beginPath(),f.moveTo(v-N,256),f.quadraticCurveTo(Z-N*.8,K,G,H),f.quadraticCurveTo(Z+N*.8,K,v+N,256),f.fill(),T()<g){f.fillStyle=`rgb(${I|0},${I|0},${I|0})`;for(let F=0;F<9;F++)f.beginPath(),f.ellipse(G-z*.05*F+(F%2?3:-3),H+F*5,2.6,5,z/200,0,7),f.fill()}}}{let L=f.getImageData(0,0,512,256),P=L.data;for(let g=0;g<P.length;g+=4)P[g+3]||(P[g]=P[g+1]=P[g+2]=120);let D=new Uint8Array(P.buffer.slice(0)),p=new xn(D,512,256);p.flipY=!1,p.generateMipmaps=!0,p.minFilter=ln,p.magFilter=Oe,p.anisotropy=4,p.needsUpdate=!0,e.blade=p}let A=new fe,_=[],u=[],S=[];for(let L=0;L<3;L++){let P=L*Math.PI/3,D=Math.cos(P)*.5,p=Math.sin(P)*.5,g=_.length/3;_.push(-D,0,-p,D,0,p,-D,1,-p,D,1,p),u.push(0,1,1,1,0,0,1,0),S.push(g,g+1,g+2,g+2,g+1,g+3)}A.setAttribute("position",new jt(new Float32Array(_),3)),A.setAttribute("uv",new jt(new Float32Array(u),2)),A.setIndex(S);let b=(L,P,D,p)=>{let g=Math.ceil(L*2/P),x=new Fn;x.index=A.index,x.setAttribute("position",A.attributes.position),x.setAttribute("uv",A.attributes.uv),x.instanceCount=g*g;let v=new me({side:2,lights:!0,uniforms:{...yn.clone(Wt.lights),...qt,map:{value:e.blade},uH:a,uO:l,Q:{value:e.Q},Ph:{value:null},C0:{value:e.E.L[0].t},k0:e.E.L[0].u,uB:e.uB,uG:{value:new _e(g,P,L,p)},uC:{value:new ce},uSz:{value:D},uD:{value:1}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
uniform sampler2D uH,Q,Ph,C0;uniform vec3 uO,k0;uniform vec4 uG,uB;uniform vec2 uC;uniform float uSz,uD;varying vec2 v;varying vec3 vK,vW;varying float vY;${Pe}${Tc}
float hh(ivec2 p){p&=1023;return fract(sin(float(p.x)*12.9898+float(p.y)*78.233)*43758.5453);}
float H(vec2 p){vec2 q=clamp((p-uO.xy)*${(128/128).toFixed(1)}-.5,vec2(0.),vec2(126.));ivec2 i=ivec2(q);vec2 f=q-vec2(i);return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y);}
void main(){gl_Position=vec4(2.);int n=int(uG.x);ivec2 c=ivec2(gl_InstanceID%n,gl_InstanceID/n)-n/2+ivec2(uC);float a=hh(c),b=hh(c+ivec2(311,97)),e=hh(c+ivec2(29,571));vec2 p=(vec2(c)+vec2(a,b))*uG.y,d=p-cameraPosition.xz;float D=length(d);
if(D>uG.z||D<uG.w*.7)return;
vec3 M=textureLod(C0,(p-k0.xy)*k0.z+.5,0.).rgb;float m=max(M.r*1.15,max(M.g,M.b)*2.);if(m>.62)return;
vec2 w=p/uB.xy+.5;w.y+=uB.z*w.y*(1.-w.y);vec3 ph=textureLod(Ph,w,0.).rgb,g8=pow(ph,vec3(.4545));float ex=(2.*g8.g-g8.r-g8.b)/(g8.r+g8.g+g8.b+.01),L=dot(ph,vec3(.3333)),cl=textureLod(Q,p/19.,0.).r,cm=textureLod(Q,p/67.,0.).g,green=smoothstep(.05,.15,ex+(cl-.5)*.1);
float dens=smoothstep(.30,.62,cl*.55+cm*.35+.12+green*.12);dens*=.34;float ur=smoothstep(.12,.5,texelFetch(uH,ivec2(clamp(p-uO.xy,vec2(0.),vec2(127.))),0).g);dens*=1.-ur*.97;if(hh(c+ivec2(83,7))>dens*uD)return;
float y0=H(p),sl=length(vec2(H(p+vec2(1.,0.))-H(p-vec2(1.,0.)),H(p+vec2(0.,1.))-H(p-vec2(0.,1.))))*.5;
float s=uSz*(.42+.80*e*e)*(1.-smoothstep(.28,.62,m))*(1.-smoothstep(uG.z*.62,uG.z*.98,D))*smoothstep(uG.w*.7,uG.w+.01,D)*(1.-smoothstep(.75,1.1,sl))*mix(1.,.30+.25*step(.9,e),ur);green=max(green,ur*(.75+.25*cl));if(s<.03)return;
vec3 q=position;q.xz*=s*(.95+.5*b);q.y*=s*(.8+.5*a);float ca=cos(a*6.28),sa=sin(a*6.28);q.xz=mat2(ca,-sa,sa,ca)*q.xz;
float t=uTime;vec2 wi=uWind.xy*uWind.z*(.25+.9*textureLod(Q,p/37.-t*vec2(.05,.035),0.).r)*(1.+.35*sin(t*3.1+a*9.+p.x));q.xz+=wi*position.y*position.y*.38*s;
vec3 P=vec3(p.x,y0-.03,p.y)+q;vW=P;v=vec2(uv.x*.5+(e>.55?.5:0.),uv.y);vY=position.y;
vec3 dry=mix(vec3(.265,.185,.082),vec3(.43,.325,.165),b)*(.70+L*1.2)*mix(.72,1.2,cm),lush=mix(vec3(.125,.195,.045),vec3(.25,.30,.095),b);vK=mix(dry,lush,clamp(green*.9+(a-.5)*.3,0.,1.));vK=mix(vec3(.235,.195,.145),vec3(.37,.325,.25),b);
vec4 worldPosition=vec4(P,1.);vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec3 vK,vW;varying float vY;uniform sampler2D map;${Pe}
void main(){vec4 t=texture2D(map,v);vec3 r=vW-cameraPosition;if(t.a<mix(.40,.16,smoothstep(2.,16.,length(r))))discard;vec3 e=normalize(r);float sh=mix(.24,1.,getShadowMask())*om(vW);vec3 l=lum(normalize(vec3(uSun.x*.35,1.,uSun.z*.35)),sh,.35+.65*vY);l+=uSunC*sh*(.10+pow(max(dot(e,uSun),0.),3.)*.9)*vY+nui(vW,vec3(0.,1.,0.),vY*.4);gl_FragColor=vec4(tone(air(vK*(.18+t.r*1.25)*mix(.55,1.1,vY)*l,r)),1.);}`}),E=new pe(x,v);return E.frustumCulled=!1,E.receiveShadow=!0,t.add(E),{M:E,m:v,step:P}},y=e.low?[b(13,.5,.42,0)]:e.small?[b(15,.29,.34,0),b(44,1.05,.52,13)]:[b(22,.25,.33,0),b(70,.85,.5,19)];return{L:y,maj(L,P,D){let p=L.x+P*18,g=L.z+D*18;if(Math.hypot(p-c,g-h)>20){c=p,h=g;let x=Math.round(p-128/2),v=Math.round(g-128/2),E=128/128,z=new Float32Array(16384*2),w=y.x0!==void 0;for(let N=0;N<128;N++)for(let I=0;I<128;I++){let k=I+x-y.x0,G=N+v-y.z0,H=(N*128+I)*2,Z=(G*128+k)*2,K=w&&k>=0&&G>=0&&k<128&&G<128;z[H]=K?r[Z]:i.h(x+(I+.5)*E,v+(N+.5)*E),z[H+1]=K?r[Z+1]:i.ville(x+(I+.5)*E,v+(N+.5)*E)}r.set(z),y.x0=x,y.z0=v,o.needsUpdate=!0,l.value.set(x,v,0)}for(let x of y)x.m.uniforms.uC.value.set(Math.floor(L.x/x.step),Math.floor(L.z/x.step))}}}function qh(i,t,e){let n=e.low?60:220,s=[0,1,2].map(h=>{let d=new Js(1,3),f=d.attributes.position;for(let m=0;m<f.count;m++){let T=f.getX(m),A=f.getY(m),_=f.getZ(m),u=1;for(let S=0;S<9;S++){let b=Xt(S,h,1)*6.28,y=Xt(S,h,2)*2-1,L=Math.sqrt(1-y*y),P=T*Math.cos(b)*L+A*y+_*Math.sin(b)*L,D=.62+.3*Xt(S,h,3);P*u>D&&(u=D/P)}f.setXYZ(m,T*u*1.2,A*u*.75,_*u)}return d.computeVertexNormals(),d}),r=new me({lights:!0,uniforms:{...yn.clone(Wt.lights),...qt,Lc:{value:e.sols.c},Ln:{value:e.sols.n}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW,vN,vL;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vL=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vL;uniform sampler2DArray Lc,Ln;${Pe}
void main(){vec3 r=vW-cameraPosition,n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vL*.7;vec3 k=texture(Lc,vec3(p.zy,2.)).rgb*w.x+texture(Lc,vec3(p.xz,2.)).rgb*w.y+texture(Lc,vec3(p.xy,2.)).rgb*w.z;vec2 q=(texture(Ln,vec3(p.zy,2.)).xy*w.x+texture(Ln,vec3(p.xz,2.)).xy*w.y+texture(Ln,vec3(p.xy,2.)).xy*w.z)*2.-1.;n=normalize(n+vec3(q.x,0.,q.y)*.8);k=mix(k,vec3(.80,.86,.95),smoothstep(.45,.75,n.y));gl_FragColor=vec4(tone(air(k*(lum(n,getShadowMask()*om(vW),.85)+nui(vW,n,.3)),r)),1.);}`}),o=s.map(h=>{let d=new yi(h,r,n);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,t.add(d),d}),a=null,l=new We,c=e.low?40:95;return{maj(h){if(a&&Math.hypot(a.x-h.x,a.z-h.z)<14)return;a={x:h.x,z:h.z};let d=[0,0,0],f=3.4,m=Math.round(h.x/64)*64,T=Math.round(h.z/64)*64;for(let A of o)A.position.set(m,0,T),A.updateMatrixWorld();for(let A=Math.floor((h.x-c)/f);A<=(h.x+c)/f;A++)for(let _=Math.floor((h.z-c)/f);_<=(h.z+c)/f;_++){let u=Xt(A,_,31);if(u>.1)continue;let S=(A+Xt(A,_,32))*f,b=(_+Xt(A,_,33))*f;if(Math.hypot(S-h.x,b-h.z)>c)continue;let L=i.pente(S,b);if(i.ville(S,b)>.15||u>.012+Re(.35,.9,L)*.09)continue;let D=Xt(A,_,34)*3|0,p=.1+.62*Xt(A,_,35)**3*(1+L),g=i.proche(S,b,9);g.k>=0&&g.d<i.HALF[g.k]+p*1.2+.1||d[D]>=n||(l.position.set(S-m,i.h(S,b)+p*.12,b-T),l.rotation.set(Xt(A,_,36)*.7,Xt(A,_,37)*6.28,Xt(A,_,38)*.7),l.scale.setScalar(p),l.updateMatrix(),o[D].setMatrixAt(d[D]++,l.matrix))}o.forEach((A,_)=>{A.count=d[_],A.instanceMatrix.needsUpdate=!0})}}}function Xh(i,t){let e=i.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return null;let n=t?4:6,s=new Bi(-1,1,1,-1,0,1),r=new fe;r.setAttribute("position",new jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new Ui,a=new pe(r);a.frustumCulled=!1,o.add(a);let l={type:Hn,format:nn,minFilter:Oe,magFilter:Oe,depthBuffer:!1,generateMipmaps:!1},c=new pn(4,4,{...l,depthBuffer:!0,samples:t?2:4}),h=!t;h&&(c.depthTexture=new Fi(4,4,kn));let d=Array.from({length:n},()=>new pn(2,2,l)),f=Array.from({length:n-1},()=>new pn(2,2,l)),m=h?new pn(2,2,{format:Vn,depthBuffer:!1}):null,T="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",A=(D,p)=>new me({uniforms:D,vertexShader:T,fragmentShader:"varying vec2 v;"+p,depthTest:!1,depthWrite:!1,toneMapped:!1}),_=()=>({value:null}),u=()=>({value:new ce}),S=A({T:_(),p:u(),k:{value:0}},"uniform sampler2D T;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(T,v+o*p).rgb,vec3(24.));return k>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 c=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(c*.125+(s(vec2(0.))*.25+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625),1.);}"),b=A({T:_(),S:_(),p:u(),k:{value:.5}},"uniform sampler2D T,S;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(T,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);c+=texture2D(T,v+o*p).rgb*2.+texture2D(T,v+(o+o.yx*vec2(1.,-1.))*p).rgb;}gl_FragColor=vec4(texture2D(S,v).rgb+c/16.*k,1.);}"),y=h?A({Z:_(),I:{value:new xe},q:{value:new _e}},`uniform sampler2D Z;uniform vec4 q;/* demi-champs, proche, loin */float z(vec2 u){float d=texture2D(Z,u).r*2.-1.;return 2.*q.z*q.w/(q.w+q.z-d*(q.w-q.z));}vec3 P(vec2 u){float d=z(u);return vec3((u*2.-1.)*q.xy*d,-d);}
void main(){float d=z(v);if(d>90.){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec2 e=1./vec2(textureSize(Z,0));vec3 a=P(v+vec2(e.x,0.))-p,a2=p-P(v-vec2(e.x,0.)),b=P(v+vec2(0.,e.y))-p,b2=p-P(v-vec2(0.,e.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));float R=mix(.35,1.5,smoothstep(2.,30.,d)),s=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<10;i++){float f=(float(i)+.6)/10.,t=float(i)*2.39996+g;vec2 o=vec2(cos(t),sin(t))*sqrt(f)*R/d/q.xy*.5;o=clamp(o,-.16,.16);vec3 w=P(v+o)-p;float l=length(w);s+=max(dot(w,n)/max(l,.001)-.12,0.)*smoothstep(R*1.8,R*.5,l);}float k=1.-s/10.*1.9;gl_FragColor=vec4(mix(clamp(k,0.,1.),1.,smoothstep(45.,90.,d)));}`):null,L=A({T:_(),B:_(),O:_(),p:u(),k:{value:.05},a:{value:h?1:0},uTime:qt.uTime,n:qt.uNuit},`uniform sampler2D T,B,O;uniform vec2 p;uniform float k,a,uTime,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+uTime*3.7)*43758.5453);}
void main(){vec3 c=texture2D(T,v).rgb;if(a>.5){float o=(texture2D(O,v+p*vec2(.5,1.)).r+texture2D(O,v+p*vec2(-1.,.5)).r+texture2D(O,v+p*vec2(-.5,-1.)).r+texture2D(O,v+p*vec2(1.,-.5)).r)*.25;c*=mix(o,1.,smoothstep(.8,3.,max(c.r,c.g)));}c=mix(c,texture2D(B,v).rgb*.34,k);
vec2 q=v-.5;c*=1.-dot(q,q)*mix(.34,.55,n);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.11),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*mix(.012,.022,n);gl_FragColor=vec4(c,1.);}`),P=(D,p)=>{a.material=D,i.setRenderTarget(p),i.render(o,s)};return{taille(D,p){c.setSize(D,p);let g=D,x=p;d.forEach((v,E)=>{g=Math.max(2,g>>1),x=Math.max(2,x>>1),v.setSize(g,x),E<n-1&&f[E].setSize(g,x)}),m&&m.setSize(Math.max(2,D>>1),Math.max(2,p>>1))},rendre(D,p){i.setRenderTarget(c),i.clear(),i.render(D,p);let g=i.shadowMap.autoUpdate;if(i.shadowMap.autoUpdate=!1,h){y.uniforms.Z.value=c.depthTexture;let v=Math.tan(p.fov*Math.PI/360);y.uniforms.q.value.set(v*p.aspect,v,p.near,p.far),P(y,m),L.uniforms.O.value=m.texture,L.uniforms.p.value.set(1/m.width,1/m.height)}let x=c;d.forEach((v,E)=>{S.uniforms.T.value=x.texture,S.uniforms.p.value.set(1/x.width,1/x.height),S.uniforms.k.value=E?0:1,P(S,v),x=v});for(let v=n-2;v>=0;v--)b.uniforms.T.value=x.texture,b.uniforms.S.value=d[v].texture,b.uniforms.p.value.set(1/x.width,1/x.height),b.uniforms.k.value=.85,P(b,f[v]),x=f[v];L.uniforms.T.value=c.texture,L.uniforms.B.value=x.texture,L.uniforms.k.value=qt.uNuit.value>.5?.17:qt.uSoir.value>.5?.1:.055,P(L,null),i.shadowMap.autoUpdate=g},fermer(){for(let D of[c,...d,...f,m])D&&D.dispose();c.depthTexture&&c.depthTexture.dispose();for(let D of[S,b,y,L])D&&D.dispose();r.dispose()}}}function Yh(i,t,e){let n=1e9,s=-1e9;for(let P of i.py)n=Math.min(n,P),s=Math.max(s,P);let r=Kt(Pt(n,s,.44),Math.min(1565-i.z0,s-45),1760-i.z0),o=512,a=384,l=new Uint16Array(o*a);for(let P=0,D=0;P<a;P++)for(let p=0;p<o;p++,D++)l[D]=Hs.toHalfFloat(i.vite((p/(o-1)-.5)*i.WX,(P/(a-1)-.5)*i.WZ));let c=new xn(l,o,a,Vn,Hn);c.minFilter=c.magFilter=Oe,c.needsUpdate=!0;let h=e.low?72:e.small?112:176,d=[0,0,0],f=[],m=[0];for(let P=7;P<62e3;P*=e.low?1.16:e.small?1.1:1.07)m.push(P);for(let P=1;P<m.length;P++)for(let D=0;D<h;D++){let p=(D+P%2*.5)/h*2*Math.PI;d.push(Math.cos(p)*m[P],0,Math.sin(p)*m[P]);let g=1+(P-1)*h+D,x=1+(P-1)*h+(D+1)%h;if(P===1)f.push(0,x,g);else{let v=g-h,E=x-h;P%2?f.push(v,E,g,E,x,g):f.push(v,x,g,v,E,x)}}let T=new fe;T.setAttribute("position",new jt(new Float32Array(d),3)),T.setIndex(f);let A=`uniform sampler2D Q;
/* bruit sans grain : la petite image, liss\xE9e entre ses points */
float ro(vec2 u){u=u*32.+.5;vec2 i=floor(u),f=fract(u);f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(Q,(i+f-.5)/32.,3.).r*2.-1.;}
/* relief de la nappe : houle large, puis bourrelets ronds */
float nue(vec2 p,float d){vec2 t=uTime*vec2(1.9,1.1);float a=ro((p+t)/9000.),b=ro((p+t*1.4)/3300.+.37),c=ro((p.yx+t*1.9)/1250.+.61);b=1.-b*b*2.4;c=1.-c*c*2.2;return a*34.+(b*20.-12.)*(1.-smoothstep(16000.,36000.,d))+(c*15.-9.)*(1.-smoothstep(5000.,14000.,d));}`,_=new me({transparent:!0,depthWrite:!1,side:2,uniforms:{...qt,Q:{value:e.Q},uAlt:{value:c}},vertexShader:`varying vec3 vW;${Pe}${A}
void main(){vec3 p=position+vec3(uEye.x,uMet.z,uEye.z);float d=length(position.xz);p.y+=nue(p.xz,d)*smoothstep(0.,60.,d);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vW;uniform sampler2D uAlt;${Pe}${A}
void main(){vec3 r=vW-cameraPosition;float d=length(r.xz),e=max(12.,d*.010);vec2 p=vW.xz;float h=nue(p,d);vec3 n=normalize(vec3(h-nue(p+vec2(e,0.),d),e*.85,h-nue(p+vec2(0.,e),d)));float g=texture2D(Q,p/164.+uTime*.004).r*.6+texture2D(Q,p.yx/47.+uTime*.006).r*.4;n=normalize(n+vec3(texture2D(Q,p/210.).b-.5,0.,texture2D(Q,p/210.).a-.5)*.55*(1.-smoothstep(600.,3500.,d)));
/* creux bleut\xE9s, cr\xEAtes au soleil, lumi\xE8re qui traverse les bourrelets */
float ha=clamp((h+26.)/60.,0.,1.),ndl=dot(n,uSun),s=pow(max(dot(normalize(r),uSun),0.),6.);vec3 c=vec3(.80,.82,.86)*(uSunC*(max(ndl*.70+.22,0.)*mix(.45,1.,ha)+s*.20*ha)+uSkyC*mix(.60,1.05,ha))*(.90+.20*g);
/* la nuit, la ville \xE9claire la nappe par dessous */
if(uNuit+uSoir>.01){float v=exp(-pow((p.x+1500.)/9000.,2.))*mix(1.,.45,smoothstep(12000.,40000.,p.y))*smoothstep(-15000.,-6000.,p.y),q=texture2D(Q,p/9000.+.2,3.).r,b=texture2D(Q,p/3600.+.7,2.).r;c+=vec3(1.,.56,.25)*max(uNuit,uSoir*.10)*v*(.018+.15*pow(q*.55+b*.6,3.))*(1.25-ha*.75);}
vec2 u=p/uOmS+.5;float t=textureLod(uAlt,clamp(u,0.,1.),0.).r,k=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.),a=mix(1.,smoothstep(-6.,30.,vW.y-t+(g-.5)*34.),k);a*=smoothstep(14.,120.,length(r))*smoothstep(uMet.z-4.,uMet.z+26.,uEye.y)*uMet.y;if(a<.004)discard;
gl_FragColor=vec4(tone(air(c,r)),a);}`}),u=new pe(T,_);u.frustumCulled=!1,u.renderOrder=7,u.visible=!1,t.add(u);let S={n:0,m:0,cn:0,cm:0,mode:"auto",t:0,fin:45,dernier:-999,vite:0},b={clair:[0,0],neige:[1,0],mer:[0,1]},y=(P,D)=>{[S.cn,S.cm]=b[P],S.etat=P,S.vite=D};return y("clair",1),{S,T:r,N:u,maj:(P,D,p)=>{if(S.mode==="auto"&&p){S.t+=P;let x=D.y>r+32;S.etat==="clair"&&x&&S.t>25&&qt.uTime.value-S.dernier>260?(y("mer",14),S.fin=S.t+150):S.t>S.fin&&(S.etat==="clair"?(y("neige",16),S.fin=S.t+80+40*Math.random()):(S.etat==="mer"&&(S.dernier=qt.uTime.value),y("clair",16),S.fin=S.t+60+30*Math.random()))}let g=(x,v)=>S.vite?x+Kt(v-x,-P/S.vite,P/S.vite):v;S.n=g(S.n,S.cn),S.m=g(S.m,S.cm),Fh(Re(0,1,S.n),Re(0,1,S.m),r,D.y),u.visible=S.m>.004&&D.y>r-6},get neige(){return S.n},get couvert(){return qt.uMet.value.w},mode(P,D){S.mode=P,P==="auto"?(S.t=0,S.fin=30,S.etat==="clair"&&(S.dernier=-999),D&&y("clair",0)):y(P,D?0:5)},cache(P,D,p,g){let x=Math.hypot(P-g.x,D-g.y,p-g.z);return S.n>.25&&x*S.n>900||S.m>.3&&(D<r+4||g.y<r-8)}}}var aa=i=>[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)],Zi=i=>i.split(" ").map(aa),Zh=Zi("8d5140 9a5f4a 7b4c3e a9775f b3937a 94654f"),Yi=Zi("e9e6de d3d6d5 aab4b8 78878e 4e5b63 ddd2bd 8d9788 b9ac93 57665c c9c3b4"),$h=Zi("dcd2bf e8e2d5 cbbba1 b3a794 d9d6cf"),Ac=Zi("9e968a 8d867d b4a998 a29a92"),B0=Zi("80553a 634530 9a6d47 4c3a2e"),O0=Zi("403e3c 4d4844 57504a 34363a 5e5650"),k0=Zi("7a1f1c 1f3040 22372c 5b3a22 2b2b2d 8a5a2a"),oa=aa("efede8"),H0=aa("26282b"),V0=aa("4a3b30"),hr=[[1,.7,.36],[1,.07,.04],[.08,1,.16],[.08,.22,1],[1,.52,.06],[.72,.86,1],[1,.14,.55]],Jh=[[0],[0],[0],[1,2,3,4,6],[1,2,3,4],[1,5],[3,5],[1,2],[5]];function jh(i){let{F:t,FS:e,GR:n}=i,s=new Map,r=(l,c)=>{let h=s.get(l);if(h)return h;let d=n[l],f=F=>Xt(l,F,77),m=(F,q)=>F[f(q)*F.length|0],T=i.socle(l),A=d.i*e,_=t[A+7]===2,u=f(1),S=d.et>1?2:1,b=_?"garage":S===1?u<.42?"ranch":u<.7?"cottage":u<.86?"moderne":"tradition":u<.34?"tradition":u<.58?"cottage":u<.72?"tudor":"moderne",y={ranch:()=>({pente:.3+.1*f(2),croupe:f(3)<.5,deb:.75,m:2,c:m(Zh,4),m2:0,mp:f(5)<.5?13:1,cp:m(Yi,6),cad:oa,fen:[1.7,1.25,1],cor:2}),cottage:()=>({pente:.62+.22*f(2),croupe:!1,deb:.6,m:f(5)<.3?13:1,c:m(Yi,4),m2:3,h2:1.05,c2:m(Ac,7),mp:13,cp:m(Yi,6),cad:oa,fen:[1.05,1.45,2],cor:3}),tradition:()=>({pente:.52+.2*f(2),croupe:f(3)<.35,deb:.45,m:f(5)<.55?2:1,c:null,m2:0,mp:1,cp:m(Yi,6),cad:oa,fen:[1.05,1.5,3],vol:f(8)<.7,cor:1}),tudor:()=>({pente:.95+.25*f(2),croupe:!1,deb:.4,m:f(5)<.5?2:4,c:null,m2:3,h2:2.75,c2:m(Ac,7),mp:4,cp:m($h,6),cad:V0,fen:[1.1,1.4,4],cor:1,pans:!0}),moderne:()=>({pente:.14+.16*f(2),croupe:f(3)<.25,deb:1,m:f(5)<.5?4:13,c:null,m2:3,h2:f(9)<.6?2.75:1.05,c2:m(Ac,7),mp:7,cp:m(B0,6),cad:H0,fen:[2.3,1.75,5],cor:4}),garage:()=>({pente:.42,croupe:!1,deb:.35,m:1,c:m(Yi,4),m2:0,mp:1,cp:m(Yi,4),cad:oa,fen:[.9,.9,1],cor:0})}[b]();y.c||(y.c=y.m===2?m(Zh,4):y.m===4?m($h,4):m(Yi,4)),y.toit=m(O0,10),y.porte=m(k0,11),h={id:l,st:b,S:y,y0:T,g:d,x:t[A],z:t[A+1],r:f,V:[],lampes:[],allees:[],sapins:[],src:[]},c||s.set(l,h);let L=t[A+4],P=[];for(let F=d.i;F<d.i+d.n;F++){let q=F*e,Q=((t[q+4]-L)%Math.PI+Math.PI)%Math.PI,nt=Math.abs(Q-Math.PI/2)<.06,it=nt||Q<.06||Q>Math.PI-.06;P.push({b:q,x:t[q],z:t[q+1],hu:(nt?t[q+3]:t[q+2])/2,hv:(nt?t[q+2]:t[q+3])/2,a:it?L:t[q+4],eq:it})}let D=Math.cos(L),p=Math.sin(L),g=P[0];for(let F of P){let q=F.x-g.x,Q=F.z-g.z;F.u=q*D+Q*p,F.v=Q*D-q*p}let x=(F,q,Q,nt)=>{let it=F.a+(q?Math.PI/2:0),W=q?F.hv:F.hu,j=q?F.hu:F.hv;return{b:F.b,x:F.x,z:F.z,a:it,hl:W,hw:j,y1:2.75,rise:y.pente*j,hip:0,rv:0,ext:[0,0],...nt}},v=S===2&&(b==="cottage"||b==="tudor"||b==="tradition"&&f(33)<.45);v&&(y.pente=Math.max(y.pente,.78+.2*f(2)),y.croupe=!1,h.demi=!0);let E=S===2?v?3.55:5.45:2.8,z=g.hu>=g.hv?0:1,w=x(g,z,0,{y1:_?2.5:E});w.rise=Math.min(w.rise,b==="moderne"?1.7:v?5.6:4.6),w.pt=w.rise/w.hw,y.croupe&&w.hl>w.hw+.8&&(w.hip=w.hw),b==="moderne"&&!y.croupe&&(w.rv=f(12)<.5?.45:-.45),w.hl<w.hw*1.12&&y.croupe&&(w.hip=Math.min(w.hw,w.hl-.2)),h.V.push(w);for(let F of P.slice(1)){if(i.ote.has(F.b))continue;let q={y1:S===2&&!v&&f(20+F.b)<.5&&F.hu*F.hv>9?5.3:_?2.4:2.7},Q=F.hu>=F.hv?0:1,nt=null;if(F.eq){let it=Math.abs(F.u-g.u)-g.hu-F.hu,W=Math.abs(F.v-g.v)-g.hv-F.hv,j=it>W?0:1,st=Math.sign(j?F.v-g.v:F.u-g.u),M=2*(j?F.hv:F.hu),V=2*(j?F.hu:F.hv);if(Math.max(it,W)>-2.5)if(M<3.2&&V>M*1.4){nt=x(F,1-j,0,{y1:q.y1}),nt.y1=Math.min(q.y1,w.y1)-.25,nt.rise=Math.min(.9,M*.28);let U=j?[-p*st,D*st]:[D*st,p*st],R=[-Math.sin(nt.a),Math.cos(nt.a)];nt.rv=U[0]*R[0]+U[1]*R[1]>0?-1:1,nt.y1-=nt.rise*.6}else{nt=x(F,j,0,q);let U=j!==z;nt.rise=y.pente*nt.hw,nt.y1+nt.rise>w.y1+w.rise-.12&&(nt.rise=Math.max(.5,w.y1+w.rise-.12-nt.y1));let R=U?Kt((nt.y1+nt.rise-w.y1)/Math.max(w.pt,.1),0,w.hw)+.15:.1;R=Math.max(R,Math.max(it,W)+.1);let et=j?[-p*st,D*st]:[D*st,p*st],rt=[Math.cos(nt.a),Math.sin(nt.a)],Y=et[0]*rt[0]+et[1]*rt[1]>0?0:1;nt.ext[Y]=1,nt.hl+=R/2,nt.x-=et[0]*R/2,nt.z-=et[1]*R/2,y.croupe&&nt.hl*2-R>nt.hw*1.2&&(nt.hip2=Y?0:1)}}nt||(nt=x(F,Q,0,q),nt.rise=Math.min(nt.rise,3.2)),h.V.push(nt)}for(let F of h.V)F.c=Math.cos(F.a),F.s=Math.sin(F.a);if(h.haut=Math.max(...h.V.map(F=>F.y1+F.rise)),c)return h;let N=i.rue(h.x,h.z);if(h.rue=N,N.d<88){let F=Math.hypot(N.x-h.x,N.z-h.z)||1;h.f=[(N.x-h.x)/F,(N.z-h.z)/F]}else h.f=[0,1];h.murs=[],h.V.forEach((F,q)=>{let Q=[-F.s,F.c],nt=[F.c,F.s];for(let it=0;it<4;it++){let W=it===0?Q:it===1?[-Q[0],-Q[1]]:it===2?nt:[-nt[0],-nt[1]],j=it<2?F.hl:F.hw,st=it<2?F.hw:F.hl,M=[F.x+W[0]*st,F.z+W[1]*st],V=[W[1],-W[0]],U=Math.max(4,Math.ceil(j*2/.3)),R=[],et=null;for(let rt=0;rt<=U;rt++){let Y=-j+2*j*rt/U,J=rt===0?.06:rt===U?-.06:0,$=M[0]+V[0]*(Y+J)+W[0]*.2,ct=M[1]+V[1]*(Y+J)+W[1]*.2,ut=!0;for(let xt of h.V)if(xt!==F){let At=($-xt.x)*xt.c+(ct-xt.z)*xt.s,B=(ct-xt.z)*xt.c-($-xt.x)*xt.s;if(Math.abs(At)<xt.hl&&Math.abs(B)<xt.hw){ut=!1;break}}if(ut&&et===null&&(et=Y),(!ut||rt===U)&&et!==null){let xt=ut?Y:Y-2*j/U;xt-et>.5&&R.push([et,xt]),et=null}}h.murs.push({v:F,vi:q,k:it,n:W,O:M,D:V,half:j,I:R,fr:W[0]*h.f[0]+W[1]*h.f[1]})}});let I=h.murs.filter(F=>F.fr>.7).flatMap(F=>F.I.map(q=>({m:F,a:q[0],b:q[1],l:q[1]-q[0],d:(F.O[0]-h.x)*h.f[0]+(F.O[1]-h.z)*h.f[1]}))),k=!_&&(()=>{let F=!1;return i.autour(h.x,h.z,40,q=>{t[q+7]===2&&Math.hypot(t[q]-h.x,t[q+1]-h.z)<27&&(F=!0)}),F})(),G=null;if(_){let q=(I.length?I:h.murs.flatMap(Q=>Q.I.map(nt=>({m:Q,a:nt[0],b:nt[1],l:nt[1]-nt[0],d:0})))).filter(Q=>Q.l>2.9).sort((Q,nt)=>nt.m.fr-Q.m.fr)[0];q&&(G={m:q.m,x:(q.a+q.b)/2,w:q.l>5.6?4.9:2.5})}else if(!k&&N.d<60){let F=I.filter(q=>q.l>5.6&&q.l<9.5&&q.m.vi>0).sort((q,Q)=>Q.d-q.d)[0];if(F)G={m:F.m,x:(F.a+F.b)/2,w:4.9};else{let q=I.filter(Q=>Q.l>12.5).sort((Q,nt)=>nt.l-Q.l)[0];q&&(G={m:q.m,x:f(13)<.5?q.a+3.3:q.b-3.3,w:4.9})}}if(G&&(h.gar=G),!_){let F=I.map(q=>{let{a:Q,b:nt}=q;return G&&G.m===q.m&&G.x>Q&&G.x<nt&&(G.x-Q<nt-G.x?Q=G.x+G.w/2+.3:nt=G.x-G.w/2-.3),{m:q.m,a:Q,b:nt,l:nt-Q,d:q.d}}).filter(q=>q.l>1.8).sort((q,Q)=>Math.min(Q.l,7)-Math.min(q.l,7)+(Q.d-q.d)*.15)[0];F&&(h.por={m:F.m,x:F.l>5?Pt(F.a+1.3,F.b-1.3,f(14)<.5?.5:f(15)<.5?.28:.72):(F.a+F.b)/2,w:b==="moderne"||f(16)<.25?1.5:1})}let H=(F,q)=>[F.m.O[0]+F.m.D[0]*F.x+F.m.n[0]*q,F.m.O[1]+F.m.D[1]*F.x+F.m.n[1]*q],Z=(F,q,Q)=>{let nt=[...F,...q,Q];h.allees.push(nt),i.allees.push(nt);for(let it=Math.floor(Math.min(F[0],q[0])/32-.1);it<=Math.floor(Math.max(F[0],q[0])/32+.1);it++)for(let W=Math.floor(Math.min(F[1],q[1])/32-.1);W<=Math.floor(Math.max(F[1],q[1])/32+.1);W++){let j=(it+2e3)*4096+W+2e3,st=i.entrees.get(j);st||i.entrees.set(j,st=[]),st.push(nt)}};if(G){let F=H(G,.1),q=i.rue(F[0],F[1]);if(q.d<45){let Q=G.m.n,nt=(q.x-F[0])*Q[0]+(q.z-F[1])*Q[1];nt>2?Z(F,nt>q.d*.75?[F[0]+Q[0]*nt,F[1]+Q[1]*nt]:[q.x,q.z],G.w>3?5.4:3.1):Z(F,[q.x,q.z],3.1)}}if(h.por){let F=H(h.por,1.4),q=i.rue(F[0],F[1]);q.d<40&&Z(F,[q.x,q.z],1.25)}let K=_||f(30)<.1?0:f(30)<.42?1:f(30)<.78?2:3;if(h.noel=K,h.lux=Jh[f(31)*Jh.length|0],h.clig=f(32)<.22,!_&&N.d<60)for(let F=0;F<5&&h.sapins.length<(K>2?2:1);F++){if(f(40+F)>(K>1?.8:.28))continue;let q=Pt(4.5,Math.max(5,N.d-11),f(45+F)),Q=(f(50+F)-.5)*15,nt=h.x+h.f[0]*(q+g.hv)-h.f[1]*Q,it=h.z+h.f[1]*(q+g.hv)+h.f[0]*Q;i.dedans(nt,it,2.4)||i.entree(nt,it)||i.rue(nt,it).d<8.3||i.passe(nt,it,2.2)||h.sapins.push({x:nt,z:it,h:3+3.4*f(55+F),lux:f(60+F)<.5?[0]:h.lux})}return h},o=new Set,a=(l,c,h,d)=>{for(let f=Math.floor(l/64);f<=Math.floor(h/64);f++)for(let m=Math.floor(c/64);m<=Math.floor(d/64);m++){let T=f*8192+m;o.has(T)||(o.add(T),i.autour(f*64+32,m*64+32,46,A=>{if(t[A+7]===0||t[A+7]===2){let _=i.GI[A/e];n[_].i*e===A&&!i.ote.has(A)&&r(_)}}))}};return i.prepare=(l,c)=>{let h=Math.floor(l/64)*8192+Math.floor(c/64);o.has(h)||a(l-46,c-46,l+46,c+46)},{plan:l=>r(l),leger:l=>r(l,!0),zone:a,cache:s}}var Kh=[236,234,229],mn=[232,238,247],$i=[168,163,154],ca=[30,31,33],Qh=[30,58,30],Ji=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[]}q(t,e,n,s,r,o=0,a=1){let l=this.p.length/3;for(let c=0;c<t.length;c++)this.p.push(t[c][0],t[c][1],t[c][2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[c][0],n[c][1]),this.c.push(s[0],s[1],s[2],255*(typeof a=="number"?a:a[c])),this.m.push(r,o*255,0,0);for(let c=1;c<t.length-1;c++)this.i.push(l,l+c,l+c+1)}b(t,e,n,s,r,o,a,l,c,h=0,d=1,f=63){let m=(L,P,D)=>t(L,P,D),T=t.D,A=t.n,_=[A[0],0,A[1]],u=[T[0],0,T[1]],S=n-e,b=r-s,y=a-o;f&1&&this.q([m(e,s,a),m(n,s,a),m(n,r,a),m(e,r,a)],_,[[e,s],[n,s],[n,r],[e,r]],l,c,h,d),f&2&&this.q([m(n,s,a),m(n,s,o),m(n,r,o),m(n,r,a)],u,[[0,s],[y,s],[y,r],[0,r]],l,c,h,d),f&4&&this.q([m(e,s,o),m(e,s,a),m(e,r,a),m(e,r,o)],[-u[0],0,-u[2]],[[0,s],[y,s],[y,r],[0,r]],l,c,h,d),f&8&&this.q([m(e,r,a),m(n,r,a),m(n,r,o),m(e,r,o)],[0,1,0],[[e,0],[n,0],[n,y],[e,y]],l,c,h,d),f&16&&this.q([m(e,s,o),m(n,s,o),m(n,s,a),m(e,s,a)],[0,-1,0],[[e,0],[n,0],[n,y],[e,y]],l,c,h,d*.7),f&32&&this.q([m(n,s,o),m(e,s,o),m(e,r,o),m(n,r,o)],[-_[0],0,-_[2]],[[0,s],[S,s],[S,r],[0,r]],l,c,h,d)}t(t,e,n,s,r,o,a,l=0,c=!0){let h=this.p.length/3,d=s.length;for(let f=0;f<=r;f++){let m=f/r*6.28318,T=Math.cos(m),A=Math.sin(m);for(let _=0;_<d;_++){let[u,S]=s[_],[b,y]=s[Math.max(0,_-1)],[L,P]=s[Math.min(d-1,_+1)],D=Math.hypot(L-b,P-y)||1,p=(P-y)/D,g=-(L-b)/D;if(this.p.push(t+T*u,e+S,n+A*u),this.n.push(T*p*127,g*127,A*p*127,0),this.u.push(m*.3,S),this.c.push(o[0],o[1],o[2],255),this.m.push(a,l*255,0,0),f&&_){let x=h+(f-1)*d+_,v=x+d;this.i.push(x-1,x,v,x-1,v,v-1)}}}}},tu=(i,t)=>{let e=i.O,n=(s,r,o)=>[e[0]-t.x+i.D[0]*s+i.n[0]*o,r,e[1]-t.z+i.D[1]*s+i.n[1]*o];return n.D=i.D,n.n=i.n,n};function eu(i,t){t.lampes=[];let e=new Ji,n=t.S,s=t.r,r=[],o=0,a=(p,g)=>i.h(p,g)-t.y0,l=0,c=()=>Xt(t.id,l++,91),h=(p,g,x=1,v=c())=>r.push(p[0],p[1],p[2],g,x,v),d=p=>t.lux[(p%t.lux.length+t.lux.length)%t.lux.length],f=(p,g,x,v,E,z={})=>{let w=n.cad,N=z.e||.1,I=-.1,k=x-g,G=E-v,H=c(),Z=(g+x)/2,K=[Kt(k/6,0,1)*255,Kt(G/4,0,1)*255,(z.sapin?1:0)*128+(z.rez?64:0)+20];e.q([p(g,v,I),p(x,v,I),p(x,E,I),p(g,E,I)],[p.n[0],0,p.n[1]],[[g-Z,0],[x-Z,0],[x-Z,G],[g-Z,G]],K,6,H),e.b(p,g,x,E,E,I,0,w,0,0,.55,16),e.b(p,g,x,v,v,I,0,w,0,0,.9,8),e.q([p(g,v,0),p(g,v,I),p(g,E,I),p(g,E,0)],[p.D[0],0,p.D[1]],[[0,v],[.1,v],[.1,E],[0,E]],w,0,0,.7),e.q([p(x,v,I),p(x,v,0),p(x,E,0),p(x,E,I)],[-p.D[0],0,-p.D[1]],[[0,v],[.1,v],[.1,E],[0,E]],w,0,0,.7);let F=.045;e.b(p,g-N,g,v-N,E+N,0,F,w,0,0,1,7),e.b(p,x,x+N,v-N,E+N,0,F,w,0,0,1,7),e.b(p,g,x,E,E+N,0,F,w,0,0,1,25),e.b(p,g-N-.04,x+N+.04,v-.08,v,0,.09,w,0,0,1,31),e.b(p,g-N,x+N,v,v+.055,-.08,.085,mn,9,0,1,15);let q=.035,Q=W=>e.b(p,W-q/2,W+q/2,v,E,I,I+.025,w,0,0,.95,7),nt=W=>e.b(p,g,x,W-q/2,W+q/2,I,I+.025,w,0,0,.95,9),it=z.g||n.fen[2];if(e.b(p,g,g+.05,v,E,I,I+.04,w,0,0,.9,3),e.b(p,x-.05,x,v,E,I,I+.04,w,0,0,.9,5),nt(E-.025),nt(v+.025),it===1)k>1.3&&(Q(Pt(g,x,.27)),Q(Pt(g,x,.73)));else if(it===2)nt(Pt(v,E,.5)),Q(Z),k>1.3&&(Q(Pt(g,x,.25)),Q(Pt(g,x,.75)));else if(it===3)nt(Pt(v,E,.5)),nt(Pt(v,E,.25)),nt(Pt(v,E,.75)),Q(Pt(g,x,.333)),Q(Pt(g,x,.667));else if(it===4){nt(Pt(v,E,.68));for(let W=1;W<Math.round(k/.42);W++)Q(Pt(g,x,W/Math.round(k/.42)))}else k>1.6&&Q(Pt(g,x,k>2.4?.33:.5)),k>2.4&&Q(Pt(g,x,.67)),G>1.9&&nt(E-.5);if(n.vol&&z.vol!==!1&&k<1.4)for(let W of[-1,1]){let j=W<0?g-N-.42:x+N+.02;e.b(p,j,j+.4,v-.04,E+.04,0,.05,n.porte,13,0,1,15)}if(t.noel>1&&z.rez&&z.fr>.6){let W=t.lux.length===1?t.lux[0]:0;if(s(70)<.45){let j=Math.round((k+G)*2/.16);for(let st=0;st<j;st++){let M=st/j*(k+G)*2,V,U;M<k?(V=g+M,U=E+N):(M-=k)<G?(V=x+N,U=E-M):(M-=G)<k?(V=x-M,U=v-.02):(M-=k,V=g-N,U=v+M),h(p(V,U,.08),t.lux.length>1?d(st):W,.6)}}else s(71)<.5&&m(p,Z,Pt(v,E,.62),.02,.27)}},m=(p,g,x,v,E)=>{for(let w=0;w<14;w++){let N=w/14*6.2832,I=(w+1)/14*6.2832,k=(G,H,Z)=>p(g+Math.cos(G)*E*H,x+Math.sin(G)*E*H,v+Z);for(let[G,H,Z,K,F]of[[1.22,.01,1,.11,1],[1,.11,.72,.01,-1]]){let q=Math.cos((N+I)/2)*F,Q=Math.sin((N+I)/2)*F,nt=[(p.D[0]*q+p.n[0])*.7,Q*.7,(p.D[1]*q+p.n[1])*.7];e.q([k(N,G,H),k(I,G,H),k(I,Z,K),k(N,Z,K)],nt,[[N*E,0],[I*E,0],[I*E,.14],[N*E,.14]],Qh,12)}w%2===0&&h(k(N,1,.13),0,.5)}for(let w of[-1,1])e.q([p(g,x-E*.95,v+.13),p(g+w*.13,x-E*.95-.07,v+.13),p(g+w*.13,x-E*.95+.09,v+.13)].sort(()=>0),[p.n[0],0,p.n[1]],[[0,0],[1,0],[1,1]],[170,18,20],0)};for(let p of t.murs){let g=p.v,x=n,v=tu(p,t),E=p.k>1,z=p.k===0?1:-1,w=g.y1+(!E&&g.rv===z?g.rise:0),N=E&&!(g.hip||g.hip2===(p.k===2?1:0)&&g.hip2!==void 0),I=g.rv*g.hw,k=p.k===2?-I:I,G=0;for(let U=0;U<=4;U++){let R=Pt(-p.half,p.half,U/4);G=Math.min(G,a(p.O[0]+p.D[0]*R,p.O[1]+p.D[1]*R))}if(!p.I.length)continue;let H=G<-2.25,Z=[],K=w>4.9?2:1,[F,q,Q]=n.fen,nt=p.fr>.7;for(let[U,R]of p.I){let et=[];if(t.gar&&t.gar.m===p&&t.gar.x>U&&t.gar.x<R){let $=t.gar;Z.push({x0:$.x-$.w/2,x1:$.x+$.w/2,a:-.12,b:2.12,t:"garage"}),et.push([$.x-$.w/2-.4,$.x+$.w/2+.4])}if(t.por&&t.por.m===p&&t.por.x>U&&t.por.x<R){let $=t.por;Z.push({x0:$.x-$.w/2,x1:$.x+$.w/2,a:0,b:2.1,t:"porte"}),et.push([$.x-$.w/2-.7,$.x+$.w/2+.7])}if(t.st==="garage"&&!nt){R-U>3&&s(17)<.6&&Z.push({x0:(U+R)/2-.45,x1:(U+R)/2+.45,a:1.1,b:1.9,t:"f",rez:!0});continue}if(t.st==="garage")continue;let rt=nt?F+1.9:F+2.6,Y=Math.floor((R-U-.5)/rt),J=R-U;for(let $=H?-1:0;$<K;$++){let ct=$<1?et:[],ut=Math.max(Y,J>1.9?1:0);for(let xt=0;xt<ut;xt++){let At=U+J*(xt+.5)/ut,B=nt&&$===0&&J>5.5&&xt===(s(18)*ut|0)&&n.fen[2]!==5,C=Math.min(B?Math.max(2.3,F):$===0||n.fen[2]===5?F:Math.min(F,1.25),J-.8),ot=B?1.55:$<1||n.fen[2]!==5?q:1.3;if(!nt&&c()<.28)continue;if(!nt&&c()<.3&&(C=Math.min(C,.8),ot=.8),ct.some(Et=>At+C/2>Et[0]&&At-C/2<Et[1])){let Et=ct.find(It=>At+C/2>It[0]&&At-C/2<It[1]),yt=Et[0]-U,Qt=R-Et[1];continue}if(C<.5)continue;let gt=$*2.78+2.15;gt+.25>w&&!N||Z.push({x0:At-C/2,x1:At+C/2,a:Math.max(gt-ot,$*2.78+.28),b:gt,t:"f",rez:$===0,fr:p.fr,g:B&&n.fen[2]<4?5:0,sapin:B&&$===0&&s(19)<.75&&t.noel>0})}}}let it=[-p.half,p.half],W=H?-2.75:-.06,j=[G-.4,w,W];n.m2&&t.st!=="garage"&&j.push(n.h2),w>1.5&&j.push(w-.5),j.push(Math.min(G+.9,w-.6));for(let U of Z)it.push(U.x0,U.x1),j.push(U.a,U.b);let st=U=>[...new Set(U.map(R=>Math.round(R*1e3)/1e3))].sort((R,et)=>R-et),M=st(it),V=st(j).filter(U=>U>=G-.401&&U<=w+.001);for(let U=0;U<V.length-1;U++){let R=V[U],et=V[U+1],rt=(R+et)/2,Y=rt<W,J=!Y&&n.m2&&t.st!=="garage"&&rt<n.h2&&(n.h2<2||p.fr>.7||n.m2===3&&n.h2<2),$=Y?10:J?n.m2:n.m,ct=Y?$i:J?n.c2:n.c;for(let ut=0;ut<M.length-1;ut++){let xt=M[ut],At=M[ut+1],B=(xt+At)/2;if(Z.some(gt=>B>gt.x0&&B<gt.x1&&rt>gt.a&&rt<gt.b))continue;let C=gt=>Pt(.62,1,Kt((gt-G)/1.1,0,1))*(gt>w-.02?.62:1),ot=p.k*3.7+p.vi;e.q([v(xt,R,0),v(At,R,0),v(At,et,0),v(xt,et,0)],[p.n[0],0,p.n[1]],[[xt+ot,R],[At+ot,R],[At+ot,et],[xt+ot,et]],ct,$,0,[C(R),C(R),C(et),C(et)])}J&&n.h2<2&&Math.abs(et-n.h2)<.01&&!Z.length&&e.b(v,-p.half,p.half,et,et+.07,0,.07,$i,10,0,1,31)}if(N){let U=g.y1,R=g.y1+g.rise,et=p.k*3.7;if(e.q([v(-p.half,U,0),v(p.half,U,0),v(k,R,0)],[p.n[0],0,p.n[1]],[[et-p.half,U],[et+p.half,U],[et+k,R]],n.cp,n.mp,0,[.75,.75,.7]),e.b(v,-p.half,p.half,U-.12,U+.06,0,.035,n.cad,0,0,.8,31),g.rise>1.5&&Math.abs(g.rv)<.6){let Y=g.rise*.42;g.rise>2.4&&t.st!=="garage"?(f(Object.assign((J,$,ct)=>v(J+k,$,ct+.12),{D:v.D,n:v.n}),-.45,.45,U+.55,U+1.45,{vol:!1,g:2}),e.b(v,k-.56,k+.56,U+.44,U+1.56,0,.02,n.cad,0,0,1,1)):e.b(v,k-.32,k+.32,U+Y-.22,U+Y+.22,0,.05,n.cad,13,0,1,31)}if(n.pans&&p.fr>.3){let rt=Math.max(2,Math.round(p.half*2/1.1));for(let Y=1;Y<rt;Y++){let J=Pt(-p.half,p.half,Y/rt),$=U+g.rise*(1-Math.abs(J-k)/p.half)-.1;$>U+.3&&e.b(v,J-.07,J+.07,U,$,0,.04,n.cad,7,0,1,7)}}}if(n.pans&&K===2&&p.fr>.3)for(let U of[2.74,w-.14])e.b(v,-p.half,p.half,U,U+.14,0,.04,n.cad,7,0,1,31);for(let U of n.cad===Kh||n.m===1||n.m===13?[-1,1]:[]){let R=U*p.half;e.b(v,Math.min(R,R-U*.11),Math.max(R,R-U*.11),W,w,0,.03,n.cad,0,0,1,7)}for(let U of Z){if(U.t==="f"){f(v,U.x0,U.x1,U.a,U.b,U);continue}let R=U.x1-U.x0,et=(U.x0+U.x1)/2,rt=-.14;e.b(v,U.x0,U.x1,U.b,U.b,rt,0,n.cad,0,0,.5,16),e.q([v(U.x0,U.a,0),v(U.x0,U.a,rt),v(U.x0,U.b,rt),v(U.x0,U.b,0)],[v.D[0],0,v.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6),e.q([v(U.x1,U.a,rt),v(U.x1,U.a,0),v(U.x1,U.b,0),v(U.x1,U.b,rt)],[-v.D[0],0,-v.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6);for(let[J,$,ct,ut]of[[U.x0-.12,U.x0,U.a,U.b+.12],[U.x1,U.x1+.12,U.a,U.b+.12],[U.x0,U.x1,U.b,U.b+.12]])e.b(v,J,$,ct,ut,0,.05,n.cad,0,0,1,31);let Y=U.b-U.a;if(U.t==="garage"){let J=t.st==="moderne"||s(21)<.25?n.cp:Kh;e.q([v(U.x0,U.a,rt),v(U.x1,U.a,rt),v(U.x1,U.b,rt),v(U.x0,U.b,rt)],[v.n[0],0,v.n[1]],[[0,0],[R,0],[R,Y],[0,Y]],J,8,s(22),[.75,.75,.9,.9]);for(let $ of R>3?[-1,1]:[1])T(v,et+$*(R/2+.42),1.85);t.noel>1&&s(72)<.6&&A(v,U.x0-.2,U.x1+.2,U.b+.2,.1)}else{let J=R>1.2,$=J?1:R;if(e.q([v(U.x0,U.a,rt),v(U.x0+$,U.a,rt),v(U.x0+$,U.b,rt),v(U.x0,U.b,rt)],[v.n[0],0,v.n[1]],[[0,0],[1,0],[1,1],[0,1]],n.porte,14,s(23),.92),J){let ct=U.x0+$+.06;e.q([v(ct,U.a,rt),v(U.x1,U.a,rt),v(U.x1,U.b,rt),v(ct,U.b,rt)],[v.n[0],0,v.n[1]],[[-.22,0],[.22,0],[.22,Y],[-.22,Y]],[20,130,84],6,c()),e.b(v,U.x0+$,ct,U.a,U.b,rt,rt+.05,n.cad,0,0,.9,7)}t.noel&&m(v,U.x0+$/2,1.5,rt+.03,.22),T(v,U.x1+.42,1.8),_(v,p,et,R,g)}}}function T(p,g,x){e.b(p,g-.06,g+.06,x-.14,x+.1,.03,.15,[255,214,150],11,0,1,31),e.b(p,g-.08,g+.08,x+.1,x+.15,0,.18,ca,0,0,1,31);let v=p(g,x,.5);t.lampes.push([v[0]+t.x,v[2]+t.z,5.2,0,.8])}function A(p,g,x,v,E){let z=Math.max(3,Math.round((x-g)/.35));for(let w=0;w<z;w++){let N=w/z,I=(w+1)/z,k=G=>v-.16*Math.sin(G*Math.max(1,Math.round((x-g)/1.8))%1*Math.PI);e.b(p,Pt(g,x,N),Pt(g,x,I),k((N+I)/2)-.07,k((N+I)/2)+.07,E-.08,E+.06,Qh,12,0,1,31),h(p(Pt(g,x,N),k(N)+.02,E+.08),t.lux.length>1?d(w):0,.55)}}function _(p,g,x,v,E){let z=n.cor,w=Math.min(0,a(g.O[0]+g.D[0]*x+g.n[0]*2.2,g.O[1]+g.D[1]*x+g.n[1]*2.2)),N=Math.max(1,Math.min(9,Math.round(-w/.17))),I=z===0?1:z===2?1.3:z===4?1.6:1.7,k=z===3?Math.min(6.4,Math.max(2.8,g.half*1.1)):z===4?v+1.6:2.7,G=g.I.find(Q=>x>Q[0]&&x<Q[1])||[-g.half,g.half],H=Math.max(G[0]+.05,x-k/2),Z=Math.min(G[1]-.05,x+k/2);t.gar&&t.gar.m,e.b(p,H,Z,Math.min(w-.3,-.5),-.02,0,I,$i,10,0,.95,15),e.b(p,H,Z,-.02,.02,I-.28,I,mn,9,0,1,15);for(let Q=1;Q<N;Q++)e.b(p,x-.85,x+.85,Math.min(w-.3,-.5),-.02-.17*Q,I+.28*(Q-1),I+.28*Q,$i,10,0,.9,15);if(z===0||z===2&&s(24)<.5)return;let K=Math.min(2.5,E.y1-.1),F=(Q,nt)=>{if(z===3){e.b(p,Q-.2,Q+.2,0,.95,nt-.2,nt+.2,n.c2||$i,3,0,1,15);let it=(W,j)=>[[Q-W,j,nt-W],[Q+W,j,nt-W],[Q+W,j,nt+W],[Q-W,j,nt+W]];e.b(p,Q-.11,Q+.11,.95,K,nt-.11,nt+.11,n.cad,0,0,1,15),e.b(p,Q-.24,Q+.24,.95,1.03,nt-.24,nt+.24,$i,10,0,1,15)}else if(z===4)e.b(p,Q-.08,Q+.08,0,K,nt-.08,nt+.08,n.cad,0,0,1,15);else{let it=p(Q,0,nt);e.t(it[0],0,it[2],[[.16,0],[.16,.1],[.115,.14],[.1,K-.12],[.15,K-.08],[.15,K]],12,n.cad,0)}if(t.noel>1&&s(73)<.7){let it=p(Q,0,nt),W=34;for(let j=0;j<W;j++){let st=j/W,M=st*34;h([it[0]+Math.cos(M)*.19,.15+st*(K-.3),it[2]+Math.sin(M)*.19],t.lux.length>1?0:t.lux[0],.5)}}},q=z===3&&Z-H>4?4:2;for(let Q=0;Q<q;Q++)F(Pt(H+.22,Z-.22,Q/(q-1)),I-.24);if(e.b(p,H,Z,K,K+.24,.02,I,n.cad,0,0,1,31),z===4)e.b(p,H-.25,Z+.25,K+.24,K+.36,.02,I+.35,n.cp,7,0,1,31),e.b(p,H-.2,Z+.2,K+.36,K+.56,.02,I+.3,mn,9,0,1,15);else{let Q=z===3&&Z-H>4?0:Math.min(.95,(Z-H)/2*.7),nt=K+.24,it=(H+Z)/2,W=[p.n[0],0,p.n[1]];if(Q){e.q([p(H,nt,I),p(Z,nt,I),p(it,nt+Q,I)],W,[[H,0],[Z,0],[it,Q]],n.cp,n.mp,0,.85);for(let j of[-1,1]){let st=j<0?H-.2:Z+.2,M=nt-Q*.2/((Z-H)/2),V=Math.hypot(Q,it-H),U=[p.D[0]*j*Q/V,(it-H)/V,p.D[1]*j*Q/V],R=(Y,J,$,ct,ut)=>{let xt=[p(st,M+$,J),p(it,nt+Q+$,J),p(it,nt+Q+$,Y),p(st,M+$,Y)];e.q(j>0?xt:xt.reverse(),U,[[0,0],[V,0],[V,J],[0,J]],ct,ut)};R(-.6,I+.2,.02,n.toit,5),R(-.6,I+.14,.2,mn,9);let et=[p(st,M-.06,I+.2),p(it,nt+Q-.06,I+.2),p(it,nt+Q+.2,I+.17),p(st,M+.2,I+.17)];e.q(j<0?et:et.reverse(),W,[[0,0],[1,0],[1,.2],[0,.2]],n.cad,0);let rt=[p(st,M+.03,0),p(st,M+.03,I+.2),p(st,M+.2,I+.15),p(st,M+.2,0)];if(e.q(j<0?rt:rt.reverse(),[p.D[0]*j,0,p.D[1]*j],[[0,0],[1,0],[1,.2],[0,.2]],mn,9),t.noel){let Y=Math.round(V/.24);for(let J=0;J<=Y;J++)h(p(Pt(st,it,J/Y),Pt(M,nt+Q,J/Y)-.04,I+.24),d(J))}}}else{let j=K+.2,st=Math.min(K+1,E.y1+.3),M=Math.hypot(I+.3,st-j),V=[p.n[0]*(st-j)/M,(I+.3)/M,p.n[1]*(st-j)/M];for(let[U,R,et]of[[.02,n.toit,5],[.2,mn,9]])e.q([p(H-.3,j+U,I+.3),p(Z+.3,j+U,I+.3),p(Z+.3,st+U,0),p(H-.3,st+U,0)],V,[[H,0],[Z,0],[Z,M],[H,M]],R,et);if(e.b(p,H-.3,Z+.3,j-.1,j+.19,I+.22,I+.3,mn,9,0,1,31),t.noel){let U=Math.round((Z-H)/.26);for(let R=0;R<=U;R++)h(p(Pt(H-.3,Z+.3,R/U),j-.14,I+.32),d(R));A(p,H,Z,K-.05,I-.05)}}}}let u=.13,S=p=>(g,x)=>{let v=p.pt=p.rise/p.hw,E=p.rv*p.hw;return p.y1+(x<E?p.rise*(x+p.hw)/(E+p.hw||.001):p.rise*(p.hw-x)/(p.hw-E||.001))},b=(p,g={})=>{let x=g.deb??(p.rv===1||p.rv===-1?.3:n.deb),v=(K,F,q)=>[p.x-t.x+p.c*K-p.s*F,q,p.z-t.z+p.s*K+p.c*F],E=p.rv*p.hw,z=p.y1+p.rise,w=[p.hip||(p.hip2===0?Math.min(p.hw,p.hl):0),p.hip||(p.hip2===1?Math.min(p.hw,p.hl):0)],N=g.ep??Pt(.16,.28,s(25)),I=-p.hl-(p.ext[0]?0:x),k=p.hl+(p.ext[1]?0:x),G=w[0]?-p.hl+w[0]:I,H=w[1]?p.hl-w[1]:k,Z=(K,F)=>{let q=p.x+p.c*K-p.s*F,Q=p.z+p.s*K+p.c*F;for(let nt of t.V)if(nt!==p){let it=(q-nt.x)*nt.c+(Q-nt.z)*nt.s,W=(Q-nt.z)*nt.c-(q-nt.x)*nt.s;if(Math.abs(it)<nt.hl&&Math.abs(W)<nt.hw&&nt.y1+nt.rise>p.y1+.2)return!1}return!0};for(let K of[1,-1]){let F=Math.abs(K*p.hw-E);if(F<.05)continue;let q=p.rise/F,Q=K*(p.hw+x),nt=p.y1-x*q,it=Math.hypot(F+x,p.rise+x*q),W=Math.hypot(1,q),j=[-p.s*K*q/W,1/W,p.c*K*q/W],st=Rt=>K>0?Rt:Rt.slice().reverse(),M=(Rt,Tt)=>[Rt[0]+j[0]*Tt,Rt[1]+j[1]*Tt,Rt[2]+j[2]*Tt],V=v(I,Q,nt),U=v(k,Q,nt),R=v(H,E,z),et=v(G,E,z),rt=[[I,0],[k,0],[H,it],[G,it]],Y=[p.c,0,p.s],J=[-p.s*K,0,p.c*K];e.q(st([V,U,R,et].map(Rt=>M(Rt,u*.5))),j,K>0?rt:rt.slice().reverse(),n.toit,5),e.q(st([et,R,U,V].map(Rt=>M(Rt,-u*.5))),j.map(Rt=>-Rt),rt,n.cad,0,0,.55),e.q(st([M(V,-.1),M(U,-.1),M(U,u*.5),M(V,u*.5)]),J,[[I,0],[k,0],[k,.2],[I,.2]],n.cad,0);for(let[Rt,Tt,Vt,Nt]of[[V,et,-1,p.ext[0]||w[0]],[U,R,1,p.ext[1]||w[1]]])if(!Nt){let ne=[M(Rt,-.12),M(Tt,-.12),M(Tt,u*.5),M(Rt,u*.5)];e.q(Vt>0==K>0?ne:ne.reverse(),[Y[0]*Vt,0,Y[2]*Vt],[[0,0],[it,0],[it,.2],[0,.2]],n.cad,0)}let $=j[2]>.12&&s(26)<.22?.55:1,ct=N*$,ut=.09,xt=I+(p.ext[0]||w[0]?0:ut),At=k-(p.ext[1]||w[1]?0:ut),B=v(xt,K*(p.hw+x-ut),nt+ut*q),C=v(At,K*(p.hw+x-ut),nt+ut*q),ot=v(xt+(p.ext[0]||w[0]?0:.1),K*(p.hw+x-ut-.14),nt+(ut+.14)*q),gt=v(At-(p.ext[1]||w[1]?0:.1),K*(p.hw+x-ut-.14),nt+(ut+.14)*q),Et=v(H-(p.ext[1]||w[1]?0:.1+ut),E,z),yt=v(G+(p.ext[0]||w[0]?0:.1+ut),E,z),Qt=$<1?.5:0,It=ct+u*.5;e.q(st([M(ot,It),M(gt,It),M(Et,It),M(yt,It)]),j,K>0?rt:rt.slice().reverse(),mn,9,Qt);let te=[j[0]*.6+J[0]*.8,j[1]*.6,j[2]*.6+J[2]*.8];e.q(st([M(B,u*.5),M(C,u*.5),M(gt,It),M(ot,It)]),te,[[I,0],[k,0],[k,.2],[I,.2]],mn,9,Qt);for(let[Rt,Tt,Vt,Nt,ne]of[[B,ot,yt,-1,p.ext[0]||w[0]],[C,gt,Et,1,p.ext[1]||w[1]]])if(!ne){let lt=[Vt[0]+Y[0]*Nt*.1,Vt[1],Vt[2]+Y[2]*Nt*.1],Ft=[M(Rt,u*.5),M(lt,u*.5),M(Vt,It),M(Tt,It)];e.q(Nt>0==K>0?Ft:Ft.reverse(),[Y[0]*Nt*.8+j[0]*.4,j[1]*.5,Y[2]*Nt*.8+j[2]*.4],[[0,0],[it,0],[it,.2],[0,.2]],mn,9,Qt)}let at=-p.s*K*t.f[0]+p.c*K*t.f[1],Ut=k-I;if(!g.nu){for(let Rt=I+.15;Rt<k-.1;Rt+=.1+.5*c()**2){if(c()<.45||!Z(Rt,Q))continue;let Tt=.08+.5*c()**3,Vt=.018+Tt*.03,Nt=v(Rt,Q+K*.01,nt-.08),ne=(kt,Ht,Lt)=>[Nt[0]+kt,Nt[1]+Ht,Nt[2]+Lt],lt=[ne(Vt,0,0),ne(-Vt*.5,0,Vt*.87),ne(-Vt*.5,0,-Vt*.87)],Ft=ne(0,-Tt,0);for(let kt=0;kt<3;kt++){let Ht=lt[kt],Lt=lt[(kt+1)%3],X=[(Ht[0]+Lt[0])/2-Nt[0],.1,(Ht[2]+Lt[2])/2-Nt[2]],ht=Math.hypot(...X);e.q([Ht,Lt,Ft],X.map(vt=>vt/ht),[[0,0],[1,0],[.5,1]],[214,230,246],15)}}if(t.noel&&at>-.3){let Rt=Math.round(Ut/.27);for(let Tt=0;Tt<=Rt;Tt++){let Vt=Pt(I,k,Tt/Rt);if(!Z(Vt,Q))continue;let Nt=v(Vt,Q+K*.05,nt-.02);if(h(Nt,d(Tt)),t.noel>2&&s(74)<.6){let ne=1+(c()*4|0);for(let lt=1;lt<=ne;lt++)h([Nt[0],Nt[1]-lt*.13,Nt[2]],5,.45)}}if(at>.3)for(let Tt=I+1.5;Tt<k;Tt+=3){let Vt=v(Tt,Q+K*1.6,0);t.lampes.push([Vt[0]+t.x,Vt[2]+t.z,4.6,d(Tt/3|0),.55])}}}}if([0,1].forEach(K=>{if(!w[K])return;let F=K?1:-1,q=w[K],Q=p.rise/q,nt=p.y1-x*Q,it=F*(p.hl+x),W=Math.hypot(q+x,p.rise+x*Q),j=Math.hypot(1,Q),st=[p.c*F*Q/j,1/j,p.s*F*Q/j],M=(C,ot)=>[C[0]+st[0]*ot,C[1]+st[1]*ot,C[2]+st[2]*ot],V=p.hw+x,U=v(it,F*-V,nt),R=v(it,F*V,nt),et=v(F*(p.hl-q),E,z),rt=[U,R,et],Y=[p.c*F,0,p.s*F],J=C=>(F>0,C),$=[R,U,et],ct=(C,ot)=>C.map(gt=>M(gt,ot));e.q(ct($,u*.5),st,[[V,0],[-V,0],[0,W]],n.toit,5),e.q(ct([U,R,et],-u*.5),st.map(C=>-C),[[V,0],[-V,0],[0,W]],n.cad,0,0,.55),e.q([M(R,-.1),M(U,-.1),M(U,u*.5),M(R,u*.5)],Y,[[-V,0],[V,0],[V,.2],[-V,.2]],n.cad,0);let ut=.12,xt=v(F*(p.hl+x-ut),-F*(V-ut),nt+ut*Q),At=v(F*(p.hl+x-ut),F*(V-ut),nt+ut*Q),B=N+u*.5;if(e.q([M(At,B),M(xt,B),M(et,B)],st,[[V,0],[-V,0],[0,W]],mn,9),e.q([M(R,u*.5),M(U,u*.5),M(xt,B),M(At,B)],[st[0]*.5+Y[0]*.8,st[1]*.6,st[2]*.5+Y[2]*.8],[[0,0],[1,0],[1,.2],[0,.2]],mn,9),t.noel&&!g.nu&&Y[0]*t.f[0]+Y[2]*t.f[1]>-.3){let C=Math.round(2*V/.27);for(let ot=0;ot<=C;ot++){let gt=Pt(-V,V,ot/C);Z(it,gt)&&h(v(it+F*.05,gt,nt-.02),d(ot))}}}),t.noel&&!g.nu){for(let[K,F,q]of[[I,p.ext[0]||w[0],-1],[k,p.ext[1]||w[1],1]])if(!(F||p.c*q*t.f[0]+p.s*q*t.f[1]<-.2))for(let Q of[1,-1]){let nt=Math.abs(Q*p.hw-E);if(nt<.05)continue;let it=p.rise/nt,W=Math.round(Math.hypot(nt+x,p.rise)/.27);for(let j=0;j<=W;j++){let st=Pt(Q*(p.hw+x),E,j/W),M=p.y1+p.rise-Math.abs(st-E)*it;Z(K,st)&&h(v(K+q*.06,st,M-.03),d(j))}}}};for(let p of t.V)b(p);let y=t.V[0];if((t.st==="tradition"||t.st==="cottage"||t.st==="tudor")&&y.rise>2.1&&!y.hip&&(t.demi||s(27)<.4)){let p=-y.s*t.f[0]+y.c*t.f[1],g=p>0?1:-1;if(Math.abs(p)>.75){let x=y.hl>6?3:y.hl>4?2:1;for(let v=0;v<x;v++){let E=Pt(-y.hl,y.hl,(v+1)/(x+1)),z=y.hw*.62,w=S(y)(0,g*z)-.05,N=Math.min(1.25,y.y1+y.rise-w-.75),I=Math.min(y.hw*.6,(N+.6)/(y.rise/y.hw));if(N<.8)continue;let k=y.x+y.c*E-y.s*g*(z-I/2),G=y.z+y.s*E+y.c*g*(z-I/2),H=Math.atan2(y.c*g,-y.s*g),Z={x:k,z:G,a:H,c:Math.cos(H),s:Math.sin(H),hl:I/2,hw:.82,y1:w+N,rise:.55,hip:0,rv:0,ext:[1,0]};if(t.V.some(q=>q!==y&&Math.abs((k-q.x)*q.c+(G-q.z)*q.s)<q.hl+.5&&Math.abs((G-q.z)*q.c-(k-q.x)*q.s)<q.hw+.5))continue;let K={O:[k+Z.c*I/2,G+Z.s*I/2],n:[Z.c,Z.s],D:[Z.s,-Z.c]},F=tu(K,t);e.q([F(-.82,w-.3,0),F(.82,w-.3,0),F(.82,w+N,0),F(0,w+N+.55,0),F(-.82,w+N,0)],[Z.c,0,Z.s],[[0,0],[1.6,0],[1.6,1.2],[.8,1.8],[0,1.2]],n.cp,n.mp);for(let q of[-1,1]){let Q=[F(q*.82,w-.3,0),F(q*.82,w-.3,-I),F(q*.82,w+N,-I),F(q*.82,w+N,0)];e.q(q>0?Q:Q.reverse(),[F.D[0]*q,0,F.D[1]*q],[[0,0],[I,0],[I,N],[0,N]],n.cp,n.mp,0,.85)}f(Object.assign((q,Q,nt)=>F(q,Q,nt+.12),{D:F.D,n:F.n}),-.42,.42,w+.12,w+N-.02,{vol:!1,g:2}),b(Z,{deb:.18,ep:.16,nu:!0})}}}if(t.st!=="garage"&&s(28)<.8){let p=s(29)<.4&&!y.hip,g=p?(s(34)<.5?-1:1)*(y.hl+.32):(s(34)-.5)*y.hl*1.1,x=p?y.hw*.1:y.hw*(s(35)-.5)*.5,v=y.x+y.c*g-y.s*x,E=y.z+y.s*g+y.c*x;if(!p||!i.F||!t.V.some(z=>z!==y&&Math.abs((v-z.x)*z.c+(E-z.z)*z.s)<z.hl+.5&&Math.abs((E-z.z)*z.c-(v-z.x)*z.s)<z.hw+.5)){let z=Object.assign((I,k,G)=>[v-t.x+y.s*I+y.c*G,k,E-t.z-y.c*I+y.s*G],{D:[y.s,-y.c],n:[y.c,y.s]}),w=y.y1+y.rise,N=n.m===2?[n.c,2]:n.c2?[n.c2,3]:[[140,90,72],2];e.b(z,-.55,.55,p?a(v,E)-.5:S(y)(g,x)-.6,w+.75,-.36,.36,N[0],N[1],0,1,47),e.b(z,-.64,.64,w+.75,w+.87,-.45,.45,$i,10,0,1,63),e.b(z,-.6,.6,w+.87,w+1.03,-.41,.41,mn,9,0,1,47);for(let I of t.st==="moderne"?[0]:[-.24,.24]){let k=z(I,0,0);e.t(k[0],w+1,k[2],[[.12,0],[.11,.32],[.13,.34],[.13,.38],[.08,.38]],8,[120,70,52],0)}s(36)<.5&&(t.fumee=[v,t.y0+w+1.4,E])}}if(t.st!=="garage"){let p=0;for(let g of t.murs)if(g.fr>.7)for(let[x,v]of g.I)for(let E=x+.6;E<v-.5&&p<14;E+=1.15+.5*c()){if(t.gar&&t.gar.m===g&&Math.abs(E-t.gar.x)<t.gar.w/2+1||t.por&&t.por.m===g&&Math.abs(E-t.por.x)<2.3||c()<.3)continue;let z=[g.O[0]+g.D[0]*E+g.n[0]*.95,g.O[1]+g.D[1]*E+g.n[1]*.95],w=a(z[0],z[1]),N=.36+.22*c(),I=N*(1.3+.5*c());if(!(w<-2||i.entree(z[0],z[1]))&&(p++,e.t(z[0]-t.x,w-.1,z[1]-t.z,[[N*.7,0],[N,I*.3],[N*.96,I*.6],[N*.7,I*.86],[N*.3,I*.98],[.01,I]],10,[38,56,34],12,c()),t.noel>1&&s(75)<.75))for(let k=0;k<26;k++){let G=c()*6.28,H=c(),Z=N*(H<.6?1:1-(H-.6)*1.6)+.02;h([z[0]-t.x+Math.cos(G)*Z,w-.05+I*(.12+H*.84),z[1]-t.z+Math.sin(G)*Z],t.lux.length>1?d(k):t.lux[0],.6)}}}let L=t.allees[0];if(L&&t.st!=="garage"&&t.rue.d<60){let p=i.rue(L[2],L[3]),g=Math.hypot(L[2]-L[0],L[3]-L[1])||1,x=(L[2]-L[0])/g,v=(L[3]-L[1])/g,E=g-5.1,z=L[0]+x*E-v*(L[4]/2+.7),w=L[1]+v*E+x*(L[4]/2+.7);if(E>2&&!i.passe(z,w,1)){let N=a(z,w),I=Object.assign((k,G,H)=>[z-t.x-v*k+x*H,N+G,w-t.z+x*k+v*H],{D:[-v,x],n:[x,v]});e.b(I,-.05,.05,-.3,1.05,-.05,.05,[92,70,50],7),e.b(I,-.09,.09,1.05,1.27,-.26,.26,s(37)<.5?ca:[150,152,155],0,0,1,63),e.b(I,-.095,.095,1.27,1.36,-.27,.27,mn,9,0,1,47),e.b(I,.09,.1,1.12,1.32,-.1,-.05,[180,20,20],0,0,1,63)}}let P=(p,g,x=.9)=>{let v=t.x+t.f[0]*p-t.f[1]*g,E=t.z+t.f[1]*p+t.f[0]*g;return i.dedans(v,E,x)||i.entree(v,E)||i.rue(v,E).d<8||i.passe(v,E,1.6)?null:[v,E,a(v,E)]},D=Math.abs(t.f[0]*y.c+t.f[1]*y.s)>.7?y.hl:y.hw;if(t.st!=="garage"&&t.rue.d<50&&t.rue.d>D+9){let p=Math.max(2,t.rue.d-D-9.5),g=[],x=(v,E)=>P(D+2.2+p*s(80+v)*.8,E);s(38)<.22&&g.push(["bonhomme",x(1,(s(81)-.5)*14)]),t.noel>2?(g.push(["cerf",x(2,-3-5*s(83))],["cerf",x(2,-5-5*s(83))]),s(84)<.6&&g.push(["gonflable",x(3,3+5*s(85))]),s(86)<.5&&g.push(["paquets",x(4,2+4*s(87))])):t.noel===2&&s(88)<.4&&g.push([s(89)<.5?"cerf":"gonflable",x(5,(s(90)-.5)*12)]),t.deco=[];for(let[v,E]of g){if(!E)continue;let[z,w,N]=E;t.deco.push([z,w]);let I=z-t.x,k=w-t.z,G=s(91)<.5?1:-1,H=[-t.f[1]*G,t.f[0]*G],Z=Object.assign((K,F,q)=>[I+H[0]*K+t.f[0]*q,N+F,k+H[1]*K+t.f[1]*q],{D:H,n:t.f});if(v==="bonhomme"){for(let[q,Q]of[[.32,.42],[.88,.3],[1.33,.21]])e.t(I,N+q,k,Array.from({length:8},(nt,it)=>[Math.max(.001,Math.sin(it/7*3.1416)*Q),-Math.cos(it/7*3.1416)*Q*.95]),14,mn,9);e.t(I,N+1.48,k,[[.24,0],[.24,.03],[.15,.03],[.14,.26],[.001,.26]],12,ca,0);let K=[I+t.f[0]*.2,N+1.34,k+t.f[1]*.2],F=[t.f[0]*.28,-.02,t.f[1]*.28];for(let q=0;q<4;q++){let Q=nt=>{let it=nt/4*6.28;return[K[0]-t.f[1]*Math.cos(it)*.035,K[1]+Math.sin(it)*.035,K[2]+t.f[0]*Math.cos(it)*.035]};e.q([Q(q),Q(q+1),[K[0]+F[0],K[1]+F[1],K[2]+F[2]]],[0,.7,.3],[[0,0],[1,0],[0,1]],[224,110,24],0)}for(let q of[-1,1])e.t(I+t.f[0]*.19-t.f[1]*.075*q,N+1.42,k+t.f[1]*.19+t.f[0]*.075*q,[[.001,-.02],[.022,0],[.001,.02]],6,ca,0);e.t(I,N+1.1,k,[[.21,0],[.25,.05],[.21,.1]],12,[168,24,28],0)}else if(v==="cerf"){let K=[[[-.55,.95],[.45,.98]],[[-.55,.62],[.4,.6]],[[-.55,.95],[-.62,.78],[-.55,.62]],[[.45,.98],[.55,.78],[.4,.6]],[[.45,.98],[.7,1.34]],[[.52,.82],[.8,1.2]],[[.7,1.34],[.8,1.42],[1.02,1.3],[1,1.22],[.8,1.2]],[[-.5,.62],[-.55,.3],[-.48,0]],[[-.38,.62],[-.36,.3],[-.3,0]],[[.3,.6],[.3,.3],[.26,0]],[[.4,.6],[.46,.3],[.44,0]],[[.76,1.42],[.66,1.66],[.52,1.8]],[[.68,1.6],[.84,1.8]],[[.8,1.42],[.9,1.62],[.86,1.84]],[[.88,1.58],[1.06,1.74]],[[-.62,.92],[-.74,1]]];for(let F of K)for(let q=1;q<F.length;q++){let[Q,nt]=F[q-1],[it,W]=F[q],j=Math.max(2,Math.round(Math.hypot(it-Q,W-nt)/.055));for(let st of[-.12,.12])if(!(F[0][1]>1.1&&st>0&&F.length>3)){for(let M=0;M<j;M++)h(Z(Pt(Q,it,M/j),Pt(nt,W,M/j)+.05,st*(nt<.65?1:.6)),0,.5,0);e.b(Object.assign((M,V,U)=>Z(Pt(Q,it,M)+0,Pt(nt,W,M)+V+.05,st*(nt<.65?1:.6)+U),{D:H,n:t.f}),0,1,-.008,.008,-.008,.008,[232,232,230],0,0,1,25)}}t.lampes.push([z,w,3.4,0,.8])}else if(v==="gonflable"){let K=s(92)<.5,F=(Q,nt,it,W=1,j=0,st=0)=>{let M=Z(j,0,st);e.t(M[0],N+Q,M[2],Array.from({length:9},(V,U)=>[Math.max(.001,Math.sin(U/8*3.1416)*nt),-Math.cos(U/8*3.1416)*nt*W]),16,it,17)};K?(F(.55,.62,[250,250,252]),F(1.38,.46,[250,250,252]),F(2,.34,[250,250,252]),F(1.7,.37,[206,24,28],.28),e.t(I,N+2.24,k,[[.42,0],[.42,.07],[.27,.07],[.25,.42],[.001,.44]],14,[28,28,32],17)):(F(.72,.66,[206,20,24]),e.t(I,N+.62,k,[[.67,0],[.7,.08],[.66,.16]],18,[24,24,26],17),F(1.52,.36,[250,210,180]),F(1.38,.34,[252,252,252],.8,0,.14),e.t(I,N+1.74,k,[[.36,0],[.38,.1],[.33,.13],[.2,.42],[.001,.62]],14,[206,20,24],17),F(1.8,.37,[252,252,252],.22),F(2.36,.1,[252,252,252]),F(.98,.2,[206,20,24],1.3,.62),F(.98,.2,[206,20,24],1.3,-.62));let q=Z(-.04,0,.33);e.t(q[0],N+(K?2:1.5),q[2],[[.001,-.05],[.05,0],[.001,.05]],8,[236,120,30],17),t.lampes.push([z,w,5,K?5:1,.9])}else for(let[K,F,q,Q,nt]of[[0,0,.3,1,.6],[.62,.15,.22,2,.42],[.25,.55,.17,0,.3]]){let it=[[255,220,170],[230,40,36],[60,190,80]][Q];e.b(Z,K-q,K+q,0,nt,F-q,F+q,it,17,0,1,15),e.b(Z,K-.03,K+.03,0,nt+.01,F-q-.005,F+q+.005,[255,240,190],17,0,1,15)}}if(t.noel>1&&t.allees.length&&s(93)<.55){let v=t.allees[t.allees.length-1],E=Math.hypot(v[2]-v[0],v[3]-v[1]),z=(v[2]-v[0])/E,w=(v[3]-v[1])/E;for(let N=1.2;N<Math.min(E-6.5,9);N+=1.7)for(let I of[-1,1]){let k=v[0]+z*N-w*I*(v[4]/2+.35),G=v[1]+w*N+z*I*(v[4]/2+.35),H=a(k,G),Z=[];for(let K=0;K<=9;K++){let F=K/9;Z.push(F<.55?[0,F/.55*.62]:[(1-Math.cos((F-.55)/.45*3.3))*.1,.62+Math.sin((F-.55)/.45*3.3)*.1])}for(let K=1;K<Z.length;K++){let F=(q,Q)=>{let nt=Q/5*6.2832;return[k-t.x+z*Z[q][0]+z*Math.cos(nt)*.026,H+Z[q][1],G-t.z+w*Z[q][0]+w*Math.cos(nt)*.026+0*Math.sin(nt)].map((it,W)=>it+(W===0?-w:W===2?z:0)*Math.sin(nt)*.026)};for(let q=0;q<5;q++)e.q([F(K-1,q),F(K,q),F(K,q+1),F(K-1,q+1)],[Math.cos(q/5*6.28)*z,0,Math.sin(q/5*6.28)],[[q/5,(K-1)/9],[q/5,K/9],[(q+1)/5,K/9],[(q+1)/5,(K-1)/9]],[255,255,255],16)}t.lampes.push([k,G,1.5,1,.35])}}}if(t.noel)for(let p of t.sapins){let g=a(p.x,p.z),x=Math.round(150*p.h/5);for(let v=0;v<x;v++){let E=Math.sqrt((v+.5)/x),z=v*2.39996,w=1-E,N=.12+.84*w,I=p.h*(.03+.235*Math.pow(E,.85))*(.86+.2*c());h([p.x-t.x+Math.cos(z)*I,g+p.h*N,p.z-t.z+Math.sin(z)*I],p.lux[v%p.lux.length],1.05)}for(let v=0;v<5;v++)h([p.x-t.x,g+p.h*1.01+(v-2)*.02,p.z-t.z],0,1.5,0);t.lampes.push([p.x,p.z,p.h*.95,(p.lux.length>1,p.lux[0]),1])}return{T:e,bulbes:new Float32Array(r)}}var G0=[[255,206,146],[255,176,96],[226,236,255]],nu=i=>{let t=new fe;return t.setAttribute("position",new jt(new Float32Array(i.p),3)),t.setAttribute("normal",new jt(new Int8Array(i.n.map(Math.round)),4,!0)),t.setAttribute("uv",new jt(new Float32Array(i.u),2)),t.setAttribute("c",new jt(new Uint8Array(i.c.map(Math.round)),4,!0)),t.setAttribute("k",new jt(new Uint8Array(i.m.map(Math.round)),4)),t.setIndex(new jt(new Uint32Array(i.i),1)),t.computeBoundingSphere(),t},sn=(i,t,e)=>[i,t,e];sn.D=[1,0];sn.n=[0,1];function iu(i,t,e,n){let s=[],r={2:58,3:44};i.lines.forEach((W,j)=>{if(W.k<2)return;let st=Xt(j,1,40)*r[W.k],M=0;for(let V=1;V<W.p.length;V++){let[U,R]=W.p[V-1],[et,rt]=W.p[V],Y=Math.hypot(et-U,rt-R);for(;st<Y;){let J=Pt(U,et,st/Y),$=Pt(R,rt,st/Y);if(Math.abs(J)<i.WX/2-5&&Math.abs($)<i.WZ/2-5&&i.ville(J,$)>.12){let ct=M++%2?1:-1,ut=(et-U)/Y,xt=(rt-R)/Y,At=i.HALF[W.k]+1;s.push({x:J-xt*ct*At,z:$+ut*ct*At,a:Math.atan2(ut*ct,xt*ct),ux:ut,uz:xt,k:W.k,t:Xt(j,M,41)<.72?0:1})}st+=r[W.k]}st-=Y}});let o=128,a=new Map;for(let W of s){let j=Math.floor(W.x/o)*1e3+Math.floor(W.z/o),st=a.get(j);st||a.set(j,st=[]),st.push(W)}let l=(W,j,st,M)=>{for(let V=Math.floor((W-st)/o);V<=Math.floor((W+st)/o);V++)for(let U=Math.floor((j-st)/o);U<=Math.floor((j+st)/o);U++)for(let R of a.get(V*1e3+U)||[])M(R)},c=new Ji,h=[96,100,98];c.t(0,0,0,[[.17,-.3],[.17,.5],[.1,.56],[.085,3],[.06,6.6],[.055,7.1]],10,h,0);for(let W=0;W<6;W++){let j=V=>[0,7+Math.sin(V*1.4)*.75,V*1.9],st=j(W/6),M=j((W+1)/6);for(let V=0;V<6;V++){let U=(R,et)=>{let rt=et/6*6.2832;return[Math.cos(rt)*.04,R[1]+Math.sin(rt)*.04,R[2]]};c.q([U(st,V),U(st,V+1),U(M,V+1),U(M,V)],[Math.cos(V+.5),Math.sin(V+.5),0].map(R=>R),[[0,0],[1,0],[1,1],[0,1]],h,0)}}c.b(sn,-.15,.15,7.62,7.76,1.75,2.45,h,0,0,1,63),c.b(sn,-.12,.12,7.59,7.62,1.82,2.36,[255,226,180],11,0,1,63),c.b(sn,-.15,.15,7.76,7.84,1.75,2.45,[232,238,247],9,0,1,15);let d=nu(c),f=[],m=e.low?6:e.small?14:26;for(let W=0;W<m;W++){let j=new pe(d,n.m);j.castShadow=j.receiveShadow=!0,j.visible=!1,t.add(j),f.push(j)}let T=e.low?256:512,A=[],_=W=>{let j=document.createElement("canvas");j.width=j.height=64;let st=j.getContext("2d"),M=st.createRadialGradient(32,32,0,32,32,32),V=U=>`rgba(${W.map(R=>R|0).join()},${U})`;for(let[U,R]of[[0,1],[.12,.9],[.28,.62],[.48,.32],[.72,.1],[1,0]])M.addColorStop(U,V(R));return st.fillStyle=M,st.fillRect(0,0,64,64),j},u=hr.map(W=>_(W.map(j=>255*Math.pow(j,.6)))),S=G0.map(_),b=[[200,qt.uL0,qt.uK0],[1500,qt.uL1,qt.uK1]].map(([W,j,st])=>{let M=document.createElement("canvas");M.width=M.height=T;let V=new Ni(M);return V.flipY=!1,V.generateMipmaps=!1,V.minFilter=V.magFilter=Oe,V.colorSpace=hn,j.value=V,{s:W,k:st,c:M,g:M.getContext("2d",{alpha:!1}),t:V,vu:-1}}),y=(W,j,st)=>{let{g:M,s:V}=W,U=T/V,R=j-V/2,et=st-V/2,rt=(Y,J,$,ct,ut)=>{M.globalAlpha=Math.min(1,ut),M.drawImage(Y,(J-ct-R)*U,($-ct-et)*U,2*ct*U,2*ct*U)};if(M.globalCompositeOperation="source-over",M.globalAlpha=1,M.fillStyle="#000",M.fillRect(0,0,T,T),M.globalCompositeOperation="lighter",l(j,st,V/2+20,Y=>{let J=Y.x-Math.sin(Y.a)*0,$=i.HALF[Y.k]*.25;rt(S[Y.t],J,Y.z,V>500?26:19,V>500?.62:.66)}),V<500)for(let[,Y]of n.cache())for(let[J,$,ct,ut,xt]of Y.q.lampes)Math.abs(J-j)<V/2+8&&Math.abs($-st)<V/2+8&&rt(u[ut],J,$,ct,xt*.52);else{let Y=0;i.autour(j,st,V/2,J=>{i.F[J+7]===0&&Y++<2500&&rt(u[0],i.F[J],i.F[J+1],14,.2)})}M.globalAlpha=1,W.t.needsUpdate=!0,W.k.value.set(j,st,1/V),W.x=j,W.z=st,W.vu=n.n},L=i.far,P=(W,j)=>{let st=(et,rt)=>{let Y=0,J=et.length-1;if(rt<et[0]||rt>et[J])return null;for(;J-Y>1;){let $=Y+J>>1;et[$]<=rt?Y=$:J=$}return[Y,(rt-et[Y])/(et[Y+1]-et[Y])]},M=st(L.xs,W),V=st(L.zs,j);if(!M||!V)return null;let U=L.xs.length,R=V[0]*U+M[0];return Pt(Pt(L.HF[R],L.HF[R+1],M[1]),Pt(L.HF[R+U],L.HF[R+U+1],M[1]),V[1])},D=[],p=(W,j,st,M,V)=>D.push(W,j,st,M+V*.9);for(let W of s)p(W.x,i.vite(W.x,W.z)+7.6,W.z,W.t,.5+.3*Xt(W.x*3,W.z*3,42));i.GR.forEach((W,j)=>{let st=W.i*i.FS;if(i.F[st+7]===2||j%(e.low?4:e.small?2:1))return;let V=i.F[st],U=i.F[st+1],R=Xt(j,2,51);p(V,i.vite(V,U)+3+i.F[st+5]*.4,U,R<.8?0:R<.9?2:3+j%3,.12+.22*Xt(j,3,51))});{let W=e.low?.25:e.small?.55:1,j=(J,$)=>Math.abs(J)<i.WX/2&&Math.abs($)<i.WZ/2,st=-26e3,M=i.WX/2+2500,V=-26e3,U=42e3,R=J=>Math.exp(-(((J+1200)/9500)**2)),et=(J,$,ct,ut,xt)=>{if(j(J,$))return;let At=P(J,$);if(At===null)return;let B=At+i.z0;if(B<1284||B>1500)return;let C=P(J+350,$),ot=P(J,$+350);if(C===null||ot===null||Math.abs(C-At)+Math.abs(ot-At)>40)return;let gt=$<-i.WZ/2,Et=gt?rt(J):R(J)*(1-.55*Kt(($-16e3)/26e3,0,1))+.05;Xt(J*7,$*7,43)<Et*xt&&p(J,At+9,$,ct,ut)},rt=J=>J>-9e3&&J<1500?.8:.08;for(let J=Math.ceil(V/805);J*805<U;J++)for(let $=st;$<M;$+=52/W)et($+Xt($,J,44)*14,J*805+180,Xt($,J,45)<.75?0:1,.75,.95);for(let J=Math.ceil(st/805);J*805<M;J++)for(let $=V;$<U;$+=52/W)et(J*805-120,$+Xt($,J,46)*14,Xt($,J,47)<.75?0:1,.75,.95);for(let J=V;J<U;J+=34/W)for(let $ of[-16,16])et(-1350+$+Math.sin(J/5200)*420,J,2,.95,1.6);let Y=95e3*W;for(let J=0;J<Y;J++){let $=Pt(st,M,Xt(J,1,48)),ct=Pt(V,U,Xt(J,2,48));et(Math.round($/101)*101+(Xt(J,3,48)-.5)*30,ct,Xt(J,4,48)*3|0,.25+.4*Xt(J,5,48),.8)}}{let W=i.X(-111.83987),j=i.Z(40.77937);for(let st=0;st<64;st++){let M=st/63,V=M<.38?[-12,-15+M/.38*22]:M>.62?[12,7-(M-.62)/.38*22]:[-12*Math.cos((M-.38)/.24*3.1416),7+9*Math.sin((M-.38)/.24*3.1416)];for(let U of[0,3.4])p(W+V[0]*(1+U/14),i.vite(W+V[0],j+V[1])+1.6,j+V[1],2,.95)}}let g=new fe,x=D.length/4,v=new Float32Array(x*3),E=new Float32Array(x);for(let W=0;W<x;W++)v.set([D[W*4],D[W*4+1],D[W*4+2]],W*3),E[W]=D[W*4+3];g.setAttribute("position",new jt(v,3)),g.setAttribute("b",new jt(E,1));let z=new me({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{...qt,uPix:n.px},vertexShader:`attribute float b;uniform float uPix;varying vec3 vC;${Pe}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,1.),t=floor(b),s=fract(b)/.9;float px=uPix*.5/d,m=clamp(px,mix(2.5,1.5,smoothstep(2500.,16000.,d))*uPix/1100.,9.);gl_Position=projectionMatrix*q;gl_PointSize=m;vec3 c=t<.5?vec3(1.,.72,.42):t<1.5?vec3(1.,.48,.16):t<2.5?vec3(.82,.90,1.):t<3.5?vec3(1.,.10,.06):t<4.5?vec3(.10,1.,.25):vec3(.16,.34,1.);float h=fract(sin(dot(position.xz,vec2(12.9,78.2)))*43758.5);float sc=1.+.35*sin(uTime*(3.+5.*h)+h*60.)*smoothstep(2500.,9000.,d);
vC=c*s*sc*(px>1.5?2.6:clamp(px*px*.98,mix(1.9,.75,smoothstep(1500.,16000.,d)),2.6))*exp(-d/34000.)*max(uNuit,uSoir*.13)*smoothstep(70.,120.,d);vC*=voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);if(max(vC.r,max(vC.g,vC.b))<.004)gl_Position=vec4(2.);}`,fragmentShader:`varying vec3 vC;${Pe}void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*uAir.y*smoothstep(1.,.25,r),1.);}`}),w=new Rn(g,z);w.frustumCulled=!1,w.renderOrder=6,t.add(w);let N=(W,j,st)=>{let M=i.X(j),V=i.Z(W);return i.autour(M,V,st,U=>{Math.hypot(i.F[U]-M,i.F[U+1]-V)<st&&i.ote.add(U)}),{x:M,z:V}},I=(W,j,st=10)=>Array.from({length:st+1},(M,V)=>[Math.max(.01,Math.cos(V/st*1.5708)*W),Math.sin(V/st*1.5708)*j]),k=(W,j,st)=>{let M=new pe(nu(W),n.m);return M.position.set(j.x,st,j.z),M.updateMatrixWorld(),M.matrixAutoUpdate=!1,t.add(M),M},G=[];{let W=N(40.77743,-111.88822,46),j=new Ji,st=[214,208,196],M=[150,142,128],V=[96,92,84],U=i.vite(W.x,W.z);j.b(sn,-62,62,-14,5,-37,37,st,18),j.b(sn,-58,58,5,23,-24,24,st,18),j.b(sn,-21,21,5,27,-33,31,st,18),j.b(sn,-59.5,59.5,19.5,22,-27.5,27.5,st,18),j.b(sn,-57,57,22,25,-23,23,st,18);for(let R=0;R<34;R++){let et=Pt(-56,56,R/33);for(let rt of[-1,1])Math.abs(et)<22||(j.t(et,5.5,rt*26.4,[[.85,0],[.8,1],[.68,13],[1,14]],8,st,18),j.b(sn,et-1+1.7,et+1+1.7,8,11.5,rt>0?24:-24.1,rt>0?24.1:-24,V,19,0,1,63),j.b(sn,et+.7,et+2.7,13.5,17,rt>0?24:-24.1,rt>0?24.1:-24,V,19,0,1,63))}for(let R=0;R<8;R++)for(let et of[34,-34.5])j.t(Pt(-18,18,R/7),5.5,et,[[1,0],[.95,1],[.8,14.5],[1.2,16]],10,st,18);j.b(sn,-21,21,21.5,25,31,35.5,st,18),j.q([[-21,25,35.5],[21,25,35.5],[0,31.5,35.5]],[0,0,1],[[0,0],[1,0],[.5,1]],st,18),j.q([[21,25,35.5],[21,25,0],[0,31.5,0],[0,31.5,35.5]],[.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),j.q([[-21,25,0],[-21,25,35.5],[0,31.5,35.5],[0,31.5,0]],[-.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),j.b(sn,-18,18,25,33,-18,18,st,18),j.t(0,33,0,[[16,0],[16,4],[15,4.4],[12,4.5],[12,19],[14.6,19.2],[14.6,21],[13,21.4],[12.6,24]],40,st,18);for(let R=0;R<24;R++){let et=R/24*6.2832;j.t(Math.cos(et)*13.8,37.4,Math.sin(et)*13.8,[[.62,0],[.55,13.6],[.8,14.8]],7,st,18),j.t(Math.cos(et+.13)*11.7,40,Math.sin(et+.13)*11.7,[[.95,0],[.95,8]],6,V,19)}j.t(0,57,0,I(12.4,14.5,12),40,M,18),j.t(0,71,0,[[2.6,0],[2.6,.6],[2,.8],[2,6],[2.7,6.2],[2.5,7],[1.2,9.5],[.25,11],[.12,15]],14,st,18),G.push([k(j,W,U),5200,W])}{let W=N(40.77043,-111.89191,30),j=new Ji,st=[206,203,196],M=i.vite(W.x,W.z),V=[92,90,84];j.b(sn,-24,24,-3,29,-17,17,st,18);for(let U=0;U<16;U++)for(let R of[-1,1])j.b(sn,-23+U*3,-21.4+U*3,29,30.8,R>0?16:-17,R>0?17:-16,st,18);for(let U=0;U<9;U++)for(let R of[17,-17.1])for(let[et,rt]of[[4,9.5],[12,14],[17,22.5],[24.5,26.5]])j.b(sn,-19.4+U*4.6,-17.6+U*4.6,et,rt,R,R+.1,V,19,0,1,63);for(let U of[-1,1])for(let[R,et]of[[0,U>0?64:62],[-13.5,57],[13.5,57]]){let rt=U*26.5,Y=R?4.6:5.4,J=($,ct,ut)=>j.b(Object.assign((xt,At,B)=>[rt+xt,At,R+B],{D:[1,0],n:[0,1]}),-$,$,ct,ut,-$,$,st,18);J(Y,-3,et*.58),J(Y*.84,et*.58,et*.68),J(Y*.66,et*.68,et*.76);for(let $ of[-1,1])for(let ct of[-1,1])j.t(rt+$*Y*.85,et*.58,R+ct*Y*.85,[[.55,0],[.5,et*.08],[.01,et*.13]],6,st,18),j.t(rt+$*Y*.66,et*.68,R+ct*Y*.66,[[.45,0],[.4,et*.06],[.01,et*.1]],6,st,18);j.t(rt,et*.76,R,[[Y*.62,0],[.35,et*.22],[.01,et*.24]],4,st,18);for(let $ of[.12,.28,.44])for(let[ct,ut]of[[Y+.02,0],[-Y-.02,0],[0,Y+.02],[0,-Y-.02]])j.b(Object.assign((xt,At,B)=>[rt+ct+xt,At,R+ut+B],{D:[1,0],n:[0,1]}),-(ut?.8:.05),ut?.8:.05,et*$,et*$+4.6,-(ut?.05:.8),ut?.05:.8,V,19,0,1,63)}j.t(26.5,63.6,0,[[.6,0],[.35,.3],[.45,1.6],[.3,2.8],[.3,3.3],[.01,3.7]],8,[232,178,60],11),G.push([k(j,W,M),4200,W])}let H=e.low?3:9,Z=16,K=new fe,F=new Float32Array(H*Z*3),q=new Float32Array(H*Z);for(let W=0;W<H*Z;W++)q[W]=(W%Z+Xt(W,1,50)*.6)/Z;K.setAttribute("position",new jt(F,3)),K.setAttribute("b",new jt(q,1));let Q=new me({transparent:!0,depthWrite:!1,uniforms:{...qt,uPix:n.px,Q:{value:e.Q}},vertexShader:`attribute float b;uniform float uPix;varying float vA,vB;varying vec3 vW;${Pe}
void main(){float t=fract(b+uTime*.045);vec3 p=position+vec3(1.,0.,.6)*(t*t*5.5+sin(t*9.+position.x)*.25*t)+vec3(0.,t*5.2-t*t*1.6,0.);vW=p;vA=smoothstep(0.,.08,t)*pow(1.-t,1.6);vB=b;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(uPix*(.45+2.6*t)/max(-q.z,.5),260.);}`,fragmentShader:`varying float vA,vB;varying vec3 vW;uniform sampler2D Q;${Pe}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.32+vB*7.+uTime*.012).r;float a=smoothstep(1.,.15,r+(n-.5)*1.1)*vA*.34;if(a<.004)discard;vec3 k=vec3(.80,.82,.86)*(uSkyC*1.2+uSunC*.42+vec3(1.,.7,.42)*.035*uNuit);gl_FragColor=vec4(tone(air(k,vW-cameraPosition)),a);}`}),nt=new Rn(K,Q);nt.frustumCulled=!1,nt.renderOrder=8,t.add(nt);let it=null;return{R:s,L:b,np:x,mons:G,maj(W,j,st,M){let V=qt.uNuit.value<.5;if(V||b.forEach((U,R)=>{let et=R?0:38,rt=W.x+j*et,Y=W.z+st*et;(U.x===void 0||Math.hypot(rt-U.x,Y-U.z)>U.s*(R?.15:.14)||!R&&U.vu!==n.n&&(M||qt.uTime.value-(U.quand||0)>.6))&&(U.quand=qt.uTime.value,y(U,Math.round(rt),Math.round(Y)))}),w.visible=!V||qt.uSoir.value>0,!it||M||Math.hypot(it.x-W.x,it.z-W.z)>9){it={x:W.x,z:W.z};let U=[];l(W.x,W.z,130,et=>{let rt=Math.hypot(et.x-W.x,et.z-W.z);rt<130&&U.push([rt,et])}),U.sort((et,rt)=>et[0]-rt[0]),f.forEach((et,rt)=>{let Y=U[rt]&&U[rt][1];if(et.visible=!!Y,!Y)return;if(!Y.vu){Y.vu=1,i.prepare(Y.x,Y.z);for(let $=0;$<4&&(i.entree(Y.x,Y.z)||i.passe(Y.x,Y.z,.7));$++)Y.x+=Y.ux*3,Y.z+=Y.uz*3}et.position.set(Y.x,i.h(Y.x,Y.z),Y.z),et.rotation.y=Math.atan2(-Math.sign(1)*(Y.ux,0),1);let J=i.rue(Y.x,Y.z);et.rotation.y=Math.atan2(J.x-Y.x,J.z-Y.z),et.updateMatrixWorld(),et.castShadow=U[rt][0]<50});let R=[];for(let[,et]of n.cache())if(et.q.fumee){let rt=Math.hypot(et.q.x-W.x,et.q.z-W.z);R.push([rt,et.q.fumee])}R.sort((et,rt)=>et[0]-rt[0]);for(let et=0;et<H*Z;et++){let rt=R[et/Z|0];F.set(rt?rt[1]:[0,-999,0],et*3)}K.attributes.position.needsUpdate=!0;for(let[et,rt,Y]of G)et.visible=Math.hypot(Y.x-W.x,Y.z-W.z)<rt*2}}}}var W0=`#include <common>
#include <shadowmap_pars_vertex>`,q0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,su=(i,t,e,n={})=>new me({lights:!0,...n,uniforms:{...yn.clone(Wt.lights),...qt,...i},vertexShader:W0+t,fragmentShader:q0+`
`+Pe+e}),ru=`
uniform sampler2D Q;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float raie(float x,float l){float w=max(fwidth(x),1e-4);return clamp((x-l)/w+.5,0.,1.);}
/* couleur (multiplicateur) et hauteur d'une mati\xE8re, au point p en m\xE8tres ; f : 1 de pr\xE8s, 0 de loin */
vec3 paroi(int m,vec2 p,float f,out float z){z=0.;vec3 k=vec3(1.);float g=texture2D(Q,p*.9).r-.5,t=texture2D(Q,p*.13).r-.5;
if(m==1){float y=p.y/.165,u=fract(y);z=.014*(1.-u)*f;k*=mix(1.,.74+.26*smoothstep(0.,.14,u),f)*(1.+g*.10*f);}
else if(m==2){vec2 b=vec2(p.x/.225,p.y/.078);float ro=floor(b.y);b.x+=mod(ro,2.)*.5;vec2 i=vec2(floor(b.x),ro),u=fract(b);float j=smoothstep(0.,.05,u.x)*smoothstep(0.,.05,1.-u.x)*smoothstep(0.,.13,u.y)*smoothstep(0.,.13,1.-u.y),h=h2(i);z=.008*j*f;k=mix(vec3(1.),mix(vec3(1.42,1.40,1.36),(.72+.5*h)*mix(vec3(1.),vec3(1.10,.94,.88),h2(i+7.)),j),f)*(1.+g*.25*f);}
else if(m==3){float y=p.y/.17,ro=floor(y),w=.32+.34*h1(ro*3.7),x=p.x/w+h1(ro)*9.;float c=floor(x);vec2 u=vec2(fract(x)*w,fract(y)*.17);float j=smoothstep(0.,.016,min(min(u.x,w-u.x),min(u.y,.17-u.y))),h=h2(vec2(c,ro));z=(.022*j+.016*h*j)*f+g*.012*f;k=mix(vec3(.96),mix(vec3(.42),mix(vec3(1.12,1.02,.90),vec3(.80,.84,.90),h2(vec2(c,ro)+3.))*(.72+.5*h),j),f)*(1.+g*.4*f);}
else if(m==4){z=g*.010*f;k*=1.+g*.10*f+t*.10;}
else if(m==13){float x=p.x/.42,u=abs(fract(x)-.5)*.42;float b=1.-smoothstep(.022,.030,u);z=.018*b*f;k*=mix(1.,mix(.96,1.04,b)*mix(1.,.78,smoothstep(.030,.032,u)*(1.-smoothstep(.040,.060,u))),f)*(1.+g*.08*f);}
else if(m==7){float x=p.y/.15,i=floor(x),u=fract(x);float v=texture2D(Q,vec2(p.x*.10+h1(i),p.y*1.7)).r;z=.008*smoothstep(0.,.06,u)*smoothstep(0.,.06,1.-u)*f;k*=mix(1.,(.70+.5*h1(i*1.7)*.6+v*.35)*mix(.45,1.,smoothstep(0.,.05,u)),f);}
else if(m==5){float y=p.y/.145,ro=floor(y),x=p.x/.31+mod(ro,2.)*.5+h1(ro)*.2;vec2 u=vec2(fract(x),fract(y));float h=h2(vec2(floor(x),ro));z=(.012*(1.-u.y)+.004*h)*f;k*=mix(1.,(.70+.6*h)*(.55+.45*smoothstep(0.,.12,u.y)),f);}
else if(m==10){z=g*.004*f;k*=1.+g*.20+t*.15;}
return k;}
vec3 bosse(vec3 n,vec3 p,float z){vec3 a=dFdx(p),b=dFdy(p);float x=dFdx(z),y=dFdy(z);vec3 r=cross(b,n),s=cross(n,a);float d=dot(a,r);return normalize(abs(d)*n-sign(d)*(x*r+y*s)*1.);}
/* une pi\xE8ce vue \xE0 travers la vitre : murs, plafond, meubles, rideaux, parfois le sapin */
vec3 piece(vec2 p,vec2 T,vec3 e,vec3 D,vec3 N,float id,float sapin,float rez,float allume,out float opaque){float W=3.6+1.6*h1(id*91.),P=3.6+1.6*h1(id*37.),H=2.5,app=mix(.95,.75,h1(id*5.));vec3 d=vec3(dot(e,D),e.y,-dot(e,N));d.z=max(d.z,.03);vec3 o=vec3(W*.5+p.x,p.y+mix(app,.55,step(1.6,T.y)),0.);
vec3 t3=vec3(((d.x>0.?W:0.)-o.x)/(abs(d.x)<1e-4?1e-4:d.x),((d.y>0.?H:0.)-o.y)/(abs(d.y)<1e-4?1e-4:d.y),P/d.z);float t=min(t3.x,min(t3.y,t3.z));vec3 q=o+d*t;float te=h1(id*13.);vec3 mur=te<.45?vec3(.78,.68,.52):te<.75?vec3(.70,.72,.68):vec3(.80,.74,.66),k=mur;
if(t==t3.y)k=d.y>0.?vec3(.85,.82,.76):vec3(.36,.22,.12);else if(t==t3.z){vec2 c=vec2(q.x-W*.5,q.y);if(c.y<.82&&abs(c.x)<1.05)k=mix(vec3(.26,.30,.34),vec3(.42,.24,.18),h1(id*3.));else{float ca=step(abs(c.x-.1),.52)*step(abs(c.y-1.55),.34);k=mix(k,vec3(.22,.14,.08),ca);k=mix(k,vec3(.55,.60,.62)*(.5+texture2D(Q,c*.6+id).r),step(abs(c.x-.1),.46)*step(abs(c.y-1.55),.28));}}
vec3 l=vec3(W*(.25+.5*h1(id*7.)),1.75,P*.72);float tv=step(.90,h1(id*53.));vec3 lc=mix(vec3(1.,.66,.34),vec3(.45,.62,1.),tv);float dl=length(q-l);vec3 c=k*(lc*(1.5/(.35+dl*dl)+.30));c+=lc*2.2*smoothstep(.16,.10,length((o+d*((l.z)/d.z)-l).xy))*step(l.z/d.z,t);
if(sapin>.5){float z=.95/d.z;vec3 s=o+d*z;float y=(s.y-.25)/1.85,x=s.x-W*.5,r=.62*(1.-y)*(.86+.14*sin(y*40.));if(z<t&&y>0.&&y<1.08&&abs(x)<max(r,.03)){vec2 g=vec2(x,s.y)/.115;vec2 i=floor(g),f=fract(g)-.5;float h=h2(i+id*3.),b=smoothstep(.26,.10,length(f-(vec2(h1(h*9.),h1(h*17.))-.5)*.4))*step(.35,h);vec3 bc=h<.55?vec3(1.,.72,.34):h<.70?vec3(1.,.10,.06):h<.85?vec3(.12,.9,.25):vec3(.2,.4,1.);c=vec3(.05,.11,.045)*(.6+.8*h2(floor(vec2(x,s.y)*60.)))+bc*b*2.6;if(y>1.)c=vec3(1.,.8,.4)*3.;}}
c*=allume;/* rideaux et stores */float ri=h1(id*71.),bx=T.x*.5-abs(p.x),st=0.;vec3 rc=mix(vec3(.80,.74,.64),vec3(.62,.60,.58),h1(id*19.));opaque=0.;if(sapin<.5){if(ri<.30){st=1.;rc*=.85+.15*smoothstep(.0,.3,fract(p.y/.055));}else if(ri<.80)st=step(bx,T.x*(.12+.10*h1(id*29.)));}else st=step(bx,T.x*.09);if(st>.5){float pl=ri<.30?1.:.72+.28*sin(p.x*46.);c=rc*pl*vec3(1.,.70,.42)*allume*(ri<.30?.62:.40);opaque=.85;}return c;}
/* vitre : reflet du ciel et, dedans, la pi\xE8ce */
vec3 vitre(vec2 p,vec2 T,vec3 n,vec3 r,vec3 e,float sh,float id,float sapin,float rez){vec3 D=vec3(n.z,0.,-n.x);float on=step(mix(.50,.26,rez),h1(id*3.31+.17)),a=mix(on*uSoir*.8+.05,on,uNuit);a=max(a,sapin*max(uNuit,uSoir*.9));float op;vec3 c=piece(p,T,e,D,n,id,sapin,rez,1.,op);vec3 jour=piece(p,T,e,D,n,id,0.,rez,0.,op);c=c*mix(.16,.17,uNuit)*a*mix(1.,6.,uSoir);/* de jour, la pi\xE8ce est sombre */c+=mix(vec3(.030,.034,.038),vec3(.42,.40,.37),op)*lum(n,sh,.8)*.8*(1.-uNuit);
vec3 f=reflect(e,normalize(n+vec3((texture2D(Q,p*.35+id).b-.5)*.03,(texture2D(Q,p*.35+id).a-.5)*.03,0.)));float fr=.05+.80*pow(1.-max(dot(-e,n),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*mix(1.,.9,uNuit);float ar=smoothstep(-.02,.03,f.y-.10*texture2D(Q,f.xz*.4+f.y).r);s=mix(vec3(.45,.47,.50)*(uSkyC+uSunC*.12),s,ar);return mix(c,s,fr)+uSunC*pow(max(dot(f,uSun),0.),400.)*3.*sh;}
vec3 etincelle(vec3 w,vec3 r,vec3 n,float sh){float d=length(r),f=1.-smoothstep(7.,26.,d);if(f<=0.)return vec3(0.);vec2 u=(abs(n.y)>.5?w.xz:w.xy+w.zy)*34.,i=floor(u);float h=h2(i),g=step(.965,h)*smoothstep(.45,.1,length(fract(u)-.5));vec3 m=normalize(vec3(h1(h*31.)-.5,h1(h*57.)*.9+.2,h1(h*83.)-.5));float s=pow(max(dot(m,normalize(uSun-r/d)),0.),40.),l=pow(max(dot(m,-r/d),0.),30.)*uLampe.w*.12;return (uSunC*sh*2.2*s+vec3(1.,.95,.88)*l)*g*f;}
`,X0=(i,t)=>new me({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{...qt,uPix:i,uLux:{value:hr.map(e=>new ft(...e))},uClig:{value:0}},vertexShader:`attribute vec3 b;uniform vec3 uLux[7];uniform float uPix;varying vec3 vC;varying float vS;${Pe}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,.2),s=uPix*.085*b.y/d,m=max(s,${t?"1.7":"2.1"});gl_Position=projectionMatrix*q;gl_PointSize=min(m,42.);int i=int(b.x+.5);vec3 c=uLux[i];float t=uTime*(.7+b.z)+b.z*40.;float cl=b.z>.86?.55+.45*sin(t*3.):1.;vS=s;float r=s/m;vC=c*cl*mix(.35,1.,uNuit)*mix(.55*uSoir+.10,1.,uNuit)*(1.6+7.*r*r)*mix(1.,.55,smoothstep(60.,260.,d))*(1.-smoothstep(240.,420.,d))*voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);}`,fragmentShader:`varying vec3 vC;varying float vS;${Pe}void main(){float r=length(gl_PointCoord-.5)*2.;float c=smoothstep(.42,.18,r),h=pow(max(1.-r,0.),2.2);if(r>1.)discard;vec3 k=vC*(h*.20+c)+vec3(1.,.9,.75)*dot(vC,vec3(.3))*c*.35;gl_FragColor=vec4(k*uAir.y*.30,1.);}`});function ou(i,t,e){let{F:n,FS:s,GR:r}=i,o=jh(i),a=e.low?70:e.small?115:170,l=new Map,c=new dn,h={value:700};t.add(c);let d=su({Q:{value:e.Q}},`
attribute vec4 c;attribute vec4 k;varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
void main(){vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=mat3(modelMatrix)*normal;v=uv;vC=c;vK=k.xy;vY=position.y;vec3 transformedNormal=normalMatrix*normal;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
${ru}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 e=r/d,n=normalize(vN);int m=int(vK.x+.5);float id=vK.y/255.,sh=getShadowMask()*om(vW),ao=vC.a,z=0.;vec3 k=pow(vC.rgb,vec3(2.2)),c;float fine=1.-smoothstep(m==2?16.:26.,m==2?46.:80.,d);
if(m==6){vec2 T=vec2(vC.r*6.,vC.g*4.);float sa=step(.4,vC.b),re=step(.2,fract(vC.b*2.));gl_FragColor=vec4(tone(air(vitre(v,T,n,r,e,sh,id,sa,re),r)),1.);return;}
if(m==9){/* neige du toit et des appuis */float g=texture2D(Q,vW.xz*.45).r,a=texture2D(Q,vW.xz*2.7).r;if(id>.3){float s=texture2D(Q,v*vec2(.09,.21)).r+texture2D(Q,v*.37).r*.35;if(s<.40)discard;}k=vec3(.80,.86,.95)*(.94+.10*g);n=bosse(n,vW,(g*.10+a*.02)*fine);c=k*(lum(n,sh,ao)+uSunC*.10*sh+nui(vW,n,vY))+etincelle(vW,r,n,sh);gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==11){c=k*mix(mix(.5,3.,uSoir),7.,uNuit);gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==18||m==19){/* monument illumin\xE9 par le bas */float g=texture2D(Q,(vW.xy+vW.zz)*.08).r;if(m==19){c=k*.35*lum(n,sh,1.)+vec3(1.,.70,.40)*mix(1.2*uSoir,.13,uNuit);}else{k*=.86+.28*g;k=mix(k,vec3(.80,.86,.95),smoothstep(.55,.85,n.y));c=k*(lum(n,sh,1.)+vec3(1.,.80,.56)*.16*uNuit*(.35+.65*clamp(1.-abs(n.y),0.,1.))*(.55+.45*exp(-max(vY-24.,0.)*.03)));}gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==17){c=k*(lum(n,sh,.9)+nui(vW,n,vY))+k*mix(.12*uSoir,.42,uNuit)*(.55+.45*max(dot(n,-e),0.));gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==16){float s=step(.5,fract(v.y*9.+v.x));k=mix(vec3(.85),vec3(.62,.012,.015),s);c=k*lum(n,sh,1.)+k*mix(.1,.75,uNuit);gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==15){float f=pow(1.-abs(dot(n,e)),2.);c=vec3(.62,.72,.80)*(lum(n,sh,1.)*.55+nui(vW,n,2.)*.9)+mix(uHor,uZen,.4)*f*.5+uSunC*pow(max(dot(e,uSun),0.),6.)*.5*sh;gl_FragColor=vec4(tone(air(c,r)),1.);return;}
if(m==12){/* feuillage persistant, saupoudr\xE9 de neige */float a=texture2D(Q,v*3.+vW.xz*2.).g,b=texture2D(Q,vW.xz*5.+vW.y*4.).r;z=(a*.05+b*.03)*fine;n=bosse(n,vW,z);k*=.45+1.3*a*b*1.6;k=mix(k,vec3(.80,.86,.95),smoothstep(.35,.75,n.y*.9+b*.5-.22));}
else if(m==8){/* porte de garage \xE0 caissons */vec2 q=v;float H=2.24;vec2 g=vec2(q.x/.61,q.y/(H/4.)),u=abs(fract(g)-.5);float s=max(u.x*.61-.24,u.y*H/4.-.19);z=(.012*smoothstep(0.,.02,-s)*step(s,0.)-.010*smoothstep(.485,.5,u.y))*fine;k*=mix(1.,.80,smoothstep(.02,.0,abs(s))*fine)*mix(1.,.6,smoothstep(.488,.497,u.y)*fine);if(id<.55&&floor(g.y)>2.5&&s<-.02){vec3 cc=vec3(.03,.035,.04)*lum(n,sh,.8)+mix(uHor,uZen,.5)*.12+vec3(1.,.7,.4)*.02*uNuit*step(.3,h1(id*7.));gl_FragColor=vec4(tone(air(cc,r)),1.);return;}}
else if(m==14){vec2 u=vec2(abs(v.x-.5),mod(v.y,1.05));float s=max(abs(u.x-.22)-.14,abs(u.y-.52)-.36);z=.010*smoothstep(0.,.025,-s)*fine;k*=mix(1.,.72,smoothstep(.03,.0,abs(s)));if(length(v-vec2(.90,1.0))<.035)k=vec3(.45,.36,.18);}
else if(m!=0)k*=paroi(m,v,fine,z);
if(m!=0&&m!=12||fine<.01)n=bosse(n,vW,z);else if(m==0)k*=.97+.06*texture2D(Q,vW.xy+vW.zz).r;
if(m==5||m==10)k=mix(k,vec3(.78,.84,.93),smoothstep(.62,.80,texture2D(Q,vW.xz*.55).r+n.y*.12)*step(.5,n.y));
c=k*(lum(n,sh,ao)+nui(vW,n,vY)*ao);if(uNuit<.5)c+=k*vec3(.80,.86,.95)*(uSkyC+uSunC*.30*sh)*max(-n.y*.5+.5,0.)*.22*ao;/* la neige \xE9claire par dessous */gl_FragColor=vec4(tone(air(c,r)),1.);}`),f=X0(h,e.small),m=w=>{let{T:N,bulbes:I}=eu(i,w),k=new fe;k.setAttribute("position",new jt(new Float32Array(N.p),3)),k.setAttribute("normal",new jt(new Int8Array(N.n.map(Math.round)),4,!0)),k.setAttribute("uv",new jt(new Float32Array(N.u),2)),k.setAttribute("c",new jt(new Uint8Array(N.c.map(Math.round)),4,!0)),k.setAttribute("k",new jt(new Uint8Array(N.m.map(Math.round)),4)),k.setIndex(N.p.length/3>65535?new jt(new Uint32Array(N.i),1):new jt(new Uint16Array(N.i),1)),k.computeBoundingSphere();let G=new pe(k,d);G.position.set(w.x,w.y0,w.z),G.updateMatrixWorld(),G.matrixAutoUpdate=!1,G.receiveShadow=!0,c.add(G);let H=null;if(I.length){let Z=I.length/6,K=new fe,F=new Float32Array(Z*3),q=new Float32Array(Z*3);for(let Q=0;Q<Z;Q++)F.set(I.subarray(Q*6,Q*6+3),Q*3),q.set([I[Q*6+3],I[Q*6+4],w.clig?I[Q*6+5]:Math.min(I[Q*6+5],.85)],Q*3);K.setAttribute("position",new jt(F,3)),K.setAttribute("b",new jt(q,3)),K.computeBoundingSphere(),K.boundingSphere.radius+=1,H=new Rn(K,f),H.position.copy(G.position),H.updateMatrixWorld(),H.matrixAutoUpdate=!1,H.renderOrder=7,c.add(H)}return{M:G,L:H,q:w,tri:N.i.length/3}},T=[],A=[],_=[],u=(w,N,...I)=>{let k=T.length/3;for(let G of I)T.push(...G),A.push(...w,N);for(let G=1;G<I.length-1;G++)_.push(k,k+G,k+G+1)};u([0,0,1],0,[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]),u([0,0,-1],0,[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]),u([1,0,0],0,[1,0,1],[1,0,-1],[1,1,-1],[1,2,0],[1,1,1]),u([-1,0,0],0,[-1,0,-1],[-1,0,1],[-1,1,1],[-1,2,0],[-1,1,-1]),u([0,1,1],1,[-1,1,1],[1,1,1],[1,2,0],[-1,2,0]),u([0,1,-1],1,[1,1,-1],[-1,1,-1],[-1,2,0],[1,2,0]),u([1,1,0],1,[1,1,1],[1,1,-1],[1,2,0]),u([-1,1,0],1,[-1,1,-1],[-1,1,1],[-1,2,0]);let S=new fe;S.setAttribute("position",new jt(new Float32Array(T),3)),S.setAttribute("nm",new jt(new Float32Array(A),4)),S.setIndex(_);let b=su({Q:{value:e.Q},uLux:{value:hr.map(w=>new ft(...w))}},`
attribute vec4 nm,a,b,e,mu,to;varying vec3 vW,vN;varying vec4 vF;flat varying vec4 vD,vM,vT;varying float vY;
void main(){vec4 p=vec4(position,1.);float ca=cos(b.x),sa=sin(b.x),pl=e.w,R=nm.w,deb=R>.5&&pl<.5?.5:0.;vec2 hs=a.zw;vec3 q=vec3(p.x*(hs.x+deb),0.,p.z*(hs.y+deb));float y=p.y<.5?-b.z:p.y<1.5?b.y:b.y+b.w;vec3 n=nm.xyz;
if(p.y>1.5){q.z=e.x*hs.y;if(e.y>0.)q.x=p.x*(hs.x-min(e.y,hs.x));}
if(R>.5){if(abs(nm.x)>.5){if(e.y<=0.){q=vec3(0.);y=-9.;}n=normalize(vec3(nm.x*b.w,e.y,0.));}else{n=normalize(vec3(0.,hs.y,nm.z*b.w));if(p.y<1.5)y-=b.w/hs.y*deb;}y+=pl<.5?.20:.05;}
else if(abs(nm.x)>.5&&e.y>0.&&p.y>1.5){y=b.y;q.x=p.x*hs.x;}
if(a.w<.01)y=-1e3;vec3 w=vec3(a.x+ca*q.x-sa*q.z,y+e.z,a.y+sa*q.x+ca*q.z);vN=vec3(ca*n.x-sa*n.z,n.y,sa*n.x+ca*n.z);
float along=abs(nm.z)>.5&&R<.5?q.x*nm.z:abs(nm.x)>.5?-q.z*nm.x:q.x;vF=vec4(along,y,R,abs(nm.x)>.5?hs.y:hs.x);vD=vec4(b.y,mu.w*255.,pl,b.w);vM=mu;vT=to;vY=y;vec4 worldPosition=modelMatrix*vec4(w,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec3 vW,vN;varying vec4 vF;flat varying vec4 vD,vM,vT;varying float vY;uniform vec3 uLux[7];
${ru}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 n=normalize(vN),ng=n,e=r/d,k,li=vec3(0.);float id=vT.w,sh=getShadowMask()*om(vW),fine=1.-smoothstep(40.,130.,d),z=0.,ao=1.,gl=0.;bool plat=vD.z>.5;float x=vF.x+vF.w,y=vF.y,W=vF.w*2.;
if(vF.z>.5){float s=texture2D(Q,vW.xz/7.).r+texture2D(Q,vW.xz/1.9).r*.3;k=mix(pow(vT.rgb,vec3(2.2)),vec3(.80,.86,.95)*(.9+.12*s),smoothstep(.38,.46,s+n.y*.12));}
else{int m=int(vD.y+.5);k=pow(vM.rgb,vec3(2.2))*paroi(m,vec2(vF.x,y),fine,z);float tall=smoothstep(13.,20.,vD.x),st=plat?mix(3.3,3.6,tall):2.78,nx=max(1.,floor(W/(plat?mix(3.2,2.3,tall):3.4))),fx=fract(x/W*nx),cx=W/nx,ry=y/st,fy=fract(ry),fl=floor(ry),ix=floor(x/W*nx),hw=plat?mix(.80,cx*.44,tall):.62,hh=plat?mix(.85,1.15,tall):.68;if(plat&&id>.7){hw=cx*.5-.06;hh=.95;}
vec2 q=vec2((fx-.5)*cx,(fy-.52)*st);float has=step(-.5,fl)*step((fl+.86)*st,vD.x+.3)*(plat?1.:step(.22,h2(vec2(ix+id*17.,fl+.3)))),s=max(abs(q.x)-hw,abs(q.y)-hh),aa=max(fwidth(s),.004),win=(1.-smoothstep(-aa,aa,s))*has,fr=(1.-smoothstep(-aa,aa,s-.10))*has*(1.-win);k=mix(k,vec3(.70,.69,.66),fr*(plat?.35:1.));float cro=plat?1.:smoothstep(.03-aa,.03+aa,min(abs(q.x),abs(q.y)));k=mix(k,mix(vec3(.70),vec3(.03,.04,.05),cro),win);gl=win*cro;
float h=h2(vec2(ix*3.1+id*70.,fl*5.3+1.)),on=step(plat?.52:.42,h);vec3 tc=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),plat?h1(h*9.):.15);li=gl*on*tc*(.35+.9*h1(h*31.))*mix(.75*uSoir,plat?.26:.32,uNuit);ao=mix(.6,1.,smoothstep(-.2,1.6,y))*mix(1.,.72,smoothstep(.7,0.,vD.x-y)*(plat?0.:1.)*step(y,vD.x));if(y<-.05)k=vec3(.38,.36,.33);
if(!plat&&vM.w>=0.){/* guirlande sous le toit */float g=vT.w*8.;float no=step(.16,fract(g));vec2 u=vec2(fract(vF.x/.42)-.5,(y-vD.x+.02)/.42);float b=smoothstep(.40,.10,length(u));float lo=smoothstep(35.,140.,d);b=mix(b,(1.-smoothstep(.0,.5,abs(u.y)))*.32,lo);int sc=int(fract(g*3.7)*5.);float i=floor(vF.x/.42);vec3 lc=sc==0||sc==1?uLux[0]:sc==2?uLux[1+int(mod(i,4.))]:sc==3?(mod(i,2.)<.5?uLux[1]:uLux[5]):(mod(i,2.)<.5?uLux[3]:uLux[5]);li+=lc*b*no*mix(.5*uSoir,.9,uNuit);}
ng=n;n=bosse(n,vW,z);}
vec3 c=k*(lum(n,sh,ao)+nui(vW,n,vY));if(gl>.01){vec3 f=reflect(e,ng);float fr=.08+.75*pow(1.-max(dot(-e,ng),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*(f.y<-.02?.35:1.);c=mix(c,s,gl*fr)+uSunC*pow(max(dot(f,uSun),0.),260.)*gl*3.*sh;}
/* haut des tours : corniche \xE9clair\xE9e */if(plat&&uNuit>.5&&vD.x>45.&&vF.z<.5)c+=mix(vec3(1.,.8,.5),vec3(.5,.7,1.),step(.6,id))*.30*smoothstep(vD.x-4.,vD.x-.5,y);
gl_FragColor=vec4(tone(air(c+li,r)),1.);}`),y=512,L=new Map,P=new Map,D={3:[[176,150,126],[150,96,78],[206,198,184]],4:[[190,180,164],[142,92,74],[168,172,174],[120,126,132]],5:[[176,160,138],[150,98,80]]};for(let w=0;w<r.length;w++){let N=r[w].i*s,I=Math.floor((n[N]+i.WX/2)/y)*100+Math.floor((n[N+1]+i.WZ/2)/y),k=L.get(I);k||L.set(I,k=[]),k.push(w)}let p=[];for(let w of L.values()){let N=0,I=0;for(let k of w)N+=n[r[k].i*s],I+=n[r[k].i*s+1];N=Math.round(N/w.length),I=Math.round(I/w.length),p.push({l:w,x:N,z:I,r:Math.max(...w.map(k=>Math.hypot(n[r[k].i*s]-N,n[r[k].i*s+1]-I)))+30,M:null})}let g=w=>{let N=[],I=[],k=[],G=[],H=[],Z=1e9,K=-1e9;for(let q of w.l){let Q=r[q],nt=Q.i*s,it=n[nt+7],W=i.socle(q),j=N.length/4;if(it<3){let st=o.leger(q);for(let M of st.V)i.ote.has(M.b)||(N.push(M.x-w.x,M.z-w.z,M.hl,M.hw),I.push(M.a,M.y1,W-Q.mn+.5,M.rise),k.push(M.rv,M.hip||0,W,0),G.push(...st.S.c,st.S.m),H.push(...st.S.toit,Xt(q,4,4)*255),K=Math.max(K,W+M.y1+M.rise))}else for(let st=Q.i;st<Q.i+Q.n;st++){let M=st*s;if(i.ote.has(M))continue;let V=Math.max(n[M+5],3),U=D[it],R=Xt(q,5,5),et=it===5||it===3&&V<9,rt=Math.max(n[M+2],n[M+3])/2,Y=Math.min(n[M+2],n[M+3])/2;N.push(n[M]-w.x,n[M+1]-w.z,rt,Y),I.push(n[M+4]+(n[M+2]>=n[M+3]?0:Math.PI/2),V,W-Q.mn+.6,et?Math.min(Y*(it===5?1:.5),7):.02),k.push(0,0,W,et?0:1),G.push(...U[R*U.length|0],V>20?4:R<.5?2:4),H.push(96,94,92,Xt(q,4,4)*255),K=Math.max(K,W+V+7)}Z=Math.min(Z,Q.mn-1),P.set(q,[w,j,N.length/4-j])}let F=new Fn;F.index=S.index,F.setAttribute("position",S.attributes.position),F.setAttribute("nm",S.attributes.nm),w.A=new Float32Array(N),w.A0=w.A.slice(),w.at=new qe(w.A,4),F.setAttribute("a",w.at),F.setAttribute("b",new qe(new Float32Array(I),4)),F.setAttribute("e",new qe(new Float32Array(k),4)),F.setAttribute("mu",new qe(new Uint8Array(G),4,!0)),F.setAttribute("to",new qe(new Uint8Array(H),4,!0)),F.instanceCount=N.length/4,F.boundingSphere=new tn(new ft(0,(Z+K)/2,0),Math.hypot(w.r+30,(K-Z)/2)),w.M=new pe(F,b),w.M.position.set(w.x,0,w.z),w.M.updateMatrixWorld(),w.M.matrixAutoUpdate=!1,w.M.receiveShadow=!0,t.add(w.M);for(let q of w.l)l.get(q)&&x(q,!0)},x=(w,N)=>{let I=P.get(w);if(!I)return;let[k,G,H]=I;for(let Z=G;Z<G+H;Z++)k.A[Z*4+3]=N?0:k.A0[Z*4+3];k.at.needsUpdate=!0},v=null,E=[],z=0;return{m:d,ml:b,pm:f,px:h,P:o,R:a,get n(){return z},cache:()=>l,decor(w,N,I){for(let k of l.values())for(let[G,H]of k.q&&k.q.deco||[])if(Math.hypot(G-w,H-N)<I)return!0;return!1},get nb(){return l.size},get tri(){let w=0;for(let N of l.values())w+=N.tri;return w},tout(){for(let w of p)w.M||g(w)},maj(w,N,I,k,G=1){let H=performance.now(),Z=a*G,K=0;if(!v||N||Math.hypot(v.x-w.x,v.z-w.z)>6){v={x:w.x,z:w.z},E=[];let F=new Set;i.autour(w.x,w.z,Z,q=>{let Q=i.GI[q/s],nt=r[Q];if(F.has(Q)||n[nt.i*s+7]>2)return;F.add(Q);let it=Math.hypot(n[nt.i*s]-w.x,n[nt.i*s+1]-w.z);it<Z&&E.push([it,Q])}),E.sort((q,Q)=>q[0]-Q[0]);for(let[q,Q]of l)Math.hypot(Q.q.x-w.x,Q.q.z-w.z)>Z+25&&(c.remove(Q.M),Q.M.geometry.dispose(),Q.L&&(c.remove(Q.L),Q.L.geometry.dispose()),l.delete(q),x(q,!1),z++)}for(let[F,q]of E)if(!l.has(q)){if(!N&&performance.now()-H>k){K++;continue}if(i.ote.has(r[q].i*s))continue;let Q=o.plan(q);if(!Q.S)continue;l.set(q,m(Q)),x(q,!0),z++}for(let F of l.values()){let q=Math.hypot(F.q.x-w.x,F.q.z-w.z);F.M.castShadow=q<62,F.L&&(F.L.visible=qt.uNuit.value>0||q<90)}for(let F of p){let q=Math.hypot(F.x-w.x,F.z-w.z)-F.r;q<I&&!F.M&&(N||performance.now()-H<k*2?g(F):K++),F.M&&(F.M.visible=q<I,F.M.castShadow=q<60)}return K}}}var au={vs:`#include <common>
#include <shadowmap_pars_vertex>`,fs:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`},cu=(i,t,e,n)=>new me({lights:!0,...i,uniforms:{...yn.clone(Wt.lights),...qt,...t},vertexShader:au.vs+e,fragmentShader:au.fs+`
`+Pe+n});function lu(i,t,e){let n=cu({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{Q:{value:e.Q}},`
attribute float f;varying float vF;varying vec2 v;varying vec3 vW;void main(){v=uv;vF=f;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying float vF;varying vec2 v;varying vec3 vW;uniform sampler2D Q;void main(){vec3 r=vW-cameraPosition,e=normalize(r);float t=uTime;vec2 p=vec2(v.x*.55,v.y*.28);vec4 a=texture2D(Q,p*.35+vec2(0.,t*.16)),b=texture2D(Q,p*.9+vec2(.3,t*.31));vec3 n=normalize(vec3((a.b-.5)*.8+(b.b-.5)*.6,1.,(a.a-.5)*.8+(b.a-.5)*.6));float ed=1.-abs(v.x),sh=getShadowMask()*om(vW),foam=smoothstep(.72,.95,b.g*.55+a.r*.5+(1.-ed)*.12);
vec3 f=reflect(e,n);float fr=.03+.55*pow(1.-max(dot(-e,n),0.),4.);vec4 g=texture2D(Q,vW.xz/1.7);vec3 k=mix(vec3(.040,.050,.036),vec3(.105,.100,.070),g.g*(1.-ed*.6))*(lum(n,sh,.9)+nui(vW,n,0.));k=mix(k,mix(uHor,uZen,.6)*.55,fr)+uSunC*pow(max(dot(f,uSun),0.),160.)*1.6*sh;k=mix(k,vec3(.8)*lum(n,sh,1.),foam*.75);k=mix(k,vec3(.75,.82,.92)*(lum(vec3(0.,1.,0.),sh,1.)+nui(vW,vec3(0.,1.,0.),0.)),smoothstep(.45,.05,ed+a.r*.3-.15));
gl_FragColor=vec4(tone(air(k,r)),smoothstep(0.,.30,ed+(g.r-.5)*.5)*.95*vF);}`),s=new Map,r=256;for(let l of i.ruisseaux){let c=0;for(let h=1;h<l.length;h++){let[d,f]=l[h-1],[m,T]=l[h],A=Math.hypot(m-d,T-f);if(A<.5)continue;let _=Math.ceil(A/2.5);for(let u=0;u<_;u++){let S=Pt(d,m,u/_),b=Pt(f,T,u/_),y=Math.floor(S/r)*1e3+Math.floor(b/r),L=s.get(y);L||s.set(y,L=[]),L.push([S,b,Pt(d,m,(u+1)/_),Pt(f,T,(u+1)/_),c,c+A/_]),c+=A/_}}}let o=new Map,a=1;return{m:n,proche(l,c){let h=99,d=Math.floor(l/r),f=Math.floor(c/r);for(let m=d-1;m<=d+1;m++)for(let T=f-1;T<=f+1;T++)for(let A of s.get(m*1e3+T)||[])h=Math.min(h,Math.hypot(A[0]-l,A[1]-c));return h},maj(l){let c=Math.floor(l.x/r),h=Math.floor(l.z/r);for(let d of o.values())d.visible=!1;for(let d=c-a;d<=c+a;d++)for(let f=h-a;f<=h+a;f++){let m=d*1e3+f,T=s.get(m);if(!T)continue;let A=o.get(m);if(!A){let _=[],u=[],S=[],b=[];for(let[L,P,D,p,g,x]of T){let v=D-L,E=p-P,z=Math.hypot(v,E),w=-E/z,N=v/z,I=_.length/3;for(let[k,G,H]of[[L,P,g],[D,p,x]]){let Z=.75+.4*Xt(Math.round(H),3,3),K=i.lisse(k,G)-.36,F=i.proche(k,G,9),q=F.k<0?1:Re(i.HALF[F.k]+.2,i.HALF[F.k]+2.4,F.d);for(let Q of[-1,1])_.push(k+w*Q*Z,K,G+N*Q*Z),u.push(Q,H),b.push(q)}S.push(I,I+1,I+2,I+2,I+1,I+3)}let y=new fe;y.setAttribute("position",new jt(new Float32Array(_),3)),y.setAttribute("uv",new jt(new Float32Array(u),2)),y.setAttribute("f",new jt(new Float32Array(b),1)),y.setIndex(S),y.computeBoundingSphere(),A=new pe(y,n),A.receiveShadow=!0,A.renderOrder=2,t.add(A),o.set(m,A)}A.visible=!0}}}}function hu(i,t,e){let n={b:.93,t:.6,r:.325,x:[1.42,-1.36],S:[[2.29,.6,.6],[2.27,.72,.74],[2.16,.8,.84],[1.9,.86,.885],[1.5,.91,.905],[1.08,.955,.915],[.74,1.16,.915],[.36,1.37,.915],[0,1.445,.915],[-.45,1.46,.915],[-.95,1.42,.915],[-1.38,1.28,.915],[-1.72,1.09,.91],[-1.98,1.03,.895],[-2.2,.98,.85],[-2.29,.82,.78],[-2.31,.6,.66]]},s={b:1.06,t:.66,r:.37,x:[1.42,-1.4],S:[[2.3,.66,.64],[2.29,.84,.78],[2.2,.97,.87],[1.95,1.03,.92],[1.5,1.07,.945],[1.05,1.1,.95],[.74,1.3,.95],[.36,1.55,.95],[0,1.67,.95],[-.6,1.71,.95],[-1.3,1.69,.95],[-1.8,1.62,.94],[-2.02,1.46,.93],[-2.16,1.18,.91],[-2.24,1.02,.88],[-2.3,.84,.82],[-2.31,.64,.72]]},r=m=>{let{b:T,t:A,S:_}=m,u=[],S=[],b=[],y=[],L=5,P=Math.max(..._.map(N=>N[1])),D=([N,I,k])=>{let G=Kt((I-T-.02)/(P-T),0,1),H=Math.min(I-.03,T),Z=Pt(k*.9,A,G),K=[[.27,k*.86],[.31,k*.955],[.46,k*.99],[Math.min(H,.7),k],[H-.02,k*.985],[H,k*.955]];G>.02?K.push([Pt(H,I,.5),Pt(k*.955,Z,.52)],[I-.075*G-.012,Z+.012]):K.push([H+.008,k*.9],[I-.012,k*.8]);for(let F=1;F<=L;F++){let q=F/L*Math.PI/2;K.push([I-.075*G-.012+Math.sin(q)*(.075*G+.024*(1-G)+.012),(G>.02?Z+.012:k*.8)*(F===L?0:1-Math.sin(q*.98)**3*.62*(G>.02,1))])}return K.map(([F,q])=>[N,F,q])},p=_.map(D),g=p[0].length,x=(N,I)=>N.map(k=>[k[0]+I,Pt(k[1],.55,.04),0]),v=[x(p[0],.015),...p,x(p[p.length-1],-.015)];for(let N of[1,-1]){let I=u.length/3;for(let k of v)for(let G of k)u.push(G[0],G[1],G[2]*N);for(let k=0;k<v.length-1;k++)for(let G=0;G<g-1;G++){let H=I+k*g+G,Z=H+g;N>0?b.push(H,H+1,Z,Z,H+1,Z+1):b.push(H,Z,H+1,Z,Z+1,H+1)}}let E=new fe;E.setAttribute("position",new jt(new Float32Array(u),3)),E.setIndex(b),E.computeVertexNormals();let z=E.attributes.normal.array;for(let N=0;N<u.length/3;N++)y.push(z[N*3],z[N*3+1],N%g===g-1?0:z[N*3+2],0);for(let N of[1,-1]){for(let k of m.x)for(let[Z,K,F,q]of[[1,1,.83-.16,.93-.03],[1,.9,.93-.03,.93],[.9,.72,.93,.93-.005],[.72,0,.93-.012,.93-.045]]){let Q=u.length/3;for(let nt=0;nt<=22;nt++){let it=nt/22*6.2832,W=Math.cos(it),j=Math.sin(it),st=Math.abs(Z-K)<.01;for(let[M,V]of[[Z,F],[K,q]])u.push(k+W*m.r*M,m.r+j*m.r*M,V*N),y.push(st?W:0,st?j:0,st?0:N,1);if(nt){let M=Q+nt*2;N>0?b.push(M-2,M,M-1,M-1,M,M+1):b.push(M-2,M-1,M,M-1,M+1,M)}}}((k,G,H,Z,K,F)=>{let q=u.length/3,Q=new oi(1,10,7),nt=Q.attributes.position;for(let it=0;it<nt.count;it++)u.push(k+nt.getX(it)*Z,G+nt.getY(it)*K,H*N+nt.getZ(it)*F),y.push(nt.getX(it),nt.getY(it),nt.getZ(it),2);for(let it of Q.index.array)b.push(q+it)})(.7,T+.09,m.S[6][2]+.1,.07,.075,.1)}let w=new fe;return w.setAttribute("position",new jt(new Float32Array(u),3)),w.setAttribute("nm",new jt(new Float32Array(y),4)),w.setIndex(b),w},o=e.low?24:60,a=[[.52,.53,.54],[.028,.028,.032],[.7,.7,.69],[.12,.13,.145],[.25,.018,.018],[.03,.065,.17],[.28,.28,.28],[.085,.11,.085],[.34,.3,.24]],l=[n,s].map((m,T)=>{let A=cu({side:2},{Q:{value:e.Q},uV:{value:new _e(m.b,Math.max(...m.S.map(u=>u[1])),m.r,T)}},`
attribute vec4 nm;uniform vec4 uV;uniform sampler2D Q;varying vec3 vW,vN,vC,vP;varying float vT,vS;void main(){vec3 p=position;vT=nm.w;vP=position;vS=0.;vec3 q=(instanceMatrix*vec4(position,1.)).xyz;
if(nm.w<.5){/* \xE9paisseur de neige sur le capot, le toit et le coffre */float a=smoothstep(.45,.85,nm.y)*step(.6,p.y);vS=a;p.y+=a*(.055+.05*textureLod(Q,q.xz*.45,0.).r);}
vec4 worldPosition=modelMatrix*instanceMatrix*vec4(p,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*nm.xyz);vC=instanceColor;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec3 vW,vN,vC,vP;varying float vT,vS;uniform vec4 uV;uniform sampler2D Q;
#define B(a,b,x) (smoothstep(a-.008,a+.008,x)*(1.-smoothstep(b-.008,b+.008,x)))
void main(){vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN);if(dot(n,e)>.25)n=-n;float sh=getShadowMask()*om(vW),ao=mix(.35,1.,smoothstep(.2,.7,vP.y)),gl=0.,az=abs(vP.z),b=uV.x,suv=uV.w,br=1.,ne=0.;vec3 k=vC,em=vec3(0.);float g=texture2D(Q,vW.xz*.7+vW.y*.3).r,g2=texture2D(Q,vW.xy*2.3+vW.zz).r;
float ax=vP.x>0.?1.42:mix(-1.36,-1.40,suv);vec2 q=vP.xy-vec2(ax,uV.z);float d=length(q),a=atan(q.y,q.x);
if(vT>1.5){k=mix(k,vec3(.02),step(.6,-nm_x(0.)));}
else if(vT>.5){float f=d/uV.z;k=f>.71?vec3(.016,.016,.018):mix(vec3(.035),vec3(.40),smoothstep(-.35,.15,cos(a*5.))*smoothstep(.02,.06,f)*(1.-smoothstep(.60,.64,f)*0.)+step(f,.12)+step(.64,f));ao=.8;br=f>.71?0.:.5;k=mix(k,vec3(.62,.66,.72),smoothstep(.62,.80,g2)*step(.71,f)*.7);}
else{float ha=mix(b+.05,uV.y-.085,clamp(min((1.03-vP.x)/.72,(vP.x+mix(1.80,2.16,suv))/mix(.62,.30,suv)),0.,1.)),pare=step(b+.02,vP.y)*B(.27,1.0,vP.x)*(1.-smoothstep(-.03,0.,az-mix(.80,.62,clamp((vP.y-b)/(uV.y-b),0.,1.)))),lun=step(b+.02,vP.y)*mix(B(-1.76,-1.20,vP.x),step(vP.x,-1.93),suv)*(1.-smoothstep(-.03,0.,az-mix(.78,.60,clamp((vP.y-b)/(uV.y-b),0.,1.)))),lat=smoothstep(.62,.66,az)*smoothstep(b+.015,b+.03,vP.y)*(1.-smoothstep(ha-.03,ha-.015,vP.y))*(B(-.37,.76,vP.x)+B(mix(-1.42,-1.24,suv),-.46,vP.x)+suv*B(-1.92,-1.33,vP.x));gl=clamp(max(max(pare,lun),lat),0.,1.);
float jo=(1.-gl)*smoothstep(.75,.8,az)*step(vP.y,b+.02)*step(.38,vP.y);float po=1.-min(min(abs(vP.x-.82),abs(vP.x+.415)),abs(vP.x+mix(1.30,1.18,suv)-.22*smoothstep(.75,.4,vP.y)))/.009;k*=1.-.85*clamp(po,0.,1.)*jo;float poi=(B(-.34,-.18,vP.x)+B(-1.16,-1.0,vP.x))*B(b-.14,b-.105,vP.y)*smoothstep(.7,.75,az);k=mix(k,k*.35+.03,poi*(1.-gl));
float ar=(1.-smoothstep(uV.z+.045,uV.z+.055,d))*step(.6,az),fl=(1.-smoothstep(uV.z+.09,uV.z+.10,d))*step(.6,az);k=mix(k,mix(k,vec3(.03),suv),fl);k=mix(k,vec3(.006),ar);br*=1.-ar;float bas=step(vP.y,mix(.36,.44,suv));k=mix(k,vec3(.022),bas);br*=1.-bas*.8;
float dev=smoothstep(2.02,2.06,vP.x),arr=smoothstep(-2.10,-2.14,vP.x),ph=dev*B(b-.27,b-.13,vP.y)*smoothstep(.44,.48,az),fe=arr*B(b-.22,b-.02,vP.y)*smoothstep(.56,.60,az),ca=dev*B(b-.42,b-.16,vP.y)*(1.-smoothstep(.40,.43,az));k=mix(k,vec3(.55,.58,.60)*(.6+.8*fract(az*14.)),ph);k=mix(k,vec3(.26,.006,.006),fe);k=mix(k,vec3(.015)+.05*step(.6,fract(vP.y*22.)),ca);float pl=max(dev*B(.42,.53,vP.y),arr*B(.62,.75,vP.y))*(1.-smoothstep(.15,.155,az));k=mix(k,vec3(.55,.56,.55),pl);br*=1.-pl;
k=mix(k,vec3(.012,.015,.018),gl);/* givre au bas des vitres, sel sur les portes */float gi=gl*smoothstep(.10,.0,vP.y-b-.02-.10*g2)*.8;k=mix(k,vec3(.60,.66,.74),gi);k=mix(k,vec3(.46,.46,.47),(1.-gl)*smoothstep(.85,.35,vP.y+g2*.3-.15)*.38);br*=1.-gi;
ne=max(smoothstep(.40,.52,vS+(g-.5)*.35),smoothstep(.36,.50,n.y+(g-.5)*.4)*step(.62,vP.y));}
if(vT>1.5)ne=smoothstep(.45,.6,n.y+(g2-.5)*.3);vec3 f=reflect(e,n),l=lum(n,sh,ao)+nui(vW,n,.8)*ao,c=k*l;float fr=.04+.70*pow(1.-max(dot(-e,n),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.7,f.y));s=mix(vec3(.62,.66,.72)*(uSkyC+uSunC*.16)*.55,s,smoothstep(-.03,.10,f.y));c=mix(c,s,min(gl*.16+fr,.9)*ao*br)+uSunC*pow(max(dot(f,uSun),0.),260.)*1.4*sh*br;
vec3 nn=normalize(n+vec3(texture2D(Q,vW.xz*.8).b-.5,0.,texture2D(Q,vW.xz*.8).a-.5)*.7);c=mix(c,vec3(.80,.86,.95)*(lum(nn,sh,1.)+nui(vW,nn,1.)),ne);gl_FragColor=vec4(tone(air(c,r)),1.);}`.replace("nm_x(0.)","n.y")),_=new yi(r(m),A,o);return _.instanceColor=new qe(new Float32Array(o*3),3),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.count=0,t.add(_),_}),c=new We,h=null,d=i.lines.filter(m=>m.k===2),f=170;return{L:l,maj(m,T){if(h&&!T&&Math.hypot(h.x-m.x,h.z-m.z)<25)return;h={x:m.x,z:m.z};let A=Math.round(m.x/64)*64,_=Math.round(m.z/64)*64,u=[0,0];for(let b of l)b.position.set(A,0,_),b.updateMatrixWorld();let S=(b,y,L,P,D)=>{let p=D*71%1<.62?1:0;if(u[p]>=o)return;let g=i.h(b-L*1.4,y-P*1.4),x=i.h(b+L*1.4,y+P*1.4);c.position.set(b-A,(g+x)/2+.01,y-_),c.rotation.order="YXZ",c.rotation.set(0,-Math.atan2(P,L),Math.atan2(x-g,2.8)),c.scale.set(.98+D*53%1*.07,.97+D*31%1*.07,1),c.updateMatrix(),l[p].setMatrixAt(u[p],c.matrix),l[p].instanceColor.setXYZ(u[p]++,...a[(D*997|0)%a.length])};for(let[b,y,L,P,D]of i.allees){if(D<3||Math.hypot(b-m.x,y-m.z)>f)continue;let p=Math.hypot(L-b,P-y),g=Xt(Math.round(b*5),Math.round(y*5),62);if(g>.46||p<9.5)continue;let x=(L-b)/p,v=(P-y)/p,E=D>5?(g*40%1<.5?1:-1)*1.28:0,z=3.5+g*90%1*.8,w=b+x*z-v*E,N=y+v*z+x*E;if(i.passe(w,N,3)||i.dedans(w,N,.95))continue;let I=g*17%1<.6?-1:1;S(w,N,x*I,v*I,g)}d.forEach(b=>{for(let y=1;y<b.p.length;y++){let[L,P]=b.p[y-1],[D,p]=b.p[y],g=Math.hypot(D-L,p-P);if(Math.min(L,D)<m.x+f&&Math.max(L,D)>m.x-f&&Math.min(P,p)<m.z+f&&Math.max(P,p)>m.z-f)for(let x=8;x<g-8;x+=7)for(let v of[-1,1]){let E=Pt(L,D,x/g),z=Pt(P,p,x/g),w=Xt(Math.round(E*3),Math.round(z*3),v+60);if(w>.055||Math.hypot(E-m.x,z-m.z)>f||i.ville(E,z)<.35)continue;let N=(D-L)/g,I=(p-P)/g,k=E-I*v*3.35,G=z+N*v*3.35;if(i.passe(k,G,2.6)||i.passe(k+N*1.7,G+I*1.7,2.4)||i.passe(k-N*1.7,G-I*1.7,2.4)||i.dedans(k,G,1)||i.entree(k,G)||i.entree(k+N*2.4,G+I*2.4)||i.entree(k-N*2.4,G-I*2.4))continue;let H=i.proche(k,G,5,(Z,K)=>K<0&&Z>=2);H.k===3&&H.d<7||S(k,G,N*v,I*v,w*17%1)}}}),l.forEach((b,y)=>{b.count=u[y],b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0})}}}function uu(){let t=new Float32Array(65536),e=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=0,a=8,l=.5;o<5;o++,a*=2,l*=.55)for(let c=0,h=0;c<256;c++){let d=c*a/256,f=d|0,m=d-f,T=m*m*(3-2*m);for(let A=0;A<256;A++,h++){let _=A*a/256,u=_|0,S=_-u,b=S*S*(3-2*S),y=(L,P)=>Xt(L%a,P%a,o);t[h]+=l*((y(u,f)*(1-b)+y(u+1,f)*b)*(1-T)+(y(u,f+1)*(1-b)+y(u+1,f+1)*b)*T)}}for(let[o,a,l]of[[15,12,1],[37,20,.75]])for(let c=0,h=0;c<256;c++)for(let d=0;d<256;d++,h++){let f=d*o/256,m=c*o/256,T=f|0,A=m|0,_=0;for(let u=-1;u<2;u++)for(let S=-1;S<2;S++){let b=(T+S+o)%o,y=(A+u+o)%o,L=Xt(b,y,a+2);L<.38||(_=Math.max(_,1-Math.hypot(T+S+Xt(b,y,a)-f,A+u+Xt(b,y,a+1)-m)/(.35+.75*L)-(t[h]-.56)*.9))}e[h]=Math.max(e[h],Kt(_*1.35*l,0,1))}for(let o=0;o<256*256;o++)e[o]=Kt(e[o]*.72+(t[o]-.56)*1.3+.22,0,1);let s=(o,a)=>{let l=(a+256)%256*256+(o+256)%256;return t[l]*1.7+e[l]*.55};for(let o=0,a=0;o<256;o++)for(let l=0;l<256;l++,a++)n.set([Kt((t[a]-.56)*1.7+.5,0,1)*255,e[a]*255,Kt(.5+(s(l-1,o)-s(l+1,o))*1.6,0,1)*255,Kt(.5+(s(l,o-1)-s(l,o+1))*1.6,0,1)*255],a*4);let r=new xn(n,256,256);return r.wrapS=r.wrapT=ni,r.minFilter=ln,r.magFilter=Oe,r.generateMipmaps=!0,r.needsUpdate=!0,r}function fu(i,t){let n=[[136,0],[1100,0]].map(([o])=>{let a=document.createElement("canvas");a.width=a.height=1024;let l=new Ni(a);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=ln,l.anisotropy=t.low?2:6,l.colorSpace=hn,{s:o,k:a,g:a.getContext("2d",{alpha:!1}),t:l,u:{value:new ft(1e9,0,1/o)}}}),s=i.lines.map(o=>{let a=[1e9,1e9,-1e9,-1e9];for(let[c,h]of o.p)a[0]=Math.min(a[0],c),a[1]=Math.min(a[1],h),a[2]=Math.max(a[2],c),a[3]=Math.max(a[3],h);let l=o.k<2?o.p.map(([c,h],d)=>{if(!d)return!1;let[f,m]=o.p[d-1];return i.proche((c+f)/2,(h+m)/2,3.2,(T,A)=>A>=0).k>=0}):null;return{...o,b:a,hide:l}}),r=(o,a,l)=>{let{g:c,s:h}=o,d=1024/h;h<500&&t.plans&&t.plans.zone(a-h/2,l-h/2,a+h/2,l+h/2),a=Math.round(a*d)/d,l=Math.round(l*d)/d;let f=a-h/2,m=l-h/2,T=S=>Math.max(S*d,1.1),A=(S,b,y,L=1)=>{c.strokeStyle=y,c.globalAlpha=L,c.lineWidth=T(b),c.beginPath();for(let P of s)!S.includes(P.k)||P.b[0]>f+h+9||P.b[2]<f-9||P.b[1]>m+h+9||P.b[3]<m-9||P.p.forEach(([D,p],g)=>g&&!(P.hide&&P.hide[g])?c.lineTo((D-f)*d,(p-m)*d):c.moveTo((D-f)*d,(p-m)*d));c.stroke()};c.globalCompositeOperation="source-over",c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round";let _=s.filter(S=>S.k>=2&&S.b[0]<f+h+9&&S.b[2]>f-9&&S.b[1]<m+h+9&&S.b[3]>m-9),u=(S,b,y,L)=>{c.strokeStyle=L,c.lineWidth=T(y),c.beginPath();for(let P of _)if(P.k===S){P.u=P.u||P.p.map(([D,p])=>i.ville(D,p)>.22?1:0);for(let D=1;D<P.p.length;D++)Math.max(P.u[D],P.u[D-1])===b&&(c.moveTo((P.p[D-1][0]-f)*d,(P.p[D-1][1]-m)*d),c.lineTo((P.p[D][0]-f)*d,(P.p[D][1]-m)*d))}c.stroke()};u(3,0,15.5,"#900"),u(2,0,7.6,"#900"),u(3,1,19,"#00f"),u(2,1,14.2,"#00f"),u(3,1,16.3,"#000"),u(2,1,11.5,"#000"),u(3,0,13.2,"#0f0"),u(2,0,6,"#0a0");for(let[S,b]of[[4.4,"#0f0"],[3.2,"#0a0"],[1.9,"#0f0"],[.8,"#0a0"]])u(2,0,S,b);c.strokeStyle="#00f",c.lineCap="butt";for(let[S,b,y,L,P]of i.allees)Math.max(S,y)<f||Math.min(S,y)>f+h||Math.max(b,L)<m||Math.min(b,L)>m+h||(c.lineWidth=T(P),c.beginPath(),c.moveTo((S-f)*d,(b-m)*d),c.lineTo((y-f)*d,(L-m)*d),c.stroke());c.lineCap="round",u(3,1,13.2,"#0f0"),u(2,1,8.4,"#0a0");for(let[S,b]of[[5.9,"#0c0"],[5.4,"#0f0"],[4.6,"#0c0"],[4.1,"#0a0"],[2.6,"#0c0"],[2.1,"#0f0"],[1.4,"#0c0"],[.9,"#0a0"]])u(2,1,S,b);c.globalCompositeOperation="lighten",A([0],2.6,"#f00",.35),A([0],1.5,"#f00",.7),A([0],.9,"#f00");for(let S of s)if(!(S.k!==1||S.b[0]>f+h+9||S.b[2]<f-9||S.b[1]>m+h+9||S.b[3]<m-9))for(let b=1;b<S.p.length;b++){if(S.hide[b])continue;let[y,L]=S.p[b-1],[P,D]=S.p[b];c.globalAlpha=1,c.strokeStyle=i.ville((y+P)/2,(L+D)/2)>.3?"#00f":"#f00",c.lineWidth=T(1.7),c.beginPath(),c.moveTo((y-f)*d,(L-m)*d),c.lineTo((P-f)*d,(D-m)*d),c.stroke()}for(let[S,b]of[[2.1,.3],[1.25,.7],[.75,1]]){c.globalAlpha=b;for(let[y,L]of[["#f00",0],["#00f",1]]){c.strokeStyle=y,c.lineWidth=T(L?1.8:S),c.beginPath();let P=!1;for(let D=0;D<=i.N;D++){let p=D%i.N,g=i.px[p],x=i.pz[p],v=g>f-6&&g<f+h+6&&x>m-6&&x<m+h+6&&i.sol[p]<2&&(i.sol[p]===1&&i.ville(g,x)>.3?1:0)===L;v&&(P?c.lineTo((g-f)*d,(x-m)*d):c.moveTo((g-f)*d,(x-m)*d)),P=v}c.stroke()}}d>3&&(c.globalAlpha=.95,c.setLineDash([3*d,9*d]),A([3],.16,"#fff",.95),c.setLineDash([])),c.globalAlpha=1,o.t.needsUpdate=!0,o.u.value.set(a,l,1/h),o.x=a,o.z=l};return{L:n,maj(o,a,l,c){n.forEach((h,d)=>{let f=d?0:26,m=o+l*f,T=a+c*f;(h.x===void 0||Math.hypot(m-h.x,T-h.z)>h.s*(d?.16:.13))&&r(h,m,T)})}}}var Y0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,Z0=`#include <common>
#include <shadowmap_pars_vertex>`;function du(i,t){return new me({lights:!0,side:En,uniforms:{...yn.clone(Wt.lights),...qt,Q:{value:t.Q},Ph:{value:null},Dt:{value:null},Lc:{value:t.sols.c},Ln:{value:t.sols.n},C0:{value:t.E.L[0].t},C1:{value:t.E.L[1].t},k0:t.E.L[0].u,k1:t.E.L[1].u,uB:{value:new _e(i.WX,i.WZ,t.merc,0)},uMoy:{value:t.sols.moy}},vertexShader:`${Z0}
attribute float urb;varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform vec4 uB;
void main(){vec3 transformed=position,objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(transformed,1.);vW=worldPosition.xyz;vL=position.xz;vN=normal;vU=urb;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
#include <shadowmap_vertex>
}`,fragmentShader:`precision highp sampler2DArray;
${Y0}
${Pe}
varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform sampler2D Q,Ph,Dt,C0,C1;uniform sampler2DArray Lc,Ln;uniform vec3 k0,k1;uniform vec4 uB;uniform vec3 uMoy[6];
/* textures : 0 terre, 1 herbe s\xE8che, puis roche, neige, bitume, b\xE9ton */
#define ROC 2
#define NEI 3
#define BIT 4
#define BET 5
#define G(p,z) texture2D(Q,(p)/z)
float ins(vec3 k){vec2 e=abs(vW.xz-k.xy)*k.z*2.;return 1.-smoothstep(.86,.98,max(e.x,e.y));}
vec4 C;vec3 Nn;
/* d\xE9tail d'une texture, ramen\xE9 \xE0 1 : surtout la clart\xE9, un peu la couleur */
vec3 N(vec3 c,vec3 m){return mix(vec3(dot(c,vec3(.3,.6,.1))/dot(m,vec3(.3,.6,.1))),c/m,.4);}
/* une couche : couleur ramen\xE9e \xE0 sa moyenne puis teint\xE9e ; deux \xE9chelles pour casser la r\xE9p\xE9tition */
void couche(int i,float per,vec2 dx,vec2 dy,float far,out vec4 c,out vec3 n){vec2 p=vL/per;c=textureGrad(Lc,vec3(p,i),dx/per,dy/per);n=textureGrad(Ln,vec3(p,i),dx/per,dy/per).xyz*2.-1.;if(far>.01){vec4 b=textureGrad(Lc,vec3(p.yx*.27+.37,i),dx*.27/per,dy*.27/per);c=mix(c,vec4(b.rgb,c.a),far);}}
void main(){if(abs(vW.x)>uB.x*.5||abs(vW.z)>uB.y*.5)discard;vec2 m=vW.xz,dx=dFdx(vL),dy=dFdy(vL);vec3 rel=vW-cameraPosition;float r=length(rel);vec3 n=normalize(vN);float st=length(n.xz)/max(n.y,.05);
vec2 mr=vec2(.8*m.x-.6*m.y,.6*m.x+.8*m.y);vec4 a=G(mr,67.),b=G(m.yx+90.,311.),e=G(m+13.,21.);
vec2 uv=m/uB.xy+.5;uv.y+=uB.z*uv.y*(1.-uv.y);
vec2 wp=(vec2(G(m,83.).r+b.r*.8-.9,b.g+a.r*.8-.75))*24./uB.xy;vec3 ph=texture2D(Ph,uv+wp).rgb;float dt=texture2D(Dt,uv).r,t=e.g*.5+a.g*.5;
float L=dot(ph,vec3(.3333));vec3 g8=pow(ph,vec3(.4545));float ex=(2.*g8.g-g8.r-g8.b)/(g8.r+g8.g+g8.b+.01),Lg=dot(g8,vec3(.3333));
float ur=smoothstep(.12,.5,vU),gr=smoothstep(.06,.15,ex+(t-.42)*.15+(b.r-.5)*.07),rk=smoothstep(.72,1.08,st+(a.r-.5)*.7)*(1.-gr*.75)*(1.-ur),sn=smoothstep(.15,.42,Lg-(t-.4)*.30+(b.r-.5)*.14+.12*(1.-smoothstep(.08,.34,st))+ur*.5);
/* emprises, bords rong\xE9s par le bruit */
vec3 M=vec3(0.);if(r<700.){float i0=ins(k0),i1=ins(k1);if(i1>0.&&i0<1.)M=texture2D(C1,(m-k1.xy)*k1.z+.5).rgb*i1;if(i0>0.)M=mix(M,texture2D(C0,(m-k0.xy)*k0.z+.5).rgb,i0);}
vec2 m3=vec2(.29*m.x+.957*m.y,.957*m.x-.29*m.y);float nf=G(mr,2.9).r*.42+G(m3,.97).r*.33+G(mr.yx,.37).r*.25,tr=smoothstep(.26,.74,M.r+(nf-.5)*.85+(G(m3,9.).r-.5)*.4*step(.02,M.r)),bi=smoothstep(.45,.55,M.g),nu_=smoothstep(.70,.96,M.g+(nf-.5)*.46-.34*smoothstep(.40,.66,G(m3,43.).r*.7+G(mr,11.).r*.3)),be=smoothstep(.45,.55,M.b)*(1.-bi),mk=min(min(M.r,M.g),M.b);
/* teinte de fond : la photo, plus contrast\xE9e */
vec3 base;
{vec3 br=mix(ph*1.2,vec3(.235,.187,.130),.62)*mix(.62,1.2,t);base=mix(br,vec3(.80,.86,.95)*(.95+.09*b.r),sn);}
base=mix(base,vec3(.30,.23,.17)*(.5+L*3.),rk*.6);
/* versants : buissons bas et touffes, vus de loin */
float sb=smoothstep(.55,.80,G(m3,31.).g)*.6+smoothstep(.60,.85,G(mr,13.).g)*.55;sb*=(1.-ur)*(1.-rk)*(1.-smoothstep(500.,2600.,r));base=mix(base,vec3(.16,.13,.10),clamp(sb,0.,1.)*.35*smoothstep(12.,60.,r));base*=mix(1.,.60+.42*G(m3,7.3).r+.52*G(mr,3.7).g,(1.-smoothstep(250.,1300.,r))*.35);
float h=dt*2.;float mou=0.;vec3 far=base*mix(1.,h,.62);vec3 K=far;Nn=n;float ao=1.,fine=1.-smoothstep(34.,150.,r);
if(fine>0.){float f2=smoothstep(3.,16.,r)*.62;int l=sn>.5?NEI:1;float per=l==NEI?4.:2.;vec4 c;vec3 q;couche(l,per,dx,dy,f2,c,q);vec3 k=N(c.rgb,uMoy[l])*base;float hz=c.a;
if(rk>.05){vec4 c2;vec3 q2;couche(ROC,4.,dx,dy,f2,c2,q2);float w=smoothstep(-.12,.12,rk-.5+(c2.a-hz)*.35);k=mix(k,N(c2.rgb,uMoy[ROC])*mix(base,vec3(.25,.19,.14),.5),w);q=mix(q,q2,w);}
float hum=0.;float s1=max(max(tr,bi),be);if(s1>.02){int lt=bi>.5?BIT:be>.5?BET:0;vec4 c2;vec3 q2;couche(lt,lt==BET?3.:2.,dx,dy,f2*.8,c2,q2);vec3 k2=c2.rgb;if(lt==0){k2=mix(k2,k2/uMoy[0]*mix(uMoy[0],ph*1.25,.45),.7);k2*=mix(1.,.80,smoothstep(.75,1.,M.r));
{vec4 c3;vec3 q3;couche(NEI,2.,dx,dy,f2,c3,q3);float tas=smoothstep(.25,.75,nf+M.r*.25-.12);k2=mix(c3.rgb*vec3(.84,.88,.93),k2*.6,tas*.30);q2=mix(q3*vec3(1.2,1.2,1.),q2,tas*.25);}}
else if(bi>.5){/* neige tass\xE9e et grise, bitume mouill\xE9 dans les traces */vec4 c3;vec3 q3;couche(NEI,2.7,dx,dy,f2,c3,q3);vec3 ta=vec3(.60,.64,.70)*(.84+.24*nf)*(.80+.36*G(m3,7.3).r);float mo=nu_*(1.-smoothstep(.60,.78,nf+a.r*.25-.10)*.55);k2=mix(ta,k2*.50,mo);q2=mix(q3*vec3(.30,.30,1.),q2*vec3(.6,.6,1.),mo);hum=mo;}
else{/* b\xE9ton d\xE9neig\xE9, neige rest\xE9e par plaques et sur les bords */float re=smoothstep(.50,.72,nf*.8+a.r*.35+(1.-smoothstep(.55,.95,M.b))*.5-.10);k2=mix(k2*.82,vec3(.76,.81,.90)*(.9+.2*nf),re);q2*=1.-.5*re;}if(mk>.5&&bi>.5)k2=mix(k2,vec3(.62),.8);float w=lt==0?smoothstep(-.20,.20,s1-.5+(c2.a-hz)*.45):smoothstep(-.10,.10,s1-.5);k=mix(k,k2,w);q=mix(q,q2,w);}
q.xy*=fine;Nn=normalize(vec3(n.x+q.x*.9*n.y,n.y,n.z+q.y*.9*n.y));ao=mix(1.,.72+.4*c.a,fine);mou=hum*fine;K=mix(far,k*mix(1.,h,.35),fine);}
else{float s1=max(tr,max(bi,be));vec3 k2=bi>.5?mix(vec3(.60,.64,.71),uMoy[BIT]*.6,smoothstep(.62,.95,M.g)*.75):be>.5?mix(uMoy[BET],vec3(.72,.77,.85),.5):mix(uMoy[0],vec3(.66,.70,.77),.6);K=mix(K,k2,s1*.9);Nn=normalize(vec3(n.x+(a.b-.5)*.5+(e.b-.5)*.35,n.y,n.z+(a.a-.5)*.5+(e.a-.5)*.35));}
float sh=getShadowMask()*om(vW);float gz=pow(1.-max(dot(-rel/r,Nn),0.),4.);vec3 vu=rel/r,ni=nui(vW,Nn,0.);ni+=uNuit*vU*smoothstep(600.,1500.,r)*vec3(1.,.58,.27)*.12*(.35+1.6*smoothstep(.40,.75,G(m,41.).r));/* halo des rues, au-del\xE0 de la carte des lumi\xE8res */vec3 c=K*(lum(Nn,sh,ao)+ni);
/* la neige : lueur rasante, paillettes qui s'allument une \xE0 une */
float nge=sn*(1.-max(bi,be)*.8);c+=uSunC*sh*pow(max(dot(reflect(vu,Nn),uSun),0.),30.)*.10*nge;if(r<24.&&nge>.1){vec2 u=vL*38.,i=floor(u);float g=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453);if(g>.93){vec3 mi=normalize(vec3(fract(g*917.)-.5,.75+fract(g*331.)*.6,fract(g*571.)-.5));float pt=smoothstep(.46,.1,length(fract(u)-.5))*(1.-smoothstep(9.,24.,r))*nge;c+=pt*(uSunC*sh*2.4*pow(max(dot(mi,normalize(uSun-vu)),0.),60.)+ni*2.2*pow(max(dot(mi,normalize(vec3(0.,1.,0.)-vu)),0.),24.)+vec3(1.,.95,.88)*uLampe.w*.16*pow(max(dot(mi,-vu),0.),24.)*smoothstep(.8,.98,dot(vu,uLampe.xyz)));}}
/* bitume mouill\xE9 : reflets du ciel et des lumi\xE8res */
if(mou>.01){float fr=.03+.5*pow(1.-max(-vu.y,0.),4.);c+=mou*fr*(mix(uHor,uZen,.35)*.8+ni*1.6);}
gl_FragColor=vec4(tone(air(c,rel)),1.);}`})}function pu(i,t,e,n){let s=n.low?20:32,r=24,o=8,a=new dn,l=new Map,c=[];e.add(a);{let u=s+3,S=(b,y)=>(y+1)*u+b+1;for(let b=-1;b<=s;b++)for(let y=-1;y<=s;y++)c.push(S(y,b),S(y,b+1),S(y+1,b),S(y+1,b),S(y,b+1),S(y+1,b+1))}let h=new jt(new Uint16Array(c),1),d=-Math.ceil(i.WX/2/3072)*3072,f=-Math.ceil(i.WZ/2/3072)*3072,m=(u,S,b)=>{let y=b/s,L=s+3,P=b<=96,D=new Float32Array(L*L*3),p=new Float32Array(L*L*3),g=new Float32Array(L*L),x=new Float32Array((L+2)*(L+2)),v=1e9,E=-1e9;for(let I=-2;I<=s+2;I++)for(let k=-2;k<=s+2;k++){let G=x[(I+2)*(L+2)+k+2]=b>400?i.vite(u+k*y,S+I*y):i.h(u+k*y,S+I*y,P);v=Math.min(v,G),E=Math.max(E,G)}let z=(I,k)=>x[(k+2)*(L+2)+I+2];for(let I=-1,k=0;I<=s+1;I++)for(let G=-1;G<=s+1;G++,k++){let H=Kt(G,0,s),Z=Kt(I,0,s),K=G<0||I<0||G>s||I>s,F=z(H,Z)-v-(K?y*.9+.3:0),q=z(H-1,Z)-z(H+1,Z),Q=z(H,Z-1)-z(H,Z+1),nt=Math.hypot(q,2*y,Q);D.set([H*y,F,Z*y],k*3),p.set([q/nt,2*y/nt,Q/nt],k*3),g[k]=b>800?0:i.ville(u+H*y,S+Z*y)}let w=new fe;w.setAttribute("position",new jt(D,3)),w.setAttribute("normal",new jt(p,3)),w.setAttribute("urb",new jt(g,1)),w.setIndex(h),w.boundingSphere=new tn(new ft(b/2,(E-v)/2,b/2),Math.hypot(b/2,(E-v)/2,b/2)+2);let N=new pe(w,t);return N.position.set(u,v,S),N.receiveShadow=!0,N.castShadow=!1,N.updateMatrixWorld(),N.matrixAutoUpdate=!1,N.visible=!1,a.add(N),{m:N,s:b,y:(v+E)/2,used:0}},T=0,A=0,_=(u,S,b,y,L)=>{let P=b+","+u+","+S,D=l.get(P);if(!D){if(!y&&performance.now()-L>n.budget)return A++,null;l.set(P,D=m(u,S,b))}return D.used=T,D};return{G:a,get todo(){return A},maj(u,S){T++,A=0;let b=performance.now(),y=[],L=n.low?1.5:1.9,P=(D,p,g)=>{if(D>i.WX/2||p>i.WZ/2||D+g<-i.WX/2||p+g<-i.WZ/2)return!0;let x=Math.max(D-u.x,0,u.x-D-g),v=Math.max(p-u.z,0,u.z-p-g),E=Math.hypot(x,v);if(g>r&&E<g*L){let w=g/2,N=[[D,p],[D+w,p],[D,p+w],[D+w,p+w]],I=y.length,k=!0;for(let[H,Z]of N.sort((K,F)=>Math.hypot(K[0]+w/2-u.x,K[1]+w/2-u.z)-Math.hypot(F[0]+w/2-u.x,F[1]+w/2-u.z)))k=P(H,Z,w)&&k;if(k)return!0;y.length=I;let G=_(D,p,g,!0,b);return y.push(G),!0}let z=_(D,p,g,S,b);return z?(y.push(z),!0):!1};for(let D=d;D<i.WX/2;D+=3072)for(let p=f;p<i.WZ/2;p+=3072)P(D,p,3072);for(let D of l.values())D.m.visible=!1;for(let D of y)D.m.visible=!0;if(l.size>900)for(let[D,p]of[...l].sort((g,x)=>g[1].used-x[1].used).slice(0,250))p.used<T-5&&(a.remove(p.m),p.m.geometry.dispose(),l.delete(D));return y.length}}}function mu(i,t,e){let{xs:n,zs:s,us:r,vs:o,HF:a,keep:l}=i.far,c=n.length,h=c*s.length,d=new Float32Array(h*3),f=new Float32Array(h*2),m=[];for(let u=0,S=0;u<s.length;u++)for(let b=0;b<c;b++,S++)d.set([n[b],a[S],s[u]],S*3),f.set([r[b],o[u]],S*2);for(let u=0;u<s.length-1;u++)for(let S=0;S<c-1;S++)if(l(S,u)){let b=u*c+S;m.push(b,b+c,b+1,b+1,b+c,b+c+1)}let T=new fe;T.setAttribute("position",new jt(d,3)),T.setAttribute("uv",new jt(f,2)),T.setIndex(m),T.computeVertexNormals();let A=new me({side:En,uniforms:{...qt,map:{value:null}},vertexShader:"varying vec2 v;varying vec3 w,n;void main(){v=uv;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w,n;uniform sampler2D map;${Pe}void main(){vec3 r=w-cameraPosition,k=texture2D(map,v,smoothstep(4000.,12000.,length(r))*1.4).rgb;gl_FragColor=vec4(tone(air(k*(lum(normalize(n),1.,1.)*.95+uNuit*vec3(1.,.60,.30)*.20*smoothstep(260.,60.,w.y)*smoothstep(15000.,3000.,abs(w.x+1200.))),r)),1.);}`}),_=new pe(T,A);return _.frustumCulled=!1,t.add(_),A}function Rc(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let t;try{t=new i}catch{return null}let e=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=0,e.connect(n),n.connect(t.destination);let s=t.sampleRate,r=Math.random,o=(v,E,z=1)=>{let w=t.createBuffer(z,s*v|0,s);for(let N=0;N<z;N++)E(w.getChannelData(N),N);return w},a=o(3,v=>{for(let E=0;E<v.length;E++)v[E]=r()*2-1}),l=o(7,v=>{let E=0,z=0,w=0;for(let k=0;k<v.length;k++){let G=r()*2-1;E=.997*E+G*.03,z=.97*z+G*.1,w=.8*w+G*.2,v[k]=(E*2.4+z*.7+w*.25)*.6}let N=s*.4|0,I=v.length;for(let k=0;k<N;k++){let G=k/N;v[I-N+k]=v[I-N+k]*(1-G)+v[k]*G}},2),c=t.createConvolver();c.buffer=o(1.8,v=>{for(let E=0;E<v.length;E++){let z=E/v.length;v[E]=(r()*2-1)*Math.pow(1-z,3.5)*(E<s*.03?0:1)}},2);let h=t.createGain();h.gain.value=.22,c.connect(h),h.connect(e);let d=(v,E,z,w)=>{let N=t.createBufferSource(),I=t.createBiquadFilter(),k=t.createGain();N.buffer=v,N.loop=!0,N.loopEnd=v.duration-(v===l?.4:0),I.type=E,I.frequency.value=z,I.Q.value=w,k.gain.value=0;let G=t.createBiquadFilter();return G.type="highpass",G.frequency.value=95,N.connect(I),I.connect(G),G.connect(k),k.connect(e),N.start(0,r()*2),{f:I.frequency,g:k.gain,s:N}},f=d(l,"lowpass",420,.4),m=d(a,"bandpass",3800,.5),T=d(a,"bandpass",1500,.45),A=d(l,"bandpass",420,.6),_=d(l,"lowpass",150,.3),u=(v,E,z,w,N,I="sine",k=0)=>{let G=t.createOscillator(),H=t.createGain();G.type=I,G.frequency.setValueAtTime(E,v),G.frequency.exponentialRampToValueAtTime(Math.max(20,z),v+w),H.gain.setValueAtTime(0,v),H.gain.linearRampToValueAtTime(N,v+.004),H.gain.exponentialRampToValueAtTime(1e-4,v+w),G.connect(H);let Z=H;if(k&&t.createStereoPanner){let K=t.createStereoPanner();K.pan.value=k,H.connect(K),Z=K}return Z.connect(e),G.start(v),G.stop(v+w+.02),Z},S=(v,E,z,w,N,I,k=0,G="bandpass")=>{let H=t.createBufferSource(),Z=t.createBiquadFilter(),K=t.createGain();H.buffer=a,Z.type=G,Z.frequency.value=E,Z.Q.value=z,K.gain.setValueAtTime(0,v),K.gain.linearRampToValueAtTime(I,v+w),K.gain.exponentialRampToValueAtTime(1e-4,v+w+N),H.connect(Z),Z.connect(K);let F=K;if(t.createStereoPanner){let q=t.createStereoPanner();q.pan.value=k,K.connect(q),F=q}F.connect(e),H.start(v,r()*2.5),H.stop(v+w+N+.02)},b=(v,E,z)=>{let w=t.currentTime+.005,N=E*.16;if(z*=.8+r()*.35,v==="neige"){u(w,95,48,.09,.16*z);for(let I=0;I<7;I++)S(w+I*.013+r()*.01,1500+r()*1900,2.2,.004,.03+r()*.03,.15*z*(1-I*.09),N)}else if(v==="dur")u(w,150,62,.07,.24*z),S(w,2300+r()*500,.8,.002,.035,.1*z,N),S(w+.055,3400,.9,.006,.04,.035*z,N);else{u(w,118,50,.085,.25*z),S(w,950+r()*500,.7,.003,.07,.16*z,N);for(let I=0;I<5;I++)S(w+.012+r()*.1,2600+r()*3800,3,.001,.012+r()*.02,.1*z*r(),N)}},y=(v,E)=>{let z=t.currentTime+.01;S(z,E?1750:1050,.9,.1,E?.2:.3,.055*v),S(z,E?3600:2300,.8,.1,E?.16:.24,.02*v)},L=()=>{let v=t.currentTime+.05,E=r()*1.6-.8,z=.016+r()*.045,w=r()*3|0,N=[];if(w===0){let I=3300+r()*900;for(let k=0;k<2+(r()*3|0);k++)N.push(u(v+k*.28,I*(k?.82:1),I*(k?.8:.97),.22,z,"sine",E))}else if(w===1){let I=2600+r()*1200,k=7+(r()*9|0);for(let G=0;G<k;G++)N.push(u(v+G*.075,I*(1.25+.1*(G%2)),I,.055,z*.8,"triangle",E))}else for(let I=0;I<4+(r()*5|0);I++){let k=2100+r()*2300;N.push(u(v+I*(.13+r()*.03),k,k*(.7+r()*.7),.11,z,"sine",E))}for(let I of N)I.connect(c)},P=()=>{let v=t.currentTime+.05,E=r()*1.2-.6;u(v,2900,1750,.95,.02,"sawtooth",E).connect(c)},D=()=>{let v=t.currentTime+.05,E=r()*1.6-.8,z=.02+r()*.02,w=330+r()*50;for(let[N,I]of[[0,.22],[.42,.1],[.6,.1],[1.05,.3],[1.6,.34]])u(v+N,w,w*.94,I,z,"sine",E).connect(c)},p=!1,g=3,x=(v,E,z=.6)=>v.setTargetAtTime(E,t.currentTime,z);return{c:t,sortie:n,get on(){return p},actif(v){p=v,v&&t.resume(),x(e.gain,v?.9:0,.25),v||setTimeout(()=>{!p&&t.state==="running"&&t.suspend()},900)},pas(...v){p&&t.state==="running"&&b(...v)},respire(...v){p&&t.state==="running"&&y(...v)},bete(v,E,z){if(!p||t.state!=="running")return;let w=t.currentTime+.005;v==="pas"?(u(w,88,44,.1,.2*z,"sine",E),S(w,1300+r()*700,1.4,.004,.07,.09*z,E)):(S(w,1500,.8,.012,.2,.3*z,E),S(w+.02,3200,.9,.01,.12,.1*z,E),S(w+.62,1350,.8,.012,.17,.2*z,E))},fermer(){p=!1;try{t.close()}catch{}},maj(v,E){if(!p||t.state!=="running")return;let z=.5+.5*Math.sin(v.t*.37)*Math.sin(v.t*.13+1)+.12*Math.sin(v.t*1.3),w=Kt(.25+.6*v.vent*z+v.v/30,0,1);x(f.g,.01+.085*w*w*1.2),x(f.f,300+900*w);let N=v.neige||0;x(m.g,.001+.0035*N);let I=Kt(1-v.eau/60,0,1)**2;x(T.g,.03*I),x(A.g,.12*I),x(_.g,(.01+.11*v.ville)*(1-.6*N)),(g-=E)<0&&(g=(v.nuit?22:9)*(.4+r()*1.6)/(.35+v.arbres)*(1+3*N),v.nuit?D():r()<.08&&v.ville<.2?P():L())}}}var gu=Math.PI/180,Cc=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),qn=(i,t=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),xu=()=>new Promise(i=>setTimeout(i)),$0={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',son:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/>',muet:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>',plein:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',lune:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',soleil:'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M18.700 5.300l-1.500 1.500M6.800 17.200l-1.500 1.500"/>',regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},wi=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$0[i]}</svg>`,fr=4,Pc=80,vu=i=>Math.log(i/fr)/Math.log(Pc/fr),J0=i=>fr*Math.pow(Pc/fr,i),j0=i=>i<7?"Marche":i<11.5?"Footing":i<17?"Course":i<32?"\xC0 v\xE9lo":"Survol",ur=null,li=(i,t)=>new Promise((e,n)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=()=>n(new Error("image "+i.slice(0,60))),s.src=i});async function K0(i,t,e){let n=[0,1,3,4,5,6],s=n.length,r=new Uint8Array(e*e*4*s),o=new Uint8Array(e*e*4*s),a=document.createElement("canvas");a.width=a.height=e;let l=a.getContext("2d",{willReadFrequently:!0}),c=f=>(l.drawImage(f,0,0,e,e),l.getImageData(0,0,e,e).data),h=[2.2,1.7,5,1.3,1.3,2.2];await Promise.all(n.map(async(f,m)=>{let[T,A]=await Promise.all([li(`${i}sol${f}.webp`,!0),li(`${i}sol${f}h.webp`,!0)]),_=c(T),u=m*e*e*4;r.set(_,u);let S=c(A),b=h[m]*e/1024/255*2.2;for(let y=0,L=0;y<e;y++){let P=(y+e-1)%e*e,D=(y+1)%e*e,p=y*e;for(let g=0;g<e;g++,L++){let x=(g+e-1)%e,v=(g+1)%e;r[u+L*4+3]=S[L*4];let E=(S[(p+x)*4]-S[(p+v)*4])*2+S[(P+x)*4]-S[(P+v)*4]+S[(D+x)*4]-S[(D+v)*4],z=(S[(P+g)*4]-S[(D+g)*4])*2+S[(P+x)*4]-S[(D+x)*4]+S[(P+v)*4]-S[(D+v)*4],w=E*b,N=z*b,I=1/Math.sqrt(1+w*w+N*N);o[u+L*4]=w*I*127+128,o[u+L*4+1]=N*I*127+128,o[u+L*4+2]=I*127+128,o[u+L*4+3]=255}}await xu()}));let d=(f,m)=>{let T=new Li(f,e,e,s);return T.format=nn,T.type=Tn,T.colorSpace=m,T.wrapS=T.wrapT=ni,T.minFilter=ln,T.magFilter=Oe,T.generateMipmaps=!0,T.anisotropy=e>512?8:4,T.needsUpdate=!0,T};return{c:d(r,Ze),n:d(o,hn),moy:n.map(f=>t[f]).map(f=>new ft(...f))}}function Q0(i){let n=new Float32Array(442368),s=new Uint8Array(768*576),r=i.WX/767,o=i.WZ/575;for(let c=0,h=0;c<576;c++)for(let d=0;d<768;d++,h++)n[h]=i.vite(d*r-i.WX/2,c*o-i.WZ/2);let a=new xn(s,768,576,Vn);a.minFilter=a.magFilter=Oe;let l=n.reduce((c,h)=>Math.max(c,h),0);return{t:a,at(c,h){let d=Kt((c/i.WX+.5)*768|0,0,767),f=Kt((h/i.WZ+.5)*576|0,0,575);return s[f*768+d]/255},maj(){let c=qt.uSun.value,h=Math.hypot(c.x,c.z),d=c.y/h,f=c.x/h,m=c.z/h;for(let T=0,A=0;T<576;T++)for(let _=0;_<768;_++,A++){let u=1,S=n[A]+2;for(let b=40;b<9e3;b*=1.09){let y=S+b*d;if(y>l)break;let L=_+f*b/r+.5|0,P=T+m*b/o+.5|0;if(L<0||P<0||L>=768||P>=576)break;let D=(y-n[P*768+L])/(b*.022+5)+.5;if(D<u&&(u=D,u<=0))break}s[A]=Kt(u,0,1)*255}a.needsUpdate=!0}}}function tg(i){let t=new Di({colorWrite:!1,depthWrite:!1}),e=new dn,n=(a,l)=>{let c=new xs(a,l,3,8);return c.translate(0,-l/2,0),c},s=(a,l,c,h,d)=>{let f=new pe(l,t);return f.castShadow=!0,f.frustumCulled=!1,f.position.set(c,h,d),a.add(f),f};i.add(e);let r=s(e,new xs(.135,.4,4,10),0,1.16,0);r.scale.set(1.12,1,.72),s(e,new $s(.05,.055,.14,8),0,1.52,0),s(e,new oi(.115,12,10),0,1.66,-.03),s(e,new ri(.2,.03,.15),0,1.7,-.13);let o=[1,-1].map(a=>{let l=s(e,n(.075,.36),.1*a,.9,0),c=s(l,n(.055,.36),0,-.42,0);s(c,new ri(.09,.07,.27),0,-.41,-.06);let h=s(e,n(.048,.22),.235*a,1.4,0),d=s(h,n(.04,.2),0,-.27,0);return d.rotation.x=1.5,{c:l,k:c,b:h,a:d,s:a}});return{G:e,maj(a,l){for(let c of o){let h=Math.sin(a+(c.s>0?0:Math.PI)),d=Math.cos(a+(c.s>0?0:Math.PI));c.c.rotation.x=(.18+h*.62)*l,c.k.rotation.x=-(.35+.75*Math.max(0,d))*l,c.b.rotation.x=-h*.65*l}r.rotation.x=-.09*l}}}function eg(i){let t=(e,n,s)=>`<div class="vseg" role="group" aria-label="${e}">${n.map(([r,o])=>`<button data-${s}="${r}">${o}</button>`).join("")}</div>`;return`<canvas class="vc" tabindex="-1" aria-label="Vue \xE0 la premi\xE8re personne"></canvas><div class="vlab" aria-hidden="true"></div><div class="vfade"></div>
<div class="vtop"><div class="vnom"><b>${Cc(i.nom)}</b><span class="vsur"></span></div><div class="vbts"><button data-a="nuit" aria-label="Nuit" aria-pressed="false">${wi("lune")}</button><button data-a="regl" aria-label="R\xE9glages" aria-expanded="false">${wi("regl")}</button><button data-a="son" aria-label="Son">${wi("son")}</button><button data-a="plein" aria-label="Plein \xE9cran">${wi("plein")}</button><button data-a="x" aria-label="Quitter">${wi("x")}</button></div></div>
<div class="vregl" hidden><p>Heure</p>${t("Heure",[["matin","Matin"],["jour","Jour"],["soir","Coucher"],["nuit","Nuit"]],"he")}<p>M\xE9t\xE9o</p>${t("M\xE9t\xE9o",[["auto","Variable"],["clair","Beau"],["neige","Neige"],["mer","Nuages"]],"me")}<p>Mouvement de la course</p>${t("Mouvement de la course",[["1","Oui"],["0","Non"]],"mo")}</div>
<div class="vbas"><div class="vhud"><div><b class="vkm"></b><span>sur ${qn(i.km,1)} km</span></div><div><b class="valt"></b><span>altitude</span></div><div><b class="vpen"></b><span>pente</span></div><div><b class="vdp"></b><span>de mont\xE9e</span></div></div>
<div class="vprof" role="slider" tabindex="0" aria-label="Position sur la boucle" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 1000 100"><defs><linearGradient id="vgr"><stop offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#fff" stop-opacity=".34"/></linearGradient></defs><path fill="url(#vgr)"/></svg><i></i></div>
<div class="vcmd"><button class="vplay" data-a="play"></button><label class="vvit"><span class="vvt"><b class="vv"></b><i class="vva"></i></span><input type="range" min="0" max="1000" aria-label="Vitesse"></label></div></div>
<div class="vaide" role="status"></div><div class="vcharge" role="status"><b>${Cc(i.nom)}</b><span class="vmsg">Pr\xE9paration du paysage\u2026</span><div class="vjauge"><i></i></div><button data-a="x" class="vann">Annuler</button></div>
<div class="vfin" hidden><b>Boucle termin\xE9e</b><span class="vres"></span><span class="vren"></span><div><button data-a="re">Revivre</button><button data-a="x" class="g">Quitter</button></div></div>`}async function ng(i){ur&&ur.fermer();let t=window.VIVRE_D,e=document.createElement("div"),n=b=>e.querySelector(b),s=matchMedia("(pointer:coarse)").matches||i.petit,r=i.niveau==="low"||(navigator.deviceMemory||4)<=2,o=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!document.getElementById("vcss")){let b=document.createElement("style");b.id="vcss",b.textContent=Ch,document.head.append(b)}e.id="vivre",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Vivre l\u2019exp\xE9rience : "+i.nom),e.innerHTML=eg(i),document.body.append(e);let a=document.activeElement,l=[...document.body.children].filter(b=>b!==e&&!b.inert&&!/SCRIPT|STYLE/.test(b.tagName));l.forEach(b=>b.inert=!0),n(".vann").focus();let c={heure:"jour",meteo:"auto",v:12,son:!0,bouge:!o,...i.prefs};delete c.saison,["matin","jour","soir","nuit"].includes(c.heure)||(c.heure="jour"),["auto","clair","neige","mer"].includes(c.meteo)||(c.meteo="auto");let h=!1,d=0,f={},m=()=>{if(h)throw new Error("ferm\xE9")},T=c.son?Rc():null;T&&T.actif(!0);let A=ur={box:e,R:f,fermer(){if(!h){h=!0,cancelAnimationFrame(d),ur=null,A.a&&A.a.fermer();for(let[b,y,L,P]of _)b.removeEventListener(y,L,P);document.fullscreenElement&&A.plein&&document.exitFullscreen().catch(()=>{}),A.veille&&A.veille.release().catch(()=>{}),f.r&&(f.scene.traverse(b=>{if(b.geometry&&b.geometry.dispose(),b.material){for(let y of Object.values(b.material.uniforms||{}))y.value&&y.value.isTexture&&y.value.dispose();b.material.dispose()}}),f.im&&f.im.fermer(),f.r.dispose(),f.r.forceContextLoss()),e.remove(),l.forEach(b=>b.inert=!1),a&&a.focus&&a.focus({preventScroll:!0}),delete c.avant,i.fin&&i.fin({...c})}}},_=[],u=(b,y,L,P)=>{b.addEventListener(y,L,P),_.push([b,y,L,P])};A.a=T,u(e,"click",b=>{b.target.closest('[data-a="x"]')&&A.fermer()}),u(document,"keydown",b=>{b.key==="Escape"&&!document.fullscreenElement&&(b.preventDefault(),b.stopPropagation(),A.fermer())},!0);try{await S()}catch(b){if(h)return;throw console.error(b),A.fermer(),b}async function S(){let b=0,y=async(tt,dt)=>{m(),(f.temps=f.temps||[]).push([tt||"\xB7",Math.round(performance.now())]),tt&&(n(".vmsg").textContent=tt),b=dt,n(".vjauge i").style.width=dt*100+"%",await xu(),await new Promise(_t=>requestAnimationFrame(_t)),m()};await y("Pr\xE9paration du paysage\u2026",.04);let L=n(".vc"),P=f.r=new ia({canvas:L,antialias:!1,powerPreference:"high-performance",stencil:!1});P.setClearColor(10467016),P.shadowMap.enabled=!0,P.shadowMap.type=ao,P.info.autoReset=!1,P.outputColorSpace=ii;let D=f.im=r?null:Xh(P,s);Uh(!!D);let p=f.scene=new Ui,g=f.cam=new an(66,1,.22,9e4),x=i.r3.far,v=tt=>tt.reduce((dt,_t)=>dt+_t,1),E=f.W=await Ph({bounds:i.bounds,relief:t.relief,vec:i.vec,bati:t.batiments,trail:i.trail,ruisseaux:t.ruisseaux}),z=E.z0;await y("Le relief\u2026",.16);{let[tt,dt]=x.n,_t=v(tt),Bt=v(dt),Dt=_t*Bt,Yt=await As(Si(x.h)),le=new Float32Array(Dt),be=(ve,Le,se)=>Array.from({length:se+1},(Me,he)=>ve+(Le-ve)*he/se),ye=(ve,Le)=>Le.flatMap((se,Me)=>be(ve[Me],ve[Me+1],se).slice(Me?1:0)),Se=ye([E.X(x.box[0]),-E.WX/2,E.WX/2,E.X(x.box[2])],tt),ie=ye([E.Z(x.box[3]),-E.WZ/2,E.WZ/2,E.Z(x.box[1])],dt),Ae=(ve,Le,se)=>ve>=tt[0]+se&&ve<=tt[0]+tt[1]-se&&Le>=dt[0]+se&&Le<=dt[0]+dt[1]-se,ae=new Int32Array(Dt);for(let ve=0,Le=0;ve<Bt;ve++)for(let se=0;se<_t;se++,Le++){let Me=Yt[Le]|Yt[Le+Dt]<<8,he=Me&1?-(Me+1>>1):Me>>1;ae[Le]=Le?he+(se?ae[Le-1]:0)+(ve?ae[Le-_t]:0)-(se&&ve?ae[Le-_t-1]:0):x.z,le[Le]=ae[Le]-z-(Ae(se,ve,1)?45:0)}E.far={xs:Se,zs:ie,us:x.uv[0],vs:x.uv[1],HF:le,keep:(ve,Le)=>!(Ae(ve,Le,2)&&Ae(ve+1,Le+1,2))}}let w={low:r,small:s,Q:uu(),budget:s?3:4},[N,...I]=await Promise.all([K0(i.base,t.sols,s||r?512:1024),li(i.photo.ete.src),li(i.photo.hiver.src),li(i.photo.hiver.far),li(i.modele),li(i.base+"arbres_hiver.webp",!0)]);await y("Les sentiers\u2026",.42);let k=(tt,dt=Ze,_t=!1,Bt=!1)=>{let Dt=new Qe(tt);return Dt.flipY=_t,Dt.colorSpace=dt,Dt.generateMipmaps=!0,Dt.minFilter=ln,Dt.anisotropy=4,Bt&&(Dt.wrapS=Dt.wrapT=ni),Dt.needsUpdate=!0,Dt},G={sol:k(I[1]),loin:k(I[2]),mod:k(I[3],hn),arbres:k(I[4],Ze,!0)};w.sols=N;let H=ou(E,p,w);w.plans=H.P,w.E=fu(E,w);let Z=tt=>Math.log(Math.tan(Math.PI/4+tt*gu/2)),[[K],[F]]=i.bounds;w.merc=4*((Z(F)-Z((K+F)/2))/(Z(F)-Z(K))-.5),w.veg=Vh(I[0]);let q={};await Promise.all(["oak","ash","aspen","pine"].map(async tt=>q["feuille_"+tt]=k(await li(`${i.base}feuille_${tt}.webp`,!0),Ze,!0)).concat(["oak","birch","pine"].map(async tt=>q["ecorce_"+tt]=k(await li(`${i.base}ecorce_${tt}.webp`,!0),Ze,!0,!0)))),w.tex=tt=>q[tt],w.data=t.arbres,await y("",.5);let Q=f.om=Q0(E);qt.uOm.value=Q.t,qt.uOmS.value.set(E.WX,E.WZ);let nt=du(E,w);nt.uniforms.Dt.value=G.mod,w.uB=nt.uniforms.uB;let it=pu(E,nt,p,w),W=mu(E,p,w);await y("Les arbres\u2026",.58);let j=await Gh(E,p,w);await y("La ville\u2026",.66);let st=iu(E,p,w,H),M=lu(E,p,w),V=hu(E,p,w),U=Wh(E,p,w),R=qh(E,p,w),et=zh(p,w.Q),rt=Bh(p,r?120:s?260:600,r?900:s?2600:7e3),Y=Yh(E,p,w),J=tg(p),$=Oh(p,r?4:9),ct=new Qs(16777215,1),ut=r?18:34;ct.castShadow=!0,ct.shadow.mapSize.setScalar(r?1024:2048),Object.assign(ct.shadow.camera,{left:-ut,right:ut,top:ut,bottom:-ut,near:1,far:260}),ct.shadow.bias=-6e-4,ct.shadow.normalBias=.035,ct.shadow.radius=2.2,p.add(ct,ct.target),Y.mode(c.meteo,!0),w.uPix=rt.uPix,w.fige=i.fige;let xt=await Hh(E,p,w,t.animaux,{arbre:(tt,dt,_t)=>j.proche(tt,dt,_t),decor:(tt,dt,_t)=>H.decor(tt,dt,_t),son:(...tt)=>{A.a&&A.a.bete(...tt)}});Object.assign(f,{an:xt,me:Y,te:it,ar:j,vi:H,nu:st,ea:M,vo:V,he:U,ro:R,ci:et,pa:rt,co:J,sol:ct,q:w,ms:nt}),nt.uniforms.Ph.value=G.sol;for(let tt of U.L)tt.m.uniforms.Ph.value=G.sol;W.uniforms.map.value=G.loin,j.hiver(G.arbres);let At=()=>{Nh(c.heure),Q.maj(),c.heure!=="nuit"&&(c.avant=c.heure);let tt=n('[data-a="nuit"]'),dt=c.heure==="nuit";tt.innerHTML=wi(dt?"soleil":"lune"),tt.setAttribute("aria-label",dt?"Revenir au jour":"Voir de nuit"),tt.setAttribute("aria-pressed",dt),$.o.visible=!dt,e.dataset.heure=c.heure,e.querySelectorAll("[data-he]").forEach(_t=>_t.setAttribute("aria-pressed",_t.dataset.he===c.heure)),e.querySelectorAll("[data-me]").forEach(_t=>_t.setAttribute("aria-pressed",_t.dataset.me===c.meteo)),e.querySelectorAll("[data-mo]").forEach(_t=>_t.setAttribute("aria-pressed",_t.dataset.mo==="1"===c.bouge))},B=i.trail.pts,C=B.length,ot=[0],gt=[0];for(let tt=1;tt<C;tt++){let dt=B[tt-1],_t=B[tt];ot.push(ot[tt-1]+Math.hypot((_t[1]-dt[1])*E.KX,(_t[0]-dt[0])*E.KY))}{let tt=B[0][2];for(let _t=1;_t<C;_t++){let Bt=B[_t][2]-tt,Dt=gt[_t-1];Bt>3?(Dt+=Bt,tt=B[_t][2]):Bt<-3&&(tt=B[_t][2]),gt.push(Dt)}let dt=i.trail.up/(gt[C-1]||1);for(let _t=0;_t<C;_t++)gt[_t]*=dt}let Et=ot[C-1],yt=tt=>{let dt=tt*Et,_t=0,Bt=C-1;for(;Bt-_t>1;){let Yt=_t+Bt>>1;ot[Yt]<=dt?_t=Yt:Bt=Yt}let Dt=(dt-ot[_t])/(ot[Bt]-ot[_t]||1);return{alt:E.at(E.py,tt*(E.N-1))+z,mon:Pt(gt[_t],gt[Bt],Dt)}},Qt=1e9,It=-1e9;for(let tt of E.py)Qt=Math.min(Qt,tt+z),It=Math.max(It,tt+z);let te="";for(let tt=0;tt<=240;tt++)te+=`${tt?"L":"M"}${(tt/.24).toFixed(1)} ${(94-84*(yt(tt/240).alt-Qt)/(It-Qt||1)).toFixed(1)}`;e.querySelectorAll(".vprof path").forEach(tt=>tt.setAttribute("d",te+"L1000 100L0 100Z"));let at=f.E={s:0,v:0,joue:!1,ph:0,cap:0,tang:0,rx:0,ry:0,rg:0,rh:0,t:0,d:0,eff:.4,dpr:1,fini:!1,tire:!1},Ut=tt=>{let dt=E.at(E.px,tt-.7),_t=E.at(E.pz,tt-.7),Bt=E.at(E.px,tt+7),Dt=E.at(E.pz,tt+7);return Math.atan2(Bt-dt,-(Dt-_t))},Rt=(tt,dt)=>((dt-tt+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,Tt=new ft,Vt=tt=>(E.at(E.py,tt+9)-E.at(E.py,tt-3))/12,Nt=tt=>Kt(Math.atan(tt)*.62,-.21,.24)-.04;at.cap=Ut(0),at.tang=Nt(Vt(0));let ne=tt=>{let dt=at.s,_t=c.bouge?1-Re(16,34,at.v*3.6):0,Bt=1-Math.exp(-tt*(2.2+at.v*.35));at.cap+=Rt(at.cap,Ut(dt))*(tt?Bt:1);let Dt=Vt(dt);at.tang=Pt(at.tang,Nt(Dt),tt?1-Math.exp(-tt*2.2):1),!at.tire&&at.v>.3&&at.t-(at.lache||0)>1.6&&(at.rx*=Math.exp(-tt*.9),at.ry*=Math.exp(-tt*.9));let Yt=Kt(at.v/2.4,0,1)*_t,le=E.at(E.px,dt),be=E.at(E.pz,dt),ye=E.at(E.py,dt),Se=Math.cos(at.cap),ie=Math.sin(at.cap),Ae=Math.sin(at.ph)*.022*Yt;return Tt.set(le+Se*Ae,ye+1.64+(Math.abs(Math.cos(at.ph))-.6)*.062*Yt+Math.sin(at.t*1.3)*.004,be+ie*Ae),g.position.copy(Tt),g.rotation.order="YXZ",g.rotation.set(Kt(at.tang+at.ry+at.rh+Math.sin(at.ph*2+.6)*.0042*Yt,-1.35,1.35),-(at.cap+at.rx+at.rg)+Math.sin(at.ph)*.0035*Yt,-Math.sin(at.ph)*.0045*Yt+Kt(at.vir||0,-.05,.05)*(c.bouge?1:0)),g.updateMatrixWorld(),qt.uEye.value.copy(Tt),Dt},lt=tt=>{let dt=Math.sin(at.cap),_t=-Math.cos(at.cap);w.E.maj(Tt.x,Tt.z,dt,_t),it.maj(Tt,tt);let Bt=j.maj(Tt,.1,tt,f.vue||1);U.maj(Tt,dt,_t),r||R.maj(Tt),$.maj(Tt);let Dt=H.maj(Tt,tt,r?1800:s?5200:14e3,w.budget,f.vue||1);if(st.maj(Tt,dt,_t,tt),H.n!==f.jn&&(tt||!Dt)){f.jn=H.n;let Yt=[];for(let[,le]of H.cache())Yt.push(...le.q.sapins);j.jardins(Yt)}return M.maj(Tt),V.maj(Tt,tt),it.todo+Bt+Dt};f.va=(tt,dt)=>{at.s=Kt(tt,0,.9999)*E.N,at.cap=Ut(at.s),at.rx=at.ry=0,at.tang=Nt(Vt(at.s)),ne(0),lt(dt!==!1)};let Ft=n(".vlab"),kt=i.peaks.map(tt=>{let dt=document.createElement("div");dt.innerHTML=`<b>${Cc(tt[2])}</b><span>${qn(tt[3])} m</span>`,dt.hidden=!0,Ft.append(dt);let _t=E.X(tt[1]),Bt=E.Z(tt[0]),Dt=Math.abs(_t)<E.WX/2&&Math.abs(Bt)<E.WZ/2;return{e:dt,x:_t,z:Bt,y:Dt?E.vite(_t,Bt):tt[3]-z,vu:!1}}),Ht=new ft,Lt=0,X=()=>{for(let tt of kt){let dt=Math.hypot(tt.x-Tt.x,tt.z-Tt.z);tt.d=dt,tt.vu=dt>250&&dt<16e3&&!Y.cache(tt.x,tt.y,tt.z,Tt);for(let _t=1;_t<60&&tt.vu;_t++){let Bt=(_t/60)**1.6,Dt=Pt(Tt.x,tt.x,Bt),Yt=Pt(Tt.z,tt.z,Bt);Math.abs(Dt)<E.WX/2&&Math.abs(Yt)<E.WZ/2&&E.vite(Dt,Yt)>Pt(Tt.y,tt.y+6,Bt)+1&&(tt.vu=!1)}}},ht=()=>{let tt=e.clientWidth,dt=e.clientHeight,_t=[];for(let Bt of[...kt].sort((Dt,Yt)=>Dt.d-Yt.d)){let Dt=Bt.vu;if(Dt&&(Ht.set(Bt.x,Bt.y+4,Bt.z).project(g),Dt=Ht.z<1&&Math.abs(Ht.x)<.96&&Ht.y<.8&&Ht.y>-.5,Dt)){let Yt=(Ht.x+1)/2*tt,le=(1-Ht.y)/2*dt;Yt<64||Yt>tt-64||_t.some(be=>Math.abs(be[0]-Yt)<104&&Math.abs(be[1]-le)<40)?Dt=!1:(_t.push([Yt,le]),Bt.e.style.transform=`translate(${Yt.toFixed(1)}px,${le.toFixed(1)}px) translate(-50%,-100%)`)}Bt.e.hidden=!Dt}},vt=n(".vvit input"),wt=n(".vplay"),St=n(".vprof"),Ot=tt=>{c.v=Kt(tt,fr,Pc),vt.value=Math.round(vu(c.v)*1e3),n(".vv").textContent=qn(c.v<10?Math.round(c.v*2)/2:Math.round(c.v))+" km/h",n(".vva").textContent=j0(c.v),vt.setAttribute("aria-valuetext",n(".vv").textContent),vt.style.setProperty("--p",vu(c.v)*100+"%")},Ct=tt=>{if(tt&&at.fini){at.fini=!1,n(".vfin").hidden=!0,f.va(0),xt.saute();for(let dt in xt.vus)xt.vus[dt]=0}at.joue=tt,wt.innerHTML=wi(tt?"stop":"play"),wt.setAttribute("aria-label",tt?"Pause":"Reprendre"),re(),tt&&navigator.wakeLock&&!A.veille&&navigator.wakeLock.request("screen").then(dt=>{A.veille=dt,dt.addEventListener("release",()=>A.veille=null)}).catch(()=>{}),!tt&&A.veille&&A.veille.release().catch(()=>{})},Zt=(tt,dt=5e3)=>{let _t=n(".vaide");_t.textContent=tt,_t.classList.add("on"),clearTimeout(Zt.h),Zt.h=setTimeout(()=>_t.classList.remove("on"),dt)},Gt=null,ee=performance.now(),re=()=>{ee=performance.now(),e.classList.remove("calme")},De=()=>{let tt=n('[data-a="son"]'),dt=!!(A.a&&A.a.on);tt.innerHTML=wi(dt?"son":"muet"),tt.setAttribute("aria-label",dt?"Couper le son":"Activer le son")};Object.assign(f,{setV:Ot,joue:Ct,P:c,aide:Zt}),u(vt,"input",()=>{Ot(J0(vt.value/1e3)),re()}),u(e,"click",tt=>{let dt=tt.target.closest("button");if(!dt)return;let _t=dt.dataset.a;if(re(),_t==="play")Ct(!at.joue);else if(_t==="re")Ct(!0),wt.focus();else if(_t==="son")A.a||(A.a=Rc()),A.a&&A.a.actif(!A.a.on),c.son=!!(A.a&&A.a.on),De();else if(_t==="plein")document.fullscreenElement?document.exitFullscreen():e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}).then(()=>A.plein=!0).catch(()=>Zt("Le plein \xE9cran n\u2019est pas disponible ici.")):Zt("Le plein \xE9cran n\u2019est pas disponible ici.");else if(_t==="regl"){let Bt=n(".vregl");Bt.hidden=!Bt.hidden,dt.setAttribute("aria-expanded",!Bt.hidden)}else _t==="nuit"?(c.heure=c.heure==="nuit"?c.avant||"jour":"nuit",At(),st.maj(Tt,Math.sin(at.cap),-Math.cos(at.cap),!0)):dt.dataset.he?(c.heure=dt.dataset.he,At(),st.maj(Tt,Math.sin(at.cap),-Math.cos(at.cap),!0)):dt.dataset.me?(c.meteo=dt.dataset.me,Y.mode(c.meteo),At()):dt.dataset.mo&&(c.bouge=dt.dataset.mo==="1",At())});let Ee=tt=>{f.va(Kt(tt,0,.999),!1),xt.saute(),at.fini=!1,n(".vfin").hidden=!0,gn(!0),re();let dt=n(".vfade");dt.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>dt.classList.remove("on"))),X()},Fe=!1,He=tt=>{let dt=St.getBoundingClientRect();return Kt((tt.clientX-dt.left)/dt.width,0,.999)};u(St,"pointerdown",tt=>{Fe=!0,St.setPointerCapture(tt.pointerId),Ee(He(tt))}),u(St,"pointermove",tt=>{Fe&&Ee(He(tt))});for(let tt of["pointerup","pointercancel"])u(St,tt,()=>Fe=!1);u(St,"keydown",tt=>{let dt={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.1,PageDown:-.1}[tt.key];dt&&(tt.preventDefault(),tt.stopPropagation(),Ee(at.s/E.N+dt))});let Ie=null;u(L,"pointerdown",tt=>{Ie=[tt.clientX,tt.clientY,0,e.classList.contains("calme")||!n(".vregl").hidden],at.tire=!0,L.setPointerCapture(tt.pointerId),re(),n(".vregl").hidden=!0,n('[data-a="regl"]').setAttribute("aria-expanded","false")}),u(L,"pointermove",tt=>{if(!Ie){tt.pointerType==="mouse"&&re();return}let dt=.0042*(s?1.25:1),_t=tt.clientX-Ie[0],Bt=tt.clientY-Ie[1];Ie=[tt.clientX,tt.clientY,Ie[2]+Math.abs(_t)+Math.abs(Bt),Ie[3]],at.rx=Kt(at.rx-_t*dt,-Math.PI,Math.PI),at.ry=Kt(at.ry+Bt*dt,-1.2,1.2)});for(let tt of["pointerup","pointercancel"])u(L,tt,()=>{Ie&&Ie[2]<5&&!Ie[3]&&tt==="pointerup"&&Ct(!at.joue),Ie=null,at.tire=!1,at.lache=at.t});u(document,"keydown",tt=>{if(tt.target.closest&&tt.target.closest("input,.vprof"))return;let dt=tt.key;if(dt===" "&&tt.target.tagName!=="BUTTON")Ct(!at.joue);else if(dt==="ArrowUp"||dt==="+")Ot(c.v*1.15);else if(dt==="ArrowDown"||dt==="-")Ot(c.v/1.15);else if(dt==="ArrowLeft"||dt==="ArrowRight")at.rx=Kt(at.rx+(dt==="ArrowLeft"?-.14:.14),-Math.PI,Math.PI),at.lache=at.t;else return;tt.preventDefault(),re()}),u(e,"pointerdown",()=>{A.a&&A.a.on&&A.a.c.state!=="running"&&A.a.c.resume()},!0),e.requestFullscreen||(n('[data-a="plein"]').hidden=!0),u(document,"visibilitychange",()=>{document.hidden&&at.joue&&Ct(!1),A.a&&c.son&&A.a.actif(!document.hidden)}),u(L,"webglcontextlost",tt=>{tt.preventDefault(),h||(A.fermer(),i.souci&&i.souci("La vue 3D s\u2019est interrompue : la m\xE9moire graphique est pleine. Relancez-la, ou essayez sur un autre appareil."))});let ze=()=>{let tt=e.clientWidth,dt=e.clientHeight;if(tt){if(f.max=Math.min(devicePixelRatio||1,s?1.6:2),P.setPixelRatio(f.max*at.dpr),P.setSize(tt,dt,!1),D){let _t=P.getDrawingBufferSize(new ce);D.taille(_t.x,_t.y)}g.aspect=tt/dt,g.fov=g.fovB=tt>dt?58:72,g.updateProjectionMatrix(),H.px.value=rt.uPix.value=dt*f.max*at.dpr/Math.tan(g.fov*gu/2)}};u(window,"resize",ze),f.taille=ze;let Jt=0,ge=0,Mn=tt=>{if(!(i.fige||document.hidden))if(tt>30?(Jt++,ge=0):(ge++,Jt=Math.max(0,Jt-.5)),Jt>24&&at.dpr>.5)at.dpr=Math.max(.5,at.dpr*.85),Jt=0,ze();else if(Jt>40&&(f.vue||1)>.5){f.vue=(f.vue||1)-.25;for(let dt of U.L)dt.m.uniforms.uD.value*=.8;Jt=0}else ge>500&&tt<13&&at.dpr<1&&(at.dpr=Math.min(1,at.dpr*1.12),ge=0,ze())},Cn=e.querySelectorAll(".vst"),gn=()=>{let tt=at.s/E.N,dt=yt(tt),_t=(E.at(E.py,at.s+25)-E.at(E.py,at.s-25))/50*100;n(".vkm").textContent=qn(tt*i.km,2)+" km",n(".valt").textContent=qn(Math.round(dt.alt))+" m",n(".vpen").textContent=(_t>.5?"+":_t<-.5?"\u2212":"")+Math.abs(Math.round(_t))+" %",n(".vdp").textContent=qn(Math.round(dt.mon))+" m",St.style.setProperty("--p",tt*100+"%");for(let Bt of Cn)Bt.setAttribute("offset",tt);St.setAttribute("aria-valuenow",Math.round(tt*100)),St.setAttribute("aria-valuetext",`${qn(tt*i.km,1)} km sur ${qn(i.km,1)}`),n(".vsur").textContent={0:"",1:"Chemin",2:"Rue",3:"Avenue"}[E.sol[at.s|0]]||(E.ville(Tt.x,Tt.z)<.1?"Sentier":"Chemin")},Ke=0,O=0,pt=99,Mt=0,bt=.3,mt={ville:0},zt=tt=>{let dt=Ke?Math.max(0,tt-Ke):16;Ke=tt;let _t=Math.min(dt,100)/1e3;at.t+=_t,qt.uTime.value+=_t;let Bt=at.joue&&!at.fini?c.v/3.6*Kt(1-Math.max(0,at.pe||0)*(c.v<20?1.1:.25),.45,1.1):0;at.v=Pt(at.v,Bt,1-Math.exp(-_t*1.8)),at.v<.02&&!Bt&&(at.v=0);let Dt=at.cap;if(at.s+=at.v*_t,at.s>=E.N-1&&(at.s=E.N-1,!at.fini&&at.joue)){at.fini=!0,Ct(!1),n(".vres").textContent=`${qn(i.km,1)} km et ${qn(i.trail.up)} m de mont\xE9e.`;{let se=Object.keys(ra).filter(Me=>xt.vus[Me]).map(Me=>xt.vus[Me]+ra[Me][xt.vus[Me]>1?1:0]);n(".vren").textContent=se.length?"Rencontres : "+se.join(", ")+".":""}n(".vfin").hidden=!1,n(".vfin button").focus()}at.pe=ne(_t),at.vir=Pt(at.vir||0,_t?-Rt(Dt,at.cap)/_t*.035:0,1-Math.exp(-_t*3));let Yt=at.v*3.6,le=Yt<1?0:Yt<7?Pt(1.5,2,Kt((Yt-3)/4,0,1)):Pt(2.65,3.05,Kt((Yt-7)/12,0,1)),be=Math.floor(at.ph/Math.PI+.5);at.ph+=le*Math.PI*_t;let ye=Math.floor(at.ph/Math.PI+.5),Se=E.sol[at.s|0];if(ye!==be&&A.a&&Yt<34){let se=Se>=2?"dur":"neige";A.a.pas(se,ye%2?1:-1,Kt(.45+Yt/22,.5,1.05));let Me=at.eff>.75?2:3;at.v>.5&&ye%Me===0&&A.a.respire(Kt(at.eff*1.25-.15,.15,1.2),(ye/Me|0)%2===0)}at.eff=Pt(at.eff,Kt(Yt/24+Math.max(0,at.pe)*2.6+.08,0,1.1),1-Math.exp(-_t*.12)),J.G.position.set(Tt.x-Math.sin(at.cap)*.12,Tt.y-1.64,Tt.z+Math.cos(at.cap)*.12),J.G.rotation.y=-at.cap,J.maj(at.ph,Kt(at.v/2.2,0,1));let ie=qt.uSun.value,Ae=Math.sin(at.cap+at.rx+at.rg),ae=-Math.cos(at.cap+at.rx+at.rg),ve=2*ut/ct.shadow.mapSize.x,Le=ct.shadow.camera;Ht.set(Tt.x+Ae*ut*.62,Tt.y-1,Tt.z+ae*ut*.62),ct.position.copy(Ht).addScaledVector(ie,120),ct.target.position.copy(Ht),ct.updateMatrixWorld(),ct.target.updateMatrixWorld();{let se=new ft(0,1,0).cross(ie).normalize(),Me=ie.clone().cross(se),he=Ht.dot(se),ke=Ht.dot(Me),Xe=Math.round(he/ve)*ve-he,Ne=Math.round(ke/ve)*ve-ke;for(let Ve of[ct.position,ct.target.position])Ve.addScaledVector(se,Xe).addScaledVector(Me,Ne)}xt.maj(_t,at,Tt);{let se=xt.cible,Me=se&&c.bouge&&!at.tire&&Math.abs(at.rx)<.3&&se.d<42&&Math.abs(se.g)<1.15?Re(38,24,se.d)*Re(1.2,.9,Math.abs(se.g)):0,he=g.aspect<1?.62:.42,ke=_t?1-Math.exp(-_t*1.9):0;at.rg=Pt(at.rg,Me?Kt(se.g*.85,-he,he)*Me:0,ke),at.rh=Pt(at.rh,Me?Kt(Math.atan2(se.y-Tt.y,se.d)-at.tang,-.16,.16)*.6*Me:0,ke);let Xe=Pt(at.zo||0,Me,ke);if(Math.abs(Xe-(at.zo||0))>1e-4&&g.fovB&&(at.zo=Xe,g.fov=g.fovB*(1-(g.aspect<1?.3:.24)*Xe),g.updateProjectionMatrix()),xt.vient){let Ne=xt.vient;xt.vient=null,tt-(f.debut||tt)>6800&&(Gt={t:`${Ne.n>1?"Des":"Un"}${ra[Ne.k][Ne.n>1?1:0]}`,j:tt+2600})}if(Gt){let Ne=se?se.g-at.rx:0,Ve=Gt.u==="droit devant"?.15:.08,Xn=se?Ne<-Ve?"\xE0 gauche":Ne>Ve?"\xE0 droite":"droit devant":Gt.u;Xn!==Gt.u&&(Gt.u=Xn,Zt(`${Gt.t}, ${Xn}`,Math.max(1200,Gt.j-tt))),tt>Gt.j&&(Gt=null)}}if(Y.maj(_t,Tt,at.joue),rt.maj(Y.neige),at.lum!==void 0&&(at.ex=Pt(at.ex===void 0||!_t||i.fige?at.lum:at.ex,at.lum,1-Math.exp(-_t*.7)),qt.uAir.value.y=qt.ex*Pt(Pt(c.heure==="nuit"?1.12:1.75,1,Y.couvert),1,at.ex)),c.heure==="nuit"?(g.getWorldDirection(Ht),Ht.y-=.1*(1-.9*(at.zo||0)),Ht.normalize(),at.lampe=Pt(at.lampe??1,Pt(1,.16,Kt(Mt*1.6,0,1)),_t?1-Math.exp(-_t):1),qt.uLampe.value.set(Ht.x,Ht.y,Ht.z,at.lampe*.62)):qt.uLampe.value.w=0,lt(!1),tt-Lt>450){Lt=tt,X(),pt=M.proche(Tt.x,Tt.z),Mt=E.ville(Tt.x,Tt.z),at.lum=Q.at(Tt.x,Tt.z);let se=w.veg(E,Tt.x,Tt.z);bt=Math.max(se.bois,Mt*.5)}ht(),tt-O>120&&(O=tt,gn()),A.a&&A.a.maj({v:at.v,vent:Kt((Tt.y+z-1500)/900+.3,.15,1)*(1-bt*.5),arbres:bt,ville:Mt,eau:pt,nuit:c.heure==="nuit",neige:Y.neige,t:at.t},_t),P.info.reset(),D?D.rendre(p,g):P.render(p,g),Ke&&tt-(f.debut||tt)>2500&&Mn(dt),at.joue&&performance.now()-ee>4200&&n(".vregl").hidden&&!e.querySelector(".vbas:hover")&&!at.tire&&e.classList.add("calme")};f.image=zt,f.regler=At,At(),ze(),Ot(c.v),De(),ne(0),w.E.maj(Tt.x,Tt.z,Math.sin(at.cap),-Math.cos(at.cap));let $t=w.budget;w.budget=60;for(let tt=0;tt<400;tt++){let dt=lt(!1);if(!dt)break;tt%3===0&&await y(dt>60?"Les arbres\u2026":"Derniers d\xE9tails\u2026",Math.min(.95,.7+tt*.012))}if(w.budget=$t,X(),await y("Derniers d\xE9tails\u2026",.97),P.compileAsync&&await Promise.race([P.compileAsync(p,g),new Promise(tt=>setTimeout(tt,2e4))]),m(),zt(performance.now()),gn(),m(),n(".vcharge").classList.add("off"),setTimeout(()=>n(".vcharge")&&n(".vcharge").remove(),900),Ct(!i.fige),wt.focus({preventScroll:!0}),Ke=0,f.debut=performance.now(),i.fige||Zt(s?"Glissez pour regarder autour de vous. Touchez l\u2019\xE9cran pour faire une pause.":"Glissez pour regarder autour de vous. Espace : pause. Fl\xE8ches haut et bas : vitesse.",6500),!i.fige){let tt=dt=>{h||(d=requestAnimationFrame(tt),document.hidden?Ke=0:zt(dt))};d=requestAnimationFrame(tt)}A.pret=!0,i.pret&&i.pret()}return A}window.Vivre={ouvrir:ng,get session(){return ur}};})();
