(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ll=0,Wa=1,hl=2;var qa=1,ao=2,On=3,ti=0,en=1,Tn=2,oi=0,Ci=1,Bi=2,Xa=3,Ya=4,ul=5,vi=100,fl=101,dl=102,pl=103,ml=104,gl=200,vl=201,xl=202,_l=203,Fr=204,zr=205,yl=206,Ml=207,bl=208,Sl=209,wl=210,El=211,Tl=212,Al=213,Rl=214,co=0,lo=1,ho=2,Pi=3,uo=4,fo=5,po=6,mo=7,Za=0,Cl=1,Pl=2,ai=0,Il=1,Ll=2,Dl=3,Ul=4,Nl=5,Fl=6,zl=7,Ua="attached",Bl="detached",$a=300,Oi=301,ki=302,go=303,vo=304,tr=306,ei=1e3,gi=1001,Br=1002,hn=1003,Ol=1004;var er=1005;var Be=1006,xo=1007;var un=1008;var An=1009,Ja=1010,ja=1011,xs=1012,_o=1013,kn=1014,yn=1015,Hn=1016,yo=1017,Mo=1018,_s=1020,Ka=35902,Qa=35899,tc=1021,ec=1022,nn=1023,hs=1026,ys=1027,Vn=1028,bo=1029,nr=1030,So=1031;var wo=1033,ir=33776,sr=33777,rr=33778,or=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Lo=37808,Do=37809,Uo=37810,No=37811,Fo=37812,zo=37813,Bo=37814,Oo=37815,ko=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,qo=37821,Xo=36492,Yo=36494,Zo=36495,$o=36283,Jo=36284,jo=36285,Ko=36286;var Fs=2300,Or=2301,Nr=2302,Na=2400,Fa=2401,za=2402;var kl=3200,Hl=3201;var Vl=0,Gl=1,fn="",Xe="srgb",ni="srgb-linear",zs="linear",Ne="srgb";var Ri=7680;var Ba=519,Wl=512,ql=513,Xl=514,nc=515,Yl=516,Zl=517,$l=518,Jl=519,Oa=35044;var ic="300 es",Dn=2e3,Bs=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,kr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function yu(i,t){return(i%t+t)%t}function la(i,t,e){return(1-e)*i+e*t}function Cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var he=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],g=r[o+1],w=r[o+2],E=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=w,t[e+3]=E;return}if(d!==E||l!==f||c!==g||h!==w){let x=1-a,u=l*f+c*g+h*w+d*E,S=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let L=Math.sqrt(b),P=Math.atan2(L,u*S);x=Math.sin(x*P)/L,a=Math.sin(a*P)/L}let _=a*S;if(l=l*x+f*_,c=c*x+g*_,h=h*x+w*_,d=d*x+E*_,x===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],g=r[o+2],w=r[o+3];return t[e]=a*w+h*d+l*g-c*f,t[e+1]=l*w+h*f+c*d-a*g,t[e+2]=c*w+h*g+a*f-l*d,t[e+3]=h*w-a*d-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),g=l(s/2),w=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*g*w,this._y=c*g*d-f*h*w,this._z=c*h*w+f*g*d,this._w=c*h*d-f*g*w;break;case"YXZ":this._x=f*h*d+c*g*w,this._y=c*g*d-f*h*w,this._z=c*h*w-f*g*d,this._w=c*h*d+f*g*w;break;case"ZXY":this._x=f*h*d-c*g*w,this._y=c*g*d+f*h*w,this._z=c*h*w+f*g*d,this._w=c*h*d-f*g*w;break;case"ZYX":this._x=f*h*d-c*g*w,this._y=c*g*d+f*h*w,this._z=c*h*w-f*g*d,this._w=c*h*d+f*g*w;break;case"YZX":this._x=f*h*d+c*g*w,this._y=c*g*d+f*h*w,this._z=c*h*w-f*g*d,this._w=c*h*d-f*g*w;break;case"XZY":this._x=f*h*d-c*g*w,this._y=c*g*d-f*h*w,this._z=c*h*w+f*g*d,this._w=c*h*d+f*g*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ut=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new ut,Uc=new Un,de=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],g=n[5],w=n[8],E=s[0],x=s[3],u=s[6],S=s[1],b=s[4],_=s[7],L=s[2],P=s[5],I=s[8];return r[0]=o*E+a*S+l*L,r[3]=o*x+a*b+l*P,r[6]=o*u+a*_+l*I,r[1]=c*E+h*S+d*L,r[4]=c*x+h*b+d*P,r[7]=c*u+h*_+d*I,r[2]=f*E+g*S+w*L,r[5]=f*x+g*b+w*P,r[8]=f*u+g*_+w*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,g=c*r-o*l,w=e*d+n*f+s*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=d*E,t[1]=(s*c-h*n)*E,t[2]=(a*n-s*o)*E,t[3]=f*E,t[4]=(h*e-s*l)*E,t[5]=(s*r-a*e)*E,t[6]=g*E,t[7]=(n*l-c*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ua=new de;function sc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jl(){let i=Os("canvas");return i.style.display="block",i}var Nc={};function us(i){i in Nc||(Nc[i]=!0,console.warn(i))}function Kl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:t,whitePoint:n,transfer:zs,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Ie=Mu();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=Os("canvas")),Ji.width=t.width,Ji.height=t.height;let s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bu=0,fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fa(s[o].image)):r.push(fa(s[o]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Su=0,da=new ut,Qe=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=Be,o=un,a=nn,l=An,c=i.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Ms(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$a)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=$a;Qe.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],g=l[5],w=l[9],E=l[2],x=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-E)<.01&&Math.abs(w-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+E)<.1&&Math.abs(w+x)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(g+1)/2,L=(u+1)/2,P=(h+f)/4,I=(d+E)/4,p=(w+x)/4;return b>_&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=P/n,r=I/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=p/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=I/r,s=p/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-w)*(x-w)+(d-E)*(d-E)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-w)/S,this.y=(d-E)/S,this.z=(f-h)/S,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ii=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new ut(1/0,1/0,1/0),e=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),pr.subVectors(this.max,Ps),ji.subVectors(t.a,Ps),Ki.subVectors(t.b,Ps),Qi.subVectors(t.c,Ps),li.subVectors(Ki,ji),hi.subVectors(Qi,Ki),wi.subVectors(ji,Qi);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-wi.z,wi.y,li.z,0,-li.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-li.y,li.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!pa(e,ji,Ki,Qi,pr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,ji,Ki,Qi,pr))?!1:(mr.crossVectors(li,hi),e=[mr.x,mr.y,mr.z],pa(e,ji,Ki,Qi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Pn=new ut,dr=new Nn,ji=new ut,Ki=new ut,Qi=new ut,li=new ut,hi=new ut,wi=new ut,Ps=new ut,pr=new ut,mr=new ut,Ei=new ut;function pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ei.fromArray(i,r);let a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wu=new Nn,Is=new ut,ma=new ut,tn=class{constructor(t=new ut,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(ma)),this.expandByPoint(Is.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zn=new ut,ga=new ut,gr=new ut,ui=new ut,va=new ut,vr=new ut,xa=new ut,ds=class{constructor(t=new ut,e=new ut(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ga.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=ui.dot(this.direction),l=-ui.dot(gr),c=ui.lengthSq(),h=Math.abs(1-o*o),d,f,g,w;if(h>0)if(d=o*l-a,f=o*a-l,w=r*h,d>=0)if(f>=-w)if(f<=w){let E=1/h;d*=E,f*=E,g=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*l)+c;else f<=-w?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c):f<=w?(d=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ga).addScaledVector(gr,f),g}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){va.subVectors(e,t),vr.subVectors(n,t),xa.crossVectors(va,vr);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(vr.crossVectors(ui,vr));if(l<0)return null;let c=a*this.direction.dot(va.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,g,w,E,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,g,w,E,x)}set(t,e,n,s,r,o,a,l,c,h,d,f,g,w,E,x){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=g,u[7]=w,u[11]=E,u[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*d,w=a*h,E=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+w*c,e[5]=f-E*c,e[9]=-a*l,e[2]=E-f*c,e[6]=w+g*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,g=l*d,w=c*h,E=c*d;e[0]=f+E*a,e[4]=w*a-g,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=g*a-w,e[6]=E+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,g=l*d,w=c*h,E=c*d;e[0]=f-E*a,e[4]=-o*d,e[8]=w+g*a,e[1]=g+w*a,e[5]=o*h,e[9]=E-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,g=o*d,w=a*h,E=a*d;e[0]=l*h,e[4]=w*c-g,e[8]=f*c+E,e[1]=l*d,e[5]=E*c+f,e[9]=g*c-w,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*c,w=a*l,E=a*c;e[0]=l*h,e[4]=E-f*d,e[8]=w*d+g,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*d+w,e[10]=f-E*d}else if(t.order==="XZY"){let f=o*l,g=o*c,w=a*l,E=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+E,e[5]=o*h,e[9]=g*d-w,e[2]=w*d-g,e[6]=a*h,e[10]=E*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,Tu)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),fi.crossVectors(n,Sn),fi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),fi.crossVectors(n,Sn)),fi.normalize(),xr.crossVectors(Sn,fi),s[0]=fi.x,s[4]=xr.x,s[8]=Sn.x,s[1]=fi.y,s[5]=xr.y,s[9]=Sn.y,s[2]=fi.z,s[6]=xr.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],g=n[13],w=n[2],E=n[6],x=n[10],u=n[14],S=n[3],b=n[7],_=n[11],L=n[15],P=s[0],I=s[4],p=s[8],v=s[12],m=s[1],y=s[5],R=s[9],O=s[13],T=s[2],F=s[6],D=s[10],H=s[14],W=s[3],V=s[7],Z=s[11],tt=s[15];return r[0]=o*P+a*m+l*T+c*W,r[4]=o*I+a*y+l*F+c*V,r[8]=o*p+a*R+l*D+c*Z,r[12]=o*v+a*O+l*H+c*tt,r[1]=h*P+d*m+f*T+g*W,r[5]=h*I+d*y+f*F+g*V,r[9]=h*p+d*R+f*D+g*Z,r[13]=h*v+d*O+f*H+g*tt,r[2]=w*P+E*m+x*T+u*W,r[6]=w*I+E*y+x*F+u*V,r[10]=w*p+E*R+x*D+u*Z,r[14]=w*v+E*O+x*H+u*tt,r[3]=S*P+b*m+_*T+L*W,r[7]=S*I+b*y+_*F+L*V,r[11]=S*p+b*R+_*D+L*Z,r[15]=S*v+b*O+_*H+L*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],g=t[14],w=t[3],E=t[7],x=t[11],u=t[15];return w*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*g-n*l*g)+E*(+e*l*g-e*c*f+r*o*f-s*o*g+s*c*h-r*l*h)+x*(+e*c*d-e*a*g-r*o*d+n*o*g+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],g=t[11],w=t[12],E=t[13],x=t[14],u=t[15],S=d*x*c-E*f*c+E*l*g-a*x*g-d*l*u+a*f*u,b=w*f*c-h*x*c-w*l*g+o*x*g+h*l*u-o*f*u,_=h*E*c-w*d*c+w*a*g-o*E*g-h*a*u+o*d*u,L=w*d*l-h*E*l-w*a*f+o*E*f+h*a*x-o*d*x,P=e*S+n*b+s*_+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return t[0]=S*I,t[1]=(E*f*r-d*x*r-E*s*g+n*x*g+d*s*u-n*f*u)*I,t[2]=(a*x*r-E*l*r+E*s*c-n*x*c-a*s*u+n*l*u)*I,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*g-n*l*g)*I,t[4]=b*I,t[5]=(h*x*r-w*f*r+w*s*g-e*x*g-h*s*u+e*f*u)*I,t[6]=(w*l*r-o*x*r-w*s*c+e*x*c+o*s*u-e*l*u)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*g+e*l*g)*I,t[8]=_*I,t[9]=(w*d*r-h*E*r-w*n*g+e*E*g+h*n*u-e*d*u)*I,t[10]=(o*E*r-w*a*r+w*n*c-e*E*c-o*n*u+e*a*u)*I,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*g-e*a*g)*I,t[12]=L*I,t[13]=(h*E*s-w*d*s+w*n*f-e*E*f-h*n*x+e*d*x)*I,t[14]=(w*a*s-o*E*s-w*n*l+e*E*l+o*n*x-e*a*x)*I,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,g=r*h,w=r*d,E=o*h,x=o*d,u=a*d,S=l*c,b=l*h,_=l*d,L=n.x,P=n.y,I=n.z;return s[0]=(1-(E+u))*L,s[1]=(g+_)*L,s[2]=(w-b)*L,s[3]=0,s[4]=(g-_)*P,s[5]=(1-(f+u))*P,s[6]=(x+S)*P,s[7]=0,s[8]=(w+b)*I,s[9]=(x-S)*I,s[10]=(1-(f+E))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/o,d=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),w,E;if(l)w=r/(o-r),E=o*r/(o-r);else if(a===Dn)w=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===Bs)w=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=w,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),w,E;if(l)w=1/(o-r),E=o/(o-r);else if(a===Dn)w=-2/(o-r),E=-(o+r)/(o-r);else if(a===Bs)w=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=w,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new ut,In=new Me,Eu=new ut(0,0,0),Tu=new ut(1,1,1),fi=new ut,xr=new ut,Sn=new ut,Bc=new Me,Oc=new Un,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Au=0,kc=new ut,es=new Un,$n=new Me,_r=new ut,Ls=new ut,Ru=new ut,Cu=new Un,Hc=new ut(1,0,0),Vc=new ut(0,1,0),Gc=new ut(0,0,1),Wc={type:"added"},Pu={type:"removed"},ns={type:"childadded",child:null},_a={type:"childremoved",child:null},Ve=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ut,e=new Bn,n=new Un,s=new ut(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new de}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ls,_r,this.up):$n.lookAt(_r,Ls,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),es.setFromRotationMatrix($n),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pu),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),w=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),w.length>0&&(n.nodes=w)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new ut(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new ut,Jn=new ut,ya=new ut,jn=new ut,is=new ut,ss=new ut,qc=new ut,Ma=new ut,ba=new ut,Sa=new ut,wa=new be,Ea=new be,Ta=new be,mi=class i{constructor(t=new ut,e=new ut,n=new ut){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Jn.subVectors(n,e),ya.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(Jn),l=Ln.dot(ya),c=Jn.dot(Jn),h=Jn.dot(ya),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(c*l-a*h)*f,w=(o*h-a*l)*f;return r.set(1-g-w,w,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wa,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Jn.subVectors(t,e),Ln.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Ln.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,n),ss.subVectors(r,n),Ma.subVectors(t,n);let l=is.dot(Ma),c=ss.dot(Ma);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);let h=is.dot(ba),d=ss.dot(ba);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(is,o);Sa.subVectors(t,r);let g=is.dot(Sa),w=ss.dot(Sa);if(w>=0&&g<=w)return e.copy(r);let E=g*c-l*w;if(E<=0&&c>=0&&w<=0)return a=c/(c-w),e.copy(n).addScaledVector(ss,a);let x=h*w-g*d;if(x<=0&&d-h>=0&&g-w>=0)return qc.subVectors(r,s),a=(d-h)/(d-h+(g-w)),e.copy(s).addScaledVector(qc,a);let u=1/(x+E+f);return o=E*u,a=f*u,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=yu(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Ie.workingToColorSpace(cn.copy(this),t),Math.round(Te(cn.r*255,0,255))*65536+Math.round(Te(cn.g*255,0,255))*256+Math.round(Te(cn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Xe){Ie.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(yr);let n=la(di.h,yr.h,e),s=la(di.s,yr.s,e),r=la(di.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new le;le.NAMES=Ql;var Iu=0,xi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Ci,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fr,this.blendDst=zr,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fr&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ba&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kn=Lu();function Lu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Du(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Te(i,-65504,65504),Kn.floatView[0]=i;let t=Kn.uint32View[0],e=t>>23&511;return Kn.baseTable[e]+((t&8388607)>>Kn.shiftTable[e])}function Uu(i){let t=i>>10;return Kn.uint32View[0]=Kn.mantissaTable[Kn.offsetTable[t]+(i&1023)]+Kn.exponentTable[t],Kn.floatView[0]}var Hs=class{static toHalfFloat(t){return Du(t)}static fromHalfFloat(t){return Uu(t)}},We=new ut,Mr=new he,Nu=0,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}};var Vs=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,Rn=new Me,Ra=new Ve,rs=new ut,wn=new Nn,Ds=new Nn,Je=new ut,pe=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sc(t)?Gs:Vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(wn.min,Ds.min),wn.expandByPoint(Je),Je.addVectors(wn.max,Ds.max),wn.expandByPoint(Je)):(wn.expandByPoint(Ds.min),wn.expandByPoint(Ds.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),Je.add(rs)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let p=0;p<n.count;p++)a[p]=new ut,l[p]=new ut;let c=new ut,h=new ut,d=new ut,f=new he,g=new he,w=new he,E=new ut,x=new ut;function u(p,v,m){c.fromBufferAttribute(n,p),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),f.fromBufferAttribute(r,p),g.fromBufferAttribute(r,v),w.fromBufferAttribute(r,m),h.sub(c),d.sub(c),g.sub(f),w.sub(f);let y=1/(g.x*w.y-w.x*g.y);isFinite(y)&&(E.copy(h).multiplyScalar(w.y).addScaledVector(d,-g.y).multiplyScalar(y),x.copy(d).multiplyScalar(g.x).addScaledVector(h,-w.x).multiplyScalar(y),a[p].add(E),a[v].add(E),a[m].add(E),l[p].add(x),l[v].add(x),l[m].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let p=0,v=S.length;p<v;++p){let m=S[p],y=m.start,R=m.count;for(let O=y,T=y+R;O<T;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new ut,_=new ut,L=new ut,P=new ut;function I(p){L.fromBufferAttribute(s,p),P.copy(L);let v=a[p];b.copy(v),b.sub(L.multiplyScalar(L.dot(v))).normalize(),_.crossVectors(P,v);let y=_.dot(l[p])<0?-1:1;o.setXYZW(p,b.x,b.y,b.z,y)}for(let p=0,v=S.length;p<v;++p){let m=S[p],y=m.start,R=m.count;for(let O=y,T=y+R;O<T;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new ut,r=new ut,o=new ut,a=new ut,l=new ut,c=new ut,h=new ut,d=new ut;if(t)for(let f=0,g=t.count;f<g;f+=3){let w=t.getX(f+0),E=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,w),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,w),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(w,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),g=0,w=0;for(let E=0,x=l.length;E<x;E++){a.isInterleavedBufferAttribute?g=l[E]*a.data.stride+a.offset:g=l[E]*h;for(let u=0;u<h;u++)f[w++]=c[g++]}return new Kt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new Me,Ti=new ds,br=new tn,Yc=new ut,Sr=new ut,wr=new ut,Er=new ut,Ca=new ut,Tr=new ut,Zc=new ut,Ar=new ut,_e=class extends Ve{constructor(t=new pe,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ca.fromBufferAttribute(d,t),o?Tr.addScaledVector(Ca,h):Tr.addScaledVector(Ca.sub(e),h))}e.add(Tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(br.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(br,Yc)===null||Ti.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let w=0,E=f.length;w<E;w++){let x=f[w],u=o[x.materialIndex],S=Math.max(x.start,g.start),b=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let _=S,L=b;_<L;_+=3){let P=a.getX(_),I=a.getX(_+1),p=a.getX(_+2);s=Rr(this,u,t,n,c,h,d,P,I,p),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let w=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let x=w,u=E;x<u;x+=3){let S=a.getX(x),b=a.getX(x+1),_=a.getX(x+2);s=Rr(this,o,t,n,c,h,d,S,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let w=0,E=f.length;w<E;w++){let x=f[w],u=o[x.materialIndex],S=Math.max(x.start,g.start),b=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let _=S,L=b;_<L;_+=3){let P=_,I=_+1,p=_+2;s=Rr(this,u,t,n,c,h,d,P,I,p),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let w=Math.max(0,g.start),E=Math.min(l.count,g.start+g.count);for(let x=w,u=E;x<u;x+=3){let S=x,b=x+1,_=x+2;s=Rr(this,o,t,n,c,h,d,S,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function zu(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Sr),i.getVertexPosition(l,wr),i.getVertexPosition(c,Er);let h=zu(i,t,e,n,Sr,wr,Er,Zc);if(h){let d=new ut;mi.getBarycoord(Zc,Sr,wr,Er,d),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,d,new he)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,d,new he)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,d,new ut),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ut,materialIndex:0};mi.getNormal(Sr,wr,Er,f.normal),h.face=f,h.barycoord=d}return h}var si=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,g=0;w("z","y","x",-1,-1,n,e,t,o,r,0),w("z","y","x",1,-1,n,e,-t,o,r,1),w("x","z","y",1,1,t,n,e,s,o,2),w("x","z","y",1,-1,t,n,-e,s,o,3),w("x","y","z",1,-1,t,e,n,s,r,4),w("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function w(E,x,u,S,b,_,L,P,I,p,v){let m=_/I,y=L/p,R=_/2,O=L/2,T=P/2,F=I+1,D=p+1,H=0,W=0,V=new ut;for(let Z=0;Z<D;Z++){let tt=Z*y-O;for(let N=0;N<F;N++){let q=N*m-R;V[E]=q*S,V[x]=tt*b,V[u]=T,c.push(V.x,V.y,V.z),V[E]=0,V[x]=0,V[u]=P>0?1:-1,h.push(V.x,V.y,V.z),d.push(N/I),d.push(1-Z/p),H+=1}}for(let Z=0;Z<p;Z++)for(let tt=0;tt<I;tt++){let N=f+tt+F*Z,q=f+tt+F*(Z+1),K=f+(tt+1)+F*(Z+1),et=f+(tt+1)+F*Z;l.push(N,q,et),l.push(q,K,et),W+=6}a.addGroup(g,W,v),g+=W,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Hi(i[e]);for(let s in n)t[s]=n[s]}return t}function Bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Mn={clone:Hi,merge:dn},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=Bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ws=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new ut,$c=new he,Jc=new he,ln=class extends Ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Jc),e.subVectors(Jc,$c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,Wr=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(os,as,t,e);s.layers=this.layers,this.add(s);let r=new ln(os,as,t,e);r.layers=this.layers,this.add(r);let o=new ln(os,as,t,e);o.layers=this.layers,this.add(o);let a=new ln(os,as,t,e);a.layers=this.layers,this.add(a);let l=new ln(os,as,t,e);l.layers=this.layers,this.add(l);let c=new ln(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},qs=class extends Qe{constructor(t=[],e=Oi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:oi});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===un&&(e.minFilter=Be),new Wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mn=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let E of t.hand.values()){let x=e.getJointPose(E,n),u=this._getHandJoint(c,E);x!==null&&(u.matrix.fromArray(x.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=x.radius),u.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,w=.005;c.inputState.pinching&&f>g+w?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-w&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Di=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jc=new ut,Kc=new be,Qc=new be,Vu=new ut,tl=new Me,Cr=new ut,Pa=new tn,el=new Me,Ia=new ds,Xs=class extends _e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ua,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingBox.expandByPoint(Cr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingSphere.expandByPoint(Cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(s),t.ray.intersectsSphere(Pa)!==!1&&(el.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(el),!(this.boundingBox!==null&&Ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ia)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ua?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bl?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kc.fromBufferAttribute(s.attributes.skinIndex,t),Qc.fromBufferAttribute(s.attributes.skinWeight,t),jc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qc.getComponent(r);if(o!==0){let a=Kc.getComponent(r);tl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vu.copy(jc).applyMatrix4(tl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ms=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nl=new Me,Gu=new Me,Ys=class i{constructor(t=[],e=[]){this.uuid=Ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Gu;nl.multiplyMatrices(a,e[r]),nl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new _n(e,t,t,nn,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ms),this.bones.push(o),this.boneInverses.push(new Me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ge=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new Me,il=new Me,Pr=[],sl=new Nn,Wu=new Me,Us=new _e,Ns=new tn,_i=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ge(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),sl.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(sl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Ns.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),il.multiplyMatrices(n,cs),Us.matrixWorld=il,Us.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){let l=Pr[o];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ge(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,Vn,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},La=new ut,qu=new ut,Xu=new de,zn=class{constructor(t=new ut(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xu.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new tn,Yu=new he(.5,.5),Ir=new ut,gs=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],g=r[7],w=r[8],E=r[9],x=r[10],u=r[11],S=r[12],b=r[13],_=r[14],L=r[15];if(s[0].setComponents(c-o,g-h,u-w,L-S).normalize(),s[1].setComponents(c+o,g+h,u+w,L+S).normalize(),s[2].setComponents(c+a,g+d,u+E,L+b).normalize(),s[3].setComponents(c-a,g-d,u-E,L-b).normalize(),n)s[4].setComponents(l,f,x,_).normalize(),s[5].setComponents(c-l,g-f,u-x,L-_).normalize();else if(s[4].setComponents(c-l,g-f,u-x,L-_).normalize(),e===Dn)s[5].setComponents(c+l,g+f,u+x,L+_).normalize();else if(e===Bs)s[5].setComponents(l,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=Yu.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rl=new Me,ka=new ds,Lr=new tn,Dr=new ut,Cn=class extends Ve{constructor(t=new pe,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;rl.copy(s).invert(),ka.copy(t.ray).applyMatrix4(rl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let w=f,E=g;w<E;w++){let x=c.getX(w);Dr.fromBufferAttribute(d,x),ol(Dr,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let w=f,E=g;w<E;w++)Dr.fromBufferAttribute(d,w),ol(Dr,w,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(i,t,e,n,s,r,o){let a=ka.distanceSqToPoint(i);if(a<e){let l=new ut;ka.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ui=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends Qe{constructor(t,e,n=kn,s,r,o,a=hn,l=hn,c,h=hs,d=1){if(h!==hs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zs=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vs=class i extends pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,g=2*d+f,w=n*2+r,E=s+1,x=new ut,u=new ut;for(let S=0;S<=w;S++){let b=0,_=0,L=0,P=0;if(S<=n){let v=S/n,m=v*Math.PI/2;_=-h-t*Math.cos(m),L=t*Math.sin(m),P=-t*Math.cos(m),b=v*d}else if(S<=n+r){let v=(S-n)/r;_=-h+v*e,L=t,P=0,b=d+v*f}else{let v=(S-n-r)/n,m=v*Math.PI/2;_=h+t*Math.sin(m),L=t*Math.cos(m),P=t*Math.sin(m),b=d+f+v*d}let I=Math.max(0,Math.min(1,b/g)),p=0;S===0?p=.5/s:S===w&&(p=-.5/s);for(let v=0;v<=s;v++){let m=v/s,y=m*Math.PI*2,R=Math.sin(y),O=Math.cos(y);u.x=-L*O,u.y=_,u.z=L*R,a.push(u.x,u.y,u.z),x.set(-L*O,P,L*R),x.normalize(),l.push(x.x,x.y,x.z),c.push(m+p,I)}if(S>0){let v=(S-1)*E;for(let m=0;m<s;m++){let y=v+m,R=v+m+1,O=S*E+m,T=S*E+m+1;o.push(y,R,O),o.push(R,T,O)}}}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var $s=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],g=[],w=0,E=[],x=n/2,u=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(g,2));function S(){let _=new ut,L=new ut,P=0,I=(e-t)/n;for(let p=0;p<=r;p++){let v=[],m=p/r,y=m*(e-t)+t;for(let R=0;R<=s;R++){let O=R/s,T=O*l+a,F=Math.sin(T),D=Math.cos(T);L.x=y*F,L.y=-m*n+x,L.z=y*D,d.push(L.x,L.y,L.z),_.set(F,I,D).normalize(),f.push(_.x,_.y,_.z),g.push(O,1-m),v.push(w++)}E.push(v)}for(let p=0;p<s;p++)for(let v=0;v<r;v++){let m=E[v][p],y=E[v+1][p],R=E[v+1][p+1],O=E[v][p+1];(t>0||v!==0)&&(h.push(m,y,O),P+=3),(e>0||v!==r-1)&&(h.push(y,R,O),P+=3)}c.addGroup(u,P,0),u+=P}function b(_){let L=w,P=new he,I=new ut,p=0,v=_===!0?t:e,m=_===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,x*m,0),f.push(0,m,0),g.push(.5,.5),w++;let y=w;for(let R=0;R<=s;R++){let T=R/s*l+a,F=Math.cos(T),D=Math.sin(T);I.x=v*D,I.y=x*m,I.z=v*F,d.push(I.x,I.y,I.z),f.push(0,m,0),P.x=F*.5+.5,P.y=D*.5*m+.5,g.push(P.x,P.y),w++}for(let R=0;R<s;R++){let O=L+R,T=y+R;_===!0?h.push(T,T+1,O):h.push(T+1,T,O),p+=3}c.addGroup(u,p,_===!0?1:2),u+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yr=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new ut,_=new ut,L=new ut;for(let P=0;P<e.length;P+=3)g(e[P+0],b),g(e[P+1],_),g(e[P+2],L),l(b,_,L,S)}function l(S,b,_,L){let P=L+1,I=[];for(let p=0;p<=P;p++){I[p]=[];let v=S.clone().lerp(_,p/P),m=b.clone().lerp(_,p/P),y=P-p;for(let R=0;R<=y;R++)R===0&&p===P?I[p][R]=v:I[p][R]=v.clone().lerp(m,R/y)}for(let p=0;p<P;p++)for(let v=0;v<2*(P-p)-1;v++){let m=Math.floor(v/2);v%2===0?(f(I[p][m+1]),f(I[p+1][m]),f(I[p][m])):(f(I[p][m+1]),f(I[p+1][m+1]),f(I[p+1][m]))}}function c(S){let b=new ut;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(S),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let S=new ut;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let _=x(S)/2/Math.PI+.5,L=u(S)/Math.PI+.5;o.push(_,1-L)}w(),d()}function d(){for(let S=0;S<o.length;S+=6){let b=o[S+0],_=o[S+2],L=o[S+4],P=Math.max(b,_,L),I=Math.min(b,_,L);P>.9&&I<.1&&(b<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function g(S,b){let _=S*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function w(){let S=new ut,b=new ut,_=new ut,L=new ut,P=new he,I=new he,p=new he;for(let v=0,m=0;v<r.length;v+=9,m+=6){S.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),P.set(o[m+0],o[m+1]),I.set(o[m+2],o[m+3]),p.set(o[m+4],o[m+5]),L.copy(S).add(b).add(_).divideScalar(3);let y=x(L);E(P,m+0,S,y),E(I,m+2,b,y),E(p,m+4,_,y)}}function E(S,b,_,L){L<0&&S.x===1&&(o[b]=S.x-1),_.x===0&&_.z===0&&(o[b]=L/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Js=class i extends Yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var js=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,g=[],w=[],E=[],x=[];for(let u=0;u<h;u++){let S=u*f-o;for(let b=0;b<c;b++){let _=b*d-r;w.push(_,-S,0),E.push(0,0,1),x.push(b/a),x.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){let b=S+c*u,_=S+c*(u+1),L=S+1+c*(u+1),P=S+1+c*u;g.push(b,_,P),g.push(_,L,P)}this.setIndex(g),this.setAttribute("position",new ke(w,3)),this.setAttribute("normal",new ke(E,3)),this.setAttribute("uv",new ke(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ri=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ut,f=new ut,g=[],w=[],E=[],x=[];for(let u=0;u<=n;u++){let S=[],b=u/n,_=0;u===0&&o===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){let P=L/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+b*a),w.push(d.x,d.y,d.z),f.copy(d).normalize(),E.push(f.x,f.y,f.z),x.push(P+_,1-b),S.push(c++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let b=h[u][S+1],_=h[u][S],L=h[u+1][S],P=h[u+1][S+1];(u!==0||o>0)&&g.push(b,_,P),(u!==n-1||l<Math.PI)&&g.push(_,L,P)}this.setIndex(g),this.setAttribute("position",new ke(w,3)),this.setAttribute("normal",new ke(E,3)),this.setAttribute("uv",new ke(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$r=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jr=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Na,endingEnd:Na}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fa:r=t,a=2*e-n;break;case za:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fa:o=t,l=2*n-e;break;case za:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,w=(n-e)/(s-e),E=w*w,x=E*w,u=-f*x+2*f*E-f*w,S=(1+f)*x+(-1.5-2*f)*E+(-.5+f)*w+1,b=(-1-g)*x+(1.5+g)*E+.5*w,_=g*x-g*E;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+S*o[c+L]+b*o[l+L]+_*o[d+L];return r}},jr=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Kr=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,g=d+n;for(let w=0;w!==n;++w){let E=e[d+w];if(E!==e[f+w]||E!==e[g+w]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Or;var yi=class extends En{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Fs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="color";var to=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ks=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends En{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Fs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],w=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return w}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},th=new io,so=class{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Da=new Me,al=new ut,cl=new ut,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;al.setFromMatrixPosition(t.matrixWorld),e.position.copy(al),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zi=class extends Ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Va=class extends Ha{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Va}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fn=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oc="\\[\\]\\.:\\/",$u=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",Ju="[^"+oc.replace("\\.","")+"]",ju=/((?:WC+[\/:])*)/.source.replace("WC",ac),Ku=/(WCOD+)?/.source.replace("WCOD",Ju),Qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),ef=new RegExp("^"+ju+Ku+Qu+tf+"$"),nf=["material","materials","bones","map"],Ga=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($u,"")}static parseTrackName(t){let e=ef.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Ga;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ig=new Float32Array(1);function cc(i,t,e,n){let s=sf(n);switch(e){case tc:return i*t;case Vn:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case nr:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case ec:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Ro:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Ao:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $o:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sf(i){switch(i){case An:case Ja:return{byteLength:1,components:1};case xs:case ja:case Hn:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case kn:case _o:case yn:return{byteLength:4,components:1};case Ka:case Qa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function of(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((g,w)=>g.start-w.start);let f=0;for(let g=1;g<d.length;g++){let w=d[f],E=d[g];E.start<=w.start+w.count+1?w.count=Math.max(w.count,E.start+E.count-w.start):(++f,d[f]=E)}d.length=f+1;for(let g=0,w=d.length;g<w;g++){let E=d[g];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,If=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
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
#endif`,rd=`struct PhysicalMaterial {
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
}`,od=`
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gd=`#if defined( USE_POINTS_UV )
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
#endif`,vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Sd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cd=`#ifdef USE_NORMALMAP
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
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qd=`float getShadowMask() {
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
}`,Xd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,Jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ap=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,wp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,Op=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:af,alphahash_pars_fragment:cf,alphamap_fragment:lf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:df,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:vf,beginnormal_vertex:xf,bsdfs:_f,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,cube_uv_reflection_fragment:If,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:zf,colorspace_pars_fragment:Bf,envmap_fragment:Of,envmap_common_pars_fragment:kf,envmap_pars_fragment:Hf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:Qf,envmap_vertex:Gf,fog_vertex:Wf,fog_pars_vertex:qf,fog_fragment:Xf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:$f,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:jf,lights_pars_begin:Kf,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:sd,lights_physical_pars_fragment:rd,lights_fragment_begin:od,lights_fragment_maps:ad,lights_fragment_end:cd,logdepthbuf_fragment:ld,logdepthbuf_pars_fragment:hd,logdepthbuf_pars_vertex:ud,logdepthbuf_vertex:fd,map_fragment:dd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:vd,metalnessmap_pars_fragment:xd,morphinstance_vertex:_d,morphcolor_vertex:yd,morphnormal_vertex:Md,morphtarget_pars_vertex:bd,morphtarget_vertex:Sd,normal_fragment_begin:wd,normal_fragment_maps:Ed,normal_pars_fragment:Td,normal_pars_vertex:Ad,normal_vertex:Rd,normalmap_pars_fragment:Cd,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Id,clearcoat_pars_fragment:Ld,iridescence_pars_fragment:Dd,opaque_fragment:Ud,packing:Nd,premultiplied_alpha_fragment:Fd,project_vertex:zd,dithering_fragment:Bd,dithering_pars_fragment:Od,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Vd,shadowmap_pars_vertex:Gd,shadowmap_vertex:Wd,shadowmask_pars_fragment:qd,skinbase_vertex:Xd,skinning_pars_vertex:Yd,skinning_vertex:Zd,skinnormal_vertex:$d,specularmap_fragment:Jd,specularmap_pars_fragment:jd,tonemapping_fragment:Kd,tonemapping_pars_fragment:Qd,transmission_fragment:tp,transmission_pars_fragment:ep,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:sp,worldpos_vertex:rp,background_vert:op,background_frag:ap,backgroundCube_vert:cp,backgroundCube_frag:lp,cube_vert:hp,cube_frag:up,depth_vert:fp,depth_frag:dp,distanceRGBA_vert:pp,distanceRGBA_frag:mp,equirect_vert:gp,equirect_frag:vp,linedashed_vert:xp,linedashed_frag:_p,meshbasic_vert:yp,meshbasic_frag:Mp,meshlambert_vert:bp,meshlambert_frag:Sp,meshmatcap_vert:wp,meshmatcap_frag:Ep,meshnormal_vert:Tp,meshnormal_frag:Ap,meshphong_vert:Rp,meshphong_frag:Cp,meshphysical_vert:Pp,meshphysical_frag:Ip,meshtoon_vert:Lp,meshtoon_frag:Dp,points_vert:Up,points_frag:Np,shadow_vert:Fp,shadow_frag:zp,sprite_vert:Bp,sprite_frag:Op},qt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Gn={basic:{uniforms:dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new le(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:dn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:dn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new le(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:dn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:dn([qt.points,qt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:dn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:dn([qt.common,qt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:dn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:dn([qt.sprite,qt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:dn([qt.common,qt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:dn([qt.lights,qt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Gn.physical={uniforms:dn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Qo={r:0,b:0,g:0},Vi=new Bn,kp=new Me;function Hp(i,t,e,n,s,r,o){let a=new le(0),l=r===!0?0:1,c,h,d=null,f=0,g=null;function w(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function E(b){let _=!1,L=w(b);L===null?u(a,l):L&&L.isColor&&(u(L,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,_){let L=w(_);L&&(L.isCubeTexture||L.mapping===tr)?(h===void 0&&(h=new _e(new si(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Hi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,I,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(_.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(Vi)),h.material.toneMapped=Ie.getTransfer(L.colorSpace)!==Ne,(d!==L||f!==L.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,f=L.version,g=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new _e(new js(2,2),new ye({name:"BackgroundMaterial",uniforms:Hi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(L.colorSpace)!==Ne,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||f!==L.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,d=L,f=L.version,g=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,_){b.getRGB(Qo,rc(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:E,addToRenderList:x,dispose:S}}function Vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(m,y,R,O,T){let F=!1,D=d(O,R,y);r!==D&&(r=D,c(r.object)),F=g(m,O,R,T),F&&w(m,O,R,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(m,y,R,O),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return i.createVertexArray()}function c(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function d(m,y,R){let O=R.wireframe===!0,T=n[m.id];T===void 0&&(T={},n[m.id]=T);let F=T[y.id];F===void 0&&(F={},T[y.id]=F);let D=F[O];return D===void 0&&(D=f(l()),F[O]=D),D}function f(m){let y=[],R=[],O=[];for(let T=0;T<e;T++)y[T]=0,R[T]=0,O[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:O,object:m,attributes:{},index:null}}function g(m,y,R,O){let T=r.attributes,F=y.attributes,D=0,H=R.getAttributes();for(let W in H)if(H[W].location>=0){let Z=T[W],tt=F[W];if(tt===void 0&&(W==="instanceMatrix"&&m.instanceMatrix&&(tt=m.instanceMatrix),W==="instanceColor"&&m.instanceColor&&(tt=m.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function w(m,y,R,O){let T={},F=y.attributes,D=0,H=R.getAttributes();for(let W in H)if(H[W].location>=0){let Z=F[W];Z===void 0&&(W==="instanceMatrix"&&m.instanceMatrix&&(Z=m.instanceMatrix),W==="instanceColor"&&m.instanceColor&&(Z=m.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),T[W]=tt,D++}r.attributes=T,r.attributesNum=D,r.index=O}function E(){let m=r.newAttributes;for(let y=0,R=m.length;y<R;y++)m[y]=0}function x(m){u(m,0)}function u(m,y){let R=r.newAttributes,O=r.enabledAttributes,T=r.attributeDivisors;R[m]=1,O[m]===0&&(i.enableVertexAttribArray(m),O[m]=1),T[m]!==y&&(i.vertexAttribDivisor(m,y),T[m]=y)}function S(){let m=r.newAttributes,y=r.enabledAttributes;for(let R=0,O=y.length;R<O;R++)y[R]!==m[R]&&(i.disableVertexAttribArray(R),y[R]=0)}function b(m,y,R,O,T,F,D){D===!0?i.vertexAttribIPointer(m,y,R,T,F):i.vertexAttribPointer(m,y,R,O,T,F)}function _(m,y,R,O){E();let T=O.attributes,F=R.getAttributes(),D=y.defaultAttributeValues;for(let H in F){let W=F[H];if(W.location>=0){let V=T[H];if(V===void 0&&(H==="instanceMatrix"&&m.instanceMatrix&&(V=m.instanceMatrix),H==="instanceColor"&&m.instanceColor&&(V=m.instanceColor)),V!==void 0){let Z=V.normalized,tt=V.itemSize,N=t.get(V);if(N===void 0)continue;let q=N.buffer,K=N.type,et=N.bytesPerElement,nt=K===i.INT||K===i.UNSIGNED_INT||V.gpuType===_o;if(V.isInterleavedBufferAttribute){let G=V.data,J=G.stride,it=V.offset;if(G.isInstancedInterleavedBuffer){for(let M=0;M<W.locationSize;M++)u(W.location+M,G.meshPerAttribute);m.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let M=0;M<W.locationSize;M++)x(W.location+M);i.bindBuffer(i.ARRAY_BUFFER,q);for(let M=0;M<W.locationSize;M++)b(W.location+M,tt/W.locationSize,K,Z,J*et,(it+tt/W.locationSize*M)*et,nt)}else{if(V.isInstancedBufferAttribute){for(let G=0;G<W.locationSize;G++)u(W.location+G,V.meshPerAttribute);m.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let G=0;G<W.locationSize;G++)x(W.location+G);i.bindBuffer(i.ARRAY_BUFFER,q);for(let G=0;G<W.locationSize;G++)b(W.location+G,tt/W.locationSize,K,Z,tt*et,tt/W.locationSize*G*et,nt)}}else if(D!==void 0){let Z=D[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(W.location,Z);break;case 3:i.vertexAttrib3fv(W.location,Z);break;case 4:i.vertexAttrib4fv(W.location,Z);break;default:i.vertexAttrib1fv(W.location,Z)}}}}S()}function L(){p();for(let m in n){let y=n[m];for(let R in y){let O=y[R];for(let T in O)h(O[T].object),delete O[T];delete y[R]}delete n[m]}}function P(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let R in y){let O=y[R];for(let T in O)h(O[T].object),delete O[T];delete y[R]}delete n[m.id]}function I(m){for(let y in n){let R=n[y];if(R[m.id]===void 0)continue;let O=R[m.id];for(let T in O)h(O[T].object),delete O[T];delete R[m.id]}}function p(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:p,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:E,enableAttribute:x,disableUnusedAttributes:S}}function Gp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let g=0;for(let w=0;w<d;w++)g+=h[w];e.update(g,n,1)}function l(c,h,d,f){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let w=0;w<c.length;w++)o(c[w],h[w],f[w]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let w=0;for(let E=0;E<d;E++)w+=h[E]*f[E];e.update(w,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let p=I===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==An&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==yn&&!p)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=w>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:x,maxAttributes:u,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:L,maxSamples:P}}function qp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){let w=d.clippingPlanes,E=d.clipIntersection,x=d.clipShadows,u=i.get(d);if(!s||w===null||w.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,b=S*4,_=u.clippingState||null;l.value=_,_=h(w,f,b,g);for(let L=0;L!==b;++L)_[L]=e[L];u.clippingState=_,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,g,w){let E=d!==null?d.length:0,x=null;if(E!==0){if(x=l.value,w!==!0||x===null){let u=g+E*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<u)&&(x=new Float32Array(u));for(let b=0,_=g;b!==E;++b,_+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}function Xp(i){let t=new WeakMap;function e(o,a){return a===go?o.mapping=Oi:a===vo&&(o.mapping=ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===vo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ss=4,eh=[.125,.215,.35,.446,.526,.582],qi=20,lc=new zi,nh=new le,hc=null,uc=0,fc=0,dc=!1,Wi=(1+Math.sqrt(5))/2,bs=1/Wi,ih=[new ut(-Wi,bs,0),new ut(Wi,bs,0),new ut(-bs,0,Wi),new ut(bs,0,Wi),new ut(0,Wi,-bs),new ut(0,Wi,bs),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],Yp=new ut,na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yp}=r;hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,fc),this._renderer.xr.enabled=dc,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Hn,format:nn,colorSpace:ni,depthBuffer:!1},s=sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=$p(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s,r){let l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,g=d.toneMapping;d.getClearColor(nh),d.toneMapping=ai,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let E=new Li({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new _e(new si,E),u=!1,S=t.background;S?S.isColor&&(E.color.copy(S),t.background=null,u=!0):(E.color.copy(nh),u=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let L=this._cubeSize;ta(s,_*L,b>2?L:0,L,L),d.setRenderTarget(s),u&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=g,d.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Oi||t.mapping===ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ih[(s-r-1)%ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new _e(this._lodPlanes[s],c),f=c.uniforms,g=this._sizeLods[n]-1,w=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*qi-1),E=r/w,x=isFinite(r)?1+Math.floor(h*E):qi;x>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${qi}`);let u=[],S=0;for(let I=0;I<qi;++I){let p=I/E,v=Math.exp(-p*p/2);u.push(v),I===0?S+=v:I<x&&(S+=2*v)}for(let I=0;I<u.length;I++)u[I]=u[I]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=w,f.mipInt.value=b-n;let _=this._sizeLods[s],L=3*_*(s>b-Ss?s-b+Ss:0),P=4*(this._cubeSize-_);ta(e,L,P,3*_,2*_),l.setRenderTarget(e),l.render(d,lc)}};function Zp(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+eh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ss?l=eh[o-i+Ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,w=6,E=3,x=2,u=1,S=new Float32Array(E*w*g),b=new Float32Array(x*w*g),_=new Float32Array(u*w*g);for(let P=0;P<g;P++){let I=P%3*2/3-1,p=P>2?0:-1,v=[I,p,0,I+2/3,p,0,I+2/3,p+1,0,I,p,0,I+2/3,p+1,0,I,p+1,0];S.set(v,E*w*P),b.set(f,x*w*P);let m=[P,P,P,P,P,P];_.set(m,u*w*P)}let L=new pe;L.setAttribute("position",new Kt(S,E)),L.setAttribute("uv",new Kt(b,x)),L.setAttribute("faceIndex",new Kt(_,u)),t.push(L),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sh(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $p(i,t,e){let n=new Float32Array(qi),s=new ut(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function rh(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function oh(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function Jp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===go||l===vo,h=l===Oi||l===ki;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new na(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let g=a.image;return c&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new na(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kp(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let w in f.attributes)t.remove(f.attributes[w]);f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER)}function c(d){let f=[],g=d.index,w=d.attributes.position,E=0;if(g!==null){let S=g.array;E=g.version;for(let b=0,_=S.length;b<_;b+=3){let L=S[b+0],P=S[b+1],I=S[b+2];f.push(L,P,P,I,I,L)}}else if(w!==void 0){let S=w.array;E=w.version;for(let b=0,_=S.length/3-1;b<_;b+=3){let L=b+0,P=b+1,I=b+2;f.push(L,P,P,I,I,L)}}else return;let x=new(sc(f)?Gs:Vs)(f,1);x.version=E;let u=r.get(d);u&&t.remove(u),r.set(d,x)}function h(d){let f=r.get(d);if(f){let g=d.index;g!==null&&f.version<g.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Qp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,g){i.drawElements(n,g,r,f*o),e.update(g,n,1)}function c(f,g,w){w!==0&&(i.drawElementsInstanced(n,g,r,f*o,w),e.update(g,n,w))}function h(f,g,w){if(w===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,w);let x=0;for(let u=0;u<w;u++)x+=g[u];e.update(x,n,1)}function d(f,g,w,E){if(w===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let u=0;u<f.length;u++)c(f[u]/o,g[u],E[u]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,E,0,w);let u=0;for(let S=0;S<w;S++)u+=g[S]*E[S];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function tm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function em(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,w=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;g===!0&&(b=1),w===!0&&(b=2),E===!0&&(b=3);let _=a.attributes.position.count*b,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let P=new Float32Array(_*L*4*d),I=new Ii(P,_,L,d);I.type=yn,I.needsUpdate=!0;let p=b*4;for(let m=0;m<d;m++){let y=x[m],R=u[m],O=S[m],T=_*L*4*m;for(let F=0;F<y.count;F++){let D=F*p;g===!0&&(s.fromBufferAttribute(y,F),P[T+D+0]=s.x,P[T+D+1]=s.y,P[T+D+2]=s.z,P[T+D+3]=0),w===!0&&(s.fromBufferAttribute(R,F),P[T+D+4]=s.x,P[T+D+5]=s.y,P[T+D+6]=s.z,P[T+D+7]=0),E===!0&&(s.fromBufferAttribute(O,F),P[T+D+8]=s.x,P[T+D+9]=s.y,P[T+D+10]=s.z,P[T+D+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new he(_,L)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let E=0;E<c.length;E++)g+=c[E];let w=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",w),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function nm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Eh=new Qe,ah=new Ni(1,1),Th=new Ii,Ah=new Gr,Rh=new qs,ch=[],lh=[],hh=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Ze(e,n)}}function cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Ze(e,n)}}function lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),Ze(e,n)}}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=nc,r=ah):r=Eh,e.setTexture2D(t||r,s)}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function bm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return dm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}function Sm(i,t){i.uniform1fv(this.addr,t)}function wm(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function Em(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function Tm(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function Am(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rm(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cm(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pm(i,t){i.uniform1iv(this.addr,t)}function Im(i,t){i.uniform2iv(this.addr,t)}function Lm(i,t){i.uniform3iv(this.addr,t)}function Dm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Nm(i,t){i.uniform2uiv(this.addr,t)}function Fm(i,t){i.uniform3uiv(this.addr,t)}function zm(i,t){i.uniform4uiv(this.addr,t)}function Bm(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eh,r[o])}function Om(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ah,r[o])}function km(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rh,r[o])}function Hm(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Th,r[o])}function Vm(i){switch(i){case 5126:return Sm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bm(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function Gm(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dh(e,c===void 0?new mc(a,i,t):new gc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new vc(a),dh(e,d)),e=d}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wm=37297,qm=0;function Xm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mh=new de;function Ym(i){Ie._getMatrix(mh,Ie.workingColorSpace,i);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case zs:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xm(i.getShaderSource(t),a)}else return r}function Zm(i,t){let e=Ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $m(i,t){let e;switch(t){case Il:e="Linear";break;case Ll:e="Reinhard";break;case Dl:e="Cineon";break;case Ul:e="ACESFilmic";break;case Fl:e="AgX";break;case zl:e="Neutral";break;case Nl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ea=new ut;function Jm(){Ie.getLuminanceCoefficients(ea);let i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Km(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function vh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(t0,n0)}var e0=new Map;function n0(i,t){let e=me[t];if(e===void 0){let n=e0.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xc(e)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(i0,s0)}function s0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function r0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ao?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function o0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oi:case ki:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ki:t="ENVMAP_MODE_REFRACTION";break}return t}function c0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Za:t="ENVMAP_BLENDING_MULTIPLY";break;case Cl:t="ENVMAP_BLENDING_MIX";break;case Pl:t="ENVMAP_BLENDING_ADD";break}return t}function l0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=r0(e),c=o0(e),h=a0(e),d=c0(e),f=l0(e),g=jm(e),w=Km(r),E=s.createProgram(),x,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ar).join(`
`),x.length>0&&(x+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ar).join(`
`),u.length>0&&(u+=`
`)):(x=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),u=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?me.tonemapping_pars_fragment:"",e.toneMapping!==ai?$m("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Zm("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=xc(o),o=vh(o,e),o=xh(o,e),a=xc(a),a=vh(a,e),a=xh(a,e),o=_h(o),a=_h(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,u=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=S+x+o,_=S+u+a,L=ph(s,s.VERTEX_SHADER,b),P=ph(s,s.FRAGMENT_SHADER,_);s.attachShader(E,L),s.attachShader(E,P),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function I(y){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(E)||"",O=s.getShaderInfoLog(L)||"",T=s.getShaderInfoLog(P)||"",F=R.trim(),D=O.trim(),H=T.trim(),W=!0,V=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,L,P);else{let Z=gh(s,L,"vertex"),tt=gh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+F+`
`+Z+`
`+tt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||H==="")&&(V=!1);V&&(y.diagnostics={runnable:W,programLog:F,vertexShader:{log:D,prefix:x},fragmentShader:{log:H,prefix:u}})}s.deleteShader(L),s.deleteShader(P),p=new ws(s,E),v=Qm(s,E)}let p;this.getUniforms=function(){return p===void 0&&I(this),p};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(E,Wm)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qm++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=L,this.fragmentShader=P,this}var u0=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=u0++,this.code=t,this.usedTimes=0}};function f0(i,t,e,n,s,r,o){let a=new ks,l=new _c,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,m,y,R,O){let T=R.fog,F=O.geometry,D=v.isMeshStandardMaterial?R.environment:null,H=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),W=H&&H.mapping===tr?H.image.height:null,V=w[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=Z!==void 0?Z.length:0,N=0;F.morphAttributes.position!==void 0&&(N=1),F.morphAttributes.normal!==void 0&&(N=2),F.morphAttributes.color!==void 0&&(N=3);let q,K,et,nt;if(V){let _t=Gn[V];q=_t.vertexShader,K=_t.fragmentShader}else q=v.vertexShader,K=v.fragmentShader,l.update(v),et=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);let G=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,M=O.isBatchedMesh===!0,k=!!v.map,U=!!v.matcap,A=!!H,Q=!!v.aoMap,st=!!v.lightMap,X=!!v.bumpMap,$=!!v.normalMap,Y=!!v.displacementMap,ct=!!v.emissiveMap,ht=!!v.metalnessMap,xt=!!v.roughnessMap,Tt=v.anisotropy>0,z=v.clearcoat>0,C=v.dispersion>0,ot=v.iridescence>0,pt=v.sheen>0,St=v.transmission>0,yt=Tt&&!!v.anisotropyMap,Qt=z&&!!v.clearcoatMap,Pt=z&&!!v.clearcoatNormalMap,te=z&&!!v.clearcoatRoughnessMap,at=ot&&!!v.iridescenceMap,Ft=ot&&!!v.iridescenceThicknessMap,It=pt&&!!v.sheenColorMap,wt=pt&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,Dt=!!v.specularColorMap,ne=!!v.specularIntensityMap,lt=St&&!!v.transmissionMap,Nt=St&&!!v.thicknessMap,Bt=!!v.gradientMap,Vt=!!v.alphaMap,Lt=v.alphaTest>0,Et=!!v.alphaHash,ee=!!v.extensions,rt=ai;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(rt=i.toneMapping);let gt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:K,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:M,batchingColor:M&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ni,alphaToCoverage:!!v.alphaToCoverage,map:k,matcap:U,envMap:A,envMapMode:A&&H.mapping,envMapCubeUVHeight:W,aoMap:Q,lightMap:st,bumpMap:X,normalMap:$,displacementMap:f&&Y,emissiveMap:ct,normalMapObjectSpace:$&&v.normalMapType===Gl,normalMapTangentSpace:$&&v.normalMapType===Vl,metalnessMap:ht,roughnessMap:xt,anisotropy:Tt,anisotropyMap:yt,clearcoat:z,clearcoatMap:Qt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:te,dispersion:C,iridescence:ot,iridescenceMap:at,iridescenceThicknessMap:Ft,sheen:pt,sheenColorMap:It,sheenRoughnessMap:wt,specularMap:Ht,specularColorMap:Dt,specularIntensityMap:ne,transmission:St,transmissionMap:lt,thicknessMap:Nt,gradientMap:Bt,opaque:v.transparent===!1&&v.blending===Ci&&v.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Lt,alphaHash:Et,combine:v.combine,mapUv:k&&E(v.map.channel),aoMapUv:Q&&E(v.aoMap.channel),lightMapUv:st&&E(v.lightMap.channel),bumpMapUv:X&&E(v.bumpMap.channel),normalMapUv:$&&E(v.normalMap.channel),displacementMapUv:Y&&E(v.displacementMap.channel),emissiveMapUv:ct&&E(v.emissiveMap.channel),metalnessMapUv:ht&&E(v.metalnessMap.channel),roughnessMapUv:xt&&E(v.roughnessMap.channel),anisotropyMapUv:yt&&E(v.anisotropyMap.channel),clearcoatMapUv:Qt&&E(v.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&E(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&E(v.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&E(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&E(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&E(v.sheenColorMap.channel),sheenRoughnessMapUv:wt&&E(v.sheenRoughnessMap.channel),specularMapUv:Ht&&E(v.specularMap.channel),specularColorMapUv:Dt&&E(v.specularColorMap.channel),specularIntensityMapUv:ne&&E(v.specularIntensityMap.channel),transmissionMapUv:lt&&E(v.transmissionMap.channel),thicknessMapUv:Nt&&E(v.thicknessMap.channel),alphaMapUv:Vt&&E(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($||Tt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(k||Vt),fog:!!T,useFog:v.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:N,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:k&&v.map.isVideoTexture===!0&&Ie.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:ct&&v.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||M)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function u(v){let m=[];if(v.shaderID?m.push(v.shaderID):(m.push(v.customVertexShaderID),m.push(v.customFragmentShaderID)),v.defines!==void 0)for(let y in v.defines)m.push(y),m.push(v.defines[y]);return v.isRawShaderMaterial===!1&&(S(m,v),b(m,v),m.push(i.outputColorSpace)),m.push(v.customProgramCacheKey),m.join()}function S(v,m){v.push(m.precision),v.push(m.outputColorSpace),v.push(m.envMapMode),v.push(m.envMapCubeUVHeight),v.push(m.mapUv),v.push(m.alphaMapUv),v.push(m.lightMapUv),v.push(m.aoMapUv),v.push(m.bumpMapUv),v.push(m.normalMapUv),v.push(m.displacementMapUv),v.push(m.emissiveMapUv),v.push(m.metalnessMapUv),v.push(m.roughnessMapUv),v.push(m.anisotropyMapUv),v.push(m.clearcoatMapUv),v.push(m.clearcoatNormalMapUv),v.push(m.clearcoatRoughnessMapUv),v.push(m.iridescenceMapUv),v.push(m.iridescenceThicknessMapUv),v.push(m.sheenColorMapUv),v.push(m.sheenRoughnessMapUv),v.push(m.specularMapUv),v.push(m.specularColorMapUv),v.push(m.specularIntensityMapUv),v.push(m.transmissionMapUv),v.push(m.thicknessMapUv),v.push(m.combine),v.push(m.fogExp2),v.push(m.sizeAttenuation),v.push(m.morphTargetsCount),v.push(m.morphAttributeCount),v.push(m.numDirLights),v.push(m.numPointLights),v.push(m.numSpotLights),v.push(m.numSpotLightMaps),v.push(m.numHemiLights),v.push(m.numRectAreaLights),v.push(m.numDirLightShadows),v.push(m.numPointLightShadows),v.push(m.numSpotLightShadows),v.push(m.numSpotLightShadowsWithMaps),v.push(m.numLightProbes),v.push(m.shadowMapType),v.push(m.toneMapping),v.push(m.numClippingPlanes),v.push(m.numClipIntersection),v.push(m.depthPacking)}function b(v,m){a.disableAll(),m.supportsVertexTextures&&a.enable(0),m.instancing&&a.enable(1),m.instancingColor&&a.enable(2),m.instancingMorph&&a.enable(3),m.matcap&&a.enable(4),m.envMap&&a.enable(5),m.normalMapObjectSpace&&a.enable(6),m.normalMapTangentSpace&&a.enable(7),m.clearcoat&&a.enable(8),m.iridescence&&a.enable(9),m.alphaTest&&a.enable(10),m.vertexColors&&a.enable(11),m.vertexAlphas&&a.enable(12),m.vertexUv1s&&a.enable(13),m.vertexUv2s&&a.enable(14),m.vertexUv3s&&a.enable(15),m.vertexTangents&&a.enable(16),m.anisotropy&&a.enable(17),m.alphaHash&&a.enable(18),m.batching&&a.enable(19),m.dispersion&&a.enable(20),m.batchingColor&&a.enable(21),m.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let m=w[v.type],y;if(m){let R=Gn[m];y=Mn.clone(R.uniforms)}else y=v.uniforms;return y}function L(v,m){let y;for(let R=0,O=h.length;R<O;R++){let T=h[R];if(T.cacheKey===m){y=T,++y.usedTimes;break}}return y===void 0&&(y=new h0(i,m,v,r),h.push(y)),y}function P(v){if(--v.usedTimes===0){let m=h.indexOf(v);h[m]=h[h.length-1],h.pop(),v.destroy()}}function I(v){l.remove(v)}function p(){l.dispose()}return{getParameters:x,getProgramCacheKey:u,getUniforms:_,acquireProgram:L,releaseProgram:P,releaseShaderCache:I,programs:h,dispose:p}}function d0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,g,w,E,x){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:w,renderOrder:d.renderOrder,z:E,group:x},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=w,u.renderOrder=d.renderOrder,u.z=E,u.group=x),t++,u}function a(d,f,g,w,E,x){let u=o(d,f,g,w,E,x);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):e.push(u)}function l(d,f,g,w,E,x){let u=o(d,f,g,w,E,x);g.transmission>0?n.unshift(u):g.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||p0),n.length>1&&n.sort(f||Mh),s.length>1&&s.sort(f||Mh)}function h(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function m0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bh,i.set(n,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ut,color:new le};break;case"SpotLight":e={position:new ut,direction:new ut,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ut,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ut,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return i[t.id]=e,e}}}function v0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x0=0;function _0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y0(i){let t=new g0,e=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ut);let s=new ut,r=new Me,o=new Me;function a(c){let h=0,d=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let g=0,w=0,E=0,x=0,u=0,S=0,b=0,_=0,L=0,P=0,I=0;c.sort(_0);for(let v=0,m=c.length;v<m;v++){let y=c[v],R=y.color,O=y.intensity,T=y.distance,F=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=R.r*O,d+=R.g*O,f+=R.b*O;else if(y.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(y.sh.coefficients[D],O);I++}else if(y.isDirectionalLight){let D=t.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let H=y.shadow,W=e.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=y.shadow.matrix,S++}n.directional[g]=D,g++}else if(y.isSpotLight){let D=t.get(y);D.position.setFromMatrixPosition(y.matrixWorld),D.color.copy(R).multiplyScalar(O),D.distance=T,D.coneCos=Math.cos(y.angle),D.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),D.decay=y.decay,n.spot[E]=D;let H=y.shadow;if(y.map&&(n.spotLightMap[L]=y.map,L++,H.updateMatrices(y),y.castShadow&&P++),n.spotLightMatrix[E]=H.matrix,y.castShadow){let W=e.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.spotShadow[E]=W,n.spotShadowMap[E]=F,_++}E++}else if(y.isRectAreaLight){let D=t.get(y);D.color.copy(R).multiplyScalar(O),D.halfWidth.set(y.width*.5,0,0),D.halfHeight.set(0,y.height*.5,0),n.rectArea[x]=D,x++}else if(y.isPointLight){let D=t.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),D.distance=y.distance,D.decay=y.decay,y.castShadow){let H=y.shadow,W=e.get(y);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,n.pointShadow[w]=W,n.pointShadowMap[w]=F,n.pointShadowMatrix[w]=y.shadow.matrix,b++}n.point[w]=D,w++}else if(y.isHemisphereLight){let D=t.get(y);D.skyColor.copy(y.color).multiplyScalar(O),D.groundColor.copy(y.groundColor).multiplyScalar(O),n.hemi[u]=D,u++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let p=n.hash;(p.directionalLength!==g||p.pointLength!==w||p.spotLength!==E||p.rectAreaLength!==x||p.hemiLength!==u||p.numDirectionalShadows!==S||p.numPointShadows!==b||p.numSpotShadows!==_||p.numSpotMaps!==L||p.numLightProbes!==I)&&(n.directional.length=g,n.spot.length=E,n.rectArea.length=x,n.point.length=w,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,p.directionalLength=g,p.pointLength=w,p.spotLength=E,p.rectAreaLength=x,p.hemiLength=u,p.numDirectionalShadows=S,p.numPointShadows=b,p.numSpotShadows=_,p.numSpotMaps=L,p.numLightProbes=I,n.version=x0++)}function l(c,h){let d=0,f=0,g=0,w=0,E=0,x=h.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){let b=c[u];if(b.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(b.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),g++}else if(b.isRectAreaLight){let _=n.rectArea[w];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),w++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let _=n.hemi[E];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),E++}}}return{setup:a,setupView:l,state:n}}function Sh(i){let t=new y0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sh(i),t.set(s,[a])):r>=o.length?(a=new Sh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function w0(i,t,e){let n=new gs,s=new he,r=new he,o=new be,a=new Zr({depthPacking:Hl}),l=new $r,c={},h=e.maxTextureSize,d={[ti]:en,[en]:ti,[Tn]:Tn},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:b0,fragmentShader:S0}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let w=new pe;w.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new _e(w,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let u=this.type;this.render=function(P,I,p){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;let v=i.getRenderTarget(),m=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),R=i.state;R.setBlending(oi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=u!==On&&this.type===On,T=u===On&&this.type!==On;for(let F=0,D=P.length;F<D;F++){let H=P[F],W=H.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let V=W.getFrameExtents();if(s.multiply(V),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,W.mapSize.y=r.y)),W.map===null||O===!0||T===!0){let tt=this.type!==On?{minFilter:hn,magFilter:hn}:{};W.map!==null&&W.map.dispose(),W.map=new gn(s.x,s.y,tt),W.map.texture.name=H.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Z=W.getViewportCount();for(let tt=0;tt<Z;tt++){let N=W.getViewport(tt);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),R.viewport(o),W.updateMatrices(H,tt),n=W.getFrustum(),_(I,p,W.camera,H,this.type)}W.isPointLightShadow!==!0&&this.type===On&&S(W,p),W.needsUpdate=!1}u=this.type,x.needsUpdate=!1,i.setRenderTarget(v,m,y)};function S(P,I){let p=t.update(E);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(I,null,p,f,E,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(I,null,p,g,E,null)}function b(P,I,p,v){let m=null,y=p.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(y!==void 0)m=y;else if(m=p.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let R=m.uuid,O=I.uuid,T=c[R];T===void 0&&(T={},c[R]=T);let F=T[O];F===void 0&&(F=m.clone(),T[O]=F,I.addEventListener("dispose",L)),m=F}if(m.visible=I.visible,m.wireframe=I.wireframe,v===On?m.side=I.shadowSide!==null?I.shadowSide:I.side:m.side=I.shadowSide!==null?I.shadowSide:d[I.side],m.alphaMap=I.alphaMap,m.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,m.map=I.map,m.clipShadows=I.clipShadows,m.clippingPlanes=I.clippingPlanes,m.clipIntersection=I.clipIntersection,m.displacementMap=I.displacementMap,m.displacementScale=I.displacementScale,m.displacementBias=I.displacementBias,m.wireframeLinewidth=I.wireframeLinewidth,m.linewidth=I.linewidth,p.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let R=i.properties.get(m);R.light=p}return m}function _(P,I,p,v,m){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&m===On)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,P.matrixWorld);let O=t.update(P),T=P.material;if(Array.isArray(T)){let F=O.groups;for(let D=0,H=F.length;D<H;D++){let W=F[D],V=T[W.materialIndex];if(V&&V.visible){let Z=b(P,V,v,m);P.onBeforeShadow(i,P,I,p,O,Z,W),i.renderBufferDirect(p,null,O,Z,P,W),P.onAfterShadow(i,P,I,p,O,Z,W)}}}else if(T.visible){let F=b(P,T,v,m);P.onBeforeShadow(i,P,I,p,O,F,null),i.renderBufferDirect(p,null,O,F,P,null),P.onAfterShadow(i,P,I,p,O,F,null)}}let R=P.children;for(let O=0,T=R.length;O<T;O++)_(R[O],I,p,v,m)}function L(P){P.target.removeEventListener("dispose",L);for(let p in c){let v=c[p],m=P.target.uuid;m in v&&(v[m].dispose(),delete v[m])}}}var E0={[co]:lo,[ho]:po,[uo]:mo,[Pi]:fo,[lo]:co,[po]:ho,[mo]:uo,[fo]:Pi};function T0(i,t){function e(){let lt=!1,Nt=new be,Bt=null,Vt=new be(0,0,0,0);return{setMask:function(Lt){Bt!==Lt&&!lt&&(i.colorMask(Lt,Lt,Lt,Lt),Bt=Lt)},setLocked:function(Lt){lt=Lt},setClear:function(Lt,Et,ee,rt,gt){gt===!0&&(Lt*=rt,Et*=rt,ee*=rt),Nt.set(Lt,Et,ee,rt),Vt.equals(Nt)===!1&&(i.clearColor(Lt,Et,ee,rt),Vt.copy(Nt))},reset:function(){lt=!1,Bt=null,Vt.set(-1,0,0,0)}}}function n(){let lt=!1,Nt=!1,Bt=null,Vt=null,Lt=null;return{setReversed:function(Et){if(Nt!==Et){let ee=t.get("EXT_clip_control");Et?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),Nt=Et;let rt=Lt;Lt=null,this.setClear(rt)}},getReversed:function(){return Nt},setTest:function(Et){Et?G(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Et){Bt!==Et&&!lt&&(i.depthMask(Et),Bt=Et)},setFunc:function(Et){if(Nt&&(Et=E0[Et]),Vt!==Et){switch(Et){case co:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Et}},setLocked:function(Et){lt=Et},setClear:function(Et){Lt!==Et&&(Nt&&(Et=1-Et),i.clearDepth(Et),Lt=Et)},reset:function(){lt=!1,Bt=null,Vt=null,Lt=null,Nt=!1}}}function s(){let lt=!1,Nt=null,Bt=null,Vt=null,Lt=null,Et=null,ee=null,rt=null,gt=null;return{setTest:function(_t){lt||(_t?G(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(_t){Nt!==_t&&!lt&&(i.stencilMask(_t),Nt=_t)},setFunc:function(_t,Rt,Ct){(Bt!==_t||Vt!==Rt||Lt!==Ct)&&(i.stencilFunc(_t,Rt,Ct),Bt=_t,Vt=Rt,Lt=Ct)},setOp:function(_t,Rt,Ct){(Et!==_t||ee!==Rt||rt!==Ct)&&(i.stencilOp(_t,Rt,Ct),Et=_t,ee=Rt,rt=Ct)},setLocked:function(_t){lt=_t},setClear:function(_t){gt!==_t&&(i.clearStencil(_t),gt=_t)},reset:function(){lt=!1,Nt=null,Bt=null,Vt=null,Lt=null,Et=null,ee=null,rt=null,gt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,g=[],w=null,E=!1,x=null,u=null,S=null,b=null,_=null,L=null,P=null,I=new le(0,0,0),p=0,v=!1,m=null,y=null,R=null,O=null,T=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=H>=2);let V=null,Z={},tt=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),q=new be().fromArray(tt),K=new be().fromArray(N);function et(lt,Nt,Bt,Vt){let Lt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(lt,Et),i.texParameteri(lt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(lt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<Bt;ee++)lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Nt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Et}let nt={};nt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Pi),X(!1),$(Wa),G(i.CULL_FACE),Q(oi);function G(lt){h[lt]!==!0&&(i.enable(lt),h[lt]=!0)}function J(lt){h[lt]!==!1&&(i.disable(lt),h[lt]=!1)}function it(lt,Nt){return d[lt]!==Nt?(i.bindFramebuffer(lt,Nt),d[lt]=Nt,lt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Nt),lt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function M(lt,Nt){let Bt=g,Vt=!1;if(lt){Bt=f.get(Nt),Bt===void 0&&(Bt=[],f.set(Nt,Bt));let Lt=lt.textures;if(Bt.length!==Lt.length||Bt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,ee=Lt.length;Et<ee;Et++)Bt[Et]=i.COLOR_ATTACHMENT0+Et;Bt.length=Lt.length,Vt=!0}}else Bt[0]!==i.BACK&&(Bt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Bt)}function k(lt){return w!==lt?(i.useProgram(lt),w=lt,!0):!1}let U={[vi]:i.FUNC_ADD,[fl]:i.FUNC_SUBTRACT,[dl]:i.FUNC_REVERSE_SUBTRACT};U[pl]=i.MIN,U[ml]=i.MAX;let A={[gl]:i.ZERO,[vl]:i.ONE,[xl]:i.SRC_COLOR,[Fr]:i.SRC_ALPHA,[wl]:i.SRC_ALPHA_SATURATE,[bl]:i.DST_COLOR,[yl]:i.DST_ALPHA,[_l]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[Sl]:i.ONE_MINUS_DST_COLOR,[Ml]:i.ONE_MINUS_DST_ALPHA,[El]:i.CONSTANT_COLOR,[Tl]:i.ONE_MINUS_CONSTANT_COLOR,[Al]:i.CONSTANT_ALPHA,[Rl]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(lt,Nt,Bt,Vt,Lt,Et,ee,rt,gt,_t){if(lt===oi){E===!0&&(J(i.BLEND),E=!1);return}if(E===!1&&(G(i.BLEND),E=!0),lt!==ul){if(lt!==x||_t!==v){if((u!==vi||_!==vi)&&(i.blendEquation(i.FUNC_ADD),u=vi,_=vi),_t)switch(lt){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",lt);break}else switch(lt){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",lt);break}S=null,b=null,L=null,P=null,I.set(0,0,0),p=0,x=lt,v=_t}return}Lt=Lt||Nt,Et=Et||Bt,ee=ee||Vt,(Nt!==u||Lt!==_)&&(i.blendEquationSeparate(U[Nt],U[Lt]),u=Nt,_=Lt),(Bt!==S||Vt!==b||Et!==L||ee!==P)&&(i.blendFuncSeparate(A[Bt],A[Vt],A[Et],A[ee]),S=Bt,b=Vt,L=Et,P=ee),(rt.equals(I)===!1||gt!==p)&&(i.blendColor(rt.r,rt.g,rt.b,gt),I.copy(rt),p=gt),x=lt,v=!1}function st(lt,Nt){lt.side===Tn?J(i.CULL_FACE):G(i.CULL_FACE);let Bt=lt.side===en;Nt&&(Bt=!Bt),X(Bt),lt.blending===Ci&&lt.transparent===!1?Q(oi):Q(lt.blending,lt.blendEquation,lt.blendSrc,lt.blendDst,lt.blendEquationAlpha,lt.blendSrcAlpha,lt.blendDstAlpha,lt.blendColor,lt.blendAlpha,lt.premultipliedAlpha),o.setFunc(lt.depthFunc),o.setTest(lt.depthTest),o.setMask(lt.depthWrite),r.setMask(lt.colorWrite);let Vt=lt.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(lt.stencilWriteMask),a.setFunc(lt.stencilFunc,lt.stencilRef,lt.stencilFuncMask),a.setOp(lt.stencilFail,lt.stencilZFail,lt.stencilZPass)),ct(lt.polygonOffset,lt.polygonOffsetFactor,lt.polygonOffsetUnits),lt.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(lt){m!==lt&&(lt?i.frontFace(i.CW):i.frontFace(i.CCW),m=lt)}function $(lt){lt!==ll?(G(i.CULL_FACE),lt!==y&&(lt===Wa?i.cullFace(i.BACK):lt===hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),y=lt}function Y(lt){lt!==R&&(D&&i.lineWidth(lt),R=lt)}function ct(lt,Nt,Bt){lt?(G(i.POLYGON_OFFSET_FILL),(O!==Nt||T!==Bt)&&(i.polygonOffset(Nt,Bt),O=Nt,T=Bt)):J(i.POLYGON_OFFSET_FILL)}function ht(lt){lt?G(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function xt(lt){lt===void 0&&(lt=i.TEXTURE0+F-1),V!==lt&&(i.activeTexture(lt),V=lt)}function Tt(lt,Nt,Bt){Bt===void 0&&(V===null?Bt=i.TEXTURE0+F-1:Bt=V);let Vt=Z[Bt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Z[Bt]=Vt),(Vt.type!==lt||Vt.texture!==Nt)&&(V!==Bt&&(i.activeTexture(Bt),V=Bt),i.bindTexture(lt,Nt||nt[lt]),Vt.type=lt,Vt.texture=Nt)}function z(){let lt=Z[V];lt!==void 0&&lt.type!==void 0&&(i.bindTexture(lt.type,null),lt.type=void 0,lt.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function pt(){try{i.texSubImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function St(){try{i.texSubImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Pt(){try{i.texStorage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function te(){try{i.texStorage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function at(){try{i.texImage2D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function Ft(){try{i.texImage3D(...arguments)}catch(lt){console.error("THREE.WebGLState:",lt)}}function It(lt){q.equals(lt)===!1&&(i.scissor(lt.x,lt.y,lt.z,lt.w),q.copy(lt))}function wt(lt){K.equals(lt)===!1&&(i.viewport(lt.x,lt.y,lt.z,lt.w),K.copy(lt))}function Ht(lt,Nt){let Bt=c.get(Nt);Bt===void 0&&(Bt=new WeakMap,c.set(Nt,Bt));let Vt=Bt.get(lt);Vt===void 0&&(Vt=i.getUniformBlockIndex(Nt,lt.name),Bt.set(lt,Vt))}function Dt(lt,Nt){let Vt=c.get(Nt).get(lt);l.get(Nt)!==Vt&&(i.uniformBlockBinding(Nt,Vt,lt.__bindingPointIndex),l.set(Nt,Vt))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,Z={},d={},f=new WeakMap,g=[],w=null,E=!1,x=null,u=null,S=null,b=null,_=null,L=null,P=null,I=new le(0,0,0),p=0,v=!1,m=null,y=null,R=null,O=null,T=null,q.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:J,bindFramebuffer:it,drawBuffers:M,useProgram:k,setBlending:Q,setMaterial:st,setFlipSided:X,setCullFace:$,setLineWidth:Y,setPolygonOffset:ct,setScissorTest:ht,activeTexture:xt,bindTexture:Tt,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:ot,texImage2D:at,texImage3D:Ft,updateUBOMapping:Ht,uniformBlockBinding:Dt,texStorage2D:Pt,texStorage3D:te,texSubImage2D:pt,texSubImage3D:St,compressedTexSubImage2D:yt,compressedTexSubImage3D:Qt,scissor:It,viewport:wt,reset:ne}}function A0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(z,C){return g?new OffscreenCanvas(z,C):Os("canvas")}function E(z,C,ot){let pt=1,St=Tt(z);if((St.width>ot||St.height>ot)&&(pt=ot/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let yt=Math.floor(pt*St.width),Qt=Math.floor(pt*St.height);d===void 0&&(d=w(yt,Qt));let Pt=C?w(yt,Qt):d;return Pt.width=yt,Pt.height=Qt,Pt.getContext("2d").drawImage(z,0,0,yt,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+yt+"x"+Qt+")."),Pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),z;return z}function x(z){return z.generateMipmaps}function u(z){i.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,C,ot,pt,St=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let yt=C;if(C===i.RED&&(ot===i.FLOAT&&(yt=i.R32F),ot===i.HALF_FLOAT&&(yt=i.R16F),ot===i.UNSIGNED_BYTE&&(yt=i.R8)),C===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.R8UI),ot===i.UNSIGNED_SHORT&&(yt=i.R16UI),ot===i.UNSIGNED_INT&&(yt=i.R32UI),ot===i.BYTE&&(yt=i.R8I),ot===i.SHORT&&(yt=i.R16I),ot===i.INT&&(yt=i.R32I)),C===i.RG&&(ot===i.FLOAT&&(yt=i.RG32F),ot===i.HALF_FLOAT&&(yt=i.RG16F),ot===i.UNSIGNED_BYTE&&(yt=i.RG8)),C===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RG16UI),ot===i.UNSIGNED_INT&&(yt=i.RG32UI),ot===i.BYTE&&(yt=i.RG8I),ot===i.SHORT&&(yt=i.RG16I),ot===i.INT&&(yt=i.RG32I)),C===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),ot===i.UNSIGNED_INT&&(yt=i.RGB32UI),ot===i.BYTE&&(yt=i.RGB8I),ot===i.SHORT&&(yt=i.RGB16I),ot===i.INT&&(yt=i.RGB32I)),C===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(yt=i.RGBA32UI),ot===i.BYTE&&(yt=i.RGBA8I),ot===i.SHORT&&(yt=i.RGBA16I),ot===i.INT&&(yt=i.RGBA32I)),C===i.RGB&&(ot===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),C===i.RGBA){let Qt=St?zs:Ie.getTransfer(pt);ot===i.FLOAT&&(yt=i.RGBA32F),ot===i.HALF_FLOAT&&(yt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(yt=Qt===Ne?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function _(z,C){let ot;return z?C===null||C===kn||C===_s?ot=i.DEPTH24_STENCIL8:C===yn?ot=i.DEPTH32F_STENCIL8:C===xs&&(ot=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===kn||C===_s?ot=i.DEPTH_COMPONENT24:C===yn?ot=i.DEPTH_COMPONENT32F:C===xs&&(ot=i.DEPTH_COMPONENT16),ot}function L(z,C){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==hn&&z.minFilter!==Be?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function P(z){let C=z.target;C.removeEventListener("dispose",P),p(C),C.isVideoTexture&&h.delete(C)}function I(z){let C=z.target;C.removeEventListener("dispose",I),m(C)}function p(z){let C=n.get(z);if(C.__webglInit===void 0)return;let ot=z.source,pt=f.get(ot);if(pt){let St=pt[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&v(z),Object.keys(pt).length===0&&f.delete(ot)}n.remove(z)}function v(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let ot=z.source,pt=f.get(ot);delete pt[C.__cacheKey],o.memory.textures--}function m(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(C.__webglFramebuffer[pt]))for(let St=0;St<C.__webglFramebuffer[pt].length;St++)i.deleteFramebuffer(C.__webglFramebuffer[pt][St]);else i.deleteFramebuffer(C.__webglFramebuffer[pt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[pt])}else{if(Array.isArray(C.__webglFramebuffer))for(let pt=0;pt<C.__webglFramebuffer.length;pt++)i.deleteFramebuffer(C.__webglFramebuffer[pt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pt=0;pt<C.__webglColorRenderbuffer.length;pt++)C.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[pt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ot=z.textures;for(let pt=0,St=ot.length;pt<St;pt++){let yt=n.get(ot[pt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ot[pt])}n.remove(z)}let y=0;function R(){y=0}function O(){let z=y;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),y+=1,z}function T(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function F(z,C){let ot=n.get(z);if(z.isVideoTexture&&ht(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ot.__version!==z.version){let pt=z.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(ot,z,C);return}}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+C)}function D(z,C){let ot=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){nt(ot,z,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+C)}function H(z,C){let ot=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){nt(ot,z,C);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+C)}function W(z,C){let ot=n.get(z);if(z.version>0&&ot.__version!==z.version){G(ot,z,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+C)}let V={[ei]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},Z={[hn]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},tt={[Wl]:i.NEVER,[Jl]:i.ALWAYS,[ql]:i.LESS,[nc]:i.LEQUAL,[Xl]:i.EQUAL,[$l]:i.GEQUAL,[Yl]:i.GREATER,[Zl]:i.NOTEQUAL};function N(z,C){if(C.type===yn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Be||C.magFilter===xo||C.magFilter===er||C.magFilter===un||C.minFilter===Be||C.minFilter===xo||C.minFilter===er||C.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,V[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,V[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,V[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Z[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hn||C.minFilter!==er&&C.minFilter!==un||C.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function q(z,C){let ot=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",P));let pt=C.source,St=f.get(pt);St===void 0&&(St={},f.set(pt,St));let yt=T(C);if(yt!==z.__cacheKey){St[yt]===void 0&&(St[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),St[yt].usedTimes++;let Qt=St[z.__cacheKey];Qt!==void 0&&(St[z.__cacheKey].usedTimes--,Qt.usedTimes===0&&v(C)),z.__cacheKey=yt,z.__webglTexture=St[yt].texture}return ot}function K(z,C,ot){return Math.floor(Math.floor(z/ot)/C)}function et(z,C,ot,pt){let yt=z.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ot,pt,C.data);else{yt.sort((Ft,It)=>Ft.start-It.start);let Qt=0;for(let Ft=1;Ft<yt.length;Ft++){let It=yt[Qt],wt=yt[Ft],Ht=It.start+It.count,Dt=K(wt.start,C.width,4),ne=K(It.start,C.width,4);wt.start<=Ht+1&&Dt===ne&&K(wt.start+wt.count-1,C.width,4)===Dt?It.count=Math.max(It.count,wt.start+wt.count-It.start):(++Qt,yt[Qt]=wt)}yt.length=Qt+1;let Pt=i.getParameter(i.UNPACK_ROW_LENGTH),te=i.getParameter(i.UNPACK_SKIP_PIXELS),at=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ft=0,It=yt.length;Ft<It;Ft++){let wt=yt[Ft],Ht=Math.floor(wt.start/4),Dt=Math.ceil(wt.count/4),ne=Ht%C.width,lt=Math.floor(Ht/C.width),Nt=Dt,Bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(i.TEXTURE_2D,0,ne,lt,Nt,Bt,ot,pt,C.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function nt(z,C,ot){let pt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=i.TEXTURE_3D);let St=q(z,C),yt=C.source;e.bindTexture(pt,z.__webglTexture,i.TEXTURE0+ot);let Qt=n.get(yt);if(yt.version!==Qt.__version||St===!0){e.activeTexture(i.TEXTURE0+ot);let Pt=Ie.getPrimaries(Ie.workingColorSpace),te=C.colorSpace===fn?null:Ie.getPrimaries(C.colorSpace),at=C.colorSpace===fn||Pt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ft=E(C.image,!1,s.maxTextureSize);Ft=xt(C,Ft);let It=r.convert(C.format,C.colorSpace),wt=r.convert(C.type),Ht=b(C.internalFormat,It,wt,C.colorSpace,C.isVideoTexture);N(pt,C);let Dt,ne=C.mipmaps,lt=C.isVideoTexture!==!0,Nt=Qt.__version===void 0||St===!0,Bt=yt.dataReady,Vt=L(C,Ft);if(C.isDepthTexture)Ht=_(C.format===ys,C.type),Nt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,Ht,Ft.width,Ft.height):e.texImage2D(i.TEXTURE_2D,0,Ht,Ft.width,Ft.height,0,It,wt,null));else if(C.isDataTexture)if(ne.length>0){lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,Vt,Ht,ne[0].width,ne[0].height);for(let Lt=0,Et=ne.length;Lt<Et;Lt++)Dt=ne[Lt],lt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Dt.width,Dt.height,It,wt,Dt.data):e.texImage2D(i.TEXTURE_2D,Lt,Ht,Dt.width,Dt.height,0,It,wt,Dt.data);C.generateMipmaps=!1}else lt?(Nt&&e.texStorage2D(i.TEXTURE_2D,Vt,Ht,Ft.width,Ft.height),Bt&&et(C,Ft,It,wt)):e.texImage2D(i.TEXTURE_2D,0,Ht,Ft.width,Ft.height,0,It,wt,Ft.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){lt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Ht,ne[0].width,ne[0].height,Ft.depth);for(let Lt=0,Et=ne.length;Lt<Et;Lt++)if(Dt=ne[Lt],C.format!==nn)if(It!==null)if(lt){if(Bt)if(C.layerUpdates.size>0){let ee=cc(Dt.width,Dt.height,C.format,C.type);for(let rt of C.layerUpdates){let gt=Dt.data.subarray(rt*ee/Dt.data.BYTES_PER_ELEMENT,(rt+1)*ee/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,rt,Dt.width,Dt.height,1,It,gt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Dt.width,Dt.height,Ft.depth,It,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,Ht,Dt.width,Dt.height,Ft.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Dt.width,Dt.height,Ft.depth,It,wt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,Ht,Dt.width,Dt.height,Ft.depth,0,It,wt,Dt.data)}else{lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,Vt,Ht,ne[0].width,ne[0].height);for(let Lt=0,Et=ne.length;Lt<Et;Lt++)Dt=ne[Lt],C.format!==nn?It!==null?lt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,Dt.width,Dt.height,It,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,Ht,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Dt.width,Dt.height,It,wt,Dt.data):e.texImage2D(i.TEXTURE_2D,Lt,Ht,Dt.width,Dt.height,0,It,wt,Dt.data)}else if(C.isDataArrayTexture)if(lt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Ht,Ft.width,Ft.height,Ft.depth),Bt)if(C.layerUpdates.size>0){let Lt=cc(Ft.width,Ft.height,C.format,C.type);for(let Et of C.layerUpdates){let ee=Ft.data.subarray(Et*Lt/Ft.data.BYTES_PER_ELEMENT,(Et+1)*Lt/Ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Ft.width,Ft.height,1,It,wt,ee)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ft.width,Ft.height,Ft.depth,It,wt,Ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,Ft.width,Ft.height,Ft.depth,0,It,wt,Ft.data);else if(C.isData3DTexture)lt?(Nt&&e.texStorage3D(i.TEXTURE_3D,Vt,Ht,Ft.width,Ft.height,Ft.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ft.width,Ft.height,Ft.depth,It,wt,Ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,Ft.width,Ft.height,Ft.depth,0,It,wt,Ft.data);else if(C.isFramebufferTexture){if(Nt)if(lt)e.texStorage2D(i.TEXTURE_2D,Vt,Ht,Ft.width,Ft.height);else{let Lt=Ft.width,Et=Ft.height;for(let ee=0;ee<Vt;ee++)e.texImage2D(i.TEXTURE_2D,ee,Ht,Lt,Et,0,It,wt,null),Lt>>=1,Et>>=1}}else if(ne.length>0){if(lt&&Nt){let Lt=Tt(ne[0]);e.texStorage2D(i.TEXTURE_2D,Vt,Ht,Lt.width,Lt.height)}for(let Lt=0,Et=ne.length;Lt<Et;Lt++)Dt=ne[Lt],lt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,It,wt,Dt):e.texImage2D(i.TEXTURE_2D,Lt,Ht,It,wt,Dt);C.generateMipmaps=!1}else if(lt){if(Nt){let Lt=Tt(Ft);e.texStorage2D(i.TEXTURE_2D,Vt,Ht,Lt.width,Lt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,wt,Ft)}else e.texImage2D(i.TEXTURE_2D,0,Ht,It,wt,Ft);x(C)&&u(pt),Qt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function G(z,C,ot){if(C.image.length!==6)return;let pt=q(z,C),St=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ot);let yt=n.get(St);if(St.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+ot);let Qt=Ie.getPrimaries(Ie.workingColorSpace),Pt=C.colorSpace===fn?null:Ie.getPrimaries(C.colorSpace),te=C.colorSpace===fn||Qt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,Ft=C.image[0]&&C.image[0].isDataTexture,It=[];for(let Et=0;Et<6;Et++)!at&&!Ft?It[Et]=E(C.image[Et],!0,s.maxCubemapSize):It[Et]=Ft?C.image[Et].image:C.image[Et],It[Et]=xt(C,It[Et]);let wt=It[0],Ht=r.convert(C.format,C.colorSpace),Dt=r.convert(C.type),ne=b(C.internalFormat,Ht,Dt,C.colorSpace),lt=C.isVideoTexture!==!0,Nt=yt.__version===void 0||pt===!0,Bt=St.dataReady,Vt=L(C,wt);N(i.TEXTURE_CUBE_MAP,C);let Lt;if(at){lt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ne,wt.width,wt.height);for(let Et=0;Et<6;Et++){Lt=It[Et].mipmaps;for(let ee=0;ee<Lt.length;ee++){let rt=Lt[ee];C.format!==nn?Ht!==null?lt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee,0,0,rt.width,rt.height,Ht,rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee,ne,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee,0,0,rt.width,rt.height,Ht,Dt,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee,ne,rt.width,rt.height,0,Ht,Dt,rt.data)}}}else{if(Lt=C.mipmaps,lt&&Nt){Lt.length>0&&Vt++;let Et=Tt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ne,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ft){lt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,It[Et].width,It[Et].height,Ht,Dt,It[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ne,It[Et].width,It[Et].height,0,Ht,Dt,It[Et].data);for(let ee=0;ee<Lt.length;ee++){let gt=Lt[ee].image[Et].image;lt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee+1,0,0,gt.width,gt.height,Ht,Dt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee+1,ne,gt.width,gt.height,0,Ht,Dt,gt.data)}}else{lt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Ht,Dt,It[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ne,Ht,Dt,It[Et]);for(let ee=0;ee<Lt.length;ee++){let rt=Lt[ee];lt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee+1,0,0,Ht,Dt,rt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ee+1,ne,Ht,Dt,rt.image[Et])}}}x(C)&&u(i.TEXTURE_CUBE_MAP),yt.__version=St.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function J(z,C,ot,pt,St,yt){let Qt=r.convert(ot.format,ot.colorSpace),Pt=r.convert(ot.type),te=b(ot.internalFormat,Qt,Pt,ot.colorSpace),at=n.get(C),Ft=n.get(ot);if(Ft.__renderTarget=C,!at.__hasExternalTextures){let It=Math.max(1,C.width>>yt),wt=Math.max(1,C.height>>yt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,yt,te,It,wt,C.depth,0,Qt,Pt,null):e.texImage2D(St,yt,te,It,wt,0,Qt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,St,Ft.__webglTexture,0,Y(C)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,St,Ft.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(z,C,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let pt=C.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,yt=_(C.stencilBuffer,St),Qt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=Y(C);ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,yt,C.width,C.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,z)}else{let pt=C.textures;for(let St=0;St<pt.length;St++){let yt=pt[St],Qt=r.convert(yt.format,yt.colorSpace),Pt=r.convert(yt.type),te=b(yt.internalFormat,Qt,Pt,yt.colorSpace),at=Y(C);ot&&ct(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,te,C.width,C.height):ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,te,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,te,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function M(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(C.depthTexture);pt.__renderTarget=C,(!pt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let St=pt.__webglTexture,yt=Y(C);if(C.depthTexture.format===hs)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(C.depthTexture.format===ys)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function k(z){let C=n.get(z),ot=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let pt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){let St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=pt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");let pt=z.texture.mipmaps;pt&&pt.length>0?M(C.__webglFramebuffer[0],z):M(C.__webglFramebuffer,z)}else if(ot){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=i.createRenderbuffer(),it(C.__webglDepthbuffer[pt],z,!1);else{let St=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,yt)}}else{let pt=z.texture.mipmaps;if(pt&&pt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),it(C.__webglDepthbuffer,z,!1);else{let St=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,yt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(z,C,ot){let pt=n.get(z);C!==void 0&&J(pt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&k(z)}function A(z){let C=z.texture,ot=n.get(z),pt=n.get(C);z.addEventListener("dispose",I);let St=z.textures,yt=z.isWebGLCubeRenderTarget===!0,Qt=St.length>1;if(Qt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=C.version,o.memory.textures++),yt){ot.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[Pt]=[];for(let te=0;te<C.mipmaps.length;te++)ot.__webglFramebuffer[Pt][te]=i.createFramebuffer()}else ot.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)ot.__webglFramebuffer[Pt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let Pt=0,te=St.length;Pt<te;Pt++){let at=n.get(St[Pt]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&ct(z)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Pt=0;Pt<St.length;Pt++){let te=St[Pt];ot.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[Pt]);let at=r.convert(te.format,te.colorSpace),Ft=r.convert(te.type),It=b(te.internalFormat,at,Ft,te.colorSpace,z.isXRRenderTarget===!0),wt=Y(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,It,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),it(ot.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),N(i.TEXTURE_CUBE_MAP,C);for(let Pt=0;Pt<6;Pt++)if(C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)J(ot.__webglFramebuffer[Pt][te],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te);else J(ot.__webglFramebuffer[Pt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);x(C)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let Pt=0,te=St.length;Pt<te;Pt++){let at=St[Pt],Ft=n.get(at),It=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(It=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,Ft.__webglTexture),N(It,at),J(ot.__webglFramebuffer,z,at,i.COLOR_ATTACHMENT0+Pt,It,0),x(at)&&u(It)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,pt.__webglTexture),N(Pt,C),C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)J(ot.__webglFramebuffer[te],z,C,i.COLOR_ATTACHMENT0,Pt,te);else J(ot.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,Pt,0);x(C)&&u(Pt),e.unbindTexture()}z.depthBuffer&&k(z)}function Q(z){let C=z.textures;for(let ot=0,pt=C.length;ot<pt;ot++){let St=C[ot];if(x(St)){let yt=S(z),Qt=n.get(St).__webglTexture;e.bindTexture(yt,Qt),u(yt),e.unbindTexture()}}}let st=[],X=[];function $(z){if(z.samples>0){if(ct(z)===!1){let C=z.textures,ot=z.width,pt=z.height,St=i.COLOR_BUFFER_BIT,yt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(z),Pt=C.length>1;if(Pt)for(let at=0;at<C.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer);let te=z.texture.mipmaps;te&&te.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let at=0;at<C.length;at++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[at]);let Ft=n.get(C[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,ot,pt,0,0,ot,pt,St,i.NEAREST),l===!0&&(st.length=0,X.length=0,st.push(i.COLOR_ATTACHMENT0+at),z.depthBuffer&&z.resolveDepthBuffer===!1&&(st.push(yt),X.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let at=0;at<C.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[at]);let Ft=n.get(C[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Y(z){return Math.min(s.maxSamples,z.samples)}function ct(z){let C=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ht(z){let C=o.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function xt(z,C){let ot=z.colorSpace,pt=z.format,St=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ot!==ni&&ot!==fn&&(Ie.getTransfer(ot)===Ne?(pt!==nn||St!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),C}function Tt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=U,this.setupRenderTarget=A,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ct}function R0(i,t){function e(n,s=fn){let r,o=Ie.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ka)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ja)return i.BYTE;if(n===ja)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===ec)return i.RGB;if(n===nn)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Vn)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===So)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===or)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===To||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Po)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Uo||n===No||n===Fo||n===zo||n===Bo||n===Oo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Jo||n===jo||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:C0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,g=null,w=null,E=typeof XRWebGLBinding<"u",x=new Mc,u={},S=e.getContextAttributes(),b=null,_=null,L=[],P=[],I=new he,p=null,v=new ln;v.viewport=new be;let m=new ln;m.viewport=new be;let y=[v,m],R=new oo,O=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let G=L[nt];return G===void 0&&(G=new ps,L[nt]=G),G.getTargetRaySpace()},this.getControllerGrip=function(nt){let G=L[nt];return G===void 0&&(G=new ps,L[nt]=G),G.getGripSpace()},this.getHand=function(nt){let G=L[nt];return G===void 0&&(G=new ps,L[nt]=G),G.getHandSpace()};function F(nt){let G=P.indexOf(nt.inputSource);if(G===-1)return;let J=L[G];J!==void 0&&(J.update(nt.inputSource,nt.frame,c||o),J.dispatchEvent({type:nt.type,data:nt.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let nt=0;nt<L.length;nt++){let G=P[nt];G!==null&&(P[nt]=null,L[nt].disconnect(G))}O=null,T=null,x.reset();for(let nt in u)delete u[nt];t.setRenderTarget(b),g=null,f=null,d=null,s=null,_=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(I),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,it=null,M=null;S.depth&&(M=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=S.stencil?ys:hs,it=S.stencil?_s:kn);let k={colorFormat:e.RGBA8,depthFormat:M,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(k),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new gn(f.textureWidth,f.textureHeight,{format:nn,type:An,depthTexture:new Ni(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new gn(g.framebufferWidth,g.framebufferHeight,{format:nn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(nt){for(let G=0;G<nt.removed.length;G++){let J=nt.removed[G],it=P.indexOf(J);it>=0&&(P[it]=null,L[it].disconnect(J))}for(let G=0;G<nt.added.length;G++){let J=nt.added[G],it=P.indexOf(J);if(it===-1){for(let k=0;k<L.length;k++)if(k>=P.length){P.push(J),it=k;break}else if(P[k]===null){P[k]=J,it=k;break}if(it===-1)break}let M=L[it];M&&M.connect(J)}}let W=new ut,V=new ut;function Z(nt,G,J){W.setFromMatrixPosition(G.matrixWorld),V.setFromMatrixPosition(J.matrixWorld);let it=W.distanceTo(V),M=G.projectionMatrix.elements,k=J.projectionMatrix.elements,U=M[14]/(M[10]-1),A=M[14]/(M[10]+1),Q=(M[9]+1)/M[5],st=(M[9]-1)/M[5],X=(M[8]-1)/M[0],$=(k[8]+1)/k[0],Y=U*X,ct=U*$,ht=it/(-X+$),xt=ht*-X;if(G.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(xt),nt.translateZ(ht),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),M[10]===-1)nt.projectionMatrix.copy(G.projectionMatrix),nt.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Tt=U+ht,z=A+ht,C=Y-xt,ot=ct+(it-xt),pt=Q*A/z*Tt,St=st*A/z*Tt;nt.projectionMatrix.makePerspective(C,ot,pt,St,Tt,z),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function tt(nt,G){G===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(G.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let G=nt.near,J=nt.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(J=x.depthFar)),R.near=m.near=v.near=G,R.far=m.far=v.far=J,(O!==R.near||T!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),O=R.near,T=R.far),R.layers.mask=nt.layers.mask|6,v.layers.mask=R.layers.mask&3,m.layers.mask=R.layers.mask&5;let it=nt.parent,M=R.cameras;tt(R,it);for(let k=0;k<M.length;k++)tt(M[k],it);M.length===2?Z(R,v,m):R.projectionMatrix.copy(v.projectionMatrix),N(nt,R,it)};function N(nt,G,J){J===null?nt.matrix.copy(G.matrixWorld):(nt.matrix.copy(J.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(G.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(G.projectionMatrix),nt.projectionMatrixInverse.copy(G.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=kr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(nt){return u[nt]};let q=null;function K(nt,G){if(h=G.getViewerPose(c||o),w=G,h!==null){let J=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let it=!1;J.length!==R.cameras.length&&(R.cameras.length=0,it=!0);for(let A=0;A<J.length;A++){let Q=J[A],st=null;if(g!==null)st=g.getViewport(Q);else{let $=d.getViewSubImage(f,Q);st=$.viewport,A===0&&(t.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(_))}let X=y[A];X===void 0&&(X=new ln,X.layers.enable(A),X.viewport=new be,y[A]=X),X.matrix.fromArray(Q.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Q.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(st.x,st.y,st.width,st.height),A===0&&(R.matrix.copy(X.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),it===!0&&R.cameras.push(X)}let M=s.enabledFeatures;if(M&&M.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){d=n.getBinding();let A=d.getDepthInformation(J[0]);A&&A.isValid&&A.texture&&x.init(A,s.renderState)}if(M&&M.includes("camera-access")&&E){t.state.unbindTexture(),d=n.getBinding();for(let A=0;A<J.length;A++){let Q=J[A].camera;if(Q){let st=u[Q];st||(st=new Zs,u[Q]=st);let X=d.getCameraImage(Q);st.sourceTexture=X}}}}for(let J=0;J<L.length;J++){let it=P[J],M=L[J];it!==null&&M!==void 0&&M.update(it,G,c||o)}q&&q(nt,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),w=null}let et=new wh;et.setAnimationLoop(K),this.setAnimationLoop=function(nt){q=nt},this.dispose=function(){}}},Gi=new Bn,I0=new Me;function L0(i,t){function e(x,u){x.matrixAutoUpdate===!0&&x.updateMatrix(),u.value.copy(x.matrix)}function n(x,u){u.color.getRGB(x.fogColor.value,rc(i)),u.isFog?(x.fogNear.value=u.near,x.fogFar.value=u.far):u.isFogExp2&&(x.fogDensity.value=u.density)}function s(x,u,S,b,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(x,u):u.isMeshToonMaterial?(r(x,u),d(x,u)):u.isMeshPhongMaterial?(r(x,u),h(x,u)):u.isMeshStandardMaterial?(r(x,u),f(x,u),u.isMeshPhysicalMaterial&&g(x,u,_)):u.isMeshMatcapMaterial?(r(x,u),w(x,u)):u.isMeshDepthMaterial?r(x,u):u.isMeshDistanceMaterial?(r(x,u),E(x,u)):u.isMeshNormalMaterial?r(x,u):u.isLineBasicMaterial?(o(x,u),u.isLineDashedMaterial&&a(x,u)):u.isPointsMaterial?l(x,u,S,b):u.isSpriteMaterial?c(x,u):u.isShadowMaterial?(x.color.value.copy(u.color),x.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(x,u){x.opacity.value=u.opacity,u.color&&x.diffuse.value.copy(u.color),u.emissive&&x.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.bumpMap&&(x.bumpMap.value=u.bumpMap,e(u.bumpMap,x.bumpMapTransform),x.bumpScale.value=u.bumpScale,u.side===en&&(x.bumpScale.value*=-1)),u.normalMap&&(x.normalMap.value=u.normalMap,e(u.normalMap,x.normalMapTransform),x.normalScale.value.copy(u.normalScale),u.side===en&&x.normalScale.value.negate()),u.displacementMap&&(x.displacementMap.value=u.displacementMap,e(u.displacementMap,x.displacementMapTransform),x.displacementScale.value=u.displacementScale,x.displacementBias.value=u.displacementBias),u.emissiveMap&&(x.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,x.emissiveMapTransform)),u.specularMap&&(x.specularMap.value=u.specularMap,e(u.specularMap,x.specularMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest);let S=t.get(u),b=S.envMap,_=S.envMapRotation;b&&(x.envMap.value=b,Gi.copy(_),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),x.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(Gi)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=u.reflectivity,x.ior.value=u.ior,x.refractionRatio.value=u.refractionRatio),u.lightMap&&(x.lightMap.value=u.lightMap,x.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,x.lightMapTransform)),u.aoMap&&(x.aoMap.value=u.aoMap,x.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,x.aoMapTransform))}function o(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform))}function a(x,u){x.dashSize.value=u.dashSize,x.totalSize.value=u.dashSize+u.gapSize,x.scale.value=u.scale}function l(x,u,S,b){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.size.value=u.size*S,x.scale.value=b*.5,u.map&&(x.map.value=u.map,e(u.map,x.uvTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function c(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.rotation.value=u.rotation,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function h(x,u){x.specular.value.copy(u.specular),x.shininess.value=Math.max(u.shininess,1e-4)}function d(x,u){u.gradientMap&&(x.gradientMap.value=u.gradientMap)}function f(x,u){x.metalness.value=u.metalness,u.metalnessMap&&(x.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,x.metalnessMapTransform)),x.roughness.value=u.roughness,u.roughnessMap&&(x.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,x.roughnessMapTransform)),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)}function g(x,u,S){x.ior.value=u.ior,u.sheen>0&&(x.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),x.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(x.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,x.sheenColorMapTransform)),u.sheenRoughnessMap&&(x.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,x.sheenRoughnessMapTransform))),u.clearcoat>0&&(x.clearcoat.value=u.clearcoat,x.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(x.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,x.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(x.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===en&&x.clearcoatNormalScale.value.negate())),u.dispersion>0&&(x.dispersion.value=u.dispersion),u.iridescence>0&&(x.iridescence.value=u.iridescence,x.iridescenceIOR.value=u.iridescenceIOR,x.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(x.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,x.iridescenceMapTransform)),u.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),u.transmission>0&&(x.transmission.value=u.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(x.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,x.transmissionMapTransform)),x.thickness.value=u.thickness,u.thicknessMap&&(x.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=u.attenuationDistance,x.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(x.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(x.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=u.specularIntensity,x.specularColor.value.copy(u.specularColor),u.specularColorMap&&(x.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,x.specularColorMapTransform)),u.specularIntensityMap&&(x.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,u){u.matcap&&(x.matcap.value=u.matcap)}function E(x,u){let S=t.get(u).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let _=b.program;n.uniformBlockBinding(S,_)}function c(S,b){let _=s[S.id];_===void 0&&(w(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",x));let L=b.program;n.updateUBOMapping(S,L);let P=t.render.frame;r[S.id]!==P&&(f(S),r[S.id]=P)}function h(S){let b=d();S.__bindingPointIndex=b;let _=i.createBuffer(),L=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],_=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let P=0,I=_.length;P<I;P++){let p=Array.isArray(_[P])?_[P]:[_[P]];for(let v=0,m=p.length;v<m;v++){let y=p[v];if(g(y,P,v,L)===!0){let R=y.__offset,O=Array.isArray(y.value)?y.value:[y.value],T=0;for(let F=0;F<O.length;F++){let D=O[F],H=E(D);typeof D=="number"||typeof D=="boolean"?(y.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,R+T,y.__data)):D.isMatrix3?(y.__data[0]=D.elements[0],y.__data[1]=D.elements[1],y.__data[2]=D.elements[2],y.__data[3]=0,y.__data[4]=D.elements[3],y.__data[5]=D.elements[4],y.__data[6]=D.elements[5],y.__data[7]=0,y.__data[8]=D.elements[6],y.__data[9]=D.elements[7],y.__data[10]=D.elements[8],y.__data[11]=0):(D.toArray(y.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(S,b,_,L){let P=S.value,I=b+"_"+_;if(L[I]===void 0)return typeof P=="number"||typeof P=="boolean"?L[I]=P:L[I]=P.clone(),!0;{let p=L[I];if(typeof P=="number"||typeof P=="boolean"){if(p!==P)return L[I]=P,!0}else if(p.equals(P)===!1)return p.copy(P),!0}return!1}function w(S){let b=S.uniforms,_=0,L=16;for(let I=0,p=b.length;I<p;I++){let v=Array.isArray(b[I])?b[I]:[b[I]];for(let m=0,y=v.length;m<y;m++){let R=v[m],O=Array.isArray(R.value)?R.value:[R.value];for(let T=0,F=O.length;T<F;T++){let D=O[T],H=E(D),W=_%L,V=W%H.boundary,Z=W+V;_+=V,Z!==0&&L-Z<H.storage&&(_+=L-Z),R.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=H.storage}}}let P=_%L;return P>0&&(_+=L-P),S.__size=_,S.__cache={},this}function E(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){let b=S.target;b.removeEventListener("dispose",x);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var ia=class{constructor(t={}){let{canvas:e=jl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=new Uint32Array(4),E=new Int32Array(4),x=null,u=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,L=!1;this._outputColorSpace=Xe;let P=0,I=0,p=null,v=-1,m=null,y=new be,R=new be,O=null,T=new le(0),F=0,D=e.width,H=e.height,W=1,V=null,Z=null,tt=new be(0,0,D,H),N=new be(0,0,D,H),q=!1,K=new gs,et=!1,nt=!1,G=new Me,J=new ut,it=new be,M={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function U(){return p===null?W:1}let A=n;function Q(B,ft){return e.getContext(B,ft)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),A===null){let ft="webgl2";if(A=Q(ft,B),A===null)throw Q(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let st,X,$,Y,ct,ht,xt,Tt,z,C,ot,pt,St,yt,Qt,Pt,te,at,Ft,It,wt,Ht,Dt,ne;function lt(){st=new jp(A),st.init(),Ht=new R0(A,st),X=new Wp(A,st,t,Ht),$=new T0(A,st),X.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),Y=new tm(A),ct=new d0,ht=new A0(A,st,$,ct,X,Ht,Y),xt=new Xp(_),Tt=new Jp(_),z=new of(A),Dt=new Vp(A,z),C=new Kp(A,z,Y,Dt),ot=new nm(A,C,z,Y),Ft=new em(A,X,ht),Pt=new qp(ct),pt=new f0(_,xt,Tt,st,X,Dt,Pt),St=new L0(_,ct),yt=new m0,Qt=new M0(st),at=new Hp(_,xt,Tt,$,ot,g,l),te=new w0(_,ot,X),ne=new D0(A,Y,X,$),It=new Gp(A,st,Y),wt=new Qp(A,st,Y),Y.programs=pt.programs,_.capabilities=X,_.extensions=st,_.properties=ct,_.renderLists=yt,_.shadowMap=te,_.state=$,_.info=Y}lt();let Nt=new bc(_,A);this.xr=Nt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let B=st.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=st.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(B){B!==void 0&&(W=B,this.setSize(D,H,!1))},this.getSize=function(B){return B.set(D,H)},this.setSize=function(B,ft,Mt=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=B,H=ft,e.width=Math.floor(B*W),e.height=Math.floor(ft*W),Mt===!0&&(e.style.width=B+"px",e.style.height=ft+"px"),this.setViewport(0,0,B,ft)},this.getDrawingBufferSize=function(B){return B.set(D*W,H*W).floor()},this.setDrawingBufferSize=function(B,ft,Mt){D=B,H=ft,W=Mt,e.width=Math.floor(B*Mt),e.height=Math.floor(ft*Mt),this.setViewport(0,0,B,ft)},this.getCurrentViewport=function(B){return B.copy(y)},this.getViewport=function(B){return B.copy(tt)},this.setViewport=function(B,ft,Mt,bt){B.isVector4?tt.set(B.x,B.y,B.z,B.w):tt.set(B,ft,Mt,bt),$.viewport(y.copy(tt).multiplyScalar(W).round())},this.getScissor=function(B){return B.copy(N)},this.setScissor=function(B,ft,Mt,bt){B.isVector4?N.set(B.x,B.y,B.z,B.w):N.set(B,ft,Mt,bt),$.scissor(R.copy(N).multiplyScalar(W).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(B){$.setScissorTest(q=B)},this.setOpaqueSort=function(B){V=B},this.setTransparentSort=function(B){Z=B},this.getClearColor=function(B){return B.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(B=!0,ft=!0,Mt=!0){let bt=0;if(B){let mt=!1;if(p!==null){let Ot=p.texture.format;mt=Ot===wo||Ot===So||Ot===bo}if(mt){let Ot=p.texture.type,j=Ot===An||Ot===kn||Ot===xs||Ot===_s||Ot===yo||Ot===Mo,dt=at.getClearColor(),vt=at.getClearAlpha(),zt=dt.r,Wt=dt.g,kt=dt.b;j?(w[0]=zt,w[1]=Wt,w[2]=kt,w[3]=vt,A.clearBufferuiv(A.COLOR,0,w)):(E[0]=zt,E[1]=Wt,E[2]=kt,E[3]=vt,A.clearBufferiv(A.COLOR,0,E))}else bt|=A.COLOR_BUFFER_BIT}ft&&(bt|=A.DEPTH_BUFFER_BIT),Mt&&(bt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),at.dispose(),yt.dispose(),Qt.dispose(),ct.dispose(),xt.dispose(),Tt.dispose(),ot.dispose(),Dt.dispose(),ne.dispose(),pt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Ct),Nt.removeEventListener("sessionend",Gt),Ut.stop()};function Bt(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let B=Y.autoReset,ft=te.enabled,Mt=te.autoUpdate,bt=te.needsUpdate,mt=te.type;lt(),Y.autoReset=B,te.enabled=ft,te.autoUpdate=Mt,te.needsUpdate=bt,te.type=mt}function Lt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Et(B){let ft=B.target;ft.removeEventListener("dispose",Et),ee(ft)}function ee(B){rt(B),ct.remove(B)}function rt(B){let ft=ct.get(B).programs;ft!==void 0&&(ft.forEach(function(Mt){pt.releaseProgram(Mt)}),B.isShaderMaterial&&pt.releaseShaderCache(B))}this.renderBufferDirect=function(B,ft,Mt,bt,mt,Ot){ft===null&&(ft=M);let j=mt.isMesh&&mt.matrixWorld.determinant()<0,dt=Jt(B,ft,Mt,bt,mt);$.setMaterial(bt,j);let vt=Mt.index,zt=1;if(bt.wireframe===!0){if(vt=C.getWireframeAttribute(Mt),vt===void 0)return;zt=2}let Wt=Mt.drawRange,kt=Mt.attributes.position,re=Wt.start*zt,ge=(Wt.start+Wt.count)*zt;Ot!==null&&(re=Math.max(re,Ot.start*zt),ge=Math.min(ge,(Ot.start+Ot.count)*zt)),vt!==null?(re=Math.max(re,0),ge=Math.min(ge,vt.count)):kt!=null&&(re=Math.max(re,0),ge=Math.min(ge,kt.count));let Se=ge-re;if(Se<0||Se===1/0)return;Dt.setup(mt,bt,dt,Mt,vt);let Ae,we=It;if(vt!==null&&(Ae=z.get(vt),we=wt,we.setIndex(Ae)),mt.isMesh)bt.wireframe===!0?($.setLineWidth(bt.wireframeLinewidth*U()),we.setMode(A.LINES)):we.setMode(A.TRIANGLES);else if(mt.isLine){let ie=bt.linewidth;ie===void 0&&(ie=1),$.setLineWidth(ie*U()),mt.isLineSegments?we.setMode(A.LINES):mt.isLineLoop?we.setMode(A.LINE_LOOP):we.setMode(A.LINE_STRIP)}else mt.isPoints?we.setMode(A.POINTS):mt.isSprite&&we.setMode(A.TRIANGLES);if(mt.isBatchedMesh)if(mt._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount,mt._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))we.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let ie=mt._multiDrawStarts,Ee=mt._multiDrawCounts,ae=mt._multiDrawCount,oe=vt?z.get(vt).bytesPerElement:1,ve=ct.get(bt).currentProgram.getUniforms();for(let Pe=0;Pe<ae;Pe++)ve.setValue(A,"_gl_DrawID",Pe),we.render(ie[Pe]/oe,Ee[Pe])}else if(mt.isInstancedMesh)we.renderInstances(re,Se,mt.count);else if(Mt.isInstancedBufferGeometry){let ie=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Ee=Math.min(Mt.instanceCount,ie);we.renderInstances(re,Se,Ee)}else we.render(re,Se)};function gt(B,ft,Mt){B.transparent===!0&&B.side===Tn&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,ue(B,ft,Mt),B.side=ti,B.needsUpdate=!0,ue(B,ft,Mt),B.side=Tn):ue(B,ft,Mt)}this.compile=function(B,ft,Mt=null){Mt===null&&(Mt=B),u=Qt.get(Mt),u.init(ft),b.push(u),Mt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(ft.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),B!==Mt&&B.traverseVisible(function(mt){mt.isLight&&mt.layers.test(ft.layers)&&(u.pushLight(mt),mt.castShadow&&u.pushShadow(mt))}),u.setupLights();let bt=new Set;return B.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Ot=mt.material;if(Ot)if(Array.isArray(Ot))for(let j=0;j<Ot.length;j++){let dt=Ot[j];gt(dt,Mt,mt),bt.add(dt)}else gt(Ot,Mt,mt),bt.add(Ot)}),u=b.pop(),bt},this.compileAsync=function(B,ft,Mt=null){let bt=this.compile(B,ft,Mt);return new Promise(mt=>{function Ot(){if(bt.forEach(function(j){ct.get(j).currentProgram.isReady()&&bt.delete(j)}),bt.size===0){mt(B);return}setTimeout(Ot,10)}st.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let _t=null;function Rt(B){_t&&_t(B)}function Ct(){Ut.stop()}function Gt(){Ut.start()}let Ut=new wh;Ut.setAnimationLoop(Rt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(B){_t=B,Nt.setAnimationLoop(B),B===null?Ut.stop():Ut.start()},Nt.addEventListener("sessionstart",Ct),Nt.addEventListener("sessionend",Gt),this.render=function(B,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(ft),ft=Nt.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,ft,p),u=Qt.get(B,b.length),u.init(ft),b.push(u),G.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),K.setFromProjectionMatrix(G,Dn,ft.reversedDepth),nt=this.localClippingEnabled,et=Pt.init(this.clippingPlanes,nt),x=yt.get(B,S.length),x.init(),S.push(x),Nt.enabled===!0&&Nt.isPresenting===!0){let Ot=_.xr.getDepthSensingMesh();Ot!==null&&Yt(Ot,ft,-1/0,_.sortObjects)}Yt(B,ft,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(V,Z),k=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,k&&at.addToRenderList(x,B),this.info.render.frame++,et===!0&&Pt.beginShadows();let Mt=u.state.shadowsArray;te.render(Mt,B,ft),et===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let bt=x.opaque,mt=x.transmissive;if(u.setupLights(),ft.isArrayCamera){let Ot=ft.cameras;if(mt.length>0)for(let j=0,dt=Ot.length;j<dt;j++){let vt=Ot[j];se(bt,mt,B,vt)}k&&at.render(B);for(let j=0,dt=Ot.length;j<dt;j++){let vt=Ot[j];Zt(x,B,vt,vt.viewport)}}else mt.length>0&&se(bt,mt,B,ft),k&&at.render(B),Zt(x,B,ft);p!==null&&I===0&&(ht.updateMultisampleRenderTarget(p),ht.updateRenderTargetMipmap(p)),B.isScene===!0&&B.onAfterRender(_,B,ft),Dt.resetDefaultState(),v=-1,m=null,b.pop(),b.length>0?(u=b[b.length-1],et===!0&&Pt.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Yt(B,ft,Mt,bt){if(B.visible===!1)return;if(B.layers.test(ft.layers)){if(B.isGroup)Mt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ft);else if(B.isLight)u.pushLight(B),B.castShadow&&u.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||K.intersectsSprite(B)){bt&&it.setFromMatrixPosition(B.matrixWorld).applyMatrix4(G);let j=ot.update(B),dt=B.material;dt.visible&&x.push(B,j,dt,Mt,it.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||K.intersectsObject(B))){let j=ot.update(B),dt=B.material;if(bt&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),it.copy(B.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),it.copy(j.boundingSphere.center)),it.applyMatrix4(B.matrixWorld).applyMatrix4(G)),Array.isArray(dt)){let vt=j.groups;for(let zt=0,Wt=vt.length;zt<Wt;zt++){let kt=vt[zt],re=dt[kt.materialIndex];re&&re.visible&&x.push(B,j,re,Mt,it.z,kt)}}else dt.visible&&x.push(B,j,dt,Mt,it.z,null)}}let Ot=B.children;for(let j=0,dt=Ot.length;j<dt;j++)Yt(Ot[j],ft,Mt,bt)}function Zt(B,ft,Mt,bt){let mt=B.opaque,Ot=B.transmissive,j=B.transparent;u.setupLightsView(Mt),et===!0&&Pt.setGlobalState(_.clippingPlanes,Mt),bt&&$.viewport(y.copy(bt)),mt.length>0&&ce(mt,ft,Mt),Ot.length>0&&ce(Ot,ft,Mt),j.length>0&&ce(j,ft,Mt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function se(B,ft,Mt,bt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[bt.id]===void 0&&(u.state.transmissionRenderTarget[bt.id]=new gn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Hn:An,minFilter:un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let Ot=u.state.transmissionRenderTarget[bt.id],j=bt.viewport||y;Ot.setSize(j.z*_.transmissionResolutionScale,j.w*_.transmissionResolutionScale);let dt=_.getRenderTarget(),vt=_.getActiveCubeFace(),zt=_.getActiveMipmapLevel();_.setRenderTarget(Ot),_.getClearColor(T),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),k&&at.render(Mt);let Wt=_.toneMapping;_.toneMapping=ai;let kt=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),u.setupLightsView(bt),et===!0&&Pt.setGlobalState(_.clippingPlanes,bt),ce(B,Mt,bt),ht.updateMultisampleRenderTarget(Ot),ht.updateRenderTargetMipmap(Ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ge=0,Se=ft.length;ge<Se;ge++){let Ae=ft[ge],we=Ae.object,ie=Ae.geometry,Ee=Ae.material,ae=Ae.group;if(Ee.side===Tn&&we.layers.test(bt.layers)){let oe=Ee.side;Ee.side=en,Ee.needsUpdate=!0,Ue(we,Mt,bt,ie,Ee,ae),Ee.side=oe,Ee.needsUpdate=!0,re=!0}}re===!0&&(ht.updateMultisampleRenderTarget(Ot),ht.updateRenderTargetMipmap(Ot))}_.setRenderTarget(dt,vt,zt),_.setClearColor(T,F),kt!==void 0&&(bt.viewport=kt),_.toneMapping=Wt}function ce(B,ft,Mt){let bt=ft.isScene===!0?ft.overrideMaterial:null;for(let mt=0,Ot=B.length;mt<Ot;mt++){let j=B[mt],dt=j.object,vt=j.geometry,zt=j.group,Wt=j.material;Wt.allowOverride===!0&&bt!==null&&(Wt=bt),dt.layers.test(Mt.layers)&&Ue(dt,ft,Mt,vt,Wt,zt)}}function Ue(B,ft,Mt,bt,mt,Ot){B.onBeforeRender(_,ft,Mt,bt,mt,Ot),B.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),mt.onBeforeRender(_,ft,Mt,bt,B,Ot),mt.transparent===!0&&mt.side===Tn&&mt.forceSinglePass===!1?(mt.side=en,mt.needsUpdate=!0,_.renderBufferDirect(Mt,ft,bt,mt,B,Ot),mt.side=ti,mt.needsUpdate=!0,_.renderBufferDirect(Mt,ft,bt,mt,B,Ot),mt.side=Tn):_.renderBufferDirect(Mt,ft,bt,mt,B,Ot),B.onAfterRender(_,ft,Mt,bt,mt,Ot)}function ue(B,ft,Mt){ft.isScene!==!0&&(ft=M);let bt=ct.get(B),mt=u.state.lights,Ot=u.state.shadowsArray,j=mt.state.version,dt=pt.getParameters(B,mt.state,Ot,ft,Mt),vt=pt.getProgramCacheKey(dt),zt=bt.programs;bt.environment=B.isMeshStandardMaterial?ft.environment:null,bt.fog=ft.fog,bt.envMap=(B.isMeshStandardMaterial?Tt:xt).get(B.envMap||bt.environment),bt.envMapRotation=bt.environment!==null&&B.envMap===null?ft.environmentRotation:B.envMapRotation,zt===void 0&&(B.addEventListener("dispose",Et),zt=new Map,bt.programs=zt);let Wt=zt.get(vt);if(Wt!==void 0){if(bt.currentProgram===Wt&&bt.lightsStateVersion===j)return De(B,dt),Wt}else dt.uniforms=pt.getUniforms(B),B.onBeforeCompile(dt,_),Wt=pt.acquireProgram(dt,vt),zt.set(vt,Wt),bt.uniforms=dt.uniforms;let kt=bt.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(kt.clippingPlanes=Pt.uniform),De(B,dt),bt.needsLights=Oe(B),bt.lightsStateVersion=j,bt.needsLights&&(kt.ambientLightColor.value=mt.state.ambient,kt.lightProbe.value=mt.state.probe,kt.directionalLights.value=mt.state.directional,kt.directionalLightShadows.value=mt.state.directionalShadow,kt.spotLights.value=mt.state.spot,kt.spotLightShadows.value=mt.state.spotShadow,kt.rectAreaLights.value=mt.state.rectArea,kt.ltc_1.value=mt.state.rectAreaLTC1,kt.ltc_2.value=mt.state.rectAreaLTC2,kt.pointLights.value=mt.state.point,kt.pointLightShadows.value=mt.state.pointShadow,kt.hemisphereLights.value=mt.state.hemi,kt.directionalShadowMap.value=mt.state.directionalShadowMap,kt.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,kt.spotShadowMap.value=mt.state.spotShadowMap,kt.spotLightMatrix.value=mt.state.spotLightMatrix,kt.spotLightMap.value=mt.state.spotLightMap,kt.pointShadowMap.value=mt.state.pointShadowMap,kt.pointShadowMatrix.value=mt.state.pointShadowMatrix),bt.currentProgram=Wt,bt.uniformsList=null,Wt}function Fe(B){if(B.uniformsList===null){let ft=B.currentProgram.getUniforms();B.uniformsList=ws.seqWithValue(ft.seq,B.uniforms)}return B.uniformsList}function De(B,ft){let Mt=ct.get(B);Mt.outputColorSpace=ft.outputColorSpace,Mt.batching=ft.batching,Mt.batchingColor=ft.batchingColor,Mt.instancing=ft.instancing,Mt.instancingColor=ft.instancingColor,Mt.instancingMorph=ft.instancingMorph,Mt.skinning=ft.skinning,Mt.morphTargets=ft.morphTargets,Mt.morphNormals=ft.morphNormals,Mt.morphColors=ft.morphColors,Mt.morphTargetsCount=ft.morphTargetsCount,Mt.numClippingPlanes=ft.numClippingPlanes,Mt.numIntersection=ft.numClipIntersection,Mt.vertexAlphas=ft.vertexAlphas,Mt.vertexTangents=ft.vertexTangents,Mt.toneMapping=ft.toneMapping}function Jt(B,ft,Mt,bt,mt){ft.isScene!==!0&&(ft=M),ht.resetTextureUnits();let Ot=ft.fog,j=bt.isMeshStandardMaterial?ft.environment:null,dt=p===null?_.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:ni,vt=(bt.isMeshStandardMaterial?Tt:xt).get(bt.envMap||j),zt=bt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Wt=!!Mt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),kt=!!Mt.morphAttributes.position,re=!!Mt.morphAttributes.normal,ge=!!Mt.morphAttributes.color,Se=ai;bt.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&(Se=_.toneMapping);let Ae=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,we=Ae!==void 0?Ae.length:0,ie=ct.get(bt),Ee=u.state.lights;if(et===!0&&(nt===!0||B!==m)){let Ke=B===m&&bt.id===v;Pt.setState(bt,B,Ke)}let ae=!1;bt.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Ee.state.version||ie.outputColorSpace!==dt||mt.isBatchedMesh&&ie.batching===!1||!mt.isBatchedMesh&&ie.batching===!0||mt.isBatchedMesh&&ie.batchingColor===!0&&mt.colorTexture===null||mt.isBatchedMesh&&ie.batchingColor===!1&&mt.colorTexture!==null||mt.isInstancedMesh&&ie.instancing===!1||!mt.isInstancedMesh&&ie.instancing===!0||mt.isSkinnedMesh&&ie.skinning===!1||!mt.isSkinnedMesh&&ie.skinning===!0||mt.isInstancedMesh&&ie.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&ie.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&ie.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&ie.instancingMorph===!1&&mt.morphTexture!==null||ie.envMap!==vt||bt.fog===!0&&ie.fog!==Ot||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Pt.numPlanes||ie.numIntersection!==Pt.numIntersection)||ie.vertexAlphas!==zt||ie.vertexTangents!==Wt||ie.morphTargets!==kt||ie.morphNormals!==re||ie.morphColors!==ge||ie.toneMapping!==Se||ie.morphTargetsCount!==we)&&(ae=!0):(ae=!0,ie.__version=bt.version);let oe=ie.currentProgram;ae===!0&&(oe=ue(bt,ft,mt));let ve=!1,Pe=!1,He=!1,xe=oe.getUniforms(),qe=ie.uniforms;if($.useProgram(oe.program)&&(ve=!0,Pe=!0,He=!0),bt.id!==v&&(v=bt.id,Pe=!0),ve||m!==B){$.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),xe.setValue(A,"projectionMatrix",B.projectionMatrix),xe.setValue(A,"viewMatrix",B.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(A,J.setFromMatrixPosition(B.matrixWorld)),X.logarithmicDepthBuffer&&xe.setValue(A,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&xe.setValue(A,"isOrthographic",B.isOrthographicCamera===!0),m!==B&&(m=B,Pe=!0,He=!0)}if(mt.isSkinnedMesh){xe.setOptional(A,mt,"bindMatrix"),xe.setOptional(A,mt,"bindMatrixInverse");let Ke=mt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),xe.setValue(A,"boneTexture",Ke.boneTexture,ht))}mt.isBatchedMesh&&(xe.setOptional(A,mt,"batchingTexture"),xe.setValue(A,"batchingTexture",mt._matricesTexture,ht),xe.setOptional(A,mt,"batchingIdTexture"),xe.setValue(A,"batchingIdTexture",mt._indirectTexture,ht),xe.setOptional(A,mt,"batchingColorTexture"),mt._colorsTexture!==null&&xe.setValue(A,"batchingColorTexture",mt._colorsTexture,ht));let on=Mt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ft.update(mt,Mt,oe),(Pe||ie.receiveShadow!==mt.receiveShadow)&&(ie.receiveShadow=mt.receiveShadow,xe.setValue(A,"receiveShadow",mt.receiveShadow)),bt.isMeshGouraudMaterial&&bt.envMap!==null&&(qe.envMap.value=vt,qe.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),bt.isMeshStandardMaterial&&bt.envMap===null&&ft.environment!==null&&(qe.envMapIntensity.value=ft.environmentIntensity),Pe&&(xe.setValue(A,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&fe(qe,He),Ot&&bt.fog===!0&&St.refreshFogUniforms(qe,Ot),St.refreshMaterialUniforms(qe,bt,W,H,u.state.transmissionRenderTarget[B.id]),ws.upload(A,Fe(ie),qe,ht)),bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(ws.upload(A,Fe(ie),qe,ht),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&xe.setValue(A,"center",mt.center),xe.setValue(A,"modelViewMatrix",mt.modelViewMatrix),xe.setValue(A,"normalMatrix",mt.normalMatrix),xe.setValue(A,"modelMatrix",mt.matrixWorld),bt.isShaderMaterial||bt.isRawShaderMaterial){let Ke=bt.uniformsGroups;for(let $e=0,Rs=Ke.length;$e<Rs;$e++){let Xn=Ke[$e];ne.update(Xn,oe),ne.bind(Xn,oe)}}return oe}function fe(B,ft){B.ambientLightColor.needsUpdate=ft,B.lightProbe.needsUpdate=ft,B.directionalLights.needsUpdate=ft,B.directionalLightShadows.needsUpdate=ft,B.pointLights.needsUpdate=ft,B.pointLightShadows.needsUpdate=ft,B.spotLights.needsUpdate=ft,B.spotLightShadows.needsUpdate=ft,B.rectAreaLights.needsUpdate=ft,B.hemisphereLights.needsUpdate=ft}function Oe(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(B,ft,Mt){let bt=ct.get(B);bt.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),ct.get(B.texture).__webglTexture=ft,ct.get(B.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Mt,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ft){let Mt=ct.get(B);Mt.__webglFramebuffer=ft,Mt.__useDefaultFramebuffer=ft===void 0};let rn=A.createFramebuffer();this.setRenderTarget=function(B,ft=0,Mt=0){p=B,P=ft,I=Mt;let bt=!0,mt=null,Ot=!1,j=!1;if(B){let vt=ct.get(B);if(vt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(A.FRAMEBUFFER,null),bt=!1;else if(vt.__webglFramebuffer===void 0)ht.setupRenderTarget(B);else if(vt.__hasExternalTextures)ht.rebindTextures(B,ct.get(B.texture).__webglTexture,ct.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let kt=B.depthTexture;if(vt.__boundDepthTexture!==kt){if(kt!==null&&ct.has(kt)&&(B.width!==kt.image.width||B.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(B)}}let zt=B.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(j=!0);let Wt=ct.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Wt[ft])?mt=Wt[ft][Mt]:mt=Wt[ft],Ot=!0):B.samples>0&&ht.useMultisampledRTT(B)===!1?mt=ct.get(B).__webglMultisampledFramebuffer:Array.isArray(Wt)?mt=Wt[Mt]:mt=Wt,y.copy(B.viewport),R.copy(B.scissor),O=B.scissorTest}else y.copy(tt).multiplyScalar(W).floor(),R.copy(N).multiplyScalar(W).floor(),O=q;if(Mt!==0&&(mt=rn),$.bindFramebuffer(A.FRAMEBUFFER,mt)&&bt&&$.drawBuffers(B,mt),$.viewport(y),$.scissor(R),$.setScissorTest(O),Ot){let vt=ct.get(B.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt.__webglTexture,Mt)}else if(j){let vt=ft;for(let zt=0;zt<B.textures.length;zt++){let Wt=ct.get(B.textures[zt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,Mt,vt)}}else if(B!==null&&Mt!==0){let vt=ct.get(B.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,vt.__webglTexture,Mt)}v=-1},this.readRenderTargetPixels=function(B,ft,Mt,bt,mt,Ot,j,dt=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=ct.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&j!==void 0&&(vt=vt[j]),vt){$.bindFramebuffer(A.FRAMEBUFFER,vt);try{let zt=B.textures[dt],Wt=zt.format,kt=zt.type;if(!X.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=B.width-bt&&Mt>=0&&Mt<=B.height-mt&&(B.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+dt),A.readPixels(ft,Mt,bt,mt,Ht.convert(Wt),Ht.convert(kt),Ot))}finally{let zt=p!==null?ct.get(p).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(B,ft,Mt,bt,mt,Ot,j,dt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=ct.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&j!==void 0&&(vt=vt[j]),vt)if(ft>=0&&ft<=B.width-bt&&Mt>=0&&Mt<=B.height-mt){$.bindFramebuffer(A.FRAMEBUFFER,vt);let zt=B.textures[dt],Wt=zt.format,kt=zt.type;if(!X.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,re),A.bufferData(A.PIXEL_PACK_BUFFER,Ot.byteLength,A.STREAM_READ),B.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+dt),A.readPixels(ft,Mt,bt,mt,Ht.convert(Wt),Ht.convert(kt),0);let ge=p!==null?ct.get(p).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,ge);let Se=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Kl(A,Se,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,re),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ot),A.deleteBuffer(re),A.deleteSync(Se),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ft=null,Mt=0){let bt=Math.pow(2,-Mt),mt=Math.floor(B.image.width*bt),Ot=Math.floor(B.image.height*bt),j=ft!==null?ft.x:0,dt=ft!==null?ft.y:0;ht.setTexture2D(B,0),A.copyTexSubImage2D(A.TEXTURE_2D,Mt,0,0,j,dt,mt,Ot),$.unbindTexture()};let je=A.createFramebuffer(),bn=A.createFramebuffer();this.copyTextureToTexture=function(B,ft,Mt=null,bt=null,mt=0,Ot=null){Ot===null&&(mt!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ot=mt,mt=0):Ot=0);let j,dt,vt,zt,Wt,kt,re,ge,Se,Ae=B.isCompressedTexture?B.mipmaps[Ot]:B.image;if(Mt!==null)j=Mt.max.x-Mt.min.x,dt=Mt.max.y-Mt.min.y,vt=Mt.isBox3?Mt.max.z-Mt.min.z:1,zt=Mt.min.x,Wt=Mt.min.y,kt=Mt.isBox3?Mt.min.z:0;else{let on=Math.pow(2,-mt);j=Math.floor(Ae.width*on),dt=Math.floor(Ae.height*on),B.isDataArrayTexture?vt=Ae.depth:B.isData3DTexture?vt=Math.floor(Ae.depth*on):vt=1,zt=0,Wt=0,kt=0}bt!==null?(re=bt.x,ge=bt.y,Se=bt.z):(re=0,ge=0,Se=0);let we=Ht.convert(ft.format),ie=Ht.convert(ft.type),Ee;ft.isData3DTexture?(ht.setTexture3D(ft,0),Ee=A.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(ht.setTexture2DArray(ft,0),Ee=A.TEXTURE_2D_ARRAY):(ht.setTexture2D(ft,0),Ee=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,ft.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,ft.unpackAlignment);let ae=A.getParameter(A.UNPACK_ROW_LENGTH),oe=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ve=A.getParameter(A.UNPACK_SKIP_PIXELS),Pe=A.getParameter(A.UNPACK_SKIP_ROWS),He=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ae.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ae.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,zt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,kt);let xe=B.isDataArrayTexture||B.isData3DTexture,qe=ft.isDataArrayTexture||ft.isData3DTexture;if(B.isDepthTexture){let on=ct.get(B),Ke=ct.get(ft),$e=ct.get(on.__renderTarget),Rs=ct.get(Ke.__renderTarget);$.bindFramebuffer(A.READ_FRAMEBUFFER,$e.__webglFramebuffer),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Xn=0;Xn<vt;Xn++)xe&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,mt,kt+Xn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(ft).__webglTexture,Ot,Se+Xn)),A.blitFramebuffer(zt,Wt,j,dt,re,ge,j,dt,A.DEPTH_BUFFER_BIT,A.NEAREST);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(mt!==0||B.isRenderTargetTexture||ct.has(B)){let on=ct.get(B),Ke=ct.get(ft);$.bindFramebuffer(A.READ_FRAMEBUFFER,je),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,bn);for(let $e=0;$e<vt;$e++)xe?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,on.__webglTexture,mt,kt+$e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,on.__webglTexture,mt),qe?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ke.__webglTexture,Ot,Se+$e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ke.__webglTexture,Ot),mt!==0?A.blitFramebuffer(zt,Wt,j,dt,re,ge,j,dt,A.COLOR_BUFFER_BIT,A.NEAREST):qe?A.copyTexSubImage3D(Ee,Ot,re,ge,Se+$e,zt,Wt,j,dt):A.copyTexSubImage2D(Ee,Ot,re,ge,zt,Wt,j,dt);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else qe?B.isDataTexture||B.isData3DTexture?A.texSubImage3D(Ee,Ot,re,ge,Se,j,dt,vt,we,ie,Ae.data):ft.isCompressedArrayTexture?A.compressedTexSubImage3D(Ee,Ot,re,ge,Se,j,dt,vt,we,Ae.data):A.texSubImage3D(Ee,Ot,re,ge,Se,j,dt,vt,we,ie,Ae):B.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ot,re,ge,j,dt,we,ie,Ae.data):B.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ot,re,ge,Ae.width,Ae.height,we,Ae.data):A.texSubImage2D(A.TEXTURE_2D,Ot,re,ge,j,dt,we,ie,Ae);A.pixelStorei(A.UNPACK_ROW_LENGTH,ae),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,oe),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ve),A.pixelStorei(A.UNPACK_SKIP_ROWS,Pe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,He),Ot===0&&ft.generateMipmaps&&A.generateMipmap(Ee),$.unbindTexture()},this.initRenderTarget=function(B){ct.get(B).__webglFramebuffer===void 0&&ht.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ht.setTextureCube(B,0):B.isData3DTexture?ht.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ht.setTexture2DArray(B,0):ht.setTexture2D(B,0),$.unbindTexture()},this.resetState=function(){P=0,I=0,p=null,$.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Ch=`#vivre{position:fixed;inset:0;z-index:3000;background:#0d1c24;color:#fff;font:15px/1.35 Overpass,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color-scheme:dark;-webkit-tap-highlight-color:transparent}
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
`;var jt=(i,t,e)=>Math.max(t,Math.min(e,i)),At=(i,t,e)=>i+(t-i)*e,Ce=(i,t,e)=>(e=jt((e-i)/(t-i),0,1),e*e*(3-2*e)),$t=(i,t,e)=>{let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296},wc=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s;return r=r*r*(3-2*r),o=o*o*(3-2*o),At(At($t(n,s,e),$t(n+1,s,e),r),At($t(n,s+1,e),$t(n+1,s+1,e),r),o)-.5},bi=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Ts=async(i,t="deflate-raw")=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(t))).arrayBuffer());async function Ph(i){let{bounds:[[t,e],[n,s]],relief:r}=i,o=Math.PI/180,a=111320*Math.cos((t+n)/2*o),l=111320,c=(s-e)*a,h=(n-t)*l,d=rt=>(rt-e)*a-c/2,f=rt=>h/2-(rt-t)*l,[g,w]=r.n,E=await Ts(bi(r.h)),x=g*w,u=new Float32Array(x);{let rt=new Int32Array(x);for(let gt=0,_t=0;gt<w;gt++)for(let Rt=0;Rt<g;Rt++,_t++){let Ct=E[_t]|E[_t+x]<<8,Gt=Ct&1?-(Ct+1>>1):Ct>>1;rt[_t]=_t?Gt+(Rt?rt[_t-1]:0)+(gt?rt[_t-g]:0)-(Rt&&gt?rt[_t-g-1]:0):r.z,u[_t]=rt[_t]/r.unit}}let S=1e9;for(let rt=0;rt<x;rt++)u[rt]<S&&(S=u[rt]);for(let rt=0;rt<x;rt++)u[rt]-=S;let b=c/(g-1),_=h/(w-1),L=(rt,gt,_t,Rt,Ct)=>gt+.5*Ct*(_t-rt+Ct*(2*rt-5*gt+4*_t-Rt+Ct*(3*(gt-_t)+Rt-rt))),P=(rt,gt)=>{let _t=jt((rt+c/2)/b,1,g-3.001),Rt=jt((gt+h/2)/_,1,w-3.001),Ct=_t|0,Gt=Rt|0,Ut=_t-Ct,Yt=Rt-Gt,Zt=(Gt-1)*g+Ct-1,se=ce=>L(u[ce],u[ce+1],u[ce+2],u[ce+3],Ut);return L(se(Zt),se(Zt+g),se(Zt+2*g),se(Zt+3*g),Yt)},I=(rt,gt)=>{let _t=jt((rt+c/2)/b,0,g-1.001),Rt=jt((gt+h/2)/_,0,w-1.001),Ct=_t|0,Gt=Rt|0,Ut=_t-Ct,Yt=Rt-Gt,Zt=Gt*g+Ct;return At(At(u[Zt],u[Zt+1],Ut),At(u[Zt+g],u[Zt+g+1],Ut),Yt)},p=(rt,gt)=>Math.hypot(I(rt+9,gt)-I(rt-9,gt),I(rt,gt+9)-I(rt,gt-9))/18,v={trail:0,foot:1,road:2,major:3},m=[.55,.9,4.2,6.6],y=32,R=new Map,O=(rt,gt)=>rt*4096+gt,T=[],F=(rt,gt,_t,Rt,Ct,Gt)=>{let Ut=T.length/6;T.push(rt,gt,_t,Rt,Ct,Gt);let Yt=12,Zt=Math.floor((Math.min(rt,_t)-Yt+c/2)/y),se=Math.floor((Math.max(rt,_t)+Yt+c/2)/y),ce=Math.floor((Math.min(gt,Rt)-Yt+h/2)/y),Ue=Math.floor((Math.max(gt,Rt)+Yt+h/2)/y);for(let ue=Zt;ue<=se;ue++)for(let Fe=ce;Fe<=Ue;Fe++){let De=O(ue,Fe),Jt=R.get(De);Jt||R.set(De,Jt=[]),Jt.push(Ut)}},D=[];for(let rt in i.vec)for(let gt of i.vec[rt]){let _t=gt.map(Rt=>[d(Rt[1]),f(Rt[0])]);D.push({k:v[rt],p:_t});for(let Rt=1;Rt<_t.length;Rt++)F(..._t[Rt-1],..._t[Rt],v[rt],-1)}let H={d:99,k:-1,x:0,z:0,s:0},W=(rt,gt,_t=12,Rt=null)=>{H.d=_t,H.k=-1;let Ct=R.get(O(Math.floor((rt+c/2)/y),Math.floor((gt+h/2)/y)));if(Ct)for(let Gt of Ct){let Ut=Gt*6;if(Rt&&!Rt(T[Ut+4],T[Ut+5]))continue;let Yt=T[Ut],Zt=T[Ut+1],se=T[Ut+2]-Yt,ce=T[Ut+3]-Zt,Ue=jt(((rt-Yt)*se+(gt-Zt)*ce)/(se*se+ce*ce||1),0,1),ue=Yt+se*Ue,Fe=Zt+ce*Ue,De=Math.hypot(rt-ue,gt-Fe);De<H.d&&(H.d=De,H.k=T[Ut+4],H.x=ue,H.z=Fe,H.s=T[Ut+5]<0?-1:T[Ut+5]+Ue)}return H},V=8,Z=i.bati.n,tt=new Float32Array(Z*V),N=new Int32Array(Z),q=[],K=100,et=Math.ceil(c/K),nt=new Uint8Array(et*Math.ceil(h/K)),G=new Map;{let rt=await Ts(bi(i.bati.d)),gt=[3,3,2,2,2,2],_t=gt.map(()=>new Int32Array(Z)),Rt=0;gt.forEach((Ut,Yt)=>{for(let Zt=0;Zt<Ut;Zt++)for(let se=0;se<Z;se++)_t[Yt][se]|=rt[Rt++]<<8*Zt});let Ct=0,Gt=0;for(let Ut=0;Ut<Z;Ut++){let Yt=Oe=>Oe&1?-(Oe+1>>1):Oe>>1;Ct+=Yt(_t[0][Ut]),Gt+=Yt(_t[1][Ut]);let Zt=Ct/10-c/2,se=Gt/10-h/2,ce=_t[5][Ut],Ue=ce&7,ue=ce>>3&7;Ue!==1?q.push({i:Ut,n:1,et:ue}):q[q.length-1].n++;let Fe=q.length-1;N[Ut]=Fe,tt.set([Zt,se,_t[2][Ut]/10,_t[3][Ut]/10,_t[4][Ut]/4096*2*Math.PI,Ue<3?ue>1?5.5:2.75:(ce>>6)/4,$t(Fe,1,5),Ue],Ut*V);let De=((se+h/2)/K|0)*et+((Zt+c/2)/K|0);Ue!==1&&nt[De]<255&&nt[De]++;let Jt=O((Zt+c/2)/128|0,(se+h/2)/128|0),fe=G.get(Jt);fe||G.set(Jt,fe=[]),fe.push(Ut)}}let J=(rt,gt)=>{let _t=0,Rt=(rt+c/2)/K-.5,Ct=(gt+h/2)/K-.5,Gt=Math.floor(Rt),Ut=Math.floor(Ct),Yt=Rt-Gt,Zt=Ct-Ut;for(let[se,ce,Ue]of[[Gt,Ut,(1-Yt)*(1-Zt)],[Gt+1,Ut,Yt*(1-Zt)],[Gt,Ut+1,(1-Yt)*Zt],[Gt+1,Ut+1,Yt*Zt]])_t+=Ue*Math.min(4,se>=0&&ce>=0&&se<et&&nt[ce*et+se]||0);return _t/4},it=(rt,gt,_t,Rt)=>{for(let Ct=Math.floor((rt-_t+c/2)/128);Ct<=Math.floor((rt+_t+c/2)/128);Ct++)for(let Gt=Math.floor((gt-_t+h/2)/128);Gt<=Math.floor((gt+_t+h/2)/128);Gt++){let Ut=G.get(O(Ct,Gt));if(Ut)for(let Yt of Ut)Rt(Yt*V)}},M=(rt,gt,_t)=>{let Rt=Math.cos(tt[rt+4]),Ct=Math.sin(tt[rt+4]),Gt=gt-tt[rt],Ut=_t-tt[rt+1],Yt=Math.abs(Gt*Rt+Ut*Ct)-tt[rt+2]/2,Zt=Math.abs(Ut*Rt-Gt*Ct)-tt[rt+3]/2;return Yt>0&&Zt>0?Math.hypot(Yt,Zt):Math.max(Yt,Zt)},k=new Set,U=(rt,gt,_t)=>{let Rt=!1;return it(rt,gt,70,Ct=>{!Rt&&!k.has(Ct)&&M(Ct,rt,gt)<_t&&(Rt=!0)}),Rt},A=rt=>{let gt=q[rt];if(gt.y===void 0){let _t=1e9,Rt=-1e9;for(let Ct=gt.i;Ct<gt.i+gt.n;Ct++){let Gt=Ct*V,Ut=Math.cos(tt[Gt+4]),Yt=Math.sin(tt[Gt+4]);for(let[Zt,se]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let ce=I(tt[Gt]+(Ut*Zt*tt[Gt+2]-Yt*se*tt[Gt+3])/2,tt[Gt+1]+(Yt*Zt*tt[Gt+2]+Ut*se*tt[Gt+3])/2);_t=Math.min(_t,ce),Rt=Math.max(Rt,ce)}}gt.mn=_t,gt.mx=Rt,gt.y=Math.max(At(_t,Rt,.72),Rt-1.4)+.25}return gt.y},Q=new Map;q.forEach((rt,gt)=>{let _t=rt.i*V,Rt=Math.hypot(tt[_t+2],tt[_t+3])/2+9;if(!(tt[_t+7]>2))for(let Ct=Math.floor((tt[_t]-Rt)/32);Ct<=Math.floor((tt[_t]+Rt)/32);Ct++)for(let Gt=Math.floor((tt[_t+1]-Rt)/32);Gt<=Math.floor((tt[_t+1]+Rt)/32);Gt++){let Ut=O(Ct+2e3,Gt+2e3),Yt=Q.get(Ut);Yt||Q.set(Ut,Yt=[]),Yt.push(gt)}});let st=(rt,gt,_t)=>{let Rt=Q.get(O(Math.floor(rt/32)+2e3,Math.floor(gt/32)+2e3));if(Rt)for(let Ct of Rt){let Gt=q[Ct],Ut=99;for(let se=Gt.i;se<Gt.i+Gt.n;se++)Ut=Math.min(Ut,M(se*V,rt,gt));if(Ut>7)continue;let Yt=A(Ct)-.22,Zt=Math.max(0,Ut-1.3);_t=Math.min(_t,Yt+Zt*.5),_t<Yt&&(_t+=Math.min(1.2,Yt-_t)*(1-Ce(1.2,5.5,Ut)))}return _t},X=(rt,gt)=>{let _t=90,Rt=0,Ct=0,Gt=-1,Ut=Math.floor((rt+c/2)/y),Yt=Math.floor((gt+h/2)/y);for(let Zt=Ut-2;Zt<=Ut+2;Zt++)for(let se=Yt-2;se<=Yt+2;se++){let ce=R.get(O(Zt,se));if(ce)for(let Ue of ce){let ue=Ue*6;if(T[ue+4]<2||T[ue+5]>=0)continue;let Fe=T[ue],De=T[ue+1],Jt=T[ue+2]-Fe,fe=T[ue+3]-De,Oe=jt(((rt-Fe)*Jt+(gt-De)*fe)/(Jt*Jt+fe*fe||1),0,1),rn=Math.hypot(rt-Fe-Jt*Oe,gt-De-fe*Oe);rn<_t&&(_t=rn,Rt=Fe+Jt*Oe,Ct=De+fe*Oe,Gt=T[ue+4])}}return{d:_t,x:Rt,z:Ct,k:Gt}},$=i.trail.pts,Y=$.map(rt=>[d(rt[1]),f(rt[0])]),ct=0,ht=[0];for(let rt=1;rt<Y.length;rt++)ht.push(ct+=Math.hypot(Y[rt][0]-Y[rt-1][0],Y[rt][1]-Y[rt-1][1]));let xt=Math.floor(ct),Tt=new Float32Array(xt),z=new Float32Array(xt);for(let rt=0,gt=0;rt<xt;rt++){for(;gt<ht.length-2&&ht[gt+1]<rt;)gt++;let _t=(rt-ht[gt])/(ht[gt+1]-ht[gt]||1);Tt[rt]=At(Y[gt][0],Y[gt+1][0],_t),z[rt]=At(Y[gt][1],Y[gt+1][1],_t)}let C=Math.hypot(Y[0][0]-Y[Y.length-1][0],Y[0][1]-Y[Y.length-1][1])<40,ot=rt=>(C?(rt%xt+xt)%xt:jt(rt,0,xt-1))|0,pt=(rt,gt)=>{let _t=Math.ceil(gt*2.5),Rt=[],Ct=0;for(let Ut=-_t;Ut<=_t;Ut++)Ct+=Rt[Ut+_t]=Math.exp(-Ut*Ut/(2*gt*gt));let Gt=new Float32Array(xt);for(let Ut=0;Ut<xt;Ut++){let Yt=0;for(let Zt=-_t;Zt<=_t;Zt++)Yt+=rt[ot(Ut+Zt)]*Rt[Zt+_t];Gt[Ut]=Yt/Ct}return Gt},St=new Uint8Array(xt),yt=new Float32Array(xt);for(let rt=0;rt<xt;rt++){let gt=W(Tt[rt],z[rt],9);St[rt]=gt.k<0?0:gt.k}for(let rt=0;rt<xt;){let gt=rt;for(;gt<xt&&St[gt]>=2==St[rt]>=2;)gt++;if(St[rt]>=2&&gt-rt<14)for(let _t=rt;_t<gt;_t++)St[_t]=1;rt=gt}for(let rt=0;rt<xt;rt++)yt[rt]=St[rt]===2?1.25:St[rt]===3?8.8:0;let Qt=pt(yt,7),Pt=pt(Tt,2.2),te=pt(z,2.2);for(let rt=0;rt<xt;rt++){let gt=ot(rt-1),_t=ot(rt+1),Rt=Pt[_t]-Pt[gt],Ct=te[_t]-te[gt],Gt=Math.hypot(Rt,Ct)||1;Tt[rt]=Pt[rt]-Ct/Gt*Qt[rt],z[rt]=te[rt]+Rt/Gt*Qt[rt]}{let rt=pt(Tt,1.6),gt=pt(z,1.6);Tt.set(rt),z.set(gt)}for(let rt=0;rt<xt;rt++)it(Tt[rt],z[rt],70,gt=>{M(gt,Tt[rt],z[rt])<.35&&k.add(gt)});let at=new Map;for(let rt=0;rt<xt;rt++){let gt=O(Math.floor(Tt[rt]/8)+2e3,Math.floor(z[rt]/8)+2e3),_t=at.get(gt);_t||at.set(gt,_t=[]),_t.push(rt)}let Ft=(rt,gt,_t)=>{let Rt=Math.floor(rt/8)+2e3,Ct=Math.floor(gt/8)+2e3;for(let Gt=Rt-1;Gt<=Rt+1;Gt++)for(let Ut=Ct-1;Ut<=Ct+1;Ut++)for(let Yt of at.get(O(Gt,Ut))||[])if(Math.hypot(Tt[Yt]-rt,z[Yt]-gt)<_t)return!0;return!1};for(let rt=0;rt<xt;rt+=2){let gt=ot(rt+2);St[rt]<2&&(C||gt>rt)&&F(Tt[rt],z[rt],Tt[gt],z[gt],0,rt)}let It=(i.ruisseaux||[]).map(rt=>{let gt=[];for(let _t=0;_t<rt.length;_t+=2)gt.push([d(rt[_t+1]),f(rt[_t])]);return gt}),wt=new Map,Ht=[];for(let rt of It)for(let gt=1;gt<rt.length;gt++){let _t=Ht.length/4,[Rt,Ct]=rt[gt-1],[Gt,Ut]=rt[gt];Ht.push(Rt,Ct,Gt,Ut);for(let Yt=Math.floor((Math.min(Rt,Gt)-6)/y);Yt<=Math.floor((Math.max(Rt,Gt)+6)/y);Yt++)for(let Zt=Math.floor((Math.min(Ct,Ut)-6)/y);Zt<=Math.floor((Math.max(Ct,Ut)+6)/y);Zt++){let se=O(Yt+2e3,Zt+2e3),ce=wt.get(se);ce||wt.set(se,ce=[]),ce.push(_t)}}let Dt={d:9,x:0,z:0},ne=(rt,gt)=>{Dt.d=9;let _t=wt.get(O(Math.floor(rt/y)+2e3,Math.floor(gt/y)+2e3));if(_t)for(let Rt of _t){let Ct=Rt*4,Gt=Ht[Ct],Ut=Ht[Ct+1],Yt=Ht[Ct+2]-Gt,Zt=Ht[Ct+3]-Ut,se=jt(((rt-Gt)*Yt+(gt-Ut)*Zt)/(Yt*Yt+Zt*Zt||1),0,1),ce=Math.hypot(rt-Gt-Yt*se,gt-Ut-Zt*se);ce<Dt.d&&(Dt.d=ce,Dt.x=Gt+Yt*se,Dt.z=Ut+Zt*se)}return Dt},lt={},Nt=new Map,Bt=(rt,gt)=>{let _t=Nt.get(O(Math.floor(rt/y)+2e3,Math.floor(gt/y)+2e3));if(_t)for(let[Rt,Ct,Gt,Ut,Yt]of _t){let Zt=Gt-Rt,se=Ut-Ct,ce=jt(((rt-Rt)*Zt+(gt-Ct)*se)/(Zt*Zt+se*se||1),0,1);if(Math.hypot(rt-Rt-Zt*ce,gt-Ct-se*ce)<Yt/2+.5)return!0}return!1},Vt=(rt,gt,_t=!0)=>{let Rt=P(rt,gt);if(!_t)return Rt;let Ct=W(rt,gt,12),Gt=Ct.k<0?0:m[Ct.k],Ut=Ct.k>=2?Ce(.15,.4,J(rt,gt)):0,Yt=Ut*2.9,Zt=Ct.k<0?1:Ce(Gt+Yt,Gt+Yt+2.8,Ct.d),se=wc(rt/5.3,gt/5.3,21),ce=se*.34+wc(rt/1.7,gt/1.7,22)*.11;if(Rt=st(rt,gt,Rt),Ct.k>=0&&Zt<1){let ue=P(Ct.x,Ct.z);Rt=At(At(ue,Rt,Ct.k>=2?.12+.55*Ce(Gt,Gt+Yt+.1,Ct.d):.22),Rt,Zt),Ct.k===0&&(Rt-=.07*(1-Ce(.2,.9,Ct.d)))}if(Ut>0&&Ct.d>Gt-.2&&Ct.d<Gt+1.6){let ue=(.2+.36*(se+.5))*Ce(Gt-.15,Gt+.5,Ct.d)*(1-Ce(Gt+.75,Gt+1.5,Ct.d));lt.prepare&&lt.prepare(rt,gt),!Bt(rt,gt)&&!Ft(rt,gt,1.5)&&(Rt+=ue*Ut*(.75+.9*(wc(rt/.9,gt/.9,23)+.5)*.5))}let Ue=ne(rt,gt);if(Ue.d<5&&Zt>0){let ue=P(Ue.x,Ue.z);Rt=At(Rt,At(Math.min(ue,Rt+.3)-.62,Rt,Ce(.7,3.8,Ue.d)),Zt)}return Rt+ce*Zt*Zt*(1-.6*Ut)},Lt=(rt,gt)=>{gt=C?(gt%xt+xt)%xt:jt(gt,0,xt-1);let _t=gt|0;return At(rt[_t],rt[ot(_t+1)],gt-_t)},Et=new Float32Array(xt);for(let rt=0;rt<xt;rt++)Et[rt]=Vt(Tt[rt],z[rt]);let ee=pt(Et,1.3);return Object.assign(lt,{X:d,Z:f,WX:c,WZ:h,KX:a,KY:l,N:xt,boucle:C,ix:ot,px:Tt,pz:z,py:ee,sol:St,at:Lt,h:Vt,lisse:P,vite:I,pente:p,proche:W,ville:J,autour:it,dedans:U,ote:k,passe:Ft,F:tt,FS:V,BN:Z,GR:q,GI:N,socle:A,rue:X,ecart:M,entrees:Nt,lines:D,HALF:m,C:y,z0:S,far:null,ruisseaux:It,flot:ne,entree:Bt,allees:[]})}var Ih=Math.PI/180,cr=i=>new le(i),N0={matin:[[127,12],"#ffd9b0",2.5,"#a9c2ea",.56,"#c9d4e6",.34,"#f3e2d2","#6f9fd6",1,.66],jour:[[196,27],"#fff0dc",2.5,"#a6c4f0",.6,"#dbe4f0",.36,"#d3e2f0","#4a86cf",.8,.52],soir:[[236,5],"#ffa873",2.5,"#9caee0",.5,"#bdb4d2",.28,"#ffc8a0","#6a86c4",1.2,.84],nuit:[[118,40],"#b9cdff",.085,"#7f97cf",.029,"#98a9cf",.02,"#1b2234","#050a18",.75,1.75]},Xt={uSun:{value:new ut(0,1,0)},uSunC:{value:new le},uSkyC:{value:new le},uGndC:{value:new le},uHor:{value:new le},uZen:{value:new le},uAir:{value:new he(1,1)},uTime:{value:0},uWind:{value:new ut(.8,.6,.8)},ex:1,uSoir:{value:0},uNuit:{value:0},uEye:{value:new ut},uOm:{value:null},uOmS:{value:new he(1,1)},uL0:{value:null},uL1:{value:null},uK0:{value:new ut(1e9,0,1)},uK1:{value:new ut(1e9,0,1)},uLampe:{value:new be(0,0,-1,0)},uMet:{value:new be(0,0,0,0)},uVoile:{value:new le}},Dh=`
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
`,Le=Dh,Uh=i=>{Le=(i?`
#define HDR
`:"")+Dh},Re={sun:new le,sky:new le,gnd:new le,hor:new le,zen:new le,ex:1},Lh=i=>{let t=i.r*.3+i.g*.55+i.b*.15;return new le(t*.97,t*.995,t*1.045)};function Nh(i){let[[t,e],n,s,r,o,a,l,c,h,d,f]=N0[i],g=t*Ih,w=e*Ih;Xt.uSun.value.set(Math.sin(g)*Math.cos(w),Math.sin(w),-Math.cos(g)*Math.cos(w)),Xt.uSunC.value.copy(cr(n)).multiplyScalar(s),Xt.uSkyC.value.copy(cr(r)).multiplyScalar(o),Xt.uGndC.value.copy(cr(a)).multiplyScalar(l),Xt.uHor.value.copy(cr(c)),Xt.uZen.value.copy(cr(h)),Xt.uAir.value.set(d,f),Xt.ex=Re.ex=f,Re.sun.copy(Xt.uSunC.value),Re.sky.copy(Xt.uSkyC.value),Re.gnd.copy(Xt.uGndC.value),Re.hor.copy(Xt.uHor.value),Re.zen.copy(Xt.uZen.value),Xt.uSoir.value=i==="soir"?1:0,Xt.uNuit.value=i==="nuit"?1:0}function Fh(i,t,e,n){let s=Math.max(Ce(0,.55,i)*.95,t*Ce(e+22,e-40,n)),r=Xt.uNuit.value>.5;if(Xt.uMet.value.set(i,t,e,s),i+t<.001){Xt.uSunC.value.copy(Re.sun),Xt.uSkyC.value.copy(Re.sky),Xt.uGndC.value.copy(Re.gnd),Xt.uHor.value.copy(Re.hor),Xt.uZen.value.copy(Re.zen),Xt.ex=Re.ex;return}let o=Lh(Re.sun),a=Lh(Re.sky).lerp(Re.sky,.35);a.r+=o.r*(r?.02:.1),a.g+=o.g*(r?.02:.1),a.b+=o.b*(r?.02:.1),r&&(a.r+=.017,a.g+=.01,a.b+=.004);let l=a.clone().multiplyScalar(r?1.05:.94),c=new le(Re.sun.r*.34+Re.sky.r,Re.sun.g*.34+Re.sky.g,Re.sun.b*.34+Re.sky.b);r&&c.set(Re.sun.r*.34+Re.sky.r+.02,Re.sun.g*.34+Re.sky.g+.011,Re.sun.b*.34+Re.sky.b+.004),Xt.uSunC.value.copy(Re.sun).multiplyScalar(1-.95*s),Xt.uSkyC.value.copy(Re.sky).lerp(a,s),Xt.uGndC.value.copy(Re.gnd).lerp(a.clone().multiplyScalar(.72),s),Xt.uVoile.value.copy(c).lerp(l,s),Xt.uHor.value.copy(Re.hor).lerp(l,s),Xt.uZen.value.copy(Re.zen).lerp(l.clone().multiplyScalar(.8),s),Xt.ex=At(Re.ex,r?Re.ex:Math.min(1.25,Re.ex*1.75),s)}function zh(i,t){let e=new ye({side:en,depthWrite:!1,depthTest:!0,uniforms:{...Xt,Q:{value:t}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D Q;${Le}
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
gl_FragColor=vec4(tone(c),1.);}`}),n=new _e(new ri(1,48,24),e);return n.frustumCulled=!1,n.renderOrder=5,i.add(n),n}function Bh(i,t,e){let n=new pe,s=new Float32Array(e*4);for(let a=0;a<e;a++)s.set([$t(a,1,1),$t(a,2,1),$t(a,3,1),$t(a,4,1)],a*4);n.setAttribute("position",new Kt(new Float32Array(e*3),3)),n.setAttribute("a",new Kt(s,4));let r={value:1},o=[1,3.1].map((a,l)=>{let c=new ye({transparent:!0,depthWrite:!1,uniforms:{...Xt,uPix:r,uB:{value:a}},vertexShader:`attribute vec4 a;uniform float uPix,uB;varying float k;varying vec3 vL;${Le}
void main(){vec3 b=vec3(26.,11.,26.)*uB;vec3 w=a.xyz*b;float t=uTime,f=uMet.x,g=.6+.4*sin(t*.21)*sin(t*.083+1.);w+=vec3(sin(t*.7+a.w*40.)*.6+t*(.5+2.1*f*g),-t*(.9+a.w*.7+f*.5),cos(t*.5+a.w*50.)*.6+t*.8*f*g);
vec3 r=mod(w-uEye,b)-b*.5;r.y+=2.;vec4 q=viewMatrix*vec4(r+uEye,1.);float d=length(r);gl_Position=projectionMatrix*q;gl_PointSize=uPix*(.012+.016*a.w)*(1.+.85*f)*mix(1.,2.1,step(1.5,uB))/max(-q.z,.3);k=smoothstep(1.,2.6,d)*smoothstep(b.x*.5,b.x*.3,d)*.85;vL=vec3(.9)*(uSkyC*(1.3+.45*f)+uSunC*.25+nui(r+uEye,normalize(-r),1.)*1.6);}`,fragmentShader:`varying float k;varying vec3 vL;${Le}void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*k;if(a<.02)discard;gl_FragColor=vec4(tone(vL),a*.92);}`}),h=new Cn(l?n.clone():n,c);return h.frustumCulled=!1,h.renderOrder=9,i.add(h),h});return{uPix:r,L:o,maj(a){o[0].geometry.setDrawRange(0,Math.round(At(t,e,Ce(0,.9,a)))),o[1].visible=a>.04,o[1].geometry.setDrawRange(0,Math.round(e*.8*Ce(0,1,a)))}}}function Oh(i,t){let e=new Fn;e.setAttribute("position",new Kt(new Float32Array([0,0,-.34,.1,0,.12,-.1,0,.12,.03,0,-.1,.62,0,.02,.07,0,.16,.62,0,.02,1.12,0,.2,.56,0,.2,-.03,0,-.1,-.07,0,.16,-.62,0,.02,-.62,0,.02,-.56,0,.2,-1.12,0,.2,0,0,.1,.11,0,.4,-.11,0,.4]),3)),e.instanceCount=t;let n=new Float32Array(t*4);for(let o=0;o<t;o++)n.set([$t(o,4,1),$t(o,4,2),$t(o,4,3),$t(o,4,4)],o*4);e.setAttribute("a",new Ge(n,4));let s=new ye({side:2,uniforms:{...Xt,uC:{value:new ut}},vertexShader:`attribute vec4 a;uniform vec3 uC;varying vec3 vW;${Le}
void main(){float t=uTime*(.10+.07*a.x)*(a.w>.5?1.:-1.)+a.y*40.,R=22.+75.*a.x;vec3 c=uC+vec3((a.y-.5)*190.,26.+44.*a.z,(a.w-.5)*190.);vec3 o=c+vec3(cos(t)*R,sin(t*.7+a.z*9.)*5.,sin(t)*R);float s=a.w>.5?1.:-1.;vec2 d=vec2(-sin(t),cos(t))*s;float plane=smoothstep(-.2,.5,sin(uTime*.23+a.z*30.)),f=sin(uTime*(7.+3.*a.x)+a.y*20.)*(1.-plane);vec3 p=position*(.75+.55*a.x);float w=abs(position.x);p.y+=w*(.16+f*.75)*.8;p.xy=mat2(.93,.36*s,-.36*s,.93)*p.xy;vec3 q=vec3(-d.y*p.x-d.x*p.z,p.y,d.x*p.x-d.y*p.z);vW=o+q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;${Le}void main(){vec3 r=vW-cameraPosition;gl_FragColor=vec4(tone(air(vec3(.035,.03,.026)*(uSkyC*1.5+uSunC*.4),r)),1.);}`}),r=new _e(e,s);return r.frustumCulled=!1,i.add(r),{o:r,maj(o){let a=s.uniforms.uC.value;a.distanceTo(o)>260&&a.copy(o)}}}var pn=Math.PI,lr=(i,t)=>((t-i+pn)%(2*pn)+2*pn)%(2*pn)-pn,As=(i,t)=>jt(i,-t,t),F0={pas:{d:.64,ph:[.25,.75,0,.5],F:.75,bob:.012},trot:{d:.44,ph:[.5,0,0,.5],F:1.25,bob:.035},galop:{d:.28,ph:[.5,.6,.02,.12],F:1.7,bob:.16,saut:1},bond:{d:.24,ph:[0,.02,.03,.05],F:1.9,bob:.42,saut:1}},z0={biche:{nom:"cerf",pas:[1,1.25],trot:[3,2],galop:[8,4.4],bond:[7.5,4.6],lev:.1,neige:.06,cou:[-1.05,-.78,.95],son:1},cerf:{nom:"cerf",pas:[1,1.35],trot:[3,2.1],galop:[8,4.6],bond:[7.5,4.8],lev:.1,neige:.06,cou:[-1.02,-.74,.92],son:1},renard:{nom:"renard",pas:[.8,.62],trot:[2.6,.98],galop:[8,2.1],bond:[6,2.1],lev:.05,neige:.025,cou:[-.75,-.5,.25],son:.35},elan:{nom:"elan",pas:[1.1,2.15],trot:[4,3.4],galop:[7,4.6],bond:[7,4.6],lev:.22,neige:.12,cou:[-.62,-.36,.3],son:1.6}},Ec={cerf:[" cerf mulet"," cerfs mulets"],renard:[" renard roux"," renards roux"],elan:[" \xE9lan"," \xE9lans"]};async function kh(i,t,e,n,s){let r=n.os.length,o=Object.fromEntries(n.os.map((M,k)=>[M,k])),a={};await Promise.all(Object.entries(n.betes).map(async([M,k])=>{let U=(await Ts(bi(k.d))).buffer,A=k.n,Q=new pe,st=(Y,ct,ht)=>new Y(U.slice(ct,ct+ht*Y.BYTES_PER_ELEMENT)),X=st(Int16Array,0,A*3),$=new Float32Array(A*3);for(let Y=0;Y<A*3;Y++)$[Y]=X[Y]/32767*k.e;Q.setAttribute("position",new Kt($,3)),Q.setAttribute("nm",new Kt(st(Int8Array,A*6,A*4),4,!0)),Q.setAttribute("skinIndex",new Kt(st(Uint8Array,A*10,A*4),4)),Q.setAttribute("skinWeight",new Kt(st(Uint8Array,A*14,A*4),4,!0)),Q.setAttribute("c",new Kt(st(Uint8Array,A*18,A*4),4,!0)),Q.setIndex(new Kt(st(Uint16Array,A*22,k.t*3),1)),a[M]={g:Q,J:k.j}}));let l=new ye({lights:!0,side:2,uniforms:{...Mn.clone(qt.lights),...Xt,Q:{value:e.Q}},vertexShader:`#include <common>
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
varying vec3 vW,vN,vC,vP;varying float vM;uniform sampler2D Q;${Le}
/* le faisceau \xE9troit de la frontale porte jusqu'\xE0 l'animal */
vec3 phare(vec3 n){if(uLampe.w<=0.)return vec3(0.);vec3 r=vW-uEye;float d=length(r);r/=d;return vec3(1.,.94,.85)*uLampe.w*smoothstep(.80,.985,dot(r,uLampe.xyz))*(.3+.7*max(dot(n,-r),0.))*.62/(1.+d*d*.0035);}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 e=r/d,n=normalize(vN);if(!gl_FrontFacing)n=-n;float sh=getShadowMask()*om(vW);vec3 k=mix(vec3(dot(vC,vec3(.3,.5,.2))),vC,.74)*.92,c;
if(vM<.5){/* poil : m\xE8ches couch\xE9es vers l'arri\xE8re, duvet clair en contre-jour */float f=1.-smoothstep(10.,38.,d);vec2 q=vec2(vP.z*3.2+vP.x*1.3,vP.y*7.5+abs(vP.x)*6.);vec4 a=texture2D(Q,q),b=texture2D(Q,q*2.7+.4);k*=mix(1.,.72+.24*a.r+.36*b.r,.35+.65*f);n=normalize(n+vec3(a.b-.5,(b.b-.5)*.7,a.a-.5)*.75*f);float ao=.62+.38*smoothstep(-.9,.3,n.y);c=k*(lum(n,sh,ao)+uSkyC*.40+nui(vW,n,.8)+phare(n));float z=pow(1.-max(dot(-e,normalize(vN)),0.),2.6);c+=sqrt(k)*z*(uSkyC*.22+uSunC*sh*(.05+.30*pow(max(dot(e,uSun),0.),2.))+nui(vW,-e,.8)*.10);
/* flocons accroch\xE9s au dos quand il neige */c=mix(c,vec3(.82,.88,.96)*(lum(n,sh,1.)+nui(vW,n,.8)),smoothstep(.55,.95,n.y+(b.r-.5)*.8)*uMet.x*.55);}
else if(vM<1.5){vec3 f=reflect(e,n);c=k*lum(n,sh,.6)+mix(uHor,uZen,.4)*smoothstep(.1,.8,f.y)*.35+uSunC*pow(max(dot(f,uSun),0.),90.)*2.*sh;if(uLampe.w>0.){/* reflet des yeux dans la frontale */vec3 v=normalize(vW-uEye);c+=vec3(.70,1.,.55)*uLampe.w*smoothstep(.72,.97,dot(v,uLampe.xyz))*smoothstep(-.15,.55,dot(n,-v))*3.4/(1.+d*d*.0009);}}
else{float w=vM<2.5?.35:.12;vec3 f=reflect(e,n);if(vM>2.5)k*=.75+.5*texture2D(Q,vec2(vP.x+vP.z,vP.y*.3)*6.).r;c=k*(lum(n,sh,.8)+nui(vW,n,.8)+phare(n))+mix(uHor,uZen,.4)*w*.2*smoothstep(0.,1.,f.y)+uSunC*pow(max(dot(f,uSun),0.),24.)*w*.3*sh;}
gl_FragColor=vec4(tone(air(c,r)),1.);}`}),c=140,h=new pe,d=new Kt(new Float32Array(c*3),3),f=new Kt(new Float32Array(c*4),4),g=new Kt(new Float32Array(c*3).fill(-99),3);h.setAttribute("position",d),h.setAttribute("v",f),h.setAttribute("b",g);let w=0,E=new ye({transparent:!0,depthWrite:!1,uniforms:{...Xt,uPix:e.uPix,Q:{value:e.Q}},vertexShader:`attribute vec4 v;attribute vec3 b;uniform float uPix;varying float vA,vB;varying vec3 vL,vW;${Le}
void main(){float t=uTime-b.x,k=t/b.y;vec3 p=position+(b.z>.5?v.xyz*(1.-exp(-t*2.2))/2.2+vec3(.25*t*t,.10*t,.1*t):v.xyz*t-vec3(0.,3.2*t*t,0.));vW=p;vB=v.w;vec4 q=viewMatrix*vec4(p,1.);float s=b.z>.5?.10+.50*k:.12+.42*k;vA=k<0.||k>1.?0.:(1.-k)*smoothstep(0.,.08,k)*(b.z>.5?.13:.72);gl_Position=vA>0.?projectionMatrix*q:vec4(2.);gl_PointSize=min(uPix*s/max(-q.z,.4),200.);vL=vec3(.86,.89,.94)*(uSkyC*1.2+uSunC*.5+nui(p,normalize(cameraPosition-p),.6)*1.2);}`,fragmentShader:`varying float vA,vB;varying vec3 vL,vW;uniform sampler2D Q;${Le}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.4+vB).r,a=smoothstep(1.,.2,r+(n-.5)*.9)*vA;if(a<.005)discard;gl_FragColor=vec4(tone(air(vL,vW-cameraPosition)),a);}`}),x=new Cn(h,E);x.frustumCulled=!1,x.renderOrder=8,t.add(x);let u=(M,k,U,A,Q,st,X,$)=>{let Y=w++%c;d.setXYZ(Y,M,k,U),f.setXYZW(Y,A,Q,st,Math.random()),g.setXYZ(Y,Xt.uTime.value,X,$?1:0),d.needsUpdate=f.needsUpdate=g.needsUpdate=!0},S=(M,k,U,A,Q)=>{for(let st=0;st<A;st++){let X=Math.random()*2*pn,$=Math.random();u(M+Math.cos(X)*.15*Q,k+.03,U+Math.sin(X)*.15*Q,Math.cos(X)*(.4+$)*Q,(.8+1.4*Math.random())*Q,Math.sin(X)*(.4+$)*Q,.55+.5*$,!1)}},b=new ut;class _{constructor(k){let{g:U,J:A}=a[k],Q=n.os.map(()=>new ms);this.k=k,this.q=z0[k],this.J=A,this.B=Q,Q.forEach((X,$)=>{let Y=n.par[$],ct=Y<0?[0,0,0]:A[Y];X.position.set(A[$][0]-ct[0],A[$][1]-ct[1],A[$][2]-ct[2]),X.rotation.order="YXZ",Y>=0&&Q[Y].add(X)}),this.m=new Xs(U,l),this.m.add(Q[0]),this.m.updateMatrixWorld(!0),this.m.bind(new Ys(Q)),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,this.m.visible=!1,this.m.rotation.order="YXZ",t.add(this.m);let st=X=>[-A[X][2],A[X][1]];this.L=["AG","AD","PG","PD"].map(X=>{let $=[0,1,2,3].map(xt=>o[X[0]+xt+X[1]]),Y=$.map(st),ct=[0,1,2].map(xt=>[Math.hypot(Y[xt+1][0]-Y[xt][0],Y[xt+1][1]-Y[xt][1]),Math.atan2(Y[xt+1][1]-Y[xt][1],Y[xt+1][0]-Y[xt][0])]),ht=(Y[2][0]-Y[0][0])*(Y[1][1]-Y[0][1])-(Y[2][1]-Y[0][1])*(Y[1][0]-Y[0][0]);return{I:$,Q:Y,s:ct,sg:Math.sign(ht),av:X[0]==="A",x:A[$[0]][0],base:Math.atan2(Y[3][1]-Y[0][1],Y[3][0]-Y[0][0]),app:!0}}),this.b0=st(0),this.t0=st(1),this.ec=this.L[0].Q[3][0]-this.L[2].Q[3][0],this.mi=(this.L[0].Q[3][0]+this.L[2].Q[3][0])/2}pose(k,U,A,Q=1){return Object.assign(this,{x:k,z:U,cap:A,cc:A,v:0,vc:0,al:"pas",ph:Math.random(),h:0,hc:0,look:0,lc:0,ly:0,lp:0,ech:Q,t:Math.random()*9,tq:Math.random()*9,plie:0,plc:0,saut:null,ry:0,tang:0,ro:[0,0],y:i.h(k,U)}),this.m.scale.setScalar(Q),this.m.visible=!0,this.maj(0,null),this}cache(){this.m.visible=!1}maj(k,U){let{q:A,B:Q,L:st,ech:X}=this,$=Jt=>k?1-Math.exp(-k*Jt):1,Y=F0[this.al],[ct,ht]=A[this.al];this.t+=k,this.v+=jt(this.vc-this.v,-k*(this.vc<.1?9:7),k*(this.al==="pas"?2.2:9));let xt=lr(this.cap,this.cc),Tt=jt(this.v/(ct*.5),0,1);this.cap+=jt(xt,-k*(1.1+this.v*.5),k*(1.1+this.v*.5))*(this.v>.05||Math.abs(xt)>.3?1:0),this.x+=Math.sin(this.cap)*this.v*k,this.z-=Math.cos(this.cap)*this.v*k;let z=ht*X*At(.55,1,jt(this.v/ct,0,1)),C=z*Y.d*(this.v>.03?1:0),ot=this.ph;this.ph=(this.ph+k*this.v/z)%1,this.ph<ot&&(this.tc=(this.tc||0)+1),this.h=At(this.h,this.hc,$(2.4)),this.look=At(this.look,this.lc,$(5)),this.plie=At(this.plie,this.plc,$(6)),this.am=At(this.am||0,Tt,$(8));let pt=this.am,St=Math.sin(this.cap),yt=Math.cos(this.cap),Qt=(Jt,fe)=>i.h(this.x+St*Jt+yt*fe,this.z-yt*Jt+St*fe)-A.neige*X,Pt=st.map(Jt=>Qt(Jt.Q[3][0]*X,Jt.x*X)),te=(Pt[0]+Pt[1])/2,at=(Pt[2]+Pt[3])/2;this.tang=At(this.tang,As(Math.atan2(te-at,this.ec*X),.7),$(9));let Ft=(te+at)/2;this.y=k?At(this.y,Ft,$(14)):Ft;let It=0,wt=0;if(this.saut){let Jt=this.saut;Jt.t+=k;let fe=Jt.t/Jt.d;fe<1?(It=4*Jt.h*fe*(1-fe),wt=At(.75,-1.05,Ce(.05,.95,fe)),this.x+=Math.sin(this.cap)*Jt.l/Jt.d*k,this.z-=Math.cos(this.cap)*Jt.l/Jt.d*k):(Jt.fini||(Jt.fini=!0,S(this.x+St*.4,this.y,this.z-yt*.4,14,1.1)),wt=-.85*(1-Ce(1.5,2.4,fe)),fe>2.4&&(this.saut=null))}let Ht=(this.ph-Y.ph[2]+2)%1,Dt=Y.saut?Ce(Y.d,1,Ht):0,ne=pt*Math.min(1.3,this.b0[1]/.84*(this.k==="renard"?1.35:1))*(Y.saut?Y.bob*4*Math.max(0,(Ht-Y.d)/(1-Y.d)*(1-(Ht-Y.d)/(1-Y.d))):Y.bob*Math.cos(this.ph*4*pn)),lt=Y.saut?pt*(this.al==="bond"?.16:.13)*Math.sin((Ht-Y.d*.5)*2*pn):0,Nt=this.al==="galop"?pt*.22*Math.cos((Ht-.05)*2*pn):0,Bt=this.m,Vt=this.tang+wt;Bt.position.set(this.x,this.y+It,this.z),Bt.rotation.set(Vt,-this.cap,As(-xt*this.v*.03,.12));let Lt=lt-Nt,Et=ne-this.plie*.1*this.b0[1],ee=lt+Nt-this.h*.06-this.plie*.05;Q[0].position.y=this.J[0][1]+Et,Q[0].rotation.x=Lt,Q[1].rotation.x=ee-Lt;let rt=(Jt,fe,Oe)=>[fe*Math.cos(Jt)-Oe*Math.sin(Jt),fe*Math.sin(Jt)+Oe*Math.cos(Jt)],gt=[this.b0[0],this.b0[1]+Et],_t=rt(Lt,this.t0[0]-this.b0[0],this.t0[1]-this.b0[1]),Rt=[gt[0]+_t[0],gt[1]+_t[1]],Ct=Math.cos(this.tang),Gt=Math.sin(this.tang);st.forEach((Jt,fe)=>{let Oe=(this.ph-Y.ph[fe]+2)%1,rn=Jt.Q[3],je=Oe>Y.d?(Oe-Y.d)/(1-Y.d):-1,bn,B=0,ft=0;je<0?bn=C/X*(.5-Oe/Y.d):(bn=C/X*(-.5+Ce(.05,.95,je)),B=Math.sin(je*pn)*A.lev*(Y.saut?1.5:this.al==="trot"?1.3:1)*pt,ft=Math.sin(jt(je*1.25,0,1)*pn)*pt,Y.saut&&(B+=ne*.92,bn*=1.15)),bn*=pt,this.saut&&!this.saut.fini&&(B+=.04,ft=Jt.av?.8:.3,bn+=Jt.av?.06:-.1);let Mt=It?0:(Pt[fe]-this.y)/X,bt=rn[0]+bn,mt=Mt,Ot=bt*Ct+mt*Gt,j=-rn[0]*0-bt*Gt+mt*Ct+rn[1]+B;It&&(Ot=bt,j=rn[1]+B),je<0&&Jt.sw&&this.v>3&&Y.saut&&pt>.5&&(fe%2===0&&S(this.x+St*bn,this.y,this.z-yt*bn,this.k==="renard"?1:3,this.k==="renard"?.5:.9),this.pose_=fe),Jt.sw=je>=0;let dt=Jt.av?Rt:gt,vt=Jt.av?ee:Lt,zt=Jt.av?this.t0:this.b0,Wt=rt(vt,Jt.Q[0][0]-zt[0],Jt.Q[0][1]-zt[1]),kt=[dt[0]+Wt[0],dt[1]+Wt[1]],[[re,ge],[Se,Ae],[we,ie]]=Jt.s,Ee=Math.atan2(j-kt[1],Ot-kt[0])-Jt.base,ae=ie+Ee*.85-ft*Y.F*(Jt.av?1:.62),oe=Ot-Math.cos(ae)*we,ve=j-Math.sin(ae)*we,Pe=oe-kt[0],He=ve-kt[1],xe=Math.hypot(Pe,He),qe=re+Se-.002;xe>qe&&(Pe*=qe/xe,He*=qe/xe,xe=qe),xe=Math.max(xe,Math.abs(re-Se)+.01);let on=Math.atan2(He,Pe),Ke=Math.acos(jt((re*re+xe*xe-Se*Se)/(2*re*xe),-1,1)),$e=on+Jt.sg*Ke,Rs=kt[0]+Math.cos($e)*re,Xn=kt[1]+Math.sin($e)*re,xu=Math.atan2(kt[1]+He-Xn,kt[0]+Pe-Rs),Ic=$e-ge,Lc=xu-Ae,Dc=ae-ie,_u=je<0?0:-ft*(Jt.av?1.1:1)+.25*Ce(.7,1,je);Q[Jt.I[0]].rotation.x=Ic-vt,Q[Jt.I[1]].rotation.x=Lc-Ic,Q[Jt.I[2]].rotation.x=Dc-Lc,Q[Jt.I[3]].rotation.x=lr(0,_u-Dc)});let Ut=A.cou,Yt=this.h,Zt=this.t,se=0,ce=0;if(U){let Jt=o.tete,fe=this.J[Jt][1]*X*.95,Oe=U.x-this.x-St*-this.J[Jt][2]*X,rn=U.z-this.z+yt*-this.J[Jt][2]*X;se=As(lr(this.cap,Math.atan2(Oe,-rn)),2.2),ce=As(Math.atan2(U.y-this.y-fe,Math.hypot(Oe,rn))-this.tang*Math.cos(se),.5)}this.ly=At(this.ly,se*this.look,$(4.5)),this.lp=At(this.lp,ce*this.look,$(4.5));let Ue=pt*(this.al==="pas"?Math.sin(this.ph*4*pn)*.05-.16:this.k==="renard"?-.22:-.1),ue=Yt>.7?Math.sin(Zt*5.2)*.035:0,Fe=this.look*(1-Yt)*.06;Q[2].rotation.set(Ut[0]*Yt+Ue*.6+Fe-this.plie*.25,-this.ly*.3,0),Q[3].rotation.set(Ut[1]*Yt+Ue*.4+Fe*.6,-this.ly*.3,0),Q[4].rotation.set(Ut[2]*Yt-Ue*.8+ue-Fe+this.lp+(this.incl?.1:0),-this.ly*.38,(this.incl||0)*.3-this.ly*.06),this.tq-=k,this.tq<0&&(this.tq=.8+Math.random()*3.5,this.ro[Math.random()*2|0]=(Math.random()-.5)*1.1),this.ro[0]*=1-$(3)*(k?1:0),this.ro[1]*=1-$(3)*(k?1:0);let De=jt((this.v-4)/4,0,1);if(Q[5].rotation.set(-.15*this.look+.7*De,.55*(1-this.look)+this.ro[0]+.3*De,0),Q[6].rotation.set(-.15*this.look+.7*De,-.55*(1-this.look)+this.ro[1]-.3*De,0),this.k==="renard"){let Jt=jt(this.v/3,0,1),fe=Math.sin(Zt*(1.3+5*Jt))*(.16-.08*Jt);Q[7].rotation.set(-.35*Jt+.12+(this.saut?-.5:0),fe,0),Q[8].rotation.set(-.18*Jt+.05*Math.sin(Zt*2.1),fe*1.3,0)}else{let Jt=Math.sin(Zt*11)*Math.max(0,Math.sin(Zt*.9+this.ech*20)-.86)*5;Q[7].rotation.set(-.5*De,Jt*.5,0),Q[8].rotation.set(-.3*De,Jt*.5,0)}if(k&&this.k!=="renard"&&U&&(this.bu=(this.bu||1)-k)<0&&(this.bu=this.v>2?.8:2.6+Math.random(),Yt<.5)){Bt.updateMatrixWorld(),b.set(0,-.13*(this.k==="elan"?2.6:1),-.3*(this.k==="elan"?2.1:1)).applyMatrix4(Q[4].matrixWorld);let Jt=this.cap+this.ly;for(let fe=0;fe<3;fe++)u(b.x,b.y,b.z,Math.sin(Jt)*(.5+fe*.2),-.12,-Math.cos(Jt)*(.5+fe*.2),1.3+fe*.3,!0)}}}let L=i.N,P=i.ix,I=M=>{i.boucle||(M=Math.max(2,Math.min(L-3,M)));let k=P(M-2),U=P(M+2);return[i.px[U]-i.px[k],i.pz[U]-i.pz[k]]},p=(M,k,U)=>!i.dedans(M,k,U)&&!s.arbre(M,k,U*.7+.5)&&!s.decor(M,k,U+.6)&&Math.abs(M)<i.WX/2-30&&Math.abs(k)<i.WZ/2-30,v=(M,k,U,A)=>{let Q=i.px[P(M)],st=i.pz[P(M)],X=i.py[P(M)]+1.6,$=Math.hypot(k-Q,U-st),Y=Math.ceil($/3);for(let ct=1;ct<Y;ct++){let ht=ct/Y,xt=At(Q,k,ht),Tt=At(st,U,ht);if(i.vite(xt,Tt)+.25>At(X,A+.9,ht)||i.dedans(xt,Tt,.3))return!1}return!0},m=(M,k,U,A,Q,st)=>{for(let X=0;X<60;X++){let $=M+($t(X,k,71)-.5)*(40+X),Y=($t(X>>1,k,72)<.5?-1:1)*(X&1?-1:1),ct=At(A,Q,$t(X,k,73)),ht=P($),[xt,Tt]=I($),z=Math.hypot(xt,Tt)||1,C=i.px[ht]-Tt/z*ct*Y,ot=i.pz[ht]+xt/z*ct*Y,pt=i.vite(C,ot);if(!p(C,ot,st)||i.passe(C,ot,A*.7)||i.entree(C,ot)||Math.abs(pt-i.py[ht])>7||i.pente(C,ot)>.75)continue;let St=i.proche(C,ot,12);if(!(St.k>=2&&St.d<i.HALF[St.k]+2.6)&&!(!v($-42,C,ot,pt)||!v($-22,C,ot,pt)))return{s:$,x:C,z:ot,sd:Y,u:xt/z,v:Tt/z,d:ct}}return null},y=(M,k,U=0,A=2)=>{let Q=null,st=-1e9;for(let X=0;X<16;X++){let $=X/16*2*pn,Y=Math.sin($),ct=-Math.cos($),ht=0;for(;ht<8;ht++){let ot=M.x+Y*(ht+1)*5,pt=M.z+ct*(ht+1)*5;if(!p(ot,pt,.8)||i.pente(ot,pt)>.9||ht>=U&&i.passe(ot,pt,6))break}let xt=M.x-k.x,Tt=M.z-k.z,z=Math.hypot(xt,Tt)||1,C=ht*.35+(Y*xt+ct*Tt)/z*1.6+Math.cos($-M.cap)*.5;ht>A&&C>st&&(st=C,Q=[$,ht*5])}return Q},R={},O=M=>{let k=R[M]=R[M]||[],U=k.find(A=>!A.m.visible);return U||k.push(U=new _(M)),U};O("biche"),O("cerf"),O("renard"),O("elan");let T=e.fige?7:Math.random()*1e6|0,F=560,D=Math.max(3,Math.round((L-300)/F)),H=M=>250+M*(L-300)/D+($t(M,T,80)-.5)*160,W=[["cerf","renard","elan","cerf"],["renard","cerf","elan","cerf"],["cerf","elan","renard","cerf"]][T%3],V=null,Z=-1,tt={cerf:0,renard:0,elan:0},N=()=>{if(V)for(let M of V.A)M.cache();V=null},q=(M,k,U)=>{let A=H(M),Q=P(A),st=i.ville(i.px[Q],i.pz[Q]),X=k||W[(M+(T>>3))%4];!k&&X==="elan"&&(st>.12||i.py[Q]+i.z0<1560)&&(X=$t(M,T,81)<.6?"cerf":"renard");let $=T+M*13,Y=X==="renard"?m(A,$,0,st>.25?5:4.5,st>.25?10:7.5,.7):X==="elan"?m(A,$,0,10,16,1.6):m(A,$,0,7.5,14,1.2);return Y?K(X,Y,$,st):null},K=(M,k,U,A)=>{let Q=[],st=Y=>$t(U,Y,90),X=Math.atan2(k.u,-k.v),$={k:M,s:k.s,A:Q,t:0,vu:!1,pres:!1,ville:A};if(M==="cerf"){let Y=1+Math.round(st(1)*3.2),ct=st(2)<.62;for(let ht=0;ht<Y;ht++){let xt=k.x,Tt=k.z;if(ht){let C=!1;for(let ot=0;ot<14&&!C;ot++){let pt=st(10+ht*20+ot)*6.28,St=2.2+3.6*st(11+ht*20+ot)+ht*.5;xt=k.x+Math.cos(pt)*St,Tt=k.z+Math.sin(pt)*St,C=p(xt,Tt,1.1)&&!i.passe(xt,Tt,7)&&!i.entree(xt,Tt)&&Q.every(yt=>Math.hypot(yt.x-xt,yt.z-Tt)>2)&&i.pente(xt,Tt)<.8&&!(yt=>yt.k>=2&&yt.d<i.HALF[yt.k]+2.4)(i.proche(xt,Tt,12))}if(!C)continue}let z=O(ht===0&&ct?"cerf":"biche").pose(xt,Tt,st(4+ht)*6.28,ht===0&&ct?1.08:ht===Y-1&&Y>2?.76:.94+.08*st(5+ht));z.etat="broute",z.hc=z.h=st(6+ht)<.75?1:0,z.att=st(7+ht)*.9,z.tt=2+5*st(8+ht),Q.push(z)}$.calme=st(3)<(A>.25?.5:.22)}else if(M==="elan"){let Y=O("elan").pose(k.x,k.z,X+(st(1)<.5?.35:pn-.35),.97+.1*st(2));Y.etat="broute",Y.hc=Y.h=.8,Y.tt=3,Y.att=.5,Q.push(Y)}else{let Y=O("renard").pose(k.x,k.z,X+(k.sd>0?-pn/2:pn/2),1);$.jeu=A<.2&&st(1)<.5?"mulote":"guide",Y.etat="ecoute",Y.tt=1.5,$.jeu==="mulote"&&Y.pose(k.x,k.z,X+(st(2)-.5)*1.4,1),Q.push(Y)}return $},et={vus:tt,get cur(){return V},Bete:_,pool:R,NR:D,sR:H,montre(M,k,U,A,Q={}){N();let st=P(k+U),[X,$]=I(k+U),Y=Math.hypot(X,$)||1;return V=K(M,{s:k+U,x:i.px[st]-$/Y*A,z:i.pz[st]+X/Y*A,sd:Math.sign(A)||1,u:X/Y,v:$/Y,d:A},Q.h||3,0),Z=-2,V},saute(){N(),Z=-1},cible:null,cri:null,maj(M,k,U,A,Q){let st=k.s;if((Z!==-2||V&&(st>V.s+110||st<V.s-260))&&(V&&(st>V.s+75||st<V.s-220)&&(N(),Z=-1),!V))for(let ct=0;ct<D;ct++){let ht=H(ct);if(ht-st>-8&&ht-st<175&&ct!==Z){Z=ct,V=q(ct);break}}if(et.cible=null,!V)return;V.t+=M;let X={x:U.x,y:U.y-.1,z:U.z},$=1e9,Y=null;for(let ct of V.A){let ht=Math.hypot(ct.x-X.x,ct.z-X.z);if(ct.d=ht,ht<$&&($=ht,Y=ct),ct.m.castShadow=ht<48,ht>45&&ct.v<.1&&(ct.vd=(ct.vd||0)-M)<0){ct.vd=.6;for(let Tt=1;Tt<26&&!p(ct.x,ct.z,.7);Tt++)ct.x+=Math.cos(Tt*2.4)*Tt*.5,ct.z+=Math.sin(Tt*2.4)*Tt*.5}if(ct.saute=(ct.saute||0)+M,ht>85&&ct.saute<.12)continue;let xt=Math.min(ct.saute,.12);ct.saute=0,V.k==="renard"?G(ct,xt,ht,X,k,st):nt(ct,xt,ht,X,k),ct.maj(xt,ht<75?X:null)}if(Y&&$<60){let ct=lr(k.cap,Math.atan2(Y.x-U.x,-(Y.z-U.z)));et.cible={g:ct,d:$,y:Y.y+Y.J[o.tete][1]*Y.ech*.7},!V.vu&&Math.abs(ct)<1.1&&$<(V.k==="renard"?22:V.k==="elan"?42:33)&&M&&v(st,Y.x,Y.z,Y.y)&&(V.vu=!0,tt[V.k]+=V.A.length)}if(Y&&Y.v>2&&M&&s.son){let ct=((Y.tc||0)+Y.ph)*(Y.al==="bond"?1:2)|0;ct!==Y.np&&(Y.np=ct,s.son("pas",As(et.cible?et.cible.g:0,1),jt(1-$/45,0,1)*Y.q.son))}}},nt=(M,k,U,A,Q)=>{let st=V,X=M.k==="elan",$=X?34:27+Q.v*1.5,Y=X?0:st.calme?4:9+Q.v*.8;if(M.tt-=k,M.etat==="broute"){if(M.lc=0,M.tt<0){M.tt=2+5*Math.random();let ct=Math.random();if(M.vc>0)M.vc=0,M.hc=X?.8:1;else if(ct<.35)M.hc=0,M.lc=0,M.tt=1.5+Math.random()*2;else if(ct<.6){let ht=M.cap+(Math.random()-.5)*1.2,xt=M.x+Math.sin(ht)*3,Tt=M.z-Math.cos(ht)*3;p(xt,Tt,1.2)&&!i.passe(xt,Tt,7)&&!i.entree(xt,Tt)&&(M.cc=ht,M.al="pas",M.vc=M.q.pas[0]*.55,M.hc=X?.5:.55,M.tt=1.6+Math.random()*1.5)}else M.hc=X?.8:1}U<$&&(M.att-=k)<0&&(M.etat="guet",M.vc=0,M.tt=0)}else if(M.etat==="guet"){M.hc=0,M.lc=1,M.vc=0;let ct=Q.s<st.s+14;if(Y&&U<Y&&ct&&M.att<-.35-M.ech*.2){let ht=y(M,A);ht?(M.etat="fuite",M.cc=ht[0],M.reste=Math.min(ht[1]-3,24+14*Math.random()),M.al=Math.random()<.7?"bond":"galop",M.vc=M.q[M.al][0]*(.85+.3*Math.random()),M.x0=M.x,M.z0=M.z,!st.pres&&s.son&&(st.pres=!0,s.son("souffle",As(lr(Q.cap,Math.atan2(M.x-A.x,-(M.z-A.z))),1),.8))):M.att=99}else M.att-=k,X&&U<20&&M.tt<-4&&Math.random()<k*.5&&(M.etat="broute",M.att=6,M.tt=3,M.hc=.8);U>$+12&&M.tt<-6&&(M.etat="broute",M.tt=1,M.att=.5)}else M.etat==="fuite"?(M.lc=0,M.hc=0,(Math.hypot(M.x-M.x0,M.z-M.z0)>M.reste||!p(M.x+Math.sin(M.cap)*3,M.z-Math.cos(M.cap)*3,.7))&&(M.vc=0,M.v<.2&&(M.al="pas",M.etat="loin",M.tt=1))):(M.lc=1,M.hc=0,U<8&&(M.etat="guet"))},G=(M,k,U,A,Q,st)=>{let X=V;if(M.tt-=k,M.lc=U<30?1:0,X.jeu==="mulote")M.etat==="ecoute"?(M.hc=.35,M.lc=0,M.incl=Math.sin(M.t*1.7),M.plc=M.tt<.6?1:.15,M.tt<0&&U<46&&(M.saut={t:0,d:.58,h:.62,l:1.7},M.plc=0,M.etat="saut",M.incl=0,M.tt=2.6,M.nb=(M.nb||0)+1)):M.etat==="saut"?(M.hc=1,!M.saut&&M.tt<0&&(M.etat=M.nb<3&&U>10?"ecoute":"regarde",M.tt=1.6+Math.random(),M.cc=M.cap+(Math.random()-.5)*.9)):M.etat==="regarde"?(M.hc=0,M.lc=1,U<4.2&&J(M,A)):it(M,U,A);else{let $=(Y,ct)=>{let ht=P(Y),xt=i.px[ht]-M.x,Tt=i.pz[ht]-M.z;return M.cc=Math.atan2(xt,-Tt),M.vc=ct,M.al=ct>4.2?"galop":ct>1.3?"trot":"pas",Math.hypot(xt,Tt)};if(M.etat==="ecoute")M.vc=0,M.hc=.2,X.s-st<34+Q.v*2&&(M.etat="vient",M.sf=X.s);else if(M.etat==="vient")M.hc=.1,$(Math.max(X.s,st+9),3+Math.max(0,Q.v-3))<1.6&&(M.etat="guide",M.sf=Math.max(X.s,st+9),M.deb=M.sf,M.tt=3,M.pa=0),U<4.5&&J(M,A);else if(M.etat==="guide"){let Y=M.sf-st;if(M.pa>0)M.pa-=k,M.vc=0,M.lc=1,Y<7+Q.v&&(M.pa=0);else{let ct=jt(Q.v+(11+Q.v*.7-Y)*.45,0,9);M.sf+=(Q.v<.1&&Y>9?0:ct)*k,Q.v<.1&&Y>9?(M.vc=0,M.lc=1):($(M.sf+2.2,ct),M.lc=0),M.tt<0&&Y>9.5+Q.v*.7&&Q.v<6&&(M.pa=1.5,M.tt=6)}(M.sf-M.deb>95||Q.v>7.5||U<4)&&J(M,A),X.s=Math.max(X.s,M.sf-30)}else it(M,U,A)}},J=(M,k)=>{let U=y(M,k,2)||y(M,k,2,1);if(M.etat="file",M.pa=0,M.hc=0,M.plc=0,M.incl=0,U)M.cc=U[0],M.reste=Math.min(U[1],30);else{let[A,Q]=I(V.s),st=Math.hypot(A,Q)||1,X=(k.x-M.x)*Q-(k.z-M.z)*A>0?-1:1;M.reste=9,M.cc=Math.atan2(Q/st*X,A/st*X)}M.x0=M.x,M.z0=M.z,M.al="galop",M.vc=7},it=(M,k,U)=>{M.lc=0,k<3.2&&M.t>(M.rf||0)&&(M.rf=M.t+1.5,J(M,U)),(Math.hypot(M.x-M.x0,M.z-M.z0)>M.reste||i.dedans(M.x+Math.sin(M.cap)*1.6,M.z-Math.cos(M.cap)*1.6,.5))&&(M.vc=0,M.v<.3&&(M.al="pas",M.lc=1))};return et}var Tc=`uniform vec3 uWind;
/* balancement : lent pour l'arbre entier, vif pour les feuilles */
vec3 vent(vec3 p,vec3 o,float h,float k){float t=uTime,g=.55+.45*sin(t*.31+o.x*.013+o.z*.017);vec2 b=uWind.xy*uWind.z*g*(sin(t*1.1+o.x*.21+o.z*.13)*.5+.7)*h*h*.045;p.xz+=b*k;p+=k*vec3(sin(t*5.3+p.x*3.1+p.y*2.3),sin(t*4.1+p.z*2.9+p.x)*.6,cos(t*4.7+p.z*3.3+p.y*1.7))*.016*uWind.z*g;return p;}`;function Hh(i){let t=document.createElement("canvas"),e=t.width=1100,n=t.height=832,s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,e,n);let r=s.getImageData(0,0,e,n).data;return(o,a,l)=>{let c=jt((a/o.WX+.5)*e|0,0,e-1),h=jt((l/o.WZ+.5)*n|0,0,n-1),d=(h*e+c)*4,f=r[d],g=r[d+1],w=r[d+2],E=(2*g-f-w)/(f+g+w+1),x=(f+g+w)/3;return{ex:E,L:x,bois:Ce(.05,.13,E)*Ce(108,74,x),brousse:Ce(.03,.12,E)}}}async function Vh(i,t,e){let n=e.data,s=n.length,r=V=>e.tex(`feuille_${V}`),o=V=>e.tex(`ecorce_${V}`,!0),a=(V,Z)=>new Z(bi(V).buffer),l={lights:!0,uniforms:()=>({...Mn.clone(qt.lights),...Xt})},c=[],h=e.low?26:e.small?38:58,d=e.low?14:26,f=new mn;t.add(f);let g=(V,Z,tt)=>{let N=a(V.p,Int16Array),q=a(V.q,Int8Array),K=a(V.u,Int16Array),et=V.n,nt=new Float32Array(et*3),G=new Float32Array(et*4),J=new Float32Array(et*2);for(let M=0;M<et;M++){for(let k=0;k<3;k++)nt[M*3+k]=N[M*4+k]/32767*Z,G[M*4+k]=q[M*4+k]/127;G[M*4+3]=q[M*4+3]/127,J[M*2]=K[M*2]/2048*tt[0],J[M*2+1]=K[M*2+1]/2048*tt[1]}let it=new pe;return it.setAttribute("position",new Kt(nt,3)),it.setAttribute("nm",new Kt(G,4)),it.setAttribute("uv",new Kt(J,2)),it.setIndex(new Kt(a(V.i,Uint16Array),1)),it},w=(V,Z)=>`${Z?"":`#include <common>
`}attribute vec4 nm;varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;${Z?"":`
#include <shadowmap_pars_vertex>
`}uniform float uTime;${Tc}
void main(){vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz,wo=(modelMatrix*vec4(o,1.)).xyz;float s=length(instanceMatrix[1].xyz);vec4 p=instanceMatrix*vec4(position,1.);p.xyz=o+vent(p.xyz-o,wo,max(position.y,0.)*sqrt(s),${V?"1.":".35"});vec4 worldPosition=modelMatrix*p;vW=worldPosition.xyz;vN=vec4(normalize(mat3(instanceMatrix)*nm.xyz),nm.w);v=uv;vT=instanceColor;vH=position.y*s;
${Z?"":`vec3 transformedNormal=normalMatrix*vN.xyz;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,E=V=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;uniform sampler2D map;${Le}
void main(){vec4 t=texture2D(map,v);${V?"float a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(a<.35)discard;":"float a=1.;"}vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN.xyz);vec3 k=t.rgb*${V?"vT*1.25":"mix(vec3(1.),vec3(.8),.3)"};float up=n.y;
{float s=${V?"smoothstep(.34,.92,up*.62+vN.w*.34+(t.g-.12)*1.3)*.92":"smoothstep(.35,.8,up)*.9"};k=mix(k*.8,vec3(.80,.86,.95),s);}
float sh=mix(.09,1.,getShadowMask())*om(vW);vec3 l=lum(n,sh,vN.w);${V?"float tr=pow(max(dot(e,uSun),0.),3.)*.9+.25*max(-dot(n,uSun),0.);l+=uSunC*tr*sh*vN.w*.2;":""}l+=nui(vW,n,vH)*(.4+.6*vN.w);
gl_FragColor=vec4(tone(air(k*l,r)),1.);}`,x=(V,Z)=>new ye({side:2,uniforms:{...Xt,map:{value:V}},vertexShader:w(Z,!0),fragmentShader:`#include <packing>
varying vec2 v;uniform sampler2D map;void main(){${Z?"if(texture2D(map,v).a<.4)discard;":""}gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});for(let V of n)for(let Z of[0,1]){let tt=Z?r(V.leaf):o(V.bark),N=g(Z?V.feuilles:V.bois,V.ext,Z?[1,1]:V.rep),q=new ye({lights:!0,side:Z?2:0,uniforms:{...l.uniforms(),map:{value:tt}},vertexShader:w(Z),fragmentShader:E(Z)}),K=new _i(N,q,d);K.instanceColor=new Ge(new Float32Array(d*3),3),K.customDepthMaterial=x(tt,Z),K.castShadow=K.receiveShadow=!0,K.frustumCulled=!1,K.count=0,K.f=Z,f.add(K),c.push(K)}let u=128,S=e.low?500:e.small?900:1500,b=new Map,_=new pe;_.setAttribute("position",new Kt(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),_.setIndex([0,1,2,2,1,3]);let L=new ye({side:2,uniforms:{...Xt,map:{value:null},uSize:{value:n.map(V=>V.size)},uN:{value:new be(h,S,1,0)}},vertexShader:`attribute vec4 a,b;uniform float uSize[${s}];uniform vec4 uN;varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform float uTime;${Tc}
void main(){vec3 o=a.xyz+modelMatrix[3].xyz,d=o-cameraPosition;float D=length(d.xz);int k=int(b.w);float s=a.w*uSize[k];vR=normalize(vec3(d.z,0.,-d.x)+1e-5);s*=smoothstep(uN.x*.86,uN.x,D)*(1.-smoothstep(uN.y*.86,uN.y,D));vec3 p=o+vR*position.x*s*.5+vec3(0.,(position.y*1.015-.015)*s,0.);p=vent(p-o,o,position.y*sqrt(a.w),1.)+o;vW=p;float f=fract(a.x*7.3+a.z*3.1);v=vec2((position.x*(f>.5?.496:-.496)+.5+float((k*2+int(f*13.)%2)%4))/4.,1.-(1.-position.y*.996+float(k/2))/4.);q=vec2(position.x,position.y);vT=b.rgb;vA=min(D/400.,1.);vH=position.y*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(s<.02)gl_Position=vec4(2.);}`,fragmentShader:`varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform sampler2D map;${Le}void main(){vec4 t=texture2D(map,v);if(t.a<mix(.42,.30,vA))discard;vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vR*q.x*.95+vec3(0.,(q.y-.45)*1.3+.25,0.)-e*.75);vec3 l=lum(n,mix(.92,.80,vA)*om(vW),.72+.28*q.y);l+=uSunC*pow(max(dot(e,uSun),0.),3.)*.09+nui(vW,n,vH);vec3 k=t.rgb*mix(vec3(1.12),vec3(.80,.86,.92),vA);gl_FragColor=vec4(tone(air(k*l,r)),1.);}`}),P=(V,Z)=>{let tt=V*u-i.WX/2,N=Z*u-i.WZ/2,q=[],K=Math.floor(u/5.5),et=u/K;for(let G=0;G<K;G++)for(let J=0;J<K;J++){let it=V*64+J,M=Z*64+G,k=tt+(J+$t(it,M,1))*et,U=N+(G+$t(it,M,2))*et;if(Math.abs(k)>i.WX/2-9||Math.abs(U)>i.WZ/2-9)continue;let A=e.veg(i,k,U),Q=i.ville(k,U),st=$t(it,M,3),X=$t(it,M,4),$=$t(it,M,5),Y=Q>.2?.11+.1*A.brousse:Math.max(A.bois*.74,A.brousse*.3,.035);if(st>Y)continue;let ct=i.proche(k,U,9),ht,xt;if(Q>.2){if(ht=$<.13?4+(X*2|0):$<.62?2:$<.75?3:X>.5?0:6,xt=ht===6?1.6+1.4*X:ht<2?5+3*X:7+7*X,ct.d<i.HALF[Math.max(ct.k,0)]+(ct.k>1?3.6:ht===6?.9:1.5)||i.entree(k,U)||i.dedans(k,U,ht===6?.8:2.6))continue}else{let ot=i.vite(k,U)+i.z0;if(st<A.bois*.74&&$<Ce(1900,2450,ot)*.8+.07?(ht=4+(X*2|0),xt=7+11*X*X):st<A.bois*.74?(ht=$>.93&&ot>1800?3:$>.86&&ot<1750?2:$>.45?0:1,xt=ht===3?7+5*X:ht===2?7+6*X:2.6+2.9*X):A.brousse>.35?(ht=$>.5?6:1,xt=1.2+1.5*X):(ht=7,xt=.5+.75*X),ct.k>=0&&ct.d<i.HALF[ct.k]+(xt<1.4?.55+xt*.5:.9+xt*.12)||i.dedans(k,U,2)||i.flot(k,U).d<1.6)continue}let Tt=jt(A.L/105,.7,1.3),z=.86+.28*$t(it,M,7),C=$t(it,M,8);q.push([k,i.h(k,U)-.06,U,xt,...ht===7?[1.25*z,1.1*z,1.55*z]:ht>3&&ht<6?[.64*z,.74*z,.7*z]:[(1.02+.45*C)*z*Tt,1.02*z*Tt,(.92-.2*C)*z*Tt],ht,$t(it,M,9)*6.28])}let nt={P:q,x:tt+u/2,z:N+u/2,used:0};if(q.length){q.sort((U,A)=>$t(U[0]*9,U[2]*9,3)-$t(A[0]*9,A[2]*9,3));let G=new Float32Array(q.length*4),J=new Float32Array(q.length*4),it=1e9,M=-1e9;q.forEach((U,A)=>{G.set([U[0]-nt.x,U[1],U[2]-nt.z,U[3]],A*4),J.set([U[4],U[5],U[6],U[7]],A*4),it=Math.min(it,U[1]),M=Math.max(M,U[1]+U[3])});let k=new Fn;k.index=_.index,k.setAttribute("position",_.attributes.position),k.setAttribute("a",new Ge(G,4)),k.setAttribute("b",new Ge(J,4)),k.instanceCount=q.length,k.boundingSphere=new tn(new ut(0,(it+M)/2,0),Math.hypot(u*.72,(M-it)/2)),nt.m=new _e(k,L),nt.m.position.set(nt.x,0,nt.z),nt.m.updateMatrixWorld(),nt.m.matrixAutoUpdate=!1,t.add(nt.m)}return nt},I={P:[],x:0,z:0,d:0},p=260,v=new Ge(new Float32Array(p*4),4),m=new Ge(new Float32Array(p*4),4);{let V=new Fn;V.index=_.index,V.setAttribute("position",_.attributes.position),V.setAttribute("a",v),V.setAttribute("b",m),V.instanceCount=0,I.m=new _e(V,L),I.m.frustumCulled=!1,t.add(I.m)}let y=V=>{I.P=V.slice(0,p).map(Z=>[Z.x,i.h(Z.x,Z.z)-.06,Z.z,Z.h,.64,.74,.7,4+($t(Z.x*9,Z.z*9,6)*2|0),$t(Z.x*9,Z.z*9,7)*6.28]),I.P.forEach((Z,tt)=>{v.array.set(Z.slice(0,4),tt*4),m.array.set(Z.slice(4,8),tt*4)}),v.needsUpdate=m.needsUpdate=!0,I.m.geometry.instanceCount=I.P.length,O=null},R=0,O=null,T=new Me,F=new Un,D=new ut(0,1,0),H=new ut,W=new ut;return{meshes:c,RN:h,im:L,jardins:y,proche(V,Z,tt){let N=Math.floor((V+i.WX/2)/u),q=Math.floor((Z+i.WZ/2)/u);for(let K=N-1;K<=N+1;K++)for(let et=q-1;et<=q+1;et++){let nt=b.get(K*1e3+et);if(nt&&Math.abs(nt.x-V)<u/2+tt&&Math.abs(nt.z-Z)<u/2+tt){for(let G of nt.P)if(G[7]!==7&&Math.abs(G[0]-V)<tt&&Math.abs(G[2]-Z)<tt)return!0}}return I.P.some(K=>Math.hypot(K[0]-V,K[2]-Z)<tt+K[3]*.22)},get n(){return f.children.reduce((V,Z)=>V+(Z.f?0:Z.count),0)},hiver(V){L.uniforms.map.value=V,c.forEach((Z,tt)=>{Z.off=Z.f&&!n[tt>>1].name.startsWith("sapin"),Z.visible=!Z.off})},maj(V,Z,tt,N=1){R++;let q=performance.now(),K=S*N,et=Math.max(0,Math.floor((V.x-K+i.WX/2)/u)),nt=Math.floor((V.x+K+i.WX/2)/u),G=Math.max(0,Math.floor((V.z-K+i.WZ/2)/u)),J=Math.floor((V.z+K+i.WZ/2)/u),it=[];for(let k=et;k<=nt;k++)for(let U=G;U<=J;U++){let A=Math.hypot((k+.5)*u-i.WX/2-V.x,(U+.5)*u-i.WZ/2-V.z);A<K+60&&it.push([A,k,U])}it.sort((k,U)=>k[0]-U[0]);let M=0;for(let[k,U,A]of it){let Q=U*1e3+A,st=b.get(Q);if(!st){if(!tt&&performance.now()-q>e.budget){M++;continue}b.set(Q,st=P(U,A))}if(st.used=R,st.d=k,st.m){st.m.visible=!0;let X=k<200?1:jt(330/k,.22,1);st.m.geometry.instanceCount=Math.ceil(st.P.length*X)}}for(let[k,U]of b)U.used!==R&&(U.m&&(U.m.visible=!1),(R-U.used>900||b.size>700)&&(U.m&&(t.remove(U.m),U.m.geometry.dispose()),b.delete(k)));if(L.uniforms.uN.value.y=K,!O||Math.hypot(O.x-V.x,O.z-V.z)>2.5||tt){O={x:V.x,z:V.z};let k=Math.round(V.x/64)*64,U=Math.round(V.z/64)*64;f.position.set(k,0,U),f.updateMatrixWorld();let A=[];for(let X of I.P){let $=Math.hypot(X[0]-V.x,X[2]-V.z);$<h+3&&A.push([$,X])}for(let[X,$,Y]of it){if(X>h+95)break;let ct=b.get($*1e3+Y);if(ct)for(let ht of ct.P){let xt=Math.hypot(ht[0]-V.x,ht[2]-V.z);xt<h+3&&A.push([xt,ht])}}A.sort((X,$)=>X[0]-$[0]);let Q=new Array(s).fill(0),st=h;for(let[X,$]of A){let Y=$[7];if(Q[Y]>=d){st=Math.min(st,X);continue}let ct=Q[Y]++;T.compose(H.set($[0]-k,$[1],$[2]-U),F.setFromAxisAngle(D,$[8]),W.set($[3],$[3],$[3]));for(let ht of[0,1]){let xt=c[Y*2+ht];xt.setMatrixAt(ct,T),xt.instanceColor.setXYZ(ct,$[4],$[5],$[6])}}c.forEach((X,$)=>{X.count=Q[$>>1],X.instanceMatrix.needsUpdate=X.instanceColor.needsUpdate=!0,X.visible=!X.off&&X.count>0}),L.uniforms.uN.value.x=st}return M}}}function Gh(i,t,e){let r=new Float32Array(32768),o=new _n(r,128,128,nr,yn);o.minFilter=o.magFilter=hn;let a={value:o},l={value:new ut},c=1e9,h=0,d=document.createElement("canvas");d.width=512,d.height=256;let f=d.getContext("2d"),g=1,w=()=>$t(g++,5,9);for(let[L,P,I,p,v]of[[0,30,70,246,.5],[256,17,90,250,.75]]){let m=[];for(let y=0;y<P;y++){let R=w()-.5;m.push([L+128+R*214,(I+(p-I)*w()*w())*(1-2.2*R*R),(w()-.5)*60+R*70,w()])}m.sort((y,R)=>R[1]-y[1]);for(let[y,R,O,T]of m){let F=.9+1*w(),D=105+130*T,H=f.createLinearGradient(0,256,0,256-R);H.addColorStop(0,`rgb(${D*.42|0},${D*.42|0},${D*.42|0})`),H.addColorStop(1,`rgb(${D|0},${D|0},${D|0})`),f.fillStyle=H;let W=jt(y+O,L+6,L+250),V=256-R,Z=y+O*.25,tt=256-R*.6;if(f.beginPath(),f.moveTo(y-F,256),f.quadraticCurveTo(Z-F*.8,tt,W,V),f.quadraticCurveTo(Z+F*.8,tt,y+F,256),f.fill(),w()<v){f.fillStyle=`rgb(${D|0},${D|0},${D|0})`;for(let N=0;N<9;N++)f.beginPath(),f.ellipse(W-O*.05*N+(N%2?3:-3),V+N*5,2.6,5,O/200,0,7),f.fill()}}}{let L=f.getImageData(0,0,512,256),P=L.data;for(let v=0;v<P.length;v+=4)P[v+3]||(P[v]=P[v+1]=P[v+2]=120);let I=new Uint8Array(P.buffer.slice(0)),p=new _n(I,512,256);p.flipY=!1,p.generateMipmaps=!0,p.minFilter=un,p.magFilter=Be,p.anisotropy=4,p.needsUpdate=!0,e.blade=p}let E=new pe,x=[],u=[],S=[];for(let L=0;L<3;L++){let P=L*Math.PI/3,I=Math.cos(P)*.5,p=Math.sin(P)*.5,v=x.length/3;x.push(-I,0,-p,I,0,p,-I,1,-p,I,1,p),u.push(0,1,1,1,0,0,1,0),S.push(v,v+1,v+2,v+2,v+1,v+3)}E.setAttribute("position",new Kt(new Float32Array(x),3)),E.setAttribute("uv",new Kt(new Float32Array(u),2)),E.setIndex(S);let b=(L,P,I,p)=>{let v=Math.ceil(L*2/P),m=new Fn;m.index=E.index,m.setAttribute("position",E.attributes.position),m.setAttribute("uv",E.attributes.uv),m.instanceCount=v*v;let y=new ye({side:2,lights:!0,uniforms:{...Mn.clone(qt.lights),...Xt,map:{value:e.blade},uH:a,uO:l,Q:{value:e.Q},Ph:{value:null},C0:{value:e.E.L[0].t},k0:e.E.L[0].u,uB:e.uB,uG:{value:new be(v,P,L,p)},uC:{value:new he},uSz:{value:I},uD:{value:1}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
uniform sampler2D uH,Q,Ph,C0;uniform vec3 uO,k0;uniform vec4 uG,uB;uniform vec2 uC;uniform float uSz,uD;varying vec2 v;varying vec3 vK,vW;varying float vY;${Le}${Tc}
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
varying vec2 v;varying vec3 vK,vW;varying float vY;uniform sampler2D map;${Le}
void main(){vec4 t=texture2D(map,v);vec3 r=vW-cameraPosition;if(t.a<mix(.40,.16,smoothstep(2.,16.,length(r))))discard;vec3 e=normalize(r);float sh=mix(.24,1.,getShadowMask())*om(vW);vec3 l=lum(normalize(vec3(uSun.x*.35,1.,uSun.z*.35)),sh,.35+.65*vY);l+=uSunC*sh*(.10+pow(max(dot(e,uSun),0.),3.)*.9)*vY+nui(vW,vec3(0.,1.,0.),vY*.4);gl_FragColor=vec4(tone(air(vK*(.18+t.r*1.25)*mix(.55,1.1,vY)*l,r)),1.);}`}),R=new _e(m,y);return R.frustumCulled=!1,R.receiveShadow=!0,t.add(R),{M:R,m:y,step:P}},_=e.low?[b(13,.5,.42,0)]:e.small?[b(15,.29,.34,0),b(44,1.05,.52,13)]:[b(22,.25,.33,0),b(70,.85,.5,19)];return{L:_,maj(L,P,I){let p=L.x+P*18,v=L.z+I*18;if(Math.hypot(p-c,v-h)>20){c=p,h=v;let m=Math.round(p-128/2),y=Math.round(v-128/2),R=128/128,O=new Float32Array(16384*2),T=_.x0!==void 0;for(let F=0;F<128;F++)for(let D=0;D<128;D++){let H=D+m-_.x0,W=F+y-_.z0,V=(F*128+D)*2,Z=(W*128+H)*2,tt=T&&H>=0&&W>=0&&H<128&&W<128;O[V]=tt?r[Z]:i.h(m+(D+.5)*R,y+(F+.5)*R),O[V+1]=tt?r[Z+1]:i.ville(m+(D+.5)*R,y+(F+.5)*R)}r.set(O),_.x0=m,_.z0=y,o.needsUpdate=!0,l.value.set(m,y,0)}for(let m of _)m.m.uniforms.uC.value.set(Math.floor(L.x/m.step),Math.floor(L.z/m.step))}}}function Wh(i,t,e){let n=e.low?60:220,s=[0,1,2].map(h=>{let d=new Js(1,3),f=d.attributes.position;for(let g=0;g<f.count;g++){let w=f.getX(g),E=f.getY(g),x=f.getZ(g),u=1;for(let S=0;S<9;S++){let b=$t(S,h,1)*6.28,_=$t(S,h,2)*2-1,L=Math.sqrt(1-_*_),P=w*Math.cos(b)*L+E*_+x*Math.sin(b)*L,I=.62+.3*$t(S,h,3);P*u>I&&(u=I/P)}f.setXYZ(g,w*u*1.2,E*u*.75,x*u)}return d.computeVertexNormals(),d}),r=new ye({lights:!0,uniforms:{...Mn.clone(qt.lights),...Xt,Lc:{value:e.sols.c},Ln:{value:e.sols.n}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW,vN,vL;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vL=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vL;uniform sampler2DArray Lc,Ln;${Le}
void main(){vec3 r=vW-cameraPosition,n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vL*.7;vec3 k=texture(Lc,vec3(p.zy,2.)).rgb*w.x+texture(Lc,vec3(p.xz,2.)).rgb*w.y+texture(Lc,vec3(p.xy,2.)).rgb*w.z;vec2 q=(texture(Ln,vec3(p.zy,2.)).xy*w.x+texture(Ln,vec3(p.xz,2.)).xy*w.y+texture(Ln,vec3(p.xy,2.)).xy*w.z)*2.-1.;n=normalize(n+vec3(q.x,0.,q.y)*.8);k=mix(k,vec3(.80,.86,.95),smoothstep(.45,.75,n.y));gl_FragColor=vec4(tone(air(k*(lum(n,getShadowMask()*om(vW),.85)+nui(vW,n,.3)),r)),1.);}`}),o=s.map(h=>{let d=new _i(h,r,n);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,t.add(d),d}),a=null,l=new Ve,c=e.low?40:95;return{maj(h){if(a&&Math.hypot(a.x-h.x,a.z-h.z)<14)return;a={x:h.x,z:h.z};let d=[0,0,0],f=3.4,g=Math.round(h.x/64)*64,w=Math.round(h.z/64)*64;for(let E of o)E.position.set(g,0,w),E.updateMatrixWorld();for(let E=Math.floor((h.x-c)/f);E<=(h.x+c)/f;E++)for(let x=Math.floor((h.z-c)/f);x<=(h.z+c)/f;x++){let u=$t(E,x,31);if(u>.1)continue;let S=(E+$t(E,x,32))*f,b=(x+$t(E,x,33))*f;if(Math.hypot(S-h.x,b-h.z)>c)continue;let L=i.pente(S,b);if(i.ville(S,b)>.15||u>.012+Ce(.35,.9,L)*.09)continue;let I=$t(E,x,34)*3|0,p=.1+.62*$t(E,x,35)**3*(1+L),v=i.proche(S,b,9);v.k>=0&&v.d<i.HALF[v.k]+p*1.2+.1||d[I]>=n||(l.position.set(S-g,i.h(S,b)+p*.12,b-w),l.rotation.set($t(E,x,36)*.7,$t(E,x,37)*6.28,$t(E,x,38)*.7),l.scale.setScalar(p),l.updateMatrix(),o[I].setMatrixAt(d[I]++,l.matrix))}o.forEach((E,x)=>{E.count=d[x],E.instanceMatrix.needsUpdate=!0})}}}function qh(i,t){let e=i.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return null;let n=t?4:6,s=new zi(-1,1,1,-1,0,1),r=new pe;r.setAttribute("position",new Kt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new Di,a=new _e(r);a.frustumCulled=!1,o.add(a);let l={type:Hn,format:nn,minFilter:Be,magFilter:Be,depthBuffer:!1,generateMipmaps:!1},c=new gn(4,4,{...l,depthBuffer:!0,samples:t?2:4}),h=!t;h&&(c.depthTexture=new Ni(4,4,kn));let d=Array.from({length:n},()=>new gn(2,2,l)),f=Array.from({length:n-1},()=>new gn(2,2,l)),g=h?new gn(2,2,{format:Vn,depthBuffer:!1}):null,w="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",E=(I,p)=>new ye({uniforms:I,vertexShader:w,fragmentShader:"varying vec2 v;"+p,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=()=>({value:null}),u=()=>({value:new he}),S=E({T:x(),p:u(),k:{value:0}},"uniform sampler2D T;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(T,v+o*p).rgb,vec3(24.));return k>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 c=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(c*.125+(s(vec2(0.))*.25+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625),1.);}"),b=E({T:x(),S:x(),p:u(),k:{value:.5}},"uniform sampler2D T,S;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(T,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);c+=texture2D(T,v+o*p).rgb*2.+texture2D(T,v+(o+o.yx*vec2(1.,-1.))*p).rgb;}gl_FragColor=vec4(texture2D(S,v).rgb+c/16.*k,1.);}"),_=h?E({Z:x(),I:{value:new Me},q:{value:new be}},`uniform sampler2D Z;uniform vec4 q;/* demi-champs, proche, loin */float z(vec2 u){float d=texture2D(Z,u).r*2.-1.;return 2.*q.z*q.w/(q.w+q.z-d*(q.w-q.z));}vec3 P(vec2 u){float d=z(u);return vec3((u*2.-1.)*q.xy*d,-d);}
void main(){float d=z(v);if(d>90.){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec2 e=1./vec2(textureSize(Z,0));vec3 a=P(v+vec2(e.x,0.))-p,a2=p-P(v-vec2(e.x,0.)),b=P(v+vec2(0.,e.y))-p,b2=p-P(v-vec2(0.,e.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));float R=mix(.35,1.5,smoothstep(2.,30.,d)),s=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<10;i++){float f=(float(i)+.6)/10.,t=float(i)*2.39996+g;vec2 o=vec2(cos(t),sin(t))*sqrt(f)*R/d/q.xy*.5;o=clamp(o,-.16,.16);vec3 w=P(v+o)-p;float l=length(w);s+=max(dot(w,n)/max(l,.001)-.12,0.)*smoothstep(R*1.8,R*.5,l);}float k=1.-s/10.*1.9;gl_FragColor=vec4(mix(clamp(k,0.,1.),1.,smoothstep(45.,90.,d)));}`):null,L=E({T:x(),B:x(),O:x(),p:u(),k:{value:.05},a:{value:h?1:0},uTime:Xt.uTime,n:Xt.uNuit},`uniform sampler2D T,B,O;uniform vec2 p;uniform float k,a,uTime,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+uTime*3.7)*43758.5453);}
void main(){vec3 c=texture2D(T,v).rgb;if(a>.5){float o=(texture2D(O,v+p*vec2(.5,1.)).r+texture2D(O,v+p*vec2(-1.,.5)).r+texture2D(O,v+p*vec2(-.5,-1.)).r+texture2D(O,v+p*vec2(1.,-.5)).r)*.25;c*=mix(o,1.,smoothstep(.8,3.,max(c.r,c.g)));}c=mix(c,texture2D(B,v).rgb*.34,k);
vec2 q=v-.5;c*=1.-dot(q,q)*mix(.34,.55,n);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.11),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*mix(.012,.022,n);gl_FragColor=vec4(c,1.);}`),P=(I,p)=>{a.material=I,i.setRenderTarget(p),i.render(o,s)};return{taille(I,p){c.setSize(I,p);let v=I,m=p;d.forEach((y,R)=>{v=Math.max(2,v>>1),m=Math.max(2,m>>1),y.setSize(v,m),R<n-1&&f[R].setSize(v,m)}),g&&g.setSize(Math.max(2,I>>1),Math.max(2,p>>1))},rendre(I,p){i.setRenderTarget(c),i.clear(),i.render(I,p);let v=i.shadowMap.autoUpdate;if(i.shadowMap.autoUpdate=!1,h){_.uniforms.Z.value=c.depthTexture;let y=Math.tan(p.fov*Math.PI/360);_.uniforms.q.value.set(y*p.aspect,y,p.near,p.far),P(_,g),L.uniforms.O.value=g.texture,L.uniforms.p.value.set(1/g.width,1/g.height)}let m=c;d.forEach((y,R)=>{S.uniforms.T.value=m.texture,S.uniforms.p.value.set(1/m.width,1/m.height),S.uniforms.k.value=R?0:1,P(S,y),m=y});for(let y=n-2;y>=0;y--)b.uniforms.T.value=m.texture,b.uniforms.S.value=d[y].texture,b.uniforms.p.value.set(1/m.width,1/m.height),b.uniforms.k.value=.85,P(b,f[y]),m=f[y];L.uniforms.T.value=c.texture,L.uniforms.B.value=m.texture,L.uniforms.k.value=Xt.uNuit.value>.5?.17:Xt.uSoir.value>.5?.1:.055,P(L,null),i.shadowMap.autoUpdate=v},fermer(){for(let I of[c,...d,...f,g])I&&I.dispose();c.depthTexture&&c.depthTexture.dispose();for(let I of[S,b,_,L])I&&I.dispose();r.dispose()}}}function Xh(i,t,e){let n=1e9,s=-1e9;for(let P of i.py)n=Math.min(n,P),s=Math.max(s,P);let r=jt(At(n,s,.44),Math.min(1565-i.z0,s-45),1760-i.z0),o=512,a=384,l=new Uint16Array(o*a);for(let P=0,I=0;P<a;P++)for(let p=0;p<o;p++,I++)l[I]=Hs.toHalfFloat(i.vite((p/(o-1)-.5)*i.WX,(P/(a-1)-.5)*i.WZ));let c=new _n(l,o,a,Vn,Hn);c.minFilter=c.magFilter=Be,c.needsUpdate=!0;let h=e.low?72:e.small?112:176,d=[0,0,0],f=[],g=[0];for(let P=7;P<62e3;P*=e.low?1.16:e.small?1.1:1.07)g.push(P);for(let P=1;P<g.length;P++)for(let I=0;I<h;I++){let p=(I+P%2*.5)/h*2*Math.PI;d.push(Math.cos(p)*g[P],0,Math.sin(p)*g[P]);let v=1+(P-1)*h+I,m=1+(P-1)*h+(I+1)%h;if(P===1)f.push(0,m,v);else{let y=v-h,R=m-h;P%2?f.push(y,R,v,R,m,v):f.push(y,m,v,y,R,m)}}let w=new pe;w.setAttribute("position",new Kt(new Float32Array(d),3)),w.setIndex(f);let E=`uniform sampler2D Q;
/* bruit sans grain : la petite image, liss\xE9e entre ses points */
float ro(vec2 u){u=u*32.+.5;vec2 i=floor(u),f=fract(u);f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(Q,(i+f-.5)/32.,3.).r*2.-1.;}
/* relief de la nappe : houle large, puis bourrelets ronds */
float nue(vec2 p,float d){vec2 t=uTime*vec2(1.9,1.1);float a=ro((p+t)/9000.),b=ro((p+t*1.4)/3300.+.37),c=ro((p.yx+t*1.9)/1250.+.61);b=1.-b*b*2.4;c=1.-c*c*2.2;return a*34.+(b*20.-12.)*(1.-smoothstep(16000.,36000.,d))+(c*15.-9.)*(1.-smoothstep(5000.,14000.,d));}`,x=new ye({transparent:!0,depthWrite:!1,side:2,uniforms:{...Xt,Q:{value:e.Q},uAlt:{value:c}},vertexShader:`varying vec3 vW;${Le}${E}
void main(){vec3 p=position+vec3(uEye.x,uMet.z,uEye.z);float d=length(position.xz);p.y+=nue(p.xz,d)*smoothstep(0.,60.,d);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vW;uniform sampler2D uAlt;${Le}${E}
void main(){vec3 r=vW-cameraPosition;float d=length(r.xz),e=max(12.,d*.010);vec2 p=vW.xz;float h=nue(p,d);vec3 n=normalize(vec3(h-nue(p+vec2(e,0.),d),e*.85,h-nue(p+vec2(0.,e),d)));float g=texture2D(Q,p/164.+uTime*.004).r*.6+texture2D(Q,p.yx/47.+uTime*.006).r*.4;n=normalize(n+vec3(texture2D(Q,p/210.).b-.5,0.,texture2D(Q,p/210.).a-.5)*.55*(1.-smoothstep(600.,3500.,d)));
/* creux bleut\xE9s, cr\xEAtes au soleil, lumi\xE8re qui traverse les bourrelets */
float ha=clamp((h+26.)/60.,0.,1.),ndl=dot(n,uSun),s=pow(max(dot(normalize(r),uSun),0.),6.);vec3 c=vec3(.80,.82,.86)*(uSunC*(max(ndl*.70+.22,0.)*mix(.45,1.,ha)+s*.20*ha)+uSkyC*mix(.60,1.05,ha))*(.90+.20*g);
/* la nuit, la ville \xE9claire la nappe par dessous */
if(uNuit+uSoir>.01){float v=exp(-pow((p.x+1500.)/9000.,2.))*mix(1.,.45,smoothstep(12000.,40000.,p.y))*smoothstep(-15000.,-6000.,p.y),q=texture2D(Q,p/9000.+.2,3.).r,b=texture2D(Q,p/3600.+.7,2.).r;c+=vec3(1.,.56,.25)*max(uNuit,uSoir*.10)*v*(.018+.15*pow(q*.55+b*.6,3.))*(1.25-ha*.75);}
vec2 u=p/uOmS+.5;float t=textureLod(uAlt,clamp(u,0.,1.),0.).r,k=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.),a=mix(1.,smoothstep(-6.,30.,vW.y-t+(g-.5)*34.),k);a*=smoothstep(14.,120.,length(r))*smoothstep(uMet.z-4.,uMet.z+26.,uEye.y)*uMet.y;if(a<.004)discard;
gl_FragColor=vec4(tone(air(c,r)),a);}`}),u=new _e(w,x);u.frustumCulled=!1,u.renderOrder=7,u.visible=!1,t.add(u);let S={n:0,m:0,cn:0,cm:0,mode:"auto",t:0,fin:45,dernier:-999,vite:0},b={clair:[0,0],neige:[1,0],mer:[0,1]},_=(P,I)=>{[S.cn,S.cm]=b[P],S.etat=P,S.vite=I};return _("clair",1),{S,T:r,N:u,maj:(P,I,p)=>{if(S.mode==="auto"&&p){S.t+=P;let m=I.y>r+32;S.etat==="clair"&&m&&S.t>25&&Xt.uTime.value-S.dernier>260?(_("mer",14),S.fin=S.t+150):S.t>S.fin&&(S.etat==="clair"?(_("neige",16),S.fin=S.t+80+40*Math.random()):(S.etat==="mer"&&(S.dernier=Xt.uTime.value),_("clair",16),S.fin=S.t+60+30*Math.random()))}let v=(m,y)=>S.vite?m+jt(y-m,-P/S.vite,P/S.vite):y;S.n=v(S.n,S.cn),S.m=v(S.m,S.cm),Fh(Ce(0,1,S.n),Ce(0,1,S.m),r,I.y),u.visible=S.m>.004&&I.y>r-6},get neige(){return S.n},get couvert(){return Xt.uMet.value.w},mode(P,I){S.mode=P,P==="auto"?(S.t=0,S.fin=30,S.etat==="clair"&&(S.dernier=-999),I&&_("clair",0)):_(P,I?0:5)},cache(P,I,p,v){let m=Math.hypot(P-v.x,I-v.y,p-v.z);return S.n>.25&&m*S.n>900||S.m>.3&&(I<r+4||v.y<r-8)}}}var oa=i=>[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)],Yi=i=>i.split(" ").map(oa),Yh=Yi("8d5140 9a5f4a 7b4c3e a9775f b3937a 94654f"),Xi=Yi("e9e6de d3d6d5 aab4b8 78878e 4e5b63 ddd2bd 8d9788 b9ac93 57665c c9c3b4"),Zh=Yi("dcd2bf e8e2d5 cbbba1 b3a794 d9d6cf"),Ac=Yi("9e968a 8d867d b4a998 a29a92"),B0=Yi("80553a 634530 9a6d47 4c3a2e"),O0=Yi("403e3c 4d4844 57504a 34363a 5e5650"),k0=Yi("7a1f1c 1f3040 22372c 5b3a22 2b2b2d 8a5a2a"),ra=oa("efede8"),H0=oa("26282b"),V0=oa("4a3b30"),hr=[[1,.7,.36],[1,.07,.04],[.08,1,.16],[.08,.22,1],[1,.52,.06],[.72,.86,1],[1,.14,.55]],$h=[[0],[0],[0],[1,2,3,4,6],[1,2,3,4],[1,5],[3,5],[1,2],[5]];function Jh(i){let{F:t,FS:e,GR:n}=i,s=new Map,r=(l,c)=>{let h=s.get(l);if(h)return h;let d=n[l],f=N=>$t(l,N,77),g=(N,q)=>N[f(q)*N.length|0],w=i.socle(l),E=d.i*e,x=t[E+7]===2,u=f(1),S=d.et>1?2:1,b=x?"garage":S===1?u<.42?"ranch":u<.7?"cottage":u<.86?"moderne":"tradition":u<.34?"tradition":u<.58?"cottage":u<.72?"tudor":"moderne",_={ranch:()=>({pente:.3+.1*f(2),croupe:f(3)<.5,deb:.75,m:2,c:g(Yh,4),m2:0,mp:f(5)<.5?13:1,cp:g(Xi,6),cad:ra,fen:[1.7,1.25,1],cor:2}),cottage:()=>({pente:.62+.22*f(2),croupe:!1,deb:.6,m:f(5)<.3?13:1,c:g(Xi,4),m2:3,h2:1.05,c2:g(Ac,7),mp:13,cp:g(Xi,6),cad:ra,fen:[1.05,1.45,2],cor:3}),tradition:()=>({pente:.52+.2*f(2),croupe:f(3)<.35,deb:.45,m:f(5)<.55?2:1,c:null,m2:0,mp:1,cp:g(Xi,6),cad:ra,fen:[1.05,1.5,3],vol:f(8)<.7,cor:1}),tudor:()=>({pente:.95+.25*f(2),croupe:!1,deb:.4,m:f(5)<.5?2:4,c:null,m2:3,h2:2.75,c2:g(Ac,7),mp:4,cp:g(Zh,6),cad:V0,fen:[1.1,1.4,4],cor:1,pans:!0}),moderne:()=>({pente:.14+.16*f(2),croupe:f(3)<.25,deb:1,m:f(5)<.5?4:13,c:null,m2:3,h2:f(9)<.6?2.75:1.05,c2:g(Ac,7),mp:7,cp:g(B0,6),cad:H0,fen:[2.3,1.75,5],cor:4}),garage:()=>({pente:.42,croupe:!1,deb:.35,m:1,c:g(Xi,4),m2:0,mp:1,cp:g(Xi,4),cad:ra,fen:[.9,.9,1],cor:0})}[b]();_.c||(_.c=_.m===2?g(Yh,4):_.m===4?g(Zh,4):g(Xi,4)),_.toit=g(O0,10),_.porte=g(k0,11),h={id:l,st:b,S:_,y0:w,g:d,x:t[E],z:t[E+1],r:f,V:[],lampes:[],allees:[],sapins:[],src:[]},c||s.set(l,h);let L=t[E+4],P=[];for(let N=d.i;N<d.i+d.n;N++){let q=N*e,K=((t[q+4]-L)%Math.PI+Math.PI)%Math.PI,et=Math.abs(K-Math.PI/2)<.06,nt=et||K<.06||K>Math.PI-.06;P.push({b:q,x:t[q],z:t[q+1],hu:(et?t[q+3]:t[q+2])/2,hv:(et?t[q+2]:t[q+3])/2,a:nt?L:t[q+4],eq:nt})}let I=Math.cos(L),p=Math.sin(L),v=P[0];for(let N of P){let q=N.x-v.x,K=N.z-v.z;N.u=q*I+K*p,N.v=K*I-q*p}let m=(N,q,K,et)=>{let nt=N.a+(q?Math.PI/2:0),G=q?N.hv:N.hu,J=q?N.hu:N.hv;return{b:N.b,x:N.x,z:N.z,a:nt,hl:G,hw:J,y1:2.75,rise:_.pente*J,hip:0,rv:0,ext:[0,0],...et}},y=S===2&&(b==="cottage"||b==="tudor"||b==="tradition"&&f(33)<.45);y&&(_.pente=Math.max(_.pente,.78+.2*f(2)),_.croupe=!1,h.demi=!0);let R=S===2?y?3.55:5.45:2.8,O=v.hu>=v.hv?0:1,T=m(v,O,0,{y1:x?2.5:R});T.rise=Math.min(T.rise,b==="moderne"?1.7:y?5.6:4.6),T.pt=T.rise/T.hw,_.croupe&&T.hl>T.hw+.8&&(T.hip=T.hw),b==="moderne"&&!_.croupe&&(T.rv=f(12)<.5?.45:-.45),T.hl<T.hw*1.12&&_.croupe&&(T.hip=Math.min(T.hw,T.hl-.2)),h.V.push(T);for(let N of P.slice(1)){if(i.ote.has(N.b))continue;let q={y1:S===2&&!y&&f(20+N.b)<.5&&N.hu*N.hv>9?5.3:x?2.4:2.7},K=N.hu>=N.hv?0:1,et=null;if(N.eq){let nt=Math.abs(N.u-v.u)-v.hu-N.hu,G=Math.abs(N.v-v.v)-v.hv-N.hv,J=nt>G?0:1,it=Math.sign(J?N.v-v.v:N.u-v.u),M=2*(J?N.hv:N.hu),k=2*(J?N.hu:N.hv);if(Math.max(nt,G)>-2.5)if(M<3.2&&k>M*1.4){et=m(N,1-J,0,{y1:q.y1}),et.y1=Math.min(q.y1,T.y1)-.25,et.rise=Math.min(.9,M*.28);let U=J?[-p*it,I*it]:[I*it,p*it],A=[-Math.sin(et.a),Math.cos(et.a)];et.rv=U[0]*A[0]+U[1]*A[1]>0?-1:1,et.y1-=et.rise*.6}else{et=m(N,J,0,q);let U=J!==O;et.rise=_.pente*et.hw,et.y1+et.rise>T.y1+T.rise-.12&&(et.rise=Math.max(.5,T.y1+T.rise-.12-et.y1));let A=U?jt((et.y1+et.rise-T.y1)/Math.max(T.pt,.1),0,T.hw)+.15:.1;A=Math.max(A,Math.max(nt,G)+.1);let Q=J?[-p*it,I*it]:[I*it,p*it],st=[Math.cos(et.a),Math.sin(et.a)],X=Q[0]*st[0]+Q[1]*st[1]>0?0:1;et.ext[X]=1,et.hl+=A/2,et.x-=Q[0]*A/2,et.z-=Q[1]*A/2,_.croupe&&et.hl*2-A>et.hw*1.2&&(et.hip2=X?0:1)}}et||(et=m(N,K,0,q),et.rise=Math.min(et.rise,3.2)),h.V.push(et)}for(let N of h.V)N.c=Math.cos(N.a),N.s=Math.sin(N.a);if(h.haut=Math.max(...h.V.map(N=>N.y1+N.rise)),c)return h;let F=i.rue(h.x,h.z);if(h.rue=F,F.d<88){let N=Math.hypot(F.x-h.x,F.z-h.z)||1;h.f=[(F.x-h.x)/N,(F.z-h.z)/N]}else h.f=[0,1];h.murs=[],h.V.forEach((N,q)=>{let K=[-N.s,N.c],et=[N.c,N.s];for(let nt=0;nt<4;nt++){let G=nt===0?K:nt===1?[-K[0],-K[1]]:nt===2?et:[-et[0],-et[1]],J=nt<2?N.hl:N.hw,it=nt<2?N.hw:N.hl,M=[N.x+G[0]*it,N.z+G[1]*it],k=[G[1],-G[0]],U=Math.max(4,Math.ceil(J*2/.3)),A=[],Q=null;for(let st=0;st<=U;st++){let X=-J+2*J*st/U,$=st===0?.06:st===U?-.06:0,Y=M[0]+k[0]*(X+$)+G[0]*.2,ct=M[1]+k[1]*(X+$)+G[1]*.2,ht=!0;for(let xt of h.V)if(xt!==N){let Tt=(Y-xt.x)*xt.c+(ct-xt.z)*xt.s,z=(ct-xt.z)*xt.c-(Y-xt.x)*xt.s;if(Math.abs(Tt)<xt.hl&&Math.abs(z)<xt.hw){ht=!1;break}}if(ht&&Q===null&&(Q=X),(!ht||st===U)&&Q!==null){let xt=ht?X:X-2*J/U;xt-Q>.5&&A.push([Q,xt]),Q=null}}h.murs.push({v:N,vi:q,k:nt,n:G,O:M,D:k,half:J,I:A,fr:G[0]*h.f[0]+G[1]*h.f[1]})}});let D=h.murs.filter(N=>N.fr>.7).flatMap(N=>N.I.map(q=>({m:N,a:q[0],b:q[1],l:q[1]-q[0],d:(N.O[0]-h.x)*h.f[0]+(N.O[1]-h.z)*h.f[1]}))),H=!x&&(()=>{let N=!1;return i.autour(h.x,h.z,40,q=>{t[q+7]===2&&Math.hypot(t[q]-h.x,t[q+1]-h.z)<27&&(N=!0)}),N})(),W=null;if(x){let q=(D.length?D:h.murs.flatMap(K=>K.I.map(et=>({m:K,a:et[0],b:et[1],l:et[1]-et[0],d:0})))).filter(K=>K.l>2.9).sort((K,et)=>et.m.fr-K.m.fr)[0];q&&(W={m:q.m,x:(q.a+q.b)/2,w:q.l>5.6?4.9:2.5})}else if(!H&&F.d<60){let N=D.filter(q=>q.l>5.6&&q.l<9.5&&q.m.vi>0).sort((q,K)=>K.d-q.d)[0];if(N)W={m:N.m,x:(N.a+N.b)/2,w:4.9};else{let q=D.filter(K=>K.l>12.5).sort((K,et)=>et.l-K.l)[0];q&&(W={m:q.m,x:f(13)<.5?q.a+3.3:q.b-3.3,w:4.9})}}if(W&&(h.gar=W),!x){let N=D.map(q=>{let{a:K,b:et}=q;return W&&W.m===q.m&&W.x>K&&W.x<et&&(W.x-K<et-W.x?K=W.x+W.w/2+.3:et=W.x-W.w/2-.3),{m:q.m,a:K,b:et,l:et-K,d:q.d}}).filter(q=>q.l>1.8).sort((q,K)=>Math.min(K.l,7)-Math.min(q.l,7)+(K.d-q.d)*.15)[0];N&&(h.por={m:N.m,x:N.l>5?At(N.a+1.3,N.b-1.3,f(14)<.5?.5:f(15)<.5?.28:.72):(N.a+N.b)/2,w:b==="moderne"||f(16)<.25?1.5:1})}let V=(N,q)=>[N.m.O[0]+N.m.D[0]*N.x+N.m.n[0]*q,N.m.O[1]+N.m.D[1]*N.x+N.m.n[1]*q],Z=(N,q,K)=>{let et=[...N,...q,K];h.allees.push(et),i.allees.push(et);for(let nt=Math.floor(Math.min(N[0],q[0])/32-.1);nt<=Math.floor(Math.max(N[0],q[0])/32+.1);nt++)for(let G=Math.floor(Math.min(N[1],q[1])/32-.1);G<=Math.floor(Math.max(N[1],q[1])/32+.1);G++){let J=(nt+2e3)*4096+G+2e3,it=i.entrees.get(J);it||i.entrees.set(J,it=[]),it.push(et)}};if(W){let N=V(W,.1),q=i.rue(N[0],N[1]);if(q.d<45){let K=W.m.n,et=(q.x-N[0])*K[0]+(q.z-N[1])*K[1];et>2?Z(N,et>q.d*.75?[N[0]+K[0]*et,N[1]+K[1]*et]:[q.x,q.z],W.w>3?5.4:3.1):Z(N,[q.x,q.z],3.1)}}if(h.por){let N=V(h.por,1.4),q=i.rue(N[0],N[1]);q.d<40&&Z(N,[q.x,q.z],1.25)}let tt=x||f(30)<.1?0:f(30)<.42?1:f(30)<.78?2:3;if(h.noel=tt,h.lux=$h[f(31)*$h.length|0],h.clig=f(32)<.22,!x&&F.d<60)for(let N=0;N<5&&h.sapins.length<(tt>2?2:1);N++){if(f(40+N)>(tt>1?.8:.28))continue;let q=At(4.5,Math.max(5,F.d-11),f(45+N)),K=(f(50+N)-.5)*15,et=h.x+h.f[0]*(q+v.hv)-h.f[1]*K,nt=h.z+h.f[1]*(q+v.hv)+h.f[0]*K;i.dedans(et,nt,2.4)||i.entree(et,nt)||i.rue(et,nt).d<8.3||i.passe(et,nt,2.2)||h.sapins.push({x:et,z:nt,h:3+3.4*f(55+N),lux:f(60+N)<.5?[0]:h.lux})}return h},o=new Set,a=(l,c,h,d)=>{for(let f=Math.floor(l/64);f<=Math.floor(h/64);f++)for(let g=Math.floor(c/64);g<=Math.floor(d/64);g++){let w=f*8192+g;o.has(w)||(o.add(w),i.autour(f*64+32,g*64+32,46,E=>{if(t[E+7]===0||t[E+7]===2){let x=i.GI[E/e];n[x].i*e===E&&!i.ote.has(E)&&r(x)}}))}};return i.prepare=(l,c)=>{let h=Math.floor(l/64)*8192+Math.floor(c/64);o.has(h)||a(l-46,c-46,l+46,c+46)},{plan:l=>r(l),leger:l=>r(l,!0),zone:a,cache:s}}var jh=[236,234,229],vn=[232,238,247],Zi=[168,163,154],aa=[30,31,33],Kh=[30,58,30],$i=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[]}q(t,e,n,s,r,o=0,a=1){let l=this.p.length/3;for(let c=0;c<t.length;c++)this.p.push(t[c][0],t[c][1],t[c][2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[c][0],n[c][1]),this.c.push(s[0],s[1],s[2],255*(typeof a=="number"?a:a[c])),this.m.push(r,o*255,0,0);for(let c=1;c<t.length-1;c++)this.i.push(l,l+c,l+c+1)}b(t,e,n,s,r,o,a,l,c,h=0,d=1,f=63){let g=(L,P,I)=>t(L,P,I),w=t.D,E=t.n,x=[E[0],0,E[1]],u=[w[0],0,w[1]],S=n-e,b=r-s,_=a-o;f&1&&this.q([g(e,s,a),g(n,s,a),g(n,r,a),g(e,r,a)],x,[[e,s],[n,s],[n,r],[e,r]],l,c,h,d),f&2&&this.q([g(n,s,a),g(n,s,o),g(n,r,o),g(n,r,a)],u,[[0,s],[_,s],[_,r],[0,r]],l,c,h,d),f&4&&this.q([g(e,s,o),g(e,s,a),g(e,r,a),g(e,r,o)],[-u[0],0,-u[2]],[[0,s],[_,s],[_,r],[0,r]],l,c,h,d),f&8&&this.q([g(e,r,a),g(n,r,a),g(n,r,o),g(e,r,o)],[0,1,0],[[e,0],[n,0],[n,_],[e,_]],l,c,h,d),f&16&&this.q([g(e,s,o),g(n,s,o),g(n,s,a),g(e,s,a)],[0,-1,0],[[e,0],[n,0],[n,_],[e,_]],l,c,h,d*.7),f&32&&this.q([g(n,s,o),g(e,s,o),g(e,r,o),g(n,r,o)],[-x[0],0,-x[2]],[[0,s],[S,s],[S,r],[0,r]],l,c,h,d)}t(t,e,n,s,r,o,a,l=0,c=!0){let h=this.p.length/3,d=s.length;for(let f=0;f<=r;f++){let g=f/r*6.28318,w=Math.cos(g),E=Math.sin(g);for(let x=0;x<d;x++){let[u,S]=s[x],[b,_]=s[Math.max(0,x-1)],[L,P]=s[Math.min(d-1,x+1)],I=Math.hypot(L-b,P-_)||1,p=(P-_)/I,v=-(L-b)/I;if(this.p.push(t+w*u,e+S,n+E*u),this.n.push(w*p*127,v*127,E*p*127,0),this.u.push(g*.3,S),this.c.push(o[0],o[1],o[2],255),this.m.push(a,l*255,0,0),f&&x){let m=h+(f-1)*d+x,y=m+d;this.i.push(m-1,m,y,m-1,y,y-1)}}}}},Qh=(i,t)=>{let e=i.O,n=(s,r,o)=>[e[0]-t.x+i.D[0]*s+i.n[0]*o,r,e[1]-t.z+i.D[1]*s+i.n[1]*o];return n.D=i.D,n.n=i.n,n};function tu(i,t){t.lampes=[];let e=new $i,n=t.S,s=t.r,r=[],o=0,a=(p,v)=>i.h(p,v)-t.y0,l=0,c=()=>$t(t.id,l++,91),h=(p,v,m=1,y=c())=>r.push(p[0],p[1],p[2],v,m,y),d=p=>t.lux[(p%t.lux.length+t.lux.length)%t.lux.length],f=(p,v,m,y,R,O={})=>{let T=n.cad,F=O.e||.1,D=-.1,H=m-v,W=R-y,V=c(),Z=(v+m)/2,tt=[jt(H/6,0,1)*255,jt(W/4,0,1)*255,(O.sapin?1:0)*128+(O.rez?64:0)+20];e.q([p(v,y,D),p(m,y,D),p(m,R,D),p(v,R,D)],[p.n[0],0,p.n[1]],[[v-Z,0],[m-Z,0],[m-Z,W],[v-Z,W]],tt,6,V),e.b(p,v,m,R,R,D,0,T,0,0,.55,16),e.b(p,v,m,y,y,D,0,T,0,0,.9,8),e.q([p(v,y,0),p(v,y,D),p(v,R,D),p(v,R,0)],[p.D[0],0,p.D[1]],[[0,y],[.1,y],[.1,R],[0,R]],T,0,0,.7),e.q([p(m,y,D),p(m,y,0),p(m,R,0),p(m,R,D)],[-p.D[0],0,-p.D[1]],[[0,y],[.1,y],[.1,R],[0,R]],T,0,0,.7);let N=.045;e.b(p,v-F,v,y-F,R+F,0,N,T,0,0,1,7),e.b(p,m,m+F,y-F,R+F,0,N,T,0,0,1,7),e.b(p,v,m,R,R+F,0,N,T,0,0,1,25),e.b(p,v-F-.04,m+F+.04,y-.08,y,0,.09,T,0,0,1,31),e.b(p,v-F,m+F,y,y+.055,-.08,.085,vn,9,0,1,15);let q=.035,K=G=>e.b(p,G-q/2,G+q/2,y,R,D,D+.025,T,0,0,.95,7),et=G=>e.b(p,v,m,G-q/2,G+q/2,D,D+.025,T,0,0,.95,9),nt=O.g||n.fen[2];if(e.b(p,v,v+.05,y,R,D,D+.04,T,0,0,.9,3),e.b(p,m-.05,m,y,R,D,D+.04,T,0,0,.9,5),et(R-.025),et(y+.025),nt===1)H>1.3&&(K(At(v,m,.27)),K(At(v,m,.73)));else if(nt===2)et(At(y,R,.5)),K(Z),H>1.3&&(K(At(v,m,.25)),K(At(v,m,.75)));else if(nt===3)et(At(y,R,.5)),et(At(y,R,.25)),et(At(y,R,.75)),K(At(v,m,.333)),K(At(v,m,.667));else if(nt===4){et(At(y,R,.68));for(let G=1;G<Math.round(H/.42);G++)K(At(v,m,G/Math.round(H/.42)))}else H>1.6&&K(At(v,m,H>2.4?.33:.5)),H>2.4&&K(At(v,m,.67)),W>1.9&&et(R-.5);if(n.vol&&O.vol!==!1&&H<1.4)for(let G of[-1,1]){let J=G<0?v-F-.42:m+F+.02;e.b(p,J,J+.4,y-.04,R+.04,0,.05,n.porte,13,0,1,15)}if(t.noel>1&&O.rez&&O.fr>.6){let G=t.lux.length===1?t.lux[0]:0;if(s(70)<.45){let J=Math.round((H+W)*2/.16);for(let it=0;it<J;it++){let M=it/J*(H+W)*2,k,U;M<H?(k=v+M,U=R+F):(M-=H)<W?(k=m+F,U=R-M):(M-=W)<H?(k=m-M,U=y-.02):(M-=H,k=v-F,U=y+M),h(p(k,U,.08),t.lux.length>1?d(it):G,.6)}}else s(71)<.5&&g(p,Z,At(y,R,.62),.02,.27)}},g=(p,v,m,y,R)=>{for(let T=0;T<14;T++){let F=T/14*6.2832,D=(T+1)/14*6.2832,H=(W,V,Z)=>p(v+Math.cos(W)*R*V,m+Math.sin(W)*R*V,y+Z);for(let[W,V,Z,tt,N]of[[1.22,.01,1,.11,1],[1,.11,.72,.01,-1]]){let q=Math.cos((F+D)/2)*N,K=Math.sin((F+D)/2)*N,et=[(p.D[0]*q+p.n[0])*.7,K*.7,(p.D[1]*q+p.n[1])*.7];e.q([H(F,W,V),H(D,W,V),H(D,Z,tt),H(F,Z,tt)],et,[[F*R,0],[D*R,0],[D*R,.14],[F*R,.14]],Kh,12)}T%2===0&&h(H(F,1,.13),0,.5)}for(let T of[-1,1])e.q([p(v,m-R*.95,y+.13),p(v+T*.13,m-R*.95-.07,y+.13),p(v+T*.13,m-R*.95+.09,y+.13)].sort(()=>0),[p.n[0],0,p.n[1]],[[0,0],[1,0],[1,1]],[170,18,20],0)};for(let p of t.murs){let v=p.v,m=n,y=Qh(p,t),R=p.k>1,O=p.k===0?1:-1,T=v.y1+(!R&&v.rv===O?v.rise:0),F=R&&!(v.hip||v.hip2===(p.k===2?1:0)&&v.hip2!==void 0),D=v.rv*v.hw,H=p.k===2?-D:D,W=0;for(let U=0;U<=4;U++){let A=At(-p.half,p.half,U/4);W=Math.min(W,a(p.O[0]+p.D[0]*A,p.O[1]+p.D[1]*A))}if(!p.I.length)continue;let V=W<-2.25,Z=[],tt=T>4.9?2:1,[N,q,K]=n.fen,et=p.fr>.7;for(let[U,A]of p.I){let Q=[];if(t.gar&&t.gar.m===p&&t.gar.x>U&&t.gar.x<A){let Y=t.gar;Z.push({x0:Y.x-Y.w/2,x1:Y.x+Y.w/2,a:-.12,b:2.12,t:"garage"}),Q.push([Y.x-Y.w/2-.4,Y.x+Y.w/2+.4])}if(t.por&&t.por.m===p&&t.por.x>U&&t.por.x<A){let Y=t.por;Z.push({x0:Y.x-Y.w/2,x1:Y.x+Y.w/2,a:0,b:2.1,t:"porte"}),Q.push([Y.x-Y.w/2-.7,Y.x+Y.w/2+.7])}if(t.st==="garage"&&!et){A-U>3&&s(17)<.6&&Z.push({x0:(U+A)/2-.45,x1:(U+A)/2+.45,a:1.1,b:1.9,t:"f",rez:!0});continue}if(t.st==="garage")continue;let st=et?N+1.9:N+2.6,X=Math.floor((A-U-.5)/st),$=A-U;for(let Y=V?-1:0;Y<tt;Y++){let ct=Y<1?Q:[],ht=Math.max(X,$>1.9?1:0);for(let xt=0;xt<ht;xt++){let Tt=U+$*(xt+.5)/ht,z=et&&Y===0&&$>5.5&&xt===(s(18)*ht|0)&&n.fen[2]!==5,C=Math.min(z?Math.max(2.3,N):Y===0||n.fen[2]===5?N:Math.min(N,1.25),$-.8),ot=z?1.55:Y<1||n.fen[2]!==5?q:1.3;if(!et&&c()<.28)continue;if(!et&&c()<.3&&(C=Math.min(C,.8),ot=.8),ct.some(St=>Tt+C/2>St[0]&&Tt-C/2<St[1])){let St=ct.find(Pt=>Tt+C/2>Pt[0]&&Tt-C/2<Pt[1]),yt=St[0]-U,Qt=A-St[1];continue}if(C<.5)continue;let pt=Y*2.78+2.15;pt+.25>T&&!F||Z.push({x0:Tt-C/2,x1:Tt+C/2,a:Math.max(pt-ot,Y*2.78+.28),b:pt,t:"f",rez:Y===0,fr:p.fr,g:z&&n.fen[2]<4?5:0,sapin:z&&Y===0&&s(19)<.75&&t.noel>0})}}}let nt=[-p.half,p.half],G=V?-2.75:-.06,J=[W-.4,T,G];n.m2&&t.st!=="garage"&&J.push(n.h2),T>1.5&&J.push(T-.5),J.push(Math.min(W+.9,T-.6));for(let U of Z)nt.push(U.x0,U.x1),J.push(U.a,U.b);let it=U=>[...new Set(U.map(A=>Math.round(A*1e3)/1e3))].sort((A,Q)=>A-Q),M=it(nt),k=it(J).filter(U=>U>=W-.401&&U<=T+.001);for(let U=0;U<k.length-1;U++){let A=k[U],Q=k[U+1],st=(A+Q)/2,X=st<G,$=!X&&n.m2&&t.st!=="garage"&&st<n.h2&&(n.h2<2||p.fr>.7||n.m2===3&&n.h2<2),Y=X?10:$?n.m2:n.m,ct=X?Zi:$?n.c2:n.c;for(let ht=0;ht<M.length-1;ht++){let xt=M[ht],Tt=M[ht+1],z=(xt+Tt)/2;if(Z.some(pt=>z>pt.x0&&z<pt.x1&&st>pt.a&&st<pt.b))continue;let C=pt=>At(.62,1,jt((pt-W)/1.1,0,1))*(pt>T-.02?.62:1),ot=p.k*3.7+p.vi;e.q([y(xt,A,0),y(Tt,A,0),y(Tt,Q,0),y(xt,Q,0)],[p.n[0],0,p.n[1]],[[xt+ot,A],[Tt+ot,A],[Tt+ot,Q],[xt+ot,Q]],ct,Y,0,[C(A),C(A),C(Q),C(Q)])}$&&n.h2<2&&Math.abs(Q-n.h2)<.01&&!Z.length&&e.b(y,-p.half,p.half,Q,Q+.07,0,.07,Zi,10,0,1,31)}if(F){let U=v.y1,A=v.y1+v.rise,Q=p.k*3.7;if(e.q([y(-p.half,U,0),y(p.half,U,0),y(H,A,0)],[p.n[0],0,p.n[1]],[[Q-p.half,U],[Q+p.half,U],[Q+H,A]],n.cp,n.mp,0,[.75,.75,.7]),e.b(y,-p.half,p.half,U-.12,U+.06,0,.035,n.cad,0,0,.8,31),v.rise>1.5&&Math.abs(v.rv)<.6){let X=v.rise*.42;v.rise>2.4&&t.st!=="garage"?(f(Object.assign(($,Y,ct)=>y($+H,Y,ct+.12),{D:y.D,n:y.n}),-.45,.45,U+.55,U+1.45,{vol:!1,g:2}),e.b(y,H-.56,H+.56,U+.44,U+1.56,0,.02,n.cad,0,0,1,1)):e.b(y,H-.32,H+.32,U+X-.22,U+X+.22,0,.05,n.cad,13,0,1,31)}if(n.pans&&p.fr>.3){let st=Math.max(2,Math.round(p.half*2/1.1));for(let X=1;X<st;X++){let $=At(-p.half,p.half,X/st),Y=U+v.rise*(1-Math.abs($-H)/p.half)-.1;Y>U+.3&&e.b(y,$-.07,$+.07,U,Y,0,.04,n.cad,7,0,1,7)}}}if(n.pans&&tt===2&&p.fr>.3)for(let U of[2.74,T-.14])e.b(y,-p.half,p.half,U,U+.14,0,.04,n.cad,7,0,1,31);for(let U of n.cad===jh||n.m===1||n.m===13?[-1,1]:[]){let A=U*p.half;e.b(y,Math.min(A,A-U*.11),Math.max(A,A-U*.11),G,T,0,.03,n.cad,0,0,1,7)}for(let U of Z){if(U.t==="f"){f(y,U.x0,U.x1,U.a,U.b,U);continue}let A=U.x1-U.x0,Q=(U.x0+U.x1)/2,st=-.14;e.b(y,U.x0,U.x1,U.b,U.b,st,0,n.cad,0,0,.5,16),e.q([y(U.x0,U.a,0),y(U.x0,U.a,st),y(U.x0,U.b,st),y(U.x0,U.b,0)],[y.D[0],0,y.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6),e.q([y(U.x1,U.a,st),y(U.x1,U.a,0),y(U.x1,U.b,0),y(U.x1,U.b,st)],[-y.D[0],0,-y.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6);for(let[$,Y,ct,ht]of[[U.x0-.12,U.x0,U.a,U.b+.12],[U.x1,U.x1+.12,U.a,U.b+.12],[U.x0,U.x1,U.b,U.b+.12]])e.b(y,$,Y,ct,ht,0,.05,n.cad,0,0,1,31);let X=U.b-U.a;if(U.t==="garage"){let $=t.st==="moderne"||s(21)<.25?n.cp:jh;e.q([y(U.x0,U.a,st),y(U.x1,U.a,st),y(U.x1,U.b,st),y(U.x0,U.b,st)],[y.n[0],0,y.n[1]],[[0,0],[A,0],[A,X],[0,X]],$,8,s(22),[.75,.75,.9,.9]);for(let Y of A>3?[-1,1]:[1])w(y,Q+Y*(A/2+.42),1.85);t.noel>1&&s(72)<.6&&E(y,U.x0-.2,U.x1+.2,U.b+.2,.1)}else{let $=A>1.2,Y=$?1:A;if(e.q([y(U.x0,U.a,st),y(U.x0+Y,U.a,st),y(U.x0+Y,U.b,st),y(U.x0,U.b,st)],[y.n[0],0,y.n[1]],[[0,0],[1,0],[1,1],[0,1]],n.porte,14,s(23),.92),$){let ct=U.x0+Y+.06;e.q([y(ct,U.a,st),y(U.x1,U.a,st),y(U.x1,U.b,st),y(ct,U.b,st)],[y.n[0],0,y.n[1]],[[-.22,0],[.22,0],[.22,X],[-.22,X]],[20,130,84],6,c()),e.b(y,U.x0+Y,ct,U.a,U.b,st,st+.05,n.cad,0,0,.9,7)}t.noel&&g(y,U.x0+Y/2,1.5,st+.03,.22),w(y,U.x1+.42,1.8),x(y,p,Q,A,v)}}}function w(p,v,m){e.b(p,v-.06,v+.06,m-.14,m+.1,.03,.15,[255,214,150],11,0,1,31),e.b(p,v-.08,v+.08,m+.1,m+.15,0,.18,aa,0,0,1,31);let y=p(v,m,.5);t.lampes.push([y[0]+t.x,y[2]+t.z,5.2,0,.8])}function E(p,v,m,y,R){let O=Math.max(3,Math.round((m-v)/.35));for(let T=0;T<O;T++){let F=T/O,D=(T+1)/O,H=W=>y-.16*Math.sin(W*Math.max(1,Math.round((m-v)/1.8))%1*Math.PI);e.b(p,At(v,m,F),At(v,m,D),H((F+D)/2)-.07,H((F+D)/2)+.07,R-.08,R+.06,Kh,12,0,1,31),h(p(At(v,m,F),H(F)+.02,R+.08),t.lux.length>1?d(T):0,.55)}}function x(p,v,m,y,R){let O=n.cor,T=Math.min(0,a(v.O[0]+v.D[0]*m+v.n[0]*2.2,v.O[1]+v.D[1]*m+v.n[1]*2.2)),F=Math.max(1,Math.min(9,Math.round(-T/.17))),D=O===0?1:O===2?1.3:O===4?1.6:1.7,H=O===3?Math.min(6.4,Math.max(2.8,v.half*1.1)):O===4?y+1.6:2.7,W=v.I.find(K=>m>K[0]&&m<K[1])||[-v.half,v.half],V=Math.max(W[0]+.05,m-H/2),Z=Math.min(W[1]-.05,m+H/2);t.gar&&t.gar.m,e.b(p,V,Z,Math.min(T-.3,-.5),-.02,0,D,Zi,10,0,.95,15),e.b(p,V,Z,-.02,.02,D-.28,D,vn,9,0,1,15);for(let K=1;K<F;K++)e.b(p,m-.85,m+.85,Math.min(T-.3,-.5),-.02-.17*K,D+.28*(K-1),D+.28*K,Zi,10,0,.9,15);if(O===0||O===2&&s(24)<.5)return;let tt=Math.min(2.5,R.y1-.1),N=(K,et)=>{if(O===3){e.b(p,K-.2,K+.2,0,.95,et-.2,et+.2,n.c2||Zi,3,0,1,15);let nt=(G,J)=>[[K-G,J,et-G],[K+G,J,et-G],[K+G,J,et+G],[K-G,J,et+G]];e.b(p,K-.11,K+.11,.95,tt,et-.11,et+.11,n.cad,0,0,1,15),e.b(p,K-.24,K+.24,.95,1.03,et-.24,et+.24,Zi,10,0,1,15)}else if(O===4)e.b(p,K-.08,K+.08,0,tt,et-.08,et+.08,n.cad,0,0,1,15);else{let nt=p(K,0,et);e.t(nt[0],0,nt[2],[[.16,0],[.16,.1],[.115,.14],[.1,tt-.12],[.15,tt-.08],[.15,tt]],12,n.cad,0)}if(t.noel>1&&s(73)<.7){let nt=p(K,0,et),G=34;for(let J=0;J<G;J++){let it=J/G,M=it*34;h([nt[0]+Math.cos(M)*.19,.15+it*(tt-.3),nt[2]+Math.sin(M)*.19],t.lux.length>1?0:t.lux[0],.5)}}},q=O===3&&Z-V>4?4:2;for(let K=0;K<q;K++)N(At(V+.22,Z-.22,K/(q-1)),D-.24);if(e.b(p,V,Z,tt,tt+.24,.02,D,n.cad,0,0,1,31),O===4)e.b(p,V-.25,Z+.25,tt+.24,tt+.36,.02,D+.35,n.cp,7,0,1,31),e.b(p,V-.2,Z+.2,tt+.36,tt+.56,.02,D+.3,vn,9,0,1,15);else{let K=O===3&&Z-V>4?0:Math.min(.95,(Z-V)/2*.7),et=tt+.24,nt=(V+Z)/2,G=[p.n[0],0,p.n[1]];if(K){e.q([p(V,et,D),p(Z,et,D),p(nt,et+K,D)],G,[[V,0],[Z,0],[nt,K]],n.cp,n.mp,0,.85);for(let J of[-1,1]){let it=J<0?V-.2:Z+.2,M=et-K*.2/((Z-V)/2),k=Math.hypot(K,nt-V),U=[p.D[0]*J*K/k,(nt-V)/k,p.D[1]*J*K/k],A=(X,$,Y,ct,ht)=>{let xt=[p(it,M+Y,$),p(nt,et+K+Y,$),p(nt,et+K+Y,X),p(it,M+Y,X)];e.q(J>0?xt:xt.reverse(),U,[[0,0],[k,0],[k,$],[0,$]],ct,ht)};A(-.6,D+.2,.02,n.toit,5),A(-.6,D+.14,.2,vn,9);let Q=[p(it,M-.06,D+.2),p(nt,et+K-.06,D+.2),p(nt,et+K+.2,D+.17),p(it,M+.2,D+.17)];e.q(J<0?Q:Q.reverse(),G,[[0,0],[1,0],[1,.2],[0,.2]],n.cad,0);let st=[p(it,M+.03,0),p(it,M+.03,D+.2),p(it,M+.2,D+.15),p(it,M+.2,0)];if(e.q(J<0?st:st.reverse(),[p.D[0]*J,0,p.D[1]*J],[[0,0],[1,0],[1,.2],[0,.2]],vn,9),t.noel){let X=Math.round(k/.24);for(let $=0;$<=X;$++)h(p(At(it,nt,$/X),At(M,et+K,$/X)-.04,D+.24),d($))}}}else{let J=tt+.2,it=Math.min(tt+1,R.y1+.3),M=Math.hypot(D+.3,it-J),k=[p.n[0]*(it-J)/M,(D+.3)/M,p.n[1]*(it-J)/M];for(let[U,A,Q]of[[.02,n.toit,5],[.2,vn,9]])e.q([p(V-.3,J+U,D+.3),p(Z+.3,J+U,D+.3),p(Z+.3,it+U,0),p(V-.3,it+U,0)],k,[[V,0],[Z,0],[Z,M],[V,M]],A,Q);if(e.b(p,V-.3,Z+.3,J-.1,J+.19,D+.22,D+.3,vn,9,0,1,31),t.noel){let U=Math.round((Z-V)/.26);for(let A=0;A<=U;A++)h(p(At(V-.3,Z+.3,A/U),J-.14,D+.32),d(A));E(p,V,Z,tt-.05,D-.05)}}}}let u=.13,S=p=>(v,m)=>{let y=p.pt=p.rise/p.hw,R=p.rv*p.hw;return p.y1+(m<R?p.rise*(m+p.hw)/(R+p.hw||.001):p.rise*(p.hw-m)/(p.hw-R||.001))},b=(p,v={})=>{let m=v.deb??(p.rv===1||p.rv===-1?.3:n.deb),y=(tt,N,q)=>[p.x-t.x+p.c*tt-p.s*N,q,p.z-t.z+p.s*tt+p.c*N],R=p.rv*p.hw,O=p.y1+p.rise,T=[p.hip||(p.hip2===0?Math.min(p.hw,p.hl):0),p.hip||(p.hip2===1?Math.min(p.hw,p.hl):0)],F=v.ep??At(.16,.28,s(25)),D=-p.hl-(p.ext[0]?0:m),H=p.hl+(p.ext[1]?0:m),W=T[0]?-p.hl+T[0]:D,V=T[1]?p.hl-T[1]:H,Z=(tt,N)=>{let q=p.x+p.c*tt-p.s*N,K=p.z+p.s*tt+p.c*N;for(let et of t.V)if(et!==p){let nt=(q-et.x)*et.c+(K-et.z)*et.s,G=(K-et.z)*et.c-(q-et.x)*et.s;if(Math.abs(nt)<et.hl&&Math.abs(G)<et.hw&&et.y1+et.rise>p.y1+.2)return!1}return!0};for(let tt of[1,-1]){let N=Math.abs(tt*p.hw-R);if(N<.05)continue;let q=p.rise/N,K=tt*(p.hw+m),et=p.y1-m*q,nt=Math.hypot(N+m,p.rise+m*q),G=Math.hypot(1,q),J=[-p.s*tt*q/G,1/G,p.c*tt*q/G],it=It=>tt>0?It:It.slice().reverse(),M=(It,wt)=>[It[0]+J[0]*wt,It[1]+J[1]*wt,It[2]+J[2]*wt],k=y(D,K,et),U=y(H,K,et),A=y(V,R,O),Q=y(W,R,O),st=[[D,0],[H,0],[V,nt],[W,nt]],X=[p.c,0,p.s],$=[-p.s*tt,0,p.c*tt];e.q(it([k,U,A,Q].map(It=>M(It,u*.5))),J,tt>0?st:st.slice().reverse(),n.toit,5),e.q(it([Q,A,U,k].map(It=>M(It,-u*.5))),J.map(It=>-It),st,n.cad,0,0,.55),e.q(it([M(k,-.1),M(U,-.1),M(U,u*.5),M(k,u*.5)]),$,[[D,0],[H,0],[H,.2],[D,.2]],n.cad,0);for(let[It,wt,Ht,Dt]of[[k,Q,-1,p.ext[0]||T[0]],[U,A,1,p.ext[1]||T[1]]])if(!Dt){let ne=[M(It,-.12),M(wt,-.12),M(wt,u*.5),M(It,u*.5)];e.q(Ht>0==tt>0?ne:ne.reverse(),[X[0]*Ht,0,X[2]*Ht],[[0,0],[nt,0],[nt,.2],[0,.2]],n.cad,0)}let Y=J[2]>.12&&s(26)<.22?.55:1,ct=F*Y,ht=.09,xt=D+(p.ext[0]||T[0]?0:ht),Tt=H-(p.ext[1]||T[1]?0:ht),z=y(xt,tt*(p.hw+m-ht),et+ht*q),C=y(Tt,tt*(p.hw+m-ht),et+ht*q),ot=y(xt+(p.ext[0]||T[0]?0:.1),tt*(p.hw+m-ht-.14),et+(ht+.14)*q),pt=y(Tt-(p.ext[1]||T[1]?0:.1),tt*(p.hw+m-ht-.14),et+(ht+.14)*q),St=y(V-(p.ext[1]||T[1]?0:.1+ht),R,O),yt=y(W+(p.ext[0]||T[0]?0:.1+ht),R,O),Qt=Y<1?.5:0,Pt=ct+u*.5;e.q(it([M(ot,Pt),M(pt,Pt),M(St,Pt),M(yt,Pt)]),J,tt>0?st:st.slice().reverse(),vn,9,Qt);let te=[J[0]*.6+$[0]*.8,J[1]*.6,J[2]*.6+$[2]*.8];e.q(it([M(z,u*.5),M(C,u*.5),M(pt,Pt),M(ot,Pt)]),te,[[D,0],[H,0],[H,.2],[D,.2]],vn,9,Qt);for(let[It,wt,Ht,Dt,ne]of[[z,ot,yt,-1,p.ext[0]||T[0]],[C,pt,St,1,p.ext[1]||T[1]]])if(!ne){let lt=[Ht[0]+X[0]*Dt*.1,Ht[1],Ht[2]+X[2]*Dt*.1],Nt=[M(It,u*.5),M(lt,u*.5),M(Ht,Pt),M(wt,Pt)];e.q(Dt>0==tt>0?Nt:Nt.reverse(),[X[0]*Dt*.8+J[0]*.4,J[1]*.5,X[2]*Dt*.8+J[2]*.4],[[0,0],[nt,0],[nt,.2],[0,.2]],vn,9,Qt)}let at=-p.s*tt*t.f[0]+p.c*tt*t.f[1],Ft=H-D;if(!v.nu){for(let It=D+.15;It<H-.1;It+=.1+.5*c()**2){if(c()<.45||!Z(It,K))continue;let wt=.08+.5*c()**3,Ht=.018+wt*.03,Dt=y(It,K+tt*.01,et-.08),ne=(Bt,Vt,Lt)=>[Dt[0]+Bt,Dt[1]+Vt,Dt[2]+Lt],lt=[ne(Ht,0,0),ne(-Ht*.5,0,Ht*.87),ne(-Ht*.5,0,-Ht*.87)],Nt=ne(0,-wt,0);for(let Bt=0;Bt<3;Bt++){let Vt=lt[Bt],Lt=lt[(Bt+1)%3],Et=[(Vt[0]+Lt[0])/2-Dt[0],.1,(Vt[2]+Lt[2])/2-Dt[2]],ee=Math.hypot(...Et);e.q([Vt,Lt,Nt],Et.map(rt=>rt/ee),[[0,0],[1,0],[.5,1]],[214,230,246],15)}}if(t.noel&&at>-.3){let It=Math.round(Ft/.27);for(let wt=0;wt<=It;wt++){let Ht=At(D,H,wt/It);if(!Z(Ht,K))continue;let Dt=y(Ht,K+tt*.05,et-.02);if(h(Dt,d(wt)),t.noel>2&&s(74)<.6){let ne=1+(c()*4|0);for(let lt=1;lt<=ne;lt++)h([Dt[0],Dt[1]-lt*.13,Dt[2]],5,.45)}}if(at>.3)for(let wt=D+1.5;wt<H;wt+=3){let Ht=y(wt,K+tt*1.6,0);t.lampes.push([Ht[0]+t.x,Ht[2]+t.z,4.6,d(wt/3|0),.55])}}}}if([0,1].forEach(tt=>{if(!T[tt])return;let N=tt?1:-1,q=T[tt],K=p.rise/q,et=p.y1-m*K,nt=N*(p.hl+m),G=Math.hypot(q+m,p.rise+m*K),J=Math.hypot(1,K),it=[p.c*N*K/J,1/J,p.s*N*K/J],M=(C,ot)=>[C[0]+it[0]*ot,C[1]+it[1]*ot,C[2]+it[2]*ot],k=p.hw+m,U=y(nt,N*-k,et),A=y(nt,N*k,et),Q=y(N*(p.hl-q),R,O),st=[U,A,Q],X=[p.c*N,0,p.s*N],$=C=>(N>0,C),Y=[A,U,Q],ct=(C,ot)=>C.map(pt=>M(pt,ot));e.q(ct(Y,u*.5),it,[[k,0],[-k,0],[0,G]],n.toit,5),e.q(ct([U,A,Q],-u*.5),it.map(C=>-C),[[k,0],[-k,0],[0,G]],n.cad,0,0,.55),e.q([M(A,-.1),M(U,-.1),M(U,u*.5),M(A,u*.5)],X,[[-k,0],[k,0],[k,.2],[-k,.2]],n.cad,0);let ht=.12,xt=y(N*(p.hl+m-ht),-N*(k-ht),et+ht*K),Tt=y(N*(p.hl+m-ht),N*(k-ht),et+ht*K),z=F+u*.5;if(e.q([M(Tt,z),M(xt,z),M(Q,z)],it,[[k,0],[-k,0],[0,G]],vn,9),e.q([M(A,u*.5),M(U,u*.5),M(xt,z),M(Tt,z)],[it[0]*.5+X[0]*.8,it[1]*.6,it[2]*.5+X[2]*.8],[[0,0],[1,0],[1,.2],[0,.2]],vn,9),t.noel&&!v.nu&&X[0]*t.f[0]+X[2]*t.f[1]>-.3){let C=Math.round(2*k/.27);for(let ot=0;ot<=C;ot++){let pt=At(-k,k,ot/C);Z(nt,pt)&&h(y(nt+N*.05,pt,et-.02),d(ot))}}}),t.noel&&!v.nu){for(let[tt,N,q]of[[D,p.ext[0]||T[0],-1],[H,p.ext[1]||T[1],1]])if(!(N||p.c*q*t.f[0]+p.s*q*t.f[1]<-.2))for(let K of[1,-1]){let et=Math.abs(K*p.hw-R);if(et<.05)continue;let nt=p.rise/et,G=Math.round(Math.hypot(et+m,p.rise)/.27);for(let J=0;J<=G;J++){let it=At(K*(p.hw+m),R,J/G),M=p.y1+p.rise-Math.abs(it-R)*nt;Z(tt,it)&&h(y(tt+q*.06,it,M-.03),d(J))}}}};for(let p of t.V)b(p);let _=t.V[0];if((t.st==="tradition"||t.st==="cottage"||t.st==="tudor")&&_.rise>2.1&&!_.hip&&(t.demi||s(27)<.4)){let p=-_.s*t.f[0]+_.c*t.f[1],v=p>0?1:-1;if(Math.abs(p)>.75){let m=_.hl>6?3:_.hl>4?2:1;for(let y=0;y<m;y++){let R=At(-_.hl,_.hl,(y+1)/(m+1)),O=_.hw*.62,T=S(_)(0,v*O)-.05,F=Math.min(1.25,_.y1+_.rise-T-.75),D=Math.min(_.hw*.6,(F+.6)/(_.rise/_.hw));if(F<.8)continue;let H=_.x+_.c*R-_.s*v*(O-D/2),W=_.z+_.s*R+_.c*v*(O-D/2),V=Math.atan2(_.c*v,-_.s*v),Z={x:H,z:W,a:V,c:Math.cos(V),s:Math.sin(V),hl:D/2,hw:.82,y1:T+F,rise:.55,hip:0,rv:0,ext:[1,0]};if(t.V.some(q=>q!==_&&Math.abs((H-q.x)*q.c+(W-q.z)*q.s)<q.hl+.5&&Math.abs((W-q.z)*q.c-(H-q.x)*q.s)<q.hw+.5))continue;let tt={O:[H+Z.c*D/2,W+Z.s*D/2],n:[Z.c,Z.s],D:[Z.s,-Z.c]},N=Qh(tt,t);e.q([N(-.82,T-.3,0),N(.82,T-.3,0),N(.82,T+F,0),N(0,T+F+.55,0),N(-.82,T+F,0)],[Z.c,0,Z.s],[[0,0],[1.6,0],[1.6,1.2],[.8,1.8],[0,1.2]],n.cp,n.mp);for(let q of[-1,1]){let K=[N(q*.82,T-.3,0),N(q*.82,T-.3,-D),N(q*.82,T+F,-D),N(q*.82,T+F,0)];e.q(q>0?K:K.reverse(),[N.D[0]*q,0,N.D[1]*q],[[0,0],[D,0],[D,F],[0,F]],n.cp,n.mp,0,.85)}f(Object.assign((q,K,et)=>N(q,K,et+.12),{D:N.D,n:N.n}),-.42,.42,T+.12,T+F-.02,{vol:!1,g:2}),b(Z,{deb:.18,ep:.16,nu:!0})}}}if(t.st!=="garage"&&s(28)<.8){let p=s(29)<.4&&!_.hip,v=p?(s(34)<.5?-1:1)*(_.hl+.32):(s(34)-.5)*_.hl*1.1,m=p?_.hw*.1:_.hw*(s(35)-.5)*.5,y=_.x+_.c*v-_.s*m,R=_.z+_.s*v+_.c*m;if(!p||!i.F||!t.V.some(O=>O!==_&&Math.abs((y-O.x)*O.c+(R-O.z)*O.s)<O.hl+.5&&Math.abs((R-O.z)*O.c-(y-O.x)*O.s)<O.hw+.5)){let O=Object.assign((D,H,W)=>[y-t.x+_.s*D+_.c*W,H,R-t.z-_.c*D+_.s*W],{D:[_.s,-_.c],n:[_.c,_.s]}),T=_.y1+_.rise,F=n.m===2?[n.c,2]:n.c2?[n.c2,3]:[[140,90,72],2];e.b(O,-.55,.55,p?a(y,R)-.5:S(_)(v,m)-.6,T+.75,-.36,.36,F[0],F[1],0,1,47),e.b(O,-.64,.64,T+.75,T+.87,-.45,.45,Zi,10,0,1,63),e.b(O,-.6,.6,T+.87,T+1.03,-.41,.41,vn,9,0,1,47);for(let D of t.st==="moderne"?[0]:[-.24,.24]){let H=O(D,0,0);e.t(H[0],T+1,H[2],[[.12,0],[.11,.32],[.13,.34],[.13,.38],[.08,.38]],8,[120,70,52],0)}s(36)<.5&&(t.fumee=[y,t.y0+T+1.4,R])}}if(t.st!=="garage"){let p=0;for(let v of t.murs)if(v.fr>.7)for(let[m,y]of v.I)for(let R=m+.6;R<y-.5&&p<14;R+=1.15+.5*c()){if(t.gar&&t.gar.m===v&&Math.abs(R-t.gar.x)<t.gar.w/2+1||t.por&&t.por.m===v&&Math.abs(R-t.por.x)<2.3||c()<.3)continue;let O=[v.O[0]+v.D[0]*R+v.n[0]*.95,v.O[1]+v.D[1]*R+v.n[1]*.95],T=a(O[0],O[1]),F=.36+.22*c(),D=F*(1.3+.5*c());if(!(T<-2||i.entree(O[0],O[1]))&&(p++,e.t(O[0]-t.x,T-.1,O[1]-t.z,[[F*.7,0],[F,D*.3],[F*.96,D*.6],[F*.7,D*.86],[F*.3,D*.98],[.01,D]],10,[38,56,34],12,c()),t.noel>1&&s(75)<.75))for(let H=0;H<26;H++){let W=c()*6.28,V=c(),Z=F*(V<.6?1:1-(V-.6)*1.6)+.02;h([O[0]-t.x+Math.cos(W)*Z,T-.05+D*(.12+V*.84),O[1]-t.z+Math.sin(W)*Z],t.lux.length>1?d(H):t.lux[0],.6)}}}let L=t.allees[0];if(L&&t.st!=="garage"&&t.rue.d<60){let p=i.rue(L[2],L[3]),v=Math.hypot(L[2]-L[0],L[3]-L[1])||1,m=(L[2]-L[0])/v,y=(L[3]-L[1])/v,R=v-5.1,O=L[0]+m*R-y*(L[4]/2+.7),T=L[1]+y*R+m*(L[4]/2+.7);if(R>2&&!i.passe(O,T,1)){let F=a(O,T),D=Object.assign((H,W,V)=>[O-t.x-y*H+m*V,F+W,T-t.z+m*H+y*V],{D:[-y,m],n:[m,y]});e.b(D,-.05,.05,-.3,1.05,-.05,.05,[92,70,50],7),e.b(D,-.09,.09,1.05,1.27,-.26,.26,s(37)<.5?aa:[150,152,155],0,0,1,63),e.b(D,-.095,.095,1.27,1.36,-.27,.27,vn,9,0,1,47),e.b(D,.09,.1,1.12,1.32,-.1,-.05,[180,20,20],0,0,1,63)}}let P=(p,v,m=.9)=>{let y=t.x+t.f[0]*p-t.f[1]*v,R=t.z+t.f[1]*p+t.f[0]*v;return i.dedans(y,R,m)||i.entree(y,R)||i.rue(y,R).d<8||i.passe(y,R,1.6)?null:[y,R,a(y,R)]},I=Math.abs(t.f[0]*_.c+t.f[1]*_.s)>.7?_.hl:_.hw;if(t.st!=="garage"&&t.rue.d<50&&t.rue.d>I+9){let p=Math.max(2,t.rue.d-I-9.5),v=[],m=(y,R)=>P(I+2.2+p*s(80+y)*.8,R);s(38)<.22&&v.push(["bonhomme",m(1,(s(81)-.5)*14)]),t.noel>2?(v.push(["cerf",m(2,-3-5*s(83))],["cerf",m(2,-5-5*s(83))]),s(84)<.6&&v.push(["gonflable",m(3,3+5*s(85))]),s(86)<.5&&v.push(["paquets",m(4,2+4*s(87))])):t.noel===2&&s(88)<.4&&v.push([s(89)<.5?"cerf":"gonflable",m(5,(s(90)-.5)*12)]),t.deco=[];for(let[y,R]of v){if(!R)continue;let[O,T,F]=R;t.deco.push([O,T]);let D=O-t.x,H=T-t.z,W=s(91)<.5?1:-1,V=[-t.f[1]*W,t.f[0]*W],Z=Object.assign((tt,N,q)=>[D+V[0]*tt+t.f[0]*q,F+N,H+V[1]*tt+t.f[1]*q],{D:V,n:t.f});if(y==="bonhomme"){for(let[q,K]of[[.32,.42],[.88,.3],[1.33,.21]])e.t(D,F+q,H,Array.from({length:8},(et,nt)=>[Math.max(.001,Math.sin(nt/7*3.1416)*K),-Math.cos(nt/7*3.1416)*K*.95]),14,vn,9);e.t(D,F+1.48,H,[[.24,0],[.24,.03],[.15,.03],[.14,.26],[.001,.26]],12,aa,0);let tt=[D+t.f[0]*.2,F+1.34,H+t.f[1]*.2],N=[t.f[0]*.28,-.02,t.f[1]*.28];for(let q=0;q<4;q++){let K=et=>{let nt=et/4*6.28;return[tt[0]-t.f[1]*Math.cos(nt)*.035,tt[1]+Math.sin(nt)*.035,tt[2]+t.f[0]*Math.cos(nt)*.035]};e.q([K(q),K(q+1),[tt[0]+N[0],tt[1]+N[1],tt[2]+N[2]]],[0,.7,.3],[[0,0],[1,0],[0,1]],[224,110,24],0)}for(let q of[-1,1])e.t(D+t.f[0]*.19-t.f[1]*.075*q,F+1.42,H+t.f[1]*.19+t.f[0]*.075*q,[[.001,-.02],[.022,0],[.001,.02]],6,aa,0);e.t(D,F+1.1,H,[[.21,0],[.25,.05],[.21,.1]],12,[168,24,28],0)}else if(y==="cerf"){let tt=[[[-.55,.95],[.45,.98]],[[-.55,.62],[.4,.6]],[[-.55,.95],[-.62,.78],[-.55,.62]],[[.45,.98],[.55,.78],[.4,.6]],[[.45,.98],[.7,1.34]],[[.52,.82],[.8,1.2]],[[.7,1.34],[.8,1.42],[1.02,1.3],[1,1.22],[.8,1.2]],[[-.5,.62],[-.55,.3],[-.48,0]],[[-.38,.62],[-.36,.3],[-.3,0]],[[.3,.6],[.3,.3],[.26,0]],[[.4,.6],[.46,.3],[.44,0]],[[.76,1.42],[.66,1.66],[.52,1.8]],[[.68,1.6],[.84,1.8]],[[.8,1.42],[.9,1.62],[.86,1.84]],[[.88,1.58],[1.06,1.74]],[[-.62,.92],[-.74,1]]];for(let N of tt)for(let q=1;q<N.length;q++){let[K,et]=N[q-1],[nt,G]=N[q],J=Math.max(2,Math.round(Math.hypot(nt-K,G-et)/.055));for(let it of[-.12,.12])if(!(N[0][1]>1.1&&it>0&&N.length>3)){for(let M=0;M<J;M++)h(Z(At(K,nt,M/J),At(et,G,M/J)+.05,it*(et<.65?1:.6)),0,.5,0);e.b(Object.assign((M,k,U)=>Z(At(K,nt,M)+0,At(et,G,M)+k+.05,it*(et<.65?1:.6)+U),{D:V,n:t.f}),0,1,-.008,.008,-.008,.008,[232,232,230],0,0,1,25)}}t.lampes.push([O,T,3.4,0,.8])}else if(y==="gonflable"){let tt=s(92)<.5,N=(K,et,nt,G=1,J=0,it=0)=>{let M=Z(J,0,it);e.t(M[0],F+K,M[2],Array.from({length:9},(k,U)=>[Math.max(.001,Math.sin(U/8*3.1416)*et),-Math.cos(U/8*3.1416)*et*G]),16,nt,17)};tt?(N(.55,.62,[250,250,252]),N(1.38,.46,[250,250,252]),N(2,.34,[250,250,252]),N(1.7,.37,[206,24,28],.28),e.t(D,F+2.24,H,[[.42,0],[.42,.07],[.27,.07],[.25,.42],[.001,.44]],14,[28,28,32],17)):(N(.72,.66,[206,20,24]),e.t(D,F+.62,H,[[.67,0],[.7,.08],[.66,.16]],18,[24,24,26],17),N(1.52,.36,[250,210,180]),N(1.38,.34,[252,252,252],.8,0,.14),e.t(D,F+1.74,H,[[.36,0],[.38,.1],[.33,.13],[.2,.42],[.001,.62]],14,[206,20,24],17),N(1.8,.37,[252,252,252],.22),N(2.36,.1,[252,252,252]),N(.98,.2,[206,20,24],1.3,.62),N(.98,.2,[206,20,24],1.3,-.62));let q=Z(-.04,0,.33);e.t(q[0],F+(tt?2:1.5),q[2],[[.001,-.05],[.05,0],[.001,.05]],8,[236,120,30],17),t.lampes.push([O,T,5,tt?5:1,.9])}else for(let[tt,N,q,K,et]of[[0,0,.3,1,.6],[.62,.15,.22,2,.42],[.25,.55,.17,0,.3]]){let nt=[[255,220,170],[230,40,36],[60,190,80]][K];e.b(Z,tt-q,tt+q,0,et,N-q,N+q,nt,17,0,1,15),e.b(Z,tt-.03,tt+.03,0,et+.01,N-q-.005,N+q+.005,[255,240,190],17,0,1,15)}}if(t.noel>1&&t.allees.length&&s(93)<.55){let y=t.allees[t.allees.length-1],R=Math.hypot(y[2]-y[0],y[3]-y[1]),O=(y[2]-y[0])/R,T=(y[3]-y[1])/R;for(let F=1.2;F<Math.min(R-6.5,9);F+=1.7)for(let D of[-1,1]){let H=y[0]+O*F-T*D*(y[4]/2+.35),W=y[1]+T*F+O*D*(y[4]/2+.35),V=a(H,W),Z=[];for(let tt=0;tt<=9;tt++){let N=tt/9;Z.push(N<.55?[0,N/.55*.62]:[(1-Math.cos((N-.55)/.45*3.3))*.1,.62+Math.sin((N-.55)/.45*3.3)*.1])}for(let tt=1;tt<Z.length;tt++){let N=(q,K)=>{let et=K/5*6.2832;return[H-t.x+O*Z[q][0]+O*Math.cos(et)*.026,V+Z[q][1],W-t.z+T*Z[q][0]+T*Math.cos(et)*.026+0*Math.sin(et)].map((nt,G)=>nt+(G===0?-T:G===2?O:0)*Math.sin(et)*.026)};for(let q=0;q<5;q++)e.q([N(tt-1,q),N(tt,q),N(tt,q+1),N(tt-1,q+1)],[Math.cos(q/5*6.28)*O,0,Math.sin(q/5*6.28)],[[q/5,(tt-1)/9],[q/5,tt/9],[(q+1)/5,tt/9],[(q+1)/5,(tt-1)/9]],[255,255,255],16)}t.lampes.push([H,W,1.5,1,.35])}}}if(t.noel)for(let p of t.sapins){let v=a(p.x,p.z),m=Math.round(150*p.h/5);for(let y=0;y<m;y++){let R=Math.sqrt((y+.5)/m),O=y*2.39996,T=1-R,F=.12+.84*T,D=p.h*(.03+.235*Math.pow(R,.85))*(.86+.2*c());h([p.x-t.x+Math.cos(O)*D,v+p.h*F,p.z-t.z+Math.sin(O)*D],p.lux[y%p.lux.length],1.05)}for(let y=0;y<5;y++)h([p.x-t.x,v+p.h*1.01+(y-2)*.02,p.z-t.z],0,1.5,0);t.lampes.push([p.x,p.z,p.h*.95,(p.lux.length>1,p.lux[0]),1])}return{T:e,bulbes:new Float32Array(r)}}var G0=[[255,206,146],[255,176,96],[226,236,255]],eu=i=>{let t=new pe;return t.setAttribute("position",new Kt(new Float32Array(i.p),3)),t.setAttribute("normal",new Kt(new Int8Array(i.n.map(Math.round)),4,!0)),t.setAttribute("uv",new Kt(new Float32Array(i.u),2)),t.setAttribute("c",new Kt(new Uint8Array(i.c.map(Math.round)),4,!0)),t.setAttribute("k",new Kt(new Uint8Array(i.m.map(Math.round)),4)),t.setIndex(new Kt(new Uint32Array(i.i),1)),t.computeBoundingSphere(),t},sn=(i,t,e)=>[i,t,e];sn.D=[1,0];sn.n=[0,1];function nu(i,t,e,n){let s=[],r={2:58,3:44};i.lines.forEach((G,J)=>{if(G.k<2)return;let it=$t(J,1,40)*r[G.k],M=0;for(let k=1;k<G.p.length;k++){let[U,A]=G.p[k-1],[Q,st]=G.p[k],X=Math.hypot(Q-U,st-A);for(;it<X;){let $=At(U,Q,it/X),Y=At(A,st,it/X);if(Math.abs($)<i.WX/2-5&&Math.abs(Y)<i.WZ/2-5&&i.ville($,Y)>.12){let ct=M++%2?1:-1,ht=(Q-U)/X,xt=(st-A)/X,Tt=i.HALF[G.k]+1;s.push({x:$-xt*ct*Tt,z:Y+ht*ct*Tt,a:Math.atan2(ht*ct,xt*ct),ux:ht,uz:xt,k:G.k,t:$t(J,M,41)<.72?0:1})}it+=r[G.k]}it-=X}});let o=128,a=new Map;for(let G of s){let J=Math.floor(G.x/o)*1e3+Math.floor(G.z/o),it=a.get(J);it||a.set(J,it=[]),it.push(G)}let l=(G,J,it,M)=>{for(let k=Math.floor((G-it)/o);k<=Math.floor((G+it)/o);k++)for(let U=Math.floor((J-it)/o);U<=Math.floor((J+it)/o);U++)for(let A of a.get(k*1e3+U)||[])M(A)},c=new $i,h=[96,100,98];c.t(0,0,0,[[.17,-.3],[.17,.5],[.1,.56],[.085,3],[.06,6.6],[.055,7.1]],10,h,0);for(let G=0;G<6;G++){let J=k=>[0,7+Math.sin(k*1.4)*.75,k*1.9],it=J(G/6),M=J((G+1)/6);for(let k=0;k<6;k++){let U=(A,Q)=>{let st=Q/6*6.2832;return[Math.cos(st)*.04,A[1]+Math.sin(st)*.04,A[2]]};c.q([U(it,k),U(it,k+1),U(M,k+1),U(M,k)],[Math.cos(k+.5),Math.sin(k+.5),0].map(A=>A),[[0,0],[1,0],[1,1],[0,1]],h,0)}}c.b(sn,-.15,.15,7.62,7.76,1.75,2.45,h,0,0,1,63),c.b(sn,-.12,.12,7.59,7.62,1.82,2.36,[255,226,180],11,0,1,63),c.b(sn,-.15,.15,7.76,7.84,1.75,2.45,[232,238,247],9,0,1,15);let d=eu(c),f=[],g=e.low?6:e.small?14:26;for(let G=0;G<g;G++){let J=new _e(d,n.m);J.castShadow=J.receiveShadow=!0,J.visible=!1,t.add(J),f.push(J)}let w=e.low?256:512,E=[],x=G=>{let J=document.createElement("canvas");J.width=J.height=64;let it=J.getContext("2d"),M=it.createRadialGradient(32,32,0,32,32,32),k=U=>`rgba(${G.map(A=>A|0).join()},${U})`;for(let[U,A]of[[0,1],[.12,.9],[.28,.62],[.48,.32],[.72,.1],[1,0]])M.addColorStop(U,k(A));return it.fillStyle=M,it.fillRect(0,0,64,64),J},u=hr.map(G=>x(G.map(J=>255*Math.pow(J,.6)))),S=G0.map(x),b=[[200,Xt.uL0,Xt.uK0],[1500,Xt.uL1,Xt.uK1]].map(([G,J,it])=>{let M=document.createElement("canvas");M.width=M.height=w;let k=new Ui(M);return k.flipY=!1,k.generateMipmaps=!1,k.minFilter=k.magFilter=Be,k.colorSpace=fn,J.value=k,{s:G,k:it,c:M,g:M.getContext("2d",{alpha:!1}),t:k,vu:-1}}),_=(G,J,it)=>{let{g:M,s:k}=G,U=w/k,A=J-k/2,Q=it-k/2,st=(X,$,Y,ct,ht)=>{M.globalAlpha=Math.min(1,ht),M.drawImage(X,($-ct-A)*U,(Y-ct-Q)*U,2*ct*U,2*ct*U)};if(M.globalCompositeOperation="source-over",M.globalAlpha=1,M.fillStyle="#000",M.fillRect(0,0,w,w),M.globalCompositeOperation="lighter",l(J,it,k/2+20,X=>{let $=X.x-Math.sin(X.a)*0,Y=i.HALF[X.k]*.25;st(S[X.t],$,X.z,k>500?26:19,k>500?.62:.66)}),k<500)for(let[,X]of n.cache())for(let[$,Y,ct,ht,xt]of X.q.lampes)Math.abs($-J)<k/2+8&&Math.abs(Y-it)<k/2+8&&st(u[ht],$,Y,ct,xt*.52);else{let X=0;i.autour(J,it,k/2,$=>{i.F[$+7]===0&&X++<2500&&st(u[0],i.F[$],i.F[$+1],14,.2)})}M.globalAlpha=1,G.t.needsUpdate=!0,G.k.value.set(J,it,1/k),G.x=J,G.z=it,G.vu=n.n},L=i.far,P=(G,J)=>{let it=(Q,st)=>{let X=0,$=Q.length-1;if(st<Q[0]||st>Q[$])return null;for(;$-X>1;){let Y=X+$>>1;Q[Y]<=st?X=Y:$=Y}return[X,(st-Q[X])/(Q[X+1]-Q[X])]},M=it(L.xs,G),k=it(L.zs,J);if(!M||!k)return null;let U=L.xs.length,A=k[0]*U+M[0];return At(At(L.HF[A],L.HF[A+1],M[1]),At(L.HF[A+U],L.HF[A+U+1],M[1]),k[1])},I=[],p=(G,J,it,M,k)=>I.push(G,J,it,M+k*.9);for(let G of s)p(G.x,i.vite(G.x,G.z)+7.6,G.z,G.t,.5+.3*$t(G.x*3,G.z*3,42));i.GR.forEach((G,J)=>{let it=G.i*i.FS;if(i.F[it+7]===2||J%(e.low?4:e.small?2:1))return;let k=i.F[it],U=i.F[it+1],A=$t(J,2,51);p(k,i.vite(k,U)+3+i.F[it+5]*.4,U,A<.8?0:A<.9?2:3+J%3,.12+.22*$t(J,3,51))});{let G=e.low?.25:e.small?.55:1,J=($,Y)=>Math.abs($)<i.WX/2&&Math.abs(Y)<i.WZ/2,it=-26e3,M=i.WX/2+2500,k=-26e3,U=42e3,A=$=>Math.exp(-((($+1200)/9500)**2)),Q=($,Y,ct,ht,xt)=>{if(J($,Y))return;let Tt=P($,Y);if(Tt===null)return;let z=Tt+i.z0;if(z<1284||z>1500)return;let C=P($+350,Y),ot=P($,Y+350);if(C===null||ot===null||Math.abs(C-Tt)+Math.abs(ot-Tt)>40)return;let pt=Y<-i.WZ/2,St=pt?st($):A($)*(1-.55*jt((Y-16e3)/26e3,0,1))+.05;$t($*7,Y*7,43)<St*xt&&p($,Tt+9,Y,ct,ht)},st=$=>$>-9e3&&$<1500?.8:.08;for(let $=Math.ceil(k/805);$*805<U;$++)for(let Y=it;Y<M;Y+=52/G)Q(Y+$t(Y,$,44)*14,$*805+180,$t(Y,$,45)<.75?0:1,.75,.95);for(let $=Math.ceil(it/805);$*805<M;$++)for(let Y=k;Y<U;Y+=52/G)Q($*805-120,Y+$t(Y,$,46)*14,$t(Y,$,47)<.75?0:1,.75,.95);for(let $=k;$<U;$+=34/G)for(let Y of[-16,16])Q(-1350+Y+Math.sin($/5200)*420,$,2,.95,1.6);let X=95e3*G;for(let $=0;$<X;$++){let Y=At(it,M,$t($,1,48)),ct=At(k,U,$t($,2,48));Q(Math.round(Y/101)*101+($t($,3,48)-.5)*30,ct,$t($,4,48)*3|0,.25+.4*$t($,5,48),.8)}}{let G=i.X(-111.83987),J=i.Z(40.77937);for(let it=0;it<64;it++){let M=it/63,k=M<.38?[-12,-15+M/.38*22]:M>.62?[12,7-(M-.62)/.38*22]:[-12*Math.cos((M-.38)/.24*3.1416),7+9*Math.sin((M-.38)/.24*3.1416)];for(let U of[0,3.4])p(G+k[0]*(1+U/14),i.vite(G+k[0],J+k[1])+1.6,J+k[1],2,.95)}}let v=new pe,m=I.length/4,y=new Float32Array(m*3),R=new Float32Array(m);for(let G=0;G<m;G++)y.set([I[G*4],I[G*4+1],I[G*4+2]],G*3),R[G]=I[G*4+3];v.setAttribute("position",new Kt(y,3)),v.setAttribute("b",new Kt(R,1));let O=new ye({transparent:!0,depthWrite:!1,blending:Bi,uniforms:{...Xt,uPix:n.px},vertexShader:`attribute float b;uniform float uPix;varying vec3 vC;${Le}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,1.),t=floor(b),s=fract(b)/.9;float px=uPix*.5/d,m=clamp(px,mix(2.5,1.5,smoothstep(2500.,16000.,d))*uPix/1100.,9.);gl_Position=projectionMatrix*q;gl_PointSize=m;vec3 c=t<.5?vec3(1.,.72,.42):t<1.5?vec3(1.,.48,.16):t<2.5?vec3(.82,.90,1.):t<3.5?vec3(1.,.10,.06):t<4.5?vec3(.10,1.,.25):vec3(.16,.34,1.);float h=fract(sin(dot(position.xz,vec2(12.9,78.2)))*43758.5);float sc=1.+.35*sin(uTime*(3.+5.*h)+h*60.)*smoothstep(2500.,9000.,d);
vC=c*s*sc*(px>1.5?2.6:clamp(px*px*.98,mix(1.9,.75,smoothstep(1500.,16000.,d)),2.6))*exp(-d/34000.)*max(uNuit,uSoir*.13)*smoothstep(70.,120.,d);vC*=voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);if(max(vC.r,max(vC.g,vC.b))<.004)gl_Position=vec4(2.);}`,fragmentShader:`varying vec3 vC;${Le}void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*uAir.y*smoothstep(1.,.25,r),1.);}`}),T=new Cn(v,O);T.frustumCulled=!1,T.renderOrder=6,t.add(T);let F=(G,J,it)=>{let M=i.X(J),k=i.Z(G);return i.autour(M,k,it,U=>{Math.hypot(i.F[U]-M,i.F[U+1]-k)<it&&i.ote.add(U)}),{x:M,z:k}},D=(G,J,it=10)=>Array.from({length:it+1},(M,k)=>[Math.max(.01,Math.cos(k/it*1.5708)*G),Math.sin(k/it*1.5708)*J]),H=(G,J,it)=>{let M=new _e(eu(G),n.m);return M.position.set(J.x,it,J.z),M.updateMatrixWorld(),M.matrixAutoUpdate=!1,t.add(M),M},W=[];{let G=F(40.77743,-111.88822,46),J=new $i,it=[214,208,196],M=[150,142,128],k=[96,92,84],U=i.vite(G.x,G.z);J.b(sn,-62,62,-14,5,-37,37,it,18),J.b(sn,-58,58,5,23,-24,24,it,18),J.b(sn,-21,21,5,27,-33,31,it,18),J.b(sn,-59.5,59.5,19.5,22,-27.5,27.5,it,18),J.b(sn,-57,57,22,25,-23,23,it,18);for(let A=0;A<34;A++){let Q=At(-56,56,A/33);for(let st of[-1,1])Math.abs(Q)<22||(J.t(Q,5.5,st*26.4,[[.85,0],[.8,1],[.68,13],[1,14]],8,it,18),J.b(sn,Q-1+1.7,Q+1+1.7,8,11.5,st>0?24:-24.1,st>0?24.1:-24,k,19,0,1,63),J.b(sn,Q+.7,Q+2.7,13.5,17,st>0?24:-24.1,st>0?24.1:-24,k,19,0,1,63))}for(let A=0;A<8;A++)for(let Q of[34,-34.5])J.t(At(-18,18,A/7),5.5,Q,[[1,0],[.95,1],[.8,14.5],[1.2,16]],10,it,18);J.b(sn,-21,21,21.5,25,31,35.5,it,18),J.q([[-21,25,35.5],[21,25,35.5],[0,31.5,35.5]],[0,0,1],[[0,0],[1,0],[.5,1]],it,18),J.q([[21,25,35.5],[21,25,0],[0,31.5,0],[0,31.5,35.5]],[.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),J.q([[-21,25,0],[-21,25,35.5],[0,31.5,35.5],[0,31.5,0]],[-.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),J.b(sn,-18,18,25,33,-18,18,it,18),J.t(0,33,0,[[16,0],[16,4],[15,4.4],[12,4.5],[12,19],[14.6,19.2],[14.6,21],[13,21.4],[12.6,24]],40,it,18);for(let A=0;A<24;A++){let Q=A/24*6.2832;J.t(Math.cos(Q)*13.8,37.4,Math.sin(Q)*13.8,[[.62,0],[.55,13.6],[.8,14.8]],7,it,18),J.t(Math.cos(Q+.13)*11.7,40,Math.sin(Q+.13)*11.7,[[.95,0],[.95,8]],6,k,19)}J.t(0,57,0,D(12.4,14.5,12),40,M,18),J.t(0,71,0,[[2.6,0],[2.6,.6],[2,.8],[2,6],[2.7,6.2],[2.5,7],[1.2,9.5],[.25,11],[.12,15]],14,it,18),W.push([H(J,G,U),5200,G])}{let G=F(40.77043,-111.89191,30),J=new $i,it=[206,203,196],M=i.vite(G.x,G.z),k=[92,90,84];J.b(sn,-24,24,-3,29,-17,17,it,18);for(let U=0;U<16;U++)for(let A of[-1,1])J.b(sn,-23+U*3,-21.4+U*3,29,30.8,A>0?16:-17,A>0?17:-16,it,18);for(let U=0;U<9;U++)for(let A of[17,-17.1])for(let[Q,st]of[[4,9.5],[12,14],[17,22.5],[24.5,26.5]])J.b(sn,-19.4+U*4.6,-17.6+U*4.6,Q,st,A,A+.1,k,19,0,1,63);for(let U of[-1,1])for(let[A,Q]of[[0,U>0?64:62],[-13.5,57],[13.5,57]]){let st=U*26.5,X=A?4.6:5.4,$=(Y,ct,ht)=>J.b(Object.assign((xt,Tt,z)=>[st+xt,Tt,A+z],{D:[1,0],n:[0,1]}),-Y,Y,ct,ht,-Y,Y,it,18);$(X,-3,Q*.58),$(X*.84,Q*.58,Q*.68),$(X*.66,Q*.68,Q*.76);for(let Y of[-1,1])for(let ct of[-1,1])J.t(st+Y*X*.85,Q*.58,A+ct*X*.85,[[.55,0],[.5,Q*.08],[.01,Q*.13]],6,it,18),J.t(st+Y*X*.66,Q*.68,A+ct*X*.66,[[.45,0],[.4,Q*.06],[.01,Q*.1]],6,it,18);J.t(st,Q*.76,A,[[X*.62,0],[.35,Q*.22],[.01,Q*.24]],4,it,18);for(let Y of[.12,.28,.44])for(let[ct,ht]of[[X+.02,0],[-X-.02,0],[0,X+.02],[0,-X-.02]])J.b(Object.assign((xt,Tt,z)=>[st+ct+xt,Tt,A+ht+z],{D:[1,0],n:[0,1]}),-(ht?.8:.05),ht?.8:.05,Q*Y,Q*Y+4.6,-(ht?.05:.8),ht?.05:.8,k,19,0,1,63)}J.t(26.5,63.6,0,[[.6,0],[.35,.3],[.45,1.6],[.3,2.8],[.3,3.3],[.01,3.7]],8,[232,178,60],11),W.push([H(J,G,M),4200,G])}let V=e.low?3:9,Z=16,tt=new pe,N=new Float32Array(V*Z*3),q=new Float32Array(V*Z);for(let G=0;G<V*Z;G++)q[G]=(G%Z+$t(G,1,50)*.6)/Z;tt.setAttribute("position",new Kt(N,3)),tt.setAttribute("b",new Kt(q,1));let K=new ye({transparent:!0,depthWrite:!1,uniforms:{...Xt,uPix:n.px,Q:{value:e.Q}},vertexShader:`attribute float b;uniform float uPix;varying float vA,vB;varying vec3 vW;${Le}
void main(){float t=fract(b+uTime*.045);vec3 p=position+vec3(1.,0.,.6)*(t*t*5.5+sin(t*9.+position.x)*.25*t)+vec3(0.,t*5.2-t*t*1.6,0.);vW=p;vA=smoothstep(0.,.08,t)*pow(1.-t,1.6);vB=b;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(uPix*(.45+2.6*t)/max(-q.z,.5),260.);}`,fragmentShader:`varying float vA,vB;varying vec3 vW;uniform sampler2D Q;${Le}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.32+vB*7.+uTime*.012).r;float a=smoothstep(1.,.15,r+(n-.5)*1.1)*vA*.34;if(a<.004)discard;vec3 k=vec3(.80,.82,.86)*(uSkyC*1.2+uSunC*.42+vec3(1.,.7,.42)*.035*uNuit);gl_FragColor=vec4(tone(air(k,vW-cameraPosition)),a);}`}),et=new Cn(tt,K);et.frustumCulled=!1,et.renderOrder=8,t.add(et);let nt=null;return{R:s,L:b,np:m,mons:W,maj(G,J,it,M){let k=Xt.uNuit.value<.5;if(k||b.forEach((U,A)=>{let Q=A?0:38,st=G.x+J*Q,X=G.z+it*Q;(U.x===void 0||Math.hypot(st-U.x,X-U.z)>U.s*(A?.15:.14)||!A&&U.vu!==n.n&&(M||Xt.uTime.value-(U.quand||0)>.6))&&(U.quand=Xt.uTime.value,_(U,Math.round(st),Math.round(X)))}),T.visible=!k||Xt.uSoir.value>0,!nt||M||Math.hypot(nt.x-G.x,nt.z-G.z)>9){nt={x:G.x,z:G.z};let U=[];l(G.x,G.z,130,Q=>{let st=Math.hypot(Q.x-G.x,Q.z-G.z);st<130&&U.push([st,Q])}),U.sort((Q,st)=>Q[0]-st[0]),f.forEach((Q,st)=>{let X=U[st]&&U[st][1];if(Q.visible=!!X,!X)return;if(!X.vu){X.vu=1,i.prepare(X.x,X.z);for(let Y=0;Y<4&&(i.entree(X.x,X.z)||i.passe(X.x,X.z,.7));Y++)X.x+=X.ux*3,X.z+=X.uz*3}Q.position.set(X.x,i.h(X.x,X.z),X.z),Q.rotation.y=Math.atan2(-Math.sign(1)*(X.ux,0),1);let $=i.rue(X.x,X.z);Q.rotation.y=Math.atan2($.x-X.x,$.z-X.z),Q.updateMatrixWorld(),Q.castShadow=U[st][0]<50});let A=[];for(let[,Q]of n.cache())if(Q.q.fumee){let st=Math.hypot(Q.q.x-G.x,Q.q.z-G.z);A.push([st,Q.q.fumee])}A.sort((Q,st)=>Q[0]-st[0]);for(let Q=0;Q<V*Z;Q++){let st=A[Q/Z|0];N.set(st?st[1]:[0,-999,0],Q*3)}tt.attributes.position.needsUpdate=!0;for(let[Q,st,X]of W)Q.visible=Math.hypot(X.x-G.x,X.z-G.z)<st*2}}}}var W0=`#include <common>
#include <shadowmap_pars_vertex>`,q0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,iu=(i,t,e,n={})=>new ye({lights:!0,...n,uniforms:{...Mn.clone(qt.lights),...Xt,...i},vertexShader:W0+t,fragmentShader:q0+`
`+Le+e}),su=`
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
`,X0=(i,t)=>new ye({transparent:!0,depthWrite:!1,blending:Bi,uniforms:{...Xt,uPix:i,uLux:{value:hr.map(e=>new ut(...e))},uClig:{value:0}},vertexShader:`attribute vec3 b;uniform vec3 uLux[7];uniform float uPix;varying vec3 vC;varying float vS;${Le}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,.2),s=uPix*.085*b.y/d,m=max(s,${t?"1.7":"2.1"});gl_Position=projectionMatrix*q;gl_PointSize=min(m,42.);int i=int(b.x+.5);vec3 c=uLux[i];float t=uTime*(.7+b.z)+b.z*40.;float cl=b.z>.86?.55+.45*sin(t*3.):1.;vS=s;float r=s/m;vC=c*cl*mix(.35,1.,uNuit)*mix(.55*uSoir+.10,1.,uNuit)*(1.6+7.*r*r)*mix(1.,.55,smoothstep(60.,260.,d))*(1.-smoothstep(240.,420.,d))*voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);}`,fragmentShader:`varying vec3 vC;varying float vS;${Le}void main(){float r=length(gl_PointCoord-.5)*2.;float c=smoothstep(.42,.18,r),h=pow(max(1.-r,0.),2.2);if(r>1.)discard;vec3 k=vC*(h*.20+c)+vec3(1.,.9,.75)*dot(vC,vec3(.3))*c*.35;gl_FragColor=vec4(k*uAir.y*.30,1.);}`});function ru(i,t,e){let{F:n,FS:s,GR:r}=i,o=Jh(i),a=e.low?70:e.small?115:170,l=new Map,c=new mn,h={value:700};t.add(c);let d=iu({Q:{value:e.Q}},`
attribute vec4 c;attribute vec4 k;varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
void main(){vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=mat3(modelMatrix)*normal;v=uv;vC=c;vK=k.xy;vY=position.y;vec3 transformedNormal=normalMatrix*normal;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
${su}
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
c=k*(lum(n,sh,ao)+nui(vW,n,vY)*ao);if(uNuit<.5)c+=k*vec3(.80,.86,.95)*(uSkyC+uSunC*.30*sh)*max(-n.y*.5+.5,0.)*.22*ao;/* la neige \xE9claire par dessous */gl_FragColor=vec4(tone(air(c,r)),1.);}`),f=X0(h,e.small),g=T=>{let{T:F,bulbes:D}=tu(i,T),H=new pe;H.setAttribute("position",new Kt(new Float32Array(F.p),3)),H.setAttribute("normal",new Kt(new Int8Array(F.n.map(Math.round)),4,!0)),H.setAttribute("uv",new Kt(new Float32Array(F.u),2)),H.setAttribute("c",new Kt(new Uint8Array(F.c.map(Math.round)),4,!0)),H.setAttribute("k",new Kt(new Uint8Array(F.m.map(Math.round)),4)),H.setIndex(F.p.length/3>65535?new Kt(new Uint32Array(F.i),1):new Kt(new Uint16Array(F.i),1)),H.computeBoundingSphere();let W=new _e(H,d);W.position.set(T.x,T.y0,T.z),W.updateMatrixWorld(),W.matrixAutoUpdate=!1,W.receiveShadow=!0,c.add(W);let V=null;if(D.length){let Z=D.length/6,tt=new pe,N=new Float32Array(Z*3),q=new Float32Array(Z*3);for(let K=0;K<Z;K++)N.set(D.subarray(K*6,K*6+3),K*3),q.set([D[K*6+3],D[K*6+4],T.clig?D[K*6+5]:Math.min(D[K*6+5],.85)],K*3);tt.setAttribute("position",new Kt(N,3)),tt.setAttribute("b",new Kt(q,3)),tt.computeBoundingSphere(),tt.boundingSphere.radius+=1,V=new Cn(tt,f),V.position.copy(W.position),V.updateMatrixWorld(),V.matrixAutoUpdate=!1,V.renderOrder=7,c.add(V)}return{M:W,L:V,q:T,tri:F.i.length/3}},w=[],E=[],x=[],u=(T,F,...D)=>{let H=w.length/3;for(let W of D)w.push(...W),E.push(...T,F);for(let W=1;W<D.length-1;W++)x.push(H,H+W,H+W+1)};u([0,0,1],0,[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]),u([0,0,-1],0,[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]),u([1,0,0],0,[1,0,1],[1,0,-1],[1,1,-1],[1,2,0],[1,1,1]),u([-1,0,0],0,[-1,0,-1],[-1,0,1],[-1,1,1],[-1,2,0],[-1,1,-1]),u([0,1,1],1,[-1,1,1],[1,1,1],[1,2,0],[-1,2,0]),u([0,1,-1],1,[1,1,-1],[-1,1,-1],[-1,2,0],[1,2,0]),u([1,1,0],1,[1,1,1],[1,1,-1],[1,2,0]),u([-1,1,0],1,[-1,1,-1],[-1,1,1],[-1,2,0]);let S=new pe;S.setAttribute("position",new Kt(new Float32Array(w),3)),S.setAttribute("nm",new Kt(new Float32Array(E),4)),S.setIndex(x);let b=iu({Q:{value:e.Q},uLux:{value:hr.map(T=>new ut(...T))}},`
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
${su}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 n=normalize(vN),ng=n,e=r/d,k,li=vec3(0.);float id=vT.w,sh=getShadowMask()*om(vW),fine=1.-smoothstep(40.,130.,d),z=0.,ao=1.,gl=0.;bool plat=vD.z>.5;float x=vF.x+vF.w,y=vF.y,W=vF.w*2.;
if(vF.z>.5){float s=texture2D(Q,vW.xz/7.).r+texture2D(Q,vW.xz/1.9).r*.3;k=mix(pow(vT.rgb,vec3(2.2)),vec3(.80,.86,.95)*(.9+.12*s),smoothstep(.38,.46,s+n.y*.12));}
else{int m=int(vD.y+.5);k=pow(vM.rgb,vec3(2.2))*paroi(m,vec2(vF.x,y),fine,z);float tall=smoothstep(13.,20.,vD.x),st=plat?mix(3.3,3.6,tall):2.78,nx=max(1.,floor(W/(plat?mix(3.2,2.3,tall):3.4))),fx=fract(x/W*nx),cx=W/nx,ry=y/st,fy=fract(ry),fl=floor(ry),ix=floor(x/W*nx),hw=plat?mix(.80,cx*.44,tall):.62,hh=plat?mix(.85,1.15,tall):.68;if(plat&&id>.7){hw=cx*.5-.06;hh=.95;}
vec2 q=vec2((fx-.5)*cx,(fy-.52)*st);float has=step(-.5,fl)*step((fl+.86)*st,vD.x+.3)*(plat?1.:step(.22,h2(vec2(ix+id*17.,fl+.3)))),s=max(abs(q.x)-hw,abs(q.y)-hh),aa=max(fwidth(s),.004),win=(1.-smoothstep(-aa,aa,s))*has,fr=(1.-smoothstep(-aa,aa,s-.10))*has*(1.-win);k=mix(k,vec3(.70,.69,.66),fr*(plat?.35:1.));float cro=plat?1.:smoothstep(.03-aa,.03+aa,min(abs(q.x),abs(q.y)));k=mix(k,mix(vec3(.70),vec3(.03,.04,.05),cro),win);gl=win*cro;
float h=h2(vec2(ix*3.1+id*70.,fl*5.3+1.)),on=step(plat?.52:.42,h);vec3 tc=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),plat?h1(h*9.):.15);li=gl*on*tc*(.35+.9*h1(h*31.))*mix(.75*uSoir,plat?.26:.32,uNuit);ao=mix(.6,1.,smoothstep(-.2,1.6,y))*mix(1.,.72,smoothstep(.7,0.,vD.x-y)*(plat?0.:1.)*step(y,vD.x));if(y<-.05)k=vec3(.38,.36,.33);
if(!plat&&vM.w>=0.){/* guirlande sous le toit */float g=vT.w*8.;float no=step(.16,fract(g));vec2 u=vec2(fract(vF.x/.42)-.5,(y-vD.x+.02)/.42);float b=smoothstep(.40,.10,length(u));float lo=smoothstep(35.,140.,d);b=mix(b,(1.-smoothstep(.0,.5,abs(u.y)))*.32,lo);int sc=int(fract(g*3.7)*5.);float i=floor(vF.x/.42);vec3 lc=sc==0||sc==1?uLux[0]:sc==2?uLux[1+int(mod(i,4.))]:sc==3?(mod(i,2.)<.5?uLux[1]:uLux[5]):(mod(i,2.)<.5?uLux[3]:uLux[5]);li+=lc*b*no*mix(.5*uSoir,.9,uNuit);}
ng=n;n=bosse(n,vW,z);}
vec3 c=k*(lum(n,sh,ao)+nui(vW,n,vY));if(gl>.01){vec3 f=reflect(e,ng);float fr=.08+.75*pow(1.-max(dot(-e,ng),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*(f.y<-.02?.35:1.);c=mix(c,s,gl*fr)+uSunC*pow(max(dot(f,uSun),0.),260.)*gl*3.*sh;}
/* haut des tours : corniche \xE9clair\xE9e */if(plat&&uNuit>.5&&vD.x>45.&&vF.z<.5)c+=mix(vec3(1.,.8,.5),vec3(.5,.7,1.),step(.6,id))*.30*smoothstep(vD.x-4.,vD.x-.5,y);
gl_FragColor=vec4(tone(air(c+li,r)),1.);}`),_=512,L=new Map,P=new Map,I={3:[[176,150,126],[150,96,78],[206,198,184]],4:[[190,180,164],[142,92,74],[168,172,174],[120,126,132]],5:[[176,160,138],[150,98,80]]};for(let T=0;T<r.length;T++){let F=r[T].i*s,D=Math.floor((n[F]+i.WX/2)/_)*100+Math.floor((n[F+1]+i.WZ/2)/_),H=L.get(D);H||L.set(D,H=[]),H.push(T)}let p=[];for(let T of L.values()){let F=0,D=0;for(let H of T)F+=n[r[H].i*s],D+=n[r[H].i*s+1];F=Math.round(F/T.length),D=Math.round(D/T.length),p.push({l:T,x:F,z:D,r:Math.max(...T.map(H=>Math.hypot(n[r[H].i*s]-F,n[r[H].i*s+1]-D)))+30,M:null})}let v=T=>{let F=[],D=[],H=[],W=[],V=[],Z=1e9,tt=-1e9;for(let q of T.l){let K=r[q],et=K.i*s,nt=n[et+7],G=i.socle(q),J=F.length/4;if(nt<3){let it=o.leger(q);for(let M of it.V)i.ote.has(M.b)||(F.push(M.x-T.x,M.z-T.z,M.hl,M.hw),D.push(M.a,M.y1,G-K.mn+.5,M.rise),H.push(M.rv,M.hip||0,G,0),W.push(...it.S.c,it.S.m),V.push(...it.S.toit,$t(q,4,4)*255),tt=Math.max(tt,G+M.y1+M.rise))}else for(let it=K.i;it<K.i+K.n;it++){let M=it*s;if(i.ote.has(M))continue;let k=Math.max(n[M+5],3),U=I[nt],A=$t(q,5,5),Q=nt===5||nt===3&&k<9,st=Math.max(n[M+2],n[M+3])/2,X=Math.min(n[M+2],n[M+3])/2;F.push(n[M]-T.x,n[M+1]-T.z,st,X),D.push(n[M+4]+(n[M+2]>=n[M+3]?0:Math.PI/2),k,G-K.mn+.6,Q?Math.min(X*(nt===5?1:.5),7):.02),H.push(0,0,G,Q?0:1),W.push(...U[A*U.length|0],k>20?4:A<.5?2:4),V.push(96,94,92,$t(q,4,4)*255),tt=Math.max(tt,G+k+7)}Z=Math.min(Z,K.mn-1),P.set(q,[T,J,F.length/4-J])}let N=new Fn;N.index=S.index,N.setAttribute("position",S.attributes.position),N.setAttribute("nm",S.attributes.nm),T.A=new Float32Array(F),T.A0=T.A.slice(),T.at=new Ge(T.A,4),N.setAttribute("a",T.at),N.setAttribute("b",new Ge(new Float32Array(D),4)),N.setAttribute("e",new Ge(new Float32Array(H),4)),N.setAttribute("mu",new Ge(new Uint8Array(W),4,!0)),N.setAttribute("to",new Ge(new Uint8Array(V),4,!0)),N.instanceCount=F.length/4,N.boundingSphere=new tn(new ut(0,(Z+tt)/2,0),Math.hypot(T.r+30,(tt-Z)/2)),T.M=new _e(N,b),T.M.position.set(T.x,0,T.z),T.M.updateMatrixWorld(),T.M.matrixAutoUpdate=!1,T.M.receiveShadow=!0,t.add(T.M);for(let q of T.l)l.get(q)&&m(q,!0)},m=(T,F)=>{let D=P.get(T);if(!D)return;let[H,W,V]=D;for(let Z=W;Z<W+V;Z++)H.A[Z*4+3]=F?0:H.A0[Z*4+3];H.at.needsUpdate=!0},y=null,R=[],O=0;return{m:d,ml:b,pm:f,px:h,P:o,R:a,get n(){return O},cache:()=>l,decor(T,F,D){for(let H of l.values())for(let[W,V]of H.q&&H.q.deco||[])if(Math.hypot(W-T,V-F)<D)return!0;return!1},get nb(){return l.size},get tri(){let T=0;for(let F of l.values())T+=F.tri;return T},tout(){for(let T of p)T.M||v(T)},maj(T,F,D,H,W=1){let V=performance.now(),Z=a*W,tt=0;if(!y||F||Math.hypot(y.x-T.x,y.z-T.z)>6){y={x:T.x,z:T.z},R=[];let N=new Set;i.autour(T.x,T.z,Z,q=>{let K=i.GI[q/s],et=r[K];if(N.has(K)||n[et.i*s+7]>2)return;N.add(K);let nt=Math.hypot(n[et.i*s]-T.x,n[et.i*s+1]-T.z);nt<Z&&R.push([nt,K])}),R.sort((q,K)=>q[0]-K[0]);for(let[q,K]of l)Math.hypot(K.q.x-T.x,K.q.z-T.z)>Z+25&&(c.remove(K.M),K.M.geometry.dispose(),K.L&&(c.remove(K.L),K.L.geometry.dispose()),l.delete(q),m(q,!1),O++)}for(let[N,q]of R)if(!l.has(q)){if(!F&&performance.now()-V>H){tt++;continue}if(i.ote.has(r[q].i*s))continue;let K=o.plan(q);if(!K.S)continue;l.set(q,g(K)),m(q,!0),O++}for(let N of l.values()){let q=Math.hypot(N.q.x-T.x,N.q.z-T.z);N.M.castShadow=q<62,N.L&&(N.L.visible=Xt.uNuit.value>0||q<90)}for(let N of p){let q=Math.hypot(N.x-T.x,N.z-T.z)-N.r;q<D&&!N.M&&(F||performance.now()-V<H*2?v(N):tt++),N.M&&(N.M.visible=q<D,N.M.castShadow=q<60)}return tt}}}var ou={vs:`#include <common>
#include <shadowmap_pars_vertex>`,fs:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`},au=(i,t,e,n)=>new ye({lights:!0,...i,uniforms:{...Mn.clone(qt.lights),...Xt,...t},vertexShader:ou.vs+e,fragmentShader:ou.fs+`
`+Le+n});function cu(i,t,e){let n=au({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{Q:{value:e.Q}},`
attribute float f;varying float vF;varying vec2 v;varying vec3 vW;void main(){v=uv;vF=f;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying float vF;varying vec2 v;varying vec3 vW;uniform sampler2D Q;void main(){vec3 r=vW-cameraPosition,e=normalize(r);float t=uTime;vec2 p=vec2(v.x*.55,v.y*.28);vec4 a=texture2D(Q,p*.35+vec2(0.,t*.16)),b=texture2D(Q,p*.9+vec2(.3,t*.31));vec3 n=normalize(vec3((a.b-.5)*.8+(b.b-.5)*.6,1.,(a.a-.5)*.8+(b.a-.5)*.6));float ed=1.-abs(v.x),sh=getShadowMask()*om(vW),foam=smoothstep(.72,.95,b.g*.55+a.r*.5+(1.-ed)*.12);
vec3 f=reflect(e,n);float fr=.03+.55*pow(1.-max(dot(-e,n),0.),4.);vec4 g=texture2D(Q,vW.xz/1.7);vec3 k=mix(vec3(.040,.050,.036),vec3(.105,.100,.070),g.g*(1.-ed*.6))*(lum(n,sh,.9)+nui(vW,n,0.));k=mix(k,mix(uHor,uZen,.6)*.55,fr)+uSunC*pow(max(dot(f,uSun),0.),160.)*1.6*sh;k=mix(k,vec3(.8)*lum(n,sh,1.),foam*.75);k=mix(k,vec3(.75,.82,.92)*(lum(vec3(0.,1.,0.),sh,1.)+nui(vW,vec3(0.,1.,0.),0.)),smoothstep(.45,.05,ed+a.r*.3-.15));
gl_FragColor=vec4(tone(air(k,r)),smoothstep(0.,.30,ed+(g.r-.5)*.5)*.95*vF);}`),s=new Map,r=256;for(let l of i.ruisseaux){let c=0;for(let h=1;h<l.length;h++){let[d,f]=l[h-1],[g,w]=l[h],E=Math.hypot(g-d,w-f);if(E<.5)continue;let x=Math.ceil(E/2.5);for(let u=0;u<x;u++){let S=At(d,g,u/x),b=At(f,w,u/x),_=Math.floor(S/r)*1e3+Math.floor(b/r),L=s.get(_);L||s.set(_,L=[]),L.push([S,b,At(d,g,(u+1)/x),At(f,w,(u+1)/x),c,c+E/x]),c+=E/x}}}let o=new Map,a=1;return{m:n,proche(l,c){let h=99,d=Math.floor(l/r),f=Math.floor(c/r);for(let g=d-1;g<=d+1;g++)for(let w=f-1;w<=f+1;w++)for(let E of s.get(g*1e3+w)||[])h=Math.min(h,Math.hypot(E[0]-l,E[1]-c));return h},maj(l){let c=Math.floor(l.x/r),h=Math.floor(l.z/r);for(let d of o.values())d.visible=!1;for(let d=c-a;d<=c+a;d++)for(let f=h-a;f<=h+a;f++){let g=d*1e3+f,w=s.get(g);if(!w)continue;let E=o.get(g);if(!E){let x=[],u=[],S=[],b=[];for(let[L,P,I,p,v,m]of w){let y=I-L,R=p-P,O=Math.hypot(y,R),T=-R/O,F=y/O,D=x.length/3;for(let[H,W,V]of[[L,P,v],[I,p,m]]){let Z=.75+.4*$t(Math.round(V),3,3),tt=i.lisse(H,W)-.36,N=i.proche(H,W,9),q=N.k<0?1:Ce(i.HALF[N.k]+.2,i.HALF[N.k]+2.4,N.d);for(let K of[-1,1])x.push(H+T*K*Z,tt,W+F*K*Z),u.push(K,V),b.push(q)}S.push(D,D+1,D+2,D+2,D+1,D+3)}let _=new pe;_.setAttribute("position",new Kt(new Float32Array(x),3)),_.setAttribute("uv",new Kt(new Float32Array(u),2)),_.setAttribute("f",new Kt(new Float32Array(b),1)),_.setIndex(S),_.computeBoundingSphere(),E=new _e(_,n),E.receiveShadow=!0,E.renderOrder=2,t.add(E),o.set(g,E)}E.visible=!0}}}}function lu(i,t,e){let n={b:.93,t:.6,r:.325,x:[1.42,-1.36],S:[[2.29,.6,.6],[2.27,.72,.74],[2.16,.8,.84],[1.9,.86,.885],[1.5,.91,.905],[1.08,.955,.915],[.74,1.16,.915],[.36,1.37,.915],[0,1.445,.915],[-.45,1.46,.915],[-.95,1.42,.915],[-1.38,1.28,.915],[-1.72,1.09,.91],[-1.98,1.03,.895],[-2.2,.98,.85],[-2.29,.82,.78],[-2.31,.6,.66]]},s={b:1.06,t:.66,r:.37,x:[1.42,-1.4],S:[[2.3,.66,.64],[2.29,.84,.78],[2.2,.97,.87],[1.95,1.03,.92],[1.5,1.07,.945],[1.05,1.1,.95],[.74,1.3,.95],[.36,1.55,.95],[0,1.67,.95],[-.6,1.71,.95],[-1.3,1.69,.95],[-1.8,1.62,.94],[-2.02,1.46,.93],[-2.16,1.18,.91],[-2.24,1.02,.88],[-2.3,.84,.82],[-2.31,.64,.72]]},r=g=>{let{b:w,t:E,S:x}=g,u=[],S=[],b=[],_=[],L=5,P=Math.max(...x.map(F=>F[1])),I=([F,D,H])=>{let W=jt((D-w-.02)/(P-w),0,1),V=Math.min(D-.03,w),Z=At(H*.9,E,W),tt=[[.27,H*.86],[.31,H*.955],[.46,H*.99],[Math.min(V,.7),H],[V-.02,H*.985],[V,H*.955]];W>.02?tt.push([At(V,D,.5),At(H*.955,Z,.52)],[D-.075*W-.012,Z+.012]):tt.push([V+.008,H*.9],[D-.012,H*.8]);for(let N=1;N<=L;N++){let q=N/L*Math.PI/2;tt.push([D-.075*W-.012+Math.sin(q)*(.075*W+.024*(1-W)+.012),(W>.02?Z+.012:H*.8)*(N===L?0:1-Math.sin(q*.98)**3*.62*(W>.02,1))])}return tt.map(([N,q])=>[F,N,q])},p=x.map(I),v=p[0].length,m=(F,D)=>F.map(H=>[H[0]+D,At(H[1],.55,.04),0]),y=[m(p[0],.015),...p,m(p[p.length-1],-.015)];for(let F of[1,-1]){let D=u.length/3;for(let H of y)for(let W of H)u.push(W[0],W[1],W[2]*F);for(let H=0;H<y.length-1;H++)for(let W=0;W<v-1;W++){let V=D+H*v+W,Z=V+v;F>0?b.push(V,V+1,Z,Z,V+1,Z+1):b.push(V,Z,V+1,Z,Z+1,V+1)}}let R=new pe;R.setAttribute("position",new Kt(new Float32Array(u),3)),R.setIndex(b),R.computeVertexNormals();let O=R.attributes.normal.array;for(let F=0;F<u.length/3;F++)_.push(O[F*3],O[F*3+1],F%v===v-1?0:O[F*3+2],0);for(let F of[1,-1]){for(let H of g.x)for(let[Z,tt,N,q]of[[1,1,.83-.16,.93-.03],[1,.9,.93-.03,.93],[.9,.72,.93,.93-.005],[.72,0,.93-.012,.93-.045]]){let K=u.length/3;for(let et=0;et<=22;et++){let nt=et/22*6.2832,G=Math.cos(nt),J=Math.sin(nt),it=Math.abs(Z-tt)<.01;for(let[M,k]of[[Z,N],[tt,q]])u.push(H+G*g.r*M,g.r+J*g.r*M,k*F),_.push(it?G:0,it?J:0,it?0:F,1);if(et){let M=K+et*2;F>0?b.push(M-2,M,M-1,M-1,M,M+1):b.push(M-2,M-1,M,M-1,M+1,M)}}}((H,W,V,Z,tt,N)=>{let q=u.length/3,K=new ri(1,10,7),et=K.attributes.position;for(let nt=0;nt<et.count;nt++)u.push(H+et.getX(nt)*Z,W+et.getY(nt)*tt,V*F+et.getZ(nt)*N),_.push(et.getX(nt),et.getY(nt),et.getZ(nt),2);for(let nt of K.index.array)b.push(q+nt)})(.7,w+.09,g.S[6][2]+.1,.07,.075,.1)}let T=new pe;return T.setAttribute("position",new Kt(new Float32Array(u),3)),T.setAttribute("nm",new Kt(new Float32Array(_),4)),T.setIndex(b),T},o=e.low?24:60,a=[[.52,.53,.54],[.028,.028,.032],[.7,.7,.69],[.12,.13,.145],[.25,.018,.018],[.03,.065,.17],[.28,.28,.28],[.085,.11,.085],[.34,.3,.24]],l=[n,s].map((g,w)=>{let E=au({side:2},{Q:{value:e.Q},uV:{value:new be(g.b,Math.max(...g.S.map(u=>u[1])),g.r,w)}},`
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
vec3 nn=normalize(n+vec3(texture2D(Q,vW.xz*.8).b-.5,0.,texture2D(Q,vW.xz*.8).a-.5)*.7);c=mix(c,vec3(.80,.86,.95)*(lum(nn,sh,1.)+nui(vW,nn,1.)),ne);gl_FragColor=vec4(tone(air(c,r)),1.);}`.replace("nm_x(0.)","n.y")),x=new _i(r(g),E,o);return x.instanceColor=new Ge(new Float32Array(o*3),3),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,x.count=0,t.add(x),x}),c=new Ve,h=null,d=i.lines.filter(g=>g.k===2),f=170;return{L:l,maj(g,w){if(h&&!w&&Math.hypot(h.x-g.x,h.z-g.z)<25)return;h={x:g.x,z:g.z};let E=Math.round(g.x/64)*64,x=Math.round(g.z/64)*64,u=[0,0];for(let b of l)b.position.set(E,0,x),b.updateMatrixWorld();let S=(b,_,L,P,I)=>{let p=I*71%1<.62?1:0;if(u[p]>=o)return;let v=i.h(b-L*1.4,_-P*1.4),m=i.h(b+L*1.4,_+P*1.4);c.position.set(b-E,(v+m)/2+.01,_-x),c.rotation.order="YXZ",c.rotation.set(0,-Math.atan2(P,L),Math.atan2(m-v,2.8)),c.scale.set(.98+I*53%1*.07,.97+I*31%1*.07,1),c.updateMatrix(),l[p].setMatrixAt(u[p],c.matrix),l[p].instanceColor.setXYZ(u[p]++,...a[(I*997|0)%a.length])};for(let[b,_,L,P,I]of i.allees){if(I<3||Math.hypot(b-g.x,_-g.z)>f)continue;let p=Math.hypot(L-b,P-_),v=$t(Math.round(b*5),Math.round(_*5),62);if(v>.46||p<9.5)continue;let m=(L-b)/p,y=(P-_)/p,R=I>5?(v*40%1<.5?1:-1)*1.28:0,O=3.5+v*90%1*.8,T=b+m*O-y*R,F=_+y*O+m*R;if(i.passe(T,F,3)||i.dedans(T,F,.95))continue;let D=v*17%1<.6?-1:1;S(T,F,m*D,y*D,v)}d.forEach(b=>{for(let _=1;_<b.p.length;_++){let[L,P]=b.p[_-1],[I,p]=b.p[_],v=Math.hypot(I-L,p-P);if(Math.min(L,I)<g.x+f&&Math.max(L,I)>g.x-f&&Math.min(P,p)<g.z+f&&Math.max(P,p)>g.z-f)for(let m=8;m<v-8;m+=7)for(let y of[-1,1]){let R=At(L,I,m/v),O=At(P,p,m/v),T=$t(Math.round(R*3),Math.round(O*3),y+60);if(T>.055||Math.hypot(R-g.x,O-g.z)>f||i.ville(R,O)<.35)continue;let F=(I-L)/v,D=(p-P)/v,H=R-D*y*3.35,W=O+F*y*3.35;if(i.passe(H,W,2.6)||i.passe(H+F*1.7,W+D*1.7,2.4)||i.passe(H-F*1.7,W-D*1.7,2.4)||i.dedans(H,W,1)||i.entree(H,W)||i.entree(H+F*2.4,W+D*2.4)||i.entree(H-F*2.4,W-D*2.4))continue;let V=i.proche(H,W,5,(Z,tt)=>tt<0&&Z>=2);V.k===3&&V.d<7||S(H,W,F*y,D*y,T*17%1)}}}),l.forEach((b,_)=>{b.count=u[_],b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0})}}}function hu(){let t=new Float32Array(65536),e=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=0,a=8,l=.5;o<5;o++,a*=2,l*=.55)for(let c=0,h=0;c<256;c++){let d=c*a/256,f=d|0,g=d-f,w=g*g*(3-2*g);for(let E=0;E<256;E++,h++){let x=E*a/256,u=x|0,S=x-u,b=S*S*(3-2*S),_=(L,P)=>$t(L%a,P%a,o);t[h]+=l*((_(u,f)*(1-b)+_(u+1,f)*b)*(1-w)+(_(u,f+1)*(1-b)+_(u+1,f+1)*b)*w)}}for(let[o,a,l]of[[15,12,1],[37,20,.75]])for(let c=0,h=0;c<256;c++)for(let d=0;d<256;d++,h++){let f=d*o/256,g=c*o/256,w=f|0,E=g|0,x=0;for(let u=-1;u<2;u++)for(let S=-1;S<2;S++){let b=(w+S+o)%o,_=(E+u+o)%o,L=$t(b,_,a+2);L<.38||(x=Math.max(x,1-Math.hypot(w+S+$t(b,_,a)-f,E+u+$t(b,_,a+1)-g)/(.35+.75*L)-(t[h]-.56)*.9))}e[h]=Math.max(e[h],jt(x*1.35*l,0,1))}for(let o=0;o<256*256;o++)e[o]=jt(e[o]*.72+(t[o]-.56)*1.3+.22,0,1);let s=(o,a)=>{let l=(a+256)%256*256+(o+256)%256;return t[l]*1.7+e[l]*.55};for(let o=0,a=0;o<256;o++)for(let l=0;l<256;l++,a++)n.set([jt((t[a]-.56)*1.7+.5,0,1)*255,e[a]*255,jt(.5+(s(l-1,o)-s(l+1,o))*1.6,0,1)*255,jt(.5+(s(l,o-1)-s(l,o+1))*1.6,0,1)*255],a*4);let r=new _n(n,256,256);return r.wrapS=r.wrapT=ei,r.minFilter=un,r.magFilter=Be,r.generateMipmaps=!0,r.needsUpdate=!0,r}function uu(i,t){let n=[[136,0],[1100,0]].map(([o])=>{let a=document.createElement("canvas");a.width=a.height=1024;let l=new Ui(a);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=un,l.anisotropy=t.low?2:6,l.colorSpace=fn,{s:o,k:a,g:a.getContext("2d",{alpha:!1}),t:l,u:{value:new ut(1e9,0,1/o)}}}),s=i.lines.map(o=>{let a=[1e9,1e9,-1e9,-1e9];for(let[c,h]of o.p)a[0]=Math.min(a[0],c),a[1]=Math.min(a[1],h),a[2]=Math.max(a[2],c),a[3]=Math.max(a[3],h);let l=o.k<2?o.p.map(([c,h],d)=>{if(!d)return!1;let[f,g]=o.p[d-1];return i.proche((c+f)/2,(h+g)/2,3.2,(w,E)=>E>=0).k>=0}):null;return{...o,b:a,hide:l}}),r=(o,a,l)=>{let{g:c,s:h}=o,d=1024/h;h<500&&t.plans&&t.plans.zone(a-h/2,l-h/2,a+h/2,l+h/2),a=Math.round(a*d)/d,l=Math.round(l*d)/d;let f=a-h/2,g=l-h/2,w=S=>Math.max(S*d,1.1),E=(S,b,_,L=1)=>{c.strokeStyle=_,c.globalAlpha=L,c.lineWidth=w(b),c.beginPath();for(let P of s)!S.includes(P.k)||P.b[0]>f+h+9||P.b[2]<f-9||P.b[1]>g+h+9||P.b[3]<g-9||P.p.forEach(([I,p],v)=>v&&!(P.hide&&P.hide[v])?c.lineTo((I-f)*d,(p-g)*d):c.moveTo((I-f)*d,(p-g)*d));c.stroke()};c.globalCompositeOperation="source-over",c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round";let x=s.filter(S=>S.k>=2&&S.b[0]<f+h+9&&S.b[2]>f-9&&S.b[1]<g+h+9&&S.b[3]>g-9),u=(S,b,_,L)=>{c.strokeStyle=L,c.lineWidth=w(_),c.beginPath();for(let P of x)if(P.k===S){P.u=P.u||P.p.map(([I,p])=>i.ville(I,p)>.22?1:0);for(let I=1;I<P.p.length;I++)Math.max(P.u[I],P.u[I-1])===b&&(c.moveTo((P.p[I-1][0]-f)*d,(P.p[I-1][1]-g)*d),c.lineTo((P.p[I][0]-f)*d,(P.p[I][1]-g)*d))}c.stroke()};u(3,0,15.5,"#900"),u(2,0,7.6,"#900"),u(3,1,19,"#00f"),u(2,1,14.2,"#00f"),u(3,1,16.3,"#000"),u(2,1,11.5,"#000"),u(3,0,13.2,"#0f0"),u(2,0,6,"#0a0");for(let[S,b]of[[4.4,"#0f0"],[3.2,"#0a0"],[1.9,"#0f0"],[.8,"#0a0"]])u(2,0,S,b);c.strokeStyle="#00f",c.lineCap="butt";for(let[S,b,_,L,P]of i.allees)Math.max(S,_)<f||Math.min(S,_)>f+h||Math.max(b,L)<g||Math.min(b,L)>g+h||(c.lineWidth=w(P),c.beginPath(),c.moveTo((S-f)*d,(b-g)*d),c.lineTo((_-f)*d,(L-g)*d),c.stroke());c.lineCap="round",u(3,1,13.2,"#0f0"),u(2,1,8.4,"#0a0");for(let[S,b]of[[5.9,"#0c0"],[5.4,"#0f0"],[4.6,"#0c0"],[4.1,"#0a0"],[2.6,"#0c0"],[2.1,"#0f0"],[1.4,"#0c0"],[.9,"#0a0"]])u(2,1,S,b);c.globalCompositeOperation="lighten",E([0],2.6,"#f00",.35),E([0],1.5,"#f00",.7),E([0],.9,"#f00");for(let S of s)if(!(S.k!==1||S.b[0]>f+h+9||S.b[2]<f-9||S.b[1]>g+h+9||S.b[3]<g-9))for(let b=1;b<S.p.length;b++){if(S.hide[b])continue;let[_,L]=S.p[b-1],[P,I]=S.p[b];c.globalAlpha=1,c.strokeStyle=i.ville((_+P)/2,(L+I)/2)>.3?"#00f":"#f00",c.lineWidth=w(1.7),c.beginPath(),c.moveTo((_-f)*d,(L-g)*d),c.lineTo((P-f)*d,(I-g)*d),c.stroke()}for(let[S,b]of[[2.1,.3],[1.25,.7],[.75,1]]){c.globalAlpha=b;for(let[_,L]of[["#f00",0],["#00f",1]]){c.strokeStyle=_,c.lineWidth=w(L?1.8:S),c.beginPath();let P=!1;for(let I=0;I<i.N+i.boucle;I++){let p=I%i.N,v=i.px[p],m=i.pz[p],y=v>f-6&&v<f+h+6&&m>g-6&&m<g+h+6&&i.sol[p]<2&&(i.sol[p]===1&&i.ville(v,m)>.3?1:0)===L;y&&(P?c.lineTo((v-f)*d,(m-g)*d):c.moveTo((v-f)*d,(m-g)*d)),P=y}c.stroke()}}d>3&&(c.globalAlpha=.95,c.setLineDash([3*d,9*d]),E([3],.16,"#fff",.95),c.setLineDash([])),c.globalAlpha=1,o.t.needsUpdate=!0,o.u.value.set(a,l,1/h),o.x=a,o.z=l};return{L:n,maj(o,a,l,c){n.forEach((h,d)=>{let f=d?0:26,g=o+l*f,w=a+c*f;(h.x===void 0||Math.hypot(g-h.x,w-h.z)>h.s*(d?.16:.13))&&r(h,g,w)})}}}var Y0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,Z0=`#include <common>
#include <shadowmap_pars_vertex>`;function fu(i,t){return new ye({lights:!0,side:Tn,uniforms:{...Mn.clone(qt.lights),...Xt,Q:{value:t.Q},Ph:{value:null},Dt:{value:null},Lc:{value:t.sols.c},Ln:{value:t.sols.n},C0:{value:t.E.L[0].t},C1:{value:t.E.L[1].t},k0:t.E.L[0].u,k1:t.E.L[1].u,uB:{value:new be(i.WX,i.WZ,t.merc,0)},uMoy:{value:t.sols.moy}},vertexShader:`${Z0}
attribute float urb;varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform vec4 uB;
void main(){vec3 transformed=position,objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(transformed,1.);vW=worldPosition.xyz;vL=position.xz;vN=normal;vU=urb;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
#include <shadowmap_vertex>
}`,fragmentShader:`precision highp sampler2DArray;
${Y0}
${Le}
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
gl_FragColor=vec4(tone(air(c,rel)),1.);}`})}function du(i,t,e,n){let s=n.low?20:32,r=24,o=8,a=new mn,l=new Map,c=[];e.add(a);{let u=s+3,S=(b,_)=>(_+1)*u+b+1;for(let b=-1;b<=s;b++)for(let _=-1;_<=s;_++)c.push(S(_,b),S(_,b+1),S(_+1,b),S(_+1,b),S(_,b+1),S(_+1,b+1))}let h=new Kt(new Uint16Array(c),1),d=-Math.ceil(i.WX/2/3072)*3072,f=-Math.ceil(i.WZ/2/3072)*3072,g=(u,S,b)=>{let _=b/s,L=s+3,P=b<=96,I=new Float32Array(L*L*3),p=new Float32Array(L*L*3),v=new Float32Array(L*L),m=new Float32Array((L+2)*(L+2)),y=1e9,R=-1e9;for(let D=-2;D<=s+2;D++)for(let H=-2;H<=s+2;H++){let W=m[(D+2)*(L+2)+H+2]=b>400?i.vite(u+H*_,S+D*_):i.h(u+H*_,S+D*_,P);y=Math.min(y,W),R=Math.max(R,W)}let O=(D,H)=>m[(H+2)*(L+2)+D+2];for(let D=-1,H=0;D<=s+1;D++)for(let W=-1;W<=s+1;W++,H++){let V=jt(W,0,s),Z=jt(D,0,s),tt=W<0||D<0||W>s||D>s,N=O(V,Z)-y-(tt?_*.9+.3:0),q=O(V-1,Z)-O(V+1,Z),K=O(V,Z-1)-O(V,Z+1),et=Math.hypot(q,2*_,K);I.set([V*_,N,Z*_],H*3),p.set([q/et,2*_/et,K/et],H*3),v[H]=b>800?0:i.ville(u+V*_,S+Z*_)}let T=new pe;T.setAttribute("position",new Kt(I,3)),T.setAttribute("normal",new Kt(p,3)),T.setAttribute("urb",new Kt(v,1)),T.setIndex(h),T.boundingSphere=new tn(new ut(b/2,(R-y)/2,b/2),Math.hypot(b/2,(R-y)/2,b/2)+2);let F=new _e(T,t);return F.position.set(u,y,S),F.receiveShadow=!0,F.castShadow=!1,F.updateMatrixWorld(),F.matrixAutoUpdate=!1,F.visible=!1,a.add(F),{m:F,s:b,y:(y+R)/2,used:0}},w=0,E=0,x=(u,S,b,_,L)=>{let P=b+","+u+","+S,I=l.get(P);if(!I){if(!_&&performance.now()-L>n.budget)return E++,null;l.set(P,I=g(u,S,b))}return I.used=w,I};return{G:a,get todo(){return E},maj(u,S){w++,E=0;let b=performance.now(),_=[],L=n.low?1.5:1.9,P=(I,p,v)=>{if(I>i.WX/2||p>i.WZ/2||I+v<-i.WX/2||p+v<-i.WZ/2)return!0;let m=Math.max(I-u.x,0,u.x-I-v),y=Math.max(p-u.z,0,u.z-p-v),R=Math.hypot(m,y);if(v>r&&R<v*L){let T=v/2,F=[[I,p],[I+T,p],[I,p+T],[I+T,p+T]],D=_.length,H=!0;for(let[V,Z]of F.sort((tt,N)=>Math.hypot(tt[0]+T/2-u.x,tt[1]+T/2-u.z)-Math.hypot(N[0]+T/2-u.x,N[1]+T/2-u.z)))H=P(V,Z,T)&&H;if(H)return!0;_.length=D;let W=x(I,p,v,!0,b);return _.push(W),!0}let O=x(I,p,v,S,b);return O?(_.push(O),!0):!1};for(let I=d;I<i.WX/2;I+=3072)for(let p=f;p<i.WZ/2;p+=3072)P(I,p,3072);for(let I of l.values())I.m.visible=!1;for(let I of _)I.m.visible=!0;if(l.size>900)for(let[I,p]of[...l].sort((v,m)=>v[1].used-m[1].used).slice(0,250))p.used<w-5&&(a.remove(p.m),p.m.geometry.dispose(),l.delete(I));return _.length}}}function pu(i,t,e){let{xs:n,zs:s,us:r,vs:o,HF:a,keep:l}=i.far,c=n.length,h=c*s.length,d=new Float32Array(h*3),f=new Float32Array(h*2),g=[];for(let u=0,S=0;u<s.length;u++)for(let b=0;b<c;b++,S++)d.set([n[b],a[S],s[u]],S*3),f.set([r[b],o[u]],S*2);for(let u=0;u<s.length-1;u++)for(let S=0;S<c-1;S++)if(l(S,u)){let b=u*c+S;g.push(b,b+c,b+1,b+1,b+c,b+c+1)}let w=new pe;w.setAttribute("position",new Kt(d,3)),w.setAttribute("uv",new Kt(f,2)),w.setIndex(g),w.computeVertexNormals();let E=new ye({side:Tn,uniforms:{...Xt,map:{value:null}},vertexShader:"varying vec2 v;varying vec3 w,n;void main(){v=uv;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w,n;uniform sampler2D map;${Le}void main(){vec3 r=w-cameraPosition,k=texture2D(map,v,smoothstep(4000.,12000.,length(r))*1.4).rgb;gl_FragColor=vec4(tone(air(k*(lum(normalize(n),1.,1.)*.95+uNuit*vec3(1.,.60,.30)*.20*smoothstep(260.,60.,w.y)*smoothstep(15000.,3000.,abs(w.x+1200.))),r)),1.);}`}),x=new _e(w,E);return x.frustumCulled=!1,t.add(x),E}function Rc(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let t;try{t=new i}catch{return null}let e=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=0,e.connect(n),n.connect(t.destination);let s=t.sampleRate,r=Math.random,o=(m,y,R=1)=>{let O=t.createBuffer(R,s*m|0,s);for(let T=0;T<R;T++)y(O.getChannelData(T),T);return O},a=o(3,m=>{for(let y=0;y<m.length;y++)m[y]=r()*2-1}),l=o(7,m=>{let y=0,R=0,O=0;for(let D=0;D<m.length;D++){let H=r()*2-1;y=.997*y+H*.03,R=.97*R+H*.1,O=.8*O+H*.2,m[D]=(y*2.4+R*.7+O*.25)*.6}let T=s*.4|0,F=m.length;for(let D=0;D<T;D++){let H=D/T;m[F-T+D]=m[F-T+D]*(1-H)+m[D]*H}},2),c=t.createConvolver();c.buffer=o(1.8,m=>{for(let y=0;y<m.length;y++){let R=y/m.length;m[y]=(r()*2-1)*Math.pow(1-R,3.5)*(y<s*.03?0:1)}},2);let h=t.createGain();h.gain.value=.22,c.connect(h),h.connect(e);let d=(m,y,R,O)=>{let T=t.createBufferSource(),F=t.createBiquadFilter(),D=t.createGain();T.buffer=m,T.loop=!0,T.loopEnd=m.duration-(m===l?.4:0),F.type=y,F.frequency.value=R,F.Q.value=O,D.gain.value=0;let H=t.createBiquadFilter();return H.type="highpass",H.frequency.value=95,T.connect(F),F.connect(H),H.connect(D),D.connect(e),T.start(0,r()*2),{f:F.frequency,g:D.gain,s:T}},f=d(l,"lowpass",420,.4),g=d(a,"bandpass",3800,.5),w=d(a,"bandpass",1500,.45),E=d(l,"bandpass",420,.6),x=d(l,"lowpass",150,.3),u=(m,y,R,O,T,F="sine",D=0)=>{let H=t.createOscillator(),W=t.createGain();H.type=F,H.frequency.setValueAtTime(y,m),H.frequency.exponentialRampToValueAtTime(Math.max(20,R),m+O),W.gain.setValueAtTime(0,m),W.gain.linearRampToValueAtTime(T,m+.004),W.gain.exponentialRampToValueAtTime(1e-4,m+O),H.connect(W);let V=W;if(D&&t.createStereoPanner){let Z=t.createStereoPanner();Z.pan.value=D,W.connect(Z),V=Z}return V.connect(e),H.start(m),H.stop(m+O+.02),V},S=(m,y,R,O,T,F,D=0,H="bandpass")=>{let W=t.createBufferSource(),V=t.createBiquadFilter(),Z=t.createGain();W.buffer=a,V.type=H,V.frequency.value=y,V.Q.value=R,Z.gain.setValueAtTime(0,m),Z.gain.linearRampToValueAtTime(F,m+O),Z.gain.exponentialRampToValueAtTime(1e-4,m+O+T),W.connect(V),V.connect(Z);let tt=Z;if(t.createStereoPanner){let N=t.createStereoPanner();N.pan.value=D,Z.connect(N),tt=N}tt.connect(e),W.start(m,r()*2.5),W.stop(m+O+T+.02)},b=(m,y)=>{let R=t.currentTime+.01;S(R,y?1750:1050,.9,.1,y?.2:.3,.055*m),S(R,y?3600:2300,.8,.1,y?.16:.24,.02*m)},_=()=>{let m=t.currentTime+.05,y=r()*1.6-.8,R=.016+r()*.045,O=r()*3|0,T=[];if(O===0){let F=3300+r()*900;for(let D=0;D<2+(r()*3|0);D++)T.push(u(m+D*.28,F*(D?.82:1),F*(D?.8:.97),.22,R,"sine",y))}else if(O===1){let F=2600+r()*1200,D=7+(r()*9|0);for(let H=0;H<D;H++)T.push(u(m+H*.075,F*(1.25+.1*(H%2)),F,.055,R*.8,"triangle",y))}else for(let F=0;F<4+(r()*5|0);F++){let D=2100+r()*2300;T.push(u(m+F*(.13+r()*.03),D,D*(.7+r()*.7),.11,R,"sine",y))}for(let F of T)F.connect(c)},L=()=>{let m=t.currentTime+.05,y=r()*1.2-.6;u(m,2900,1750,.95,.02,"sawtooth",y).connect(c)},P=()=>{let m=t.currentTime+.05,y=r()*1.6-.8,R=.02+r()*.02,O=330+r()*50;for(let[T,F]of[[0,.22],[.42,.1],[.6,.1],[1.05,.3],[1.6,.34]])u(m+T,O,O*.94,F,R,"sine",y).connect(c)},I=!1,p=3,v=(m,y,R=.6)=>m.setTargetAtTime(y,t.currentTime,R);return{c:t,sortie:n,get on(){return I},actif(m){I=m,m&&t.resume(),v(e.gain,m?.9:0,.25),m||setTimeout(()=>{!I&&t.state==="running"&&t.suspend()},900)},respire(...m){I&&t.state==="running"&&b(...m)},bete(m,y,R){if(!I||t.state!=="running")return;let O=t.currentTime+.005;m==="pas"?(u(O,88,44,.1,.2*R,"sine",y),S(O,1300+r()*700,1.4,.004,.07,.09*R,y)):(S(O,1500,.8,.012,.2,.3*R,y),S(O+.02,3200,.9,.01,.12,.1*R,y),S(O+.62,1350,.8,.012,.17,.2*R,y))},fermer(){I=!1;try{t.close()}catch{}},maj(m,y){if(!I||t.state!=="running")return;let R=.5+.5*Math.sin(m.t*.37)*Math.sin(m.t*.13+1)+.12*Math.sin(m.t*1.3),O=jt(.25+.6*m.vent*R+m.v/30,0,1);v(f.g,.01+.085*O*O*1.2),v(f.f,300+900*O);let T=m.neige||0;v(g.g,.001+.0035*T);let F=jt(1-m.eau/60,0,1)**2;v(w.g,.03*F),v(E.g,.12*F),v(x.g,(.01+.11*m.ville)*(1-.6*T)),(p-=y)<0&&(p=(m.nuit?22:9)*(.4+r()*1.6)/(.35+m.arbres)*(1+3*T),m.nuit?P():r()<.08&&m.ville<.2?L():_())}}}var mu=Math.PI/180,Cc=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),qn=(i,t=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),vu=()=>new Promise(i=>setTimeout(i)),$0={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',son:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/>',muet:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>',plein:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',lune:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',soleil:'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M18.700 5.300l-1.500 1.500M6.800 17.200l-1.500 1.500"/>',regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},Si=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$0[i]}</svg>`,fr=4,Pc=80,gu=i=>Math.log(i/fr)/Math.log(Pc/fr),J0=i=>fr*Math.pow(Pc/fr,i),j0=i=>i<7?"Marche":i<11.5?"Footing":i<17?"Course":i<32?"\xC0 v\xE9lo":"Survol",ur=null,ci=(i,t)=>new Promise((e,n)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=()=>n(new Error("image "+i.slice(0,60))),s.src=i});async function K0(i,t,e){let n=[0,1,3,4,5,6],s=n.length,r=new Uint8Array(e*e*4*s),o=new Uint8Array(e*e*4*s),a=document.createElement("canvas");a.width=a.height=e;let l=a.getContext("2d",{willReadFrequently:!0}),c=f=>(l.drawImage(f,0,0,e,e),l.getImageData(0,0,e,e).data),h=[2.2,1.7,5,1.3,1.3,2.2];await Promise.all(n.map(async(f,g)=>{let[w,E]=await Promise.all([ci(`${i}sol${f}.webp`,!0),ci(`${i}sol${f}h.webp`,!0)]),x=c(w),u=g*e*e*4;r.set(x,u);let S=c(E),b=h[g]*e/1024/255*2.2;for(let _=0,L=0;_<e;_++){let P=(_+e-1)%e*e,I=(_+1)%e*e,p=_*e;for(let v=0;v<e;v++,L++){let m=(v+e-1)%e,y=(v+1)%e;r[u+L*4+3]=S[L*4];let R=(S[(p+m)*4]-S[(p+y)*4])*2+S[(P+m)*4]-S[(P+y)*4]+S[(I+m)*4]-S[(I+y)*4],O=(S[(P+v)*4]-S[(I+v)*4])*2+S[(P+m)*4]-S[(I+m)*4]+S[(P+y)*4]-S[(I+y)*4],T=R*b,F=O*b,D=1/Math.sqrt(1+T*T+F*F);o[u+L*4]=T*D*127+128,o[u+L*4+1]=F*D*127+128,o[u+L*4+2]=D*127+128,o[u+L*4+3]=255}}await vu()}));let d=(f,g)=>{let w=new Ii(f,e,e,s);return w.format=nn,w.type=An,w.colorSpace=g,w.wrapS=w.wrapT=ei,w.minFilter=un,w.magFilter=Be,w.generateMipmaps=!0,w.anisotropy=e>512?8:4,w.needsUpdate=!0,w};return{c:d(r,Xe),n:d(o,fn),moy:n.map(f=>t[f]).map(f=>new ut(...f))}}function Q0(i){let n=new Float32Array(442368),s=new Uint8Array(768*576),r=i.WX/767,o=i.WZ/575;for(let c=0,h=0;c<576;c++)for(let d=0;d<768;d++,h++)n[h]=i.vite(d*r-i.WX/2,c*o-i.WZ/2);let a=new _n(s,768,576,Vn);a.minFilter=a.magFilter=Be;let l=n.reduce((c,h)=>Math.max(c,h),0);return{t:a,at(c,h){let d=jt((c/i.WX+.5)*768|0,0,767),f=jt((h/i.WZ+.5)*576|0,0,575);return s[f*768+d]/255},maj(){let c=Xt.uSun.value,h=Math.hypot(c.x,c.z),d=c.y/h,f=c.x/h,g=c.z/h;for(let w=0,E=0;w<576;w++)for(let x=0;x<768;x++,E++){let u=1,S=n[E]+2;for(let b=40;b<9e3;b*=1.09){let _=S+b*d;if(_>l)break;let L=x+f*b/r+.5|0,P=w+g*b/o+.5|0;if(L<0||P<0||L>=768||P>=576)break;let I=(_-n[P*768+L])/(b*.022+5)+.5;if(I<u&&(u=I,u<=0))break}s[E]=jt(u,0,1)*255}a.needsUpdate=!0}}}function tg(i){let t=new Li({colorWrite:!1,depthWrite:!1}),e=new mn,n=(a,l)=>{let c=new vs(a,l,3,8);return c.translate(0,-l/2,0),c},s=(a,l,c,h,d)=>{let f=new _e(l,t);return f.castShadow=!0,f.frustumCulled=!1,f.position.set(c,h,d),a.add(f),f};i.add(e);let r=s(e,new vs(.135,.4,4,10),0,1.16,0);r.scale.set(1.12,1,.72),s(e,new $s(.05,.055,.14,8),0,1.52,0),s(e,new ri(.115,12,10),0,1.66,-.03),s(e,new si(.2,.03,.15),0,1.7,-.13);let o=[1,-1].map(a=>{let l=s(e,n(.075,.36),.1*a,.9,0),c=s(l,n(.055,.36),0,-.42,0);s(c,new si(.09,.07,.27),0,-.41,-.06);let h=s(e,n(.048,.22),.235*a,1.4,0),d=s(h,n(.04,.2),0,-.27,0);return d.rotation.x=1.5,{c:l,k:c,b:h,a:d,s:a}});return{G:e,maj(a,l){for(let c of o){let h=Math.sin(a+(c.s>0?0:Math.PI)),d=Math.cos(a+(c.s>0?0:Math.PI));c.c.rotation.x=(.18+h*.62)*l,c.k.rotation.x=-(.35+.75*Math.max(0,d))*l,c.b.rotation.x=-h*.65*l}r.rotation.x=-.09*l}}}function eg(i){let t=(e,n,s)=>`<div class="vseg" role="group" aria-label="${e}">${n.map(([r,o])=>`<button data-${s}="${r}">${o}</button>`).join("")}</div>`;return`<canvas class="vc" tabindex="-1" aria-label="Vue \xE0 la premi\xE8re personne"></canvas><div class="vlab" aria-hidden="true"></div><div class="vfade"></div>
<div class="vtop"><div class="vnom"><b>${Cc(i.nom)}</b><span class="vsur"></span></div><div class="vbts"><button data-a="nuit" aria-label="Nuit" aria-pressed="false">${Si("lune")}</button><button data-a="regl" aria-label="R\xE9glages" aria-expanded="false">${Si("regl")}</button><button data-a="son" aria-label="Son">${Si("son")}</button><button data-a="plein" aria-label="Plein \xE9cran">${Si("plein")}</button><button data-a="x" aria-label="Quitter">${Si("x")}</button></div></div>
<div class="vregl" hidden><p>Heure</p>${t("Heure",[["matin","Matin"],["jour","Jour"],["soir","Coucher"],["nuit","Nuit"]],"he")}<p>M\xE9t\xE9o</p>${t("M\xE9t\xE9o",[["auto","Variable"],["clair","Beau"],["neige","Neige"],["mer","Nuages"]],"me")}<p>Mouvement de la course</p>${t("Mouvement de la course",[["1","Oui"],["0","Non"]],"mo")}</div>
<div class="vbas"><div class="vhud"><div><b class="vkm"></b><span>sur ${qn(i.km,1)} km</span></div><div><b class="valt"></b><span>altitude</span></div><div><b class="vpen"></b><span>pente</span></div><div><b class="vdp"></b><span>de mont\xE9e</span></div></div>
<div class="vprof" role="slider" tabindex="0" aria-label="Position sur le parcours" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 1000 100"><defs><linearGradient id="vgr"><stop offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#fff" stop-opacity=".34"/></linearGradient></defs><path fill="url(#vgr)"/></svg><i></i></div>
<div class="vcmd"><button class="vplay" data-a="play"></button><label class="vvit"><span class="vvt"><b class="vv"></b><i class="vva"></i></span><input type="range" min="0" max="1000" aria-label="Vitesse"></label></div></div>
<div class="vaide" role="status"></div><div class="vcharge" role="status"><b>${Cc(i.nom)}</b><span class="vmsg">Pr\xE9paration du paysage\u2026</span><div class="vjauge"><i></i></div><button data-a="x" class="vann">Annuler</button></div>
<div class="vfin" hidden><b>${i.trail.mien?"Itin\xE9raire termin\xE9":"Boucle termin\xE9e"}</b><span class="vres"></span><span class="vren"></span><div><button data-a="re">Revivre</button><button data-a="x" class="g">Quitter</button></div></div>`}async function ng(i){ur&&ur.fermer();let t=window.VIVRE_D,e=document.createElement("div"),n=b=>e.querySelector(b),s=matchMedia("(pointer:coarse)").matches||i.petit,r=i.niveau==="low"||(navigator.deviceMemory||4)<=2,o=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!document.getElementById("vcss")){let b=document.createElement("style");b.id="vcss",b.textContent=Ch,document.head.append(b)}e.id="vivre",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Vivre l\u2019exp\xE9rience : "+i.nom),e.innerHTML=eg(i),document.body.append(e);let a=document.activeElement,l=[...document.body.children].filter(b=>b!==e&&!b.inert&&!/SCRIPT|STYLE/.test(b.tagName));l.forEach(b=>b.inert=!0),n(".vann").focus();let c={heure:"jour",meteo:"auto",v:12,son:!0,bouge:!o,...i.prefs};delete c.saison,["matin","jour","soir","nuit"].includes(c.heure)||(c.heure="jour"),["auto","clair","neige","mer"].includes(c.meteo)||(c.meteo="auto");let h=!1,d=0,f={},g=()=>{if(h)throw new Error("ferm\xE9")},w=c.son?Rc():null;w&&w.actif(!0);let E=ur={box:e,R:f,fermer(){if(!h){h=!0,cancelAnimationFrame(d),ur=null,E.a&&E.a.fermer();for(let[b,_,L,P]of x)b.removeEventListener(_,L,P);document.fullscreenElement&&E.plein&&document.exitFullscreen().catch(()=>{}),E.veille&&E.veille.release().catch(()=>{}),f.r&&(f.scene.traverse(b=>{if(b.geometry&&b.geometry.dispose(),b.material){for(let _ of Object.values(b.material.uniforms||{}))_.value&&_.value.isTexture&&_.value.dispose();b.material.dispose()}}),f.im&&f.im.fermer(),f.r.dispose(),f.r.forceContextLoss()),e.remove(),l.forEach(b=>b.inert=!1),a&&a.focus&&a.focus({preventScroll:!0}),delete c.avant,i.fin&&i.fin({...c})}}},x=[],u=(b,_,L,P)=>{b.addEventListener(_,L,P),x.push([b,_,L,P])};E.a=w,u(e,"click",b=>{b.target.closest('[data-a="x"]')&&E.fermer()}),u(document,"keydown",b=>{b.key==="Escape"&&!document.fullscreenElement&&(b.preventDefault(),b.stopPropagation(),E.fermer())},!0);try{await S()}catch(b){if(h)return;throw console.error(b),E.fermer(),b}async function S(){let b=0,_=async(j,dt)=>{g(),(f.temps=f.temps||[]).push([j||"\xB7",Math.round(performance.now())]),j&&(n(".vmsg").textContent=j),b=dt,n(".vjauge i").style.width=dt*100+"%",await vu(),await new Promise(vt=>requestAnimationFrame(vt)),g()};await _("Pr\xE9paration du paysage\u2026",.04);let L=n(".vc"),P=f.r=new ia({canvas:L,antialias:!1,powerPreference:"high-performance",stencil:!1});P.setClearColor(10467016),P.shadowMap.enabled=!0,P.shadowMap.type=ao,P.info.autoReset=!1,P.outputColorSpace=ni;let I=f.im=r?null:qh(P,s);Uh(!!I);let p=f.scene=new Di,v=f.cam=new ln(66,1,.22,9e4),m=i.r3.far,y=j=>j.reduce((dt,vt)=>dt+vt,1),R=f.W=await Ph({bounds:i.bounds,relief:t.relief,vec:i.vec,bati:t.batiments,trail:i.trail,ruisseaux:t.ruisseaux}),O=R.z0;await _("Le relief\u2026",.16);{let[j,dt]=m.n,vt=y(j),zt=y(dt),Wt=vt*zt,kt=await Ts(bi(m.h)),re=new Float32Array(Wt),ge=(ae,oe,ve)=>Array.from({length:ve+1},(Pe,He)=>ae+(oe-ae)*He/ve),Se=(ae,oe)=>oe.flatMap((ve,Pe)=>ge(ae[Pe],ae[Pe+1],ve).slice(Pe?1:0)),Ae=Se([R.X(m.box[0]),-R.WX/2,R.WX/2,R.X(m.box[2])],j),we=Se([R.Z(m.box[3]),-R.WZ/2,R.WZ/2,R.Z(m.box[1])],dt),ie=(ae,oe,ve)=>ae>=j[0]+ve&&ae<=j[0]+j[1]-ve&&oe>=dt[0]+ve&&oe<=dt[0]+dt[1]-ve,Ee=new Int32Array(Wt);for(let ae=0,oe=0;ae<zt;ae++)for(let ve=0;ve<vt;ve++,oe++){let Pe=kt[oe]|kt[oe+Wt]<<8,He=Pe&1?-(Pe+1>>1):Pe>>1;Ee[oe]=oe?He+(ve?Ee[oe-1]:0)+(ae?Ee[oe-vt]:0)-(ve&&ae?Ee[oe-vt-1]:0):m.z,re[oe]=Ee[oe]-O-(ie(ve,ae,1)?45:0)}R.far={xs:Ae,zs:we,us:m.uv[0],vs:m.uv[1],HF:re,keep:(ae,oe)=>!(ie(ae,oe,2)&&ie(ae+1,oe+1,2))}}let T={low:r,small:s,Q:hu(),budget:s?3:4},[F,...D]=await Promise.all([K0(i.base,t.sols,s||r?512:1024),ci(i.photo.ete.src),ci(i.photo.hiver.src),ci(i.photo.hiver.far),ci(i.modele),ci(i.base+"arbres_hiver.webp",!0)]);await _("Les sentiers\u2026",.42);let H=(j,dt=Xe,vt=!1,zt=!1)=>{let Wt=new Qe(j);return Wt.flipY=vt,Wt.colorSpace=dt,Wt.generateMipmaps=!0,Wt.minFilter=un,Wt.anisotropy=4,zt&&(Wt.wrapS=Wt.wrapT=ei),Wt.needsUpdate=!0,Wt},W={sol:H(D[1]),loin:H(D[2]),mod:H(D[3],fn),arbres:H(D[4],Xe,!0)};T.sols=F;let V=ru(R,p,T);T.plans=V.P,T.E=uu(R,T);let Z=j=>Math.log(Math.tan(Math.PI/4+j*mu/2)),[[tt],[N]]=i.bounds;T.merc=4*((Z(N)-Z((tt+N)/2))/(Z(N)-Z(tt))-.5),T.veg=Hh(D[0]);let q={};await Promise.all(["oak","ash","aspen","pine"].map(async j=>q["feuille_"+j]=H(await ci(`${i.base}feuille_${j}.webp`,!0),Xe,!0)).concat(["oak","birch","pine"].map(async j=>q["ecorce_"+j]=H(await ci(`${i.base}ecorce_${j}.webp`,!0),Xe,!0,!0)))),T.tex=j=>q[j],T.data=t.arbres,await _("",.5);let K=f.om=Q0(R);Xt.uOm.value=K.t,Xt.uOmS.value.set(R.WX,R.WZ);let et=fu(R,T);et.uniforms.Dt.value=W.mod,T.uB=et.uniforms.uB;let nt=du(R,et,p,T),G=pu(R,p,T);await _("Les arbres\u2026",.58);let J=await Vh(R,p,T);await _("La ville\u2026",.66);let it=nu(R,p,T,V),M=cu(R,p,T),k=lu(R,p,T),U=Gh(R,p,T),A=Wh(R,p,T),Q=zh(p,T.Q),st=Bh(p,r?120:s?260:600,r?900:s?2600:7e3),X=Xh(R,p,T),$=tg(p),Y=Oh(p,r?4:9),ct=new Qs(16777215,1),ht=r?18:34;ct.castShadow=!0,ct.shadow.mapSize.setScalar(r?1024:2048),Object.assign(ct.shadow.camera,{left:-ht,right:ht,top:ht,bottom:-ht,near:1,far:260}),ct.shadow.bias=-6e-4,ct.shadow.normalBias=.035,ct.shadow.radius=2.2,p.add(ct,ct.target),X.mode(c.meteo,!0),T.uPix=st.uPix,T.fige=i.fige;let xt=await kh(R,p,T,t.animaux,{arbre:(j,dt,vt)=>J.proche(j,dt,vt),decor:(j,dt,vt)=>V.decor(j,dt,vt),son:(...j)=>{E.a&&E.a.bete(...j)}});Object.assign(f,{an:xt,me:X,te:nt,ar:J,vi:V,nu:it,ea:M,vo:k,he:U,ro:A,ci:Q,pa:st,co:$,sol:ct,q:T,ms:et}),et.uniforms.Ph.value=W.sol;for(let j of U.L)j.m.uniforms.Ph.value=W.sol;G.uniforms.map.value=W.loin,J.hiver(W.arbres);let Tt=()=>{Nh(c.heure),K.maj(),c.heure!=="nuit"&&(c.avant=c.heure);let j=n('[data-a="nuit"]'),dt=c.heure==="nuit";j.innerHTML=Si(dt?"soleil":"lune"),j.setAttribute("aria-label",dt?"Revenir au jour":"Voir de nuit"),j.setAttribute("aria-pressed",dt),Y.o.visible=!dt,e.dataset.heure=c.heure,e.querySelectorAll("[data-he]").forEach(vt=>vt.setAttribute("aria-pressed",vt.dataset.he===c.heure)),e.querySelectorAll("[data-me]").forEach(vt=>vt.setAttribute("aria-pressed",vt.dataset.me===c.meteo)),e.querySelectorAll("[data-mo]").forEach(vt=>vt.setAttribute("aria-pressed",vt.dataset.mo==="1"===c.bouge))},z=i.trail.pts,C=z.length,ot=[0],pt=[0];for(let j=1;j<C;j++){let dt=z[j-1],vt=z[j];ot.push(ot[j-1]+Math.hypot((vt[1]-dt[1])*R.KX,(vt[0]-dt[0])*R.KY))}{let j=z[0][2];for(let vt=1;vt<C;vt++){let zt=z[vt][2]-j,Wt=pt[vt-1];zt>3?(Wt+=zt,j=z[vt][2]):zt<-3&&(j=z[vt][2]),pt.push(Wt)}let dt=i.trail.up/(pt[C-1]||1);for(let vt=0;vt<C;vt++)pt[vt]*=dt}let St=ot[C-1],yt=j=>{let dt=j*St,vt=0,zt=C-1;for(;zt-vt>1;){let kt=vt+zt>>1;ot[kt]<=dt?vt=kt:zt=kt}let Wt=(dt-ot[vt])/(ot[zt]-ot[vt]||1);return{alt:R.at(R.py,j*(R.N-1))+O,mon:At(pt[vt],pt[zt],Wt)}},Qt=1e9,Pt=-1e9;for(let j of R.py)Qt=Math.min(Qt,j+O),Pt=Math.max(Pt,j+O);let te="";for(let j=0;j<=240;j++)te+=`${j?"L":"M"}${(j/.24).toFixed(1)} ${(94-84*(yt(j/240).alt-Qt)/(Pt-Qt||1)).toFixed(1)}`;e.querySelectorAll(".vprof path").forEach(j=>j.setAttribute("d",te+"L1000 100L0 100Z"));let at=f.E={s:0,v:0,joue:!1,ph:0,cap:0,tang:0,rx:0,ry:0,rg:0,rh:0,t:0,d:0,eff:.4,dpr:1,fini:!1,tire:!1},Ft=j=>{let dt=R.at(R.px,j-.7),vt=R.at(R.pz,j-.7),zt=R.at(R.px,j+7),Wt=R.at(R.pz,j+7);return Math.atan2(zt-dt,-(Wt-vt))},It=(j,dt)=>((dt-j+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,wt=new ut,Ht=j=>(R.at(R.py,j+9)-R.at(R.py,j-3))/12,Dt=j=>jt(Math.atan(j)*.62,-.21,.24)-.04;at.cap=Ft(0),at.tang=Dt(Ht(0));let ne=j=>{let dt=at.s,vt=c.bouge?1-Ce(16,34,at.v*3.6):0,zt=1-Math.exp(-j*(2.2+at.v*.35));at.cap+=It(at.cap,Ft(dt))*(j?zt:1);let Wt=Ht(dt);at.tang=At(at.tang,Dt(Wt),j?1-Math.exp(-j*2.2):1),!at.tire&&at.v>.3&&at.t-(at.lache||0)>1.6&&(at.rx*=Math.exp(-j*.9),at.ry*=Math.exp(-j*.9));let kt=jt(at.v/2.4,0,1)*vt,re=R.at(R.px,dt),ge=R.at(R.pz,dt),Se=R.at(R.py,dt),Ae=Math.cos(at.cap),we=Math.sin(at.cap),ie=Math.sin(at.ph)*.022*kt;return wt.set(re+Ae*ie,Se+1.64+(Math.abs(Math.cos(at.ph))-.6)*.062*kt+Math.sin(at.t*1.3)*.004,ge+we*ie),v.position.copy(wt),v.rotation.order="YXZ",v.rotation.set(jt(at.tang+at.ry+at.rh+Math.sin(at.ph*2+.6)*.0042*kt,-1.35,1.35),-(at.cap+at.rx+at.rg)+Math.sin(at.ph)*.0035*kt,-Math.sin(at.ph)*.0045*kt+jt(at.vir||0,-.05,.05)*(c.bouge?1:0)),v.updateMatrixWorld(),Xt.uEye.value.copy(wt),Wt},lt=j=>{let dt=Math.sin(at.cap),vt=-Math.cos(at.cap);T.E.maj(wt.x,wt.z,dt,vt),nt.maj(wt,j);let zt=J.maj(wt,.1,j,f.vue||1);U.maj(wt,dt,vt),r||A.maj(wt),Y.maj(wt);let Wt=V.maj(wt,j,r?1800:s?5200:14e3,T.budget,f.vue||1);if(it.maj(wt,dt,vt,j),V.n!==f.jn&&(j||!Wt)){f.jn=V.n;let kt=[];for(let[,re]of V.cache())kt.push(...re.q.sapins);J.jardins(kt)}return M.maj(wt),k.maj(wt,j),nt.todo+zt+Wt};f.va=(j,dt)=>{at.s=jt(j,0,.9999)*R.N,at.cap=Ft(at.s),at.rx=at.ry=0,at.tang=Dt(Ht(at.s)),ne(0),lt(dt!==!1)};let Nt=n(".vlab"),Bt=i.peaks.map(j=>{let dt=document.createElement("div");dt.innerHTML=`<b>${Cc(j[2])}</b><span>${qn(j[3])} m</span>`,dt.hidden=!0,Nt.append(dt);let vt=R.X(j[1]),zt=R.Z(j[0]),Wt=Math.abs(vt)<R.WX/2&&Math.abs(zt)<R.WZ/2;return{e:dt,x:vt,z:zt,y:Wt?R.vite(vt,zt):j[3]-O,vu:!1}}),Vt=new ut,Lt=0,Et=()=>{for(let j of Bt){let dt=Math.hypot(j.x-wt.x,j.z-wt.z);j.d=dt,j.vu=dt>250&&dt<16e3&&!X.cache(j.x,j.y,j.z,wt);for(let vt=1;vt<60&&j.vu;vt++){let zt=(vt/60)**1.6,Wt=At(wt.x,j.x,zt),kt=At(wt.z,j.z,zt);Math.abs(Wt)<R.WX/2&&Math.abs(kt)<R.WZ/2&&R.vite(Wt,kt)>At(wt.y,j.y+6,zt)+1&&(j.vu=!1)}}},ee=()=>{let j=e.clientWidth,dt=e.clientHeight,vt=[];for(let zt of[...Bt].sort((Wt,kt)=>Wt.d-kt.d)){let Wt=zt.vu;if(Wt&&(Vt.set(zt.x,zt.y+4,zt.z).project(v),Wt=Vt.z<1&&Math.abs(Vt.x)<.96&&Vt.y<.8&&Vt.y>-.5,Wt)){let kt=(Vt.x+1)/2*j,re=(1-Vt.y)/2*dt;kt<64||kt>j-64||vt.some(ge=>Math.abs(ge[0]-kt)<104&&Math.abs(ge[1]-re)<40)?Wt=!1:(vt.push([kt,re]),zt.e.style.transform=`translate(${kt.toFixed(1)}px,${re.toFixed(1)}px) translate(-50%,-100%)`)}zt.e.hidden=!Wt}},rt=n(".vvit input"),gt=n(".vplay"),_t=n(".vprof"),Rt=j=>{c.v=jt(j,fr,Pc),rt.value=Math.round(gu(c.v)*1e3),n(".vv").textContent=qn(c.v<10?Math.round(c.v*2)/2:Math.round(c.v))+" km/h",n(".vva").textContent=j0(c.v),rt.setAttribute("aria-valuetext",n(".vv").textContent),rt.style.setProperty("--p",gu(c.v)*100+"%")},Ct=j=>{if(j&&at.fini){at.fini=!1,n(".vfin").hidden=!0,f.va(0),xt.saute();for(let dt in xt.vus)xt.vus[dt]=0}at.joue=j,gt.innerHTML=Si(j?"stop":"play"),gt.setAttribute("aria-label",j?"Pause":"Reprendre"),Yt(),j&&navigator.wakeLock&&!E.veille&&navigator.wakeLock.request("screen").then(dt=>{E.veille=dt,dt.addEventListener("release",()=>E.veille=null)}).catch(()=>{}),!j&&E.veille&&E.veille.release().catch(()=>{})},Gt=(j,dt=5e3)=>{let vt=n(".vaide");vt.textContent=j,vt.classList.add("on"),clearTimeout(Gt.h),Gt.h=setTimeout(()=>vt.classList.remove("on"),dt)},Ut=performance.now(),Yt=()=>{Ut=performance.now(),e.classList.remove("calme")},Zt=()=>{let j=n('[data-a="son"]'),dt=!!(E.a&&E.a.on);j.innerHTML=Si(dt?"son":"muet"),j.setAttribute("aria-label",dt?"Couper le son":"Activer le son")};Object.assign(f,{setV:Rt,joue:Ct,P:c,aide:Gt}),u(rt,"input",()=>{Rt(J0(rt.value/1e3)),Yt()}),u(e,"click",j=>{let dt=j.target.closest("button");if(!dt)return;let vt=dt.dataset.a;if(Yt(),vt==="play")Ct(!at.joue);else if(vt==="re")Ct(!0),gt.focus();else if(vt==="son")E.a||(E.a=Rc()),E.a&&E.a.actif(!E.a.on),c.son=!!(E.a&&E.a.on),Zt();else if(vt==="plein")document.fullscreenElement?document.exitFullscreen():e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}).then(()=>E.plein=!0).catch(()=>Gt("Le plein \xE9cran n\u2019est pas disponible ici.")):Gt("Le plein \xE9cran n\u2019est pas disponible ici.");else if(vt==="regl"){let zt=n(".vregl");zt.hidden=!zt.hidden,dt.setAttribute("aria-expanded",!zt.hidden)}else vt==="nuit"?(c.heure=c.heure==="nuit"?c.avant||"jour":"nuit",Tt(),it.maj(wt,Math.sin(at.cap),-Math.cos(at.cap),!0)):dt.dataset.he?(c.heure=dt.dataset.he,Tt(),it.maj(wt,Math.sin(at.cap),-Math.cos(at.cap),!0)):dt.dataset.me?(c.meteo=dt.dataset.me,X.mode(c.meteo),Tt()):dt.dataset.mo&&(c.bouge=dt.dataset.mo==="1",Tt())});let se=j=>{f.va(jt(j,0,.999),!1),xt.saute(),at.fini=!1,n(".vfin").hidden=!0,rn(!0),Yt();let dt=n(".vfade");dt.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>dt.classList.remove("on"))),Et()},ce=!1,Ue=j=>{let dt=_t.getBoundingClientRect();return jt((j.clientX-dt.left)/dt.width,0,.999)};u(_t,"pointerdown",j=>{ce=!0,_t.setPointerCapture(j.pointerId),se(Ue(j))}),u(_t,"pointermove",j=>{ce&&se(Ue(j))});for(let j of["pointerup","pointercancel"])u(_t,j,()=>ce=!1);u(_t,"keydown",j=>{let dt={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.1,PageDown:-.1}[j.key];dt&&(j.preventDefault(),j.stopPropagation(),se(at.s/R.N+dt))});let ue=null;u(L,"pointerdown",j=>{ue=[j.clientX,j.clientY,0,e.classList.contains("calme")||!n(".vregl").hidden],at.tire=!0,L.setPointerCapture(j.pointerId),Yt(),n(".vregl").hidden=!0,n('[data-a="regl"]').setAttribute("aria-expanded","false")}),u(L,"pointermove",j=>{if(!ue){j.pointerType==="mouse"&&Yt();return}let dt=.0042*(s?1.25:1),vt=j.clientX-ue[0],zt=j.clientY-ue[1];ue=[j.clientX,j.clientY,ue[2]+Math.abs(vt)+Math.abs(zt),ue[3]],at.rx=jt(at.rx-vt*dt,-Math.PI,Math.PI),at.ry=jt(at.ry+zt*dt,-1.2,1.2)});for(let j of["pointerup","pointercancel"])u(L,j,()=>{ue&&ue[2]<5&&!ue[3]&&j==="pointerup"&&Ct(!at.joue),ue=null,at.tire=!1,at.lache=at.t});u(document,"keydown",j=>{if(j.target.closest&&j.target.closest("input,.vprof"))return;let dt=j.key;if(dt===" "&&j.target.tagName!=="BUTTON")Ct(!at.joue);else if(dt==="ArrowUp"||dt==="+")Rt(c.v*1.15);else if(dt==="ArrowDown"||dt==="-")Rt(c.v/1.15);else if(dt==="ArrowLeft"||dt==="ArrowRight")at.rx=jt(at.rx+(dt==="ArrowLeft"?-.14:.14),-Math.PI,Math.PI),at.lache=at.t;else return;j.preventDefault(),Yt()}),u(e,"pointerdown",()=>{E.a&&E.a.on&&E.a.c.state!=="running"&&E.a.c.resume()},!0),e.requestFullscreen||(n('[data-a="plein"]').hidden=!0),u(document,"visibilitychange",()=>{document.hidden&&at.joue&&Ct(!1),E.a&&c.son&&E.a.actif(!document.hidden)}),u(L,"webglcontextlost",j=>{j.preventDefault(),h||(E.fermer(),i.souci&&i.souci("La vue 3D s\u2019est interrompue : la m\xE9moire graphique est pleine. Relancez-la, ou essayez sur un autre appareil."))});let Fe=()=>{let j=e.clientWidth,dt=e.clientHeight;if(j){if(f.max=Math.min(devicePixelRatio||1,s?1.6:2),P.setPixelRatio(f.max*at.dpr),P.setSize(j,dt,!1),I){let vt=P.getDrawingBufferSize(new he);I.taille(vt.x,vt.y)}v.aspect=j/dt,v.fov=v.fovB=j>dt?58:72,v.updateProjectionMatrix(),V.px.value=st.uPix.value=dt*f.max*at.dpr/Math.tan(v.fov*mu/2)}};u(window,"resize",Fe),f.taille=Fe;let De=0,Jt=0,fe=j=>{if(!(i.fige||document.hidden))if(j>30?(De++,Jt=0):(Jt++,De=Math.max(0,De-.5)),De>24&&at.dpr>.5)at.dpr=Math.max(.5,at.dpr*.85),De=0,Fe();else if(De>40&&(f.vue||1)>.5){f.vue=(f.vue||1)-.25;for(let dt of U.L)dt.m.uniforms.uD.value*=.8;De=0}else Jt>500&&j<13&&at.dpr<1&&(at.dpr=Math.min(1,at.dpr*1.12),Jt=0,Fe())},Oe=e.querySelectorAll(".vst"),rn=()=>{let j=at.s/R.N,dt=yt(j),vt=(R.at(R.py,at.s+25)-R.at(R.py,at.s-25))/50*100;n(".vkm").textContent=qn(j*i.km,2)+" km",n(".valt").textContent=qn(Math.round(dt.alt))+" m",n(".vpen").textContent=(vt>.5?"+":vt<-.5?"\u2212":"")+Math.abs(Math.round(vt))+" %",n(".vdp").textContent=qn(Math.round(dt.mon))+" m",_t.style.setProperty("--p",j*100+"%");for(let zt of Oe)zt.setAttribute("offset",j);_t.setAttribute("aria-valuenow",Math.round(j*100)),_t.setAttribute("aria-valuetext",`${qn(j*i.km,1)} km sur ${qn(i.km,1)}`),n(".vsur").textContent={0:"",1:"Chemin",2:"Rue",3:"Avenue"}[R.sol[at.s|0]]||(R.ville(wt.x,wt.z)<.1?"Sentier":"Chemin")},je=0,bn=0,B=99,ft=0,Mt=.3,bt={ville:0},mt=j=>{let dt=je?Math.max(0,j-je):16;je=j;let vt=Math.min(dt,100)/1e3;at.t+=vt,Xt.uTime.value+=vt;let zt=at.joue&&!at.fini?c.v/3.6*jt(1-Math.max(0,at.pe||0)*(c.v<20?1.1:.25),.45,1.1):0;at.v=At(at.v,zt,1-Math.exp(-vt*1.8)),at.v<.02&&!zt&&(at.v=0);let Wt=at.cap;if(at.s+=at.v*vt,at.s>=R.N-1&&(at.s=R.N-1,!at.fini&&at.joue)){at.fini=!0,Ct(!1),n(".vres").textContent=`${qn(i.km,1)} km et ${qn(i.trail.up)} m de mont\xE9e.`;{let oe=Object.keys(Ec).filter(ve=>xt.vus[ve]).map(ve=>xt.vus[ve]+Ec[ve][xt.vus[ve]>1?1:0]);n(".vren").textContent=oe.length?"Rencontres : "+oe.join(", ")+".":""}n(".vfin").hidden=!1,n(".vfin button").focus()}at.pe=ne(vt),at.vir=At(at.vir||0,vt?-It(Wt,at.cap)/vt*.035:0,1-Math.exp(-vt*3));let kt=at.v*3.6,re=kt<1?0:kt<7?At(1.5,2,jt((kt-3)/4,0,1)):At(2.65,3.05,jt((kt-7)/12,0,1)),ge=Math.floor(at.ph/Math.PI+.5);at.ph+=re*Math.PI*vt;let Se=Math.floor(at.ph/Math.PI+.5);if(Se!==ge&&E.a&&kt<34){let oe=at.eff>.75?2:3;at.v>.5&&Se%oe===0&&E.a.respire(jt(at.eff*1.25-.15,.15,1.2),(Se/oe|0)%2===0)}at.eff=At(at.eff,jt(kt/24+Math.max(0,at.pe)*2.6+.08,0,1.1),1-Math.exp(-vt*.12)),$.G.position.set(wt.x-Math.sin(at.cap)*.12,wt.y-1.64,wt.z+Math.cos(at.cap)*.12),$.G.rotation.y=-at.cap,$.maj(at.ph,jt(at.v/2.2,0,1));let Ae=Xt.uSun.value,we=Math.sin(at.cap+at.rx+at.rg),ie=-Math.cos(at.cap+at.rx+at.rg),Ee=2*ht/ct.shadow.mapSize.x,ae=ct.shadow.camera;Vt.set(wt.x+we*ht*.62,wt.y-1,wt.z+ie*ht*.62),ct.position.copy(Vt).addScaledVector(Ae,120),ct.target.position.copy(Vt),ct.updateMatrixWorld(),ct.target.updateMatrixWorld();{let oe=new ut(0,1,0).cross(Ae).normalize(),ve=Ae.clone().cross(oe),Pe=Vt.dot(oe),He=Vt.dot(ve),xe=Math.round(Pe/Ee)*Ee-Pe,qe=Math.round(He/Ee)*Ee-He;for(let on of[ct.position,ct.target.position])on.addScaledVector(oe,xe).addScaledVector(ve,qe)}xt.maj(vt,at,wt);{let oe=xt.cible,ve=oe&&c.bouge&&!at.tire&&Math.abs(at.rx)<.3&&oe.d<42&&Math.abs(oe.g)<1.15?Ce(38,24,oe.d)*Ce(1.2,.9,Math.abs(oe.g)):0,Pe=v.aspect<1?.62:.42,He=vt?1-Math.exp(-vt*1.9):0;at.rg=At(at.rg,ve?jt(oe.g*.85,-Pe,Pe)*ve:0,He),at.rh=At(at.rh,ve?jt(Math.atan2(oe.y-wt.y,oe.d)-at.tang,-.16,.16)*.6*ve:0,He);let xe=At(at.zo||0,ve,He);Math.abs(xe-(at.zo||0))>1e-4&&v.fovB&&(at.zo=xe,v.fov=v.fovB*(1-(v.aspect<1?.3:.24)*xe),v.updateProjectionMatrix())}if(X.maj(vt,wt,at.joue),st.maj(X.neige),at.lum!==void 0&&(at.ex=At(at.ex===void 0||!vt||i.fige?at.lum:at.ex,at.lum,1-Math.exp(-vt*.7)),Xt.uAir.value.y=Xt.ex*At(At(c.heure==="nuit"?1.12:1.75,1,X.couvert),1,at.ex)),c.heure==="nuit"?(v.getWorldDirection(Vt),Vt.y-=.1*(1-.9*(at.zo||0)),Vt.normalize(),at.lampe=At(at.lampe??1,At(1,.16,jt(ft*1.6,0,1)),vt?1-Math.exp(-vt):1),Xt.uLampe.value.set(Vt.x,Vt.y,Vt.z,at.lampe*.62)):Xt.uLampe.value.w=0,lt(!1),j-Lt>450){Lt=j,Et(),B=M.proche(wt.x,wt.z),ft=R.ville(wt.x,wt.z),at.lum=K.at(wt.x,wt.z);let oe=T.veg(R,wt.x,wt.z);Mt=Math.max(oe.bois,ft*.5)}ee(),j-bn>120&&(bn=j,rn()),E.a&&E.a.maj({v:at.v,vent:jt((wt.y+O-1500)/900+.3,.15,1)*(1-Mt*.5),arbres:Mt,ville:ft,eau:B,nuit:c.heure==="nuit",neige:X.neige,t:at.t},vt),P.info.reset(),I?I.rendre(p,v):P.render(p,v),je&&j-(f.debut||j)>2500&&fe(dt),at.joue&&performance.now()-Ut>4200&&n(".vregl").hidden&&!e.querySelector(".vbas:hover")&&!at.tire&&e.classList.add("calme")};f.image=mt,f.regler=Tt,Tt(),Fe(),Rt(c.v),Zt(),ne(0),T.E.maj(wt.x,wt.z,Math.sin(at.cap),-Math.cos(at.cap));let Ot=T.budget;T.budget=60;for(let j=0;j<400;j++){let dt=lt(!1);if(!dt)break;j%3===0&&await _(dt>60?"Les arbres\u2026":"Derniers d\xE9tails\u2026",Math.min(.95,.7+j*.012))}if(T.budget=Ot,Et(),await _("Derniers d\xE9tails\u2026",.97),P.compileAsync&&await Promise.race([P.compileAsync(p,v),new Promise(j=>setTimeout(j,2e4))]),g(),mt(performance.now()),rn(),g(),n(".vcharge").classList.add("off"),setTimeout(()=>n(".vcharge")&&n(".vcharge").remove(),900),Ct(!i.fige),gt.focus({preventScroll:!0}),je=0,f.debut=performance.now(),i.fige||Gt(s?"Glissez pour regarder autour de vous. Touchez l\u2019\xE9cran pour faire une pause.":"Glissez pour regarder autour de vous. Espace : pause. Fl\xE8ches haut et bas : vitesse.",6500),!i.fige){let j=dt=>{h||(d=requestAnimationFrame(j),document.hidden?je=0:mt(dt))};d=requestAnimationFrame(j)}E.pret=!0,i.pret&&i.pret()}return E}window.Vivre={ouvrir:ng,get session(){return ur}};})();
